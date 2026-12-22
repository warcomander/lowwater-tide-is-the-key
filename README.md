# LOWWATER — the tide is the key

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/warcomander/lowwater-tide-is-the-key/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/warcomander/lowwater-tide-is-the-key/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

One tide-gauge room, and the water itself is the key. Every lock on
the Harrowgate door opens at a different waterline, so you flood and
drain the same room to float, sink and reveal what it hides — a
padlocked tool cabinet that only opens dry, a crate that rides the
tide up to a glass float, a safe dial that drowns if you are
careless, a high valve only risen water can press. **FLOOD OR
DRAIN — every lock remembers its height.**

The clue is in plain sight: the keeper's tide chart hangs on the
wall, and the keeper's logbook records each lock's height as you
open it. The door keypad at the end asks for exactly those heights.
The objective always names the next thing the room asks of you, and
the hint only comes once the room has truly stalled. Escape at dawn.

## Play

Serve `game/` with any static server and open `index.html` (desktop
Chrome, keyboard + mouse, fully offline, no network requests).

- Click objects to search, take and use them; hover names what your
  hand is over.
- **F** flood / **D** drain (or the YOUR CALL buttons) — each call
  names what the water will hide or reveal before you commit.
- **L** logbook, **C** tide chart, **H** hint (only once the room
  stalls), digits for the dial and keypad, **Esc** steps back,
  **R** restarts after dawn.

## Structure

Vanilla Canvas 2D, mechanic-named ES modules under `game/src/` (one
job each: painters, lock-chain rules, tide rules, stall hints,
input), synthesized WebAudio, no libraries. `main.ts` hands the game
in; `?shot=1..4` renders the four deterministic screenshot states.
