// main: boot LOWWATER v3 — one tide-gauge room, 3 locks x 4 heights =
// 12 states, 26 hotspots, 36 chained steps, 8 tools, 3 combines,
// 6 logbook pages, CALM/TIMED, dawn grades S/A/B/C. Tide is the key.
import { createRoomState } from './state-tide-room.js';
import { renderRoomFrame } from './render-room-frame.js';
import { stepAnimation } from './animation-clock.js';
import { bindPointer } from './input-pointer.js';
import { bindKeyboard } from './input-keyboard.js';
import { applyShotState, shotFromUrl } from './shot-mode-states.js';
import { loadBestTime } from './best-time-store.js';
const canvas = document.getElementById('room');
const ctx = canvas.getContext('2d');
let S = createRoomState();
S.bestTime = loadBestTime(S.mode);
const shot = shotFromUrl();
if (shot) applyShotState(S, shot);
const startedAt = performance.now() / 1000;
const clock = { now: () => performance.now() / 1000 - startedAt };
S.lastProgressAt = 0;
function restart() {
  const mode = S.mode;
  S = createRoomState();
  S.mode = mode;
  S.bestTime = loadBestTime(S.mode);
  S.lastProgressAt = clock.now();
  bindAll();
}
function bindAll() {
  // Pointer/keyboard closures read the live state through this proxy.
  const live = new Proxy({}, {
    get: (_, prop) => S[prop],
    set: (_, prop, value) => { S[prop] = value; return true; },
  });
  if (!bindAll.done) {
    bindPointer(canvas, live, clock);
    bindKeyboard(live, clock, restart);
    bindAll.done = true;
  }
}
bindAll();
let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  stepAnimation(S, dt);
  // Shot mode freezes the painter clock so screenshots are deterministic.
  renderRoomFrame(ctx, S, S.shotMode ? 2.3 : nowMs / 1000, S.shotMode ? 2.3 : clock.now());
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Exposed for the maker's own play-tests and screenshot checks.
window.__lowwater = { state: () => S, restart };
