# Snowline: fresh review 13 (independent reviewer, 2026-12-19)

**Version:** dfebb71b2 (review 12 fixes). Played on the served build at localhost:8793; game.js, help.js, world.js, bank.js, ws-bank.js, snow.css and stage.js match the worktree byte for byte. Chromium at deviceScaleFactor 1, speech muted, a banner watcher, STAGE.told read at the end. This reviewer never built Snowline and did not write reviews 1-12.

**Played (screenshots in the reviewer's scratchpad, shots13/; not in the repo):**
- r1: steady boy, 1366, ?lv=G5U17&m=5 (whiteout), **no speed=**, 2-4 s an answer. 2 read misses (one an Again), 3 points, spare, 2 stretch misses (urge, fable). **Won** at 7 faced, the most a spare allows.
- r2: steady boy, 390, G1U9&m=1 (rush), **no speed=**, How to do it on a question. 2 read misses, spare, 1 stretch miss. **Won.**
- r3: 1366, G4U9&m=4 (rush), speed=40. 5 misses, 2 in the stretch, spare. **Won**; 15 of 20, 1 star, not marked.
- r4: 390, WS27&m=2 (crystal), speed=40. 3 misses, 3 crystals. **Won.**
- r5: 390, G4U4&m=4 (crystal), speed=40. 3 misses, 2 crystals plus the catch. **Won.**
- r6: 1366, G1U8&m=1 (whiteout), speed=40. All 3 chase gates missed, 1 point, 2 stretch misses. **Lost** (r6-z-end).
- The race rule held in all 6 runs. No page errors, never two banners at once, nothing wider than the screen, every race line was in STAGE.told. `node v2/tests/snowline.js`: 28 ok on **3 of 3** runs, and ws-bank.js is current.

**Bank (node, loaded as v2/tests/snowline.js loads it, mountains 1, 2, 4, 5; each read item x each wrong pick, 5,054 picks):** Level 4-5: 3,256 wrong picks. **1,812 (56%) show only the word** (was 51%; target 20%). The generic Remember "Say each sound..." is on **1,317 (40%)** (was 65%). Remember names a part his pick also has on **181** (was 503). "It is X + ness, not Y + ness" is true on all 22 such lines. But **69** "It has X at the end" lines are false (silent-e words, MUST 2), and How to do it prints the miss line twice on **1,104** picks.

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, a cargo line per slope (r1-y-pay), honest lost end (r6-z-end). Cargo pictures still wait on SNOW4. |
| 2 | Suspense | 4 | r1 at a boy's pace won on the last miss the spare allows; r6 lost with 1 point. But 5 of 6 runs earned the spare: it may come too easily. |
| 3 | Movement | 4 | Carving, tumble, the sled beside him in the world and on the strip. |
| 4 | Graphics | 4 | Painted world; crystal boards readable on a phone (r5-g10). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, his gate struck out beside the right one, the gate comes back. |
| 7 | Something new | 4 | Whiteout, rush, crystals, chase, race, spare miss. |
| 8 | Progress | 3 | Trail bar, race strip, stars, saved place; but the end card's count is wrong in every run (MUST 3). |
| 9 | Sound | 4 | Every race line spoken. Browser voice. |
| 10 | Skill | 3 | Half the Level 4-5 read misses still teach nothing; silent-e units get false lines (MUST 1, 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Race strip above the miss card and How to do it on both sizes (r1-m20-how, r2-m17-miss). |
| Correctness | 2 | No wrong key. But "Ride. It has d at the end" in the silent-e unit (MUST 2), and the end card says "19 of 20 right on the first try" after 3 misses, with 3 stars; 5 misses still mark the slope (MUST 3). |
| Excitement | 4 | r1 and r3 won on the last allowed miss; r6 lost in the stretch. |
| Fun | 4 | The catch and the spare pay on every slope. |
| Feel | 4 | Instant and juicy. |

## Review 12 notes: fixed or not (as I saw them)
**MUST 1** (How to do it lost the lesson; Remember named his pick's part): **partly fixed.** The card and Remember now agree (0 disagreements outside G5U9/G5U10, see SMALL 7); Remember on his pick's part 503 -> 181; generic Remember 65% -> 40%. Not met: only-the-word went **up** to 56%, and rev12's own example is unchanged: argue over charge, card "Argue.", Remember "argue has ar." (G4U9#4).
**MUST 2** (affix lines on parts that are not parts): **fixed as asked** (red, fly, unit, table, prey, regal, nest, sing get none; illness/darkness "ill + ness, not dark + ness"). Left: SMALL 6.
**SMALL:** 3 silent letters: guard, folks, sword fixed; key still k·e·y. 4 head-start wording: **open** (r6). 5 live gate after the sled wins: not seen this time; the code is unchanged (stretchEnd keeps the gate in front of him). 6 phone sled: **open**, smaller (r2-m17-miss). 7: **open** (G4U2#40 "Eigh, ey or a."; G5U5#48 "Say word slowly.", spoken "word: or or ear."). 8 test flake: **fixed** (3 of 3). 3 (line printed twice): **back**, see SMALL 4 below.

## NOTES
**MUST (each blocks a 4):**
1. **Read misses: the lesson is still missing in half of Level 4-5.** 1,812 of 3,256 wrong picks show only the word. In the prefix unit, "Unimportant." over uproar, then over union, Remember "Say each sound. Find the letters for each sound." (G5U17#4, r1-m2-miss, r1-m5-how). Easy ones get nothing: 129 differ by one sound or one added sound (cash/crash G4U1#1, seed/speed, ride/pride, mole/mold), 425 by two (bell/mill, plot/plum). Remember still names a part his pick has on 181 (Level 4-5): paint/main "paint has ai" (G4U2#7), swerve/nerve "er" (G5U5#4), carpet/charge "ar" (G4U9#5), whisper/which "wh" (G4U7#3), and dry/day "dry has y" (WS12#4).
   - Fix: a line for one added sound ("crash has r after c"; "speed has p after s"); on a whole-word difference use the unit's pile only if his pick lacks it, else the right word's sounds as the Remember ("cash: c, a, sh"), never the generic line. Test: Level 4-5 only-the-word at most 25%; 0 Remember lines name a part his pick has.
2. **False "at the end" on silent-e words: 69 picks, in the silent-e units.** "Ride. It has d at the end, not p." while How to do it shows r·i·d·e with the e after the d (WS27#16, r4-m6-miss, r4-m6-how); "Place. It has c at the end, not t." (WS27#13, r4-m18-how); cake/cave "k at the end" (G1U9#0), like/lime (G1U10#2), game/gate (G1U9#7), tune/tube (WS23#13), pride/prize (G4U4#1). readMiss cuts the e off (la.slice(0,-1)) and then says "at the end".
   - Fix: "before the e" (or "in the middle"). Test: every "It has X at the end" line, the right word ends with X and his pick does not; same for "at the start".
3. **The end card counts wrong in every run.** "One more like it" gates add to the right count but the card keeps "of 20", and stars and pass use that count: r1 "19 of 20 gates right on the first try" with 3 first-try misses, 3 stars (r1-z-end); r2 19 of 20 after 2 misses; r6 "Slope marked!" and "17 of 20" after 5 misses (r6-z-end; 17 of 22 really). A boy who missed 5 is told he marked it and moves on.
   - Fix: n = gates faced on the first try (R.answers.length), or count the trail's 20 gates only; stars and pass from the same numbers. Test: a run with 2 "One more like it" gates and 3 misses shows "19 of 22" (or "17 of 20") and 2 stars.

**SMALL:**
4. How to do it prints the miss line twice on 1,104 of 5,054 read misses: "At the start, pry has p, not d." then "Remember: pry has p at the start, not d.", then a third "pry has y." (G4U4#8, r5-m1-how; corn/worn G4U9#21 in r3).
5. Head-start wording, still: "A head start! 3 points earn a spare miss." at the stretch, with 1 point and no way to earn more (r6).
6. Affix lines where the "real word" is not the part: early "ly" (ear + ly, WS9#14), pigment "ment" (pig), mistaken "mis" (taken), respect "re" (G5U26#5), display "dis" (WS29#3). The stem check passes because ear, pig, taken, spect, play are bank words.
7. G5U9 and G5U10 (19 picks): the card names a part, Remember is the generic line (feel/feet G5U9#28, valley/alley G5U10#7): the contractions branch returns before readMiss.
8. Phone: the sled sits on the skier's head under the miss card (r2-m17-miss) and half off the right edge at the stretch (r2-g17).
9. G4U2#40, G5U5#48 (above); key splits ey; y-says-i unit: fly over fix gets the word and the generic line (G1U14#1).
10. Still open: title card, browser voice, rhyme 50%, the catch and the twist share 3 gates, cargo pictures (SNOW4).

## Best 20 seconds
r1 at a boy's pace, Level 5: all three whiteout gates right, "You caught the sled!", "Big head start!", then urge and fable both missed in the stretch with the sled on his heels on the strip, and he crosses on the last miss the spare allows (r1-m20-how).

## Dullest 20 seconds
r1, the prefix unit: "Unimportant." with uproar struck out, How to do it "Say each sound. Find the letters for each sound."; two gates later, the same word over union, the same card. Nothing about un + important.

## Screenshots (reviewer's scratchpad, shots13/)
r1-m2-miss, r1-m2-how, r1-m5-how, r1-m18-how, r1-m20-how, r1-g17, r1-y-pay, r1-z-end, r2-q2-how, r2-m1-how, r2-m17-miss, r2-g17, r2-z-end, r3-m17-how, r3-z-end, r4-m6-miss, r4-m6-how, r4-m18-how, r4-z-end, r5-m1-how, r5-g10, r6-g18, r6-z-end.
