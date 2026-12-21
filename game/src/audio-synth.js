// audio-synth: WebAudio clicks, ratchet, water and lock clunks — no audio
// files, every sound is synthesized the moment an object answers.
let ctx = null;
export function ensureAudio() {
  if (!ctx && typeof window !== 'undefined' && window.AudioContext) ctx = new window.AudioContext();
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null) {
  const ac = ensureAudio(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
  g.gain.setValueAtTime(gain, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
}
function noiseBurst(dur, gain = 0.08, freq = 900) {
  const ac = ensureAudio(); if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource(); src.buffer = buf;
  const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq;
  const g = ac.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(ac.destination); src.start();
}
export const SFX = {
  click: () => tone(620, 0.07, 'triangle', 0.08),
  pickup: () => { tone(520, 0.12, 'triangle', 0.1); setTimeout(() => tone(780, 0.14, 'triangle', 0.1), 70); },
  unlock: () => { noiseBurst(0.12, 0.12, 2400); tone(180, 0.25, 'square', 0.06, 90); },
  refuse: () => tone(150, 0.22, 'sawtooth', 0.05, 110),
  ratchet: () => { for (let i = 0; i < 7; i++) setTimeout(() => noiseBurst(0.04, 0.06, 3200), i * 90); },
  water: () => noiseBurst(0.9, 0.1, 700),
  dial: () => tone(340, 0.06, 'square', 0.05),
  keypad: () => tone(880, 0.08, 'sine', 0.08),
  dawn: () => [392, 494, 587, 784].forEach((f, i) => setTimeout(() => tone(f, 0.5, 'triangle', 0.09), i * 160)),
};
