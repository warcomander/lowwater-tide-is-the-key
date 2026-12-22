// overlays-painter: close-up panels for the safe dial, door keypad,
// logbook and tide chart — the room stays visible behind every decision.
import { PAL } from './palette-materials.js';
import { label, panel, lampDot } from './canvas-helpers.js';
import { paintTideChart } from './tide-chart-painter.js';
import { logbookLines, recordedCode } from './logbook-records.js';
export const DIAL_UI = { x: 440, y: 150, w: 400, h: 330, wheelY: 300, openY: 408 };
export const KEYPAD_UI = { x: 470, y: 130, w: 340, h: 430 };
export function dialWheelRect(i) { return { x: DIAL_UI.x + 62 + i * 108, y: DIAL_UI.wheelY - 52, w: 84, h: 104 }; }
export function keypadButtonRect(d) {
  const col = (d - 1) % 3, row = ((d - 1) / 3) | 0;
  return { x: KEYPAD_UI.x + 62 + col * 76, y: KEYPAD_UI.y + 168 + row * 66, w: 62, h: 54 };
}
function dimRoom(ctx) { ctx.fillStyle = 'rgba(16,10,5,0.38)'; ctx.fillRect(0, 72, 1280, 554); }
export function paintOverlays(ctx, S, t) {
  if (!S.overlay) return;
  dimRoom(ctx);
  if (S.overlay === 'chart') {
    paintTideChart(ctx, S, t, true);
    label(ctx, 'click anywhere to step back', 640, 556, 15, PAL.moon);
  } else if (S.overlay === 'logbook') {
    panel(ctx, 400, 140, 480, 380, PAL.parchment, PAL.parchmentDark, 10);
    ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(636, 140, 4, 380);
    logbookLines(S).forEach((line, i) => {
      label(ctx, line, 640, 192 + i * 36, i === 0 ? 21 : 19, PAL.paperInk, 'center', i === 0 ? 700 : 400);
    });
    label(ctx, 'recorded heights: ' + recordedCode(S), 640, 486, 22, '#7a3b26');
    label(ctx, 'click anywhere to close', 640, 556, 15, PAL.moon);
  } else if (S.overlay === 'dial') {
    const u = DIAL_UI;
    panel(ctx, u.x, u.y, u.w, u.h, 'rgba(34,22,12,0.98)', 'rgba(247,220,154,0.8)', 14);
    label(ctx, 'LOCK II · FLOOR SAFE DIAL', 640, u.y + 38, 23, PAL.brassHi);
    label(ctx, 'three wheels, dry at Mark I — the chart remembers', 640, u.y + 70, 15.5, 'rgba(207,238,232,0.9)', 'center', 400);
    const roman = ['', 'I', 'II', 'III', 'IV'];
    for (let i = 0; i < 3; i++) {
      const r = dialWheelRect(i);
      panel(ctx, r.x, r.y, r.w, r.h, 'rgba(84,56,28,0.98)', 'rgba(247,220,154,0.7)', 12);
      label(ctx, '▲', r.x + r.w / 2, r.y + 18, 17, PAL.amber);
      label(ctx, roman[S.dial[i]], r.x + r.w / 2, r.y + 54, 36, PAL.moon);
      label(ctx, String(S.dial[i]), r.x + r.w / 2, r.y + 84, 15, 'rgba(207,238,232,0.8)');
      label(ctx, '▼', r.x + r.w / 2, r.y + r.h - 14, 15, PAL.amber);
    }
    panel(ctx, 540, u.openY, 200, 50, 'rgba(46,92,70,0.98)', PAL.green, 10);
    label(ctx, 'TRY THE DIAL', 640, u.openY + 26, 19, '#dff5e6');
    label(ctx, 'click a wheel to turn it · Esc steps back', 640, u.y + u.h + 28, 14.5, PAL.moon);
  } else if (S.overlay === 'keypad') {
    const u = KEYPAD_UI;
    panel(ctx, u.x, u.y, u.w, u.h, 'rgba(34,22,12,0.98)', 'rgba(247,220,154,0.8)', 14);
    label(ctx, 'HARROWGATE KEYPAD', 640, u.y + 40, 23, PAL.brassHi);
    label(ctx, 'the heights the locks remember', 640, u.y + 72, 15.5, 'rgba(207,238,232,0.9)', 'center', 400);
    for (let i = 0; i < 3; i++) lampDot(ctx, 592 + i * 48, u.y + 112, 11, S.keypadEntry.length > i);
    label(ctx, S.keypadEntry.split('').join(' — ') || '· — · — ·', 640, u.y + 146, 26, PAL.brassHi);
    for (let d = 1; d <= 9; d++) {
      const r = keypadButtonRect(d);
      panel(ctx, r.x, r.y, r.w, r.h, 'rgba(84,56,28,0.98)', 'rgba(247,220,154,0.55)', 10);
      label(ctx, String(d), r.x + r.w / 2, r.y + r.h / 2 + 1, 25, PAL.moon);
    }
    label(ctx, 'three digits · Esc steps back', 640, u.y + u.h + 28, 14.5, PAL.moon);
  }
}
