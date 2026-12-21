// seeded-random: deterministic speckle so stone, brass and water grain
// render identically on every load and in every screenshot.
export function makeRng(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
export function speckle(ctx, rng, x, y, w, h, count, colors, maxR = 2.2) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[(rng() * colors.length) | 0];
    ctx.globalAlpha = 0.12 + rng() * 0.5;
    ctx.beginPath();
    ctx.arc(x + rng() * w, y + rng() * h, 0.6 + rng() * maxR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
export function jitter(rng, amount) { return (rng() - 0.5) * 2 * amount; }
