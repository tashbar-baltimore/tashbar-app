# Snowline: fresh review 6 (independent reviewer, 2026-12-18)

**Version:** a1f4ba679, served from a fresh build on localhost:8793 (game.js, help.js and ws-bank.js checked byte for byte against the worktree). Chromium, deviceScaleFactor 1, speech stubbed and logged, banners logged with a page watcher (it also records any moment two banners are up at once). The reviewer never built Snowline and did not write reviews 1-5.

**Played (screenshots in the reviewer's scratchpad, shots6/; not in the repo):**
- rA, strong boy, 1366, ?lv=WS5&m=2, **no speed=**, 2-4 s before each answer: clean through the twist (whiteout), caught the sled, 1 miss in the stretch. Won with 26.2 s of the sled's 35.6 s.
- rB, strong-then-shaky boy, 390, ?lv=G1U8&m=1, **no speed=**, 2-4 s: caught the sled, **2 misses in the stretch (gates 17, 19). Won** (49.1 s of 55.1 s).
- mC, mixed boy, 1366, ?lv=G4U2&m=4, **no speed=**, 2-4 s: misses at 4, 10, 11 (crystal twist, 1 crystal, the sled got away), 17, 19. Clean stretch. Won with 27.6 s of 42.1 s.
- sE, strong boy, 1366, ?lv=WS20&m=2, **no speed=**, 2-4 s: caught the sled, 2 misses at the start of the stretch. Lost by 0.1 s (4 of 5 gates).
- pD, weak-to-mixed boy, 390, ?lv=G5U25&m=5, speed=40: misses at 3, 9, 17, 18, 20; 3 crystals and the catch; 1 miss in the stretch, won by 14 s.
- bk (1366, G4U2) and bp (390, WS11), speed=40: banner screenshots taken the moment each race banner showed; 2 sorts missed on purpose in each, How to do it opened.

**Bank (node, loaded as v2/tests/snowline.js does, mountains 1, 2, 4, 5, 5,650 items, 957 sorts):**
- Every key is on a gate; key on the first gate 33%. No slash, underscore or emoji in any spoken line.
- How to do it on the question card never names the key. The only "hidden word" hit is G4U2#32 g___ (gate), whose step says "Which gate fits?". Harmless.
- 646 sorts blanked. Sorts left that show their own pile's letters: about 40, mostly piles named by a rule (soft c, + s, word + able) or true sound-alikes kept whole on purpose. That is down from 148.
- Sound-alike check (about 230 sets, the fill had to be another gate's spelling): 2 hits (SMALL 4).
- Rhyme: the key is still the only gate sharing the word's last two letters in 221 of 440 (50%).

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | The race story is now spoken ("The supply sled is ahead! Catch it.", "You caught the sled!", "Potatoes reach the hollow."). The trail village is now a real small picture (rB-b-stretch-g16). But every slope still ends on the same painting; the cargo waits on SNOW4. |
| 2 | Suspense | 3 | At a boy's pace the final race is not a race (MUST 1): 2 misses won in rB, 1 miss won by about 2.5 gates in rA, a clean run won by 2.5 gates in mC. Only sE was close. The twist chase is good. |
| 3 | Movement | 4 | Carving, tumble, jumps, the sled beside him in the twist and the stretch (rA-m18-how). |
| 4 | Graphics | 4 | Painted world and cast. Level 5 labels about 9 px on a phone at first sight (pD-g14-gates). The title card is still plain. |
| 5 | Feel | 4 | Instant, tuck at 5, the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, a one-line card with his gate struck out (rB-m17-miss), the gate comes back, "One more like it" now counts. |
| 7 | Something new | 4 | Whiteout, crystals, rush, the chase, the race. The crystal is still only a tint. |
| 8 | Progress | 4 | Trail bar with the village, the race strip, stars, saved place. |
| 9 | Sound | 4 | Every race line is spoken now (checked in all 6 runs). Still the browser voice. |
| 10 | Skill | 3 | Much better: 646 sorts blanked, looks-only sorts down to about 40. But 43 sorts still get no rule on the question card, including rev 5's own example WS11 nail. And 107 Remember lines print the speaker emoji, followed by the same sentence again (MUST 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Lively. No two banners ever overlapped in 6 runs. On a phone the head-start banner wraps to 3 lines over the trail bar, the money and the race strip while the gates are live (bp-B-4). |
| Correctness | 3 | No wrong key. Left: 2 sound-alike blanks, 107 Remember lines with an emoji, an off-topic example on G4U27. |
| Excitement | 3 | The sled at the twist is a real peak. The final race is won before it starts for most boys (MUST 1). |
| Fun | 4 | The twist has a stake and an answer. |
| Feel | 4 | Instant and juicy. |

## Review 5 notes: fixed or not (as I saw them)
**MUST**
1. Help on the question card stripped bare: **partly.** 134 sorts with no rule are now 43, not the 7 the HANDOFF claims. WS11#21-25 (nail, train, main, hay, stay) still read "Say the word slowly. Tap the speaker to hear it. Which gate fits? Ski the gate that fits it." The rule "Look for ai, ay, or the rest." names only one other gate, so it is still dropped. Also: WS14#21-25, WS24#19-20, G4U7#33-40 (ch/tch), G4U13#35-38, G4U25#25-32, G4U27#25-28, G5U17#40-45 ("Re means again" dropped). "Tap the speaker" is still second after "Say the word slowly." on all 646 blanked sorts, so he is told to say a word he cannot see. No repeated steps (0).
2. Sorts done by looks: **fixed** in the main. From 148 to about 40, and those are rule piles or true sound-alikes.
3. Twist, chase and race lines spoken: **fixed.** The phone catch banner is short ("Caught it! A head start.", bp-B-2). The head-start banner is not (SMALL 5).
4. Story: **partly.** The village is a picture now. The cargo still waits on SNOW4.

**SMALL:** 5 (turn/tern, surf/serf), 6 (G4U11, WS20, rhyme help) and 7 ("One more like it" counts in the twist: pD gate 12) are **fixed**. 8 (banners overlapping) is **fixed**: never two at once. 9 (the race) is **not fixed** (MUST 1). 10 is **partly fixed**: the steps say "Tap the speaker", but the Remember line above them still prints "Tap 🔊" (MUST 2). 11 is still open.

## NOTES
**MUST (each blocks a 4):**
1. **The final race is not fair at a boy's pace.** The rule is that one miss just wins and two lose. Played without speed=:
   - What happened: rB **won** with 2 misses. rA won with 1 miss and 9.4 s to spare, about 2.5 gates. mC won clean by 14.5 s. sE lost with 2 misses by 0.1 s.
   - Why (game.js stretchStart): C is the average time for a clean gate over the WHOLE run. That includes the slow opening, the steer hint and the whiteout. In the stretch he is in a tuck: in rA the clean stretch gates took 3.6-4.5 s, but C came out at 5.7 s. With no miss earlier, M = C, though a real miss costs about 6.7 s.
   - "The sled is pulling ahead!" then fires for a boy who still wins easily (rB-b-pull-g20).
   - Fix: set C from his last 4-5 clean gates (or measure the gate spacing at the start of the stretch). Give M a floor of the real tumble cost.
   - Test: drive the stretch at a fixed pace (for example 3 s an answer, no speed=). Clean must win by about a gate, 1 miss must win by less than a gate, 2 misses must lose.
2. **Help text still teaches nothing on 43 sorts, and the miss card prints an emoji and repeats itself.**
   - (a) help.js howTo `bad()`: a rule that names the key and only ONE other gate is dropped, though it names no hidden word and explains the choice. See WS11 "Look for ai, ay, or the rest.", G4U7 "One short vowel letter, then ch? Usually tch.", G4U25 "double it or use ck" and G5U17 "Re means again."
     - Fix: keep a unit rule that names 2 or more pile spellings, or that is the same for every item in the unit. Hide only a step that is about this one word.
   - (b) On blanked sorts, put "Tap the speaker to hear it." first, before "Say the word slowly."
   - (c) On 107 items (all of G4U2 and others) the miss card's How to do it shows "Remember: Tap 🔊. Is it a_e, ai, ay, eigh or ey?" and then step 2, "Tap the speaker. Is it a_e, ai, ay, eigh or ey?" (bk-sortmiss1).
     - Fix: run remember() through the same emoji swap. Then the step filter at game.js line 259 will drop the repeat.
   - Test: every sort or find on the question card has one step that is not generic, and no screen text has U+1F50A.

**SMALL:**
3. The run goes on after the race ends. Up to 4 more gates follow "You beat the sled!" or "The sled got there first." (pD gates 27-30, mC 27-30, sE 23-24). Let leftover "Again" and "One more like it" gates finish before the stretch starts, or end the run at the flag.
4. Two sound-alike blanks: WS11#24 h___ (hay/hey: ey is on a gate) and WS11#29 sl___ (sleigh/slay: ay is on a gate). Keep them whole.
5. Phone head-start banner: "You caught it before: a head start!" is 3 lines over the trail bar, the money and the race strip (bp-B-4). Give it a short line, as the catch banner has.
6. The same "One more like it" item twice in a row: sE gates 23 and 24 were both WS20#8. The pick at game.js line 361 does not look at R.again.
7. G4U27#25-37 (person/object sort): the example under How to do it is "Root: part of a plant. Route: a way to go." It is off-topic.
8. G4U2#32 g___ (gate): two speaker steps ("Tap the speaker. Is it ...?" and "Tap the speaker to hear it. Which gate fits?"), because "Ski the gate that fits it." holds the hidden word "gate".
9. Still open: Level 5 labels about 9 px on a phone (pD-g14-gates), the title card, the browser voice, the crystal tint, rhyme 50%, cargo (SNOW4).

## Best 20 seconds
sE at 1366, at a boy's pace: caught the sled in the whiteout, missed the first two stretch gates, "The sled is pulling ahead!", fought back, and lost by a tenth of a second. That is the race the game should give every time.

## Dullest 20 seconds
rB on a phone: two misses in the final stretch, the sled "pulling ahead", and then a clear win anyway, then one more gate after the race was over. Nothing he did in the stretch mattered.

## Screenshots (reviewer's scratchpad, shots6/)
rA-q4-how, rA-m18-how, rA-b-catch-g12, rB-b-stretch-g16, rB-m17-miss, rB-b-pull-g20, rB-z-end, mC-m4-how, mC-q6-how, pD-g14-gates (tiny labels), pD-q12-how, bk-sortmiss1 (emoji plus a repeated line), bk-B-4 (catch banner at 1366), bp-B-2 (phone catch banner), bp-B-4 (phone head-start banner, 3 lines).
