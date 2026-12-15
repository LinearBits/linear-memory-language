import {
  memo,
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
  type RefObject,
} from 'react';
import {
  ArrowLeftRight,
  BookOpenText,
  Link2,
  Link2Off,
  ListOrdered,
  Loader2,
  X,
} from 'lucide-react';
import { HighlightedCode } from '@/components/code/HighlightedCode';
import {
  compareCode,
  linkAtLine,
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
import './code-split.css';

const LOCKED_SOLUTION_COPY: Record<LockChipKind, string> = {
  'sign-in': 'Sign in to read this solution beside the other one.',
  plan: 'This solution is part of Pro. Unlock it to compare the two side by side.',
  locked: 'This solution is locked for your account.',
};

/**
 * The Code split: two solutions side by side, joined where they do the same
 * thing. Each shared part is tinted in both panes and the two tints are tied
 * by a ribbon across the gutter, so "these lines are those lines" is something
 * you see rather than read. The match is computed here from the two visible
 * texts ({@link compareCode}); nothing leaves the page.
 *
 * Geometry is measured, never assumed: line boxes come from the rendered code
 * (Shiki swaps plain text for tokens after mount, and wrapping changes heights),
 * and the ribbons re-project on every scroll frame of either pane.
 *
 * Shared by the Similar dialog and the Memory Rooms compare page; the page
 * supplies its own pane caption and a close action, and may open it before a
 * second problem is picked.
 */

export type CodeSplitSide = 'left' | 'right';

/** What a host may drive from its own key handling (the dialog's panel). */
export type CodeSplitControl = Readonly<{
  /** Clears a picked part; true when there was one to clear. */
  escape: () => boolean;
  /** Moves to the next or previous part; false when there is none. */
  step: (delta: 1 | -1) => boolean;
}>;
type Side = CodeSplitSide;

const TONES = 6;

function codePaneShare(left: string | undefined, right: string | undefined): number {
  if (!left || !right) return 50;
  const longestLine = (code: string) =>
    code
      .split('\n')
      .reduce((longest, line) => Math.max(longest, line.replace(/\t/g, '    ').length), 24);
  const leftWidth = longestLine(left);
  const rightWidth = longestLine(right);
  return Math.round(Math.min(0.65, Math.max(0.35, leftWidth / (leftWidth + rightWidth))) * 100);
}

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

type LineMetrics = Readonly<{
  tops: readonly number[];
  heights: readonly number[];
  height: number;
}>;

type PaneBox = Readonly<{ edge: number; viewTop: number; viewBottom: number; sheetTop: number }>;
type Geometry = Readonly<{ width: number; height: number; left: PaneBox; right: PaneBox }>;

type PaneRefs = Readonly<{
  pane: RefObject<HTMLElement | null>;
  scroll: RefObject<HTMLDivElement | null>;
  sheet: RefObject<HTMLDivElement | null>;
}>;

function samePaneBox(a: PaneBox, b: PaneBox): boolean {
  return (
    a.edge === b.edge &&
    a.viewTop === b.viewTop &&
    a.viewBottom === b.viewBottom &&
    a.sheetTop === b.sheetTop
  );
}

function sameGeometry(a: Geometry | undefined, b: Geometry): boolean {
  return (
    !!a &&
    a.width === b.width &&
    a.height === b.height &&
    samePaneBox(a.left, b.left) &&
    samePaneBox(a.right, b.right)
  );
}

function sameMetrics(a: LineMetrics | undefined, b: LineMetrics): boolean {
  if (!a || a.height !== b.height || a.tops.length !== b.tops.length) return false;
  return a.tops.every((top, i) => top === b.tops[i] && a.heights[i] === b.heights[i]);
}

function spanBox(
  metrics: LineMetrics,
  start: number,
  end: number,
): { top: number; bottom: number } | null {
  const top = metrics.tops[start];
  const lastTop = metrics.tops[end];
  const lastHeight = metrics.heights[end];
  if (top === undefined || lastTop === undefined || lastHeight === undefined) return null;
  return { top, bottom: lastTop + lastHeight };
}

function lineAt(metrics: LineMetrics, y: number): number {
  let lo = 0;
  let hi = metrics.tops.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (metrics.tops[mid]! <= y) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

/** Links that keep reading order on both sides — the only safe scroll anchors. */
function orderedLinks(links: readonly CodeLink[]): CodeLink[] {
  const sorted = [...links].sort((a, b) => a.left.start - b.left.start);
  const best = sorted.map(() => 1);
  const prev = sorted.map(() => -1);
  for (let i = 0; i < sorted.length; i++) {
    for (let j = 0; j < i; j++) {
      if (sorted[j]!.right.end < sorted[i]!.right.start && best[j]! + 1 > best[i]!) {
        best[i] = best[j]! + 1;
        prev[i] = j;
      }
    }
  }
  let at = best.indexOf(Math.max(0, ...best));
  const chain: CodeLink[] = [];
  while (at >= 0) {
    chain.unshift(sorted[at]!);
    at = prev[at]!;
  }
  return chain;
}

/** Piecewise-linear map from one side's coordinate to the other's through anchor pairs. */
function mapAcross(anchors: readonly (readonly [number, number])[], from: Side, y: number): number {
  const src = from === 'left' ? 0 : 1;
  const dst = from === 'left' ? 1 : 0;
  for (let i = 1; i < anchors.length; i++) {
    const a = anchors[i - 1]!;
    const b = anchors[i]!;
    if (y <= b[src] || i === anchors.length - 1) {
      const span = b[src] - a[src];
      const t = span > 0 ? Math.min(1, Math.max(0, (y - a[src]) / span)) : 0;
      return a[dst] + t * (b[dst] - a[dst]);
    }
  }
  return y;
}

function ribbonPath(
  x0: number,
  top0: number,
  bottom0: number,
  x1: number,
  top1: number,
  bottom1: number,
): string {
  const mid = (x0 + x1) / 2;
  return [
    `M${x0} ${top0}`,
    `C${mid} ${top0} ${mid} ${top1} ${x1} ${top1}`,
    `L${x1} ${bottom1}`,
    `C${mid} ${bottom1} ${mid} ${bottom0} ${x0} ${bottom0}`,
    'Z',
  ].join(' ');
}

/** A span projected into the split, clamped to its pane's visible window. */
function project(box: PaneBox, span: { top: number; bottom: number }) {
  const top = box.sheetTop + span.top;
  const bottom = box.sheetTop + span.bottom;
  const above = bottom <= box.viewTop;
  const below = top >= box.viewBottom;
  const clampY = (y: number) => Math.min(box.viewBottom, Math.max(box.viewTop, y));
  if (above) return { top: box.viewTop, bottom: box.viewTop + 2, off: true };
  if (below) return { top: box.viewBottom - 2, bottom: box.viewBottom, off: true };
  return { top: clampY(top), bottom: clampY(bottom), off: false };
}

function linkState(id: string, hot: string | null, active: string | null): string | undefined {
  if (active === id) return 'active';
  if (hot === id) return 'hot';
  if (hot || active) return 'dim';
  return undefined;
}

function toneStyle(index: number): CSSProperties {
  return { '--split-tone': `var(--split-link-${index % TONES})` } as CSSProperties;
}

function lineLabel(start: number, end: number): string {
  return start === end ? `L${start + 1}` : `L${start + 1}–${end + 1}`;
}

function ScoreRing({ score }: Readonly<{ score: number }>) {
  const pct = Math.round(score * 100);
  return (
    <svg className="code-split__ring" viewBox="0 0 40 40" aria-hidden="true">
      <circle className="code-split__ring-track" cx="20" cy="20" r="16" pathLength={100} />
      <circle
        className="code-split__ring-fill"
        cx="20"
        cy="20"
        r="16"
        pathLength={100}
        strokeDasharray={`${pct} 100`}
      />
    </svg>
  );
}

/**
 * Memoized: the split re-renders on every scroll frame to move its ribbons,
 * and a pane's bands and code do not depend on the scroll position.
 */
const CodePane = memo(function CodePane({
  side,
  door,
  label,
  solution,
  text,
  lang,
  showLineNumbers,
  showLang,
  links,
  tones,
  hot,
  active,
  coverage,
  caption,
  refs,
  onMetrics,
  onHover,
  onPick,
  onScroll,
  onDrive,
  onRetry,
}: Readonly<{
  side: Side;
  door: MemoryRoomDoor;
  label: string;
  solution: MemoryRoomSolution | null;
  text: string | undefined;
  lang: string | undefined;
  showLineNumbers: boolean;
  showLang: boolean;
  links: readonly CodeLink[];
  tones: ReadonlyMap<string, number>;
  hot: string | null;
  active: string | null;
  coverage: { lines: number; linked: number } | null;
  caption: ReactNode;
  refs: PaneRefs;
  onMetrics: (side: Side, metrics: LineMetrics) => void;
  onHover: (id: string | null) => void;
  onPick: (id: string) => void;
  onScroll: (side: Side) => void;
  onDrive: (side: Side) => void;
  onRetry: () => void;
}>) {
  const [metrics, setMetrics] = useState<LineMetrics>();
  const metricsRef = useRef<LineMetrics | undefined>(undefined);

  useLayoutEffect(() => {
    const sheet = refs.sheet.current;
    if (!sheet || !text) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const base = sheet.getBoundingClientRect().top;
      const tops: number[] = [];
      const heights: number[] = [];
      sheet.querySelectorAll<HTMLElement>('.piece-code-line').forEach((line) => {
        const rect = line.getBoundingClientRect();
        tops.push(rect.top - base);
        heights.push(rect.height);
      });
      const next = { tops, heights, height: sheet.scrollHeight };
      if (sameMetrics(metricsRef.current, next)) return;
      metricsRef.current = next;
      setMetrics(next);
      onMetrics(side, next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    resize?.observe(sheet);
    // Shiki swaps the plain first paint for tokens; same lines, new nodes.
    const mutation = typeof MutationObserver === 'function' ? new MutationObserver(schedule) : null;
    mutation?.observe(sheet, { childList: true, subtree: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resize?.disconnect();
      mutation?.disconnect();
    };
  }, [onMetrics, refs.sheet, side, text, lang]);

  const linkFromPointer = (event: Readonly<{ clientY: number }>): CodeLink | undefined => {
    const sheet = refs.sheet.current;
    if (!sheet || !metrics) return undefined;
    const y = event.clientY - sheet.getBoundingClientRect().top;
    return linkAtLine(links, side, lineAt(metrics, y));
  };

  const covered =
    coverage && coverage.lines > 0 ? Math.round((coverage.linked / coverage.lines) * 100) : null;

  return (
    <section
      ref={refs.pane}
      className="code-split__pane"
      data-side={side}
      aria-label={`${label}: solution for ${door.title}`}
    >
      <header className="code-split__pane-head">
        {caption ? (
          <div className="code-split__pane-caption">{caption}</div>
        ) : (
          <>
            <span className="code-split__pane-side">{label}</span>
            <h3 className="code-split__pane-title">{door.title}</h3>
          </>
        )}
        <span className="code-split__pane-meta">
          {covered !== null ? (
            <span
              className="code-split__pane-cover"
              title={`${coverage!.linked} of ${coverage!.lines} lines match the other solution`}
            >
              <span className="code-split__pane-bar" aria-hidden="true">
                <span style={{ inlineSize: `${covered}%` }} />
              </span>
              {covered}% shared
            </span>
          ) : null}
          {showLang && lang ? (
            <span className="code-split__pane-lang">
              {resolveLanguageMeta(lang).short.toUpperCase()}
            </span>
          ) : null}
        </span>
      </header>

      {!solution ? (
        <div className="code-split__skeleton" role="status" aria-label="Loading the solution">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} style={{ inlineSize: `${[62, 78, 44, 86, 70, 52, 80, 38, 58][i]}%` }} />
          ))}
        </div>
      ) : text ? (
        <div
          ref={refs.scroll}
          className="code-split__scroll"
          tabIndex={0}
          role="group"
          aria-label={`${door.title} solution, scrollable`}
          onScroll={() => onScroll(side)}
          onWheel={() => onDrive(side)}
          onPointerDown={() => onDrive(side)}
          onTouchStart={() => onDrive(side)}
          onKeyDown={() => onDrive(side)}
        >
          <div
            ref={refs.sheet}
            className="code-split__sheet"
            onPointerMove={(event) => onHover(linkFromPointer(event)?.id ?? null)}
            onPointerLeave={() => onHover(null)}
            onClick={(event) => {
              // A drag that selected text is a copy, not a pick.
              if (window.getSelection()?.toString()) return;
              const link = linkFromPointer(event);
              if (link) onPick(link.id);
            }}
          >
            <div className="code-split__bands" aria-hidden="true">
              {metrics
                ? links.flatMap((link) => {
                    const span = link[side];
                    const box = spanBox(metrics, span.start, span.end);
                    if (!box) return [];
                    const tone = tones.get(link.id) ?? 0;
                    const number = link.id.replace('link-', '');
                    return [
                      <div
                        key={link.id}
                        className="code-split__band"
                        data-strength={link.strength}
                        data-state={linkState(link.id, hot, active)}
                        style={{ ...toneStyle(tone), top: box.top, height: box.bottom - box.top }}
                      >
                        <span className="code-split__tag">{number}</span>
                      </div>,
                      ...link.gaps[side].flatMap((line) => {
                        const gap = spanBox(metrics, line, line);
                        return gap ? (
                          <div
                            key={`${link.id}:gap:${line}`}
                            className="code-split__gap"
                            data-state={linkState(link.id, hot, active)}
                            style={{
                              ...toneStyle(tone),
                              top: gap.top,
                              height: gap.bottom - gap.top,
                            }}
                          />
                        ) : (
                          []
                        );
                      }),
                    ];
                  })
                : null}
            </div>
            <HighlightedCode code={text} lang={lang ?? 'go'} gutter={showLineNumbers} wrap />
          </div>
        </div>
      ) : solution.unreachable ? (
        <p className="code-split__status" role="status">
          The solution couldn’t load — the content service is unreachable.{' '}
          <button type="button" className="code-split__retry" onClick={onRetry}>
            Try again
          </button>
        </p>
      ) : solution.locked ? (
        <div className="code-split__status code-split__status--locked" role="status">
          <p>{LOCKED_SOLUTION_COPY[lockChipKind(solution.unlock)]}</p>
          <ContentLockChip unlock={solution.unlock} itemKind="problem" />
        </div>
      ) : (
        <p className="code-split__status" role="status">
          No solution is published for this problem yet.
        </p>
      )}
    </section>
  );
});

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
}: Readonly<{
  left: MemoryRoomDoor;
  /** Null until a second problem is picked: the left solution shows alone. */
  right: MemoryRoomDoor | null;
  onSwap: () => void;
  /** Offered when nothing lines up: a host that can compare the approaches instead. */
  onApproach?: () => void;
  /** Pane names; the dialog flips them when the sides are swapped. */
  labels?: readonly [string, string];
  /** Replaces a pane's name and title in its header (the Memory Rooms plaque). */
  caption?: (door: MemoryRoomDoor, side: CodeSplitSide) => ReactNode;
  /** What the empty right pane says before a second problem is picked. */
  emptyHint?: ReactNode;
  /** Adds a close control; Escape clears a picked part first, then closes. */
  onClose?: () => void;
  /** The dialog asks this before Escape closes it; true means it was consumed. */
  controlRef?: MutableRefObject<CodeSplitControl | null>;
}>) {
  const { solution: leftSolution, retry: retryLeft } = useMemoryRoomSolution(left);
  const { solution: rightSolution, retry: retryRight } = useMemoryRoomSolution(right);
  const leftCaption = useMemo(() => caption?.(left, 'left'), [caption, left]);
  const rightCaption = useMemo(
    () => (right ? caption?.(right, 'right') : undefined),
    [caption, right],
  );
  const reducedMotion = useReducedMotion();
  const [lang, setLang] = useState<string>();
  const [showLineNumbers, setShowLineNumbers] = useState(false);
  const [linked, setLinked] = useState(true);
  const [hot, setHot] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<Partial<Record<Side, LineMetrics>>>({});
  const [geometry, setGeometry] = useState<Geometry>();

  const splitRef = useRef<HTMLDivElement>(null);
  const partsRef = useRef<HTMLOListElement>(null);
  // One identity each for the split's life, so the memoized panes are not
  // re-rendered by a fresh refs object every scroll frame.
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
  refsRef.current = { left: leftRefs, right: rightRefs };
  const driver = useRef<Side | null>(null);
  const frame = useRef(0);

  // Only languages a pane can actually show: each pane keeps to its primary
  // approach, so an alternate approach's port is not on offer.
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
  // One language for both panes, so the shapes being matched are comparable.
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

  // Keyed on the texts, not the variant objects: a refetch that hands back
  // the same code must not recompute the match or drop a picked part.
  const leftText = leftVariant?.text;
  const leftLang = leftVariant?.lang;
  const rightText = rightVariant?.text;
  const rightLang = rightVariant?.lang;
  const leftShare = codePaneShare(leftText, rightText);
  const similarity: CodeSimilarity | null = useMemo(
    () =>
      leftText && rightText
        ? compareCode({ text: leftText, lang: leftLang }, { text: rightText, lang: rightLang })
        : null,
    [leftLang, leftText, rightLang, rightText],
  );
  const links = useMemo(() => similarity?.links ?? [], [similarity]);
  const tones = useMemo(() => new Map(links.map((link, index) => [link.id, index])), [links]);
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

  const onMetrics = useCallback((side: Side, next: LineMetrics) => {
    setMetrics((current) => (current[side] === next ? current : { ...current, [side]: next }));
  }, []);

  const measureGeometry = useCallback(() => {
    frame.current = 0;
    const split = splitRef.current;
    const { left: l, right: r } = refsRef.current;
    if (!split || !l.pane.current || !r.pane.current) return;
    const base = split.getBoundingClientRect();
    const box = (refs: PaneRefs, side: Side): PaneBox | null => {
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
      setGeometry(undefined);
      return;
    }
    const next = { width: base.width, height: base.height, left: leftBox, right: rightBox };
    setGeometry((current) => (sameGeometry(current, next) ? current : next));
  }, []);

  const scheduleGeometry = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(measureGeometry);
  }, [measureGeometry]);

  useLayoutEffect(() => {
    measureGeometry();
    const split = splitRef.current;
    if (!split || typeof ResizeObserver !== 'function') return;
    const observer = new ResizeObserver(scheduleGeometry);
    observer.observe(split);
    // A pane header that grows after mount (a room caption loading in) moves
    // its scroller without resizing the split.
    for (const side of ['left', 'right'] as const) {
      const scroll = refsRef.current[side].scroll.current;
      if (scroll) observer.observe(scroll);
    }
    return () => {
      observer.disconnect();
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [measureGeometry, scheduleGeometry, metrics, settled]);

  const anchors = useMemo(() => {
    const l = metrics.left;
    const r = metrics.right;
    if (!l || !r) return null;
    const out: [number, number][] = [[0, 0]];
    for (const link of orderedLinks(links)) {
      const a = spanBox(l, link.left.start, link.left.end);
      const b = spanBox(r, link.right.start, link.right.end);
      if (!a || !b) continue;
      const last = out[out.length - 1]!;
      if (a.top >= last[0] && b.top >= last[1]) out.push([a.top, b.top]);
      if (a.bottom >= a.top && b.bottom >= b.top) out.push([a.bottom, b.bottom]);
    }
    const last = out[out.length - 1]!;
    out.push([Math.max(l.height, last[0]), Math.max(r.height, last[1])]);
    return out;
  }, [links, metrics.left, metrics.right]);

  const syncFrom = useCallback(
    (from: Side) => {
      const { left: l, right: r } = refsRef.current;
      const ls = l.scroll.current;
      const rs = r.scroll.current;
      if (!ls || !rs || !anchors || !l.sheet.current || !r.sheet.current) return;
      const maxL = ls.scrollHeight - ls.clientHeight;
      const maxR = rs.scrollHeight - rs.clientHeight;
      if (maxL <= 0 || maxR <= 0) return;
      // Each shared part becomes "centred here ⇔ centred there", in scroll
      // space. Kept only while strictly rising on both sides, the map is
      // monotone and continuous, and both panes meet at the top and the end.
      const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));
      const points: [number, number][] = [[0, 0]];
      for (const [yl, yr] of anchors) {
        const sl = clamp(l.sheet.current.offsetTop + yl - ls.clientHeight / 2, maxL);
        const sr = clamp(r.sheet.current.offsetTop + yr - rs.clientHeight / 2, maxR);
        const last = points[points.length - 1]!;
        if (sl > last[0] && sr > last[1] && sl < maxL && sr < maxR) points.push([sl, sr]);
      }
      points.push([maxL, maxR]);
      const src = from === 'left' ? ls : rs;
      const dst = from === 'left' ? rs : ls;
      dst.scrollTop = mapAcross(points, from, src.scrollTop);
    },
    [anchors],
  );

  const onScroll = useCallback(
    (side: Side) => {
      if (linked && driver.current === side) syncFrom(side);
      scheduleGeometry();
    },
    [linked, scheduleGeometry, syncFrom],
  );

  const onDrive = useCallback((side: Side) => {
    driver.current = side;
  }, []);

  const reveal = useCallback(
    (link: CodeLink) => {
      driver.current = null;
      for (const side of ['left', 'right'] as const) {
        const refs = refsRef.current[side];
        const scroll = refs.scroll.current;
        const sheet = refs.sheet.current;
        const sideMetrics = metrics[side];
        if (!scroll || !sheet || !sideMetrics) continue;
        const box = spanBox(sideMetrics, link[side].start, link[side].end);
        if (!box) continue;
        const height = box.bottom - box.top;
        // Short parts sit a third of the way down; tall ones start at the top.
        const lead = height < scroll.clientHeight * 0.6 ? scroll.clientHeight * 0.3 : 12;
        const top = Math.max(0, sheet.offsetTop + box.top - lead);
        if (typeof scroll.scrollTo === 'function') {
          scroll.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
        } else {
          scroll.scrollTop = top;
        }
      }
    },
    [metrics, reducedMotion],
  );

  const pick = useCallback(
    (id: string) => {
      const link = links.find((candidate) => candidate.id === id);
      if (!link) return;
      setActive(id);
      reveal(link);
      partsRef.current
        ?.querySelector<HTMLElement>(`[data-link="${id}"]`)
        ?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    },
    [links, reveal],
  );

  const step = useCallback(
    (delta: number): boolean => {
      if (!links.length) return false;
      const at = links.findIndex((link) => link.id === active);
      const next =
        at < 0
          ? delta > 0
            ? links[0]!
            : links[links.length - 1]!
          : links[(at + delta + links.length) % links.length]!;
      pick(next.id);
      return true;
    },
    [active, links, pick],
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

  // Escape closes a page-hosted split from anywhere, as the old compare did.
  // A dialog host passes no `onClose` and asks `controlRef` instead.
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

  // `[` and `]` belong to the workspace (previous / next problem) everywhere
  // else, so the split only takes them from inside itself — this handler runs
  // before the workspace's window listener and marks the event handled.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== '[' && event.key !== ']') return;
    if (isEditableTarget(event.target) || event.nativeEvent.isComposing) return;
    // Nothing to step: leave the key to the workspace (previous / next problem).
    if (step(event.key === ']' ? 1 : -1)) event.preventDefault();
  };

  const toggleLinked = () => {
    const next = !linked;
    setLinked(next);
    if (next) syncFrom('left');
  };

  const strengths = useMemo(
    () => (['same', 'close', 'idea'] as const).filter((s) => links.some((l) => l.strength === s)),
    [links],
  );

  const ribbons =
    geometry && metrics.left && metrics.right
      ? links.flatMap((link) => {
          const a = spanBox(metrics.left!, link.left.start, link.left.end);
          const b = spanBox(metrics.right!, link.right.start, link.right.end);
          if (!a || !b) return [];
          const l = project(geometry.left, a);
          const r = project(geometry.right, b);
          // Both ends scrolled out of view: nothing on screen to join.
          if (l.off && r.off) return [];
          const x0 = geometry.left.edge;
          const x1 = geometry.right.edge;
          return [
            <g
              key={link.id}
              className="code-split__ribbon"
              data-strength={link.strength}
              data-state={linkState(link.id, hot, active)}
              data-off={l.off || r.off ? 'true' : undefined}
              style={toneStyle(tones.get(link.id) ?? 0)}
              onPointerEnter={() => setHot(link.id)}
              onPointerLeave={() => setHot(null)}
              onClick={() => pick(link.id)}
            >
              <path d={ribbonPath(x0, l.top, l.bottom, x1, r.top, r.bottom)} />
              <rect x={x0} y={l.top} width={3} height={Math.max(2, l.bottom - l.top)} rx={1.5} />
              <rect
                x={x1 - 3}
                y={r.top}
                width={3}
                height={Math.max(2, r.bottom - r.top)}
                rx={1.5}
              />
            </g>,
          ];
        })
      : null;

  const pct = similarity ? Math.round(similarity.score * 100) : 0;
  const verdict = similarity ? similarityVerdict(similarity.score) : '';
  const activeLink = links.find((link) => link.id === active);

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
                    ? `${countLabel(links.length, 'matching part')} · ${similarity.left.linked} of ${similarity.left.lines} lines`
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
            title={showLineNumbers ? 'Hide line numbers' : 'Show line numbers'}
            onClick={() => setShowLineNumbers((shown) => !shown)}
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
                title={linked ? 'Scroll each side on its own' : 'Scroll both sides together'}
                onClick={toggleLinked}
              >
                {linked ? <Link2 aria-hidden="true" /> : <Link2Off aria-hidden="true" />}
                <span>Linked scroll</span>
              </button>
              <button type="button" className="code-split__tool" onClick={onSwap}>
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
        <CodePane
          side="left"
          door={left}
          label={labels[0]}
          solution={leftSolution}
          text={leftVariant?.text}
          lang={leftVariant?.lang}
          showLineNumbers={showLineNumbers}
          showLang={languages.length <= 1}
          links={links}
          tones={tones}
          hot={hot}
          active={active}
          coverage={similarity?.left ?? null}
          caption={leftCaption}
          refs={leftRefs}
          onMetrics={onMetrics}
          onHover={setHot}
          onPick={pick}
          onScroll={onScroll}
          onDrive={onDrive}
          onRetry={retryLeft}
        />
        {right ? (
          <>
            <div className="code-split__gutter" aria-hidden="true" />
            <CodePane
              side="right"
              door={right}
              label={labels[1]}
              solution={rightSolution}
              text={rightVariant?.text}
              lang={rightVariant?.lang}
              showLineNumbers={showLineNumbers}
              showLang={languages.length <= 1}
              links={links}
              tones={tones}
              hot={hot}
              active={active}
              coverage={similarity?.right ?? null}
              caption={rightCaption}
              refs={rightRefs}
              onMetrics={onMetrics}
              onHover={setHot}
              onPick={pick}
              onScroll={onScroll}
              onDrive={onDrive}
              onRetry={retryRight}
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
        {geometry ? (
          <svg
            className="code-split__edges"
            width={geometry.width}
            height={geometry.height}
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            aria-hidden="true"
          >
            {ribbons}
          </svg>
        ) : null}
      </div>

      {similarity ? (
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
      ) : null}
    </div>
  );
}
