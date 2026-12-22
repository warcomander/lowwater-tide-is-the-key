// brass-plaque-painter: the foot of the frame is an engraved brass
// plaque on the tide-room wall — the keeper's rule, in-world. The
// room's depth is discovered by playing it, never listed as numbers.
import { PAL } from './palette-materials.js';
import { PLAQUE_LINE, ROOM } from './config-room.js';
import { label, rivet } from './canvas-helpers.js';
export function paintBrassPlaque(ctx, S, t) {
  const y = ROOM.enumY;
  const g = ctx.createLinearGradient(0, y, 0, 720);
  g.addColorStop(0, '#4a3418'); g.addColorStop(0.5, '#6b4c22'); g.addColorStop(1, '#3d2a12');
  ctx.fillStyle = g;
  ctx.fillRect(0, y, 1280, 720 - y);
  ctx.fillStyle = PAL.brassHi; ctx.fillRect(0, y, 1280, 2);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 718, 1280, 2);
  rivet(ctx, 18, y + 11, 4); rivet(ctx, 1262, y + 11, 4);
  // Engraved lettering: dark cut with a pale lower edge.
  label(ctx, PLAQUE_LINE, 640, y + 12.5, 14.5, 'rgba(255,236,190,0.55)');
  label(ctx, PLAQUE_LINE, 640, y + 11, 14.5, '#2e1f0c');
}
