# Kriyah Kingdom: one door, one ladder (THE ONE SYSTEM, PROMPT B7)

Every old door into reading, and where it lives in the one system. A row gets its new home **before** the old door is removed
(one-door rule). SPINE seat keeps this table.

| Old door or feature | Built by | New home | State |
|---|---|---|---|
| The checkup (K.checkup sections, "Start the checkup") | first build | Placement that walks the course (`placePage()` in app.js, `system.js` place*). Same button, "Start the checkup". | Moved 2026-12-17 |
| "Start him at <land>" after the checkup (`skipTarget`, `LAND_NEEDS`) | FRONT | The end of placement: "Start him at <lesson>", the grown-up confirms. | Moved 2026-12-17 (old code unreachable; delete with the step below) |
| Ranks by steps (`RANKS[i].steps`, `K.stepDone`) | first build | Ranks = lands of the course passed (`courseRank`, `RANK_LAND`); a rank once earned stays. | Moved 2026-12-17 |
| "Today's practice" (gold on the grown-up page) | first build, PRACTICE | Gold is now "Today's lesson" (the course: warm-up, then the lesson). The old practice is "Extra practice (does not move him on)" until its parts below are inside the lesson. | Gold moved 2026-12-17 |
| Fix it now: show it, say it together, he says it alone | first build, PRACTICE #1497 | The lesson's fix-it card (quest.js `fix()`) already does the three steps and shows the memory picture. | In the course |
| Fix it now: the rule first (#1505) | PRACTICE | quest.js `fix()`: the newest rule in the word: its hint on his card, its line for the grown-up. | In the course 2026-12-17 |
| The missed one comes back later in the same practice | first build | quest.js re-reads a slipped item two cards later (with a hint: it does not count toward solid). | In the course |
| A break every 8 answers | first build | quest.js "Royal stretch" in every lesson of 5+ items. | In the course |
| Crown jewels for what became solid | first build | Treasury and Library shine for lessons passed; a letter or nekudah that turns SOLID is a crown jewel (`S.sys.jewels`), counted on the lesson's end card. | In the course 2026-12-17 |
| Spaced review of old items (brain.js boxes) | first build | The warm-up: slipping skills, then right-once skills, oldest first (system.js `warmup`). | Moved 2026-12-17 |
| The gap map (K.holes) | first build | Stays for grown-ups; the "In the course" card on it shows the one record (solid / right once / slipping, tomorrow and why). | Both 2026-12-17 |
| One-minute race | first build | A game; never counts as reading (no record). Goes into the Warm-up Garden: FRONT adds `['race','One-minute race']` to the garden dock in gate.js (app.js handles `race`). | Never counts 2026-12-17; Garden plaque waits on FRONT |
| Catch the letter, Build the word, Which picture? | PRACTICE, CHECK | The Warm-up Garden (boy's door). The grown-up page buttons go when Today's practice goes. | Already in the Garden |
| Catch's look-alike pairs (his top mix-ups) | PRACTICE #1506 | Fed from his mix-ups in practice and in his lessons (`S.sys.mix`, the look-alikes the grown-up tapped). | In the course 2026-12-17 |
| The chumash steps (brain.js `cword` Chumash words, `pasuk` Whole pesukim: Bereishis 1:1-10, 1:13) and "Prince = siddur + chumash" | CHUMASH seat (#1495, #1496, #1502) | The Chumash Hall, land 10 of the course (course.js `PESUKIM`, lessons `ch:0`-`ch:3` by day + `check:chumash`, skills `PS:<pasuk>`, lists in course-items.js `CHUMASH`; placement's last section reads one pasuk per lesson). Prince = the Chumash Hall passed (`RANK_LAND`). The brain.js steps stay for Extra practice until that door goes; new pesukim go into both. | In the course 2026-12-17 |
| The library shelf: little books opened by brain.js steps | LIB | The Library room in the palace. Books open by course lessons passed (LIB's move, PROMPT seat 9); until then they open by the old steps and never count toward the course. | Home named 2026-12-17; LIB moves it |
| Tracing a letter (teachPeg's "Trace it", Extra practice) | PRACTICE | The Library's memory-picture shelf (app.js `room('library')`: tap a letter, see it big, trace it). Already there; the Extra-practice copy goes with that door. | Home exists |
| "Read a page (with a grown-up)" | LIB | Stays in the Library room (one gold button there). Reading a whole page is practice with a grown-up, not a lesson: it records nothing in the course record. | Home exists |

**Left before the Extra practice door goes (B7 step 2):** nothing a boy needs. The memory-picture teach screen already lives in
the lesson: every new letter or nekudah opens with its meet card (quest.js `meet()`: the memory picture, its story, "say it 3
times"), and a look-alike he mixes up comes back with its two-picture card first (`L.teach`). The fix-it pictures too (2026-12-17): a slip on a beat shows
its letter's and its nekudah's pictures, then "slide them together"; a slip on a word shows the picture of the first letter he is
not solid on yet (quest.js `pegsOf`); `tests/play-lessonfix.js` checks it in the lesson. When the door goes, play-pegs and
play-fixpeg (the old practice's screens) go with it. Removal
waits for the HoS look at the preview.
