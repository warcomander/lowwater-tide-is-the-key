// sluice-wheel-painter: the dominant brass wheel (412px across, a third
// of the frame) — rusted, then oiled, cranked and pinned.
// v3: no floating label — the wheel's state is read off the wheel.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { rivet, shadowEllipse } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
export function paintSluiceWheel(ctx, S, t) {
  const { cx, cy, r } = GEO.wheel;
  shadowEllipse(ctx, cx, 620, r * 0.95, 16, 0.36);
  // Stone mounting arch behind the wheel.
  ctx.fillStyle = '#3d3423';
  ctx.beginPath(); ctx.arc(cx, cy, r + 24, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#1d1409'; ctx.lineWidth = 5; ctx.stroke();
  const rng = makeRng(91);
  speckle(ctx, rng, cx - r, cy - r, r * 2, r * 2, 170, ['#a87a48', '#241a10', '#5d7a6e'], 2);
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(S.wheelAngle);
  for (const [rad, wdt, col] of [[r, 19, PAL.brass], [r - 30, 10, PAL.brassLow]]) {
    ctx.strokeStyle = col; ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,244,210,0.6)'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(0, 0, r + 7, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const gx = Math.cos(a), gy = Math.sin(a);
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 15; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx * 30, gy * 30); ctx.lineTo(gx * (r - 10), gy * (r - 10)); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,244,210,0.45)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(gx * 34 - gy * 5, gy * 34 + gx * 5); ctx.lineTo(gx * (r - 16) - gy * 5, gy * (r - 16) + gx * 5); ctx.stroke();
    ctx.fillStyle = PAL.woodHi;
    ctx.beginPath(); ctx.arc(gx * (r + 3), gy * (r + 3), 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.woodLow; ctx.lineWidth = 2.6; ctx.stroke();
  }
  ctx.restore();
  // Hub, crank and counterweight pin.
  ctx.fillStyle = brassGradient(ctx, cx, cy, 48);
  ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + S.wheelAngle;
    rivet(ctx, cx + Math.cos(a) * 33, cy + Math.sin(a) * 33, 4.6);
  }
  if (S.crankFitted) {
    const a = S.wheelAngle + 0.7;
    const ex = cx + Math.cos(a) * 74, ey = cy + Math.sin(a) * 74;
    ctx.strokeStyle = '#39474f'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.fillStyle = PAL.woodHi; ctx.beginPath(); ctx.arc(ex, ey, 15.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.woodLow; ctx.lineWidth = 2.8; ctx.stroke();
  }
  if (S.pinFitted) {
    ctx.fillStyle = PAL.green;
    ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
  }
  // v3 clean cover: no floating state pill — rust speckle, crank and
  // the green pin hub show the wheel's state; the objective names it.
  if (!S.oiled) {
    speckle(ctx, makeRng(7), cx - r, cy - r, r * 2, r * 2, 130, ['#b86834', '#8a4a22'], 3.4);
  }
}
