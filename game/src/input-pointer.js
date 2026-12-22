// input-pointer: mouse play — hover names hotspots, clicks act at once,
// overlay wheels and keypad buttons answer with sound and weight.
import { hotspotAt, GEO } from './hotspot-registry.js';
import { actOnHotspot, finishDial, finishDoor } from './hotspot-actions.js';
import { dialWheelRect, keypadButtonRect, DIAL_UI } from './overlays-painter.js';
import { cycleDial, dialMatches, dialNearMiss } from './dial-combination.js';
import { pressKeypad, judgeKeypad } from './final-keypad-code.js';
import { offerStallHint } from './stall-hints.js';
import { slotRect } from './inventory-strip-painter.js';
import { TOOLS } from './inventory-tools.js';
import { SFX, ensureAudio } from './audio-synth.js';
function toRoom(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * (1280 / r.width), y: (ev.clientY - r.top) * (720 / r.height) };
}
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
    if (S.overlay === 'chart' || S.overlay === 'logbook') { S.overlay = null; SFX.click(); return; }
    if (S.overlay === 'dial') {
      for (let i = 0; i < 3; i++) {
        const r = dialWheelRect(i);
        if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) {
          cycleDial(S, i, p.y > r.y + r.h / 2 ? -1 : 1); SFX.dial(); return;
        }
      }
      if (p.x >= 540 && p.x <= 740 && p.y >= DIAL_UI.openY && p.y <= DIAL_UI.openY + 50) {
        if (dialMatches(S)) finishDial(S, now);
        else { S.shake = 5; S.message = dialNearMiss(S); SFX.refuse(); }
        return;
      }
      S.overlay = null; return;
    }
    if (S.overlay === 'keypad') {
      for (let d = 1; d <= 9; d++) {
        const r = keypadButtonRect(d);
        if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) {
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
    // Stall-hint button (only armed once the room has stalled).
    const hb = GEO.hintBtn;
    if (p.x >= hb.x && p.x <= hb.x + hb.w && p.y >= hb.y && p.y <= hb.y + hb.h) {
      const hint = offerStallHint(S, now);
      if (hint) SFX.pickup(); else { S.message = 'No hint yet — the room only helps once it has truly stalled.'; SFX.click(); }
      return;
    }
    // Inventory slots select a tool; logbook slot opens the record.
    for (let i = 0; i < TOOLS.length; i++) {
      const r = slotRect(i);
      if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) {
        const tool = TOOLS[i];
        if (tool.id === 'logbook') { actOnHotspot(S, 'logbook', now); return; }
        S.selectedTool = S.selectedTool === tool.id ? null : tool.id;
        S.message = S.have[tool.id]
          ? `${tool.name} in hand — found ${tool.found}. Click where it belongs.`
          : `${tool.name} — not found yet. It waits ${tool.found}.`;
        SFX.click(); return;
      }
    }
    const h = hotspotAt(S, p.x, p.y);
    if (h) actOnHotspot(S, h.id, now);
  });
}
