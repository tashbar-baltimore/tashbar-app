# HANDOFF: The Great Heist Mystery (seat ADV-HEIST, adventure #9 of Meir's 20)

| Field | Value |
|---|---|
| Seat / session | ADV-HEIST, session_01T5wrckFSCrPUyjnVgCnvHP (claimed 2026-12-24 06:15 UTC) |
| Lock / work branch | `claude/claim-adv-heist` / `claude/lucid-brown-c27fjh` (base: `claude/v2-all` at 69b4613a9) |
| HoS ask, his words | "The Great Heist Mystery: detective exploration: read clues, compare evidence, infer and solve mysteries; no instructions to commit crime." Plus 00:52: "an actual moving world ... look exciting before the first academic question ... age-neutral." |
| Files I own | `v2/app/games/heist/*`, `v2/tests/heist.js` |
| Shared files NOT edited | `stage/*` (stage.js, game-kit.js, gfx-kit.js), `games/half.js`, every other game |
| Status | **Started, not done.** Playable vertical slice, 3 stages, built and played by its builder (emulated, SwiftShader). Needs a fresh cold play (REV-ADV-HEIST) and a real Chromebook. |

## The game in one page
- **Story:** the great lamp of Gull Point lighthouse is gone on the night the ship comes home. He is the detective, Reb Ezra walks with him. Nobody stole it: Berel the dock man carried it to Mendel the glass maker to fix its cracked glass, as a surprise. No crime is taught or done.
- **First 30 seconds:** the title IS the harbour at dusk (camera gliding over the quay, the boy and Reb Ezra walking, boats bobbing). One gold button. Then Reb Ezra says the one rule ("A clue is a small fact that helps solve the mystery"), the camera visits the three things on the dock, shows which one helps and why, the clue's light runs to a door, and the door is his.
- **The loop (the reading is the move):** each case is its own stretch of quay. He walks (arrows/WASD, tap the ground, tap a label, or the touch pad), reads what is there, and chooses by going to a place and pressing Space / the gold button. Right: light, sparks, the door glows, the found line, the next stretch's lanterns light and they walk on. Wrong: the world shows it (the door rattles), one line why (GKIT.miss, 10 words or fewer), he tries again at once; two misses light the place to look.
- **Three stages that differ (different action, different place, different weather):**
  1. **The Docks, dusk: find the clue** (RDG.L03.09, lesson `reading/r3-9`; also r3-3). Three things, one clue; then the door the clue points to (half the clues name the place, half make him infer it: a saw handle → the tool shed, bread smell → the bakery).
  2. **The Fish Market, night fog: what I think, and why** (RDG.L03.04, `reading/r3-4`). His lantern shows three clues; he reads all three, walks through the arch of what he thinks, then goes back to the one clue that proves it.
  3. **The Lighthouse Pier, storm: prove it with a sentence + what it does not say** (RDG.L04.01 / L04.04, `reading/r4-1`, `r4-4`). Waves sweep the stones (spray warns first; a hit pushes him back, no penalty); at each stop a witness (Dot's harbour cut-outs), a note or the log book; he taps the sentence that proves it, then what we can tell. The last proof lights the great lamp, dawn comes, the ship's horn, fireworks.
- **5-minute session:** one stage = 5-6 cases, 10-12 decisions, about 4-6 minutes. Pause any time (P / Break): world, waves, music and voice stop; resume is the same place.
- **Longer milestones:** stars per stage (first-try share: 85% = 3, 65% = 2); 2 stars open the next stage; gear (the brass magnifier, the storm lantern: bigger light in the storm, the Harbour Detective badge); total cases solved kept; each run deals the cases in a new order with the choices in new places (8 + 6 + 5 cases in the pool).
- **Money:** only the shared stage and the server (`S.right` / `S.wrong`, the game rate); a repeated step never pays twice; idle earns nothing.

## Year-long level map (next; data only, same engine)
| Level | Skill (half.js today → word-tower) | The one real change |
|---|---|---|
| Docks 1 | RDG.L03.09 find the clue | three things, one clue, the door |
| Docks 2 = stage 4 "The Night Watch" (BUILT 2026-12-24) | RDG.L03.03 put clues together (r3-3) | mark two clues (each fits two doors), then the one door that fits both; opens after the Pier |
| Market 1 | RDG.L03.04 what I think + why | fog, lantern; the arch, then the proof |
| Market 2 | RDG.L04.02 why he did it | a witness's motive: the arch is the reason |
| Pier 1 | RDG.L04.01 / L04.04 prove it; not said | storm, waves, witnesses |
| Pier 2 | RDG.L05.02 the halacha that solves it | a halacha card solves the case (from the r5-2 lesson's own story) |
| Island (new area) | RDG.L05.03 cause and effect | a chain: each effect opens the next gate across the island |
Proposal for COORD (not done, shared file): point `reading/r3-9`, `r3-3`, `r3-4`, `r4-1`, `r4-4` in `games/half.js` at this game once it clears its review.

## Checks run (builder, emulated; NOT an independent review, NOT a Chromebook)
- `node v2/tests/heist.js` (see the latest result in the row).
- Looked at 1366 (title, stage 1 model, a wrong door miss, the found note, stage 2 model and proof, stage 3 reading card and pier walk).

## FIX-HEIST (2026-12-25, session_013cXNjcWtSdwoUcTKJdD8a4, two-hour rule; on claude/relaxed-gates-aphju9) for REV-ADV-HEIST rev2 (docs/v2-gallery/reviews/rev-adv-heist.json on claude/v2-all)
- M1 fixed: Stage 2 'lamp2' proof is now "Big wet boot prints go in. They are Berel's size." (Stage 4 'bell' gives Yossi big boots too, so "only Berel" was false).
- S1 fixed: when the door step opens (Stages 1 and 4) the camera looks along all three doors for about 2 seconds, then follows him again; the line says "the three doors".
- S2 fixed: in Stage 4 'paint' and 'whistle' both clues are now needed (House painter: paint, not boats; Boat captain: boats, whistle on his belt; Night watchman: string, no boats).
- S3 (RULES 17): the lighthouse is a code-built STAND-IN; it is row 7 of GAME-HEIST-1 (written, not sent: art-capacity pause).
- S4 fixed: "Walk to the note on the glass shop door." (small article). NIT: 'It snowed last night' is now 'The stall was washed'.
- The next review (REV-ADV-HEIST-3) must be a different fresh session (I wrote rev2).

## Next step
1. DONE: cold review rev1 (docs/v2-all/reviews/heist-rev1.md) MUST-FIX 1-4 fixed (pad hidden over cards, no trail in his own cases, labels pushed out from under the card, umbrella case airtight) + SHOULD: 'You think: X' on the reason step, HUD slot count, tap words on touch, finale shows the lit tower, 6 content lines. Waves now send him back to the start of the wet stretch (not in Calm, not on the auto walk-on). Still open SHOULD: shops look alike (needs art). Next: a second cold review (rev2).
2. Phone look (390x844) of all four stages after the fixes.
3. Bring `v2/app/games/heist/` + `v2/tests/heist.js` into claude/v2-all (new files only); ask COORD for the private look.
4. Next year-long level: Market 2 (RDG.L04.02, a witness's motive) as stage 5, same engine.
5. Art order docs/art-orders/GAME-HEIST-1.md is written, NOT sent (art capacity). Chromebook FPS not measured.

## Open problems
- The boy and Reb Ezra are Dot's painted Sky Bridges sheets (library); the walk is a 2-frame flip, not a full cycle. A lantern-carrying sheet is in the art order.
