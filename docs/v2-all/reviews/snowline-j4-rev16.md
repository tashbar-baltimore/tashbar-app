# Snowline: fresh review 16 (independent reviewer, 2026-12-19)

**Version:** 972bd97b4 (end card trail count, phone sled). Played on the served build at localhost:8793; game.js, help.js, world.js, bank.js, ws-bank.js and snow.css match the worktree byte for byte. Chromium at deviceScaleFactor 1, speech muted, a banner watcher, STAGE.told read at the end. This reviewer never built Snowline and did not write reviews 1-15.

**Played (screenshots in the reviewer's scratchpad, shots16/; not in the repo):**
- r1: steady boy, 1366, ?lv=G5U10&m=5 (rush), **no speed=**, 2-4 s an answer, How to do it on a question. 3 misses (a sort, gallop/alley in the rush, hoist/joint as the first stretch gate). **Won**; "16 of 19", 1 star, "16 on the Trail" (r1-z-end).
- r2: steady boy, 390, G4U28&m=4 (crystal, prefixes and suffixes), **no speed=**, How to do it on a question (r2-q2-how). 3 misses (a fit, people/pebble, badly/sadly in the stretch). **Won**; "16 of 19", 1 star (r2-z-end).
- r3: 1366, WS9&m=2 (rush), speed=40, **tried to lose**: 2 early misses, then every twist and every stretch gate missed. **Lost**: "The sled got there first. Next run!", "7 of 17", 1 star (r3-z-end). The run grew to 30 gates with the "Again" queue.
- r4: 390, G1U1&m=1 (crystal), speed=40. 4 misses, 2 in the stretch (pan/can, sat/cat), spare used. **Won**; "16 of 20", 1 star.
- r5: 1366, G4U16&m=4 (crystal, ed and ing), speed=40. 4 misses (babies/badge, said/seed, a fit, huge/hole in the stretch). **Won**; "16 of 19", slope challenge done.
- No page errors, never two banners at once, nothing wider than the screen, every race line in STAGE.told. Stars and the Trail count follow the first-try count on all 5 end cards. `node v2/tests/snowline.js`: 28 ok, exit 0.

**Bank (node, loaded as v2/tests/snowline.js loads it, mountains 1, 2, 4, 5; every read item x every wrong pick, 5,054 picks; my script checks each miss line against the letters of both words):**
- **0 lines false about the letters** ("After X, it has Y, not Z", "It has X at the end/start/in the middle", "It starts with ...", "It has no X", "It is a + b", "X_e"). 0 "starts with a vowel, y". 0 "starts with s, not sl" where his pick starts with s.
- Level 4-5 (3,256 picks): **81 (2.5%) show only the word** (rev15 19%); **53 (1.6%) get nothing about the word** (rev15 17%; target under 10%: met).
- 0 lines printed twice on How to do it. The sounds line is gone (rev15 SMALL 3).
- Hand check, 40 random "After X ..." and "It has X at the end." lines: **40 of 40 true**. 34 a weak reader gets at once ("supper. After s, it has u, not p."; "straw. It has aw at the end."; "sleeve. After slee, it has v, not p."). 6 are hard: long consonant chunks ("complete. After co, it has mpl, not ncr."; "conclusion. After co, it has ncl, not nf."), his pick's chunk inside the right one ("combat. After co, it has mb, not m."; "mile. After mi, it has l, not ll."), a repeated r ("worse. After wo, it has rs, not rk."), a fake ending ("protest. It has est at the end.").

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, cargo sled on the end card. Cargo pictures still wait on SNOW4. |
| 2 | Suspense | 4 | The race can be lost (r3), and a stretch with 2 misses still feels close (r4). But "Big head start" came in every won run (4 of 4; SMALL 6). |
| 3 | Movement | 4 | Carving, tumble on the mound (r3-m27-miss), the sled beside him. |
| 4 | Graphics | 4 | Painted world; boards readable on a phone (r2-g18, r4-g18). |
| 5 | Feel | 4 | Instant; tuck; rush feels faster. |
| 6 | Mistakes | 4 | Tumble, his gate struck out beside the right one, the gate comes back. |
| 7 | Something new | 4 | Rush, whiteout, crystals, chase, race, spare miss. |
| 8 | Progress | 4 | "16 on the Trail" now matches "16 of 19" (rev15 SMALL 4 fixed). "Good run!" heads the card even when the sled won with 7 of 17 (SMALL 5). |
| 9 | Sound | 4 | Every race line spoken. Browser voice. |
| 10 | Skill | 3 | Nearly every miss now says something true about the word. But in the ance/ence unit **0 of 11** ance-vs-ence misses name ance or ence, and about 45 lines name a prefix or ending the word does not have (MUST 1, MUST 2). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Miss card and How to do it clean on both sizes (r1-m9-miss, r2-m19-miss, r2-q2-how). The phone sled stays fully in the shot (r4-g18, r2-g18; rev15 SMALL 5 fixed). |
| Correctness | 3 | 0 lines false about the letters (rev15's 240 are gone). But about 45 picks name a fake prefix or ending ("union. It starts with un."; "prettily. It starts with pre." in the y-to-i unit) and about 20 cut a vowel team ("high. After hi, it has gh"; "saw. After sa, it has w"). True letters, wrong lesson (MUST 2). |
| Excitement | 4 | A lost race is now reachable, and the stretch with the sled on the strip works. |
| Fun | 4 | Catch, crystals, rush and spare pay. |
| Feel | 4 | Instant and juicy. |

## Review 15 notes: fixed or not (as I saw them)
**MUST 1** (the start line stands in for the unit's part; a sixth of Level 4-5 gets nothing): **mostly met.** Nothing about the word 17% -> **1.6%** (target met). Prefix misses on AFFIX prefixes now name them ("unaware. It starts with un." over uproar; "unfriendly. It has ly at the end." over friend). Rev15's examples: handbook/hooks "After h, it has a, not oo" (true; not hand + book); eye/eyes still nothing (G4U4#16); seed/said "After s, it has ee, not ai" but Remember is generic (G5U9#33); prettily/easily now "It starts with pre." (worse, see MUST 2). Still open: **in- and im- are not in AFFIX**, so "incomplete. It starts with a vowel, i." over complete (G4U6#5), "inaccurate" over accuse gets nothing (G5U17#19), impatiently/unfriendly nothing; and the endings ed, es/ies, ance/ence are not named (MUST 1 below).
**MUST 2** (y as a vowel; "s, not sl"; wrong sounds): **fixed.** 0 / 0 / no sounds line.
**SMALL 3** (sounds twice): fixed. **SMALL 4** (trail count): fixed. **SMALL 5** (phone sled): fixed. **SMALL 6** (head start every run): open. **SMALL 7** early "ly": open ("early. It has ly at the end." WS9#14). **SMALL 8** sound-for-sound "in the middle, not oa": open (226 "in the middle, not" lines, not re-checked one by one). **SMALL 9** wide chunks: open ("winter starts with wi, not ce" G4U24#3, "hatch starts with ha, not no" G5U1#29). **SMALL 10** leftovers: open.

## NOTES
**MUST (each blocks a 4):**
1. **Suffix units still do not name their part.** "I can choose ance or ence" (G5U20): **0 of 11** picks where one word ends in ance and the other in ence say so: "persistence. It starts with p, not a vowel." over assistance; "attendance. It starts with a vowel, a." over dependence; "fence. It starts with f, not d." over dance; "inference." over entrance (nothing). ed / ing / y to i units: "smiled. It starts with sm, not m." over mile (G4U16), "babies. After ba, it has b, not dg." over badge (G4U16#12, r5-m2-miss), "diaries. After d, it has ia, not a." over dare (G5U8), "hobbies. After h, it has o, not a." over happier (G4U17), injured/envied nothing (G5U8). Prefixes: in- and im- missing from AFFIX (incomplete/complete, inaccurate/accuse, impatiently/unfriendly).
   - Fix: add ance, ence, ed, es, ies, in-, im- to the unit-part step (with the stem check that the rest is a word, or the unit's pile). When both words end in a unit ending and the endings differ, say it: "persistence ends with ence, not ance." Test: every G5U20 ance/ence pick names both endings; every prefix-unit pick on a prefixed word names the prefix, in- and im- included.
2. **Lines that name a word part the word does not have, or cut a team (true letters, wrong lesson).**
   - **Fake prefix or ending, about 45 picks** (help.js line 203, "review 15: the unit's part first", has no stem check): "union. It starts with un." (G5U3#5), "recent ... re", "regal ... re", "rebel ... re", "reptiles ... re", "remainder ... re", "pressure ... pre", "presence ... pre", "pretzel ... pre", "distance ... dis", "substance. It has sub at the start.", "mission" style; in suffix units it hides the real part: **"prettily. It starts with pre." over easily** (G4U17#9, the y-to-i unit), "replied. It starts with re." over ripped (G4U17#4), "regretted ... re" (G5U8#3, the doubling unit), "relied ... re", "referred ... re". Endings: "rally. It has ly at the end." (G5U10#28), "early. It has ly at the end.", "something. It has ing at the end.", "protest/contest. It has est at the end.", "shred. It ends with ed, not ub."
   - **A vowel team or sound cut, about 20 picks** (the handoff says the cut never lands inside a team, but w, y and gh count as consonants): "high. After hi, it has gh, not k." (G1U14#6), "saw. After sa, it has w, not t.", "new. After ne, it has w, not t.", "list. After li, it has st, not ght.", "token. After to, it has k, not wn." (town), "pad. After pa, it has d, not w." (paw), "bear. It has ar at the end.", "uproar. It has ar at the end.", "squeaky. It starts with sq, not br." About 60 more cut an r-vowel ("carpet. After ca, it has rp, not rt."; "for. After fo, it has r, not x."): true, less clear; SMALL 8.
   - Fix: line 203 only when the rest is a word (the same realWord check as line 198) or when the level is that affix's unit; aw, ew, ow, ay, ey, oy, igh, augh and qu as teams in the cut. Test: no prefix/ending line where the rest is not a word (list above); no cut inside those teams.

**SMALL:**
3. How to do it over a read miss drops the card's line in 90 Level 4-5 picks (mostly G5U9, G5U10): the card says "Gallop. It starts with g, not a vowel." and How to do it shows only "Remember: Say each sound. Find the letters for each sound." and three generic steps, no word and no sounds row (r1-m9-how).
4. How to do it from the question shows the answer split up when the item is the unit's example word, 7 items: "in + frequent: not often." on G4U28#0 and #38 (answer infrequent), "peb · ble: two b's." on G4U25#0/#38, "bliz · zard: two z's." on G5U10#3/#38/#58. The gate check (help.js line 268) looks for the whole word only. On other items the same example is off-topic (r2-q2-how: "in + frequent" over happier/happily/unhappily).
5. "Good run!" heads the end card when the sled won and he got 7 of 17 (r3-z-end).
6. "Big head start! Miss 2, still win." in every won run (4 of 4). The race was lost only by missing every twist and stretch gate.
7. Hard chunks for a weak reader: "After co, it has mpl, not ncr", "After co, it has ncl, not nf" (the cut backs off to the vowel, so con- is cut as co + n...); his pick's chunk inside the right one: "combat. After co, it has mb, not m.", "people. After p, it has eo, not e." (172 such lines).
8. Still open from review 15: early "ly" (WS9#14), wide chunks (G4U24#3, G5U1#29), eye/eyes nothing, a miss on "One more like it" queues two more, title card, browser voice, cargo pictures (SNOW4).
9. I never caught a payoff picture before the end card on a win (r1-y-pay already shows the end card after 5 s); not checked further.

## Best 20 seconds
r4, Grade 1 on a phone: crystals caught, then two stretch misses with the sled running beside him, fully in the shot; the spare holds and "You beat the sled!" lands.

## Dullest 20 seconds
r5, the ed and ing unit: "Babies. After ba, it has b, not dg." over badge. True, but nothing about baby + es or y to i, the thing the unit teaches.

## Screenshots (reviewer's scratchpad, shots16/)
r1-a-title, r1-m9-miss, r1-m9-how, r1-g18, r1-z-end, r2-q2-how, r2-m19-miss, r2-g18, r2-z-end, r3-m27-miss, r3-z-end, r4-g18, r5-m2-miss.
