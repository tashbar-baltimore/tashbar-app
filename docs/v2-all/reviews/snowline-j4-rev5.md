# Snowline: fresh review 5 (independent reviewer, 2026-12-18)

**Version:** 139d1df0e, served from a fresh build on localhost:8793. Chromium with software graphics, deviceScaleFactor 1, speech stubbed and logged, banners logged as they appeared. The reviewer never built Snowline and did not write reviews 1-4. `node v2/tests/snowline.js`: 28 ok, 0 FAIL.

**Played (screenshots in the reviewer's scratchpad, shots5/; not in the repo):**
- sA, strong boy, 1366, ?lv=WS5&m=2: 16 clean (twist: whiteout, caught the sled), 1 miss in the stretch (gate 17). Lost the race.
- wB, weak boy, 390, ?lv=G1U8&m=1: misses at gates 2, 5, 10 (twist), 18, 20 (stretch). Caught the sled 2 of 3, won the race. How to do it on the card at 3 and 9, and after the misses at 2 and 5.
- mC, mixed boy, 1366, ?lv=G4U2&m=4 (blanked sorts): misses at 4, 10 (crystal twist), 19 (stretch). 2 crystals, caught the sled, won.
- pD, mixed boy, 390, ?lv=G5U25&m=5: misses at 9 (twist) and 17 (stretch). Won.
- All at speed=40, the gate chosen by the judge's key (or a wrong gate on purpose).

**Bank (node, loaded like v2/tests/snowline.js, mountains 1, 2, 4, 5, 5,650 items):**
- Every key is one of its gates; no duplicate gates.
- Key on the first gate 32%; key the only longest gate 18-24% per kind.
- 0 slashes on screen, 0 slashes, underscores or emoji in speech.
- How to do it on the question card: 0 items name the key or a blanked sort's hidden word. My check flagged 7, all false hits ("Pick the right one" when the key is pick).
- Blanked sorts were checked against a homophone list of about 200 sets.

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | The payoff lines are good ("Blankets reach the hollow.", wB-z-end), but every slope still ends on the same village painting (the cargo waits on SNOW4). The village in the trail bar is about 25 px at 1366 and about 14 px on a phone (wB-q-g3-how). It reads as a dot. |
| 2 | Suspense | 4 | "You caught the sled! A head start at the end." now shows in every run (sA-b-g12-9, mC-b-g15-6, wB-b-g15-5). The stretch is a real race: wB won with 2 misses; sA lost with 1. But no twist, chase or race line is spoken (MUST 3). |
| 3 | Movement | 4 | Carving, the tumble into the snow dome, Reb Nosson beside the gates, the sled racing beside him (sA-b-g9-5), jumps. |
| 4 | Graphics | 4 | A painted world and cast. The title is still a plain card. Level 5 gate labels are about 9 px on a phone (pD-g1-gates). |
| 5 | Feel | 4 | Instant answers, zoom and tricks, Tuck at 5, the miss card goes on by itself. |
| 6 | Mistakes | 4 | Tumble, then a one-line card with his gate struck out beside the right one (mC-m-g10-miss). The gate comes back with no pay. |
| 7 | Something new | 4 | Whiteout, crystal gates, the rush, the sled chase, mounds, ramps, the race. The crystal is still only a tint. |
| 8 | Progress | 4 | Trail bar, stars, saved place, a race strip in the stretch. |
| 9 | Sound | 4 | Music, bells, carve. No symbol is read aloud, and "u with a silent e" replaces "u_e". Still the browser voice. The twist, chase, catch, crystal and head-start banners are silent: 0 spoken lines with "sled" in 4 runs. |
| 10 | Skill | 3 | The answer is no longer in the question-card help. But that help is now empty on 134 sorts (MUST 1), and 148 of 957 sorts can still be done by looks (MUST 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Lively and painted. The phone catch banner wraps to 3 lines over the question card (wB-b-g15-5). Level 5 labels are tiny on a phone. |
| Correctness | 3 | No wrong key. The 12 sound-alike sorts and the 4 wrong-help items from review 4 are fixed. Left: 2 rare sound-alike blanks, help with no rule on 134 sorts, and some off-topic help lines (SMALL 6). |
| Excitement | 4 | The sled shows up at gate 9, the catch now pays off on screen, and the race to the hollow. |
| Fun | 4 | Gates 9-11 have a stake and an answer. |
| Feel | 4 | Instant and juicy. |

## Review 4 notes: fixed or not (as I saw them)
**MUST**
1. 12 sound-alike blanked sorts: **fixed.** All 12 show the whole word now. Two rarer ones are left (SMALL 5).
2. How to do it gives the answer before he skis: **fixed.** Nothing names the key or the hidden word. But the fix strips too much (MUST 1).
3. Remember line on read items: **fixed.** The line is now the word's own letters ("mean has ea.") or "Say each sound. Find the letters for each sound." (WS27#9, WS13#12, WS6#18, WS28#19 checked).
4. G1U8#15-17 "has sh?": **fixed.** "Find the letters sh side by side."
5. Sorts done by looks: **partly.** 458 are blanked now, but 148 still show their own pile's letters (MUST 2).
6. The catch ends in silence: **partly.** The banner now shows (sA-b-g12-9). It is not spoken, and neither is the chase start (MUST 3).
7. Story: **open.** The cargo waits on SNOW4. The hollow in the trail bar is unchanged (MUST 4).

**SMALL:**
- 8 ("part + ible" is now "ible"), 13 (no slashes on screen, machine check: 0), 16 (speech says "silent e") and 17 (G4U21: "Two of the same letter side by side is a double."; G5U20: "Look at the last four letters") are fixed.
- Still open: 8's size part (Level 5 labels on a phone), 9 (title card), 10 (voice), 11 (crystal tint), 12 (weak sentences, owned by the lessons), 14 (phone edge), and 15 (rhyme: still 221 of 440, 50%).

## NOTES
**MUST (each blocks a 4):**
1. **How to do it on the question card now has no rule on 134 sorts and 2 rhymes.**
   - What happens: howTo(it, key) drops every step that names the key, so a rule that lists all the piles goes too. On WS11 nail the rule "Look for ai, ay, or the rest." is dropped because the key is ai.
   - What he gets on WS11#21-25, G4U2 and others: "1. Ski the gate that fits it. 2. Tap the speaker to hear it. Which gate fits?", with the steps in the wrong order (mC-q-g12-how, G4U2#29 "sl___"). The wrong order is in 503 items.
   - G4U2#32 has one step only.
   - 11 finds repeat a step: G1U2#12 "Say each word on the gates. Ski the word that has short a. Say each word on the gates. Pick the right one." (also G1U2#18, G1U6#16, G1U11#18).
   - Fix: hide a step only when it names the key alone (or the hidden word), not when it lists every pile. Put "Tap the speaker" first. Never add a step that is already there.
   - Test: on the question card, every sort and find still has one step that is not generic.
2. **Sorts still done by looks: 148 of 957.** Three causes in help.js blankOf:
   - (a) END = /end/ matches "Sort by the **blend**". All of WS10 and G4U8 (22 items: scratch, spray, shred) are never blanked.
   - (b) toks() cannot read these pile names: "u alone", "o alone", "-sion (zh)", "a before l", "mb, bt, sw", "other team" (77 items). Examples: WS15 cute, G4U5 mole, G5U25 "decoration" next to "-tion" (pD-g20-gates), G4U12 knock, G4U20 straw.
   - (c) The word is kept whole when any other real word fills the blank, even one that sounds different (spray/stray), and even a word from the key's own pile (chop/shop: sh and ch are in one pile) (49 items, WS9, WS12).
   - Fix: block the blank only for a homophone from another pile. For a real homophone, give a meaning cue or leave the item out.
   - Test: count sorts whose card shows its own pile's letters, and lower the count.
3. **No twist, chase or race line is spoken** (rule: "Every screen's lines are read aloud", LESSON-STAGE.md).
   - Silent: "The supply sled is ahead! Catch it", "You caught the sled!", "The sled got away", "2 crystals!", "You caught it before: a head start!", "The sled is pulling ahead!".
   - A Level 1 boy (wB) cannot read "Catch it: 2 of 3 right". Let Reb Nosson say the chase start and the result, between gate words.
   - Give the catch banner a short phone line, as the stretch banner has. Now it wraps to 3 lines over the card and the money (wB-b-g15-5).
4. **Story inside the run (review 4 MUST 7).**
   - The cargo cell waits on SNOW4.
   - The hollow in the trail bar does not wait on art: make it a small village picture, not a lit circle of about 14 px on a phone.

**SMALL:**
5. Two sound-alike blanks left: G4U11#34 t___n (turn/tern), G5U5#41 s___f (surf/serf). Add tern, serf, fir and fur to SOUNDALIKE.
6. Off-topic help lines:
   - Every G4U11 sort says "Picture it. After w, or says er." (turn has no w).
   - WS20: "Read the small words. They tell you which one." There are no small words in the game.
   - 26 rhyme items have the vowel example "Short a: cat. Short i: sit." (WS1#38-41).
7. After a miss, a NEW item with the same rule comes later labelled "Again:" (wB gate 11, G1U8#25, never seen before). It pays nothing and does not count for the chase, even inside the twist. Label it "One more like it" and let it count.
8. Banners share one spot. The catch banner comes 0.9 s after the 1.6 s crystals banner and covers it (mC gates 14-15).
9. The race: sA caught the sled, had 1 miss in the stretch and lost. The code says one miss "still just wins". "The sled got there first" showed at gate 21 while gate 22 was still to come. My bot answered at once, so check this again at a boy's pace.
10. "Tap 🔊" is printed on screen in the How to do it steps (G5U25#2, pD-q-g16-how; 278 items in the miss-card help, G4U2 and others). Write "Tap the speaker".
11. Still open from review 4: Level 5 labels about 9 px on a phone (pD-g1-gates), the title card, the browser voice, the crystal tint, rhyme 50%.

## Best 20 seconds
wB on a phone: missed the first twist gate, got the next two, "You caught the sled!", then two misses in the stretch, "The sled is pulling ahead!", and still won on the head start.

## Dullest 20 seconds
mC, a blanked G4U2 sort ("sl___") in the crystal twist: he opens How to do it and gets "Ski the gate that fits it. Tap the speaker to hear it." The card teaches nothing about ai, a_e or eigh.

## Screenshots (reviewer's scratchpad, shots5/)
sA-b-g9-5 (chase start), sA-b-g12-9 (catch banner), sA-b-g16-12 (head start), sA-m-g17-how, mC-q-g12-how (empty help), mC-m-g10-miss, mC-b-g15-6, wB-b-g15-5 (phone banner over the card), wB-q-g3-how, wB-m-g2-how, wB-g11-gates, wB-z-end, pD-g1-gates (tiny labels), pD-g20-gates (sort by looks), pD-q-g16-how.
