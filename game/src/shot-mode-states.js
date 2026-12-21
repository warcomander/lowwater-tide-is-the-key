// shot-mode-states: deterministic ?shot=1..4 states for the four real
// screenshots — cover crisis, dry dial, Mark IV flood, dawn escape.
import { TIDE_Y } from './config-room.js';
import { deriveObjective } from './objective-tracker.js';
export function applyShotState(S, shot) {
  const equip = () => {
    S.grateOpen = true; S.cabinetOpen = true; S.locks[0] = true; S.logbookHeights[0] = 1;
    S.have.brassKey = true; S.have.oilCan = true; S.have.crank = true; S.have.logbook = true;
    S.oiled = true; S.crankFitted = true; S.wheelAngle = 0.55;
  };
  if (shot === 1) {           // Cover: Mark II crisis, crate afloat, dial drowned.
    equip();
    S.mark = 2; S.waterY = S.waterTargetY = TIDE_Y[2];
    S.message = 'Mark II: the crate floats, the safe dial drowns. Flood or drain — your call.';
    S.moves = 6;
  } else if (shot === 2) {    // Mark I dry: dial readable, chart + logbook story.
    equip();
    S.have.glassFloat = true;
    S.mark = 1; S.waterY = S.waterTargetY = TIDE_Y[1];
    S.dial = [2, 4, 1];
    S.message = 'Drained to Mark I: the dial is dry, the chart’s red row reads II · IV · I.';
    S.moves = 11;
  } else if (shot === 3) {    // Mark IV flood: float in the valve cage.
    equip();
    S.have.glassFloat = false; S.floatPlaced = true; S.nicheOpen = true;
    S.locks[1] = true; S.safeOpen = true; S.pinFitted = true; S.logbookHeights[1] = 1;
    S.locks[2] = true; S.logbookHeights[2] = 4;
    S.mark = 4; S.waterY = S.waterTargetY = TIDE_Y[4];
    S.message = 'Mark IV: the float presses the high valve. Lock III open — drain and face the door.';
    S.moves = 17;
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
