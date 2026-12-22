// tooltip-labels: hovering any of the 18 hotspots names it and rings
// it, so the room teaches its own clickable grammar.
import { PAL } from './palette-materials.js';
import { label, glowRing } from './canvas-helpers.js';
import { hotspots } from './hotspot-registry.js';
export function paintHoverTooltip(ctx, S, t) {
  if (!S.hover || S.overlay) return;
  const h = hotspots(S).find((spot) => spot.id === S.hover);
  if (!h) return;
  glowRing(ctx, h.x - 4, h.y - 4, h.w + 8, h.h + 8, t);
  const tx = Math.min(1140, Math.max(140, h.x + h.w / 2));
  const ty = h.y > 170 ? h.y - 26 : h.y + h.h + 26;
  ctx.font = '700 15px Georgia, serif';
  const w = ctx.measureText(h.name).width + 30;
  ctx.fillStyle = 'rgba(24,16,9,0.95)';
  ctx.beginPath(); ctx.roundRect(tx - w / 2, ty - 17, w, 34, 9); ctx.fill();
  ctx.strokeStyle = 'rgba(255,200,87,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  label(ctx, h.name, tx, ty + 1, 15, PAL.amber);
}
export function paintControlsHint(ctx, S) {
  if (S.moves > 2 || S.overlay || S.escaped) return;
  ctx.fillStyle = 'rgba(24,16,9,0.85)';
  ctx.beginPath(); ctx.roundRect(300, 592, 492, 28, 8); ctx.fill();
  label(ctx, 'click objects · F flood · D drain · L logbook · C chart · H hint when stalled',
    546, 607, 13.5, 'rgba(236,246,242,0.95)');
}
