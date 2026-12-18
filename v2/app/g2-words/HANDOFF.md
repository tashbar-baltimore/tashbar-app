# HANDOFF: seat 1L, Level 2 spelling (v2/app/g2-words)

Session session_019CjfB6DGCuJjAeUUC4VjGr, 2026-12-17 (PROMPT-V6 seat 5).

## Done
- Units 1-15 built, reviewed and passing (before this session).
- Units 16-20 built 2026-12-17 (batch WS-G2-B): ws16 silent letters, ws17 er/ir/ur/or, ws18 or/ore/oar/ar, ws19 eer/ear/ere, ws20 are/air/ear/ere. `decodable.py`: 0 READS in each. Done at 1366 and 390 with misses, 0 fails. Audit: only "independent review: none yet". Review asked in LANES (WS-G2-B).
- Picture order for the opening scenes of Units 16-30 written: `docs/art-orders/WS-KIT-2.md` (NOT SENT: this mailbox has no thread with the image account; the next session with the address sends it).

## Decided (and why)
- Units are written as JSON through a scratch Python script (same shape as ws15.js) so `decodable.py` can read them.
- Every sort hides the deciding part (`blank`), so it is not done by looks (MISTAKES 7c); the boy taps the speaker.
- Every new unit has `who.c` (a third speller: RULES 12, MISTAKES 63).
- Sound-alike words (deer/dear, pair/pear, fare, there/where) carry a `cue` on their cards (MISTAKES 3b).
- Heart words from her book that follow the rules are left out (eat, found, house, inside, knew: MISTAKES 2). "skirt" became "shirt" (Unit 17).
- When a tap ask could catch another pile's word by its letters (store has o-r, roar has a-r), the group has a `tapSay` that names it exactly (MISTAKES 62).
- Until WS-KIT-2 arrives, the openings use the kit backgrounds (`ws-bg-*`).

- WS-G2-B: Pass (REV4, `docs/v2-gallery/reviews/g2-words-b-rev4.json`), 0 wrong; notes fixed 2026-12-17; Units 16-20 meet every rule (audit 282 of 287).
- "Zeidy" in the whole 2.0 app (HoS 2026-12-17: "pick yourself. It doesn't matter."): it was already the spelling in most of 2.0 (1,265 uses against 151 of "Zaidy"), so every "Zaidy" in `v2/app` and the WS-KIT-2 order became "Zeidy"; picture file names (`core-f-cast-zaidy.webp`) are unchanged.

## Next (exact)
1. DONE 2026-12-17: `who.c` in ws1-ws15 (3 spellers; 30 OK, 0 fails); re-review asked (WS-G2-A-WHO). `decodable.py` now counts `c` like `say`.
2. DONE 2026-12-17: Units 21-25 built (WS-G2-C, review asked): decodable 0 READS, 0 fails at 1366 and 390. Decided: lead → head (two readings); boy added to oy; Unit 24 has no heart word; Unit 23 sorts by ear.
2b. DONE 2026-12-17: WS-G2-C came back (3L): ws21/22/25 Pass, ws23/24 Needs work (room said two ways; taught card sounds like taut). All points fixed (room out of every by-ear ask; cue on taught; sought clue; teach-3 ends; one-sided hook pictures removed, also in ws16/ws17). Re-review asked: WS-G2-C-FIX. Reviewed SKY-R15 for 2G2 (`docs/v2-gallery/reviews/sky-bridges-r15-1l.json`).
2c. DONE 2026-12-17: WS-G2-A-WHO passed (REV5). Its two optional notes done: the ll hint in ws1/ws2 says 'll'; the third speller is now Chaim with his thinking pose (maker `ws-unit.js` whoAsk: a boy with a pose first, pose paths written out in full so build.js copies them). Looked at ws2 Who's right? at 390: three matching poses.
2d. DONE 2026-12-17: WS-G2-C-FIX passed (REV5, all five, 0 wrong). Its small note ('looked for' as the sought clue) not taken: 'looked' has an -ed ending, which decodable.py flags at Unit 24; 'went to find' stays.
3. DONE 2026-12-17: Units 26-30 built (script `u26_30.py` in the scratchpad; the .js files are the source now): review asked, WS-G2-D. Decided: every sort by ear with the deciding part hidden (see the LANES row); added sort words mid, but (28), rain, paint, train (29), chair, hair (30); heart words that follow the rules left out; RHY 'upper' dropped (only one rhyme: 2-choice).
3b. DONE 2026-12-17: WS-G2-D came back Needs work (3L4: 3 wrong answers, 2 false rules; ws30 Pass); every point fixed, re-review asked (WS-G2-D-FIX). MISTAKES 87 added.
4. While WS-G2-D-FIX waits: fix review notes, review others' batches, or bring in pictures. When it passes: CHANGES lines, then Level 3 spelling from `docs/v2-all/khaver-core/sources/spelling-g1-g3.md`. (Earlier note, while WS-G2-C-FIX waited: review the oldest batch I did not build, or fix review notes. When it passes: Units 26-30 (syllables: closed/open, silent-e, consonant + le, vowel team, r-controlled), then Level 3 spelling from `spelling-g1-g3.md`. (ou/ow, oy/oi, variant vowels, aw/au/al, short ea/ou/y), same way.
4. Snowline levels WS16+ are seat 1G's (`node v2/app/games/snowline/mk-ws.js`); until then the game half says Coming soon.

## How to check
- `python3 docs/v2-all/program/decodable.py` (0 READS for each unit).
- `G2ONLY=g2-words/ws16,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (FAILS 0).
- Audit: `STDAUDIT=<file> STDAUDIT_FAST=1 G2ONLY=... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`, then `python3 docs/v2-all/program/audit.py <file>`, then `python3 docs/v2-all/program/mk.py`; the count of lessons meeting every rule must not go down.

## 2026-12-17 14:45 UTC: session_01AAtYykRynEqGXKBtwsjiqS (REV4) took 1L at 14:30
- The WS-G2-D-FIX points were already fixed by REV5 as FIX4 at 14:02 (same wording); my identical fix merged into theirs, nothing extra. Checked after: G2ONLY ws27-29 0 fails at 1366 and 390, decodable 0, snowline.js 11 OK.
- Re-review WS-G2-D-FIX2 asked by FIX4 (not by REV5 or me).
- Note for whoever reviews: ws1 'Short vowel, then l at the end: ll.' (pal, gal) and ws3 '/k/ at the end: ck.' (yak) may want "most often".
- NEXT (exact): wait for WS-G2-D-FIX2; then Level 3 spelling (her `spelling-g1-g3.md`), Units 30-31 first if program.json has them. 1L is free for a session with no review seat.
- 15:20 UTC: WS-G2-D-FIX2 PASSED (REV3): Level 2 Units 1-30 all meet the rules. No Unit 31 in program.json. Level 3 spelling waits on her Grade 3 book (PLAN.md S3, too big; not in this account's Drive: searched 'spelling' titles). HOS QUESTION in the 1L row. 1L released.

## 2026-12-18 02:40 UTC: session_01NmKrTheSif6umrBhqSUiss took 1L (and 1L0, 1L2) for PROMPT-V6 step 2 (MISTAKES 85)
- DONE: Together "Who's right?" rotates who is right in every Word Study level. Level 2: Avi, Dovid, Chaim in turn (ws1-30); the right card's place follows its own pattern (0,0,1,1,...), and whoAsk still adds the third speller in a random place. Level 1 (g1-words): Shmuli, Eli, Naftali in turn, the right card in all 3 places. Level 5 ws10-28: Naftali, Avi, Shmuli, Eli, Dovid, Chaim (was Shmuli/Dovid only). Level 4: ws11 Avi right (was Naftali). Each name keeps his own picture; `pay` names the right boy; no other line named them.
- ws13 (Level 2) had no third speller: `c: 'sho'` added (RULES 12).
- Checks: `node docs/v2-all/program/whocheck.js`: Word Study 0 windows (grammar windows are 3L's). decodable.py 0 READS.
- Next (exact): Level 3 spelling still waits on the Grade 3 book (HOS QUESTION above). Snowline WS16+ is 1G's.
