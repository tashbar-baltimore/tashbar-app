# Snowline: fresh review 10 (independent reviewer, 2026-12-19)

**Version:** d2fe1ac41 (review 9 MUST 1-3 fixes). Played on the served build at localhost:8793. game.js, help.js, world.js, bank.js, ws-bank.js, snow.css and stage.js are the same as the worktree, byte for byte. Chromium at deviceScaleFactor 1. Speech went to a fake voice that logged each line; a page watcher logged the banners and the race state. This reviewer never built Snowline and did not write reviews 1-9.

**Played (screenshots in the reviewer's scratchpad, shots10/; not in the repo):**
- r1: steady boy, 1366, ?lv=G1U8&m=1 (whiteout), **no speed=**, 2-4 s an answer. 2 read misses early, 3 of 3 twist gates right, caught the sled, **spare miss**, 1 stretch miss. **Won.** At the start of the stretch the strip showed the sled at 4% and him at 20%, so the head start is now visible.
- r2: steady boy, 390, ?lv=WS21&m=2 (rush), **no speed=**. Missed the first rush gate, then got 2 of 3 (caught, spare), then 2 stretch misses. **Won**, sled 78.5% to his 87%. The spare saved him on a rush slope.
- r3: mixed boy, 1366, ?lv=G4U13&m=4 (crystal), **no speed=**. Missed 2 twist gates: 1 crystal, the sled got away, 1 point and no spare. 2 stretch misses. **Lost**, sled 88% to his 80%. End card: "Slope marked! The sled got there first. Beat it next time."
- r4: shaky boy, 390, G5U26&m=5 (crystal), speed=40. 3 read misses, then 3 crystals and the catch (spare), then 3 stretch misses. **Lost** (sled 88%, him 86%).
- r5: 1366, WS22&m=2 (rush), speed=40. 1 of 3 rush gates, the sled got away, 2 stretch misses. **Lost.**
- The race rule held in all 5 runs. No page errors. Never two banners at once. Every race line was spoken (STAGE.told). `node v2/tests/snowline.js`: 28 ok, exit 0 (one of 3 runs printed 27 ok).

**Bank (node, loaded as v2/tests/snowline.js loads it, mountains 1, 2, 4, 5: 5,650 items):** 1,361 sorts and finds, 644 of them blanked. The key is on the first gate 34% of the time. No item repeats a How to do it step, and no example names its own item. Read misses: 5,054 wrong picks, 1,399 of which get a "has X, not Y" line. **None of those lines cuts a sound** as the game splits it (p·a·tch: "It has p, not m", r1-m1-how). Rhyme: in 221 of 440 items (50%), only the key shares the last two letters.

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story and a cargo line per slope (r2-z-end "The shovel crews ride your line."). The lost end is honest now (r3-z-end). Same painting on every slope; the cargo pictures wait on SNOW4 (art). |
| 2 | Suspense | 4 | The twist pays on every slope now. Races were close at a boy's pace: won 87 to 78.5 (r2), lost 80 to 88 (r3). With a spare and 3 misses he lost by a hair (r4: 86 to 88). |
| 3 | Movement | 4 | Carving, tumble into the snowbank, the sled beside him and ahead after a miss (r3-m21-miss). |
| 4 | Graphics | 4 | Painted world. Level 5 labels can be read near the gate on a phone (r4-g8-near: missile/mission/misguide). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble; his gate struck out beside the right one; the gate comes back. |
| 7 | Something new | 4 | Whiteout, rush, crystals, chase, race, spare miss. |
| 8 | Progress | 4 | Trail bar with the village, race strip, stars, saved place. |
| 9 | Sound | 4 | Every race line is spoken, including the 1-point "A head start!" line. Browser voice. |
| 10 | Skill | 3 | The miss lines are true now, but on Levels 4-5 most read misses teach nothing about the unit (MUST 1). The sound line splits the very teams the augh/ough/alk and ould units teach (MUST 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | On a phone all three boards stay on screen up to the gate (r2-g5-near, r2-g12-near). Still open: "The sled is pulling ahead!" sits on How to do it at 1366 (r3-m21-miss), and the miss card hides the race strip on both sizes (r1-m21-miss, r2-m20-miss). |
| Correctness | 3 | No wrong key, and no false "has X, not Y" line. But 61 sound lines show silent letters as sounds: t·au·g·h·t, w·ou·l·d, w·a·l·k, o·n·e (MUST 2). |
| Excitement | 4 | 4 of 5 races were decided at the last gate or two. |
| Fun | 4 | Catching the sled now matters on every slope (r2). |
| Feel | 4 | Instant and juicy. |

## Review 9 notes: fixed or not (as I saw them)
**MUST 1** (read-miss line splits sounds): **fixed.** diffOf now compares whole sounds. I found 0 cut lines in 1,399, and saw them on screen: "Patch. It has p, not m." (r1-m1-miss); "mound has ou" is a find (r2-m20-miss). The cost: the line now appears on 1,399 wrong picks, down from 3,357, so more misses show only the word (MUST 1 below).
**MUST 2** (head start empty on rush and whiteout slopes): **fixed.** Every right twist gate is a point. Seen at a boy's pace on rush (r2) and whiteout (r1): spare miss, and the strip starts him ahead. One thing to know: the chase and the twist are the same 3 gates. So catching the sled (2 of 3) always gives 3 points and a spare, and missing it always gives 0-1 points. "3 points" is never something he counts himself (SMALL 4).
**MUST 3** (phone boards leave the screen): **fixed** (r2-g5-near, r2-g12-near, r4-g8-near).
**SMALL:** 4 (strip hidden; banner over How to do it): **open** (r3-m21-miss). 5 (meaning sorts say "Read the word" twice): **fixed**, but G5U17 still says "Think what it means" with no prefix hint (G5U17#40). 6 (sorts and finds done by matching letters): **open**. 7 (G5U5#48): **open**: "re + turn: return." and "word: or or ear." 8 (cage c·a·g·e): **open** (stage s·t·a·g·e, huge). 9 (1-2 point banner not spoken; lost end names cargo): **fixed**. 10: Level 5 labels **better**; the rest open.

## NOTES
**MUST (each blocks a 4):**
1. **On Levels 4-5, a read miss teaches nothing about the unit's skill.** In 1,391 of 3,256 Level 4-5 wrong picks (921 on Level 5), the miss card says only the word ("dismiss.", "inspector.", "spoonful.", "unfriendly."). How to do it then says "Say each sound. Find the letters for each sound. Touch each sound as you say it." with the example "ship: sh, i, p." (r4-m5-how; G5U26#19, G5U26#7, G4U10#4, G5U17#2). That example sits on **every** read item at every level (Level 4: 761 of 761; Level 5: 867 of 867). The generic Remember is on 624 of 761 Level 4 read items and 692 of 867 Level 5 ones. In the prefix, suffix and root units this is Grade 1 advice. The cause: diffOf only allows one sound for one sound, so "dis" or "ful" never gets a line. Even G1U8 (ch/tch) read items get the generic Remember (patch, r1-m1-how).
   - Fix: on read items, name the different part by the unit's own chunk when the two words differ by a prefix, suffix or root the unit teaches ("dismiss has dis at the start", "spoonful has ful at the end", "inspector has or at the end"). Use the unit's rule and an example from the unit, not "ship: sh, i, p.", on every non-Level-1 read item. Test: no Level 4-5 read item uses the ship example; at most a small share of Level 4-5 wrong picks show only the word.
2. **The sound line shows silent letters as sounds, worst in the units that teach them.** 61 items (24 words): t·au·g·h·t, c·au·g·h·t, s·ou·g·h·t, th·r·ou·g·h, l·au·g·h, s·t·r·ai·g·h·t, c·ou·l·d, w·ou·l·d, sh·ou·l·d, w·a·l·k, ch·a·l·k, t·a·l·k, a·ch·e, o·n·e, t·w·o. That is WS24 (augh/ough/alk) 10 items, G4U20 14, G5U1 6, WS23 4. The line appears on the miss card and in How to do it, above "Touch each sound as you say it." It teaches a boy to sound out g and h in the unit that says augh is one team.
   - Fix: add augh, ough, alk, ould, al(f) (and gh as silent) to the splitter. safe() should give no sound line for one, two, ache and other odd words. Test: no sound line contains "g · h", "a · l · k" or "ou · l · d".

**SMALL:**
3. Miss card hides the race strip (r1-m21-miss, r2-m20-miss). "The sled is pulling ahead!" covers How to do it at 1366 (r3-m21-miss). This is the third review that notes it.
4. Head-start wording: "A head start! 3 points earn a spare miss." comes at the stretch, after the twist, when he can no longer earn a point (r3). The points are never shown. Say what really happens: "Catch the sled (2 of 3) for a spare miss." The rush banner says "a point", the others "a head-start point".
5. Find and sort by looking: 63 finds can be done by spotting letters ("Which word has oi?" boy/toy/broil, r5-q7-how; G1U7#12-14, G1U8#12-14, WS21#22, r2-m20-miss). Sorts kept whole: G4U13#31-38 (stage, badge, bridge on ge/dge gates, r3-m21-how), WS20#20-26, G5U28#38-39.
6. G5U5#48 example "re + turn: return." in an er/ir/ur sort; its miss says "word: or or ear." G5U17 meaning sorts need "Find the prefix re. What does it add?"
7. G4U13 sound line s·t·a·g·e / c·a·g·e (ge split). G4U13 question card starts lowercase ("center: Sort by ...", r3-q5-how). "talk has l, not s", "would has ou, not i" and "breath has th, not k" are true letters but hide a silent letter or a vowel change.
8. Still open: title card, browser voice, crystal tint, rhyme 50%, cargo pictures (SNOW4).

## Best 20 seconds
r2 on a phone, rush slope, at a boy's pace. He tumbles on the first fast gate. The sled pulls away, then he skis the next two clean: "Caught it! A head start." In the final stretch he tumbles twice and the sled closes in. "Big head start! Miss 2, still win." holds, and he crosses first (87% to 78.5%).

## Dullest 20 seconds
r4, Level 5 roots: three read misses in a row. Each card shows only "dismiss." or "inspector.", and How to do it says "Touch each sound as you say it. ship: sh, i, p." Next, on WS22: "Which word has oi?" with boy, toy, broil, which he answers by spotting the letters.

## Screenshots (reviewer's scratchpad, shots10/)
r1-m1-miss, r1-m1-how, r1-b-chase-g12, r1-b-head-g20, r1-m21-miss, r2-g5-near, r2-g12-near, r2-b-chase-g10, r2-m20-miss, r2-m20-how, r2-z-end, r3-q5-how, r3-b-chase-g10, r3-m21-miss (banner on How to do it), r3-m21-how, r3-b-head-g20, r3-z-end, r4-g8-near, r4-m5-how, r5-b-chase-g9, r5-q7-how, r5-m9-how.
