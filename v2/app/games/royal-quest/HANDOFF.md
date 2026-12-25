# Royal Quest (ADV-ROYAL-QUEST): HANDOFF

Adventure #10 of Meir's 20 (docs/v2-all/GAMES-2-REBUILD.md), in his words: "Royal Quest: Adventure exploration: castle and kingdoms; reading comprehension unlocks discoveries, quest choices."
Skills: Reading Level 4, as v2/app/reading/r4-*.js teach them:
- r4-1 (RDG.L04.01) "I can prove my answer with a sentence from the story."
- r4-2 (RDG.L04.02) "I can find why a person in the story does something."
- r4-4 (RDG.L04.04) "I can tell what the story does not say, from its clues."
- r4-6 (RDG.L04.06) "I can tell the steps of a process in order."

## What a boy does
He is the king's young messenger on a side-scrolling kingdom road with parallax depth:
- the sky and clouds;
- the far hills, from the library panoramas (meadow, forest and river hills);
- the castle wall with towers, the forest, or the river with its mill;
- the road, and grass in front.

The time of day moves with him: morning at the gate, midday on the road, sunset at the mill. He walks (arrows / A D / the pad), jumps fences and puddles (Up / W / Space), and collects the king's seals, some only reachable by jumping. At each stop he reads a scroll, and the reading is the move:
- **The Gate of Proof** (r4-1): each sentence of the story hangs on the wall as a numbered banner. He walks to the one that PROVES the claim and presses Up, or taps the sentence. The look-alikes are true but don't show it. A wrong banner falls and is crossed out; the proof raises the portcullis and he walks through. The proof sits at every place, 1st to 4th (3/3/2/4 of the 12 stories).
- **The Road of Reasons** (r4-2 why, r4-4 what the story doesn't say): three arches, three roads. The right one takes him into the distance. A wrong one takes him to the brambles and back, with its own line pointing back to the clue. Each wrong road is either a detail the story says that isn't the reason, or a guess the story gives no clue for.
- **The Mill of Steps** (r4-6): four lettered crates; he loads the cart in TIME order. Half the stories use first / then / next / last. The other half use before / after and name the steps out of time order; the step named first in the words is the look-alike, and the game says so. The full cart rolls to the mill and the waterwheel speeds up.

36 stories of our own (12 a realm), each at most 45 words with sentences of 10 words or fewer; boys and men, a kind king, frum life (Shabbos, challah). Numbers 1-4 choose too (he walks there first).

## Shared pattern (as in Astro / Deep Sea)
- Watch me (he walks and chooses by himself), then Together (unpaid; the first How-to step plus "Now you try"), then 5 scrolls, then a fresh story of each kind he missed (practice, unpaid).
- A wrong choice is crossed out and he tries again (unpaid). Two wrong on one stop show the answer. The same slip twice opens How to do it.
- The lantern hint (H) is earned after 3 first tries, at most 2. It gives the first How-to step only, never the answer, and that stop is unpaid.
- Pause on P / Esc and when the tab is hidden; Calm option. Best stars, seals and scrolls are kept in localStorage.
- On a phone the road drops low while he walks (pad at the bottom) and rises above the card at a stop, where a tapped choice walks him there.
- Money only through STAGE.right / STAGE.wrong; the server sets every amount (src/V2Money.js id 'royal-quest').
- Art from the library only: game-race-pano-meadow, game-race-pano-forest, game-river-pano-day (world), core-gm-castle, autumn-forest-path-red-leaves, game-river-timber-yard (opening), bake-shabbos-street (payoff). Sounds: royal-step-gravel, game-sfx-gate, game-sfx-water, royal-coin-ting, game-music-kingdom and others. People, castle, arches, crates and mill are drawn in code. The guard carries a lantern, not a weapon.

## Proof
`node v2/tests/royal-quest.js`: 11 ok, 0 fails.
- **Bank:** the rules above, all 36 stories dealt, right road 32/35/34%.
- **Idle and pause.**
- **Fence:** blocks him until he jumps.
- **Gate:** a look-alike is crossed out and the gate stays shut; the proof opens it and he walks through.
- **Road:** brambles and back on a wrong arch; all the way in on the right one.
- **Mill:** the words-first step is named; loading in time order only; unpaid after a miss.
- **Robot, whole quest:** real keys, 2 misses named and practised; pay 46 = 13 x 2 + 20 streak bonus.
- **Lantern hint.**
- **Phone 390:** everything on screen, no scrolling.
- **No page errors.**

Looked at 1366 and 390: title, road walk, gate miss, road right (into the arch), mill loading. Speed: headless with the processor slowed 4x, 42 / 39 / 40 fps (gate / road / mill).

## Open
1. A fresh cold play and review (REV-ADV-ROYAL-QUEST) by a seat that did not build it, including a reading teacher's eye on the 36 stories.
2. COORD: Reading Level 4's game half today is The Word Tower (key words) in v2/app/stage/plan.js. Royal Quest practises r4-1, r4-2, r4-4 and r4-6 themselves; wiring HALF.map is COORD's call.
3. Not yet: r4-3 (phrases), r4-5 (message), r4-7 (biography card) and r4-8 (summary) have no realm; a fourth realm (the Throne Room: the message of a story) is the natural next one.
4. Real Chromebook fps not measured.
