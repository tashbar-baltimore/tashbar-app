# Candidate 8 (lane A): cold-play fixes on top of exact candidate 7

**Branch:** `claude/kriyah-2-royal-c8` (isolated; candidate 7 `0b6cfd93e` and stable 6 `81e0ca5e3` are untouched).
**Tested tree:** `351caf267` = candidate 7 + three A commits (`535380f7e`, `5d20ec91a`, `351caf267`). Only A's files change: `journey.js`, `royal.css`, `tests/road-guard.js`. B and C files are byte-identical to candidate 7. No release, no device test yet, made-up readers only, nothing recorded.

## How the issues were found
- **My own cold look:** every screen of a first chapter at 1366 and 390, as a grown-up who has never seen it and as a 5-year-old.
- **The fresh reviewer of the Friday package:** an agent that did not build it played all three journeys cold.
- **A second fresh reviewer for candidate 8:** it reviewed the code diff and played candidates 7 and 8 side by side at 1366x768, 1366x657 (a real Chromebook window) and 390x844.

## What changed for the boy and the grown-up
| Issue in candidate 7 | Candidate 8 |
|---|---|
| The road's first line ("Read each sign out loud...") ran under the scroll's rods on the Chromebook, and under the goal bar on the phone | It sits below the scroll on a dark band, readable at both sizes |
| Shmuli was small (136 px) and far from the sign, so the reward for a read was hard to see | On the road he is 215 px on the Chromebook and 184 px on the phone; each Right visibly walks him to the gate |
| A road of 10 signs (or 8 words) wraps the footsteps onto two rows, and the scroll slid under them | Only then the scroll moves down and is a little smaller; a usual road keeps candidate 7's full sign (414 px scroll, 119 px letter at 1366x768) |
| For grown-ups opened scrolled to its bottom, onto a raw table and a wall of text | It opens at its top: name, today's count, this level's goal; "Where he is" (lane B's precision view) and "Every skill" are folded |
| Placement said "Good. Read the next sign." even after a Not yet | "Read the next sign." |

## Fresh review (candidate 8)
- **First pass:** better than candidate 7 and nothing broken. Road "feel" score: candidate 7 3/5, candidate 8 4/5. It made one SHOULD and one wording point:
  - SHOULD: the sign was 15-19% smaller on every Chromebook road.
  - Wording: the panel said "below" while that part is folded.
  - Both are fixed in `351caf267`.
- **Re-check on `351caf267`:** both fixes confirmed.
  - The usual and 4-sign roads equal candidate 7 to the pixel at 768 and 657.
  - The 10-sign road clears the bar (bar ends 116, scroll starts 117).
  - Resizing during a road keeps Shmuli's place.
  - No scoring code touched.
- **Noted, same in candidate 7, not changed:**
  - At 800x700 the goal bar stacks its footsteps in one tall column.
  - Tab can leave the open panel. Scoring is still blocked.

## Tests on `351caf267`
Full exact suite on `351caf267` (run c8t3), every line exit 0:

```
tree 351caf267 dirty=0
bundle bundle: 12 2.0 files, 1 engine snapshot (103 lessons), 71 pictures (7. fp=7ac85cfdbfef2651
royalsrc exit=0 ok=198 | all ok
royalbun exit=0 ok=198 | all ok
flightlook exit=0 ok=204 | C-look: all ok
run-check exit=0 ok=50 | all ok
check-flight-combined exit=0 ok=220 | C-flight: all ok
flight-offline-regress exit=0 ok=28 | all ok
play-royal-flight exit=0 ok=34 | all ok
flight-lands exit=0 ok=67 | all ok
kids-noam exit=0 ok=8 | all ok
kids-eli exit=0 ok=5 | all ok
kids-moshe exit=0 ok=11 | all ok
kids-dovi exit=0 ok=3 | all ok
kidsbun-noam exit=0 ok=8 | all ok
kidsbun-moshe exit=0 ok=11 | all ok
learning.test exit=0 ok=66 | ALL PASS
academic.test exit=0 ok=47 | ALL PASS
journey-check exit=0 ok=26 | all ok
new-reader-flow exit=0 ok=34 | all ok
returning-flow exit=0 ok=28 | all ok
academic-flow exit=0 ok=101 | all ok
precision.test exit=0 ok=55 | ALL PASS
run-precision exit=0 ok=20 | ALL OK
road-guard exit=0 ok=39 | ALL OK
road-guard-bun exit=0 ok=39 | ALL OK
privacy exit=0 ok=52 | all ok
audit-plan exit=0 ok=2 | all ok
audit-ari exit=0 ok=99 | all ok
audit-shmuel exit=0 ok=58 | all ok
audit-eli exit=0 ok=48 | all ok
audit-avi exit=0 ok=82 | all ok
auditbun-avi exit=0 ok=82 | all ok
DONE
```
 `road-guard.js` adds checks at 1366 and 390:
- the first line is clear of the scroll
- the scroll is clear of a two-row goal bar
- a 4-sign road keeps candidate 7's scroll size
- Shmuli's height
- the panel opens at its top with this level's goal

## Left for others
- **Lane B:**
  - The precision view lists letters not yet taught under "no evidence yet".
  - The panel shows several totals that differ (with help, alone, skill map).
- **Not yet done:** the A device checklist (`docs/kriah/royal/A-C7-DEVICE-QA.md`) on a real Chromebook.

## Round 2: lane B's audit items for A (board c42a91130, `AUDIT-103.md` on `claude/kriyah-2-learning` 973ace702)
Commits `08619b4ab` and `fcde61d2f`; candidate 7 and stable 6 untouched.

| Item | Before (candidate 7) | Now |
|---|---|---|
| MUST-A1 look-alike letters only tapped | stage 11 read בּ כּ ג; 12 read ו; 18 read none | every tapped letter is read aloud alone: 11 `בּ כּ ג נ` / `ט נ מ ג`; 12 `ו ז ן ס` / `ם ס ן ז`; 18 `ד ר ה ח` / `תּ ע צ`; 5 `ו ז א בּ` / `ג בּ א ז` |
| MUST-A2 Meet Sheva, no read-together | none | `לְבָנָה` read together, then the row alone |
| SHOULD-A3 stage 98 lamp, 12 words | longest line | shortest line, 7 words (the pasuk he just read with the grown-up in two halves, now read whole by himself) |
| SHOULD-A6 stages 78, 81 no read-together | none | the first row is read together |
| A4 (stage 45 lamp made-up), A5 (repair restates the rule) | | not done yet |

- **What the plans show:** the plans of all 103 stages were compared with candidate 7. They differ only on stages 5, 11, 12, 18, 45, 78, 81 and 98. The nekudah look-alike days (23-26, 35, 42) are unchanged.
- **Fresh review of `08619b4ab`:** the new rows also ran on the nekudah look-alike days, which gave rows like `יַ יָ יַ` with Hebrew in the grown-up's line. Fixed in `fcde61d2f`: only letter look-alikes get the rows. The reviewer's other notes:
  - **Weak check:** fixed. road-guard now checks every look-alike day, any repeated item in a row, Hebrew in the grown-up's line, and that stage 45 is read together first. The check fails on `08619b4ab` and on candidate 7.
  - **Stage 98's lamp repeats the read-together line:** kept on purpose (see the table).

### Tests on `fcde61d2f` (all exit 0; bundle fp 9bc71057a75bbe0d)
- **play-royal:** source 198, bundle 198
- **Lane C:** flight-look 204, run-check 50, check-flight-combined 220, offline-regress 28, play-royal-flight 34, flight-lands 67
- **Kids:** noam 8, eli 5, moshe 11, dovi 3; bundle noam 8, moshe 11
- **Lane B:** learning 66, academic 47, journey-check 26, new-reader 34, returning 28, academic-flow 101, precision.test 55, run-precision 20
- **road-guard:** source 47, bundle 47 (8 new plan checks)
- **Privacy:** 52
- **Audit:** plan 2, ari 99, shmuel 58, eli 48, avi 82, avi on the bundle 82
- **Re-run:** the long suite hit its one-hour limit during audit-avi, and academic-flow wrote no summary line. Those three were re-run alone on the same tree and passed (101 / 82 / 82).
