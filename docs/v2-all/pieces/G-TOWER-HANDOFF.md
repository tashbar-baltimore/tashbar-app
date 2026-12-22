# G-TOWER: The Word Tower upgrade (reading game half) + TOWER-CLUE

| Field | Value |
|---|---|
| Seat / session | G-TOWER, session_01T4M7XnxwNNWQ3U8iGRXqJ7 (claimed 2026-12-22 13:50 UTC; TOWER-CLUE taken over from B2 and RD-CORE, both quiet past two hours) |
| Lock branch | `claude/claim-g-tower`; work branch `claude/optimistic-heisenberg-c0cexu`, merged into `claude/v2-all` after every step |
| HoS ask (his words) | "Upgrade all games to be generally exciting, immersive, and replayable. Fast movement, academic decisions, humor, suspense, age-appropriate danger ... connect each skill to meaningful gameplay" (2026-12-22) |
| Files I own | `v2/app/games/word-tower/game.js`, `tower.css`; the TOWER-CLUE parts of `bank.js` (`clue`), `docs/v2-all/program/rr2tower.js` (+5 lines) |
| Not mine | lesson floors in `bank.js` (their lesson seats), `stage/*` (CHIZUK, GFX-KIT) |
| Look link (board preview, rebuilt every half hour from claude/v2-all) | https://tashbar-learning-v2--board-att1d7su.web.app/games/word-tower/index.html?skill=RDG.L03.01&from=lesson · two-boat night `?lv=R1-3` · fog night `?lv=R1-2` · Campout clue step `?skill=RDG.RR0044.L02&from=lesson` |

## Done
1. **TOWER-CLUE adopted** (COORD-ROUTE-6 patch, sha256 12b92ec29f33): when the lesson's proof is one sentence of a 3+ sentence message, he first aims the beam at the clue sentence, then lights the lantern. 87 messages on the 51 Review Room floors. `rr-bank.js` regenerated (also takes in the reviewed Review Room fixes made after 03:16).
2. **Campout twins** (T-0044): lantern and sunset rewritten to 3 sentences with a one-sentence proof (COORD's text); "chilly" kept, because it teaches the opposite-word clue with two proof sentences. `reading/t0044` regenerated: robot Done at 1366 and 390, rules met, mistakes 0.
3. **R7-3#5, R8-1#3, R8-5#4** (already red in `word-tower.js`): each message got a third sentence so "tap the sentence" is a real choice.
4. **The Run**: the Shoshana really sails the painting's sea from far out to Reb Shimon on his dock. Each message puts rocks on her way; a right answer lights the gap and she surges through it (spray off the rocks: a near miss); a miss: a harmless wave shoves her back (bump, bow spray; never laughing). The last 3 messages are the rocks: three rocks, bigger, a small shake. A gull rides along (two-frame flap); it gets splashed at the rocks, never him. Crew jokes only after a right answer. Two-boat night: the Shoshana waits at the dock, Captain Turner's boat sails in. Tricks now move the boat (wave leap) and the gull (loop). Spyglass and chart retired (the third lantern no longer hides behind the chart, COORD-ROUTE-6 note). Library art only: rock, gull, plank, workboat, Reb Shimon; code draws light and spray.

## Checks (local, a quick signal; GitHub's run and a person look are the gate)
- `node v2/tests/word-tower.js`: 0 fails (was 1).
- `node v2/tests/game-mistakes.js`: 1 fail, **not from this seat**: G7c R5-7 (the right choice is the only longest in 4 of 6), the floor RD5-BUILD added at 13:32 (session_01CJTs1fjDA4DPEqJgaU7aDy).
- Looked at as a boy at 1366x768 and 390x844: storm night with a miss, two-boat night, the rocks; 0 page errors.
- Frame rate, **simulated only** (headless SwiftShader, not a Chromebook): 34 fps, 95th-percentile frame 33 ms; the version before: 33 fps, 50 ms. A real Chromebook reading is still owed.
- Calm: `gk-still` stops the bob, shake, tricks and gull animation (checked); reduced motion too (CSS).

## Next (exact)
1. Fresh review (another seat or a fresh reviewer agent) of the Run at both sizes, GREAT-GAMES ingredients; fix every MUST.
2. Phone: when the message card is tall (pick with 3 lanterns and a 3-line message), the sea left above the card is small and the boat sails up by the lanterns. Idea: on phones, when less than 80 px of sea is free, slide the whole painting up behind the HUD while the card is open.
3. A real Chromebook FPS reading (Dot).

## Waiting on
- Person look at both sizes on the look link (MONDAY rule 2).
