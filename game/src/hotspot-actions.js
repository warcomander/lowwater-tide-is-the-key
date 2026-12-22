// hotspot-actions: what each of the 18 hotspots does — the chain in code:
// grate key -> cabinet (Lock I) -> oil+crank -> flood III float -> drain I
// dial (Lock II) -> pin -> flood IV valve (Lock III) -> keypad 1-1-4.
import { markProgress } from './state-tide-room.js';
import { openLock, lockGate } from './lock-chain-rules.js';
import { tryFlood, tryDrain, wheelReady } from './tide-height-rules.js';
import { nearMiss } from './near-miss-lines.js';
import { deriveObjective } from './objective-tracker.js';
import { SFX } from './audio-synth.js';

function say(S, now, msg, progress = false) {
  if (progress) markProgress(S, now, msg, deriveObjective(S));
  else { S.message = msg; S.objective = deriveObjective(S); }
}
export function actOnHotspot(S, id, now) {
  S.moves += 1;
  switch (id) {
    case 'floor-grate': {
      if (S.mark !== 1) { SFX.refuse(); return say(S, now, 'The grate is under the tide. Drain to Mark I to reach it.'); }
      if (!S.have.brassKey) {
        S.grateOpen = true; S.have.brassKey = true; SFX.pickup();
        return say(S, now, 'Under the grate: a BRASS KEY, still warm from the dry stone.', true);
      }
      SFX.click(); return say(S, now, 'An empty grate. The tide has washed it clean a thousand times.');
    }
    case 'cabinet-padlock': case 'tool-cabinet': {
      if (S.locks[0]) { SFX.click(); return say(S, now, 'The cabinet stands open: oil, crank and logbook were its whole secret.'); }
      const gate = lockGate(S, 0);
      if (gate) { SFX.refuse(); return say(S, now, gate); }
      if (!S.have.brassKey) { SFX.refuse(); return say(S, now, nearMiss('cabinetNoKey')); }
      openLock(S, 0); S.cabinetOpen = true;
      S.have.oilCan = true; S.have.crank = true; S.have.logbook = true; SFX.unlock();
      return say(S, now, 'LOCK I OPEN at Mark I. Inside: OIL CAN, CRANK HANDLE and the keeper LOGBOOK. It writes: “Lock I — Mark I.”', true);
    }
    case 'sluice-wheel': {
      if (!S.have.oilCan) { SFX.refuse(); return say(S, now, nearMiss('wheelDry')); }
      if (!S.oiled) { S.oiled = true; SFX.water(); return say(S, now, 'Oil sighs into the rust. The great wheel shudders — it wants its crank.', true); }
      if (!S.crankFitted) {
        S.crankFitted = true; SFX.unlock();
        return say(S, now, 'Crank fitted. YOUR CALL now: FLOOD lifts what floats, DRAIN reveals what hides.', true);
      }
      if (S.locks[1] && !S.pinFitted) {
        S.pinFitted = true; SFX.unlock();
        return say(S, now, 'Counterweight pin seated in the hub. The wheel can haul the tide to Mark IV now.', true);
      }
      SFX.ratchet();
      return say(S, now, wheelReady(S) ? 'The wheel waits on your call — FLOOD or DRAIN, bottom right.' : nearMiss('wheelNoCrank'));
    }
    case 'flood-call': {
      if (S.escaped) { SFX.click(); return say(S, now, 'Dawn. The call is spent — the tide keeps the room.'); }
      const r = tryFlood(S);
      if (r.ok) { SFX.ratchet(); SFX.water(); return say(S, now, r.why, true); }
      SFX.refuse(); return say(S, now, r.why);
    }
    case 'drain-call': {
      if (S.escaped) { SFX.click(); return say(S, now, 'Dawn. The call is spent — the tide keeps the room.'); }
      const r = tryDrain(S);
      if (r.ok) { SFX.ratchet(); SFX.water(); return say(S, now, r.why, true); }
      SFX.refuse(); return say(S, now, r.why);
    }
    case 'glass-float': {
      if (S.have.glassFloat || S.floatPlaced) { SFX.click(); return say(S, now, 'The niche is empty. The float has work elsewhere.'); }
      if (!wheelReady(S)) { SFX.refuse(); return say(S, now, nearMiss('floatNoCrate')); }
      if (S.mark < 3) { SFX.refuse(); return say(S, now, nearMiss('crateLow')); }
      S.have.glassFloat = true; SFX.pickup();
      return say(S, now, 'Standing on the floating crate at Mark III, you lift the GLASS FLOAT from its niche.', true);
    }
    case 'floating-crate': {
      SFX.click();
      return say(S, now, S.mark >= 2
        ? 'The crate rides the tide like a patient boat. At Mark III it reaches the float niche.'
        : 'A stout crate, chained to the wall. It wants water under it.');
    }
    case 'safe-dial': case 'floor-safe': {
      if (S.locks[1]) { SFX.click(); return say(S, now, 'The safe stands open. Its pin is already at work in the wheel.'); }
      const gate = lockGate(S, 1);
      if (gate) { SFX.refuse(); return say(S, now, nearMiss('safeWet')); }
      S.overlay = 'dial'; SFX.click();
      return say(S, now, 'A three-wheel dial, dry at Mark I. The chart’s red row remembers the turns.');
    }
    case 'tide-chart': {
      S.overlay = 'chart'; SFX.click();
      return say(S, now, 'The tide chart, in plain sight: “locks remember heights” — and a red row: SAFE TURNS II · IV · I.');
    }
    case 'tide-gauge': {
      SFX.click();
      return say(S, now, `The gauge reads Mark ${['', 'I', 'II', 'III', 'IV'][S.mark]}. Every lock remembers its height.`);
    }
    case 'high-valve': {
      if (S.locks[2]) { SFX.click(); return say(S, now, 'The valve cage holds the float high. Lock III stays open.'); }
      if (!S.have.glassFloat && !S.floatPlaced) { SFX.refuse(); return say(S, now, nearMiss('valveNoFloat')); }
      const gate = lockGate(S, 2);
      if (gate) { SFX.refuse(); return say(S, now, nearMiss('valveLow')); }
      S.floatPlaced = true; S.have.glassFloat = false; S.nicheOpen = true;
      openLock(S, 2); SFX.unlock(); SFX.water();
      return say(S, now, 'At Mark IV the float rises into the cage and presses the valve. LOCK III OPEN — logbook: “Mark IV.”', true);
    }
    case 'door-keypad': case 'harrowgate-door': {
      if (S.doorOpen) { SFX.click(); return say(S, now, 'Dawn, and the harbour beyond. You are out.'); }
      if (!S.locks.every(Boolean)) { SFX.refuse(); return say(S, now, nearMiss('doorEarly')); }
      S.overlay = 'keypad'; SFX.click();
      return say(S, now, 'Three green lamps. The keypad wants three heights, in lock order.');
    }
    case 'logbook': {
      if (!S.have.logbook) { SFX.refuse(); return say(S, now, 'No logbook yet. The cabinet keeps the keeper’s record.'); }
      S.overlay = 'logbook'; SFX.click();
      return say(S, now, 'The logbook has been writing down every lock’s waterline.');
    }
    case 'moon-window': {
      SFX.click();
      return say(S, now, 'Moonlight on a rising tide. The sea is patient; the room is not.');
    }
    case 'lantern': {
      SFX.click();
      return say(S, now, 'The keeper’s lantern, trimmed and lit. Its light makes brass honest.');
    }
    default: SFX.click(); return say(S, now, 'Nothing answers. Try another waterline.');
  }
}
export function finishDial(S, now) {
  openLock(S, 1); S.safeOpen = true; S.overlay = null; SFX.unlock();
  say(S, now, 'LOCK II OPEN at Mark I. Inside: a COUNTERWEIGHT PIN. Logbook: “Lock II — Mark I.” Fit the pin to the wheel.', true);
}
export function finishDoor(S, now) {
  S.doorOpen = true; S.escaped = true; S.overlay = null; SFX.dawn();
  say(S, now, '1-1-4. The Harrowgate door opens on dawn water. You escaped the tide-gauge house.', true);
}
