# COORD-ROUTE-5: four routed fixes (2026-12-22, 04:30-05:10 UTC)

Seat COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG), private branch `claude/sharp-pasteur-fsa9zw`. Read from `claude/v2-all` **b6ad8fa45** (04:25 UTC). The shared tracker is `MONDAY.md` + LEDGER "MONDAY" (seat MON, session_01BjtXCSiPiWEN8HuEZUV5Aw). **COORD-SPRINT-1's counts and batches are superseded by it: do not use them for owners.** No board, seat or claim is changed here. Direct messages are not used; Dot posts the lines below. **Owner receipt: none yet for all four.**

## 1. audit.py: one short level when the same-skill game is really ready (owner: MON, who runs passes/audit/ledger; J1's seat is from 12-18)

State at b6ad8fa45 (`audit.py` blob 525ba664, unchanged since 622fad064): lines 83-84 lower the count to 5 when `a.get('game')`, but line 99 still needs `len(lv) >= 3`.
- `ws-unit.js` (blob eebae62e) 286-289 gives one meaningful try of 6 only when `SHORT()` is true, that is, when the page's Snowline level is in HALF.map and ready (320-321 `LEAN`). That follows TEACH-PRACTICE-DEEPEN 1/1b.
- So every lean Word Study lesson fails a 3-level aim that the rule does not state. Last night's run: g3-words 28, g7-words 5, g8-words 12.

Ask (no artificial 3 x 2 screens):
- The robot run records the stage's own answer to "is the game level ready" (`PV.half()` with `ready`, the same test `SHORT()` uses) as `gameReady` in the STDAUDIT output.
- Line 99 accepts **one** level of 5-6 questions **only if `gameReady`**. Everything else keeps `len(lv) >= 3`.
- No other gate changes: the unaided check, the review, the routing and the teaching rules stay.
- **Positive regression:** g3-words/ws1 (Snowline level ready) passes the ladder rule with 6 in 1.
- **Negative regressions:**
  - the same page with its HALF entry removed fails;
  - a lesson with no game and 6 in 1 still fails;
  - a gamed lesson with 3 questions in 1 level fails.
- Then re-run `passes.py`, `mk.py`, `ledger.js` and post the re-count.

## 2. ws-unit.js Watch me cuts off its own lines (owner: the WS maker seat; WS1 is quiet since 12-21 05:06, last editor the WS3 session 018i8rBvbTFErWYRpi4WkiFq; MON assigns)

At eebae62e, `watch()` (325-337) steps on fixed timers: `setTimeout(step, 700)` and then `setTimeout(step, 1500)`. Each step calls `STAGE.speak`, which cancels the line still being said. This affects every Word Study unit on the engine.

Patch: `pieces/WS-WATCH-WAIT.patch` against b6ad8fa45, sha256 fb8079b926fb. It changes one file, `v2/app/g2-words/ws-unit.js`: 5 lines in, 1 out.
- Before: `k++; setTimeout(step, 1500); };` / `setTimeout(step, 700);`
- After: `k++; said(step, 1500); };` / `said(step, 700);`
- `said(fn, min)` waits at least `min` ms, then until the voice stops, at most 12 s. So a muted page or a page with no voice never stalls, and the old pace stays the minimum.
- Captions stay on screen (the `#dmo` list), and the 🔊 replay is unchanged.
- **For the owner:** add an explicit Skip during the Watch me. There is none today, before or after this patch.

Test (stand-in voice: each line "talks" max(2.5 s, 0.4 s a word); headless has no real voices), counting lines cut while being said:

| Page | Before | After |
|---|---|---|
| g3-words/ws1 Watch me | 4 of 4 lines cut (1.0-2.0 s early: "f, r: two sounds at the start.") | 0 |
| g8-words/ws1 | 3 of 3 cut ("A tenant holds a home he rents.") | 0 |
| g2-words/ws1 | — | 0 of 4 |
| g5-words/ws1 (6 lines) | — | 0 of 6 |

- Robot `G2ONLY=g2-words/ws1,g3-words/ws1,g8-words/ws1` with the patch: 6 ok, 0 fail (Done at 1366 and 390).
- `mistakes.js` on g3/g8 ws1: 0.
- **Not verified: real Chromebook speech.**
- Separate, already red on b6ad8fa45 without this patch: `v2/tests/snowline.js` FAIL "ws-bank.js was not current with the Word Study units". S1-FIX edited Word Study units 04:04-04:23 (62d890c9a, 600ff4aa4, 135c70f85) without remaking the bank. Owner S1-FIX: run `node v2/app/games/snowline/mk-ws.js` and commit.

## 3. k-read/r11 (owner: WSK-GAME session_01BjtXCR1YH1d1PoWju9GkT2, K reading now)

- Last night at 1aa50f4a8: "no new question at check (1366px)", one run.
- At **b6ad8fa45: 3 of 3 runs reach Done at 1366 (3 stars) and at 390 with misses (2 stars)**.
- r11's own files are unchanged since ece2c3072 (12-21 04:08); `stage/pv.js` and k-read files changed in between.
- Ask WSK-GAME to record the pass on b6ad8fa45, with no extra screen. The open "teach (I do) 1 screen, aim 2+" on k-read is a judgement for the owner: if the one Watch me truly teaches, write why; don't add a screen to meet a count.

## 4. Add to 20 → L-23 (session_019CjfB7V7iMvuKUk3MgxuAE, owner of fact1 and batch M2-VERIFY)

- Current fact1 checked at b6ad8fa45: one line changed since the proof was built. CORE-SKY's dac1f3fd5 makes its game add-only (`lv: A1,A2,A4,A3,A5,A6`).
- Its teach1 (`PV.sceneDemo`, 8 + 5, timers), we1 and the check's make-ten item are unchanged.
- **Handoff, not a new lesson or engine:** in `g2-math/fact1.js`, replace teach1, we1 and the make-ten check item with the three screens in `pieces/ADD20-PROOF/add20p.js` (model 8 + 5 with the 5 split 2 | 3 and voice-paced lines; one guided choice 9 + 6; a fresh problem with no help, whose miss names "10 + all of b"; upright planks by CSS).
- Keep fact1's warm-up, doubles, count-on, check set, reteach and CORE-SKY's game line.
- The proof's evidence is in COORD-SPRINT-1 section 3. It still needs a fresh review and a real-speech listen.

## Not done here

- The reading game art R78-1 and R78-2 is not in `art/CATALOG.md` or `docs/art-orders/QUEUE.md` at b6ad8fa45: not placed, and no record yet. Owner: the reading game seat that ordered it.

## Board lines for Dot

- **MON:** `COORD-ROUTE-5 §1: audit.py 525ba664 line 99 still needs 3 levels when the game is ready (WS lean try is 6 in 1 by design). Ask: gameReady from the stage; one 5-6 level only then; positive + 3 negative regressions; re-count.`
- **WS maker (via MON):** `COORD-ROUTE-5 §2: ws-unit.js watch() timers cut every Watch me line (stand-in voice: 4/4, 3/3); patch pieces/WS-WATCH-WAIT.patch: 0 cut on G2/G3/G5/G8, robot 6/0. Add a Skip; real speech unverified.`
- **S1-FIX:** `snowline.js red on b6ad8fa45: ws-bank.js not remade after the 04:04-04:23 Word Study unit edits.`
- **WSK-GAME:** `k-read/r11 reaches Done 3/3 at both sizes on b6ad8fa45; record the pass; no extra screen.`
- **L-23:** `ADD20 handoff for fact1 (teach1, we1, the make-ten check item), COORD-ROUTE-5 §4.`
