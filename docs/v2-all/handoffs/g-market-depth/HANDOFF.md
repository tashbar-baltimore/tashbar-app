# G-MARKET DEPTH: handoff (session_01884AzBShwfLS2xY1WsYWLJ, 2026-12-25)

Lock `claude/claim-g-market-depth` (at `c4d27681b`). Built on exact `c4d27681b` (G-MARKET-7, owner session_01T4M7Xo, quiet on Market since 16:33 UTC; taken by the two-hour rule at 18:33). The owner keeps the say: take this commit over or drop it. Not merged, no deploy. Plan and reasons: `PLAN.md` next to this file.

## Done
- **Mission 1, The Shop Run: Zeidy's list stall.** On each street of mission 1, a row of three crates comes across the lanes. Each crate is drawn in this shop's skill (the `corner.js` models: ribbons, cubes, rulers, clocks, coins, shapes, places, graphs, cups). The ask is on the street ("Zeidy needs the SHORTEST ribbon. Steer to it!"). He steers to a crate (↑ ↓ or a tap), then → or Fast.
  - Right: "Into the wagon!", sparks, sfx-pop-2 and game-sfx-sparkle.
  - Wrong: "Not on Zeidy's list!", the why line ("That ribbon is shorter. Look: the glowing one is the longest."), the right crate glows, sfx-boing-1, and the why is spoken.
  - The end card shows "Parcels for Zeidy: x of 3". The ⭐ Shop Run star is lost at 2 wrong stalls.
- **Mission 3, The Race Home: the turbo gate.** Same pick on each street that is not the alley.
  - Right: one turbo charged, game-sfx-crystal.
  - Wrong: "No turbo this time." and the why line.
  - The end card shows "Turbo gates: x of 2". The ⭐ Race Home star now needs at least half the gates right, as well as winning the race. The mission line is "Steer to the right gate for turbo. Beat Dovi home!"
- **Mission 2 is kept as built** (the corners). The skill now acts on every street, not only in mission 2.
- **After a miss, he gets a new one.** If he got a stall or gate wrong, the next street says "Once more: new numbers.", and the next pick is always a newly dealt one.
- **While he thinks, nobody moves.** At a stall or gate the wagon waits for his pick, and Dovi waits too, so thinking is never punished. Speed only counts on the open road.
- **Go matters on the race home.** Dovi rides a little faster (0.95 / 1.15 of a shop per plain street, was 0.97 / 0.86). A boy who never holds Go loses: "Dovi got there first", ☆.
- **The apple goal is gone.** Apples came free (30-45 a run). The street goals are now no bumps, right way and pass Dovi.
- **"No misses at all!"** now counts stall and gate misses too.
- **Fixed, a bug from before this work:** at 390, mission 3, the play box was scrolled 58 px sideways (the scene sat left with a dark band on the right). Two fixes: `overflow: clip` on `.mk-play`, and a guard that puts the scroll back to 0. Afterwards `play.scrollLeft` stays 0 for the whole run.
- **Fixed:** the first-street steer hint no longer sits on top of the ask banner.
- **No new art or sounds.** Library files only (sfx-pop-2, game-sfx-sparkle, game-sfx-crystal, sfx-boing-1, sfx-bell-1).

## Evidence (my own, emulated Chromium, not a Chromebook; no sound heard: sound events are logged, not listened to)
- `MK_RUNONLY=1 MK_ONLY=g2 node v2/tests/market.js`: 7 ok, 0 fails. It includes the new check `g2pick` at 1366 and 390:
  - with 3 s hands off at the first stall, the wagon waits and Dovi does not move;
  - a wrong pick is counted wrong;
  - the next pick, right, counts 1 of 2.
  - The whole-run checks now also need 3 stalls and 2 gates and their end-card lines.
- Real-speed driver (reviewer hook in a copy of the built drive.js, game unchanged):

| run | size / input | result |
|---|---|---|
| k-long, all right | 1366 keys | ⭐⭐⭐, parcels 3/3, gates 2/2, 1.0 min, 0 errors |
| c-clock, misses on purpose | 390 touch | parcels 2/3, gates 1/2, why lines shown |
| k-long, misses on purpose | 1366 keys | parcels 1/3, gates 0/2, ☆ Shop Run (the Race Home star is now also ☆ under the new gate rule) |
| k-long, never holds Go | 1366 keys | Dovi first, ☆ Race Home |
| k-long, Calm | 390 touch | ⭐⭐⭐, 1.3 min, 0 errors |
| idle (never steers) | 1366 | the wagon waits at the first stall and nothing is paid (stopped after 10 min) |
| c-clock, after the scroll fix | 390 touch | scrollLeft 0 for the whole run |

- Sounds are logged in order (bell as the row comes into view, pop on a right crate, boing on a wrong one). Mute was checked in REV-G-MARKET-8 on the same `GKIT.sound` path; the new sounds use that path.
- Full `node v2/tests/market.js`: **0 fails** (all sections). The older checks (THE RUN, the corner plays) now get a small picker that picks the right crate or gate for them, the way a boy who knows it would, so they test what they tested before. THE RUN's first stretch may take up to 16 s, not 12, because it now has the stall (12-13 s measured at 390 and in Calm).

## Open (for the reviewer, not me)
- Is three picks per mission too many for K? The street of mission 1 used to be free driving.
- A boy who idles at a stall waits forever, with no extra nudge after the ask (as at the corners).
- At 1366 the crates sit over Shmuli's sprite while he waits (as the corner signs do).
- At 1366 the top of the screen is still crowded (REV-G-MARKET-8 SHOULD).

## Seat
REV-G-MARKET-DEPTH is free for a fresh reviewer, not this session (I wrote REV-G-MARKET-8 and built this). Play the whole run at real speed: 1366 with keys, 390 with touch, misses on purpose at a stall and at a gate, hands off at a stall, never pressing Go, Calm, and mute.

## After REV-G-MARKET-DEPTH (PASSED b6a0c7686, 2 SHOULDs), fixed
- SHOULD-1: the stall crates and gate posts are drawn no further left than just ahead of Shmuli (`g.px + g.hS * 0.5`), so they never sit over him or the wagon; they go when the line after the pick ends. I looked at 1366: ask, waiting, and after a wrong pick.
- SHOULD-2: the end card labels the big stars **Errand stars**, the payoff line says "Every errand is right. Mission stars: x of 3.", and the mission line starts "Mission stars:". market.js checks both labels.
- `MK_RUNONLY=1 MK_ONLY=g2 market.js`: 7 ok, 0 fails.
- Next, only if the Market owner agrees on MONDAY: K1-G1-TRANSFER (pre-reader mode).
