# LOWWATER — the tide is the key: flood and drain one room, 3 locks
remember their heights. 36 chained steps, 8 tools, 3 combines,
graded dawn escape

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/warcomander/lowwater-tide-is-the-key/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/warcomander/lowwater-tide-is-the-key/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

One tide-gauge room, three locks, and the water itself is the key: every
lock opens at a different waterline, so you flood and drain the same room
to float, sink and reveal what it hides. **FLOOD OR DRAIN — every lock
remembers its height.**

**3 locks × 4 tide heights = 12 room states · 36 chained steps ·
8 tools · 3 combines · graded dawn escape** — plus 26 hotspots,
6 keeper logbook pages, 9 stall hints and CALM/TIMED modes inside. The final keypad asks
the heights the locks remember — written in the keeper's logbook as you
open each one.

## Play

Serve `game/` with any static server and open `index.html` (desktop
Chrome, keyboard + mouse, fully offline, no network requests).

- Click objects to search, take and use them; hover names all 26 hotspots.
- **F** flood / **D** drain (or the YOUR CALL buttons) — each call names
  what the water will hide or reveal. The objective always names the next
  of the 36 chained steps, and warns when the tide is at the wrong mark.
- Click two inventory tools to combine: **OIL + RAG**, **FLOAT + CHAIN**,
  **CRANK + PIN**.
- **L** logbook (6 keeper pages, ←/→ to turn), **C** tide chart,
  **M** CALM/TIMED (in TIMED the tide rises a mark every 45s on its own
  once the crank is fitted), **H** hint (only once the room stalls;
  hints count against your grade), digits for the dial and keypad,
  **Esc** steps back, **R** restarts after dawn.
- Escape is graded **S/A/B/C** on moves + time + hints; your best time
  per mode is kept locally.

Chain: chart → grate key → padlock (Lock I, Mark I) → 4 shelf tools →
OIL+RAG → oiled wheel + crank → flood Mark II, chain hook off the crate →
flood Mark III, glass float → FLOAT+CHAIN → drain Mark I, dial II·IV·I
by the chart (Lock II) → counterweight pin → CRANK+PIN, refit → flood
Mark IV, chained float presses the high valve (Lock III) → keeper page 6
→ drain Mark II → keypad 1-1-4 → dawn.

## Structure

Vanilla Canvas 2D, 55 mechanic-named ES modules under `game/src/` (one
job each: painters, chained steps, combines, keeper pages, tide modes,
dawn grades, lock-chain rules, stall hints, input), synthesized
WebAudio, no libraries. `main.ts` hands the game in; `?shot=1..4`
renders the four deterministic screenshot states.
