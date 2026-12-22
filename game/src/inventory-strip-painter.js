// inventory-strip-painter: the keeper's tools — held tools lit, the
// spent float dimmed in its slot, missing ones as '?' silhouettes.
// No counter: the slots themselves say what you carry.
import { PAL } from './palette-materials.js';
import { TOOLS } from './inventory-tools.js';
import { label, panel } from './canvas-helpers.js';
import { drawBrassKey } from './floor-grate-painter.js';
import { drawGlassFloatBall } from './glass-float-painter.js';
export const SLOT = { x: 16, y: 644, w: 76, h: 50, gap: 8 };
export function slotRect(i) { return { x: SLOT.x + i * (SLOT.w + SLOT.gap), y: SLOT.y, w: SLOT.w, h: SLOT.h }; }
export function drawToolIcon(ctx, id, cx, cy, t, scale = 1) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(scale, scale); ctx.translate(-cx, -cy);
  if (id === 'brassKey') drawBrassKey(ctx, cx, cy - 4, 0.8, -0.4);
  else if (id === 'glassFloat') drawGlassFloatBall(ctx, cx, cy - 5, 14, t);
  else if (id === 'oilCan') {
    ctx.fillStyle = '#c65a30'; ctx.beginPath(); ctx.roundRect(cx - 11, cy - 17, 22, 26, 5); ctx.fill();
    ctx.strokeStyle = '#6e2f16'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.strokeStyle = PAL.brassHi; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 7, cy - 15); ctx.lineTo(cx + 19, cy - 26); ctx.stroke();
    label(ctx, 'OIL', cx, cy - 3, 10, '#ffe9c9');
  } else if (id === 'crank') {
    ctx.strokeStyle = '#d4dee2'; ctx.lineWidth = 5.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 16, cy + 5); ctx.lineTo(cx + 1, cy + 5); ctx.lineTo(cx + 1, cy - 11); ctx.lineTo(cx + 17, cy - 11); ctx.stroke();
    ctx.fillStyle = PAL.woodHi; ctx.beginPath(); ctx.arc(cx + 19, cy - 11, 6.8, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'logbook') {
    ctx.fillStyle = '#6b4426'; ctx.beginPath(); ctx.roundRect(cx - 14, cy - 20, 28, 33, 3); ctx.fill();
    ctx.fillStyle = PAL.parchment; ctx.fillRect(cx - 9, cy - 15, 18, 24);
    ctx.strokeStyle = PAL.parchmentDark; ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(cx - 6, cy - 9 + i * 6); ctx.lineTo(cx + 6, cy - 9 + i * 6); ctx.stroke(); }
    label(ctx, 'LOG', cx, cy + 3, 8.5, PAL.paperInk);
  } else if (id === 'pin') {
    ctx.fillStyle = '#d4dee2';
    ctx.beginPath(); ctx.roundRect(cx - 5, cy - 18, 10, 30, 4); ctx.fill();
    ctx.strokeStyle = '#5d767f'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(cx, cy - 18, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.brassLow; ctx.stroke();
    label(ctx, 'PIN', cx, cy + 4, 8.5, '#33454f');
  }
  ctx.restore();
}
export function paintInventoryStrip(ctx, S, t) {
  label(ctx, 'INVENTORY', SLOT.x + 2, 636, 12.5, 'rgba(247,220,154,0.92)', 'left');
  TOOLS.forEach((tool, i) => {
    const r = slotRect(i);
    const held = S.have[tool.id];
    const found = held || (tool.id === 'glassFloat' && S.floatPlaced);
    panel(ctx, r.x, r.y, r.w, r.h,
      found ? (held ? 'rgba(84,56,28,0.97)' : 'rgba(52,36,20,0.95)') : 'rgba(24,16,9,0.9)',
      S.selectedTool === tool.id ? PAL.amber : 'rgba(247,220,154,0.5)', 9);
    if (found) {
      ctx.save(); ctx.globalAlpha = held ? 1 : 0.5;
      drawToolIcon(ctx, tool.id, r.x + r.w / 2, r.y + 21, t, 1.05);
      ctx.restore();
    } else label(ctx, '?', r.x + r.w / 2, r.y + 19, 22, 'rgba(207,238,232,0.42)');
    label(ctx, tool.short, r.x + r.w / 2, r.y + r.h - 8, 11, found ? PAL.moon : 'rgba(207,238,232,0.45)');
  });
}
