# Snowline: fresh review 9 (independent reviewer, 2026-12-18)

**Version:** 3ed06027b (review 8 MUST 1-2 fix + crystal twist wording). All runs on the served build at localhost:8793 (game.js, help.js, world.js, bank.js, ws-bank.js, snow.css and stage.js matched the worktree byte for byte). Chromium, deviceScaleFactor 1, speech replaced by a fake voice that logs what it says, banners logged by a page watcher, race state polled every 50 ms. The reviewer never built Snowline and did not write reviews 1-8.

**Played (screenshots in the reviewer's scratchpad, shots9/; not in the repo):**
- r1, strong boy, 1366, ?lv=G4U13&m=4 (crystal slope), **no speed=**, 2-4 s an answer: 3 crystals + the catch, **spare miss**, 2 stretch misses. **Won** (sled 78%, him 87%). The spare miss really saved him.
- r2, steady boy, 390, ?lv=WS21&m=2 (rush slope), **no speed=**: caught the sled (1 point, no spare), 1 stretch miss. **Won** (80% to 87%).
- r3, mixed boy, 1366, ?lv=G5U9&m=5 (rush), **no speed=**: lost 2 twist gates, sled got away, **no head start**, 1 stretch miss. **Won** (82% to 87%).
- r4, shaky boy, 390, ?lv=G1U8&m=1 (whiteout), **no speed=**: caught (1 point), 2 stretch misses. **Lost** (sled at the flag, him 80%).
- s1 (1366, WS22 rush, speed=40): caught; banner "A head start! The sled starts behind you. 3 earns a spare miss." 1 miss, won.
- s2 (390, G4U1 crystal, speed=40): 2 crystals + catch = spare; 3 stretch misses: **lost**. s3 (390, G1U8, speed=40): 4 read misses, miss card and How to do it each time. p5 (390, G5U26, 1.5-2.5 s): every gate shot as it armed.
- Race rule holds in every run: clean/1 miss win, 2 lose, spare -> 2 win, 3 lose. No page errors in 8 runs, never two banners at once, every race line in STAGE.told was spoken. `node v2/tests/snowline.js`: 28 ok, no FAIL.

**Bank (node, loaded as v2/tests/snowline.js does, mountains 1, 2, 4, 5: 5,650 items, 1,361 sorts and finds, 644 blanked):**
- Key on the first gate 33%. Blanked sorts with "look/see": 0. Examples naming the item: 0. Meaning sorts with "slowly", "sound" or a sound line: 0. Sorts/finds whose question card has no rule: **14, all meaning sorts** (G4U27#25-32, G5U17#40-45), and each shows **"Read the word." twice** (step 1 and step 2).
- Read misses: of 5,054 wrong-gate pairs, 3,357 now get a "has X, not Y" line, but **619 of them (498 items) cut through a sound** (checked against the game's own sound split, H.sounds).
- About 64 sorts kept whole can be done by matching letters (e.g. G4U13#34-38 stage/badge/judge with ge/dge gates, WS20#20-26, G5U13#32-44, G5U28). 52 finds name letters he can see (WS19#21-24, WS28#32-37, G5U20#31-50, G5U24#31-38). Rhyme: key alone shares the last two letters in 221 of 440 (50%).

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, a line per slope at the end (r1-z-end "Seforim reach the cheder."). Same painting every slope; cargo waits on SNOW4 (art). A lost race still ends "Blankets reach the hollow." (r4-z-end). |
| 2 | Suspense | 3 | The race is real and close at a boy's pace (78-82% vs 87%; r4 lost at 80%). On crystal slopes the head start now saves a miss (r1). On rush and whiteout slopes (2 of every 3) the catch is the only point, so it never changes anything, and the screen says it does (MUST 2). |
| 3 | Movement | 4 | Carving, tumble into the snowbank, the sled beside him (r1-m18-miss, s1-b-head-g16). |
| 4 | Graphics | 4 | Painted world and cast. Level 5 labels still about 8 px when they arm on a phone (p5-montage: spectator, transport, telescope, misguide). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, his gate struck out beside the right one, the gate comes back. |
| 7 | Something new | 4 | Whiteout, rush, crystals, chase, race, spare miss. |
| 8 | Progress | 4 | Trail bar with the village, race strip, stars, saved place. |
| 9 | Sound | 4 | Every race line spoken; the 1-2 point "A head start!" banner is not spoken. Browser voice. |
| 10 | Skill | 3 | Every sort has a rule now. But the new read-miss line teaches the wrong letters on 498 items, worst in the digraph and vowel-team units it is meant for (MUST 1). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 3 | On a phone an outer gate board leaves the screen as the gates come close (MUST 3). "The sled is pulling ahead!" still covers How to do it at 1366 (r3-m19-miss), and the miss card still hides the race strip on both sizes (r1-m18-miss, r2-m19-miss). |
| Correctness | 3 | No wrong key in 5,650 items, but 619 wrong "has X, not Y" lines (MUST 1), and a false banner on 2 of 3 slopes (MUST 2). |
| Excitement | 4 | All four paced races ended within a gate or two of the flag. |
| Fun | 4 | The race matters; the spare miss is a real reward on crystal slopes. |
| Feel | 4 | Instant and juicy. |

## Review 8 notes: fixed or not (as I saw them)
**MUST 1** (head start does nothing): **fixed on crystal slopes only.** 3+ points earn a spare miss (r1 won with 2 misses; s2 lost with 3). But on rush and whiteout slopes he can only ever get 1 point, and with 1 or 2 points the race strip still starts level (r1, r2, s1: sled 3-11%, him 4-14% at 1.5 s). See MUST 2.
**MUST 2** (help): (b) no-rule sorts: **fixed** (WS24, G4U13 dge, G5U5 have their unit rule). (c) meaning sorts: **fixed** for "slowly" and the sound line, but now "Read the word." twice. G5U17 still "Think what it means" (no prefix hint). (a) read misses: **a line is added, but it is often wrong** (MUST 1).
**SMALL:** 3 (strip hidden, banner on How to do it): **open** (r3-m19-miss, r2-m19-miss). 4 (sound-alikes by letters): **open**. 5 (finds by looking): **open**, 52. 6 (G5U5#48 "re + turn: return."): **open**. 7 ("You caught it before"): **fixed**, but its new words are false (MUST 2). 8 (G4U13 cage c·a·g·e): **open**. 9: open.

## NOTES
**MUST (each blocks a 4):**
1. **The read-miss line splits sounds and teaches the wrong letters.** help.js diffOf compares letters, not sounds. 619 of 3,357 lines (498 read items) cut a digraph or vowel team. Seen on screen (s3-miss-montage, G1U8, the ch/sh/th/wh/tch unit): "Match. It has c." (match vs math: tch vs th), "When. It has w, not t." (when vs then: wh vs th), "Rich. It has ric, not dis." (rich vs dish), and s2-m18-miss "Stuck. It has tu, not o." In How to do it the sound line "wh · e · n" sits right above "when has w, not t" (s3-m3-how). More: G1U7#1 "shop. It has s.", G1U13#5 "coat. It has o.", G1U12#4 "bee. It has e, not d.", G1U15#5 "cart. It has r.", WS14#6 "chief. It has c, not t."
   - Fix: widen the difference to whole sounds of both words (H.sounds), so it says "wh, not th", "oa", "ee, not ed". Where the two words differ in more than one sound, or the split is unsure, say no letter line (keep the sound line). Test: no "has X, not Y" whose X or Y edge falls inside a sound of either word.
2. **The head start is still empty on 2 of every 3 slopes, and the banner says it is not.** Points come only from crystals (crystal slopes c1, c4, c7) and the catch, so on rush and whiteout slopes the most he can have is 1: no spare miss, ever. Yet at 1366 he is told "The sled starts behind you. 3 earns a spare miss." (s1), and the strip starts both level (game.js tick: its = sp / need, so a head start only slows the sled a little). Also the crystal banner says "Get all 3 for a spare miss", but 2 crystals and the catch already earn it (s2).
   - Fix: give rush and whiteout slopes their own points (each first-try right gate in the twist = 1, as crystals are), so the catch can reach a spare everywhere; draw the sled behind him at the start by the head start (its = (sp - head) / need, clamped at 0); say exactly what earns the spare. Test: a caught rush slope with 3 twist gates right has a spare; with 1-2 points the strip shows the sled behind at the start.
3. **On a phone an outer gate leaves the screen as it comes close.** When the board words are big enough to read, the camera follows him and the third board is cut: r2-b-head-g18 ("orse", horse), s2-b-head-g17 (left board gone, "cash" cut on the right). At arm time all three fit but are small (p5-montage). Keep all three boards inside 390 px at the reading distance (narrower lanes or a camera that does not follow sideways on a phone).

**SMALL:**
4. Miss card hides the race strip; "The sled is pulling ahead!" lands on How to do it at 1366 (r3-m19-miss) and on the trail bar on a phone (r2-m19-miss).
5. Meaning sorts show "Read the word." twice (G4U27#25-32, G5U17#40-45); G5U17 should say "Find the prefix re. What does it add?"
6. About 64 sorts kept whole are done by matching letters (G4U13#34-38, WS20#20-26, WS11#24, WS14#21, G4U4#33, G5U13, G5U28); 52 finds name letters he can see (WS19#21-24, WS28#32-37, G5U20#31-50, G5U24#31-38; r2-m19-how "Find the letters ou side by side"). G5U9 contractions (r3-q3-how "you've: Which short ending" with 've on a gate).
7. G5U5#48 example "re + turn: return." in an er/ir/ur sort; its missSay reads "word: or or ear."
8. G4U13 cage sound line c·a·g·e (splits ge). Contractions (we've/we're) get no difference line (r3-m19-miss heading "We're.").
9. The 1-2 point "A head start!" banner is not spoken. A lost race end card names the cargo as delivered (r4-z-end).
10. Still open: Level 5 labels small on a phone, title card, browser voice, crystal tint, rhyme 50%, cargo (SNOW4).

## Best 20 seconds
r1 at 1366, at a boy's pace: three crystals, "You caught the sled!", then "A big head start! You can miss two and still win." He tumbles twice in the stretch, the sled pulls ahead, and four clean gates carry him over the line first (78% to 87%). The twist finally pays.

## Dullest 20 seconds
s1 and r2 on rush slopes: "You caught the sled! A head start at the end.", "A head start! The sled starts behind you. 3 earns a spare miss.", and the strip shows them side by side. He can never get 3 here, and the catch changes nothing.

## Screenshots (reviewer's scratchpad, shots9/)
r1-b-head-g16, r1-m17-how, r1-m18-miss (strip hidden), r1-m18-how, r1-q6-how, r1-z-end, r2-b-head-g18 (board off the edge), r2-m19-miss, r2-m19-how, r2-m3-how, r3-q3-how, r3-m19-miss (banner on How to do it), r3-m19-how, r4-b-race-g24, r4-z-end, s1-b-head-g16, s2-b-head-g17 (boards cut), s2-m18-miss (tu, not o), s3-miss-montage (wrong letter lines), s3-m3-how, p5-montage (Level 5 labels at arm).
