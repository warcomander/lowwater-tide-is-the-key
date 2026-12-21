// harrowgate-door-painter: the riveted Harrowgate door with three lock
// lamps — it opens on dawn only for the heights its locks remember.
import { PAL, ironGradient } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, rivet, lampDot } from './canvas-helpers.js';
import { makeRng, speckle } from './seeded-random.js';
import { paintDoorKeypad } from './door-keypad-painter.js';
export function paintHarrowgateDoor(ctx, S, t) {
  const { x, y, w, h } = GEO.door;
  // Stone arch surround.
  ctx.fillStyle = '#16262e'; ctx.fillRect(x - 14, y - 16, w + 28, h + 16);
  ctx.strokeStyle = '#3d626e'; ctx.lineWidth = 4; ctx.strokeRect(x - 14, y - 16, w + 28, h + 16);
  if (S.doorOpen) {
    const dawn = ctx.createLinearGradient(0, y, 0, y + h);
    dawn.addColorStop(0, '#ffe3ae'); dawn.addColorStop(0.45, '#f7a56b'); dawn.addColorStop(1, '#5fa8a0');
    ctx.fillStyle = dawn; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#fff3d0'; ctx.beginPath(); ctx.arc(x + w / 2, y + 150, 44, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const gy = y + h - 130 + i * 14;
      ctx.beginPath(); ctx.moveTo(x + 16 + (i % 3) * 22, gy); ctx.lineTo(x + w - 30 - (i % 2) * 26, gy); ctx.stroke();
    }
    // Door swung inward, edge-on at the left jamb.
    ctx.fillStyle = '#22363f';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34, y + 26); ctx.lineTo(x + 34, y + h - 10); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    label(ctx, 'DAWN — OUT!', x + w / 2 + 12, y + 64, 19, '#5c3418');
  } else {
    ctx.fillStyle = ironGradient(ctx, x, y, w, h); ctx.fillRect(x, y, w, h);
    speckle(ctx, makeRng(41), x, y, w, h, 170, ['#6b8a94', '#0c171e', '#8a5a30'], 1.9);
    // Three horizontal locking bars, one per lock.
    for (let i = 0; i < 3; i++) {
      const by = y + 150 + i * 128;
      ctx.fillStyle = S.locks[i] ? '#2e5c46' : '#39474f';
      ctx.fillRect(x + 10, by, w - 86, 26);
      ctx.strokeStyle = '#0c171e'; ctx.lineWidth = 2.4; ctx.strokeRect(x + 10, by, w - 86, 26);
      lampDot(ctx, x + 34, by + 13, 9, S.locks[i]);
      label(ctx, ['LOCK I', 'LOCK II', 'LOCK III'][i] + (S.locks[i] ? ' OPEN' : ''), x + 52, by + 13, 14.5, S.locks[i] ? PAL.green : 'rgba(230,211,163,0.9)', 'left');
    }
    // Porthole with sea beyond.
    ctx.fillStyle = '#17394a'; ctx.beginPath(); ctx.arc(x + 58, y + 74, 34, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = 'rgba(220,242,238,0.75)'; ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(x + 34, y + 62 + i * 13); ctx.lineTo(x + 82, y + 62 + i * 13); ctx.stroke();
    }
    label(ctx, 'HARROWGATE', x + w / 2, y + 30, 19, PAL.parchment);
    // Wheel handle.
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(x + 58, y + h - 52, 30, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      ctx.beginPath(); ctx.moveTo(x + 58, y + h - 52);
      ctx.lineTo(x + 58 + Math.cos(a) * 30, y + h - 52 + Math.sin(a) * 30); ctx.stroke();
    }
  }
  for (let i = 0; i < 7; i++) { rivet(ctx, x + 12, y + 24 + i * 78, 4.4); rivet(ctx, x + w - 12, y + 24 + i * 78, 4.4); }
  paintDoorKeypad(ctx, S, t);
}
