# COORD core checkpoint 2 (2026-12-21, about 17:00 UTC)

Owner of this card: COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG), private branch `claude/sharp-pasteur-fsa9zw`. Nothing merged, nothing live, 1.0 untouched.
Base: `claude/v2-all` **265805ea0** (16:16 UTC), read with narrow API reads plus one delta fetch.
- COORD cannot write the shared board or push `claude/v2-all`. **Dot posts the board lines at the end.**
- Session messages were not retried. COORD-ROUTE-2 is still the fact1 handoff.

## 1. WS3 Level 3 Word Study: 5 units BUILT and wired (needs the independent look, then apply)
**Takeover:** WS3 (session_01MRZDZMAPpXnwDoENcex7qi) has been quiet since 11:27, more than two hours. COORD took its "exact next step" for the units whose pictures are all in `art/`. The claim stays WS3's for the rest.

**Art reconciled against the Art Inbox** (folder 1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W, all 36 files there, parent checked):

| Files | In `art/` now? | Units it unblocks |
|---|---|---|
| `ws3-u01`…`u12` (scenes) | YES (art intake session_01JPKZXFxD9HeENJjxthcf2T, 15:19) | 1, 3, 10, 11, 12 have every picture |
| `ws3-g-paintcan, lamp-lit, rowboat, violin, plank, traincar, door-open` | NO | units 2, 4, 5, 6, 7, 8, 9 (one growing piece each) |
| `ws3-g-berries` | NO | unit 15 (also needs its scene) |
| `ws3-u13`…`u28` (scenes) | NO | units 13-28 |

**Why COORD did not add the other 24 files:** the Drive tool returns each picture as base64 text in the conversation (about 0.3-0.7 MB each, about 12 MB in all), and this session cannot reach Drive's web host. The art-intake session that placed 1-12 should place these 24 the same way, with catalog rows and a check against each order line. **Owner: ART intake (session_01JPKZXFxD9HeENJjxthcf2T), or WS3.** Nothing is reordered.

**SUPERSEDED 19:00 (COORD-ROUTE-3): the WS3 owner built all 28 units at 17:10; do not apply.** **Patch** `docs/v2-all/pieces/WS3-U1-3-10-11-12.patch` (against 265805ea0, sha256 `3a3147b54c89…`, 16 files):
- `v2/app/g3-words/ws1, ws3, ws10, ws11, ws12` (.js and .html), emitted by `python3 docs/v2-all/pieces/ws3-units/mk.py emit` from WS3's reviewed unit files. The other 23 emitted pages were removed, so no page points at a missing picture.
- `program.json`: those five rows have `lesson` set, status "built". `python3 docs/v2-all/program/mk.py` rebuilt `program/data.js` and `stage/plan.js`.
- `games/half.js`: `g3-words/wsN → Snowline WS.G3.UNN` for the five, placed before `g4-words/ws1`.
- `games/snowline/ws-bank.js` by `node v2/app/games/snowline/mk-ws.js`: 154 levels, with new levels G3U1 (43 items), G3U3 (43), G3U10 (43), G3U11 (42) and G3U12 (43), all from the units' own words.
  - **When applying, re-run mk-ws.js instead of taking this one-line hunk** (it conflicts with any other regeneration).
- `v2/tests/g2-math-pv.js`: the five pages are added to the robot list.

**What passed (on 265805ea0 plus the patch):**
- `mistakes.js g3-words`: 0 findings in all five.
- `game-mistakes.js`: snowline, 154 levels, 7,727 items, clean.
- `v2/tests/snowline.js`: exit 0, including the phone-size run.
- `v2/tests/half.js` (every lesson-to-game line, including the five new ones): 0 fails, 11 oks.
- Robot play: all five reach Done at 1366 (3 stars) and at 390 with misses (2 stars). 0 fails, 10 oks.
- Looked at as a boy (opening and warm-up screens, 1366 and 390): the real scene, the writing box in the scene's clear middle, no sideways scroll, no page errors.
  - Phone note: the writing box on the scene is small at 390; WS3's handoff already lists this for WS1 (engine).

**Not done:**
- The fresh independent review (every answer right, no score under 3, feel 4+, pair 4+).
- A full screen-by-screen look past the warm-up.
- A real school Chromebook: none is available to this session.
- Units 2, 4-9 and 13-28 wait on the 24 files above. When they are in `art/`, re-run `mk.py emit`, keep the units whose pictures are all present, and repeat the same five steps.

**Board line for Dot (WS3 row):**
> 17:00 COORD (WS3 quiet since 11:27, two-hour rule): Level 3 Units 1, 3, 10, 11, 12 built on their real scenes and wired to Snowline G3U1/3/10/11/12; mistakes 0, game clean, half.js and Snowline tests pass, robot Done 1366/390; patch `pieces/WS3-U1-3-10-11-12.patch` on claude/sharp-pasteur-fsa9zw; needs fresh review + apply. 24 files (u13-u28, 8 ws3-g-*) delivered in the Art Inbox but not in `art/`: ART intake places them, then units 2, 4-9, 13-28.

## 2. L-23 fact1 (ACTIVE owner L-23; COORD did not touch it): Meir's sharper ask, added to COORD-ROUTE-2
**The ask:** keep real instruction, cut the repeats.
1. One clear model that moves 2 of the 5 and shows the 3 left.
2. One supported try with a real decision (not seven identical taps on 9 + 7).
3. A brief fresh check.
4. Then actual make-ten game practice.

The full play passed 6/6 and reached Sky Bridges, but the 20-bridge mixed C1 entry ("Count on and back", opening 8 − 3) is poor first practice. **Do not replace the game:** start on its make-ten level.

**The cause of the speech cut-off, confirmed in code at 265805ea0:**
- `PV.sceneDemo` (`v2/app/stage/pv.js` 343-358) moves to the next line on fixed timers: 600 ms, then 700 ms plus 420 ms per piece plus 900 ms.
- Each line calls `STAGE.speak`, which begins with `speechSynthesis.cancel()` (`stage/stage.js` about line 68). A long line is cut off when the next starts.
- **Shared-stage fix** (12 lessons use `PV.sceneDemo`):
  - `STAGE.speak(t, done)` calls `done` on the utterance's end, or at once when muted or without speech, with a time cap.
  - `sceneDemo` waits for both the pieces and the line before the next step.
  - The key words stay on screen (the `#dmo` list already keeps them).
  - Add replay and an intentional skip.
- **Owner:** L-23 does it with fact1, since no seat holds the shared stage now (AUDIT has had no stage commit since 12-20). It needs one regression check that a demo step waits for speech end.

**Board line for Dot (L-23 row / P9):**
> fact1 (Meir 12-21): one model (8 + a real 5; 2 move to fill 10, 3 stay; labels 8 + 5 → 10 + 3 → 13 spaced), one supported try with a real decision, brief fresh check, Sky Bridges entry on make-ten (not C1 8 − 3; game unchanged). Speech cut-off cause: PV.sceneDemo fixed timers + STAGE.speak cancel(); fix once in the stage (wait for speech end; words stay on screen; replay/skip). Owner L-23. Card `pieces/COORD-ROUTE-2.md` + `COORD-CORE-2.md`.

## 3. The live 2.0 test (coordinate only; owners keep it)
| Step | Owner | State at 16:20 | Blocker | Next action |
|---|---|---|---|---|
| Royal Road + sign-in on 2.0 | LIVE-ROYAL (session_01T4M7XkyfTnaj3wMbAHdY9V) | PR #1533 open: checks green (`test`, kit parts 1-3, `scope`), mergeable "clean", head 47f41603d | It needs the 2.0 approval line, posted only by an approver's Claude after looking at its look link | Meir or an approver looks at #1533's newest look link |
| One reviewed lesson on the live list | LIVE-ROYAL | Its row says `LESSONS.json` stays empty (the launch1 set fails S0.3 on the Yard) | **Decision for Meir:** which one reviewed lesson is approved for the test | Pick one lesson that is ready on every check (for example a Grade 1 math lesson); LIVE-ROYAL adds it to LESSONS.json and V2Ladder |
| Staff give it to one test student | LIVE-GIVE (session_01MRZDZHzQDYBunHinC7pXPZ) | BUILT and in claude/v2-all (dd7471c31, `src/V2Give.js`) | goes live with the 2.0 release | none until live |
| Progress and work log | LIVE-PROGRESS (session_016N866vx2if7D4yGhL5CGEg) | BUILT | goes live with the 2.0 release | none until live |
| End-to-end run: give, complete, reopen, check saved progress and logs | LIVE-STAFF (session_01T4M7Xpa1nchNs8exvQNbnS) | CLAIMED | Live site has no Royal Road yet, and its network cannot reach web.app | Run the whole path locally (`?demo`, made-up boys) now; the live run after #1533 |

STAFF2 and LIVE1 stopped as duplicates; nothing of theirs is merged.

## 4. Ledger
`LEDGER-READY.patch` (COORD-CORE-1) still stands. LEDGER is quiet and P1 is still open. With today's merges, the owner, or a taker under the two-hour rule, applies it, runs `node docs/v2-all/program/ledger.js` and commits LEDGER.md. Built, review ok and ready are separate columns; known exceptions never count as passes.
