# Screen pictures and the "nothing touches the ✕" check (made-up boys only)

Test tools for builders. Nothing here is part of the app. They use `tests/lib/screens.js` (a made-up boy page, fake server).

| File | What it does |
|---|---|
| `k1game.js OUT TAG "Count the stars"` | A K–1 math warm-up game at both sizes; checks its ✕ closes it. |
| `overlap.js` | Page function: for every visible kit ✕ (`.tlk-x`) lists anything inside the same pop-up within 4 px of it, and anything drawn on top of it. Empty `hits` = clean. Copy the idea for the house/back (`.tlk-home`, `.tlk-back`). |
| `lessonframe.js OUT TAG GRADE [ids]` | The classic lesson frame: a boss question, a wrong answer, "Leave this lesson?", the teacher show, the end screen, at both sizes; prints visible non-kit buttons and underlined links. |
| `overlap-home.js` | Page function: anything within 4 px of, or drawn on top of, the house or Back (`.tlk-home`, `.tlk-back`). Things hidden under the page do not count. Empty `hits` = clean. |
| `stinfo.js` | Made-up store shelf from the real server code (so the store picture is not empty). |
| `look.js OUTDIR [grade]` | A made-up boy at 1366x768 and 390 px: the home and every shell place (pictures + cut-off text, narrow drop-downs, overlapping buttons, sideways scroll), plus a pop watcher that logs every big box that is not the new shell while he opens every place, plays a lesson to the end and a boss round, and goes home. |
| `star-chart.js OUTDIR [A1,A2,...]` | The Star Chart (games row G-K2, gate 6): every level's question, right answer, next question and miss, the map and a round's end, at both sizes, normal (3D), calm (the flat version) and slow (CPU 4x); a 30-second video of the Chromebook run; frames a second. |
| `sheet.py DIR TAG OUTBASE id="Label" ...` | Joins pictures into one labeled sheet per size (`OUTBASE-chromebook.png`, `OUTBASE-phone.png`). |

Run from the repository root, e.g. `node tools/screens/popups2.js /tmp/x after music,levels`.
Each run takes a few minutes (the page loads every lesson). Do not run it at the same time as `node tests/run.js`.
Note: the overlap check cannot see inside an iframe (Kodesh Quest, Spark Path), so LOOK at those pictures.
