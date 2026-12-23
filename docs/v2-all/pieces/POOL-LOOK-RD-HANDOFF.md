# POOL-LOOK-RD handoff (session_01CJTs1g7oxG1Uq4FhyLbome, 2026-12-23)

Seat: MONDAY `POOL-LOOK-RD` (20 reading lessons; the row says 21, its list has 20). Base `claude/v2-all` ce92b3a9a; fixes 8e26e3976.
I built and fixed none of these before today.

## Done
- Robot play, all 20 at 1366 (all right) and 390 (misses, Look again + new set): 40 plays, **FAILS 0** (ce92b3a9a).
- Every 390 screen looked at on contact sheets (sampled 1366). Every answer re-worked against its text by a second Claude reader.
- **No new look records.** LOOK-RD25 (session_01RanvkmNQFv2F4bBDimMPvS) had already recorded 19 of the 20 on 23bf36575 (its note reached this row after my claim); I did not add second records. Only r7-3 had none, and it does not meet feel 4 (below).
- **Fixed by this seat (8e26e3976), so a SECOND reviewer must record them:**
  - r5-1 (MUST, teaching): the boy never read the end of the mashal (the king judges them together, and why), yet the check asked it. Together's Who's right? now shows CH[7]; the check's shows CH[5] (question shortened to 8 words); Level 3's first item reads the fox's offer (FX[1]: "Where did the fox say to come? Tap 2." -> dry land).
  - t0026 check (MUST, two right): "Whether a big wave hit the boat" -> "Whether the boat was out in the bay".
  - t0047 check (MUST, two right): "He was ready to teach Dovid about the old shul." -> "He was ready to cook a pot of beans."
  - t0030 (picture questions with no picture): penguin caption retry gets `ws-w-penguin`; the frog retry (no school frog picture) became a goat with `kabc-pic-goat` ("A white goat stands still.").
  - Replay of the 4 at both sizes: FAILS 0. play.json not updated (not this seat's file).
- **r7-3 not recorded:** plays to Done at both sizes, answers right, but feel 3 (one still picture the whole lesson, the note card unreadable at 390), "aron" for the shelf, and the play lines in P2/P3 have no end marks (kept off so sort cards give nothing away; show the marks on the play, strip them on the cards).
- My scores (with a second Claude reader) for the already-recorded ones: t0037 words 3, r4-8 and r7-2 feel 3: their owners should take the SHOULDs below.

## SHOULDs for the owners (RD-CORE for tNNNN via review-room/lessons + rr2stage.js; RD / RD78-FIX / COORD for rN-N)
- **Shared (gr-unit lessons r4-*, r5-1, r7-*):** the growing note card on the picture is about 6 px at 390 (unreadable) and still shows the first story during a check on a new story. Owner of gr-unit/rd-unit scene.
- t0001 scene 9 retry asks where + it for a who + he item: use "Mo had a cat. He sat on the step. He had mud on his nose!" / "Who had mud on his nose?" / Mo.
- t0004 case: "You only got one" has no setup; open with "Zeidy said Yehuda could keep one box from the attic. Only one. So Yehuda took his time." Check Q3 choice "brave only because his brother cheered" is arguable: use "He gives up and sits down."
- t0009 check: "Shmuli had a red paper" -> "a sheet of red paper" (and its proof).
- t0012: twin hint "How long did she remember it?" -> "he"; theme hint -> "Find how Binyamin acts, and what that led to."; twin answer -> "Patience can solve a hard problem."; "Naftali watched how to fix it with Zeidy" -> "Zeidy showed Naftali how to fix it."; scene 12 choice 2 run-on.
- t0026 scene 9 twin: "Rebbi" -> "Rebbe".
- t0030: answer "one kind of seed" -> "big seeds"; Watch me never models a caption, yet the caption items follow: add a step "This line is by the picture. It is a caption."
- t0033 scene 10 twin: "with challah, two, to share" -> "with two challos to share".
- t0037 (why words 3): "We must wait," said Abba (wait for what?) -> "We must wait to eat in the sukkah"; "The Club" is never explained.
- t0044 scene 15: "went out slow" -> "crept out slowly".
- t0047 scene 8 twin: "Eli ran to the window" is accepted as proof but proves nothing; remove it.
- r4-3 check: "How did he feel? Tap the proof." offers sentences: "Which sentence shows how he felt?" (twice); "The boys put their heads together" before any boy is named.
- r4-8 check: last 2 items reuse the Gold-family story; "the crew" never explained ("Ari, Dov and Eli wanted their bridge to win").
- r7-2 hookb has no passage (he answers from common sense): show "Binyamin did not want to help move the shul. He dragged his feet up the steps and sighed loudly."
- r7-3: "The new aron is ready" may read as the Aron Kodesh: "The new shelf is ready."
- All: "can not" -> "cannot" from Grade 3 up.

## Next step
A second reviewer records r5-1, t0026, t0030, t0047 (play them at both sizes on the look link first). Owners take the SHOULDs; then t0037, r4-8, r7-2, r7-3 get a new look.

## How to check
`G2ONLY=reading/r5-1,reading/t0026,reading/t0030,reading/t0047 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (about 5 min), then `node docs/v2-all/program/look.js check`.
