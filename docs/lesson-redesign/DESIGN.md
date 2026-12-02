# New Lessons: the design (HoS 2026-11-27)

> **Master prompt 5 (HoS 2026-12-01) wins where this page disagrees:** every lesson states its skill and what it builds on, and teaches in the proven order (review, I do, we do, you do, check). "Every screen should look different" now means different content, tools and problems, not a different order. See `PROMPTS.md`.

**What the HoS asked for, in his words:** "I am not loving the way the lessons flow. The boys still have a lot of repetitive clicking that does not encourage understanding and it is boring. Redo the way lessons are taught, add much better informative graphics and interactive lessons and fun different ways to learn, and teach it in simple, quick, super kid-friendly language." Text "should be easy and fun to read, lay on the screen nicely, and the words that matter should be highlighted and pop." Hooks: "a picture, puzzle, a cool hook ... shouldn't be repetitive and boring, and they shouldn't be like the same three things."

**HoS decisions (2026-11-27):** fewer, deeper activities instead of the fixed 2 + 5 · the fixed six steps change · done in 1.0 · go live.

## Round 2 (HoS 2026-11-29): rich, varied, real teaching. This section wins over anything below it.
**The HoS:** "Lessons made in ways that are easy and fun for kids, based on real methods that actually teach: deeply educational, deeply special education, what the dream is in education." "A lot more colorful visuals, beautiful, informative visuals. The more the better." "No repetition, no routine, not so much judging. Boys learning and producing: building, explaining, solving. Constant variety, not just the opening. Every screen should look different."

**Why Round 2:** the Round 1 lessons all became one routine. All 233 had the same "Who's right?" card, 190 of 233 opened Try it with the same "Mistake Detective" sort, and sort and match were 45% of all activities. A boy could predict every screen by lesson 5.

### 1. Start from the skill
First write, in one line: "What does a person who has this skill actually DO?" The activities are that doing. An activity that would look the same for a different skill is the wrong activity. Examples are in the master prompt (PROMPTS.md).

### 2. Teach the way that works
- "I do, we do, you do" (explicit teaching with a gradual hand-over).
- Concrete, then picture, then abstract in math.
- Structured literacy (sound by sound; see it, say it, build it, write it).
- Worked examples, then fading.
- A quick pull from an EARLIER lesson in every lesson.
- Small steps; discovery where it fits.
- Feedback that shows why.
- For every boy, in the spirit of special education: read-aloud, few things on a screen, hints that step down, no time pressure, early success.

### 3. He makes things
At least 2 screens where he builds, solves, places, writes or explains. Judging ("Who's right?", a mistake activity) is at most one screen, and only when that mistake is the heart of the skill.

### 4. Visuals on every screen
Colorful and informative, never decoration: a model he works with, a scene, a diagram, a map, a timeline.
- Reuse `art/` first.
- Draw diagrams, number lines, bar models, maps and fraction bars in code, and add them to `art/` with a catalog row.
- Order the rest in `docs/art-orders/<row>.md` (one file per unit; QUEUE.md holds older lines).

### 5. Lesson styles (`style:` on the lesson; the gate needs it; 9 styles)
| style | What happens |
|---|---|
| `build` | He builds the model step by step, then harder ones alone. |
| `case` | One rich scene or text; every screen adds a clue; he solves it at the end. |
| `story` | One short story runs through every screen; the skill helps the character. |
| `workshop` | He makes something real (a sentence, headline, summary, plan, map), then improves it. |
| `discover` | He tries examples, finds the pattern, then the rule gets its name. |
| `levels` | Three rising levels toward a goal. |
| `teachback` | He explains the steps in order, with the reason. |
| `mission` | A real job from frum family life. |
| `immersive` | The concept comes alive in 3D so he can see and touch it (HoS 2026-11-29: "not tacky, not a silly kindergarten thing; only an enhancement to understand what is being taught, more tangible, especially for special education"). The cubes become real blocks he turns and regroups; a sentence becomes pieces that fit together; he stands inside the story's place; he turns the science model and sees inside. Use it only when the 3D shows something about THIS concept a flat picture cannot. Calm, clean, real-looking; no gimmicks. Built with the `scene3d` kit kind. |
The player still shows THINK, LEARN, TRY IT, SHOW ME, DONE; the dots follow the step he is on. The style decides what happens inside, and its `flow` (5b) decides the order.

### 6. The rules the quality gate checks for a Round 2 lesson (`tests/lib/obquality.js`)
Every Round 1 rule still applies (hook, learn, count, kinds, repeat, typing, say, song, why, teach, bite), EXCEPT two:
- "Who's right?" becomes optional: at most one.
- The mistake activity is no longer required.

Inside a lesson:
- `style` is one of the 9 styles.
- `judge`: judging screens ("Who's right?" plus mistake activities with `mis:true`) are at most 1.
- `kinds2`: no Try it kind twice.
- `sortmatch`: sort and match together are at most 1 screen.
- `make`: at least 2 making screens (blocks, count, hop, tenframe, tiles, trace, combine, dictation, map, order, organizer, parts, storymap, timeline, label, graph, fbar, write, area, sequence, clock, coins, polygon, numberline, ruler, partition, protractor, longdiv, or new kit kinds).
- `visual`: at least one learn card with a picture model or a model he works with.

Across the unit (its Round 2 lessons in lesson order):
- `stylerepeat`: a style differs from the lesson before. `stylemix`: a unit of 4+ uses at least 4 styles.
- `firstrepeat`: the first Try it kind differs from the lesson before. `orderrepeat`: no Try it order repeats.
- `whorepeat`: "Who's right?" never two lessons in a row, and in at most half the unit.
- `mismix`: mistake activities in at most half the unit.
- `phrase`: "Mistake Detective" at most once per unit, and no Try it line starting "Challenge" two lessons in a row.

**The side-by-side test** (a person, not the gate): put one screen from each lesson of the unit side by side. If a boy would feel a pattern by lesson 5, redesign.

### 5b. Lesson flows: every style has its own shape (KIT-WISHLIST 31; HoS 2026-12-01: "most styles should break that order")
A Round 2 lesson sets `flow`, the order of its steps. Show me (the 3 check questions) always comes last, then Done. Write it as a recipe name or as a list.
- **Recipes** (built from the lesson's own learn cards L and Try its T): `classic` H L L L T T T (the old order; at most 1 lesson in 4 of a unit) · `discover` H T L L L T T (he tries first, then the cards that name what he found) · `levels` and `case` H T L T L T (easy Try it, learn, harder ...; or clue, learn, clue ... the last Try it is the solve) · `story` H L T L T L T (beats: a learn card, then its Try it at once) · `build` / `workshop` H L T L L T T (I do, the long build, a tip, he finishes) · `teachback` H L T L L T T · `immersive` H L, then the big moment with the other learn cards as 💡 Help cards inside it, then the other Try its · `mission` the big moment first with every learn card as a Help card. With very few cards a recipe can come out as the old order: write a list instead.
- **A list**: `flow:['hook','learn:0','try:0','learn:1','learn:2','try:1','learn:3','try:2','check']`. `learn:N` is learn card N on its own screen; `try:N` is `play[N]`; `help:N` keeps learn card N as a Help card inside the next Try it (he taps 💡 Help card, the card opens, Next brings him back to his work exactly as he left it; a help card he did not open plays once right after that Try it, so the teaching is never skipped; an activity help card has a "Back to my work" button too).
- **Rules** (the gate refuses a broken flow and names why): `hook` first, `check` last; every learn card once (as `learn` or `help`) and every Try it once, each in its own order; a `help` step sits right before a Try it. Across a unit: `flowmix` (no flow or `classic` in more than 1 lesson in 4), `flowrepeat` (the same shape as the lesson before).
- Write the cards for the order they play in: a Try it that comes before any teaching needs a full "How to do it" (the first Try it shows every line) and a story he can start without the rule.

### 6b. Screen layout: what a boy sees on every screen (HoS 2026-11-29, binding)
HoS: "Every time I look at a page, I'm not going to wonder, what do they want from me here? What am I supposed to be doing?" The player draws every screen the same way (`src/OneBite.html`, "the screen"); the lesson data must feed it well. Samples: `docs/screens/layout-samples/v4-*` and the real screens in the pull request.
- **READ panel** (left on a Chromebook, on top on a phone): the picture, the **story** and the **question**. Put the story in `story:` (or in `q:` when it is 4+ words; a short `q:` such as `368 + 254` stays with the work) and what he must find in `find:` ("How many rolls are left?"). Nothing else goes here. If an activity has nothing to read, the work gets the whole screen.
- **The orange NOW strip** sits on the work and is the ONE instruction on the screen. It is the activity's `say:`. Rules (the gate checks `nowline`): one thing to do, **starts with an action word** (Tap, Put, Write, Build, Drag, Shade, Label ...), 12 words or fewer, **never a question**, uses the story's own words ("Put 163 on *sold*.", not "Pick each step."). It is read aloud by itself for K–3.
- **Help fades (I do, we do, you do):** `how:` is a list of short steps (an array, or sentences). Learn cards and the first Try it show every line; the second Try it shows only the first line; from the third, none. "Show me" opens one more line per tap, and a slip opens one. So: **line 1 must help on its own**; **no line may give the answer** (show the way, not the number).
- **The hand and the orange glow** point at the right piece or place. They show the answer, so they appear only on learn cards (he watches the move) and, in Try it, only as the rescue after two slips. "Show me" opens the next `how:` line, never the answer. Check questions have none.
- **After a slip** the strip turns yellow with the kit's reason. Write slips (`msg`, the kit's feedback) as: what he did, why it is not right, using the story's words. One or two short sentences.
- **One highlight color:** orange = "your move" (the strip, the piece, the place). In text, mark key words with `*key word*` (bold), at most 1–3 per screen.
- **Text size:** never write a label or tag a boy must read in tiny print; the player sets the sizes. Keep sentences 10 words or fewer.
- **Do not** repeat the instruction in a second place (a question in `q:` that says the same as `say:`, a step list in the story). One instruction, one place.

- **nowline** (screen layout, 6b): every activity's `say:` starts with an action word and is not a question.

### 7. Process
1. Plan the unit in `plans/<row>.md`, and have a fresh reviewer check the plan.
2. Build 3–5 lessons per pull request, in your unit's own file `src/U_<row>.html` (template `UNIT-FILE-TEMPLATE.html`; never a shared data file or pack).
3. A fresh reviewer scores 11 points (PROMPTS.md): no wrong answer, nothing below 3 (CLAUDE.md ship rule, HoS 2026-11-29). 3s are listed in the PR, not held.
4. Look as a boy at both sizes, plus the side-by-side test.
5. Ship.

Rows are on `BOARD.md`, seats on `ROLES.md`, new activity kinds on `KIT-WISHLIST.md`.

## Round 1 (2026-11-27)

## What was wrong (audit, `AUDIT.md`)
A live lesson takes 39–48 taps. About 4 in 10 are "Next" taps that only show more words (Watch Me alone: 8 "Next step" taps of text). Many "your turn" screens are the same match or sort with new numbers. A boy can click through by pattern.

## The new lesson: 5 parts, every tap makes him think
| Dot | Boy sees | What happens | Rule |
|---|---|---|---|
| 1 | **🤔 THINK** | **The hook.** A picture, puzzle, mystery, "what's wrong here?", guess, odd one out, riddle, challenge, story moment... He taps a guess. No right or wrong yet: "Let's find out!" | A different hook kind from the lesson before it. Never the same three kinds over and over. |
| 2 | **💡 LEARN** | **Learn by doing.** 2–5 short cards that build on the screen as he goes. Each card has one or two short sentences with the **key words highlighted**, and a picture he works with (blocks, number line, map, timeline, sentence parts...). Most cards ask him to DO the step (drag, build, tap), and the next card appears by itself when he gets it. One card is **Who's right?**: two boys, two answers, he picks who is right and sees why. | At least half the cards are hands-on. No card is just text. |
| 3 | **🎮 TRY IT** | **3–5 deep activities**, all different kinds, mixed among: build it, fix the mistake, sort, put in order, find the proof, map, word parts, hop the number line, explain why... | 3+ kinds, no kind twice in a row, one is built on a likely mistake. |
| 4 | **⭐ SHOW ME** | 3 check questions, one try each. Mastery is earned here (unchanged). | Unchanged. |
| 5 | **🌟 DONE** | The hook comes back: "Remember the puzzle? The answer was **83**!" plus what he learned and the next level. | Pays off the hook. |

About **20–25 taps** a lesson instead of 40+, and almost every one is a thinking tap.

**No tap-tap counting (coordinator, HoS 2026-11-27 "fix what's happening").** One answer should not take a row of the same tap. For Grade 2 and up, a number-line hop uses `land:true`: the boy taps the number where the frog lands (the hops then draw themselves and he can count them), not "Hop" seven times. Keep one-hop-at-a-time only where counting each hop *is* the skill (K–1, first counting-on). Number lines for tap-to-land: 12 marks or fewer, so phone targets stay big enough.

## Text that pops
- Write `*word*` around the words that matter. They show highlighted (the kit's `TLK.key` look: bold, a warm marker behind the word). 1–3 per card; never a whole sentence.
- Sentences of **10 words or fewer**. Everyday words. One idea per card.
- Big, roomy type; short lines; the picture beside the words on a Chromebook, under them on a phone. No walls of text.
- Read aloud: 🔊 on every screen; K–2 hear it by itself. Asterisks are never read out.

## Hook kinds (`hook.kind`)
`puzzle` · `mystery` · `whatswrong` · `guess` (estimate) · `oddone` · `riddle` · `notice` (what do you notice?) · `predict` · `challenge` · `story` · `wouldyou` (which would you pick?) · `fact` (did you know?) · `compare` (which is bigger/longer/older?) · `secret` (crack the code)
The test fails when two lessons in a row in the same set (same subject and level, in lesson order) use the same hook kind, or when one kind is more than a third of a set's hooks (set of 4 or more).

## Lesson data (in `ONE_BITE[id]`, the same files as now)
```js
B['MATH.OPS.L03.01'] = { band:'B23', pic:'🧱',
  today:'Add tens first, then ones',              // the one-line goal (Done screen, staff preview)
  hook:{ kind:'guess', pic:'🧱',
    t:'Yossi has *38* stickers. Zeidy gives him *45* more.',
    q:'About how many now?', o:['about 70','about 80','about 90'],
    pay:'It was *83*! Tens first made it quick.' },
  learn:[
    { t:'Every number has *tens* and *ones*.', act:{ type:'blocks', n:38, say:'Build 38.', how:'3 tens, then 8 ones.' } },
    { t:'Add the *tens* first: 30 + 40.', act:{ type:'hop', start:38, add:40, unit:10, say:'Hop 4 tens.', how:'Each hop is 10.' } },
    { t:'Then the *ones*: 8 + 5 = 13.', m:{ type:'blocks', tens:1, ones:3 } },
    { who:{ q:'38 + 45 = ?', o:[['Moshe','73'],['Eli','83']], a:1, why:'Moshe forgot the *ten* inside 13.' } } ],
  play:[ /* 3-5 activities from the Activity Kit (src/OneBiteKit.html, src/CoreKitActs.html), each with say, how, and mis:true on the mistake one */ ],
  done:'You add 2-digit numbers: *tens first*, then ones.' };
```
- `learn` cards: `{t, m}` (a picture model: tenframe, line, blocks, fbar, tiles, emoji, kpic, scene, chant, move), `{t, act}` (any kit activity, played guided with "How to do it" showing), or `{who:{q, o:[[name, answer],[name, answer]], a, why}}`.
- K–3 (K1, B23): one card is a song or a move (`m:{type:'chant'}` or `m:{type:'move'}`).
- Grades 4–5 (E45): 2+ activities with "tap the reason" (`why:{...}`).
- Grades 6–8 (M68): one card is teach-it-back ("Tell your chavrusa the 3 steps").
- Lessons still in the old shape keep playing the old way until they are redone.
- **Quiet mode (HoS 2026-12-01, issue #469):** a solemn lesson adds `quiet:true` (now: the Holocaust lessons `SS.JHIST.L08.04` and `SS.JHIST.L09.01`, the Crusades `SS.HIST.L08.01`). It plays with no coins, streak banners, confetti, FIRST TRY!, sky shows or music; the green check and the right sound stay, and the server still pays. A rebuild of such a lesson keeps `quiet:true` (`tests/lib/quietmode.js` fails without it).
- **Solemn (HoS 2026-12-01: "The Holocaust lesson should move everything off the screen and should go into like a darker mode, and a quiet mode"):** `solemn:true` (now the Holocaust lessons `SS.JHIST.L08.04` and `SS.JHIST.L09.01`; the Crusades lesson stays quiet only) is quiet mode plus a calm dark look for the whole lesson and its Done screen, and no money on the screen at all (no money meter, no "YOU EARNED" box; the server still pays). The dark look is made by the player (`solemnPaint` in `src/OneBite.html`, the kit's `body.tlk-dark` hook), so a lesson needs no colors of its own. A rebuild keeps `solemn:true` (`tests/lib/quietmode.js` fails without it).

## The new quality gate (`tests/lib/obquality.js`)
For a new-shape lesson (has `hook`, `learn`, `play`), the build fails unless:
- **hook**: a kind from the list, a short line (`t`, 12 words or fewer per sentence), a question with 2–4 guesses, and a `pay` line.
- **learn**: 2–5 cards; at least half hands-on (`act` or `who`); every card has a key word (`*word*`); every sentence 10 words or fewer; exactly one `who` card.
- **play**: 3–5 activities, 3+ kinds, no kind twice in a row, one mistake activity (`mis:true` or a mistake bin) in the first 3, no digit-typing tiles, every activity has a `say` of 12 words or fewer and a `how`.
- **band**: song or move (K1, B23; Round 1 shape only: Round 2 lessons need none, master prompt 4.3 A8) · 2+ "tap the reason" (E45) · teach-it-back (M68).
- **hook variety** (see above). **No word "bite".**
- Old-shape lessons are checked by the old rules; `tests/quality-baseline.json` can still only shrink.

## Rollout
`BOARD.md` lists every job and its lessons. One account takes one row at a time, redoes its lessons in the new shape, has a fresh reviewer score them (9 points, all 4–5), looks at them as a boy, and ships one pull request per set.
