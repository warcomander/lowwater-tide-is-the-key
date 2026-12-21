// overlays-painter: close-up panels for the safe dial, door keypad,
// 6-page keeper logbook and tide chart — the room stays visible
// behind every decision.
import { PAL } from './palette-materials.js';
import { label, panel, lampDot } from './canvas-helpers.js';
import { paintTideChart } from './tide-chart-painter.js';
import { recordedCode } from './logbook-records.js';
import { PAGES, pageUnlocked, pagesReadCount } from './keeper-pages.js';
import { stepsDoneCount, STEP_TOTAL, nextStep } from './chained-steps.js';
export const DIAL_UI = { x: 440, y: 150, w: 400, h: 330, wheelY: 300, openY: 408 };
export const KEYPAD_UI = { x: 470, y: 130, w: 340, h: 430 };
export const LOGBOOK_UI = {
  x: 340, y: 112, w: 600, h: 452,
  prev: { x: 372, y: 492, w: 118, h: 42 },
  next: { x: 790, y: 492, w: 118, h: 42 },
};
export function dialWheelRect(i) { return { x: DIAL_UI.x + 62 + i * 108, y: DIAL_UI.wheelY - 52, w: 84, h: 104 }; }
export function keypadButtonRect(d) {
  const col = (d - 1) % 3, row = ((d - 1) / 3) | 0;
  return { x: KEYPAD_UI.x + 62 + col * 76, y: KEYPAD_UI.y + 168 + row * 66, w: 62, h: 54 };
}
function dimRoom(ctx) { ctx.fillStyle = 'rgba(4,14,20,0.52)'; ctx.fillRect(0, 84, 1280, 542); }
export function paintOverlays(ctx, S, t) {
  if (!S.overlay) return;
  dimRoom(ctx);
  if (S.overlay === 'chart') {
    paintTideChart(ctx, S, t, true);
    label(ctx, 'click anywhere to step back', 640, 572, 15, PAL.moon);
  } else if (S.overlay === 'logbook') {
    const u = LOGBOOK_UI;
    panel(ctx, u.x, u.y, u.w, u.h, PAL.parchment, PAL.parchmentDark, 10);
    ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(638, u.y, 4, u.h);
    const i = S.logbookPage;
    const page = PAGES[i];
    label(ctx, 'KEEPER LOGBOOK', 640, u.y + 34, 15, '#7a5c2e');
    label(ctx, page.title, 640, u.y + 66, 21, PAL.paperInk);
    if (pageUnlocked(S, i)) {
      page.lines.forEach((line, li) => {
        label(ctx, line, 640, u.y + 118 + li * 34, 18.5, PAL.paperInk, 'center', 400);
      });
    } else {
      label(ctx, '— not yet written —', 640, u.y + 150, 20, '#7a5c2e', 'center', 400);
      label(ctx, page.lockedHint, 640, u.y + 190, 16.5, '#5c4826', 'center', 400);
    }
    label(ctx, `recorded heights: ${recordedCode(S)}   ·   pages read ${pagesReadCount(S)}/6   ·   steps ${stepsDoneCount(S)}/${STEP_TOTAL}`,
      640, u.y + 348, 16.5, '#7a3b26');
    const nxt = nextStep(S);
    label(ctx, nxt ? `next step: ${nxt.label}` : 'the room is behind you',
      640, u.y + 376, 15, '#5c4826', 'center', 400);
    // Page dots + nav buttons.
    for (let p = 0; p < 6; p++) {
      lampDot(ctx, 575 + p * 26, u.y + 408, 6.5, S.pagesRead[p],
        p === i ? PAL.amber : PAL.green);
    }
    panel(ctx, u.prev.x, u.prev.y, u.prev.w, u.prev.h, 'rgba(92,64,34,0.95)', PAL.parchmentDark, 9);
    label(ctx, '◀ PREV', u.prev.x + u.prev.w / 2, u.prev.y + 22, 16, '#ffe9c9');
    panel(ctx, u.next.x, u.next.y, u.next.w, u.next.h, 'rgba(92,64,34,0.95)', PAL.parchmentDark, 9);
    label(ctx, 'NEXT ▶', u.next.x + u.next.w / 2, u.next.y + 22, 16, '#ffe9c9');
    label(ctx, `PAGE ${i + 1}/6 · ← → turn · click outside to close`, 640, u.y + u.h + 26, 14.5, PAL.moon);
  } else if (S.overlay === 'dial') {
    const u = DIAL_UI;
    panel(ctx, u.x, u.y, u.w, u.h, 'rgba(14,36,48,0.98)', 'rgba(247,220,154,0.85)', 14);
    label(ctx, 'FLOOR SAFE DIAL', 640, u.y + 38, 23, PAL.brassHi);
    label(ctx, 'three wheels, dry at Mark I — the chart remembers', 640, u.y + 70, 15.5, 'rgba(226,246,239,0.92)', 'center', 400);
    const roman = ['', 'I', 'II', 'III', 'IV'];
    const target = [2, 4, 1];
    for (let i = 0; i < 3; i++) {
      const r = dialWheelRect(i);
      const hit = S.dial[i] === target[i];
      panel(ctx, r.x, r.y, r.w, r.h, hit ? 'rgba(34,84,60,0.98)' : 'rgba(34,78,90,0.98)',
        hit ? PAL.green : 'rgba(247,220,154,0.7)', 12);
      label(ctx, '▲', r.x + r.w / 2, r.y + 18, 17, PAL.amber);
      label(ctx, roman[S.dial[i]], r.x + r.w / 2, r.y + 54, 36, PAL.moon);
      label(ctx, hit ? '✓ clicks' : String(S.dial[i]), r.x + r.w / 2, r.y + 84, 14,
        hit ? PAL.green : 'rgba(226,246,239,0.8)');
      label(ctx, '▼', r.x + r.w / 2, r.y + r.h - 14, 15, PAL.amber);
    }
    panel(ctx, 540, u.openY, 200, 50, 'rgba(52,110,78,0.98)', PAL.green, 10);
    label(ctx, 'TRY THE DIAL', 640, u.openY + 26, 19, '#e2f7e9');
    label(ctx, 'click a wheel to turn it · Esc steps back', 640, u.y + u.h + 28, 14.5, PAL.moon);
  } else if (S.overlay === 'keypad') {
    const u = KEYPAD_UI;
    panel(ctx, u.x, u.y, u.w, u.h, 'rgba(14,36,48,0.98)', 'rgba(247,220,154,0.85)', 14);
    label(ctx, 'HARROWGATE KEYPAD', 640, u.y + 40, 23, PAL.brassHi);
    label(ctx, 'the heights the locks remember', 640, u.y + 72, 15.5, 'rgba(226,246,239,0.92)', 'center', 400);
    for (let i = 0; i < 3; i++) lampDot(ctx, 592 + i * 48, u.y + 112, 11, S.keypadEntry.length > i);
    label(ctx, S.keypadEntry.split('').join(' — ') || '· — · — ·', 640, u.y + 146, 26, PAL.brassHi);
    for (let d = 1; d <= 9; d++) {
      const r = keypadButtonRect(d);
      panel(ctx, r.x, r.y, r.w, r.h, 'rgba(34,78,90,0.98)', 'rgba(247,220,154,0.55)', 10);
      label(ctx, String(d), r.x + r.w / 2, r.y + r.h / 2 + 1, 25, PAL.moon);
    }
    label(ctx, 'three digits · Esc steps back', 640, u.y + u.h + 28, 14.5, PAL.moon);
  }
}
