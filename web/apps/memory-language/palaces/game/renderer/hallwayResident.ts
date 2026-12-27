import type { HallwayResidentArt } from '../hallwayArt';
import { CITY_HALLWAY_RESIDENTS } from './hallwayCityResidents';
import { MANOR_HALLWAY_RESIDENTS } from './hallwayManorResidents';
import {
  fitLabel,
  hallwayDepthScale,
  rgba,
  roundRect,
  type HallwayRenderState,
} from './hallwayPrimitives';

const residentDrawers: Readonly<
  Record<
    HallwayResidentArt['kind'],
    (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => void
  >
> = {
  ...CITY_HALLWAY_RESIDENTS,
  ...MANOR_HALLWAY_RESIDENTS,
};

const EPITHET_FONT = '700 9.5px ui-sans-serif, system-ui, sans-serif';

export const drawHallwayResident = (
  context: CanvasRenderingContext2D,
  resident: HallwayResidentArt,
  state: HallwayRenderState,
) => {
  const depth = hallwayDepthScale(resident.point.y);
  const scale = resident.scale * depth;
  const bob = state.reducedMotion ? 0 : Math.sin(state.time / 530) * 1.8;
  context.save();
  context.fillStyle = 'rgba(0,0,0,0.38)';
  context.beginPath();
  context.ellipse(
    resident.point.x,
    resident.point.y + 4,
    40 * scale,
    14 * scale,
    0,
    0,
    Math.PI * 2,
  );
  context.fill();
  context.translate(resident.point.x, resident.point.y + bob);
  context.scale(resident.facing === 'left' ? -scale : scale, scale);
  context.lineJoin = 'round';
  context.lineCap = 'round';
  residentDrawers[resident.kind](context, resident);
  context.restore();

  const labelY = resident.point.y - 174 * scale;
  context.save();
  const epithet = resident.epithet.toUpperCase();
  context.font = EPITHET_FONT;
  const epithetWidth = context.measureText(epithet).width;
  context.font = '900 12px ui-sans-serif, system-ui, sans-serif';
  const nameWidth = context.measureText(resident.name.toUpperCase()).width;
  const width = Math.min(260, Math.max(142, nameWidth + 32, epithetWidth + 24));
  context.shadowColor = 'rgba(0,0,0,0.56)';
  context.shadowBlur = 12;
  context.fillStyle = 'rgba(4,7,12,0.92)';
  roundRect(context, resident.point.x - width / 2, labelY - 19, width, 38, 15);
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = rgba(resident.accent, 0.76);
  context.lineWidth = 1.8;
  context.stroke();
  context.fillStyle = resident.accent;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(resident.name.toUpperCase(), resident.point.x, labelY - 5);
  context.fillStyle = 'rgba(255,255,255,0.7)';
  context.font = EPITHET_FONT;
  context.fillText(fitLabel(context, epithet, width - 18), resident.point.x, labelY + 9);
  context.restore();
};
