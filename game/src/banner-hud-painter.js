// banner-hud-painter: v3 clean title row (v1 style) — title, one-room
// subtitle, lock lamps and tide mark. Mode, timer and logbook count
// live in the slim crisis strip below; steps stay small by the
// objective. Nothing in the top strip shouts over the room.
import { PAL } from './palette-materials.js';
import { TITLE_LINE, MARK_ROMAN } from './config-room.js';
import { label, lampDot } from './canvas-helpers.js';
import { locksOpenCount } from './state-tide-room.js';
import { paintCrisisBanner } from './crisis-banner-painter.js';
export function paintBannerHud(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 0, 1280, 46);
  g.addColorStop(0, '#10303e'); g.addColorStop(0.5, '#1a4557'); g.addColorStop(1, '#0d2836');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 46);
  label(ctx, TITLE_LINE, 20, 24, 22, PAL.brassHi, 'left');
  label(ctx, 'one room · flood / drain / escape', 468, 25, 14.5,
    'rgba(207,238,232,0.85)', 'left', 400);
  const open = locksOpenCount(S);
  label(ctx, `LOCKS ${open}/3`, 1006, 24, 20, open === 3 ? PAL.green : PAL.moon, 'right');
  for (let i = 0; i < 3; i++) lampDot(ctx, 1026 + i * 27, 23, 8.5, S.locks[i]);
  label(ctx, `TIDE MARK ${MARK_ROMAN[S.mark]}`, 1262, 24, 20, PAL.amber, 'right');
  paintCrisisBanner(ctx, S, t);
}
