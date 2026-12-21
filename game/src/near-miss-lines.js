// near-miss-lines: wrong tries still teach — every refusal names the
// waterline, tool, combine or keeper page that would have made it work.
export const NEAR_MISS = {
  cabinetNoKey: 'A brass padlock, Lock I. Its key is somewhere the dry floor can reach — the grate.',
  cabinetShut: 'The cabinet is padlocked shut. Open Lock I first, at Mark I.',
  shelfWet: 'That shelf is under the tide. Drain to Mark I to take what is on it.',
  wheelDry: 'The sluice wheel is rusted stiff. Oil alone slides off — combine OIL + RAG (keeper page 2).',
  wheelNoRag: 'You have oil but no rag to work it in. The cabinet shelf keeps one — Lock I.',
  wheelNoCrank: 'Oiled and turning free, but the hub is empty. Fit the crank handle.',
  wheelPinPrompt: 'The pin is in hand. Combine CRANK + PIN in the inventory, then refit the pinned crank.',
  crateLow: 'The crate floats, but the niche is still a mark too high. Flood once more, to Mark III.',
  floatNoCrate: 'The glass float sits in a high niche. You need the crate afloat to stand on — flood first.',
  chainDry: 'The chain hook hangs on the crate, but the crate is beached. Flood to Mark II and take it afloat.',
  safeWet: 'Under water the dial is a blur of brass. Drain to Mark I and read it dry.',
  dialNoChart: 'The dial wheels mean nothing yet. Read the tide chart first — clue in plain sight.',
  valveLow: 'The valve cage hangs above the water. Only a chained float at Mark IV can press it.',
  valveNoFloat: 'An empty cage waits for something buoyant. The glass float would fit — chained.',
  valveUnchained: 'An unchained float would drift past the cage. Combine FLOAT + CHAIN first (page 3).',
  doorEarly: 'Three lamps, not all lit. The door opens for three open locks and their heights.',
  pinNoWheel: 'A counterweight pin. Combine it with the crank, then refit the pinned crank to the hub.',
};
export function nearMiss(key) { return NEAR_MISS[key] || 'Nothing answers. Try another waterline.'; }
