# Snowline: fresh review 2 (J4, 2026-12-18)

**Version:** ec787331a, built site on localhost:8791. Chromium with software graphics (slow: about 5-8 s a gate at normal speed), deviceScaleFactor 1, speech stubbed and logged.

**Played (scripts play.js, sort.js, map.js in this folder; logs *.out):**
- dA, 1366x768, new boy, WS1 at normal speed: title, the 3-scene opening, intro, 26 gates with 3 misses (gate 3, gate 15, and gate 21 inside the final stretch), the crystal twist, the stretch, payoff, end card.
- pB, 390x844, ?lv=WS5 (whiteout), speed 40: 22 gates, 1 miss inside the final stretch, How to do it on the miss, payoff, end card.
- dC, 1366, ?lv=WS9 (downhill rush), speed 40: 20 gates clean, won the race.
- pF, 390, ?skill=WS.G2.U01&from=lesson (handoff), speed 40: 22 gates, 1 miss just before the stretch; ends on "Back to the lesson" / "Ski on".
- pD, 390, ?lv=G5U9 (Level 5), 8 gates with 1 miss. p5, 390, ?lv=G5U28 (Level 5 sorts, 1 miss). d4, 1366, ?lv=G4U13 (Level 4 sorts, 1 miss).
- The map (?m=4) at 390 and 1366.

**Bank (node):** read 189 sampled items by hand across all four mountains and all five kinds (read 2527, fit 1324, sort 957, rhyme 440, find 404 in the bank); machine checks over all 5,652 items (gate count, label length and `//`, How to do it vs key, spoken prompts, key-longest, rhyme spelling).

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | The opening is lovely and each slope now ends on its own line ("Potatoes reach the hollow. Latkes soon!", "The first sled is in: oil for the menorahs!"). But it is the same village picture each time (only c6 and the finale differ), and inside a run nothing ties to the story except the sled at the end. |
| 2 | Suspense | 3 | The sled race is decided by one thing only: a miss inside the last 5 gates loses, whatever his speed, and anything else wins easily (clean: 5 gates in about 13 s of the sled's 29 s). "The sled is pulling ahead!" fires at the first stretch gate for a clean boy. The win banner on a phone runs off the screen under "Big air!". |
| 3 | Movement | 4 | Carving, tricks (Spin, Grab, Big spin), zoom through gates, Reb Nosson by the gates, horses and sled beside him, the tumble into the snow mound. |
| 4 | Graphics | 4 | Painted world, cast, sled and village. The snow mound now reads as snow. The sled sits on top of the skier at both sizes. Title is a plain white card. |
| 5 | Feel | 4 | Instant gold gate, zoom, trick name, coin pop, layered sound, "Tuck!" at 5. |
| 6 | Mistakes | 4 | Tumble into the mound, one-line card with his gate struck out, the gate comes back 2 later and a sister item later; never twice in a row in about 110 gates. |
| 7 | Something new | 3 | A twist now comes at gate 9, but it is mostly a banner: crystal = the boards turn blue and a crystal count that is used nowhere; rush = waits about 0.9 s shorter, hard to feel; whiteout = fog, the best of the three. Still the same card-3-signs-ski screen 20+ times. |
| 8 | Progress | 4 | Trail map, stars, gear, poles, saved place, money preview, crystals count. Phone map still hides the gold Ski it below the fold. |
| 9 | Sound | 4 | Recorded music with a boss loop in the stretch, bells, carve, crystal. Still the browser voice; 80 sort prompts speak "Tap 🔊 to hear it" aloud (the voice reads the emoji). |
| 10 | Skill | 4 | Skill is the move, levels in unit order, review mixed in, Level 5 labels now short. But 31 Level 1 items teach the wrong vowel in How to do it, and Level 5 labels are about 10 px on a phone. |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Painted and lively; sled over skier, stacked banners, tiny Level 5 phone labels. |
| Correctness | 3 | No wrong key or decoy in 189 hand-read items, but 31 How to do it lines name the wrong vowel, WS18#14 for/fur stays, and the speaker emoji is read aloud 80 times. |
| Excitement | 3 | Zoom and tricks are exciting; the race is not a race (won by a mile or lost for sure). |
| Fun | 3 | Fun for a slope or two; the twists do not change how it plays. |
| Feel | 4 | Instant and juicy. |

## Review 1 notes: fixed or not (as a boy sees it)
1. `/ar//as in car` labels: **fixed** ("ar (car)", "air (care)", "or (for)"; d4/p5 runs).
2. Long labels shrinking: **fixed in length** (all sort labels at most 12 letters), **not fixed on the phone**: "part + ible / drop e+able / word + able" are about 10 px (p5-sort1).
3. Same question twice in a row: **fixed** (none in about 110 gates; code picks the sister item outside the run).
4. G5U28 decoys that fit: **fixed** (the able/ible fit items were removed; G5U13#51 changed).
5. G5U9 sort ask vs gates: **fixed** ("she'd: Which short ending does it have?" with 's/'re/'d, 've/'ll, n't).
6. G5U9#16 we're/were: **fixed** (now we've/where). WS18#14 for/fur/fog: **not fixed**.
7. Sled a real rival: **not fixed** (see note 1).
8. Payoff beat per slope + finale: **mostly fixed** (a line per slope, finale picture in code; same village picture each time).
9. Mid-run twist: **added but weak** (note 6).
10. Ramp as a snow kicker: code now a snow wedge with poles; I did not catch it on screen clearly.
11. Snowbank disc: **fixed** (a shaded snow dome; dA-12-g20-misscard).
12. Question card peeking under the miss card: **fixed**.
13. "Say each word" twice: **fixed**.
14. Phone map Ski it below the fold: **not fixed** (top at 857 of 844; map-p).
15. Phone end card "Ski on" cut off: **fixed** (pF-40-end, pB-40-end).
16. Mute 44x44: **fixed** (min 44x44 in stage.css).
17. Gate words on the phone: **fixed for short words** (about 18 px, pB-10-g0); not for Level 5 piles (see 2).
18. Review tag too long: **fixed** ("Review: Find it").
19. Unclear pile names: **not fixed** ("short a/e", "short o/u" G4U1; "page: ge, no d before it"; G5U4 example "h + ear + t: heart").
20. Phone sled over the skier: **not fixed**, and the same at 1366 (pB-10-g18-st, dC-10-g19-st).
21. Intro card on a replay: **fixed in code** (one line when the slope was seen).
22. Recorded voice: **not fixed**.

## Wrong items
- **Help that teaches the wrong sound: 31 items** (machine-found, all Level 1): How to do it for a sort or find names the unit's vowel, not the item's. G1U3#12 "cat" (key short a): "Short o, like the start of octopus." G1U4#16 "top" (key short o): "Short e, like the start of egg." G1U2#12-14 "Which word has short a?": "Short i, like the start of igloo." Also G1U8B#13 "ends like sink": the steps talk about ch and tch.
- **WS18#14** read for | fur | fog (from review 1): a quick "for" sounds like "fur".
- **Spoken prompt with an emoji:** 80 sort items (WS16, 17, 18, 20, 24, 25, 27, 30) speak "Tap 🔊 to hear it".
- Weak: G4U21 find "Which word has double?" (say "a double letter"); miss lines that read slashes aloud ("Thumbs: mb/bt/sw."); sort How to do it ends "Ski the gate with that sound" on meaning and word-part sorts (G4U27 person/object/other, G5U8, G5U28).
- **Clean:** in the 189 hand-read items, every key is right, no decoy is also right, every fit sentence has one fit, every rhyme decoy fails to rhyme. No 2-gate items. Right lane spread in play: 28/33/37 of 98 gates. The key is the only longest gate 22% of the time (read). Rhyme: in 274 of 440 items only the key shares the prompt's last two letters, so spelling alone finds it (small).
- **Count:** 1 wrong item (WS18#14), 31 items with wrong help, 80 with a bad spoken prompt.

## NOTES
**MUST (each blocks a 4):**
1. **The sled race is not a race.** The stretch counts only first-try right gates from the last 5 queue items, so one miss inside the stretch can never reach 5 and always loses, however fast he is (pB: lost with 4 of 5); a clean run wins by a mile (dC: 5th gate at about 13 s of a 29.3 s sled; the strip shows him at 80%, the sled at 40%); one miss just before the stretch still wins easily (pF: 24.7 s of 33.3 s). The minimum C of 3 s plus 1.3(M+C) of slack makes the sled slow. Make it a distance race: every right gate (Again included) moves him one step to the hollow, a miss costs time, and set the sled to finish at about his own clean time plus one gate, so clean = win by a nose, one miss = photo finish, two = lose.
2. **"The sled is pulling ahead!" fires for every boy at the first stretch gate** (dA: clean, before he had answered, at t = 0.18 of the sled time vs got 0 + 0.12). Fire it only when he is really behind (after a miss, or when the sled passes his marker), and move the strip marker per gate so he sees it.
3. **Banners stack.** "Final stretch!" + "Big air!", "Tuck!" + "Crystal gates!", "You beat the sled!" + "Big air!" show at the same time; on the phone the win line runs off both edges with "Big air!" on top (pF-14-g20-banner, pB-14-g14-banner). Queue banners, one at a time, and wrap them to fit at 390.
4. **Fix the 31 Level 1 How to do it lines that name the wrong vowel** (G1U2, G1U3, G1U4 sorts and finds): use the key's sound (sort) or the find target, not the unit's example. Add a test: a "Short x" in How to do it must match the key.
5. **The mound hint "Snow ahead! Tap left or right to steer around it." stays up while the gates are armed** (p5-sort1). A tap then chooses a gate, so following the hint can make a miss. Hide it when the gates arm, and say "Tap left or right" only while no gates are up.
6. **Make the twists play differently** (lifts ingredient 7): give crystals a use he can see (they light a lantern on the map, buy gear, or fill a crystal arch at the hollow) and show a real crystal on the board; make the rush really fast (gates closer together, speed lines, a faster music layer, a "3 in a row" counter); keep whiteout. Today the twist is a banner and a tint.
7. **The sled sits on top of the skier** in the stretch at 1366 and 390 (dC-10-g19-st, pB-10-g18-st, the miss card shots). Keep it a full lane away.
8. **Phone map: "Ski it" still below the fold** (top at 857 of 844, map-p). Put the gold button in view without scrolling.

**SMALL:**
9. Drop "Tap 🔊 to hear it" from the spoken line of 80 sort prompts (the voice reads the emoji); keep it on the card if wanted.
10. Level 5 sort labels are about 10 px on the phone (p5-sort1). Bigger board font, or two short lines.
11. Pile names a boy cannot read: "short a/e", "short o/u" (G4U1), "ge, no d before it" (G4U13), G5U4 example "h + ear + t: heart"; miss lines read slashes aloud ("mb/bt/sw"); sort How to do it says "Ski the gate with that sound" on meaning and word-part sorts.
12. WS18#14: replace "fur" as a decoy for "for".
13. G4U21 finds: "Which word has double?" should say "a double letter".
14. End card says it twice: "The sled won the final stretch. Next run!" and "Slope challenge, next time: Beat the sled in the final stretch." (pB-40-end). One line.
15. The race is lost by the clock while he is still skiing "Again" gates; the loss banner pops mid-zoom over a gate (dA-14-g24-banner). End the race at the hollow with the sled passing him.
16. Reb Nosson still speaks with the browser voice (review 1, note 22).
17. The title is a plain white card over the slope; a painted title scene would match the opening.
18. Rhyme: in 62% of items only the key shares the prompt's spelling at the end; add decoys like "said" for "bed" so he must listen.

## Best 20 seconds
The clean final stretch on The Ridge (dC): "Final stretch!" bells and the boss music, the horses and sled come up beside him, he zooms through gates with "Grab!" and "Big spin!", and "You beat the sled! The hollow sees your line first."

## Dullest 20 seconds
The crystal twist: a banner, then three gates that look the same except the boards are pale blue, and "3 crystals! You have 3." for something he cannot use. Close behind: after a miss in the stretch the race is already lost, and he skis 4 more gates and the "Again" gates for nothing.

## Screenshots (shots/)
dA-01-open1, dA-10-g0, dA-14-g8-banner (crystal), dA-10-g9-crystal, dA-14-g18-banner (false "pulling ahead"), dA-12-g20-misscard (snow dome, sled), dA-14-g24-banner (loss mid-gate), dA-30-payoff, dA-40-end, pB-10-g0, pB-10-g8-whiteout, pB-14-g14-banner (stacked banners), pB-10-g18-st (sled over skier), pB-40-end, dC-10-g9-rush, dC-10-g19-st, pF-14-g20-banner (win line cut off), pF-40-end (handoff), p5-sort1 (tiny Level 5 labels + mound hint over armed gates), d4-sortmiss, map-p.
