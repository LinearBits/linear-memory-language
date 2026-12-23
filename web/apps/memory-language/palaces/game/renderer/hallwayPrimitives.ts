import type { PalaceDefinition } from '../../palaces';
import { HALLWAY_HEIGHT, HALLWAY_HORIZON, type HallwayArtDirection } from '../hallwayArt';
import type { Point } from '../roomEngine';
import type { BoundedCanvasCache } from './canvasCache';
import { polygon, rgba, roundRect, type CharacterRenderState } from './canvasPrimitives';

export { polygon, rgba, roundRect };

export type HallwayRenderState = CharacterRenderState & {
  palace: PalaceDefinition;
  hallwayArt: HallwayArtDirection;
  completed: ReadonlySet<string>;
  nearestTargetId: string | null;
  guidedRoomIndex: number | null;
  routeDestination: Point | null;
  staticCache?: BoundedCanvasCache;
};

export const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum);

export const hallwayDepthScale = (y: number) => {
  const depth = clamp((y - HALLWAY_HORIZON) / (HALLWAY_HEIGHT - HALLWAY_HORIZON), 0, 1);
  return 0.7 + depth * 0.44;
};

export const fitLabel = (
  context: CanvasRenderingContext2D,
  label: string,
  maximumWidth: number,
) => {
  if (context.measureText(label).width <= maximumWidth) return label;
  let next = label;
  while (next.length > 4 && context.measureText(`${next}…`).width > maximumWidth) {
    next = next.slice(0, -1);
  }
  return `${next.trimEnd()}…`;
};

export const residentFill = (
  context: CanvasRenderingContext2D,
  fill: string,
  stroke = 'rgba(246,225,184,0.72)',
  lineWidth = 2.4,
) => {
  context.fillStyle = fill;
  context.fill();
  context.strokeStyle = stroke;
  context.lineWidth = lineWidth;
  context.stroke();
};
