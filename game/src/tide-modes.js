// tide-modes: CALM waits for your call; TIMED is pressure — once the
// crank is fitted the tide rises one mark on its own every 45 seconds
// (countdown in the banner), and only your DRAIN call holds it back.
import { TIDE_Y, MARK_ROMAN, ROOM } from './config-room.js';
import { completeStep } from './chained-steps.js';
export function toggleMode(S) {
  if (S.escaped) return { ok: false, why: 'You are out. The tide keeps the room — press R to play again.' };
  S.mode = S.mode === 'CALM' ? 'TIMED' : 'CALM';
  S.timedCountdown = ROOM.timedRiseSeconds;
  return { ok: true, why: S.mode === 'TIMED'
    ? 'TIMED: once the crank is fitted, the tide rises a mark every 45s on its own. Drain to hold it.'
    : 'CALM: the tide waits for your call. Flood and drain at your own pace.' };
}
export function maxMark(S) { return S.pinFitted ? 4 : 3; }
export function tickTimed(S, dt) {
  if (S.mode !== 'TIMED' || S.escaped || S.shotMode) return null;
  if (!S.crankFitted) return null; // no wheel, no self-rising tide, no softlock
  S.timedCountdown -= dt;
  if (S.timedCountdown > 0) return null;
  S.timedCountdown = ROOM.timedRiseSeconds;
  if (S.mark >= maxMark(S)) {
    return `The tide presses at Mark ${MARK_ROMAN[S.mark]} — it can climb no higher. Work fast.`;
  }
  S.mark += 1;
  S.waterTargetY = TIDE_Y[S.mark];
  S.wheelSpin = 5.2;
  if (S.mark === 2) completeStep(S, 'flood-mark2');
  if (S.mark === 3) completeStep(S, 'flood-mark3');
  if (S.mark === 4) completeStep(S, 'flood-mark4');
  return `THE TIDE RISES ON ITS OWN — Mark ${MARK_ROMAN[S.mark]}! Drain if the room is drowning your plan.`;
}
export function formatClock(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
