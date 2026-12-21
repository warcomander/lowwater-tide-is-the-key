// stall-hints: 9 hints, 3 tiers x 3 locks, offered only once the room has
// stalled — never a free button while the player is still making progress.
import { ROOM } from './config-room.js';
import { currentLockIndex } from './state-tide-room.js';
export const HINTS = [
  ['Dry floors hide things. Look low, at Mark I.',
   'The grate glints. What is under it fits a padlock.',
   'Take the brass key from the grate, open the cabinet padlock — Lock I.'],
  ['The chart is not decoration. Read its red row.',
   'Flood to Mark III and stand on the crate for the glass float; drain to read the dial.',
   'Dial turns II-IV-I at Mark I. Inside: the counterweight pin for the wheel hub.'],
  ['The wheel stops at Mark III without its pin. Fit it, then flood.',
   'At Mark IV the glass float rises. Give it to the high valve cage.',
   'Float in the cage at Mark IV opens Lock III. Then the door wants 1-1-4 — the lock heights.'],
];
export function roomStalled(S, now) {
  return !S.escaped && (now - S.lastProgressAt) >= ROOM.stallSeconds;
}
export function offerStallHint(S, now) {
  if (!roomStalled(S, now)) return null;
  const lock = currentLockIndex(S);
  const tier = Math.min(S.hintTier[lock], 2);
  S.hintTier[lock] = Math.min(tier + 1, 2);
  S.hintShown = HINTS[lock][tier];
  S.lastProgressAt = now; // next tier needs a fresh stall
  return S.hintShown;
}
export function stallCountdown(S, now) {
  return Math.max(0, Math.ceil(ROOM.stallSeconds - (now - S.lastProgressAt)));
}
