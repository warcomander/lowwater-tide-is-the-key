# LOWWATER — the tide is the key

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/warcomander/lowwater-tide-is-the-key/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/warcomander/lowwater-tide-is-the-key/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

One tide-gauge room, three locks, and the water itself is the key: every
lock opens at a different waterline, so you flood and drain the same room
to float, sink and reveal what it hides.

**3 locks × 4 tide heights = 12 room states · 18 hotspots · 5 tools ·
9 stall hints · 1 door.** The final keypad asks the heights the locks
remember — recorded in the keeper's logbook as you open each one.

## Play

Serve `game/` with any static server and open `index.html` (desktop
Chrome, keyboard + mouse, fully offline, no network requests).

- Click objects to search, take and use them; hover names every hotspot.
- **F** flood / **D** drain (or the YOUR CALL buttons) — each call names
  what the water will hide or reveal.
- **L** logbook, **C** tide chart, **H** hint (only once the room stalls),
  digits for the dial and keypad, **Esc** steps back, **R** restarts.

Chain: grate key → cabinet (Lock I, Mark I) → oil + crank → flood to
Mark III for the glass float → drain to Mark I, dial II·IV·I by the chart
(Lock II) → counterweight pin → flood to Mark IV, float presses the high
valve (Lock III) → keypad 1-1-4 → dawn.

## Structure

Vanilla Canvas 2D, 47 mechanic-named ES modules under `game/src/` (one
job each: painters, lock-chain rules, tide rules, stall hints, input),
synthesized WebAudio, no libraries. `main.ts` hands the game in;
`?shot=1..4` renders the four deterministic screenshot states.
