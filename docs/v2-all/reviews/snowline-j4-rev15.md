# Snowline: fresh review 15 (independent reviewer, 2026-12-19)

**Version:** 2ab66d832 (review 14 notes, help.js). Played on the served build at localhost:8793; game.js, help.js, world.js, bank.js, ws-bank.js and snow.css match the worktree byte for byte. Chromium at deviceScaleFactor 1, speech muted, a banner watcher, STAGE.told read at the end. This reviewer never built Snowline and did not write reviews 1-14.

**Played (screenshots in the reviewer's scratchpad, shots15/; not in the repo):**
- r1: steady boy, 1366, ?lv=G5U17&m=5 (whiteout, the prefix unit), **no speed=**, 2-4 s an answer, How to do it on a question (r1-q2-how). 3 misses (fit, meaning sort, a stretch fit). **Won**; "17 of 20", marked (r1-z-end).
- r2: steady boy, 390, G1U14&m=1 (crystal), **no speed=**, How to do it on a question. 2 misses (fit, read night/light). **Won**; "17 of 19", 2 stars, marked (r2-z-end).
- r3: 1366, WS17&m=2 (whiteout), speed=40. 4 misses, 2 of them in the stretch, spare used. **Won** the race; "16 of 20", 1 star, "Get 17 of 20 to mark it" (r3-z-end).
- r4: 390, G4U17&m=4 (whiteout), speed=40. 3 misses (prettily twice, one stretch sort). **Won**; 18 of 20, marked.
- r5: 1366, G5U3&m=5 (crystal), speed=40. 3 misses (plume twice, handbook in the stretch). **Won**; 18 of 20, marked.
- No page errors, never two banners at once, nothing wider than the screen, every race line in STAGE.told. Stars follow the count (r3: 1 star at 16 of 20). `node v2/tests/snowline.js`: 28 ok, exit 0.

**Bank (node, loaded as v2/tests/snowline.js loads it, mountains 1, 2, 4, 5; each read item x each wrong pick, 5,054 picks; my script counts what the miss card and How to do it print, as game.js builds them):** Level 4-5: 3,256 wrong picks. **626 (19%) show only the word** (rev14 54%). **546 (17%) get nothing about the word** (rev14 28%; its target under 10%). 0 false "has no X", 0 Remember lines naming a pile as letters, 0 steps "X has Y" naming his pick's part, How to do it never prints the miss line twice. New "It starts with ..." line: **2,230 of 3,256 Level 4-5 picks (68%)**. New "Its sounds: ..." line: 368 picks.

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story | 3 | Spoken race story, cargo sled on the end card. Cargo pictures still wait on SNOW4. |
| 2 | Suspense | 4 | r3 won with 2 stretch misses on the spare. But "Big head start! Miss 2, still win" came in all 5 runs (SMALL 6). |
| 3 | Movement | 4 | Carving, tumble on the mound (r4-m5-miss), the sled beside him. |
| 4 | Graphics | 4 | Painted world; boards readable on a phone (r4-g17). |
| 5 | Feel | 4 | Instant; tuck; the miss card skis on by itself. |
| 6 | Mistakes | 4 | Tumble, his gate struck out beside the right one, the gate comes back. |
| 7 | Something new | 4 | Whiteout, crystals, chase, race, spare miss. |
| 8 | Progress | 4 | Stars and "mark it" follow the count. "19 on the Trail" over "17 of 19" still (SMALL 4). |
| 9 | Sound | 4 | Every race line spoken. Browser voice. |
| 10 | Skill | 3 | Much better (only the word 54% -> 19%), but the new start line names the first letters, not the unit's skill: 0 of 32 prefix-word misses name the prefix (MUST 1). |

## Table B
| Point | Score | Why |
|---|---|---|
| Look | 4 | Miss card and How to do it clean on both sizes (r4-m5-miss, r4-m5-how, r2-m9-how, r1-q2-how). Sled half off the phone edge (r4-g17). |
| Correctness | 3 | Review 14's false lines are gone. New ones: "yell starts with a vowel, y", "toe: t, o, e", and 226 "starts with s, not sl" lines where his own pick starts with s (MUST 2). |
| Excitement | 4 | Stretch with the sled on the strip; r3 came down to the spare. |
| Fun | 4 | The catch, crystals and spare pay. |
| Feel | 4 | Instant and juicy. |

## Review 14 notes: fixed or not (as I saw them)
**MUST 1** (read misses that teach nothing; a step naming his pick's part): **partly met.** Steps or Remember "X has Y" naming a part his pick has in the same place: 416 -> 0 by machine (13 sound-for-sound lines remain where his pick holds the letter inside a team, e.g. "bat has a in the middle, not oa"; true, SMALL 8). Only the word 54% -> 19%. Nothing about the word 28% -> **17%, target under 10% not met** (G5U17 35, G5U23 35, G5U18 31, G5U10 28). Rev14's examples now: tray/clay "starts with tr, not cl", thirst/shirt "th, not sh", paint/main "p, not m" (all true); replenish/punish "starts with r, not p" (true, but not re); friend/build "starts with fr, not b".
**MUST 2** (false "has no X", pile names as letters): **fixed.** 0 by machine. very/every now "starts with v, not a vowel"; lady now only the word.
**SMALL 3** (miss line twice): **fixed** for the miss line; the sounds now print twice on every "Its sounds" pick (SMALL 3 below). **SMALL 4** head start: open (all 5 runs). **SMALL 5** early "ly": open. **SMALL 6** two counts on the end card: open. **SMALL 8** phone sled: open (r4-g17). **fly/fix**: now "fly starts with fl, not f" (see MUST 2).

## NOTES
**MUST (each blocks a 4):**
1. **The start line stands in for the unit's skill, and a sixth of Level 4-5 still gets nothing.** "It starts with ..." is on 68% of Level 4-5 picks and mostly names the first consonants, while the unit's part goes unsaid. Prefix words (unusual, unaware, unfriendly, unfinished, unchanged, nonspecific, discourage, replenish, reunite, submerge, misguide, unbelievable, telescope, prequel): **32 picks, 0 name the prefix**, 21 say "starts with ..." ("unusual. It starts with a vowel, u." G5U17#0; "unfriendly. It starts with a vowel, u." over friend G5U17#2; "unchanged starts with a vowel, u." G4U28#8), 11 only the word (unaware/uproar G5U17#1). Suffix words: "prettily. It starts with pr, not a vowel." over easily (G4U17#9, r4-m5-miss), "skipping starts with sk, not h" over hopping (G4U16#2), "spied starts with sp, not s" over said (G5U8#29). Still nothing: handbook/hooks (G5U3#18, r5-m17-how), unaware/uproar, eye/eyes (G4U4#16), walk/work, seed/said (G5U9#33).
   - Fix: before the start line, try the unit's part on the right word (prefix + stem, stem + suffix, y to i, doubling) even when the stem is not in the word list ("un + friendly"; for replenish, "It has re at the start"); compounds as two words (hand + book); one added letter ("eyes has s at the end; eye has no s"). Use the start line only when the start is the real difference. Test: every prefix-unit miss on a prefixed word names the prefix; Level 4-5 with nothing about the word under 10%.
2. **New false or misleading lines (about 240 picks).**
   - y called a vowel, 12 picks: "yell. It starts with a vowel, y." (G1U5B#7), "your ... a vowel, y" (WS4#14), yolk (G5U2#17), yearns (G5U5#19). In these words y is a consonant. (readMiss `on()` uses `[^aeiouy]`.)
   - "It starts with X, not XY" where his own pick also starts with X: **226 picks** (167 blends): "seed. It starts with s, not sl." over sled (G1U12#7), "supper ... s, not st" over steer, "spied ... sp, not s" over said, "supplies ... s, not spl" over split, "fly ... fl, not f" over fix, "bolt ... b, not bl" over blot. A weak reader sees sled start with s and reads the line as false.
   - "Its sounds" wrong, 5 picks: "toe: t, o, e" (WS14#11), "shoe: sh, o, e" (G5U3#22), "buy: b, u, y" (G4U17#15, 2 picks), "laugh: l, augh" (WS22#13, 2 picks). Debatable, 5 picks: "could/would/should: c, ould" (ould is two sounds). "square: s, qu, are" is fine.
   - Fix: y at the start is a consonant; compare whole onsets in words ("It starts with s and a vowel; sled starts with sl") or skip the line when one onset begins the other; oe, uy and augh (laugh) as teams or keep those words out of the sounds line. Test: no "starts with a vowel, y"; no start line where his pick begins with the named start; every sounds line matches a hand-checked list.

**SMALL:**
3. The sounds print twice on How to do it on all 368 "Its sounds" picks: "h · i · m" then "Remember: Its sounds: h, i, m." (G1U2#8).
4. End card "19 on the Trail" over "17 of 19 gates right" (r2-z-end, r3-z-end).
5. Phone: the sled is half off the left edge in the stretch (r4-g17).
6. "Big head start! Miss 2, still win." in all 5 runs (3 head-start points every time); the stretch rarely feels at risk. I never lost (r3 won with 2 stretch misses).
7. early "ly at the end" (WS9#14) open; lady/late now only the word (WS26#5).
8. Sound-for-sound lines where his pick holds the letter inside a team or elsewhere: "bat has a in the middle, not oa", "fed has e in the middle, not ee", "content has n in the middle, not s" (13). True, but hard for a weak reader.
9. Wide chunks that cut a sound: "winter starts with wi, not ce" (G4U24#3), "hatch starts with ha, not no" (G5U1#29).
10. Still open: a miss on "One more like it" queues two more (rev14 SMALL 7), title card, browser voice, cargo pictures (SNOW4).

## Best 20 seconds
r3, Level 2 whiteout: caught the sled, 11 clean, then two stretch misses with the sled closing on the strip; the spare holds and "You beat the sled!" lands on the last gate.

## Dullest 20 seconds
r4, the -ly unit on a phone: "Prettily. It starts with pr, not a vowel." over easily; How to do it repeats it with three generic steps. Nothing about pretty + ly or y to i.

## Screenshots (reviewer's scratchpad, shots15/)
r1-a-title, r1-q2-how, r1-z-end, r2-m9-how, r2-z-end, r3-m21-how, r3-z-end, r4-m5-miss, r4-m5-how, r4-g17, r5-m17-how, r5-z-end.
