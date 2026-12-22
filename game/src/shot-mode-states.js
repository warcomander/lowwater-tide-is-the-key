// shot-mode-states: deterministic ?shot=1..4 states for the four real
// screenshots — four different systems, not one room at four waterlines:
// Mark III crate step-up cover, tide-chart close-up (the clue that names
// every mark's job), floor-safe dial close-up, dawn escape. The close-ups
// are the game's own overlays, exactly as a player opens them.
import { TIDE_Y } from './config-room.js';
import { deriveObjective } from './objective-tracker.js';
export function applyShotState(S, shot) {
  const equip = () => {
    S.grateOpen = true; S.cabinetOpen = true; S.locks[0] = true; S.logbookHeights[0] = 1;
    S.have.brassKey = true; S.have.oilCan = true; S.have.crank = true; S.have.logbook = true;
    S.oiled = true; S.crankFitted = true; S.wheelAngle = 0.55;
  };
  if (shot === 1) {           // Cover: Mark III — crate is a step up to the float.
    equip();
    S.mark = 3; S.waterY = S.waterTargetY = TIDE_Y[3];
    S.message = 'Mark III: the crate rides high — step up and take the glass float.';
    S.moves = 8;
  } else if (shot === 2) {    // Logbook close-up: recorded heights assemble the code.
    equip();
    S.have.glassFloat = true;
    S.locks[1] = true; S.safeOpen = true; S.pinFitted = true;
    S.logbookHeights = [1, 1, null];
    S.mark = 4; S.waterY = S.waterTargetY = TIDE_Y[4];
    S.overlay = 'logbook';
    S.message = 'The logbook remembers: Lock I at Mark I, Lock II at Mark I. One height left.';
    S.moves = 14;
  } else if (shot === 3) {    // Dial close-up: Lock II wheels set II · IV · I, dry.
    equip();
    S.have.glassFloat = true;
    S.mark = 1; S.waterY = S.waterTargetY = TIDE_Y[1];
    S.dial = [2, 4, 1];
    S.overlay = 'dial';
    S.message = 'Drained to Mark I: the dial is dry. Three wheels — II · IV · I.';
    S.moves = 11;
  } else if (shot === 4) {    // Dawn: door open, keypad 1-1-4, three green lamps.
    equip();
    S.locks = [true, true, true]; S.safeOpen = true; S.pinFitted = true;
    S.floatPlaced = true; S.nicheOpen = true;
    S.logbookHeights = [1, 1, 4]; S.keypadEntry = '114';
    S.mark = 1; S.waterY = S.waterTargetY = TIDE_Y[1];
    S.doorOpen = true; S.escaped = true;
    S.message = '1-1-4. The Harrowgate door opens on dawn water. You escaped.';
    S.moves = 21;
  }
  S.objective = deriveObjective(S);
  S.lastProgressAt = 0;
  return S;
}
export function shotFromUrl() {
  if (typeof location === 'undefined') return 0;
  const m = /[?&]shot=([1-4])/.exec(location.search);
  return m ? Number(m[1]) : 0;
}
