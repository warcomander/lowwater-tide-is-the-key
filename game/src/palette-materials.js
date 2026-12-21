// palette-materials: slate-teal stone, old brass, translucent tide water,
// moonlight and lantern amber — the unease is carried by rising water.
export const PAL = {
  ink: '#0a1a22', deep: '#0d2733', wallTop: '#274b57', wallMid: '#1b3a47', wallLow: '#122b36',
  stone: '#33565f', stoneDark: '#1e3d47', mortar: '#0e232d',
  brass: '#c9973f', brassHi: '#f2cd7e', brassLow: '#7d5a22', iron: '#2b3942', ironHi: '#546874',
  water: 'rgba(38,150,158,0.55)', waterDeep: 'rgba(10,74,92,0.78)', foam: '#cfeee8',
  moon: '#e8f0e2', lantern: '#ffb85c', parchment: '#e6d3a3', parchmentDark: '#b99c62',
  red: '#e4573d', green: '#63d68a', amber: '#ffc857', paperInk: '#3a2c17',
  wood: '#6b4a2c', woodHi: '#96683d', woodLow: '#46301c',
};
export function brassGradient(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, PAL.brassHi); g.addColorStop(0.55, PAL.brass); g.addColorStop(1, PAL.brassLow);
  return g;
}
export function ironGradient(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#41535f'); g.addColorStop(0.5, PAL.iron); g.addColorStop(1, '#18242c');
  return g;
}
