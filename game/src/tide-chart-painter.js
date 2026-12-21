// tide-chart-painter: the clue hidden in plain sight — a parchment tide
// table whose red row turns the safe, under “locks remember heights”.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, panel } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
export function paintTideChart(ctx, S, t, big = false) {
  const { x, y, w, h } = big ? { x: 390, y: 120, w: 500, h: 400 } : GEO.chart;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2); ctx.rotate(big ? 0 : -0.012); ctx.translate(-w / 2, -h / 2);
  panel(ctx, 0, 0, w, h, PAL.parchment, PAL.parchmentDark, 6);
  const rng = makeRng(31);
  speckle(ctx, rng, 4, 4, w - 8, h - 8, big ? 240 : 90, ['#c9ab72', '#8a6f42'], 2.4);
  const s = big ? 1.9 : 1;
  label(ctx, 'HARROWGATE TIDES', w / 2, 22 * s, 17 * s, PAL.paperInk);
  label(ctx, '“locks remember heights”', w / 2, 44 * s, 15 * s, '#7a3b26');
  ctx.strokeStyle = PAL.parchmentDark; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(14, 58 * s); ctx.lineTo(w - 14, 58 * s); ctx.stroke();
  const rows = [
    ['MARK I', 'floor dry · grate · dial'], ['MARK II', 'crate afloat'],
    ['MARK III', 'crate to the niche'], ['MARK IV', 'float to the valve'],
  ];
  rows.forEach((row, i) => {
    const ry = (72 + i * 16) * s;
    label(ctx, row[0], 16, ry, 13.5 * s, PAL.paperInk, 'left');
    label(ctx, row[1], w - 16, ry, 12.5 * s, '#5c4826', 'right', 400);
  });
  // The red row: the safe combination, printed for whoever reads walls.
  const ry = h - 19 * s;
  ctx.fillStyle = 'rgba(196,60,40,0.16)'; ctx.fillRect(10, ry - 15 * s, w - 20, 30 * s);
  ctx.strokeStyle = '#b23a28'; ctx.lineWidth = 2; ctx.strokeRect(10, ry - 15 * s, w - 20, 30 * s);
  label(ctx, 'SAFE TURNS II·IV·I', w / 2, ry, 15.5 * s, '#8f2a1a');
  ctx.fillStyle = PAL.brassLow;
  ctx.beginPath(); ctx.arc(16, 14, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(w - 16, 14, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
