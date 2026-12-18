# Snowline: fresh review 3 (independent reviewer, 2026-12-18)

**Version:** 448b8d9d9, built with `V2_OUT=... node v2/build.js`, served on localhost:8791. Chromium with software graphics, deviceScaleFactor 1, speech stubbed and logged. The reviewer never built Snowline. `node v2/tests/snowline.js`: all ok, 0 FAIL.

**Played (scripts and screenshots kept in the reviewer's scratchpad, not in the repo):**
- dA, 1366x768, new boy, WS1 at normal speed: title, the 3-scene opening, intro, 26 gates with 3 misses (gate 3, gate 15, and gate 21 inside the final stretch), the crystal twist, the race, payoff, end card.
- pB, 390x844, ?lv=WS5 (whiteout), speed 40: 24 gates, a miss at gate 1 and one inside the stretch; payoff, end card.
- dC, 1366, ?lv=WS9 (downhill rush), speed 40: 20 gates clean, won the race.
- p5, 390, ?lv=G5U9 (Level 5), speed 40: a miss at gate 1 and two misses inside the stretch; lost the race.
- pL1, 390, ?lv=G1U3 (Level 1), 1 miss. d4, 1366, ?lv=G4U13 (Level 4), 1 miss. pF, 390, ?skill=WS.G2.U01&from=lesson, 1 miss; ends on "Back to the lesson" / "Ski on".
- A Level 5 sort on the phone (?lv=G5U28). The map (?m=4) at 390 and 1366.
- The wrong-on-purpose test (WS2, 1366): 10 right in a row vs 10 wrong in a row.

**Bank (node, loaded like v2/tests/snowline.js, mountains 1, 2, 4, 5):** machine checks over all 5,652 items (gate count, key on a gate, label length, spoken prompts, key-longest, rhyme spelling, sound-alike read gates, sorts answerable by looks); read by hand about 340 items (159 sampled across all mountains and kinds, 70 more fit sentences, and every item met in play).

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | The painted opening is lovely and each slope ends on its own line ("Potatoes reach the hollow. Latkes soon!", "Flour reaches the bakery."). But every payoff shows the same village painting, and inside a run nothing ties to the story until the sled appears at gate 16. |
| 2 | Suspense | 4 | The race is now real. A clean run won by about 1.5 s of an 11.5 s sled (dC). One miss in the stretch won by a hair (pB: 16.0 s of 17.2 s; dA: about 2 s). Two misses lost by 0.02 s (p5). "The sled is pulling ahead!" now comes only after a miss. |
| 3 | Movement | 4 | Carving, zoom and tricks, Reb Nosson beside the gates, the sled and horses beside him, the tumble into the snow dome, the trees, and water beside the trail on the Frozen Lake. |
| 4 | Graphics | 4 | A painted world, cast, sled and village. The sled still sits on the skier at times (MUST 7). The title is still a white card. |
| 5 | Feel | 4 | Instant gate answer, zoom, trick name, coin pop, layered sound, Tuck at 5. |
| 6 | Mistakes | 4 | Wrong-on-purpose test passed: 10 wrong took 210 s against 79 s for 10 right, earned $0.00 against $1.00, and left him at gate 7 of 20 with 8 gates waiting. A miss is a tumble and a one-line card; the gate comes back 2 later and a sister item later. |
| 7 | Something new | 4 | The twist at gate 9 now changes the run. Crystals are a head start on the sled (seen: -1.35 s). The rush is 1.5x speed in a tuck. Whiteout fogs the boards. Add mounds, ramps and the race, and a run has 3 changes of pace. The crystal itself is still only a blue tint (SMALL 16). |
| 8 | Progress | 4 | Trail strip, stars, gear, saved place, money preview. The phone map now has the guide, the slope and Ski it on top. |
| 9 | Sound | 4 | Recorded music with a boss loop for the race, bells, carve, crystal. Still the browser voice, and the voice reads "🔊" in 687 How to do it lines and "/er/" in 73 prompts (MUST 5). |
| 10 | Skill | 3 | Skill is the move and levels follow the units. But half the sorts can be done by looks (MUST 4), the How to do it for a read item gives the unit's rule even when it has nothing to do with the word (MUST 3), and 4 Level 1 helps still teach the wrong thing (MUST 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Painted and lively. The sled sometimes overlaps the skier, Level 5 labels are about 10 px on a phone, and the title is a plain card. |
| Correctness | 3 | Two fit sentences with a second right gate (WS28#45, G4U25#46). 4 Level 1 helps are still wrong. Read helps are off topic, and the voice reads emoji and slashes. Every key I hand-read is right. |
| Excitement | 4 | The race to the hollow is a real finish: close when he is clean, a photo finish with misses. Zoom and tricks. |
| Fun | 3 | The race and twist help, but gates 1-15 are the same ask-and-ski loop with nothing at stake. The first thing he chases comes only at gate 16. |
| Feel | 4 | Instant and juicy. |

## Review 2 MUST notes: fixed or not (as a boy sees it)
1. Sled race not a race: **fixed.** Clean wins by about a gate, one miss wins narrowly, two misses lose a photo finish (dC, pB, dA, p5).
2. "Pulling ahead" for every boy: **fixed.** It fired only after a miss in the stretch (pB, p5). It did not fire in the clean run (dC).
3. Banners stack: **fixed.** Banners come one at a time ("Final stretch!" then "3 crystals: a head start!" 2 s later; "You beat the sled!" then "Slope challenge done!"). On a phone the line wraps on two lines inside the screen.
4. 31 wrong Level 1 helps: **mostly fixed.** The sorts now say "Listen to the vowel in the middle". Still wrong: the finds G1U2#12, #13, #14 ("Which word has short a?": "Short i, like the start of igloo."), and G1U8B#13 ("ends like sink": the steps teach ch and tch). The test checks sorts only.
5. Mound hint over armed gates: **fixed in code** (hidden when the gates rise). I did not see it on screen.
6. Twists play differently: **fixed in substance.** Crystals give a head start he sees in the race, and the rush is faster. The crystal is still a tint.
7. Sled on top of the skier: **partly fixed.** It is beside him in most frames (dA-10-g20, pB-10-g17, dC). It still overlaps him when he carves toward the sled's side (dA-10-g21, 1366, the skier's skis over the sled). On the phone, during the miss tumble the sled and horses run over the snow dome where he lies (pB-12-g17-miss).
8. Phone map Ski it below the fold: **fixed** (Ski it at y 410 of 844).

Review 2 SMALL notes: 12 (for/fur) and 13 ("a double letter") are fixed. 9 is fixed for prompts, but not for How to do it or slashes (MUST 5). Not fixed: 10 (Level 5 labels), 11 (pile names), 14 (the end card repeats the sled, now on a win), 16 (voice), 17 (title), 18 (rhyme spelling).

## Wrong items
- **Two right gates:**
  - **WS28#45** "The ? part of the day is noon." with mid / middle / little, key mid. "The middle part of the day is noon" fits too, and reads more naturally.
  - **G4U25#46** "Don't ? me!" with tickle / table / trouble, key tickle. "Don't trouble me!" fits too.
- **Help that teaches the wrong thing (4):**
  - G1U2#12, #13 and #14, "Which word has short a?": How to do it says "Short i, like the start of igloo."
  - G1U8B#13 "Which word ends like sink?" (bunk): the steps say "ch in chin ... tch says ch: match".
- **Off-topic help on read items (a word search finds at least 376):** the third step is the unit's sort rule, whatever the word:
  - G4U10#0 illness: "Try each word in the gap: the ___, a ___ boy, he did it ___."
  - WS27#9 magnet: "Listen to the part the ? hides."
  - G4U6#23 back: "Un and in mean not. Re means again. Sub means under."
  - G4U11#14 kitchen: "Picture it. After w, or says /er/."
  - WS28#12 outside: "Clap it. Do you hear le at the end?"
  - WS13#9 light: "Look for oa, ow, or o and oe."
  - G4U7#21 ring: "One short vowel letter, then /ch/? Usually tch."
- **Spoken symbols:**
  - How to do it is spoken (`S.speak(h.steps.join(' '))`) and 687 items in 16 units have a step "Tap 🔊 ..." (G4U3, G4U20, G5U15, G5U19 ...).
  - 73 sort prompts speak a slash sound: "Sort by the /er/ part." (WS17), "/aw/" (WS24, G4U20), "Sort by the spelling of /er/." (G5U5, G5U15).
- **Sorts by looks:** 517 of 957 sort items name the pile by letters that are printed in the word on the card (G4U13#37 "bridge" → dge, WS9#24 "chop" → sh/ch/tch, WS13#28 "toe" → o/oe, G4U20#31 "cough" → augh/ough). This is MISTAKES 7c.
- Weak, not wrong:
  - G5U10#70 "Every people has its own ?" (odd English).
  - G5U26#63 "Don't ? your friend in class." ("dismiss" nearly fits).
  - G1U3#36 "Zeidy did a ?" (nod).
  - WS22 oi items: How to do it says only "At the end, it is oy." (point).
- **Clean:**
  - Every key in about 340 hand-read items is right.
  - In the sorts, finds and rhymes I read, every decoy is wrong.
  - No item has 2 gates or a duplicate gate.
  - The key is the only longest gate 22% of the time (read 562/2527, fit 316/1324).
  - The gates are shuffled, so the key is never fixed first.
  - The sound-alike read gates found by machine (jeer / deer / dear, door / dear / deer, these / there / their) are only decoys that sound alike, never the key.
  - Rhyme decoys that share the ending but do not rhyme (double / bubble / dabble) are good.
- **Count:**
  - 2 wrong items: WS28#45, G4U25#46.
  - 4 items with wrong help: G1U2#12, G1U2#13, G1U2#14, G1U8B#13.
  - At least 376 read items with off-topic help.
  - 687 helps and 73 prompts that speak a symbol.

## NOTES
**MUST (each blocks a 4):**
1. **Fix the two fit sentences with a second right gate.**
   - WS28#45: swap "middle" for a decoy that cannot fit, or rewrite the sentence.
   - G4U25#46: swap "trouble".
   - Then run a two-right check over every fit sentence in the bank. I read about 150 of the 1,324.
2. **Fix the 4 Level 1 helps that still teach the wrong thing:**
   - G1U2#12-14 finds: use the find's own vowel.
   - G1U8B#13: give the nk rule.
   - Extend the snowline.js vowel check to finds (it returns early on anything but a sort).
3. **How to do it for a read item:** give only the word's own sounds, and a rule that is true of that word. Never the unit's sort or gap rule (G4U10 "Try each word in the gap", WS27 "the part the ? hides", G4U6 "Un and in mean not" on back, G4U11 "After w, or says /er/" on kitchen). If no rule fits the word, leave the step out.
4. **Sorts he can do by looks (517 of 957):**
   - When the piles are named by letters, do not print those letters on the card. Show the word with that part blanked ("br___", word spoken) so he spells it, or sort by sound.
   - For pure spelling sorts (oa / ow / o_e), blanking the part makes it a real spelling choice.
   - MISTAKES 7c.
5. **Never speak a symbol:**
   - Remove "Tap 🔊" from the spoken How to do it (687 items).
   - Say "the er sound" for "/er/" in the 73 spoken prompts.
   - Extend the test from `prompt.say` to `howTo` steps and to slashes.
6. **Story inside the run** (lifts ingredient 1):
   - Each slope's payoff shows its own cargo arriving (oil, potatoes, flour; pictures from the library first). Today every payoff is the same village painting.
   - Show the hollow coming nearer on the trail strip during the run, so gates 1-15 move the story too.
7. **The sled still overlaps the skier:**
   - It overlaps when he carves toward its side (1366, dA-10-g21). Keep it a lane from his x, not from the track centre.
   - In a miss tumble, hold it back or move it off his line (390, pB-12-g17-miss).
8. **Gates 1-15 have nothing at stake** (lifts Fun): give the run an earlier peak. For example, the sled shows up behind him at the twist (gate 9) and has to be held off for its 3 gates, or the crystals light a lantern he can see at the hollow. Then each run has two peaks, not one.

**SMALL:**
9. Level 5 sort labels are about 10 px on a phone ("word + able / drop e+able / part + ible", G5U28). Use a bigger board font, or two short lines.
10. Pile names a boy cannot read: "short a/e", "short o/u" (G4U1); "mb/bt/sw" (G4U12, on a gate); "c says s" (G4U13); "neither" (G4U25).
11. Rhyme: in 274 of 440 items only the key shares the prompt's last two letters (62%, unchanged). Add decoys that share the spelling but do not rhyme.
12. The end card says the sled twice on a win when the slope challenge is "Beat the sled": "You beat the sled in the final stretch." then "Slope challenge done: Beat the sled in the final stretch." (pB-40-end). Show one line.
13. The phone banner says "Final stretch! 5 clean gates." but every right gate counts, Again gates too. Say "5 right gates".
14. The title is still a white card over the slope.
15. Reb Nosson still speaks with the browser voice (order a recorded voice).
16. Crystal gates: the crystal is only a blue tint on the boards. Show a crystal fly from the gate to the race strip on each right one.
17. Weak sentences: G5U10#70 "Every people has its own ?"; G5U26#63 "dismiss" nearly fits; G1U3#36 "Zeidy did a nod".
18. WS22 oi items: How to do it says only "At the end, it is oy." Add "In the middle, it is oi."
19. Map at 1366: the slope names are pale over the painting (The Ridge, Moguls, Avalanche Fence). Give them a light backing.
20. The miss card skis on by itself only after 5.2 s. GREAT-GAMES 6 asks for a miss of about a second; consider about 3 s, since Ski on is there.

## Best 20 seconds
The two-miss final stretch on a Level 5 slope (p5): "The sled is pulling ahead!" and the bells, the horses come up beside him, he claws back with three right gates, and the sled wins by a hair. He wants to go again.

## Dullest 20 seconds
Gates 4-8 of any run: the same card, three signs and a ski, with nothing chasing him and nothing to win yet. The first rival comes at gate 16.

## Screenshots (reviewer's scratchpad, shots/)
dA-00-title, dA-01-open1/2, dA-10-g9 (crystal tint), dA-10-g20 (sled beside him), dA-10-g21 (sled under the skier), dA-12-g21-miss, dA-14-g18-after, dA-40-end, pB-10-g0, pB-10-g9 (whiteout), pB-10-g17 (stretch), pB-12-g17-miss (sled over the tumble), pB-30-payoff, pB-40-end (sled said twice), dC-10-g10 (rush), p5-10-g18, p5-12-g18-miss, p5-13-g1-how, pL1-10-g0, d4-10-g1 (bridge / dge sort by looks), pF-40-end (handoff), ps-G5U28 (tiny Level 5 labels), map-d, map-p.
