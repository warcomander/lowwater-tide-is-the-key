// state-tide-room: the whole room in one object — tide mark, three locks,
// eight tools (found vs held), three combines, six logbook pages, the
// 36-step chain, CALM/TIMED mode, timer, hints and the dawn grade.
import { TIDE_Y, ROOM } from './config-room.js';
export function createRoomState() {
  return {
    mark: 1, waterY: TIDE_Y[1], waterTargetY: TIDE_Y[1],
    wheelAngle: 0, wheelSpin: 0,
    locks: [false, false, false],           // cabinet padlock, floor-safe dial, high valve
    have: { brassKey: false, oilCan: false, crank: false, logbook: false,
            rag: false, chainHook: false, glassFloat: false, pin: false },
    found: { brassKey: false, oilCan: false, crank: false, logbook: false,
             rag: false, chainHook: false, glassFloat: false, pin: false },
    combined: { oilRag: false, floatChain: false, crankPin: false },
    oiled: false, crankFitted: false, pinFitted: false, floatPlaced: false,
    grateOpen: false, cabinetOpen: false, safeOpen: false, nicheOpen: false,
    chartRead: false, dial: [1, 1, 1], keypadEntry: '',
    doorOpen: false, escaped: false,
    overlay: null,                            // 'dial' | 'keypad' | 'logbook' | 'chart' | null
    logbookPage: 0, pagesRead: [false, false, false, false, false, false],
    stepsDone: {},                            // chained-steps.js ids -> true (36 total)
    mode: 'CALM', timedCountdown: ROOM.timedRiseSeconds,
    elapsed: 0, started: false, hintsUsed: 0, grade: null, bestTime: null,
    message: 'Mark I. The floor is dry — for now. Something glints in the grate.',
    hover: null, selectedTool: null,
    lastProgressAt: 0, hintTier: [0, 0, 0], hintShown: null, moves: 0,
    logbookHeights: [null, null, null],
    flash: null, shake: 0, shotMode: false,
  };
}
export function locksOpenCount(S) { return S.locks.filter(Boolean).length; }
export function currentLockIndex(S) {
  if (!S.locks[0]) return 0;
  if (!S.locks[1]) return 1;
  return 2;
}
export function markProgress(S, now, message) {
  S.lastProgressAt = now; S.hintShown = null;
  if (message) S.message = message;
}
export function giveTool(S, id) { S.have[id] = true; S.found[id] = true; }
