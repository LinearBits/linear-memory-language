import {
  memo,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';
import { linkAtLine, type CodeLink } from '@/lib/echoes/pairSimilarity';
import { resolveLanguageMeta } from '@/lib/editor/languageCatalog';
import {
  lineAt,
  linkState,
  sameMetrics,
  spanBox,
  type CodeSplitSide,
  type LineMetrics,
} from './codeSplitGeometry';

export type PaneRefs = Readonly<{
  pane: RefObject<HTMLElement | null>;
  scroll: RefObject<HTMLDivElement | null>;
  sheet: RefObject<HTMLDivElement | null>;
}>;

const TONES = 6;
const SKELETON_WIDTHS = [62, 78, 44, 86, 70, 52, 80, 38, 58] as const;

export function toneStyle(index: number): CSSProperties {
  return { '--split-tone': `var(--split-link-${index % TONES})` } as CSSProperties;
}

/**
 * Memoized code pane: scrolling re-projects ribbons directly on SVG DOM nodes
 * and never re-renders this pane. Hover tracking deduplicates link IDs before
 * notifying the parent, and the MutationObserver watches only the code tree
 * (never the bands overlay) so highlighting changes never re-measure layout.
 */
export const CodeSplitPane = memo(function CodeSplitPane({
  side,
  title,
  label,
  loading,
  text,
  lang,
  showLang,
  links,
  tones,
  hot,
  active,
  coverage,
  caption,
  codeNode,
  statusNode,
  refs,
  onMetrics,
  onHover,
  onPick,
  onScroll,
  onDrive,
}: Readonly<{
  side: CodeSplitSide;
  title: string;
  label: string;
  loading: boolean;
  text: string | undefined;
  lang: string | undefined;
  showLang: boolean;
  links: readonly CodeLink[];
  tones: ReadonlyMap<string, number>;
  hot: string | null;
  active: string | null;
  coverage: { lines: number; linked: number } | null;
  caption: ReactNode;
  codeNode: ReactNode;
  statusNode: ReactNode;
  refs: PaneRefs;
  onMetrics: (side: CodeSplitSide, metrics: LineMetrics | undefined) => void;
  onHover: (id: string | null) => void;
  onPick: (id: string) => void;
  onScroll: (side: CodeSplitSide) => void;
  onDrive: (side: CodeSplitSide) => void;
}>) {
  const [metrics, setMetrics] = useState<LineMetrics>();
  const metricsRef = useRef<LineMetrics | undefined>(undefined);
  const codeHostRef = useRef<HTMLDivElement>(null);
  const lastHotRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const sheet = refs.sheet.current;
    const codeHost = codeHostRef.current;
    if (!sheet || !text) {
      metricsRef.current = undefined;
      setMetrics(undefined);
      onMetrics(side, undefined);
      return;
    }
    let frame = 0;
    const measure = () => {
      frame = 0;
      const base = sheet.getBoundingClientRect().top;
      const tops: number[] = [];
      const heights: number[] = [];
      const nodes = sheet.querySelectorAll<HTMLElement>('.piece-code-line');
      for (let i = 0; i < nodes.length; i += 1) {
        const rect = nodes[i]!.getBoundingClientRect();
        tops.push(rect.top - base);
        heights.push(rect.height);
      }
      const next: LineMetrics = { tops, heights, height: sheet.scrollHeight };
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
    // Shiki swaps plain first paint for tokens inside the code host only.
    const mutation =
      typeof MutationObserver === 'function' && codeHost ? new MutationObserver(schedule) : null;
    if (mutation && codeHost) mutation.observe(codeHost, { childList: true, subtree: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resize?.disconnect();
      mutation?.disconnect();
    };
  }, [onMetrics, refs.sheet, side, text, lang]);

  const linkFromPointer = (event: Readonly<{ clientY: number }>): CodeLink | undefined => {
    const sheet = refs.sheet.current;
    const current = metricsRef.current ?? metrics;
    if (!sheet || !current || !links.length) return undefined;
    const y = event.clientY - sheet.getBoundingClientRect().top;
    return linkAtLine(links, side, lineAt(current, y));
  };

  const handlePointerMove = (event: Readonly<{ clientY: number }>) => {
    const next = linkFromPointer(event)?.id ?? null;
    if (next === lastHotRef.current) return;
    lastHotRef.current = next;
    onHover(next);
  };

  const handlePointerLeave = () => {
    if (lastHotRef.current === null) return;
    lastHotRef.current = null;
    onHover(null);
  };

  const covered =
    coverage && coverage.lines > 0 ? Math.round((coverage.linked / coverage.lines) * 100) : null;

  return (
    <section
      ref={refs.pane}
      className="code-split__pane"
      data-side={side}
      aria-label={`${label}: solution for ${title}`}
    >
      <header className="code-split__pane-head">
        {caption ? (
          <div className="code-split__pane-caption">{caption}</div>
        ) : (
          <div className="code-split__pane-id">
            <span className="code-split__pane-side">{label}</span>
            <h3 className="code-split__pane-title">{title}</h3>
          </div>
        )}
        <span className="code-split__pane-meta">
          {covered !== null ? (
            <span
              className="code-split__pane-cover"
              title={`${coverage!.linked} of ${coverage!.lines} lines match the other solution`}
            >
              <span className="code-split__pane-bar" aria-hidden="true">
                <span style={{ transform: `scaleX(${covered / 100})` }} />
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

      {loading ? (
        <div className="code-split__skeleton" role="status" aria-label="Loading the solution">
          {SKELETON_WIDTHS.map((width, i) => (
            <span key={i} style={{ inlineSize: `${width}%` }} />
          ))}
        </div>
      ) : text ? (
        <div
          ref={refs.scroll}
          className="code-split__scroll"
          tabIndex={0}
          role="group"
          aria-label={`${title} solution, scrollable`}
          onScroll={() => onScroll(side)}
          onWheel={() => onDrive(side)}
          onPointerDown={() => onDrive(side)}
          onTouchStart={() => onDrive(side)}
          onKeyDown={() => onDrive(side)}
        >
          <div
            ref={refs.sheet}
            className="code-split__sheet"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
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
                    const state = linkState(link.id, hot, active);
                    return [
                      <div
                        key={link.id}
                        className="code-split__band"
                        data-strength={link.strength}
                        data-state={state}
                        style={{
                          ...toneStyle(tone),
                          top: box.top,
                          height: box.bottom - box.top,
                        }}
                      >
                        <span className="code-split__tag">{number}</span>
                      </div>,
                      ...link.gaps[side].flatMap((line) => {
                        const gap = spanBox(metrics, line, line);
                        return gap
                          ? [
                              <div
                                key={`${link.id}:gap:${line}`}
                                className="code-split__gap"
                                data-state={state}
                                style={{
                                  ...toneStyle(tone),
                                  top: gap.top,
                                  height: gap.bottom - gap.top,
                                }}
                              />,
                            ]
                          : [];
                      }),
                    ];
                  })
                : null}
            </div>
            <div ref={codeHostRef} className="code-split__code">
              {codeNode}
            </div>
          </div>
        </div>
      ) : (
        statusNode
      )}
    </section>
  );
});
