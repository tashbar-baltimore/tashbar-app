# Snowline: fresh review 14 (independent reviewer, 2026-12-19)

**Version:** 145e3c368 (review 13 fixes). Played on the served build at localhost:8793; game.js, help.js, world.js, bank.js, ws-bank.js, snow.css and stage.js match the worktree byte for byte. Chromium at deviceScaleFactor 1, speech muted, a banner watcher, STAGE.told read at the end. This reviewer never built Snowline and did not write reviews 1-13.

**Played (screenshots in the reviewer's scratchpad, shots14/; not in the repo):**
- r1: steady boy, 1366, ?lv=G4U2&m=4 (crystal), **no speed=**, 2-4 s an answer. 3 misses (the third on a "One more like it"), 3 crystals and the catch, spare. **Won**; "17 of 19", 2 stars, marked (r1-z-end).
- r2: steady boy, 390, G5U5&m=5 (whiteout), **no speed=**, How to do it on a question. 4 misses, 1 point, 1 stretch miss. **Won**; "15 of 19", 1 star, "Get 17 of 19 to mark it" (r2-z-end).
- r3: 1366, G1U4&m=1 (crystal), speed=40. 2 twist misses, 1 point, 2 stretch misses. **Lost**; 15 of 19, 1 star, not marked.
- r4: 390, WS27&m=2 (crystal), speed=40. 3 misses, 2 crystals plus the catch, spare. **Won**; 17 of 19, 2 stars.
- r5: 1366, G5U17&m=5 (whiteout), speed=40. 15 clean, 3 points, spare, then 3 stretch misses. **Lost** on the third; 17 of 20, 2 stars, marked.
- The race rule held in all 5 runs (clean/one miss win, two lose, the spare allows exactly one more). No page errors, never two banners at once, nothing wider than the screen, every race line in STAGE.told. `node v2/tests/snowline.js`: all ok, exit 0; ws-bank.js current.

**Bank (node, loaded as v2/tests/snowline.js loads it, mountains 1, 2, 4, 5; each read item x each wrong pick, 5,054 picks):** Level 4-5: 3,256 wrong picks. **1,772 (54%) show only the word** (rev13 56%; its target 25%). Generic Remember "Say each sound..." on **1,604 (49%)**, up from 40%. **922 (28%) get nothing about the word at all**: no line, no sound line, generic Remember, generic steps. "At the end"/"before the e"/"at the start" lines: 0 false. New "It has no X": 87 lines, **6 false**. How to do it prints the miss line twice on **1,351** picks.

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, honest lost end. Cargo pictures still wait on SNOW4. |
| 2 | Suspense | 4 | r5 lost after 15 clean on the last allowed miss; r2 won with one stretch miss. Spare in 3 of 5 runs: fair. |
| 3 | Movement | 4 | Carving, tumble, the sled beside him in the world and on the strip (r2-m21-miss). |
| 4 | Graphics | 4 | Painted world; boards readable on a phone (r4-g20). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, his gate struck out beside the right one, the gate comes back. |
| 7 | Something new | 4 | Whiteout, crystals, chase, race, spare miss. |
| 8 | Progress | 4 | End card counts are now honest and stars and pass follow them (r1, r2, r5). See SMALL 6. |
| 9 | Sound | 4 | Every race line spoken. Browser voice. |
| 10 | Skill | 3 | Half the Level 4-5 read misses still teach nothing about the word; the step now names a part his pick has (MUST 1). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Race strip above the miss card on both sizes; How to do it clear (r1-m7-how, r2-q2-how). |
| Correctness | 3 | End card and silent-e lines fixed. New false lines: "very has no e", "eight has no h", "lady has open." (MUST 2). |
| Excitement | 4 | r5 and r3 lost in the stretch; r1 crossed with the spare. |
| Fun | 4 | The catch and the spare pay. |
| Feel | 4 | Instant and juicy. |

## Review 13 notes: fixed or not (as I saw them)
**MUST 1** (half of Level 4-5 only the word; Remember names his pick's part): **not met.** Only-the-word 56% -> 54%. Remember on his pick's part 181 -> 0, but the same line moved into the steps: "3. tray has ay." over clay (G4U2#9, r1-m7-how), "thirst has ir." over shirt (G5U5#6, r2-m9-how), "paint has ai." over main (rev13's own G4U2#7), "argue has ar." over charge (rev13's G4U9#4): **416 picks** (359 at Level 4-5). One-sound-added fix works ("cash. It has no r.", G4U1#1).
**MUST 2** (false "at the end" on silent-e): **fixed.** 0 false by machine; "Line. It has n before the e, not k." (WS27#14, r4-m6-how).
**MUST 3** (end card count): **fixed.** "17 of 19" after 2 counted misses, 2 stars (r1-z-end); "Get 17 of 19 to mark it", 1 star (r2-z-end); lost race 17 of 20 marked (r5-z-end).
**SMALL:** 4 line printed twice: **not fixed** although the handoff says so (r3-m9-how: "At the end, pet has t, not n." then "Remember: pet has t at the end, not n."); the third copy is gone. 5 head-start wording: **open** (r3: "A head start! 3 points earn a spare miss." at the stretch with 1 point). 6 ear + ly: **open** ("early. It has ly at the end.", WS9#14). 7 G5U9/G5U10: **open** (19 picks). 8 phone sled: **better** (beside him, r2-m21-miss; half off the edge in r4-g20). 9 G4U2#40, G5U5#48, fly/fix G1U14#1: **open**.

**The builder's decision** (only the word when the pair differs in more than two sounds): **I agree a contrast line must never be guessed**, and silence beats a false line. **I do not agree that nothing true can be said, or that the steps still teach.** A line about the right word alone is always true: its parts ("unimportant: un + important"), the unit's pile ("replenish has re at the start"), or its sounds. For the 922 picks with nothing, the steps are only "Say the word slowly. Touch each sound. Ski the gate with those sounds." and no sound line is shown (long words, r5-m17-how).

## NOTES
**MUST (each blocks a 4):**
1. **Read misses still teach nothing on half of Level 4-5, and the step names his pick's part.** 1,772 of 3,256 only the word; 922 with nothing about the word (replenish/punish G5U17#11, r5-m17-how; friend/build G4U1#22; ache/face G4U2#3). The step "X has Y." names a part his pick also has on 416 picks (tray/clay, thirst/shirt, paint/main, drain/chain, stripe/string WS10#2, sting/bring WS9#8).
   - Fix: apply the review-13 "his" filter to the step too (drop it, or swap in the right word's sound line). When no contrast line is true, say one true thing about the right word: its affix + real stem, the unit's pile he lacks, or its sounds ("friend: f · r · ie · n · d"). Test: 0 steps or Remember lines name a part his pick has; Level 4-5 with nothing about the word under 10%.
2. **New false lines (15 picks).** "It has no X" while the right word has X: "very. It has no e." (WS16#12), "eight has no h" (G4U4#14), "oar has no r" (WS18#4), "ripped has no d" (G4U16#1), "over has no r" (G4U22#23), "square has no s" (G5U4#29). A pile name read as letters in Remember: "lady has open." (WS26#5-#9, 7 picks), "unchanged has both." (G4U28#8).
   - Fix: say where ("It has no d at the start." / "squares has s at the end"); never print a pile that is a word like open/closed/both as letters. Test: every "has no X" line, the right word has no X there; no Remember "has <pile name>".

**SMALL:**
3. The miss line twice in How to do it on 1,351 picks (r3-m9-how); handoff says fixed.
4. Head-start wording at the stretch with 1 point and no way left to earn more (r3, r2).
5. early "ly" (WS9#14); display "dis" (WS29#3) is borderline.
6. End card shows two counts that disagree: "18 on the Trail" over "15 of 19 gates right" (r2-z-end): the trail counts "One more like it" and Again gates.
7. A miss on a "One more like it" gate queues two more gates (game.js passed(): `if (!it.again)`), so "at most two more tries" can chain.
8. Examples off the item: "re + turn: return." under a sentence-fit in the r-controlled unit (G5U5, r2-q2-how); G4U2#40 ends "The team ai ... drain." when the answer is eigh/ey/a.
9. G5U9/G5U10 generic Remember under a named line (19); fly/fix only the word (G1U14#1).
10. Still open: title card, browser voice, rhyme 50%, catch and twist share 3 gates, cargo pictures (SNOW4).

## Best 20 seconds
r5, Level 5 whiteout: 15 clean in a row, "You caught the sled!", "Big head start! You can miss two gates and still win", then three stretch misses with the sled closing on the strip and shooting past on the third: an honest loss with "Slope marked" still earned.

## Dullest 20 seconds
r5, the prefix unit: "Replenish." over punish; How to do it: "Remember: Say each sound. Find the letters for each sound. 1. Say the word slowly. 2. Touch each sound..." No sounds, no re, nothing about the word.

## Screenshots (reviewer's scratchpad, shots14/)
r1-m7-how, r1-z-end, r2-q2-how, r2-m9-miss, r2-m9-how, r2-m21-miss, r2-z-end, r3-m9-how, r3-z-end, r4-m6-how, r4-g20, r4-z-end, r5-m17-how, r5-z-end.
