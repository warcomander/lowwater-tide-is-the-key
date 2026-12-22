// message-line-painter: the live objective (the next thing the room
// asks of you, waterline-aware, no step counter), the last event, and
// the stall-hint offer.
import { PAL } from './palette-materials.js';
import { label, panel } from './canvas-helpers.js';
import { roomStalled } from './stall-hints.js';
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
function fitSize(ctx, text, maxWidth, size) {
  let s = size;
  ctx.font = `700 ${s}px Georgia, serif`;
  while (ctx.measureText(text).width > maxWidth && s > 11) {
    s -= 0.5;
    ctx.font = `700 ${s}px Georgia, serif`;
  }
  return s;
}
export function paintMessageLine(ctx, S, t, now) {
  panel(ctx, 440, 634, 452, 60, 'rgba(28,19,10,0.95)', 'rgba(247,220,154,0.45)', 10);
  const objective = '▸ ' + deriveObjective(S);
  label(ctx, objective, 452, 648, fitSize(ctx, objective, 428, 15.5), PAL.amber, 'left');
  const lines = wrapText(ctx, S.hintShown ? 'HINT: ' + S.hintShown : S.message, 428, 13.5);
  lines.forEach((line, i) => {
    label(ctx, line, 452, 668 + i * 15, 13.5, S.hintShown ? '#bfe8d8' : 'rgba(236,246,242,0.97)', 'left', 400);
  });
  // Hint pill: locked while progress is fresh, lit once the room stalls.
  const stalled = roomStalled(S, now);
  const hb = GEO.hintBtn;
  panel(ctx, hb.x, hb.y, hb.w, hb.h,
    stalled ? 'rgba(46,102,74,0.97)' : 'rgba(28,19,10,0.9)',
    stalled ? PAL.green : 'rgba(207,238,232,0.38)', 8);
  label(ctx, S.escaped ? 'ESCAPED — NO HINTS NEEDED'
      : stalled ? 'ROOM STALLED — HINT (H)' : 'HINT (H) · when the room stalls',
    hb.x + hb.w / 2, hb.y + hb.h / 2 + 1, 12.5,
    stalled && !S.escaped ? '#e2f7e9' : 'rgba(207,238,232,0.62)');
}
