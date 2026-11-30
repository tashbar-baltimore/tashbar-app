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
| **Style / setting** | `discover` · Yehuda and Zeidy, the stars at night | `mission` · a science-fair model of the planets | `story` · Avrumi watches the moon from Rosh Chodesh | `case` · Mendel's sandcastle |
| **Hook** | `compare`, 3 buttons | `puzzle`, no buttons | `notice`, 3 buttons | `mystery`, no buttons |
| **Learn** | read · organizer: sun / moon chart (photo) · tiles: closest first · Who's right | read · tiles: the inner planets (photo) · cloze: the giants (photo) | read · sequence: real moon photos · Who's right · cloze: no air (photo) | sort: where water piles up (photo) · proof: two bulges · timeline: a beach's day |
| **Try it** | findall (why) · match (why) · proof · write | organizer: inner and outer (why) · write: why the moon is not a planet · findall (why) | barmodel: flour on the moon (why) · sort: Earth or moon (why) · write: the boot print | findall (why) · write: the sandcastle · organizer chain: moon to high tide (why) |
| **Real making** | organizer, write | organizer, write | barmodel, write | timeline, write, organizer |
| **Judging** | one Who's right | none | one Who's right | none |

- Order strips: one in the unit (the .03 photo sequence). No activity kind twice inside a lesson.

## Every text, written out (generated from the lesson data)

### SCI.SKY.L05.01 (`discover`)
- today: "Why the sun is a star, and looks so big"
- hook (`compare`, pic ⭐): t "The star Betelgeuse looks like a tiny dot at night." q "Which is bigger: our sun, or Betelgeuse?" o our sun / Betelgeuse / they are the same. pay "*Betelgeuse* is far bigger! The sun only *looks* biggest. It is the *closest*."
- learn 1: t "First, *read* about our star, the *sun*." act `read` {text:S.SKY4.01}. say "Open the book. Read about our star, the sun." how "Read every page.,Tap a blue word to see what it means."
- learn 2: t "A *star* makes its *own light*. The moon only bounces sunlight." m photo "{type:photo,id:sun-nasa,cap:The sun, photographed from space}" act `organizer` {shape:compare, cols:[The sun, The moon], rows:[Its light, What it is], cards:[makes its own light, sunlight bounces off it, a star, a ball of rock], extra:[a planet], tell:{a planet:Neither one is a planet. Reread what the sun is.}}. say "Put each card under the sun or the moon." how "Which one shines by itself?,Which one is a star?"
- learn 3: t "*Near* things look *big*. Line them up, closest first." act `tiles` q "Yehuda lines up the moon, the sun and the stars." {w:[🌕 the moon, ☀️ the sun, ✨ the other stars], extra:[🪐 the planets]}. say "Build the line, closest to us first." how "Which one goes around the Earth?,Then the sun. The other stars are much farther."
- learn 4: Who's right: q "Why does the sun look so *big*?" Shmuel: It is the biggest star · Dovi: It is the closest star (right: Dovi). why "Some stars are *bigger*. The sun is just *closer*."
- Try 1: `findall` q "Yehuda’s list of bright things." {grid:[☀️ the sun, 🌕 the moon, ✨ a far star, 🪐 Jupiter, 🔥 a campfire, 🪞 a mirror], find:[☀️ the sun, ✨ a far star, 🔥 a campfire], findSay:thing that makes its own light, why:{q:Why is the moon bright at night?, o:[Sunlight bounces off it, It makes its own light, It is very hot], a:Sunlight bounces off it}}. say "Tap everything that makes its own light." how "Does it shine by itself?,Or does light bounce off it?"
- Try 2: `match` q "Numbers from Zeidy’s sun book." {pairs:[[93 million miles, how far away the sun is], [8 minutes, how long sunlight takes to reach us], [109, Earths across the sun]], why:{q:Why does sunlight take 8 minutes to reach us?, o:[The sun is very far away, Sunlight is slow and tired, Clouds slow it down], a:The sun is very far away}}. say "Match each number to what it tells." how "Is it a distance, a time, or a count?"
- Try 3: `proof` q "How much farther away than the sun is the next closest star?" {text:S.SKY4.01, proof:270, 000 times farther, look:how far away the next star is}. say "Open the book. Find the sentence that proves it." how "Look for the part about the next closest star."
- Try 4: `write` q "Avrumi says: "The sun is the biggest star in the sky."" {sentence:true, caps:true, min:5, max:18, keys:[{w:[closest, closer, near, nearest, nearer], neg:false, tip:Tell why it only looks biggest.}], model:The sun only looks biggest because it is the closest star.}. say "Write why the sun only looks like the biggest star." how "Think of the order you built.,What makes things look big?"
- done: "The sun is a *star*. It looks biggest because it is *closest*."

### SCI.SKY.L05.02 (`mission`)
- today: "Meet the eight planets, in order from the sun"
- hook (`puzzle`, pic 🪐): t "Mr. Halpern writes: My Very Excited Mother Just Served Us Noodles." q "What could each first letter stand for?" (no buttons). pay "A *planet*! M is Mercury, V is Venus. They go in order from the *sun*."
- learn 1: t "Take the *tour*. Read about the *eight* planets." act `read` {text:S.SKY4.02}. say "Open the book. Take the tour of the planets." how "Read every page.,Tap a blue word to see what it means."
- learn 2: t "*M, V, E, M*: four small, rocky planets come first." m photo "{type:photo,id:sun-and-planets-in-a-row,cap:The sun and its planets in a row}" act `tiles` q "Yehuda paints the first four balls for the model." {w:[Mercury, Venus, Earth, Mars], extra:[Moon, Sun]}. say "Build the four inner planets, in order from the sun." how "My Very Excited Mother: M, V, E, M.,The sun and the moon are not planets."
- learn 3: t "Then come four *giants*: *Jupiter* is the biggest." m photo "{type:photo,id:jupiter,cap:Jupiter, with its stripes and red spot}" act `cloze` t "Jupiter, Saturn, Uranus and Neptune are giant balls of ___." {o:[gas and ice, rock and dust, water], a:gas and ice}. say "Pick what the four giants are made of." how "Reread the part about the giants."
- Try 1: `organizer` q "Avrumi’s chart for the model." {shape:compare, cols:[Inner planets, Outer planets], rows:[Size, Made of], cards:[small, giant, rock, gas and ice], extra:[as hot as the sun], tell:{as hot as the sun:No planet is as hot as the sun. Reread what each group is like.}, why:{q:Why is Neptune so cold?, o:[It is the farthest from the sun, It has no clouds, It is the smallest planet], a:It is the farthest from the sun}}. say "Put each card under the inner or the outer planets." how "Are the first four big or small?,What are the giants made of?"
- Try 2: `write` q "Ari wants a moon ball in the row of planets." {sentence:true, caps:true, min:5, max:18, keys:[{w:[Earth, earth], neg:false, tip:Tell what the moon goes around.}, {w:[sun], neg:false, tip:Tell what planets go around.}], model:The moon goes around the Earth,  but planets go around the sun.}. say "Write why the moon is not a planet." how "What does the moon circle?,What do planets circle?"
- Try 3: `findall` q "Labels for the model." {grid:[Jupiter, Mercury, Saturn, Venus, Uranus, Earth, Neptune, Mars], find:[Jupiter, Saturn, Uranus, Neptune], findSay:giant planet, why:{q:Why is Jupiter called a giant?, o:[It is huge and made of gas, It is the hottest planet, It is the closest planet], a:It is huge and made of gas}}. say "Tap every giant planet." how "The giants come after Mars."
- done: "Four small rocky planets, then four *giants*: *eight* in all."

### SCI.SKY.L05.03 (`story`)
- today: "What the moon is like, and why its shape changes"
- hook (`notice`, pic 🌒): t "On Rosh Chodesh the moon is a thin curve. Two weeks later it is round." q "Did the moon change its shape?" o Yes, it grows bigger / No, we see more of its lit half / Clouds cover part of it. pay "It is always a ball. The sun lights *half* of it. We see more or less of that *lit half*."
- learn 1: t "Read about the *moon* and its *pull*." act `read` {text:S.SKY4.03}. say "Open the book. Read about the moon." how "Read every page.,Tap a blue word to see what it means."
- learn 2: t "Avrumi’s month: the *lit part* grows night by night." act `sequence` {steps:[{pic:thin-crescent-moon-blue-sky, cap:A thin curve, why:Right after Rosh Chodesh,  we see only a sliver.}, {pic:half-moon, cap:Half a circle, why:About a week later,  half of it shows.}, {pic:full-moon, cap:A round full moon, why:In the middle of the month,  the whole lit half faces us.}], words:[Rosh Chodesh week, A week later, Mid-month]}. say "Put Avrumi’s moon pictures in order." how "Which shows the least light?,Which shows the most?"
- learn 3: Who's right: q "Why is the moon a thin *curve* tonight?" Chaim: The Earth’s shadow covers it · Mendy: We see a sliver of its lit half (right: Mendy). why "Phases are not a *shadow*. We see part of the *lit half*."
- learn 4: t "Up close, the moon has *no air*. So no *wind*, no rain." m photo "{type:photo,id:bootprint-on-the-moon,cap:A boot print on the moon, from 1969}" act `cloze` t "The moon has no air, so it has no wind and no ___." {o:[rain, rocks, dust], a:rain}. say "Pick what the moon cannot have without air." how "Look at the photo. Is it rocky and dusty?,What falls from clouds?"
- Try 1: `barmodel` {story:A bag of flour weighs 30 pounds on Earth. That is 6 times what it weighs on the moon. How much does it weigh on the moon?, shape:times, vals:{big:30, times:6}, ask:small, unit:pounds, names:{big:Earth, small:Moon}, why:{q:Why do things weigh less on the moon?, o:[Its pull,  gravity,  is much weaker, It has no air, It is very cold], a:Its pull,  gravity,  is much weaker}}. say "Build the bar model. Find the weight on the moon." how "The Earth bar is 6 moon bars long.,Share 30 into 6 equal parts."
- Try 2: `sort` q "Footprints and craters: on Earth, or on the moon?" {bins:[On Earth, On the moon], cards:[[wind blows footprints away, 0], [rain fills holes with mud, 0], [footprints stay for years, 1], [craters stay sharp for ages, 1]], why:{q:Why do craters on the moon stay sharp?, o:[No wind or rain wears them away, New craters come every month, The moon is very far away], a:No wind or rain wears them away}}. say "Sort each card: on Earth, or on the moon." how "Is there wind or rain there?"
- Try 3: `write` q "The boot print in the photo is from 1969. It is still there." {sentence:true, caps:true, min:5, max:18, keys:[{w:[air, wind, rain, weather], neg:false, tip:Tell what the moon has none of.}], model:The moon has no air,  so no wind or rain wipes it away.}. say "Write why the boot print is still there." how "What wipes footprints away on Earth?"
- done: "The sun lights *half* the moon. With *no air*, its prints and craters stay."

### SCI.SKY.L05.04 (`case`)
- today: "Learn how the moon pulls the oceans up and down"
- hook (`mystery`, pic 🏖️): t "At noon, the water was far down the beach. Mendel built a sandcastle there." q "By supper, the castle was gone. What happened?" (no buttons). pay "The *tide* came in! The moon’s *gravity* pulls the ocean up the beach."
- learn 1: t "The moon’s *gravity* makes *two* bulges of water." m photo "{type:photo,id:earth-and-moon-in-space,cap:The Earth and the moon in space}" act `sort` q "Picture the Earth with the moon on its right." {bins:[Water piles up, Water is low], cards:[[➡️ the side facing the moon, 0], [⬅️ the side facing away, 0], [⬆️ the top of the Earth, 1], [⬇️ the bottom of the Earth, 1]]}. say "Sort each side: water piles up, or water is low." how "One bulge faces the moon.,One bulge is on the far side."
- learn 2: t "Find the *proof*: how many bulges are there?" act `proof` q "Why do most beaches get two high tides a day?" {text:S.SKY4.03, proof:Because there are two bulges, look:how many bulges there are}. say "Open the book. Find the sentence that proves it." how "Look for the part about the tides."
- learn 3: t "Follow one *beach* for a day. Order its *tides*." act `timeline` {start:Morning: high tide, end:The next morning: high tide, cards:[about 6 hours later, about 12 hours later, about 18 hours later], events:[[🏖️ low tide: between the bulges, 0, After a high tide comes a low tide.], [🌊 high tide again: the far-side bulge, 1, Halfway through the day,  the far bulge comes.], [🏖️ low tide again, 2, Between the bulges,  the water is low.]]}. say "Put each tide on its time." how "The Earth spins once a day.,Bulge, then between, then bulge, then between."
- Try 1: `findall` q "Mendel’s list. Which ones pull on the ocean?" {grid:[🌕 the moon’s gravity, ☀️ the sun’s gravity, 💨 strong winds, 🚢 big ships, 🌧️ heavy rain, 🐟 big fish], find:[🌕 the moon’s gravity, ☀️ the sun’s gravity], findSay:thing that makes tides, why:{q:Which pulls the oceans most?, o:[The moon,  because it is so close, The sun,  because it is so big, The wind,  because it is strong], a:The moon,  because it is so close}}. say "Tap everything that makes the tides." how "Tides come from a pull, gravity.,Wind makes waves, not tides."
- Try 2: `write` q "Mendel’s sandcastle was dry at noon and gone by supper." {sentence:true, caps:true, min:6, max:20, keys:[{w:[tide, tides, high tide], neg:false, tip:Name what came up the beach.}, {w:[moon, gravity, bulge, pull, pulls], neg:false, tip:Tell what makes it come.}], model:High tide came in,  because the moon’s gravity pulls the ocean.}. say "Write what happened to the sandcastle, and why." how "What came up the beach?,What pulls the water?"
- Try 3: `organizer` q "Why the beach changes." {shape:chain, slots:[First, Then, So], join:so, cards:[The moon pulls the ocean., The water bulges toward the moon., The beach under the bulge gets high tide.], extra:[Wind makes big waves.], tell:{Wind makes big waves.:Waves are not tides. Tides come from the moon’s pull.}, why:{q:Why do most beaches get two high tides a day?, o:[There are two bulges,  and the Earth spins, The moon goes around twice a day, The wind blows twice], a:There are two bulges,  and the Earth spins}}. say "Build the chain from the moon to high tide." how "Start with the pull."
- done: "The moon’s *gravity* makes two bulges: *two high tides* a day!"

## Variety check
| | .01 | .02 | .03 | .04 |
|---|---|---|---|---|
| style | discover | mission | story | case |
| hook / buttons | compare / 3 | puzzle / none | notice / 3 | mystery / none |
| first Try it | findall | organizer | barmodel | findall |
| Try it order | findall match proof write | organizer write findall | barmodel sort write | findall write organizer |

## Which check question each part teaches
- **.01** 109 Earths: Try 2 (the numbers); closest to farthest: learn 3; the sun is a star: learn 2, Try 1.
- **.02** the first four in order: learn 2; how many planets: learn 2-3 (four and four), Try 1; the largest: learn 3, Try 3.
- **.03** flour on the moon: Try 1 (bar model); craters stay sharp: Try 2; what the moon does not have: learn 4, Try 3.
- **.04** two high tides: learn 1-2, Try 3; what causes tides: Try 1; a beach's tides in order: learn 3.

## Visual support
`docs/visual-plans/SCI.SKY.L05.md`.

## Reviews
(filled in after the review rounds)
