// objective-tracker: one readable objective at a time, derived from the
// chain state so the player always knows what the room wants next.
export function deriveObjective(S) {
  if (S.escaped) return 'You are out. The tide keeps the room.';
  if (!S.have.brassKey) return 'Mark I is dry. Search the floor.';
  if (!S.locks[0]) return 'Open Lock I — the cabinet padlock.';
  if (!S.oiled) return 'Oil the rusted sluice wheel.';
  if (!S.crankFitted) return 'Fit the crank handle to the wheel.';
  if (!S.have.glassFloat && !S.floatPlaced) return 'Flood to Mark III; ride the crate to the float.';
  if (!S.locks[1]) return 'Drain to Mark I; turn the safe dial by the chart.';
  if (!S.pinFitted) return 'Fit the counterweight pin to the wheel hub.';
  if (!S.locks[2]) return 'Flood to Mark IV; give the float to the valve.';
  return 'Keypad: the heights the locks remember (logbook).';
}
