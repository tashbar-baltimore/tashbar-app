# Word Study seat WS6 HANDOFF: Levels 6-8 (30 units to the bar, build the 12 Level 8 units) (session_01T5wrckMiz7NRSEWdjMijBZ)

Lock `claude/claim-word-study-WS6` (its own commit 5b0851643), taken 2026-12-20. Card: `pieces/word-study.md`. Earlier builder's notes and word lists: `pieces/words-678.md`.

## Done
- 2026-12-20: took WS6 after a clash on WS4 (two sessions pushed the same lock commit; the other's STATUS line came first). Before moving, this session designed all 28 Level 4 units and sent orders WS4-1..3 (41 pictures); all of it was handed to the WS4 owner (`pieces/word-study-WS4-HANDOFF.md`, `docs/art-orders/WS4.md`).
- **Lesson for every seat:** push each lock branch from a commit of your own (`git commit --allow-empty -m "claim <seat>"` first). A lock branch pushed from the shared tip looks the same for everyone.

## The exact next step
**FINISHED (2026-12-21): final full play test FAILS 0, 84 OK. Step (a) done: the HoS line is on the card.** Earlier note: all 42 Level 6-8 units reviewed by a fresh reviewer (reviews 1-11, `docs/v2-all/reviews/ws6-g6-8-sample*.json`), fixed and rescored: every unit scores 4+ on answers, words, teach, feel and pair. mistakes.js 0 on all 42; full play test FAILS 0 (run before the review 9-11 fixes; those 17 units each replayed FAILS 0; a final full run was started after review 11). Next: (a) if the final full run shows FAILS 0, the piece is finished: tell the HoS one line (Word Study Levels 6-8, 42 units including the new Level 8, ready for a 2.0 approver to look at); (b) G8U9's last sentence fix (scenery) was never rescored: a quick look; (c) open item below.

Earlier steps (kept for the record):
0. Done 2026-12-20: the world, the kit of 14 places and every act (below). **The maker upgrade LANDED (WS1, CHANGES.md 2026-12-20):** a unit gets `scene: { pic, alt, grows, at, places }`, `guide`, `cast` (model: `g4-words/ws15.js`). Each g6/g7 unit goes on its place as soon as WS6-2 arrives. Orders WS6-1 (Rabbi Rosen, Mr. Gross, 6 growing pieces) and WS6-2 (the 14 places) are written in `docs/art-orders/WS6.md` and sent; the five-boy cast picture `w48-beacon-cast` was already in the library, so no lineup was needed. When they arrive: check, bring in, catalog.
- **WS6-3 sent 2026-12-20:** five Beacon cast cards (`ws6-cast-eli/akiva/gavriel/yoni/benny`). When they arrive, swap every Level 2 boy (Avi, Chaim, Dovid, Naftali, Moshe, Shmuli, Mendy, Eli of Level 2, Yehuda, Tzvi; pics `core-f-cast-*`) in `g6-words` and `g7-words` (who, oops, par) for the Beacon boys. Who is who: `docs/art-orders/WS6.md`, WS6-3.

1. List Levels 6-7 (skill, piles, words): `for g in 6 7; do for i in $(seq 1 16); do f=v2/app/g$g-words/ws$i.js; [ -f $f ] && node -e "global.WSU=c=>console.log('G$g U$i | '+c.skill+' | '+c.groups.map(g=>g.bin+': '+g.words.slice(0,4).join(' ')).join(' || '));require('./$f')"; done; done` (run from the repo root).
2. Pick the Grades 6-8 world and cast (search `docs/CORE-GROWTH-LANES.md` for the 6-8 band cast; Levels 6-7 now use the Level 2 cast in "Who's right?", which breaks "the same cast in every picture of a level").
3. Write one line per unit (scene, act on the word, reteach another way) for the 30 built units and the 12 Level 8 units (skill list: `pieces/words-678.md`, Level 8 line) in this file; for Grades 6-8 the act is on word parts: split at the root, snap on the prefix that matches the next letter (in/im/il/ir), build the family word that shows the silent letter (sign → signal).
4. Write the orders in `docs/art-orders/WS6.md` and email each one the moment it is written (subject "Picture order WS6-<k>: <what> (<n> pictures)", cast cards attached).
5. When WS1's maker upgrade lands: build `g8-words/ws1-12` on it, then bring Levels 6-7 to the bar, one commit per unit.

## The Levels 6-8 world: The Beacon, the boys' school newspaper (decided 2026-12-20, session 01T5wrck)
The Grades 6-8 cast is The Beacon newsroom (`docs/core-growth/W48-map.md` section 7; C68 and grammar use it too): Akiva Feldman (editor), Eli Mizrahi (sports, debates), Gavriel Shirazi (photos; the reading guide, 4 poses already in `art/`: `guide-m68-gavriel-*`), Yoni Kaplan (interviews), Benny Okafor-Levine (stories); Rabbi Rosen (menahel), Mr. Gross (adviser). **Why:** words are the newspaper's trade (headlines, proofreading, setting type), so the act on the word is the real work of the place; and a boy meets the same boys in reading, writing and grammar. It replaces the Level 2 cast (Chaim, Avi, Dovid, Naftali, Eli) that Levels 6-7 now use in "Who's right?".
**A kit, not a scene per unit** (LESSON-STAGE.md: "you can't order every single thing"): 14 Beacon places, each used by about 3 units with a different act each time, never by two units in a row. Style: the M68 painted look of `read-lit-c68-key-red-string`. The code draws only word tiles, root blocks, gaps and highlights.
**The cast is fixed first:** the existing group pictures do not agree on who is who (Gavriel and Akiva are both described with glasses), so order WS6-1 is a lineup of the five boys; the scenes (WS6-2) are ordered with it attached.

Places: P1 newsroom headline board (blank) · P2 print room: type case and composing stick · P3 layout table with blank page columns · P4 school archive: index-card drawers and a red-string board · P5 debate tournament stage: podiums, blank score cards · P6 Gavriel's photo wall: blank captions · P7 science lab: blank jar and gauge labels · P8 rooftop telescope at night · P9 election hallway: blank posters · P10 fundraiser cafe booth: blank menu board and price signs · P11 historic courthouse visit: blank plaques · P12 boiler room: gauges, thermostat, hydrant · P13 bindery: bundles of papers with blank labels · P14 letters-to-the-editor wall: blank letters.

| Unit | Skill | Place | The act (on the word itself) | Reteach, another way |
|---|---|---|---|---|
| L6 U1 | tele, phon, graph, scope | P8 | **Build from root blocks:** tele + scope snaps onto the telescope's tag; sort each word to its meaning (sound, write, look) | Split it: cover the root, say what is left (tele = far) |
| L6 U2 | bio, geo, logy, meter | P7 | **Label the jar:** build the word on each specimen label from two roots | Meaning math: bio (life) + logy (study) = biology, a picture per root |
| L6 U3 | dict, scribe, script | P2 | **Set the type:** root and prefix into the composing stick; scribe turns to script before -ion | Watch scribe change: describe, description; the b turns to p |
| L6 U4 | rupt, struct, mot | P7 | **Cut at the root:** the red pen splits interrupt into inter + rupt | Hear the root, then find it in three words |
| L6 U5 | vis, vid, aud | P6 | **Caption the photo:** finish the caption word with vis, vid or aud | See or hear? eye or ear picture first, then the root |
| L6 U6 | ject, duct, duce | P5 | **Score it:** drop each word onto its root column of the score board | Throw or lead? one picture each, then sort again |
| L6 U7 | vert, vers, pend | P13 | **Label the bundle:** build reverse, depend on the bundle tag | vert before t, vers before e or i: he hears the ending |
| L6 U8 | in, im, il, ir (not) | P1 | **Fix the headline:** the "not" prefix matches the next letter (im before m, p; il before l; ir before r) | Say it both ways: "inpossible" is hard to say; the prefix changes to fit |
| L6 U9 | anti, inter, super, semi | P9 | **Make the poster say it:** snap the prefix that gives the meaning asked | One picture per prefix: against, between, above, half |
| L6 U10 | con, com, col, cor | P3 | **Slide the letter:** the n of con turns into the next letter (col + lect, cor + rect) | As in U8, new prefix: say it, hear the double letter |
| L6 U11 | ous, ious, eous | P11 | **Finish the plaque:** the right ending on each plaque word | courage keeps its e before ous; say cur-i-ous to hear the i |
| L6 U12 | ant, ent, ient | P10 | **Price signs:** the right ending; the family word tells (important, importance) | Family word first: if it ends in ance, it was ant |
| L6 U13 | ive, ative, itive | P14 | **Fix the letter:** each letter to the editor has one wrong ending | Hear the parts: cre-a-tive has a, pos-i-tive has i |
| L6 U14 | ment, ity, ship | P5 | **Make the thing word** on the score card (agree + ment) | Base word picture, then the ending that makes it a thing |
| L6 U15 | drop the e or keep it | P2 | **Set it right:** the e tile comes out before a vowel ending, stays before a consonant ending, stays after soft c or g | Vowel or consonant? he taps the first letter of the ending |
| L6 U16 | double the last letter or not | P13 | **Bundle the ending:** he taps where the voice is loud, then doubles or not | Loud last part + one vowel + one consonant: double |
| L7 U1 | spir, flect, fract | P7 | **Split the light words:** the red pen cuts reflect, fraction at the root | Act it: breathe, bend, break, then the root |
| L7 U2 | cede, ceed, cess | P5 | **Score card:** only three words take ceed (exceed, proceed, succeed); the rest sort to cede or cess | Memory card: the three ceed words with one picture |
| L7 U3 | voc, cap, cept | P9 | **Build the poster word** from root and prefix (ac + cept) | Call or take? picture first |
| L7 U4 | chron, auto, micro, photo | P6 | **Caption Gavriel's photos:** build each word from two roots | Meaning math, as in L6 U2, new roots |
| L7 U5 | therm, hydr, path | P12 | **Label the gauges:** build the word on each gauge and the hydrant tag | Heat, water, feeling: one picture each |
| L7 U6 | silent letter heard in the family word | P11 | **Finish the plaque:** the family word (signal) shows the letter; he puts it into sign (moved from P4 so the archive is not used two units in a row) | Say the family word slowly; the silent letter speaks there |
| L7 U7 | vowel that changes in the family | P4 | **Red-string board:** link nation to national; the letter stays when the sound changes | Look, not listen: the same letter sits in both words |
| L7 U8 | quiet vowel found by its family word | P1 | **Fill the vowel:** say compose to hear the o in composition | Family word first, every time |
| L7 U9 | affect or effect, accept or except | P14 | **Pick by job in the letter:** action word or thing word | Swap test: "change" (action) or "result" (thing) in the gap |
| L7 U10 | than or then, lose or loose | P3 | **Lay out the column:** the right word in each sentence | than compares (bigger than), then is time; lose has one o |
| L7 U11 | advice or advise, breath or breathe | P9 | **Poster pairs:** thing (c, no e) or action (s, e) | Say both: ad-vice ends with an s sound, ad-vise with z |
| L7 U12 | tion, sion, cian | P5 | **Sort by sound and job:** shun, zhun, or a person (cian) | Is it a person? cian. Then listen: zh is sion |
| L7 U13 | ad becomes acc, app, att | P2 | **Set the double letter:** the d of ad turns into the next letter | Same move as con to col; he sees the d change |
| L7 U14 | mono, poly, multi, kilo, milli | P7 | **Measure and name:** build the word on the lab scale and ruler tags | How many? one, many, a thousand: count pictures |
| L8 U1 | ten, tain, ver | P11 | **Courthouse plaques:** build verdict, maintain, tenant | Hold or true? picture first |
| L8 U2 | grad, gress, sequ, secu | P9 | **Progress chart:** build each step word on the hallway chart | Step, go, follow: walk it on the chart |
| L8 U3 | phys, astr, cycl | P8 | **Name the sky:** build astronomy and cycle words on the telescope tags | Nature, star, circle: one picture each |
| L8 U4 | direction words (analyze, evaluate, evidence, summarize) | P1 | **The assignment board:** build each word, then match it to what you do | Do it once: he sums up a 3-line note, then spells the word |
| L8 U5 | compare, contrast, cause, consequence | P3 | **Two-column article:** build the word that heads each column | One example each, with a picture |
| L8 U6 | words from French (que, ette, ch = sh) | P10 | **Cafe menu board:** finish baguette, chef, boutique | The French endings he hears: ette, que |
| L8 U7 | words from Greek (ph, ch = k, y = i) | P11 | **Museum plaques:** f sound spelled ph, k sound spelled ch | Hear f, write ph in Greek words: photo, phone (L6 U1) |
| L8 U8 | silent letters in families (column, columnist) | P3 | **Column heads:** the family word shows the silent n | As in L7 U6, harder words |
| L8 U9 | ary, ery, ory | P4 | **Archive drawers:** the ending on each drawer label | Family word: history has story; laboratory has labor |
| L8 U10 | ant/ance, ent/ence families | P5 | **Score card:** confident gives confidence; he keeps the letter | Family pairs side by side |
| L8 U11 | words people often misspell | P14 | **Proofread the letters:** find and fix the misspelled word | Find the hard part, then write it twice |
| L8 U12 | suffix rules review | P2 | **The last edition:** set each word with its ending (drop, keep, double, y to i) | The four rule cards, one picture each |

## Wrong answers and plain-word lines found (fix list)
- **Fixed 2026-12-20 (g7-words/ws14):** the sort pile said "kilo, milli: a thousand"; milli is a thousandth. Pile, hint and point line now say both. The sentence "One drop of water is about one milliliter" was false (a drop is about 0.05 mL); now "The dropper holds one milliliter of water."
- **Fixed 2026-12-20 (g7-words/ws10):** "quite" sat in a pile called "small linking words"; quite is not a linking word. The pile is now "small words: compare, next, very" (than, then, quite). Snowline label added in `mk-ws.js`; `ws-bank.js` rebuilt (it also picked up other seats' unit edits: WS2, G4U15-25).
- **Fixed 2026-12-20, sentences that fit two words of the same unit** (the game shows them as gates side by side): g6 ws8 immature / impolite / illegal ("It is ___ to ..." fit several), g6 ws12 present (absent fit too) and brilliant (distant fit too), g6 ws13 competitive (repetitive fit too); g6 ws16 forgotten made natural; g7 ws7 sanity and serenity lines had figures of speech, now plain.
- **Checked, all right:** every sort pile, every fill-in sentence and every "Who's right?" answer of g6-words ws1-16 and g7-words ws1-14. Also checked 2026-12-20: every clue, rhyme, two-picture line and proofreading paragraph (each wrong word appears once in its paragraph). Fixed: g7 ws13 rhyme 'pact' had 'packed' as a wrong choice (it rhymes); g7 ws14 said a pizza slice is a polygon (its crust is curved), now the six-sided middle of `color-wheel`; g6 ws8 clue for immature matches both uses ("not grown up yet").
- **Done 2026-12-20:** every g6/g7 unit has `guide: '/pics/guide-m68-gavriel-talk.webp'` (the Levels 6-8 guide, no longer Zaidy). Looked at g7-words/ws14 at 1366x768: Gavriel shows, no errors.
- **Still to fix with the cast cards (WS6-3):** g7 ws10 uses `g1-tooth-p1` (Level 1 boys, Shmuli and Eli) for loose/lose.

- (to be filled as each unit is read.)

## Open problems
- G7U13 at 390x844: a scene pile with 2 cards reaches a boy's forehead; no place values clear it. Needs the stage (pv.css `.pv-onbin`) to keep scene piles shorter on a phone, a shared change (ask WS1). Scored feel 4, passes.
- G6U6 projector picture shows only the machine; swap when a better picture is in the library (feel 4, passes).

## How to run the checks
- `node docs/v2-all/program/mistakes.js g6-words/ws1`; `python3 docs/v2-all/program/audit.py`
- `G2ONLY=g6-words/ws1 node v2/tests/g2-math-pv.js`; `node v2/tests/snowline.js`; `node v2/tests/half.js`

## Level 8 status (2026-12-20)
- **LIVE ON THE BRANCH (20:30 UTC): all 12 Level 8 units have their Beacon scene** (places measured on each picture; a 4-pile unit on a narrow board uses a 2 x 2 so labels read on a phone), page `wsN.html`, `lesson` in program.json, half.js row and Snowline level (G8U1-12). `mistakes.js` finds nothing on each; tworight and choices list nothing for g8. Looked at 1366x768 and 390x844 (sort and spell screens of every unit). Not yet: played to Done, fresh reviewer feel/pair scores.
- **Levels 6-7 DONE ON THE BRANCH (21:00 UTC):** all 30 units have their Beacon scene (place per the table; L7 U6 moved to P11 so P4 is not used two in a row), the Beacon cast in who/oops/par (Avi>Akiva, Chaim>Yoni, Dovid>Benny, Eli>Eli, Naftali>Gavriel, Shmuli>the free one; the who pattern is unchanged, whocheck clean) and a third speller (`cast`). g7 ws10's hook is now the layout scene and a loose board. `mistakes.js` finds nothing on any of the 42; the 30 rows are off `mistakes-baseline.json`. Looked at the sort screens on a phone (labels fit after widening the lab jars).
- **21:45 UTC:** every hook, paragraph and Done picture is the unit's own Beacon scene; 27 pair pictures of other casts swapped for Beacon cards, Beacon scenes or object pictures (sentences fitted). Piles: one row, `top: true` (a stacked pile that filled covered the next one: the play test could not tap it). New opt-in maker act `build: true` (build the word from its part tiles; in the short try and we4), on in 31 units. g8 ws5 lines shortened (8 words) and its proofreading capital fixed. g8 units are in the play test list (`v2/tests/g2-math-pv.js`). Check scripts in the scratchpad (ovl.js: fills every pile and measures overlaps).
- **22:40 UTC:** fresh review of g6 ws8, g7 ws4, g8 ws5 (`docs/v2-all/reviews/ws6-g6-8-sample.json`): answers 4/4/1, words 1/2/1, feel 3/3/3, pair 3/3/2. Every listed problem fixed (see the card, 2026-12-20 WS6 review line); build act now only on root parts, on 20 units (Level 6 ws1-14, Level 7 ws1-5 and ws14). Play test of all 42 at 1366 and 390: every unit reaches Done; the 8-word lines it flagged are shortened.
- **Next:** a second fresh review of a new sample (not the same three) to see feel and pair after the fixes; if feel stays 3 only for the shared screen order, that is WS1's; then tell the HoS.
- **All 12 data files written** (`v2/app/g8-words/ws1.js`-`ws12.js`), each with guide Gavriel, a third speller from the Beacon cast, a reteach of its own (data form) and the Beacon cast in Who's right? and oops (`ws6-cast-*`, order WS6-3). Played on a temporary page (not committed): every screen runs, the only finding is S1 (no scene yet), no page errors, every proofreading paragraph holds each wrong word once. `whocheck.js` now reads `g8-words`; Level 8's right speller never passes 2 in 5 (its failures are in the grammar lessons, there before).
- **To put a unit live when its place arrives:** add `scene: { pic: '/pics/ws6-sc-<place>.webp', alt, grows: { pieces: [...], size, n, path }, at: {x,y,w}, places: [{x,y,w,h} per pile] }` (model `g4-words/ws15.js`), copy `g7-words/ws13.html` to `g8-words/wsN.html` (title), set the `lesson` of `WS.G8.U0N` in `program.json`, run `python3 docs/v2-all/program/mk.py`, add the `half.js` row, run `node v2/app/games/snowline/mk-ws.js`, then `node docs/v2-all/program/mistakes.js g8-words/wsN` must show nothing.

## Level 8 word lists (WS6, 2026-12-20; each word checked against its rule and for a second right pile)
Files: `v2/app/g8-words/wsN.js` (data) are written first. **The page `wsN.html`, the `lesson` in `program.json` (then `python3 docs/v2-all/program/mk.py`), the `half.js` row and the Snowline level are added when the unit's Beacon place (WS6-2) arrives**, because a page with no scene fails S1 and nothing may be added to `mistakes-baseline.json`.
| Unit | Piles (bin: words) | Heart words |
|---|---|---|
| U1 ten, tain, ver | ten (hold): tenant, tenacious, retention, detention · tain (hold): contain, maintain, obtain, retain, sustain, entertain · ver (true): verify, verdict, veracity, verifiable | guarantee, rhythm |
| U2 grad, gress, sequ, secu | grad (step): gradual, graduate, graduation, gradient · gress (step, go): progress, congress, aggressive, regress · sequ (follow, says kw): sequence, sequel, consequence, subsequent · secu (follow, says ku): consecutive, persecute, prosecute | queue, league |
| U3 phys, astr, cycl | phys (nature, the body): physical, physics, physicist, physique · astr, aster (star): astronaut, astronomy, asteroid, disaster · cycl (circle): bicycle, recycle, cyclone, encyclopedia | island, colonel |
| U4 words in directions | ize: summarize, organize, emphasize, categorize · ate: evaluate, demonstrate, illustrate, indicate · ify: identify, justify, clarify, classify | analyze (yze), evidence |
| U5 compare, contrast, cause, consequence | the same: compare, comparison, similar, similarity · different: contrast, difference, differ, unlike · why: cause, because, reason, motive · what came after: consequence, result, outcome, effect | although, therefore |
| U6 from French | que (k): boutique, antique, unique, technique, plaque · ette (et): baguette, palette, silhouette, kitchenette · ch says sh: chef, machine, brochure, parachute, mustache | bouquet, ballet |
| U7 from Greek | ph (f): phrase, sphere, pharmacy, alphabet · ch (k): chorus, character, chemistry, orchestra, scheme · y (short i): rhythm, myth, gym, system, symbol, crystal | psychology, pneumonia |
| U8 silent letters in families | silent n: column (columnist), hymn (hymnal), autumn (autumnal) · silent t: soften (soft), fasten (fast), moisten (moist) · silent c or g: muscle (muscular), malign (malignant), resign (resignation) | knowledge, wrestle |
| U9 ary, ery, ory | ary: library, dictionary, secretary, ordinary, vocabulary · ery: bakery, bravery, scenery, machinery, stationery · ory: history, laboratory, factory, memory, territory | cemetery, stationary |
| U10 ant/ance, ent/ence | ance: importance, distance, tolerance, elegance, abundance · ence: confidence, difference, patience, absence, silence · ancy or ency: vacancy, urgency, frequency, emergency | independence, maintenance |
| U11 words people often misspell | a double letter: necessary, accommodate, embarrass, occasion, committee, recommend · ie or ei: receive, believe, weird, seize, achieve, ceiling · a letter you hardly hear: separate, definitely, environment, government, privilege | conscience, rhythm |
| U12 the suffix rules | drop the e: hoping, writing, arrival, using · keep the e: hopeful, statement, noticeable, lonely · double: committed, preferred, beginning, regretted · y to i: happiness, carried, easily, studied | argument, truly |
