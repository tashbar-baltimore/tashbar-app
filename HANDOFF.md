ROW: G-K2 · WORK BRANCH: claude/work-game-G-K2-1 · GATE REACHED: 1 (gate 2 sample built on the kit; fresh review next)

DONE
- Claimed G-K2 (lock claude/claim-game-G-K2, session https://claude.ai/code/session_012aQwkz9B1hYghUaQ3RKNTm).
- Gate 1 PASSED (9th fresh review, 2026-12-03): docs/games/designs/G-K2.md. Reviews 1-8 rejected and each fix is in the git log (lookalike -> fixed sky of word families; Kodesh; coverage; BOTH = evidence only; boss rounds and chapter goals; only words each lesson teaches; no pasuk with a Name, even in part or as a run of words).
- Chapter 1 server side: src/GameStars.js (GC_GAMES.stars, levels A1-A4 = LK.CHU.L02.02-L02.05, 80 items, masters {}), tests/lib/gamestars.js (registered in tests/run.js): one right answer per item, fixed sky, taught-words list per rung, letter and day finds, made-order traces, phrases only from the 7 listed pesukim, no word pair from any pasuk with a Name (RUNS from tools/stars-runs.js over the whole Tanach), ladder order, evidence only.
- docs/games/COVERAGE.md row for LK.CHU.
- Chapter 2 server side: levels B1-B5 (LK.CHU.L03.01, L03.02, L03.03, L03.07 x2), 100 items; families The Roots, The Tails, Numbers, the Two Times (time-ring); each level has an `ask` (the panel question); TAUGHT now holds L02.06-L03.07 (a word may have more than one taught meaning); new test checks: one right family per word in a level, root/tail/flip finds and counts recomputed, count items; RUNS regenerated. 180 items in 9 levels pass.
- Chapter 2 review 1 REJECT fixed (יִהְיֶה is "it will be", in L03.03's no-flip bin: out of B3; B5 Day rows no longer hold מַיִם).
- Chapter 3 C1-C3 (L04.02 whose-tails, L04.03 the Doers, L04.04 the road to Charan and the seventh day): families extended (Tails my/your (one)/our/your (all)), new The Doers, The Road to Charan, The Seventh Day; lit phrases from Bereishis 28:10 and 28:11 (no Name in either; added to PESUKIM). 240 items in 12 levels pass.
- Chapter 3 review 1 REJECT fixed: 'and He rested' (not 'He rested'); מְלַאכְתּוֹ no longer a star in The Seventh Day (it is 'his or its' in B2); 'your (one person)' and 'your (all of you)', the lesson's own words; שָׁמָעְנוּ spelled as the lesson spells it. B3 and B5 fixes PASSED. Review 2 of C1-C3: content sound; spellings now as the lessons write them (תִּתֶּן, אֶעֱזׇבְךָ, בְנִי, בְשָׂרֵנוּ). Chapters 1-3 (A1-C3) reviewed.

NEXT
1. Banks A1-C3 (chapters 1-3, L02.02-L04.04) are done and reviewed. Later banks wait for their lessons: no lesson data yet for LK.CHU.L04.07 (C4-C5) or L05.03-L06.06 (chapter 4) in src/OneBiteDataKodesh.html; when one lands, add its TAUGHT row first, then items, stars-runs, a fresh review.
2. Gate 2: a fresh reviewer scores the sample with the gate 5 briefs (art director + player and teacher); fix and re-review until every score is 4 or 5; then its pictures become the APPROVED PICTURES. Then tools/screens/star-chart.js (look harness, gate 6). Known gaps: no Reb Tuvia picture yet (order from the HoS's image account); taps on a sky star pick it (its key below does the same); the swing is one move for now, the two-step swing (family, then star) is a later scene.
3. GK_REGIONS 'study' games: add 'stars' only in the game's pull request (gate 6, label hold).
- Gate 2 sample built (2026-12-03), on the game kit (merged from G-KIT, pull request #1322): src/GameStarsUI.html (TLGAME 'stars'): the Study Hall roof at night (slate, stone parapet, brass scope on a pier, lantern), the Golden City below with lit windows and gold domes, the Milky Way and a new moon; the FIXED chart (every family at its place, faint family lines, gold family names); each item his 4 keys glow in the sky with their English names, the scope and camera swing to frame them in the free part of the screen (not under the panel or the keys); a right answer lights the star gold, flares, and the family's bright line runs through it; a miss dims his star red and shows where the word lives; recall hides the family's names; TLVoice says the question once when it changes (English only). Flat version: the same roof and chart in 2D (reduced motion or no WebGL). Core: optional label(choice, item) and keys: 'big' (48 px keys, 40 px on a phone; CORE-API.md). The kit's page check passes for stars at both sizes (px 48/40, 33 answers a minute, feedback 9 ms, miss held 2.2 s).

DECIDED
- Game id `stars`, The Star Chart, guide Reb Tuvia, island The Study Hall (observatory on the Study Hall roof). Look A (HoS).
- Mechanic: a fixed sky; each constellation a family; swing to the family (the sort), then the star (the meaning). Hebrew stars never move; nothing built from holy letters.
- Ladder = LK.CHU in curriculum-index id order; meaning rungs stay lessons; L02.06 (who speaks) stays a lesson; trop is not in this game (HoS, G-K3).
- LK.CHU is BOTH: masters {} (GAME-PLAN section 8, decision 2); every answer is evidence.
- Chapter 1 families: Day 1 light/day/night, Day 2 sky, Day 3 land/a tree (the L02.02 lesson's own sort); The Waters (water); front letters; said/happened lamps; Days 4-6 dim until later rungs.
- Kodesh: phrases only from Bereishis 1:13, 1:15, 1:19, 1:23, 1:30, 2:1, 2:6; other items are rows of single words that never repeat a word pair from a pasuk with a Name.

OPEN
- HOS QUESTION (for the pull request): Hebrew read-aloud from Ashkenazi recordings (G-K3 list), or no read-aloud of the Hebrew word until they exist?
- Kit B11 ladder check must read LK ladders from the curriculum index (Placement.js has none): tell G-KIT.
- For the lesson track (not this game): the L02.02 lesson spells לָיְלָה and שָׁמָיִם (pausal forms); the game uses לַיְלָה and שָׁמַיִם.

RUN
- node -e 'console.log(require("./tests/lib/gamestars.js").server())'   (the game's server checks)
- node tools/stars-runs.js <OSIS Tanach folder>   (after any bank change: copy its output into RUNS in tests/lib/gamestars.js; the Tanach text is never stored here; the Open Scriptures Hebrew Bible wlc/ folder works)
