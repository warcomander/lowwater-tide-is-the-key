// objective-tracker: one readable objective at a time, derived from the
// chain state so the player always knows what the room wants next —
// and waterline-aware: it never tells you to drain to a mark the tide
// already stands at, nor to flood past a height you have reached.
export function deriveObjective(S) {
  if (S.escaped) return 'You are out. The tide keeps the room.';
  if (!S.have.brassKey) return 'Mark I is dry. Search the floor.';
  if (!S.locks[0]) return 'Open Lock I — the cabinet padlock.';
  if (!S.oiled) return 'Oil the rusted sluice wheel.';
  if (!S.crankFitted) return 'Fit the crank handle to the wheel.';
  if (!S.have.glassFloat && !S.floatPlaced) {
    if (S.mark >= 3) return 'Mark III: ride the crate, take the glass float.';
    return 'Flood to Mark III; ride the crate to the float.';
  }
  if (!S.locks[1]) {
    if (S.mark === 1) return 'Mark I is dry — turn the safe dial by the chart.';
    return 'Drain to Mark I; turn the safe dial by the chart.';
  }
  if (!S.pinFitted) return 'Fit the counterweight pin to the wheel hub.';
  if (!S.locks[2]) {
    if (S.mark >= 4) return 'Mark IV: give the float to the high valve.';
    return 'Flood to Mark IV; give the float to the valve.';
  }
  return 'Keypad: the heights the locks remember (logbook).';
}
