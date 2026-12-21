// win-dawn-painter: escape at dawn — light through the open door, the
// room behind you, and the three heights that freed you.
import { PAL } from './palette-materials.js';
import { label, panel } from './canvas-helpers.js';
import { recordedCode } from './logbook-records.js';
export function paintWinDawn(ctx, S, t) {
  if (!S.escaped) return;
  const rays = ctx.createLinearGradient(1052, 100, 520, 626);
  rays.addColorStop(0, 'rgba(255,214,150,0.34)'); rays.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = rays;
  ctx.beginPath();
  ctx.moveTo(1060, 120); ctx.lineTo(1240, 120); ctx.lineTo(760, 626); ctx.lineTo(430, 626);
  ctx.closePath(); ctx.fill();
  panel(ctx, 352, 236, 576, 190, 'rgba(10,26,34,0.92)', 'rgba(255,214,150,0.85)', 16);
  label(ctx, 'YOU ESCAPED LOWWATER', 640, 292, 34, PAL.brassHi);
  label(ctx, `the tide was the key — heights ${recordedCode(S)}`, 640, 336, 20, PAL.moon, 'center', 400);
  label(ctx, `3 locks · 4 tide heights · ${S.moves} moves · dawn over Harrowgate`, 640, 374, 16.5, 'rgba(207,238,232,0.92)', 'center', 400);
  label(ctx, 'press R to play the room again', 640, 404, 15, PAL.amber);
}
