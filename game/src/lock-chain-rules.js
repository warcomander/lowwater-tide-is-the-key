// lock-chain-rules: 3 locks, each answering the room at a different
// waterline — cabinet at Mark I, floor safe at Mark I, high valve at
// Mark IV. The door itself will not swing against water above Mark II.
import { LOCK_HEIGHTS } from './config-room.js';
export const LOCK_NAMES = ['LOCK I · TOOL CABINET', 'LOCK II · FLOOR SAFE', 'LOCK III · HIGH VALVE'];
export function openLock(S, index) {
  S.locks[index] = true;
  S.logbookHeights[index] = LOCK_HEIGHTS[index];
}
export function lockGate(S, index) {
  // Returns why a lock refuses right now, or null when it can be worked.
  if (index === 0 && S.mark !== 1) return 'The padlock is under water. Drain to Mark I.';
  if (index === 1 && S.mark !== 1) return 'The dial is drowned and unreadable. Drain to Mark I.';
  if (index === 2 && S.mark !== 4) return 'The high valve only answers at Mark IV, when the chained float can rise to it.';
  return null;
}
export function doorGate(S) {
  if (!S.locks.every(Boolean)) return 'Three lamps, not all lit. The door opens for three open locks and their heights.';
  if (S.mark > 2) return 'The door will not swing against deep water. Drain to Mark II, then keypad.';
  if (!S.pagesRead[5]) return 'Check the keeper’s last page first (L) — the heights, in order.';
  return null;
}
export function chainSummary(S) {
  return S.locks.map((open, i) => `${LOCK_NAMES[i]} ${open ? 'OPEN' : 'SHUT'}`).join(' · ');
}
