// dial-combination: the floor safe turns II-IV-I — printed in plain
// sight as the red-ruled row of the tide chart. Each wheel landing on
// its true number is one of the 36 chained steps, and clicks home.
import { completeStep } from './chained-steps.js';
export const DIAL_CODE = [2, 4, 1];
const WHEEL_STEPS = ['dial-wheel1', 'dial-wheel2', 'dial-wheel3'];
export function cycleDial(S, wheel, dir = 1) {
  S.dial[wheel] = ((S.dial[wheel] - 1 + dir + 4) % 4) + 1;
  if (S.dial[wheel] === DIAL_CODE[wheel]) completeStep(S, WHEEL_STEPS[wheel]);
  return S.dial[wheel];
}
export function dialMatches(S) { return S.dial.every((d, i) => d === DIAL_CODE[i]); }
export function dialNearMiss(S) {
  const hits = S.dial.filter((d, i) => d === DIAL_CODE[i]).length;
  if (hits === 2) return 'Two tumblers click home. One wheel is lying — re-read the chart row.';
  if (hits === 1) return 'One tumbler clicks. The chart on the wall knows the rest.';
  return 'No tumbler moves. The answer is printed on the wall, in plain sight.';
}
