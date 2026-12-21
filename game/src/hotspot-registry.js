// hotspot-registry: exactly 18 clickable places in one room — every lock,
// clue, dial, keypad and tool answers here, in priority order.
export const GEO = {
  cabinet: { x: 48, y: 318, w: 176, h: 252 },
  padlock: { x: 174, y: 412, w: 48, h: 68 },
  window: { x: 64, y: 84, w: 150, h: 192 },
  chart: { x: 238, y: 84, w: 198, h: 160 },
  wheel: { cx: 566, cy: 336, r: 150 },
  gauge: { x: 736, y: 100, w: 56, h: 438 },
  niche: { x: 810, y: 146, w: 124, h: 104 },
  valve: { x: 950, y: 92, w: 88, h: 168 },
  door: { x: 1052, y: 100, w: 198, h: 526 },
  keypad: { x: 1166, y: 296, w: 66, h: 112 },
  safe: { x: 436, y: 524, w: 172, h: 92 },
  dial: { x: 484, y: 532, w: 76, h: 76 },
  grate: { x: 250, y: 546, w: 154, h: 62 },
  lantern: { x: 428, y: 80, w: 48, h: 92 },
  crate: { x: 802, w: 132, h: 94 },
  floodBtn: { x: 1016, y: 644, w: 118, h: 58 },
  drainBtn: { x: 1144, y: 644, w: 118, h: 58 },
};
export function crateTopY(S) {
  return Math.min(626 - GEO.crate.h, S.waterY - 56);
}
export function hotspots(S) {
  const ct = crateTopY(S);
  return [
    { id: 'door-keypad', name: 'DOOR KEYPAD', ...GEO.keypad },
    { id: 'cabinet-padlock', name: 'LOCK I · PADLOCK', ...GEO.padlock },
    { id: 'safe-dial', name: 'LOCK II · SAFE DIAL', ...GEO.dial },
    { id: 'high-valve', name: 'LOCK III · HIGH VALVE', ...GEO.valve },
    { id: 'glass-float', name: 'GLASS FLOAT NICHE', ...GEO.niche },
    { id: 'floor-grate', name: 'FLOOR GRATE', ...GEO.grate },
    { id: 'floating-crate', name: 'FLOATING CRATE', x: GEO.crate.x, y: ct, w: GEO.crate.w, h: GEO.crate.h },
    { id: 'sluice-wheel', name: 'SLUICE WHEEL', x: GEO.wheel.cx - GEO.wheel.r, y: GEO.wheel.cy - GEO.wheel.r, w: GEO.wheel.r * 2, h: GEO.wheel.r * 2 },
    { id: 'tide-chart', name: 'TIDE CHART — CLUE', ...GEO.chart },
    { id: 'tide-gauge', name: 'TIDE GAUGE I–IV', ...GEO.gauge },
    { id: 'tool-cabinet', name: 'TOOL CABINET', ...GEO.cabinet },
    { id: 'floor-safe', name: 'FLOOR SAFE', ...GEO.safe },
    { id: 'harrowgate-door', name: 'HARROWGATE DOOR', ...GEO.door },
    { id: 'moon-window', name: 'MOON WINDOW', ...GEO.window },
    { id: 'lantern', name: 'KEEPER LANTERN', ...GEO.lantern },
    { id: 'flood-call', name: 'FLOOD — YOUR CALL', ...GEO.floodBtn },
    { id: 'drain-call', name: 'DRAIN — YOUR CALL', ...GEO.drainBtn },
    { id: 'logbook', name: 'LOGBOOK', x: 322, y: 644, w: 76, h: 58 },
  ];
}
export function hotspotAt(S, x, y) {
  return hotspots(S).find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) || null;
}
