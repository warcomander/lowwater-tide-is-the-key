// win-dawn-painter: escape at dawn — light through the open door and
// a compact panel parked low-left, clear of the great wheel (wheel
// rim starts x=366; panel ends x=352) and the dawn door.
import { PAL } from './palette-materials.js';
import { label, panel } from './canvas-helpers.js';
import { recordedCode } from './logbook-records.js';
export function paintWinDawn(ctx, S, t) {
  if (!S.escaped) return;
  const rays = ctx.createLinearGradient(1066, 100, 520, 626);
  rays.addColorStop(0, 'rgba(255,220,160,0.26)'); rays.addColorStop(1, 'rgba(255,220,160,0)');
  ctx.fillStyle = rays;
  ctx.beginPath();
  ctx.moveTo(1074, 120); ctx.lineTo(1256, 120); ctx.lineTo(760, 626); ctx.lineTo(430, 626);
  ctx.closePath(); ctx.fill();
  panel(ctx, 20, 428, 332, 152, 'rgba(32,21,11,0.93)', 'rgba(255,220,160,0.9)', 16);
  label(ctx, 'YOU ESCAPED LOWWATER', 186, 462, 22.5, PAL.brassHi);
  label(ctx, `the heights were ${recordedCode(S)} — the room is behind you`,
    186, 498, 15, PAL.moon, 'center', 400);
  label(ctx, 'dawn over Harrowgate', 186, 524, 14.5,
    'rgba(226,246,239,0.92)', 'center', 400);
  label(ctx, 'the tide was the key — press R to play again', 186, 554, 14, PAL.amber);
}
