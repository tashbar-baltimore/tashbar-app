# Kriyah clarity pass (K-CLARITY "other-622", 2026-11-27)

Rules: `v2/curriculum/K-CLARITY-RULES.md` (on the Shapes branch, claude/v2-k-shapes-graphics). What Esti asked: "The backgrounds are so busy that it's hard to focus ... butterflies flying around that are distracting ... something a 5-6-year-old can figure out."

## What changed (every Kriyah game, through engine.js)
| Rule | Before | After |
|---|---|---|
| 10 calm background | Painted scenes at full colour (bookshelves, kitchens, picnic, houses); in the 3D hills world, butterflies and birds flew, clouds drifted, shul flags swayed, specks of light floated | The painted picture is paler, softer and less colourful (a white veil and a soft blur behind the canvas); no butterflies, birds, drifting clouds, swaying flags or floating light. `?busy=1` shows the old look for comparing. |
| 9 one thing to look at | Each right answer threw 22 to 45 confetti bits and many sparkles over the letters | A small, short burst (8 to 16 bits, fewer sparkles, close to the letter) |
| 13 title on screen | No game name on screen | The game's name (from `units.js`) is at the top, between the sound and home buttons, on Chromebook and phone |
| (bug) | Champion Day: the red stage top flickered in red and brown stripes (two surfaces at the same height) | The red top sits just above the wood |

New test `v2/tests/k-kriyah-clarity.js`: all 80 games show their name and a Play button of 64 px or more (Chromebook, and every fifth game on a phone), with the calm look on. Tests run after the change: path, Unit 1 story, Unit 2 train, Unit 8 story, Unit 9 partners, Unit 10 story, gallery, clarity: all pass.

Pictures: `v2/screens/k-clarity/kriyah/` (before and after).

## Seen, not changed (for the Kriyah builder or Esti)
- Unit 8 story, about 8 seconds in: the shofar the rebbe holds sits across his face. A small thing, but it looks odd.
- Unit 10 Champion Day keeps its balloon arch (it is the celebration the story is about); it is still, not moving.
- The gallery pictures (`gallery/*.jpg`) still show the older 3D people for Units 1–7; the games themselves use the painted people.
- This pass is the screen (calm, title, buttons). It did not re-score the teaching of each of the 80 games; their scores are in the unit pull requests.

# review-kriyah (K-CLARITY weekend, from 2026-11-27 18:00 UTC)
Goal (Esti's words): "something a 5-6-year-old can figure out and learn, and it shouldn't be confusing." Every one of the 80 games is played as a boy (Chromebook and phone, full look, one wrong move), a fresh reviewer scores each 1–5 ("Would a 5-year-old know exactly what to do, and what is being taught, without an adult?"), and every game under 4 is fixed and scored again.

## Fixes
| Game(s) | What was wrong | What changed | Pictures |
|---|---|---|---|
| Letter Hunt (u1g3, u3g3, u4g6, u10 hunt) | The letters were thick 3D blocks standing far in front of their white tiles, so seen from the side they slid off the tiles (a Beis half off its tile, an Alef hanging below) (9, 12). A paper chain of rings ran along the back wall: seen edge-on, the rings looked like little Vovs and Zayins in a letter hunt (10, 11). Two hanging fruits, bright flowers in front, berry dots on the bushes, a village, fence, rocks and pines filled the edges (10). The letters bobbed and rocked all the time (10). A side-wall tile poked through the wall and cut its letter; floor tiles sank into the floor. On a phone the tiles crowded together and one ran off the screen. | Each letter is a flat sign sitting right on its tile, centred, with its dot on the face; tiles stand still and face him. No paper chain, hanging fruit, flowers, berries, village, fence, rocks or pines in the calm look (shared outdoor world, also behind Unit 10). The hiding places are moved so no tile touches a wall, the floor or another tile; on a phone they are three tidy rows, all on screen. | `before-hunt-*.jpg`, `after-hunt-*.jpg` |
| Every game (shared engine, calm look) | Round 1 reviewer (Units 1–2): letters were thick 3D blocks that swayed and turned all the time, so from the side they looked doubled, Hei's gap closed and the dot drifted (12). The painted scenes were still busy (houses, cave, waterfall, rainbow shelves, beach umbrella) (10). Confetti and clouds of sparkles landed on the letters after every tap; gold stars spun above learned letters (9). An orange-gold ring round the dot looked like a big "O" on the letter. Round bushes with pink dots stood beside the houses. A grown-ups' note was at the bottom of every screen. On a phone, long titles were cut ("Show what you kn…"). | Letters are less than half as thick, with the dot resting on the face; every letter stands still and faces him (Feel, Detective, Sorter, Sound Match, stories, Find the Mistake, Mastery, Train, rain, Practice, Spot the Difference, Dot Builder). The painting behind is much paler and softer. No confetti during play; a few small sparkles just above the letter. A green tick (not a gold star) marks a learned letter. The "look here" ring is thin and pink. No bushes with dots. The grown-ups' note shows only before Play. Titles wrap onto two lines on a phone. | |
| Show what you know (all units) | A basket filled with tiny tumbling letters (a second thing to look at). After a wrong tap the right letter only hopped while the voice explained (16). | No basket: the dots at the top count. After a wrong tap the right letter glows, the hand points at it, "Now you tap …", and he taps it himself before the next question. | |
| Look-Alike Detective (Beis/Veis houses) | The card swayed and flipped round (a mirrored letter) as it flew into the house; little letters piled on the doorstep; a wrong drop got "Try again!" with nothing shown (16). | Still and face-on, no flip, no pile. After a wrong drop: "Beis goes to the house with Mendy", the hand carries the letter halfway there, "Now you!" | |
| Alef-Beis Train | Letters sank into their cars: Alef showed two bumps, Hei lost its leg, Beis's dot was hidden (the reviewer's only 2). The "fill the empty places" round had no "Watch me" (15). A wrong car got words only (16). | Each letter's foot stands on the car roof, whole. The gap round starts with "Watch me": the hand fills the first gap, then "Now you!". After a wrong car, the hand moves the right car halfway, then "Now you!" | |
| Sound Match | On a phone four stands were in two rows seen from above, back letters tiny, front ones tipped (12). A wrong drop got words only (16). | On a phone, one row of four, all the same size. After a wrong drop the hand carries the picture halfway to its letter, then "Now you!" | |
| Mendy's first day | On a phone the big Beis covered Alef (12); at the end Alef was cut at the edge. | On a phone Alef waits small, up high, while Beis and Veis are taught, then all three line up, smaller, all on screen. | |
| Letter rain (bonus) | Falling letters swung and turned; from the side a Beis looked like two letters (12). | They fall straight down, face-on. | |

## Choices made for Esti (a kindergarten teacher's choice; change any of them)
- **The dot stays gold and round.** The whole course teaches "Mendy is the dot", so it keeps its look; everything *else* gold or round near a letter is gone (stars, confetti, fruit, berries, ring garland).
- **No speech bubble for Yaakov's claim.** A bubble showing the letter he claims would turn "is the name right?" into "do the shapes match?". He hears the claim, and the speaker button says it again.
- **Letter rain keeps the Home button hidden while letters fall** (so he doesn't leave by accident with a tap meant for a letter); it is back between rounds.
- **On a phone, Yaakov steps aside while the boy drags the fix** (no room beside the tiles); he comes back when it is fixed.

## Round 2 (a new reviewer, Units 1–2, after the fixes above): what was still wrong, and what changed
| Game(s) | Round-2 finding | Change |
|---|---|---|
| Letter Hunt (scored 1) | On a phone the tiles covered the letters: only the gold dots showed (the flatter calm letters plus the hunt's own extra flattening left them paper-thin against the tile). The sukkah was still busy (fruit bowl, cup, chairs, picture, leaf balls, sun). | No extra flattening; the tile sits a little behind the letter. **New test:** every hidden letter must show blue letter paint on screen (it fails on the old code, passes now). No bowl, cup, chairs, picture, leaf balls or sun in the calm look. Phone letters a little bigger, three tidy rows that never touch (checked by the test, three runs). |
| Every game (shared) | White sparkles still landed on letters (inside Veis, where the dot goes); letters cast letter-shaped shadows that looked like a mirrored second row; gold doorknobs and gold sign frames sat next to letters. | Calm look: no sparkles at all (the chime and the letter's hop are the joy); letters cast no shadow; doorknobs brown, sign frames wood. Only the dot is gold. |
| Feel the Shape | "Watch me" traced only one piece of Alef; the road was faint; the road sat in front of the (now flatter) letter. | The hand traces every piece of the road, lifting between pieces; the road is bright and sits on the letter's face. |
| Mendy's first day | No "Watch me" before the first "Tap Alef!"; on a phone Alef waited very small. | "Watch me. I tap Alef." (hand taps, Alef hops), then "Now you! Tap Alef!"; Alef waits bigger on a phone; a tapped letter hops, never spins. |
| Shloimy at the zoo (and every later story) | "Let's see the animals!" with no animals; on a phone the picture sat on Shloimy's head; waiting letters 25–40 px. | "Let's see what we find!"; on a phone the picture shows on its own beside the people; waiting letters bigger. |
| Sound Match (phone) | Four letters in one row were about 45 px. | Two shelves of two, all at the same distance, about twice as big. |
| Alef-Beis Train | The waiting cars stood in a line that looked like a finished train. | They stand well apart. |
| Letter rain | A wrong tap pushed the letter back up onto the one above it (two letters became one blob on a phone); letters small; help shown too briefly while letters kept falling. | The tapped letter keeps its place; letters bigger; the rain stops longer while the arrow shows the difference; wooden sign frame. |

## Round 2, Units 3–4 and 6–7 (two new reviewers): what changed
| Where | Finding | Change |
|---|---|---|
| Every game where a hand points at a letter (stories, Show what you know, Letter Hunt) | The hand sat on the letter and hid the very part he was told to look at (Nun's flat bottom, Pei's tongue). | A shared helper puts the hand just below the letter, pointing up at it. |
| Every "this one" glow | Pale yellow, invisible on the pale painting. | A clear orange glow. |
| Show what you know, Sound Match | Yud floated high above an empty-looking stand; one stand top was gold under a dot letter. | Every letter stands on its stand; that stand top is green. |
| Sound Match | The picture card covered the progress dots; Chaf, Fei or Kaf appeared over the stands at the end; a white tzitzis vanished on the cream card. | Card lower; the extra letter shows on its own where the pictures show; light-blue card. |
| Stories (Units 2–10) | On a Chromebook the picture sat on the boy's head (turtle on Dovid); no "Watch me" before the first tap; at the end nine letters ran off a phone and 23 letters ran into the progress dots, the last line touching. Lines named things not shown (watering the flowers, a jacket, a pond). | The picture shows beside the people; "Watch me. I tap …" then "Now you!"; the chant row breaks into lines on a phone, starts lower, letters spaced; "Look at all the flowers!", "Ari zips up. Zzzip!", "walks in the park". |
| Look-Alike sorter (Units 3–8) | Label letters sat on the box edge, so the bottom (the whole clue for Nun/Gimmel, Mem/Tes) was hidden; little letters piled off the box; a wrong drop never showed the right box. | White space under every label letter; no piles; the hand carries the card halfway to its box, then "Now you!". |
| Find the Mistake | Thin Vov/Zayin/Yud tiles were hard to grab on a phone; "Look carefully here!" named nothing. | Each tile is a white card (a big target); "Look where the arrow points!". |
| Feel the Shape | The felt road turned gold right beside Pei's dot; "Yud, the little one" while Yud filled the screen. | The felt road turns green; "This is Yud. Feel it!". |
| Letter rain | On a phone letters landed on each other (Tzadik on Kuf), close to the sign; "Catch every Chaf, like challah!" (challah is Ches); "Be quick!". | A new letter falls only into a lane whose last letter is well clear, never while help shows; lanes clear of a smaller sign; "Catch every Chaf! No dot."; "Now you! Catch them!". |
| Letter Hunt sky | The brightest scene of all. | A pale sky; far hills and trees fade softly. |

## Round 2, Units 5 and 9 (two new reviewers): what changed
| Where | Finding | Change |
|---|---|---|
| Every game that teaches Nun (story, sorter, Find the Mistake, Show what you know, Practice, rain, review) | "Nun is flat at the bottom" does not tell Nun from Gimmel: Gimmel's base is flat too; the difference is Gimmel's foot. | "Nun has no foot." everywhere (the arrow already points at that corner). |
| Shared | Confetti could still be called during play; the end-of-word star, the partner links, stand rims, the dot dish and the train couplers were gold. | Confetti only at the end of a game; the star is orange, links grey, rims and dish wood or grey, couplers dark. Only the dot is gold. |
| Partner Match, End of the Word, Spot the Difference, Find the Mistake (fix step) | A wrong drop got words and a short glow. Drop places were faint; cards turned and bobbed. | The hand carries the right piece halfway, then "Now you!". Partner places are clear orange rings; cards stand still. |
| End of the Word | "Now you! Is it the end, or not?" while he must drag. | "Now you! Drag the right one to the empty place." |
| Spot the Difference | A yellow bar in front cut the long legs (and looked like a vowel); "its twin". | A thin grey line behind the letters; "the one just like it". |
| Find the Mistake (Unit 9 words) | Shalom's Shin touched the frame; on a phone the sign ran off the screen; "Watch me" said twice; he could judge the wrong letter. The pole ran between the answer tiles and the buttons (every unit). | Letters closer so the word fits; on a phone the sign is centred and smaller; one "Watch me"; the last letter is marked while he decides; the sign hangs without a pole. |
| Dot Builder in the shul (Unit 9 review) | Flags and lamps everywhere; on a phone the dish stood in front of Shin's foot. | No flags or lamps in the calm look; the dish stands clear. |
| Alef-Beis Train | Waiting cars ran off the screen edge; Kaf/Chaf mix-up got the chant, which can't help. | Cars below the track, all on screen; "Kaf has a dot. Chaf has none." |
| Remember these? | The demo tapped the very letter of the first question. | The demo taps a different letter. |
| Story waiting letters | Pushed against the progress dots. | A little smaller. |

Choice made for Esti: **Shloimy's Shabbos clothes are his white shirt and dark trousers** (normal Shabbos clothes); nothing extra is drawn on him.

## Round 3, Units 1–2 (a new reviewer, new pictures of the current code): 11 of 15 games scored 4; what changed for the four 3s
| Game | Finding | Change |
|---|---|---|
| Mendy's first day | On a phone Tatty hid Alef's leg; the waiting Alef sat on Veis's corner; "Tatty" then "Abba". | Tatty stands clear; on a phone Alef steps away while Beis and Veis are taught and comes back for the row; "Abba means Tatty. Abba starts with Alef." |
| Letter Hunt | Tiles of different sizes, some leaning, some in front of others; a white tablecloth looked like a blank tile; bristling sticks; the first miss showed nothing. | One flat grid of same-size tiles on the back wall (two rows of four; three rows on a phone); no table; one soft green roof; plain wall; the boy beside the sukkah; the first miss already shows a right one. |
| Sound Match | The picture card touched Gimmel's head (did it belong to Gimmel?). | A smaller card, higher, clear of every letter. |
| Alef-Beis Train | Waiting cars stood over the train's cars; nothing marked the empty place; smoke balls beside Alef. | Waiting cars well below the track; a pale empty car marks where the next car goes; no smoke in the calm look. |
| Shared | The dot cast a round shadow (a second dot); the hanging sign cast a floating shadow; "Show the rebbe" on a phone with no rebbe; a dragged letter leaned; multicoloured stand tops; falling letters began behind the title. | No dot shadow; no sign shadow; "Show what you know!" on a phone; letters stay upright; all stands one soft blue; letters start below the progress dots. |

## Round 3, Units 3–6 (two new reviewers): 22 of 32 games scored 4; what changed for the 3s
| Where | Finding | Change |
|---|---|---|
| Find the Mistake (every unit) | He tapped the orange X and heard "Yes! Yaakov made a mistake"; the green check was never shown. | "Right! Yaakov made a mistake."; before his first round the hand shows the green check: "If Yaakov is right, tap the green check." A tall Lamed stays inside the sign; Kuf's smaller size now really applies. |
| Unit 6 look-alikes (story, sorter, Find the Mistake, Unit 7 review) | In this font Kaf's dot sits exactly where Pei's little tongue is, so the gold dot pulled his eye away from the tongue. | **Choice for Esti:** the little tongue is taught on Chaf and Fei (no dots at all): "Chaf has no little tongue. Fei has a little tongue inside." Pei/Fei still teaches the dot. The arrow points at the tongue (or its empty place) on both. |
| Every "this one" glow | The glow was cut by the see-through floor into a box with a hard straight bottom. | The floor no longer cuts it (the glow stays behind the letter; the letter-visible test caught a first try that drew it over the letter). |
| Stories | "Vov says v, just like Veis!" (the computer said "vee", and no Veis on screen); "Challah starts with Ches."; green ticks above letters looked like marks on them. | "Vov says [v]."; "Challah starts with [ch]."; the tick sits under the letter. |
| Remember these? / Show what you know | The demo tapped the first question's answer; the train review's demo never showed a "what comes after" question. | The demo uses another letter; after the train it shows "What comes after Alef? Beis!". |
| Letter rain | A wrong tap described the tapped letter (Nun "has no foot" in a Lamed round); the sign threw a shadow; Lamed poked out of the sign. | "That is Nun. Catch Lamed!" with the arrow on the difference; no sign shadow; a smaller Lamed on the sign. |
| Show what you know (phone) | Small letters low on the screen. | Bigger letters in the middle of the screen. |

**Question for Esti (picture rule, not a clarity rule):** the stories in Units 3 and 7 show **Mommy**, and Unit 5 shows **Bubby** (modest, drawn in code). The picture rules (`docs/HANDOFF-PICS.md`) say boys and men only in 1.0 and 2.0 unless the lesson's creator allows a picture after seeing it. These stories were your choice ("Ari plays in the garden with Mommy", "Eli's picnic with Bubby"), so they were left as they are and are shown to you here: please say "keep" (written as an exception) or "change" (Tatty/Zeidy instead).

## Round 3, Units 7–8 (a new reviewer): 7 of 16 games scored 4; what changed for the 3s
| Where | Finding | Change |
|---|---|---|
| Letter rain (phone) | Two lanes: falling letters touched (Kuf and Tzadik, Sin beside Tuf). | One lane on a phone, never two letters side by side; a bigger sign. |
| The shul (Unit 8) | Sharp and busy: red carpet with gold trim, coloured seforim, a round window like a target ring. | Calm look: the back of the shul fades softly; a pale carpet, no gold trim, no bookshelf or round window. |
| Simchas Torah story | The 4th line of the Alef-Beis sank into the floor; the big letter looked pale under a glow. | The grid starts lower and closer; the glow is gone before every tap. |
| Dot Builder | A wrong dot got words only. | The hand carries the dot halfway to its place, then "Now you! Make it Sin." |
| Look-Alike (Hei, Ches, Tuf) | The Tuf box showed Tuf with a dot, but Suf cards went in it too. | Suf is left out here (the lesson is the foot); "Great job! Leg off the roof, no foot, or a little foot!" |
| Find the Mistake (phone) | Shin, Sin and Tuf cards touched; Sin's dot sat on a seam; Shin's dot on the sign's frame. | Smaller, evenly spaced cards; a wide letter shrinks to fit inside the sign. |
| Letter Hunt (Unit 8 review) | Tall Kuf tiles overlapped the tile below. | Kuf is smaller, so every tile is the same size. |
| Sound Match (phone) | Kuf's roof hid behind the top shelf; the white tzitzis was hard to see. | More room under the shelf; a deeper blue card. |
| Train (phone) | The train he builds was the smallest thing on screen. | The waiting cars are smaller than the train. |

## Round 3, Units 9–10 (a new reviewer): 6 of 17 games scored 4; what changed for the 3s
| Where | Finding | Change |
|---|---|---|
| Shabbos clothes (Unit 9 story) | The plain letter vanished as its Shabbos-clothes letter appeared, so he never saw them side by side. | The plain letter stays beside it while the lines play, and the arrow shows what changed (the long leg, the closed bottom). |
| Spot the Difference | A wrong tap showed nothing; plates under the letters. | The hand shows the place to look on the first miss; no plates, only the grey line. |
| Dot Builder review (Unit 9) | "For Tuf and Suf …" was said over a Shin; Suf misses showed nothing. | Tuf is shown on Tuf ("Watch me … the dot is inside"), then the green check; a miss shows the move, or the check when it is already right. |
| Champion Day | Round coloured balloons under the letters looked like nekudos (at the nekudos gate); the phone wall was squeezed; the warm-up hand came only after two misses. | No balloons in the calm look (the stage and the gate stay); six letters to a phone line with room between; the hand on the first miss. |
| Sound Match: mixed (phone) | Lamed reached into the shelf above. | More room under the shelf. |
| Champion check (phone) | 15 progress dots ran off both edges; wide letters touched. | Smaller dots when there are many; each wide letter shrinks to fit its stand. |
| My hard letters | Small letters in moving see-through rainbow bubbles; a bubble left on the end screen; bubbles under the title. | Bigger letters on plain white discs, rising slower, gone below the title; none left at the end; the first miss lights a right one. |
| Beat the sun | The sun-clock passed behind Pei and its dot; only 1 of 2 progress dots filled. | The sun's path stays high above the cars; both dots fill; "You finished the train! Champion!". |

Partner Match (phone): the five plain letters now stand in two rows (3 + 2), bigger and apart, with their drop rings under them. Not changed (left for the next round): Find the Mistake (Unit 10) has no separate "Watch me" for a wrong-name round.

## Round 4 (new reviewers, the games that scored 3; part 1: 19 games, 9 now score 4): what changed for the rest
| Where | Finding | Change |
|---|---|---|
| Look-Alike (Hei, Ches, Tuf) — scored 2 | With Suf left out, only Tuf had a gold dot, so the dot answered the question instead of the foot (round 3's fix made it worse). | Suf is back in Tuf's box, and that box's label shows **Tuf and Suf side by side**: the little foot is the clue. |
| Alef-Beis Train (Units 2, 5, 8) — Unit 8 scored 2 | Seven waiting cars overlapped and stood over the track; the empty place was nearly invisible; stray shadows on the phone track. | Waiting cars in one row, apart, well below the train; a clear orange empty car marks the next place; cars cast no shadows. |
| Letter Hunt | The hand under a tile covered the tile below. | The right tile glows; no hand over the grid. |
| Feel the Shape | Yud came in high and ran under the title. | Every letter is centred on its own shape. |
| Letter rain | A wrong tap showed no right letter; a tall letter could fall close above another. | While the rain is still, the hand shows one to catch; more room between letters in the lane. |
| Dot Builder | Taking the dot out (Suf) was only told; the check button only hovered; faint grey rings. | "Watch me … I take the dot out"; "Watch me. It is Suf already. I tap the green check."; clear orange rings. |
| Many progress dots | 13–15 dots wrapped into two rows on a phone. | Smaller dots in one row. |

## Round 4, part 2 (15 games, 7 now score 4): what changed for the rest
| Where | Finding | Change |
|---|---|---|
| Find the Mistake (every unit) | The hand pressed the orange X with no words; "Tap yes or no" with no yes/no on screen; "Right!" as praise in a unit that teaches the dot on the **right**; a wrong answer about a sound got no second try; the dot was ringed when the mistake was the sound. | "Yaakov is wrong. I tap the orange X."; "Now you! Green check, or orange X?"; "Good job!" / "Good listening!"; a second try after a sound mistake; no ring on the shape in a sound round; "It is Beis. But Beis says [b]!". |
| Stories | Waiting letters sat under the progress dots and touched on a phone; Mendy stood on Tuf's foot; the plain letter hid behind the Shabbos table; "stops at the line" with no line. | Waiting letters lower and further apart; the people stand clear of the big letter; the plain letter above the table; "Vov is short." / "Reish is short." (Spot the Difference keeps its drawn line). |
| Dot Builder review | The dot in its dish sat beside Tuf on a phone; faint rings on a phone; Suf never shown in the review. | The dish in front, below the letter; strong orange rings on every screen; the review shows taking the dot out and pressing the check. |
| My hard letters (phone) | Neighbouring discs overlapped; bubbles started cut off; the end line pointed to the wrong next game. | Two lanes, smaller discs, no sway, bubbles start on screen; "Great practice! You know your hard letters better now." |
| Beat the sun | The sun sank toward the cars. | It slides across high up and never sinks. |

## Round 5 (a new reviewer; 9 games that had scored 2 or 3): 7 now score 4; what changed for the other two
| Game | Finding | Change |
|---|---|---|
| Look-Alike (Hei, Ches, Tuf) | Tuf and Suf touched on their shared label, feet on the box edge, one arrow for two letters; the first card's big gold dot outshone the foot. | Tuf and Suf apart on the label, feet well above the edge, an arrow at each foot; the first card in Tuf's box is Suf (no dot), so the foot is all he sees. |
| Alef-Beis Train (Unit 8) | A Shin/Sin mix-up said "Sin has a dot. Shin has none." (wrong: both have a dot); the waiting row reached the engine; a tap on a right car in the mix-up round showed nothing. | "Shin’s dot is on the right. Sin’s dot is on the left."; the waiting row moves left, clear of the engine; the first wrong tap already shows a mixed-up car ("This one is mixed up. Now you!"). |

## Round 5, part 2 (9 games; My hard letters now 4): what changed for the rest
| Where | Finding | Change |
|---|---|---|
| Story end (every unit with a long Alef-Beis row) | He tapped tiny, touching letters in the long rows. | After the chant, only this unit's new letters come back, big, in one row, and he taps those. |
| Story waiting letters | On a Chromebook they sat on the big letter's corner; on a phone Shin and Sin touched. | On a Chromebook they wait in a row on the right, beside the big letter; on a phone a learned letter steps away until the chant. |
| Dot Builder | On a phone the dish hid Tuf's foot; an empty ring stayed inside Tuf; the help carried the dot halfway and back; a Tuf/Suf task could start with the dot already in. | The dish at the lower right, clear of the letter; the inside ring shows only while he carries the dot; the hand carries it all the way; every Tuf/Suf task starts from the dish. |
| Find the Mistake (Shin, Sin) | The letter was shrunk to fit; its dot was a speck. | Wide letters get the wide sign, full size, the dot well inside the face; the cards include the dot with room above it; no sign shadow. |
| Find the Mistake (Unit 10) | The wrong-name kind (with its drag) was never shown. | A second "Watch me": "This is Daled, not Reish!" with the hand dragging the fix. |
| Partner Match (phone) | Long legs hung onto the next row. | More room between the rows; the waiting letters lower. |
| Beat the sun | On a Chromebook the sun was off the top of the screen; the seventh waiting car was cut at the edge; waiting cars bigger than the train's. | The sun slides under the title bar; the waiting row fits; waiting cars smaller than the train's. |
| Shabbos table (phone) | The big letter covered the table. | No props beside the big letter on a phone. |

## Round 6 (a new reviewer; 12 games): 7 score 4; what changed for the other 5
| Where | Finding | Change |
|---|---|---|
| Dot Builder (Unit 8 and the Unit 9 review) | Every Suf task was "already right", so he only tapped the big green check; nothing showed where Tuf's dot goes; the dot was small on a phone. | **Choice for Esti:** every Tuf/Suf task is one clear move: Suf starts with the dot inside (he takes it out), Tuf starts with the dot in the dish (he puts it in); no check button in the calm look; the place inside Tuf shows whenever the dot is out; a bigger dot on a phone; the four tasks are mixed. |
| Look-Alike (Hei, Ches, Tuf) | "Each one goes in its own box" while Tuf and Suf share a box. | "Put each one in its box." |
| Partner Match | Waiting letters stood right under the rings (looked already matched); a placed letter's roof hid behind the bar; the help carried only halfway (on a phone, onto a wrong ring). | Waiting letters well below the rings; placed letters lower; the hand carries all the way into the right ring. |
| Unit 10 bonus train | "Before the sun goes down" while the sun never set. | **Choice for Esti:** no sun race in the calm look; the game is now called "Bonus: the long train". |
| Find the Mistake | "Good job!" right after the grown-up's own demo. | "See? Yaakov made a mistake." |
| Story ticks | A tick under a long-legged letter crossed its leg. | The tick sits under the letter's real bottom. |

## Round 7 (a new reviewer; the last 5 games): 3 score 4; what changed for the other 2
| Game | Finding | Change |
|---|---|---|
| Dot Builder | Sin's left-head dot was only told, then asked first; empty orange rings stayed beside a finished letter; no "Now you!" before the Tuf/Suf tasks. | "Watch me" for Sin too (the hand puts the dot on the left head); the rings show only while there is a dot to place; "Now you!" before the Tuf/Suf tasks (and in the review). |
| Partner Match | On a Chromebook the waiting letters' long legs ran off the bottom; on a phone they were small and bunched. | The camera shows a little more floor, the waiting letters whole with their legs; on a phone bigger, in two clear rows. |

## Round 8 (2026-11-30, a new reviewer; the last 2 games plus Partner Match): Partner Match 4; Dot Builder and its review 3, fixed
| Game | Finding | Change |
|---|---|---|
| Dot Builder (Unit 8) and Review: Dot Builder (Unit 9) | In "Make it Suf!" the only orange ring lit up *inside* Tuf (the one wrong place) while he carried the dot out; the dish, the right place, had no ring. A boy who let go without moving the dot heard only "Move the dot!": no rule, no hand, no count toward help, so he could loop for ever. | The ring marks only the right place: on the dish for Suf, inside the letter for Tuf. Letting go without moving the dot is a miss: "Suf has no dot. Put the dot in the dish!" / "Tuf's dot goes inside the ring!", the hand carries the dot there, then "Now you! Make it Suf." (two misses turn on the glow help). Pictures: `before-dotbuild-suf-ring-phone.jpg`, `after-dotbuild-suf-ring-phone.jpg`, `after-dotbuild-tuf-ring-phone.jpg`, `after-dotbuild-stuck-help-chromebook.jpg`. |

## Round 9 (2026-11-30, another new reviewer, full look, Chromebook and phone, a wrong head, a wrong place and a stuck move): Dot Builder 4, Review: Dot Builder 4
Small things the reviewer listed for games already at 4:
- **Fixed:** the help hand's fingertip landed about 39 px right of the spot (on a phone, the Suf help ran off the screen); now the fingertip is on the dot, as everywhere else (`handBelow`). The help carry is slower (1.2 s, then a 0.6 s hold), like the "Watch me". Pictures: `after-dotbuild-stuck-help-phone.jpg`, `after-dotbuild-wrong-head-help-phone.jpg`.
- **Seen, not changed:** a stuck move on Shin/Sin still hears "Put the dot on top of a head!" (it says what to do, without the hand); the review shows Sin, Tuf and Suf again but not Shin (Shin is the first thing taught in Unit 8); right and left are words only.

## Final scores (every Kriyah game, Units 1–10)
Each round re-scored, with a fresh reviewer, only the games still under 4 (as the headings above say):
- Round 3 (all 80 games, new pictures): 46 scored 4 (11 of 15, 22 of 32, 7 of 16, 6 of 17).
- Round 4: part 1, 9 of 19 now 4; part 2, 7 of 15 now 4.
- Round 5: 7 of 9 now 4; part 2, My hard letters now 4.
- Round 6: 7 of 12 now 4. Round 7: 3 of the last 5 now 4.
- Round 8: Partner Match 4; Dot Builder and Review: Dot Builder fixed. Round 9: both 4.

**Every one of the 80 Kriyah games now scores 4 or more.** None reached 5: each reviewer still listed small things (above).
