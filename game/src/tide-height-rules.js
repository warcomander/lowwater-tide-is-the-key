// tide-height-rules: flood and drain are the costly call — every mark
// you gain hides the floor, every mark you drop strands what floats.
// In TIMED mode the tide also rises on its own (tide-modes.js).
import { TIDE_Y, MARK_ROMAN } from './config-room.js';
import { maxMark } from './tide-modes.js';
export { maxMark };
export function wheelReady(S) { return S.oiled && S.crankFitted; }
export function floodCost(S) {
  if (S.escaped) return 'you are out — dawn';
  if (S.mark >= 4) return 'already at the ceiling mark';
  if (S.mark === 1) return 'hides grate + dial, lifts crate';
  if (S.mark === 2) return 'crate rises to the float niche';
  return 'chained float can reach the valve';
}
export function drainCost(S) {
  if (S.escaped) return 'press R to play again';
  if (S.mark <= 1) return 'already dry at Mark I';
  if (S.mark === 2) return 'reveals grate + safe dial';
  if (S.mark === 3) return 'crate sinks, niche out of reach';
  return 'valve drops out of reach';
}
export function tryFlood(S) {
  if (S.escaped) return { ok: false, why: 'You are out. YOUR CALL is spent — press R to play the room again.' };
  if (!wheelReady(S)) return { ok: false, why: 'The sluice wheel will not turn yet — oiled rag first, then fit the crank.' };
  if (S.mark >= maxMark(S)) {
    return { ok: false, why: S.pinFitted ? 'Mark IV is the top of the gauge.' : 'The wheel stops at Mark III — combine CRANK + PIN and refit it.' };
  }
  S.mark += 1; S.waterTargetY = TIDE_Y[S.mark]; S.wheelSpin = 5.2;
  return { ok: true, why: `You haul the wheel. The tide climbs to Mark ${MARK_ROMAN[S.mark]}.` };
}
export function tryDrain(S) {
  if (S.escaped) return { ok: false, why: 'You are out. YOUR CALL is spent — press R to play the room again.' };
  if (!wheelReady(S)) return { ok: false, why: 'The sluice wheel will not turn yet — oiled rag first, then fit the crank.' };
  if (S.mark <= 1) return { ok: false, why: 'Mark I. The room can drain no further.' };
  S.mark -= 1; S.waterTargetY = TIDE_Y[S.mark]; S.wheelSpin = -5.2;
  return { ok: true, why: `You ease the wheel back. The tide falls to Mark ${MARK_ROMAN[S.mark]}.` };
}
