# Snowline: fresh review 17 (independent reviewer, 2026-12-19)

**Version:** a7aa15f1e (review 16 notes: real word parts only, teams kept whole, ance/ence named). Played on the served build at localhost:8793; game.js, help.js, world.js, bank.js, ws-bank.js and snow.css match the worktree byte for byte. Chromium at deviceScaleFactor 1, speech muted, a banner watcher. This reviewer never built Snowline and did not write reviews 1-16.

**Played (screenshots in the reviewer's scratchpad, shots17/; not in the repo):**
- r1: steady boy, 1366, ?lv=G5U24&m=5 (rush, less and ness), **no speed=**, 2-4 s an answer, How to do it on a question (r1-q3-how). 3 misses (they're/we're, a rhyme, a fit in the stretch). **Won**; "17 of 20", 2 stars.
- r2: steady boy, 390, G4U28&m=4 (crystal, prefixes and suffixes), **no speed=**, How to do it on the first question (r2-q1-how). 3 misses, one in the stretch (planner/plastic, r2-m20-miss). **Won**; "17 of 20", 2 stars (r2-z-end).
- r3: 1366, G5U17&m=5 (whiteout, prefixes), speed=40, How to do it on a question (r3-q2-how) and from a miss card (r3-m3-how). 4 misses, 2 in the stretch. **Won**; payoff picture "Medicine reaches the doctor." then the end card (r3-y-pay, r3-z-end).
- r4: 390, WS12&m=2 (rush), speed=40, **tried to lose**: a miss at gate 2, then every gate from the twist on. **Lost**: "The sled won this time.", "7 of 17", 1 star, "The sled won the final stretch. Next run!" (r4-z-end).
- r5: 390, G1U14&m=1 (crystal), speed=40. 3 misses, one in the stretch (sky/cry, r5-m22-miss); How to do it from a question and from a miss card (r5-m8-how). **Won**; payoff "New chalk reaches the cheder." (r5-y-pay).
- r6: steady boy, 1366, G5U20&m=5 (ance/ence), **no speed=**, How to do it from a miss card (r6-m2-how) and a question. 3 misses. **Won**; "18 of 20".
- Two more short speed=40 runs on G5U20 missing 3-4 stretch gates: the sled won the stretch, "Slope marked!" still heads the card (the slope was marked), "The sled won the final stretch. Next run!" under it.
- Title (title-d, title-p): clean. No page errors, never two banners at once, nothing wider than the screen. Stars and the Trail count follow the first-try count on every end card. `node v2/tests/snowline.js`: 28 ok, exit 0.

**Bank (node, loaded as v2/tests/snowline.js loads it, mountains 1, 2, 4, 5; every read item x every wrong pick, 5,054 picks; my script checks each miss line against the letters of both words):**
- **0 lines false about the letters** (every "After X, it has Y, not Z", "It has X at the start/end/in the middle/before the e", "It starts with", "It ends with X, not Y", "It has no X", "It is a + b", "X_e"). Two flagged by the script are true on a second look ("try. It has y at the end, not ay." over tray; "far. It has ar at the end, not ear." over fear).
- **ance/ence: 12 of 12** picks where one word ends in ance and the other in ence now say both ("persistence. It ends with ence, not ance."; "inference. It ends with ence, not ance." over entrance too).
- Level 4-5 (3,256 picks): **123 (3.8%) show only the word** (rev16 81); **85 (2.6%) get nothing about the word** (rev16 53). Up a little because fake parts were removed. 36 of the 123 are the contractions unit (G5U9, SMALL 4).
- 0 lines printed twice on How to do it. How to do it after a miss now always keeps the miss line (rev16 SMALL 3: 0 left). 0 examples that give away the answer (rev16 SMALL 4: fixed; my first count of 87 was the sort steps that list every pile, which is allowed, and items whose answer is "word").
- Team cuts: 3 left, all from the new "keep a shared prefix" step on words that do not have that prefix: "reply. After re, it has pl, not a." over reach, "rewash. After re, it has wa, not a." over reach, "reveal. After re, it has v, not a." over real (each cuts the ea of his pick). 222 lines where his chunk sits inside the right one (rev16 172).
- **Hand check, 40 random miss lines: 40 of 40 true.** 36 a weak reader gets at once ("pause. After p, it has au, not a."; "bunk. It has k at the end."; "boil. It has b at the start, not c."; "shake. It has k before the e, not v."). 4 are weak: "unkind. It starts with a vowel, u." over kind (the prefix unit; it should say un), "rewrap. After re, it has w, not g." (cuts wr), "benches. After b, it has e, not o." over boxes (the es unit, nothing about es), "happiness. After h, it has a, not ai." over hairless (the less and ness unit, nothing about ness or less).

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | The payoff picture now comes before the end card on a win ("Medicine reaches the doctor.", "New chalk reaches the cheder.": warm and clear). Cargo pictures still wait on SNOW4. |
| 2 | Suspense | 4 | The race can be lost (r4 and two stretch losses). But "Big head start! You can miss two" came in **every** won run again (5 of 5; SMALL 6). |
| 3 | Movement | 4 | Carving, the tumble on the mound (r3-m3-miss, r5-m22-miss), the sled in the world beside him. |
| 4 | Graphics | 4 | Painted world, big readable boards; phone race strip and miss card fit (r2-m20-miss). |
| 5 | Feel | 4 | Instant; tuck; rush is fast. |
| 6 | Mistakes | 4 | Tumble, his gate struck out beside the right one, the gate comes back two later (r3 q3 and q6). |
| 7 | Something new | 4 | Rush, whiteout, crystals, chase, race, spare miss. |
| 8 | Progress | 4 | "The sled won this time." now heads a lost run (rev16 SMALL 5 fixed, r4-z-end). Trail count matches. |
| 9 | Sound | 4 | Every race line spoken. Browser voice. |
| 10 | Skill | 3 | ance/ence fixed (12 of 12) and no line is false. But in the prefix units **half** the misses on a prefixed word still do not name the prefix: "unfriendly. It starts with a vowel, u." over friend in "I can add a prefix without changing the word" (MUST 1). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Miss card, race strip and How to do it clean on both sizes. Two small layout notes (SMALL 5, 6). |
| Correctness | 4 | 0 false lines, 0 answers given away. Fake parts are down from about 45 to about 12 (MUST 2 list); 3 team cuts left. Up from 3. |
| Excitement | 4 | A lost race is reachable; the stretch with the sled beside him works. |
| Fun | 4 | Catch, crystals, rush and spare pay. |
| Feel | 4 | Instant and juicy. |

## Review 16 notes: fixed or not (as I saw them)
**MUST 1** (suffix and prefix units do not name their part): **half met.** ance/ence **12 of 12** (was 0 of 11). ed now named ("smiled. It has ed at the end." over mile and smile). Still not: y to i ("prettily. It starts with pr, not a vowel." over easily, G4U17#9; "babies. After ba, it has b, not dg." over badge, G4U16#12, unchanged); **prefixes: 33 of 65** prefix-unit picks (G4U6, G4U28, G5U17, G5U23) where the right word has the prefix and his pick does not name it. Rev16's own test cases still fail: "inaccurate." over accuse gets nothing (G5U17#19), "impatiently." over unfriendly nothing (G5U17#20).
**MUST 2** (fake parts, team cuts): **mostly met.** "union starts with un", "prettily starts with pre", "regretted ... re" are gone; aw/ew/ow/igh are kept whole. Left: see MUST 2 below.
**SMALL 3** (How to do it drops the miss line): fixed (0). **SMALL 4** (example is the answer split up): fixed (0); the off-topic part is open ("un + important: unimportant." over regretted/refreeze/referred, r3-q2-how). **SMALL 5** ("Good run!" when the sled won): fixed. **SMALL 6** (head start every run): open, 5 of 5. **SMALL 7** (hard chunks): open ("incomplete. After inco, it has mpl, not rr." over incorrect, G4U6#5; 222 his-chunk-inside lines). **SMALL 8** (review 15 leftovers): open (early "ly" WS9#14, wide chunks "winter starts with wi, not ce" G4U24#3, eye/eyes nothing, title card fine, browser voice, SNOW4). **SMALL 9** (payoff picture): seen on every win (r3-y-pay, r5-y-pay).

## NOTES
**MUST (each blocks a 4):**
1. **Prefix units still miss the prefix on half the picks.** The new part step (help.js, review 16 notes) names a prefix only when (a) the word has 7+ letters, and (b) the rest is a bank word or the unit's text names the prefix. (a) drops unkind, unpack, refill, retell, rewrap, subway, reunite; (b) fails because the unit rules start with a capital ("Un, dis and non mean not. Re means again."; "Un and in mean not. Re means again. Sub means under.") and the test looks for lowercase "un"/"re"/"sub", and because realWord only knows bank words (friendly, usual, finished, accurate are not in it). Results: "unfriendly. It starts with a vowel, u." over friend (G5U17#2); "unaware. It starts with a vowel, u." over beware (G5U17#1); "unusual. It starts with a vowel, u." over casual (G5U17#0); "unkind. It starts with a vowel, u." over kind and "unchanged. It starts with a vowel, u." over change (G4U28#2, #8); "unpack. It starts with a vowel, u." over snack (G4U6#2); "rewash. It starts with rew, not c." over cash (G4U6#6); "refill. After r, it has e, not ai." over rail (G4U6#7); "reunite. It starts with r, not a vowel." (G5U17#12); "submerge. It starts with s, not a vowel." over emerge (G5U17#16); "misguide. It starts with m, not a vowel." over ignite (G5U17#18); "subway." over shy (nothing, G4U6#10); "inaccurate." over accuse and "impatiently." over unfriendly (nothing; rev16's own examples). y to i: "prettily ... pr, not a vowel" over easily; "babies ... b, not dg" over badge.
   - Fix: match the unit text case-blind; in a unit that teaches the prefix (its rule, pile or tapSay) drop the 7-letter floor for that prefix; when his pick lacks it, say "unfriendly starts with un." For the y-to-i units, use the same "rest + y" check the ies step already has for ily/ied/ier ("prettily is pretty + ly: y to i"). Test: every pick in G4U6, G4U28, G5U17, G5U23 where the right word starts with the unit's prefix and his pick does not names that prefix; G4U16#12 and G4U17#9 name the y to i.
2. **About 15 lines still teach a part the word does not have, or cut a team (true letters, wrong lesson).**
   - The new "keep a shared prefix" cut has no stem check: "reply. After re, it has pl, not a." over **reach**, "rewash ... wa, not a." over **reach**, "reveal ... v, not a." over **real** (each cuts ea in his pick); "pretzel. After pre, it has tz, not q." (G5U16#15), "rebel. After re, it has b, not g." over regal (G5U18#7), "reptiles. After re, it has pt, not t." (G5U7#3), "replenish. After re, it has pl, not c." over recent, "unfriendly. After un, ..." over union (G5U17#2, #4).
   - Fake parts from the part step: **"present. It has pre at the start."** over recent (G5U18#6, the homograph unit: pres-ent, not pre + sent), "relied. It starts with re, not app." over applied (G5U8#13, the ed unit: rely + ed; "app" is no part), "pigment. It has ment at the end." over permit (G5U10#19), "news. It has s at the end." over new (G5U28#26), "away. It has aw at the start, not w." over way (WS29#1: a + way, not aw).
   - Group names read as letters, 5 lines: "open. It has open at the start." (WS26#8, twice), "double. It has double at the start." (G4U25#17, twice), "tract. It has tract at the start." (G5U26#25).
   - Fix: the shared-prefix cut only when the rest of both words is a word or the unit teaches that prefix (the same hasP check), else fall back to the vowel-safe cut; a prefix by the realWord test only when the word is also not a sound-alike root (present, pigment); never a pile line that is the whole word. Test: none of the lines above; no "After re/pre/un" on reach, real, union, regal, recent, pretzel.

**SMALL:**
3. Steady 5 of 5 "Big head start! You can miss two" on won runs (rev16 SMALL 6; waits on the HOS QUESTION).
4. Contractions unit (G5U9): 36 of 68 miss cards show only the word ("You’ve." over you’re; "We’ll." over we’ve). The real lesson, "we’ll = we + will", is on How to do it only. Put it on the card: "We’ll. It has ’ll, not ’ve." or the = line.
5. G1 fit, How to do it from a miss card shows Remember (the old step 2, "Try each word in the gap...") above "1. Read the sentence. Say blank for the gap." The order reads backwards (r5-m8-how).
6. Phone, first question: the "Tap the gate to ski through it." hint stays up behind How to do it and touches the top of the card (r2-q1-how).
7. The payoff card after a win shows one pale, empty-looking star (r3-y-pay, r5-y-pay), right before an end card with 2 gold stars. A boy may read it as "no stars". Gold, or none.
8. Off-topic example on How to do it from a question: "un + important: unimportant." over regretted/refreeze/referred (r3-q2-how); "empti + ness" (r1-q3-how) shows a non-word without saying y to i.
9. Still open from earlier: hard chunks (mpl, ncl; 222 his-chunk-inside lines), early "ly" (WS9#14), wide chunks ("again. It starts with ag, not m." WS19#12; "winter ... wi, not ce"), eye/eyes nothing, browser voice, cargo pictures (SNOW4). "REVIEW: CLOSED SYLLABLES" over a stretch question is a hard label for a weak reader (r2-st1).

## Best 20 seconds
r2, Grade 4 on a phone, steady pace: three crystals, the sled caught, then the final stretch with the sled painted beside him and the strip on top; one miss ("I write my homework in my planner.") and he still beats it.

## Dullest 20 seconds
Not played, read in the bank: the prefix unit saying "Unfriendly. It starts with a vowel, u." to a boy who skied "friend". True, and nothing about un, the one thing the unit teaches.

## Screenshots (reviewer's scratchpad, shots17/)
title-d, title-p, r1-q3-how, r2-q1-how, r2-m20-miss, r2-st1, r2-z-end, r3-q2-how, r3-m3-miss, r3-m3-how, r3-y-pay, r3-z-end, r4-m2-miss, r4-z-end, r5-m8-how, r5-m22-miss, r5-y-pay, r6-m2-how.
