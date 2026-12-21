// water-surface-painter: clear translucent tide with a living surface
// — foam crest, moonlight shafts piercing the flood at Mark III/IV,
// bubbles, caustics and brass reflections. Submerged objects stay
// readable as shapes; the water itself is the drama, not murk.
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
  g.addColorStop(0, 'rgba(84,204,200,0.34)');
  g.addColorStop(0.35, 'rgba(36,140,156,0.46)');
  g.addColorStop(1, 'rgba(14,84,108,0.64)');
  ctx.fillStyle = g; ctx.fill();
  ctx.clip();
  // Moonlight shafts piercing the water — strongest at the flood marks.
  const shaftAlpha = S.mark >= 4 ? 0.34 : S.mark === 3 ? 0.24 : 0.13;
  for (let i = 0; i < 5; i++) {
    const sx = 90 + i * 150 + Math.sin(t * 0.7 + i * 1.7) * 14;
    const shaft = ctx.createLinearGradient(sx, y, sx + 190, 626);
    shaft.addColorStop(0, `rgba(226,246,232,${shaftAlpha})`);
    shaft.addColorStop(1, 'rgba(226,246,232,0)');
    ctx.fillStyle = shaft;
    ctx.beginPath();
    ctx.moveTo(sx, y); ctx.lineTo(sx + 56, y);
    ctx.lineTo(sx + 260, 626); ctx.lineTo(sx + 150, 626);
    ctx.closePath(); ctx.fill();
  }
  // Caustic shimmer.
  const rng = makeRng(2024);
  for (let i = 0; i < 46; i++) {
    const cx = rng() * 1280, cy = y + 14 + rng() * Math.max(20, 610 - y);
    ctx.strokeStyle = `rgba(210,248,240,${0.07 + rng() * 0.16})`; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(t * 1.4 + i) * 7, cy, 22 + rng() * 42, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Bubbles rising from grate, safe and valve — denser as the flood deepens.
  const bubbleCount = 18 + S.mark * 12;
  ctx.fillStyle = 'rgba(232,250,246,0.75)';
  for (let i = 0; i < bubbleCount; i++) {
    const bx = 240 + ((i * 173) % 800);
    const by = 620 - ((t * (28 + (i % 5) * 10) + i * 61) % Math.max(40, 620 - y));
    if (by > y + 8) {
      ctx.beginPath(); ctx.arc(bx + Math.sin(t * 3 + i) * 3, by, 1.8 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }
  }
  // Lantern + brass + valve reflections, wobbling columns.
  for (const [rx, col] of [[452, 'rgba(255,184,92,'], [572, 'rgba(247,220,154,'], [1018, 'rgba(140,232,190,']]) {
    for (let i = 0; i < 12; i++) {
      const ry = y + 10 + i * 15;
      if (ry > 620) break;
      ctx.fillStyle = col + (0.22 - i * 0.014) + ')';
      ctx.fillRect(rx - 26 + Math.sin(t * 2.4 + i * 1.7) * 9, ry, 52 - i * 2.4, 4.6);
    }
  }
  ctx.restore();
  // Foam crest line.
  ctx.strokeStyle = 'rgba(236,252,248,0.95)'; ctx.lineWidth = 3.2;
  ctx.beginPath();
  for (let x = 0; x <= 1280; x += 16) {
    const yy = y + Math.sin(x * 0.021 + t * 2.1) * 3.4 + Math.sin(x * 0.007 - t * 1.3) * 2.6;
    if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  const frng = makeRng(88);
  for (let i = 0; i < 64; i++) {
    const fx = frng() * 1280;
    ctx.globalAlpha = 0.25 + frng() * 0.6;
    ctx.beginPath(); ctx.arc(fx, y + Math.sin(fx * 0.021 + t * 2.1) * 3.4 - 2, 1.6 + frng() * 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
