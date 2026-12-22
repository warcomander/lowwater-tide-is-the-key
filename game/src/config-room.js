// config-room: every composition number of LOWWATER v3 lives here first —
// v3 keeps the v2 systems, returns to the clean v1 cover (experiment).
// 3 locks x 4 tide heights = 12 room states, 26 hotspots, 36 chained
// steps, 8 tools, 3 tool combines, 6 keeper logbook pages, 9 stall
// hints, 2 tide modes (CALM/TIMED), 4 dawn grades (S/A/B/C), 1 door.
export const ROOM = {
  width: 1280, height: 720,
  bannerH: 72, crisisY: 46, floorY: 626, hudY: 626, enumY: 698,
  locks: 3, tideHeights: 4, roomStates: 12,
  hotspots: 26, chainedSteps: 36, tools: 8, combines: 3,
  logbookPages: 6, stallHints: 9, modes: 2, dawnGrades: 4,
  stallSeconds: 24, timedRiseSeconds: 45,
};
// Water surface Y for each tide mark; Mark I is the drained floor state.
export const TIDE_Y = { 1: 604, 2: 452, 3: 338, 4: 196 };
export const MARK_ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };
// The three locks open at these waterlines; the door code is these heights.
export const LOCK_HEIGHTS = [1, 1, 4];
export const ENUMERATION =
  '3 LOCKS × 4 TIDE HEIGHTS · 36 CHAINED STEPS · 8 TOOLS · 3 COMBINES · GRADED DAWN ESCAPE';
export const TITLE_LINE = 'LOWWATER — THE TIDE IS THE KEY';
export const CRISIS_LINE = '▲ FLOOD OR DRAIN ▼ — every lock remembers its height';
