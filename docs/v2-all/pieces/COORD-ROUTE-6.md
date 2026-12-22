# COORD-ROUTE-6: Meir's two playtests, fixed at the root (2026-12-22, 05:15-06:30 UTC)

Seat COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG), private branch `claude/sharp-pasteur-fsa9zw`. No merge, no publish, no new seat. Patches in `COORD-ROUTE-6/` apply cleanly to `claude/v2-all` **49d13b3ce**, and were re-checked there. The shared plan is still MONDAY.md; no batch moves.

Scope (Meir, midnight): Dec 28 core = math, word study/spelling, grammar, reading, plus app usability.

Look at it: the private preview has the three patches applied: `v2/` built from 49d13b3ce + patches (any seat: `git apply COORD-ROUTE-6/*.patch`, then `node v2/build.js`). The pairs Meir played:
- `/g1-math/coins.html` → `/games/market/index.html?skill=MATH.MEAS.L02.03&from=lesson`
- `/reading/t0044.html` → `/games/word-tower/index.html?skill=RDG.RR0044.L02&from=lesson`

## 1. Narration cut off mid-sentence: one fix in the stage, four callers (patch `NARRATION.patch`, sha256 bb312b381976)

Cause: `STAGE.speak` (stage.js 0ef84c53 line 68) cancels whatever is being said. Every "Watch me" then moves on with a fixed timer, so the next line cuts the last one off. The four "Watch me" engines:
- `MW.watch` (mworld.js 4ee47255 339-346: 500 ms, then `s.wait || 1700`; coins sets 900);
- the reading room's `watch` (rd-room.js 112-113: 700, then 2400);
- Word Study's `watch` (ws-unit.js 325-337: 700, then 1500);
- `PV.sceneDemo` (pv.js, 600/900).

The spell question also says its word 450 ms after the instruction (pv.js `setTimeout(... speak(hear), 450)`). The game openings (game-kit.js `sayThen`) already wait for the voice, and the games measured 0 cuts.

Fix (stage.js +19, each caller one line):
- `STAGE.speakThen(line, done, {min})`: says the line, then calls `done` once, at the line's end or error.
  - Muted or no voice: after a reading time of 0.9 s + 0.38 s a word.
  - Never sooner than `min` (the old pace), never later than 14 s, so a lost end event cannot hang.
  - Not at all if the screen changed, so there is no double advance.
- `STAGE.whenQuiet(fn, min)`: the first step waits for the screen's title line.
- The Watch me captions stay on screen. **Tap a caption line to hear it again** (replay; the 🔊 button is unchanged).
- **Skip: not added.** A Watch me has no Skip, before or after. A Skip is a button, so the stage owner adds it from the button kit (TLK), not this patch.

Measured with a stand-in voice (0.6 s + 0.38 s a word, end event sent). The walker never taps while a line is playing, so every cut is the app's own. Walker: `COORD-ROUTE-6/narration-walker.js`.

| Page (lesson start to practice) | Before (efead8c97) | After (49d13b3ce + patch) |
|---|---|---|
| g1-math/coins (Meir's pair) | **10 of 17 lines cut**, e.g. "A dime is 10¢. A nickel is 5¢. A penny is 1¢." cut after 1.7 of 5.2 s; "Watch me pay 16¢." after 0.3 s | 0 of 17 |
| reading/t0044 Campout (Meir's pair) | **4 of 24 cut**: "Clue! Very, very old says the same thing again. So ancient means very old." cut after 2.4 of 5.9 s | 0 of 24 |
| g2-math/fact1 (sceneDemo) | (cut, see COORD-SPRINT-1 section 3) | 0 of 20 |
| g3-words/ws1 · g8-words/ws1 · g5-words/ws1 | 4/4 and 3/3 Watch me lines cut (COORD-ROUTE-5) | 0 of 27 · 0 of 24 · 0 of 30 |
| Market Street and Word Tower openings + first errand | 0 | 0 |

Other runs on the patched head:
- **No end event** (some Chromebook voices drop it): coins 0 cut, no hang.
- **Muted** (🔇): coins teach1 runs its 7 lines in 16 s and teach2 in 10 s; Campout teach1 in 25 s. Both reach practice with no hang.
- Robot `g2-math-pv.js` on coins, t0044, fact1 and g3-words/ws1: 6 ok, 0 fail. Earlier on efead8c97: g8-words/ws1 too, 8 ok.
- `mistakes.js`: 0 found.

**Not verified: real Chromebook speech.** All the timing above is simulated. Dot's Chromebook check: open the coins and Campout pairs with sound on, and listen to the coins teach1 and the Campout teach1 lines to the end.

Owners:
- stage.js and pv.js are shared, and no seat holds the stage: **MON picks one owner for the whole patch**, so the four engines are fixed once, together.
- Their callers belong to L-K1 (mworld), RD-CORE (rd-room) and the WS maker seat (ws-unit). They only need to know about it, not do the work.
- This patch replaces COORD-ROUTE-5's `WS-WATCH-WAIT.patch`; do not apply both.

## 2. Market Street: the clock comes back only when he has learned it (patch `MARKET-REVIEW.patch`, sha256 b321d1d3a8ae; owner M5, session_01RHWB4AFs5HA836FPH2kbsP)

Before (game.js 02866069 214-216): errands 3 and 7 always come from the shop before this one. For Coins, that is the clock (`c-clock` comes right before `c-coins`), whether or not he has had the clock lesson, and nothing says why.

After (+14 lines):
- The earlier shop comes back only if its lesson's check was passed on this device (`localStorage 'tl2-day'[lesson].learn`, which the stage writes when the check is passed, pv.js 1719) or he has stars from that shop. Otherwise errands 3 and 7 are today's skill again.
- The card says, and the voice reads, **"Remember the clock lesson?"** (a lesson-name map for every shop).
- The clock scenery is untouched.

Played from Coins, all right answers, 1366:
- **Fresh boy:** pay, count, pay, pay, count, pay, pay, count. All coins, no clock.
- **Boy who passed the clock lesson:** pay, count, **clock "Remember the clock lesson?"**, pay, count, pay, **clock "Remember the clock lesson?"**, count.
- Full `v2/tests/market.js` (every level at both sizes) on efead8c97 + patch: **FAILS 0**. Re-run on 49d13b3ce + patch: the same rows (fresh: all coins; learned: clock on 3 and 7, labelled), 0 fails.

Open for M5 (judgement, not in the patch): learned on *this device* only. A boy who passed the clock lesson on another Chromebook gets coins instead. That is the safe direction.

## 3. Word Tower after Campout: he never hunted for the clue (patch `TOWER-CLUE.patch`, sha256 12b92ec29f33; game: B2 session_018i8rBufPMNMpzCDEAbRbME; generator and lesson data: RD-CORE session_01XZmJ1bhUQE5MBBdj2xMxA1)

Played the exact floor RDG.RR0044.L02 (8 messages) as a boy at 1366 and 390.
- **Good:** all 8 are fresh stories, not the lesson's own (cookout, lantern, pounding, sunset, fast asleep, chilly), so it does test the skill on new text.
- **Weak, matching Meir:** 7 of 8 are a plain three-choice question. The same three choices are drawn twice: as lanterns on the tower and as buttons. The beam only flies to the one he picked. The lesson's skill, "Stuck on a word? Hunt for the clue!", is never the move: only 1 of 8 asks him to find anything in the message.

Fix (the generator +5 lines, the judge +2, the game +25; nothing redrawn, no new story):
- When the lesson's proof is one sentence of a message of 3 or more sentences (and not quoted speech), the message comes in two steps:
  1. **"Tap the clue."** He aims the beam at the sentence that shows it. The judge decides (`TOWERBANK.clue`).
  2. Then he lights the lantern with the meaning.
- A wrong clue: that sentence greys, the right one lights, and "Not that part. This part shows it." Then he still picks the meaning himself; that counts as not first try. A right clue: the bell, and "That is the clue!"
- Across all reading floors: 89 messages on 51 floors get the step. Every other field in the bank is unchanged (checked against the generator's own output at 49d13b3ce).

Played on efead8c97 + patch, and again on 49d13b3ce + patch (Campout Done, 8 of 8, the missed clue shown; `word-tower.js` the same 3 ok / 1 already-red):
- Campout at 1366 (one clue missed on purpose) and at 390: Done, 8 of 8, no page errors, nothing wider than the screen.
- `v2/tests/word-tower.js`: 3 ok, 1 FAIL. The fail is *already on the shared head without the patch*: R7-3#5, R8-1#3 and R8-5#4 have "fewer than 3 sentences to aim at" (bank.js 45e8a6c4f, RD-BUILD-5A at 04:59). Owner RD-BUILD-5A / RD-BUILD-78 (via MON).

**Campout itself gets only 1 clue step** ("Moshe did not wake up!"). Its other stories are too short, use quotes, or need two proof sentences. The lesson data is RD-CORE's, and needs a fresh review. Suggested twin rewrites in `T-0044.json` (3 sentences, one-sentence proof, no quotes):
- lantern: "Moshe carried a lantern outside. It lit up the dark porch. Now he could see the steps." Proof: "It lit up the dark porch." (Today "carry" in the answer has no support in the story.)
- sunset: "We watched the sunset from the yard. The sun went down behind the hill. Then the sky got dark." Proof: "The sun went down behind the hill."
- chilly: "The day was hot. But the cellar was chilly. Yossi put on his sweater." Proof: "Yossi put on his sweater."

Seen as a boy, for B2:
- With a two-line message plus a two-line question, the third lantern is half hidden behind the boat chart at 1366. This comes from the existing layout and also shows on long messages without the patch.
- The "Tap the clue." hint is small and pale; it is also spoken.

## 4. COORD-ROUTE-5 hand-offs, reconciled with the board at 49d13b3ce

- **Rules check (`audit.py`):** adopted in part by **S1-FIX** (session_01BjtXCSm242N5Ftc7dM72) at 5c6c7576c, 04:32. One level now passes when `gamed`, but `gamed` is the page's own `game` setting, not "the game level is ready", and there are no negative regressions. **The rest goes to S1-FIX, not MON:** a `gameReady` field from the stage, and the 3 negative regressions.
- **Word Study Watch me:** superseded by section 1 here.
- **Snowline word list (`ws-bank.js`) stale:** closed. WS1-CONNEC remade it at 05:14 (353522080).
- **k-read/r11 passes:** WSK-GAME has not recorded it yet. No other change.
- **Add to 20, fact1:** L-23 (session_019CjfB7V7iMvuKUk3MgxuAE) still owns fact1; L23-G3 took only the Grade 3 part. fact1 is unchanged since dac1f3fd5. Not yet taken up.

## Reviewer coverage (so Meir is not the tester)

The narration walker finds the same problem on any page, in about 1 minute a page:
`node narration-walker.js <page>.html lesson` (server on :8795; set `NOEND=1` for the no-end-event check).
Suggested for MON's VERIFY (look) seats:
- one page per Watch me engine per grade, before Dec 26;
- with the robot's Done run and the reviewer's "feel" score, it is one line in each review JSON: `narration: lines N, cut 0`.

## Board lines for Dot

- **MON:** `COORD-ROUTE-6 §1: narration cut-off is the stage (STAGE.speak cancels + fixed timers in 4 Watch me engines). One patch, NARRATION.patch, on 49d13b3ce: coins 10/17 -> 0, Campout 4/24 -> 0, fact1/ws 0; no-end-event + muted no hang; robot 6/0. Pick ONE owner for stage.js+pv.js; Skip button still to add (TLK). Real Chromebook listen open.`
- **M5:** `COORD-ROUTE-6 §2 MARKET-REVIEW.patch: earlier shop on errands 3/7 only if its lesson was learned (tl2-day) or starred, labelled + spoken "Remember the clock lesson?"; fresh = all coins; market.js FAILS 0.`
- **B2 + RD-CORE:** `COORD-ROUTE-6 §3 TOWER-CLUE.patch: "Tap the clue" step before the lanterns (89 messages / 51 floors, judged by TOWERBANK.clue); Campout needs 3 twin rewrites in T-0044.json to get more than 1; lantern 3 half hidden on long messages (B2).`
- **S1-FIX:** `audit.py one-level rule: add gameReady from the stage + 3 negative regressions (COORD-ROUTE-5 §1).`
- **RD-BUILD-5A / RD-BUILD-78:** `word-tower.js red on the shared head: R7-3#5, R8-1#3, R8-5#4 have under 3 sentences to aim at.`

## 5. PAD-KEYS: a real keyboard on the shared number pad (patch `PAD-KEYS.patch`, sha256 5cd99a4ab370, against claude/v2-all 573a36edc; open seat PAD-KEYS)

Before: `PV.pad` (pv.js 191-205) was buttons and clicks only; a Chromebook keyboard did nothing.

After (pv.js +12, pv.css 1):
- One keydown listener presses the pad's *own* buttons, so the limits, checking and touch are exactly the same as tapping.
- 0-9, and the number pad by its key position (`e.code`), so it works with Num Lock off.
- Backspace or Delete erases. Enter is always Check (the browser's own press is stopped, so a check never happens twice).
- `-` and `.` work only where the lesson shows the minus or point key.
- Ignored in text boxes and with Ctrl/Alt/Cmd. The newest pad on the screen takes the keys. A pressed key shows the same press-down look as a tap.

Played with a real keyboard (walker `COORD-ROUTE-6/pad-keys-walker.js`):

| Lesson, size | Results |
|---|---|
| g3-math/times1 at 1366 and 390 | typed 120 → "12" (2-digit limit kept); Backspace → "1"; Numpad7 → "17"; Delete ×3 → ""; "-" and "." ignored; Ctrl+1 ignored; Enter on empty does not check; Enter with 5 checks |
| g6-math/dec7 (point key) | "120", ".5" → "0.5", checks |
| g6-math/int7b (minus key) | "−5", checks |
| g2-math/add1 at 390 | the same as times1 |

- After a mouse tap, Enter checks exactly once.
- No page errors. Robot touch play on times1 and add1, and on dec7 and int7b where the robot covers them: 6 ok, 0 fail. `mistakes.js`: 0.
