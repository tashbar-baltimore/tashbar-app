# REV-FIX-MISTAKES-KREAD — cold review of FIX-MISTAKES-KREAD `7f600e379`

Reviewer: session_0185JPkz9NQxTgRGsGV4c2vT (not the builder session_01JPKZXDSYPw7HZBdZUg2t7c). Lock `claude/claim-rev-fix-mistakes-kread`. 2026-12-24 ~18:30 UTC.
Built from `7f600e379` (`claude/festive-wright-71rmhk-kread`), diff vs 9c7ed4bc3: `v2/app/k-read/kr-unit.js` (+6), `v2/app/stage/pv.js` (1 line).

## Verdict: PASS (no MUST). Two SHOULDs for the builder (neither is seen by a boy).

## What I checked
- `node docs/v2-all/program/mistakes.js k-read`: 46 lessons, **0 found** (M3d gone). No checker rule, threshold or baseline changed (diff is only the two app files).
- Every k-read sort answer, dumped from the checker's own draws (2,158 answers, all makers): each card is listed under the pile the game judges it in, for rhyme, first sound (2 piles), letters, read-word/picture, sentence/picture, story order, ABC order, big/small letters, count the sounds (`2 sounds: am, it. 3 sounds: tip, sad.` – right), claps. None empty, none "pile N", none "undefined".
- Where `ansText` is shown: only in the check's Look again (`pv.js` ~1888), after the check. Never before he answers, so there is nothing to give away.
- `pv.js` one line: a sort with a `why` shows no bold answer (its why names the piles). **Every** sort in k-read, g1-words, g2-words, grammar, g4/g7/g8-math has a `why` (0 without). Math sorts had no `ansText` and showed '' before too, so no change there. Word study and grammar sorts used to show their pile names in bold ("Sentence | Fragment", "short a | short i"). Now only their why line shows. Acceptable: those were pile names, not answers.
- Played with the robot at 1366 (all right) and 390 (misses, including 2 check misses, with a local robot copy that knows the K check, whose head is "SHOW ME"): **r2, r13, r38 (count-the-sounds warm-up), r40**, all 0 page errors, 0 fails, 0 bad. r13 at 390: "You got 4 of 6. Let's see what to fix." Look again: "Duck or nest? Put each picture with the same first sound. Like duck: door, donut. Like nest: net." — said once, not twice; then the second set at 6 of 6. r38 warm-up "How many sounds? Put each word on 3 or 4 boxes.": cat, sun on 3, ear cards on 4 — right.

## SHOULD (builder's call; not a boy-visible fault)
- **S1 – file names in answers.** `txt()` falls back to the picture file name: 60 answers read `horse-cut: hammer, hat.` and, in the thing/do sorts, `cat: pot, van. jumping-cut: hop, jump.` (the piles are "a thing" / "something you do", not "cat" / "jumping-cut"). Fix: strip `-cut` (and any `-N`) in the fallback, and give the thing/do pile labels a `data-krsay` ("a thing", "something you do").
- **S2 – older pile-code answers kept.** The fill only runs when `ansText` is empty, so 3-pile first-sound sorts keep `s/m/f`, `h/s/m`, middle sound `i/u`, look-alike letters `s x3`, find-the-letter `s m`. They pass M3d (they change with the letters) but do not say where each card goes. Same `sortAns` would give the real answer.

## Seen, not this diff
- At 390 the Look again box runs past the bottom of the screen (the page scrolls; the robot reached the next set). Shared stage, pre-existing.

Not self-cleared by the builder; no merge, no publish.
