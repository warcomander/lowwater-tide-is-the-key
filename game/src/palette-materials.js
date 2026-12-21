// palette-materials: brighter slate-teal stone, old brass, clear
// translucent tide water, moonlight and lantern amber — v2 cover is
// lit like morning through harbour glass, unease from rising water.
export const PAL = {
  ink: '#0a1a22', deep: '#0d2733', wallTop: '#3a6a76', wallMid: '#2a525f', wallLow: '#1b3d49',
  stone: '#48707c', stoneDark: '#2a4d59', mortar: '#14303c',
  brass: '#d9a84a', brassHi: '#f7dc9a', brassLow: '#8a6526', iron: '#33454f', ironHi: '#647c89',
  water: 'rgba(64,190,190,0.38)', waterDeep: 'rgba(16,104,128,0.62)', foam: '#e2f6ef',
  moon: '#eef4e6', lantern: '#ffb85c', parchment: '#ecd9a8', parchmentDark: '#b99c62',
  red: '#e4573d', green: '#6fe39a', amber: '#ffc857', paperInk: '#3a2c17',
  wood: '#7a5636', woodHi: '#a97a48', woodLow: '#523a22',
};
export function brassGradient(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, PAL.brassHi); g.addColorStop(0.55, PAL.brass); g.addColorStop(1, PAL.brassLow);
  return g;
}
export function ironGradient(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#4d6472'); g.addColorStop(0.5, PAL.iron); g.addColorStop(1, '#1d2e38');
  return g;
}
