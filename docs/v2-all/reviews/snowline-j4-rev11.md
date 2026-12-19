# Snowline: fresh review 11 (independent reviewer, 2026-12-19)

**Version:** 037241494 (review 10 fixes). Played on the served build at localhost:8793. game.js, help.js, world.js, bank.js, ws-bank.js, snow.css and stage.js are the same as the worktree, byte for byte. Chromium at deviceScaleFactor 1, a fake voice that logs each line, and a page watcher for banners and the race. This reviewer never built Snowline and did not write reviews 1-10.

**Played (screenshots in the reviewer's scratchpad, shots11/; not in the repo):**
- r1: steady boy, 1366, ?lv=G5U17&m=5 (whiteout), **no speed=**, 2-4 s an answer. 2 read misses, 3 of 3 twist gates, caught the sled, spare miss, 1 stretch miss. **Won** (strip 87 to 66).
- r2: steady boy, 390, ?lv=G4U10&m=4 (rush), **no speed=**. 2 read misses, missed the first rush gate, then 2 of 3 (caught, spare), 2 stretch misses. **Won**, 86 to 78. The spare saved him.
- r3: 1366, WS16&m=2 (crystal), speed=40. 1 crystal, the sled got away, 1 stretch miss. **Won** (one miss wins).
- r4: 390, G5U26&m=5 (crystal), speed=40. 3 read misses and a sort miss, 2 crystals, caught (spare), 2 stretch misses. **Won**, 85 to 77.
- r5: 1366, G4U2&m=4 (crystal), speed=40. 3 crystals, caught, 2 stretch misses. **Won.**
- r6: 390, G1U8&m=1 (whiteout), speed=40. Missed 2 twist gates (1 point, no spare), 2 stretch misses. **Lost**, sled 88 to 80. End: "Slope marked! The sled got there first. Beat it next time." (r6-z-end).
- The race rule held in all 6 runs. No page errors, never two banners at once, every race line was in STAGE.told. `node v2/tests/snowline.js`: 28 ok, exit 0.

**Bank (node, loaded as v2/tests/snowline.js loads it, mountains 1, 2, 4, 5):** Level 4-5: 1,628 read items, 3,256 wrong picks. "ship: sh, i, p." is now on 133 read items (was all 1,628). **1,551 wrong picks (48%) still show only the word**, and the generic Remember "Say each sound. Find the letters for each sound." is on 2,124 (65%). **539 wrong picks (17%) get "It has X" where X is in his own pick too** (committee/commit "It has mit", drain/chain "It has ai", cash/crash "It has a"). No pile line is false of the right word. Sound lines still split a silent letter in 15 items (below).

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, a cargo line per slope ("Medicine reaches the doctor.", r1-z-end), an honest lost end (r6-z-end). The cargo pictures still wait on SNOW4 (art). |
| 2 | Suspense | 4 | The twist and the catch matter; at a boy's pace he won 86 to 78 only because of the spare (r2). |
| 3 | Movement | 4 | Carving, tumble, the sled beside him and ahead after a miss (r3-m12-miss). |
| 4 | Graphics | 4 | Painted world; Level 5 boards readable on a phone (r4-g8-near). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, his gate struck out beside the right one, the gate comes back. |
| 7 | Something new | 4 | Whiteout, rush, crystals, chase, race, spare miss. |
| 8 | Progress | 4 | Trail bar, race strip, stars, saved place. |
| 9 | Sound | 4 | Every race line spoken. Browser voice. |
| 10 | Skill | 3 | On Levels 4-5 half the read misses still teach nothing about the unit, and some lines name a part his pick also has (MUST 1). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | The race strip now stays in sight above the miss card and How to do it on both sizes (r1-m21-miss, r2-m22-miss, r4-m25-how). |
| Correctness | 3 | No wrong key. But silent letters still show as sounds in the silent-letter unit itself (MUST 2), and 539 lines give a "reason" that is true of his wrong pick too (MUST 1). |
| Excitement | 4 | 4 of 6 races were decided in the last two gates. |
| Fun | 4 | The catch and the spare pay on every slope. |
| Feel | 4 | Instant and juicy. |

## Review 10 notes: fixed or not (as I saw them)
**MUST 1** (Level 4-5 read misses): **partly fixed.** Good where it lands: "Overwhelm. It has over." (G5U17, r1-m6). But the items review 10 named are unchanged: spoonful (G4U10#4) and unusual (G5U17#0, r1-m5-miss) show only the word; illness/darkness (G4U10#0, r2-m3-miss) and carefully/refill (G4U10#9, r2-m22-miss) in a -ness/-ful unit show only the word plus "Touch each sound as you say it." dismiss now says "It has miss" (G5U26#19), which is no help when he skied "miss". The fix also made new empty lines (539, see MUST 1).
**MUST 2** (silent letters in the sound line): **partly fixed.** augh, ough, ould, alk and the odd words are right now. Review 10's own test still fails: s·t·r·ai·g·h·t (G4U2#18, G4U8#14). Open: gn and sc in WS16, h·a·l·f, c·a·l·f (G5U1#27-28), s·c·ie·n·c·e (G5U20#22, G5U26#22), s·c·e·n·e (G4U3#8, #36).
**SMALL:** 3 (strip hidden; banner over How to do it): **fixed** (looked at 1366 and 390). 4 (head-start wording): **open** ("A head start! 3 points earn a spare miss." at the stretch, r3, r6). 5 (finds by looking): **open**, 65 finds (G1U8#12, r6-m21-how). 6 (G5U5#48 "re + turn: return." in an er/ir/ur sort): **open**. 7 (G4U13 lowercase "page: Sort by ..."): **open**. 8: **open**.

## NOTES
**MUST (each blocks a 4):**
1. **Level 4-5 read misses: half teach nothing, and 17% "explain" with a part his pick also has.** 1,551 of 3,256 wrong picks show only the word; 2,124 get the generic "Say each sound. Find the letters for each sound." In suffix, prefix and root units that is Grade 1 advice (r2-m3-how, r2-m22-how, r1-m5-how). And 539 show "It has X" when his own word has X too: committee/commit "It has mit" (G5U26#17, r4-m25-how), dismiss/miss "has miss" (G5U26#19), drain/chain "It has ai" (G4U2#6), soothe/booth "It has oo" (G5U3#11), scent/scene "has sc" (WS16#9, r3-m2-how). A boy reads that as "you got it wrong because of mit", which is not why.
   - Fix: say what is different between the two words, by the unit's part: "carefully has ful; refill has re", "illness: ill + ness", "committee has tee at the end". Never print "It has X" when his pick also has X; then fall back to the whole-word difference ("commit + tee"). Test: 0 lines name a part his pick has; at most 20% of Level 4-5 wrong picks show only the word; G4U10#0, #4, #9 and G5U17#0 get a unit line.
2. **Silent letters still split in 15 items, 8 of them in WS16, the unit that teaches them.** g·n·a·t, s·i·g·n, s·c·e·n·t, s·c·e·n·e (WS16#4, 5, 8, 9, 30, 31, 34, 35, r3-m2-how), s·t·r·ai·g·h·t (G4U2#18, G4U8#14), h·a·l·f, c·a·l·f (G5U1#27-28), s·c·ie·n·c·e (G5U20#22, G5U26#22), s·c·e·n·e (G4U3#8, #36).
   - Fix: add gn, sc (before e, i, y), aigh and alf to TEAMS (or no sound line for them). Test: no sound line contains "g · h", "g · n", "s · c · e/i" or "l · f" after a.

**SMALL:**
3. How to do it on a read miss prints the same line twice: "overwhelm has over." and then "Remember: overwhelm has over." (r1-m6-how, r3-m2-how, r4-m25-how).
4. Head-start wording, still: "A head start! 3 points earn a spare miss." comes when he can no longer earn a point (r3, r6). Say "Catch the sled for a spare miss" at the chase.
5. After the sled wins, the gate in front of him stays live: he skis it and gets "Big air!" right after "The sled got there first" (r6, gate 26, r6-b-race-g26).
6. Phone: in the stretch the sled is drawn on top of the skier (r2-b-head-g21), and the left board is cut at the screen edge there.
7. Finds done by spotting letters (65; r6-m21-how "Find the letters ch side by side"); G5U5#48; G4U13 lowercase prompt.
8. Still open: title card, browser voice, crystal tint, rhyme 50%, cargo pictures (SNOW4).

## Best 20 seconds
r4 on a phone, Level 5 roots: he misses the first crystal, gets the next two, "Caught it! A head start." In the stretch he tumbles twice, the sled closes in on the strip, "Big head start! Miss 2, still win." holds, and he crosses first, 85 to 77.

## Dullest 20 seconds
r2, Level 4 suffixes (-ness, -ful): "Illness." with darkness struck out, then How to do it: "Say each sound. Find the letters for each sound. Touch each sound as you say it." Later "Carefully." over refill, the same card. Nothing about ness or ful.

## Screenshots (reviewer's scratchpad, shots11/)
r1-q1-how, r1-m5-miss, r1-m5-how, r1-m6-how, r1-m21-miss, r1-z-end, r2-g6-near, r2-m3-miss, r2-m3-how, r2-m22-miss, r2-m22-how, r2-b-head-g21, r3-m2-how, r3-m12-miss, r4-g8-near, r4-m1-how, r4-m8-miss, r4-m25-how, r5-m1-miss, r6-m21-how, r6-b-race-g26, r6-z-end.
