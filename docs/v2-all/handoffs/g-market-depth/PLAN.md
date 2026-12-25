# G-MARKET DEPTH: plan (session_01884AzBShwfLS2xY1WsYWLJ, 2026-12-25)

What was asked: Market Street depth. Real academic actions drive the missions, with sound hooks and variety. Test keyboard and touch myself, with deliberate misses and idle. No self-clear, no deploy.

Base: exact `c4d27681b` (G-MARKET-7, owner session_01T4M7Xo). It is taken over only by the two-hour rule; the owner keeps the say if they return.

## What REV-G-MARKET-8 measured (my own review at c4d27681b)
- Only mission 2 (the Clock-Tower Lanes) asks for the skill on the street (corners). Missions 1 and 3 drive with no skill: free apples, goats.
- A boy who never presses Go still beats Dovi and gets the Race Home star.
- He picks up 30-45 apples a run, so the 'Pick up 3 apples' goal comes free.
- A run lasts 1.0-1.3 minutes.

## Features chosen (GAME-FEATURE-CATALOG ids)
002 world-linked correctness, 005 interactive measurement (the shop's own measuring skill on the street), 003 a readable objective (Zeidy's list), 013 manual turbo reserve (earned by skill), 004 a quick loop after feedback, 009 checked variants (corner.js makes a fresh item with the right way in a new lane each time), a missed kind comes back with new numbers (chazara), and sound hooks for each outcome.

## Two new skill-driven actions, three distinct mission states
1. **Mission 1, The Shop Run: ZEIDY'S LIST STALL.** Each stretch has a stall of three crates across the lanes. Each crate is drawn in this shop's skill: ribbons, cube lengths, rulers, clocks, purses, shapes, graphs, cups (the corner.js models). He steers into the crate Zeidy's list asks for. Right: the crate loads onto the wagon and the list on screen fills (3 per mission). Wrong: the crate tips, the right one glows, and one plain line says why (spoken). The wagon waits before the stall until he has picked (no clock; an idle boy never passes).
2. **Mission 2, The Clock-Tower Lanes: the corner** (kept as built). The skill picks the way; right is the shortcut, wrong is the long way.
3. **Mission 3, The Race Home: THE TURBO GATE.** Each stretch has a gate of three posts in the skill. The right post charges one turbo. A wrong post gives none, and Dovi gets away while the why line plays. Dovi pedals harder, so coasting without Go loses and Go plus right gates wins. Measured, not guessed.
- A stall or gate kind he got wrong comes back on the next stretch: "Once more: new numbers."
- The apple goal goes; the street goals are 'no bumps' and 'pass Dovi'. Apples stay as a small speed burst only.
- Sound: library files only (sfx-pop-2 when the crate loads, game-sfx-crystal on a charge, sfx-boing-1 when a crate tips, sfx-bell-1 when the row comes into view). Voice: the ask and the why, each once. Calm: no sparks, same decisions.

## Tests (mine, then a fresh reviewer)
- `v2/tests/market.js` as is, plus checks for each new action (a right pick fills the list or charges a turbo, a wrong pick names why, an idle boy waits and nothing is paid).
- Real-speed play at 1366 by keys and 390 by touch: right, deliberate misses, never-Go, idle 60 s, Calm, mute.
- Board seat REV-G-MARKET-DEPTH for a fresh reviewer. I do not review it.
