import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import {
  ArrowLeftRight,
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Link2,
  Link2Off,
  ListOrdered,
  Loader2,
  X,
} from 'lucide-react';
import { HighlightedCode } from '@/components/code/HighlightedCode';
import {
  compareCode,
  similarityVerdict,
  type CodeLink,
  type CodeSimilarity,
  type LinkStrength,
} from '@/lib/echoes/pairSimilarity';
import { resolveLanguageMeta } from '@/lib/editor/languageCatalog';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { countLabel } from '@/lib/utils/plural';
import { useReducedMotion } from '@/lib/utils/useReducedMotion';
import {
  comparableSolutionVariants,
  pickComparableVariant,
  sharedLanguages,
  useMemoryRoomSolution,
  type MemoryRoomSolution,
} from '../rooms/house';
import {
  ContentLockChip,
  lockChipKind,
  type LockChipKind,
} from '@/surfaces/commerce/billing/cards/ContentLockChip';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { CodeSplitPane, toneStyle, type PaneRefs } from './CodeSplitPane';
import {
  buildAnchors,
  buildScrollMap,
  codePaneShare,
  lineLabel,
  linkState,
  mapAcross,
  paintRibbonElements,
  sameGeometry,
  spanBox,
  type CodeSplitSide,
  type LineMetrics,
  type ScrollAnchorPoint,
  type SplitGeometry,
} from './codeSplitGeometry';
import './code-split.css';

export type { CodeSplitSide } from './codeSplitGeometry';

/** What a host may drive from its own key handling (the dialog's panel). */
export type CodeSplitControl = Readonly<{
  /** Clears a picked part; true when there was one to clear. */
  escape: () => boolean;
  /** Moves to the next or previous part; false when there is none. */
  step: (delta: 1 | -1) => boolean;
}>;

const LOCKED_SOLUTION_COPY: Record<LockChipKind, string> = {
  'sign-in': 'Sign in to read this solution beside the other one.',
  plan: 'This solution is part of Pro. Unlock it to compare the two side by side.',
  locked: 'This solution is locked for your account.',
};

const STRENGTH_LABEL: Readonly<Record<LinkStrength, string>> = {
  same: 'Same shape',
  close: 'Close',
  idea: 'Same idea',
};

const STRENGTH_HINT: Readonly<Record<LinkStrength, string>> = {
  same: 'Line for line the same, names aside',
  close: 'The same block with a small edit',
  idea: 'The same move, written differently',
};

const STRENGTH_ORDER = ['same', 'close', 'idea'] as const;

function ScoreRing({ score }: Readonly<{ score: number }>) {
  const pct = Math.round(score * 100);
  return (
    <svg className="code-split__ring" viewBox="0 0 36 36" aria-hidden="true">
      <circle className="code-split__ring-track" cx="18" cy="18" r="14.5" pathLength={100} />
      <circle
        className="code-split__ring-fill"
        cx="18"
        cy="18"
        r="14.5"
        pathLength={100}
        strokeDasharray={`${pct} 100`}
      />
    </svg>
  );
}

function PaneStatus({
  solution,
  onRetry,
}: Readonly<{ solution: MemoryRoomSolution | null; onRetry: () => void }>) {
  if (!solution) return null;
  if (solution.unreachable) {
    return (
      <div className="code-split__status code-split__status--centered" role="status">
        <p>The solution couldn’t load — the content service is unreachable.</p>
        <button type="button" className="code-split__retry" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }
  if (solution.locked) {
    return (
      <div className="code-split__status code-split__status--locked" role="status">
        <p>{LOCKED_SOLUTION_COPY[lockChipKind(solution.unlock)]}</p>
        <ContentLockChip unlock={solution.unlock} itemKind="problem" />
      </div>
    );
  }
  return (
    <p className="code-split__status" role="status">
      No solution is published for this problem yet.
    </p>
  );
}

export function CodeSplit({
  left,
  right,
  onSwap,
  onApproach,
  labels = ['This problem', 'Similar'],
  caption,
  emptyHint = 'Pick a second problem to compare the two solutions.',
  onClose,
  controlRef,
  preferredLang,
  onPreferredLangChange,
  showLineNumbers: controlledLineNumbers,
  onToggleLineNumbers,
  linked: controlledLinked,
  onToggleLinked,
}: Readonly<{
  left: MemoryRoomDoor;
  right: MemoryRoomDoor | null;
  onSwap: () => void;
  onApproach?: () => void;
  labels?: readonly [string, string];
  caption?: (door: MemoryRoomDoor, side: CodeSplitSide) => ReactNode;
  emptyHint?: ReactNode;
  onClose?: () => void;
  controlRef?: MutableRefObject<CodeSplitControl | null>;
  /** Optional controlled preferences so switching neighbours or modes preserves them. */
  preferredLang?: string | undefined;
  onPreferredLangChange?: (lang: string) => void;
  showLineNumbers?: boolean;
  onToggleLineNumbers?: () => void;
  linked?: boolean;
  onToggleLinked?: () => void;
}>) {
  const { solution: leftSolution, retry: retryLeft } = useMemoryRoomSolution(left);
  const { solution: rightSolution, retry: retryRight } = useMemoryRoomSolution(right);
  const leftCaption = useMemo(() => caption?.(left, 'left'), [caption, left]);
  const rightCaption = useMemo(
    () => (right ? caption?.(right, 'right') : undefined),
    [caption, right],
  );
  const reducedMotion = useReducedMotion();

  const [localLang, setLocalLang] = useState<string>();
  const [localLineNumbers, setLocalLineNumbers] = useState(false);
  const [localLinked, setLocalLinked] = useState(true);
  const lang = preferredLang ?? localLang;
  const setLang = useCallback(
    (next: string) => {
      if (onPreferredLangChange) onPreferredLangChange(next);
      else setLocalLang(next);
    },
    [onPreferredLangChange],
  );
  const showLineNumbers = controlledLineNumbers ?? localLineNumbers;
  const toggleLineNumbers = useCallback(() => {
    if (onToggleLineNumbers) onToggleLineNumbers();
    else setLocalLineNumbers((shown) => !shown);
  }, [onToggleLineNumbers]);
  const linked = controlledLinked ?? localLinked;
  const setLinkedNext = useCallback(
    (next: boolean) => {
      if (onToggleLinked) {
        if (next !== linked) onToggleLinked();
      } else {
        setLocalLinked(next);
      }
    },
    [linked, onToggleLinked],
  );

  const [hot, setHot] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<Partial<Record<CodeSplitSide, LineMetrics>>>({});
  const [hasGeometry, setHasGeometry] = useState(false);

  const splitRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ribbonNodesRef = useRef(new Map<string, SVGGElement>());
  const partsRef = useRef<HTMLOListElement>(null);
  const leftPane = useRef<HTMLElement>(null);
  const leftScroll = useRef<HTMLDivElement>(null);
  const leftSheet = useRef<HTMLDivElement>(null);
  const rightPane = useRef<HTMLElement>(null);
  const rightScroll = useRef<HTMLDivElement>(null);
  const rightSheet = useRef<HTMLDivElement>(null);
  const leftRefs = useMemo<PaneRefs>(
    () => ({ pane: leftPane, scroll: leftScroll, sheet: leftSheet }),
    [],
  );
  const rightRefs = useMemo<PaneRefs>(
    () => ({ pane: rightPane, scroll: rightScroll, sheet: rightSheet }),
    [],
  );
  const refsRef = useRef({ left: leftRefs, right: rightRefs });
  const geometryRef = useRef<SplitGeometry | undefined>(undefined);
  const metricsRef = useRef(metrics);
  const linksRef = useRef<readonly CodeLink[]>([]);
  const scrollMapRef = useRef<{
    points: ScrollAnchorPoint[];
    maxL: number;
    maxR: number;
  } | null>(null);
  const driver = useRef<CodeSplitSide | null>(null);
  const frame = useRef(0);

  const languages = useMemo(() => {
    if (!leftSolution) return [];
    const leftComparable = comparableSolutionVariants(leftSolution.variants);
    if (!right) {
      return [
        ...new Set(
          leftComparable.map((variant) => (variant.lang ?? '').toLowerCase()).filter(Boolean),
        ),
      ];
    }
    return rightSolution
      ? sharedLanguages(leftComparable, comparableSolutionVariants(rightSolution.variants))
      : [];
  }, [leftSolution, right, rightSolution]);

  const activeLang =
    lang && languages.includes(lang) ? lang : languages.includes('java') ? 'java' : languages[0];
  const leftVariant = leftSolution
    ? pickComparableVariant(leftSolution.variants, activeLang)
    : undefined;
  const rightVariant =
    right && rightSolution ? pickComparableVariant(rightSolution.variants, activeLang) : undefined;
  const crossLanguage =
    Boolean(leftVariant && rightVariant) &&
    (leftVariant?.lang ?? '').toLowerCase() !== (rightVariant?.lang ?? '').toLowerCase();

  const leftText = leftVariant?.text;
  const leftLang = leftVariant?.lang;
  const rightText = rightVariant?.text;
  const rightLang = rightVariant?.lang;
  const leftShare = useMemo(() => codePaneShare(leftText, rightText), [leftText, rightText]);

  const similarity: CodeSimilarity | null = useMemo(
    () =>
      leftText && rightText
        ? compareCode({ text: leftText, lang: leftLang }, { text: rightText, lang: rightLang })
        : null,
    [leftLang, leftText, rightLang, rightText],
  );
  const links = useMemo(() => similarity?.links ?? [], [similarity]);
  const tones = useMemo(() => new Map(links.map((link, index) => [link.id, index])), [links]);
  linksRef.current = links;
  metricsRef.current = metrics;

  const paired = Boolean(right);
  const settled = Boolean(leftSolution && (!right || rightSolution));
  const missingCode = paired && settled && (!leftVariant || !rightVariant);
  const lockedDoor =
    missingCode && !leftVariant && leftSolution?.locked
      ? left
      : missingCode && !rightVariant && rightSolution?.locked
        ? right
        : null;

  useEffect(() => {
    setHot(null);
    setActive(null);
  }, [similarity]);

  // Reset per-side scroll position & metrics when a new pair enters, keeping
  // the mounted left pane's code untouched when only the right neighbour changed.
  useEffect(() => {
    driver.current = null;
    if (leftScroll.current) leftScroll.current.scrollTop = 0;
    if (rightScroll.current) rightScroll.current.scrollTop = 0;
  }, [left.itemId, right?.itemId]);

  const onMetrics = useCallback((side: CodeSplitSide, next: LineMetrics | undefined) => {
    setMetrics((current) => {
      if (current[side] === next) return current;
      if (next === undefined) {
        const copy = { ...current };
        delete copy[side];
        return copy;
      }
      return { ...current, [side]: next };
    });
  }, []);

  const anchors = useMemo(
    () => buildAnchors(links, metrics.left, metrics.right),
    [links, metrics.left, metrics.right],
  );

  const rebuildScrollMap = useCallback(() => {
    const ls = leftScroll.current;
    const rs = rightScroll.current;
    const lSheet = leftSheet.current;
    const rSheet = rightSheet.current;
    if (!ls || !rs || !anchors || !lSheet || !rSheet) {
      scrollMapRef.current = null;
      return;
    }
    const maxL = ls.scrollHeight - ls.clientHeight;
    const maxR = rs.scrollHeight - rs.clientHeight;
    if (maxL <= 0 || maxR <= 0) {
      scrollMapRef.current = null;
      return;
    }
    scrollMapRef.current = {
      maxL,
      maxR,
      points: buildScrollMap(
        anchors,
        lSheet.offsetTop,
        rSheet.offsetTop,
        ls.clientHeight,
        rs.clientHeight,
        maxL,
        maxR,
      ),
    };
  }, [anchors]);

  const paintRibbonsNow = useCallback(() => {
    paintRibbonElements(
      svgRef.current,
      ribbonNodesRef.current,
      linksRef.current,
      metricsRef.current,
      geometryRef.current,
    );
  }, []);

  const measureGeometry = useCallback(() => {
    frame.current = 0;
    const split = splitRef.current;
    const { left: l, right: r } = refsRef.current;
    if (!split || !l.pane.current || !r.pane.current) return;
    const base = split.getBoundingClientRect();
    const box = (refs: PaneRefs, side: CodeSplitSide) => {
      const pane = refs.pane.current?.getBoundingClientRect();
      const scroll = refs.scroll.current?.getBoundingClientRect();
      const sheet = refs.sheet.current?.getBoundingClientRect();
      if (!pane || !scroll || !sheet) return null;
      return {
        edge: (side === 'left' ? pane.right : pane.left) - base.left,
        viewTop: scroll.top - base.top,
        viewBottom: scroll.bottom - base.top,
        sheetTop: sheet.top - base.top,
      };
    };
    const leftBox = box(l, 'left');
    const rightBox = box(r, 'right');
    if (!leftBox || !rightBox) {
      geometryRef.current = undefined;
      setHasGeometry(false);
      return;
    }
    const next: SplitGeometry = {
      width: base.width,
      height: base.height,
      left: leftBox,
      right: rightBox,
    };
    if (sameGeometry(geometryRef.current, next)) return;
    geometryRef.current = next;
    // Only flip state when the SVG mounts for the first time; every subsequent
    // scroll frame updates SVG DOM attributes directly with 0 React re-renders.
    setHasGeometry(true);
    paintRibbonElements(svgRef.current, ribbonNodesRef.current, linksRef.current, metricsRef.current, next);
  }, []);

  const scheduleGeometry = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(measureGeometry);
  }, [measureGeometry]);

  useLayoutEffect(() => {
    rebuildScrollMap();
    measureGeometry();
    paintRibbonsNow();
    const split = splitRef.current;
    if (!split || typeof ResizeObserver !== 'function') return;
    const observer = new ResizeObserver(() => {
      rebuildScrollMap();
      scheduleGeometry();
    });
    observer.observe(split);
    for (const side of ['left', 'right'] as const) {
      const scroll = refsRef.current[side].scroll.current;
      if (scroll) observer.observe(scroll);
    }
    return () => {
      observer.disconnect();
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [measureGeometry, metrics, paintRibbonsNow, rebuildScrollMap, scheduleGeometry, settled]);

  // Paint immediately when the SVG node mounts or link membership changes.
  useLayoutEffect(() => {
    if (hasGeometry) paintRibbonsNow();
  }, [hasGeometry, links, metrics, paintRibbonsNow]);

  const syncFrom = useCallback((from: CodeSplitSide) => {
    const ls = leftScroll.current;
    const rs = rightScroll.current;
    const cached = scrollMapRef.current;
    if (!ls || !rs || !cached) return;
    const src = from === 'left' ? ls : rs;
    const dst = from === 'left' ? rs : ls;
    dst.scrollTop = mapAcross(cached.points, from, src.scrollTop);
  }, []);

  const onScroll = useCallback(
    (side: CodeSplitSide) => {
      if (linked && driver.current === side) syncFrom(side);
      scheduleGeometry();
    },
    [linked, scheduleGeometry, syncFrom],
  );

  const onDrive = useCallback((side: CodeSplitSide) => {
    driver.current = side;
  }, []);

  const reveal = useCallback(
    (link: CodeLink) => {
      driver.current = null;
      for (const side of ['left', 'right'] as const) {
        const refs = refsRef.current[side];
        const scroll = refs.scroll.current;
        const sheet = refs.sheet.current;
        const sideMetrics = metricsRef.current[side];
        if (!scroll || !sheet || !sideMetrics) continue;
        const box = spanBox(sideMetrics, link[side].start, link[side].end);
        if (!box) continue;
        const height = box.bottom - box.top;
        const lead = height < scroll.clientHeight * 0.6 ? scroll.clientHeight * 0.3 : 12;
        const top = Math.max(0, sheet.offsetTop + box.top - lead);
        if (typeof scroll.scrollTo === 'function') {
          scroll.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
        } else {
          scroll.scrollTop = top;
        }
      }
    },
    [reducedMotion],
  );

  const pick = useCallback(
    (id: string) => {
      const link = linksRef.current.find((candidate) => candidate.id === id);
      if (!link) return;
      setActive(id);
      reveal(link);
      partsRef.current
        ?.querySelector<HTMLElement>(`[data-link="${id}"]`)
        ?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    },
    [reveal],
  );

  const step = useCallback(
    (delta: number): boolean => {
      const list = linksRef.current;
      if (!list.length) return false;
      const at = list.findIndex((link) => link.id === active);
      const next =
        at < 0
          ? delta > 0
            ? list[0]!
            : list[list.length - 1]!
          : list[(at + delta + list.length) % list.length]!;
      pick(next.id);
      return true;
    },
    [active, pick],
  );

  useEffect(() => {
    if (!controlRef) return;
    controlRef.current = {
      escape: () => {
        if (!active) return false;
        setActive(null);
        return true;
      },
      step,
    };
    return () => {
      controlRef.current = null;
    };
  }, [active, controlRef, step]);

  useEffect(() => {
    if (!onClose) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      if (active) setActive(null);
      else onClose();
      event.preventDefault();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, onClose]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== '[' && event.key !== ']') return;
    if (isEditableTarget(event.target) || event.nativeEvent.isComposing) return;
    if (step(event.key === ']' ? 1 : -1)) event.preventDefault();
  };

  const toggleLinked = () => {
    const next = !linked;
    setLinkedNext(next);
    if (next) syncFrom('left');
  };

  const leftCodeNode = useMemo(
    () =>
      leftText ? (
        <HighlightedCode code={leftText} lang={leftLang ?? 'go'} gutter={showLineNumbers} wrap />
      ) : null,
    [leftLang, leftText, showLineNumbers],
  );
  const rightCodeNode = useMemo(
    () =>
      rightText ? (
        <HighlightedCode code={rightText} lang={rightLang ?? 'go'} gutter={showLineNumbers} wrap />
      ) : null,
    [rightLang, rightText, showLineNumbers],
  );
  const leftStatusNode = useMemo(
    () => <PaneStatus solution={leftSolution} onRetry={retryLeft} />,
    [leftSolution, retryLeft],
  );
  const rightStatusNode = useMemo(
    () => <PaneStatus solution={rightSolution} onRetry={retryRight} />,
    [rightSolution, retryRight],
  );

  const strengths = useMemo(
    () => STRENGTH_ORDER.filter((strength) => links.some((link) => link.strength === strength)),
    [links],
  );
  const pct = similarity ? Math.round(similarity.score * 100) : 0;
  const verdict = similarity ? similarityVerdict(similarity.score) : '';
  const activeLink = links.find((link) => link.id === active);
  const hasAnyCode = Boolean(leftText || rightText);
  const canSwap = Boolean(leftText && rightText);

  const bindRibbon = useCallback((id: string, node: SVGGElement | null) => {
    if (node) ribbonNodesRef.current.set(id, node);
    else ribbonNodesRef.current.delete(id);
  }, []);

  return (
    <div
      className="code-split"
      data-paired={paired ? 'true' : 'false'}
      data-state={!settled ? 'loading' : missingCode ? 'missing' : 'ready'}
      data-focus={hot || active ? 'true' : undefined}
      onKeyDown={onKeyDown}
    >
      <header className="code-split__bar">
        <div className="code-split__score" aria-live="polite">
          {similarity ? (
            <>
              <span
                className="code-split__dial"
                data-band={pct >= 35 ? 'high' : pct >= 15 ? 'mid' : 'low'}
              >
                <ScoreRing score={similarity.score} />
                <span className="code-split__pct" aria-hidden="true">
                  {pct}
                  <small>%</small>
                </span>
              </span>
              <span className="code-split__verdict">
                <strong>{verdict}</strong>
                <small>
                  {links.length
                    ? `${countLabel(links.length, 'matching part')} · ${similarity.left.linked}/${similarity.left.lines} lines`
                    : 'No part of the two solutions lines up'}
                </small>
              </span>
              <span className="sr-only">{`The two solutions are ${pct}% alike.`}</span>
            </>
          ) : !paired ? (
            <span className="code-split__verdict">
              <strong>One solution so far</strong>
              <small>Its shared parts light up once a second problem sits beside it.</small>
            </span>
          ) : lockedDoor ? (
            <span className="code-split__verdict">
              <strong>{lockedDoor.title} is locked</strong>
              <small>Unlock its solution to see the parts the two share.</small>
            </span>
          ) : missingCode ? (
            <span className="code-split__verdict">
              <strong>Can’t match yet</strong>
              <small>Both solutions are needed to find the parts they share.</small>
            </span>
          ) : (
            <span className="code-split__verdict">
              <Loader2 className="code-split__spin" aria-hidden="true" />
              <strong>Matching the two solutions…</strong>
            </span>
          )}
        </div>

        {strengths.length ? (
          <ul className="code-split__legend" aria-label="Match kinds">
            {strengths.map((strength) => (
              <li key={strength} data-strength={strength} title={STRENGTH_HINT[strength]}>
                <span aria-hidden="true" />
                {STRENGTH_LABEL[strength]}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="code-split__tools">
          {languages.length > 1 ? (
            <div className="code-split__langs" role="group" aria-label="Language">
              {languages.map((candidate) => (
                <button
                  key={candidate}
                  type="button"
                  aria-pressed={candidate === activeLang}
                  onClick={() => setLang(candidate)}
                >
                  {resolveLanguageMeta(candidate).short.toUpperCase()}
                </button>
              ))}
            </div>
          ) : null}
          <button
            type="button"
            className="code-split__tool"
            aria-label="Line numbers"
            aria-pressed={showLineNumbers}
            disabled={!hasAnyCode}
            title={showLineNumbers ? 'Hide line numbers' : 'Show line numbers'}
            onClick={toggleLineNumbers}
          >
            <ListOrdered aria-hidden="true" />
            <span>Line numbers</span>
          </button>
          {paired ? (
            <>
              <button
                type="button"
                className="code-split__tool"
                aria-pressed={linked}
                disabled={!canSwap}
                title={linked ? 'Scroll each side on its own' : 'Scroll both sides together'}
                onClick={toggleLinked}
              >
                {linked ? <Link2 aria-hidden="true" /> : <Link2Off aria-hidden="true" />}
                <span>Linked scroll</span>
              </button>
              <button
                type="button"
                className="code-split__tool"
                disabled={!canSwap}
                onClick={onSwap}
                title="Swap left and right solutions"
              >
                <ArrowLeftRight aria-hidden="true" />
                <span>Swap</span>
              </button>
            </>
          ) : null}
          {onClose ? (
            <button
              type="button"
              className="code-split__tool"
              aria-keyshortcuts="Escape"
              onClick={onClose}
            >
              <X aria-hidden="true" />
              <span>Close comparison</span>
            </button>
          ) : null}
        </div>
      </header>

      {crossLanguage ? (
        <p className="code-split__note">
          These two solutions are published in different languages, so only lines with the same
          shape in both can match.
        </p>
      ) : null}

      <div
        ref={splitRef}
        className="code-split__split"
        style={
          {
            '--split-left': `${leftShare}fr`,
            '--split-right': `${100 - leftShare}fr`,
          } as CSSProperties
        }
      >
        <CodeSplitPane
          side="left"
          title={left.title}
          label={labels[0]}
          loading={!leftSolution}
          text={leftText}
          lang={leftLang}
          showLang={languages.length <= 1}
          links={links}
          tones={tones}
          hot={hot}
          active={active}
          coverage={similarity?.left ?? null}
          caption={leftCaption}
          codeNode={leftCodeNode}
          statusNode={leftStatusNode}
          refs={leftRefs}
          onMetrics={onMetrics}
          onHover={setHot}
          onPick={pick}
          onScroll={onScroll}
          onDrive={onDrive}
        />
        {right ? (
          <>
            <div className="code-split__gutter" aria-hidden="true" />
            <CodeSplitPane
              side="right"
              title={right.title}
              label={labels[1]}
              loading={!rightSolution}
              text={rightText}
              lang={rightLang}
              showLang={languages.length <= 1}
              links={links}
              tones={tones}
              hot={hot}
              active={active}
              coverage={similarity?.right ?? null}
              caption={rightCaption}
              codeNode={rightCodeNode}
              statusNode={rightStatusNode}
              refs={rightRefs}
              onMetrics={onMetrics}
              onHover={setHot}
              onPick={pick}
              onScroll={onScroll}
              onDrive={onDrive}
            />
          </>
        ) : (
          <section
            className="code-split__pane code-split__pane--empty"
            aria-label="Second solution"
          >
            <p>{emptyHint}</p>
          </section>
        )}
        {hasGeometry && leftText && rightText ? (
          <svg
            ref={svgRef}
            className="code-split__edges"
            aria-hidden="true"
          >
            {links.map((link) => (
              <g
                key={link.id}
                ref={(node) => bindRibbon(link.id, node)}
                className="code-split__ribbon"
                data-strength={link.strength}
                data-state={linkState(link.id, hot, active)}
                style={toneStyle(tones.get(link.id) ?? 0)}
                onPointerEnter={() => setHot(link.id)}
                onPointerLeave={() => setHot(null)}
                onClick={() => pick(link.id)}
              >
                <path />
                <rect width={3} rx={1.5} />
                <rect width={3} rx={1.5} />
              </g>
            ))}
          </svg>
        ) : null}
      </div>

      {similarity ? (
        <div className="code-split__dock">
          {links.length > 1 ? (
            <div className="code-split__stepper" role="group" aria-label="Step matching parts">
              <button
                type="button"
                aria-label="Previous matching part"
                title="Previous part ([)"
                onClick={() => step(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next matching part"
                title="Next part (])"
                onClick={() => step(1)}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          ) : null}
          <nav className="code-split__parts" aria-label="Matching parts">
            {links.length ? (
              <>
                <ol ref={partsRef} className="code-split__part-list">
                  {links.map((link) => (
                    <li key={link.id}>
                      <button
                        type="button"
                        className="code-split__part"
                        data-link={link.id}
                        data-strength={link.strength}
                        data-state={linkState(link.id, hot, active)}
                        aria-pressed={active === link.id}
                        style={toneStyle(tones.get(link.id) ?? 0)}
                        onPointerEnter={() => setHot(link.id)}
                        onPointerLeave={() => setHot(null)}
                        onFocus={() => setHot(link.id)}
                        onBlur={() => setHot(null)}
                        onClick={() => pick(link.id)}
                      >
                        <span className="code-split__part-n" aria-hidden="true">
                          {link.id.replace('link-', '')}
                        </span>
                        <span className="code-split__part-body">
                          <span className="code-split__part-label">{link.label}</span>
                          <span className="code-split__part-lines">
                            {lineLabel(link.left.start, link.left.end)}
                            <span aria-hidden="true"> ⇄ </span>
                            <span className="sr-only"> matches </span>
                            {lineLabel(link.right.start, link.right.end)}
                            <span className="code-split__part-kind">
                              {' '}
                              · {STRENGTH_LABEL[link.strength]}
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
                <p className="code-split__keys" aria-hidden="true">
                  <kbd>[</kbd>
                  <kbd>]</kbd> step
                  {activeLink ? (
                    <>
                      {' '}
                      · <kbd>Esc</kbd> clear
                    </>
                  ) : null}
                </p>
              </>
            ) : (
              <p className="code-split__none">
                These two are built from different pieces: no block, loop or named move lines up.
                {onApproach ? (
                  <button type="button" onClick={onApproach}>
                    <BookOpenText aria-hidden="true" /> Compare the approach instead
                  </button>
                ) : null}
              </p>
            )}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
