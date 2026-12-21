// banner-hud-painter: title banner with the inversion, lock count and
// tide mark — the whole game readable in the top strip of the cover.
import { PAL } from './palette-materials.js';
import { TITLE_LINE, MARK_ROMAN } from './config-room.js';
import { label, lampDot } from './canvas-helpers.js';
import { locksOpenCount } from './state-tide-room.js';
export function paintBannerHud(ctx, S, t) {
  const g = ctx.createLinearGradient(0, 0, 1280, 56);
  g.addColorStop(0, '#0d2733'); g.addColorStop(0.5, '#14384a'); g.addColorStop(1, '#0a1f2a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 56);
  ctx.fillStyle = PAL.brass; ctx.fillRect(0, 54, 1280, 2.4);
  label(ctx, TITLE_LINE, 24, 28, 27, PAL.brassHi, 'left');
  label(ctx, 'one room · flood / drain / escape', 528, 29, 15.5, 'rgba(207,238,232,0.92)', 'left', 400);
  const open = locksOpenCount(S);
  label(ctx, `LOCKS ${open}/3`, 1018, 28, 21, open === 3 ? PAL.green : PAL.moon, 'right');
  for (let i = 0; i < 3; i++) lampDot(ctx, 1036 + i * 26, 28, 8, S.locks[i]);
  label(ctx, `TIDE MARK ${MARK_ROMAN[S.mark]}`, 1256, 28, 21, PAL.amber, 'right');
}
