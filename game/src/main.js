// main: boot LOWWATER — one tide-gauge room, 3 locks, 4 tide heights,
// 18 hotspots, 5 tools, 9 stall hints. The tide is the key.
import { createRoomState } from './state-tide-room.js';
import { renderRoomFrame } from './render-room-frame.js';
import { stepAnimation } from './animation-clock.js';
import { bindPointer } from './input-pointer.js';
import { bindKeyboard } from './input-keyboard.js';
import { applyShotState, shotFromUrl } from './shot-mode-states.js';
const canvas = document.getElementById('room');
const ctx = canvas.getContext('2d');
let S = createRoomState();
const shot = shotFromUrl();
if (shot) applyShotState(S, shot);
const startedAt = performance.now() / 1000;
const clock = { now: () => performance.now() / 1000 - startedAt };
S.lastProgressAt = 0;
function restart() {
  S = createRoomState();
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
  renderRoomFrame(ctx, S, nowMs / 1000, clock.now());
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Exposed for the maker's own play-tests and screenshot checks.
window.__lowwater = { state: () => S, restart };
