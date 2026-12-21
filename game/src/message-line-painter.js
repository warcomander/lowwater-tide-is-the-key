// message-line-painter: objective, last event and the stall-hint offer —
// the room narrates itself in two lines, hints only once it has stalled.
import { PAL } from './palette-materials.js';
import { label, panel } from './canvas-helpers.js';
import { roomStalled, stallCountdown } from './stall-hints.js';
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
  return lines.slice(0, 3);
}
export function paintMessageLine(ctx, S, t, now) {
  panel(ctx, 446, 634, 552, 72, 'rgba(8,22,30,0.94)', 'rgba(242,205,126,0.4)', 10);
  label(ctx, '▸ ' + S.objective, 460, 650, 15.5, PAL.amber, 'left');
  const lines = wrapText(ctx, S.hintShown ? 'HINT: ' + S.hintShown : S.message, 524, 14.5);
  lines.forEach((line, i) => {
    label(ctx, line, 460, 672 + i * 16, 14.5, S.hintShown ? '#bfe8d8' : 'rgba(232,242,238,0.96)', 'left', 400);
  });
  // Hint button: locked while progress is fresh, lit once the room stalls.
  const stalled = roomStalled(S, now);
  panel(ctx, 446, 596, 210, 30, stalled ? 'rgba(46,92,70,0.97)' : 'rgba(10,26,34,0.88)',
    stalled ? PAL.green : 'rgba(207,238,232,0.35)', 8);
  label(ctx, stalled ? 'ROOM STALLED — HINT (H)' : `HINT IN ${stallCountdown(S, now)}s IF STALLED`,
    551, 612, 13, stalled ? '#dff5e6' : 'rgba(207,238,232,0.6)');
}
