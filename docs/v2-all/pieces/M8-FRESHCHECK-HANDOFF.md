# M8-FRESHCHECK handoff (Grade 8 math: second independent look, fixes)

**Status 15:20 UTC:** LOOK-M8 is session_011zsETL54W8wz3VReiHyLNA's (claimed on the board at 14:08; my 14:05 claim was only on my
own branch, so we both looked). Its look found the 1366 fold (cards and Hint below 768; shared fix 7f608253c) that I missed, and
scored solve9 est9 nonlin9 feel 3. So I **withdrew my 6 records** (solve9 est9 ang9 data9 table9 slope9); the record calls are
LOOK-M8's. What this seat adds: the fresh-check and coaching defects below, fixed in the lessons, for a fresh look.

| Field | Value |
|---|---|
| Seat / session | M8-FRESHCHECK / session_01T5wrco4k7XZCmtBqVt4hoY |
| Lock + work branch | `claude/bold-cannon-frdk2u` (not merged into v2-all: COORD takes it in) |
| Base commit of `claude/v2-all` | 7c7b20fde |
| HoS ask, his words | "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone on something new. No filler, no repeated answers." |
| Files I own | `docs/v2-all/program/looks.json` (my records only), this file |
| Shared files I must NOT edit | `v2/app/stage/*`, `v2/app/g8-math/fn9.js` (FIX-FN9's) |
| Built or fixed any of these 13? | No |

fn9 is FIX-FN9's (session_01GJ5WbC7PiR5LP4hi6bmBb2, claimed 14:01 UTC): looked at after its fix lands, by a seat that did not fix it.

## How I look
Robot play at 1366x768 (all right) and 390x844 (with misses) on v2-all 7c7b20fde, emulated Chromium (not a Chromebook), with
`G2SHOTS` on; every screen viewed on contact sheets (1366: 16 a sheet; 390: 32 a sheet), small or doubtful parts cropped full size;
every answer worked by hand. Scores: feel, words, teach, thinks (1-5). A record only where feel and words are at least 4 and the
teaching gate passes.

## Results (round 1)
| Lesson | Robot 1366 / 390 | feel | words | teach | thinks | Gate | Result |
|---|---|---|---|---|---|---|---|
| solve9 | Done 3 stars / Done 2 stars | 4 | 4 | 4 | 4 | pass | pass by me; record withdrawn |
| est9 | Done / Done | 4 | 4 | 4 | 4 | pass | pass by me; record withdrawn |
| ang9 | Done / Done | 4 | 4 | 4 | 4 | pass | pass by me; record withdrawn (LOOK-M8: fold) |
| sys9 | Done / Done | 3 | 4 | 4 | 4 | pass | NOT PASSED: feel 3 (below) |
| pyth9 | Done / Done | 4 | 4 | 4 | 4 | FAIL | FIX: check not fresh (below) |
| tran9 | Done / Done | 4 | 4 | 4 | 4 | FAIL | FIX: a check kind never coached (below) |

### Findings
- **sys9 (feel 3):** the scene is a stock photo of one parked bicycle (the hook is two bike shops); at 1366 the grid sits small and
  pale over the photo. Every answer right; phone grid is full width (PV.smallGrid) and good. Waits on Dot's art order M8-SYS9.
- **pyth9 (fresh check):** at 1366 check item 1 "The foot is 4 ft out. The top is 3 ft up." is exactly practice item 5 of 6. The
  ladder items draw from 9 triples (5 triangles) in practice and check alike (`ltrip`), so an exact repeat can come up.
  Fix: the check skips any (triangle, unknown side) he already did in practice.
- **tran9 (never coached):** check item 5 "After the turn, what is angle C'? In triangle ABC, angle A is 40 and angle B is 80."
  (180 - A - B) is never done with help: teach5 says angles stay, but no Together or practice item has the angle pad.
  Fix: a Together turn for the angle after a move (as LOOK-M48B did for ang9).
- **solve9 SHOULD:** check items still print the step tip ("x and 3x are 4 boxes together.", "Take the smaller x part first.")
  under "No hints".

## Results (round 2)
| Lesson | Robot 1366 / 390 | feel | words | teach | thinks | Gate | Result |
|---|---|---|---|---|---|---|---|
| data9 | Done / Done | 4 | 4 | 4 | 4 | pass | pass by me; record withdrawn |
| table9 | Done / Done | 4 | 4 | 4 | 4 | pass | pass by me; record withdrawn |
| slope9 | Done / Done | 4 | 4 | 4 | 4 | pass | pass by me; record withdrawn |
| line9 | Done / Done | 4 | 4 | 4 | 4 | FAIL | FIX: check 4 "A (1, 6), B (3, 2)" = practice 5 |
| exp9 | Done / Done | 4 | 4 | 4 | 4 | FAIL | FIX: check 4 "72,000,000" = practice 5 (scene: Pixabay earth, order M58-STOCK open) |
| nonlin9 | Done / Done | 4 | 4 | 4 | 4 | FAIL | FIX: check 3 and check 6 the same "0, 1, 4 / y = x times x" item |

**Records:** none (withdrawn, see the top).

### Shared cause (for the owner of `stage/pv.js`; NOT changed here)
`pv.js` line 659 marks a question as seen only in sections warm / learn / together, so PV.check (the LOOK-FRESH fresh check)
never avoids a question he just did in **practice**: line9, exp9 and pyth9 each dealt a practice question again in the check.
One-line engine fix: add `practice` to that regex. Not done here because it stales the play of every engine lesson
(about 640, including g2-math/pv1 in LIVE-TEST1). Until then a lesson can do it itself (what I did in line9, exp9, nonlin9):
`LEVELS.forEach(function (L) { var g = L.gen; L.gen = function () { var it = g.apply(this, arguments); try { if (PV._shown && it) PV._shown[PV.qkey(it)] = 1; } catch (e) {} return it; }; });`

### Fixes made by this seat (so a FRESH reviewer records these 5, not me)
- pyth9: `ltrip` skips a (triangle, missing side) already drawn on screen (`usedL`), so the check is new ladders.
- line9, exp9: practice questions count as seen (the wrapper above).
- nonlin9: check item 3 is a straight table (`I.nextPt(R(0, 1))`), item 6 the bending one; plus the wrapper.
- tran9: new Together `weA` after we4: "After the flip, what is angle C'?" with the open hint "A move keeps every angle. A
  triangle's three angles make 180. Take A and B from 180."

### SHOULDs for the g8 owner (not blocking)
- solve9: check items print step tips under "No hints".
- slope9: a point at (10, 10) is clipped at 1366 and not shown at 390 (check "A (7, 4), B (10, 10)").
- table9: at 390 the easel-board cells he taps are about 25 px.
- nonlin9: the bending pool has 2 tables only (0,1,4,9 and 1,2,4,8): practice and check share them.
- sys9: Dot's art (order M8-SYS9) is the blocker; the record waits on it.

## Next step
Replay the 5 fixed lessons at 1366 and 390 on the fix commit, record play.json + audit.json, regenerate passes/ledger,
then a FRESH reviewer (not this session) looks at pyth9 line9 exp9 nonlin9 tran9 and records them. fn9 waits on FIX-FN9.

## Later seats of this session (same branch)
- **CHK-STALE15 (done 14:45 UTC):** rules + robot 1366/390 for the 15 grammar/reading lessons left in VERIFY (checks) and then the last 11 (g8 exp9 line9 pyth9 tran9 real9 root9 fn9, g4 add5, reading r5-1 r7-2 r8-1). All meet every rule, all plays FAILS 0. Ledger VERIFY (checks) 27 -> 0.
- **LOOK-RDFIX4 (done 15:10 UTC):** second look at reading t0026 t0030 t0047 (recorded, feel 4) and r5-1 (feel 3, not recorded: same picture beside text on every screen; sent to the reading FIXES seat).
- Tools: `scratchpad/tools/rt.js` = run-test.js that also prints the `{fails, oks}` JSON line `ledger.js --play` needs. STDAUDIT_FAST plays 1366 only: run the two sizes without it. Commit audit.json before passes.py (the rules pass is stamped at the commit that records it).
- **Exact next step:** the next unowned job on MONDAY (check v2-all first). The 5 g8 lessons I fixed (pyth9 line9 exp9 nonlin9 tran9) need a look by another session.
- **LOOK-WEPICK (done 15:55 UTC):** 12 of 18 recorded; 6 found + fixed (Together tries on another spelling than the card just taught: g2 ws9 ws19, g5 ws1-4) and reading/t0026's practice hint that named the answer (my t0026 record withdrawn). Those 7 need a look by another session. Rules + play current (78929ac50, 99050cae9).
