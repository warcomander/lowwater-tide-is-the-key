// tide-gauge-painter: the I-II-III-IV gauge board — forecast and state
// in one strip, the current mark lit, lock heights ticked in brass.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { TIDE_Y, MARK_ROMAN, LOCK_HEIGHTS } from './config-room.js';
import { label, panel, lampDot, aboveWater } from './canvas-helpers.js';
export function paintTideGauge(ctx, S, t) {
  const { x, y, w, h } = GEO.gauge;
  panel(ctx, x, y, w, h, 'rgba(38,26,14,0.94)', 'rgba(247,220,154,0.75)', 9);
  label(ctx, 'TIDE', x + w / 2, y + 18, 13.5, PAL.parchment);
  const tubeX = x + w / 2 - 9, tubeY = y + 34, tubeH = h - 58;
  ctx.fillStyle = 'rgba(180,232,226,0.18)'; ctx.fillRect(tubeX, tubeY, 18, tubeH);
  const frac = (S.mark - 1) / 3;
  const colH = 26 + frac * (tubeH - 40);
  const cg = ctx.createLinearGradient(0, tubeY + tubeH - colH, 0, tubeY + tubeH);
  cg.addColorStop(0, '#6fe0da'); cg.addColorStop(1, '#14708a');
  ctx.fillStyle = cg; ctx.fillRect(tubeX + 2, tubeY + tubeH - colH, 14, colH);
  ctx.strokeStyle = 'rgba(236,248,244,0.55)'; ctx.lineWidth = 1.6;
  ctx.strokeRect(tubeX, tubeY, 18, tubeH);
  for (let mark = 1; mark <= 4; mark++) {
    const my = TIDE_Y[mark];
    const active = S.mark === mark;
    ctx.strokeStyle = active ? PAL.amber : 'rgba(247,220,154,0.55)';
    ctx.lineWidth = active ? 3.6 : 2;
    ctx.beginPath(); ctx.moveTo(x - 8, my); ctx.lineTo(x + w + 8, my); ctx.stroke();
    if (aboveWater(S, my - 17) || active) {
      label(ctx, MARK_ROMAN[mark], x + w / 2, my - 17, active ? 20 : 15.5,
        active ? PAL.amber : PAL.parchment);
    }
    LOCK_HEIGHTS.forEach((lh, i) => {
      if (lh === mark) lampDot(ctx, x + w + 19, my + (i - 1) * 3, 5.2, S.locks[i]);
    });
  }
  ctx.fillStyle = brassGradient(ctx, x + w / 2, y + h - 12, 12);
  ctx.beginPath(); ctx.arc(x + w / 2, y + h - 12, 9, 0, Math.PI * 2); ctx.fill();
}
