# G4-SCI.SKY: Grade 4 science, sun, planets, moon and tides (SCI.SKY.L05.01-.04), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving. Constant variety."
**The one-line check:** a Grade 4 boy SORTS the sun from the moon and EXPLAINS why the sun looks biggest, BUILDS the planets in order and CHARTS inner and outer planets, PUTS real moon photos in order and SOLVES the moon-weight bar model, and CHAINS the moon's pull to the high tide that took Mendel's sandcastle.

## Read this first
- **Rows:** the board's 4 lessons, in id order. Round 1 versions in `src/CoreDataS1.html` stay and are replaced at load from `src/U_G4_SCI_SKY.html`.
- **Books:** `texts/S/S.SKY4.01-03`; photos from the shared library (sun-nasa, sun-and-planets-in-a-row, jupiter, thin-crescent-moon-blue-sky, half-moon, full-moon, bootprint-on-the-moon, earth-and-moon-in-space).
- **Check questions:** each skill's own bank (3 per lesson, fixed). All fair; each now has a "How to do it" box.
- **Band E45:** "tap the reason" on 2+ Try it screens per lesson.

## The plan
| | **.01** The sun | **.02** The planets | **.03** The moon | **.04** Tides |
|---|---|---|---|---|
| **Style / setting** | `discover` · Yehuda and Zeidy, the sky | `mission` · a science-fair model of the planets | `story` · Avrumi watches the moon from Rosh Chodesh | `build` · Mendel's sandcastle |
| **Hook** | `compare`, 3 buttons (is the sun the biggest star?) | `puzzle`, no buttons | `notice`, 3 buttons | `mystery`, no buttons |
| **Learn** | read · sort: own light or bounced (photo) · organizer chain: closest to farthest · Who's right | read · tiles: the inner planets (photo) · cloze: the giants (photo) | read · sequence: real moon photos · Who's right · cloze: no air, no water (photo) | tiles: he builds the two bulges and the moon · proof: two bulges · timeline: a beach's day |
| **Try it** | findall (why) · write: why the small moon looks as big as the sun · proof: 109 Earths (why) | organizer: inner and outer (why) · write: why the moon is not a planet · findall (why) | barmodel: potatoes on the moon (why) · organizer: new moon and full moon (why) · sort: Earth or moon (why) · write: the boot print | write: the sandcastle · organizer chain: moon to high tide (why) · findall (why) |
| **Real making** | organizer, write | organizer, write | barmodel, organizer, write | timeline, write, organizer |
| **Judging** | one Who's right | none | one Who's right | none |

- One order strip in the unit (the .03 photo sequence). No activity kind twice inside a lesson. A different first Try it kind in every lesson.

## Every text, written out (generated from the lesson data)
### SCI.SKY.L05.01 (`discover`)
- today: "Why the sun is a star, and looks so big"
- hook (`compare`, pic ⭐): t "At night, stars look like tiny dots. By day, the sun looks huge." q "Is the sun bigger than every star?" o Yes, it is the biggest / No, some stars are bigger / They are all the same size. pay "Some stars are far *bigger*! So why does our sun look so big?"
- learn 1: t "First, *read* about our star, the *sun*." act `read` {text:S.SKY4.01}. say "Open the book. Read about our star, the sun." how "Read every page.,Tap a blue word to see what it means."
- learn 2: t "A *star* makes its *own light*. The moon only bounces sunlight." m photo "{type:photo,id:sun-nasa,cap:The sun, photographed from space}" act `sort` q "Things Yehuda sees in the sky." {bins:[Makes its own light, Sunlight bounces off it], cards:[[☀️ the sun, 0], [🌕 the moon, 1], [✨ a far star, 0], [🪐 a planet, 1]]}. say "Sort each one: its own light, or bounced sunlight." how "Does it shine by itself?"
- learn 3: t "*Near* things look *big*. Line them up, closest first." act `organizer` q "Yehuda lines up the moon, the sun and the stars." {shape:chain, slots:[Closest to us, Farther, Farthest], join:farther, cards:[🌕 the moon, ☀️ the sun, ✨ the other stars]}. say "Build the line, closest to us first." how "Which one goes around the Earth?,Which ones look like tiny dots?"
- learn 4: Who's right: q "Why does the sun look so *big*?" Shmuel: It is the biggest star · Dovi: It is the closest star (right: Dovi). why "Some stars are *bigger*. The sun is just *closer*."
- Try 1: `findall` q "Yehuda’s list of bright things." {grid:[☀️ the sun, 🌕 the moon, ✨ a far star, 🪐 Jupiter, 🔥 a campfire, 🪞 a mirror], find:[☀️ the sun, ✨ a far star, 🔥 a campfire], findSay:thing that makes its own light, why:{q:Why does a campfire belong with the sun?, o:[It makes its own light, It is orange, It is in the sky], a:It makes its own light}}. say "Tap everything that makes its own light." how "Does it shine by itself?,Or does light bounce off it?"
- Try 2: `write` q "The moon is far smaller than the sun. Yet in the sky they look about the same size." {sentence:true, caps:true, min:5, max:18, keys:[{w:[moon], neg:false, tip:Tell about the moon.}, {w:[closer, close, near, nearer, closest], neg:false, tip:Think of the line you built. Which is nearer to us?}], model:The moon looks as big because it is much closer to us.}. say "Write why the small moon looks as big as the sun." how "Think of the line you built.,What makes things look big?"
- Try 3: `proof` q "How many Earths could line up across the sun?" {text:S.SKY4.01, proof:109 Earths could line up side by side across its face, look:how big the sun is, why:{q:So why does the huge sun look only as big as the moon?, o:[It is much farther away than the moon, It is shrinking, Clouds hide most of it], a:It is much farther away than the moon}}. say "Open the book. Find the sentence that proves it." how "Look for the part about how big the sun is."
- done: "The sun is a *star*. It looks biggest because it is *closest*."

### SCI.SKY.L05.02 (`mission`)
- today: "Meet the eight planets, in order from the sun"
- hook (`puzzle`, pic 🪐): t "Mr. Halpern writes: My Very Excited Mother Just Served Us Noodles." q "What could each first letter stand for?" (no buttons). pay "A *planet*! M is Mercury, V is Venus. They go in order from the *sun*."
- learn 1: t "Take the *tour*. Read about the *eight* planets." act `read` {text:S.SKY4.02}. say "Open the book. Take the tour of the planets." how "Read every page.,Tap a blue word to see what it means."
- learn 2: t "*M, V, E, M*: four small, rocky planets come first." m photo "{type:photo,id:sun-and-planets-in-a-row,cap:The sun and its planets in a row}" act `tiles` q "Yehuda paints the first four balls for the model." {w:[Mercury, Venus, Earth, Mars], extra:[Moon, Sun]}. say "Build the four inner planets, in order from the sun." how "Say the planet sentence.,The sun and the moon are not planets."
- learn 3: t "Then come four *giants*: *Jupiter* is the biggest." m photo "{type:photo,id:jupiter,cap:Jupiter, with its stripes and red spot}" act `cloze` t "Jupiter, Saturn, Uranus and Neptune are giants made mostly of ___." {o:[gas, rock, metal], a:gas}. say "Pick what the four giants are made of." how "Reread the part about the giants."
- Try 1: `organizer` q "Avrumi’s chart." {shape:compare, cols:[Inner planets, Outer planets], rows:[Size, Made of], cards:[small, giant, rock, mostly gas], extra:[Mercury is the hottest], tell:{Mercury is the hottest:Not true! Venus is the hottest. Its thick clouds trap heat.}, why:{q:Why is Neptune so cold?, o:[It is the farthest from the sun, It has no clouds, It is the smallest planet], a:It is the farthest from the sun}}. say "Put each card under the inner or the outer planets." how "Are the first four big or small?,What are the giants made of?"
- Try 2: `write` q "Ari wants a moon ball in the row of planets." {sentence:true, caps:true, min:5, max:18, keys:[{w:[Earth, earth, planet], neg:false, tip:Tell what the moon goes around.}, {w:[sun], neg:false, tip:Tell what planets go around.}], model:The moon goes around the Earth,  but planets go around the sun.}. say "Write why the moon is not a planet." how "What does the moon circle?,What do planets circle?"
- Try 3: `findall` q "Planet name cards." {grid:[Jupiter, Mercury, Saturn, Venus, Uranus, Earth, Neptune, Mars], find:[Jupiter, Saturn, Uranus, Neptune], findSay:giant planet, why:{q:Why is Jupiter called a giant?, o:[It is huge and made of gas, It is the hottest planet, It is the closest planet], a:It is huge and made of gas}}. say "Tap every giant planet." how "Which ones are huge balls of gas?"
- done: "Four small rocky planets, then four *giants*: *eight* in all."

### SCI.SKY.L05.03 (`story`)
- today: "What the moon is like, and why its shape changes"
- hook (`notice`, pic 🌒): t "On Rosh Chodesh the moon is a thin curve. Two weeks later it is round." q "Did the moon change its shape?" o Yes, it grows bigger / No, we see more of its lit half / Clouds cover part of it. pay "It is always a ball. The sun lights *half* of it. We see more or less of that *lit half*."
- learn 1: t "Read about the *moon* and its *pull*." act `read` {text:S.SKY4.03}. say "Open the book. Read about the moon." how "Read every page.,Tap a blue word to see what it means."
- learn 2: t "Avrumi’s month: the *lit part* grows night by night." act `sequence` {steps:[{pic:thin-crescent-moon-blue-sky, cap:A thin curve, why:Right after Rosh Chodesh,  we see only a sliver.}, {pic:half-moon, cap:Half a circle, why:About a week later,  half a circle shows.}, {pic:full-moon, cap:A round full moon, why:Mid-month,  the whole lit half faces us.}], words:[Rosh Chodesh week, A week later, Mid-month]}. say "Put Avrumi’s moon pictures in order." how "Which shows the least light?,Which shows the most?"
- learn 3: Who's right: q "Why is the moon a thin *curve* tonight?" Chaim: The Earth’s shadow covers it · Mendy: We see a sliver of its lit half (right: Mendy). why "Phases are not a *shadow*. We see part of the *lit half*."
- learn 4: t "Up close, the moon has *no air* and *no water*." m photo "{type:photo,id:bootprint-on-the-moon,cap:A boot print on the moon, from 1969}" act `cloze` t "With no air or water, the moon has no ___." {o:[weather, rocks, dust], a:weather}. say "Pick what the moon cannot have." how "Look at the photo. Is it rocky and dusty?,Think of weather on Earth."
- Try 1: `barmodel` {story:A sack of potatoes weighs 24 pounds on Earth. That is 6 times what it weighs on the moon. How much does it weigh on the moon?, shape:times, vals:{big:24, times:6}, ask:small, unit:pounds, names:{big:Earth, small:Moon}, why:{q:Why do things weigh less on the moon?, o:[Its pull,  gravity,  is much weaker, It has no air, It is very cold], a:Its pull,  gravity,  is much weaker}}. say "Build the bar model. Find the weight on the moon." how "The Earth bar is 6 moon bars long.,Share 24 into 6 equal parts."
- Try 2: `organizer` q "Avrumi’s chart: the moon at the start and the middle of the month." {shape:compare, cols:[New moon, Full moon], rows:[Where the moon is, What we see], cards:[between the sun and the Earth, on the far side of the Earth, only its dark half, its whole lit half], extra:[inside the Earth’s shadow], tell:{inside the Earth’s shadow:Phases are not a shadow. Think of which half faces us.}, why:{q:About how long from new moon to full moon?, o:[About two weeks, About two days, About two months], a:About two weeks}}. say "Put each card under new moon or full moon." how "The sun always lights the half facing it.,Where must the moon be for that half to face us?"
- Try 3: `sort` q "Footprints and craters: on Earth, or on the moon?" {bins:[On Earth, On the moon], cards:[[wind blows footprints away, 0], [rain fills holes with mud, 0], [footprints stay for many years, 1], [craters stay sharp for ages, 1]], why:{q:Which would last longest on the moon?, o:[A footprint, A puddle, A cloud], a:A footprint}}. say "Sort each card: on Earth, or on the moon." how "Is there wind or rain there?"
- Try 4: `write` q "The boot print in the photo is from 1969. It is still there." {sentence:true, caps:true, min:5, max:18, keys:[{w:[air, wind, rain, weather, water], neg:false, tip:Tell what the moon has none of.}], model:The moon has no air,  so no wind or rain wipes it away.}. say "Write why the boot print is still there." how "What wipes footprints away on Earth?"
- done: "The sun lights *half* the moon. With *no air*, its prints and craters stay."

### SCI.SKY.L05.04 (`build`)
- today: "Learn how the moon pulls the oceans up and down"
- hook (`mystery`, pic 🏖️): t "At noon, the water was far away. Mendel built a sandcastle on the dry sand." q "By supper, the castle was gone. What happened?" (no buttons). pay "Something brought the water back. Today you find out what."
- learn 1: t "The moon’s *gravity* makes *two* bulges. The *sun* pulls a little too." act `tiles` q "One bulge faces the moon. One bulge is on the far side." {w:[🌊, 🌍, 🌊, 🌕], extra:[🚢, 💨]}. say "Build the picture of the two bulges and the moon." how "One bulge sits between the Earth and the moon.,The other is on the far side of the Earth."
- learn 2: t "Find the *proof*: how many bulges are there?" act `proof` q "Why do most beaches get two high tides a day?" {text:S.SKY4.03, proof:Because there are two bulges, look:how many bulges there are}. say "Open the book. Find the sentence that proves it." how "Look for the part about the tides."
- learn 3: t "Follow one *beach* for a day. Order its *tides*." act `timeline` {start:Morning: high tide, end:The next morning: high tide, cards:[about 6 hours later, about 12 hours later, about 18 hours later], events:[[🏖️ low tide: the beach turns out of the near bulge, 0, The day starts in the near bulge. Then the beach turns out of it.], [🌊 high tide: inside the far bulge, 1, Halfway through the day,  the far bulge comes.], [🏖️ low tide: the beach turns out of the far bulge, 2, After the far bulge,  the beach turns out of it.]]}. say "Put each tide on its time." how "The Earth spins once a day.,A beach passes through each bulge."
- Try 1: `write` q "Mendel’s sandcastle was dry at noon and gone by supper." {sentence:true, caps:true, min:6, max:20, keys:[{w:[tide, tides, high tide], neg:false, tip:Name what came up the beach.}, {w:[moon, gravity, bulge, pull, pulls], neg:false, tip:Tell what makes it come.}], model:High tide came in,  because the moon’s gravity pulls the ocean.}. say "Write what happened to the sandcastle, and why." how "What came up the beach?,What pulls the water?"
- Try 2: `organizer` q "Why the beach changes." {shape:chain, slots:[First, Then, So], join:so, cards:[The moon pulls the ocean., The water bulges toward the moon., The beach under the bulge gets high tide.], extra:[Wind makes big waves.], tell:{Wind makes big waves.:Waves are not tides. Tides come from the moon’s pull.}, why:{q:Why does the bulge on the far side matter?, o:[It gives the beach a second high tide, It makes big waves, It stops the tide], a:It gives the beach a second high tide}}. say "Build the chain from the moon to high tide." how "Start with the pull."
- Try 3: `findall` q "Mendel’s list. Which ones make the tides?" {grid:[🌕 the moon’s gravity, ☀️ the sun’s gravity, 💨 strong winds, 🚢 big ships, 🌧️ heavy rain, 🐟 big fish], find:[🌕 the moon’s gravity, ☀️ the sun’s gravity], findSay:thing that makes tides, why:{q:Which one does NOT make tides?, o:[Strong winds, The moon, The sun], a:Strong winds}}. say "Tap everything that makes the tides." how "Tides come from a pull, gravity.,Wind makes waves, not tides."
- done: "The moon’s *gravity* makes two bulges: *two high tides* a day!"

## Variety check
| | .01 | .02 | .03 | .04 |
|---|---|---|---|---|
| style | discover | mission | story | build |
| hook / buttons | compare / 3 | puzzle / none | notice / 3 | mystery / none |
| first Try it | findall | organizer | barmodel | write |
| Try it order | findall write proof | organizer write findall | barmodel organizer sort write | write organizer findall |

## Which check question each part teaches
- **.01** 109 Earths: Try 3 (proved from the book); closest to farthest: learn 3; the sun is a star: learn 2, Try 1.
- **.02** the first four in order: learn 2; how many planets: learn 2-3 (four and four), Try 1; the largest: learn 3, Try 3.
- **.03** flour on the moon (one sixth): Try 1 (bar model); craters stay sharp: Try 3 (sort); what the moon does not have: learn 4.
- **.04** two high tides: learn 1-3; what causes tides: Try 3; a beach's tides in order: learn 3.
- Check help boxes: the shared ones in `packs/HowToDo.html` and `HowToDo2.html` ("Think It Through!" style, keyed "question || picture"). They load after the unit file, so the unit does not override them.

## Visual support
`docs/visual-plans/SCI.SKY.L05.md`.

## Reviews
Fresh reviewers only (none wrote the lessons). Lesson review: 3 rounds (the cap). Bored-boy test: 1 fresh agent (these four plus Grade 4 fractions and Jewish history).

| Round | .01 | .02 | .03 | .04 | What was fixed |
|---|---|---|---|---|---|
| 1 | lowest 3 | lowest 3 | lowest 3 | lowest 1 | "the moon pulls the oceans most" (wrong: the sun's pull is stronger; the moon makes most of the tides); a bulge model; "gas" as the book says; no air and no water; no printed orders; new numbers; order strips cut to one in the unit |
| 2 | lowest 3 | lowest 3 | lowest 3 | lowest 2 | 109 Earths practised; a phase screen in .03; he builds the bulges himself; no printed timeline order; fewer write endings |
| 3 | lowest 3 | lowest 3 | lowest 3 | lowest 2 | two low tides that could swap (now "turns out of the near / far bulge"); a tiles instruction that read out the answer; the sun tile marked wrong after "the sun pulls too"; two judging screens in .03 (now a new moon / full moon chart); repeated answers; "Betelgeuse" gone; 109 proved from the book; a first Try it kind of its own per lesson; .04 is a build, not a case solved early |

Round 3 scores, before its fixes (points 1-11, then Fun): .01 4 3 3 3 4 3 4 3 4 3 3 · 3; .02 4 3 3 3 4 4 5 4 3 3 3 · 3; .03 4 4 3 3 4 4 5 4 4 3 3 · 3; .04 4 3 3 2 → fixed 4 4 4 2 → fixed 4 4 3 · 3. No plainly wrong answer key in rounds 2 and 3; every check question taught before it is asked.

Bored-boy test: fixed in the lessons: fewer book screens per lesson; write no longer last in every lesson; new names per screen line; no repeated photo in one lesson where avoidable. Player-wide (not lesson data): the same hook card and LEVEL CLEAR screen, A/B/C check cards, streak and "+$" banners; the dollar counter shows $0.00 for the test boy.
