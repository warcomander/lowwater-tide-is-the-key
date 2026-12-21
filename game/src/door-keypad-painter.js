// door-keypad-painter: the brass keypad on the Harrowgate door — three
// entry lamps over a 1-9 grid, asking for the three lock heights.
import { PAL } from './palette-materials.js';
import { GEO } from './hotspot-registry.js';
import { label, panel, lampDot } from './canvas-helpers.js';
export function paintDoorKeypad(ctx, S, t) {
  const { x, y, w, h } = GEO.keypad;
  panel(ctx, x, y, w, h, 'rgba(12,26,34,0.96)', 'rgba(242,205,126,0.8)', 9);
  label(ctx, 'HEIGHTS', x + w / 2, y + 14, 11.5, PAL.parchment);
  for (let i = 0; i < 3; i++) {
    lampDot(ctx, x + 16 + i * 17, y + 32, 6, S.doorOpen || S.keypadEntry.length > i);
  }
  label(ctx, S.doorOpen ? '1-1-4' : (S.keypadEntry.split('').join('-') || '·-·-·'), x + w / 2, y + 50, 16, PAL.brassHi);
  for (let d = 1; d <= 9; d++) {
    const col = (d - 1) % 3, row = ((d - 1) / 3) | 0;
    const bx = x + 9 + col * 17, by = y + 62 + row * 16;
    ctx.fillStyle = '#274b57'; ctx.beginPath(); ctx.roundRect(bx, by, 14, 13, 3); ctx.fill();
    label(ctx, String(d), bx + 7, by + 7, 10.5, PAL.moon);
  }
}
export function keypadDigitAt(S, x, y) {
  // Overlay keypad geometry lives in overlays-painter; this is the door pad.
  const k = GEO.keypad;
  if (x < k.x || x > k.x + k.w || y < k.y || y > k.y + k.h) return null;
  return 'open';
}
