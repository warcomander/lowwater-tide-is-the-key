// tooltip-labels: hovering any of the 18 hotspots names it and rings it,
// so the room teaches its own clickable grammar.
import { PAL } from './palette-materials.js';
import { label, glowRing } from './canvas-helpers.js';
import { hotspots } from './hotspot-registry.js';
export function paintHoverTooltip(ctx, S, t) {
  if (!S.hover || S.overlay) return;
  const h = hotspots(S).find((spot) => spot.id === S.hover);
  if (!h) return;
  glowRing(ctx, h.x - 4, h.y - 4, h.w + 8, h.h + 8, t);
  const tx = Math.min(1140, Math.max(140, h.x + h.w / 2));
  const ty = h.y > 150 ? h.y - 26 : h.y + h.h + 26;
  ctx.font = '700 15px Georgia, serif';
  const w = ctx.measureText(h.name).width + 30;
  ctx.fillStyle = 'rgba(6,18,26,0.94)';
  ctx.beginPath(); ctx.roundRect(tx - w / 2, ty - 17, w, 34, 9); ctx.fill();
  ctx.strokeStyle = 'rgba(255,200,87,0.75)'; ctx.lineWidth = 1.6; ctx.stroke();
  label(ctx, h.name, tx, ty + 1, 15, PAL.amber);
}
export function paintControlsHint(ctx, S) {
  if (S.moves > 2 || S.overlay) return;
  label(ctx, 'click objects · F flood · D drain · L logbook · H hint when stalled',
    640, 82, 15, 'rgba(232,242,238,0.92)');
}
