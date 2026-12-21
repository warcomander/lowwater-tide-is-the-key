// shelf-items-painter: the cabinet shelves stay alive — each of the 4
// shelf tools drawn big while it waits, keeper props (jars, wrench,
// rope, bottles) beside it, and a labelled empty hook once taken.
// Labels obey the ghost rule: nothing is lettered under the tide.
import { PAL } from './palette-materials.js';
import { label, aboveWater } from './canvas-helpers.js';
import { drawToolIcon } from './inventory-strip-painter.js';
const SHELVES = [
  { tool: 'logbook', name: 'LOGBOOK', cy: 343 },
  { tool: 'rag', name: 'RAG', cy: 403 },
  { tool: 'oilCan', name: 'OIL CAN', cy: 463 },
  { tool: 'crank', name: 'CRANK', cy: 523 },
];
function props(ctx, row, cy) {
  // Keeper clutter per shelf: jars, bottles, wrench, rope coil.
  if (row === 0) {
    for (const [jx, col] of [[188, '#7fb5a8'], [206, '#c9a86a']]) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(jx - 8, cy - 16, 16, 30, 4); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(jx - 5, cy - 13, 4, 24);
    }
  } else if (row === 1) {
    ctx.strokeStyle = '#c8d4d8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(182, cy + 12); ctx.lineTo(204, cy - 12); ctx.stroke();
    ctx.beginPath(); ctx.arc(207, cy - 15, 7, Math.PI * 0.7, Math.PI * 2.1); ctx.stroke();
  } else if (row === 2) {
    ctx.strokeStyle = '#c9b088'; ctx.lineWidth = 4.4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.ellipse(196, cy + 6 - i * 6, 17 - i * 2, 6.5, 0, 0, Math.PI * 2); ctx.stroke();
    }
  } else {
    for (const [jx, col] of [[186, '#4f8a6a'], [204, '#8a5a30']]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(jx - 7, cy + 14); ctx.lineTo(jx - 7, cy - 4); ctx.lineTo(jx - 3, cy - 14);
      ctx.lineTo(jx + 3, cy - 14); ctx.lineTo(jx + 7, cy - 4); ctx.lineTo(jx + 7, cy + 14);
      ctx.closePath(); ctx.fill();
    }
  }
}
export function paintShelfItems(ctx, S, t) {
  SHELVES.forEach((shelf, row) => {
    const cy = shelf.cy;
    // Shelf board.
    ctx.fillStyle = PAL.wood;
    ctx.fillRect(46, cy + 26, 172, 8);
    ctx.fillStyle = PAL.woodHi;
    ctx.fillRect(46, cy + 26, 172, 3);
    props(ctx, row, cy);
    if (!S.found[shelf.tool]) {
      drawToolIcon(ctx, shelf.tool, 104, cy + 4, t, 1.45);
      if (aboveWater(S, cy + 18)) {
        label(ctx, shelf.name, 104, cy + 19, 11.5, 'rgba(255,233,201,0.95)');
      }
    } else {
      // Empty hook where the tool hung.
      ctx.strokeStyle = 'rgba(200,212,216,0.8)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(104, cy + 2, 9, Math.PI * 0.15, Math.PI * 1.35); ctx.stroke();
      if (aboveWater(S, cy + 18)) {
        label(ctx, `${shelf.name} ✓`, 104, cy + 19, 11, 'rgba(160,230,190,0.85)');
      }
    }
  });
}
