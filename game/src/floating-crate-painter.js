// floating-crate-painter: the chained crate that becomes a boat, then
// a step — it rides the animated surface, carries the chain hook at
// Mark II, and its stencil tells its true state at every waterline.
import { PAL } from './palette-materials.js';
import { GEO, crateTopY } from './hotspot-registry.js';
import { label, shadowEllipse, statePill } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
import { drawToolIcon } from './inventory-strip-painter.js';
export function crateStateLabel(S) {
  if (S.escaped) return 'AT REST ✓';
  if (S.floatPlaced) return 'JOB DONE ✓';
  if (S.mark >= 4) return 'AFLOAT HIGH';
  if (S.mark === 3) return 'STEP UP ↑';
  if (S.mark === 2) return S.found.chainHook ? 'FLOATS' : 'FLOATS · CHAIN?';
  return 'CHAINED';
}
export function paintFloatingCrate(ctx, S, t) {
  const { x, w, h } = GEO.crate;
  const bob = S.mark >= 2 ? Math.sin(t * 1.7) * 4 : 0;
  const y = crateTopY(S) + bob;
  const tilt = S.mark >= 2 ? Math.sin(t * 1.3) * 0.02 : 0;
  // Chain to the wall ring.
  ctx.strokeStyle = 'rgba(210,224,228,0.8)'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(x + 8, y + 16); ctx.quadraticCurveTo(x - 30, y - 44, 838, 306); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = '#a8bcc4'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(838, 302, 10, 0, Math.PI * 2); ctx.stroke();
  shadowEllipse(ctx, x + w / 2, Math.min(620, S.waterY + 26), w * 0.58, 12, 0.3);
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2); ctx.rotate(tilt); ctx.translate(-w / 2, -h / 2);
  const wood = ctx.createLinearGradient(0, 0, 0, h);
  wood.addColorStop(0, PAL.woodHi); wood.addColorStop(0.6, PAL.wood); wood.addColorStop(1, PAL.woodLow);
  ctx.fillStyle = wood; ctx.fillRect(0, 0, w, h);
  for (let i = 1; i < 4; i++) {
    ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.fillRect(0, (h / 4) * i - 2, w, 4);
  }
  ctx.strokeStyle = PAL.woodLow; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(82,58,34,0.9)';
  ctx.beginPath(); ctx.moveTo(4, 4); ctx.lineTo(w - 4, h - 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w - 4, 4); ctx.lineTo(4, h - 4); ctx.stroke();
  speckle(ctx, makeRng(23), 0, 0, w, h, 70, ['#4a3319', '#c99a5e'], 1.8);
  label(ctx, 'HARROWGATE', w / 2 - 12, 24, 15, 'rgba(250,232,190,0.95)');
  label(ctx, crateStateLabel(S), w / 2 - 12, 46, 13.5,
    S.escaped || S.floatPlaced ? PAL.green : 'rgba(250,232,190,0.9)');
  ctx.restore();
  // The chain hook waiting on the crate's side, once it floats.
  if (!S.found.chainHook && S.mark >= 2) {
    drawToolIcon(ctx, 'chainHook', x + 119, y + 28, t, 1.25);
    statePill(ctx, 'CHAIN HOOK', x + w / 2, y - 18, 12.5, PAL.amber, 'rgba(26,16,4,0.9)');
  }
}
