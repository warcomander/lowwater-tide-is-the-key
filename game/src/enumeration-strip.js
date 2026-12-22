// enumeration-strip: the composition numbers of the title, big on
// screen — 3 locks x 4 heights = 12 states, 26 hotspots, 36 chained
// steps, 8 tools, 3 combines, 6 logbook pages, 9 hints, CALM/TIMED,
// grades S/A/B/C. Every number is a system the player can touch.
import { PAL } from './palette-materials.js';
import { ENUMERATION, ROOM } from './config-room.js';
import { label } from './canvas-helpers.js';
export function paintEnumerationStrip(ctx, S, t) {
  ctx.fillStyle = '#07161f';
  ctx.fillRect(0, ROOM.enumY, 1280, 720 - ROOM.enumY);
  ctx.fillStyle = PAL.brass; ctx.fillRect(0, ROOM.enumY, 1280, 2.2);
  label(ctx, ENUMERATION, 640, ROOM.enumY + 12, 15.5, 'rgba(247,220,154,0.97)');
}
