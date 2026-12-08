# G5-WRIT.PARA: Grade 5 stories, opinions and compare paragraphs (WRIT.PARA.L06.03 to .14), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving ... not so much judging. Constant variety. Every screen should look different." And (4.3): "the lesson text and layout really need to be exceedingly simple for kids to understand and beautiful to look at."
**The one-line check for this unit:** a Grade 5 boy WRITES in 11 of 12 lessons and BUILDS in the 12th (news for a little cousin, a line of dialogue with an action, a slow-motion moment, a "Meanwhile" sentence, a sentence with one sharp verb, an ending that follows, a tip that explains his order, a tagged proof, a result, a three-step ending, a compare sentence; in .14 a woven quote with its marks, from tiles and by ear), and before he writes he BUILDS the plan or the model: a labeled picture, a story map, a timeline of seconds, a Meanwhile join, an opinion web, a proof plan, an ending in three steps, a two-tables chart.

## Read this first (builders)
- **12 lessons, .03-.14** (src/CoreDataW48.js). Today all 12 are old One Bite (`do`/`your`, in src/CoreDataW482.html, W487, W4812, W4817). None has `style:`; none is on `tests/quality-baseline.json` or `tests/quality-v43-before.json`. **.01 and .02 have no One Bite entry**, so the gate's set `WRIT.PARA.L06` is exactly these 12 (`id.replace(/\.\d+$/,'')`). If someone later builds .01/.02 in the new shape, .02's style, hook kind and first Try it must differ from .03's (discover, puzzle, write).
- **Where they go:** only `src/U_G5_WRIT_PARA.html` (copy `docs/lesson-redesign/UNIT-FILE-TEMPLATE.html`; `src/Units.js` already names `U_G5_WRIT_PARA`). Every `L(...)` and `HOW(...)` below is written to be pasted as it stands. After the `L` calls, add the G4 line that drops the old `watch`/`oops` of these ids: `[ids].forEach(function (id) { var b = B[id]; if (b && b.hook) { delete b.watch; delete b.oops; } });` (as in `src/U_G4_WRIT_PARA.html`). Band `E45` everywhere.
- **The boy's order** (src/CoreDataW48.js) interleaves the essay unit: ESSAY.02, .01, .03, .04, **PARA.03**, ESSAY.05, **PARA.04-.08**, ESSAY.06, **PARA.09-.12**, ESSAY.07, **PARA.13-.14**, ESSAY.08 ... Inside this unit the boy's order is the id order, so every "not the same as the lesson before" rule holds in both orders. The gate's hook rules count only this set; still, when G5-WRIT.ESSAY is built, check by eye that ESSAY.05/.06/.07 do not copy the hook of the PARA lesson before them.
- **Check questions:** no generator: every boy gets the same 3 per lesson (mc, mc, then an `order` tile build). All 36 are quoted below under "Which check question each part teaches". I solved every one: **every answer key is right and no answer is printed on the page.** The plan gives each one its own `HOW` box (method only), below. No data fix is needed (see "Check-question fixes").
- **The check topics are NOT the lesson topics on purpose.** The checks use chess, the library article, the coat drive, Bubby's challah. Where my first draft used the same topic, the lesson printed the check's answer (the coat-drive push, the "forty boys signed" article, "six strands / free / $6"). So every lesson teaches the same skill in a different real moment, and the check is a true transfer.
- **Grade 5 (E45):** no song or move (A8). "Tap the reason" (`why:{q,o,a}`) on 2 or more Try it screens in every lesson (marked in each table). Judging at most 1 screen per lesson.
- **Real making (A4)** counts only `R2_REAL` kinds: here label, storymap, timeline, combine, organizer, dictation, write. `edit`, `cloze`, `evidence`, `findall`, `sort`, `match`, `tiles`, `order` are used but never counted. Every lesson has 2 or more real making screens without them.
- **New kit kinds used (A4, "Kit kinds just DONE"):** write with `order:` keys (#857: .12's three-step ending), edit `mode:'weak'` (#808: .03, .07, .11), label on a real photo (.03 on the hook picture, .07 on a snowy street), timeline (.05: seconds). No `lines`, `sequence`, `scene3d`, `balance`: a Grade 5 paragraph is not copied on handwriting lines, and no step here is a picture process or a 3D idea.
- **Machine-checked before writing this file:** every `L(...)` below was loaded in node with the real kit (`src/OneBiteKit.html` + `src/CoreKitActs.html`): every activity passes `OBK.err` (each write's model passes its own check), and a copy of the gate's Round 2 and 4.3 rules (wordy, short, nowline, kinds, judge, sortmatch, realmake, visual, capped, why, gimmick, bite; and across the unit stylerepeat, stylemix, firstrepeat, orderrepeat, whorepeat, guessrepeat, hookrepeat, orgmix, writelast, wrongmix, ordermix) reports nothing. Each `write` was also tried with 3-5 fair and unfair answers (results in "Kit notes").

## The unit at a glance (id order = boy's order)

| | Skill (CCSS) | Style | Setting (one real moment) | Hook kind · buttons · picture | Try it (in order) | Real making | Who's right |
|---|---|---|---|---|---|---|---|
| .03 | Words that fit the reader (W.5.4, L.5.3) | discover | The day after the science fair: Yehuda tells his teacher, a friend, a little cousin | puzzle · none · `w48-three-readers` | write, edit, tiles | label, write | - |
| .04 | Dialogue + action, punctuated (W.5.3b) | workshop | Erev Sukkos night: Yehuda and Abba build the sukkah | compare · 2 · `core-c45-p-sukkah` | combine, dictation, write | storymap, combine, dictation, write | yes |
| .05 | Pacing: slow the big moment, speed the rest (W.5.3b) | immersive | The class siyum on Mishnayos in the simcha hall | riddle · none · `core-math-num0501-today` | sort, write, evidence | timeline, write | - (one mistake screen) |
| .06 | Time-jump phrases and clauses, Meanwhile (W.5.3c) | levels | Erev Shabbos at Avrumi's; Zeidy's last errand | oddone · 3 · `w48-shabbos-prep` | findall, write, order | combine, write | - |
| .07 | Picture words: exact verbs and nouns, no piling on (W.5.3d) | build | A snowy morning: Abba shovels, Tzvi Hirsch at the window | notice · none · `core-c45-p-snow` | write, label, tiles | write, label | - |
| .08 | An ending that follows (W.5.3e) | case | Sunday morning in shul: Zeidy's old siddur is missing | mystery · 3 · `w48-notebook-clues` | storymap, write, evidence | storymap, write | yes |
| .09 | Order reasons: build up or best first (W.5.1a) | teachback | The classroom shelf: a sefarim gemach | fact · none · `core-math-pv0401-today` | organizer, evidence, write | organizer, write | - |
| .10 | Proof from a text, tagged (W.5.1b, W.5.9) | mission | The library table: a letter asking for shade over the yard | wouldyou · 2 · `empty-playground-slides` (art order 3) | storymap, write, tiles | storymap, write | - |
| .11 | Links: because, therefore, specifically (W.5.1c) | discover | The yeshiva vans leave before Mincha ends; a note to Mr. Dahan | whatswrong · none · `core-math-ops0505-today` | write, dictation, edit | combine, write, dictation | yes |
| .12 | Ending that pushes this reader (W.5.1d) | workshop | Meir's piece: Motzei Shabbos learning for fathers and sons | story · none · `ner-israel-beis-medrash` (art order 2) | cloze, storymap, write | storymap, write | - |
| .13 | Compare words: alike, different, Unlike (W.5.2c) | build | Shimon's Shabbos at Saba Pinto's and at Zeidy Gold's | guess · 3 · `shabbos-candles-glass` (art order 1) | write, tiles, dictation | organizer, write, dictation | yes |
| .14 | Woven quotes, punctuated (W.5.8, L.5.2) | story | Avrumi interviews his Abba, a sofer, for the class newsletter | challenge · none · `w48-sofer-quill` | evidence, tiles, dictation | storymap, dictation | - |

Cast: the Glen Avenue Crew (Yehuda, Avrumi Katz, Tzvi Hirsch Gold, Dovid Lerner, Binyamin Yusupov) carries the unit as in the checks, with Sefardi and Ashkenazi family and friends: Rabbi Feldman (the menahel), Rabbi Ohana, Zeidy Benaim, Ovadia, Netanel, Meir, Moshe, Shaul, Nissim, Refael, Yosef, Eli, Yaakov, Shimon, Saba Pinto, Zeidy Gold, Mr. Halpern.

## The plan, lesson by lesson
Notation as in the G4 plans. *Stars* mark key words (1-3 per card). Every `say` (the orange NOW strip) starts with an action word, is 12 words or fewer and never a question; every `how` line 1 helps alone and no line gives the answer. "why" = a Try it screen with tap the reason.

### .03 Who Is Reading?
| | |
|---|---|
| **Skill** | Pick words that fit the reader: formal for a menahel or rebbe (polite, full words, no slang, Dear / Sincerely), friendly for a friend, simple for a little child (short, easy words). |
| **What a person with the skill does** | Asks "who is reading?" before he writes; swaps slang for formal words in a note to the menahel; tells the same news in easy words to a five-year-old; opens a formal letter with Dear and the name. |
| **Method (A2)** | I do / we do: the hook picture becomes a model he labels (formal for Mr. Halpern, friendly, simple); we do: he finds the slang. You do: writes the news for a cousin of five, fixes Dovid's note, builds a formal opening. |
| **Style** | discover (the same news, three readers: he finds that the reader decides the words) |
| **Setting (A7)** | The day after the science fair: Yehuda tells his teacher Mr. Halpern, his friend Shaul and his cousin of five (the picture shows exactly these three). The Try it screens move to other readers (Rav Pinto, Dr. Katz), so the check's menahel note and "Dear Mr. Stern" opening stay a true transfer. |
| **Hook** | `puzzle`, no buttons. Look: the three-scene picture `w48-three-readers` (a letter to the teacher, a high-five, a ribbon for a little cousin). |
| **Learn** | 1 label on the hook photo: formal, friendly, simple (the "simple" tell: easy words and a picture he knows, check Q2) · 2 findall: every slang word (awesome, dude, gonna) among formal words |
| **Try it** | 1 write: the news for the cousin of five (keys are whole phrases like "we won", "won a", "first place": short keys such as gold, beat, best were fuzzy-matched by the kit to good, bear, belt) **why** · 2 edit `mode:'weak'`: Yosef's thank-you note to Rav Pinto for the shul Chanukah party (Thanks, awesome, yummy, Bye) **why** · 3 tiles: "Dear Dr. Katz, / Thank you / for visiting / our class." **why** |
| **Real making (R2_REAL)** | label (learn), write |
| **Judging** | none |
| **Retrieval** | WRIT.PARA.L06.02 Letter Writer (greeting and closing, in the tiles and the edit closing) |
| **New words (at most 3)** | *formal*, *slang*, *fit the reader* |

### .04 Dialogue + Action
| | |
|---|---|
| **Skill** | Mix what a character says (dialogue, in quotation marks) with what he does (action); punctuate it: a comma inside the mark before "he said". |
| **What a person with the skill does** | Writes the spoken words, who said them, then an action, with the comma inside the closing mark; turns "talking heads" into a scene by adding what hands, feet or face do. |
| **Method (A2)** | I do: the hook compares two drafts; we do: he maps Abba's line (says / who / does), picks the fix for talking heads, fixes the comma. You do: joins words and an action, builds a line by ear, writes his own. |
| **Style** | workshop (he drafts Yehuda's sukkah night line by line) |
| **Setting (A7)** | Erev Sukkos at night: Yehuda holds the boards while Abba drills by lantern light; Zeidy Benaim brings the schach. |
| **Hook** | `compare`, 2 buttons (Draft A, Draft B: "Which draft shows what their hands are doing?"). Look: `core-c45-p-sukkah` (a boy holds a board, his father drills by lantern light). |
| **Learn** | 1 storymap: You hear it / Who / You see it · 2 Who's right: fix the talking heads (more talk, or an action) · 3 edit: “Hold the lantern higher.” Abba said. (period to comma; the card adds: a ! or ? can stay) |
| **Try it** | 1 combine: “Watch the edge,” Zeidy said ___ the bamboo mat steady. (holding / because / after: only "holding" reads right) **why** · 2 dictation: “Almost done,” Abba called, wiping his hands. (decoy done.”) · 3 write: Yehuda's words and one action. The action key has no word a said-word can fuzz into (sat, put, held, ran are out), so a talking-heads line is held. The write kit cannot see quotation marks or the comma: those are checked on Learn 3 (edit) and Try 1-2 (combine, dictation). **why** |
| **Real making (R2_REAL)** | storymap, combine, dictation, write |
| **Judging** | Who's right (talking heads: the heart of the skill) |
| **Retrieval** | G4 WRIT.PARA.L05.13 show a feeling with an action (the write trap "felt / happy") |
| **New words (at most 3)** | *dialogue*, *action*, *talking heads* |

### .05 Slow Motion
| | |
|---|---|
| **Skill** | Control the pace: slow down the big moment (second by second, small actions, sounds) and speed up the boring parts (one quick line); never rush the big moment or drag the boring part. |
| **What a person with the skill does** | Finds the moment the reader waits for, zooms in on it in tiny steps, and sums up the walk, the ride and the setting up in a few words. |
| **Method (A2)** | I do: a story mountain of the siyum story with "quick" and "slow" boxes; we do: he puts three tiny steps on a timeline of seconds. You do: sorts the parts, writes the big moment slowly, taps every sentence that drags in Avrumi's draft. |
| **Style** | immersive (he is inside one moment of one night) |
| **Setting (A7)** | The class siyum on Mishnayos in a simcha hall: the boys set up 80 chairs, the rebbe comes, Ovadia reads the last mishnah. |
| **Hook** | `riddle`, no buttons ("I can stretch one second into six sentences ..."). Look: `core-math-num0501-today` (boys setting up chairs: the part that gets one quick line, as the pay line says). |
| **Learn** | 1 picture (mountain): Quick: setting up / Slow: the last mishnah / Quick: going home · 2 timeline: Second 1-3 of Ovadia reading the last line |
| **Try it** | 1 sort: speed up or slow down (the panel holds Netanel's plan: five parts of the siyum night) **why** · 2 write: the moment after Ovadia finished: two keys, a small action AND a sound, look or feeling, so one rushed sentence is held; traps for ride home, ate cake, party ended, went home **why** · 3 evidence (`mis:true`): Avrumi's draft as real text; tap the four sentences that drag the bus ride |
| **Real making (R2_REAL)** | timeline, write |
| **Judging** | one mistake screen (dragging the boring part: check Q2) |
| **Retrieval** | .04 (small actions of hands and face, in the slow-motion write) |
| **New words (at most 3)** | *big moment*, *slow down* / *speed up*, *zoom in* |

### .06 Time Jumps
| | |
|---|---|
| **Skill** | Move a story through time with a time-jump phrase ("By noon,") or a time-jump clause (its own who and doing word: "As soon as Zeidy knocked,"), a comma after it, and "Meanwhile" for someone else at the same time; never "and then". |
| **What a person with the skill does** | Picks the time jump that tells how much time passed, checks a clause for a who and a doing word, and jumps to another person with Meanwhile. |
| **Method (A2)** | levels: level 1 a phrase moves the clock (cloze, we do), level 2 the clause test: a who-or-what and a doing word (table, I do), level 3 Meanwhile joins two jobs (we do); then he finds the clauses, writes a Meanwhile sentence, puts Zeidy's errand in order (you do). |
| **Style** | levels |
| **Setting (A7)** | Erev Shabbos at Avrumi's house: potatoes, kugel, candlesticks, flowers; Zeidy is coming for Shabbos. |
| **Hook** | `oddone`, 3 buttons (By two o'clock, / That evening, / and then). Look: `w48-shabbos-prep` (Avrumi polishes candlesticks, Abba arranges flowers, brothers set the table). |
| **Learn** | 1 cloze: "Avrumi peeled the potatoes. ___ the kugel was baking." (the NOW line no longer gives the answer) · 2 picture (2-column table, fits a phone): That night, (none: a phrase) vs When the kettle whistled, (kettle + whistled: a clause) · 3 combine: "Meanwhile," joins two jobs at the same time |
| **Try it** | 1 findall: tap the three clauses (As soon as Zeidy knocked, / When Bubby lit the oven, / After Abba came home from shul,) among six time jumps **why** · 2 write: "Meanwhile," what Zeidy does on his last errand (any errand: fish, mikvah, barber, bakery ...; store, line, wine, buy, waited are out of the keys because the kit fuzzed them into story, like, wind, boys, wanted) **why** · 3 order (3 short strips): Zeidy's fish-store errand by its time jumps, one order only |
| **Real making (R2_REAL)** | combine, write |
| **Judging** | none |
| **Retrieval** | .05 (a time jump IS a speed-up: one line skips the boring days) and G4 L05.11 time words (Meanwhile) |
| **New words (at most 3)** | *time-jump phrase*, *time-jump clause* |

### .07 Picture Words
| | |
|---|---|
| **Skill** | Swap vague words for exact picture words: an exact verb in place of a weak verb plus "slowly" (walked slowly: shuffled), an exact noun; never pile on "very, very". |
| **What a person with the skill does** | Finds the blurry words in his draft, asks "which one exactly?", picks one sharp verb or noun (ate quickly: gobbled), and cuts the pile of "very". |
| **Method (A2)** | I do: the blurry/sharp table; we do: swaps three weak words in Tzvi Hirsch's draft, picks "gobbled" for "ate quickly"; you do: writes what the wind did, labels a snowy street with exact names, builds a sharp sentence. |
| **Style** | build (he builds sharper sentences, word by word) |
| **Setting (A7)** | A snowy morning on the block: Abba shovels the steps, Tzvi Hirsch watches from the window, Zeidy shuffles up the icy steps. |
| **Hook** | `notice`, no buttons. Look: `core-c45-p-snow` (a father shovels snowy steps, a boy at the window). |
| **Learn** | 1 picture (table): Blurry vs Sharp (did the snow / shoveled; ran fast / dashed; very, very cold / icy) · 2 edit `mode:'weak'`: went, moved, got (snow crept into his boots: the stinging wind is left for Try 1 and check Q3) · 3 cloze: "He ___ his hot soup." gobbled (not printed on the chart first) |
| **Try it** | 1 write: what the wind did to his face, one exact verb (present forms too: burns, slaps, whips, pinches, stings, freezes, nips; "blew" is a soft note), three keys (the wind, the verb, the face part) **why** · 2 label on the photo `snowy-street-winter`: buried car, frozen hedge, snowbank, slushy sidewalk (shorter q and NOW line so the photo sits higher) **why** · 3 tiles: "The heavy shovel / scraped / the frozen / bottom step." (decoys "did stuff", "very very") |
| **Real making (R2_REAL)** | write, label |
| **Judging** | none |
| **Retrieval** | G4 WRIT.PARA.L05.12 (vague words, sense details): *vague* is not new |
| **New words (at most 3)** | *picture word*, *piling on* |

### .08 It Follows
| | |
|---|---|
| **Skill** | End a story with something the story set up (a skill, a clue, a tool); not "it was all a dream", not a sudden rescue, never "it just stops". |
| **What a person with the skill does** | Lists what the story set up early, solves the problem with it, and checks that nobody new and nothing new fixes it. |
| **Method (A2)** | case: the hook opens the case of the missing siddur and does NOT solve it; I do: a story mountain from set-up to ending (Avi's bike chain); we do: Who's right (sudden rescue), match each weak ending to its name; you do: map a story, write an ending, and at the end close the case: tap the set-up that found Zeidy's siddur. |
| **Style** | case |
| **Setting (A7)** | Sunday morning in shul: Zeidy's old siddur is missing; all week Yehuda wrote clues in his notebook. |
| **Hook** | `mystery`, 3 buttons (Yehuda reads his notes / A stranger brings it back / He wakes up: a dream). Look: `w48-notebook-clues`. The opening ("Everyone is looking.") no longer points to the notebook; the pay line keeps the case open. |
| **Learn** | 1 picture (mountain, its boxes named Set-up / Problem / It gets harder / Ending that follows, the same words as Try 1): Avi's bike chain on the way to shul · 2 Who's right: the shul timer is set wrong before Shabbos (a repairman walks in, or Meir sets it the way Zeidy showed him) · 3 match: four endings to All a dream / Sudden rescue / It just stops / It follows |
| **Try it** | 1 storymap: Set-up / Problem / It gets harder / Ending that follows (the panel says only where and who, not the problem; decoy: a locksmith drives by) **why** · 2 write: the ending of Moshe's flashlight story (dream, sudden-rescue and "lights came back on" traps; only "flashlight" names the set-up) **why** · 3 evidence: back to Zeidy's siddur: tap the set-up of Yehuda's ending (the case closes here) |
| **Real making (R2_REAL)** | storymap, write |
| **Judging** | Who's right (sudden rescue vs follows: the heart of the skill) |
| **Retrieval** | .05 (the big moment in the mountain) and G4 L05.14 (end a story: worked out) |
| **New words (at most 3)** | *follows*, *set-up*, *sudden rescue* |

### .09 Best Reason First?
| | |
|---|---|
| **Skill** | Rank reasons (who is helped, and how much), then order them on purpose: build up (strongest last, so the reader remembers it) or best first (so the reader is on your side from the start); never buried in the middle. |
| **What a person with the skill does** | Ranks his reasons, picks build up or best first, and can say why; finds a buried best reason and moves it; drops facts that are not reasons. |
| **Method (A2)** | I do: the rank table; we do: puts three reasons in build-up order (the reader remembers the LAST), picks why best-first works (the reader is on his side from the START); you do: builds an opinion web of real reasons, finds the buried one, TEACHES Shaul how to fix his order. |
| **Style** | teachback (the last screen is his tip to a friend) |
| **Setting (A7)** | The classroom bookshelf: the class wants a sefarim gemach (lend sefarim to boys who cannot buy them). Changed from a garden, which Grade 3 L04.02 used. |
| **Hook** | `fact`, no buttons ("Readers skim the middle of a letter."). Look: `core-math-pv0401-today` (a boy on a step stool looks along a long shelf of seforim). |
| **Learn** | 1 picture (table): reason / who is helped / how ("Boys who cannot afford sefarim could borrow them." strongest; the empty shelf weakest) · 2 order: build-up order in short new words (The shelf gets used. / Old sefarim get learned again. / Every boy gets a sefer to learn from.) · 3 cloze: Refael's best-first order: the reader is on his side early |
| **Try it** | 1 organizer web: Netanel's own three reasons (take a sefer home for Shabbos, old sefarim out of boxes, find a sefer fast; decoys "The shelf is six feet long", "Netanel's Zeidy has 400 sefarim") **why** · 2 evidence: "Tap Shaul's strongest reason." (a Chumash for boys who cannot afford one) **why** · 3 write: teach Shaul where his best reason goes and why (a trap for "so the reader skims it") |
| **Real making (R2_REAL)** | organizer, write |
| **Judging** | none |
| **Retrieval** | G4 WRIT.PARA.L05.15 (a real reason, not a fact: the web's decoys) |
| **New words (at most 3)** | *rank*, *build up*, *buried* |

### .10 Proof from the Text
| | |
|---|---|
| **Skill** | Back up a reason with proof from a text the reader can find: a fact in his own words or a quote (exact words in quotation marks), with a source tag before it, then explain it ("This shows that ..."); no made-up proof. |
| **What a person with the skill does** | Finds the sentence in the article that proves his reason, tags it ("According to the Gazette,"), gives the fact or the quote, explains what it shows. |
| **Method (A2)** | mission (a real job: the boys' letter to the menahel): we do: finds the proof in the Gazette; I do: the fact-vs-quote chart; we do: finds the source tags; you do: plans the proof paragraph, writes a tagged proof, builds the explain line. |
| **Style** | mission (the word never appears; the job is real: a letter that must convince the menahel) |
| **Setting (A7)** | The library table: the Crew writes to the menahel for shade over the hot yard, with the yeshiva newspaper, the Gazette. |
| **Hook** | `wouldyou`, 2 buttons ("Everyone knows ..." / "The Gazette says ..."). Look: `empty-playground-slides` (a sunny yard with no shade) until art order 3 arrives. |
| **Learn** | 1 evidence: the Gazette article (4 sentences); reason "the heat makes boys sick": tap the one sentence that proves it · 2 picture (table): a fact in my words vs a quote · 3 findall: every source tag; the card names the two mistakes apart: made-up proof (not in the text) and no source tag (a real fact with no tag, check Q1) |
| **Try it** | 1 storymap: Part 1-4 (the box names no longer give the answer; decoy: made-up proof) **why** · 2 write: Avrumi's next tagged fact or quote (opinions and a twisted fact such as "sick from the cold" are held) **why** · 3 tiles: "This shows that / our yard / needs shade / before summer." **why** |
| **Real making (R2_REAL)** | storymap, write |
| **Judging** | none |
| **Retrieval** | .09 (the reason comes first) and G4 L05.19 (a quote with who said it) |
| **New words (at most 3)** | *source tag*, *made-up proof* |

### .11 Because, So, Therefore
| | |
|---|---|
| **Skill** | Link opinion and reasons the right way: because / since point back to the reason; so / Therefore / As a result point ahead to the result; Specifically zooms in and must be followed by an exact detail. |
| **What a person with the skill does** | Reads every link as an arrow (reason, then result), joins an opinion to its reason with "because", starts a result with "As a result,", and gives an exact detail after "Specifically". |
| **Method (A2)** | discover: the backward note (hook); I do: the cause chain picture; we do: joins with because, Who's right on Therefore, picks "As a result" (the card teaches As a result and Specifically before any Try it uses them); you do: writes a result, builds the because sentence by ear, fixes a vague word after Specifically. |
| **Style** | discover |
| **Setting (A7)** | The yeshiva vans leave at 4:00, but Mincha ends at 4:10: Shaul writes to Mr. Dahan, who runs the vans. |
| **Hook** | `whatswrong` (the unit's only one), no buttons. Look: `core-math-ops0505-today` (a rebbe with a clipboard, boys climbing into vans). |
| **Learn** | 1 picture (chain, boxes named Reason / Result / Next result): vans leave at 4:00, so boys rush out before Mincha ends, so they miss the end of davening · 2 combine: opinion + "because" + reason · 3 Who's right: "The vans leave at 4:00. Therefore, boys rush out of Mincha." or the backward one · 4 cloze: "As a result," (the card: As a result points ahead; Specifically zooms in) |
| **Try it** | 1 write: a NEW cause: the vans now wait until 4:15. "As a result," what can the boys do? (finish, stay, Aleinu, Kaddish, the minyan, calmly; restating the cause is a soft note; min 3 words) **why** · 2 dictation: The vans should wait because boys need to finish Mincha. (decoys Therefore, Specifically,) **why** · 3 edit `mode:'weak'`: "Specifically, they miss stuff." (stuff: Aleinu) |
| **Real making (R2_REAL)** | combine, write, dictation |
| **Judging** | Who's right (the wrong-way link: the heart of the skill) |
| **Retrieval** | .10 (a reason backed by a fact: the 4:10 time) and G4 L05.17 linking words |
| **New words (at most 3)** | *result*, *Specifically* |

### .12 Ending That Pushes
| | |
|---|---|
| **Skill** | End an opinion piece in three steps: the opinion again in new words, the reasons summed up in one sentence, then ONE push that fits THIS reader: a call to act (one thing he can really do) or a call to think ("Imagine ...", "What if ...?"); no off-topic push, no push the reader cannot do, never just "The end." |
| **What a person with the skill does** | Knows who will read it, says the opinion again, sums up, and ends with one push that reader can carry out. |
| **Method (A2)** | workshop: I do: the three-step table (what each step does, no model sentences); we do: sorts calls to act and to think; you do: picks the push the class can do, orders Meir's ending for the menahel, then writes a NEW ending for a third reader (the fathers). |
| **Style** | workshop |
| **Setting (A7)** | Meir's opinion piece: the shul should start Motzei Shabbos learning for fathers and sons; he reads it to the class, sends it to Rabbi Sasson the rav, and writes it for the fathers. |
| **Hook** | `story`, no buttons (his last line: "The end."; the pay line does not print a push). Look: `ner-israel-beis-medrash` until art order 2 arrives. |
| **Learn** | 1 picture (table): 1 Opinion again / 2 Sum up / 3 One push, with what each does · 2 sort: call to act or call to think |
| **Try it** | 1 cloze: the push his classmates can do (short cards: "Ask your Abba to sign up."; the how lines and reason card name "wrong reader" and "off-topic push") **why** · 2 storymap: Step 1 / 2 / 3 of Meir's ending for the rav (decoys "So remember to clean your room!" (an off-topic push), "That is all.") **why** · 3 write with `plan` and `order:[0,1,2]`: the ending for the fathers (shul newsletter); opinion keys + must, ought to, would help, important; a hard trap for the wrong-reader push "open the beis medrash" |
| **Real making (R2_REAL)** | storymap, write |
| **Judging** | none |
| **Retrieval** | .09 (sum up the ranked reasons) and .11 (the links in the sum-up) |
| **New words (at most 3)** | *call to act*, *call to think*, *sum up* ("push" is Grade 4, L05.18 "polite push", and is not starred) |

### .13 In Contrast
| | |
|---|---|
| **Skill** | Compare two things on the same point, with a compare word that tells the reader before he reads on: alike words (Similarly, Both) before the same, different words (In contrast, However, On the other hand, Unlike) before the not-same; "Unlike" comes before the first thing, with a comma. |
| **What a person with the skill does** | Lines up the same point on both sides (a chart), says "same or not?" out loud, picks the word, and builds the "Unlike" sentence. |
| **Method (A2)** | build: we do: fills the two-tables chart, picks the alike word, Who's right on the wrong signal; you do: writes a contrast sentence, builds an "Unlike" sentence, joins two facts with the right word. |
| **Style** | build |
| **Setting (A7)** | Shimon's two Shabbosim: one at Saba Pinto's (hamin, spicy fish, he sits for Kiddush), one at Zeidy Gold's (cholent, gefilte fish, he stands for Kiddush). |
| **Hook** | `guess`, 3 buttons (the challahs / the stew / the fish). Look: `shabbos-candles-glass` (no food, so the picture does not answer the guess) until art order 1 arrives. |
| **Learn** | 1 organizer compare: Stew and Fish rows for the two tables, from four mixed facts · 2 cloze: the card lists every alike and different word (Similarly, Both; In contrast, However, On the other hand, Unlike); "Saba has two challahs. ___ Zeidy has two challahs." Similarly, · 3 Who's right: "Similarly" before spicy and sweet is a *wrong signal* |
| **Try it** | 1 write: the two stews with a different word (bank of the taught words; a trap catches swapped facts like "Saba Pinto served cholent") **why** · 2 tiles: one sentence that shows the difference (decoys Similarly, / Both men / sits) **why** · 3 dictation: "Saba's table seats twenty. In contrast, Zeidy's seats eight." (decoy Similarly,) **why** |
| **Real making (R2_REAL)** | organizer (learn), write, dictation |
| **Judging** | Who's right (the wrong signal: the heart of the skill) |
| **Retrieval** | .11 (However and Therefore are both links: which way does each point?) |
| **New words (at most 3)** | *alike word*, *different word*, *same point* |

### .14 Quote It Right
| | |
|---|---|
| **Skill** | Weave a few exact words of a speaker into your own sentence (a woven quote): quotation marks around his words only, no comma before, no capital, the period inside; know it from a full quote (tag, comma, capital). |
| **What a person with the skill does** | Picks the few words that matter, builds his own sentence around them, says who said them, and punctuates the woven quote. |
| **Method (A2)** | story: one interview runs through the lesson; I do: full quote, woven quote and no marks side by side; we do: fixes the comma and the capital, builds a woven quote from its two parts (decoys: a changed word, a capital); you do: finds the woven quote, builds one with its marks as tiles, builds one by ear. |
| **Style** | story |
| **Setting (A7)** | Avrumi interviews his Abba, a sofer, for the class newsletter. |
| **Hook** | `challenge`, no buttons ("Which of Abba's words matter most?"; the pay line says many choices work). Look: `w48-sofer-quill` (Avrumi watches his father write with a quill). |
| **Learn** | 1 picture (compare chart): Full quote / Woven quote / No quotation marks · 2 edit: "Abba says the ink, “Must dry all night.”" (comma out, capital down) · 3 storymap: Your own words / His exact words (decoys "“a road of letters.”" = changed words, "“A road for letters.”" = a capital) |
| **Try it** | 1 evidence: Abba said “A sofer must be patient.”: tap the woven quote that CHANGED his words ("has to be patient"; check Q2's "changed words", not check Q1 again) **why** · 2 tiles: "Abba says / a sofer / “checks every / letter twice.”" (decoys ", “Checks every" and "checks every" without the mark: the marks are checked) **why** · 3 dictation: Abba says a good quill “feels like a finger.” (decoys quill, and “Feels) |
| **Real making (R2_REAL)** | storymap, dictation (the write screen is gone: the write kit strips quotation marks, so it could not check this skill) |
| **Judging** | none |
| **Retrieval** | .10 (a full quote with a source tag: learn 1) |
| **New words (at most 3)** | *full quote*, *woven quote* |


## Every text, written out (paste into `src/U_G5_WRIT_PARA.html`)
Each block is the lesson exactly as the boy sees it. `today`, `why` and `done` are the lesson's goal lines; `pic` is the small icon (the real picture is the hook's `m`).

### .03 Who Is Reading?
```js
  L('WRIT.PARA.L06.03', { style: 'discover', band: 'E45', pic: '🏆', today: 'Pick words that fit your reader.',
    why: 'The same news sounds right to a friend and rude to a rav.',
    hook: { kind: 'puzzle', pic: '🏆',
      m: { type: 'photo', id: 'w48-three-readers', file: 'w48-three-readers.webp', w: 800, h: 600, alt: 'A boy hands a letter to his teacher, high-fives a friend, and shows a ribbon to a little cousin' },
      t: 'Yehuda’s class won the science fair. He tells three people.',
      q: 'Why do his words change each time?',
      pay: 'The *reader* changes! A teacher, a friend, and a cousin of five.' },
    learn: [
      { t: 'Ask who is *reading*. Pick words that *fit the reader*.',
        act: { type: 'label', photo: 'w48-three-readers',
          spots: [{ name: 'formal', x: 28, y: 24, lx: 22, ly: 6, tell: 'Mr. Halpern, his teacher, gets polite, full words.' },
            { name: 'friendly', x: 60, y: 30, lx: 56, ly: 6, tell: 'Shaul gets relaxed, kind words.' },
            { name: 'simple', x: 95, y: 43, lx: 88, ly: 6, tell: 'A cousin of five: easy words, a picture he knows.' }],
          say: 'Label each reader: formal, friendly, or simple.', how: ['Look at who Yehuda talks to.', 'A teacher, a friend, or a little boy?'] } },
      { t: '*Slang* is how friends talk. A rav gets *formal* words.',
        act: { type: 'findall', grid: ['Thank you', 'awesome', 'I would like', 'dude', 'Sincerely', 'gonna'], find: ['awesome', 'dude', 'gonna'], findSay: 'slang word',
          say: 'Tap every slang word. Keep them out of a formal letter.', how: ['Slang is how friends talk at recess.', 'Would you say it to the rav?'] } } ],
    play: [
      { type: 'write', q: 'Tell the news to Yehuda’s cousin. He is five.', p: ['Yehuda’s class won the science fair.', 'Their weather box got first prize.'],
        sentence: true, caps: true, min: 4, max: 14,
        keys: [{ w: ['we won', 'they won', 'class won', 'box won', 'it won', 'won the prize', 'won the fair', 'won a', 'won first', 'winner', 'prize', 'ribbon', 'trophy', 'champion', 'champions', 'first place', 'number one', 'the greatest', 'came out on top', 'beat everyone', 'beat all'], tip: 'Tell the news: what happened?', neg: false }],
        traps: [{ w: ['competition', 'judges', 'awarded', 'meteorological', 'congratulations'], soft: true, tip: 'Would a five-year-old know that word? Pick an easy one.' }],
        model: 'We made a weather box, and it won a big prize!',
        say: 'Write the news in short, easy words for a five-year-old.', how: ['Picture a little boy of five.', 'Use words he says himself.'],
        why: { q: 'Why short, easy words?', o: ['The reader is only five.', 'Short words fit every reader.'], a: 'The reader is only five.' } },
      { type: 'edit', mode: 'weak', q: 'Yosef thanks Rav Pinto for the shul Chanukah party. His note sounds like friend talk.',
        t: 'Dear Rav Pinto, Thanks for the awesome party. The doughnuts were yummy. Bye, Yosef',
        fix: [{ at: 'Thanks', to: 'Thank you', o: ['Thx', 'Thanks!'], hint: 'Use the full, polite words.' },
          { at: 'awesome', to: 'wonderful', ok: ['beautiful'], o: ['cool', 'sweet'], hint: 'Pick a polite word for a rav.' },
          { at: 'yummy.', to: 'delicious.', ok: ['tasty.'], o: ['yum.', 'good.'], hint: 'Which word would a grown-up use?' },
          { at: 'Bye,', to: 'Sincerely,', ok: ['Respectfully,'], o: ['Later,', 'See ya,'], hint: 'A formal letter ends with a formal closing.' }],
        say: 'Swap each friendly word for a formal one.', how: ['Read it as the rav would.', 'Which words sound like recess talk?'],
        why: { q: 'Why swap “awesome” and “Bye”?', o: ['They are friend talk. A rav gets formal words.', 'They are spelled wrong.'], a: 'They are friend talk. A rav gets formal words.' } },
      { type: 'tiles', q: 'Dr. Katz, the dentist, visited Yehuda’s class. Yehuda writes him a thank-you letter.',
        w: ['Dear Dr. Katz,', 'Thank you', 'for visiting', 'our class.'], extra: ['Hey Doc!', 'Thx'],
        say: 'Build Yehuda’s formal opening.', how: ['A formal letter starts with Dear and the name.', 'Then polite, full words.'],
        why: { q: 'Why “Dear Dr. Katz,” and not “Hey Doc!”?', o: ['A formal letter starts with Dear and his name.', 'Hey is too short.'], a: 'A formal letter starts with Dear and his name.' } } ],
    done: 'Ask who is reading: *formal*, *friendly*, or *simple* words.' });
```

### .04 Dialogue + Action
```js
  L('WRIT.PARA.L06.04', { style: 'workshop', band: 'E45', pic: '🔨', today: 'Mix what characters say with what they do.',
    why: 'When characters talk AND move, the reader hears and sees them.',
    hook: { kind: 'compare', pic: '🔨',
      m: { type: 'photo', id: 'core-c45-p-sukkah', file: 'core-c45-p-sukkah.webp', w: 1100, h: 620, alt: 'A boy holds a sukkah board while his father drills by lantern light' },
      t: 'A: “Hold it,” Abba said. “Okay,” Yehuda said. B: “Hold it,” Abba said, lifting the drill. Yehuda gripped the board.',
      q: 'Which draft shows what their hands are doing?', o: ['Draft A', 'Draft B'],
      pay: 'Draft *B*! *Dialogue* plus *action* lets you hear and see.' },
    learn: [
      { t: '*Dialogue* is what he says. *Action* is what he does.',
        act: { type: 'storymap', slots: ['You hear it', 'Who', 'You see it'], cards: ['“Pass the nails,”', 'Abba said,', 'reaching up to the roof.'],
          say: 'Put each part of Abba’s line in its box.', how: ['Words in quotation marks are dialogue.', 'Hands, feet, or face? That is action.'] } },
      { who: { q: 'Fix the *talking heads*: “Done,” Abba said. “Good,” Yehuda said.',
        o: [['Moshe', 'Add more talk: “Yes,” Abba said.'], ['Refael', 'Add an action: Abba climbed down the ladder.']], a: 1,
        why: 'Talking heads need an *action*. Then the reader sees them.' } },
      { t: 'Before “Abba said,” use a *comma* inside. A ! or ? can stay.',
        act: { type: 'edit', t: '“Hold the lantern higher.” Abba said.',
          fix: [{ at: 'higher.”', to: 'higher,”', o: ['higher”', 'higher;”'], why: '“Abba said” comes next. A comma goes inside.' }],
          say: 'Fix the mark before “Abba said.”', how: ['Find where the spoken words end.', 'Does “Abba said” come next?'] } } ],
    play: [
      { type: 'combine', q: 'Zeidy Benaim brings the schach. His words and his action are in two pieces.',
        a: '“Watch the edge,” Zeidy said.', b: 'the bamboo mat steady.', o: ['holding', 'because', 'after'], j: 'holding',
        r: '“Watch the edge,” Zeidy said, holding the bamboo mat steady.',
        say: 'Join Zeidy’s words and his action into one line.', how: ['Read both pieces.', 'Which word turns the action into part of the line?'],
        why: { q: 'What does “holding the bamboo mat steady” add?', o: ['An action: what Zeidy does.', 'More words that he says.'], a: 'An action: what Zeidy does.' } },
      { type: 'dictation', q: 'Abba climbs down from the sukkah roof. He calls to Yehuda.',
        hear: '“Almost done,” Abba called, wiping his hands.',
        w: ['“Almost', 'done,”', 'Abba', 'called,', 'wiping', 'his', 'hands.'], extra: ['done.”'],
        say: 'Hear Abba’s line. Build it, marks and all.', how: ['Spoken words first, with a comma inside the mark.', 'Then who said it, then the action.'] },
      { type: 'write', q: 'The last mat is up. Write what Yehuda says and does.', p: ['Abba climbed down the ladder.', 'The sukkah was finished.'],
        caps: true, lines: 2, min: 6, max: 20,
        keys: [{ w: ['said', 'says', 'asked', 'called', 'shouted', 'whispered', 'cheered', 'yelled', 'laughed', 'exclaimed', 'cried', 'answered', 'announced', 'told', 'replied', 'gasped', 'added'], tip: 'Say who talks: Yehuda said.', neg: false },
          { w: ['clapping', 'clapped', 'jumping', 'jumped', 'grinning', 'grinned', 'smiling', 'smiled', 'pointing', 'pointed', 'hugging', 'hugged', 'waving', 'waved', 'looking', 'looked', 'running', 'holding', 'dancing', 'danced', 'stepping', 'stepped', 'wiping', 'lifting', 'grabbing', 'grabbed', 'nodded', 'nodding', 'climbed', 'climbing', 'standing', 'giving', 'patted', 'threw', 'throwing', 'raised', 'raising', 'walked', 'hanging', 'sitting', 'carried', 'carrying', 'tapped', 'tapping', 'touching', 'touched', 'high five', 'high-fived', 'his hands', 'his arms', 'his feet', 'his face', 'a hug', 'gave Abba'], tip: 'Add what Yehuda does: hands, feet, or face.', neg: false }],
        traps: [{ w: ['felt', 'happy', 'excited', 'proud'], soft: true, tip: 'Show it with an action, not a feeling word.' }],
        model: '“We did it!” Yehuda said, clapping his hands.',
        say: 'Write Yehuda’s words and one action.', how: ['Put his words inside quotation marks.', 'Add what his hands or face do.'],
        why: { q: 'Why add an action?', o: ['The reader can see Yehuda.', 'It tells what Yehuda says.'], a: 'The reader can see Yehuda.' } } ],
    done: 'Mix *dialogue* and *action*: the reader hears and sees.' });
```

### .05 Slow Motion
```js
  L('WRIT.PARA.L06.05', { style: 'immersive', band: 'E45', pic: '⏱️', today: 'Slow down the big moment. Speed up the rest.',
    why: 'Readers wait for the big moment. Give it room, and skip the boring parts.',
    hook: { kind: 'riddle', pic: '⏱️',
      m: { type: 'photo', id: 'core-math-num0501-today', file: 'core-math-num0501-today.webp', w: 1100, h: 620, alt: 'Boys set up rows of folding chairs in a simcha hall' },
      t: 'I can stretch one second into six sentences. I can skip a whole bus ride.',
      q: 'What am I?',
      pay: 'A *writer*! Setting up chairs gets one line. The *big moment* gets six.' },
    learn: [
      { t: '*Speed up* the boring parts. *Slow down* the *big moment*.',
        m: { type: 'organizer', shape: 'mountain', slots: ['Quick: setting up', 'Slow: the last mishnah', 'Quick: going home'],
          cards: ['The boys set up the chairs.', 'Ovadia reads the last mishnah, second by second.', 'Everyone goes home.'] } },
      { t: 'To slow down, *zoom in*. Tell it second by second.',
        act: { type: 'timeline', start: 'Ovadia stands up', end: 'The whole hall sings', cards: ['Second 1', 'Second 2', 'Second 3'],
          events: [['Ovadia opened his Mishnayos to the last page.', 0], ['His finger slid down to the last line.', 1], ['He read the last words out loud.', 2]],
          say: 'Put each tiny step on its second.', how: ['Picture it in slow motion.', 'What must happen before the next step?'] } } ],
    play: [
      { type: 'sort', q: 'Netanel plans his story: the night Ovadia finished Mishnayos. It has five parts. Which parts is the reader waiting for?',
        bins: ['Speed up', 'Slow down'],
        cards: [['the van ride to the hall', 0], ['carrying in the drinks', 0], ['Ovadia reading the last mishnah', 1], ['the moment the hall starts singing', 1], ['finding a seat', 0]],
        say: 'Sort each part: speed it up or slow it down.', how: ['Which part is the reader waiting for?', 'The rest gets one quick line.'],
        why: { q: 'Why speed up the van ride?', o: ['It is not the big moment.', 'The reader wants every detail of it.'], a: 'It is not the big moment.' } },
      { type: 'write', q: 'Slow down the moment after Ovadia finished. Write an action, then a sound or a look.', p: ['Ovadia read the last words of the Mishnayos.'],
        lines: 3, min: 10, max: 30,
        keys: [{ w: ['closed', 'kissed', 'kiss', 'looked up', 'stood up', 'stand up', 'stands up', 'smiled', 'grinned', 'hugged', 'clapped', 'clapping', 'danced', 'dancing', 'reached', 'lifted', 'shut the', 'put down', 'turned to', 'ran over', 'stood'], tip: 'Zoom in: tell one small action.', neg: false },
          { w: ['silent', 'quiet', 'tears', 'breath', 'breathed', 'heart', 'red', 'face', 'forehead', 'eyes', 'sang', 'sing', 'singing', 'cheer', 'cheers', 'cheered', 'shouted', 'yelled', 'mazel tov', 'whispered', 'voice', 'sound', 'noise', 'smile', 'cried', 'music', 'began to sing'], tip: 'Add a sound, a look, or a feeling.', neg: false }],
        traps: [{ w: ['went home', 'and that was it', 'ate cake', 'party ended', 'ride home', 'bus ride'], tip: 'That rushes past the big moment. Zoom in first.' }],
        model: 'Ovadia closed the sefer slowly. The hall was silent, and then everyone began to sing.',
        say: 'Write the moment second by second.', how: ['What does Ovadia do first?', 'Add a sound, a look, or a breath.'],
        why: { q: 'Why write so many small steps here?', o: ['It is the big moment. The reader waits for it.', 'Longer stories always win.'], a: 'It is the big moment. The reader waits for it.' } },
      { type: 'evidence', q: 'Avrumi’s draft about the siyum night. The bus ride drags on and on.', mis: true,
        p: ['The siyum was on Sunday night.', 'I sat by the window.', 'I buckled my seat belt.', 'We stopped at a red light.', 'I opened my pretzels.', 'At last, Ovadia stood up to read.'],
        a: [1, 2, 3, 4], look: 'the ride, told step by step',
        say: 'Tap every sentence that drags the boring ride.', how: ['Is it the big moment, or the ride?', 'A ride needs one quick line.'] } ],
    done: '*Slow down* the big moment, second by second. *Speed up* the rest.' });
```

### .06 Time Jumps
```js
  L('WRIT.PARA.L06.06', { style: 'levels', band: 'E45', pic: '🕯️', today: 'Jump through time with phrases and clauses.',
    why: 'Time jumps tell the reader how much time passed.',
    hook: { kind: 'oddone', pic: '🕯️',
      m: { type: 'photo', id: 'w48-shabbos-prep', file: 'w48-shabbos-prep.webp', w: 800, h: 600, alt: 'Erev Shabbos: a boy polishes candlesticks, his father arranges flowers, two brothers set the table' },
      t: 'Three ways to start the next part of Avrumi’s Friday.',
      q: 'Which one does not jump the clock?', o: ['By two o’clock,', 'That evening,', 'and then'],
      pay: '“*And then*” never says when. A *time jump* does.' },
    learn: [
      { t: 'A *time-jump phrase* moves the clock: “By noon,”.',
        act: { type: 'cloze', t: 'Avrumi peeled the potatoes. ___ the kugel was baking.', o: ['By two o’clock,', 'and then', 'Last year,'], a: 'By two o’clock,',
          say: 'Pick the words that move the clock.', how: ['Which words tell when?', 'Try each one in the gap.'] } },
      { t: 'A *time-jump clause* has a who-or-what and a doing word.',
        m: { type: 'table', head: ['Time jump', 'Who or what + doing word?'], rows: [['That night,', 'none: a phrase'], ['When the kettle whistled,', 'kettle + whistled: a clause']] } },
      { t: '*Meanwhile* jumps to someone else, at the same time.',
        act: { type: 'combine', a: 'Avrumi polished the candlesticks.', b: 'his brothers set the table.', o: ['Meanwhile,', 'Three days later,', 'Last year,'], j: 'Meanwhile,',
          r: 'Avrumi polished the candlesticks. Meanwhile, his brothers set the table.',
          say: 'Join the two jobs that happen at the same time.', how: ['Do they happen at once, or days apart?', 'Pick the time jump for the same time.'] } } ],
    play: [
      { type: 'findall', q: 'Avrumi wrote six time jumps for his Friday story. Three are clauses. Look for a who-or-what and a doing word.',
        grid: ['By noon,', 'As soon as Zeidy knocked,', 'That evening,', 'When Bubby lit the oven,', 'Early Friday morning,', 'After Abba came home from shul,'],
        find: ['As soon as Zeidy knocked,', 'When Bubby lit the oven,', 'After Abba came home from shul,'], findSay: 'time-jump clause',
        say: 'Tap every time-jump clause.', how: ['Look inside for a who-or-what and a doing word.', 'Found both? It is a clause.'],
        why: { q: 'Why is “As soon as Zeidy knocked,” a clause?', o: ['It has a who and a doing word.', 'It has a comma at the end.'], a: 'It has a who and a doing word.' } },
      { type: 'write', q: 'Avrumi sets the table. Tell what Zeidy does at the same time.', p: ['Avrumi folded the napkins at home.', 'Zeidy had one errand left before Shabbos.'],
        start: 'Meanwhile,', caps: true, min: 4, max: 16,
        keys: [{ w: ['Zeidy', 'he'], tip: 'Say who: jump to Zeidy.', neg: false },
          { w: ['fish', 'salmon', 'bakery', 'flowers', 'challah', 'mikvah', 'haircut', 'barber', 'groceries', 'shopping', 'errand', 'long line', 'stood in line', 'bought', 'buying', 'ordered', 'cashier', 'wrapped', 'carried', 'drove', 'driving', 'picked up', 'paid for', 'in line', 'grocery', 'butcher', 'cleaners', 'post office', 'supermarket'], tip: 'Tell what Zeidy does on his errand.', neg: false }],
        model: 'Meanwhile, Zeidy waited in line at the fish store.',
        say: 'Write what Zeidy does at the same time.', how: ['Meanwhile jumps to Zeidy, at the same time.', 'Tell one thing he does on his errand.'],
        why: { q: 'What does “Meanwhile” tell the reader?', o: ['Same time, someone else.', 'A whole day later.'], a: 'Same time, someone else.' } },
      { type: 'order', q: 'Zeidy’s errand was the fish store. Follow the time jumps.',
        steps: ['At noon, Zeidy drove to the fish store.', 'An hour later, he paid for the salmon.', 'As soon as he got home, the boys hugged him.'],
        say: 'Put Zeidy’s errand in order by its time jumps.', how: ['Find the earliest time.', 'Each time jump moves the clock forward.'] } ],
    done: 'A *time-jump phrase* or *clause* tells when. *Meanwhile* jumps to someone else.' });
```

### .07 Picture Words
```js
  L('WRIT.PARA.L06.07', { style: 'build', band: 'E45', pic: '❄️', today: 'Swap vague words for picture words.',
    why: 'Exact words let the reader see just what you saw.',
    hook: { kind: 'notice', pic: '❄️',
      m: { type: 'photo', id: 'core-c45-p-snow', file: 'core-c45-p-snow.webp', w: 1100, h: 620, alt: 'A father shovels snowy steps while a boy watches from a window' },
      t: 'Tzvi Hirsch wrote: “Abba did the snow. It was cold.”',
      q: 'Look at the picture. What do his words miss?',
      pay: 'Lots! “Did the snow” is *vague*. “*Shoveled*” is a picture word.' },
    learn: [
      { t: '*Vague* words blur the picture. *Piling on* “very” still blurs. One sharp word wins.',
        m: { type: 'table', head: ['Blurry', 'Sharp'], rows: [['did the snow', 'shoveled the snow'], ['ran fast', 'dashed'], ['very, very cold', 'icy']] } },
      { t: 'Swap each vague word for an exact *picture word*.',
        act: { type: 'edit', mode: 'weak', t: 'Abba went out with a shovel. He moved the snow. Snow got into his boots.',
          fix: [{ at: 'went', to: 'stomped', ok: ['trudged'], o: ['came', 'walked'], hint: 'How do you walk in deep snow?' },
            { at: 'moved', to: 'scraped', ok: ['shoveled', 'pushed'], o: ['did', 'had'], hint: 'What does a shovel do?' },
            { at: 'got', to: 'crept', ok: ['slid', 'spilled'], o: ['went', 'came'], hint: 'How does snow get into a boot?' }],
          say: 'Swap each weak word for a picture word.', how: ['Picture Abba on the steps.', 'Which word shows exactly what happened?'] } },
      { t: 'One exact *verb* can replace “ate quickly.”',
        act: { type: 'cloze', t: 'Abba came in, frozen and hungry. He ___ his hot soup.', o: ['gobbled', 'nibbled', 'had'], a: 'gobbled',
          say: 'Pick the one verb that means “ate quickly.”', how: ['Picture a hungry, frozen Abba.', 'Which verb shows fast eating?'] } } ],
    play: [
      { type: 'write', q: 'Write one sentence about the wind on Tzvi Hirsch’s face.', p: ['Tzvi Hirsch opened the door.', 'A cold wind blew in.'],
        caps: true, min: 5, max: 16,
        keys: [{ w: ['wind', 'air', 'gust', 'blast', 'breeze'], tip: 'Tell about the wind.', neg: false },
          { w: ['stung', 'sting', 'stings', 'bit', 'nipped', 'nips', 'slapped', 'slaps', 'pinched', 'pinches', 'burned', 'burns', 'froze', 'freezes', 'prickled', 'whipped', 'whips', 'scratched', 'numbed', 'pricked', 'blasted', 'smacked', 'lashed', 'chilled', 'hit', 'slammed', 'cut', 'cuts', 'sliced', 'stabbed', 'tickled', 'pushed'], tip: 'Use one exact verb: what did the wind do?', neg: false },
          { w: ['face', 'nose', 'cheeks', 'cheek', 'ears', 'ear', 'chin', 'lips', 'eyes', 'forehead', 'skin', 'neck'], tip: 'Tell what it did to his face.', neg: false }],
        traps: [{ w: ['very', 'really', 'super', 'so cold'], soft: true, tip: 'No piling on. One sharp word is enough.' },
          { w: ['it was cold', 'wind was cold', 'it was windy', 'blew'], soft: true, tip: 'That is vague. What exactly did the wind do?' }],
        model: 'The icy wind nipped at Tzvi Hirsch’s ears.',
        say: 'Write what the wind did to his face, with one exact verb.', how: ['Feel the wind in your mind.', 'What did it do to his face?'],
        why: { q: 'Why not “It was very, very cold”?', o: ['Piling on still makes a blurry picture.', 'It is too short.'], a: 'Piling on still makes a blurry picture.' } },
      { type: 'label', photo: 'snowy-street-winter', q: 'Name what Tzvi Hirsch sees, exactly.',
        spots: [{ name: 'buried car', x: 73, y: 47, tell: 'A car under a foot of snow.' },
          { name: 'frozen hedge', x: 13, y: 40, tell: 'Bushes stiff with ice.' },
          { name: 'snowbank', x: 24, y: 68, tell: 'A tall pile of shoveled snow.' },
          { name: 'slushy sidewalk', x: 81, y: 85, tell: 'Wet, gray snow mixed with water.' }],
        extra: ['stuff', 'thing'],
        say: 'Label each thing with its exact name.', how: ['Look where each line points.', 'Pick the most exact name.'],
        why: { q: 'Why do “stuff” and “thing” fit nowhere?', o: ['They are vague. They name nothing exact.', 'They are too long.'], a: 'They are vague. They name nothing exact.' } },
      { type: 'tiles', q: 'Abba finished the last step. Build Tzvi Hirsch’s picture-word line.',
        w: ['The heavy shovel', 'scraped', 'the frozen', 'bottom step.'], extra: ['did stuff', 'very very'],
        say: 'Build the line. Leave out the vague tiles.', how: ['What did it? Then what it did.', 'Then where.'] } ],
    done: '*Picture words* are exact. One sharp word beats a *pile* of vague ones.' });
```

### .08 It Follows
```js
  L('WRIT.PARA.L06.08', { style: 'case', band: 'E45', pic: '📓', today: 'End a story with what the story set up.',
    why: 'An ending that follows makes the reader think, “Of course!”',
    hook: { kind: 'mystery', pic: '📓',
      m: { type: 'photo', id: 'w48-notebook-clues', file: 'w48-notebook-clues.webp', w: 800, h: 600, alt: 'A spiral notebook on a bench with pencil sketches of footprints, a key and a little map' },
      t: 'Zeidy’s old siddur is missing from shul. Everyone is looking.',
      q: 'How should this story end?', o: ['Yehuda reads his notes.', 'A stranger brings it back.', 'Yehuda wakes up. A dream!'],
      pay: 'Hold on to your guess. A strong ending *follows*: it uses what the story set up.' },
    learn: [
      { t: 'A strong ending *follows*. It uses the *set-up*.',
        m: { type: 'organizer', shape: 'mountain', slots: ['Set-up', 'Problem', 'It gets harder', 'Ending that follows'],
          cards: ['All week, Avi fixes bikes with Abba.', 'On the way to shul, Avi’s chain pops off.', 'The chain is stuck, and his friends wait.', 'Avi puts the chain back the way Abba showed him.'] } },
      { who: { q: 'Before Shabbos, the shul timer is set wrong. All week, Meir learned the timer with Zeidy. Which ending *follows*?',
        o: [['Shaul', 'A repairman happens to walk in.'], ['Nissim', 'Meir sets it the way Zeidy showed him.']], a: 1,
        why: 'Shaul’s is a *sudden rescue*. Nissim’s uses the set-up.' } },
      { t: 'Three endings do *not* follow. Learn their names.',
        act: { type: 'match', pairs: [['He wakes up in bed.', 'All a dream'], ['A stranger hands it back.', 'Sudden rescue'], ['The bell rings. The end.', 'It just stops'], ['His notes lead to it.', 'It follows']],
          say: 'Match each ending to its name.', how: ['Did the story really happen?', 'Did someone new fix it? Did it end at all?'] } } ],
    play: [
      { type: 'storymap', q: 'Meir’s story happens at shul on a Sunday morning. His Abba is the gabbai.', slots: ['Set-up', 'Problem', 'It gets harder', 'Ending that follows'],
        cards: ['Meir knows Abba keeps a spare shul key.', 'On Sunday morning, the shul door is locked.', 'Twenty men wait outside in the cold.', 'Meir runs home for the spare key.'],
        extra: ['Suddenly, a locksmith drives by.'],
        say: 'Put each part of Meir’s story in its box.', how: ['The set-up comes early.', 'The ending uses the set-up.'],
        why: { q: 'Why does Meir’s ending follow?', o: ['The key was set up at the start.', 'It is in the last box.'], a: 'The key was set up at the start.' } },
      { type: 'write', q: 'Write an ending that follows Moshe’s story.', p: ['Moshe always keeps a tiny flashlight in his bag.', 'At Thursday night learning, the shul lights go out.', 'Nobody can see the Gemara.'],
        caps: true, lines: 2, min: 5, max: 20,
        keys: [{ w: ['flashlight'], tip: 'Use the set-up: what does Moshe always carry?', neg: false },
          { w: ['turned on', 'turns on', 'switched on', 'shined', 'clicked', 'pulled out', 'took out', 'held up', 'pointed', 'lit up', 'grabbed', 'flicked', 'take out', 'turn on', 'pull out', 'shine', 'hold up', 'got out', 'brought out', 'found', 'turned', 'handed', 'shared', 'opened', 'remembered', 'used', 'gave'], tip: 'Tell what Moshe does with it.', neg: false }],
        traps: [{ w: ['dream', 'woke up', 'wakes up'], tip: 'That is “all a dream.” Use the set-up.' },
          { w: ['suddenly a', 'someone came', 'a man came', 'a stranger'], tip: 'That is a sudden rescue. Use what Moshe has.' },
          { w: ['lights came back', 'light came back', 'came back on'], tip: 'That is luck, not the set-up. Use what Moshe has.' }],
        model: 'Moshe pulled out his flashlight and shined it on the Gemara.',
        say: 'Write the ending. Use what the story set up.', how: ['Reread the first sentence.', 'What can Moshe use now?'],
        why: { q: 'Why is a stranger with a lamp a weak ending?', o: ['Nothing in the story set him up.', 'Strangers cannot help.'], a: 'Nothing in the story set him up.' } },
      { type: 'evidence', q: 'Back to Zeidy’s missing siddur. Here is how Yehuda’s story ends. Tap the set-up.',
        p: ['All week, Yehuda wrote where each man sat.', 'On Sunday, Zeidy’s old siddur was missing.', 'Mincha would start in five minutes.', 'Yehuda read his notes and looked under the back bench.', 'There it was!'],
        a: 0, look: 'what Yehuda did before the problem',
        say: 'Tap the sentence that set up the ending.', how: ['Read the ending first.', 'Where did the story show he could do it?'] } ],
    done: 'Yehuda’s notes found the siddur. A strong ending *follows*: the *set-up* solves it.' });
```

### .09 Best Reason First?
```js
  L('WRIT.PARA.L06.09', { style: 'teachback', band: 'E45', pic: '📚', today: 'Put your reasons in an order you can explain.',
    why: 'Readers skim the middle. Put your best reason first or last.',
    hook: { kind: 'fact', pic: '📚',
      m: { type: 'photo', id: 'core-math-pv0401-today', file: 'core-math-pv0401-today.webp', w: 1100, h: 620, alt: 'A boy on a step stool looks along a long shelf of seforim while a smaller boy looks up' },
      t: 'Readers skim the middle of a letter.',
      q: 'So where should your strongest reason never go?',
      pay: 'Never in the *middle*, where it gets *buried*. Put it *first* or *last*.' },
    learn: [
      { t: '*Rank* your reasons. Who is helped, and how much?',
        m: { type: 'table', head: ['Yehuda’s reason for a sefarim gemach', 'Who is helped?', 'How?'],
          rows: [['Boys who cannot afford sefarim could borrow them.', 'boys who cannot afford them', 'they can learn every day'], ['Old sefarim would be learned from again.', 'the old sefarim', 'they get used'], ['The empty shelf would be used.', 'the classroom', 'it looks neater']] } },
      { t: '*Build up*: weakest first, strongest last. The reader remembers the last one.',
        act: { type: 'order', steps: ['The shelf gets used.', 'Old sefarim get learned again.', 'Every boy gets a sefer to learn from.'],
          say: 'Put Yehuda’s reasons in build-up order.', how: ['Use the chart: who is helped most?', 'Weakest first. Strongest last.'] } },
      { t: '*Best first*: the reader is on your side early.',
        act: { type: 'cloze', t: 'Refael puts his strongest reason first, ___.', o: ['so the reader agrees with him early', 'so the reader will skim it', 'because it is the shortest'], a: 'so the reader agrees with him early',
          say: 'Pick why Refael starts with his best reason.', how: ['A strong start wins the reader early.', 'How does the reader feel after reason one?'] } } ],
    play: [
      { type: 'organizer', shape: 'web', q: 'Netanel plans a letter. Our class should start a sefarim gemach. Keep only real reasons.', center: 'Our class should start a sefarim gemach.',
        cards: ['Boys could take a sefer home for Shabbos.', 'Old sefarim would not sit in boxes.', 'Boys could find a sefer fast for davening.'],
        extra: ['The shelf is six feet long.', 'Netanel’s Zeidy has 400 sefarim.'],
        say: 'Put each real reason around the opinion.', how: ['Does it say why we should?', 'A plain fact with no why is not a reason.'],
        why: { q: 'Why is “The shelf is six feet long” not a reason?', o: ['It does not tell why we should.', 'It has a number in it.'], a: 'It does not tell why we should.' } },
      { type: 'evidence', q: 'Shaul wrote his gemach letter. Which reason is his strongest?',
        p: ['Our class should start a sefarim gemach.', 'First, the empty shelf would be used.', 'Also, boys who cannot afford a Chumash could have one.', 'Last, old sefarim would be learned again.'],
        a: 2, look: 'the strongest reason',
        say: 'Tap Shaul’s strongest reason.', how: ['Rank them: who is helped most?', 'Then look where Shaul put it.'],
        why: { q: 'Why is that spot a bad place for it?', o: ['Readers skim the middle.', 'The middle is too short.'], a: 'Readers skim the middle.' } },
      { type: 'write', q: 'Teach Shaul to fix his order. Tell him where his best reason goes and why.',
        p: ['Shaul’s order: the empty shelf; boys who cannot afford sefarim; old sefarim used again.'],
        caps: true, lines: 2, min: 8, max: 24,
        keys: [{ w: ['afford', 'borrow', 'borrowing', 'cannot buy', 'best reason', 'strongest', 'boys who'], tip: 'Name his best reason: boys who cannot afford sefarim.', neg: false },
          { w: ['last', 'first', 'beginning', 'the end', 'at the start'], tip: 'Tell Shaul where that reason should go.', neg: false },
          { w: ['remember', 'agree', 'on his side', 'on your side', 'notice', 'buried', 'skim the middle', 'skims the middle'], tip: 'Tell him why: what will the reader do?', neg: false }],
        traps: [{ w: ['in the middle'], soft: true, tip: 'The middle is where it gets buried.' },
          { w: ['reader skims it', 'reader will skim it', 'readers skim it', 'so they skim it'], tip: 'Skimming is what you do NOT want. What should the reader do?' }],
        model: 'Put the afford reason last, so the reader remembers it best.',
        say: 'Write Shaul one tip: where his best reason goes, and why.', how: ['Pick: build up, or best first.', 'Say what the reader will do.'] } ],
    done: '*Build up*: the reader remembers the last reason. *Best first*: he is on your side from the start. Never *buried*.' });
```

### .10 Proof from the Text
```js
  L('WRIT.PARA.L06.10', { style: 'mission', band: 'E45', pic: '📰', today: 'Back up a reason with proof from the text.',
    why: 'A reader believes your reason when he can find the proof himself.',
    hook: { kind: 'wouldyou', pic: '📰',
      m: { type: 'photo', id: 'empty-playground-slides', file: 'empty-playground-slides.webp', w: 1100, h: 733, alt: 'An empty playground with slides and swings in the sun' },
      t: 'Avrumi asks the menahel for shade over the hot yard.',
      q: 'Which line would make the menahel believe him?', o: ['Everyone knows the yard is too hot.', 'The Gazette says the yard hit 98 degrees.'],
      pay: 'The *Gazette* line! Proof from a *text*, and it says where.' },
    learn: [
      { t: '*Proof* must come from the *text*. The reader can find it.',
        act: { type: 'evidence', q: 'The yeshiva newspaper, the Gazette. Reason: the heat makes boys sick.',
          p: ['Our yeshiva yard has no shade.', 'Last June, the yard hit 98 degrees.', 'In one week, twelve boys felt sick from the heat.', 'Mr. Halpern said, “Shade keeps boys safe at play.”'],
          a: 2, look: 'what the heat did to boys',
          say: 'Tap the sentence that proves the heat makes boys sick.', how: ['Read the Gazette article.', 'Which sentence tells what happened to boys?'] } },
      { t: 'Say *where* it came from: a *source tag*. A quote copies the exact words.',
        m: { type: 'table', head: ['', 'A fact in my words', 'A quote'], rows: [['Example', 'According to the Gazette, it got as hot as 98 degrees.', 'Mr. Halpern said, “Shade keeps boys safe at play.”'], ['Quotation marks?', 'none', 'yes, around his exact words']] } },
      { t: '*Made-up proof* is not in the text. A real fact with no tag? *No source tag*.',
        act: { type: 'findall', grid: ['Everyone knows', 'According to the Gazette,', 'I am sure', 'Mr. Halpern said,', 'For sure,', 'In the article,'], find: ['According to the Gazette,', 'Mr. Halpern said,', 'In the article,'], findSay: 'source tag',
          say: 'Tap every source tag.', how: ['A source tag names where it came from.', 'Can the reader go and check it?'] } } ],
    play: [
      { type: 'storymap', q: 'Plan Avrumi’s proof paragraph from the Gazette. Four parts, one decoy.', slots: ['Part 1', 'Part 2', 'Part 3', 'Part 4'],
        cards: ['The yard is too hot for recess.', 'According to the Gazette,', 'twelve boys felt sick from the heat in one week.', 'This shows the yard needs shade.'],
        extra: ['Everyone knows summer is hot.'],
        say: 'Put each part of Avrumi’s plan in its box.', how: ['Reason first.', 'Then where it came from, the fact, and what it shows.'],
        why: { q: 'Why leave out “Everyone knows summer is hot”?', o: ['It is made-up proof, not from the text.', 'It is too short.'], a: 'It is made-up proof, not from the text.' } },
      { type: 'write', q: 'Write Avrumi’s next proof from the Gazette. Tag it first.',
        p: ['Our yeshiva yard has no shade.', 'Last June, the yard hit 98 degrees.', 'In one week, twelve boys felt sick from the heat.', 'Mr. Halpern said, “Shade keeps boys safe at play.”'],
        caps: true, lines: 2, min: 8, max: 24,
        keys: [{ w: ['according to', 'the gazette', 'in the article', 'the article', 'mr. halpern said', 'halpern said'], tip: 'Start with a source tag: where is it from?', neg: false },
          { w: ['98', 'degrees', 'twelve', '12', 'sick', 'no shade', 'keeps boys safe'], tip: 'Give a fact or a quote from the Gazette.', neg: false }],
        traps: [{ w: ['everyone knows', 'i am sure', 'for sure'], tip: 'That is not from the text. Use the Gazette.' },
          { w: ['cold', 'snow', 'winter'], tip: 'Read the Gazette again. Was it about the cold?' }],
        model: 'According to the Gazette, the yard got as hot as 98 degrees last June.',
        say: 'Write a source tag, then one fact from the Gazette.', how: ['Find a fact in the article.', 'Tag it: According to the Gazette.'],
        why: { q: 'Why add “According to the Gazette”?', o: ['The reader can check where it came from.', 'It makes the sentence sound long.'], a: 'The reader can check where it came from.' } },
      { type: 'tiles', q: 'Avrumi has his fact. Twelve boys felt sick in one week. Now he explains what it shows.',
        w: ['This shows that', 'our yard', 'needs shade', 'before summer.'], extra: ['Everyone knows', 'I guess'],
        say: 'Build the sentence that explains the proof.', how: ['Start with the words that explain.', 'Then what the proof shows.'],
        why: { q: 'What does “This shows that” do?', o: ['It tells what the proof means.', 'It adds a new fact.'], a: 'It tells what the proof means.' } } ],
    done: 'Proof from the *text*: a fact in your words or a *quote*, with a *source tag*.' });
```

### .11 Because, So, Therefore
```js
  L('WRIT.PARA.L06.11', { style: 'discover', band: 'E45', pic: '🚐', today: 'Link your opinion and reasons the right way.',
    why: 'The right link shows which way your thinking goes.',
    hook: { kind: 'whatswrong', pic: '🚐',
      m: { type: 'photo', id: 'core-math-ops0505-today', file: 'core-math-ops0505-today.webp', w: 1100, h: 620, alt: 'A rebbe with a clipboard watches boys climb into vans' },
      t: 'Shaul’s note: “The vans should wait. Therefore, Mincha ends at 4:10.”',
      q: 'Read it like an arrow. What points backward?',
      pay: '“*Therefore*” must lead to a *result*. Mincha ending is the reason!' },
    learn: [
      { t: 'A reason leads to a *result*. Each link points one way.',
        m: { type: 'organizer', shape: 'chain', slots: ['Reason', 'Result', 'Next result'], cards: ['The vans leave at 4:00.', 'Boys rush out before Mincha ends.', 'They miss the end of davening.'], join: 'so' } },
      { t: '*Because* points back to the reason.',
        act: { type: 'combine', a: 'The vans should wait until 4:15.', b: 'Mincha ends at 4:10.', o: ['because', 'so', 'Specifically,'], j: 'because',
          say: 'Join Shaul’s opinion and its reason.', how: ['Which part is the reason?', 'Pick the word that points back to it.'] } },
      { who: { q: 'Which link points the *right way*?',
        o: [['Netanel', 'Boys rush out of Mincha. Therefore, the vans leave at 4:00.'], ['Yosef', 'The vans leave at 4:00. Therefore, boys rush out of Mincha.']], a: 1,
        why: '*Therefore* comes before the result. Rushing is the result.' } },
      { t: '*As a result* points ahead. *Specifically* zooms in on one exact detail.',
        act: { type: 'cloze', t: 'The vans leave too early. ___ boys skip the end of Mincha.', o: ['As a result,', 'Specifically,', 'Because'], a: 'As a result,',
          say: 'Pick the link that points ahead to the result.', how: ['Is the next part a reason, a result, or a close-up?', 'Skipping is what happens next.'] } } ],
    play: [
      { type: 'write', q: 'Write the result. The vans now wait until 4:15. What happens?', p: ['Mincha ends at 4:10.', 'The vans now wait until 4:15.', 'No one has to rush.'],
        start: 'As a result,', caps: true, min: 3, max: 16,
        keys: [{ w: ['finish', 'finishes', 'aleinu', 'kaddish', 'stay', 'stays', 'daven', 'davening', 'minyan', 'the end of', 'whole', 'calm', 'calmly', 'no rush', 'relax', 'walk', 'slowly', 'take their time', 'answer', 'not have to rush', 'not rush', 'no one has to rush'], tip: 'Tell what happens to the boys because of it.', neg: false }],
        traps: [{ w: ['vans wait', 'mincha ends', 'until 4'], soft: true, tip: 'That is the reason. Tell the result.' }],
        model: 'As a result, boys can finish Mincha with the minyan.',
        say: 'Finish the sentence with the result.', how: ['Picture the boys at 4:10 in shul now.', 'What can they do now?'],
        why: { q: 'Which way does “As a result” point?', o: ['Ahead, to what happens.', 'Back, to the reason.'], a: 'Ahead, to what happens.' } },
      { type: 'dictation', q: 'Shaul writes to Mr. Dahan, who runs the vans. His letter starts with his opinion.',
        hear: 'The vans should wait because boys need to finish Mincha.',
        w: ['The', 'vans', 'should', 'wait', 'because', 'boys', 'need', 'to', 'finish', 'Mincha.'], extra: ['Therefore,', 'Specifically,'],
        say: 'Hear Shaul’s sentence. Build it.', how: ['Opinion first.', 'Then the word that points back to the reason.'],
        why: { q: 'Why “because” here, not “Therefore”?', o: ['Because points back to the reason.', 'Because shows the result.'], a: 'Because points back to the reason.' } },
      { type: 'edit', mode: 'weak', q: 'Shaul zooms in with “Specifically.” Then he gets vague.',
        t: 'Boys miss part of Mincha. Specifically, they miss stuff.',
        fix: [{ at: 'stuff.', to: 'Aleinu.', ok: ['Kaddish.'], o: ['things.', 'something.'], hint: 'Which part comes at the very end of Mincha?' }],
        say: 'Swap the vague word for an exact detail.', how: ['Specifically promises an exact detail.', 'Name the part of Mincha they miss.'] } ],
    done: '*Because* points back to the reason. *Therefore* points ahead to the *result*.' });
```

### .12 Ending That Pushes
```js
  L('WRIT.PARA.L06.12', { style: 'workshop', band: 'E45', pic: '📣', today: 'End your opinion with a push that fits your reader.',
    why: 'The last sentence is what the reader carries away.',
    hook: { kind: 'story', pic: '📣',
      m: { type: 'photo', id: 'ner-israel-beis-medrash', file: 'ner-israel-beis-medrash.webp', w: 960, h: 720, alt: 'Bochurim learning Gemara in a big beis medrash in Baltimore' },
      t: 'Meir’s piece asks for Motzei Shabbos learning. His last line: “The end.”',
      q: 'What should his last line make them do?',
      pay: 'Something! His ending needs a push that tells *this reader* what to do.' },
    learn: [
      { t: 'End in three steps: opinion again, *sum up*, one push.',
        m: { type: 'table', head: ['Step', 'What it does'],
          rows: [['1. Opinion again', 'Says your opinion in new words.'], ['2. Sum up', 'Puts all your reasons in one sentence.'], ['3. One push', 'Tells this reader what to do or think.']] } },
      { t: 'A *call to act*: one thing he can do. A *call to think*: “Imagine...”',
        act: { type: 'sort', bins: ['Call to act', 'Call to think'],
          cards: [['Bring a friend and his father.', 0], ['Imagine a hundred fathers and sons learning.', 1], ['Sign up with Meir by Thursday.', 0], ['What if your Abba became your chavrusa?', 1]],
          say: 'Sort each push: a call to act or a call to think.', how: ['Does it ask him to do one thing?', 'Or does it give him a picture to think about?'] } } ],
    play: [
      { type: 'cloze', q: 'Meir’s piece asks for Motzei Shabbos learning. Fathers and sons would learn together. His readers are his classmates.',
        t: 'His last line: ___',
        o: ['Ask your Abba to sign up.', 'Open the beis medrash at night.', 'Drink more water!'], a: 'Ask your Abba to sign up.',
        say: 'Pick the push his classmates can really do.', how: ['Is it about the learning, or an off-topic push?', 'Can this reader do it, or is it the wrong reader?'],
        why: { q: 'Why not “Open the beis medrash at night”?', o: ['Wrong reader: only the rav can do that.', 'It is an off-topic push.'], a: 'Wrong reader: only the rav can do that.' } },
      { type: 'storymap', q: 'Meir sends his piece to Rabbi Sasson, the rav. Build its ending.', slots: ['Step 1', 'Step 2', 'Step 3'],
        cards: ['Our shul should open for learning on Motzei Shabbos.', 'Fathers are home, sons are free, and it is Torah.', 'Please open the beis medrash this Motzei Shabbos.'],
        extra: ['So remember to clean your room!', 'That is all.'],
        say: 'Put Meir’s ending for the rav in order.', how: ['Opinion again, then sum up, then one push.', 'Leave out what does not fit.'],
        why: { q: 'Why leave out “clean your room”?', o: ['It is an off-topic push. It is not about the learning.', 'It is too short.'], a: 'It is an off-topic push. It is not about the learning.' } },
      { type: 'write', q: 'Now Meir writes for the fathers, in the shul newsletter. Use all three steps.',
        p: ['Opinion: our shul should start Motzei Shabbos learning.', 'Reasons: fathers are home. Sons are free. It is Torah.', 'Reader: the fathers.'],
        plan: ['Opinion again', 'Sum up', 'One push'], lines: 4, caps: true, min: 12, max: 40,
        keys: [{ w: ['should start', 'should have', 'should learn', 'should begin', 'should open', 'needs', 'learning program', 'would be great', 'great for', 'good for', 'must start', 'must have', 'is a must', 'ought to', 'would help', 'important'], tip: 'Say the opinion again, in new words.', neg: false },
          { w: ['home', 'free', 'torah', 'warm', 'close', 'closer', 'fun', 'together'], tip: 'Sum up the reasons in one sentence.', neg: false },
          { w: ['bring', 'come', 'sign up', 'join', 'imagine', 'what if', 'try', 'register', 'please', 'this week'], tip: 'End with one push the fathers can do.', neg: false }],
        order: [0, 1, 2], orderTip: 'Opinion again first. Then sum up. The push comes last.',
        traps: [{ w: ['the end', 'that is all'], soft: true, tip: 'Do not just stop. Push the reader.' },
          { w: ['open the beis medrash'], tip: 'Fathers cannot open it. That push is for the wrong reader.' }],
        model: 'Our shul should start Motzei Shabbos learning. Fathers are home, sons are free, and it is Torah. Bring your son this week.',
        say: 'Write the ending for the fathers: three steps.', how: ['Use the plan: three steps, three sentences.', 'The push must fit the fathers.'] } ],
    done: 'End strong: opinion again, *sum up*, then one push that fits *this* reader.' });
```

### .13 In Contrast
```js
  L('WRIT.PARA.L06.13', { style: 'build', band: 'E45', pic: '🍞', today: 'Show alike and different with the right compare word.',
    why: 'The right compare word tells the reader what comes next.',
    hook: { kind: 'guess', pic: '🍞',
      m: { type: 'photo', id: 'shabbos-candles-glass', file: 'shabbos-candles-glass.webp', w: 1023, h: 685, alt: 'Two lit Shabbos candles in glass candlesticks' },
      t: 'Shimon ate Shabbos at Saba Pinto’s, then at Zeidy Gold’s.',
      q: 'What do you guess was the same at both?', o: ['the challahs', 'the stew', 'the fish'],
      pay: 'The *challahs*: two at each table. The stew and fish were *different*.' },
    learn: [
      { t: 'Saba’s fish was spicy. Zeidy served cholent. Saba served hamin. Zeidy’s fish was sweet. Line up the *same point*.',
        act: { type: 'organizer', shape: 'compare', cols: ['Saba Pinto’s table', 'Zeidy Gold’s table'], rows: ['Stew', 'Fish'],
          cards: ['hamin', 'cholent', 'spicy fish', 'sweet fish'],
          say: 'Fill the chart: one point in each row.', how: ['Read the row name first.', 'Whose table had it?'] } },
      { t: 'Alike words: Similarly, Both. Different words: In contrast, However, On the other hand, Unlike.',
        act: { type: 'cloze', t: 'Saba has two challahs. ___ Zeidy has two challahs.', o: ['Similarly,', 'In contrast,', 'However,'], a: 'Similarly,',
          say: 'Pick the *alike word*: two and two are the same.', how: ['Two and two: same or not?', 'Pick a word from the alike list.'] } },
      { who: { q: 'Saba’s fish is spicy. Zeidy’s fish is sweet. Who links it right?',
        o: [['Eli', 'Saba’s fish is spicy. Similarly, Zeidy’s is sweet.'], ['Yaakov', 'Saba’s fish is spicy. In contrast, Zeidy’s is sweet.']], a: 1,
        why: 'Spicy and sweet are *different*. Similarly is a *wrong signal*.' } } ],
    play: [
      { type: 'write', q: 'Write one sentence that compares the two stews.', p: ['Saba Pinto served hamin with eggs.', 'Zeidy Gold served cholent with kishke.'],
        caps: true, lines: 2, min: 6, max: 24,
        bank: ['In contrast,', 'However,', 'On the other hand,', 'Unlike'],
        keys: [{ w: ['in contrast', 'however', 'on the other hand', 'unlike'], tip: 'Use a different word: In contrast, However, On the other hand, or Unlike.', neg: false },
          { w: ['hamin'], tip: 'Name Saba’s stew.', neg: false }, { w: ['cholent'], tip: 'Name Zeidy’s stew.', neg: false }],
        traps: [{ w: ['similarly'], tip: 'Hamin and cholent are different. That is a wrong signal.' }, { w: ['both'], soft: true, tip: 'Both is an alike word. Are the stews the same?' },
          { w: ['saba served cholent', 'saba pinto served cholent', 'saba made cholent', 'saba pinto made cholent', 'zeidy served hamin', 'zeidy gold served hamin', 'zeidy made hamin', 'zeidy gold made hamin'], tip: 'Look again: whose stew is whose?' }],
        model: 'Saba Pinto served hamin. In contrast, Zeidy Gold served cholent.',
        say: 'Write the stews sentence with a different word.', how: ['Same point on both sides: the stew.', 'Pick a word that says “not the same.”'],
        why: { q: 'Why a different word here?', o: ['Hamin and cholent are not the same.', 'Different words sound smarter.'], a: 'Hamin and cholent are not the same.' } },
      { type: 'tiles', q: 'Saba makes Kiddush sitting down. Zeidy makes Kiddush standing up.',
        w: ['Unlike Saba Pinto,', 'Zeidy Gold', 'stands', 'for Kiddush.'], extra: ['Similarly,', 'Both men', 'sits'],
        say: 'Build one sentence that shows the difference.', how: ['Which compare word fits a difference?', 'Then who, then what he does.'],
        why: { q: 'Why “Unlike,” not “Similarly”?', o: ['Sitting and standing are different.', 'Unlike is a longer word.'], a: 'Sitting and standing are different.' } },
      { type: 'dictation', q: 'Saba’s table seats twenty. Zeidy’s table seats eight. Shimon writes it in two sentences.',
        hear: 'Saba’s table seats twenty. In contrast, Zeidy’s seats eight.',
        w: ['Saba’s', 'table', 'seats', 'twenty.', 'In', 'contrast,', 'Zeidy’s', 'seats', 'eight.'], extra: ['Similarly,'],
        say: 'Hear Shimon’s sentences. Build them.', how: ['Twenty and eight: same or not?', 'The compare word starts the second sentence.'],
        why: { q: 'What point do both sentences compare?', o: ['How many people each table seats.', 'What food each table serves.'], a: 'How many people each table seats.' } } ],
    done: 'An *alike word* before the same. A *different word* before the not-same. Same *point* on both sides.' });
```

### .14 Quote It Right
```js
  L('WRIT.PARA.L06.14', { style: 'story', band: 'E45', pic: '🪶', today: 'Weave a few exact words into your own sentence.',
    why: 'A few exact words, woven in, make your writing sharp.',
    hook: { kind: 'challenge', pic: '🪶',
      m: { type: 'photo', id: 'w48-sofer-quill', file: 'w48-sofer-quill.webp', w: 800, h: 600, alt: 'A boy watches his father, a sofer, at a slanted desk with a feather quill' },
      t: 'Abba said, “Every letter must be whole.”',
      q: 'Avrumi wants a few words. Which matter most?',
      pay: 'Many choices work. Avrumi picks “*must be whole*” and *weaves* them into his sentence.' },
    learn: [
      { t: 'A *full quote* follows a comma. A *woven quote* sits inside your sentence. No marks? Then it is not a quote.',
        m: { type: 'organizer', shape: 'compare', cols: ['Full quote', 'Woven quote', 'No quotation marks'], rows: ['Example'],
          cards: ['Abba said, “Every letter must be whole.”', 'Abba says each letter “must be whole.”', 'Abba says each letter must be whole.'] } },
      { t: 'Woven in? *No comma* and *no capital* before it.',
        act: { type: 'edit', t: 'Abba says the ink, “Must dry all night.”',
          fix: [{ at: 'ink,', to: 'ink', o: ['ink.'], why: 'A woven quote needs no comma before it.' },
            { at: '“Must', to: '“must', o: ['Must'], why: 'Inside your sentence, the quote has no capital.' }],
          say: 'Fix the comma and the capital.', how: ['Is the quote in the middle of his sentence?', 'Then check the mark and the first letter.'] } },
      { t: 'Abba said, “Parchment is a road for letters.” Never change his *exact words*.',
        act: { type: 'storymap', slots: ['Your own words', 'His exact words'], cards: ['Abba calls the parchment', '“a road for letters.”'], extra: ['“a road of letters.”', '“A road for letters.”'],
          say: 'Build Avrumi’s woven quote from its two parts.', how: ['Your own words go first.', 'Then his words, exactly, with a small first letter.'] } } ],
    play: [
      { type: 'evidence', q: 'Abba said, “A sofer must be patient.” Avrumi tried three woven quotes.',
        p: ['Abba says a sofer “must be patient.”', 'Abba says a sofer “has to be patient.”', 'Abba says a good sofer “must be patient.”'],
        a: 1, look: 'words Abba never said',
        say: 'Tap the quote that changed Abba’s words.', how: ['Read Abba’s exact words first.', 'Check each word inside the marks.'],
        why: { q: 'What is wrong with that one?', o: ['Changed words: Abba never said “has to.”', 'It has no quotation marks.'], a: 'Changed words: Abba never said “has to.”' } },
      { type: 'tiles', q: 'Abba said, “A sofer checks every letter twice.” Weave his last words into Avrumi’s sentence.',
        w: ['Abba says', 'a sofer', '“checks every', 'letter twice.”'], extra: [', “Checks every', 'checks every'],
        say: 'Build the woven quote, marks and all.', how: ['Your own words come first.', 'His exact words go inside the marks.'],
        why: { q: 'Why no comma before “checks”?', o: ['The quote sits inside Avrumi’s own sentence.', 'Commas never go near quotes.'], a: 'The quote sits inside Avrumi’s own sentence.' } },
      { type: 'dictation', q: 'Avrumi ends his article with Abba’s words about the quill.',
        hear: 'Abba says a good quill “feels like a finger.”',
        w: ['Abba', 'says', 'a', 'good', 'quill', '“feels', 'like', 'a', 'finger.”'], extra: ['quill,', '“Feels'],
        say: 'Hear Avrumi’s sentence. Build it with the quote woven in.', how: ['His own words come first.', 'Abba’s words go last: no comma, no capital.'] } ],
    done: 'A *woven quote*: his exact words inside yours. No comma, no capital.' });
```

After the 12 lessons:
```js
  ['WRIT.PARA.L06.03', 'WRIT.PARA.L06.04', 'WRIT.PARA.L06.05', 'WRIT.PARA.L06.06', 'WRIT.PARA.L06.07', 'WRIT.PARA.L06.08', 'WRIT.PARA.L06.09', 'WRIT.PARA.L06.10', 'WRIT.PARA.L06.11', 'WRIT.PARA.L06.12', 'WRIT.PARA.L06.13', 'WRIT.PARA.L06.14'].forEach(function (id) { var b = B[id]; if (b && b.hook) { delete b.watch; delete b.oops; } });
```


### "How to do it" boxes: one per check question (`HOW` in the unit file)
Method only; no line names an answer; each line helps alone. The keys are the exact `q` text of each `check:` item (copied by script from the data files; keep the curly quotes).

```js
  HOW('WRIT.PARA.L06.03', {
    'Dovid writes to the menahel: “The trip was super cool, thank you.” Which words should he change?': 'Read it as the menahel would.\nWhich words sound like friends talking at recess?',
    'Binyamin explains chess to his cousin, who is 6: “The castle moves in a straight line, like a train on a track.” Do the words fit the reader?': 'Picture the reader: a boy of six.\nAre the words short and easy, with a picture he knows?',
    'Avrumi wants to ask Mr. Stern, the librarian, a question. Build a formal opening. Tap the tiles in order.': 'A formal letter starts with Dear and the name.\nThen polite words that say what you want.' });
  HOW('WRIT.PARA.L06.04', {
    'Line: “Look at this,” Avrumi whispered, spreading the map across the table. What is “spreading the map across the table”?': 'Words in quotation marks are what he says.\nWhat his hands, feet or face do is the action.',
    'Line: “Close the window” Abba said. What does this line need?': 'Find where the spoken words end.\nSomething comes after them: who said it. Which mark fits there?',
    'Build a line with dialogue and action. Tap the parts in order.': 'Spoken words first, with their mark.\nThen who said it. Then what he did.' });
  HOW('WRIT.PARA.L06.05', {
    'Binyamin’s story has three parts: the walk to the chess club, the setup at the table, and the last move of the final game. What should he do with the walk and the setup at the table?': 'Find the big moment: the part the reader waits for.\nHow much room does every other part get?',
    'Story: the Crew drives to the lake. Avrumi writes ten sentences about the car ride: the seat belts, the snacks, every red light. What is the mistake?': 'Is the car ride the big moment?\nHow many sentences should a boring part get?',
    'Binyamin’s last chess move, in slow motion. Tap the sentences in order.': 'Picture it in slow motion.\nWhat must happen before the next step can?' });
  HOW('WRIT.PARA.L06.06', {
    'Sentence: “As soon as the bell rang, the boys ran out to the yard.” What is “As soon as the bell rang,”?': 'Look inside for a who-or-what and a doing word.\nBoth there, or not?',
    'Yehuda is at home, searching for his notebook. The next sentence tells what Avrumi is doing at the same time, at the bakery. Which time jump starts it?': 'Same time, or later? Same place, or another?\nPick the time jump that says that.',
    'Put the chesed fair story in order. Tap the sentences in order.': 'Find the first day.\nEach time jump moves the clock forward.' });
  HOW('WRIT.PARA.L06.07', {
    'Sentence: “Dovid walked slowly to the bimah.” Which ONE exact verb could take the place of “walked slowly”?': 'Picture slow, dragging steps.\nWhich one verb shows that all by itself?',
    'Avrumi writes: “It was a really really very loud noise.” What is the mistake?': 'Count the extra words in front of “noise.”\nDo they make the picture sharper?',
    'Build a sentence with picture words. Tap the parts in order.': 'What did it? Then what it did.\nThen to whom.' });
  HOW('WRIT.PARA.L06.08', {
    'Story: Tzvi Hirsch is stuck on the sukkah roof in a storm. Ending: “Then he woke up in his bed.” What kind of ending is it?': 'Did the story really happen?\nRead the last line again.',
    'Story: the Crew’s Chanukah play falls apart because no one remembers the lines. All week, Avrumi wrote every line on cue cards. Ending: Avrumi hands out his cue cards, and the play goes on. What kind of ending is it?': 'Look early in the story for a set-up.\nDoes the ending use it?',
    'Put the story in order so the ending follows. Tap the sentences in order.': 'The set-up comes first, then the problem.\nThe ending uses the set-up.' });
  HOW('WRIT.PARA.L06.09', {
    'Binyamin thinks our yeshiva should start a chess club. His reasons, weakest to strongest: chess sets are cheap; boys could play at recess; chess teaches boys to think before they move. He writes them in this order: recess, think before they move, cheap sets. What is wrong with his order?': 'Find his strongest reason.\nWhere did he put it: first, middle, or last?',
    'Dovid writes his strongest reason first. Which WHY fits his order?': 'What does a reader feel when he meets the best reason first?\nPick the why that matches.',
    'Put Binyamin’s chess club reasons in build-up order: weakest first, strongest last. Tap the sentences in order.': 'Rank them: who is helped most?\nWeakest first. Leave out what is not a reason.' });
  HOW('WRIT.PARA.L06.10', {
    'New article: “Our yeshiva library is open only at lunch. Forty boys signed a list asking for more time to read.” A boy writes: “Forty boys signed their names to ask for more reading time.” He writes nothing before it. Which mistake is it?': 'Is the fact in the article?\nCan the reader tell where it came from?',
    'In the library article, Mr. Halpern said, “Reading every day makes you a stronger thinker.” A boy writes: Mr. Halpern said, “Reading every day makes you a stronger thinker.” What kind of proof is it?': 'Are these his exact words?\nLook for quotation marks.',
    'Build a reason with proof from the library article: reason, source tag, fact, explain. Tap the parts in order.': 'The reason comes first.\nThen where it came from, the fact, and what it shows.' });
  HOW('WRIT.PARA.L06.11', {
    '“Our yeshiva library is open only at lunch. ___, many boys never get time to read.” Which kind of link fits the blank?': 'Is the next part a cause, a result, or a closer look?\nPick the kind of link that fits.',
    '“Our library should stay open after school. Therefore, forty boys signed a list asking for more time to read.” What is wrong?': 'Which part is the reason here?\nWhich part is the result?',
    'Build the sentence: opinion, link, reason. Tap the parts in order.': 'The opinion comes first.\nThen the link that points back to the reason.' });
  HOW('WRIT.PARA.L06.12', {
    'Binyamin’s piece: our class should collect coats for families in need. His ending: “Our class should collect coats this winter. Bring one coat you have outgrown to school on Monday.” What kind of push is it?': 'Does the last line ask him to do something?\nOr does it give him a picture to think about?',
    'Dovid’s science-fair piece is for his classmates. His last sentence: “Please pay for the science fair hall.” What is the mistake?': 'Who is reading?\nCan that reader really do it?',
    'Build Dovid’s ending: opinion again, sum up, then the push. Tap the sentences in order.': 'Say the opinion again first.\nThen sum up. The push comes last.' });
  HOW('WRIT.PARA.L06.13', {
    'Tzvi Hirsch compares his Bubby’s challah and the bakery challah. “Bubby’s challah is sweet. ___ the bakery challah is sweet.” Which kind of word fits the blank?': 'Read both sides: the same, or not the same?\nPick the kind of word that tells it.',
    '“Bubby braids her challah with six strands. Similarly, the bakery braids its challah with three strands.” What is wrong?': 'Compare the two numbers: the same, or not?\nDoes the link word match them?',
    'Bubby’s challah is free. The bakery challah costs $6. Build the sentence with “Unlike”. Tap the parts in order.': '“Unlike” and the first thing come first, with a comma.\nThen the other thing.' });
  HOW('WRIT.PARA.L06.14', {
    'Tzvi Hirsch’s Bubby said, “Challah tastes best when you braid it with love.” Tzvi Hirsch writes: Bubby says challah “tastes best when you braid it with love.” What kind of quote is it?': 'Where are her words?\nInside his own sentence, or after a comma?',
    'Bubby’s real words: “Challah tastes best when you braid it with love.” A boy writes: Bubby says to braid challah, “With love.” What is wrong?': 'Where do her words sit?\nCheck the comma and the first letter.',
    'Bubby said, “Challah tastes best when you braid it with love.” Weave her last few words into your own sentence. Tap the parts in order.': 'His own words come first.\nHer few words go last, inside the marks.' });
```

## Checks before review

### Read-aloud check (A3: a Grade 5 boy reading alone)
- **New words per lesson (at most 3, each taught on its first screen with a picture or a model):** .03 *formal*, *slang*, *fit the reader* · .04 *dialogue*, *action*, *talking heads* · .05 *big moment*, *slow down / speed up*, *zoom in* · .06 *time-jump phrase*, *time-jump clause* (*Meanwhile* is Grade 4) · .07 *picture word*, *piling on* (*vague* is Grade 4, L05.12) · .08 *follows*, *set-up*, *sudden rescue* · .09 *rank*, *build up*, *buried* · .10 *source tag*, *made-up proof* (*quote* is Grade 4) · .11 *result*, *Specifically* · .12 *call to act*, *call to think*, *sum up* ("push" is Grade 4, L05.18, not starred) · .13 *alike word*, *different word*, *same point* · .14 *full quote*, *woven quote*.
- **Frum words** every boy in the school reads: menahel, rebbe, sukkah, schach, lulav, siyum, Mishnayos, mishnah, sefer, siddur, bimah, gabbai, Mincha, Aleinu, Kaddish, Kiddush, Shalom Aleichem, Motzei Shabbos, beis medrash, chavrusa, kugel, cholent, kishke, hamin, gefilte fish, sofer.
- **Words I replaced:** "blacktop" (now "the yard"), "electrician" (now a repairman), "night seder" (now "Thursday night learning"), "convert", "transition", "conclusion" (never used). Words a boy may stumble on and how they are carried: *Gazette* (named on its first screen as "The yeshiva newspaper, the Gazette"), *parchment* (on the sofer picture), *locksmith* and *repairman* (one wrong card each, plain in context), *Respectfully* and *Sincerely* (a closing he picks, read aloud). Trap words in `write` (meteorological, congratulations ...) are never shown to the boy.
- **No school words** (identify, determine, analyze ...). No wrapper words: "mission" is only the style name of .10, never in the text; "case", "secret", "detective", "expert", "code" appear nowhere. Never "bite". No Divine Name.

### Capped list and variety across the unit (A5; the gate's set rules)

| | Style | Hook kind | Buttons | First Try it | Try it order | Judging | Organizer (act) | Write last | Order / tiles | Setting |
|---|---|---|---|---|---|---|---|---|---|---|
| .03 | discover | puzzle | 0 | write | write edit tiles | 0 | - | - | tiles | science fair news |
| .04 | workshop | compare | 2 | combine | combine dictation write | 1 (who) | - | yes | - | sukkah at night |
| .05 | immersive | riddle | 0 | sort | sort write evidence | 1 (evidence mis) | - | - | - | siyum, simcha hall |
| .06 | levels | oddone | 3 | findall | findall write order | 0 | - | - | order | Erev Shabbos |
| .07 | build | notice | 0 | write | write label tiles | 0 | - | - | tiles | snowy morning |
| .08 | case | mystery | 3 | storymap | storymap write evidence | 1 (who) | - | - | - | shul, missing siddur |
| .09 | teachback | fact | 0 | organizer | organizer evidence write | 0 | yes | yes | order (learn) | classroom sefarim shelf |
| .10 | mission | wouldyou | 2 | storymap | storymap write tiles | 0 | - | - | tiles | library table |
| .11 | discover | whatswrong | 0 | write | write dictation edit | 1 (who) | - | - | - | yeshiva vans |
| .12 | workshop | story | 0 | cloze | cloze storymap write | 0 | - | yes | - | Motzei Shabbos learning |
| .13 | build | guess | 3 | write | write tiles dictation | 1 (who) | yes (learn) | - | tiles | two Shabbos tables |
| .14 | story | challenge | 0 | evidence | evidence tiles dictation | 0 | - | - | tiles | the sofer's desk |

- **Styles:** 9 of 9 used (discover, workshop and build twice, never in a row): `stylerepeat`, `stylemix` pass. The barely used `teachback` and `immersive` (PATTERNS.md) are in.
- **Hooks:** 12 different kinds in 12 lessons (`hookrepeat`, `hookmix` pass); one "What's wrong?" (.11, `wrongmix`); buttons on 5 hooks, never two in a row (`guessrepeat`); "notice", the most used opening, once.
- **First Try it** never repeats from the lesson before (`firstrepeat`); no two Try it orders alike (`orderrepeat`).
- **Who's right** in 4 of 12, never two in a row (.04, .08, .11, .13: each where that mistake is the heart of the skill); one mistake screen (.05); judging at most 1 per lesson (`judge`, `whorepeat`, `mismix`).
- **Organizer** (as an activity) in 2 of 12 (`orgmix` allows 6), each where its shape is the idea: the opinion in the middle with its reasons around (.09, a web), two Shabbos tables point by point (.13, a compare chart for two things). The plan review removed two charts whose shape was not the idea (.06 phrase/clause x start/end, .12 two cells + one extra). The chain picture (.11) is a real cause chain (vans leave, boys run, they miss Aleinu); the mountain picture (.08) is a real story.
- **Write last** in 3 of 12 (.04, .09, .12; `writelast` allows 3). Write is first in 4, in the middle in 4. Order strips in 2 lessons (`ordermix` allows 4); tiles at most 1 per lesson (5 lessons: .03, .07, .10, .13, .14); no hop; sort/match at most 1 per lesson (.05, .08, .12).
- **Settings:** 12 different moments, never the same twice in a row; shul appears in .08 and (beis medrash) .12, four lessons apart.

### Pattern check (PATTERNS.md, 2026-11-30)
- **write in 11 of 12 lessons** (.14 builds its woven quotes with tiles and dictation, because the write kit strips quotation marks): this is a writing unit (A1: "Writing: writes a sentence ... a paragraph, from a plan he builds"), so every lesson ends in his own words somewhere; but write is the LAST screen only 3 times, and 7 lessons put a built plan or model (label, storymap, organizer, timeline, combine) before it.
- **organizer** 2 of 12, **storymap** 5 (.04 learn, .08, .10, .12, .14 learn: each a real sequence of parts), **cloze** 6 (5 of them in learn), **findall** 3 (.03 learn, .06, .10 learn; never two lessons in a row), **timeline** once (.05), **sort** 2, **evidence** 5, **edit** 5 (under-used live), **label** 2 (one on the hook photo itself). Grey tables are down to 3 (.06, .09, .12 learn); the other models are a mountain, compare charts, a chain and labeled photos. No "then, then" chain on a rule.
- **Openings:** a riddle, a fact, a story moment, a challenge with no buttons; "notice" once; "What's wrong?" once.
- **Reading panels (A10):** every Try it holds the story, the draft, the article or the two facts he works from (the write `p`, the edit `t`, the evidence `p`, a 2-sentence `q` on tiles, combine and organizer screens). No bare one-liners over white space.
- **Bored-boy risks I see (for the A6 test):** the same Crew in most lessons (as in the checks); a write box in all 12; dictation in .04, .11, .14 (each a different job: comma inside the mark, "because" in place, a woven quote); the G4 LANG.USE unit also labels a photo with exact names (.07 here uses a snowy street and descriptive two-word names, not "Not just X: Y" tells).

## Which check question each part teaches
**.03 Who Is Reading?**
- Q1 "Dovid writes to the menahel: “The trip was super cool, thank you.” Which words should he change?" → Learn 2 (slang among formal words), Try 2 (slang swapped out of a note to a rav), its reason card.
- Q2 "Binyamin explains chess to his cousin, who is 6: “The castle moves in a straight line, like a train on a track.” Do the words fit the reader?" → Learn 1 (the cousin is labeled "simple"), Try 1 (he writes the news for a boy of five, with easy words) and its reason card.
- Q3 "Avrumi wants to ask Mr. Stern, the librarian, a question. Build a formal opening. Tap the tiles in order." → Try 3 (Dear + name, then polite full words, to Dr. Katz), Try 2 (the formal closing), Learn 2 ("I would like" is not slang).

**.04 Dialogue + Action**
- Q1 "Line: “Look at this,” Avrumi whispered, spreading the map across the table. What is “spreading the map across the table”?" → Learn 1 (the "You see it" box), Try 1 reason card ("an action: what Zeidy does").
- Q2 "Line: “Close the window” Abba said. What does this line need?" → Learn 3 (the period becomes a comma inside the mark), Try 2 (the comma inside the mark, decoy "done.”").
- Q3 "Build a line with dialogue and action. Tap the parts in order." → Learn 1 (says / who / does), Try 1 (one line from words + action), Try 2 (built in that order).

**.05 Slow Motion**
- Q1 "Binyamin’s story has three parts: the walk to the chess club, the setup at the table, and the last move of the final game. What should he do with the walk and the setup at the table?" → Learn 1 mountain (setting up and going home: a quick line), Try 1 (the van ride, the drinks, finding a seat: speed up) and its reason card.
- Q2 "Story: the Crew drives to the lake. Avrumi writes ten sentences about the car ride: the seat belts, the snacks, every red light. What is the mistake?" → Try 3 (the four sentences that drag a bus ride, in a real draft), Learn 1 (the boring parts get one quick line).
- Q3 "Binyamin’s last chess move, in slow motion. Tap the sentences in order." → Learn 2 (three tiny steps on a timeline of seconds), Try 2 (the moment after, second by second).

**.06 Time Jumps**
- Q1 "Sentence: “As soon as the bell rang, the boys ran out to the yard.” What is “As soon as the bell rang,”?" → Learn 2 (the who-or-what and doing-word test), Try 1 (tap the clauses; "As soon as Zeidy knocked," is one) and its reason card.
- Q2 "Yehuda is at home, searching for his notebook. The next sentence tells what Avrumi is doing at the same time, at the bakery. Which time jump starts it?" → Learn 3 (Meanwhile joins two jobs at the same time), Try 2 ("Meanwhile," Zeidy on his errand) and its reason card.
- Q3 "Put the chesed fair story in order. Tap the sentences in order." → Try 3 (Zeidy's errand in order by its time jumps), Learn 1 (a phrase moves the clock).

**.07 Picture Words**
- Q1 "Sentence: “Dovid walked slowly to the bimah.” Which ONE exact verb could take the place of “walked slowly”?" → Learn 1 and Learn 3 (one exact verb in place of a weak verb plus a how-word: ate quickly, gobbled), Learn 2 (went: stomped). "Shuffled" itself is not drilled; the HOW box points to slow, dragging steps.
- Q2 "Avrumi writes: “It was a really really very loud noise.” What is the mistake?" → Learn 1 (piling on "very" still blurs), Try 1 (the piling-on trap and its reason card), Try 3 (the "very very" decoy).
- Q3 "Build a sentence with picture words. Tap the parts in order." → Try 3 (what did it, what it did, to what), Try 1 (one exact verb for the wind), Learn 2 ("stung" as a picture word).

**.08 It Follows**
- Q1 "Story: Tzvi Hirsch is stuck on the sukkah roof in a storm. Ending: “Then he woke up in his bed.” What kind of ending is it?" → Hook (the dream button), Learn 3 (He wakes up in bed: All a dream), Try 2 (the dream trap).
- Q2 "Story: the Crew’s Chanukah play falls apart because no one remembers the lines. All week, Avrumi wrote every line on cue cards. Ending: Avrumi hands out his cue cards, and the play goes on. What kind of ending is it?" → Learn 2 (the set-up solves it), Try 1 (the spare key) and its reason card, Try 3 (the set-up of Yehuda's siddur story).
- Q3 "Put the story in order so the ending follows. Tap the sentences in order." → Try 1 (Set-up, Problem, It gets harder, Ending that follows), Learn 1 (the mountain from set-up to ending), Try 3 (Yehuda's five sentences in that order).

**.09 Best Reason First?**
- Q1 "Binyamin thinks our yeshiva should start a chess club. His reasons, weakest to strongest: chess sets are cheap; boys could play at recess; chess teaches boys to think before they move. He writes them in this order: recess, think before they move, cheap sets. What is wrong with his order?" → Try 2 (tap the buried best reason) and its reason card, the hook (never the middle).
- Q2 "Dovid writes his strongest reason first. Which WHY fits his order?" → Learn 3 (best first: the reader is on your side early; the only place the lesson ties a reason to the first spot), Learn 2 (the reader remembers the LAST one), Try 3 (he says why his order).
- Q3 "Put Binyamin’s chess club reasons in build-up order: weakest first, strongest last. Tap the sentences in order." → Learn 1 (rank, with a small real reason), Learn 2 (build-up order), Try 1 (only real reasons: facts like "40 feet long" are left out).

**.10 Proof from the Text**
- Q1 "New article: “Our yeshiva library is open only at lunch. Forty boys signed a list asking for more time to read.” A boy writes: “Forty boys signed their names to ask for more reading time.” He writes nothing before it. Which mistake is it?" → Learn 3 (the card names "no source tag": a real fact with no tag, apart from made-up proof), Try 2 (a tagged fact) and its reason card, Learn 2.
- Q2 "In the library article, Mr. Halpern said, “Reading every day makes you a stronger thinker.” A boy writes: Mr. Halpern said, “Reading every day makes you a stronger thinker.” What kind of proof is it?" → Learn 2 (a quote: his exact words in quotation marks), Try 2 (a quote with "Mr. Halpern said," counts).
- Q3 "Build a reason with proof from the library article: reason, source tag, fact, explain. Tap the parts in order." → Try 1 (why we need it, where it is from, what it says, what it shows; made-up proof left out), Try 3 (This shows that ...).

**.11 Because, So, Therefore**
- Q1 "“Our yeshiva library is open only at lunch. ___, many boys never get time to read.” Which kind of link fits the blank?" → Learn 1 (the cause chain: Reason, Result), Learn 4 ("As a result," points ahead), Try 1 (a result after "As a result,", from a new cause, and its reason card).
- Q2 "“Our library should stay open after school. Therefore, forty boys signed a list asking for more time to read.” What is wrong?" → The hook (Therefore before the reason), Learn 3 (Who's right: "The vans leave at 4:00. Therefore, boys rush out of Mincha." vs the backward line).
- Q3 "Build the sentence: opinion, link, reason. Tap the parts in order." → Learn 2 (opinion + because + reason), Try 2 (the same sentence by ear, decoys Therefore, Specifically,).

**.12 Ending That Pushes**
- Q1 "Binyamin’s piece: our class should collect coats for families in need. His ending: “Our class should collect coats this winter. Bring one coat you have outgrown to school on Monday.” What kind of push is it?" → Learn 2 (call to act or call to think), Learn 1 (the push: one thing he can do).
- Q2 "Dovid’s science-fair piece is for his classmates. His last sentence: “Please pay for the science fair hall.” What is the mistake?" → Try 1 ("wrong reader" and "off-topic push" named in its how lines and reason card), Try 2 (the off-topic decoy, named in its reason card), Try 3 (the fathers' push).
- Q3 "Build Dovid’s ending: opinion again, sum up, then the push. Tap the sentences in order." → Learn 1 (opinion again, sum up, one push), Try 2 (the three steps in order; decoy "That is all."), Try 3 (written in that order: the kit checks the order).

**.13 In Contrast**
- Q1 "Tzvi Hirsch compares his Bubby’s challah and the bakery challah. “Bubby’s challah is sweet. ___ the bakery challah is sweet.” Which kind of word fits the blank?" → Learn 2 (the alike word before "two and two"), Learn 1 (the same point on both sides).
- Q2 "“Bubby braids her challah with six strands. Similarly, the bakery braids its challah with three strands.” What is wrong?" → Learn 3 (Who's right: "Similarly" before spicy and sweet is a wrong signal), Try 1 (the "Similarly" trap names the wrong signal), Try 3 (twenty and eight need "In contrast,").
- Q3 "Bubby’s challah is free. The bakery challah costs $6. Build the sentence with “Unlike”. Tap the parts in order." → Try 2 ("Unlike" and the first person, a comma, then the other; decoys "Similarly,", "Both men").

**.14 Quote It Right**
- Q1 "Tzvi Hirsch’s Bubby said, “Challah tastes best when you braid it with love.” Tzvi Hirsch writes: Bubby says challah “tastes best when you braid it with love.” What kind of quote is it?" → Learn 1 (full quote, woven quote and no quotation marks side by side), Try 2 and Try 3 (he builds woven quotes), Learn 3.
- Q2 "Bubby’s real words: “Challah tastes best when you braid it with love.” A boy writes: Bubby says to braid challah, “With love.” What is wrong?" → Try 1 (the changed-words mistake), Learn 2 (a comma and a capital before a woven quote are fixed), Learn 3 (a changed word and a capital are decoys), Try 2 and Try 3 (comma and capital decoys).
- Q3 "Bubby said, “Challah tastes best when you braid it with love.” Weave her last few words into your own sentence. Tap the parts in order." → Try 2 (his own words, then the exact words inside the marks, as tiles), Try 3 (the same by ear), Learn 3.


## Check-question fixes
**None of the 36 is unfair, so no data change.** I solved each one: one right answer, matching the first choice in `o` (or the tile order); no answer printed in its question; every right answer is taught in its lesson (above). What the unit file does instead:
1. **Every question gets its own `HOW` box** (above). Today all 3 questions of a lesson share one skill box from the old data; it lists the rules, and on two questions the old hint line reads close to the answer: .13 Q2 (`h`: "Six and three: same, or not the same? Does “Similarly” fit?") and .14 Q2 (`h`: "Are her words in the middle of his own sentence? Then no comma and no capital."). The new `HOW` lines show the method only. If the reviewer wants the `h` hints changed too, that is a one-line data change in `src/CoreDataW4817.html` (a src file: no TL_PACKS line), in a separate small pull request: .13 Q2 `h:'Compare the two numbers. Does the link word match them?'`; .14 Q2 `h:'Where do her words sit? Check the comma and the first letter.'`
2. **Noted, not changed:** the `order` checks with an `extra` tile (.09-.14 Q3) never show the extra (the order check ignores `extra`, as found in G4-WRIT.PARA), so the order is still fair and unique. .09 Q3's tiles start "First, / Also, / Most important," which help with the order; the boy still has to know that the most important reason goes last in build-up order, so it stays.

## Art
**From the library (all checked against the picture rules: boys and men only, modest, kosher, no text in the picture):** .03 `w48-three-readers` (800x600), .04 `core-c45-p-sukkah` (1100x620), .05 `core-math-num0501-today` (1100x620), .06 `w48-shabbos-prep` (800x600), .07 `core-c45-p-snow` (1100x620) and, for the label, `snowy-street-winter` (614x826, in TL_PICS), .08 `w48-notebook-clues` (800x600), .10 `empty-playground-slides` (1100x733, a sunny yard with no shade, until order 3 comes), .11 `core-math-ops0505-today` (1100x620), .12 `ner-israel-beis-medrash` (960x720, until order 2 comes), .13 `shabbos-candles-glass` (1023x685, two candles and no food, so it does not answer the hook's guess; until order 1 comes), .09 `core-math-pv0401-today` (1100x620, a long shelf of seforim), .14 `w48-sofer-quill` (800x600). The label on .03 uses `w48-three-readers` (in TL_PICS, src/RealPicsTeach.html); its spot x/y are my reading of the picture (Mr. Halpern, the teacher in the tweed jacket, 28/24, the friend 60/30, the cousin 95/43): check them at both sizes and move the label boxes (lx, ly) so no box covers a face.
**Teaching pictures (the second real picture, A10):** drawn models in every lesson (tables, a mountain, a chain, compare charts, the timeline, the labeled photos).

**Art orders (3 lines, in `docs/art-orders/QUEUE.md`; the interim picture stays until they arrive):**

| # | File name (art/pics/...) | Screen and size | Exact prompt | Lessons waiting | Ordered by (row) | Status |
|---|---|---|---|---|---|---|
| G5-WRIT.PARA-1 | wpara-two-shabbos-tables.png | WRIT.PARA.L06.13 hook (opening), 1100x620 (landscape) | Warm, realistic illustration split down the middle into two Friday-night Shabbos tables. Left: a Sefardi grandfather (white beard, kippah) at the head of a table with a pot of hamin with brown eggs, a plate of spicy red fish, two covered challahs; he is seated, holding a silver Kiddush cup. Right: an Ashkenazi grandfather (beard, black yarmulke) standing with a silver Kiddush cup, a pot of cholent, a plate of gefilte fish with carrot slices, two covered challahs. The same boy about 10 (kippah, white shirt, tzitzis) sits at each table. Candles glowing on a side buffet. Boys and men only; modest; no text, no letters anywhere. | WRIT.PARA.L06.13 | G5-WRIT.PARA | NEW |
| G5-WRIT.PARA-2 | wpara-avos-ubanim.png | WRIT.PARA.L06.12 hook (opening), 1100x620 (landscape) | Warm, realistic illustration of Motzei Shabbos learning in a shul beis medrash in winter: fathers with beards and kippahs learning in pairs with their sons about 10 (kippahs, white shirts, tzitzis) at long wooden tables, open sefarim with no readable letters, mugs of hot cocoa, winter coats on the chairs, dark windows, warm lamps. Boys and men only; no text, no letters anywhere. | WRIT.PARA.L06.12 | G5-WRIT.PARA | NEW |
| G5-WRIT.PARA-3 | wpara-hot-yeshiva-yard.png | WRIT.PARA.L06.10 hook (opening), 1100x620 (landscape) | Warm, realistic illustration of a yeshiva yard on a very hot June day: a wide blacktop with no trees and no shade, heat shimmering above it, a bright sun high in a pale sky; a few boys about 10 (kippahs, white shirts, tzitzis, dark pants) stand in the only thin strip of shade by the brick school wall, fanning themselves with their hands; a water fountain with a short line; a closed school door behind. Boys and men only; modest; no text, no letters or numbers anywhere, no signs. | WRIT.PARA.L06.10 | G5-WRIT.PARA | NEW |

## Kit notes (found while testing every write with real answers; for the builder and KIT-WISHLIST)
- **write and dialogue (.04 Try 3):** the write check treats *yay, wow, okay, ok* as junk (`WR_JUNK`) and asks him to take them out, even inside quotation marks ("“Yay!” Yehuda said, jumping up" gets a soft note, not a try). Fair answers with other words pass. Builder: leave the model as is; add a KIT-WISHLIST line "write: words inside quotation marks are speech, not junk" (a kit pull request, not this unit).
- **write cannot see quotation marks (so .14 no longer uses write; noted for KIT-WISHLIST: a write option that checks quotation marks):** a boy who copies the full quote with its marks still reaches "check yours with one good way"; the self-compare with the woven model and the reason card ("Only around Abba's exact words") carry the point, and the dictation (.14 Try 3) checks the marks exactly. A copy of the whole quote without marks gets a soft note (the trap is soft: the kit strips quotation marks and allows a skipped word, so a hard trap also caught right woven quotes).
- **small joining words are not keys:** "but", "while", "whereas" never count as key words, so .13 Try 1 asks for the taught words (In contrast, However, On the other hand, Unlike) with a word bank, and its tip names them.
- **Answers tried (all as planned):** .03 "We got a gold ribbon." ok; "The judges awarded us first prize." soft note on "awarded". .04 "“It looks great!” Yehuda shouted, hugging Abba." ok; "“We finished,” Yehuda said." too short / no action. .05 "Ovadia shut the sefer. He looked up at his rebbe and smiled." ok; "Then everyone went home." refused. .06 "Zeidy paid for the fish at the counter." ok. .07 "The wind bit his cheeks." ok; "The wind was very cold." piling-on note. .08 "Moshe took out his flashlight so everyone could read." ok; "Suddenly a man came with a lamp." sudden-rescue tip; "Moshe woke up. It was a dream." dream tip. .09 "Put it first so the reader agrees from the start." ok. .10 "According to the Gazette, twelve boys got sick from the heat." ok; the full Halpern quote with its tag ok. .11 "the boys have to run out of shul." ok. .12 two right three-sentence endings ok; push first refused with the order tip. .13 "Saba served hamin. However, Zeidy served cholent." ok; "but" gets the tip naming the taught words. .14 "Abba says a sofer “checks every letter twice.”" ok.

## Reviews
**Plan review (fresh agent, after reading the kit's real write matcher `wrAt`/`wrCheck`): all 13 required and all should points fixed.** The matcher facts it found: *will, would, going, too, tried, if, no* up to 6 words before a key cancel the key unless the key has `neg:false`; a phrase key cannot cross a comma; *-er* forms are refused. Fixed:
- **.09:** check Q2 was made arguable (the lesson said the FIRST reason is remembered). Now "remembers" belongs only to the last reason (Learn 2) and "on your side" only to the first (Learn 3); the hook is "Readers skim the middle of a letter."; "First things are remembered" is gone. The weakest reason is a real small reason ("We could eat lunch there.") in the table, the order card, the web and Shaul's letter, so "a plain fact is not a reason" is consistent. Try 3 key 2 has `neg:false` ("so the reader will remember it" passes).
- **.11:** Who's right is a real cause ("The vans leave at 4:00. Therefore, boys rush out of Mincha." against the backward line). Try 1 accepts *will / would / are going to miss*, *leave before Mincha ends*, *cannot finish Mincha* (`neg:false`, + finish, leave, before, end); the "mincha ends" trap is gone.
- **.06:** the 2x2 phrase/clause x start/end organizer (one card fit two boxes; the shape was not the idea) is replaced by a findall of the three clauses among six time jumps. The timeline boxes are First / Next / Last (they no longer copy the time words), and the order strip is Zeidy's trip by hours, not the check's day-by-day frame.
- **.12:** nothing prints the write's answer now: Learn 1's table says what each step does (no model sentences), the hook's pay line prints no push, and the write is for a new reader (the fathers, in the shul newsletter). The 2-cell organizer became a storymap of the ending for the menahel (decoys "So remember to clean your room!" and "That is all."). New words: call to act, call to think, sum up ("push" is Grade 4). Write keys accept *closer*, *needs*, *should begin / open*, with `neg:false` on the sum-up and the push; the cloze panel holds three sentences of the piece.
- **.14:** the full-quote trap is soft (it also caught right woven quotes); the hook's pay says many choices work.
- **.04:** write keys + exclaimed, cried, answered, announced; nodded, climbed, stood, hug, giving, patted, threw, raised. The storymap boxes are You hear it / Who / You see it (no longer the answer).
- **.07:** "walked slowly: shuffled" (check Q1's answer) is no longer printed or drilled: the pair is "ate quickly: gobbled". Write keys + blasted, smacked, lashed, chilled, hit, slammed, rushed, howled, blast, breeze; the vague-word trap is soft and narrow ("it was cold", "wind was cold").
- **.08:** the hook no longer solves the case; the last Try it returns to Zeidy's siddur (tap the set-up of Yehuda's ending). The mountain is Avi's bike chain, the Who's right is the shul timer (so "the lights go out" is used once). Write keys + used, grabbed, lit, light, held, flicked, take out, turn on, with `neg:false` ("Moshe would take out his flashlight" passes).
- **.05:** the "the end" trap is gone ("reached the end of the mishnah" passes); the zoom-in key has `neg:false` (+ stand, clap); the sort's repeated "setting up the chairs" is now "carrying in the drinks".
- **.03:** the edit also swaps "Thanks" for "Thank you"; the teacher in the picture is Mr. Halpern; the cousin keys + winner, trophy, medal, beat, champion.
- **.10:** Learn 1 asks one clear thing (the reason "the heat makes boys sick": one proof sentence); the storymap boxes are Why we need it / Where it is from / What it says / What it shows.
- **.13:** the hook picture no longer shows a challah (the guess's answer); the chart is filled from four mixed facts, not copied in order.
- **Retested:** every changed write through the real matcher, with fair answers (will / would phrasings included) and with its traps: .03 "Our class beat everyone and got a trophy." ok · .04 "“We did it!” Yehuda exclaimed, giving Abba a big hug." ok · .05 "He reached the end of the mishnah and took a deep breath." ok, "The rebbe will stand up and everyone will clap." ok · .06 "Zeidy will pay for the fish and drive home." ok · .07 "A blast of icy wind slapped his face." ok, "The wind stung his face, which was cold." ok, "It was very cold outside." soft note · .08 "Moshe would take out his flashlight for everyone." ok, "Moshe flicked on his little light." ok, a stranger: sudden-rescue tip · .09 "Put the families reason last so the reader will remember it." ok · .11 "boys will miss Aleinu", "would miss the end of Mincha", "are going to miss Aleinu", "leave before Mincha ends", "cannot finish Mincha" all ok · .12 three fair endings for the fathers ok (one with "closer", one with "needs"), push first refused with the order tip · .14 "Abba told me a good sofer “checks every letter twice.”" ok, the comma-capital full quote reaches the self-compare.

**Lesson review round 1 (three fresh reviewers and a bored-boy test, every write retried through the real `wrCheck`): all required points fixed; the quick should points too.**
- **Writes:** `neg:false` on every write key (a fair answer may say would, will, if, no, going, too). Wrong answers that passed are now held: .08 "Then the shul lights came back on." (a luck trap; "light" left the action key), .10 "According to the article, we need shade now." ("shade" and "safe" alone left the fact key), .11 "As a result, Mincha ends at 4:10." / "the vans leave at 4:00" (end and leave left the result key), .07 "The wind howled in the street outside." (a third key: what it did to his face), .09 "Put old sefarim first and the shelf last ..." (a key for the best reason itself). Fair answers that failed now pass (all in the test list below).
- **.14:** the write kit strips quotation marks, so a write could not check a woven quote. The screen is now tiles with the marks on the pieces (decoys: a comma and capital, and no mark); a learn storymap builds a woven quote from its two parts (decoys: a changed word, a capital); the first card shows full quote, woven quote and no quotation marks side by side (check Q1 and Q2 options).
- **.04:** the combine frame reads right only with "holding" (b is "the bamboo mat steady."); the comma card adds "A ! or ? can stay"; the dictation is 7 tiles; the hook asks which draft shows their hands.
- **.05:** the learn tiles (the answer showed in grey in the slots) are gone; the pacing model is a mountain (quick, slow, quick); Try 3 is Avrumi's draft as real text (evidence, four dragging sentences to tap); the sort panel holds Netanel's plan.
- **.06:** the clause test says "a who-or-what and a doing word" with a "what" example (When the kettle whistled,); Try 1's clauses are actions (When Bubby lit the oven, After Abba came home from shul,); Learn 1 is a cloze (no timeline right after .05's); Zeidy's day is one story: one errand (Try 2 no longer prints where), then the fish store in order (3 short strips, one order only).
- **.09:** a new topic (a sefarim gemach on the classroom shelf, not Grade 3's garden letter) with its own picture (`core-math-pv0401-today`); Try 2's header no longer says where the reason is; Learn 3 is Refael, Try 2 and 3 are Shaul.
- **.10:** the source-tag grid is mixed; the card says "A source tag says where proof came from. Made-up proof has no tag."; Avrumi throughout.
- **.11:** a fourth learn card teaches "As a result" and "Specifically" before Try it uses them; Shaul writes to Mr. Dahan, who runs the vans (fewer letters to the menahel).
- **.12:** short cloze cards; "wrong reader" and "off-topic push" named on the cloze and the storymap; the storymap's opinion and push match (open / open); the second reader is Rabbi Sasson, the rav; opinion keys + would be great, good for; push keys + register, please (and no "learn with", which swallowed "Torah").
- **.13:** the learn card lists every alike and different word before the bank uses them; "wrong signal" is named (Who's right, the trap); Try 3 is a dictation (a making screen in place of a third pick-a-word); the tiles add decoys and no longer say "starts with Unlike"; the hook picture is `shabbos-candles-glass` (no food, and no longer .06's picture).
- **.03:** Try 2 is Yosef's note to Rav Pinto about the shul Chanukah party, Try 3 a letter to Dr. Katz (no longer copies of check Q1 and Q3); "a picture he knows" is on the label.
- **.07:** the blurry/sharp model is a compare chart (one of six grey tables changed; .05's is a mountain, .14's a chart).
- **.08:** the hook no longer reads oddly ("Yehuda opens his notebook"); the mountain uses the lesson's own box names; "five minutes to Mincha" appears once.
- **Not changed (should):** .05, .09 and .10 hook pictures: .09 has a fitting new one; .05 (setting up chairs) is the part that gets one quick line, which the pay line says; .10 (boys planning a poster at a library table) is the setting. The cast is still mostly the Crew (as in the checks), with more Sefardi names on the Try it screens.
- **Write tests (real kit, `OBK.types.write.judge`), 85 answers, 0 mismatches:** every fair answer the reviewers listed passes (e.g. .07 "The wind would sting his nose and ears.", "The freezing wind cut into his face."; .08 "Moshe got out his flashlight so everyone could see.", "Moshe turned his flashlight on ...", "Moshe gave his flashlight to the Rebbi."; .09 "If you put the borrowing reason last, the reader will remember it."; .10 "... the yard would get as hot as 98 degrees.", "... our yard has no shade at all."; .11 "boys cannot daven Mincha with the minyan", "boys walk out in the middle of davening", "will / would / are going to miss"; .12 "Motzei Shabbos learning would be great ...", "Please register your son by Thursday.", "... learn Torah with your son. Sign up today."; .13 "Zeidy Gold would serve cholent", "is going to serve"), and every wrong answer listed is held.

**Lesson review round 2 (three new reviewers): no wrong key; all required points fixed, and the quick should points.**
- **Fuzzy matching (the big one):** the write kit accepts a one-letter slip with the same first letter (and the same after -s, -ed, -ing). I ran every one-word key of all 11 writes against every word used 4+ times in the lesson data and texts (a script with the kit's own `wrSame`) and removed or replaced each risky key: .03 gold, beat, best, win, first (good, bear, belt, wind, fist) became whole phrases ("we won", "won a", "first place", "beat everyone"); .04 sat, put, held, ran, hug, grin, face, hands (said, puts, head, rang, huge) became longer words or phrases ("his hands", "a hug"); .06 store, shop, line, wine, buy, car, bag, paid, waited (story, shoes, like, wind, boys, card, band, pain, wanted) are out; .08 light, lit, torch, read, held are out.
- **.04:** a talking-heads line is now held (no action word a said-word can fuzz into). The write kit cannot see quotation marks or commas; the marks are checked on Learn 3 (edit), Try 1 (combine) and Try 2 (dictation). "Wow" and "Yay" in a quote get the kit's junk note (a kit limit, listed in Kit notes); the model avoids them.
- **.05:** the write needs two things, a small action AND a sound, look or feeling; traps for ride home, ate cake, party ended, went home, bus ride. Added kiss, red, face, forehead, stand up, cheer.
- **.06:** the clause table has 2 columns (fits a phone); the cloze NOW line no longer gives the answer; the errand keys take any real errand (mikvah, barber, bakery ...) and hold "Zeidy would like to rest" and "Zeidy told a long story".
- **.07:** present forms (burns, slaps, whips, pinches, freezes) accepted; "blew" is a soft note; the chart no longer prints "gobbled" before the cloze asks it; the stinging wind is gone from the edit (snow crept into his boots); the label screen has a shorter question and NOW line so the photo sits higher.
- **.09:** the best reason is worded differently on each screen (table, order strips, Netanel's own web, Shaul's letter, the write); a trap for "so the reader skims it".
- **.10:** Learn 3 names the two mistakes apart: made-up proof (not in the text) and no source tag (a real fact with no tag: check Q1). The storymap boxes are Part 1-4. A trap holds twisted facts ("sick from the cold"). The opening picture is `empty-playground-slides` (a sunny yard with no shade) until art order 3 (`docs/art-orders/QUEUE.md`, G5-WRIT.PARA-3) arrives.
- **.11:** Try 1 has a new cause (the vans now wait until 4:15: what can the boys do?), so it copies nothing from the chain, and "Aleinu" is the answer once (Try 3). The chain's boxes are Reason / Result / Next result; "arrow" is left on the hook only, and no HOW line uses it. min 3 words.
- **.12:** opinion keys + must, ought to, would help, important; push key + this week (no "learn with your", which crossed into sentence 2); a hard trap for the wrong-reader push "open the beis medrash"; the hook text is shorter (the question was under the button); the class push is "Ask your Abba to sign up."
- **.13:** a trap catches swapped facts ("Saba Pinto served cholent ...").
- **.14:** Try 1 now asks for the woven quote that changed Abba's words (check Q2's "changed words"), not check Q1 again; the hook text is shorter.
- **.03 and .08 hooks:** shorter (.03) and no longer pointing to the notebook (.08: "Everyone is looking."). .08's storymap panel no longer prints the problem.
- **Picture models:** two organizer pictures became tables (.07, .10): organizer pictures or activities are now in 6 lessons (.05, .08, .09, .11, .13, .14).
- **Not done:** .14 has no screen where the boy picks his own few words to weave (a free choice the kit cannot check fairly; the hook asks it as a thought question). .13 Learn 1 cards near the Check bar on a phone and the photo label's height at 1366x768 are layout points for the look-as-a-boy step. .05's "Ovadia looked up at his father. His father had tears in his eyes." gets the kit's soft "say each idea once" note (it reads "his father his father" as a stutter): a kit limit; the boy can say it another way.
- **Write tests (real kit judge), 118 answers: 74 of 75 fair answers pass (the one held is the kit-limit case above), all 43 wrong answers are held.**

## Next steps for the builder
1. Plan review (one fresh reviewer, D1 step 3) on this file; fix every required point here first.
2. Build in batches: **batch 1 .03-.06, batch 2 .07-.10, batch 3 .11-.14** (each 4 lessons; the set rules hold inside each batch and across them, because the order is fixed above).
3. Lesson review, look as a boy at 1366x768 and 390x844 (check the two photo labels and the long table rows on a phone), bored-boy test, then the pull request with the `QUEUE.md` lines.

## Master prompt 4.4 rework (taken over 2026-11-30 by https://claude.ai/code/session_01884AzDCJ5B9GPii6xxVoSR)
The 12 lessons were built under 4.3. 4.4 adds a big moment (a Try it of a model or tool kind), at most 2 card-in-a-slot screens per lesson, and a reading panel on every Try it. Nine lessons failed; each got the smallest change that keeps its check questions taught:
- .05 Try 3 evidence (tap the dragging ride) → combine: join the ride to the big moment with "Soon,".
- .06 Try 3 order → timeline: Zeidy's errand onto its time jumps (story out of order).
- .07 Try 2 label: a story line (reading panel).
- .08 Try 2 write: a story line; Try 3 evidence → edit: Yehuda's ending fixed to use his notes.
- .09 learn 3 cloze → combine (best first, so ...); Try 2 evidence → edit (Shaul's note: the reader "remembers" the last reason).
- .10 learn 3 findall → edit ("Somebody" → "The Gazette"); Try 3 tiles → combine ("This shows that").
- .12 Try 1 cloze → edit (Meir's push for classmates: "come to").
- .13 learn 2 cloze → a picture of the alike and different words; Try 3 dictation → combine ("Similarly,": two challahs at each table).
- .14 Try 2 tiles → edit (woven quote: "every", period inside).
Fresh review of the changed screens: three must-fixes (an arguable second fix in .09, a fair wrong option in .12, a misreading sentence in .13), all fixed.
