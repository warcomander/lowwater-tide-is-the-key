// hotspot-actions: what each of the 26 hotspots does — the 36-step chain
// in code: chart -> grate key -> padlock (Lock I) -> 4 shelf tools ->
// OIL+RAG -> wheel -> flood II chain -> flood III float -> FLOAT+CHAIN
// -> drain I dial (Lock II) -> pin -> CRANK+PIN -> flood IV valve
// (Lock III) -> page 6 -> drain II -> keypad 1-1-4 -> dawn grade.
import { markProgress, giveTool } from './state-tide-room.js';
import { openLock, lockGate, doorGate } from './lock-chain-rules.js';
import { tryFlood, tryDrain, wheelReady } from './tide-height-rules.js';
import { nearMiss } from './near-miss-lines.js';
import { completeStep, stepsDoneCount, STEP_TOTAL } from './chained-steps.js';
import { firstUnreadPage, PAGES } from './keeper-pages.js';
import { toggleMode } from './tide-modes.js';
import { judgeDawn } from './dawn-grades.js';
import { saveBestTime } from './best-time-store.js';
import { SFX } from './audio-synth.js';

function say(S, now, msg, progress = false) {
  if (progress) markProgress(S, now, msg);
  else S.message = msg;
}
function step(S, id) { completeStep(S, id); }
function tideSteps(S) {
  if (S.mark === 2) { step(S, 'flood-mark2'); if (S.locks[2]) step(S, 'drain-final'); }
  if (S.mark === 3) step(S, 'flood-mark3');
  if (S.mark === 4) step(S, 'flood-mark4');
  if (S.mark === 1 && S.found.glassFloat) step(S, 'drain-mark1');
  if (S.mark <= 2 && S.locks[2]) step(S, 'drain-final');
}
const SHELF = {
  'shelf-logbook': ['logbook', 'logbook-taken', 'the keeper LOGBOOK — 6 pages. Page 1: “Locks remember heights.” (L to read)'],
  'shelf-rag': ['rag', 'rag-taken', 'an OIL RAG, stiff with old oil. Keeper page 2 will want it.'],
  'shelf-oil': ['oilCan', 'oil-taken', 'an OIL CAN, still full. On its own it slides off rust…'],
  'shelf-crank': ['crank', 'crank-taken', 'the CRANK HANDLE for the sluice wheel hub.'],
};
export function actOnHotspot(S, id, now) {
  S.moves += 1;
  if (!S.started) S.started = true;
  switch (id) {
    case 'floor-grate': {
      if (S.mark !== 1) { SFX.refuse(); return say(S, now, 'The grate is under the tide. Drain to Mark I to reach it.'); }
      if (!S.grateOpen) {
        S.grateOpen = true; step(S, 'grate-open'); SFX.click();
        return say(S, now, 'The grate swings up on rusted hinges. Something brass glints below — take it.', true);
      }
      if (!S.have.brassKey && !S.found.brassKey) {
        giveTool(S, 'brassKey'); step(S, 'key-taken'); SFX.pickup();
        return say(S, now, 'Under the grate: a BRASS KEY, still warm from the dry stone. It fits a padlock.', true);
      }
      SFX.click(); return say(S, now, 'An empty grate. The tide has washed it clean a thousand times.');
    }
    case 'cabinet-padlock': {
      if (S.locks[0]) { SFX.click(); return say(S, now, 'The padlock hangs open — Lock I remembers Mark I. The cabinet shelves are yours.'); }
      const gate = lockGate(S, 0);
      if (gate) { SFX.refuse(); return say(S, now, gate); }
      if (!S.have.brassKey) { SFX.refuse(); return say(S, now, nearMiss('cabinetNoKey')); }
      openLock(S, 0); step(S, 'lock1-open'); SFX.unlock();
      return say(S, now, 'LOCK I OPEN at Mark I — logbook height 1. Now swing the cabinet doors wide.', true);
    }
    case 'tool-cabinet': {
      if (!S.locks[0]) { SFX.refuse(); return say(S, now, nearMiss('cabinetShut')); }
      if (!S.cabinetOpen) {
        S.cabinetOpen = true; step(S, 'cabinet-open'); SFX.click();
        return say(S, now, 'Cabinet open: LOGBOOK, RAG, OIL CAN and CRANK on four shelves. Take them all.', true);
      }
      SFX.click(); return say(S, now, 'Four shelves, keeper-kept. What remains is labelled — click a shelf to take.');
    }
    case 'shelf-logbook': case 'shelf-rag': case 'shelf-oil': case 'shelf-crank': {
      const [tool, stepId, text] = SHELF[id];
      if (!S.cabinetOpen) { SFX.refuse(); return say(S, now, nearMiss('cabinetShut')); }
      if (S.found[tool]) { SFX.click(); return say(S, now, 'That shelf hook is empty — you already carry it.'); }
      const shelfY = { 'shelf-logbook': 343, 'shelf-rag': 403, 'shelf-oil': 463, 'shelf-crank': 523 }[id];
      if (shelfY > S.waterY) { SFX.refuse(); return say(S, now, nearMiss('shelfWet')); }
      giveTool(S, tool); step(S, stepId);
      if (tool === 'logbook') { S.pagesRead[0] = true; }
      SFX.pickup();
      return say(S, now, `Taken: ${text}`, true);
    }
    case 'sluice-wheel': {
      if (!S.oiled) {
        if (S.combined.oilRag && S.have.rag) {
          S.oiled = true; S.have.rag = false; step(S, 'wheel-oiled'); SFX.water();
          return say(S, now, 'You work the oiled rag into every rusted tooth. The great wheel shudders free — fit the crank.', true);
        }
        SFX.refuse();
        return say(S, now, S.have.oilCan && !S.have.rag ? nearMiss('wheelNoRag') : nearMiss('wheelDry'));
      }
      if (!S.crankFitted) {
        if (S.have.crank) {
          S.crankFitted = true; S.have.crank = false;
          if (S.combined.crankPin) {
            S.pinFitted = true; step(S, 'pinned-crank-fitted'); SFX.unlock();
            return say(S, now, 'Pinned crank refitted — the hub seats with a clunk. The wheel can haul to Mark IV.', true);
          }
          step(S, 'crank-fitted'); SFX.unlock();
          return say(S, now, 'Crank fitted. YOUR CALL now: FLOOD lifts what floats, DRAIN reveals what hides.', true);
        }
        SFX.refuse(); return say(S, now, nearMiss('wheelNoCrank'));
      }
      if (S.locks[1] && !S.pinFitted && S.have.pin) {
        SFX.click(); return say(S, now, nearMiss('wheelPinPrompt'));
      }
      SFX.ratchet();
      return say(S, now, wheelReady(S)
        ? `The wheel waits on your call — FLOOD or DRAIN, bottom right. Steps ${stepsDoneCount(S)}/${STEP_TOTAL}.`
        : nearMiss('wheelNoCrank'));
    }
    case 'flood-call': {
      const r = tryFlood(S);
      if (r.ok) { tideSteps(S); SFX.ratchet(); SFX.water(); return say(S, now, r.why, true); }
      SFX.refuse(); return say(S, now, r.why);
    }
    case 'drain-call': {
      const r = tryDrain(S);
      if (r.ok) { tideSteps(S); SFX.ratchet(); SFX.water(); return say(S, now, r.why, true); }
      SFX.refuse(); return say(S, now, r.why);
    }
    case 'mode-toggle': {
      const r = toggleMode(S);
      if (r.ok) { SFX.click(); return say(S, now, r.why); }
      SFX.refuse(); return say(S, now, r.why);
    }
    case 'chain-hook': {
      if (S.found.chainHook) { SFX.click(); return say(S, now, 'The crate chain hangs empty — the hook is yours.'); }
      if (S.mark < 2) { SFX.refuse(); return say(S, now, nearMiss('chainDry')); }
      giveTool(S, 'chainHook'); step(S, 'chain-taken'); SFX.pickup();
      return say(S, now, 'Off the floating crate: a CHAIN HOOK, heavy and honest. Keeper page 3 will want it.', true);
    }
    case 'glass-float': {
      if (S.have.glassFloat || S.floatPlaced) { SFX.click(); return say(S, now, 'The niche is empty. The float has work elsewhere.'); }
      if (!wheelReady(S)) { SFX.refuse(); return say(S, now, nearMiss('floatNoCrate')); }
      if (S.mark < 3) { SFX.refuse(); return say(S, now, nearMiss('crateLow')); }
      giveTool(S, 'glassFloat'); S.nicheOpen = true; step(S, 'float-taken'); SFX.pickup();
      return say(S, now, 'Standing on the floating crate at Mark III, you lift the GLASS FLOAT. Chain it before the valve.', true);
    }
    case 'floating-crate': {
      SFX.click();
      return say(S, now, S.escaped ? 'The crate rests. Its work is done.'
        : S.mark >= 3 ? 'The crate rides high — a step to the float niche, a boat to the valve.'
        : S.mark === 2 ? 'The crate floats like a patient boat. A chain hook hangs on its side.'
        : 'A stout crate, chained to the wall. It wants water under it — flood to Mark II.');
    }
    case 'safe-dial': case 'floor-safe': {
      if (S.locks[1]) { SFX.click(); return say(S, now, 'The safe stands open. Its pin is already at work in the wheel.'); }
      const gate = lockGate(S, 1);
      if (gate) { SFX.refuse(); return say(S, now, nearMiss('safeWet')); }
      if (!S.chartRead) { SFX.refuse(); return say(S, now, nearMiss('dialNoChart')); }
      S.overlay = 'dial'; step(S, 'dial-opened'); SFX.click();
      return say(S, now, 'A three-wheel dial, dry at Mark I. The chart’s red row remembers the turns: II · IV · I.', true);
    }
    case 'counterweight-pin': {
      if (!S.safeOpen) { SFX.refuse(); return say(S, now, 'Inside the shut safe, something heavy waits. Lock II first — dial at Mark I.'); }
      if (S.found.pin) { SFX.click(); return say(S, now, 'The safe is empty. The pin is in the crank — or in your hand.'); }
      giveTool(S, 'pin'); step(S, 'pin-taken'); SFX.pickup();
      return say(S, now, 'Taken: the COUNTERWEIGHT PIN. Combine CRANK + PIN, then refit the pinned crank.', true);
    }
    case 'tide-chart': {
      S.overlay = 'chart'; S.chartRead = true; step(S, 'chart-read'); SFX.click();
      return say(S, now, 'The tide chart, in plain sight: “locks remember heights” — red row: SAFE TURNS II · IV · I.', true);
    }
    case 'tide-gauge': {
      SFX.click();
      return say(S, now, `The gauge reads Mark ${['', 'I', 'II', 'III', 'IV'][S.mark]}. Four heights, twelve room states, three locks, ${stepsDoneCount(S)}/${STEP_TOTAL} steps.`);
    }
    case 'high-valve': {
      if (S.locks[2]) { SFX.click(); return say(S, now, 'The cage holds the chained float high. Lock III stays open — Mark IV, remembered.'); }
      if (!S.have.glassFloat && !S.floatPlaced) { SFX.refuse(); return say(S, now, nearMiss('valveNoFloat')); }
      if (!S.combined.floatChain) { SFX.refuse(); return say(S, now, nearMiss('valveUnchained')); }
      const gate = lockGate(S, 2);
      if (gate) { SFX.refuse(); return say(S, now, nearMiss('valveLow')); }
      S.floatPlaced = true; S.have.glassFloat = false; S.have.chainHook = false; S.nicheOpen = true;
      openLock(S, 2); step(S, 'lock3-open'); SFX.unlock(); SFX.water();
      return say(S, now, 'At Mark IV the chained float rises into the cage and presses the valve. LOCK III OPEN — height 4.', true);
    }
    case 'door-keypad': case 'harrowgate-door': {
      if (S.doorOpen) { SFX.click(); return say(S, now, 'Dawn, and the harbour beyond. You are out.'); }
      const gate = doorGate(S);
      if (gate) { SFX.refuse(); return say(S, now, gate); }
      S.overlay = 'keypad'; SFX.click();
      return say(S, now, 'Three green lamps. The keypad wants three heights, in lock order.');
    }
    case 'logbook': {
      if (!S.have.logbook) { SFX.refuse(); return say(S, now, 'No logbook yet. The cabinet shelf keeps the keeper’s record — Lock I.'); }
      S.overlay = 'logbook';
      S.logbookPage = firstUnreadPage(S);
      readCurrentPage(S);
      SFX.click();
      return say(S, now, 'The keeper’s logbook — 6 pages. Arrow keys or ◀ ▶ to turn them.');
    }
    case 'hint-call': {
      SFX.click();
      return say(S, now, 'Hints come only once the room has truly stalled — the pill counts down.');
    }
    case 'moon-window': {
      SFX.click();
      return say(S, now, S.mode === 'TIMED'
        ? 'Moonlight on a rising tide. In TIMED the sea does not wait for you.'
        : 'Moonlight on a rising tide. The sea is patient; the room is not.');
    }
    case 'lantern': {
      SFX.click();
      return say(S, now, 'The keeper’s lantern, trimmed and lit. Its light makes brass honest.');
    }
    default: SFX.click(); return say(S, now, 'Nothing answers. Try another waterline.');
  }
}
export function readCurrentPage(S) {
  const i = S.logbookPage;
  // Page steps: p1 read on take; p2..p6 read by viewing the unlocked page.
  const stepIds = [null, 'page2-read', 'page3-read', 'page4-read', 'page5-read', 'page6-read'];
  if (stepIds[i] && PAGES[i].unlock(S)) {
    S.pagesRead[i] = true;
    completeStep(S, stepIds[i]);
  } else if (i === 0 && S.found.logbook) {
    S.pagesRead[0] = true;
  }
}
export function finishDial(S, now) {
  // A correct dial proves all three wheels, even one that started true.
  step(S, 'dial-wheel1'); step(S, 'dial-wheel2'); step(S, 'dial-wheel3');
  openLock(S, 1); S.safeOpen = true; S.overlay = null; step(S, 'lock2-open'); SFX.unlock();
  say(S, now, 'LOCK II OPEN at Mark I — height 1. Inside: a COUNTERWEIGHT PIN. Take it from the safe.', true);
}
export function finishDoor(S, now) {
  step(S, 'keypad-entered');
  S.doorOpen = true; S.escaped = true; S.overlay = null;
  step(S, 'escaped');
  S.grade = judgeDawn(S);
  if (!S.shotMode) S.bestTime = saveBestTime(S.mode, S.elapsed);
  SFX.dawn();
  say(S, now, `1-1-4. The Harrowgate door opens on dawn water. GRADE ${S.grade.grade} — you escaped the tide-gauge house.`, true);
}
