ROW: G-E3 The Switch Yard · WORK BRANCH: claude/work-game-G-E3-1 · GATE REACHED: 1 (design page), plus the server levels, answer keys and tests; gate 2 IN PROGRESS (sample built on the kit, not yet reviewed)

DONE (latest commit 9ec3c1d99):
- Content gaps filled: J3 adverb track (L04.04), G2 is/are with group words (L03.03), A2 soft or softly (L03.05); 21 levels, 609 cars
- Master prompt 2.0: 18 levels = the LANG.GRAM rungs in ladder order (GRAM lane of src/SkillFlowData.js, L01.01 to L04.07), one rung per level (or two levels for one rung), each named for its rung; 535 cars; masters {} (BOTH); evidence = the level's rung; taught-only rungs L03.04, L03.06 (design page)
- Review 1 fixes kept: plaid, iron, -ed rule, twin cars (core follow), review on the same tracks only (core reviewOk), levers never move, the car hops onto the train, background drawn once
- Core hooks in PR #1300 (branch claude/work-game-core-skillof-1): this game uses reviewOk and follow; skillOf is no longer used by this game under 2.0
- Checks pass: tests/lib/gameswitch.js server + page (1366, 390); games, gametower, kingdom, gapmap server; games and gametower page
- Playtest (made-up boys, scratchpad pictures only): Gr3 14.7-15.3/min, Gr5 17.6, Gr7 26.2-26.9, all 60 fps; CPU x4 Gr5 18.5/min at 59.6 fps

NEXT (2026-12-08, session_01884AzDCJ5B9GPii6xxVoSR took the row over): gate 2. The kit (PR #1322) is merged into this branch.
- Sample: tools/game-switch/sample (The Morning Line, level N2, 8 cars, two trains) on TLStage + TLVoice + TLK only.
  Build: node tools/game-switch/sample/build.js /tmp/sw ; look: node tools/screens/switch.js /tmp/sw /tmp/shots (PEEK=1 FAST=1 for one quick picture a size).
- Gate 2 review 1 (fresh reviewer, 2026-12-08): FAILED. Look 2; correctness 5 (all 32 N2 items checked); mechanic 4; its own game 2; answers/min 3; difficulty 3; feel 3; story 2; help 3; speed 3 (unproven, no GPU here); wants 400: 2; mastery = check 3; plot 2.
  Fixed since: the yard runs away from the boy and each track leads into its own train (Naming train, Action train): no hop back over the yard; shuffled cars (never 3 of a track in a row, never strict back-and-forth); levers say Naming word / Action word; WHY names the doer ("barked ... tells what the dog did"); the voice reads only the sentence; coupled cars hide their plates (no pile-up); one card at the end; the clock on the platform where he sees it; city instanced (draw calls 226 -> 163); tiles never overlap on a phone; something new: a toot on a 3 streak, "Halfway!" at 4.
  Done 2026-12-08 09:40 (work continues while art waits): new line N4 Action Words 3 (find it, op 'find', LANG.GRAM.L01.02): the car brings a plain sentence and the two levers are two of its words in sentence order; he pulls the action word (the lesson check's question). 32 cars, each lever right 16 times. Server 641 cars on 22 lines; tests/lib/gameswitch.js server + page 1366/390 pass; gamecheck server passes. Not yet in the 3D sample.
  Done 2026-12-08 (commit 3557cdf75): the kit is live on main and merged here; the GAME-TEX-1 paintings load and sit on every surface (build.js copies them to out/pics); new kit texture ids gravel + cobble (src/GameKitStage.html); gravel ballast bed; houses get parapets and windows; cypresses are tall spindles, not cones (all instanced: 164 calls, 31k tris, 0 plain, 0 errors).
  Done 18:45: painted gold sky (game-sky-gold-1, arrived on main) on the dome. Still open from review 1: painted art WAITS on the HoS image account: no reply yet on 2026-12-08 18:40 (GAME-E3-1 order + GAME-TEX-1 surfaces + GAME-E5-1 item 6 far city); fast readers wait for the 3 s voice lead (B5 rule, kept).
- Check-ins STOPPED 2026-12-09 03:45 UTC after 3 with nothing new (credit rule). Whoever picks this up: first check art/CATALOG.md on main and the GAME-E3-1 mail thread for the E3 pictures.
- Then review 2 (a new fresh reviewer); fix until every score is 4-5; record APPROVED PICTURES by commit address on the design page.
- Gate 3: move the scene into src/GameSwitchUI.html (its 2D canvas stays the flat version); level-specific lever words (TR in GameSwitchUI).

DECIDED: train-yard sort (lever = the word's job); 5 platforms = 5 stretches of the ladder (Morning K-1, Market Gr1, Freight Gr2, Junction Gr3, Clock Gr3); own guide Reb Yona the stationmaster; brachos out (G-K1 on hold); masters empty (BOTH) until the HoS answers.

OPEN: HOS QUESTION (BOTH skills on today's list); core: a level should open when the boy passed the rung's LESSON, and the Done-screen door should open the rung's level (2.0 Part 1 item 3) - kit/core work, not in this game; "Line opened!" said twice on the end card (core wording).

RUN:
- NODE_PATH=$(npm root -g) node -e "console.log(require('./tests/lib/gameswitch.js').server())"
- page: boot the kid page as tests/run.js does (openPage + FAKE) and call require('./tests/lib/gameswitch.js').page(pg)
