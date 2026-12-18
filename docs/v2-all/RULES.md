# THE 2.0 RULES: one page (HoS 2026-12-16: "Definitely do that right away")

Every 2.0 builder follows this page. Where an older document (LESSON-STAGE.md, STANDARD.md, the master prompts, a builder prompt) says something different for 2.0, **this page wins**. Those documents still explain *how* (the stage, the research, the review format); this page says *what must be true*.

There are two kinds of rules:
- **NEVER BEND:** always true, no exceptions, no one can excuse them.
- **AIM FOR:** the target for every lesson. A lesson may fall short only with a written reason that the independent reviewer accepts. The HoS sees every exception on the Core Program page.

## NEVER BEND
1. **Every answer is right.** Each question has exactly one right answer, and its "why" is true. Wrong rhymes, two answers that fit one blank, or a false rule in an explanation are never allowed.
2. **The picture and family rules.**
   - Boys and men only. Life is modest, normal and frum. Food is kosher.
   - No other religions' symbols. Never write the Divine Name.
   - No text inside pictures. Real maps and historical documents are the one exception.
   - Pictures come only from `art/`, never drawn in code. Each is catalogued.
   - A picture that breaks a rule goes to the lesson's creator first (`docs/HANDOFF-PICS.md`, "Exceptions").
3. **The teaching order.** Every lesson has all of these, in this order:
   1. Its "I can ..." skill, naming the lesson it builds on.
   2. A review of an earlier lesson.
   3. Teach (I do).
   4. Together (we do), with a "Who's right?".
   5. Practice (you do), from easy to hard.
   6. Mixed review.
   7. The check.
4. **Every mistake teaches.** A wrong answer says why in kid words, then gives a fresh question. It never says only "try again".
5. **The check is honest.**
   - It gives no hints and no right or wrong while he answers.
   - He passes with all but one right.
   - A fail shows what slipped and gives a new set.
6. **Money comes only from the server's rules.** It pays only for a first-try right answer in learning and practice. There is never money on staff screens.
7. **Every tap makes him think.**
   - No busy work.
   - No question he can answer by looks alone.
   - No task repeated just to fill a count.
8. **Plain words.** Every line is read aloud as the weakest reader in the grade would read it, then fixed. Instructions are 8 words or fewer in Grades K-3.
9. **An independent review before anything is called done.** Someone who did not build it does it, in the same batch, never "later":
   - checks every answer;
   - scores the teaching, the words and the appeal;
   - accepts or rejects any AIM FOR exceptions.

   A lesson is not done until it passes with no score below 3. When lessons share a lesson maker (like the spelling unit maker), the maker is reviewed once, and each unit's data and screens are reviewed per batch of up to 5.
10. **No real student names or data** anywhere.
11. **He can read every word he must read (HoS 2026-12-16: "how can we expect the child to read the word middle ... if we didn't teach those skills yet").** In reading and spelling lessons, every word a boy must read (the opening, stories, sentences, choices, the note to fix) uses only spelling patterns already taught by that unit, or a heart word already taught. Example: Level 2, Unit 1 may not use *middle* (Unit 28), *listen* (silent t), *fixed* or *played* (-ed endings are never taught at Level 2), *day* or *play* (Unit 11), *book* (Unit 23). Directions are read aloud by the voice and still use the easiest words. Check: `python3 docs/v2-all/program/decodable.py` (Level 2 Word Study today; every word it flags is swapped or accepted by the reviewer). In math, grammar and reading lessons, words stay within the level's reading, and every story at Levels K-2 is read aloud.
12. **No guessing (HoS 2026-12-16: "can a kid just tap one, and then if it's wrong, taps the other one ... How do we know that he knows it?").** A question that counts never has only 2 choices. Use at least 3 choices, or "tap every word with ..." from 5-6 cards with 2-3 right, or "how many ... can you find?", or he builds, spells or types the answer. Two choices only in "Who's right?", where he must also tap the reason.
13. **The simple a and g (HoS 2026-12-16: "the basic circle A with the line, circle G with the line").** Every screen a boy reads uses a font with the round "a" and "g" (the shared stage uses Andika: `v2/app/lib/fonts/`). Never the curly printed a and g in lessons or games. Matching the two kinds of a and g may be taught once, as its own exercise.

14. **His eye goes to the point (HoS 2026-12-16: "you're not drawing the reader's attention to the right parts ... you have to read it 3 or 4 times to even know what's being highlighted").** Every screen has one point, and it is the biggest, clearest thing on it:
   - **Examples first, big.** What he must look at (the two sentences, the two numbers, the word) is the largest text on the screen, with the key word marked.
   - **Things to compare sit side by side**, numbered, each with its own picture when it is a thing you can picture (flour beside a bowl of flour, flower beside a flower). The stage has this layout: `hook.pair` in the Word Study maker, `.hpair` for any lesson.
   - **The teaching point is set apart** in its own box under the examples ("The point"), as one or two whole sentences. It is never one more line in a list of examples.
   - **The title is a short label** (6 words or fewer), smaller in weight than the examples. It is never the first example hiding as a title.
   - **Every sentence starts with a capital letter and ends with a mark.** When a sentence starts with the word being taught, capitalize it ("Few has ew!") or start another way ("The word few has ew.").
   - **Nothing on the screen competes:** no line that repeats another, no line with no job.
   Check: `python3 docs/v2-all/program/focus.py` (writes `docs/v2-all/FOCUS.md`: small first letters, openings to put side by side); the reviewer asks of every screen: "What is the one point, and is it the biggest thing?" Model: Level 4 Word Study Unit 27, the opening.

15. **Games: a mistake is seen, not read (HoS 2026-12-16: "the mistake somehow should be visible, not like a whole written text of why the mistake is wrong").** In every game a wrong answer shows its consequence in the game's world (the wall topples, the bridge falls short, the wagon tips), and what was missing or extra is visible (a glowing outline of the right answer). Short and plain, never funny and never a show (rule 20), never frightening or hurt. At most one short line of words after it. And every piece he handles shows at a glance what it is (its own shape, colour and value written on it).
16. **Games are a great game, not a quiz with pictures (HoS 2026-12-17: "another level of exciting ... the graphics, movement and story, action and suspense, all the ingredients of a great game").** Every 2.0 game scores 4 or more on each of the 10 ingredients in `docs/v2-all/GREAT-GAMES.md`: story and goal, suspense and a big finale, movement everywhere, painted graphics, instant feel, mistakes that cost (rule 20), something new every few levels, progress he keeps, sound and music, and the skill as the action. A game below 4 on any one is not done.

17. **Game art is real pictures, never drawn in code (HoS 2026-12-17).** Every character, person, animal, building, vehicle, prop, background, texture and title picture in a game is a real picture. Take it from the first place that has one that truly fits:
   1. **Our art library** (`art/CATALOG.md`). HoS: "We have a lot of pictures. It could be that the pictures are available much easier already in our gallery."
   2. **Pixabay** (key and steps: `docs/v2-all/program/PIXABAY-PROMPT.md`). Put the picture in `art/` with its source, licence and catalog row.
   3. **Canva, made in the session** (only a session whose account has the Canva connector; test results in `docs/art-orders/CANVA-TEST.md`). Fast (1-2 minutes) and good for backgrounds, scenes, textures and one-off props. Not for the main cast or game figures: it changed the drawing style and dropped a kippah in 2 of 3 test pictures. Check every kippah and tzitzis. Export as PNG at full size. Cut out the background if needed. Catalog row with Canva as its source.
   4. **An order from the HoS's image account** by email, as one numbered kit per game (`docs/art-orders/`). HoS: "obviously much more accurate for what's needed each time, but it takes a little bit longer."

   Use 4 for the main cast and anything the game's story depends on, so the cast looks the same everywhere (art rule f). Every picture is checked against the picture rules (boys and men only, modest, kosher, no words in pictures, no other religions' symbols) before it goes in.

   Code may draw only:
   - movement, light, particles, glows and outlines;
   - the numbers, letters and words he reads;
   - buttons from the kit;
   - 3D shapes covered by real-picture textures.

   Never people or things built from circles, boxes or default 3D shapes. A code-drawn stand-in is allowed only while its picture is being found or is on order: it is listed under "Stand-ins" in the game's HANDOFF with where its picture comes from, and a game with a stand-in is not done.

18. **Math is traditional math (Mrs. Khaver 2026-12-17: "we do not allow any liberal or common core themes, only traditional mathematics lessons please").**
   - **He learns the standard method and practices it until it is quick:**
     - column addition and subtraction with carrying and borrowing;
     - the multiplication algorithm in rows;
     - long division;
     - fractions by the common denominator.
   - **The basic facts are memorized** (her fact order, `khaver-core/sources/math-her-books.md`).
   - **A helper method is only a short bridge to the standard method:** a model, make a ten, double plus one, or a split picture. It is the one her books use, it is shown once, and it is never the method he is checked on. Never the "area model", partial products, a tape diagram or a number bond as the method he must use, and never several methods he must show for one problem.
   - **No "explain your thinking" writing and no "is there another way?" tasks.** The why is taught by the teacher on the teach screens.
   - **Word problems are plain, real, frum family life** (shopping, the shul, a simcha, building, travel). No social, political or "theme" content of any kind.
   - **When unsure, do it the way her books and the Harcourt and Glencoe practice books she sent do it.**

19. **Choices float; they are not buttons (HoS 2026-12-18: "I like the floating icon type symbol things that we have in the rooms of Royal Road ... very clean and very fun to use. They float and they're not buttons ... a better alternative to buttons ... wherever we can put them").** Wherever a boy picks where to go or what to open (places, rooms, games, levels, books, prizes, a game's menu), the choices are floating picture icons on the Royal Road room ring (`v2/app/royal/ring.js`: icons only, a slow ring, the front one grows and its name shows below it, tap or swipe), never a row of buttons. Reuse that ring; never build a second one.
   - **How they move:** a slow gentle float and turn, the same in every place. Never a loop that grows and shrinks or pops in and out (the HoS found that "weird" in Kriyah Kingdom on 2026-12-18). With reduce motion: still.
   - **The name is under the icon, never on it,** and only for the front one.
   - **What stays a button:** answering inside a lesson or a game (the answer tiles and the one gold "Next"/"Check"), and grown-up and staff screens.
   - Reviewers: a pick of places or items drawn as plain buttons, or an icon that pulses, is "needs work".

20. **A miss costs him something, and is never more fun than a right answer (HoS 2026-12-18: "the games should all have a little bit of consequence to not getting the right answer ... some of the kids like falling off the mountain ... It's funner to watch that kid climb out of the net than it is to do math ... it can't be funner to mess up ... It almost like incentivizes them to actually put the wrong answer in on purpose").** In every game:
   - **A miss costs progress:** he goes back (1-3 steps, planks or squares) and answers those last 1-3 questions again, or loses his streak, or gets another question on the same skill before he moves on. The cost is the same every time and he can see it (the rope pulls him back 3 squares; the last plank he laid comes away).
   - **The miss takes away what he enjoys, for a moment (HoS 2026-12-18: "something that feels like, oh man, that was annoying. I feel like what I enjoyed about this game I don't have for a second").** Each game names the thing a boy loves in it (speed, flow, the run through the door, the rush down the slope) and a miss stops exactly that: in Midbar Dash the wrong door does not open, he bangs into it and stops, gets up and starts again slowly from standing; in Snowline he wipes out, gets up, and pushes off slowly again; on the Sky Bridges the walkers stop and step back. It feels like a small "oh man", not a punishment and not a show.
   - **The miss is short and plain:** at most about 1 second, quieter and smaller than a right answer: no long fall, no bounce in a net, no climb-out show, no funny face or sound, no prize. Then rule 15: he sees what was wrong, and plays on from the step he was sent back to.
   - **The right answer is the show:** the biggest movement, light, sound and progress in the game belong to right answers.
   - **The wrong-on-purpose test:** play 10 wrong answers in a row, then 10 right. The wrong run must be slower, duller and further from the goal. A game that fails it is not done, whatever its other scores.
   - Never shaming, never "game over" for a miss, never a lost prize he already earned.

## AIM FOR (a shortfall needs a written reason the reviewer accepts)
| Target | Number |
|---|---|
| Review of an earlier lesson | 2-3 questions |
| Teach (I do) | 3 or more screens, with a real model and worked examples |
| Together (we do) | 4 or more questions, hints shrinking |
| Practice | 12 or more questions in 3 levels (Kindergarten 8, Grades 6-8 15) |
| One big hands-on moment | 5 or more steps, where a wrong move shows its real result. Some skills have no natural build; then a harder practice set is better than a made-up one. |
| Mixed review | 4 or more questions |
| Pictures | Every screen has a picture or something he acts on (word tiles, a sound box, a model). Scene art comes from the subject's world kit; one story picture per lesson at least. |
| The look | Like Khan Academy Kids: the middle of the screen is something he acts on, with few big words. It depends on art arriving, so it does not block a lesson that meets everything else. |
| Something that grows | The grower on screen |
| Walk away with | Something he made, and one thing to do at home |
| Length | 15-20 minutes |

**How an exception works.**
1. The builder adds a line to `docs/v2-all/program/exceptions.json`:
   `{"g3-math/div2": {"big hands-on moment": {"why": "...", "accepted": false}}}`
2. The independent reviewer sets `"accepted": true` (or false, with a short reason) in the same batch.
3. The rules check (`audit.py`) then counts that target as met. The Core Program page shows "exception: <why>".

A NEVER BEND rule has no exceptions. The checker never accepts one, even if someone writes one.

## How it is checked
- **Automatically:** `audit.py` (LAUNCH-PROMPT.md 4b). It plays each lesson and shows MEETS THE RULES or FAILS on the Core Program page. A part that is missing entirely breaks NEVER BEND 3. A part that is there but below its number misses an AIM FOR target.
- **By the reviewer:** rules 1, 2, 7, 8, 11, 12 and 14 (games: 15, 16 the scorecard, 17 real pictures; math: 18 traditional math; every pick of places or items: 19 floating icons; every miss in a game: 20 a miss costs), the appeal, and the exceptions (rule 11 with `decodable.py`'s list in hand).
- **Fix it once:** a problem in many lessons is fixed in the lesson maker or the stage. It is logged in `docs/v2-all/CHANGES.md`, and every lesson using it is checked again.
