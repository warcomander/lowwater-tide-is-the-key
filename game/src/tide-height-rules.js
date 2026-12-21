// tide-height-rules: flood and drain are the costly call — every mark you
// gain hides the floor, every mark you drop strands what floats.
import { TIDE_Y, MARK_ROMAN } from './config-room.js';
export function maxMark(S) { return S.pinFitted ? 4 : 3; }
export function wheelReady(S) { return S.oiled && S.crankFitted; }
export function floodCost(S) {
  if (S.mark >= 4) return 'already at the ceiling mark';
  if (S.mark === 1) return 'hides grate + safe dial, lifts the crate';
  if (S.mark === 2) return 'crate rises to the float niche';
  return 'float can reach the high valve';
}
export function drainCost(S) {
  if (S.mark <= 1) return 'already dry at Mark I';
  if (S.mark === 2) return 'reveals grate + safe dial';
  if (S.mark === 3) return 'crate sinks, niche out of reach';
  return 'valve drops out of reach';
}
export function tryFlood(S) {
  if (!wheelReady(S)) return { ok: false, why: 'The sluice wheel will not turn yet — oil it, then fit the crank.' };
  if (S.mark >= maxMark(S)) {
    return { ok: false, why: S.pinFitted ? 'Mark IV is the top of the gauge.' : 'The wheel stops at Mark III — a counterweight pin is missing from its hub.' };
  }
  S.mark += 1; S.waterTargetY = TIDE_Y[S.mark]; S.wheelSpin = 5.2; S.moves += 1;
  return { ok: true, why: `You haul the wheel. The tide climbs to Mark ${MARK_ROMAN[S.mark]}.` };
}
export function tryDrain(S) {
  if (!wheelReady(S)) return { ok: false, why: 'The sluice wheel will not turn yet — oil it, then fit the crank.' };
  if (S.mark <= 1) return { ok: false, why: 'Mark I. The room can drain no further.' };
  S.mark -= 1; S.waterTargetY = TIDE_Y[S.mark]; S.wheelSpin = -5.2; S.moves += 1;
  return { ok: true, why: `You ease the wheel back. The tide falls to Mark ${MARK_ROMAN[S.mark]}.` };
}
