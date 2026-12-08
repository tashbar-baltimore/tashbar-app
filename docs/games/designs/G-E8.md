# G-E8 The Game Duel: two boys race on any game's level (design page, gate 1)

Row G-E8 on `docs/games/BOARD.md`: "Duel: the Chavrusa Arena (`src/Arena.js`) uses every game's items, so two boys can duel on any game skill." Engine E8 in `docs/GAME-PLAN.md` section 4: "Chavrusa Duel, 2D (the Arena we have), 10 per duel, any bank, two boys."

**What was asked, in one line:** the Arena we already have, with the questions of every live game's levels, so two boys can duel on a game skill.

**What it is not:** not a new world, not a new practice game, and never his practice line. The game (Sky Bridges, Word Tower, ...) stays his practice; a Game Duel is the chavrusa showdown on what both boys already practise there. It is the one place in the games where he races another boy, and only because he chose to (master prompt 2.0, Part 8: "he races his own best, never other boys, unless he chooses a duel").

## 1. The mechanic in one sentence

The host picks one of his game levels (say "Times 7" from The Sky Bridges); the server deals both boys the same 10 items of that level, and each right answer lights his candle and moves his score on the duel board, so the fact itself is the move, exactly as in the game, but now head to head.

## 2. The rungs (copied from the games, which copy the ladder)

A Game Duel has no levels of its own. Its "levels" are the live games' levels, in each game's ladder order, so B11 holds by construction:

| Game (row) | Levels a duel can use | Rungs (skill ids, `src/Placement.js`) |
|---|---|---|
| The Sky Bridges (G-CORE, G-E1G) | A1-A6, S1-S2, M1-M9, MX, D1-D2 | MATH.OPS.L03.03, L04.04, L04.05, L04.06, L04.01, L04.02 (division: evidence only, as in the game) |
| The Word Tower (G-E1W) | L1, T1-T2, W1-W2, L2, P1-P3, N1, S1-S3, R1-R3, F1 (N2 and F2 held out: see below) | READ.PHON.L02.04, READ.FLU.L02.01, READ.VOC.L02.01, READ.PHON.L03.03, READ.VOC.L03.01, READ.PHON.L04.01, READ.VOC.L04.03, L05.01, L06.01, L06.02 |
| every later game | every level, once the game adds its `duel()` hook (section 6) | its own rungs |

**Each level's rung, rung name and teaching lesson** are exactly those on the game's own design page, which copied them from the ladder: The Sky Bridges in `src/GameSky.js` (levels A1-D2, each with its `skill`) and the gap map's rung list (`gcLadder`, staff Curriculum > Games), The Word Tower in `docs/games/designs/G-E1W.md` ("Skills (ids) and what the game may master", and "The chapters"). The duel adds no level, changes no order and shows the level by the same name as the game, so a boy and his rebbe see the same rung in both.

**The ladder rule for two boys:** a duel uses ONE level, and only a level both boys have reached in that game: one they built, mastered or were placed past, or the level they are on now. The host sees only his reached levels. When the guest types the code, the server checks the guest too; a guest who has not reached that level gets a kind "This duel is on Times 7. You have not reached it in The Sky Bridges yet. Ask for one you both did!" and is not joined. So no boy ever meets a later rung in a duel.

**No rung is skipped:** every level of every live game is offered (to the boys who reached it). Nothing is left out.

## 3. How it differs from every live and claimed game

- Kind of play: a live head-to-head showdown on two Chromebooks with a 4-digit code (the only two-boy game). Every other game is one boy, his own best.
- Place: the Chavrusa Arena in the Golden City (`docs/WORLD.md`), the Arena page that is already live (`src/ShCity.html`, place `arena`). No new world, no new art.
- Story shape: kinas sofrim (Bava Basra 21a): a showdown, then the winner teaches his chavrusa what he missed and both say Yasher koach. Already live.
- It is not a skin on a live game: it adds no new scenes; it lets the existing Arena use the games' items.

## 4. The screens (the Arena's own, already live) and what is new

The Arena already has: subject pick, topic pick, Lightning toggle, Makshan mode, the code screen, the 3-2-1 countdown, the duel board (two podiums, candles, score, power-ups, cheers), the drum-roll reveal, the review of what each missed, "He taught me", the handshake, rematch, challenges by code.

New:
1. **A "Games" tile** first on the Arena's subject screen (only when he has reached at least one game level): "🎮 Games: duel on a level you reached".
2. **The game level pick:** one card per live game he has played, with his reached levels in the game's order, named as in the game ("Times 7", "Twin lock: same meaning"), his current level marked "Now". One tap opens the duel (classic or Lightning, as today).
3. **The duel itself** runs on the Arena's board, unchanged, with the game's question text (from the game's `duel()` hook) and its 3-4 answer tiles.
4. **Rematch** deals a fresh 10 from the same level.

Game levels are offered in **classic and Lightning duels only** (review 2026-12-08). Makshan mode, the Shtender duel (one Chromebook) and the Challenge (ghost race) need the right answer on the page or skip the guest's level check, so they stay on topics, as today; none of them was asked for.

## 5. One duel, second by second

- 0-4 s: code shown, the chavrusa types it, the server checks his level, 3-2-1.
- 4-70 s (classic): 10 items, about 4-6 s each with the 1.3 s pause between them; his candles light, the other boy's candles light as he answers (poll every 1.5 s).
- Lightning: up to 20 items in 75 seconds.
- End: drum roll (1.7 s), the winner, the review of misses with the right answer, teach, handshake, rematch.

Answers per minute: classic about 9-12; Lightning 12-16. (E8 in the plan: "10 per duel". A duel is a short showdown, not his practice; B1's 12-a-minute is met in Lightning. The classic duel's 1.3 s pause between questions is the live Arena's and is an exception to B1 for a showdown: written here so the HoS sees it.)

## 6. Every item kind, and how its answer is checked

The server builds every question; the page never chooses the right answer (today a topic duel takes the right index from the host's page; a game duel does not). For each item the server:
1. takes the item from the level's own list (`gcItemsOf_`),
2. gets the ONE right answer from the game's own `answer(lv, d)` (the same function that checks his game answers),
3. asks the game's `duel(lv, d)` hook for the question text and the wrong choices,
4. drops a wrong choice that equals the right answer (after `gcSame_`, or the same word in other capitals); an item left with fewer than 2 wrong choices would be skipped, and the test proves that never happens: every item of every level (1,170 today) makes a question with the right answer exactly once,
5. shuffles the choices and keeps the right index on the server (as every Arena duel does).

| Game | Item kind | Question text | Wrong choices | How the answer was checked |
|---|---|---|---|---|
| Sky | `+` [a, b] | "a + b = ?" | 3 drawn at random from right ± 1, ± 2, ± 10 | right = `answer()`; the test works out every fact text and checks it equals the right answer |
| Sky | `+?` [a, 10] | "a + ? = 10" | 3 drawn from 10 - a ± 1, ± 2, and a itself (the boy who copies the number) | same test |
| Sky | `-` [a, b] | "a − b = ?" | 3 drawn from right ± 1, ± 2, and a + b (added instead) | same test |
| Sky | `×` [a, b] | "a × b = ?" | 3 drawn from the neighbours in the table a × (b ± 1), (a ± 1) × b, right ± 1, ± 2, a + b | same test |
| Sky | `÷` [a, b] | "a ÷ b = ?" | 3 drawn from quotient ± 1, ± 2, and b | same test (division: evidence only, as in the game) |

| Tower (2026-12-08, the Tower's 2.0 doors) | every lock kind: `end`, `endw`, `spell`, `name`, `odd`, `tile`, `part`, `pmean`, `lit`, `twin`, `pair`, `root`, `rootw`, `pairf`, `fkind` (a mixed level's item carries its kind first) | the game's own words, e.g. "Which ending fits? Yesterday, Dovi jump___ over the log.", "Which spelling fits? The dog ___ very big.", "What two things are compared?" | the item's own other keys (`CH` in `GC_GAMES.tower.duel` names each kind's key fields) | the game's own `answer()`; each wrong key was checked when the item was made; the test checks none equals the right one |
| Tower | `flash` (the word shows for a moment) | not a duel question: a flash needs the timed show | | |
| Tower | `say` (N2) and `fmean` (F2): what a saying or comparison means | held out of duels: the right meaning is the single longest choice in 47% (N2) and 92% (F2) of items, so a boy could win by length (issue #1354). The test lets them in once that is fixed | | |

For every Sky item the pool is cleaned first: never below 0, never the right answer, no duplicates (so 0 × 0, 7 × 7, 10 − 0 and 10 − ? never repeat or give themselves away). Then the server first picks at random how many wrong answers sit BELOW the right one (0 to 3, as far as the pool allows) and draws them from each side, so the right answer's place among the four numbers gives nothing away (review 2026-12-08: "right ± 1, then ± 2" always put it second). The test deals every item 5 times and fails if any place holds the right answer more than 40% of the time (today about 27 / 30 / 28 / 14%).

A new game joins by adding `duel: function (lv, d) { return { q: '...', o: ['wrong', 'wrong', ...] }; }` to its `GC_GAMES` entry (one line in `docs/games/CORE-API.md`). A game without it is not offered in the Arena.

## 7. The lines nobody crosses

- **L1 money and mastery:** a Game Duel pays no money and masters nothing (a duel never calls `gcSave`, so it never changes his game, his rounds or his mastery). It earns only Arena points, as every duel does today (`arPoints_`, server side, capped at 12 duels a day and 4 with the same chavrusa). Nothing new is paid.
- **Evidence:** the Arena page writes each answer as evidence under the level's skill (or the game's `skillOf`), phase `arena`, as it does for every Arena answer today. The teacher's games gap map reads only phase `game` rows, so duel answers do not show there; they show where Arena answers already show. It never changes his game state.
- **L2:** the server re-checks every answer (section 6). A wrong key is the worst bug; the test solves every item.
- **L3:** the live games in it have no Kodesh items. A Kodesh game that adds `duel()` later brings its own REVIEW line.
- **L5:** buttons only from the kit (the Arena already uses `TLK`); no money on any screen; Kindergarten and Grade 1 boys have no games, so no Games tile.
- **L6:** no screenshots stored in the project; no real names (the Arena shows first names only, as today).

## 8. The bar, for a duel

| Bar | How |
|---|---|
| B1 | Lightning 12-16 a minute; classic 9-12 (a showdown of 10) |
| B2 | the level is one he reached, so it is at his level or just behind it |
| B3 | the Arena already answers in under 100 ms with sound and colour; the review shows each miss with its right answer |
| B4 | the Arena's question card; game items are short (a fact, one sentence) |
| B5 | read-aloud on the question card, as in the Arena now |
| B6 | nothing new drawn; the Games tile and level cards are button-kit cards |
| B7 | 2D, no new files over a few KB |
| B8 | Arena points, titles, trophies and quests (live); a game level duel counts for the "two subjects" quest under its game's subject |
| B9 | kinas sofrim: win, teach, shake hands (live) |
| B10, B12 | the Arena's live look; nothing new to approve |
| B11 | one level, both boys reached it (section 2) |

## 9. Gates for this row

The Duel adds no world and no art, so gate 0 (the kit) and gate 2's new look do not hold it up. Gate 2 here is the first real duel on game items, played by two made-up boys at both sizes; gate 4 is the same with three boys (Grade 3, 5, 7) on levels each reached; gate 5 the two fresh reviews; gate 6 the HoS's look page and `hold` until he says yes (first pull request for this game).

## 10. Files

- `src/GameDuel.js` (new): `arGameLevels(token)` (his reached levels in every duel game) and `arGameOpen(token, pack)` (`{ game, lv, mode, av }`: checks on the server that the HOST reached the level, builds the duel and opens it through the Arena's own opener, storing `game: { id, lv }` in the match); `gdCanJoin_`, the guest check `arJoin` calls. The duel's subject (for the Arena quest "two subjects") is the first part of the level's skill id (MATH, READ).
- `src/Arena.js`: `arOpen` split so the server-built pack uses the same opener; `arJoin` calls the game-level check when the duel has a game.
- `src/GameSky.js`, `src/GameTower.js`: the `duel()` hook.
- `src/ShCity.html`: the Games tile and the level pick.
- `src/ApiRoute.js`: allow the two new calls.
- `tests/lib/gameduel.js`: every item of every level of every duel game: the right answer is a choice exactly once, no wrong choice equals it; the guest check; no money; the page shows the Games tile and opens a duel as a made-up boy.

## 11. HoS questions

None yet.
