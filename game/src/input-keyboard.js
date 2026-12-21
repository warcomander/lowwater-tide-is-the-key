// input-keyboard: full keyboard play — F flood, D drain, L logbook
// (←/→ turn its 6 pages), C chart, M CALM/TIMED, H stall hint,
// digits for dial/keypad, R restart after dawn, Esc back.
import { actOnHotspot, finishDial, finishDoor, readCurrentPage } from './hotspot-actions.js';
import { cycleDial, dialMatches, dialNearMiss } from './dial-combination.js';
import { pressKeypad, judgeKeypad } from './final-keypad-code.js';
import { offerStallHint } from './stall-hints.js';
import { SFX } from './audio-synth.js';
export function bindKeyboard(S, clock, restart) {
  window.addEventListener('keydown', (ev) => {
    const now = clock.now();
    const key = ev.key.toLowerCase();
    if (key === 'escape') { S.overlay = null; return; }
    if (key === 'r' && S.escaped) { restart(); return; }
    if (S.overlay === 'logbook') {
      if (key === 'arrowleft') { S.logbookPage = Math.max(0, S.logbookPage - 1); readCurrentPage(S); SFX.click(); }
      else if (key === 'arrowright') { S.logbookPage = Math.min(5, S.logbookPage + 1); readCurrentPage(S); SFX.click(); }
      else if (key === 'l') S.overlay = null;
      return;
    }
    if (S.overlay === 'keypad' && /^[1-9]$/.test(key)) {
      S.moves += 1;
      pressKeypad(S, Number(key)); SFX.keypad();
      if (S.keypadEntry.length === 3) {
        const verdict = judgeKeypad(S);
        if (verdict.ok) finishDoor(S, now);
        else { S.shake = 5; S.message = verdict.why; SFX.refuse(); }
      }
      return;
    }
    if (S.overlay === 'dial') {
      if (key === '1' || key === '2' || key === '3') { S.moves += 1; cycleDial(S, Number(key) - 1, ev.shiftKey ? -1 : 1); SFX.dial(); return; }
      if (key === 'enter') {
        S.moves += 1;
        if (dialMatches(S)) finishDial(S, now);
        else { S.shake = 5; S.message = dialNearMiss(S); SFX.refuse(); }
        return;
      }
      return;
    }
    if (S.overlay) return;
    if (key === 'f') actOnHotspot(S, 'flood-call', now);
    else if (key === 'd') actOnHotspot(S, 'drain-call', now);
    else if (key === 'l') actOnHotspot(S, 'logbook', now);
    else if (key === 'c') actOnHotspot(S, 'tide-chart', now);
    else if (key === 'm') actOnHotspot(S, 'mode-toggle', now);
    else if (key === 'h') {
      const hint = offerStallHint(S, now);
      if (hint) { S.moves += 1; SFX.pickup(); }
      else { S.message = 'No hint yet — hints come only once the room has stalled.'; SFX.click(); }
    }
  });
}
