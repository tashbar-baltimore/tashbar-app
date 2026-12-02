# G7-WRIT.PARA: Grade 7 paragraphs (WRIT.PARA.L08.01-.08, .10-.12), Round 2 unit plan (master prompt 5)

**What the HoS asked for, in his words:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work."
**One-line check:** a Grade 7 boy learns one writing skill per lesson (argument, then information, then story, then theme), and in every lesson he revises a real paragraph with that one skill.

- **File:** `src/U_G7_WRIT_PARA.html` (all 11 lessons and the 33 check-question "How to do it" boxes). The Round 1 versions (`src/CoreDataW484.html` .01-.04, `W489` .05-.07, `W4814` .08, .10, .11, `W4824` .12, and their later fixes) stay and are replaced here.
- **Standards:** W.7.1b (.01, .04), W.7.8 (.02), W.7.1c (.03), W.7.2d (.05), W.7.2e (.06), W.7.2f (.07), W.7.3b (.08), W.7.3d (.10), W.7.3e (.11), W.7.9 (.12). There is no .09.
- **The ladder (boy's order, `src/SkillFlowData.js` / `src/CoreDataW48.js`):** WRIT.ESSAY.L08.02 -> .01 -> .02 -> .03 -> .04 -> (WRIT.ESSAY.L08.04) -> .05 -> .06 -> .07 -> (WRIT.ESSAY.L08.05) -> .08 -> .10 -> .11 -> ... -> .12.
- **Order in every lesson (`flow:'explicit'`):** hook (real picture) -> Try it 1 REVIEW of the BUILDS ON skill (`review:true`) -> I do (2 worked tables, one hands-on card, a teach-it-back) -> WE DO (help showing) -> YOU DO (a write) -> BIG MOMENT (an edit of a real paragraph with 3 fixes and at least one right line he must leave alone) -> Show me -> Done. No puzzle-first openings in this unit (Grades 6-8 may; the routine stays the same for a boy who finds writing hard).
- **Unit rules kept:** "Who's right?" in .02, .04, .06, .08, .11 only (never two in a row, at most half); order strips in .01, .07, .08 only (a third); no lesson ends on a write; one "What's wrong?" opening (.04); no mistake sorts (`mis:true`); at most 2 card-in-a-slot screens per lesson; every Try it has a reading panel of 8+ words or a picture.
- **Pictures:** all from the library (3+ real pictures in every lesson, and a real picture on every big moment). Four better-fitting openings are ordered (`docs/art-orders/G7-WRIT.PARA.md`); the lessons ship with the library pictures meanwhile.
- **Writing judges:** every write has keys that accept real right answers (-s/-ed/-ing forms, own words) and fail junk ("ok", "u r", "idk lol"), the copied question, and the copied prompt where copying is not the skill; traps catch the lesson's own mistake (a feeling word, a pasted-on moral, a name in a theme, an overclaim). Tested with good and bad answers for all 22 writes.

## Check questions (read before planning; the first choice right)
All 33 were read (every one is a fixed question; no generators). Each is taught before Show me, and none is answered on a lesson screen. None was unfair. Each now has its own "How to do it" box (2-3 steps and a worked example on other words).
- .01: small sample (four boys at lunch) · follows logically (road closed, Park Avenue) · order fact, link, therefore (extra "Also, the bus is new.").
- .02: one-sided (the recess committee) · accurate and credible (winter schedule + gabbai) · tiles According to / this year's / park map, ...
- .03: the strongest, fair objection (Sunday chess) · answers the other side (Even so) · tiles Although / debate is noisy, / it trains / clear thinking.
- .04: overclaims (every boy) · qualified (most Fridays) · tiles For boys who / take the late bus, / a homework room / would help. (extra always)
- .05: precise and explained (sleet, which is ...) · not explained (flocculation) · tiles A snowplow, / a truck with / a wide blade, / clears the roads.
- .06: opinion (barely touched) · objective (the fire chief said) · tiles The bus / arrived / at 8:40. (extra crawled)
- .07: copies the opening · adds a new fact · order takeaway, Knowing this, ... (extra "Also, ice is slippery.")
- .08: shows by how he speaks · same voice · order question, answer that is not a yes (extra "Rebbi was a strict man.")
- .10: general detail · telling detail · tiles Gavriel / checked under / the same seat / three times. (extra "He was worried.")
- .11: earned reflection · no change · order moment, before, now (extra the moral)
- .12: one word · does not prove it · order theme, details in story order (extra "The classroom is big.")

## WRIT.PARA.L08.01 Logical Steps (style `build`)
- **SKILL:** I can build a reasoning chain with no gaps.
- **BUILDS ON:** WRIT.PARA.L07.01 (Glue Words: "As a result" links a cause to its result).
- **READY WHEN:** he names a gap (small sample, hidden assumption, happened after so caused by), tells a step that follows logically, and orders fact, link, therefore.
- Screens: Hook `puzzle` (school bus): "The bus was late, so the driver overslept." Does the reason prove it? · REVIEW combine: rain, As a result, the trip moved into the gym · I do table: Akiva's chain fact / link / therefore · I do table: the three gaps, an example, and what to say instead · evidence: which step for longer library hours really follows · teach-back write: "Three boys like chess, so every boy does." · WE DO order: Yoni's chain (extra "Also, the library has new chairs.") · YOU DO write: the missing link for Shalom's second urn · BIG MOMENT edit: Akiva's trip notes: most -> some, so -> and, must -> may; the painted-gym line is right and stays.

## WRIT.PARA.L08.02 Check the Source (style `case`)
- **SKILL:** I can check a source: who, when, and who agrees.
- **BUILDS ON:** WRIT.ESSAY.L07.04 (Best Evidence: relevant and credible).
- **READY WHEN:** he runs the three checks and names the result: one-sided, out of date, accurate and credible; he cites a current source.
- Screens: Hook `wouldyou`: a 2012 park sign or this year's parks office list · REVIEW evidence: the librarian's count is credible · I do table: the three checks · I do table: the names of a failed check (and "keep checking" when two disagree) · Who's right: the candy store's poster (one-sided) · teach-back write: minyan times from a 2015 sign · WE DO tiles: According to / this year's / trail guide, ... (extra "a 2010 flyer,") · YOU DO write: which of three sources Benny should use for Chanukah vacation, and why · BIG MOMENT edit: Yoni's four labeled sources: 2012 sign credible -> out-of-date, parks office one-sided -> credible, bike club out-of-date -> one-sided; the ranger's email stays.

## WRIT.PARA.L08.03 Counter Glue (style `workshop`)
- **SKILL:** I can bring in the other side, then answer it.
- **BUILDS ON:** WRIT.ESSAY.L08.02 (Answer a Counterclaim: "However," and a reason).
- **READY WHEN:** he tells the strongest, fair objection from an easy or an unfair one, tells a bring-in from an answer, and builds "Although ..., ...".
- Screens: Hook `predict` (the debate) · REVIEW cloze: chess club, However · I do table: bring-in glue and answer glue · I do table: strongest-fair / easy / unfair · combine: worry + Even so + half price · teach-back write: "Some people foolishly think homework matters." · WE DO tiles: While it is true that / the ride is long, / ... · YOU DO write: the book-fair worry, said fairly and answered (insults caught) · BIG MOMENT edit: Eli's Sunday shiur: lazy -> caring, Also -> However, Meanwhile -> Even so.

## WRIT.PARA.L08.04 Qualify Your Claim (style `levels`)
- **SKILL:** I can make my claim as big as my evidence.
- **BUILDS ON:** WRIT.PARA.L08.01 (Logical Steps: the small sample gap).
- **READY WHEN:** he compares a claim with its evidence and calls it overclaims, qualified or gives in, and builds a qualified claim.
- Screens: Hook `whatswrong` (the unit's one): 45 of 50 boys, "Every boy loves it!" · REVIEW cloze: four boys, so some boys · I do table: the three sizes on 12 of 15 · I do table: big words and honest limits · Who's right: the van late 12 of 15 days (always or usually) · teach-back write: "One boy said no, so the plan is not needed." · WE DO tiles: On most / school days, / the late bus / comes after 4:30. (extra always) · YOU DO write: a claim that fits 30 of 90 boys without hats (every, always, most boys and giving in are caught) · BIG MOMENT edit: Every -> Most, always -> usually, "The club is useless." -> still useful; "For boys who use it, the club helps." stays.

## WRIT.PARA.L08.05 Precise and Technical (style `build`)
- **SKILL:** I can use the exact topic word and explain it.
- **BUILDS ON:** WRIT.PARA.L07.06 (Develop the Point: a definition is one kind of support).
- **READY WHEN:** he tells "precise and explained" from "not explained" and vague, and builds a topic word with its meaning between commas.
- Screens: Hook `fact` (the sofer, klaf) · REVIEW cloze: "Shmurah matzah is ..." is a definition · I do table: vague words and precise topic words · I do table: three ways to explain (after a comma, called, which is) · edit (one fix): lake -> reservoir, keep the same word · teach-back write: "The hail dented the car." · WE DO tiles: S'chach, / the roof of branches, / goes on / last. · YOU DO write: the water tower, named and explained · BIG MOMENT edit: Eli's bread: Yeast -> "Yeast, a tiny living thing,", stuff -> gas, "The hot oven stops the bugs." -> yeast; "Bakers call this proofing." stays.

## WRIT.PARA.L08.06 Objective Tone (style `case`)
- **SKILL:** I can keep my report objective: facts, not feelings.
- **BUILDS ON:** WRIT.PARA.L07.02 (Formal Voice).
- **READY WHEN:** he finds a loaded word, tells a named view (objective) from an unnamed one, and rebuilds a loaded line with the fact.
- Screens: Hook `oddone` (snowstorm): "The plows finally crawled in." · REVIEW cloze: often, not "like, super" · I do table: opinion and objective · I do table: loaded words and what they quietly say, "Everyone agrees" · Who's right: "Mr. Gross said the trip was a success." (a named view) · teach-back write: "The amazing chesed fair raised only $300." · WE DO tiles: The cooks / served lunch / at 12:45. (extra finally) · YOU DO write: Gavriel's windstorm line with facts only · BIG MOMENT edit (his notes say Rabbi Stein called the fair a success): Sadly -> Then, Everyone -> Rabbi Stein, a disappointing $900 -> a total of $900; Mr. Gross's named view stays.

## WRIT.PARA.L08.07 Bring It Home (style `teachback`)
- **SKILL:** I can end with one takeaway and why it matters.
- **BUILDS ON:** WRIT.ESSAY.L06.04 (Strong Finish: say the main idea again in new words).
- **READY WHEN:** he names an ending that copies the opening or adds a new fact, and orders takeaway, then "Knowing this,".
- Screens: Hook `compare` (lightning) · REVIEW cloze: "In short," bees turn nectar into honey · I do table: the two moves · I do table: three mistakes · combine: takeaway + Knowing this, · teach-back write: "Also, smoke is gray." · WE DO order: the fire extinguisher ending (extras: a new fact, a rant) · YOU DO write: the drip-line takeaway that joins three points (feelings caught, listing noted) · BIG MOMENT edit: Ari's four labeled ending lines: Rant -> Matters, Matters -> New-fact, New-fact -> Rant; Takeaway stays.

## WRIT.PARA.L08.08 Character by Dialogue (style `story`)
- **SKILL:** I can show a character by how he talks.
- **BUILDS ON:** WRIT.PARA.L06.04 (Dialogue + Action).
- **READY WHEN:** he tells "shows by how he speaks" from "tells the trait" and "same voice", and orders a scene where a character steps around a question.
- Screens: Hook `notice` (Zaidy and the rope): "Are you tired?" "Hand me the rope." · REVIEW cloze: the action that shows the feeling · I do table: three dials · Who's right: tells or shows patience · I do table: tells the trait, same voice · teach-back write: Zaidy, who was proud, said ... · WE DO order: "Did I win, Coach?" "Pack up your notes." (extra "Coach was a quiet man.") · YOU DO write: Leib's clipped line at the lost-and-found (naming the rush is caught) · BIG MOMENT edit: nervously -> twisting his page, kindly -> leaning back, strictly -> tapping the desk; "Yoni gulped and started over." stays.

## WRIT.PARA.L08.10 Precise Detail (style `discover`)
- **SKILL:** I can choose the one detail that tells the moment.
- **BUILDS ON:** WRIT.PARA.L06.07 (Picture Words: one exact verb).
- **READY WHEN:** he tells a telling detail from a general one or one beside the point, and builds a telling detail for a feeling.
- Screens: Hook `challenge` (the kite) · REVIEW cloze: sprinted · I do table: general and telling · I do table: buried, beside the point · I do edit (one fix): "The wind was strong." -> tearing at the string · teach-back write: "I was nervous, worried and scared." · WE DO findall: the three telling details in the kite story · YOU DO write: Yosef waits for his first challah (feeling words caught; a repeated or body action needed) · BIG MOMENT edit: happy -> hugging the camera, loud -> grinding its gears, excited -> banging on the window; "spotted the strap under seat nine" stays.

## WRIT.PARA.L08.11 Reflective Ending (style `story`)
- **SKILL:** I can end a story with a reflection it earned.
- **BUILDS ON:** WRIT.PARA.L07.05 (Ending That Lands: resolution and reflection).
- **READY WHEN:** he tells an earned reflection from "no change" and "out of nowhere", and orders the moment, before, now.
- Screens: Hook `story` (the windy sukkah): which ending has Shimon's story earned? · REVIEW cloze: "Eli found his notes" is the resolution · I do table: point back + before and now · timeline: before / the moment / now · Who's right: Dov (out of nowhere) or Chaim (earned) · teach-back write: "Zaidy is a good builder." · WE DO tiles: Before the siyum, / I thought a speech / had to be perfect. / Now I know / it has to be true. (extra "The lesson is,") · YOU DO write: Ovadia's reflection on the food boxes (moment, before, now; a moral is caught) · BIG MOMENT edit: Chaim's chess final: Now -> Before, Before -> Now, "That night, I kept thinking about the snacks." -> the handshake (points back at the real moment).

## WRIT.PARA.L08.12 Theme Statement (style `teachback`)
- **SKILL:** I can write a theme about life, and prove it.
- **BUILDS ON:** WRIT.PARA.L08.11 (Reflective Ending: what the hero learned; a theme says it for anyone).
- **READY WHEN:** he tells a theme statement from one word and a summary, tells a detail that proves the theme from one that does not, and orders theme then details.
- Screens: Hook `guess` (the brown wallet) · REVIEW cloze: "Before, $200 felt huge. Now, ..." · I do table: one word, summary, theme statement · I do table: topic -> what the story says · evidence: the detail that proves the theme · teach-back write: "Patience." · WE DO combine: knot detail + "This shows that" + theme · YOU DO write: the theme of Shmuel's chess story (names caught) · BIG MOMENT edit (the story is Benny's, the hero Yechiel): honesty -> a full theme sentence, color -> $200, easy -> hard; the walk-home line stays.

## Accuracy
No facts beyond everyday ones; nothing depends on a contested figure. The smoke-alarm and water-tower lines are general descriptions.

## Independent review, applied (2026-12-02)
Every big-moment edit has a real picture. Edits: .03 third slip is now "Meanwhile" (clearly wrong), .06 is grounded in his notes and keeps the $900 fact, .11's right fix points back at Shalom's handshake, .12 names Benny as the story's writer, .04 and .05 lines read cleanly. .10 now has a WE DO (the findall) with an I-do one-fix edit before it. Pictures: no flag; .04 review shows lunch; .12 opening shows the rainy walk (the wallet moved to the edit). Write judges re-tested with every reviewer text (good and bad). The teach-backs stay as I-do cards: the gate's proven-order shape puts every learn card before the Try its, and Grades 6-8 need the teach-back on a learn card.

## Notes for later (from the build log)
- Kit level, not changed in this unit: the check-question picture chips are generic emoji; the edit kind spaces "me my" oddly (.11).
- With a real picture on every big-moment edit (master prompt 5.1), at 1366x768 the paragraph starts below the fold: he sees 1-2 lines and scrolls. A smaller read panel on edit screens (a kit change) would fix it.
- The Leib write (.08) uses quote mode: the kit then asks for a speech word outside the marks (said, called, yelled ...); "panted" or an action alone gets that tip.
- Write judges: trap phrases may skip one word ("is good" also matches "is a good"), so traps here are narrow phrases; vague answers are refused by a required content key instead. Every write was tested with the reviewer's good and bad answers (four rounds).
- Teach-backs stay as the last I-do card: the proven-order shape puts every learn card before the Try its, and Grades 6-8 need the teach-back on a learn card.

- Line edit (HoS 2026-12-02, master prompt 5.1 section 5): every line a boy sees was read aloud as the weakest Grade 7 reader; about 70 lines were rewritten (plainer asks that say what he is looking for, quotes around words talked about as words, no "...", one name per idea: "worry" is named once as an "objection"). A HOW box that listed "barely" (the answer to a .06 check question) no longer does. Today lines are 10 words or fewer (tests/lib/onebite.js).
