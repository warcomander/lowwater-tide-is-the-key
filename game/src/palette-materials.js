// palette-materials: vintage harbour warmth — brown timber and aged
// brass lit by amber lantern light against deep teal stone and clear
// teal tide water. Warm room, cold water: the flood reads at a glance.
export const PAL = {
  ink: '#1a120a', deep: '#14262b', wallTop: '#5d5a40', wallMid: '#42503f', wallLow: '#26352f',
  stone: '#6a6a4e', stoneDark: '#3d4a3a', mortar: '#241a10',
  brass: '#e0aa4e', brassHi: '#f9e2a4', brassLow: '#8a5f22', iron: '#3d3a33', ironHi: '#7a7264',
  water: 'rgba(34,182,170,0.40)', waterDeep: 'rgba(8,98,112,0.64)', foam: '#e6f8ee',
  moon: '#f2ecd8', lantern: '#ffb85c', parchment: '#f0dcab', parchmentDark: '#b98f52',
  red: '#e4573d', green: '#6fe39a', amber: '#ffc857', paperInk: '#3a2a14',
  wood: '#8a5a30', woodHi: '#c48c4c', woodLow: '#54361a',
};
export function brassGradient(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, PAL.brassHi); g.addColorStop(0.55, PAL.brass); g.addColorStop(1, PAL.brassLow);
  return g;
}
export function ironGradient(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#5d5648'); g.addColorStop(0.5, PAL.iron); g.addColorStop(1, '#211c14');
  return g;
}
