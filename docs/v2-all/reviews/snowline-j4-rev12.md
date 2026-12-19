# Snowline: fresh review 12 (independent reviewer, 2026-12-19)

**Version:** 915d9fb97 (review 11 fixes). Played on the served build at localhost:8793; game.js, help.js, world.js, bank.js, ws-bank.js, snow.css and stage.js match the worktree byte for byte. Chromium at deviceScaleFactor 1, a fake voice that logs each line, a banner watcher. This reviewer never built Snowline and did not write reviews 1-11.

**Played (screenshots in the reviewer's scratchpad, shots12/; not in the repo):**
- r1: steady boy, 1366, ?lv=G4U10&m=4 (rush), **no speed=**, 2-4 s an answer. 3 read misses, 2 of 3 rush gates, caught the sled, spare, 2 stretch misses. **Won** on the last gate (5 right at 7 faced; the sled needed 7.76).
- r2: steady boy, 390, ?lv=G5U26&m=5 (crystal), **no speed=**. 2 read misses, 2 crystals, caught, 1 stretch miss. **Won.**
- r3: 1366, G1U8&m=1 (whiteout), speed=40. 1 point, the sled got away, 2 stretch misses. **Lost** (r3-b-race-g26).
- r4: 390, WS16&m=2 (crystal), speed=40. 3 crystals, caught, 2 stretch misses. **Won** on the spare.
- r5: 390, G4U2&m=4 (crystal), speed=40. Full head start, 3 stretch misses. **Lost.**
- The race rule held in all 5 runs. No page errors, never two banners at once, every race line was in STAGE.told. `node v2/tests/snowline.js`: 28 ok on the first run; on the second, "390x844: snow mound at gate 3: bump, want dodge" failed (the known flake; it can block CI).

**Bank (node, loaded as v2/tests/snowline.js loads it, mountains 1, 2, 4, 5; each read item x each wrong pick):** Level 4-5: 3,256 wrong picks. Miss lines that name a part his pick also has: **21** (was 539). But **1,672 (51%) now show only the word** (was 1,551, 48%; the new check removed lines and put nothing in their place), and the generic Remember "Say each sound. Find the letters for each sound." is still on **2,124 (65%)**. Remember lines that name a part his pick has: **675** (503 on Levels 4-5). No sound line splits gn, sc, aigh or alf now.

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, a cargo line per slope (r1-z-end "Jam reaches the bakery"), honest lost end. Cargo pictures still wait on SNOW4. |
| 2 | Suspense | 4 | At a boy's pace r1 won on the very last gate only because of the spare; r5 lost with a full head start and 3 misses. |
| 3 | Movement | 4 | Carving, tumble, the sled beside him and ahead after a miss (r1-m23-miss). |
| 4 | Graphics | 4 | Painted world; boards readable on a phone (r4-g8-near). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, his gate struck out beside the right one, the gate comes back. |
| 7 | Something new | 4 | Whiteout, rush, crystals, chase, race, spare miss. |
| 8 | Progress | 4 | Trail bar, race strip, stars, saved place. |
| 9 | Sound | 4 | Every race line spoken. Browser voice. |
| 10 | Skill | 3 | Half the Level 4-5 read misses still teach nothing, How to do it drops the one line that did (MUST 1), and some new lines name parts that are not parts (MUST 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Race strip stays above the miss card and How to do it on both sizes (r1-m23-how, r4-m23-how). |
| Correctness | 3 | No wrong key. But the new prefix/suffix fallback tells a Grade 1 boy "red has re at the start" and "fly has ly at the end" (MUST 2). |
| Excitement | 4 | 4 of 5 races were decided in the last two gates. |
| Fun | 4 | The catch and the spare pay on every slope. |
| Feel | 4 | Instant and juicy. |

## Review 11 notes: fixed or not (as I saw them)
**MUST 1** (Level 4-5 read misses): **partly fixed.** "It has X" when his pick has X: 539 -> 21 (still: eight/night "It has igh" G4U4#14, height/bright "It has igh" G4U4#7, clock/lock "It has c" G4U6#17). Good where it lands: "Drain. It starts with dr, not ch." (G4U2#6), "Crumb. It has mb." (r4-m1-miss). Not met: only-the-word went **up** to 51% (target 20%); the named items get a line on the miss card (G4U10#0 "It has ness at the end", G5U17#0 "un at the start") but their How to do it still says only the generic line (r1-m11-how). goodness/darkness and cheerful/helpful show only the word (r1-m11-miss, r1-m23-miss).
**MUST 2** (silent letters): **fixed for all 15 named items** (no sound line for gnat, sign, scent, scene, half, calf, science; straight is s·t·r·aigh·t). Left: g·u·ar·d (G4U9#3), f·o·l·k·s (G5U2#18, #52: the regex has lk$ only), s·w·or·d, s·w·or·e (G5U4#12, #19, #42, #49, G5U26#23), k·e·y splits ey.
**SMALL:** 3 (line printed twice): **fixed, but see MUST 1b.** 4 (head-start wording): **open** ("A head start! 3 points earn a spare miss." at the stretch, r3). 5 (live gate after the sled wins): **open** ("Big air! 3 clean in a row" right after "The sled got there first", r3). 6 (phone: sled on the skier, right board cut): **open** (r2-b-head-g21, "meander" cut). 7: G5U5#48 now on topic, but "Say word slowly." (the item word is "word"); finds by spotting letters open (r3-m12-how). 8: open.

## NOTES
**MUST (each blocks a 4):**
1. **Read misses: the lesson is still missing in half, and How to do it loses it.**
   a. Level 4-5: 1,672 of 3,256 wrong picks show only the word; 2,124 get "Say each sound. Find the letters for each sound." In a -ness/-ful unit: goodness over darkness, cheerful over helpful (G4U10#8), act over fact (G5U26, r2-m3-how) all get only the word and the Grade 1 card. diffWide gives up when the different part is 4+ sounds (cheer/help), and diffOf gives up when a sound is missing (act/fact).
   b. **New since review 11:** the pile line was taken out of why() and Remember still uses readPile, so **385 of 1,076** miss cards that say "It has X" open a How to do it with only the generic Remember: "Rich. It has ch." then "Remember: Say each sound..." (G1U8#5, r3-m22-miss/-how); illness, spoonful, carefully, unusual the same. And Remember names a part his pick also has on 675 picks: "argue has ar" after he skied charge (G4U9#4, r1-m4-how), "drain has ai" after chain.
   - Fix: Remember on a read miss = the miss card's own part (missPile), or a base-word line where the words share the suffix ("cheer + ful, not help + ful"; "act, not f + act"). Test: 0 Remember lines name a part his pick has; no How to do it is generic when the card named a part; at most 20% of Level 4-5 wrong picks show only the word.
2. **The prefix/suffix fallback names parts that are not parts.** AFFIX is matched by letters, so: "Red. It has re at the start." (G1U4#1, Grade 1, red is r·e·d), "Fly. It has ly at the end." (G1U14#1, the y-says-i unit), unit, union "un" (WS15#4, G5U3#5), table, stable, cable "able" (G4U25#11, G5U14#0, #24), prey, pretzel, pressure, present "pre" (G5U2#4, G5U16#15, G5U19#15, G5U18#6), recent, regal, rebel, reptiles, respect "re" (G5U11#3, #29, G5U18#7, G5U7#3, G5U26#5), rally, early, only "ly" (G5U10#28, WS9#14, WS13#11), nest, guest, best "est", display, distance "dis", sing, fling "ing". About 45 words. In a prefix unit (G5U17) "regal has re" teaches the wrong thing. Also diffWide cuts across parts: "illness. It starts with illn, not darkn." (G4U10#0), "darkness ... dar, not wea" (G4U10#2), "hopping ... ho, not ski" (G4U16#3), "whisper. It ends with sper, not ch." (G4U7#3), "committee. It ends with ttee, not t." (G5U26#17).
   - Fix: use AFFIX only where the rest is a real word (re + fill, un + kind, sick + ness, quick + ly); never on Levels 1-2. diffWide: cut at the base word when both share a suffix or prefix ("ill, not dark"), else no line. Test: no affix line where the word minus the affix is not a word; no diffWide chunk that leaves part of a shared suffix.

**SMALL:**
3. Silent letters left in sound lines: guard, folks, sword, swore; key (k·e·y). See review 11 MUST 2 above.
4. Head-start wording, still: "A head start! 3 points earn a spare miss." comes when he can no longer earn a point (r3).
5. After the sled wins, one more live gate and "Big air!" (r3; after a win too, r2).
6. Phone stretch: the sled is drawn under the skier and the right board is cut ("meander", r2-b-head-g21).
7. G4U2#40 Remember "Eigh, ey or a." reads as a pile name, not a rule (r5-m19-how). G5U5#48 "Say word slowly." Finds by spotting letters (r3-m12-how).
8. Test flake: the 390 mound check at gate 3 failed on 1 of 2 runs; it can stop a pull request.
9. Still open: title card, browser voice, crystal tint, rhyme 50%, the catch and the twist share the same 3 gates, cargo pictures (SNOW4).

## Best 20 seconds
r1 at a boy's pace, Level 4: he catches the sled in the rush, tumbles twice in the stretch (rhyme, then cheerful), "Big head start! You can miss two gates and still win." holds, and he crosses on the very last gate, the sled a quarter-gate behind.

## Dullest 20 seconds
r1, the -ness/-ful unit: "Goodness." with darkness struck out, How to do it: "Say each sound. Find the letters for each sound." Later "Cheerful." over helpful: the same card. Nothing about good/dark or cheer/help.

## Screenshots (reviewer's scratchpad, shots12/)
r1-m4-miss, r1-m4-how, r1-m5-how, r1-m11-miss, r1-m11-how, r1-m23-miss, r1-m23-how, r1-z-end, r2-m3-miss, r2-m3-how, r2-m22-miss, r2-b-head-g21, r2-b-stretch-g21, r3-m12-how, r3-m22-miss, r3-m22-how, r3-b-race-g26, r4-m1-miss, r4-m1-how, r4-g8-near, r4-m23-miss, r4-b-head-g22, r4-z-end, r5-m19-how, r5-m21-how.
