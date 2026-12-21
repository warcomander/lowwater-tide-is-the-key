// state-tide-room: the whole room in one object — tide mark, three locks,
// five tools, overlays, stall clock. 12 room states = 3 locks x 4 heights.
import { TIDE_Y } from './config-room.js';
export function createRoomState() {
  return {
    mark: 1, waterY: TIDE_Y[1], waterTargetY: TIDE_Y[1],
    wheelAngle: 0, wheelSpin: 0,
    locks: [false, false, false],           // cabinet padlock, floor-safe dial, high valve
    have: { brassKey: false, oilCan: false, crank: false, glassFloat: false, logbook: false },
    oiled: false, crankFitted: false, pinFitted: false, floatPlaced: false,
    grateOpen: false, cabinetOpen: false, safeOpen: false, nicheOpen: false,
    dial: [1, 1, 1], keypadEntry: '', doorOpen: false, escaped: false,
    overlay: null,                            // 'dial' | 'keypad' | 'logbook' | 'chart' | null
    message: 'Mark I. The floor is dry — for now. Something glints in the grate.',
    objective: 'Find what the dry floor is hiding.',
    hover: null, selectedTool: null,
    lastProgressAt: 0, hintTier: [0, 0, 0], hintShown: null, moves: 0,
    logbookHeights: [null, null, null],
    flash: null, shake: 0,
  };
}
export function locksOpenCount(S) { return S.locks.filter(Boolean).length; }
export function currentLockIndex(S) {
  if (!S.locks[0]) return 0;
  if (!S.locks[1]) return 1;
  if (!S.locks[2]) return 2;
  return 2;
}
export function markProgress(S, now, message, objective) {
  S.lastProgressAt = now; S.hintShown = null;
  if (message) S.message = message;
  if (objective) S.objective = objective;
}
