# Snowline: fresh review 8 (independent reviewer, 2026-12-18)

**Version:** bd3dcaf50 (review 7 MUST 1-2 fix). Runs 1-4 and s1-s2 on the served build at localhost:8793 (game.js, help.js, world.js, bank.js, ws-bank.js matched the worktree byte for byte). s3 ran on a fresh build of the same commit (site9, port 8796) after the first server went down. Chromium, deviceScaleFactor 1, speech replaced by one fake voice that logs what it says, a page watcher logging banners, race state polled every 50 ms. The reviewer never built Snowline and did not write reviews 1-7.

**Played (screenshots in the reviewer's scratchpad, shots8/; not in the repo):**
- r1, strong boy, 1366, ?lv=G4U18&m=4 (whiteout), **no speed=**, 2-4 s an answer: clean, caught the sled. **Won**: strip at the end sled 66%, him 86% (about 1.5 gates).
- r2, steady boy, 390, ?lv=WS14&m=2 (crystal), **no speed=**: miss at gate 5, 3 crystals and the catch, **1 miss in the stretch. Won**: sled 76%, him 87%.
- r3, mixed boy, 1366, ?lv=G5U26&m=5 (crystal), **no speed=**: **missed all 3 twist gates** (no crystals, sled got away, no head start), **1 miss in the stretch. Won by a nose**: sled 82%, him 87%.
- r4, shaky boy, 390, ?lv=G1U11&m=1 (rush), **no speed=**: caught the sled, **2 misses in the stretch. Lost** ("The sled got there first."), sled at the flag, him 80%.
- s1 (1366, G4U13, speed=40): biggest head start (3 crystals + catch), 2 stretch misses: **lost** (him 86%, sled at the flag). How to do it on 3 sorts and on 2 missed sorts.
- s2 (390, G4U27 meaning sorts, speed=40): 2 sorts missed on purpose, How to do it before and after. s3 (390, G5U9, speed=40): Level 5 gate labels.
- No page errors in 7 runs. Never two banners at once. Every race line was spoken (STAGE.told and the voice log agree). `node v2/tests/snowline.js`: no FAIL.

**Bank (node, loaded as v2/tests/snowline.js does, mountains 1, 2, 4, 5: 5,650 items, 1,361 sorts and finds, 644 blanked):**
- Every key on a gate, 3 gates each, key on the first gate 33%. Blanked sorts that say "look" or "see": **0** (was 43). Question-card examples that contain the item's word: **0** (was 13). Meaning sorts that say "sound": **0** (was 14).
- Sorts and finds where every step is generic ("Say X slowly.", "Which gate fits the sound you hear?", "Ski the gate that fits it."): **21, the same 21 ids as review 7**. 14 of them (G4U27#25-32, G5U17#40-45) now get "Read the word. Think what it means." The other **7 still teach nothing**: WS24#19-20, G4U13#35-38, G5U5#48 (the builder counts 3).
- Read items: 1,056 of 2,527 have no sound line, so the miss card and How to do it after a miss show only "bees." and the same 3 steps for every word (MUST 2).
- Rhyme: the key is still the only gate that shares the word's last two letters in 221 of 440 (50%).

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, a line per slope at the end (r1-z-end "Warm coats reach the hollow."). Every slope still ends on the same painting; the cargo waits on SNOW4 (art, not a builder fault). After a lost race the end card still says "Milk reaches the hollow." (r4-z-end). |
| 2 | Suspense | 3 | The final race is now real and close at a boy's pace: r3 won by a nose, r4 and s1 lost by a hair. But the twist's prize does nothing: a head start cannot change any race, and the strip does not even show it (MUST 1). |
| 3 | Movement | 4 | Carving, tumble, the sled beside him in the twist and the stretch (r1-b-stretch-g16). |
| 4 | Graphics | 4 | Painted world and cast. Level 5 labels still small at first sight on a phone (s3 gates "fixes sixes mixes"); the outside gate boards touch the phone's edge (r4-b-head-g16, r2-b-head-g18). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, his gate struck out next to the right one, the gate comes back (r2-m19-miss). |
| 7 | Something new | 4 | Whiteout, rush, crystals, chase, race. |
| 8 | Progress | 4 | Trail bar with the village, race strip, stars, saved place. |
| 9 | Sound | 4 | Every race line spoken. Still the browser voice. |
| 10 | Skill | 3 | Big gains (no "look" on blanked sorts, no answer in examples). Left: 7 sorts with no rule, meaning-sort help that spells sounds, and read-item misses that teach nothing about the word (MUST 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Lively. "The sled is pulling ahead!" lands on the miss card's How to do it button at 1366 (r3-m20-miss), and the miss card hides the race strip on both sizes during a stretch miss (SMALL 3). |
| Correctness | 4 | No wrong key in 5,650 items. The review 7 faults are gone. Left: SMALL 6 and 7. |
| Excitement | 4 | Three of the four paced races ended within a few percent of the flag. |
| Fun | 4 | The race at the end matters; two misses really lose. |
| Feel | 4 | Instant and juicy. |

## Review 7 notes: fixed or not (as I saw them)
**MUST 1** (2 misses could win): **fixed.** The race is now decided by gates (game.js passed(): win only when faced <= 6). r4 and s1 lost with 2 misses, s1 with the biggest head start; r2 and r3 won with 1 miss, r3 with no head start; r1 clean won by about 1.5 gates. Side effect: see MUST 1 below.
**MUST 2** (help): **mostly fixed.** (b) "Look for" on blanked sorts: fixed ("Think: is it ai, ay, or the rest?"). (d) the item as its own example: fixed. (c) meaning sorts: the question card no longer says "sound", but it opens with "Say prince slowly." and the miss card's How to do it still spells "p·r·i·n·c·e" with the i in red (s2-m2-how; 9 items, G4U27#25-37). (a) no-rule sorts: 7 left (see above).
**SMALL:** 3 (banners over gate words): **fixed for gates** (they wait for the banner), but see SMALL 3 below. 4 (strip): lined up by gates now, but a head start is not shown (MUST 1). 5 (sound-alikes done by matching letters): **open**, the same 16 (WS20#20-26, WS11#24, #28-30, WS12#20, WS14#21, WS18#25, #27, G4U11#34, G5U5#41). 6 (phone edge): **better**, boards still touch the edge. 7 ("You caught it before"): **open** (r1 banner log, 1366). 8: G5U5#48 example still "re + turn: return." in an er/ir/ur sort; G4U2#32 fixed. 9: open.

## NOTES
**MUST (each blocks a 4):**
1. **The head start is a promise with nothing behind it.** The twist says "Catch it: 2 of these 3 right" and then "A head start at the end", and crystals say "A head start on the sled". But the race is won only when faced <= 6 (passed(), line 353), so `head` (stretchStart, up to +0.48 on `need`) never changes a win or a loss. The strip starts both at 0 even with 3 crystals and the catch (r2-b-head-g18, s1-b-head-g20). The boy who wins the twist gets nothing he can see or feel.
   - Fix (keeps "clean and 1 miss win, 2 lose"): show it. Start the sled behind by the head start on the strip and in the world (its = (sp - head)/need), so he begins the stretch ahead and sees the crystals working. Or make it worth something real that is not money, for example a missed stretch gate that does not count as a step for the sled once, said plainly ("Your crystals saved a miss!"). With that option 2 misses still lose, so take care with the rule.
   - Test: with a head start the strip shows him ahead at the start of the stretch; with none, level.
2. **Help after a miss still does not teach on many items.**
   - (a) Read items (45% of the bank): for 1,056 reads there is no sound line, so after a miss he sees "bees." and the same 3 lines for every word: "Say the word slowly. Touch each sound... Ski the gate with those sounds." (r2-m5-how, WS14#18 bee/bees). Add one line that compares his gate with the right one ("bee, bees: bees has s at the end"; "stripe, scrape: scr at the start").
   - (b) 7 sorts with no rule on the question card: WS24#19-20 (paw, jaw), G4U13#35-38 (badge, wedge, bridge, judge: "Does c say s? Is it a short vowel, then dge?" is shown for cage, G4U13#32 (s1-q1-how), but dropped for the dge items), G5U5#48.
   - (c) Meaning sorts: no "Say prince slowly." first step, and no sound line on the miss card (s2-m2-how). G5U17 prefix sorts: "Find the prefix re. What does it add?" fits better than "Think what it means".
   - Test: every miss card for a read names a difference between the two gates; no meaning sort shows a · sound line or "slowly".

**SMALL:**
3. During a stretch miss the miss card hides the race strip on both sizes (r3-m20-miss, r2-m19-miss), so he never sees the sled pass him; and "The sled is pulling ahead!" covers the miss card's How to do it at 1366 for 1.6 s (r3-m20-miss). Keep the strip above the miss card, and put the banner below it.
4. Sound-alike sorts kept whole are done by matching letters (the same 16 as review 7, list above). Leave them out of the sort, or give a meaning clue.
5. Finds whose question names letters he can see ("Which word has ence at the end?", ignorance/dependence/brilliance, r3-b-stretch-g19) are done by looking. Blank or say the word, as with the sorts.
6. G5U5#48 w___d: question-card example "re + turn: return." is a prefix rule in an er/ir/ur sort.
7. 1366 head-start banner after the catch with no crystals: "You caught it before: a head start!" (r1). Say "You caught the sled: a head start!"
8. G4U13 miss card sound line marks the vowel (c·**a**·g·e, **ou**·n·c·e), not the ge or ce he sorted, and splits ge into g·e (s1-m1-how, s1-m6-how).
9. Still open: Level 5 labels small on a phone (s3-g4-gates), boards touching the phone's edge (r4-b-head-g16), the title card, the browser voice, the crystal tint, rhyme 50%, the cargo (SNOW4).

## Best 20 seconds
r3 at 1366, at a boy's pace: all three twist gates lost and the sled got away, one more miss in the stretch, "The sled is pulling ahead!", then four clean gates and over the line just in front of the horses (82% to 87%).

## Dullest 20 seconds
r2 on a phone: three crystals, "Caught it! A head start.", "A head start!", and then the strip shows the sled and him side by side on the start line. The race goes exactly as it would have with no crystals.

## Screenshots (reviewer's scratchpad, shots8/)
r1-q2-how, r1-b-stretch-g16, r1-z-end, r2-b-head-g18 (no head start on the strip), r2-b-pull-g19, r2-m19-miss, r2-m5-how (read miss teaches nothing), r3-b-stretch-g19 (find by looking), r3-m20-miss (banner on How to do it, strip hidden), r3-m9-miss, r4-b-head-g16 (board at the edge), r4-b-race-g22, r4-z-end, s1-q1-how (dge rule shown for cage), s1-m1-how, s1-m6-how, s1-b-head-g20, s2-q2-how, s2-m2-how (p·r·i·n·c·e on a meaning sort), s3-g4-gates.
