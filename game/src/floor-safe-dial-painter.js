// floor-safe-dial-painter: Lock II — the floor safe whose three-wheel dial
// is readable only dry at Mark I, and holds the counterweight pin.
import { PAL, brassGradient, ironGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, shadowEllipse } from './canvas-helpers.js';
export function paintFloorSafe(ctx, S, t) {
  const { x, y, w, h } = GEO.safe;
  shadowEllipse(ctx, x + w / 2, 622, w * 0.6, 13, 0.42);
  ctx.fillStyle = ironGradient(ctx, x, y, w, h);
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = '#0c171e'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = 'rgba(230,211,163,0.4)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, h - 20, 9); ctx.stroke();
  for (const [rx, ry] of [[x + 14, y + 14], [x + w - 14, y + 14], [x + 14, y + h - 14], [x + w - 14, y + h - 14]]) rivet(ctx, rx, ry, 4);
  if (S.safeOpen) {
    ctx.fillStyle = '#08161d'; ctx.beginPath(); ctx.roundRect(x + 24, y + 18, w - 48, h - 36, 8); ctx.fill();
    label(ctx, 'PIN TAKEN', x + w / 2, y + h / 2, 16, PAL.green);
  } else {
    paintSafeDial(ctx, S, t, GEO.dial.x + GEO.dial.w / 2, GEO.dial.y + GEO.dial.h / 2, 34);
    label(ctx, 'DIAL', x + 34, y + h / 2, 13, 'rgba(230,211,163,0.85)');
    label(ctx, 'SAFE', x + w - 36, y + h / 2, 14, 'rgba(230,211,163,0.85)');
  }
  label(ctx, S.locks[1] ? 'LOCK II ✓' : 'LOCK II', x - 8, y + h / 2, 15, S.locks[1] ? PAL.green : PAL.amber, 'right');
}
export function paintSafeDial(ctx, S, t, cx, cy, r) {
  ctx.fillStyle = brassGradient(ctx, cx, cy, r + 8);
  ctx.beginPath(); ctx.arc(cx, cy, r + 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = '#1c2b33'; ctx.beginPath(); ctx.arc(cx, cy, r - 4, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = 'rgba(242,205,126,0.8)'; ctx.lineWidth = i % 3 === 0 ? 3.4 : 1.8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
    ctx.lineTo(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5));
    ctx.stroke();
  }
  const shown = S.dial.join('·');
  label(ctx, shown, cx, cy - 6, 19, PAL.brassHi);
  label(ctx, 'TURN', cx, cy + 15, 11, 'rgba(230,211,163,0.8)');
  ctx.fillStyle = PAL.red;
  ctx.beginPath(); ctx.moveTo(cx - 6, cy - r - 2); ctx.lineTo(cx + 6, cy - r - 2); ctx.lineTo(cx, cy - r + 9); ctx.closePath(); ctx.fill();
}
