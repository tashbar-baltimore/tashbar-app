# Morning Express: the design (Siddur fluency)

> **HoS decisions (2026-12-01, after round 1): "Davening is all about saying the words."** This changes the core verb. Binding on every round from now:
> 1. **Saying the words is the heart.** He hears the rebbe's recording while the words light up, says it with the rebbe, then reads each car aloud; the train moves when the microphone hears him read the car right ("when he says שֶׁהֶחֱזַרְתָּ בִּי, the car goes further"). A wrong car holds him, as now. **Tapping is only the backup** when there is no microphone.
> 2. **The microphone check comes first** (Skills Library plan, section 9, step 1: no boys), before more levels are built.
> 3. **Kavana**: the words need heart: what they mean and why we say them, as inspiration, not only a word-for-word translation.
> 4. **A separate game** teaches what to do when in davening and how to act in shul. This game is only about saying the words fluently.
>
> Round 1 (below) was built with tapping as the action; round 2 turns it into reading aloud. Sections a-i are kept as the record of round 1's design.

Made with `docs/games/GAME-BUILDER-PROMPT.md` v2, 2026-12-01. Skill asked for: **"Skill: Siddur fluency"** (the plan's strand 2, `docs/games/SKILLS-LIBRARY-PLAN.md`: "reading real tefillos smoothly ... building from Kriah's last world").

## a. The skill
**He can read a real tefillah line smoothly: each word-group in order, without skipping, stopping or losing his place, at davening pace.**

Kriah (Midbar Dash) taught the sounds and single phrases. Fluency is a different skill: **tracking** (what comes next), **phrasing** (reading in word-groups, not word by word) and **pace**.

The ladder (one new thing each step):
1. **Meet the line.** The whole line on the station board; the word-groups light one by one at reading pace (follow the light); the rebbe's recording reads along when it exists.
2. **What comes next (word-groups).** At each junction three cars wait, each with a word-group. He picks the one that comes next. First time on a line: the right signal glows (errorless). Calm mode: two cars.
3. **The whole line, word by word, at pace (the big moment).** On the Sunrise Trestle two lanterns hang ahead on every beat; he taps the next word. The beat gets faster as the line gets stronger.
4. **Spaced review.** Every word-group is an item in the memory engine (`learn.js`, strength 0-5, spaced review, a miss brings it back sooner). Old lines come back as review junctions inside new levels.
5. **Later (after the speech test, plan section 9):** "Say it!" on the trestle: he reads the line aloud and the whistle answers.

**The look-alikes boys really make** (each junction's two wrong cars come from these): **skipping** a group (the eye jumps ahead), **going back** to a group he already read (lost his place), a **look-alike word** (same start or same letters, a real word: לְפָנַי for לְפָנֶיךָ, נְשָׁמָה for נִשְׁמָתִי), and a **same-start line from another tefillah** (מֶלֶךְ הָעוֹלָם for מֶלֶךְ חַי וְקַיָּם). Never two right answers: every wrong car is plainly not the next words of this line.

**How to do it** (one line each, 12 words or fewer): "Read the last car. Which words come right after it?"; for a skip: "Not so fast! You skipped a car."; for a look-alike: "Look closely at every letter. It only looks the same."; for another tefillah: "Same start, different tefillah. Read to the end."; plus the exact next words, e.g. "After מוֹדֶה אֲנִי comes לְפָנֶיךָ."

Level 1 (slice 1), **Modeh Ani**, seven cars:

| # | Car (right) | Wrong car 1 | Wrong car 2 |
|---|---|---|---|
| 1 | מוֹדֶה אֲנִי | מוֹדִים אֲנַחְנוּ (same start, another tefillah) | מֶלֶךְ חַי וְקַיָּם (skip) |
| 2 | לְפָנֶיךָ | לְפָנַי (look-alike) | מֶלֶךְ חַי וְקַיָּם (skip) |
| 3 | מֶלֶךְ חַי וְקַיָּם | מֶלֶךְ הָעוֹלָם (other tefillah) | שֶׁהֶחֱזַרְתָּ בִּי (skip) |
| 4 | שֶׁהֶחֱזַרְתָּ בִּי | נִשְׁמָתִי (skip) | לְפָנֶיךָ (back) |
| 5 | נִשְׁמָתִי | נְשָׁמָה (look-alike) | בְּחֶמְלָה (skip) |
| 6 | בְּחֶמְלָה | בְּשִׂמְחָה (look-alike) | רַבָּה אֱמוּנָתֶךָ (skip) |
| 7 | רַבָּה אֱמוּנָתֶךָ | רַב חֶסֶד (look-alike start) | נִשְׁמָתִי (back) |

## b. Three game ideas (scored 1-5)

| Idea | Five lines | Action is the skill | Restless boy begs | Unlike the register | Chromebook | Total |
|---|---|---|---|---|---|---|
| **A. Morning Express** (train conductor) | He drives a steam train up a snowy mountain at night to bring the minyan to a village shul before sunrise. Each junction: three cars wait at three snow-shed tracks, each with a word-group. He throws the switch to the car that comes next; it couples on, and his train becomes the line, read from the engine back. A wrong track ends at a buffer stop inside the shed; he backs out. The big moment: the Sunrise Trestle, the whole line word by word on the beat. | 5 (choosing the next car IS tracking and phrasing; the trestle IS pace) | 5 (trains, switches, steam, a race with the sunrise) | 5 (new verb, genre, place, camera, palette) | 4 | **19** |
| B. Lantern rhythm stage | Words of the line float down three lanes to a beat; he taps the next word as it reaches the line; each hit lights a lamp in a dark town. | 5 | 3 (a music game feels like a test to some boys) | 4 (the night lantern run is Midbar W6's moment) | 5 | 17 |
| C. Sky glider | He glides between floating islands and flies through the ring with the next word. | 3 (flying is the fun, the ring is a quiz) | 4 | 3 (a runner in the air) | 3 | 13 |

**Winner: A, Morning Express.** It also builds the next skill in the plan (the rhythm of the trestle grows into the rhythm shell). Register row added.

## c. One minute of play
The screen opens on a mountain at night: snow falling, pine forest, stars, a village far up the slope with dark windows. His engine stands at a little station, steam hissing, the cab lit warm. The board says the line he will bring: **Modeh Ani**. The words light one by one, right to left. "Your engine is ready. Bring the minyan up the mountain!" He taps Go. The whistle blows; the chug starts slowly and speeds up; the camera rides beside him, high, like a model railway. Ahead, a snow shed with three tracks; on each a car with a big word sign. The line bar at the top shows מוֹדֶה אֲנִי in gold and an empty slot. He reads the three signs and taps **לְפָנֶיךָ**. The switch clunks over, the signal turns green, the train rolls in; the car clanks onto the back of his train, its sign now gold. The sky is a little lighter. Next shed. He taps **נִשְׁמָתִי**, skipping a car. The train rolls in, hits the buffer stop with a soft thud, snow slides off the roof; the car's sign goes grey. The train backs out to the switch. The How to do it card shows his last car, then "Not so fast! You skipped a car." He taps Try again; the grey track's lamp is red, so only two tracks are left; he reads and picks right. After seven cars the train comes out of the forest onto the Sunrise Trestle over a deep valley; the camera swings out wide; two lanterns hang ahead on every chug; he taps the next word, word by word, the whole line, the train speeding up with each one. The sun breaks over the peaks just as he reaches the far side; the whole line glows across the sky. The train pulls into the village; two men with tallis bags step off and walk into the shul; its windows light up. Stars fly in. The board: "2 of 10 for the minyan."

## d. Part 1's twelve points for this game
1. **Mission:** bring the minyan up the snowy mountain to the village shul before sunrise (two men each level; ten = the minyan, the world's finale).
2. **Challenge with stakes, never lost:** the sunrise is coming; every wait and every wrong track lets it rise; arriving before it = the Sunrise star (davening vasikin). He always arrives; nothing is taken away.
3. **A wrong answer holds him:** a wrong track ends at a buffer stop; he backs out; that switch locks red; only the right car lets the train on. Recorded once.
4. **No standing still:** the sky keeps brightening; the train rolls up to every switch and waits at a red signal; after a few seconds the whistle calls and the sun climbs faster while he waits.
5. **The action is the skill:** the switch he throws IS his reading of the next words; on the trestle, the lantern he taps IS the next word at pace. No quiz card.
6. **Big moment that opens only by reading:** the Sunrise Trestle (whole line, word by word on the beat); it starts only when every car is coupled right.
7. **Variety inside:** each world a new place and twist (f); inside a level: station, forest junctions, snow sheds, the trestle, the village arrival.
8. **Over-the-top look:** real-time 3D night mountain with falling snow, starfield, warm-lit cab and windows, steam, bloom and a sunrise grade; the picture order (g) adds painted key art, the boy engineer, the men, the shul and textures.
9. **Deeply educational:** ladder (a), meet before ask (the board read-along), spaced review per word-group, a Fix-It siding for the tricky groups (round 2), a daily mix (round 2), placement from the Kriah engine's progress (round 2).
10. **His world grows:** every line he can read becomes a lit car of his own train (he sees his whole train of tefillos), the village's shul fills with its minyan, and the mountain line lights station by station. No money, no comparing.
11. **Kodesh exact:** Litvish havara in the recordings (the rebbe's only; no computer voice for Hebrew); ה׳ and אלקים never the Divine Name (a test checks); every car and look-alike checked by a fresh reviewer; a rebbe reviews it after it is live.
12. **He can use it alone:** one gold Go; three big word signs to tap (or keys 1/2/3, arrows and Enter); the line bar always shows where he is.

## e. The special-ed rules here
- He moves the whole time: the train always rolls; a level is about 3 minutes (seven junctions plus the trestle).
- One thing at a time: three signs, big Frank Ruhl Libre, nothing over them; the line bar shows only the line.
- Meet before ask: the board read-along and the rebbe's clip before the first junction; a new line's first junction glows (errorless).
- No losing: a wrong track holds him, shows How to do it, and lets him try again; no red X, no buzzer (a soft thud and snow).
- Memory engine: `learn.js` unchanged (strength per word-group, spaced review, stars only after two days).
- Calm mode: slower train, two cars, no sunrise race, the train waits at each switch, slower trestle beat. Reduce motion: no shake, no camera swings (cuts). Sound off: the kit's sound button.
- One evidence row per answer (`SID.EXP.W1.<group>`), the save under 4,000 characters (the engine's own packing), touch, mouse and keys, big targets.

## f. Worlds, levels, big moments, reward, story
**Story:** Snow closed the mountain road in the night. Up in the village of **Har Tzion** (and four villages above it) the shuls have no minyan. Zeidy's old **Morning Express** is the only way up, and you are its engineer. Bring the men up before sunrise, one line of davening at a time.

| World | Place and twist | Lines (levels) | Big moment |
|---|---|---|---|
| W1 Snow Pass (night to dawn) | pine forest, snow sheds, the first village | Modeh Ani · the bracha start (בָּרוּךְ אַתָּה ה׳ אֱלֹקֵינוּ מֶלֶךְ הָעוֹלָם) · Netilas yadayim · Birchos Hashachar 1-5 · review | **Sunrise Trestle** |
| W2 Frozen Lake | a causeway across a frozen lake under the moon; ice cracks behind the train, every right car holds the track | Shema (first pasuk, Baruch Shem, V'ahavta lines) | **Ice crossing** |
| W3 The Spiral Tunnel | the track spirals inside the mountain; the words echo | Ashrei (alef-beis lines: the order helps) | **Echo tunnel**: he hears the rebbe's line and couples in the dark |
| W4 Avalanche Ridge | a snowplow engine; drifts block the track | Shemoneh Esrei: the first three brachos | **Snowplow charge** through the great drift |
| W5 The Summit | a rack railway up the last peak to the great shul | Aleinu, Adon Olam | **The summit climb**, the whole tefillah, and the grand minyan finale |

Each world's finale: the train pulls into its village; ten men walk into the shul; the windows light; Shacharis begins (shown, not sung).

## g. Pictures and models
Order list: `docs/games/morning-express-picture-orders.md` (style line, world openings, the engineer boy in every pose, the men with tallis bags, the shul at each village, the engine and cars from several sides, seamless snow/rock/wood textures, steam and snow effects, one key picture per big moment). Models wanted later: `docs/games/morning-express-models.md`.

## h. Reuse and the only new code
Reused: the memory engine `web/games/midbar-dash/learn.js` (copied unchanged, a test checks), the art loader `tools/midbar-3d/src/art.js` and the sound engine `tools/midbar-3d/src/audio.js` (imported, not copied), the kit (`kit.js` from `src/UiKit.html`), the sealed-frame messages, the build and test pattern of Midbar 3D, three.js 0.160.0 and the Hebrew font. New: `tools/morning-express/` (the line data, the mountain scene, the train, junctions and trestle, the screens), `tests/lib/morningexpress.js`.

## i. Red team: what the HoS would most likely send back, fixed now
1. **"The right track gives itself away"** (it continues while the others end): all three tracks run into identical snow-shed doors; you cannot see where they go.
2. **"It's a quiz with a train painted on"**: no card ever asks; the signs are on the cars, the choice is the switch, the line is built as the train.
3. **"Where's the challenge? nothing to lose"**: the sunrise race and the Sunrise star; waiting lets the sun rise; the trestle beat speeds up.
4. **"Hebrew read the wrong way"**: the line reads right to left from the engine back, the same direction as the board and the line bar; the engine runs to the right so the first car is next to it.
5. **"Slow on the Chromebook"**: one shadow light, instanced trees and snow, pixel ratio 1.25, adaptive quality (resolution, then bloom).
