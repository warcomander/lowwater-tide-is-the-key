// floating-crate-painter: the chained crate that becomes a boat, then a
// step — it rides the animated surface and bobs with the swell.
import { PAL } from './palette-materials.js';
import { GEO, crateTopY } from './hotspot-registry.js';
import { label, shadowEllipse } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
export function paintFloatingCrate(ctx, S, t) {
  const { x, w, h } = GEO.crate;
  const bob = S.mark >= 2 ? Math.sin(t * 1.7) * 4 : 0;
  const y = crateTopY(S) + bob;
  const tilt = S.mark >= 2 ? Math.sin(t * 1.3) * 0.02 : 0;
  // Chain to the wall ring.
  ctx.strokeStyle = 'rgba(190,205,210,0.75)'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(x + 8, y + 16); ctx.quadraticCurveTo(x - 34, y - 40, 796, 300); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = '#8fa5ad'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(796, 296, 10, 0, Math.PI * 2); ctx.stroke();
  shadowEllipse(ctx, x + w / 2, Math.min(622, S.waterY + 26), w * 0.58, 12, 0.3);
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2); ctx.rotate(tilt); ctx.translate(-w / 2, -h / 2);
  const wood = ctx.createLinearGradient(0, 0, 0, h);
  wood.addColorStop(0, PAL.woodHi); wood.addColorStop(0.6, PAL.wood); wood.addColorStop(1, PAL.woodLow);
  ctx.fillStyle = wood; ctx.fillRect(0, 0, w, h);
  for (let i = 1; i < 4; i++) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, (h / 4) * i - 2, w, 4);
  }
  ctx.strokeStyle = PAL.woodLow; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(70,48,28,0.9)';
  ctx.beginPath(); ctx.moveTo(4, 4); ctx.lineTo(w - 4, h - 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w - 4, 4); ctx.lineTo(4, h - 4); ctx.stroke();
  speckle(ctx, makeRng(23), 0, 0, w, h, 70, ['#3d2812', '#b98a52'], 1.8);
  label(ctx, 'HARROWGATE', w / 2, 22, 14, 'rgba(240,222,180,0.92)');
  label(ctx, S.mark >= 4 ? 'AFLOAT HIGH' : S.mark === 3 ? 'STEP UP ↑' : S.mark === 2 ? 'FLOATS' : 'CHAINED', w / 2, 42, 13, 'rgba(240,222,180,0.85)');
  ctx.restore();
}
