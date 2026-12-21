// inventory-strip-painter: the 8-tool inventory — found tools lit with
// drawn icons and state tags (HELD/FITTED/USED/IN CAGE), missing ones
// as named silhouettes. Click two tools to combine (3 pairings).
import { PAL } from './palette-materials.js';
import { TOOLS, toolCount, toolStateTag } from './inventory-tools.js';
import { combinedBadge } from './tool-combines.js';
import { label, panel } from './canvas-helpers.js';
import { drawBrassKey } from './floor-grate-painter.js';
import { drawGlassFloatBall } from './glass-float-painter.js';
export const SLOT = { x: 16, y: 644, w: 56, h: 50, gap: 5 };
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
  } else if (id === 'rag') {
    ctx.fillStyle = '#b8a888';
    ctx.beginPath();
    ctx.moveTo(cx - 15, cy - 12); ctx.quadraticCurveTo(cx - 4, cy - 19, cx + 6, cy - 13);
    ctx.quadraticCurveTo(cx + 16, cy - 8, cx + 13, cy + 4);
    ctx.quadraticCurveTo(cx + 4, cy + 12, cx - 8, cy + 9);
    ctx.quadraticCurveTo(cx - 17, cy + 3, cx - 15, cy - 12); ctx.fill();
    ctx.strokeStyle = '#7a6c4e'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(90,60,20,0.55)';
    ctx.beginPath(); ctx.ellipse(cx + 2, cy - 2, 7, 4.6, 0.4, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'chainHook') {
    ctx.strokeStyle = '#c8d4d8'; ctx.lineWidth = 3.4; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 16, cy - 14); ctx.quadraticCurveTo(cx + 2, cy - 4, cx + 8, cy + 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = PAL.brassHi; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx + 9, cy + 7, 8, Math.PI * 0.9, Math.PI * 2.25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 15, cy + 1); ctx.lineTo(cx + 19, cy - 6); ctx.stroke();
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
  label(ctx, `INVENTORY ${toolCount(S)}/8 · click 2 tools to combine`, SLOT.x + 2, 636, 12, 'rgba(247,220,154,0.92)', 'left');
  TOOLS.forEach((tool, i) => {
    const r = slotRect(i);
    const found = S.found[tool.id];
    const held = S.have[tool.id];
    panel(ctx, r.x, r.y, r.w, r.h,
      found ? (held ? 'rgba(34,78,90,0.97)' : 'rgba(22,52,62,0.95)') : 'rgba(10,24,32,0.9)',
      S.selectedTool === tool.id ? PAL.amber : 'rgba(247,220,154,0.5)', 9);
    if (found) drawToolIcon(ctx, tool.id, r.x + r.w / 2, r.y + 21, t, 0.92);
    else label(ctx, '?', r.x + r.w / 2, r.y + 19, 22, 'rgba(207,238,232,0.42)');
    label(ctx, tool.short, r.x + r.w / 2, r.y + r.h - 8, 10.5, found ? PAL.moon : 'rgba(207,238,232,0.45)');
    const tag = toolStateTag(S, tool.id);
    const badge = combinedBadge(S, tool.id);
    if (badge && (!tag || tag === 'HELD')) label(ctx, badge, r.x + r.w - 3, r.y + 10, 8.5, PAL.green, 'right');
    if (tag && tag !== 'HELD') label(ctx, tag, r.x + 3, r.y + 10, 7, 'rgba(255,200,87,0.92)', 'left');
  });
}
