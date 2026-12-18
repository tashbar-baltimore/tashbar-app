# Kriyah Kingdom: one door, one ladder (THE ONE SYSTEM, PROMPT B7)

Every old door into reading, and where it lives in the one system. A row gets its new home **before** the old door is removed
(one-door rule). SPINE seat keeps this table.

| Old door or feature | Built by | New home | State |
|---|---|---|---|
| The checkup (K.checkup sections, "Start the checkup") | first build | Placement that walks the course (`placePage()` in app.js, `system.js` place*). Same button, "Start the checkup". A slip is asked again with another card; a skill is "not yet" after 2 misses; one lone hole is repaired first (PLACE 2026-12-18). | Moved 2026-12-17 |
| "Start him at <land>" after the checkup (`skipTarget`, `LAND_NEEDS`) | FRONT | The end of placement: "Start him at <lesson>", the grown-up confirms. | Moved 2026-12-17 (old code unreachable; delete with the step below) |
| Ranks by steps (`RANKS[i].steps`, `K.stepDone`) | first build | Ranks = lands of the course passed (`courseRank`, `RANK_LAND`); a rank once earned stays. | Moved 2026-12-17 |
| "Today's practice" (gold on the grown-up page) | first build, PRACTICE | Gold is now "Today's lesson" (the course: warm-up, then the lesson). The old practice is "Extra practice (does not move him on)" until its parts below are inside the lesson. | Folded 2026-12-17: the Extra practice button is gone; an old link to it opens Today's lesson. |
| Fix it now: show it, say it together, he says it alone | first build, PRACTICE #1497 | The lesson's fix-it card (quest.js `fix()`) already does the three steps and shows the memory picture. | In the course |
| Fix it now: the rule first (#1505) | PRACTICE | quest.js `fix()`: the newest rule in the word: its hint on his card, its line for the grown-up. | In the course 2026-12-17 |
| The missed one comes back later in the same practice | first build | quest.js re-reads a slipped item two cards later (with a hint: it does not count toward solid). | In the course |
| A break every 8 answers | first build | quest.js "Royal stretch" in every lesson of 5+ items. | In the course |
| Crown jewels for what became solid | first build | Treasury and Library shine for lessons passed; a letter or nekudah that turns SOLID is a crown jewel (`S.sys.jewels`), counted on the lesson's end card. | In the course 2026-12-17 |
| Spaced review of old items (brain.js boxes) | first build | The warm-up: slipping skills, then right-once skills, oldest first (system.js `warmup`). | Moved 2026-12-17 |
| The gap map (K.holes) | first build | Stays for grown-ups; the "In the course" card on it shows the one record (solid / right once / slipping, tomorrow and why). | Both 2026-12-17 |
| One-minute race | first build | A game; never counts as reading (no record). Goes into the Warm-up Garden: FRONT adds `['race','One-minute race']` to the garden dock in gate.js (app.js handles `race`). | Never counts 2026-12-17; Garden plaque in (FRONT 546c7e6); 2026-12-17 14:45 the grown-up page's race button removed (REVIEW, for SPINE): one door. Was: Garden plaque waits on FRONT |
| Catch the letter, Build the word, Which picture? | PRACTICE, CHECK | The Warm-up Garden (boy's door). The grown-up page buttons are gone (2026-12-17). | In the Garden only |
| Catch's look-alike pairs (his top mix-ups) | PRACTICE #1506 | Fed from his mix-ups in practice and in his lessons (`S.sys.mix`, the look-alikes the grown-up tapped). | In the course 2026-12-17 |
| The chumash steps (brain.js `cword` Chumash words, `pasuk` Whole pesukim: Bereishis 1:1-10, 1:13) and "Prince = siddur + chumash" | CHUMASH seat (#1495, #1496, #1502) | The Chumash Hall, land 10 of the course (course.js `PESUKIM`, lessons `ch:0`-`ch:3` by day + `check:chumash`, skills `PS:<pasuk>`, lists in course-items.js `CHUMASH`; placement's last section reads one pasuk per lesson). Prince = the Chumash Hall passed (`RANK_LAND`). The brain.js steps stay for Extra practice until that door goes; new pesukim go into both. | In the course 2026-12-17 |
| The library shelf: little books opened by brain.js steps | LIB | The Library room in the palace. Books open by course lessons passed (LIB's move, PROMPT seat 9); until then they open by the old steps and never count toward the course. | Home named 2026-12-17; LIB moves it |
| Tracing a letter (teachPeg's "Trace it", Extra practice) | PRACTICE | The Library's memory-picture shelf (app.js `room('library')`: tap a letter, see it big, trace it). Already there; the Extra-practice copy goes with that door. | Home exists |
| Trace it, the game (BLUEPRINT: tracing is a solo warm-up; PROMPT seat 8) | THE WARM-UP GARDEN (2026-12-17) | The Warm-up Garden dock, `['trace','Trace it']` (app.js `tracePage()`): 3 letters chosen by his record (slipping first, then right once, then his look-alikes, then his newest), 3 traces each beside the memory picture. Never counts. The Library shelf keeps its Trace button as part of looking up one letter he picks (a reference, not the game). | In the Garden 2026-12-17 |
| "Read a page (with a grown-up)" | LIB | Stays in the Library room (one gold button there). Reading a whole page is practice with a grown-up, not a lesson: it records nothing in the course record. | Home exists |
| A boy's progress on the live site (brain.js steps, the old checkup, his practices; no course record) | first build | A boy from before is marked once when he opens (`fromOld()` in app.js); his golden door and the grown-up's gold "Find his place" open placement (`placePage()`), so he never starts again at Alef; placement's end clears the mark. His rank stays (`K.S.rank`). Check: tests/play-fromold.js. | In the course 2026-12-17 |
| The 2.0 K Kriyah's Alef-Beis Train (`v2/app/k-kriyah/games/train.js`, Units 2, 5, 8, 10) | 2.0 K Kriyah | The Warm-up Garden: `['train','The letter train'` (app-garden.js `trainPage()`): four cars of letters he has met, in order, one empty; he taps the missing letter. Only letters his lessons taught; never counts (docs/kriah/INTO-2.0.md section 3). | In the Garden 2026-12-18 (ONE-COURSE); the 2.0 copy stays until the 2.0 path opens Kingdom |
| The 2.0 K Kriyah's Find the Mistake (`v2/app/k-kriyah/games/mistake.js`, every unit) | 2.0 K Kriyah | The Warm-up Garden: `['mistake','Find the mistake'` (app-garden.js `mistakePage()`): Yaakov's letter train has one wrong car (a look-alike or a letter out of order); he taps it, then picks the right letter. Nothing Hebrew is said (the 2.0 game said the names by machine). Never counts. | In the Garden 2026-12-18 (ONE-COURSE) |

**Done 2026-12-17 (B7 step 2):** the Extra practice door and the grown-up page's Catch / Build / Which picture? buttons are gone.
The lesson carries everything the old practice did: the warm-up, the memory-picture meet card, the look-alike card he really mixes up
(Veis / Chaf when the grown-up tapped Chaf), fix-it with the pictures and the rule, the royal stretch, crown jewels, and the weekly
snapshot for the report. Tests: play-lessonfix.js (new), play-local.js (plays three lessons; games through the Garden); play-pegs.js
and play-fixpeg.js are retired with the door. Left on the grown-up page: Today's lesson (gold), the palace, the gap map (the one-minute race moved to the Warm-up Garden
2026-12-17).
`kriah-site/tests/check-onedoor.js` (PROOF, in the test kit) checks every row's home exists and no old door is left.
