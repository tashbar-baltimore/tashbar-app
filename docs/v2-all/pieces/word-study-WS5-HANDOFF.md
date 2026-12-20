# Word Study WS5 HANDOFF: Level 5, 28 units (session_01T5wrcjgr9cy41TZCzVnzJU)

- **Done (2026-12-20):** seat taken (lock `claude/claim-word-study-WS5`, STATUS section H); all 28 units checked: W1 (plain words) clean, only S1 (no scene) fails; a scene and an act designed for every unit (below); picture orders WS5-1 (Units 1-14) and WS5-2 (Units 15-28), 56 pictures, written in `docs/art-orders/WS5.md` and emailed.
- **Exact next step:** the maker upgrade has landed (WS1, commit e635a2157: `cfg.scene = { pic, alt, grows, at, places }`, spelling on `at`, sorting into `places`, short try of 6, `cfg.reteach`). Two things before ws1 can be built honestly:
  1. **The pictures.** No library picture shows a woodpile with three racks (looked: axe-splitting-wood, dash-wall-wood, bonfire-by-lake, garden fence), and piles drawn in code on a stand-in would be the easy way. So each unit is wired the day its WS5 scene arrives: open the picture, measure `at` (the blank board he writes on) and `places` (one per group) in % of the picture, set `grows.pieces` to the unit's cut-out (plus its `ws-w-*` word pictures), then run the checks below.
  2. **Two acts the core does not have yet** (needed by Levels 4-8, not only 5): **split** (he taps between two letters to cut the word into its parts on the scene: Units 10-13, and every syllable unit of Levels 4 and 6) and **snap** (he drags a front or end piece onto the word on the scene and sees the new word: Units 7, 8, 9, 14-28). Build each once in `v2/app/stage/pv.js` (with its `PV.resultOf` line), add the kind to `ACT` in `docs/v2-all/program/mistakes.js`, let `ws-unit.js` take `cfg.split` / `cfg.snap` lists, and write it in `docs/v2-all/CHANGES.md`. Claim it first with a line in STATUS section H (seat WS5 offers to build it; check that WS1, WS4 or WS6 has not started it).
  Meanwhile: write each unit's own `reteach` (another way, the table below) in its `ws<n>.js`; it needs no picture.
- **Open:** pictures WS5-1 and WS5-2 SENT 2026-12-20, not arrived yet (look in the Tashbar Art Inbox and issue #1489). The maker upgrade (WS1) not landed yet.

## Decided and why
- **World of Level 5: Glen Avenue, Baltimore,** with the Glen Avenue Crew (cast `docs/core-growth/C45-map.md` section 5; they are 11 in Grade 5), because the library already has their cast cards (`core-c45-cast-*`), so every picture can match them. One place in the neighborhood per unit, never the same place twice, each with a job where the word matters.
- **Grows:** one cut-out per unit, ordered, plus the unit's own word pictures (`ws-w-*`) where they exist, so the things he spelled fill the scene.
- **Acts** use the five things he can do to a word: sort it, build it, fix the wrong letter, split it, snap on a piece. Each unit uses the one that IS its rule (a split rule is a split; an ending rule is snapping the ending), and no two units in a row use the same scene or the same main act.

## Scene and act, one line per unit (reteach = "teach it again, another way")
| Unit | Rule | Scene (order #) | Main act (try and check) | Reteach, another way |
|---|---|---|---|---|
| U01 | short vowels, tricky ones | Zeidy Benaim's woodpile (1) | sort each log-word onto the rack of its vowel sound; fix the label ("laff") | say it slowly, hold the vowel; tricky ones shown as a family (rough, tough, enough) |
| U02 | long vowels | train yard (3) | build the word on the car door: pick the team (ai, ay, a_e, ey ...) | one long sound, many spellings: a car per spelling, the same sound |
| U03 | you, moon, book | the sukkah (5) | hang each word on its chain (you / moon / book) | the three key words said side by side, he matches by ear |
| U04 | ar, air, or | the marsh boardwalk (7) | build the word on the trail sign: choose ar, air/are/ear, or/ore/our | the sound first, then the spellings that make it, sorted on the boardwalk |
| U05 | /er/: er, ir, ur, or, ear | the beach flags (9) | fix the wrong er-spelling on each flag | word families (shirt, squirt, thirst) built one by one |
| U06 | aw, oi, ou | the park fountain (11) | slide the word into the pipe of its sound | mouth shape for each sound, then the spellings |
| U07 | plurals s, es, ies | the zoo reptile room (13) | snap s, es or y-to-ies onto the sign; the tank fills | the rule as three questions: ends in s/x/ch/sh? consonant + y? else s |
| U08 | ed and ing | Dovid's word machine (15) | set the lever (double, drop e, y to i, just add); the word comes out | short vowel + one consonant = double, shown on 3 words, then e, then y |
| U09 | contractions | Purim packing table (17) | two words in the box, he taps the letters that drop out; the ' takes their place | full words and short words read side by side in a sentence |
| U10 | closed syllables | the lumberyard (19) | saw the board between the two middle letters (jog/ger, den/tist) | clap the parts, then find the two letters in the middle |
| U11 | open or closed | the Glen Avenue shops (21) | cut the word; the first door opens (long sound) or stays shut | try both cuts and say each; keep the one that is a real word |
| U12 | two vowels, not a team | the lighthouse (23) | split between the two vowels (ri/ot, pi/a/no) | say it: two sounds = two parts |
| U13 | vowel teams stay together | the bleachers (25) | split the word, keeping each team in one seat | teams in color first, then split around them |
| U14 | le, al, el | the farm stable (27) | hang the ending on the stall door; count the letters before le | consonant + le words built from their last part back |
| U15 | er, or, ar at the end | the museum hall (29) | build the end of the nameplate | job words (director, governor) take or; three ar words learned by heart |
| U16 | /ul/, /un/ at the end | the mountain trail (31) | fix the end of the word on each marker and climb | each ending with its family (mountain, captain; signal, global) |
| U17 | prefixes (un, dis, re, sub, over, mis, non) | Dovid's robot bench (33) | snap a front piece on; the gadget changes to match | the base word stays whole: cover the prefix, read the base |
| U18 | homographs | the Chanukah stage (35) | shine the light on the loud part to match the sentence | the two meanings acted out, then the loud part |
| U19 | cher, ture, sure | the attic treasure map (37) | build the ending; each right one moves along the map | listen: /cher/ after a whole word (ranch + er) is er; else ture |
| U20 | ance or ence | the ambulance garage (39) | match base to ending (attend → attendance, absent → absence) and label the bag | ant goes with ance, ent goes with ence, shown on pairs |
| U21 | suffixes | the science fair volcano (41) | snap the ending; decide if the base changes | each ending once, with the one change it makes |
| U22 | homophones | the seaside town (43) | tag each place with the word that means it | the meaning picture next to each spelling |
| U23 | pre, dis, mis, in | the Friday kitchen (45) | snap the front piece that makes the sentence true | each front piece with its meaning, one picture each |
| U24 | less and ness | the lake campsite (47) | snap less or ness; y to i (emptiness) | "without" vs "being", two sentences each |
| U25 | ion | the siyum hall (49) | build the word: tion, ssion, sion; drop the e of the base | base, then ending, shown on decorate → decoration |
| U26 | Latin roots | the harbor port (51) | build the word from blocks on the crate | each root with its meaning and a picture |
| U27 | uni, bi, tri, cent | the bike shop (53) | build the word that matches how many | count the wheels, then the front piece |
| U28 | able or ible | the yard sale (55) | tag each thing: cover the ending, is the rest a whole word? | the cover test on 4 words, slowly |

## How to run the checks
- `node docs/v2-all/program/mistakes.js g5-words/ws<n>` (0 findings needed)
- `python3 docs/v2-all/program/audit.py`
- play: `G2ONLY=g5-words/ws<n> node v2/tests/g2-math-pv.js`; game: `node v2/tests/snowline.js`, `node v2/tests/half.js`
