import type { PalaceDefinition } from '../../palaces';
import { paintedRegion } from '../atlasPaintings';
import type { Facing, RoomArtDirection, SpriteAtlasDefinition } from '../roomArt';
import type { Point } from '../roomEngine';
import type { BoundedCanvasCache } from './canvasCache';

export type AssetMap = ReadonlyMap<string, HTMLImageElement>;

export type CharacterRenderState = {
  player: Point;
  bit: Point;
  facing: Facing;
  moving: boolean;
  assets: AssetMap;
  time: number;
  reducedMotion: boolean;
  depthScale?: (y: number) => number;
};

export type RoomRenderState = CharacterRenderState & {
  palace: PalaceDefinition;
  roomArt: RoomArtDirection;
  completed: ReadonlySet<string>;
  nearestSceneId: string | null;
  guidedSceneId: string | null;
  routeDestination: Point | null;
  staticCache?: BoundedCanvasCache;
};

/** Converts `#rrggbb` hex strings to `rgba(...)`, passing other colors through unchanged. */
export const rgba = (color: string, alpha: number) => {
  const match = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color);
  if (!match) return color;
  return `rgba(${parseInt(match[1]!, 16)}, ${parseInt(match[2]!, 16)}, ${parseInt(match[3]!, 16)}, ${alpha})`;
};

/** Traces a rounded-rectangle subpath clamped to half the minimum box dimension. */
export const roundRect = (
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) => {
  context.beginPath();
  context.roundRect(x, y, width, height, Math.min(radius, width / 2, height / 2));
};

/** Traces a closed polygon path from ordered vertices. */
export const polygon = (context: CanvasRenderingContext2D, points: readonly Point[]) => {
  context.beginPath();
  points.forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.closePath();
};

/** Deterministic non-negative integer hash for scene/resident styling variation. */
export const identitySeed = (value: string) => {
  let hash = 0;
  for (const character of value) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return hash;
};

/** How far a painting with empty space under it may float above its shadow. */
const MAX_SPRITE_LIFT = 10;

/**
 * Renders a sprite cell or normalized sub-region if its texture atlas image has loaded.
 * An object painted past its cell is drawn whole, at the cell's scale unless that
 * would overflow the target box.
 */
export const drawAtlasSprite = (
  context: CanvasRenderingContext2D,
  assets: AssetMap,
  sprite: SpriteAtlasDefinition | undefined,
  x: number,
  y: number,
  width: number,
  height: number,
) => {
  if (!sprite) return false;
  const image = assets.get(sprite.src);
  if (!image?.complete || image.naturalWidth < 1) return false;
  const cellWidth = image.naturalWidth / sprite.columns;
  const cellHeight = image.naturalHeight / sprite.rows;
  const column = sprite.index % sprite.columns;
  const row = Math.floor(sprite.index / sprite.columns) % sprite.rows;
  const sourceX = sprite.region ? sprite.region.x * image.naturalWidth : column * cellWidth;
  const sourceY = sprite.region ? sprite.region.y * image.naturalHeight : row * cellHeight;
  const sourceWidth = sprite.region ? sprite.region.width * image.naturalWidth : cellWidth;
  const sourceHeight = sprite.region ? sprite.region.height * image.naturalHeight : cellHeight;
  const sourceRatio = sourceWidth / sourceHeight;
  const targetRatio = width / height;
  const drawWidth = sourceRatio > targetRatio ? width : height * sourceRatio;
  const drawHeight = sourceRatio > targetRatio ? width / sourceRatio : height;
  const painted = paintedRegion(sprite);
  if (painted) {
    const paintedWidth = painted.width * image.naturalWidth;
    const paintedHeight = painted.height * image.naturalHeight;
    const paintedY = painted.y * image.naturalHeight;
    const scale = Math.min(drawWidth / cellWidth, width / paintedWidth, height / paintedHeight);
    const spaceBelow = Math.max(0, sourceY + sourceHeight - (paintedY + paintedHeight)) * scale;
    const lift = Math.min(spaceBelow, MAX_SPRITE_LIFT);
    context.drawImage(
      image,
      painted.x * image.naturalWidth,
      paintedY,
      paintedWidth,
      paintedHeight,
      x - (paintedWidth * scale) / 2,
      y - lift - paintedHeight * scale,
      paintedWidth * scale,
      paintedHeight * scale,
    );
    return true;
  }
  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    x - drawWidth / 2,
    y - drawHeight,
    drawWidth,
    drawHeight,
  );
  return true;
};
