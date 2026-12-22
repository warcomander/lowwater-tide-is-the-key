// main: boot LOWWATER — one tide-gauge room where the water itself
// is the key: flood and drain the same room, and every lock opens at
// the height it remembers.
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
if (shot) { applyShotState(S, shot); S.shotMode = true; }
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
  // Shot mode freezes the painter clock so screenshots are deterministic.
  renderRoomFrame(ctx, S, S.shotMode ? 2.3 : nowMs / 1000, S.shotMode ? 2.3 : clock.now());
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Exposed for the maker's own play-tests and screenshot checks.
window.__lowwater = { state: () => S, restart,
  render: () => renderRoomFrame(ctx, S, 2.3, 2.3) };
