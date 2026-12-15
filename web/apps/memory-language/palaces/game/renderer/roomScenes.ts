import type { SceneVisual } from '../roomArt';
import { drawAtlasSprite, rgba, roundRect, type RoomRenderState } from './canvasPrimitives';

const sceneSymbol = (kind: string) => {
  if (/book|library/.test(kind)) return '▥';
  if (/clock|cycle/.test(kind)) return '◷';
  if (/window|door|gate/.test(kind)) return '▦';
  if (/tree|branch|map|graph/.test(kind)) return '⌁';
  if (/water|canal|levee/.test(kind)) return '≈';
  if (/crane|hoist|pulley/.test(kind)) return '⌃';
  if (/jar|spice|fruit/.test(kind)) return '◉';
  if (/switch|XOR|binary/.test(kind)) return '◇';
  if (/thread|string|cord|necklace|ribbon/.test(kind)) return '∞';
  if (/train|conveyor|belt/.test(kind)) return '▱';
  if (/trophy|star|comet|prism|telescope/.test(kind)) return '✦';
  return '◆';
};

/** Draws an interactive memory scene prop with guided rings and completion badges. */
export const drawSceneObject = (
  context: CanvasRenderingContext2D,
  scene: SceneVisual,
  state: RoomRenderState,
) => {
  const nearby = state.nearestSceneId === scene.scene.id;
  const guided = state.guidedSceneId === scene.scene.id;
  const completed = state.completed.has(scene.scene.id);
  const pulse = state.reducedMotion ? 0.5 : (Math.sin(state.time / 360) + 1) / 2;
  const lift = nearby && !state.reducedMotion ? pulse * 8 : 0;
  context.save();
  context.translate(0, -lift);
  context.shadowColor = completed
    ? 'rgba(93,242,168,0.62)'
    : rgba(state.roomArt.room.accent, nearby ? 0.8 : 0.25);
  context.shadowBlur = nearby || guided ? 34 : 14;
  context.fillStyle = 'rgba(0,0,0,0.3)';
  context.beginPath();
  context.ellipse(scene.point.x, scene.point.y + 35, scene.width * 0.36, 18, 0, 0, Math.PI * 2);
  context.fill();
  context.shadowBlur = 0;

  const usedSprite = drawAtlasSprite(
    context,
    state.assets,
    scene.sprite,
    scene.point.x,
    scene.point.y + 35,
    scene.width,
    scene.height,
  );
  if (!usedSprite) {
    const body = context.createLinearGradient(
      scene.point.x,
      scene.point.y - scene.height,
      scene.point.x,
      scene.point.y + 30,
    );
    body.addColorStop(0, 'rgba(255,255,255,0.92)');
    body.addColorStop(0.22, completed ? '#69f0ae' : state.roomArt.room.accent);
    body.addColorStop(1, rgba(state.palace.palette.surface, 0.96));
    roundRect(
      context,
      scene.point.x - scene.width * 0.36,
      scene.point.y - scene.height * 0.66,
      scene.width * 0.72,
      scene.height * 0.7,
      24,
    );
    context.fillStyle = body;
    context.fill();
    context.strokeStyle = 'rgba(255,255,255,0.44)';
    context.lineWidth = 3;
    context.stroke();
    context.fillStyle = state.palace.palette.background;
    context.font = '700 42px ui-sans-serif, system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(sceneSymbol(scene.kind), scene.point.x, scene.point.y - scene.height * 0.28);
  }

  if (guided) {
    context.strokeStyle = rgba(state.roomArt.room.accent, 0.4 + pulse * 0.38);
    context.lineWidth = 4;
    context.setLineDash([10, 10]);
    context.beginPath();
    context.ellipse(
      scene.point.x,
      scene.point.y + 10,
      scene.width * 0.58,
      scene.height * 0.65,
      0,
      0,
      Math.PI * 2,
    );
    context.stroke();
  }

  if (completed) {
    context.strokeStyle = 'rgba(105,240,174,0.72)';
    context.lineWidth = 4;
    context.beginPath();
    context.ellipse(scene.point.x, scene.point.y + 34, scene.width * 0.39, 21, 0, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = '#69f0ae';
    context.beginPath();
    context.arc(
      scene.point.x + scene.width * 0.34,
      scene.point.y - scene.height * 0.55,
      18,
      0,
      Math.PI * 2,
    );
    context.fill();
    context.fillStyle = '#06291b';
    context.font = '900 16px ui-sans-serif, system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(
      '✓',
      scene.point.x + scene.width * 0.34,
      scene.point.y - scene.height * 0.55 + 1,
    );
  }
  context.restore();
};

/** Draws the title badge and nearby `E · REMEMBER` prompt for an active scene object. */
export const drawScenePrompt = (
  context: CanvasRenderingContext2D,
  scene: SceneVisual,
  state: RoomRenderState,
) => {
  const nearby = state.nearestSceneId === scene.scene.id;
  const guided = state.guidedSceneId === scene.scene.id;
  const isSoloLesson = state.roomArt.scenes.length === 1;
  if (!nearby && !guided && !isSoloLesson) return;
  context.save();
  if (isSoloLesson) {
    const width = Math.min(350, Math.max(270, scene.width * 1.56));
    const top = scene.point.y + Math.max(58, scene.height * 0.48);
    roundRect(context, scene.point.x - width / 2, top, width, 56, 18);
    context.fillStyle = 'rgba(4,7,12,0.9)';
    context.fill();
    context.strokeStyle = rgba(state.roomArt.room.accent, nearby ? 0.9 : 0.48);
    context.lineWidth = 1.5;
    context.stroke();
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = '#fff';
    context.font = '800 15px ui-sans-serif, system-ui, sans-serif';
    const title =
      scene.scene.title.length > 34 ? `${scene.scene.title.slice(0, 33)}…` : scene.scene.title;
    context.fillText(title, scene.point.x, top + 21);
    context.fillStyle = rgba(state.roomArt.room.accent, 0.96);
    context.font = '800 10px ui-sans-serif, system-ui, sans-serif';
    const method =
      scene.scene.method.length > 46 ? `${scene.scene.method.slice(0, 45)}…` : scene.scene.method;
    context.fillText(method, scene.point.x, top + 40);
  } else {
    roundRect(
      context,
      scene.point.x - Math.min(106, scene.width * 0.76),
      scene.point.y + 50,
      Math.min(212, scene.width * 1.52),
      42,
      18,
    );
    context.fillStyle = nearby ? rgba(state.roomArt.room.accent, 0.96) : 'rgba(5,8,14,0.9)';
    context.fill();
    context.strokeStyle = nearby ? 'rgba(255,255,255,0.54)' : rgba(state.roomArt.room.accent, 0.28);
    context.lineWidth = 1.5;
    context.stroke();
    context.fillStyle = nearby ? state.palace.palette.background : 'rgba(255,255,255,0.9)';
    context.font = '800 13px ui-sans-serif, system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const label = scene.kind.length > 26 ? `${scene.kind.slice(0, 25)}…` : scene.kind;
    context.fillText(label, scene.point.x, scene.point.y + 71);
  }

  if (nearby) {
    roundRect(context, scene.point.x - 72, scene.point.y - scene.height - 46, 144, 34, 17);
    context.fillStyle = 'rgba(4,7,12,0.9)';
    context.fill();
    context.strokeStyle = rgba(state.roomArt.room.accent, 0.6);
    context.stroke();
    context.fillStyle = '#fff';
    context.font = '900 12px ui-sans-serif, system-ui, sans-serif';
    context.fillText('E  ·  REMEMBER', scene.point.x, scene.point.y - scene.height - 29);
  }
  context.restore();
};
