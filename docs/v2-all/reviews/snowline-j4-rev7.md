# Snowline: fresh review 7 (independent reviewer, 2026-12-18)

**Version:** 53a35b9da, served on localhost:8793 (game.js, help.js, world.js and ws-bank.js checked byte for byte against the worktree). Chromium, deviceScaleFactor 1, speech stubbed with one fake voice so TELL really speaks (logged), banners logged by a page watcher, the race state polled every 50 ms. The reviewer never built Snowline and did not write reviews 1-6.

**Played (screenshots in the reviewer's scratchpad, shots7/; not in the repo):**
- r1, strong boy, 1366, ?lv=WS8&m=2, **no speed=**, 2-4 s before each answer: clean all run, caught the sled in the whiteout. **Won by 14.2 s** (26.2 of 40.4 s), about 2.5 gates.
- r2, steady boy, 390, ?lv=G1U5&m=1, **no speed=**, 2-4 s: miss at gate 5, caught the sled, **1 miss in the stretch. Won by 3.0 s** (about half a gate).
- r3, mixed boy, 1366, ?lv=G4U10&m=4, **no speed=**, 2-4 s: **missed all 3 twist gates** (rush: no crystals, the sled got away, so no head start), then **1 miss in the stretch. Won by 4.0 s** (0.7 of a gate).
- r4, strong-then-shaky boy, 390, ?lv=G5U12&m=5, **no speed=**, 2-4 s: caught the sled, **2 misses in the stretch (gates 17, 18). Won by 4.7 s** (47.3 of 52.0 s).
- s1 (1366, WS11), s2 (390, G4U27), s3 (390, G4U13), speed=40: How to do it opened on the first 3 sorts, 2 sorts missed on purpose and How to do it opened on the miss card.
- No page errors in 7 runs. Never two banners at once. Every race line was spoken in all 4 paced runs (STAGE.told and the voice log agree).

**Bank (node, loaded as v2/tests/snowline.js does, mountains 1, 2, 4, 5: 5,650 items, 957 sorts, 1,361 sorts and finds):**
- Every key is on a gate; key on the first gate 33%. No emoji on any screen (Remember lines: 0, was 107). No slash or underscore spoken.
- 644 sorts blanked. Sorts done by matching letters he can see: 58 by a simple check; most are rule piles (soft c, + s, word + able), but about 13 are sound-alikes kept whole (SMALL 5).
- Question-card sorts and finds with no rule (only generic steps): **21**, not the 1 the HANDOFF claims (MUST 2).
- Rhyme: the key is still the only gate sharing the word's last two letters in 221 of 440 (50%).

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, a village on the trail bar, a line per slope on the end card (r2-z-end "Potatoes reach the hollow. Latkes soon!"). Every slope still ends on the same painting; the cargo waits on SNOW4 (not in art/ yet). |
| 2 | Suspense | 3 | Much closer: 1 miss won by 0.5 and 0.7 of a gate (r2, r3), and the twist chase is a real stake. But 2 misses still won in r4 (MUST 1), and a clean run wins by 2.5 gates. |
| 3 | Movement | 4 | Carving, tumble, the sled beside him in the twist and the stretch (r1-b-stretch-g16, r3-b-pull-g21). |
| 4 | Graphics | 4 | Painted world and cast. Level 5 labels still tiny at first sight on a phone (r4-g6-gates "ea/eo/oe"); the third gate is cut off at the right edge on a phone when he is in the left lane (r2-b-head-g18 "shor"). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, his gate struck out next to the right one (r2-m19-miss "Hop: short o."), the gate comes back. |
| 7 | Something new | 4 | Whiteout, rush, crystals, the chase, the race. The crystal is still only a tint. |
| 8 | Progress | 4 | Trail bar with the village, race strip, stars, saved place. |
| 9 | Sound | 4 | Every race line spoken. Still the browser voice. |
| 10 | Skill | 3 | The emoji and repeat are gone and blanked sorts start with the speaker. But 21 sorts still get no rule on the question card, 43 blanked sorts tell him to look at letters he cannot see, 14 meaning sorts say "the sound you hear", and 13 examples give the answer (MUST 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Lively. On a computer the race banners (pulling ahead, slope challenge, Big air) sit over the live gate words for 1.6 s (r3-b-pull-g21: "Listen. Which gate says it?" with the gate signs hidden). |
| Correctness | 3 | No wrong key. Left: 13 question-card examples that are the item itself with its answer (G4U16#29 "skip + p + ing: skipping"), "sound you hear" on meaning sorts. |
| Excitement | 4 | Three of four paced races were close finishes with "The sled is pulling ahead!" before the win. |
| Fun | 4 | The twist has a stake and an answer. |
| Feel | 4 | Instant and juicy. |

## Review 6 notes: fixed or not (as I saw them)
**MUST**
1. Race fair at a boy's pace: **partly.** 1 miss now just wins (r2, r3, with and without a head start). But r4 **won with 2 misses** by 4.7 s. Clean wins by about 2.5 gates (r1), not "about a gate".
2. Help: **partly.** (b) speaker first on blanked sorts: **fixed** (s1-q10-how). (c) emoji and the repeated line: **fixed** (0 of 5,650). (a) no-rule sorts: 43 -> **21**, and new faults (MUST 2 below).

**SMALL:** 3 (run ends at the race): **fixed** in all runs (no gate after the flag). 4 (hay, sleigh kept whole): **fixed**, but now done by looks (SMALL 5). 5 (phone head-start banner): **fixed** ("A head start!", r2-b-head-g18). 6 ("One more like it" twice): **fixed** (r3 gates 20, 22, 24 were 3 different items). 7 (G4U27 off-topic example): **fixed** (no example now), but see MUST 2c. 8 (G4U2#32 two speaker steps): **fixed**. 9: still open (labels, title card, voice, crystal tint, rhyme 50%, cargo).

## NOTES
**MUST (each blocks a 4):**
1. **Two misses in the final stretch can still win.** r4 (390, G5U12#32 and #34 missed): sled time 52.0 s, his 47.3 s.
   - Why (game.js stretchStart, line 315): C is 0.95 x his last 4 clean gates. At a boy's pace those vary by 20% or more: r4's last 4 were 7.9, 8.4, 7.9, 6.0 s (C = 7.18 s), then his clean stretch gates took 5.0-6.8 s. The sled was set about 1.2 s a gate too slow, more than one miss costs.
   - Fix: decide the race by misses, not by a 4-gate guess. For example, move the sled one step for each of HIS right gates in the stretch at his live gate time, plus a set gap of about 1.4 misses (M from the real tumble cost). Or use the median of his last 8 clean gates and cap C at his fastest clean stretch gate as the race goes.
   - Test: a bot at a random 2-4 s an answer, 10 seeds each: clean wins by about 1-2 gates, 1 miss wins by under a gate, 2 misses lose every time.
2. **How to do it still does not teach on many sorts.**
   - (a) 21 sorts with no rule on the question card: WS24#19-20 (paw, jaw), G4U13#35-38 (badge, wedge, bridge, judge: "Does c say s? Is it a short vowel, then dge?" is dropped), G4U27#25-32, G5U5#48 (word), G5U17#40-45 ("Re means again." dropped).
   - (b) 43 blanked sorts tell him to look at the hidden letters: WS11 "Look for ai, ay, or the rest." on n___l and st___ (s1-q10-how), WS12 (9), WS13 (8), WS14 (8), G4U11 "Which one did you see?" (12). These units have a real rule (ai in the middle, ay at the end; oa in the middle, ow at the end). WS11#29 sleigh shows it ("The ai is often in the middle: nail. The ay is often at the end: hay."), but the blanked items, which need it, do not.
   - (c) 14 meaning sorts (G4U27#25-32 prince, root..., G5U17#40-45) say "Which gate fits the sound you hear?" (s2-q5-how). The miss card then spells the sounds out, "p·r·i·n·c·e", for a sort about meaning (s2-m5-how).
   - (d) 13 examples on the question card are the item itself with its answer: G4U13#26 center (s3-q1-how), G4U16#29 skipping, G4U10#39 helpful, G4U6#27 unlock, G4U15#30, G5U8#37, G5U14#34, G5U17#35, G5U28#27, G4U4#33, G4U5#31, G5U3#34, G5U13#38.
   - Fix: keep a step that states the unit rule even when it names the key (the question-card check should hide only a step that names THIS word or its hidden letters). On a blanked sort, use "Listen for" or the position rule, never "Look for". Meaning sorts get a meaning step ("A prince is a person. Is the word a person, an object, or something else?"). Pick an example that is not the item.
   - Test: every sort and find on the question card has a step that is not generic; no "Look for"/"see" on a blanked sort; no "sound" on a meaning sort; no example contains the item's word.

**SMALL:**
3. Banners over live gate words on a computer during the race: "The sled is pulling ahead!" (r3-b-pull-g21), "Slope challenge done!" (fired mid-race in r4), Big air, Tuck. In the race each one costs him 1.6 s of reading. Show race-time banners above the question card, or hold the small ones until the flag.
4. The race strip shows the sled ahead at the start even with a head start (r2-b-head-g18, r4-b-head-g16): the strip compares left edges and the sled picture is wide. Line them up by the front (the horses' noses and the skier) and start him ahead when he has a head start.
5. About 13 sound-alike sorts kept whole are now done by matching letters: WS20#20-26 (stare, fare, hair, pair, bear, pear under air/are/ear), WS11#24 hay, WS12#20 high, WS14#21 bee, WS18#25, #27 (oar, board), G4U11#34 turn, G5U5#41 surf. Leave them out of the sort (as with noon), or show a meaning clue.
6. On a phone the third gate is cut off at the right edge when he is in the left lane (r2-b-head-g18 "shor", r4-b-pull-g19 "duel" half cut).
7. The 1366 head-start banner after a catch with no crystals reads "You caught it before: a head start!" (r1). Say "You caught the sled: a head start!"
8. G5U5#48 w___d: the example is "re + turn: return." (a prefix rule in an er/ir/ur sort), and the miss card says "Say word slowly." which reads like a mistake. G4U2#32 still has "gate" as the hidden word.
9. Still open: Level 5 labels about 9 px at first sight on a phone (r4-g6-gates), the title card, the browser voice, the crystal tint, rhyme 50%, the cargo (SNOW4).

## Best 20 seconds
r3 at 1366, at a boy's pace: he lost all three twist gates and watched the sled get away, missed once more in the stretch, heard "The sled is pulling ahead!", then took the last four gates and beat it by under a gate. That is the race.

## Dullest 20 seconds
r4 on a phone: two misses in a row in the final stretch, "The sled is pulling ahead!", and then a win anyway. Nothing about the misses mattered.

## Screenshots (reviewer's scratchpad, shots7/)
r1-q3-how, r1-b-stretch-g16, r1-z-end, r2-m5-how, r2-m19-miss, r2-b-head-g18 (strip, cut gate), r2-g12-gates, r2-z-end, r3-m9-miss, r3-m20-miss, r3-b-pull-g21 (banner over gate words), r4-g6-gates, r4-b-pull-g19, s1-q10-how ("Look for" on a blanked sort), s2-q5-how ("sound you hear" on a meaning sort), s2-m5-how, s3-q1-how (example is the item).
