# The Castle of Keys: private proof 1 (seat G-CASTLE-PUZZLE)

Claim: lock branch `claude/claim-g-castle-puzzle` (session_01884AzBShwfLS2xY1WsYWLJ). Work branch: `claude/friendly-carson-3yud6f`, based on `claude/v2-all` 1997c0fce.
Direction: GAMES-2-REBUILD.md, Dec24 22:18 ET, "Castle Rescue / Puzzle Adventure".
Files: `v2/app/lab/castle-puzzle/index.html` and `castle.js` (lab only), plus this folder (`qa.cjs`).
Not linked from the app. No bank, route, server, money or release changes. No new pictures or sounds: the world is drawn in code.
No network calls, no saving (the Snowline bank's one localStorage write is skipped while it loads; QA checks `localStorage.length === 0`).
Open it locally: `python3 -m http.server 8875` from the repo root, then http://localhost:8875/v2/app/lab/castle-puzzle/

## What he does (the skill is the move; the banks judge every answer)
A top-down castle. He walks (arrow keys or WASD, the on-screen pad, or tap where to go) from the courtyard into one of three wings.
Each wing has 7 connected rooms: the Steward's worked example and then his own turn, 4 puzzle rooms (the door opens only when the machine works),
a fast **Chazara Hall** (4 in a row, no walking between them), and the crest room (summary). Each wing has a different machine and a different move:

| Wing | Band | Bank and levels (unchanged) | What he physically does |
|---|---|---|---|
| The Gate Wing | Grade 1 | `YARDBANK` A2 tens and ones (review K2 teens 11-20, A1 one more / ten more) | Turns the tens crank (beams of ten) and the ones crank (single stones) to load the gate lift, then steps on the plate. The portcullis rises only if the lift holds the number. Review items preload the lift ("It holds 47. Make it 10 more."). |
| The Rune Bridge | Grade 2 | `SNOWBANK` WS22 oi / oy spelling items (review WS21 ou / ow) | Picks up sound blocks from the floor and carries them onto the bridge, one block per sound, first sound first. Decoy blocks are the misspellings' own vowel teams. The bridge holds only if it spells the word. |
| The Drawbridge Tower | Grade 4 | `RIVERBANK` W4 add and take away fractions (review W1 equal fractions), the 'spot' items | Walks the marked rail (only 0, 1, 2... are labelled; he counts the steps), drops the anchor, pulls the lever. The drawbridge reaches the far bank only from the right place. The lamp marks the start for adding and taking away. |

- **Worked examples:** the Steward does one whole item, step by step, in every wing (Use or a tap skips him), then "Your turn" with a new item.
- **Helpful misses:** the first miss says what he built and how to fix it, in the lesson's own words: "Your lift holds 1 ten and 7 ones. That is 17. In 71, the first digit says how many beams of ten..."; the wrong bridge block turns red and falls off, with WS22's own rule; on the rail, "too far / not far enough, each step is 1/8", plus the bank's slip line when it is a known slip. The machine shows the miss (the gate jams, the bridge planks crack, the drawbridge falls short or overshoots).
- **No false credit:** a second miss, or "Show me", runs the Steward on THAT item, logs it as helped, and gives him a NEW item to do alone. A key is earned only by a first try with no help. Three stars need 80% first-try AND no help.
- **Earned rewards:** keys (first try, no help), gold torches in each room he got first try, streak praise, the crest and stars on the courtyard banner.
- **No idle mastery:** nothing moves or counts while he is idle (after 25 s a calm reminder of the next step) or paused.
- **Pause** (button or P/Esc) freezes everything, with "Back to the courtyard".

## Checks run on code commit c4727ebcf6d204417c2af8ee222391a1b50f6c84 (castle.js and index.html unchanged since), real Chromium, real input only
`node docs/v2-all/handoffs/castle-puzzle/qa.cjs all all` (fluent and struggling, 1366x768 with mouse and keyboard, 390x844 with touch taps). The test reads `window.CASTLE` but never changes it; it gets right answers only from the same bank the page asks.
- Cold start each run (new browser context): title, courtyard, all three wings end to end, crest summaries, back to the courtyard.
- Fluent: 27 of 27 first try in both sizes, 3 stars each wing; about 4 minutes for all three wings at test speed (about 1 minute per wing in A and C, under 2 in B).
- Struggling (two misses in room 1, one in room 3, every wing): the door never opens on a wrong answer; the shown item is logged helped and never mastered; a missed item never counts as first try; 2 stars each wing.
- Pause 2.5 s: nothing moves or counts. Idle 27 s: no progress, no credit, a calm reminder. No page errors. Nothing wider than the screen. localStorage empty.
- A test bug once made it miss 25+ times in a row in one room: the door never opened and no key was given (no way to guess through).

## Known gaps (honest)
- Not played by a person yet. No real Chromebook frame rate measured (one canvas, no images; should be light).
- On a phone, the Grade 4 rail is small when the line has many steps (0 to 3 in eighths: steps about 13 px apart). Walking with the pad and the snap ring works; tapping one exact step is fiddly. Next: zoom the rail on phones.
- Spelling needs a voice to be a real dictation. Where the computer has a voice, the word is spoken (bell, Hear it); where it has none (as in the test browser), the word shows on the stone until he lifts his first block (look, cover, build).
- WS22/WS21 have only 9 spelling items each, so a long session repeats words; more Word Study units with spelling items can join by level id.
- No server adapter (no v2GameStart/v2GameSave, no money): a lab proof only. The server must set any pay if it ever ships.
- Not yet the FOCUS-TRAINING pressure that adjusts every few answers.

## Review seat
**REV-G-CASTLE-PUZZLE**: independent cold play of this proof by a session that did not build it, at the exact SHA in the post, both sizes, all three wings: what he does with the skill in each wing, worked example, miss and help, idle and pause, no false credit, every answer re-solved against its bank. Not claimed yet.

---

# Proof 2: `v2/app/lab/castle-puzzle-2/` (proof 1 left as it is)

Proof 1 stays frozen at **c4727ebcf6d204417c2af8ee222391a1b50f6c84** (`v2/app/lab/castle-puzzle/` has not changed since). Proof 2 is a separate folder, so both can be played side by side.
Open it locally: http://localhost:8875/v2/app/lab/castle-puzzle-2/. QA: `node docs/v2-all/handoffs/castle-puzzle/qa2.cjs [fluent|struggle|all] [1366|390|all]` (QA_SHOTS=dir saves pictures).

## What is new (what he does, not a new coat of paint)
- **Grade 4 rail pad.** Under the picture is a big strip with one button per rail step (at least 46 px wide; it scrolls with him), plus Step back, Step on, Drop anchor and Pull lever. On a phone he never has to hit a 13 px tick. The lamp step, his own step and the anchor are marked on the pad and on the rail.
- **Teaching in steps after repeated misses.** A 2nd miss opens a step-by-step list, and he has to do each step. A wrong step gets a correction right away:
  - Gate: "That is more than 2 beams. Take one back (X)."
  - Bridge: a wrong block bounces back off the plank with the rule ("ou does not spell this sound in howl ...").
  - Drawbridge: "Past it: that is more than 4 steps. Go back one." The rail and the pad count the steps with him (1, 2, 3 ...). While the steps run, tapping a step only moves him; he drops the anchor himself, after counting.

  The second time he needs help in a wing, or when he taps Show me, Zeidy first works a *different* item of the same kind, then they do his item together. Help is logged as help. No key and no 3 stars come from it, and a fresh item follows for him to do alone.
- **More real spelling words.** All words come from the Snowline bank only (B_UNITS WS19, WS21, WS22, WS28, WS29: 39 spelling items, one unit per chamber; the rapid hall mixes them). Every word was checked to split into its sounds and rebuild exactly. No word was invented. The QA saw 9 to 11 different words in one run.
- **The castle changes as he works.**
  - Each room starts dark (only his lantern lights it), and its torches and banner light up when he solves it.
  - Bridge planks turn to stone.
  - In the courtyard: the Gate Wing opens the Great Hall door, the Rune Bridge puts a bridge over the channel, and the Drawbridge Tower brings the fountain's water back. Lanterns show how many rooms in each wing are lit.
- **Equipment he earns and uses:**
  - Crank Gear (first right answer in the Gate Wing): hold to turn the crank.
  - Satchel (Rune Bridge): carries 2 blocks.
  - Swift Boots (3 right in a row): walks faster.
  - Rail Sled (Drawbridge Tower): rides straight to a step.

  Each one only saves time; none of them does the thinking for him.
- **A clear goal.** "Restore the castle: n of 3 wings". The Great Hall says what is still to do, and the finale opens when all three wings are done.
- **Guide.** Zeidy Shlomo, from art already approved for this band: `art/pics/dash-act-zeidy-1.webp` and `-2.webp` (catalog, Midbar Zoomers; bands B23, E45, M68). No new pictures or sounds. Everything else is drawn in code.

## Checks run on code commit 1db56ebea3811492d77ebe11fdb3cd18fbb1975f (real Chromium, real input only, cold start each run)
- Fluent, 1366 and 390: FAILS 0. 27 of 27 right on the first try, 3 stars in every wing; all 4 pieces of equipment earned and used (crank hold, 2-block carry, rail pad on phone); Great Hall finale; about 183 s.
- Struggle, 1366 and 390: FAILS 0. Guided steps twice per wing, Zeidy's other-item demo, a wrong step corrected in every wing, the pad counting with him, no key or opening on a wrong answer, 2 stars, idle nudge after 27 s, pause.
- Both runs: nothing wider than the screen in every wing during the guided steps and at the end; nothing saved in localStorage, no page errors, every file loaded (Zeidy included), nothing wider than the screen.

## Known gaps (proof 2)
- Not played by a person yet. No real Chromebook frame rate measured (one canvas plus a darkness layer).
- Spelling is a real dictation only where the computer has a voice (same as proof 1).
- The Zeidy catalog rows do not yet name this lab as a user (a lab only; add it if this ever ships).
- On a phone the rail pad sits under the step list, so during guided steps he scrolls down a little to reach it.
- Lab only: no server adapter, no money, not linked from the app.

## Review seat
**REV-G-CASTLE-PUZZLE-2** asks for an independent cold play of proof 2 by a session that did not build it, at the exact SHA in the post, at both sizes, in all three wings. It should check:
- the rail pad on a phone
- the guided steps and their corrections
- the other-item demo
- no false credit
- the bank words (every answer re-solved against its bank)
- whether the castle's changes and the equipment make a boy want to go on

Not claimed yet.

---

# Proof 3: `v2/app/lab/castle-puzzle-3/` (proofs 1 and 2 left as they are)

Proof 1 stays at `c4727ebcf`, proof 2 at `1db56ebea`; their folders have not changed. Proof 3 answers the 3 MUSTs of REV-G-CASTLE-PUZZLE-2 (`docs/v2-gallery/reviews/rev-g-castle-puzzle-2.json`, by 3CC).
Open it: http://localhost:8875/v2/app/lab/castle-puzzle-3/. QA: `node docs/v2-all/handoffs/castle-puzzle/qa3.cjs [fluent|struggle|all] [1366|390|150|all]`.

## What changed
- **MUST A: the ones stop at 9.**
  - The 1 crank stops at 9 stones. A 10th turn says (aloud too): "10 stones make 1 beam. Turn the 10 crank."
  - The bank's ten-crossing items (19+1 ... 99+1) are now real trades: one more beam, then take the 9 stones off. They get their own guided steps, their own Zeidy example and their own miss line ("9 stones and 1 more make 10. 10 stones make 1 beam.").
  - In proof 2, 3 beams and 10 stones passed as 40.
- **MUST 2: said aloud, short and plain.** When the computer has a voice, these are all spoken:
  - every new task (queued after a line already being said)
  - every Zeidy line: worked examples, miss lines, praise, corrections
  - each guided step as it lights up
  - the spelling word (after the task)

  Own lines rewritten in short, plain sentences ("You made 54. The front digit tells the beams. The end digit tells the stones. Try again."); "restored", "first sound first", "mastered", "(X)" and the 5-line courtyard task are gone. Bank rule lines are kept as the bank says them.
- **MUST 1: targets and space.**
  - Every button is at least 44x44, measured at all three sizes, rail pad included. The phone d-pad is 54 px and Use and Take back are 64 px tall.
  - A tap snaps to the nearest crank, block, bell, lever, plate or crest within 26 px (a 52 px target). Blocks now sit 2 or more tiles apart.
  - The phone view shows 12 of 15 columns: 378x287 with 32 px tiles (was 378x229 with 25 px). It holds still on columns 0-11 while he works, since every machine part is there (the Gate plate moved one tile left, beside the lift). Once the room is open it follows him, and a gold arrow at the edge points to the door.
  - A short screen (a Chromebook at 150%: 911x512) gets a side-by-side layout: the castle on the left (37 px tiles) and the task, Zeidy, rail pad and buttons on the right, so Zeidy's box never covers the rail.
- **Also fixed:**
  - "1 ones". The examples now say beams and stones (1 stone).
  - The wing card counts every item he met, the helped ones included.
  - The canvas now recalculates its size when the rail pad comes and goes. In proof 2 a short screen drew the rail off its tap points.
  - The last guided step corrects a wrong turn too: for 80, the ones step finishes at once, and then a 9th beam got no word.

## Checks run on code commit 89db7a5c303771a1335e658819b29ee42da673af (real Chromium, real input only, cold start each run)
- qa3.cjs, all three wings each run, FAILS 0 for each:
  - fluent at 1366, 390 and 150% (911x512 at 1.5); 27/27 first try, 3 stars per wing, gear, satchel, boots and sled all used
  - struggle at 1366, 390 and 150%; guided twice per wing, Zeidy's other-item example, a wrong step corrected in each wing, 2 stars, idle 27 s and pause give nothing
- Every run: 7 beams + 15 turns of the 1 crank leaves 7 beams and 9 stones; the 10th-stone line shows; the plate does not accept it (no key, door shut). A tap 23 px off the crank's middle turns it.
- Struggle runs with a stand-in voice (it records what the page says): the task ("Load the lift with 36."), "Watch me. ...", a miss line, the 10th-stone line and the spelling word were all said. No own line has a sentence over 10 words.
- Every run: nothing wider than the screen (page, shell, task and pad, during the guided steps and at the end), localStorage empty, 0 page errors, every file loaded.
- A separate check in the Drawbridge Tower at 390, 911 (150%) and 1366: every rail, head and pad button has a smallest side of 44 px.
- Seen once: a fluent 1366 run (run alongside another) stopped before the Rune Bridge quick-review door after a tap. It passed when run again alone and in two earlier 1366 runs; the cause was not found. If it is real, a second tap on the door works.

## Known gaps (proof 3)
- Not played by a person yet; no real Chromebook frame rate; the voice was a stand-in (a real voice's timing and the queue are not heard).
- No run happened to draw a ten-crossing item; that path is checked by reading the code only.
- On a phone the courtyard view follows him, so a gate name at the far side is cut until he walks toward it.
- Lab only: no server, no money, not linked from the app.

## Review seat
**REV-G-CASTLE-PUZZLE-3** asks for an independent cold play of exact `89db7a5c303771a1335e658819b29ee42da673af` by a session that did not build the Castle, at 1366, 390 and 150%, in all three wings. It should check:
- the ones cap and a ten-crossing item
- what is said aloud (with a real voice if possible)
- the line lengths
- the 44 px targets on the canvas and buttons
- the phone and 150% views
- no false credit

Not claimed yet. The builder does not self-pass.

---

# Proof 4: `v2/app/lab/castle-puzzle-4/` (proofs 1-3 left as they are)

Proofs 1-3 keep their folders and SHAs: `c4727ebcf`, `1db56ebea` and `89db7a5c3`. Proof 4 answers REV-G-CASTLE-PUZZLE-3 (`docs/v2-gallery/reviews/rev-g-castle-puzzle-3.json`): 1 MUST and its SHOULDs.
- Open it: http://localhost:8875/v2/app/lab/castle-puzzle-4/
- QA: `node docs/v2-all/handoffs/castle-puzzle/qa4.cjs [fluent|struggle|all] [1366|390|150|all]`
- `CROSS=1` adds the lab switch `?a1cross`, so every Gate item is a ten-crossing item (19+1 ... 99+1).

## What changed
- **MUST: the castle uses the full width.** The reviewer's CASTLE-WIDTH.patch is applied (`.world{grid-column:1}`). The reviewer's width-check, run on proof 4:

  | Screen | Canvas x | Canvas width |
  |---|---|---|
  | 1366 | 9 | 1348 (proof 3: x 731, width 626) |
  | 1280 | 9 | 1262 |
  | 1920 | 219 | 1482 |

  At 1920 the castle is centred by the 1500 px shell cap, the same as in proof 2. qa4 checks the width in the courtyard and in each wing.
- **Fractions are said in words.** "1 2/4 + 3/4" is said "1 and 2 fourths plus 3 fourths"; − is said "minus" and = is said "is". The screen text stays the same.
- **Hints are said aloud.** The small line under the task is spoken whenever it changes (for example "Pick a gate.", "Turn the 10 crank.").
- **The 10 and 1 crank labels** now sit above the cranks. They were clipped before.
- **Zeidy's picture** is loaded before play, so it shows in the first example at 150%.
- **Courtyard:**
  - A tap on a gate walks him there and opens the wing.
  - The courtyard line is shorter, and so is the hall line ("First fix all 3 gates.").

## Checks run on code commit 253dd1f733d5ca82715b613483d5ab1b92f06809 (real Chromium, real input only, cold start each run)
- **qa4.cjs, all three wings in each run.** FAILS 0 for every run:
  - fluent and struggle at 1366, at 390 (iPhone 13) and at 150% (911x512 at 1.5)
  - each run checks the width and the 44 px buttons, that nothing is wider than the screen, the 7 beams + 15 stones probe (not accepted, no key), no false credit, 0 page errors, and empty localStorage
- **Ten-crossing items (`CROSS=1`).** FAILS 0 for every run:
  - fluent at 1366 and 390: all 9 Gate items were crossing items (for example 49+1 and 69+1). Each starts with 9 stones, and one more 1 turn stays at 9 and says "10 stones make 1 beam. Turn the 10 crank."
  - struggle at 1366 and 390: 11 crossing items, guided twice, 2 stars. The trade line, the Gate task, Zeidy's example and the miss lines were all said.
- **Stand-in voice** (records what the page says). Across the runs:
  - no "2/4"-style text was spoken; the fractions were said in words
  - the hint under the task was said
  - no own line has a sentence over 10 words
- **Looked at:** Zeidy shows in the first example at 150%, and the crank labels are whole at 390.

## Known gaps (proof 4)
- Not played by a person yet. No real Chromebook frame rate. The voice was a stand-in.
- The door stall seen once in proof 3 (B, the quick-review door) was not seen again; the cause was never found. A tap on a gate in the courtyard now walks him in.
- At 1920 the castle is centred (1500 px cap), not edge to edge.
- `?a1cross` is a lab QA switch only.
- Lab only: no server, no money, not linked from the app.

## Review seat
**REV-G-CASTLE-PUZZLE-4** asks for an independent cold play of exact `253dd1f733d5ca82715b613483d5ab1b92f06809`. Preferably not the proof 3 reviewer, if another reviewer is free. Play it at 1366, 1280, 1920, 390 and 150%, in all three wings, and check:
- the width
- fractions said in words, and the hints said aloud
- crank labels and Zeidy
- a ten-crossing item (`?a1cross`)
- no false credit

Not claimed yet. The builder does not self-pass.

---

# Proof 5: `v2/app/lab/castle-puzzle-5/` at code `d8e1e971b`, game depth (HoS game-depth directive, GAME-FEATURE-CATALOG.md)

Proof 4 (`253dd1f73`) stays frozen for REV-G-CASTLE-PUZZLE-4. Proof 5 is a copy of it that adds the next layer named for Castle in GAME-DEPTH-AUDIT.md: varied new puzzles and real construction.

## Plan (decided before building)
**What already exists and is not claimed as new:**
- three wings, each with its own action: turn cranks to load a lift; carry sound blocks to build a word bridge; anchor on a fraction rail
- the courtyard changes as each wing is fixed, and the Great Hall opens when all three are done (057)
- earned equipment (054), a mixed Chazara Hall (062), teaching on repeated errors (065, 089), and pause (014)

**Chosen catalog features (8):**

| ID | Feature | How it shows in Castle |
|---|---|---|
| 034 + 007 | **New action 1: the Sorting Library** (Wing B) | Word scrolls lie on the floor; each one is a real SNOWBANK `sort` word (WS17 er/ir/ur/or, WS18 or/ore/oar/ar, WS20 air/are/ear/ere, WS24 aw/au/all/augh-ough/alk). He carries each scroll to the shelf with its spelling of the sound. A right shelf takes it; a wrong one gives it back with the reason. A full shelf wall opens the secret door. The bank judges each scroll. |
| 001 + 026 | **New action 2: the Water Lock** (Wing C) | A real RIVERBANK W1 item ("one half", "one third" …). The lock wall is cut into the equal parts of the item's own fractions (fourths, sixths, eighths, twelfths). He turns the sluice wheel to let in one part at a time (Take back lets one part out), then pulls the gate lever. The bank judges the level he made, e.g. 2/4 for one half. The water really rises, and the boat floats through when it is right. |
| 032 | Mission variety | Wing B becomes bridge, bridge, library, library; Wing C becomes rail, rail, lock, lock. Each new room kind opens with Zeidy working one, then he does one. |
| 042 + 044 | Sound that matches the action | Library sounds only, all with catalog rows: crank and lever (`game-sfx-lever`), block or scroll set down (`game-sfx-click`), door opens (`game-sfx-gate`), right answer (`game-sfx-crystal`), kind miss (`game-sfx-soft-miss`), water rising (`game-sfx-rise`), wing fixed (`game-jingle-chapter`), castle restored (`game-jingle-summit`). One Sound on/off button. |
| 049 | Soft music under the voice | `game-music-kingdom`, low, loaded after the first tap, quieter while Zeidy speaks. Off with Sound. |
| 061 + 068 | Replay and a private best | "Play this wing again" deals fresh bank items. A private best for the page session (stars and first tries per wing) shows on the card. Nothing is saved. |
| 092 | Frame-time measurement | A QA hook reports frame times. Proof QA measures 1366 and 390 with the CPU slowed 4x in Chromium. This is labelled emulation, not a Chromebook. |
| 063 | Missed-skill revisit | In the Chazara Hall, an item kind he missed earlier in this wing comes back first, as a different item. |

**Rejected as noise for Castle:** races, rivals and multiplayer (71–80), a timed run (035), weather (028), cosmetic shop (055), a daily rotation (067) and saved progress (090), since the lab saves nothing.

**Skills stay the bank's.** Each new room uses real items only. Help and Watch-me rooms never earn a key, and idle earns nothing.

**Build order:**
1. the room-kind dispatcher
2. the Sorting Library
3. the Water Lock
4. sound
5. replay, best and revisit
6. QA at 1366, 390 and 150%, keys, touch and number pad, fluent and struggling, with CPU-slowed frame times
7. handoff and the seat REV-G-CASTLE-PUZZLE-5

## Proof 5 result (code `d8e1e971bcac7dde0c283ef94f969c4d6242ead6`, QA `qa5.cjs`)

**What a boy now does (two new actions, both judged by the bank):**
- **Sorting Library (Wing B, rooms 3 and 4).** He hears the word. The scroll shows it with a gap ("p _ k"). He picks it up, walks it to the shelf with the letters that fill the gap, and sets it down. A wrong shelf gives the scroll back and says what he spelled ("hurd is not how herd is spelled.") plus the unit's rule. 3 right scrolls fill the wall and the bookcase door slides up. Items: the 40 SNOWBANK `sort` words of WS17, WS18, WS20 and WS24; the shelves are that unit's own spellings in a shuffled order. Every scroll has its gap (checked for all 40). With no computer voice the whole word shows (the same fallback as the Rune Bridge).
- **Water Lock (Wing C, rooms 3 and 4).** "Fill the lock to 1/3." The lock is cut into the parts of the item's keys (fourths ... twelfths). The wheel lets in one part (Take back lets one out), the lever sends the fill, e.g. 4/12. Right: the boat rises and becomes the bridge to the door. A miss says only more or less ("You filled 3/4. That is more than 1/2. Let some out."), never the answer. Items: the 27 RIVERBANK W1 `spot` items, from the same pool as the rail rooms, so no item repeats until the pool is used up.
- **Three different mission states per wing:** Wing B is bridge, bridge, library, library, Chazara; Wing C is rail, rail, lock, lock, Chazara. The first library and the first lock open with Zeidy working one.
- **Revisit (063):** the Chazara Hall becomes the kind of room he missed most in that wing (and, for the library, the unit he missed most). Fluent: the wing's first machine. Struggling runs at every size: B became the library, C the lock.
- **Sound:** approved library sounds only (catalog rows exist): page (scroll), water (wheel), lever, gate, rise, crystal (key), soft-miss, click, stone-1, sparkle (new equipment), jingle-chapter (wing fixed), jingle-summit (Great Hall), and the kingdom music, started after the first tap, quiet under speech. Each effect is fetched once and played from a decoded buffer. A **Sound on/off** button (and the M key).
- **Replay and best:** a second visit deals fresh bank items (checked: both first B items were new). The wing card shows "New best!" or "Your best today" on a replay. Nothing is saved (localStorage stays empty).

**QA (real Chromium, real input; `qa5.cjs`, 8 runs, all 0 FAILS):**

| Run | Checks | Result |
|---|---|---|
| fluent 1366 / 390 / 150% | 43 / 44 / 43 | pass; A 9, B 13, C 11 first tries; 3 stars each; library and lock rooms played; Sound button; fresh replay items |
| struggle 1366 / 390 / 150% | 98 each | pass; 2 guided items per wing, never mastered; a wrong shelf in the guided step keeps the scroll and says why; one part too many in the lock says "Too much"; the fill step ticks off; Zeidy works a different item on the second help; Chazara revisits library (B) and lock (C); idle 27 s earns nothing; all lines said by the stand-in voice, none over 10 words |
| fluent 1366 and 390, CPU slowed 4x | 43 / 44 | pass; 57.1-60.0 fps per wing over the last 3000 frames, p95 16.8 ms, worst frame 67 ms |

The 4x runs are **Chromium CPU throttling, emulation, not a Chromebook**. A real Chromebook measurement is still pending. Headless Chromium caps at 60 fps.

**Pictures I looked at:** library at 1366 (voice: "p _ k", the shelves, the bookcase door), library guided ("board": steps, gold shelf frame), library at 390 (all four shelves on the phone screen), lock at 1366 and 390 (12 parts, wheel, lever, boat), lock guided (8 parts, "1/2 is the same as 4/8"), the Chazara revisit screen. Changed after looking: the shelves and the lock moved up out of Zeidy's speech box, a lamp now lights each shelf and the wheel and lever, and the room labels moved into the phone view.

**Not exercised by the QA script:** the "New best!" line (it needs a full second run of a wing). It was checked only by reading the code.

**Open for the reviewer:**
- Is the gap word too easy where a unit's spellings differ in length? The gap is always one "_" whatever the length.
- The lock's "is the same as" guided line states the answer. That is teaching, after two misses, and is logged as helped.
- Proof 4 stays frozen. Seat **REV-G-CASTLE-PUZZLE-5** is free; the builder does not pass it.

Run: `python3 -m http.server 8875` at the repo root, then `node docs/v2-all/handoffs/castle-puzzle/qa5.cjs [fluent|struggle] [1366|390|150]`; `PERF=4` slows the CPU 4x.

**Carried over from REV-G-CASTLE-PUZZLE-4 (PASS, 0 MUST) at `d8e1e971b`:** qa5 taps wait for the camera to settle (SHOULD 1). The rail example's two-step rule is now said as two short sentences ("1 1/2 + 1/2 = 1 2/2. That is 2."; NIT). After both changes I re-ran 4 runs, all FAILS 0: struggle 390, struggle 1366, and CROSS=1 fluent and struggle 1366 (SHOULD 2 and 3: CROSS reproduces FAILS 0 with qa5). The 8-run table above is at `763011beb`, which differs only in that line and the QA script.
