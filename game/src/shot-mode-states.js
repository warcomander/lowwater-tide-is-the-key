// shot-mode-states: deterministic ?shot=1..4 states for the four real
// screenshots — Mark II crisis cover, Mark I dry dial, Mark IV flood
// drama, dawn escape with grade. Every number in the HUD is the true
// state of the 36-step chain at that moment.
import { TIDE_Y } from './config-room.js';
import { STEPS } from './chained-steps.js';
function doneThrough(S, stepId) {
  for (const s of STEPS) {
    S.stepsDone[s.id] = true;
    if (s.id === stepId) break;
  }
}
function equipCabinet(S) {
  S.chartRead = true;
  S.grateOpen = true; S.cabinetOpen = true;
  S.locks[0] = true; S.logbookHeights[0] = 1;
  for (const id of ['brassKey', 'oilCan', 'crank', 'logbook', 'rag']) {
    S.found[id] = true; S.have[id] = true;
  }
  S.pagesRead[0] = true; S.pagesRead[1] = true;
  S.combined.oilRag = true;
  S.oiled = true; S.have.rag = false;
  S.crankFitted = true; S.have.crank = false;
  S.wheelAngle = 0.55;
}
export function applyShotState(S, shot) {
  S.shotMode = true;
  S.mode = 'CALM';
  S.started = true;
  if (shot === 1) {           // Cover: Mark II crisis, crate afloat, dial drowned.
    equipCabinet(S);
    S.mark = 2; S.waterY = S.waterTargetY = TIDE_Y[2];
    doneThrough(S, 'flood-mark2');                    // 14/36
    S.message = 'Mark II: the crate floats with its chain hook, the safe dial drowns. Flood or drain — your call.';
    S.moves = 15; S.elapsed = 107; S.hintsUsed = 0;
  } else if (shot === 2) {    // Mark I dry: dial II·IV·I set, chart + logbook story.
    equipCabinet(S);
    for (const id of ['chainHook', 'glassFloat']) { S.found[id] = true; S.have[id] = true; }
    S.combined.floatChain = true;
    S.pagesRead[2] = true;
    S.mark = 1; S.waterY = S.waterTargetY = TIDE_Y[1];
    S.dial = [2, 4, 1];
    doneThrough(S, 'dial-wheel3');                    // 24/36
    S.message = 'Drained to Mark I: the dial is dry and set II · IV · I by the chart’s red row. Try it.';
    S.moves = 31; S.elapsed = 185; S.hintsUsed = 0;
  } else if (shot === 3) {    // Mark IV flood: chained float in the glowing cage.
    equipCabinet(S);
    for (const id of ['chainHook', 'glassFloat', 'pin']) S.found[id] = true;
    S.combined.floatChain = true; S.combined.crankPin = true;
    S.pinFitted = true; S.floatPlaced = true; S.nicheOpen = true;
    S.locks = [true, true, true]; S.safeOpen = true;
    S.logbookHeights = [1, 1, 4];
    S.pagesRead = [true, true, true, true, true, false];
    S.mark = 4; S.waterY = S.waterTargetY = TIDE_Y[4];
    doneThrough(S, 'lock3-open');                     // 32/36
    S.message = 'Mark IV: moonlight through the flood, chained float in the cage. Lock III open — read page 6, drain, face the door.';
    S.moves = 42; S.elapsed = 278; S.hintsUsed = 0;
  } else if (shot === 4) {    // Dawn: door open, grade S, wheel + door in frame.
    equipCabinet(S);
    for (const id of ['chainHook', 'glassFloat', 'pin']) S.found[id] = true;
    S.combined.floatChain = true; S.combined.crankPin = true;
    S.pinFitted = true; S.floatPlaced = true; S.nicheOpen = true;
    S.locks = [true, true, true]; S.safeOpen = true;
    S.logbookHeights = [1, 1, 4]; S.keypadEntry = '114';
    S.pagesRead = [true, true, true, true, true, true];
    S.mark = 1; S.waterY = S.waterTargetY = TIDE_Y[1];
    S.doorOpen = true; S.escaped = true;
    doneThrough(S, 'escaped');                        // 36/36
    S.moves = 48; S.elapsed = 292; S.hintsUsed = 0;
    S.grade = { grade: 'S', title: 'KEEPER OF THE TIDE', mode: 'CALM', moves: 48, seconds: 292, hints: 0 };
    S.bestTime = 292;
    S.message = '1-1-4. The Harrowgate door opens on dawn water. Grade S — keeper of the tide.';
  }
  S.lastProgressAt = 0;
  return S;
}
export function shotFromUrl() {
  if (typeof location === 'undefined') return 0;
  const m = /[?&]shot=([1-4])/.exec(location.search);
  return m ? Number(m[1]) : 0;
}
