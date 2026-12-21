// message-line-painter: the live objective (next chained step,
// waterline-aware), the last event, and the stall-hint offer — hints
// only once the room has stalled, counted against the dawn grade.
import { PAL } from './palette-materials.js';
import { label, panel } from './canvas-helpers.js';
import { roomStalled, stallCountdown } from './stall-hints.js';
import { deriveObjective } from './objective-tracker.js';
import { GEO } from './hotspot-registry.js';
export function wrapText(ctx, text, maxWidth, size) {
  ctx.font = `400 ${size}px Georgia, serif`;
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}
export function paintMessageLine(ctx, S, t, now) {
  panel(ctx, 508, 634, 392, 60, 'rgba(8,24,32,0.95)', 'rgba(247,220,154,0.45)', 10);
  label(ctx, '▸ ' + deriveObjective(S), 520, 648, 14.5, PAL.amber, 'left');
  const lines = wrapText(ctx, S.hintShown ? 'HINT: ' + S.hintShown : S.message, 368, 13.5);
  lines.forEach((line, i) => {
    label(ctx, line, 520, 668 + i * 15, 13.5, S.hintShown ? '#bfe8d8' : 'rgba(236,246,242,0.97)', 'left', 400);
  });
  // Hint pill: locked while progress is fresh, lit once the room stalls.
  const stalled = roomStalled(S, now);
  const hb = GEO.hintBtn;
  panel(ctx, hb.x, hb.y, hb.w, hb.h,
    stalled ? 'rgba(46,102,74,0.97)' : 'rgba(10,28,36,0.9)',
    stalled ? PAL.green : 'rgba(207,238,232,0.38)', 8);
  label(ctx, S.escaped ? 'ESCAPED — NO HINTS NEEDED'
      : stalled ? 'ROOM STALLED — HINT (H)' : `HINT IN ${stallCountdown(S, now)}s IF STALLED`,
    hb.x + hb.w / 2, hb.y + hb.h / 2 + 1, 12.5,
    stalled && !S.escaped ? '#e2f7e9' : 'rgba(207,238,232,0.62)');
}
