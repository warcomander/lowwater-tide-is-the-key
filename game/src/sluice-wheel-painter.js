// sluice-wheel-painter: the dominant brass wheel — rusted, then oiled,
// cranked and pinned; it turns with weight and throws ratchet sparks.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, shadowEllipse } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
export function paintSluiceWheel(ctx, S, t) {
  const { cx, cy, r } = GEO.wheel;
  shadowEllipse(ctx, cx, 622, r * 0.95, 16, 0.38);
  // Stone mounting arch behind the wheel.
  ctx.fillStyle = '#1a333e';
  ctx.beginPath(); ctx.arc(cx, cy, r + 26, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#0c1f28'; ctx.lineWidth = 5; ctx.stroke();
  const rng = makeRng(91);
  speckle(ctx, rng, cx - r, cy - r, r * 2, r * 2, 160, ['#4d727c', '#0c2029'], 2);
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(S.wheelAngle);
  // Rim: two brass rings with a darker channel.
  for (const [rad, wdt, col] of [[r, 17, PAL.brass], [r - 26, 9, PAL.brassLow]]) {
    ctx.strokeStyle = col; ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,240,200,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, r + 6, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke();
  // Eight spokes with grip handles.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const gx = Math.cos(a), gy = Math.sin(a);
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx * 26, gy * 26); ctx.lineTo(gx * (r - 8), gy * (r - 8)); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,240,200,0.4)'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(gx * 30 - gy * 4, gy * 30 + gx * 4); ctx.lineTo(gx * (r - 14) - gy * 4, gy * (r - 14) + gx * 4); ctx.stroke();
    ctx.fillStyle = PAL.woodHi;
    ctx.beginPath(); ctx.arc(gx * (r + 2), gy * (r + 2), 12.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.woodLow; ctx.lineWidth = 2.4; ctx.stroke();
  }
  ctx.restore();
  // Hub, crank and counterweight pin.
  ctx.fillStyle = brassGradient(ctx, cx, cy, 44);
  ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + S.wheelAngle;
    rivet(ctx, cx + Math.cos(a) * 30, cy + Math.sin(a) * 30, 4.4);
  }
  if (S.crankFitted) {
    const a = S.wheelAngle + 0.7;
    const ex = cx + Math.cos(a) * 66, ey = cy + Math.sin(a) * 66;
    ctx.strokeStyle = '#39474f'; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.fillStyle = PAL.woodHi; ctx.beginPath(); ctx.arc(ex, ey, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.woodLow; ctx.lineWidth = 2.6; ctx.stroke();
  }
  if (S.pinFitted) {
    ctx.fillStyle = PAL.green;
    ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
    label(ctx, 'PIN', cx, cy + 30, 11.5, PAL.green);
  } else if (S.locks[1]) {
    label(ctx, 'PIN?', cx, cy, 14, PAL.amber);
  }
  if (!S.oiled) {
    speckle(ctx, makeRng(7), cx - r, cy - r, r * 2, r * 2, 90, ['#a65a2e', '#7a3f1e'], 3);
    label(ctx, 'RUSTED — OIL ME', cx, cy + r + 30, 15, PAL.amber);
  } else if (!S.crankFitted) {
    label(ctx, 'OILED — FIT THE CRANK', cx, cy + r + 30, 15, PAL.amber);
  }
}
