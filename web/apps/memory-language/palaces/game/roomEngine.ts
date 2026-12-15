export type Point = { x: number; y: number };
export type Rect = { x: number; y: number; width: number; height: number };

export type ViewTransform = {
  scale: number;
  offsetX: number;
  offsetY: number;
  visibleWidth: number;
  visibleHeight: number;
  camera: Point;
};

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export const containsPoint = (rect: Rect, point: Point) =>
  point.x >= rect.x &&
  point.x <= rect.x + rect.width &&
  point.y >= rect.y &&
  point.y <= rect.y + rect.height;

const intersectsCircle = (rect: Rect, point: Point, radius: number) => {
  const nearestX = clamp(point.x, rect.x, rect.x + rect.width);
  const nearestY = clamp(point.y, rect.y, rect.y + rect.height);
  return Math.hypot(point.x - nearestX, point.y - nearestY) < radius;
};

export const canStand = (point: Point, radius: number, bounds: Rect, obstacles: readonly Rect[]) =>
  point.x - radius >= bounds.x &&
  point.x + radius <= bounds.x + bounds.width &&
  point.y - radius >= bounds.y &&
  point.y + radius <= bounds.y + bounds.height &&
  obstacles.every((obstacle) => !intersectsCircle(obstacle, point, radius));

export const normalizeMovement = (x: number, y: number): Point => {
  const magnitude = Math.hypot(x, y);
  if (magnitude <= 1) return { x, y };
  return { x: x / magnitude, y: y / magnitude };
};

const GEOMETRY_EPSILON = 1e-7;
const MAX_KINEMATIC_STEPS = 96;
const COLLISION_SEARCH_STEPS = 14;

const distanceSquaredToSegment = (point: Point, start: Point, end: Point) => {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;
  const lengthSquared = deltaX * deltaX + deltaY * deltaY;
  if (lengthSquared <= GEOMETRY_EPSILON) {
    return (point.x - start.x) ** 2 + (point.y - start.y) ** 2;
  }
  const amount = clamp(
    ((point.x - start.x) * deltaX + (point.y - start.y) * deltaY) / lengthSquared,
    0,
    1,
  );
  const nearestX = start.x + deltaX * amount;
  const nearestY = start.y + deltaY * amount;
  return (point.x - nearestX) ** 2 + (point.y - nearestY) ** 2;
};

const distanceSquaredToRect = (point: Point, rect: Rect) => {
  const deltaX =
    point.x < rect.x
      ? rect.x - point.x
      : point.x > rect.x + rect.width
        ? point.x - (rect.x + rect.width)
        : 0;
  const deltaY =
    point.y < rect.y
      ? rect.y - point.y
      : point.y > rect.y + rect.height
        ? point.y - (rect.y + rect.height)
        : 0;
  return deltaX * deltaX + deltaY * deltaY;
};

const segmentIntersectsRect = (start: Point, end: Point, rect: Rect) => {
  let minimumAmount = 0;
  let maximumAmount = 1;
  const delta = { x: end.x - start.x, y: end.y - start.y };
  const axes = [
    { origin: start.x, movement: delta.x, minimum: rect.x, maximum: rect.x + rect.width },
    { origin: start.y, movement: delta.y, minimum: rect.y, maximum: rect.y + rect.height },
  ];

  for (const axis of axes) {
    if (Math.abs(axis.movement) <= GEOMETRY_EPSILON) {
      if (axis.origin < axis.minimum || axis.origin > axis.maximum) return false;
      continue;
    }
    let entry = (axis.minimum - axis.origin) / axis.movement;
    let exit = (axis.maximum - axis.origin) / axis.movement;
    if (entry > exit) [entry, exit] = [exit, entry];
    minimumAmount = Math.max(minimumAmount, entry);
    maximumAmount = Math.min(maximumAmount, exit);
    if (minimumAmount > maximumAmount) return false;
  }
  return maximumAmount >= 0 && minimumAmount <= 1;
};

const segmentRectDistanceSquared = (start: Point, end: Point, rect: Rect) => {
  if (segmentIntersectsRect(start, end, rect)) return 0;
  const corners = [
    { x: rect.x, y: rect.y },
    { x: rect.x + rect.width, y: rect.y },
    { x: rect.x, y: rect.y + rect.height },
    { x: rect.x + rect.width, y: rect.y + rect.height },
  ];
  return Math.min(
    distanceSquaredToRect(start, rect),
    distanceSquaredToRect(end, rect),
    ...corners.map((corner) => distanceSquaredToSegment(corner, start, end)),
  );
};

const furthestWalkablePoint = (
  start: Point,
  delta: Point,
  radius: number,
  bounds: Rect,
  obstacles: readonly Rect[],
) => {
  const target = { x: start.x + delta.x, y: start.y + delta.y };
  if (isWalkableSegment(start, target, radius, bounds, obstacles)) return target;

  let safeAmount = 0;
  let blockedAmount = 1;
  for (let iteration = 0; iteration < COLLISION_SEARCH_STEPS; iteration += 1) {
    const amount = (safeAmount + blockedAmount) / 2;
    const candidate = {
      x: start.x + delta.x * amount,
      y: start.y + delta.y * amount,
    };
    if (isWalkableSegment(start, candidate, radius, bounds, obstacles)) {
      safeAmount = amount;
    } else {
      blockedAmount = amount;
    }
  }
  return {
    x: start.x + delta.x * safeAmount,
    y: start.y + delta.y * safeAmount,
  };
};

const slideStep = (
  start: Point,
  delta: Point,
  radius: number,
  bounds: Rect,
  obstacles: readonly Rect[],
) => {
  const direct = furthestWalkablePoint(start, delta, radius, bounds, obstacles);
  const moved = { x: direct.x - start.x, y: direct.y - start.y };
  const deltaLengthSquared = delta.x * delta.x + delta.y * delta.y;
  const directAmount =
    deltaLengthSquared <= GEOMETRY_EPSILON
      ? 1
      : (moved.x * delta.x + moved.y * delta.y) / deltaLengthSquared;
  if (directAmount >= 1 - GEOMETRY_EPSILON) return direct;

  const remaining = {
    x: delta.x * (1 - Math.max(0, directAmount)),
    y: delta.y * (1 - Math.max(0, directAmount)),
  };
  const axisOrders = [
    ['x', 'y'],
    ['y', 'x'],
  ] as const;
  const candidates = axisOrders.map((order) => {
    let candidate = direct;
    for (const axis of order) {
      const axisDelta = {
        x: axis === 'x' ? remaining.x : 0,
        y: axis === 'y' ? remaining.y : 0,
      };
      candidate = furthestWalkablePoint(candidate, axisDelta, radius, bounds, obstacles);
    }
    return candidate;
  });

  return candidates.reduce((best, candidate) => {
    const bestProgress = (best.x - start.x) * delta.x + (best.y - start.y) * delta.y;
    const candidateProgress = (candidate.x - start.x) * delta.x + (candidate.y - start.y) * delta.y;
    if (candidateProgress > bestProgress + GEOMETRY_EPSILON) return candidate;
    if (Math.abs(candidateProgress - bestProgress) > GEOMETRY_EPSILON) return best;
    const bestDistance = distance(start, best);
    const candidateDistance = distance(start, candidate);
    return candidateDistance > bestDistance ? candidate : best;
  });
};

export const moveWithCollisions = (
  point: Point,
  delta: Point,
  radius: number,
  bounds: Rect,
  obstacles: readonly Rect[],
): Point => {
  if (Math.abs(delta.x) <= GEOMETRY_EPSILON && Math.abs(delta.y) <= GEOMETRY_EPSILON) {
    return { ...point };
  }
  const destination = { x: point.x + delta.x, y: point.y + delta.y };
  if (isWalkableSegment(point, destination, radius, bounds, obstacles)) {
    return destination;
  }

  const maxStepDistance = clamp(radius * 0.45, 4, 12);
  const steps = Math.min(
    MAX_KINEMATIC_STEPS,
    Math.max(1, Math.ceil(distance(point, destination) / maxStepDistance)),
  );
  const step = { x: delta.x / steps, y: delta.y / steps };
  let next = { ...point };
  for (let index = 0; index < steps; index += 1) {
    next = slideStep(next, step, radius, bounds, obstacles);
  }
  return next;
};

export const createViewTransform = (
  viewportWidth: number,
  viewportHeight: number,
  roomWidth: number,
  roomHeight: number,
  cameraTarget: Point,
): ViewTransform => {
  const safeWidth = Math.max(1, viewportWidth);
  const safeHeight = Math.max(1, viewportHeight);
  const scale = Math.max(safeWidth / roomWidth, safeHeight / roomHeight);
  const visibleWidth = safeWidth / scale;
  const visibleHeight = safeHeight / scale;
  const camera = {
    x:
      visibleWidth >= roomWidth
        ? roomWidth / 2
        : clamp(cameraTarget.x, visibleWidth / 2, roomWidth - visibleWidth / 2),
    y:
      visibleHeight >= roomHeight
        ? roomHeight / 2
        : clamp(cameraTarget.y, visibleHeight / 2, roomHeight - visibleHeight / 2),
  };

  return {
    scale,
    visibleWidth,
    visibleHeight,
    camera,
    offsetX: safeWidth / 2 - camera.x * scale,
    offsetY: safeHeight / 2 - camera.y * scale,
  };
};

export const screenToRoom = (point: Point, transform: ViewTransform): Point => ({
  x: (point.x - transform.offsetX) / transform.scale,
  y: (point.y - transform.offsetY) / transform.scale,
});

export const roomToScreen = (point: Point, transform: ViewTransform): Point => ({
  x: point.x * transform.scale + transform.offsetX,
  y: point.y * transform.scale + transform.offsetY,
});

export const isWalkableSegment = (
  start: Point,
  end: Point,
  radius: number,
  bounds: Rect,
  obstacles: readonly Rect[],
) => {
  if (!canStand(start, radius, bounds, obstacles) || !canStand(end, radius, bounds, obstacles)) {
    return false;
  }
  const radiusSquared = radius * radius;
  return obstacles.every(
    (obstacle) =>
      segmentRectDistanceSquared(start, end, obstacle) + GEOMETRY_EPSILON >= radiusSquared,
  );
};

export const findPath = (
  start: Point,
  destination: Point,
  radius: number,
  bounds: Rect,
  obstacles: readonly Rect[],
  cellSize = 40,
): Point[] => {
  if (!canStand(destination, radius, bounds, obstacles)) return [];
  if (isWalkableSegment(start, destination, radius, bounds, obstacles)) {
    return [destination];
  }

  const minimumX = bounds.x + radius;
  const maximumX = bounds.x + bounds.width - radius;
  const minimumY = bounds.y + radius;
  const maximumY = bounds.y + bounds.height - radius;
  const columns = Math.max(2, Math.ceil((maximumX - minimumX) / cellSize) + 1);
  const rows = Math.max(2, Math.ceil((maximumY - minimumY) / cellSize) + 1);
  const points: Point[] = [];
  const walkable: boolean[] = [];

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const point = {
        x: Math.min(maximumX, minimumX + column * cellSize),
        y: Math.min(maximumY, minimumY + row * cellSize),
      };
      points.push(point);
      walkable.push(canStand(point, radius, bounds, obstacles));
    }
  }

  const nearestIndex = (target: Point) => {
    let best = -1;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (let index = 0; index < points.length; index += 1) {
      if (
        !walkable[index] ||
        !isWalkableSegment(target, points[index]!, radius, bounds, obstacles)
      ) {
        continue;
      }
      const nextDistance = distance(points[index]!, target);
      if (nextDistance < bestDistance) {
        best = index;
        bestDistance = nextDistance;
      }
    }
    return best;
  };

  const startIndex = nearestIndex(start);
  const goalIndex = nearestIndex(destination);
  if (startIndex < 0 || goalIndex < 0) return [];

  const open = new Set<number>([startIndex]);
  const cameFrom = new Int32Array(points.length).fill(-1);
  const gScore = new Float64Array(points.length).fill(Number.POSITIVE_INFINITY);
  const fScore = new Float64Array(points.length).fill(Number.POSITIVE_INFINITY);
  gScore[startIndex] = 0;
  fScore[startIndex] = distance(points[startIndex]!, points[goalIndex]!);

  const offsets = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const;

  while (open.size > 0) {
    let current = -1;
    let currentScore = Number.POSITIVE_INFINITY;
    for (const index of open) {
      if (fScore[index]! < currentScore) {
        current = index;
        currentScore = fScore[index]!;
      }
    }
    if (current === goalIndex) break;
    open.delete(current);

    const currentColumn = current % columns;
    const currentRow = Math.floor(current / columns);
    for (const [offsetX, offsetY] of offsets) {
      const column = currentColumn + offsetX;
      const row = currentRow + offsetY;
      if (column < 0 || row < 0 || column >= columns || row >= rows) continue;
      const neighbor = row * columns + column;
      if (!walkable[neighbor]) continue;
      if (!isWalkableSegment(points[current]!, points[neighbor]!, radius, bounds, obstacles)) {
        continue;
      }
      if (offsetX !== 0 && offsetY !== 0) {
        const horizontal = currentRow * columns + column;
        const vertical = row * columns + currentColumn;
        if (!walkable[horizontal] || !walkable[vertical]) continue;
      }
      const tentative = gScore[current]! + distance(points[current]!, points[neighbor]!);
      if (tentative >= gScore[neighbor]!) continue;
      cameFrom[neighbor] = current;
      gScore[neighbor] = tentative;
      fScore[neighbor] = tentative + distance(points[neighbor]!, points[goalIndex]!);
      open.add(neighbor);
    }
  }

  if (goalIndex !== startIndex && cameFrom[goalIndex]! < 0) return [];
  const raw: Point[] = [];
  let current = goalIndex;
  while (current >= 0 && current !== startIndex) {
    raw.push(points[current]!);
    current = cameFrom[current]!;
  }
  raw.reverse();
  raw.unshift(points[startIndex]!);
  raw.push(destination);

  const smoothed: Point[] = [];
  let anchor = start;
  for (let index = 0; index < raw.length;) {
    let furthest = -1;
    for (let candidate = raw.length - 1; candidate >= index; candidate -= 1) {
      if (isWalkableSegment(anchor, raw[candidate]!, radius, bounds, obstacles)) {
        furthest = candidate;
        break;
      }
    }
    if (furthest < 0) return [];
    smoothed.push(raw[furthest]!);
    anchor = raw[furthest]!;
    index = furthest + 1;
  }
  return smoothed;
};
