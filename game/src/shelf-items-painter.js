// shelf-items-painter: the cabinet shelves stay full and alive —
// book spines, bottles, jars, tins, rope and hanging tools crowd
// every board around the shelf tool that waits there, and the clutter
// stays once the tool is taken. Only waiting tools carry a label.
import { PAL } from './palette-materials.js';
import { label, aboveWater } from './canvas-helpers.js';
import { drawToolIcon } from './inventory-strip-painter.js';
const SHELVES = [
  { tool: 'logbook', name: 'LOGBOOK', cy: 343 },
  { tool: null, name: '', cy: 403 },
  { tool: 'oilCan', name: 'OIL CAN', cy: 463 },
  { tool: 'crank', name: 'CRANK', cy: 523 },
];
function bookRow(ctx, x, baseY, widths) {
  const cols = ['#7a3b26', '#2e5c4a', '#8a5f22', '#4a3a5c', '#6b4423', '#33586e'];
  let bx = x;
  widths.forEach((w, i) => {
    const h = 30 + ((i * 7) % 9);
    ctx.fillStyle = cols[i % cols.length];
    ctx.fillRect(bx, baseY - h, w, h);
    ctx.fillStyle = 'rgba(247,220,154,0.75)';
    ctx.fillRect(bx + 1.5, baseY - h + 5, w - 3, 2);
    ctx.fillRect(bx + 1.5, baseY - 9, w - 3, 2);
    bx += w + 1.6;
  });
}
function bottle(ctx, bx, baseY, h, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(bx - 7, baseY); ctx.lineTo(bx - 7, baseY - h + 10);
  ctx.lineTo(bx - 3, baseY - h); ctx.lineTo(bx + 3, baseY - h);
  ctx.lineTo(bx + 7, baseY - h + 10); ctx.lineTo(bx + 7, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9a86a'; ctx.fillRect(bx - 3, baseY - h - 4, 6, 5);
  ctx.fillStyle = 'rgba(255,240,200,0.45)'; ctx.fillRect(bx - 4.5, baseY - h + 12, 3, h - 18);
}
function jar(ctx, bx, baseY, h, col) {
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.roundRect(bx - 9, baseY - h, 18, h, 4); ctx.fill();
  ctx.fillStyle = '#8a6526'; ctx.fillRect(bx - 10, baseY - h - 4, 20, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(bx - 6, baseY - h + 4, 4, h - 9);
}
function props(ctx, row, cy) {
  // Keeper clutter crowding every shelf: books left, bottles and jars
  // right, a hanging tool and rope between — silhouettes that read.
  const baseY = cy + 26;
  if (row === 0) {
    bookRow(ctx, 52, baseY, [9, 7, 10, 8]);
    jar(ctx, 168, baseY, 30, '#7fb5a8'); jar(ctx, 192, baseY, 24, '#c9a86a');
    bottle(ctx, 212, baseY, 34, '#4f8a6a');
  } else if (row === 1) {
    bottle(ctx, 60, baseY, 36, '#8a5a30'); bottle(ctx, 78, baseY, 28, '#2e6c5a');
    jar(ctx, 96, baseY, 22, '#b98f52');
    bookRow(ctx, 158, baseY, [8, 10, 7, 9, 8]);
    // Wrench hung on a nail.
    ctx.strokeStyle = '#d8cbb2'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(140, cy + 16); ctx.lineTo(152, cy - 12); ctx.stroke();
    ctx.beginPath(); ctx.arc(155, cy - 16, 7, Math.PI * 0.7, Math.PI * 2.1); ctx.stroke();
  } else if (row === 2) {
    bookRow(ctx, 52, baseY, [10, 8, 7]);
    jar(ctx, 92, baseY, 26, '#a87a48');
    ctx.strokeStyle = '#d8b988'; ctx.lineWidth = 4.6;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.ellipse(186, baseY - 5 - i * 6.5, 19 - i * 2.4, 7, 0, 0, Math.PI * 2); ctx.stroke();
    }
    bottle(ctx, 216, baseY, 30, '#6b4a7a');
  } else {
    bottle(ctx, 58, baseY, 34, '#4f8a6a'); bottle(ctx, 76, baseY, 40, '#8a5a30');
    jar(ctx, 96, baseY, 24, '#7fb5a8');
    bookRow(ctx, 164, baseY, [9, 7, 10, 8]);
    // Hammer hung beside the books.
    ctx.strokeStyle = '#a97a48'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(146, cy + 18); ctx.lineTo(150, cy - 10); ctx.stroke();
    ctx.fillStyle = '#8d8574'; ctx.fillRect(138, cy - 18, 24, 10);
  }
}
export function paintShelfItems(ctx, S, t) {
  SHELVES.forEach((shelf, row) => {
    const cy = shelf.cy;
    // Shelf board on iron brackets.
    ctx.fillStyle = '#3d3423';
    ctx.fillRect(56, cy + 34, 6, 12); ctx.fillRect(204, cy + 34, 6, 12);
    ctx.fillStyle = PAL.wood;
    ctx.fillRect(46, cy + 26, 172, 8);
    ctx.fillStyle = PAL.woodHi;
    ctx.fillRect(46, cy + 26, 172, 3);
    props(ctx, row, cy);
    if (shelf.tool && !S.have[shelf.tool]) {
      drawToolIcon(ctx, shelf.tool, 104, cy + 4, t, 1.45);
      if (aboveWater(S, cy + 18)) {
        label(ctx, shelf.name, 104, cy + 19, 11.5, 'rgba(255,233,201,0.95)');
      }
    } else if (shelf.tool) {
      // Empty hook where the tool hung.
      ctx.strokeStyle = 'rgba(200,212,216,0.8)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(104, cy + 2, 9, Math.PI * 0.15, Math.PI * 1.35); ctx.stroke();
    }
  });
}
