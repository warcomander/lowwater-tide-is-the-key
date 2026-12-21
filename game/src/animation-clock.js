// animation-clock: water easing toward its mark, wheel spin decaying
// with weight, the escape timer, the TIMED self-rising tide, and the
// stall clock that arms the 9 hints.
import { tickTimed } from './tide-modes.js';
export function stepAnimation(S, dt) {
  const diff = S.waterTargetY - S.waterY;
  S.waterY += diff * Math.min(1, dt * 1.15);
  if (Math.abs(diff) < 0.4) S.waterY = S.waterTargetY;
  S.wheelAngle += S.wheelSpin * dt;
  S.wheelSpin *= Math.pow(0.22, dt);
  if (Math.abs(S.wheelSpin) < 0.02) S.wheelSpin = 0;
  if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 14);
  if (S.started && !S.escaped && !S.shotMode) S.elapsed += dt;
  const timedMsg = tickTimed(S, dt);
  if (timedMsg) S.message = timedMsg;
}
export function waterSettled(S) { return Math.abs(S.waterTargetY - S.waterY) < 1; }
