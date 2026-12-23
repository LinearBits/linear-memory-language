import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CodeLink } from '@/lib/echoes/pairSimilarity';
import type { PaneRefs } from './CodeSplitPane';
import {
  buildAnchors,
  buildScrollMap,
  mapAcross,
  paintRibbonElements,
  sameGeometry,
  spanBox,
  type CodeSplitSide,
  type LineMetrics,
  type ScrollAnchorPoint,
  type SplitGeometry,
} from './codeSplitGeometry';

export function useCodeSplitGeometry({
  links,
  linked,
  settled,
  reducedMotion,
  leftItemId,
  rightItemId,
}: Readonly<{
  links: readonly CodeLink[];
  linked: boolean;
  settled: boolean;
  reducedMotion: boolean;
  leftItemId: string;
  rightItemId: string | undefined;
}>) {
  const [metrics, setMetrics] = useState<Partial<Record<CodeSplitSide, LineMetrics>>>({});
  const [hasGeometry, setHasGeometry] = useState(false);

  const splitRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ribbonNodesRef = useRef(new Map<string, SVGGElement>());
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

  linksRef.current = links;
  metricsRef.current = metrics;

  // Reset per-side scroll position & metrics when a new pair enters, keeping
  // the mounted left pane's code untouched when only the right neighbour changed.
  useEffect(() => {
    driver.current = null;
    if (leftScroll.current) leftScroll.current.scrollTop = 0;
    if (rightScroll.current) rightScroll.current.scrollTop = 0;
  }, [leftItemId, rightItemId]);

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
    paintRibbonElements(
      svgRef.current,
      ribbonNodesRef.current,
      linksRef.current,
      metricsRef.current,
      next,
    );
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

  const bindRibbon = useCallback((id: string, node: SVGGElement | null) => {
    if (node) ribbonNodesRef.current.set(id, node);
    else ribbonNodesRef.current.delete(id);
  }, []);

  return {
    splitRef,
    svgRef,
    leftRefs,
    rightRefs,
    hasGeometry,
    onMetrics,
    onScroll,
    onDrive,
    reveal,
    syncFrom,
    bindRibbon,
  };
}
