# Snowline: fresh review 4 (independent reviewer, 2026-12-18)

**Version:** de4096a0d, built with `V2_OUT=... node v2/build.js`, served on localhost:8794. Chromium with software graphics, deviceScaleFactor 1, speech stubbed and logged, banners logged as they appeared. The reviewer never built Snowline and did not write reviews 1-3. `node v2/tests/snowline.js`: 0 FAIL.

**Played (scripts and screenshots kept in the reviewer's scratchpad, not in the repo):**
- dA, 1366x768, new boy, WS1 at normal speed: title, the 3-scene opening, 26 gates with 3 misses (gate 3, gate 10 inside the twist, gate 22 inside the final stretch), the twist and the sled chase, the race, payoff.
- pA, 390x844, new boy, WS1 at normal speed: 28 gates, misses at gate 3, gate 10 (twist) and gates 21 and 22 (both in the stretch). "The sled is pulling ahead!", then a win on the head start. End card.
- dC, 1366, ?lv=WS9 (downhill rush), normal speed: 20 gates clean. Won the race. Payoff "Flour reaches the bakery."
- pB, 390, ?lv=WS9 at speed 40: misses at gate 1, gate 10 (twist), 19 and 21 (stretch).
- d5, 1366, ?lv=G5U9 (Level 5) at speed 40: misses at gate 2 and at 18 and 19 (stretch).
- pF, 390, ?skill=WS.G2.U01&from=lesson: 1 miss. Ends on "Back to the lesson" / "Ski on".
- 4 gates each of ?lv=G1U2 (390), ?lv=G4U13 (1366), ?lv=G5U28 (390) and ?lv=WS17 (390). The map ?m=4 at 1366 and 390, and ?m=2 at 1366.
- I did not run the wrong-on-purpose test again (review 3 passed it). What I saw matches it: a miss resets the streak, the gate comes back with no pay, and the miss card goes on after 3.5 s.

**Bank (node, loaded like v2/tests/snowline.js, mountains 1, 2, 4, 5):**
- Machine checks over all 5,650 items:
  - gate count, key on a gate, no duplicate gates;
  - key the only longest gate: read 22%, fit 24%, rhyme 18%, find 22%, sort 19%;
  - key on the first gate 33%;
  - spoken symbols;
  - How to do it naming the key;
  - sorts that can be done by looks;
  - blanked sorts where another pile's letters make a real word that sounds the same;
  - read gates that sound alike;
  - rhyme decoys.
- Read by hand: about 230 items (95 fit, 40 rhyme, 40 read, 25 find, 40 sort) and every item met in play.

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | The opening and each slope's own payoff line are good ("The first sled is in: oil for the menorahs!", "Flour reaches the bakery."). But every payoff is still the same village painting (the cargo pictures wait on SNOW4). The village at the end of the trail bar is a lit circle of about 25-38 px. It reads as a dot, not as the hollow coming nearer. |
| 2 | Suspense | 4 | Two peaks now. At gate 9 the sled shows up beside him with "The supply sled is ahead! Catch it: 2 of these 3 right." A miss lets it pull away (dA-12-g10-miss). The final stretch is close: pA had two misses in the stretch, "The sled is pulling ahead!", and a win on the head start. But the result of the catch is never shown (MUST 6). |
| 3 | Movement | 4 | Carving, zoom, tricks, Reb Nosson beside the gates, the sled racing beside him, the tumble into the snow dome. |
| 4 | Graphics | 4 | A painted world, cast, sled and village. The title is still a white card. On a phone the outer gate is cut at the edge when he carves, and so is the sled. |
| 5 | Feel | 4 | Instant answers, a zoom on a quick right gate, a trick that changes every time (Spin, Twist, Flip, Grab, Big spin), the Tuck at 5. |
| 6 | Mistakes | 4 | A miss is a tumble, then a one-line card with his gate struck out beside the right one. The card goes on by itself after 3.5 s. The gate comes back 2 later with no pay. Review 3's wrong-on-purpose test still holds. |
| 7 | Something new | 4 | The twist at gate 9 (crystals, whiteout, rush) and the sled chase, mounds, ramps, the race. The crystal itself is still only a tint. |
| 8 | Progress | 4 | Trail strip, stars, saved place, gear. The map names are now readable. |
| 9 | Sound | 4 | Recorded music, bells, carve. No emoji or slash is spoken any more (machine check: 0). Still the browser voice. It reads "u_e" in 71 lines, and the twist and chase banners are never spoken. |
| 10 | Skill | 3 | The skill is the move and the levels follow the units. But How to do it now gives the answer before he skis (389 read items say "herd has er."; on 256 blanked sorts it prints the hidden word: MUST 2). About 330 sorts can still be done by looks (MUST 5). 12 blanked sorts have two right gates by ear (MUST 1). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Painted and lively. The sled is never over the skier now. Level 5 labels are about 9-10 px on a phone. The title is a plain card. Things are cut at the edge on a phone. |
| Correctness | 2 | No key is wrong. But 12 blanked sorts have a second right gate when the word is only heard (pair/pear, hair/hare, bee/be ...). How to do it hands over the answer on about 650 items. 3 Level 1 finds teach the wrong digraph. The Remember line is still the unit's rule on many read items. |
| Excitement | 4 | The chase at gate 9 and the race to the hollow. Zoom and tricks. |
| Fun | 4 | Gates 9-11 now have something at stake, so the long ask-and-ski stretch before the first rival is gone. He wants the catch to pay off: it does in the stretch ("2 crystals and the catch: a head start!"), but not at the moment he earns it. |
| Feel | 4 | Instant and juicy. |

## Review 3 notes: fixed or not (as I saw them)
**MUST**
1. Two fit sentences with a second right gate: **fixed.** Both are blocked. I found no second right gate in 95 fit sentences read by hand.
2. Level 1 helps that teach the wrong thing: **partly.**
   - G1U2 short a now names its own vowel, but the example is the answer: "a ... says /a/, as in cat", and cat is a gate (MUST 2).
   - G1U8B#13 now says "Sink ends with nk." (fixed).
   - Still wrong: G1U8#15, #16 and #17 "Which word has sh?" teach "ch in chin ... tch says ch: match" (MUST 4).
3. Read help off topic: **partly.**
   - The How to do it steps no longer give the unit's rule.
   - But the "Remember:" line on How to do it after a miss still does (WS27#9 magnet "Listen to the part the ? hides."; G4U6#23 back "Un and in mean not ..."; G4U10#0 illness "Try each word in the gap"; MUST 3).
   - The new word line names the key before he answers (MUST 2).
4. Sorts by looks: **partly.**
   - 256 of 957 sorts are blanked ("tra___", "sh___t"). That is a real spelling choice. Looked at 1366 and 390.
   - But How to do it on those items prints the whole word ("Say gnat slowly.").
   - 12 blanked items have two right gates by ear.
   - About 330 sorts with marked pile names (u_e, er (end), -ar, mis-, eigh/ey/a) still show the letters (MUSTs 1, 2 and 5).
5. Never speak a symbol: **fixed.** 0 emoji or /x/ in any spoken line (machine). A small leftover: "u_e" is read aloud (SMALL 16).
6. Story inside the run: **partly.** The village grows in the trail bar, but it reads as a dot. The cargo payoffs wait on SNOW4.
7. Sled over the skier: **fixed.** No overlap in 6 runs at both sizes, in carves and in tumbles (dA-12-g10-miss, dA-12-g22-miss, pB-12-g19-miss, pA-11-g11b). It is cut at the phone's right edge (SMALL 15).
8. An earlier peak: **partly.** The sled shows up at gate 9 with the banner, beside him (dA-11-g9b, pB-10-g9), and pulls away after a miss. But "You caught the sled!" / "The sled got away." was never shown: 0 of 4 runs where he caught it (MUST 6).

**SMALL:** 10 (pile names), 12 (sled said once), 13 ("5 right gates"), 18 (oi/oy rule), 19 (map names) and 20 (miss card 3.5 s) are fixed. 11 (rhyme) is partly fixed: now 221 of 440 (50%) items where only the key shares the prompt's last two letters, against 62% before. Not fixed: 9 (Level 5 labels on a phone), 14 (title card), 15 (voice), 16 (crystal tint), 17 (weak sentences G5U10#70, G5U26#63, G1U3#36 are unchanged).

## Wrong items
- **Two right gates by ear (blanked sorts; the word is only spoken, and another pile spells a word that sounds the same):**
  - WS11#28 w___ (weigh/way)
  - WS11#30 pr___ (prey/pray)
  - WS13#28 t___ (toe/tow)
  - WS14#21 b___ (bee/be)
  - WS18#25 ___ (oar/ore/or)
  - WS18#27 b___d (board/bored)
  - WS20#20 st___ (stare/stair)
  - WS20#21 f___ (fare/fair)
  - WS20#22 h___ (hair/hare)
  - WS20#23 p___ (pair/pear)
  - WS20#25 b___ (bear/bare)
  - WS20#26 p___ (pear/pair)
- **How to do it gives the answer before he skis** (the button is on the question card):
  - 389 read items: the third step names the key ("pin has short i.", "herd has er.", "small has all.").
  - 256 blanked sorts: step 1 prints the hidden word ("Say gnat slowly." under "___at").
  - 9 finds where the example is the key: G1U2#12, G1U2#18, G1U6#16, G1U8#12, G1U11#18, G1U13#18, G1U16#16, WS6#27, WS7#25.
  - 2 rhymes: WS1#41 and WS4#44 ("bag, wag" / "tag").
- **Help that teaches the wrong thing:** G1U8#15, #16 and #17 "Which word has sh?". The help is about ch and tch, and "match" is a wrong gate on #15 and #16.
- **The Remember line is the unit's rule, not the word's** (read items; shown on How to do it after a miss):
  - WS27#9 magnet "Listen to the part the ? hides."
  - G4U6#23 back "Un and in mean not. Re means again. Sub means under."
  - G4U10#0 illness "Try each word in the gap: the ___ ..."
  - G4U11#0 herb "After w, or says /er/."
  - WS13#12 our "Look for oa, ow, or o and oe."
  - WS6#18 sock "Silent e at the end? Then o says its name."
  - WS7#16 rub (the same, about u)
  - WS28#19 net "Do you hear le at the end?"
  - G1U6#10 belt (the blend at the start)
  - G4U27#17 there "A person? A thing?"
- **Clean:**
  - Every key I read is right.
  - No second right gate in 95 fit sentences.
  - No read item with a gate that sounds like the key (machine, list of about 80 homophone sets).
  - Rhyme near misses (hood: mood; fairy: starry; laughter: later) never rhyme.
  - Gates are shuffled. The key is the only longest gate in at most 24% of any kind.
- **Count:** 12 two-right items. About 656 helps that give the answer. 3 wrong helps. At least 10 off-topic Remember lines in my sample (the same unit-rule pattern runs through most read items).

## NOTES
**MUST (each blocks a 4):**
1. **Blanked sorts with two right gates by ear (12 items above).**
   - Give each a short meaning cue, shown and spoken ("pear, the fruit"), or leave it out.
   - Add a test: fill the blank with every other pile and check the result against a sound-alike list.
   - WS20 (air/ear/are/ere) is mostly sound-alike pairs: check every item there.
2. **How to do it must not give the answer before he skis.**
   - On the question card, show only the steps (no gate word, no "X has Y", no hidden word: say "Say the word you hear slowly").
   - Keep the word line ("herd has er", "sh · a · p · e") for How to do it after a miss, where it is already shown.
   - Find and rhyme examples must not be a gate word.
   - Test: How to do it on the question card never contains the key, or the word of a blanked sort.
3. **The Remember line on read items:** use the same rule as the How to do it fix: the word's own pile, or nothing. Never the unit's sort, gap or meaning rule (the 10 examples above). Extend the test to `remember()`.
4. **G1U8#15-17 "Which word has sh?":** give the sh line ("sh in ship", as G1U7 does), not the ch/tch one.
5. **Sorts still done by looks (about 330):** blankOf skips any pile name with a mark in it ("u_e", "er (end)", "-ar", "mis-", "eigh/ey/a", "’s").
   - Strip the marks before matching (a_e: blank the a and the e), so these get the blank too: WS15, WS27, WS30, G4U2-5, G4U12, G4U13, G4U18, G4U20, G4U24, G4U26, G5U9, G5U13, G5U15, G5U16, G5U19, G5U21, G5U23, G5U25, G5U27.
   - Sorts about how a word changed (double it, + es) may keep the word.
   - Test: no sort card shows the letters of its own pile.
6. **The catch at the twist ends in silence.**
   - "You caught the sled!" is sent as a low banner (`S.banner(..., R.caught)`), so it is dropped whenever another banner is up, and in practice it always is. Make it a normal banner, and let Reb Nosson say it.
   - Also say the chase start out loud. A Level 1 boy cannot read "Catch it: 2 of 3 right."
7. **Story (review 3 MUST 6, still partly done):**
   - When SNOW4 arrives, show each slope's cargo in its payoff.
   - Meanwhile, make the hollow in the trail bar read as a village (a bigger painted cut-out, or a small village picture), not a lit dot.

**SMALL:**
8. Level 5 gate labels are about 9-10 px on a phone ("drop e+able", "part + ible", G5U28). "part + ible" is teacher talk.
9. The title is still a white card over the slope.
10. Reb Nosson still speaks with the browser voice (order a recorded voice).
11. The crystal is still only a blue tint (show a crystal fly to the race strip).
12. Weak sentences: G5U10#70 "Every people has its own ?", G5U26#63 (dismiss nearly fits), G1U3#36 "Zeidy did a nod".
13. On screen, slashes still show in some prompts and helps ("Sort by the /er/ part." WS17, "/aw/" WS24 and G4U20, "says /a/" in Level 1 finds). Write "the er sound".
14. Phone: when he carves, the outer gate is cut at the screen edge (pA-11-g11b: "fix" shows as "ix"); the sled is cut at the right edge.
15. Rhyme: 221 of 440 items still have only the key sharing the prompt's last two letters.
16. The voice reads "u_e", "a_e" and so on in 71 lines. Say "u, consonant, e" or "silent e".
17. Weak find helps: G5U20 "Think: distant or absent? Or learn it."; G4U21 "Clap it. One sound or two in the middle?" (clapping does not show a double letter).

## Best 20 seconds
pA on the phone: two misses in the final stretch, "The sled is pulling ahead!", bells, the horses come up beside him, and he wins by the head start he earned at the twist.

## Dullest 20 seconds
The catch at gate 11: he wins the chase and nothing happens. The sled just drops away with no word, no sound line and no banner.

## Screenshots (reviewer's scratchpad, shots4/)
dA-open-00-title, dA-open-01-open1/2/3, dA-open-10-g9 (chase banner), dA-open-11-g9b (sled beside him at the twist), dA-open-12-g10-miss (sled pulls away, not over the tumble), dA-open-11-g11b, dA-open-13-g3-how, dA-open-11-g20b (stretch), dA-open-12-g22-miss, dA-open-40-end (payoff), pA-ws1-11-g11b (gate cut at the edge), pA-ws1-40-end, pB-ws9-10-g9 (phone chase, blank sort), pB-ws9-12-g19-miss, pB-ws9-13-g19-how, dC-ws9-30-payoff, g5s-p-0 (tiny Level 5 labels), ws17-p-1 ("sh___t", "/er/" on screen), map-d, map-p, pF-hand-40-end (handoff).
