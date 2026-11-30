# Pattern watch (Round 2, HoS 2026-11-29)

**Why:** in Round 1 every builder took the same easy path and 250 lessons became one routine. This page stops a NEW routine from forming between units. The coordinator updates it every 3 hours from all Round 2 lessons (those with `style:`) on main and in open pull requests. Builders read it before planning a unit and plan toward the under-used kinds that fit their skill.

**AVOID NOW** (THE CAPPED LIST; since master prompt 4.3 (HoS 2026-11-30) the check enforces most of it for new and changed lessons). Updated 2026-11-30 10:20 from a count of all 163 live Round 2 lessons and the 34 in open pull requests. "Since 4.3" below = the 43 lessons that went live after pass 8 plus the 34 in open pull requests (77 lessons, almost all planned or fixed under 4.3):
- **NEW: storymap and cloze in every other lesson.** Since 4.3, storymap is in 34 of 77 lessons (first or last Try it in 21) and cloze in 36 of 77. They are taking the organizer's old place. Use a storymap only for a story's parts or a problem's steps, and a cloze only where the missing word IS the skill.
- **The reading organizer** is still in 34 of 77 lessons since 4.3 (83 of 163 live), mostly a web or chain used for rules that are not a main idea or steps (the sample LANG.MECH.L06.02 puts three spelling rules in a "main idea / detail" web). The check `orgmix` allows it in at most half a unit; A4: only where its shape is the idea.
- **write and sort in most lessons:** write in 50 of 77 since 4.3 (still the most-used kind; last Try it in 14), sort in 39 of 77. At most one sort or match screen, only when sorting IS the skill.
- **Guess buttons on the opening:** 24 of 77 since 4.3 (never two in a row). **"What's wrong?" openings:** 5 since 4.3 (the check `wrongmix`: one per unit). **Notice** is now the most-used opening (18 of 77).
- **Empty reading panels:** still seen in all three samples this pass (one line over white space on most Try it screens). A10: the left panel holds the passage, the data or a real picture.
- **Fixed by 4.3 (keep it so):** real pictures on the opening went from 1 of 120 to 60 of 77 since 4.3; the move card went from 100 of 120 to 7 of 77.
- **Words:** the check `wordy` / `short` (A3b): blocks of 12/20/30/40 words, sentences of 6 (K-1) and 8 (Grades 2-3) words.
- Still capped (prompt only): tiles at most one screen; the frog hop; "put them in order" strips; the "card left, tiles right" screen on more than half a lesson; one theme word on every screen (the sample MATH.OPS.L05.04 has matzos on 7 of 8 screens).

**Shares** (2026-11-30 10:20; live = 163 live Round 2 lessons, 818 screens; since 4.3 = 77 lessons, 378 screens):

| | Used most | Reach for these (barely used since 4.3) |
|---|---|---|
| Activity kinds (screens) | live: write 115, organizer 83, sort 74, cloze 62, findall 60, tiles 58, storymap 50, evidence 41, dictation 39, edit 30. Since 4.3: write 51, sort 39, storymap 34, cloze 36, organizer 34, evidence 29, dictation 22 | the newest kit kinds, used 0-2 times since 4.3: lines, ruler, polygon, coins, numberline, balance, scene3d, area, clock, sequence, partition and protractor (once live), label, graph, barmodel |
| Opening kinds | live: notice 30, puzzle 23, story 17, mystery 17, whatswrong 15, riddle 14, wouldyou 11, predict 10 | a sound, a map, a real object, compare, odd one out; no buttons |
| First Try it | live: organizer 24, write 18, storymap 17, evidence 11, edit 11. Since 4.3: organizer 11, storymap 9, evidence 8, timeline 7, write 7 | label, graph, blocks, a new kit kind |
| Last Try it | live: write 54, sort 15, findall 14, storymap 12, dictation 11. Since 4.3: write 14, storymap 12, dictation 9, evidence 7, sort 7 | a model he finishes, a label, a graph, a teach-it-back |
| Styles | live: workshop 33, discover 28, build 27, story 26, mission 14, levels 14, case 13, teachback 6, immersive 2 | teachback, immersive |

**Samples for the HoS** (replaces the Flyby): `docs/samples/<date>/`, 3 newly live lessons each pass, both sizes, plain notes. The newest: `docs/samples/2026-11-30c/` (MATH.OPS.L05.04, LANG.MECH.L06.02, WRIT.RES.L04.02).

**The 5 most recent Round 2 lessons (for the bored-boy test, A6):** MATH.OPS.L05.04, .05 (#842), LANG.MECH.L06.02, .03 (#876), LANG.GRAM.L06.04 (#874). Screens: docs/screens/G4-MATH.OPS/, docs/screens/G5-LANG.MECH/, docs/screens/G5-LANG.GRAM/ and docs/samples/2026-11-30c/.

**Kit kinds just DONE** (2026-11-30 10:20; every lesson uses one where it fits the skill, A4): no new kind went live since 07:45. Live: **write missing-word and order checks** (#860, #857), **scene3d see inside** (#835), **numberline** (#839), **ruler** (#781), **polygon** (#787), **lines** (#813), **scene3d part 2** (#802), **edit weak-word mode** (#808), **balance**, **clock**, **voice**, **coins**, **sequence**, **area**, **edit**, and before them write, label, organizer, barmodel, graph, fbar, scene3d. Player: a real opening picture now leaves the question and its buttons on a Chromebook screen (#872). Open: partition (#798), protractor (#881), the write fix for sentence starters (#871, test failed). Not started: write math mode, share, longdiv (KIT-WISHLIST 24-26).
