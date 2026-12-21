// win-dawn-painter: escape at dawn — light through the open door, the
// grade panel parked low-left so the great wheel and the dawn door
// both stay in frame, and the three heights that freed you.
import { PAL } from './palette-materials.js';
import { label, panel } from './canvas-helpers.js';
import { recordedCode } from './logbook-records.js';
import { stepsDoneCount, STEP_TOTAL } from './chained-steps.js';
import { formatClock } from './tide-modes.js';
import { bestTimeLabel } from './best-time-store.js';
export function paintWinDawn(ctx, S, t) {
  if (!S.escaped) return;
  const rays = ctx.createLinearGradient(1066, 100, 520, 626);
  rays.addColorStop(0, 'rgba(255,220,160,0.36)'); rays.addColorStop(1, 'rgba(255,220,160,0)');
  ctx.fillStyle = rays;
  ctx.beginPath();
  ctx.moveTo(1074, 120); ctx.lineTo(1256, 120); ctx.lineTo(760, 626); ctx.lineTo(430, 626);
  ctx.closePath(); ctx.fill();
  // Compact panel, low-left: wheel (centre) and dawn door stay visible.
  panel(ctx, 26, 382, 440, 204, 'rgba(10,28,36,0.93)', 'rgba(255,220,160,0.9)', 16);
  label(ctx, 'YOU ESCAPED LOWWATER', 246, 418, 27, PAL.brassHi);
  if (S.grade) {
    label(ctx, `GRADE ${S.grade.grade}`, 124, 478, 45, PAL.green);
    label(ctx, S.grade.title, 124, 514, 13.5, PAL.amber);
    label(ctx, `heights ${recordedCode(S)} · steps ${stepsDoneCount(S)}/${STEP_TOTAL}`, 336, 462, 16.5, PAL.moon, 'center', 400);
    label(ctx, `${S.grade.moves} moves · ${formatClock(S.grade.seconds)} · ${S.grade.hints} hints`, 336, 490, 16.5, 'rgba(226,246,239,0.95)', 'center', 400);
    label(ctx, `${S.grade.mode} · ${bestTimeLabel(S.mode, S.bestTime)}`, 336, 518, 15.5, 'rgba(226,246,239,0.9)', 'center', 400);
  }
  label(ctx, 'the tide was the key — press R to play again', 246, 560, 15, PAL.amber);
}
