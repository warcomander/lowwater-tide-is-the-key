// near-miss-lines: wrong tries still teach — every refusal names the
// waterline, tool or clue that would have made it work.
export const NEAR_MISS = {
  cabinetNoKey: 'A brass padlock, Lock I. Its key is somewhere the dry floor can reach.',
  wheelDry: 'The sluice wheel is rusted stiff. Oil first — then it wants its crank.',
  wheelNoCrank: 'Oiled and turning free, but the hub is empty. Fit the crank handle.',
  crateLow: 'The crate floats, but the niche is still a mark too high. Flood once more.',
  floatNoCrate: 'The glass float sits in a high niche. You need something that floats to stand on.',
  safeWet: 'Under water the dial is a blur of brass. Drain to Mark I and read it dry.',
  valveLow: 'The valve cage hangs above the water. Only a float at Mark IV can press it.',
  valveNoFloat: 'An empty cage waits for something buoyant. The glass float would fit.',
  doorEarly: 'Three lamps, all dark. The door opens for three open locks and their heights.',
  pinNoWheel: 'A counterweight pin. The sluice wheel hub has a hole exactly its shape.',
};
export function nearMiss(key) { return NEAR_MISS[key] || 'Nothing answers. Try another waterline.'; }
