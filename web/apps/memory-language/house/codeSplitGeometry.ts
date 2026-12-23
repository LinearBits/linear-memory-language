import type { CodeLink } from '@/lib/echoes/pairSimilarity';

export type CodeSplitSide = 'left' | 'right';

export type LineMetrics = Readonly<{
  tops: readonly number[];
  heights: readonly number[];
  height: number;
}>;

export type PaneBox = Readonly<{
  edge: number;
  viewTop: number;
  viewBottom: number;
  sheetTop: number;
}>;

export type SplitGeometry = Readonly<{
  width: number;
  height: number;
  left: PaneBox;
  right: PaneBox;
}>;

export type ScrollAnchorPoint = readonly [number, number];

export function codePaneShare(left: string | undefined, right: string | undefined): number {
  if (!left || !right) return 50;
  const longestLine = (code: string) =>
    code
      .split('\n')
      .reduce((longest, line) => Math.max(longest, line.replace(/\t/g, '    ').length), 24);
  const leftWidth = longestLine(left);
  const rightWidth = longestLine(right);
  return Math.round(Math.min(0.65, Math.max(0.35, leftWidth / (leftWidth + rightWidth))) * 100);
}

export function samePaneBox(a: PaneBox, b: PaneBox): boolean {
  return (
    a.edge === b.edge &&
    a.viewTop === b.viewTop &&
    a.viewBottom === b.viewBottom &&
    a.sheetTop === b.sheetTop
  );
}

export function sameGeometry(a: SplitGeometry | undefined, b: SplitGeometry): boolean {
  return (
    !!a &&
    a.width === b.width &&
    a.height === b.height &&
    samePaneBox(a.left, b.left) &&
    samePaneBox(a.right, b.right)
  );
}

export function sameMetrics(a: LineMetrics | undefined, b: LineMetrics): boolean {
  if (!a || a.height !== b.height || a.tops.length !== b.tops.length) return false;
  for (let i = 0; i < a.tops.length; i += 1) {
    if (a.tops[i] !== b.tops[i] || a.heights[i] !== b.heights[i]) return false;
  }
  return true;
}

export function spanBox(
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

export function lineAt(metrics: LineMetrics, y: number): number {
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
export function orderedLinks(links: readonly CodeLink[]): CodeLink[] {
  const sorted = [...links].sort((a, b) => a.left.start - b.left.start);
  const best = new Int32Array(sorted.length).fill(1);
  const prev = new Int32Array(sorted.length).fill(-1);
  let bestIdx = 0;
  let bestVal = 0;
  for (let i = 0; i < sorted.length; i += 1) {
    const rightStart = sorted[i]!.right.start;
    for (let j = 0; j < i; j += 1) {
      if (sorted[j]!.right.end < rightStart && best[j]! + 1 > best[i]!) {
        best[i] = best[j]! + 1;
        prev[i] = j;
      }
    }
    if (best[i]! > bestVal) {
      bestVal = best[i]!;
      bestIdx = i;
    }
  }
  if (!sorted.length) return [];
  const chain: CodeLink[] = [];
  for (let at = bestIdx; at >= 0; at = prev[at]!) chain.push(sorted[at]!);
  chain.reverse();
  return chain;
}

export function buildAnchors(
  links: readonly CodeLink[],
  leftMetrics: LineMetrics | undefined,
  rightMetrics: LineMetrics | undefined,
): ScrollAnchorPoint[] | null {
  if (!leftMetrics || !rightMetrics) return null;
  const out: ScrollAnchorPoint[] = [[0, 0]];
  for (const link of orderedLinks(links)) {
    const a = spanBox(leftMetrics, link.left.start, link.left.end);
    const b = spanBox(rightMetrics, link.right.start, link.right.end);
    if (!a || !b) continue;
    const last = out[out.length - 1]!;
    if (a.top >= last[0] && b.top >= last[1]) out.push([a.top, b.top]);
    if (a.bottom >= a.top && b.bottom >= b.top) out.push([a.bottom, b.bottom]);
  }
  const last = out[out.length - 1]!;
  out.push([Math.max(leftMetrics.height, last[0]), Math.max(rightMetrics.height, last[1])]);
  return out;
}

/**
 * Each shared part becomes "centred here ⇔ centred there", in scroll space.
 * Kept strictly increasing on both sides so mapping is monotone & continuous.
 */
export function buildScrollMap(
  anchors: readonly ScrollAnchorPoint[],
  leftOffset: number,
  rightOffset: number,
  leftClientH: number,
  rightClientH: number,
  maxL: number,
  maxR: number,
): ScrollAnchorPoint[] {
  const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));
  const points: ScrollAnchorPoint[] = [[0, 0]];
  for (const [yl, yr] of anchors) {
    const sl = clamp(leftOffset + yl - leftClientH / 2, maxL);
    const sr = clamp(rightOffset + yr - rightClientH / 2, maxR);
    const last = points[points.length - 1]!;
    if (sl > last[0] && sr > last[1] && sl < maxL && sr < maxR) points.push([sl, sr]);
  }
  points.push([maxL, maxR]);
  return points;
}

/** Piecewise-linear map across monotone anchor points using binary search. */
export function mapAcross(
  points: readonly ScrollAnchorPoint[],
  from: CodeSplitSide,
  y: number,
): number {
  if (points.length < 2) return y;
  const src = from === 'left' ? 0 : 1;
  const dst = from === 'left' ? 1 : 0;
  let lo = 1;
  let hi = points.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (points[mid]![src] >= y) hi = mid;
    else lo = mid + 1;
  }
  const a = points[lo - 1]!;
  const b = points[lo]!;
  const span = b[src] - a[src];
  const t = span > 0 ? Math.min(1, Math.max(0, (y - a[src]) / span)) : 0;
  return a[dst] + t * (b[dst] - a[dst]);
}

export function ribbonPath(
  x0: number,
  top0: number,
  bottom0: number,
  x1: number,
  top1: number,
  bottom1: number,
): string {
  const mid = (x0 + x1) / 2;
  return `M${x0} ${top0} C${mid} ${top0} ${mid} ${top1} ${x1} ${top1} L${x1} ${bottom1} C${mid} ${bottom1} ${mid} ${bottom0} ${x0} ${bottom0} Z`;
}

/** A span projected into the split, clamped to its pane's visible window. */
export function projectSpan(box: PaneBox, span: { top: number; bottom: number }) {
  const top = box.sheetTop + span.top;
  const bottom = box.sheetTop + span.bottom;
  if (bottom <= box.viewTop) return { top: box.viewTop, bottom: box.viewTop + 2, off: true };
  if (top >= box.viewBottom) return { top: box.viewBottom - 2, bottom: box.viewBottom, off: true };
  return {
    top: Math.min(box.viewBottom, Math.max(box.viewTop, top)),
    bottom: Math.min(box.viewBottom, Math.max(box.viewTop, bottom)),
    off: false,
  };
}

export function linkState(
  id: string,
  hot: string | null,
  active: string | null,
): string | undefined {
  if (active === id) return 'active';
  if (hot === id) return 'hot';
  if (hot || active) return 'dim';
  return undefined;
}

export function lineLabel(start: number, end: number): string {
  return start === end ? `L${start + 1}` : `L${start + 1}–${end + 1}`;
}

/**
 * Updates SVG ribbon geometry straight on the DOM so 60–120fps scrolling never
 * triggers React reconciliation across CodeSplit or its panes.
 */
export function paintRibbonElements(
  svg: SVGSVGElement | null,
  nodes: ReadonlyMap<string, SVGGElement>,
  links: readonly CodeLink[],
  metrics: Partial<Record<CodeSplitSide, LineMetrics>>,
  geometry: SplitGeometry | undefined,
): void {
  if (!svg || !geometry || !metrics.left || !metrics.right) return;
  const w = String(Math.round(geometry.width));
  const h = String(Math.round(geometry.height));
  if (svg.getAttribute('width') !== w) svg.setAttribute('width', w);
  if (svg.getAttribute('height') !== h) svg.setAttribute('height', h);
  const vb = `0 0 ${geometry.width} ${geometry.height}`;
  if (svg.getAttribute('viewBox') !== vb) svg.setAttribute('viewBox', vb);

  const x0 = geometry.left.edge;
  const x1 = geometry.right.edge;
  for (const link of links) {
    const group = nodes.get(link.id);
    if (!group) continue;
    const a = spanBox(metrics.left, link.left.start, link.left.end);
    const b = spanBox(metrics.right, link.right.start, link.right.end);
    if (!a || !b) {
      group.setAttribute('display', 'none');
      continue;
    }
    const l = projectSpan(geometry.left, a);
    const r = projectSpan(geometry.right, b);
    if (l.off && r.off) {
      group.setAttribute('display', 'none');
      continue;
    }
    if (group.hasAttribute('display')) group.removeAttribute('display');
    if (l.off || r.off) group.setAttribute('data-off', 'true');
    else group.removeAttribute('data-off');

    const path = group.firstElementChild as SVGPathElement | null;
    const leftRect = path?.nextElementSibling as SVGRectElement | null;
    const rightRect = leftRect?.nextElementSibling as SVGRectElement | null;
    if (path) path.setAttribute('d', ribbonPath(x0, l.top, l.bottom, x1, r.top, r.bottom));
    if (leftRect) {
      leftRect.setAttribute('x', String(x0));
      leftRect.setAttribute('y', String(l.top));
      leftRect.setAttribute('height', String(Math.max(2, l.bottom - l.top)));
    }
    if (rightRect) {
      rightRect.setAttribute('x', String(x1 - 3));
      rightRect.setAttribute('y', String(r.top));
      rightRect.setAttribute('height', String(Math.max(2, r.bottom - r.top)));
    }
  }
}
