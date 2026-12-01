# Midbar Dash

> **The HoS's ask, in his words (2026-11-30):** "Reinforce Kriah in a way that will help kids who need special education, have a hard time sitting down, focusing, retention. We need to do it a different way, an exciting way, a very cutting-edge way. Deeply educational. It has to build skills up. Comprehensive. The game level of TorahGames.org, but 100 times better: higher quality, higher graphics, better movability. The pictures extraordinary, beautiful. Very fun. Genuinely, authentically teaching, so he remembers it forever."

Every screen and every pull request is checked against that paragraph. "Something near it" is a failure.

## What it is
The boy picks his runner from **the Midbar Zoomers** (Yehuda, Ari, Mendel, Tzvi; Zeidy Shlomo cheers at the end) and dashes along a three-lane path through the midbar. Gates rise ahead; every gate is a reading act. Every new sound is **met before it is tested** (see it, hear the rebbe say it, say it with me, trace it), every miss turns into a 4-second "How to do it" card, and the sounds come back over days and weeks (10 minutes, 1 day, 3 days, 1 week, 2 weeks, 1 month) until they are his. Running is the reward; reading is what moves him forward.

## Decided by the HoS (2026-11-30)
1. **Hebrew sounds: Rabbi Khaver records them.** No letter, nekuda or syllable is ever said by a computer voice (our havara is Litvish). The 204-item list for Worlds 1–2 went to him by email; the same list is `midbar-dash-recordings.md`. Until a world's clips are in, real boys see "Coming soon" there; TEST- boys play it silent (the gate shows the name or sound in English letters instead).
2. **A rebbe can assign it as a day's work** (its own pull request, plugging into today's list; not built yet).
3. **It pays T$ like Kodesh Quest:** every answer is an evidence row `KRI.DASH.<world>.<item>`; the server (`msCheckPay_`) pays right answers by its own rules. No server change was needed. The game never sets an amount and never shows money.
4. **K–1: not now.** The tile is grade 2 and up only (the Pavilion's rule); the window refuses to open for K–1.

## Where it lives
| Part | File |
|---|---|
| The game (its own folder on the site, `/games/midbar-dash/`, loaded only on tap) | `web/games/midbar-dash/` : `index.html`, `game.js` (screens and the running scene), `learn.js` (the learning engine), `data.js` (all content) |
| Library | PixiJS 7.4.2 (legacy build: WebGL with a canvas fall-back, so an old Chromebook never gets a white screen), MIT, in `vendor/` with its licence. Chosen over Phaser because the game only needs a fast 2D renderer (about half the size; the game's own rules are ours). Hebrew type: Frank Ruhl Libre (OFL), also in `vendor/`. Nothing is loaded from an outside link. |
| Site build | `web/games/build-games.js` (called by `web/build.js`): copies the folder, makes `kit.js` from `src/UiKit.html` (the app's button kit), stamps a version so a new publish is fetched at once and the rest stays cached |
| The door | `src/MidbarDash.html` (registered in `Photos.js` and `Speed.js`): the sealed frame, the cover, close on X / Escape / leaving the Pavilion / class time / sign-out, the one-voice bridge, clips, evidence and progress |
| The tile | `src/ShCity.html`, the Game Pavilion (opens when his work is done); class time: the `games` door in `src/ClassMode.html` covers it |
| Tests | `tests/lib/midbardash.js` (content, learning engine, sealed frame, the real boy page) |
| The rebbe's sheets | `midbar-dash-proof.md` (every item, sound, hook, look-alikes, close choices) and `midbar-dash-recordings.md`, both made by `node tools/midbar-dash-proof.js` |
| Pictures | `midbar-dash-picture-orders.md` (order 1 sent 2026-11-30; stand-ins drawn in code until they arrive) |

## The ladder (this pull request: Worlds 1 and 2)
- **World 1, Aleph-Beis Oasis** (`LK.KRI.L01.01`–`.05`): 11 levels + 3 review levels. Every letter, the finals, the dot letters, and the look-alikes.
- **World 2, Nekudos Canyon** (`LK.KRI.L01.06`–`L02.04`): 9 levels + 3 review levels, in the app's own teaching order (Kometz, Patach, Tzeirei, Segol, Sheva, Cholam, Chirik, Kubutz and Shuruk, the Chatafim).
- Worlds 3–6 follow, one pull request each, on the same engine.

## The six worlds (all built in part 2; every word from the app's own live lessons, generated, never retyped)
| World | Levels | From | Gates |
|---|---|---|---|
| 1 · Aleph-Beis Oasis | 11 + 3 reviews | LK.KRI.L01.01–L01.05 | hear, look-alikes, read and name |
| 2 · Nekudos Canyon | 9 + 3 reviews | LK.KRI.L01.06–L02.04 | + build a syllable |
| 3 · Blending Bridge | 6 + 2 reviews | LK.KRI.L02.02–L02.06 (56 words) | + build a word beat by beat (only the lessons' own pieces) |
| 4 · Tricky Dunes | 5 + 2 reviews | LK.KRI.L03.02–L03.06 | rule gates (the lessons' own sorts), word sounds |
| 5 · Siddur Springs | 4 + 2 reviews | LK.KRI.L03.07–L03.10 (safe forms ה׳, אֱלֹקֵֽינוּ) | rule gates, meaning gates, siddur order |
| 6 · Chumash Camp | 6 + 2 reviews | LK.CHU.L02.02–L03.07 | meaning gates, rule gates; the Gold Shoresh Gate |
Each world's last review is its Great Gate. Choices for words and phrases come from his own level first, then his own world. Worlds 5 and 6 need no recordings.

## Gate kinds now (part 2: every gate is real reading; no gate matches a shape to the same shape)
- **Hear → pick:** he hears the rebbe say it; three lanes show three written choices. Sound-twins never sit together (`data.js`, checked by the test over thousands of gates).
- **Look-alikes:** he HEARS it (the gate shows no symbol) and must find it beside its look-alikes (בּ/כּ, ד/ר, סֻכָּה/סֻכָה). After a miss the difference glows and is named in 12 words or fewer.
- **Its name (the other direction):** the gate shows the symbol; the lanes show names or sounds.
- **Builder (World 2):** letter, then nekuda; the syllable builds above him and the rebbe says it.
- Never the same kind three times in a row. Light orbs between gates are a jumping bonus; missing one costs nothing.

## The learning rules (`learn.js`)
At most 3 new items a run; he meets each new item on the tablet first, then its first gate is his own work (HoS 2026-12-01: no lit-up answers; only Calm run guides a first gate, and 2 misses bring a glowing hint); strength 0–5 climbs the ladder (glow, clear choices, close choices, the other direction, builder, Gold Rush); strength 3 only after right answers on two different days; a miss drops it back; 2 misses on one item bring a hint, a calm re-teach and an easier errorless gate, so he never misses the same item three times in a row. Stars measure knowing (1: every item met; 2: 80% strong; 3: all strong and a clean run); the next level opens at 2 stars. A 2-minute placement run (and his `LK.KRI.*` mastery) finds where he starts. Progress is saved on his record under 4,000 characters (the strongest and oldest trimmed first, never the struggling ones).

**Focus Mode ("Calm run"):** he walks, each gate waits for him ("Pick a lane, then press Go"), 2 choices, every gate read aloud, softer music, no Gold Rush, a "Great focus!" break every 5 gates. The learning steps are identical.

## How to look at it
Sign in as a TEST- boy in grade 2 or higher, finish today's work (or use a TEST- boy whose work is done), open the **Game Pavilion** and tap **Midbar Dash**. On its own (a preview with no saving): `/games/midbar-dash/` on the site.

## Part 2: the high-end look (HoS 2026-11-30: "over the top, high end, much more glossy, much more exciting")
Where: `web/games/midbar-dash/look.js` (textures made in code, the particle pool, the path in perspective, props), the scene in `game.js`, the screen dressing in `index.html` (CSS around the kit; the kit itself is never restyled). Pictures: order 2 in `midbar-dash-picture-orders.md`.
- **The runner:** a real 10-frame stride per boy (order 2), lean left/right into lane changes, take-off, air and landing, a stumble, a cheer turning to face us; a soft shadow, dust at every step.
- **The path:** the painted path (`dash-path`) laid in true perspective, its pebble lines one lane apart, streaming toward him; palms, tents, rocks and boulders pass on both sides at their depth; the sand around takes the path's colour.
- **Depth and light:** sky, sun rays and lens glow, drifting clouds, mountains with heat shimmer (graphics chip only), the oasis water sparkling, sand drifting in the canyon, a haze at the horizon, a colour grade per world; the Gold Rush turns the world gold.
- **Gates:** each gate rises out of the sand with dust and a soft rumble; its panel glows while its sound plays; the plaques are carved stone (gold in the Gold Rush, glowing for an errorless gate) and pop up as it rises. A right choice bursts open in gold light; a wrong one crumbles gently to sand (no red, no "wrong", no buzzer).
- **Effects:** one pool of particles with a hard cap, light added (not painted over): gold bursts, sparkles streaming off him from 3 in a row, a ring of light from 5, speed lines and a gold screen edge in a long combo and the Gold Rush, spinning light orbs, the Gold Rush title in glossy gold (before the gate, never over it).
- **Screens:** a glossy gold title with a light sweep, sun rays and floating motes, his runner breathing on his tile; the meet screen is a stone tablet with the letter carved and lit, and tracing leaves a gold trail with sparkles; the level map's trail draws itself with stone markers (gold, glowing, grey) and his runner on his level; the end screen has the stars flying in one by one (a chime each) and Zeidy Shlomo waving.
- **Sound:** each world its own tune (pad, bass, soft drum, melody, all made in code), the Gold Rush lifts the key and the beat; a layered chime for a right answer, soft sand for a miss, a low rumble as a gate rises. Still one voice at a time.
- **Calm:** Reduce motion stops every screen animation, the shimmer, sparkles, shake and sway; Focus Mode is unchanged (walk, wait, 2 choices, no Gold Rush).
- **Speed:** with a graphics chip (school Chromebooks) everything is on; where WebGL is drawn by the processor the game uses the canvas fall-back ("lite": no full-screen grade, vignette or rays, fewer particles, lower resolution). Measured in a test browser with no graphics chip (canvas): 60 fps at normal speed; with the processor slowed 4×: 32 fps before part 2, 27 fps after (13 before the lite mode). A real Chromebook check is still to do.
- **Hebrew font fix:** the sealed frame's origin is "null", so the site must send `Access-Control-Allow-Origin: *` for the game's font (`firebase.json`); without it the letters fell back to a plainer font.
- **Look at it with no app:** `node tools/screens/midbar-dash.js <out dir> --tour` (add `--w 390 --h 844` for a phone, `--focus --reduce` for a calm boy, `--fps --slow 4` for speed).

## Recordings
`node tools/midbar-dash-clips.js --part 1 take1.m4a --part 2 ...` cuts the rabbi's takes at the quiet gaps, checks each part's count (204 in all), trims, evens out and writes `art/sounds/md-*.mp3` with catalog rows (`--preview <dir>` writes a listening page first; nothing is written to art/ unless every count is right). Listen to every clip, then turn a world on (`CLIPS_READY` and `TL_DASH_CLIPS`).

## The fun layer (HoS 2026-11-30: "why would a kid want to play it? Is there an element of thrill?")
Never at the cost of reading time, never a punishment:
- **Light:** every right answer, every light orb and every rock he jumps over adds 1 light (the ✨ count). It adds up from run to run on his record (`lt`). It is not money and buys nothing in the store.
- **Trails of light:** at 40, 120, 250 and 450 light a new trail opens behind his runner (Starlight, Sky blue, Comet, Crown of light); he runs with the newest. The end screen says how much light is left to the next one.
- **Rocks:** after about half the gates a rock lies in a lane with a light orb floating over it: jump to catch the orb. Bumping it is a little stumble, nothing more. Never in Calm run, Reduce motion or the Gold Rush.
- **Personal best:** his best streak on each level is kept (`bs`); beating it shows "New record!".
- **Fluency:** the run speeds up (up to a quarter) while he reads right in a row; a miss resets it.
- **The story:** the first time he enters a world, Zeidy Shlomo (waving) tells him in two short lines what this part of the journey is (`story` in data.js; `sw` on his record).
- **The Great Gate:** each world's last level ends not with the Gold Rush but with the Great Gate: 7 golden seals, every sound of the world mixed, at speed, with a sun burst behind the gate. A miss only means that seal comes again. Opening it shows "🏆 World complete!" and the next world; the map marks the world complete (`wc`). Calm run has no Great Gate: 2 stars on the last level finish the world.
- **The journey:** the map shows all six worlds on the way to the camp; Worlds 4–6 say what they will teach and "Coming next".

## The rebbe's view (HoS 2026-11-30)
Staff portal → Reports → **🏃 Midbar Dash** (`src/MidbarDashStaff.html`, server `src/MidbarDashServer.js`): one row per boy the staff member may see: his world, level and stars; the sounds he has **strong** (right on two different days), is **still learning**, and **keeps missing** (2 misses or more), shown as the Hebrew itself (from the game's own `data.js`); and a **Calm run** switch. The switch is kept on the server (`MD_FOCUS`) and `msSave` writes it into his state every time (`state.dashFocus`), so his own saves never undo it; when it is on he cannot turn Calm run off himself. No money on this screen. Tested on the real server code (`tests/lib/midbardash.js`).

## As part of his day (HoS 2026-11-30)
In the bucket list editor (Your classes → a boy's bucket) a rebbe taps **+ 🏃 Midbar Dash** (core or add-on). The boy sees a "Kriah game" card on his list; it opens the game, also in class time (only while it is on his list; Close always works). It is done once he finishes a run that day (`st.dash.ld`). Never for K–1 (left out of their list). Tested in `tests/lib/classesbucket.js`.

## Second fresh review, all six worlds (2026-11-30)
A reviewer who did not build it played every world at Chromebook and phone size. Scores: fun 4, teaches 3, special ed 4, beauty 4, smooth 3, calm 5, answers 1 (two found, both fixed), picture rules 5, speed 4. Fixed in this branch:
- **Answers.** A reading-mark match from L03.10 ("keep going, no stop" for the top line) had become a meaning; reading-mark matches are now never meanings (the test checks). A word part (ם, "them or their") could sit beside a whole word (אֹתָם, "them"), so two answers were right; parts and whole words never share a gate now, and `fair()` rejects it.
- **Real work in Worlds 4-6.** New items take turns by kind (a rule, then a word or meaning, then a siddur order), so a run is no longer nine 2-choice sorts in a row.
- **2-choice gates.** Running down the empty middle is not a miss: "Pick a door!", and the same gate comes again.
- **How-to card.** It is bigger and stays longer (the next gate waits 4.6 s). Long Hebrew phrases are real text that wraps; a siddur order shows its pieces as a numbered list; no phrase is cut into pieces.
- **The miss.** A crossed gate fades where it stands instead of flying up off the screen. The siddur pieces he built keep their spaces.
- **Worlds 5 and 6** have no Hebrew recordings (reading and English meanings only), so they no longer wait on recordings.
- The end screen has the glossy gold stars (picture order 3).
**The finale (2026-12-01):** the first time he finishes World 6 (its Great Gate, or 2 stars in Calm run) he sees "You reached the camp!": Zeidy Shlomo waves, all six worlds are lit, his light in all, then his usual end card. It uses the camp-at-sunset end picture until `dash-finale` (order 4) arrives; add `'dash-finale': 2` to `ART` in data.js then.

Still to do from the review: each of Worlds 4-6 gets its own picture set (order 4, sent), the level map as stone tiles (order 4), and the rebbe's spelling check ("shab-bos" next to kometz "aw"; "vo" and "oh").

## Full audit (2026-12-01)
An independent auditor played every world and simulated boys for 60-90 days. Fixed in this branch:
- **Saving never forgets.** The save (4,000 characters) used to delete his strongest sounds when it got full, sending a strong boy from World 3 back to World 1. Now each sound takes 9 characters (a code made from its id), and if needed, whole levels of strength-4 sounds fold into the level's "mastered" flag. Nothing he met is ever forgotten (tested: 70 days, saved after every run).
- **Play walks forward, Great Gates included.** A level is done once he has played it to 2 stars; Play goes on in order, review levels and Great Gates included, and never sends him back because one old sound slipped (it comes back as a review inside his runs). Simulated: Great Gate gates went from 0 to 20-41 in 60 days; a 65%-right boy now reaches World 2 instead of staying in World 1.
- **Sound off is still real reading.** If he cannot hear the rabbi's clip (sound off or missing), a listening gate writes the sound out ("Vav", "zaw-hawv"); it never shows only 🔊.
- **No computer voice says a Hebrew sound.** The How-to card's lesson line is shown, not spoken (lesson lines spell sounds, "Kometz says aw"); a test checks it. Calm run reads the English meaning choices aloud.
- **A rebbe can add it to a boy's day only once World 1's recordings are in** (`MD_DAY_READY`, `DASH_DAY_READY`, tested to match `TL_DASH_CLIPS.W1`).
- **Harder distractors.** Word and phrase choices alternate between his own level and the rest of his world; meaning choices are about the same length as the right one and never a part of it.
- **End screen with no star yet** says how many he met and what the first star needs.
- **Phone:** the answer plaques fill the width and always fit on the screen.
- **The rebbe's view** reads the compact save with the game's own engine.

## Re-score after the fixes (2026-12-01)
A second fresh reviewer re-ran everything: fun 4, teaches 4, special ed 4, beauty 4, smooth 4, calm 4, answers 5, picture rules 5, speed 4. Then fixed:
- **The save:** a folded level keeps its weak sounds' own records (a weak sound is never read as strong), and folds again when new strong records pile up after the finale; the game never sends a save the app would refuse for size.
- **No more stalls:** a miss moves a sound one step back (not two); a level also counts as done after 5 runs at 80% right or better; finishing a level that way opens the next one.
- **After the finale:** Play goes to the review level, in any world, with the most sounds due.
- **The run counter** keeps its goal; gates that come again are "Bonus gate" 1, 2...
- **A written-out sound** says "Read it. Run through the one that says it."
- **Never the same gate kind 3 times in a row**, even in the first nekuda level.
- Group names of 12+ letters wrap on two lines; starting a level always clears the last run.

## The challenge (HoS 2026-12-01: "it doesn't feel like you're working hard ... where's the challenge? ... not so much happening")
- **No lit-up answers.** A regular run never glows the right door on a first meeting; the glow is only a hint after 2 misses (Calm run still guides a first gate).
- **The sandstorm.** A storm creeps up behind him while he runs (brown dust rising from the bottom and sides, a 🌪️ meter top right). Every right answer pushes it back, a fast read pushes it further, a miss lets it close in. If it catches him he stumbles and his streak starts again; nothing is taken away and it is never game over. Not in Calm run or the placement run.
- **Quick read!** If he is already in the right lane while the gate is still far away, he gets +1 light: fluency pays.
- **Quick Gates.** About 1 gate in 5 (after his first meeting with a sound) rushes in 45% faster, marked "⚡ Quick Gate ×2", for double light.
- **More happening:** light-orb trails come almost twice as often, rocks to jump after more gates, and on a streak gates sometimes come back to back.
- **The camps** of his world run along the top while he plays: lit when done, his own camp filling as the run goes.
- **The Daily Gate** (title screen, once he has met 6 sounds): 12 gates mixed from every sound he has met (due ones first, then his weakest), a little faster, no new sounds, no glow; a 🔥 streak of days that starts again after a missed day.

## The mission (HoS 2026-12-01: "no mission ... not earning, unlocking, saving or avoiding anything ... gates dropping from the sky are random ... is it the same game over and over?")
- **The story:** a great storm swept the midbar. His three friends (the other Midbar Zoomers) are lost, and the letters are locked in the old stone gates. Reading a gate right sets its sound free. Each world's story says who or what he is going for.
- **Saving someone:** a friend is trapped behind the Great Gate of World 1, 2 and 3 (in the order of the runners he did not choose first). Opening the gate frees him: "You freed Yehuda! He joins your caravan." A freed friend runs beside him in every run after that (outside the lanes, never over a gate) and can be his runner; friends still lost are greyed on the title.
- **Finding things:** Zeidy's lantern in World 4, water for the camp in World 5, everyone home in World 6 (the finale).
- **Each run has a mission**, shown before the first gate: "Free 3 new sounds and reach the next camp!", "The Great Gate! Free Mendel!", or "Run to the next camp! Stay ahead of the storm!"
- **Collecting:** every sound he frees pops up ("You freed ב!") and goes into **Zeidy's scroll** (title screen): every sound of the game, world by world, faint while still locked in a gate, bright once freed, gold once strong.
- **The gates stand on the path.** He sees them far off in the haze and runs to them; they no longer rise out of the sand or pop in.

## Not the same run twice (HoS 2026-12-01: "is it the same running every time? We're going to need a lot more scenery")
- **The road bends.** Every 20-50 steps the path swings a new way, far ahead (at his feet it stays straight, so the lanes never move); the horizon swings with it. Gentler in Calm run and with reduced motion.
- **Stretches:** a thick grove (props close together), open desert (wide and empty), or a gust of wind with blowing sand.
- **Areas:** each world has more than one place. In a gust the screen fills with blowing sand and the next area appears behind it (only between gates; the next gate waits). Today: World 1 oasis and open dunes, World 4 dunes and oasis, World 5 springs and dunes, World 6 camp and dunes. Picture order 5 (sent) adds a second real area to every world: the date grove, the canyon narrows, the waterfall gorge, the twilight ridge, the palm stream, the road of tents; they are already in `LSET`/`AREAS` and switch on by themselves once their pictures are in `ART`.
- **Each world's own obstacle**, drawn in code: a gap in the bridge planks (World 3), a tumbleweed rolling across the lanes (World 4), a water pool (World 5); rocks elsewhere. Obstacles now come between gates too.

## For the boy who struggles: the Fix-It Tent (HoS 2026-12-01: "kids who struggle can use it as a serious opportunity to gain and regain a skill they suffer from bitterly")
- The game remembers what he read each sound as when he missed it (Beis read as Kaf). The sounds he keeps missing (2+ misses, not yet strong) are listed on the title: "🛠️ Fix-It Tent · 3".
- In the tent: each sound is re-taught on the tablet first; then at walking pace, with no storm, no Quick Gates and no time pressure, each is drilled three times: beside the very sound he mixes it up with (2 choices), then among 3, then the other way (hear it / name it). Help (the glowing door) comes after ONE miss here, not two.
- A sound is fixed when he reads it right 3 times in a row: "🛠️ You fixed ב!" Its miss count and confusion are cleared.
- After a hard run (under 60% right) the end screen invites him: "That was a hard one. The Fix-It Tent can help!"
- With Calm run (the rebbe's switch), the re-teach after 2 misses, spacing over days, and the rebbe's view of what he keeps missing, this makes the game a real place to regain a skill, not only to practice one he has.

## The camel ride (HoS 2026-12-01: "jump on a camel and ride")
After 6 right in a row a camel runs up and he rides it for the next 6 gates: faster, smashing through rocks and obstacles (each worth light), double light on every right gate, the storm blown back. A miss ends the ride ("The camel stops to rest. Read on!"). Not in Calm run, the placement run or the Fix-It Tent. Drawn in code for now; the camel picture is ordered (order 6).

## The honey (HoS 2026-12-01: "the game should be the honey ... so rewarding, so motivating that he wants so desperately to know each word to continue")
- **Every right read is collected:** the Hebrew he just read flies up off the gate into the 📜 scroll counter (top right), and the rabbi's recording of it plays again (once the recordings are in): see it, hear it, keep it, every time.
- **The camel meter** (🐪 ●●●○○○ top left) fills with each right read; 6 brings the camel; a miss empties it.
- **Treasure chests:** after 3 right in a row a chest may appear ahead in a lane; run through it for +5 light.
- **The Treasure Tent** (title screen): he spends the light he earned on things that are his: friends of light that fly beside him (Little star, Sky glow, Green spark, Rose light) and camel blankets. Light is the game's own points, never money; trails of light still open by themselves as his light grows.

## Stakes and alertness (HoS 2026-12-01: "still boring ... nothing to lose ... without moving at all you drive right into the letter ... what does the camel give you?")
- **Standing still never wins:** the right door is moved out of the lane he is in (85% of 3-door gates); measured: a made-up boy who never moves got 0 of 2 gates and ran dry.
- **Shuffling doors:** on harder gates (step 3+, not a first meeting, not Calm run or the Fix-It Tent) 4 in 10 times two plaques slide and swap places as the gate comes (the right one always moves). He must follow the word, not the lane. "🔀 Watch out! The doors switch!"
- **Water skins 💧💧💧:** a miss or the storm spills one; out of water, the run stops short of the camp ("Out of water! The caravan rests. Try again!") and the Fix-It Tent is offered. Reaching the camp with water left: +3 light a skin. Nothing banked is ever taken away. No water in Calm run, the placement run or the Fix-It Tent.
- **What the camel gives:** it takes a miss or the storm for him (no water lost; the ride ends), pulls the light orbs to him, smashes through obstacles, runs faster and doubles light.
- **Faster pace:** base speed 6.6 (was 6), the next gate 0.6 s after a right answer (was 0.9).

## Not in this pull request (each its own pull request)
- Worlds 3–6.
- The rebbe's recordings (the tool is ready; the takes go to the developer2 inbox, which this builder cannot read: forward them).
- A real Chromebook speed check.
