// tide-gauge-painter: the I-II-III-IV gauge board — forecast and state in
// one strip, the current mark lit, lock heights ticked in brass.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { TIDE_Y, MARK_ROMAN, LOCK_HEIGHTS } from './config-room.js';
import { label, panel, lampDot } from './canvas-helpers.js';
export function paintTideGauge(ctx, S, t) {
  const { x, y, w, h } = GEO.gauge;
  panel(ctx, x, y, w, h, 'rgba(10,28,36,0.92)', 'rgba(242,205,126,0.65)', 9);
  label(ctx, 'TIDE', x + w / 2, y + 18, 13, PAL.parchment);
  // Glass tube with the water column inside.
  const tubeX = x + w / 2 - 9, tubeY = y + 34, tubeH = h - 58;
  ctx.fillStyle = 'rgba(160,220,215,0.14)'; ctx.fillRect(tubeX, tubeY, 18, tubeH);
  const frac = (S.mark - 1) / 3;
  const colH = 26 + frac * (tubeH - 40);
  const cg = ctx.createLinearGradient(0, tubeY + tubeH - colH, 0, tubeY + tubeH);
  cg.addColorStop(0, '#57c8c4'); cg.addColorStop(1, '#11647a');
  ctx.fillStyle = cg; ctx.fillRect(tubeX + 2, tubeY + tubeH - colH, 14, colH);
  ctx.strokeStyle = 'rgba(230,245,240,0.5)'; ctx.lineWidth = 1.6;
  ctx.strokeRect(tubeX, tubeY, 18, tubeH);
  for (let mark = 1; mark <= 4; mark++) {
    const my = TIDE_Y[mark];
    const active = S.mark === mark;
    ctx.strokeStyle = active ? PAL.amber : 'rgba(230,211,163,0.55)';
    ctx.lineWidth = active ? 3.4 : 2;
    ctx.beginPath(); ctx.moveTo(x - 8, my); ctx.lineTo(x + w + 8, my); ctx.stroke();
    label(ctx, MARK_ROMAN[mark], x + w / 2, my - 17, active ? 19 : 15, active ? PAL.amber : PAL.parchment);
    // Brass tick where a lock opens at this height.
    LOCK_HEIGHTS.forEach((lh, i) => {
      if (lh === mark) lampDot(ctx, x + w + 20, my + (i - 1) * 2, 5, S.locks[i]);
    });
  }
  ctx.fillStyle = brassGradient(ctx, x + w / 2, y + h - 12, 12);
  ctx.beginPath(); ctx.arc(x + w / 2, y + h - 12, 9, 0, Math.PI * 2); ctx.fill();
}
