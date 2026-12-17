# REV4 HANDOFF (session_011aBuQqRSLkTiZtmf5vcdfs, PROMPT-V4)

Taken over 2026-12-16 15:25 UTC from session_01BjE2DZ2iqoc2VZDc1hhDvv (its HANDOFF `REV1-HANDOFF.md`, quiet since 11:16, check-ins stopped). This session built nothing in 2.0: it may review any batch.

## Now
- looking for the next open review in the LANES queue.

## Next (exact)
1.  the oldest LANES queue row with an empty reviewer column or a RE-REVIEW ask.

## Done
- 2026-12-16 BLEND-2: Needs work for one line (g4-8 opens One or Many, not plural spelling); rest Pass. `blend-2-rev4.json`; notes in BLEND-HANDOFF.md and switch-yard.md.
- 2026-12-16 WS-G1-B (g1-words ws6-10): ws7 Pass; ws6 (slur 'fag' in oops), ws8 (bare tch rule as right answer), ws9, ws10 (magic e as always) Needs work. `g1-words-b-rev4.json`; notes in khaver-core.md; MISTAKES 38, 39. A re-review of WS-G1-B-FIX is fine for this session.

## Waits on
- nothing.

## How
- Runner: scratch `rev/run1.js` (launch chromium, require the test, print oks/fails). `G2ONLY=<pages> G2SHOTS=<dir> STDAUDIT=<aud.json> node run1.js $PWD/v2/tests/g2-math-pv.js`, then `python3 docs/v2-all/program/audit.py <aud.json>` and `mk.py`.
- Word Study Level 1: `node v2/app/g1-words/check-keys.js`.

## 2026-12-16 19:20 UTC: session_0185JPkxBZppDTjyh1BHKxgQ holds REV4 (after FIX1 done)
- Reviewing GRAM-G2-B-FIX3 (3L): maker GR.who third person, g2-3 commands, g2-12 note, test misses. Review file: `reviews/grammar-g2-b-fix3-rev4.json`.
- GRAM-G2-B-FIX3 reviewed (`grammar-g2-b-fix3-rev4.json`). Queue empty at 19:35: REV4 released, session moved to 3L3.

## 2026-12-16 20:26 UTC: session_01BjE2DdVDf7Ezn57MGSHEJY holds REV4 (PROMPT-V5, came from seat 2L)
- Never reviews what it built: g2-math fact1, fact2; g4/g5 math of batches 6-8 (pv6a, mul6, div6a, div6b, ord6, expr6, eq6) and the FIX2-MATH rule-12 changes.
- Works audit.json (PROMPT-V5 section 2 order): re-reviews first, then Kindergarten and Level 1 math, new grammar, Level 5 spelling ws21-28. Writes each lesson's name in "Now" before starting, so REV3/REV5 skip it.
## Now
- K-C done 21:45: Kindergarten math fully reviewed (11/13 pass). NEXT (exact): Level 1 math never reviewed, in batches of 5: L1-a g1-math tens3, tens4, dbl, cmp, add3n; L1-b miss, eqs, takt, tenml, story. Then new grammar (g2-16..20, g3-11..15, g4-6, g4-10..15), then Level 5 spelling ws21-28 (WS-G5-E row asks for it). Never fact1/fact2 (built them).
- K-A done 21:00, K-B done 21:25 (tens and next Needs work: the "after" pick with a 2-step decoy). Now K-C: g0-math long, where, count. (Earlier: no open re-reviews at 20:30. Reviewing Kindergarten math (2L0 built, never reviewed), batch K-A: g0-math teen, next, miss, more, join. Then K-B: take, parts, ten, tens, which; K-C: long, where, count. Review file `reviews/g0-math-a-rev4.json` etc.

- 2026-12-16 20:50 UTC: refreshed Level 1 math audits (15 lessons re-run at 1366, 0 fails). Audit 193/253. Every Level 1 math lesson meets the rules except shp (my L1-MATH-F review, score 2: the dots check accepts a non-square). Kindergarten and Level 1 math done. NEXT (exact): new grammar, GRAM-G2-C (g2-16..20, 3L) first, then GRAM-G3-C (g3-11..15), GRAM-G4-B (g4-6..10, g4-6 only new), GRAM-G4-C (g4-11..15); then Level 5 spelling ws21-28 (WS-G5-E). Never fact1/fact2 or g4/g5 math batches 6-8 (I built them).
- 2026-12-16 21:40 UTC: refreshed stale audits (grammar g2-16..20, g3-11..15, g4-6..15; g5 ws21-26; g1-words ws1-5, 8c, 9b, 16b; g2-words; g5 ws1-15; 55 lessons re-run at 1366, 0 fails). audit.py fix: review files are now read oldest first by first commit, not by name ("g2-words.json" sorted after its re-reviews "g2-words-fix1-..." and won); checked every lesson: the change only ever picks a newer review. Audit 243/253.
- Left failing (real): g0 next, g0 tens, g1 shp (my reviews, score 2, builders told in the queue rows); g1-words ws9b (REV5, false rule); fact1, fact2 (mine, wait for MATH-G8-FIX re-review by someone else); g5 ws27, ws28 (drafts, not asked yet); g3-14, g4-6 (AIM FOR: a decoy never right, builder says on purpose).
- NEXT (exact): every review ask is taken or done. Check the queue for new asks (python over LANES: 'asked' with an empty Reviewed by), oldest first; never my own (fact1/fact2, g4/g5 math batches 6-8).
- 2026-12-16 23:10 UTC: GRAM-G4-E-FIX re-review done, Pass all five (grammar-g4-e-fix-rev4.json). Between asks I hold 3G2 (Case Files): GAME-E4-2 people are in the Art Inbox but need a session that can save Drive files to disk.

## 2026-12-17 03:15 UTC: session_01BjE2DcciZxfKEVDuXGmmGw holds REV4 (PROMPT-V6 seat 4; built nothing in 2.0)
- GRAM-G4-F-FIX done 03:14: g4-26..29 Pass; g4-30 Needs work (quieter is a second right answer in 2 items). `grammar-g4-f-fix-rev4.json` (supersedes `grammar-g4-f-fix4.json`). Audit 272/277, unchanged.
- MATH-L6-B done 03:19: Pass all four, 0 wrong (`math-l6-b-rev4.json`); 3s on dec7 big, expr7 teach, eq7 check. Audit 276/277.
- NEXT (exact): the oldest queue row with an empty reviewer column or a RE-REVIEW ask (a g4-30 fix from 3L3 is fine for this session).
- How: scratch runner as above (`run1.js`); screenshots go to `<G2SHOTS>/grammar/...`.

## 2026-12-17: session_019CjfB3iZzUBn1XCHhUmSbs holds REV4 (PROMPT-V6 seat 4; came from 3G and BLEND)
- Never reviews what it built: The Switch Yard (all lines, SW-*), games/half.js, stage/pv.js findall/half code (BLEND-1/2).
- Two-right test on every question (PROMPT-V6 4.2): each wrong choice put in; tense, whose-word, further number, real word, swap, count-only build.
## Now
- looking for the oldest open review in the LANES queue, then audit.json "none yet".
- 2026-12-17 (session_019CjfB3iZzUBn1XCHhUmSbs): WS-G2-B Pass (`g2-words-b-rev4.json`); GRAM-G4-F-FIX2 Pass (`grammar-g4-f-fix2-rev4.json`), audit 287 of 287 (grammar-g3-d-1l2.json given a "lessons" map, same scores, so audit.py reads it). Next: the next REVIEW asked row with an empty reviewer column in LANES.
- 03:45 UTC: queue empty (MATH-L6-B done by the other REV4, session_01BjE2DcciZxfKEVDuXGmmGw). All PROMPT-V6 seats taken (grammar Level 5 is 3L3's, Level 6 to whoever finishes first). Added row SW-7-FIX (my Switch Yard fixes were only in SW-7's result column). Next: check LANES for a REVIEW asked row with an empty reviewer column; never SW-7-FIX.
- 05:40 UTC: SW-7-FIX passed (REV5); CHANGES line added. GRAM-G6-A reviewed (`grammar-g6-a-rev4.json`): g6-1, 2, 4, 5 Pass; g6-3 one check Who's right? needs reasons (re-review when 3L4 asks). Re-audited g3-math time3..geo3 (3L3's Pass): audit 319 of 327 (the rest wait on their reviews). Note: MATH-L3-G's row had an extra column, so it looked unclaimed: read the row before claiming.

## 2026-12-17 13:38 UTC: session_01AAtYykRynEqGXKBtwsjiqS holds REV4 (PROMPT-V6 seat 1; REV3 taken at 13:30; built nothing in 2.0)
- Nothing was half done in REV4 (last entry 05:40: GRAM-G6-A reviewed, its fix re-reviewed by 2G since).
- The 6 lessons "none yet" in audit.json (g7-math ineq8..story8, grammar g4-39) were re-audited by REV3 at 13:33 (339 of 342); I dropped my duplicate run.
- YARD-K-FIX: PASS (`yard-k-fix-rev4.json`, supersedes yard-k-2l2.json). YARD-ART: PASS for the step (`yard-art-rev4.json`; graphics 3, story 3; peaks look like pyramids, box boy, cone pines left). CASE-GDIR-2-FIX: PASS (`case-gdir-2-fix-rev4.json`).
- Tools (scratchpad, re-make if lost): a play script that builds v2 to a temp dir, serves it on http://v2.test with page.route, and opens /games/yard/index.html?lv=K3 at 1366 and 390 (pattern copied from v2/tests/yard.js `play`).
- Rule hash read: PROMPT-V6/RULES/MISTAKES at commit 3326c60d (MISTAKES up to 89).
- NEXT (exact): the oldest queue row with an empty reviewer column (awk -F'|' on LANES.md: column 6 empty); never anything I built (nothing yet). If none: audit.json fails that are waiting on a review.
- 15:05 CASE-GKIT PASS (`case-gkit-rev4.json`). 14:30-15:20 held 1L too: the WS-G2-D-FIX points were already fixed by FIX4 (same wording); Level 2 spelling is complete; Level 3 waits on her Grade 3 book (HOS QUESTION in the 1L row); 1L released.
- 15:25 also took GAME5 (Midbar Dash, quiet since 09:00): REV5's DASH-GDIR-1-FIX notes fixed, DASH-GDIR-1-FIX2 asked. So this session NEVER reviews Midbar Dash now.
- Lesson learned: fetch before reading a seat's last commit; my 1L check read a stale local copy and duplicated FIX4's fix.
- NEXT (exact): (1) any queue row with an empty reviewer column that is not Midbar Dash; (2) when DASH-GDIR-1-FIX2 comes back, fix every point (GAME5 HANDOFF `docs/v2-all/pieces/midbar-dash-HANDOFF.md`), then GDIR's recorded music.

## 2026-12-17 17:58 UTC: session_01AAtYykVoTtPGdMA7W8bENQ holds REV4 (PROMPT-V6 seat 3; also 2G2 Sky Bridges, so NEVER reviews Sky Bridges)
- Nothing half done (the 14:00-15:00 claims YARD-K-FIX, YARD-ART, CASE-GDIR-2-FIX, CASE-GKIT all have review files).
- GRAM-G5-A done (`grammar-g5-a-rev4.json`): g5-3, 4, 5 and the g4 re-look Pass; g5-1, g5-2 Needs work (one two-right each); MISTAKES 96. Audit 379 of 384.
- Rules hash read: b0487e420.
- NEXT (exact): when 3L3 asks GRAM-G5-A-FIX, re-review g5-1 and g5-2 (scores under their own ids, `supersedes: ["grammar-g5-a-rev4.json"]`). Otherwise the oldest queue row with an empty "Reviewed by" (awk -F'|' column 6), never Sky Bridges. Queue empty: go on with 2G2 (Sky HANDOFF, exact next step).

### 2026-12-17 20:20 UTC (session_01AAtYykVoTtPGdMA7W8bENQ)
- Done: GRAM-G3-P-FIX2 re-review (g3-51 Needs work: one alt for the oops fix, line 86); `grammar-g3-p-fix2-rev4.json`. Also as 2G2: Sky Bridges Level 7 levels NS IQ PR SC PC built (no "(level to come)" Sky rows left).
- NEXT: re-review g3-51 when 3L asks (FIX3), and GRAM-G5-A-FIX when 3L3 asks; else oldest unclaimed queue row (never Sky Bridges).

## 2026-12-17 22:55 UTC: session_01NmKrTkVVYZ6Ez7gHjE3rTW holds REV4 (PROMPT-V6 seat 1; REV3 taken 22:45; built nothing in 2.0)
- Nothing half done (20:20 entry: G3-P-FIX3 passed by 3L4; G5-A-FIX not asked yet).
- g3-51 re-audited after FIX3 Pass: audit 382 -> (now 385 with REV3/REV5 work).
- GRAM-G3-Q: REV5 claimed and reviewed it first (I started before checking the claim: lesson, claim first). My independent pass agreed on every REV5 point and found 4 more; written as "Second look, REV4" in the GRAM-G3-Q result and 3L's row (no second review file, so audit reads REV5's alone).
- whocheck.js: NEVER RIGHT (MISTAKES 99): a face wrong 4+ times and never right in any 5 lessons in a row. 18 windows today (g2-24..28, g3-24..30, g3-54..60, g4-3..9, g4-16..20, g4-32..40); 3L and 3L3 told in their rows.
- Rules hash read: e6051767e (PROMPT-V6, RULES 1-18, MISTAKES to 98).
- Tools: scratch run1.js (launch chromium, require the test). `G2ONLY=grammar/g3-56,... G2SHOTS=<dir> node run1.js $PWD/v2/tests/g2-math-pv.js` (about 3 min for 5 lessons; run in background). Audit: add STDAUDIT=<file> STDAUDIT_FAST=1, then audit.py <file>, mk.py, commit v2/app/program/data.js too.
- NEXT (exact): claim FIRST (write the reviewer column and push) before reading any batch. Then: GRAM-G5-A-FIX when 3L3 asks (I did not write the first review; REV4 did, so any REV may); GRAM-G3-Q-FIX when 3L asks (fine for me, I built none of it); else the oldest queue row with an empty "Reviewed by".
- 2026-12-18 00:10 (session_01NmKrTkVVYZ6Ez7gHjE3rTW): also holds 2G since 23:10 (YARD-GDIR-5 fixed, YARD-GDIR-5-FIX asked; REV3 claimed it), so NEVER reviews the Builders' Yard now. MISTAKES 97 sweep: gr-check on all grammar: 34 live lessons lean (Levels 2 and 4); 3L (maker owner) and 3L3 told: shuffled picks as the maker default. Queue had no open row at 00:05.
- NEXT (exact): the oldest queue row with an empty "Reviewed by" (never the Yard); when YARD-GDIR-5-FIX comes back, fix every point (2G HANDOFF).

## REV4 session_01NmKrTkVVYZ6Ez7gHjE3rTW, 2026-12-17 23:30
- DONE: MATH-L5-A (g5-math ufr6, mfr6, dfr6, mdec6, vol6) reviewed: `math-l5-a-rev4.json`, LANES result filled, 2L told in its seat row. How: each lesson's generators dumped to JSON (9,790 items each, by running the page in chromium and calling every I.* and level gen), a Python Fraction checker put each key back into the screen equation and each story's numbers; picks valued. No wrong answer. One fix asked (mdec6 divw whole dividends), two vol6 notes.
- NEXT: claim the oldest unclaimed queue row (never the Yard, which I built); fix YARD-GDIR-5-FIX small note (390 card hides the arch while he loads) when back on 2G.
