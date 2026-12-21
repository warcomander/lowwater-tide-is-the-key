// input-pointer: mouse play — hover names the 26 hotspots, clicks act
// at once, inventory clicks select and combine tools (click two), the
// logbook turns its 6 pages, dial and keypad answer with weight.
import { hotspotAt, GEO } from './hotspot-registry.js';
import { actOnHotspot, finishDial, finishDoor, readCurrentPage } from './hotspot-actions.js';
import { dialWheelRect, keypadButtonRect, DIAL_UI, LOGBOOK_UI } from './overlays-painter.js';
import { cycleDial, dialMatches, dialNearMiss } from './dial-combination.js';
import { pressKeypad, judgeKeypad } from './final-keypad-code.js';
import { offerStallHint } from './stall-hints.js';
import { slotRect } from './inventory-strip-painter.js';
import { TOOLS, toolById } from './inventory-tools.js';
import { tryCombine } from './tool-combines.js';
import { completeStep } from './chained-steps.js';
import { markProgress } from './state-tide-room.js';
import { SFX, ensureAudio } from './audio-synth.js';
function toRoom(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * (1280 / r.width), y: (ev.clientY - r.top) * (720 / r.height) };
}
function inRect(p, r) { return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h; }
export function bindPointer(canvas, S, clock) {
  canvas.addEventListener('pointermove', (ev) => {
    const p = toRoom(canvas, ev);
    const h = hotspotAt(S, p.x, p.y);
    S.hover = h ? h.id : null;
    canvas.style.cursor = h ? 'pointer' : 'default';
  });
  canvas.addEventListener('click', (ev) => {
    ensureAudio();
    const p = toRoom(canvas, ev);
    const now = clock.now();
    if (!S.started) S.started = true;
    if (S.overlay === 'chart') { S.overlay = null; SFX.click(); return; }
    if (S.overlay === 'logbook') {
      if (inRect(p, LOGBOOK_UI.prev)) {
        S.logbookPage = Math.max(0, S.logbookPage - 1); readCurrentPage(S); SFX.click(); return;
      }
      if (inRect(p, LOGBOOK_UI.next)) {
        S.logbookPage = Math.min(5, S.logbookPage + 1); readCurrentPage(S); SFX.click(); return;
      }
      S.overlay = null; SFX.click(); return;
    }
    if (S.overlay === 'dial') {
      for (let i = 0; i < 3; i++) {
        const r = dialWheelRect(i);
        if (inRect(p, r)) {
          S.moves += 1;
          cycleDial(S, i, p.y > r.y + r.h / 2 ? -1 : 1); SFX.dial(); return;
        }
      }
      if (p.x >= 540 && p.x <= 740 && p.y >= DIAL_UI.openY && p.y <= DIAL_UI.openY + 50) {
        S.moves += 1;
        if (dialMatches(S)) finishDial(S, now);
        else { S.shake = 5; S.message = dialNearMiss(S); SFX.refuse(); }
        return;
      }
      S.overlay = null; return;
    }
    if (S.overlay === 'keypad') {
      for (let d = 1; d <= 9; d++) {
        const r = keypadButtonRect(d);
        if (inRect(p, r)) {
          S.moves += 1;
          pressKeypad(S, d); SFX.keypad();
          if (S.keypadEntry.length === 3) {
            const verdict = judgeKeypad(S);
            if (verdict.ok) finishDoor(S, now);
            else { S.shake = 5; S.message = verdict.why; SFX.refuse(); }
          }
          return;
        }
      }
      S.overlay = null; return;
    }
    // Stall-hint pill (only armed once the room has stalled).
    if (inRect(p, GEO.hintBtn)) {
      const hint = offerStallHint(S, now);
      if (hint) { S.moves += 1; SFX.pickup(); }
      else { S.message = S.escaped ? 'You are out — no hints needed at dawn.' : 'No hint yet — the room only helps once it has truly stalled.'; SFX.click(); }
      return;
    }
    // Inventory slots: select a tool, click a second to combine them.
    for (let i = 0; i < TOOLS.length; i++) {
      const r = slotRect(i);
      if (inRect(p, r)) {
        const tool = TOOLS[i];
        if (S.selectedTool && S.selectedTool !== tool.id) {
          const first = S.selectedTool;
          S.selectedTool = null;
          S.moves += 1;
          const result = tryCombine(S, first, tool.id);
          if (result.ok) {
            completeStep(S, result.step);
            markProgress(S, now, result.why);
            SFX.unlock();
          } else {
            S.message = result.why; SFX.refuse();
          }
          return;
        }
        if (tool.id === 'logbook' && S.have.logbook && !S.selectedTool) {
          actOnHotspot(S, 'logbook', now); return;
        }
        S.selectedTool = S.selectedTool === tool.id ? null : tool.id;
        const partner = { oilCan: 'RAG', rag: 'OIL', glassFloat: 'CHAIN', chainHook: 'FLOAT', crank: 'PIN', pin: 'CRANK' }[tool.id];
        S.message = !S.found[tool.id]
          ? `${tool.name} — not found yet. It waits ${tool.found}.`
          : S.have[tool.id]
            ? `${tool.name} in hand${partner ? ` — click ${partner} to combine, or click where it belongs.` : ' — click where it belongs.'}`
            : `${toolById(tool.id).name} is at work (${tool.found}).`;
        SFX.click(); return;
      }
    }
    const h = hotspotAt(S, p.x, p.y);
    if (h) actOnHotspot(S, h.id, now);
  });
}
