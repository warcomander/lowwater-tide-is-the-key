// inventory-strip-painter: the 5-tool inventory — found tools lit with
// drawn icons, missing ones as named silhouettes you hunt for.
import { PAL } from './palette-materials.js';
import { TOOLS, toolCount } from './inventory-tools.js';
import { label, panel } from './canvas-helpers.js';
import { drawBrassKey } from './floor-grate-painter.js';
import { drawGlassFloatBall } from './glass-float-painter.js';
export const SLOT = { x: 16, y: 644, w: 76, h: 58, gap: 8 };
export function slotRect(i) { return { x: SLOT.x + i * (SLOT.w + SLOT.gap), y: SLOT.y, w: SLOT.w, h: SLOT.h }; }
function drawToolIcon(ctx, id, cx, cy, t) {
  if (id === 'brassKey') drawBrassKey(ctx, cx, cy - 6, 0.95, -0.4);
  else if (id === 'glassFloat') drawGlassFloatBall(ctx, cx, cy - 7, 17, t);
  else if (id === 'oilCan') {
    ctx.fillStyle = '#b8542e'; ctx.beginPath(); ctx.roundRect(cx - 13, cy - 20, 26, 30, 5); ctx.fill();
    ctx.strokeStyle = '#6e2f16'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.strokeStyle = PAL.brassHi; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 8, cy - 18); ctx.lineTo(cx + 22, cy - 30); ctx.stroke();
    label(ctx, 'OIL', cx, cy - 5, 11, '#ffe9c9');
  } else if (id === 'crank') {
    ctx.strokeStyle = '#c8d4d8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 18, cy + 4); ctx.lineTo(cx + 2, cy + 4); ctx.lineTo(cx + 2, cy - 14); ctx.lineTo(cx + 20, cy - 14); ctx.stroke();
    ctx.fillStyle = PAL.woodHi; ctx.beginPath(); ctx.arc(cx + 22, cy - 14, 7.5, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'logbook') {
    ctx.fillStyle = '#5c3a22'; ctx.beginPath(); ctx.roundRect(cx - 16, cy - 24, 32, 38, 3); ctx.fill();
    ctx.fillStyle = PAL.parchment; ctx.fillRect(cx - 11, cy - 19, 22, 28);
    ctx.strokeStyle = PAL.parchmentDark; ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(cx - 7, cy - 12 + i * 7); ctx.lineTo(cx + 7, cy - 12 + i * 7); ctx.stroke(); }
    label(ctx, 'LOG', cx, cy + 2, 9.5, PAL.paperInk);
  }
}
export function paintInventoryStrip(ctx, S, t) {
  label(ctx, `INVENTORY ${toolCount(S)}/5`, SLOT.x + 2, 637, 12, 'rgba(230,211,163,0.9)', 'left');
  TOOLS.forEach((tool, i) => {
    const r = slotRect(i);
    const have = S.have[tool.id] || (tool.id === 'glassFloat' && S.floatPlaced);
    panel(ctx, r.x, r.y, r.w, r.h, have ? 'rgba(28,62,72,0.96)' : 'rgba(10,24,32,0.9)',
      S.selectedTool === tool.id ? PAL.amber : 'rgba(242,205,126,0.45)', 9);
    if (have) drawToolIcon(ctx, tool.id, r.x + r.w / 2, r.y + 26, t);
    else label(ctx, '?', r.x + r.w / 2, r.y + 22, 24, 'rgba(207,238,232,0.4)');
    label(ctx, tool.short, r.x + r.w / 2, r.y + r.h - 11, 11.5, have ? PAL.moon : 'rgba(207,238,232,0.45)');
  });
}
