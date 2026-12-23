# POOL-LOOK-WSA handoff (seat in MONDAY.md)

| Field | Value |
|---|---|
| Seat / session | POOL-LOOK-WSA / session_01T4M7Xmbw2pSNbjouDVfmM4 (claimed 2026-12-23 about 06:50 UTC; built none of these lessons) |
| Work branch | `claude/peaceful-cray-qu5efa` (from `claude/v2-all` 889d71519 + the claim) |
| HoS ask, his words | "Person look (1366 and 390), teaching gate and `look.js add` for 12 Word Study lessons ... Fix what fails (then a second person records it)." |
| Lessons | g1 ws6; g2 ws3 ws6 ws11 ws14 ws30; g4 ws6 ws8 ws20 ws25; g5 ws5 ws14 |
| Files I touched | only those lessons' `v2/app/gN-words/wsN.js` data; no shared engine (`ws-unit.js`, `stage/`) |

## How the look was done
- Robot play: `G2SHOTS=<dir> G2ONLY=<the 12> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (1366x768 all right; 390x844 with misses: practice reteach, failed check gives set B), a screenshot per step, contact sheets looked at.
- Every teaching line (opening, Watch me, Together hints, Who's right, What went wrong, proofread, reteach) dumped and read aloud against the teaching gate: a spelling used in practice must be modeled first; the rule said plainly; no wrong rule.
- A Claude look, not a person's (same as LOOK-WS67).

## Teaching-gate findings and fixes (these 6 are FIXED BY ME: a second reviewer records their look)
| Lesson | What failed | Fix |
|---|---|---|
| g4 ws20 | **Wrong rule:** fought's card says "The gh is silent", then the Together word is cough, where gh says /f/. | Together hint: "ough, like fought. But here gh says /f/: cough." |
| g2 ws14 | ey (keys), ie (thief) and plain e (we) are in practice, never modeled; pony's Together word was chief (a different spelling). | pony card names ey ("In key, ey does."), its Together word is now keys; a new Watch me card for chief (ie), Together word thief; need's end: "In we, it is just e." |
| g2 ws11 | ey (prey) is in practice, never shown. | stay card end: "Sometimes it is ey: prey." |
| g5 ws5 | "or after w" (word, work) is the new rule, only in the opening's answer note. | New Watch me card: word (w · or · d), "After w, /er/ is often or: word, work." |
| g5 ws14 | el (label) is in practice; only al is modeled. | journal card end: "Label ends with el. Learn each one." |
| g1 ws6 | The opening's headline was "A big bell!" (last lesson's word); the lesson is blends (clap). | Headline: "They clap!" |

Passed the teaching gate unchanged (I record these): g2 ws3, g2 ws6, g2 ws30, g4 ws6, g4 ws8, g4 ws25.
- Noted, not failing: g4 ws8 models scr, thr, spl; str, spr, shr follow the same "say each sound" way (shr like thr).

## Status (2026-12-23 about 07:55 UTC): DONE for this seat
- Robot play, all 12 at 1366 (all right) and 390 (with misses): 24 plays FAILS 0 on 889d71519; the 6 fixed replayed on fbf2427d8: 12 plays FAILS 0 (g2 ws14's pony line made plainer after its replay, text only). New cards seen on screen (g2 ws14 pony > keys, chief > thief).
- Rules check (`audit.py`) of the 6 fixed: all meet. play.json, passes.json, LEDGER regenerated.
- Recorded with `look.js add` (now DONE in the ledger): g2 ws3 ws6 ws30, g4 ws6 ws8 ws25.
- **Waiting on a second reviewer (not me, I fixed them):** g1 ws6, g2 ws11 ws14, g4 ws20, g5 ws5 ws14: look at 1366 and 390, read the changed lines above, then `look.js add`.
- For the ws-unit owner (not changed): a warm-up word with no picture (g2 ws3 "pet") is hear-it only; fine as dictation.

## Second job: LOOK-REST7 (DONE 2026-12-23 08:40 UTC)
- 7 lessons in VERIFY (look) with no owner: grammar g4-1 g4-8 g4-28 g4-37 (LOOK-34 fixed them), g4-11, g3-words ws3 ws5 (WS-TWINS cues).
- Robot 14 plays FAILS 0 (1366 all right, 390 with misses); contact sheets looked at; all teaching lines read. 7 of 7 pass, recorded at abf9eb0d0. I changed nothing.
- Seen and NOT a fault: in the robot's last Watch me shot of g4-37, the two newest lines look pale. That is the 0.35 s fade-in (`.steps li.on` in stage/pv.css) caught by a fast robot; line 4 is darker than line 5.
- For the shared owners (not changed): on a phone the scene's paper notes in the grammar picture panel are very small.

## Third job: LOOK-REST3 (DONE 2026-12-23 09:00 UTC)
- grammar g4-10 g4-14 g4-20 (LOOK-34's 01:20 fixes, play stale): replayed 6 plays FAILS 0, `audit.py` meets, play.json updated, looks recorded at aab53efa0. I changed nothing.
- For the grammar scene owner: g4-10's "Many owners?" Watch me shows a blank paper note on the picture.

## Next for whoever comes after me
- The 6 Word Study lessons I fixed (g1 ws6, g2 ws11 ws14, g4 ws20, g5 ws5 ws14) need a look by another session (MONDAY row POOL-LOOK-WSA).
