# HANDOFF: 2.0 comprehension Review Rooms (branch claude/focused-cerf-9arl4f)

Instructions: `review-room/build-kit/HANDOFF-PROMPT.md` (the HoS's handoff, binding), plan in `review-room/build-kit/README.md`.

## Done (2026-12-14)
- Copied the first Review Room (slug edb51871-…, version 1797210657-668b, 452 files) here; every file matched its sha256. pics/ come from art/pics (all present) plus the 4 t2c-* pictures in build-kit/lane-t2c/pics.
- HoS chose one Review Room per skill. Nine rooms created on account 02 (see build-kit/rooms.json for slugs, urls, versions). Home room holds the plan, ladders and T-0002; the eight skill rooms are shells until their lessons' picture pass is done; until then their lessons link to the first room.
- Player edit: room.json links (recorded in build-kit/player-edits.json). db + user declared on every room.
- Picture pass done on all 34 story lessons (6 workers, lanes build-kit/lane-w1..w6); duplicates merged, rule-doubtful pictures removed (child hand; 2 likely AI owls). After-shots retaken (all reach the end, 0 errors). picAfter now works on single-question screens.
- 109 new pictures sent to the art library: PRs #1459 (40), #1460 (40), #1461 (29) (art-only, go live by themselves).
- Seven skill rooms filled (rooms.json `live`), published by rooms.py + publish_files (patch), state recorded by rooms-mark.py.
- check-lesson.js no longer crashes on a list nextDay (T-0002 sound-it-out still fails story-case rules that do not fit it).

## Next step
1. Builder b1 (T-0047–50, words): when lane-b1 is complete, review, merge-index.py, check-lesson, add to words `live`, rooms.py, publish.
2. Build T-0033–36 (struct) and T-0040–43 (compare) with BUILDER-BRIEF.md, then the rest of plan.json (new job ids after the highest; add "job" to plan rows).
3. Drive HQ LOG CHANGE note for the art PRs once merged (not done from this account yet).

## Open
- T-0027–29: empty card slots on the solved screen and blank tip icons (w4). T-0019 uses a printed Mishnah page (HoS call). Word-meaning choices cannot show pictures (player change). Many pictures.orders still open.
- The first room (owned by the HoS) cannot be edited from account 02; once all lessons have moved, the HoS can point it at the new home room.
