// water-surface-painter: translucent tide with a living surface — foam
// crest, moon glitter, bubbles and reflections of brass and lantern.
import { PAL } from './palette-materials.js';
import { makeRng } from './seeded-random.js';
export function paintWater(ctx, S, t) {
  const y = S.waterY;
  if (y >= 624) return;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, y);
  for (let x = 0; x <= 1280; x += 16) {
    ctx.lineTo(x, y + Math.sin(x * 0.021 + t * 2.1) * 3.4 + Math.sin(x * 0.007 - t * 1.3) * 2.6);
  }
  ctx.lineTo(1280, 626); ctx.lineTo(0, 626); ctx.closePath();
  const g = ctx.createLinearGradient(0, y, 0, 626);
  g.addColorStop(0, 'rgba(64,178,182,0.50)');
  g.addColorStop(0.35, 'rgba(28,120,138,0.62)');
  g.addColorStop(1, 'rgba(8,58,80,0.82)');
  ctx.fillStyle = g; ctx.fill();
  ctx.clip();
  // Sunken light shafts and caustic shimmer.
  const rng = makeRng(2024);
  for (let i = 0; i < 42; i++) {
    const cx = rng() * 1280, cy = y + 14 + rng() * Math.max(20, 610 - y);
    ctx.strokeStyle = `rgba(190,240,232,${0.05 + rng() * 0.13})`; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(t * 1.4 + i) * 7, cy, 22 + rng() * 42, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Bubbles rising from the grate and safe.
  ctx.fillStyle = 'rgba(225,248,244,0.7)';
  for (let i = 0; i < 26; i++) {
    const bx = 260 + ((i * 173) % 760);
    const by = 620 - ((t * (26 + (i % 5) * 9) + i * 61) % Math.max(40, 620 - y));
    if (by > y + 8) { ctx.beginPath(); ctx.arc(bx + Math.sin(t * 3 + i) * 3, by, 1.8 + (i % 3), 0, Math.PI * 2); ctx.fill(); }
  }
  // Lantern + brass reflections, wobbling columns.
  for (const [rx, col] of [[452, 'rgba(255,184,92,'], [566, 'rgba(242,205,126,'], [994, 'rgba(120,220,190,']]) {
    for (let i = 0; i < 12; i++) {
      const ry = y + 10 + i * 15;
      if (ry > 620) break;
      ctx.fillStyle = col + (0.20 - i * 0.013) + ')';
      ctx.fillRect(rx - 26 + Math.sin(t * 2.4 + i * 1.7) * 9, ry, 52 - i * 2.4, 4.6);
    }
  }
  ctx.restore();
  // Foam crest line.
  ctx.strokeStyle = 'rgba(224,248,242,0.92)'; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= 1280; x += 16) {
    const yy = y + Math.sin(x * 0.021 + t * 2.1) * 3.4 + Math.sin(x * 0.007 - t * 1.3) * 2.6;
    if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const frng = makeRng(88);
  for (let i = 0; i < 60; i++) {
    const fx = frng() * 1280;
    ctx.globalAlpha = 0.25 + frng() * 0.6;
    ctx.beginPath(); ctx.arc(fx, y + Math.sin(fx * 0.021 + t * 2.1) * 3.4 - 2, 1.6 + frng() * 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
