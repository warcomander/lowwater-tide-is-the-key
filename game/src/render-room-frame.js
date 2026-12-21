// render-room-frame: one frame of the whole escape room — wall, window,
// chart, cabinet, wheel, gauge, crate, valve, door, water, HUD, overlays.
import { paintStoneWall } from './stone-wall-painter.js';
import { paintMoonWindow } from './moon-window-painter.js';
import { paintPipeRun } from './pipe-run-painter.js';
import { paintTideChart } from './tide-chart-painter.js';
import { paintToolCabinet } from './tool-cabinet-painter.js';
import { paintSluiceWheel } from './sluice-wheel-painter.js';
import { paintTideGauge } from './tide-gauge-painter.js';
import { paintFloatingCrate } from './floating-crate-painter.js';
import { paintGlassFloatNiche } from './glass-float-painter.js';
import { paintFloorSafe } from './floor-safe-dial-painter.js';
import { paintFloorGrate } from './floor-grate-painter.js';
import { paintHarrowgateDoor } from './harrowgate-door-painter.js';
import { paintHighValve } from './high-valve-painter.js';
import { paintWater } from './water-surface-painter.js';
import { paintLantern } from './lantern-light-painter.js';
import { paintBannerHud } from './banner-hud-painter.js';
import { paintEnumerationStrip } from './enumeration-strip.js';
import { paintInventoryStrip } from './inventory-strip-painter.js';
import { paintYourCallPanel } from './your-call-panel.js';
import { paintMessageLine } from './message-line-painter.js';
import { paintOverlays } from './overlays-painter.js';
import { paintHoverTooltip, paintControlsHint } from './tooltip-labels.js';
import { paintWinDawn } from './win-dawn-painter.js';
export function renderRoomFrame(ctx, S, t, now) {
  ctx.save();
  if (S.shake > 0) ctx.translate(Math.sin(t * 70) * S.shake, 0);
  paintStoneWall(ctx, S, t);
  paintMoonWindow(ctx, S, t);
  paintTideChart(ctx, S, t);
  paintGlassFloatNiche(ctx, S, t);
  paintHighValve(ctx, S, t);
  paintHarrowgateDoor(ctx, S, t);
  paintToolCabinet(ctx, S, t);
  paintFloorGrate(ctx, S, t);
  paintFloorSafe(ctx, S, t);
  paintSluiceWheel(ctx, S, t);
  paintFloatingCrate(ctx, S, t);
  paintTideGauge(ctx, S, t);
  paintPipeRun(ctx, S, t);
  paintWater(ctx, S, t);
  paintLantern(ctx, S, t);
  // Vignette: unease at the edges, the room lit at its heart.
  const v = ctx.createRadialGradient(640, 340, 380, 640, 340, 860);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(2,10,16,0.52)');
  ctx.fillStyle = v; ctx.fillRect(0, 56, 1280, 570);
  paintControlsHint(ctx, S);
  paintHoverTooltip(ctx, S, t);
  paintOverlays(ctx, S, t);
  paintWinDawn(ctx, S, t);
  ctx.restore();
  paintEnumerationStrip(ctx, S, t);
  paintInventoryStrip(ctx, S, t);
  paintMessageLine(ctx, S, t, now);
  paintYourCallPanel(ctx, S, t);
  paintBannerHud(ctx, S, t);
}
