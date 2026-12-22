// tool-cabinet-painter: Lock I — the padlocked tool cabinet. Open, its
// four shelves show the tools (or labelled empty hooks) and keeper
// props; the padlock hangs OPEN on its hasp, shackle swung wide.
// The LOCK I lettering lives only on the door bars — never doubled.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, shadowEllipse, aboveWater, lampDot } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
import { paintShelfItems } from './shelf-items-painter.js';
export function paintToolCabinet(ctx, S, t) {
  const { x, y, w, h } = GEO.cabinet;
  shadowEllipse(ctx, x + w / 2, 620, w * 0.62, 14, 0.38);
  const body = ctx.createLinearGradient(x, y, x + w, y);
  body.addColorStop(0, '#7a4e28'); body.addColorStop(0.5, '#5d3a1e'); body.addColorStop(1, '#3d2712');
  ctx.fillStyle = body; ctx.fillRect(x, y, w, h);
  // Vertical timber planks with grain.
  ctx.strokeStyle = 'rgba(30,18,8,0.55)'; ctx.lineWidth = 2;
  for (let px = x + 28; px < x + w; px += 28) {
    ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke();
  }
  ctx.strokeStyle = '#241608'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#8a5a30'; ctx.fillRect(x - 6, y - 12, w + 12, 16);
  ctx.fillStyle = PAL.brass; ctx.fillRect(x - 6, y + 2, w + 12, 3);
  const rng = makeRng(55);
  speckle(ctx, rng, x, y, w, h, 130, ['#c48c4c', '#241608', '#e0aa4e'], 1.7);
  if (S.cabinetOpen) {
    // Warm lit interior, doors swung wide, shelves alive with items.
    const inner = ctx.createLinearGradient(0, y, 0, y + h);
    inner.addColorStop(0, '#57401f'); inner.addColorStop(0.5, '#453216'); inner.addColorStop(1, '#2e2412');
    ctx.fillStyle = inner; ctx.fillRect(x + 10, y + 12, w - 20, h - 30);
    const lamp = ctx.createRadialGradient(x + w / 2, y + 60, 8, x + w / 2, y + 60, 190);
    lamp.addColorStop(0, 'rgba(255,190,100,0.46)'); lamp.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = lamp; ctx.fillRect(x + 10, y + 12, w - 20, h - 30);
    paintShelfItems(ctx, S, t);
    ctx.fillStyle = '#6b4423';
    ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x - 32, y + 34); ctx.lineTo(x - 32, y + h - 26); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#241608'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w, y + 8); ctx.lineTo(x + w + 32, y + 34); ctx.lineTo(x + w + 32, y + h - 26); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    ctx.stroke();
  } else {
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 3;
    ctx.strokeRect(x + 14, y + 18, w - 28, h - 52);
    ctx.beginPath(); ctx.moveTo(x + w / 2, y + 18); ctx.lineTo(x + w / 2, y + h - 34); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.fillRect(x + 30, y + 36 + i * 13, w - 60, 6); }
    if (aboveWater(S, y + 128)) label(ctx, 'TOOLS', x + w / 2, y + 122, 22, 'rgba(255,233,201,0.95)');
    if (aboveWater(S, y + 152)) label(ctx, 'KEEP DRY — MARK I', x + w / 2, y + 148, 12.5, 'rgba(255,233,201,0.7)');
  }
  // Clutter on the cabinet top: stacked keeper books and an oil can.
  const topY = y - 12;
  const bookCols = ['#7a3b26', '#2e5c4a', '#8a5f22'];
  bookCols.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(x + 18 + i * 3, topY - 13 - i * 12, 62 - i * 7, 12, 2); ctx.fill();
    ctx.fillStyle = 'rgba(247,220,154,0.8)';
    ctx.fillRect(x + 22 + i * 3, topY - 10 - i * 12, 54 - i * 7, 2);
  });
  ctx.fillStyle = '#a84a28';
  ctx.beginPath(); ctx.roundRect(x + 128, topY - 30, 24, 30, 4); ctx.fill();
  ctx.strokeStyle = '#6e2f16'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = PAL.brassHi; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 148, topY - 27); ctx.lineTo(x + 162, topY - 40); ctx.stroke();
  for (const [rx, ry] of [[x + 10, y + 10], [x + w - 10, y + 10], [x + 10, y + h - 10], [x + w - 10, y + h - 10]]) rivet(ctx, rx, ry, 4);
  paintPadlock(ctx, S, t);
}
export function paintPadlock(ctx, S, t) {
  const { x, y, w, h } = GEO.padlock;
  const cx = x + w / 2, cy = y + h / 2 + 10;
  // Hasp plate on the cabinet edge.
  ctx.fillStyle = '#3d2c16'; ctx.beginPath(); ctx.roundRect(cx - 30, cy - 44, 60, 20, 5); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2; ctx.stroke();
  rivet(ctx, cx - 20, cy - 34, 3.6); rivet(ctx, cx + 20, cy - 34, 3.6);
  // Shackle: closed through the hasp, or swung wide open — body
  // tilted on its hinge so the open state reads at a glance.
  ctx.save();
  if (S.locks[0]) { ctx.translate(cx + 18, cy - 26); ctx.rotate(0.42); ctx.translate(-(cx + 18), -(cy - 26)); }
  ctx.strokeStyle = '#d4dee2'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (S.locks[0]) ctx.arc(cx + 4, cy - 16, 16, Math.PI * 0.55, Math.PI * 2.05);
  else ctx.arc(cx, cy - 16, 16, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = brassGradient(ctx, cx, cy, 32);
  ctx.beginPath(); ctx.roundRect(cx - 25, cy - 16, 50, 46, 8); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#2a1d08';
  ctx.beginPath(); ctx.arc(cx, cy + 2, 6.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(cx - 2.7, cy + 2, 5.4, 13);
  if (!S.locks[0]) {
    const glint = 0.5 + 0.5 * Math.sin(t * 3);
    ctx.fillStyle = `rgba(255,240,190,${0.35 + glint * 0.55})`;
    ctx.beginPath(); ctx.arc(cx - 14, cy - 8, 4.8, 0, Math.PI * 2); ctx.fill();
  }
  lampDot(ctx, cx + 16, cy + 16, 5.5, S.locks[0]);
  ctx.restore();
}
