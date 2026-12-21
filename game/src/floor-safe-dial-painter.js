// floor-safe-dial-painter: Lock II — the floor safe whose three-wheel
// dial is readable only dry at Mark I, holding the counterweight pin.
// No LOCK lettering here (door bars only); dry state pills only.
import { PAL, brassGradient, ironGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, shadowEllipse, aboveWater, statePill } from './canvas-helpers.js';
import { drawToolIcon } from './inventory-strip-painter.js';
export function paintFloorSafe(ctx, S, t) {
  const { x, y, w, h } = GEO.safe;
  shadowEllipse(ctx, x + w / 2, 620, w * 0.6, 13, 0.4);
  ctx.fillStyle = ironGradient(ctx, x, y, w, h);
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = '#0e2833'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = 'rgba(247,220,154,0.45)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, h - 20, 9); ctx.stroke();
  for (const [rx, ry] of [[x + 14, y + 14], [x + w - 14, y + 14], [x + 14, y + h - 14], [x + w - 14, y + h - 14]]) rivet(ctx, rx, ry, 4);
  if (S.safeOpen) {
    ctx.fillStyle = '#0a1e28'; ctx.beginPath(); ctx.roundRect(x + 18, y + 14, w - 36, h - 28, 8); ctx.fill();
    if (!S.found.pin) {
      drawToolIcon(ctx, 'pin', x + 52, y + h / 2 + 4, t, 1.5);
      if (aboveWater(S, y + h / 2)) label(ctx, 'PIN — TAKE IT', x + 122, y + h / 2, 15, PAL.amber);
    } else if (aboveWater(S, y + h / 2)) {
      label(ctx, 'PIN TAKEN ✓', x + w / 2, y + h / 2, 16, PAL.green);
    }
  } else {
    paintSafeDial(ctx, S, t, GEO.dial.x + GEO.dial.w / 2, GEO.dial.y + GEO.dial.h / 2, 36);
    if (aboveWater(S, y + h / 2)) {
      label(ctx, 'SAFE', x + 36, y + h / 2, 14.5, 'rgba(247,220,154,0.9)');
      label(ctx, 'DIAL', x + w - 34, y + h / 2, 13.5, 'rgba(247,220,154,0.9)');
    }
  }
  if (aboveWater(S, y - 16)) {
    statePill(ctx, S.locks[1] ? 'SAFE OPEN ✓' : 'FLOOR SAFE', x + w / 2, y - 17, 12.5,
      S.locks[1] ? PAL.green : PAL.amber, 'rgba(10,24,32,0.9)');
  }
}
export function paintSafeDial(ctx, S, t, cx, cy, r) {
  ctx.fillStyle = brassGradient(ctx, cx, cy, r + 8);
  ctx.beginPath(); ctx.arc(cx, cy, r + 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = '#22363f'; ctx.beginPath(); ctx.arc(cx, cy, r - 4, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = 'rgba(247,220,154,0.85)'; ctx.lineWidth = i % 3 === 0 ? 3.4 : 1.8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
    ctx.lineTo(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5));
    ctx.stroke();
  }
  // No ghost lettering: a drowned dial is brass shape only.
  if (cy < S.waterY - 4) {
    const roman = ['', 'I', 'II', 'III', 'IV'];
    label(ctx, S.dial.map((d) => roman[d]).join('·'), cx, cy - 7, 19, PAL.brassHi);
    label(ctx, 'TURN', cx, cy + 15, 11, 'rgba(247,220,154,0.85)');
  }
  ctx.fillStyle = PAL.red;
  ctx.beginPath(); ctx.moveTo(cx - 6, cy - r - 2); ctx.lineTo(cx + 6, cy - r - 2); ctx.lineTo(cx, cy - r + 9); ctx.closePath(); ctx.fill();
}
