// banner-hud-painter: clean title row — title, one-room subtitle,
// lock lamps and tide mark. The lamps themselves say which locks are
// open; no counters shout over the room.
import { PAL } from './palette-materials.js';
import { TITLE_LINE, MARK_ROMAN } from './config-room.js';
import { label, lampDot } from './canvas-helpers.js';
import { locksOpenCount } from './state-tide-room.js';
import { paintCrisisBanner } from './crisis-banner-painter.js';
export function paintBannerHud(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 0, 1280, 46);
  g.addColorStop(0, '#2b1d10'); g.addColorStop(0.5, '#453016'); g.addColorStop(1, '#241708');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 46);
  label(ctx, TITLE_LINE, 20, 24, 22, PAL.brassHi, 'left');
  label(ctx, 'one room · flood / drain / escape', 468, 25, 14.5,
    'rgba(207,238,232,0.85)', 'left', 400);
  const open = locksOpenCount(S);
  label(ctx, 'THE LOCKS', 1006, 24, 17, open === 3 ? PAL.green : PAL.parchment, 'right');
  for (let i = 0; i < 3; i++) lampDot(ctx, 1026 + i * 27, 23, 8.5, S.locks[i]);
  label(ctx, `TIDE MARK ${MARK_ROMAN[S.mark]}`, 1262, 24, 20, PAL.amber, 'right');
  paintCrisisBanner(ctx, S, t);
}
