// enumeration-strip: the composition numbers of the title, on screen —
// 3 locks x 4 heights = 12 states, 18 hotspots, 5 tools, 9 stall hints.
import { PAL } from './palette-materials.js';
import { ENUMERATION } from './config-room.js';
import { label } from './canvas-helpers.js';
export function paintEnumerationStrip(ctx, S, t) {
  ctx.fillStyle = 'rgba(6,16,22,0.92)';
  ctx.fillRect(0, 626, 1280, 94);
  ctx.fillStyle = PAL.brass; ctx.fillRect(0, 626, 1280, 2.2);
  label(ctx, ENUMERATION, 640, 714, 13.5, 'rgba(230,211,163,0.92)');
}
