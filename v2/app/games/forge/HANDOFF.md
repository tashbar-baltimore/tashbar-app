# Wordsmith's Forge — HANDOFF (seat ADV-FORGE)

- **Seat:** ADV-FORGE, session_013cXNjcWtSdwoUcTKJdD8a4, lock `claude/claim-adv-forge`, work branch `claude/relaxed-gates-aphju9`. Not self-cleared; needs a fresh reviewer (REV-ADV-FORGE).
- **What Meir asked (GAMES-2-REBUILD.md, adventure #13):** "Wordsmith's Forge: Crafting adventure: roots/prefixes/suffixes/spelling construct equipment; use in distinct missions." Plus the DEC25 depth directive (MONDAY): not a flat quiz reskin; 6–10 catalog features across 4+ categories, at least 2 new skill actions, three different mission states, replay, honest credit.
- **Skill:** word parts, from Mrs. Khaver's Words Books: Level 5 Unit 17 (un, dis, non, re, under, sub, mis) and Level 4 Unit 6; Level 5 Unit 21 (ly, ful, ion, ous, ic, able, ty, ness: the spelling change at the join) and Level 4 Unit 28; Level 5 Unit 26 (the roots port, spect, tract); Level 5 Unit 27 (uni, bi, tri). Today those units' game is a generic Snowline round (ski the gates).

## The game (one page)
He is Reb Yona the smith's helper, in a courtyard village in the hills: the forge at the back (hearth with glowing coals, the anvil, three racks of word parts: front parts on the left, base words at the back, endings on the right), houses round it, a stream to the east. He walks (arrows / WASD; a touch pad on a phone); a compass names where to go next. Villagers wait by their houses with an order (a glow ring). Three jobs, three different things his hands do, and each one is the word skill:
- **BUILD (meaning → parts):** "I need a word that means not honest." He walks to the racks, takes the parts that mean it (1–6 at a rack; Backspace puts one back), carries them (two at a time, three with Big tongs) and joins them at the anvil. Wrong parts forge the wrong word, red on the anvil ("inhonest is not a word. Say dishonest." / "re means again. You need not: un.").
- **STAMP (spelling at the join):** a hot bar comes in: "happy + ly". He stamps the whole word letter by letter on the bar (keyboard or the letter keys). The bar shows each letter; a wrong one is red, and the line names the change ("Change the y to i. happily.", "Keep the e.", "Drop the e.", "usual ends with l. Add ly: two l’s.").
- **SPLIT (find the base):** a broken tool comes in with a long word on it. He moves the chisel between letters and cuts at the joins (un | kind | ly); the parts light up in their rack colours.
Each word forged right is carried to the chapter's repair and fitted, piece by piece, in the world: Chapter 1 the bridge over the stream (6 planks), Chapter 2 the mill wheel (6 paddles; at the end it turns), Chapter 3 the village gate (6 stones and the beam), Chapter 4 the road lamps (6 lanterns, evening light). Two rounds of three orders, then the repair comes alive.

**Watch me:** Chapter 1 opens each kind once with Reb Yona doing it at the anvil (the meaning of each part, the join, or the base word and the cuts); unpaid, then the same villager gives him a fresh one.
**A miss:** the anvil shows what he made (red letters), one short line names the slip (10 words or fewer, from bank.js), How to do it shows the steps, and he does the same job again (practice, unpaid). The same slip twice opens the steps by itself. **Every kind he missed comes back** after round 2 with a new word ("Once more").
**Replay and earned gear (changes play):** 2 stars in Chapter 1 earns **Big tongs** (carry three parts, so three-part words take one trip); 2 stars in Chapter 2 earns **Quick boots** (he walks faster). Chapters open at 2 stars on the one before, or straight from a lesson link (`?skill=WS.G5.U21` as HALF makes it, or `?unit=g5-ws21`). Every run deals new words.
**Money:** STAGE.right / STAGE.wrong only; pay shows "preview" until COORD adds `forge` to src/V2Money.js.

## Catalog features chosen (GAME-FEATURE-CATALOG.md) and why
| ID | Feature | How it is used here |
|---|---|---|
| 001 / 002 | Free movement, objective markers | he walks the courtyard; glow rings and the compass say where (villager, rack, anvil, the repair) |
| 005 | Carry / inventory with limits | the parts in his hands (2, or 3 with Big tongs); the forged word carried to the repair |
| 010 | Craft from parts | the word is made from its parts at the anvil; the right parts are the right meaning |
| 016 / 011 | Build-and-fix progression in the world | the bridge, the wheel, the gate, the lamps grow piece by piece and come alive |
| 026 / 028 | Responsive scenery, time of day | each chapter its own light (morning, noon, golden, evening for the lamps) |
| 037 | Different mission states | build / stamp / split: three different hand actions |
| 054 / 057 | Watch me, shown mistakes | Reb Yona shows each kind once; a miss is shown red on the anvil and named |
| 063 / 065 | Earned gear that changes play | Big tongs (carry 3), Quick boots (walk faster) |
| 014 / 081–083 | Replay, chapters, lesson link | four chapters, new words each run, stars, a lesson opens its own chapter |

Rejected as noise: timers, lives, a shop, random loot. Nothing runs on a clock.

## Academic audit (done, in bank.js)
- Every build and split word is exactly its parts joined; every part's meaning is the one the unit teaches (un/in/dis/non = not, re = again, mis = wrong, under, sub; port = carry, spect = look, tract = pull; trans = across, ex = out, im = in; uni/bi/tri = one/two/three). `dis` in *distract* and `sub` in *subtraction* mean "away", and the slip line says so.
- Removed while auditing: *suspect* (it is not sus + spect: that would spell "susspect"), *spectacle* and *overwhelm* (their other part is not a word the boys know), *uniform* (the meaning line was not plain), *replenish*, *unchanged*, *triple*, *binoculars*, *unison*, *unify* (parts not taught as parts).
- Stamp slips are found from what he typed: a lost double letter, a kept y, a kept or dropped e, an extra letter.

## Files
- `bank.js` (words, rounds, slips, How to do it), `world.js` (the courtyard, forge, racks, villagers, the four repairs), `game.js` (the play), `index.html`, `forge.css`.
- New shared models (made in code, `tools/game-art/models.js`, catalog rows added): game-anvil-2, game-hearth-2, game-rack-2, game-bar-2, game-chisel-2, game-wheel-2. Everything else is the library (houses, shul, pines, rocks, ferns, men and boys, stones, planks, boards, lanterns; the GAME-TEX paintings; the meadow sky).
- Test: `v2/tests/forge.js` (runs in the kit by itself).

## Checks (how to run)
`node v2/tests/forge.js` (SHOTS=<dir> saves the looks). Last run: **10 ok, 0 fails**:
- bank: 9,600 dealt orders: every word its parts, every right part on its rack, every cut between parts, every slip in 10 words or fewer;
- idle 90 s: no pay, no order, nothing made; pause stops him while the arrow is held;
- Chapter 1 by a robot with the real keys: 2 Watch me unpaid; a wrong prefix and a wrong cut, each named with the game's line, How to do it, done again unpaid; both kinds came back; 6 planks; pay = first tries; payoff; end card;
- Chapter 2 all right: 4 stamped words with their spelling change, 3 stars, the wheel turns, Big tongs carry 3;
- Chapters 3 and 4 all right: six stones on the village gate (and its beam), six lamps lit on the road at evening;
- P is a letter while stamping (found by the robot: 'respect' could not be typed because P paused the game; now Esc pauses while stamping);
- the lesson link HALF makes (?skill=WS.G5.U26) opens Chapter 3;
- 390 x 844 touch: the walk pad and the rack's parts on the screen.
Screens looked at (1366 and 390): title, the finished gate, lamps and bridge, Watch me, rack, join, miss, How to do it, split, stamp, bridge fit, mill wheel, payoff, end card, phone walk and rack.

## REV-ADV-FORGE fixes (review of a1cae2c93: NOT PASSED, 2 MUST, 5 SHOULD)
- MUST-A1 fixed: inspect and inspector use `in = into` (not "not"); distract's split uses `dis = away`, respect `re = back`, subtraction `sub = under or away` (Chapter 1 taught sub = under). The test now fails any Chapter 3 or 4 part taught as "not".
- MUST-A2 fixed: the stamp bar is always 14 letters long and shows only the letters he has typed (no empty slots), so its length never gives the spelling away. The test checks it: 0 letter places before typing, exactly his letters after.
- SHOULD fixed: the split panel no longer says how many cuts (the count is in How to do it); a "not" build's How to do it says "Say each: unhonest, inhonest, dishonest. Which is a real word?"; the stage's generic praise replaces "You saw unicycle!" (the forge says the word itself).
- SHOULD noted: Chapter 4 (uni, bi, tri) has build and split orders only: no stamp, because those words have no spelling change at the join.
- `node v2/tests/forge.js`: 11 ok, 0 fails.

## Next (exact)
1. A NEW fresh independent reviewer (not this session, not the REV-ADV-FORGE reviewer): REV-ADV-FORGE-2 at the new exact SHA: check MUST-A1 and MUST-A2, cold play one chapter at 1366 and 390.
2. COORD: add `forge` to `src/V2Money.js` and decide the HALF.map lines (suggested, replacing the Snowline rows for these units):
   `'g5-words/ws17': { game: 'forge', name: 'Wordsmith’s Forge', skill: 'WS.G5.U17', does: 'forge words with un, dis, re and more' }`,
   `'g5-words/ws21': { game: 'forge', name: 'Wordsmith’s Forge', skill: 'WS.G5.U21', does: 'stamp words with endings, the spelling change at the join' }`,
   `'g5-words/ws26': { game: 'forge', name: 'Wordsmith’s Forge', skill: 'WS.G5.U26', does: 'forge words with port, spect and tract' }`,
   `'g5-words/ws27': { game: 'forge', name: 'Wordsmith’s Forge', skill: 'WS.G5.U27', does: 'forge words with uni, bi and tri' }`, and the same for `g4-words/ws6` (WS.G4.U06) and `g4-words/ws28` (WS.G4.U28).
3. Art order (not blocking; written, not sent): a recorded anvil clang (two strikes) and a forge-fire loop; 3 paintings for the opening and payoff (the smithy at dawn, a glowing bar on the anvil, the village with the bridge, wheel and lamps fixed). Until then library pictures stand in (old carpentry workshop, a hot metal bar, the meadow).

## Open problems
- Real Chromebook frame rate not measured (emulator only). About 80 pines, 24 rocks, 50 ferns instanced; one point light (the fire).
- The hammer sound is the library stone knock and a bell; a real anvil clang is on the art order.
- The bridge can be crossed only when all six planks are on; nothing on the far bank yet.
