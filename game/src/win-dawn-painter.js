// win-dawn-painter: escape at dawn — light through the open door and
// a compact grade panel parked low-left, clear of the great wheel
// (wheel rim starts x=366; panel ends x=352) and the dawn door.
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
  panel(ctx, 20, 398, 332, 192, 'rgba(10,28,36,0.93)', 'rgba(255,220,160,0.9)', 16);
  label(ctx, 'YOU ESCAPED LOWWATER', 186, 428, 22.5, PAL.brassHi);
  if (S.grade) {
    label(ctx, `GRADE ${S.grade.grade}`, 186, 472, 42, PAL.green);
    label(ctx, S.grade.title, 186, 502, 13.5, PAL.amber);
    label(ctx, `heights ${recordedCode(S)} · steps ${stepsDoneCount(S)}/${STEP_TOTAL} · ${S.grade.moves} moves`,
      186, 528, 15, PAL.moon, 'center', 400);
    label(ctx, `${formatClock(S.grade.seconds)} · ${S.grade.hints} hints · ${S.grade.mode} · ${bestTimeLabel(S.mode, S.bestTime)}`,
      186, 550, 14.5, 'rgba(226,246,239,0.92)', 'center', 400);
  }
  label(ctx, 'the tide was the key — press R to play again', 186, 574, 14, PAL.amber);
}
