import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef } from 'react';
import { TypeAlongSurfaceSlot } from '@/components/shared/surfaceSlots';
import { BrainCircuitIcon, ChevronUpIcon, Code2Icon, Loader2Icon } from 'lucide-react';
import { readReducedMotion } from '@/lib/utils/useReducedMotion';
// The leaf, not the `@/components/code` barrel: the barrel re-exports the
// CodeMirror editors, and this pane is mounted from every problem masthead.
import { HighlightedCode } from '@/components/code/HighlightedCode';
import { CodeLanguageDock } from '@/shell/chrome/CodeLanguageDock';
import { useCatalogItemAccess } from '@/surfaces/learning/learn/premium/CatalogItemGate';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { useFeatureFlag } from '@/platform/config/useSiteConfigFeatures';
import {
  disposeSession,
  ensureSession,
  type TaSessionInputs,
} from '@/store/typealong/typeAlongSession';
import { ensureTypeAlongCssLoaded } from '@/styles/ensureWorkspaceCss';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { useMemoryRoomStudy } from './MemoryRoomStudyContext';
import { focusFor, focusMatches, orderedFacts, relatedHotspot } from './studyFocus';
import { formatStepCode } from '@/surfaces/learning/learn/memory-room/study/formatStepCode';

void ensureTypeAlongCssLoaded();

const CODE_LINE_SELECTOR = '.tal-line, .piece-code-line';

function codeLines(root: ParentNode): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(CODE_LINE_SELECTOR)];
}

/**
 * Writes only a changed value. Rewriting an equal attribute still queues a
 * mutation record, which wakes DecodeBeam's `data-mroom-hit` observer and a
 * layout read on every type-along keystroke.
 */
function syncAttribute(element: Element, name: string, value: string | null): void {
  if (element.getAttribute(name) === value) return;
  if (value === null) element.removeAttribute(name);
  else element.setAttribute(name, value);
}

/**
 * The solution, read off the painting.
 *
 * The grammar's promise is that a room read correctly yields its code, so on
 * the page the code sits under the room sentence, in the language the learner
 * reads. Dialog hosts keep the same pane at the top of the right column. When a cue is pointed at, the lines that
 * mention its identifiers light up and the rest dim; the pointing is lexical
 * and says so ("lines mention …"), never "this is where the cue lives".
 *
 * Line highlighting decorates the rendered lines rather than re-rendering
 * them: `HighlightedCode` swaps plain text for Shiki tokens asynchronously,
 * and type-along rebuilds `.tal-line` nodes on each keystroke. A mutation
 * observer re-applies the marks after either swap.
 */
export function MemoryRoomStudyCode({
  compact = false,
  collapsible = false,
  className = '',
  followFocus = 'ancestors',
}: Readonly<{
  /** The drawer form: tighter header, no empty-state prose. */
  compact?: boolean;
  /** Offers a fold-to-bar button — for hosts whose rail wants the column. */
  collapsible?: boolean;
  className?: string;
  /**
   * How the pane follows the cue being pointed at. `ancestors` scrolls the
   * line into view through every scroller above it; `pane` scrolls only the
   * source, and never while the pointer rests on it.
   */
  followFocus?: 'ancestors' | 'pane';
}>) {
  const {
    subject,
    room,
    scene,
    solution,
    variant,
    languages,
    lang,
    setLang,
    setCodeOpen,
    insight,
    cueLines,
    codeCues,
    previewCodeCue,
    registerCodePane,
    requestSolution,
    retrySolution,
  } = useMemoryRoomStudy();
  const { activeFocus, mode, recallSceneRevealed, pinFocus, pinnedFocus } = useMemoryRoomScene();
  // In recall the code is part of the answer — question four is what the
  // oddity means back in code — so it stays covered with the plate.
  const covered = mode === 'recall' && !recallSceneRevealed;
  const sourceRef = useRef<HTMLDivElement>(null);
  const access = useCatalogItemAccess(subject.itemId);
  const { canMark: canSavePersonalization } = usePersonalizationAccess();
  const typeAlongEnabled = useFeatureFlag('typealong');
  const canType = typeAlongEnabled && access.state === 'open' && Boolean(variant) && !covered;
  // Per pane, not per problem: the page rail and the immersive drawer can
  // mount together, and one unmounting must not dispose the other's run.
  const paneSessionId = useId();
  const sessionId = `tal-mroom-${paneSessionId}`;
  const langIdx = Math.max(0, languages.indexOf((lang ?? '').toLowerCase()));

  const inputs = useMemo<TaSessionInputs>(
    () => ({
      reference: variant?.text ?? '',
      lang: variant?.lang,
      itemId: subject.itemId,
      curriculumItemId: subject.itemId,
      langIdx,
      tags: undefined,
      timeLabel: undefined,
      spaceLabel: undefined,
      difficulty: subject.difficulty,
      savePersonalization: canSavePersonalization,
    }),
    [
      langIdx,
      subject.difficulty,
      subject.itemId,
      variant?.lang,
      variant?.text,
      canSavePersonalization,
    ],
  );

  // Created on the render that needs it, as every run owner does (the store
  // defers its notify for exactly this — see createKeyedStore): the surface
  // reads the run in the same pass, so it never paints null, and the pane's
  // first commit already holds the lines a replayed reveal and the pinned-cue
  // scroll land on. From an effect the surface would commit empty first and
  // both would find nothing. Idempotent — unchanged inputs neither replace the
  // snapshot nor notify.
  if (canType) ensureSession(sessionId, inputs);
  // The layout effect brings the run back after the unmount cleanup below has
  // disposed it under StrictMode's simulated remount. Dispose only when this
  // pane stops owning a run — not when inputs change, or the dock blanks the
  // solution for a frame.
  useLayoutEffect(() => {
    if (!canType) {
      disposeSession(sessionId);
      return;
    }
    ensureSession(sessionId, inputs);
  }, [canType, inputs, sessionId]);
  useEffect(() => () => disposeSession(sessionId), [sessionId]);

  const hitKey = insight.match.lines.join(',');
  const hits = useMemo(() => new Set(insight.match.lines), [hitKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * The reverse road: which cue does a line belong to? Read off the provider's
   * per-cue matches — the first cue in read order wins where identifiers
   * collide, which is a deterministic answer to an honestly lexical question.
   */
  const lineCues = useMemo(() => {
    const map = new Map<number, string>();
    for (const fact of orderedFacts(scene)) {
      for (const line of cueLines.get(fact.id)?.lines ?? []) {
        if (!map.has(line)) map.set(line, fact.id);
      }
    }
    return map;
  }, [cueLines, scene]);

  const factSlots = useMemo(
    () => new Map(scene.facts.map((fact) => [fact.id, fact.slot])),
    [scene],
  );

  // The marks are DOM attributes, so a hover never re-renders the lines: the
  // decorator reads the latest hits through refs, is re-run when they change,
  // and stays bound to the source for as long as the same text is on screen.
  const hitsRef = useRef(hits);
  const lineCuesRef = useRef(lineCues);
  const codeCuesRef = useRef(codeCues);
  const factSlotsRef = useRef(factSlots);
  hitsRef.current = hits;
  lineCuesRef.current = lineCues;
  codeCuesRef.current = codeCues;
  factSlotsRef.current = factSlots;
  const decorate = useCallback(() => {
    const root = sourceRef.current;
    if (!root) return;
    const marked = hitsRef.current;
    const cued = lineCuesRef.current;
    const previews = codeCuesRef.current;
    const slots = factSlotsRef.current;
    codeLines(root).forEach((line, index) => {
      syncAttribute(line, 'data-mroom-hit', marked.has(index) ? 'true' : null);
      const factId = cued.get(index);
      const slot = factId === undefined ? undefined : slots.get(factId);
      syncAttribute(line, 'data-mroom-cue-line', factId === undefined ? null : 'true');
      syncAttribute(line, 'data-mroom-cue-fact', factId ?? null);
      syncAttribute(line, 'data-mroom-cue-slot', slot || null);
      syncAttribute(line, 'data-mroom-code-cue', previews.has(index) ? 'true' : null);
      syncAttribute(line, 'tabindex', previews.has(index) ? '0' : null);
      syncAttribute(
        line,
        'title',
        factId === undefined
          ? previews.has(index)
            ? 'Hover or focus to view this code cue on the room plate'
            : null
          : previews.has(index)
            ? 'Hover or focus to view this code cue; click to pin the room sign'
            : 'Click to pin the room cue that mentions this line',
      );
    });
    syncAttribute(root, 'data-has-hits', marked.size ? 'true' : 'false');
  }, []);

  useEffect(() => {
    decorate();
  }, [decorate, hits, lineCues, codeCues, factSlots]);

  const previewFromTarget = useCallback(
    (target: EventTarget | null) => {
      const root = sourceRef.current;
      if (!root || !(target instanceof Element)) {
        previewCodeCue(null);
        return;
      }
      const note = target.closest<HTMLElement>('[data-memory-cue]');
      if (note && root.contains(note)) {
        const cue = note.dataset.memoryCue;
        const match = [...codeCues].find(([, entry]) => entry.cue === cue);
        previewCodeCue(match?.[0] ?? null);
        return;
      }
      const line = target.closest<HTMLElement>(CODE_LINE_SELECTOR);
      const index = line && root.contains(line) ? codeLines(root).indexOf(line) : -1;
      previewCodeCue(codeCues.has(index) ? index : null);
    },
    [codeCues, previewCodeCue],
  );

  useEffect(() => () => previewCodeCue(null), [previewCodeCue]);

  const hasSource = Boolean(variant && !covered);
  const text = variant?.text;
  const sourceLang = variant?.lang ?? 'go';
  const approachLabel = variant?.approachLabel?.trim();
  const localImplementationSteps = useMemo(
    () =>
      /Depth(?: Preview)?$/.test(scene.variantLabel ?? '')
        ? scene.facts.filter((fact) => fact.code?.trim())
        : [],
    [scene],
  );
  const solutionLabel = room?.approachId
    ? approachLabel
      ? `2nd solution · ${approachLabel}`
      : !variant && localImplementationSteps.length
        ? '2nd solution · Room code'
        : '2nd solution'
    : !variant && localImplementationSteps.length
      ? 'Room code'
      : approachLabel
        ? `Reference solution · ${approachLabel}`
        : 'Reference solution';
  useEffect(() => {
    const root = sourceRef.current;
    if (!root) return;
    decorate();
    const observer = new MutationObserver(decorate);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [decorate, hasSource, text]);

  // The rendered code is the expensive part of this pane and none of it
  // depends on what is pointed at, so it is built once per solution and
  // handed back as the same element across every hover re-render.
  const source = useMemo(() => {
    if (text === undefined) return null;
    return canType ? (
      <TypeAlongSurfaceSlot
        sessionId={sessionId}
        embed
        fitContent
        showSummary={false}
        className="mroom-code-pane__typealong"
        memoryNotesOverride={codeCues}
        fallback={<HighlightedCode code={text} lang={sourceLang} gutter />}
      />
    ) : (
      <HighlightedCode code={text} lang={sourceLang} gutter />
    );
  }, [canType, codeCues, sessionId, sourceLang, text]);
  const variantLang = variant?.lang;
  const dock = useMemo(
    () => (
      <CodeLanguageDock
        languages={languages}
        lang={lang}
        variantLang={variantLang}
        onSelect={setLang}
      />
    ),
    [lang, languages, setLang, variantLang],
  );

  // Mounting the pane is the request: a host that shows it wants the code.
  useEffect(() => requestSolution(), [requestSolution]);

  // Registered by identity — see the provider — and only once the lines exist:
  // a reveal that arrived while this pane was still loading is replayed by the
  // provider on registration, so registering before the source renders would
  // drop it on the floor.
  const paneId = useRef(Symbol('memory-room-code-pane'));
  useEffect(() => {
    if (!hasSource) return;
    const id = paneId.current;
    // One flash at a time: a repeat jump inside the window must not have the
    // previous flash's timer strip the new highlight early.
    let flash: { target: Element; timer: number } | null = null;
    const clearFlash = () => {
      if (!flash) return;
      window.clearTimeout(flash.timer);
      flash.target.removeAttribute('data-mroom-flash');
      flash = null;
    };
    registerCodePane(id, (line) => {
      const root = sourceRef.current;
      const target = root ? codeLines(root)[line] : undefined;
      if (!root || !target) return;
      target.scrollIntoView?.({
        block: 'center',
        behavior: readReducedMotion() ? 'auto' : 'smooth',
      });
      clearFlash();
      target.setAttribute('data-mroom-flash', 'true');
      flash = { target, timer: window.setTimeout(clearFlash, 1200) };
    });
    return () => {
      clearFlash();
      registerCodePane(id, null);
    };
  }, [hasSource, registerCodePane]);

  // Bring the first mentioned line into view as the pointer moves between
  // cues — but only while something is being pointed at, so the pane is not
  // yanked around by the learner's own scrolling.
  useEffect(() => {
    const first = insight.match.lines[0];
    if (!activeFocus || first === undefined) return;
    const root = sourceRef.current;
    const target = root ? codeLines(root)[first] : undefined;
    if (!root || !target) return;
    if (followFocus === 'ancestors') {
      target.scrollIntoView?.({ block: 'nearest' });
      return;
    }
    // The page's console sits beside the plate: scrolling ancestors would move
    // the painting away from the pointer, and scrolling the source under a
    // pointer resting on it would move the line it is reading.
    if (root.matches(':hover')) return;
    const rootRect = root.getBoundingClientRect();
    const lineRect = target.getBoundingClientRect();
    if (lineRect.top >= rootRect.top && lineRect.bottom <= rootRect.bottom) return;
    root.scrollTop += lineRect.top - rootRect.top - (rootRect.height - lineRect.height) / 2;
  }, [activeFocus, hitKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      className={`mroom-code-pane ${className}`.trim()}
      data-compact={compact ? 'true' : 'false'}
      aria-label={`${solutionLabel} for ${subject.title}`}
    >
      <header className="mroom-code-pane__head">
        <p className="mroom-code-pane__title">
          <Code2Icon aria-hidden="true" />
          <span>{solutionLabel}</span>
          {insight.hotspot && insight.match.lines.length ? (
            <em className="mroom-code-pane__pointing">
              {insight.match.lines.length}{' '}
              {insight.match.lines.length === 1 ? 'line mentions' : 'lines mention'}{' '}
              {insight.match.matched.slice(0, 2).join(', ')}
            </em>
          ) : null}
        </p>
        {collapsible ? (
          <button
            tabIndex={0}
            type="button"
            className="mroom-code-pane__fold"
            aria-label="Hide the solution"
            title="Hide the solution (C)"
            onClick={() => setCodeOpen(false)}
          >
            <ChevronUpIcon aria-hidden="true" />
          </button>
        ) : null}
      </header>

      <div className="mroom-code-pane__body">
        {localImplementationSteps.length && !covered ? (
          <details
            className="mroom-code-pane__steps"
            aria-label="Room implementation steps"
            data-fill={variant ? undefined : 'true'}
            open
          >
            <summary>
              <ChevronUpIcon aria-hidden="true" />
              <span>Room implementation steps</span>
              <em>{localImplementationSteps.length}</em>
            </summary>
            <ol>
              {localImplementationSteps.map((fact) => (
                <li key={fact.id} className="mroom-code-pane__step" data-mroom-cue-slot={fact.slot}>
                  <strong>{fact.label}</strong>
                  <p>{fact.value}</p>
                  <HighlightedCode code={formatStepCode(fact.code!)} lang="go" />
                </li>
              ))}
            </ol>
          </details>
        ) : null}
        {codeCues.size > 0 && !covered ? (
          <p className="mroom-code-pane__cue-hint">
            Hover or focus a code cue to see its scene in the room image.
          </p>
        ) : null}
        {covered ? (
          <div className="mroom-code-pane__cover" role="status">
            <BrainCircuitIcon aria-hidden="true" />
            <strong>Code covered for recall</strong>
            <span>Say what the room means first. The solution comes back with the scene key.</span>
          </div>
        ) : variant ? (
          // A capped scroll container nothing can focus is unreachable by
          // keyboard; a group role with a name is the standard remedy.
          <div
            ref={sourceRef}
            className="mroom-code-pane__source"
            tabIndex={canType ? undefined : 0}
            role="group"
            aria-label={`${subject.title} ${solutionLabel.toLowerCase()}, scrollable`}
            data-mroom-scroller
            onPointerOver={(event) => previewFromTarget(event.target)}
            onPointerLeave={() => previewCodeCue(null)}
            onFocusCapture={(event) => previewFromTarget(event.target)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) previewCodeCue(null);
            }}
            onClick={(event) => {
              const line =
                event.target instanceof Element
                  ? event.target.closest<HTMLElement>(CODE_LINE_SELECTOR)
                  : null;
              const root = sourceRef.current;
              if (!line || !root) return;
              const selection = window.getSelection();
              if (selection && !selection.isCollapsed) return;
              const index = codeLines(root).indexOf(line);
              const factId = lineCues.get(index);
              if (factId === undefined) return;
              const focus = focusFor(relatedHotspot(scene, { factId }), { factId });
              if (!focusMatches(pinnedFocus, focus)) pinFocus(focus);
            }}
          >
            {source}
          </div>
        ) : localImplementationSteps.length ? null : !solution ? (
          <p className="mroom-code-pane__status" role="status">
            <Loader2Icon aria-hidden="true" /> Loading the solution…
          </p>
        ) : solution.unreachable ? (
          // An outage is not an absent solution — say which one it is.
          <p className="mroom-code-pane__status" role="status">
            The solution couldn’t load — the content service is unreachable.{' '}
            <button
              tabIndex={0}
              type="button"
              className="mroom-code-pane__retry"
              onClick={retrySolution}
            >
              Try again
            </button>
          </p>
        ) : solution.locked ? (
          <p className="mroom-code-pane__status" role="status">
            {solution.unlock?.requires_auth
              ? 'Sign in to read this solution.'
              : 'This solution is locked for your account.'}
          </p>
        ) : (
          <p className="mroom-code-pane__status" role="status">
            {compact
              ? 'No solution is published for this problem.'
              : 'No solution is published for this problem. Its room is still written and walkable.'}
          </p>
        )}
        <div className="mroom-code-pane__langs-dock">{dock}</div>
      </div>
    </section>
  );
}
