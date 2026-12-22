// message-line-painter: the live objective (next chained step,
// waterline-aware, no intimidating step prefix — the count sits small
// in the panel corner), the last event, and the stall-hint offer.
import { PAL } from './palette-materials.js';
import { label, panel } from './canvas-helpers.js';
import { roomStalled, stallCountdown } from './stall-hints.js';
import { deriveObjective } from './objective-tracker.js';
import { stepIndex, STEP_TOTAL } from './chained-steps.js';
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
  panel(ctx, 508, 634, 392, 60, 'rgba(8,24,32,0.95)', 'rgba(247,220,154,0.45)', 10);
  const objective = '▸ ' + deriveObjective(S);
  label(ctx, objective, 520, 648, fitSize(ctx, objective, 302, 15.5), PAL.amber, 'left');
  label(ctx, `${stepIndex(S)}/${STEP_TOTAL}`, 888, 648, 11.5,
    'rgba(207,238,232,0.55)', 'right');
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
      : stalled ? 'ROOM STALLED — HINT (H)' : `HINT (H) · if stalled ${stallCountdown(S, now)}s`,
    hb.x + hb.w / 2, hb.y + hb.h / 2 + 1, 12.5,
    stalled && !S.escaped ? '#e2f7e9' : 'rgba(207,238,232,0.62)');
}
