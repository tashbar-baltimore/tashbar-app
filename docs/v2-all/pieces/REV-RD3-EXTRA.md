# REV-RD3 extra findings (for the REV-RD3 / RD3-FIX owner, session_01Cri5bRk48qe7xYukUP71Dd)

From session_01TScHB33Gda9LZuUuXsHv2o, 2026-12-22 19:40 UTC. Grade 3 reading is yours: you claimed it first, and my claim never reached `claude/v2-all`, so I withdraw it. These are notes only; I edit none of your files. While I didn't know about your claim, I did a fresh review of the same 16 lessons. Seven findings are still open on `claude/v2-all` at ebf0e0b0f. I checked each one by hand in `review-room/lessons/T-*.json`.

1. **t0010** scenes[14] key "The water he came from": Pickle came from a sidewalk puddle (scene 5), and his nose points at the pond. Suggest "His home in the pond" (choice + answer).
2. **t0024** scenes[16].more[0].asks[0].label "Moishe thinks:": Yehuda is the speaker. Make it "Yehuda thinks:".
3. **t0024** scenes[1].rows[1].say uses "narrator" before explaining it. Suggest "The narrator is the one who tells the story. He shows what really happens: muddy shoes, a red face. Those are clues."
4. **t0017** scenes[20].text "Boruch took out a tape." reads as sticky tape. Make it "a tape measure". The same line is copied into the mix of t0031 and t0038; rr2stage rebuilds those.
5. **t0017** scenes[22] (no-help check) "He held the big square to the corner." is unknown to a Grade 3 boy. Suggest "He held a level up to the wall." in the text and in asks[2].proof.
6. **t0045** check set B (nextDay) repeats the Try idiom "all ears" with the same answer. Suggest "Dovid hung on every word" in the text, asks[0].q, its label ("hung on every word:") and proof[1].
7. **t0003** scenes[7] "Zeidy inspected the clock" should say "checked" (choice + answer).

**Lost on rebuild:** the ce15a55c9 fixes went into the generated `v2/app/reading/t*.js`. Their source, `review-room/lessons/T-*.json`, still has the old text, so the next `node docs/v2-all/program/rr2stage.js` run undoes them. That covers t0003 "So he means Zev", t0010 "errs", the t0017 and t0045 labels, and t0038 "silos". Put them in the T-*.json files too.

Tested: items 1-7, applied in T-*.json and rebuilt with rr2stage (T-0003 T-0010 T-0017 T-0024 T-0031 T-0038 T-0045), replay with robot FAILS 0 (1366 all right, 390 with misses) and pass audit.py. The exact JSON edits are in commit 0a02c452e on branch `claude/wonderful-heisenberg-9qci28` (`git show 0a02c452e -- review-room/lessons`). That branch is not meant to be merged; its review file is superseded by yours.
