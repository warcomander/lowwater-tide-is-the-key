// tide-chart-painter: the clue hidden in plain sight, enlarged for v2 —
// a parchment tide table whose red row turns the safe, under the
// keeper's rule “locks remember heights”. Readable on the cover.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, panel } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
export function paintTideChart(ctx, S, t, big = false) {
  const { x, y, w, h } = big ? { x: 380, y: 118, w: 520, h: 420 } : GEO.chart;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2); ctx.rotate(big ? 0 : -0.012); ctx.translate(-w / 2, -h / 2);
  panel(ctx, 0, 0, w, h, PAL.parchment, PAL.parchmentDark, 6);
  const rng = makeRng(31);
  speckle(ctx, rng, 4, 4, w - 8, h - 8, big ? 240 : 90, ['#c9ab72', '#8a6f42'], 2.4);
  const s = big ? 2.05 : 1;
  label(ctx, 'HARROWGATE TIDES', w / 2, 21 * s, 17.5 * s, PAL.paperInk);
  label(ctx, '“locks remember heights”', w / 2, 42 * s, 15.5 * s, '#7a3b26');
  ctx.strokeStyle = PAL.parchmentDark; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(14, 55 * s); ctx.lineTo(w - 14, 55 * s); ctx.stroke();
  const rows = [
    ['MARK I', 'floor dry · grate · dial'], ['MARK II', 'crate afloat · chain'],
    ['MARK III', 'crate to the niche'], ['MARK IV', 'float to the valve'],
  ];
  rows.forEach((row, i) => {
    const ry = (68 + i * 16) * s;
    label(ctx, row[0], 15, ry, 13.5 * s, PAL.paperInk, 'left');
    label(ctx, row[1], w - 15, ry, 12 * s, '#5c4826', 'right', 400);
  });
  // The red row: the safe combination, printed for whoever reads walls.
  const ry = h - 18 * s;
  ctx.fillStyle = 'rgba(196,60,40,0.18)'; ctx.fillRect(9, ry - 15 * s, w - 18, 30 * s);
  ctx.strokeStyle = '#b23a28'; ctx.lineWidth = 2.2; ctx.strokeRect(9, ry - 15 * s, w - 18, 30 * s);
  label(ctx, 'SAFE TURNS II·IV·I', w / 2, ry, 15 * s, '#8f2a1a');
  ctx.fillStyle = PAL.brassLow;
  ctx.beginPath(); ctx.arc(15, 13, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(w - 15, 13, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
