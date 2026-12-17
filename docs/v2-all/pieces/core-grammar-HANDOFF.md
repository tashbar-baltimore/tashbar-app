# 3L HANDOFF (grammar lessons) — read this first

**Seat:** 3L, session_011aBuQqPG8DYBiScQSHwbNn from 2026-12-17 03:30 UTC (PROMPT-V6 seat 6; taken over, quiet since 20:01). Before: session_01Ub8m74h9axfV2c3gspcyAs from 2026-12-16 18:05 UTC (taken over from session_011aBuQseg82vDqJgzpzMs2u, quiet since 14:50); before that session_011aBuQseg82vDqJgzpzMs2u, from 2026-12-16 14:00 UTC (taken over from session_0185JPkybiQZSNyHXFoCChjU, quiet since 03:12).

## Done
- Batch 3 (g2-11 to g2-15) built and tested: 0 fails, audit meets all but review; review GRAM-G2-B asked.
- REV1's GRAM-G2 notes, every point fixed (see the GRAM-G2-FIX line in LANES review queue). Test: all 10 lessons Done at 1366 and 390, 0 fails. Audit: g2-6, 9, 10 MEET THE RULES; g2-1-5, 7, 8 wait only on the re-review (old scores 1-2).

- Reviewed MATH-G3-FRAC-FIX (2L's work) while waiting: 10 Pass, `docs/v2-gallery/reviews/math-g3-frac-fix-3l.json`; MISTAKES 32 added.

- 2026-12-16 18:30 (session_01Ub8m74h9axfV2c3gspcyAs): 3L2's GRAM-G2-B-FIX note on g2-12 fixed (lowercase owners, names before plain plurals, 'the' owners in sorts); rules pass on g2-1..15 for MISTAKES 32/47/50 and rule 14 points: g2-3 command/exclamation sorts lost their end marks, g2-8 and g2-5 points made true. Re-review GRAM-G2-B-FIX2 asked. gr-check.js now flags choices never right (MISTAKES 47) and 'X or Y?' asks.

- While it waits (same session): reviewed FIX1-C (`reviews/g2-words-fix1-c-3l.json`: ws13 Pass; ws12, 14, 15 Needs work, false heart words) and WS-G1-SPK (`reviews/g1-words-spk-3l.json`: speaker Pass; the Level 1 maker draws cow and car as middle-sound words: wrong answer, Units 1-5; MISTAKES 55). g2-3 own-command build accepts every right order. Batch 4 planned below (rules checked), not built.

- 19:10: GRAM-G2-B-FIX3 asked (maker: Who's right? third person `{ c: [...] }`, shuffled; 29 counted ones in g2 fixed; test fixes). Reviewed FIX3-A (Pass, 2 point fixes for FIX3: g5 ws28, g4 ws17).
- For 3L2/3L3 (not done by 3L, their files): their counted Who's right? items need `{ c: [name, says] }` too; `node docs/v2-all/program/gr-check.js v2/app/grammar g3-1 ...` lists them ("two-person Who's right? outside Together").

## Level split
As written in `core-grammar.md` "Level split": 3L Level 2 and the maker `gr-unit.js`; 3L2 Level 3; 3L3 Level 4 then 5. Level 6: whoever finishes first writes it in the card first.

## Next (exact)
-1. (session_011aBuQqPG8DYBiScQSHwbNn, 2026-12-17) GRAM-G2-C PASSED (FIX3). Its small notes fixed: g2-16 oops 'Yesterday Pita jumpt' (and its why no longer says 'always'), g2-16 right-longest 3/6 -> 1/6 (jumpted, laughted decoys); g2-17 'talked at Hop' -> smiled; g2-19 teach 3 split in two (had / has helps a verb), hook point two whole sentences; g2-20 big alt 'its teeth'; the red hC outline is gone from every right part in g2-1..20 (MISTAKES 59; hC stays only on 'not a noun / not a verb' steps). 10 OK 0 fails at 1366.
   BATCH 5 BUILT (g2-21 contractions with not, snow; g2-22 pronouns, barn; g2-23 I and me, cake; g2-24 my/his/our/their, ship; g2-25 I'm/he's/we're, Hop in the hat). Each file header lists its breaking words and its two-right test. Decisions: (a) build decoys are lowercase when the right first word is shown lowercase (the maker lowers a first word that is not a name, so a capital decoy 'They' would give it away); (b) every owner blank names its owner '(It belongs to Shmuli.)' (MISTAKES 64); (c) I/me picks show whole sentences, never a one-word I/me/we blank (Abba and we made is right English); 'I and Abba' is never a wrong choice and is in alt; (d) 'were' is never a wrong card in a spelled-right task (MISTAKES 69), it has a we're-or-were sort; (e) games: program.json says 'The Switch Yard (level to come)', so the stage shows Coming soon; 3G adds the lines.
   NEXT: when the g2-21..25 test is 0 fails (G2ONLY, both sizes) and the audit count did not go down, ask review GRAM-G2-D in LANES. While it waits: review the oldest batch I did not build. Then batch 6 = GRAM.L02.25 on (adjectives what kind / how many, a/an/the, -er/-est, adverbs, prepositions): plan each rule against 5 breaking words first.
0. BATCH 4 BUILT 2026-12-16 ~19:50 UTC (g2-16 past -ed, g2-17 will, g2-18 is/are/was/were, g2-19 has/have/had, g2-20 verbs that change): 10 OK 0 fails, audit clean but the review. REVIEW asked as GRAM-G2-C (with REV4's FIX3 small notes). Do NOT build batch 5 until it passes. While it waits: review the oldest batch I did not build, or fix AIM FOR misses. Then batch 5 = GRAM.L02.20 on (read program.json for the next rows; plan each rule against 5 breaking words first).
0b. (old) GRAM-G2-B-FIX3 PASSED (REV4). Its small notes fixed 19:50 (g2-6 'no part can be shared', g2-1 note 6 cards 3 fragments + a fix step (product 5), g2-14 longer taps, g2-12 line): asked together with batch 4. NOW: build batch 4 (plan below).
1. (old) GRAM-G2-B-FIX2 came back Needs work (rule 12 Who's right?, g2-3 4-card taps, g2-12 test stall); all fixed 2026-12-16 19:10 as GRAM-G2-B-FIX3, waiting for re-review (do not build). While it waits: review the oldest batch I did not build (REV queue), or fix AIM FOR misses.
2. When it comes back: fix every point, add new kinds to MISTAKES.md, check g2-1..15 for the same mistake.
3. Then batch 4: g2-16 past tense -ed (GRAM.L02.15), g2-17 future with will (L02.16), g2-18 is/are/was/were (L02.17), g2-19 has/have/had (L02.18), g2-20 irregular past (L02.19). Stories not used yet: g1-pita, g1-hop, g1-reads, g1-tooth (some), g1-ding (only g2-13).
   For each: data file + html (copy g2-15.html), LESSONS in `v2/tests/g2-math-pv.js` (product 4), `lesson` in program.json (edit the one line, keep the file's format), mk.py, test, static check, look, audit, queue line.

## Plan for batch 4 (rules checked against breaking words BEFORE building; 3L, 2026-12-16)
- **g2-16 past -ed (GRAM.L02.15), Pita in the mud (g1-pita p1-p8).** Rule: "Most verbs add -ed to tell what already happened." Breaks: went, saw, ran, sat (so "most", and Lesson 20 teaches them). Use only verbs that just add -ed (rolled, pulled, laughed, splashed, jumped, looked, yelled, kicked, licked, pushed, played): no doubling (tugged, hopped), no e-drop (baked), no y to i (cried). -ed sounds /t/ /d/ /id/ but is always spelled -ed: oops "Eli wrote jumpt." Time cues: yesterday, last night (never "today": "Today I jumped" is past too). Picks: jump / jumps / jumped (3 choices, rule 12).
- **g2-17 future will (L02.16), Eli reads (g1-reads).** Rule: "Will + an action word tells what has not happened yet." The verb after will has no -s or -ed (will read, not will reads, will readed). Breaks: "will" as a name (Will is not a cast name; avoid) or a noun; "going to" is future too: say "One way to tell the future: will." Picks: read / reads / will read with tomorrow, yesterday, every night.
- **g2-18 is, are, was, were (L02.17), the loose tooth (g1-tooth).** Rule: "One: is (now), was (before). More than one, and you: are (now), were (before)." Breaks: you (one boy) are, so name you; I am / I was, so no I items (or a note "with I: am, was"); a group noun is one (the class is: matches g2-11); joined subjects are more than one (Eli and Avi are). Never "if I were".
- **g2-19 has, have, had (L02.18), Hop in Abba's hat (g1-hop).** Rule: "One (he, Eli, Hop): has. More than one, I and you: have. Before now, for all: had." Breaks: I have, you have (so name I and you); the class has. Map says "helping verbs": teach owning first, then one screen "has/have + -ed: Eli has jumped".
- **g2-20 irregular past (L02.19), story g1-ding.** Rule: "Some verbs do not add -ed. They change: go/went, see/saw, come/came, run/ran, sit/sat, eat/ate, get/got, make/made." True as stated (some). Oops: "Shmuli goed home." Never list a verb that also takes -ed (dream/dreamed).

## Plan for batch 5 (rules checked against breaking words BEFORE building; 3L, 2026-12-16)
Stories not used yet in Level 2 grammar: g1-market, g1-harvest, g1-fair, g1-treehouse, g1-shabbos, g1-mirror, g1-clock, g1-lighthouse (read each catalog row before use). NEVER a pronoun for Pita (the catalog says both his and her): name Pita, or "it".
- **g2-21 contractions with not (GRAM.L02.20).** Rule: "Join two words. An apostrophe takes the place of the missing letter: is not, isn't; do not, don't." Breaks: can't (cannot, two letters gone: say "the missing letters"); won't (will not changes: teach as one that changes, or leave out; decide: leave out, note in header); ain't never. Oops: "is'nt" (apostrophe where the space was). Pairs: isn't, aren't, wasn't, weren't, don't, doesn't, didn't, hasn't, haven't, can't. Ties to Lessons 18-19 (is/are/was/were, has/have).
- **g2-22 pronouns I, you, he, it, we, they (L02.21).** Rule: "A pronoun takes the place of a noun: Eli, he; the bell, it; Eli and Avi, they." Breaks: you is one or more; I/we include the speaker (only in quotes or notes he "wrote"); boys' names take he; things and animals take it (Hop: it; never Pita). No she (the map row lists none; all cast are boys and men).
- **g2-23 I and me (L02.22).** Rule: "I does the action. Me gets the action. Test: take away the other name (Avi and me went: me went? No: Avi and I went)." Breaks: "between you and me" (fine), "It is I" (formal: never used), "me and Avi" (polite order: the other person first, taught as a second line). Oops: "Me and Eli ran."
- **g2-24 possessive pronouns my, his, our, their (L02.23).** Rule: "my, his, our, their tell who it belongs to." Breaks: their/there/they're (sound-alikes: one screen, never a counted pick that hangs on spelling alone); its vs it's (not in the row: leave out); her (not in the row; boys only). Ties to Lesson 12 ('s).
- **g2-25 contractions with pronouns I'm, he's, we're (L02.24).** Rule: same as g2-21: "I am, I'm; he is, he's; we are, we're." Breaks: he's = he is OR he has (use only he is, say so in header); it's vs its (it's = it is only); they're vs their. Oops: "were" for we're (MISTAKES: a missing apostrophe makes another word).

## Static check (mine, quick)
`node docs/v2-all/program/gr-check.js v2/app/grammar g2-11 ...`: right-longest share of picks (keep under 1/3), tap targets once each, instruction words. It loads gr-unit.js + the lesson in a vm with GRU stubbed.

## Checks
- `G2ONLY=grammar/g2-1,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
- Audit: `STDAUDIT=<scratch>/aud.json STDAUDIT_FAST=1 G2ONLY=... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js && python3 docs/v2-all/program/audit.py <scratch>/aud.json && python3 docs/v2-all/program/mk.py`

## Decisions
- "Builds on" says "Level 1" / "Lesson n", never "Grade" (HoS: Level 1-7 on screen).
- g2-4 warm-ups follow its `builds` (Lesson 1), so the warm-up label and its items match.

## Note from FIX2 (2026-12-16)
Seat FIX2 (session_011aBuQpsJpUt6WAiopfswPi) fixed rule 12 in g2-1 to g2-15 while 3L waited on a re-review: 92 two-choice questions now have a real third choice or are "tap every" (list in `docs/v2-all/FIX2.md`). Every lesson plays to Done at 1366 and 390. Check: `node docs/v2-all/program/choices.js -v`. The re-reviewer of GRAM-G2-B-FIX should look at the new items too.

## Note from 3L3 (2026-12-17, session_01Ub8m78DS5MB3LdA7co1pj1)
- REV4 (`docs/v2-gallery/reviews/grammar-g4-f-fix-rev4.json`, g4-30) found a maker point in `gr-unit.js` (yours): every big moment with a tap shows the notes panel and the tap box with the same sentences one above the other (at 390 the notes fill the screen twice). Rule 14, 'no line that repeats another': show the notes once, as the tap box under the label. Every grammar lesson with a tap big moment needs a re-look after it.
