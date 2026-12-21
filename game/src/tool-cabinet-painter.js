// tool-cabinet-painter: Lock I — the padlocked tool cabinet. Open, its
// four shelves show the tools (or labelled empty hooks) and keeper
// props; the padlock hangs OPEN on its hasp with a green state pill.
// The LOCK I lettering lives only on the door bars — never doubled.
import { PAL, brassGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, shadowEllipse, statePill, aboveWater } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
import { paintShelfItems } from './shelf-items-painter.js';
export function paintToolCabinet(ctx, S, t) {
  const { x, y, w, h } = GEO.cabinet;
  shadowEllipse(ctx, x + w / 2, 620, w * 0.62, 14, 0.38);
  const body = ctx.createLinearGradient(x, y, x + w, y);
  body.addColorStop(0, '#41707e'); body.addColorStop(0.5, '#2c5462'); body.addColorStop(1, '#1a3946');
  ctx.fillStyle = body; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#0e2833'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#52828f'; ctx.fillRect(x - 6, y - 12, w + 12, 16);
  ctx.fillStyle = PAL.brass; ctx.fillRect(x - 6, y + 2, w + 12, 3);
  const rng = makeRng(55);
  speckle(ctx, rng, x, y, w, h, 110, ['#9fc4bd', '#14303c', '#b87a40'], 1.7);
  if (S.cabinetOpen) {
    // Warm lit interior, doors swung wide, shelves alive with items.
    const inner = ctx.createLinearGradient(0, y, 0, y + h);
    inner.addColorStop(0, '#3d3423'); inner.addColorStop(0.5, '#2e2a1e'); inner.addColorStop(1, '#1e2a2c');
    ctx.fillStyle = inner; ctx.fillRect(x + 10, y + 12, w - 20, h - 30);
    const lamp = ctx.createRadialGradient(x + w / 2, y + 60, 8, x + w / 2, y + 60, 190);
    lamp.addColorStop(0, 'rgba(255,200,120,0.34)'); lamp.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = lamp; ctx.fillRect(x + 10, y + 12, w - 20, h - 30);
    paintShelfItems(ctx, S, t);
    ctx.fillStyle = '#335e6c';
    ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x - 32, y + 34); ctx.lineTo(x - 32, y + h - 26); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#0e2833'; ctx.lineWidth = 3; ctx.stroke();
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
  for (const [rx, ry] of [[x + 10, y + 10], [x + w - 10, y + 10], [x + 10, y + h - 10], [x + w - 10, y + h - 10]]) rivet(ctx, rx, ry, 4);
  paintPadlock(ctx, S, t);
}
export function paintPadlock(ctx, S, t) {
  const { x, y, w, h } = GEO.padlock;
  const cx = x + w / 2, cy = y + h / 2 + 10;
  // Hasp plate on the cabinet edge.
  ctx.fillStyle = '#22363f'; ctx.beginPath(); ctx.roundRect(cx - 30, cy - 44, 60, 20, 5); ctx.fill();
  ctx.strokeStyle = PAL.brassLow; ctx.lineWidth = 2; ctx.stroke();
  rivet(ctx, cx - 20, cy - 34, 3.6); rivet(ctx, cx + 20, cy - 34, 3.6);
  // Shackle: closed through the hasp, or swung wide open.
  ctx.strokeStyle = '#d4dee2'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (S.locks[0]) ctx.arc(cx + 17, cy - 18, 16, Math.PI * 0.85, Math.PI * 2.3);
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
    if (aboveWater(S, cy + 46)) statePill(ctx, 'PADLOCKED', cx, cy + 46, 12, PAL.amber, 'rgba(20,14,4,0.88)');
  } else {
    if (aboveWater(S, cy + 46)) statePill(ctx, 'OPEN ✓', cx, cy + 46, 13, PAL.green, 'rgba(8,34,20,0.9)');
  }
}
