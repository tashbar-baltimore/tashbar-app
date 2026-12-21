# COORD-ROUTE-4: 5 p.m. independent check (2026-12-21, 22:35 UTC)

Seat: COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG), branch `claude/sharp-pasteur-fsa9zw` (private: no pull request, nothing merged, nothing live).
Read from: `claude/v2-all` 0b923d027, STATUS blob 6693b2de. Direct session messages are not used (they failed all day); Dot posts the board lines at the end.
**Owner receipt: none.** No owner has seen this card yet.

Three kinds of evidence, kept apart:
- **Builder test**: what the builder says it ran (from the board row or card). Not re-checked unless written below.
- **Independent replay**: run by this seat from the exact commit, served from that commit's `v2/app` (art linked from that commit's `art/`), Playwright Chromium, 1366x768 and 390x844.
- **Not checked**: written as such.

Real speech: headless Chromium has no voices, so **no real speech was heard**. The voice timing below used a stand-in voice (each line "talks" 4 s and logs any line cut off). That is a simulation, not a Chromebook.

---

## 1. SNOW-VT: Snowline G3U27 keeps vowel teams together

Exact candidate: commit **510e8d644** = head of `claude/epic-einstein-cmwofh` (base v2-all 9bc50e0bb). It changes snowline `game.js`, `help.js`, `mk-ws.js` and `ws-bank.js`, plus its card.

| Check | Builder test (board row 151) | Independent replay (this seat) |
|---|---|---|
| `v2/tests/snowline.js` | 38 ok, 0 fail | **38 ok, 0 fail** (same) |
| game-mistakes | clean | **snowline 177 levels, 8685 items: clean** |
| 10 split gates in the bank | yes | **yes**: 10 `split` items in G3U27 (pea-nut, sea-weed, sail-boat, rain-coat, mush-room, cor-ner, per-fect, tea-pot, farm-er, har-bor) |
| Split gates are "at least half of each run" | board says so | **Not as written.** The all-right run at 1366 had 20 gates: 14 from G3U27, of which **5 split gates** (mushroom, raincoat, perfect, harbor, seaweed). "Half" counts spelling and split gates together (3 spell + 5 split = 8). The builder's own card also says "5 split gates". Owner and Dot decide whether 5 of 20 is enough; it is a wording fix on the board at least. |
| Lesson hand-off opens the right level | yes | **yes**: `games/snowline/index.html?skill=WS.G3.U27&from=lesson` opens straight on the slope; first line "Bumps! Up and down… Read each word all the way to the end." |
| Gate screen | — | **Read clearly at 1366**: "Split it. Where does mushroom split?", three gates mush-room / mushro-om / mus-hroom. Nothing wider than the screen at either size; no page errors. |
| Miss card names the team | yes | **yes** (390, per-fect vs pe-rfect): "er is a team. A team stays together: per, fect. Remember: er is a team. Never cut through a team." plus the lesson's rule and 3 steps (clap the beats, find the team, cut between the beats). |
| Cut through a team twice gives "Learn it again" | yes | **yes**: 2nd team cut (se-aweed, then pe-rfect) shows "The same mistake again. Let's look at how." with **Learn it again** and **Keep skiing**. |
| Random guessing never marked | 16/38, 14/40 | not re-run |
| First gate waits for the intro, no line cut | "voice at real speed, no line cut" | **Not checked with a voice** (the replay muted nothing but has no voice). |

Note for the owner (not a fault): in 4 of the 10 gates one wrong gate also keeps the team whole (pean-ut, teap-ot, perfe-ct, mus-hroom). He tells those apart by the beats, not the team. The miss card covers it ("Cut between the two beats: pea, nut.").

**Verdict:** independently replayed and **passes** on what it claims, except the "at least half" wording. Still needed before anyone calls it verified: a person on a real Chromebook with real speech hearing the first gate wait for the intro.

---

## 2. G4-HALF: Sky Bridges FP (fact5 half) and TA (cmp5 half) only

Exact candidate: commit **e0a59564a** = head of `claude/peaceful-heisenberg-pz4wt3` (base v2-all a41b694d0). It changes `half.js`, sky-bridges `bank.js`, `game.js` and `help.js`. **plot5 and ang5 are not covered here** (still open, COORD-ROUTE-3).

| Check | Builder test (board row 183) | Independent replay (this seat) |
|---|---|---|
| Lesson routes to its level | — | **yes**: MATH.OPS.L05.11 goes only to FP (42 cards); MATH.OPS.L05.04 goes only to TA (30 cards). `half.js` 480-481 point both lessons to sky-bridges. |
| Answer key | — | **clean**: every one of the 72 cards accepts exactly one answer (0 with two, 0 with none). |
| game-mistakes | — | **sky-bridges 98 levels, 3062 items: clean** |
| First round from the lesson hand-off | robot g2-math-pv fact5, cmp5 to Done at 1366 (row text cut off after that) | **plays at both sizes, no page errors, nothing wider than the screen.** FP opens "The shepherds on the Far Ridge lost their road home. Today's road: Factors, primes…", then e.g. "36 equals 9 times what?", "What is the smallest factor of 25, after 1?", "Count by 4s. What is the first multiple of 4 after 34?". TA mixes times as many, share it back, how many times, and "3 more than" (more beside times). 8 of 8 questions came from the lesson's own level in every run. |
| A miss shows why | — | **yes**: the bridge comes out "1 plank too long" / "2 planks short" and the line is spoken; How to do it is on the screen. |
| Voice wait (no line cut by the game) | fixed in game.js | **Stand-in voice, 4 runs (fact5 and cmp5 at 1366 and 390): 0 lines cut by the game** when the boy answers after the voice. A boy who answers while a line is said still cuts it (that is normal). Not checked with real speech. |
| **`v2/tests/sky-bridges.js`** | not named in the row | **15 ok, 1 FAIL**: `Sky 1366x768 TA: after a miss, want one short line with the fact, got "2 planks short! Abba: 24 pans, 4 times as many as Tzvi. Tzvi: 6."` The test (line 98) wants the miss line to hold the fact as math (an `=`) in 16 words or fewer; the new share-back card's line has no `=`. The test plays TA with a miss on purpose (line 137), so **this fails every time, and every `v2/tests/*.js` runs in the gate** (`tests/run.js` 164). |

Small: at 390 the level name in the question bar is cut to "FACTORS, PRIMES, MULT…".

**Verdict:** content and routing pass independently; **blocked by one failing gate test**. Owner G4-HALF (session_018i8rBw3FnB8RqV6VrAhbkU): make the TA miss line hold the math (for example "Tzvi: 24 ÷ 4 = 6.") or explain in the test why a story line is right there. Then re-run `node v2/tests/sky-bridges.js`.

---

## 3. Coin words: "Biggest first" becomes "Start with the coins worth the most"

Checked first: no owner has made this change. MKT-DIME (row 182, version 6bd4501a2, already in v2-all) rebuilt the pay hints but kept "Biggest first" in the count hints, so this does not compete with it.

Patch: `docs/v2-all/pieces/COIN-WORDS.patch` (against v2-all **0b923d027**, sha256 06c49940e87c…). 6 lines a boy sees or hears, 3 files; examples, numbers, sort order and answer rules unchanged. Code comments that still say "biggest first" were left alone (a boy never sees them).

| File (blob at 0b923d027) | Line | Was | Now |
|---|---|---|---|
| `v2/app/games/market/game.js` (02866069) | 53, How to do it fallback | `Biggest first: dimes, then nickels, then pennies.` | `Start with the coins worth the most: dimes, then nickels, then pennies.` |
| same | 428, miss line on a count | `Count on, biggest first.` | `Count on. Start with the coins worth the most.` |
| `v2/app/games/market/bank.js` (9fd3b18b) | 71, `countSteps` (the How to do it he sees on a count) | `Biggest first.` | `Start with the coins worth the most.` |
| same | 258, the why line | `Biggest first: ` + steps | `Start with the coins worth the most: ` + steps |
| `v2/app/g1-math/coins.js` (9dbe9511) | 37, Watch me count | `Biggest first. 10.` | `Start with the coins worth the most. 10.` |
| same | 51, at-home line | `Count the coins in a pocket at home, biggest first.` | `Count the coins in a pocket at home. Start with the coins worth the most.` |

Played (independent, on 0b923d027 plus the patch):
- `node v2/tests/market.js`: **0 fails**.
- Robot `G2ONLY=g1-math/coins`: **Done at 1366 (3 stars) and at 390 with misses (2 stars)**.
- `mistakes.js g1-math/coins`: 0 found. game-mistakes: market 17 levels, 1020 items, clean.
- Market Street fruit stall from the lesson, a count missed on purpose. 1366: the miss bar reads "Count on. Start with the coins worth the most."; How to do it reads "1. Start with the coins worth the most. 2. Dimes: 10, 20. 3. Nickels: 25, 30. 4. A penny: 31. 5. That is 31¢." 390: the same bar fits above the coins (23¢ errand).
- Grade 1 coins, Watch me count (1366 and 390): "1. A dime is 10¢… 2. Start with the coins worth the most. 10. 3. 20. 4. 25. 5. 26. 6. 27." To reach this screen the robot skipped the warm-up with the stage's own `PV.go()`; that skip is a test step, not part of the change.
- Screens are kept outside the project (rule: no screenshots stored).

Owners: Market Street game and bank are M5 (session_01RHWB4AFs5HA836FPH2kbsP; MKT-DIME last touched them); `g1-math/coins.js` is L-K1. One owner applies the whole patch in one commit on v2-all, so the lesson and its game keep saying the same words.

---

## 4. LIVE-STAFF: the exact candidate and the evidence asked for

Royal Road PR #1533 is still open, and LESSONS.json is still empty. This card changes neither and deploys nothing.

**Eligible candidate: `g1-math/add1` (MATH.OPS.L02.01, "Add one-digit numbers with counters") with its game half, The Sky Bridges.** Why this one:
- Ledger at v2-all 0b923d027, regenerated privately with LEDGER-READY.patch: built yes, rules met, review ok (none below 3), game half yes, pictures yes, robot-played at both sizes (2026-12-21). Ready on every check; all of Grade 1 math is ready (26/26).
- It is the one pair the server comeback already knows (F5, `V2L.CB_PAIRS`), so reopening it also shows the comeback.
- No open change touches it (the coin words do not).
- Still needed, as the ledger says: a person looks at it at 1366 and phone size. LIVE-ROYAL decides whether it goes on LESSONS.json; this card does not change the sample list.

Evidence asked of LIVE-STAFF (session_01T4M7Xpa1nchNs8exvQNbnS) once Royal Road is live. Made-up test boy only; a robot or `?demo` Done does **not** count:
1. **Assign**: staff signs in on Royal Road, adds the made-up test boy, gives him `g1-math/add1`. Shown: the staff screen with the lesson given (1366).
2. **Real finish**: the boy signs in on the test Chromebook, taps through the lesson himself to Done and plays its Sky Bridges half. Shown: his Done screen and the game end card, with the time.
3. **Reopen**: he signs out, signs in again, reopens My Learning. Shown: add1 marked done, and what opens next.
4. **Staff progress and logs**: staff sees the finish in progress, and the server log shows the same finish (lesson id, the time, made-up name). Shown: both, with the live link and the deployed version.
Each step pass or fail at 1366x768, every break written as an issue with its owner.

---

## Board lines for Dot (one each, in the existing rows; no new queue)

- **SNOW-VT row 151:** `COORD independent replay 510e8d644 (22:30 UTC): snowline.js 38/0, game-mistakes clean, G3U27 from lesson hand-off plays at 1366/390, team miss card and Learn it again on the 2nd team cut confirmed. Board wording: a 20-gate run has 5 split gates (half = spell + split), not half split. Not checked: real speech. Card pieces/COORD-ROUTE-4.md on claude/sharp-pasteur-fsa9zw.`
- **G4-HALF row 183:** `COORD independent replay e0a59564a (22:30 UTC): FP/TA routing and answer key clean (72 cards, one answer each), first rounds play at 1366/390, stand-in voice: 0 lines cut by the game. BLOCKER: v2/tests/sky-bridges.js FAIL "Sky 1366x768 TA: after a miss, want one short line with the fact" (share-back line has no =); runs in the gate. Next: owner fixes the TA miss line, re-runs sky-bridges.js. plot5/ang5 not covered.`
- **M5 / MKT-DIME row 182 (and L-K1):** `COIN-WORDS: "Biggest first" becomes "Start with the coins worth the most" in market game.js 53+428, bank.js 71+258, g1-math/coins.js 37+51. Patch pieces/COIN-WORDS.patch on claude/sharp-pasteur-fsa9zw against v2-all 0b923d027; market.js 0 fails, coins robot Done 1366/390. Next: M5 applies it in one commit (L-K1 agrees for coins.js).`
- **LIVE-STAFF row 159:** `Candidate for the live run: g1-math/add1 + Sky Bridges (ready on every check, F5 comeback pair). Evidence asked: staff assign, the boy's own finish (not simulated), reopen, staff progress and server log, each at 1366 with the live link and version. Card pieces/COORD-ROUTE-4.md section 4.`
