# COORD routing 2: Dot QA handoff (2026-12-21, about 16:20 UTC)

From Dot (independent QA), routed by COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG). It went to the current owners; no lane was reclaimed and no worker started. COORD can only push its private branch, so **Dot posts the two board lines below**; this card is the durable copy.
Checked against `claude/v2-all` **00fe99a3a** (15:48 UTC) with narrow API reads only (no fetch).

**Delivery:**
- To L-23 (session_019CjfB7V7iMvuKUk3MgxuAE), about 16:15 UTC: **failed** ("not found"), not retried.
- To WS3 (session_01MRZDZMAPpXnwDoENcex7qi): failed earlier at 14:10, not retried.
- **Neither owner has received this.** It reaches them only through the board line or this card.

## 1. L-23 (ACTIVE, checked in 16:05): g2-math/fact1, Add to 20
- **File:** `v2/app/g2-math/fact1.js`, blob **e0290e258** (confirmed at 00fe99a3a). L-23 placed the redone two-bridge scene at 14:08.
- **Meir played the exact lesson and found:** plank clicks with no purpose, cramped numbers, instructions not right for the age, and narration cut off by the next instruction. The audio cut-off is Meir's report; no one has heard it independently.
- **Dot's preview at 1363 wide:**
  - Watch Me shows 8 + 5 with thin planks almost touching and four lines of text. There is no visible group of 5 with the 3 left over.
  - Together (9 + 7): one cart tap fills the top row and only says "9 and 1 more". The reason and the remainder are unclear.
- **Fix inside the existing lesson.** Keep its working structure, its art and the fresh transfer question.
  1. **Watch Me:** 8 plus a real group of 5. Visibly move 2 of the 5 to fill the top row, keep the other 3 in view, and space the labels 8 + 5 → 10 + 3 → 13.
  2. **Together:** he chooses or moves what fills 10, then works with what is left. No tapping the cart N times to reveal planks.
  3. One short direction at a time, plain for Grade 2. The same key content stays visible with the sound muted.
  4. Narration finishes before the next automatic cue, with a replay button and an intentional skip.
  5. **Game entry:** `games/half.js` line 127 sends fact1 to Sky Bridges `lv: 'C1,A2,A4,A3,A1,A5,A6'`. C1 is "Count on and back" (`bank.js` 107), and the exact preview opens with 8 − 3.
     - The first question and level should practise today's make-ten addition (A-level first). Keep the later mixed subtraction if it is meant.
     - Its half.js `does` line says "add facts to 20, **the fast way**", a W1 grown-up word.
- **Done when:**
  - before and after student screens at 1366 and 390;
  - a real audio check (if possible);
  - mistakes.js shows 0 for fact1, and the robot reaches Done at both sizes;
  - a fresh reviewer, not the builder, looks;
  - the commit and the board line are recorded.
- **Board line for Dot (L-23 row or POOL):**
  > P9 g2-math/fact1 (Meir's play, Dot QA): Watch Me shows a real 5 split 2 + 3 to fill 10 (labels 8 + 5 → 10 + 3 → 13 spaced); Together he moves what fills 10, then the rest; one short direction at a time, readable muted; narration not cut off (replay, skip); Sky Bridges entry starts on make-ten addition, not C1 8 − 3. Owner L-23. Card `pieces/COORD-ROUTE-2.md`.

## 2. WS3: both art orders delivered, ready to place (honour the current claim)
- **Delivered:** all 28 backgrounds `ws3-u01` … `ws3-u28` (WS3-1) and the 8 transparent `ws3-g-*` pieces (WS3-2). Dot verified them in the original mail threads and the existing Art Inbox, by filename, bytes, hash and parent folder. Nothing is to be reordered.
- **Already in the library:** scenes **1-12**, added to `art/` at 15:19 UTC by an art-intake session (session_01JPKZXFxD9HeENJjxthcf2T), not by WS3.
- **Not yet in the library:** scenes 13-28 and the 8 pieces.
- **Not placed in any lesson:** the WS3 row still says "waiting for art … 06:19". Its handoff was last changed at 11:27, and its check-ins have stopped.
- **Ready-to-place handoff** (WS3 handoff "exact next step" 1 and 2, now for all 28):
  1. Add scenes 13-28 and the `ws3-g-*` pieces to `art/` with catalog rows. Check each against its line in `docs/art-orders/WS3.md`, and use what is already in `art/` for 1-12.
  2. Check `at`/`places` in `docs/v2-all/pieces/ws3-units/mk.py` against each picture's clear middle, then emit g3-words/ws1-ws28.
  3. Add Snowline levels `WS.G3.U01`-`U28`: WS7's maker, or WS3's `mk-ws.js`, already answer-key read. Wire each unit to its own level.
  4. Test that exact pair at 1366 and 390. mistakes.js shows 0, and a fresh reviewer looks.
- **"Placed" only with evidence:** the exact student preview, the commit, and its matching Snowline pair. Stand-ins are never final.
- **Board line for Dot (WS3 row):**
  > 2026-12-21 16:20 (Dot QA): WS3-1 all 28 scenes and WS3-2 all 8 pieces DELIVERED (Art Inbox and mail, verified by hash); scenes 1-12 already in `art/` (15:19); not placed in any lesson yet. Next: art 13-28 + pieces, emit ws1-ws28, Snowline levels WS.G3.U01-U28, test each pair at 1366/390. Claim stays WS3; open under the two-hour rule (quiet since 11:27). Card `pieces/COORD-ROUTE-2.md`.

## Superseded by work on the shared branch (no action)
- COORD's `P3P4-ANSWER-PATTERNS.patch` is **superseded. Do not apply it.**
  - L-45 and C-GEO fixed P3 and P4 on `claude/v2-all` themselves: g3 at 13:53, g4 at 13:49 and 13:57 (pv5a who-cards fit a phone), and the fresh review at 14:09 found 0 wrong.
  - L-68 rebuilt prop7 at 14:01.
- `LEDGER-READY.patch` still applies to P1: it adds the "Ready (every check)" column and makes Grade 2 math plays count. LEDGER's row is still the old 536; P1 is still open.

## Timing evidence (clone versus setup/testing), recorded, holds nothing
| Step | Time |
|---|---|
| First full fetch of the repository (2.6 GB) | about 8 min (timed out at 2 min in the foreground, finished in the background) |
| Later delta fetches | 13 s, then 3 s |
| Board and file status by GitHub API (this handoff) | a few seconds per read, no fetch |
| `mistakes.js` on one grade / all math | about 2 s / under 10 s |
| `ledger.js` | about 2 s |
| `tests/lib/v2loop.js` (server, 35 checks) | a few seconds |
| Robot play `v2/tests/g2-math-pv.js`, 12 lessons × 2 sizes | about 10 min |
| Robot play, 2 lessons × 2 sizes | about 4 min |
| Playwright comeback and reteach run, both sizes | about 2-3 min |

The clone is the one slow step. Everything after it takes minutes.
