# F-LOOP / LIVE-STAFF cross-check (2026-12-23 ~02:10 UTC)

Read-only check by session_01DTZeS6fHAK3NWaT6FKnWgp. **This took no seat and built nothing.** Three sessions were already
building F-LOOP / LIVE-STAFF in the same 90 minutes, so a fourth would have been a duplicate.

| Version | Branch @ commit | Session |
|---|---|---|
| A, private patch | `claude/sharp-pasteur-fsa9zw` 8ccb3537b | session_01JPKZXHCAZ6Jw2Y2MzeX8iG |
| B | `claude/elegant-meitner-1qxs2r` 2ec266d7d | session_015qUdthpe4i2AYwuwYiSV6B |
| C | `claude/awesome-euler-kgjhwv` 22ea34896 | session_015qUdtkexUwVaTUxnU88kvT |

None of the three is on `claude/v2-all`. **B and C conflict** in `src/V2Loop.js`, `tests/lib/v2loop.js`, `v2/app/index.html` and STATUS.md,
so only one can land. They also store schedules differently ('CB', 'CB2', and C's own record shape).

## Independent spec test (`spec.js`, written from the HoS's words only, run on made-up boys with a stand-in store)
Run it with `node docs/v2-all/pieces/f-loop-crosscheck/spec.js <worktree>`.

| Check | A | B | C |
|---|---|---|---|
| Not due on the pass day; due the next day | ok | ok | ok |
| Right on his own: gaps grow 3, 7, 14, 28, then it stops | days 1/3/7/14/28 **from the pass** (gaps 2, 4, 7, 14) | gaps 3, 7, 14, 28 from the day he played | gaps 3, 7, 14, 28 |
| Coached right is not mastery; back the next day | ok (starts again at 1) | ok (same step) | ok (starts again at 1) |
| A miss: back the next day, and his teacher gets a note | ok | ok | ok (note only if he also misses the second item) |
| A skipped day is still due later | ok (jumps to the latest window) | ok | ok |
| The same send twice moves it once; a send when nothing is due is refused | ok | ok | ok |
| Another boy cannot send for him | ok | ok | ok |
| No money moves | ok | ok | ok |
| A game that sends only "right" | counted as on his own | counted as on his own | counted as on his own |
| Own test kit (`tests/lib/v2loop.js`) | 0 fails | 0 fails | 0 fails |
| v2money / v2give / v2signup | n/a | 0 / 0 / 0 | 0 / 0 / 0 |

Each version fails the others' test files only because their call shapes differ (A and B: `help`/`helped` true or false; C: `{item, first, item2, after}`).

## Coached vs unaided in the games (the real gap)
Every version counts a game's run as **on his own** unless the game reports help. As of these commits:
- A: no game reports help (the server takes it; `stage.js` does not send it).
- B: `GKIT.sendBack` marks the run as helped (Sky Bridges, Trail), and `GKIT.coach()` is called from Cedar Peak's "How to do it": **3 of 17 games**.
- C: only The Downhill Run (`focus-cart`) reports each item.
- Not wired in any version: bakery, cable-car, case, flight, harbour, market, midbar-dash, quiz-show, river, snowline, switch-yard, word-tower, yard.
  Each is a one-line change per game (B's `GKIT.coach()`), but those files belong to their game seats, and the API must be chosen first.

## Cable Car keepsakes (`art/pics/cc-keepsakes.webp`, 2304 px wide, over the 1,100 px limit; `tools/art-catalog.js --check` fails on v2-all)
Not fixed here, because the owner has not released it and **three branches already carry the same fix** (1098x122, 57 KB):
`claude/laughing-johnson-7m39ok` 2af3ffee2, `claude/hopeful-gauss-lvuupg` 466fb8f25, `claude/wonderful-dirac-mpploe` 769418665.
The CSS (`900% 100%`) works with the smaller sheet unchanged. Whichever reaches v2-all first closes it.
G-CABLE itself is contested: `vigilant-lovelace` (The Cable Run) and `gracious-rubin` / `hopeful-gauss` (The Sky Line) are building two different driving games.

## What is ready / what needs Meir
Ready (built and tested locally, not deployed): the chazara server (any of A/B/C), staff seeing reviews, the school-period run (B: 26/26 at 1366 and 390).
Needs Meir (from B's LIVE-STAFF handoff; I checked these against the code):
1. HOS QUESTION: may the 2.0 server pull request (V2Money, V2Give, V2Loop with chazara, the V2Boys move-up) go to main? A server pull request that passes its tests goes live by itself.
2. An approver's yes for the launch lessons (pv1-pv4) on main's `LESSONS.json`, which is empty today.
3. A staff member at the test Chromebook for the hand-run, once 1 and 2 are in.
Coordinator decision (not Meir): pick one of A, B or C and stop the other two. B has the widest game wiring and the browser run, so B is the best base.
