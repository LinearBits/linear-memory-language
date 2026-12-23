import './memory-room-depth.css';

import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRightIcon,
  Code2Icon,
  DoorClosedIcon,
  EyeIcon,
  EyeOffIcon,
  GaugeIcon,
  Layers3Icon,
  type LucideIcon,
} from 'lucide-react';
import { problemContentIdForItem } from '@/lib/content/itemAliases';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import {
  buildStepCode,
  buildStepLanguage,
  codeLanguageName,
  memoryRoomDepthLadder,
  type MemoryRoomBuildStep,
  type MemoryRoomDepthLadder,
  type MemoryRoomDepthRungId,
} from '@/surfaces/learning/learn/memory-room/study/depthLadder';
import {
  chooseBuildStepLanguage,
  useDepthRoomLanguageSteps,
  type DepthRoomLanguageSteps,
} from './depthLanguageSteps';
import { MemoryRoomDepthBar, RUNG_META, type DepthLayout } from './MemoryRoomDepthBar';
import { useMemoryRoomStudy, useMemoryRoomStudyActivity } from './MemoryRoomStudyContext';
import { focusFor, focusMatches, relatedHotspot } from './studyFocus';

/**
 * The depth ladder: the painting read down to the code you build on it.
 *
 * Four rungs in a stepper — Notice, Ask, Rule, Build — one open at a time so
 * the learner always knows how deep they are and what the next question is.
 * Opening a rung points the plate at its cue; Build lists each object in the
 * frame beside the code it becomes, in the order you would write it.
 *
 * "Try it first" turns the ladder into retrieval: every answer and every line
 * of code waits behind a reveal, and the plate does not point until you look.
 *
 * Two layouts. `panel` (under the expanded dialog's plate, the page's Depth
 * face) always shows a rung. `strip` (under a compact plate) starts folded so
 * the dialog stays a painting first, and a second press on the open rung
 * folds it again.
 */

export function MemoryRoomDepth({
  layout = 'panel',
  className = '',
}: Readonly<{ layout?: DepthLayout; className?: string }>) {
  const { spec, mode } = useMemoryRoomScene();
  if (!spec) return null;
  if (mode === 'recall') {
    return (
      <section className={`mroom-depth ${className}`.trim()} data-layout={layout}>
        <p className="mroom-depth__note" role="status">
          <EyeOffIcon aria-hidden="true" /> The plate is covered for recall. The depth ladder waits
          until you return to study.
        </p>
      </section>
    );
  }
  // Keyed by scene: the open rung and every reveal belong to one room.
  return <DepthLadder key={spec.key} spec={spec} layout={layout} className={className} />;
}

function DepthLadder({
  spec,
  layout,
  className,
}: Readonly<{ spec: MemoryRoomSceneSpec; layout: DepthLayout; className: string }>) {
  const ladder = useMemo(() => memoryRoomDepthLadder(spec), [spec]);
  const rungIds = useMemo<readonly MemoryRoomDepthRungId[]>(
    () => [
      ...ladder.rungs.map((rung) => rung.id),
      ...(ladder.steps.length ? ['build' as const] : []),
    ],
    [ladder],
  );
  // The open rung is derived, not latched: a room's spec arrives in stages
  // under one key (the catalog stand-in, then the decoded room), and a rung
  // picked from the first stage must not survive into one that lacks it.
  const [picked, setPicked] = useState<MemoryRoomDepthRungId | null>(null);
  const open =
    picked && rungIds.includes(picked) ? picked : layout !== 'strip' ? (rungIds[0] ?? null) : null;
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(() => new Set());
  const { pinFocus, pinnedFocus, clearFocus } = useMemoryRoomScene();
  const { walk, stopWalk } = useMemoryRoomStudyActivity();
  const { subject, room } = useMemoryRoomStudy();
  // Loaded with the ladder, not the Build rung, so the steps are ready in the
  // learner's language by the time they open it.
  const translations = useDepthRoomLanguageSteps(
    ladder.steps.length ? room?.id : null,
    problemContentIdForItem({
      id: subject.itemId,
      ...(subject.pluginId ? { pluginId: subject.pluginId } : {}),
    }),
  );
  const baseId = useId();
  const tabId = (id: MemoryRoomDepthRungId) => `${baseId}-${id}`;

  const point = useCallback(
    (factId: string | null) => {
      if (!factId) return;
      const hotspot = relatedHotspot(spec, { factId });
      if (!hotspot) return;
      const focus = focusFor(hotspot, { factId });
      // `pinFocus` toggles: pointing at what is already pinned would unpin it.
      if (focusMatches(pinnedFocus, focus)) return;
      // Same as a clue chip: pinning outside the walk's stepping must not
      // leave its index pointing at a different cue.
      if (walk) stopWalk();
      pinFocus(focus);
    },
    [pinFocus, pinnedFocus, spec, stopWalk, walk],
  );

  const reveal = useCallback((key: string) => {
    setRevealed((current) => (current.has(key) ? current : new Set(current).add(key)));
  }, []);

  const select = useCallback(
    (id: MemoryRoomDepthRungId, { toggle = false } = {}) => {
      if (toggle && layout === 'strip' && open === id) {
        setPicked(null);
        clearFocus();
        return;
      }
      setPicked(id);
      const rung = ladder.rungs.find((candidate) => candidate.id === id);
      // Build points one step at a time; the last rung's pin would only
      // leave a popover over the object the learner is no longer reading.
      if (!rung) clearFocus();
      else if (!practice || revealed.has(`rung:${id}`)) point(rung.factId);
    },
    [clearFocus, ladder.rungs, layout, open, point, practice, revealed],
  );

  if (!rungIds.length) {
    return (
      <section className={`mroom-depth ${className}`.trim()} data-layout={layout}>
        <p className="mroom-depth__note">
          <Layers3Icon aria-hidden="true" /> This room has no authored depth yet — its clues and
          code cues are still in review.
        </p>
      </section>
    );
  }

  const depth = open ? rungIds.indexOf(open) : -1;
  const next = depth >= 0 ? rungIds[depth + 1] : undefined;
  const openRung = open ? ladder.rungs.find((candidate) => candidate.id === open) : undefined;
  const panelId = `${baseId}-panel`;

  return (
    <section
      className={`mroom-depth ${className}`.trim()}
      data-layout={layout}
      data-open={open ? 'true' : 'false'}
      aria-label="Room in depth"
    >
      <MemoryRoomDepthBar
        rungIds={rungIds}
        open={open}
        depth={depth}
        layout={layout}
        practice={practice}
        panelId={panelId}
        tabId={tabId}
        onSelect={select}
        onTogglePractice={() => {
          // A pin left up from reading would answer the first question.
          if (!practice) clearFocus();
          setPractice((on) => !on);
          setRevealed(new Set());
        }}
      />
      {open ? (
        <div
          className="mroom-depth__panel"
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId(open)}
          data-rung={open}
        >
          {open === 'build' ? (
            <BuildRung
              ladder={ladder}
              translations={translations}
              spec={spec}
              practice={practice}
              revealed={revealed}
              reveal={reveal}
              point={point}
            />
          ) : openRung ? (
            <QuestionRung
              rung={openRung}
              shown={!practice || revealed.has(`rung:${open}`)}
              onReveal={() => {
                reveal(`rung:${open}`);
                point(openRung.factId);
              }}
            />
          ) : null}
          {next ? (
            <button
              tabIndex={0}
              type="button"
              className="mroom-depth__deeper"
              onClick={() => {
                select(next);
                // This button goes with the rung it closes; the next tab stays.
                document.getElementById(tabId(next))?.focus();
              }}
            >
              Go deeper: {RUNG_META[next].label}
              <span>{RUNG_META[next].hint}</span>
              <ArrowRightIcon aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

/**
 * Hands focus to what a reveal button turned into: the button unmounts on
 * click, and a keyboard user left on `<body>` has lost their place.
 */
function useFocusOnReveal<T extends HTMLElement>(shown: boolean) {
  const ref = useRef<T>(null);
  const asked = useRef(false);
  useEffect(() => {
    if (!shown || !asked.current) return;
    asked.current = false;
    ref.current?.focus();
  }, [shown]);
  const ask = useCallback(() => {
    asked.current = true;
  }, []);
  return [ref, ask] as const;
}

function QuestionRung({
  rung,
  shown,
  onReveal,
}: Readonly<{
  rung: MemoryRoomDepthLadder['rungs'][number];
  shown: boolean;
  onReveal: () => void;
}>) {
  const [answerRef, focusAnswer] = useFocusOnReveal<HTMLParagraphElement>(shown);
  return (
    <div className="mroom-depth__rung">
      <p className="mroom-depth__eyebrow">{RUNG_META[rung.id].label}</p>
      <h3 className="mroom-depth__question">{rung.question}</h3>
      {shown ? (
        <>
          <p className="mroom-depth__answer" ref={answerRef} tabIndex={-1}>
            {rung.answer}
          </p>
          {rung.detail ? <p className="mroom-depth__detail">{rung.detail}</p> : null}
        </>
      ) : (
        <button
          tabIndex={0}
          type="button"
          className="mroom-depth__reveal"
          onClick={() => {
            focusAnswer();
            onReveal();
          }}
        >
          <EyeIcon aria-hidden="true" /> Answer it, then reveal
        </button>
      )}
    </div>
  );
}

function BuildRung({
  ladder,
  translations,
  spec,
  practice,
  revealed,
  reveal,
  point,
}: Readonly<{
  ladder: MemoryRoomDepthLadder;
  translations: DepthRoomLanguageSteps | null;
  spec: MemoryRoomSceneSpec;
  practice: boolean;
  revealed: ReadonlySet<string>;
  reveal: (key: string) => void;
  point: (factId: string | null) => void;
}>) {
  const { setCodeOpen, focusSolution, requestSolution, variant, languages, lang, setLang } =
    useMemoryRoomStudy();
  const guard = ladder.guard ? buildStepCode(ladder.guard.code, spec.cueCodeLanguage) : null;
  // The steps are authored in Go; the solution pane follows the learner's
  // language. Show the steps in that language when the room has a checked
  // translation of every step; otherwise say which is which, and offer the
  // matching port when there is one.
  const authoredLang = buildStepLanguage(ladder, spec.cueCodeLanguage);
  const choice = useMemo(
    () =>
      chooseBuildStepLanguage({
        steps: ladder.steps,
        authored: authoredLang,
        wanted: lang,
        translations,
        solution: variant,
      }),
    [authoredLang, ladder.steps, lang, translations, variant],
  );
  const stepLang = choice.language;
  const solutionLang = variant?.lang?.toLowerCase();
  const otherLang = stepLang && solutionLang && solutionLang !== stepLang ? solutionLang : null;
  // The trap line is authored, not derived: it stays in Go, and says so when
  // the steps beside it are not.
  const guardLang =
    guard?.snippet && authoredLang && authoredLang !== stepLang ? authoredLang : null;
  // The trap is the Ask rung's answer and the cost is the target: both wait
  // for a reveal while trying it first.
  const checksShown = !practice || revealed.has('checks');
  const [checksRef, focusChecks] = useFocusOnReveal<HTMLDivElement>(checksShown);
  return (
    <div className="mroom-depth__rung">
      <p className="mroom-depth__eyebrow">Build</p>
      <h3 className="mroom-depth__question">What do you write, and where is it in the room?</h3>
      {stepLang ? (
        <p className="mroom-depth__lang" data-step-lang={stepLang}>
          <Code2Icon aria-hidden="true" />
          <span>
            Steps written in {codeLanguageName(stepLang)}
            {otherLang ? ` · your solution is in ${codeLanguageName(otherLang)}` : ''}
          </span>
          {otherLang && languages.includes(stepLang) ? (
            <button tabIndex={0} type="button" onClick={() => setLang(stepLang)}>
              Show the {codeLanguageName(stepLang)} solution
            </button>
          ) : null}
        </p>
      ) : null}
      <ol className="mroom-depth__build">
        {ladder.steps.map((step, index) => (
          <BuildStepRow
            key={step.fact.id}
            step={step}
            snippet={choice.snippets?.get(step.fact.id) ?? step.snippet}
            index={index}
            spec={spec}
            stepLang={stepLang}
            shown={!practice || revealed.has(`step:${step.fact.id}`)}
            onReveal={() => reveal(`step:${step.fact.id}`)}
            point={point}
          />
        ))}
      </ol>
      {ladder.guard || ladder.cost ? (
        checksShown ? (
          <div className="mroom-depth__checks" ref={checksRef} tabIndex={-1}>
            {ladder.guard ? (
              <Check
                icon={DoorClosedIcon}
                tone="trap"
                label={
                  guardLang ? `Never write · in ${codeLanguageName(guardLang)}` : 'Never write'
                }
              >
                {ladder.guard.value}
                {guard?.snippet ? (
                  <pre>
                    <code data-lang={guardLang ?? undefined}>{guard.snippet}</code>
                  </pre>
                ) : null}
              </Check>
            ) : null}
            {ladder.cost ? (
              <Check icon={GaugeIcon} tone="cost" label="Must meet">
                {ladder.cost.value}
              </Check>
            ) : null}
          </div>
        ) : (
          <button
            tabIndex={0}
            type="button"
            className="mroom-depth__reveal"
            onClick={() => {
              focusChecks();
              reveal('checks');
            }}
          >
            <EyeIcon aria-hidden="true" /> Name the trap and the cost, then reveal
          </button>
        )
      ) : null}
      <button
        tabIndex={0}
        type="button"
        className="mroom-depth__solution"
        onClick={() => {
          requestSolution();
          focusSolution();
          setCodeOpen(true);
        }}
      >
        <Code2Icon aria-hidden="true" /> Check it against the solution
      </button>
    </div>
  );
}

function BuildStepRow({
  step,
  snippet,
  index,
  spec,
  stepLang,
  shown,
  onReveal,
  point,
}: Readonly<{
  step: MemoryRoomBuildStep;
  /** The step's code in the language the rung shows. */
  snippet: string | null;
  index: number;
  spec: MemoryRoomSceneSpec;
  stepLang: string | null;
  shown: boolean;
  onReveal: () => void;
  point: (factId: string | null) => void;
}>) {
  const { pinnedFocus } = useMemoryRoomScene();
  const { cueLines, focusSolution, setCodeOpen, revealLine } = useMemoryRoomStudy();
  const hotspot = relatedHotspot(spec, { factId: step.fact.id });
  const dot = hotspot ? spec.hotspots.indexOf(hotspot) + 1 : null;
  const lines = cueLines.get(step.fact.id);
  const pinned = Boolean(pinnedFocus?.factId && pinnedFocus.factId === step.fact.id);
  const hasCode = Boolean(snippet || step.prose);
  const [codeRef, focusCode] = useFocusOnReveal<HTMLDivElement>(shown);

  return (
    <li className="mroom-depth__build-step" data-pinned={pinned ? 'true' : 'false'}>
      <button
        tabIndex={!hotspot || (hasCode && !shown) ? -1 : 0}
        type="button"
        className="mroom-depth__build-head"
        aria-pressed={pinned}
        // A pinned dot opens a popover with the cue's code: while the code is
        // hidden, pointing would hand the answer over.
        disabled={!hotspot || (hasCode && !shown)}
        title={hotspot && (!hasCode || shown) ? 'Point at it on the plate' : undefined}
        onClick={() => point(step.fact.id)}
      >
        <span className="mroom-depth__build-index" aria-hidden="true">
          {index + 1}
        </span>
        <span className="mroom-depth__build-copy">
          <strong>{step.title}</strong>
          <span>
            {dot ? (
              <em>
                <span className="sr-only">Dot </span>
                {dot}
              </em>
            ) : null}
            {step.object}
          </span>
        </span>
      </button>
      {hasCode && !shown ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-depth__reveal"
          onClick={() => {
            focusCode();
            onReveal();
          }}
        >
          <Code2Icon aria-hidden="true" /> Write it yourself, then reveal
        </button>
      ) : hasCode || step.why ? (
        <div className="mroom-depth__build-code" ref={codeRef} tabIndex={-1}>
          {snippet ? (
            <pre>
              <code data-lang={stepLang ?? undefined}>{snippet}</code>
            </pre>
          ) : null}
          {step.prose ? <p>{step.prose}</p> : null}
          {step.why ? <p className="mroom-depth__why">{step.why}</p> : null}
          {lines && lines.lines.length ? (
            <button
              tabIndex={0}
              type="button"
              className="mroom-depth__jump"
              onClick={() => {
                focusSolution();
                setCodeOpen(true);
                revealLine(lines.lines[0]!);
              }}
            >
              Line {lines.lines[0]! + 1} of your solution
              {lines.lines.length > 1 ? ` (+${lines.lines.length - 1})` : ''}
              <ArrowRightIcon aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

function Check({
  icon: Icon,
  tone,
  label,
  children,
}: Readonly<{ icon: LucideIcon; tone: 'trap' | 'cost'; label: string; children: ReactNode }>) {
  return (
    <div className="mroom-depth__check" data-tone={tone}>
      <p>
        <Icon aria-hidden="true" /> {label}
      </p>
      <div>{children}</div>
    </div>
  );
}
