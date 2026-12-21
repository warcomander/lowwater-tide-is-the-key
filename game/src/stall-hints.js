// stall-hints: 9 hints, 3 tiers x 3 locks, offered only once the room
// has stalled — never a free button while the player is still making
// progress. Every hint taken is counted against the dawn grade.
import { ROOM } from './config-room.js';
import { currentLockIndex } from './state-tide-room.js';
export const HINTS = [
  ['Dry floors hide things. Read the chart, then look low at Mark I.',
   'The grate glints. What is under it fits the cabinet padlock.',
   'Key from the grate, padlock open — Lock I. Take all 4 shelf tools; combine OIL + RAG.'],
  ['Flood to Mark II for the chain hook, Mark III to stand on the crate for the float.',
   'Combine FLOAT + CHAIN, drain to Mark I, and read the chart red row for the dial.',
   'Dial turns II-IV-I at Mark I. Inside: the counterweight pin. Combine CRANK + PIN.'],
  ['Refit the pinned crank, then flood — the wheel can haul to Mark IV now.',
   'At Mark IV give the chained float to the high valve cage — Lock III.',
   'Read keeper page 6, drain to Mark II, keypad 1-1-4 — the heights the locks remember.'],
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
  S.hintsUsed += 1;
  S.lastProgressAt = now; // next tier needs a fresh stall
  return S.hintShown;
}
export function stallCountdown(S, now) {
  return Math.max(0, Math.ceil(ROOM.stallSeconds - (now - S.lastProgressAt)));
}
