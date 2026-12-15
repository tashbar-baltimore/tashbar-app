# The game core: how a game plugs in (Games Sprint, 2026-12-02)

One brain under every game (`docs/GAME-PLAN.md` section 4, `docs/games/PROMPTS.md` section 4). Built by the G-CORE row; the first game on it is E1, The Sky Bridges (`src/GameSky.js`, `src/GameSkyUI.html`): **copy it**. Tests: `tests/lib/games.js` (server rules and the page as a made-up boy).

## Files
| File | What |
|---|---|
| `src/GameCore.js` | server: `gcMine`, `gcSave`, the pay rules, the daily cap, mastery, evidence, his game state |
| `src/GameCoreUI.html` | the boy's page: `window.TLGAME` (placement, item picker, rounds, stars, bests, How to do it, read-aloud, flat and reduce-motion switches, the answer pad) |
| `src/Game<Name>.js` | your game's server side: its levels and the answer check (`GC_GAMES.<id>`) |
| `src/Game<Name>UI.html` | your game's world: the 3D scene, the story, the mechanic (`TLGAME.register`) |

Apps Script rule: a `.js` and an `.html` may never share a base name (so `GameSky.js` + `GameSkyUI.html`). Client files: no double slash. Both client files are added to `src/Photos.js` and `src/Speed.js` (see CONTRIBUTING.md).

## Server side of a game (`src/Game<Name>.js`)
```js
GC_GAMES.sky = {
  name: 'The Sky Bridges',
  levels: [                        /* in skill order: the trail */
    { id: 'A1', name: '+0, +1, +2', skill: 'MATH.OPS.L03.03', items: function () { return [[0,0],[0,1] /* ... every item's data */]; } },
    /* ... */
  ],
  answer: function (lv, d) { /* the ONE right answer for item d of level lv, as a string; null if d is not an item of lv */ },
  target: function (grade, lvId) { return grade <= 3 ? 4000 : 3000; },   /* ms per answer for mastery speed; lvId (optional) lets a level that is played by moving tiles or a line have a longer goal than a typed one. Chapter tests use target(grade) */
  masters: { 'MATH.OPS.L03.03': ['A1','A2','A3','A4','A5','A6','S1','S2'] },   /* skill -> levels that master it (GAME skills only) */
  practices: []   /* optional: BOTH skills the game practises but never masters, e.g. ['SCI.SKY.L03.02'] (a BOTH game has masters: {}) */
};
```
The server never trusts the page: it re-checks every answer with `answer()`, and refuses an item that is not in its level.

## A game is curriculum: today's list (school 2026-12-02)
Every skill id your game lists as a key of `masters` joins the boy's day by itself (`src/DailyPlan.js` `tdlGameFor_`): when his next Reading, Writing or Math step is that lesson and he still has a level open in your game, his line for that subject IS your game (item `game: { id, name, skill: 'GAME.<id>' }`), the home's Start opens `TLGAME.open(id, { from: 'today' })`, and one full round (`GC.MIN_Q`+ answers, the core counts it in `st.days[day].f`) covers the line. So list in `masters` exactly the skills your game really teaches. Nothing else to wire.

**BOTH games: `practices` (docs/GAME-PLAN.md section 8 item 2: "For BOTH and LESSON skills, the lesson check decides").** A game whose skills are BOTH skills (science, for example) keeps `masters: {}` and lists those skill ids in `practices` (each one must be the `skill` of one of its levels, and never also a `masters` key; the game checks, `tests/lib/gamecheck.js`, check this). The game never marks one of them mastered: its levels give evidence only, and the lesson's own check decides. They join the boy's day as the practice part (`src/DailyPlan.js` `tdlPracticeFor_`), on any line (Reading, Writing, Math, Science or Social Studies): while he is still on that skill his line stays the lesson, so he learns it first. Once the server has paid him "Mastered <id>" for a skill your game practises, his next line in that subject IS your game, the same `game` item as above, and one full round covers it. A full round played on or after that pass day means the practice is no longer due, so the line goes back to his next lesson (about half lesson, half game, as BOTH means). The review leaves these skills to the game too (`register.skills`, below; `ycReviewDue_`). A line a `masters` game already holds stays that game. A skill in neither `masters` nor `practices` gets nothing new.

## Server calls (the core)
- `gcMine(token, sid, game)` -> `{ ok, game, name, grade, target, levels:[{id, name, ch, op, skill, items, state:'new'|'working'|'placed'|'mastered', best, days, target}], chapters, boss, cur, placed, today:{cents, cap, rounds, ms}, rates, masteredSkills }`
- `gcSave(token, sid, game, round)` with `round = { id, mode:'place'|'play'|'boss', lv (a level id; a chapter id for boss), push, answers:[{lv, d, g, ms, h}] }` (at most 40 answers; h = he opened How to do it) -> `{ ok, paid:[{why, cents}], cents, bad, today, best, newBest, qualified, mastered:[levels], placedNow:[levels], bossWon, masteredSkills:[ids], levels, cur, boss, balance }`
- Independent Study: `gcBucketLine_(sid, game, day)` gives his game line (`{t:'game', skill:'GAME.<id>', done}`); a list line `{t:'game', k:'<id>'}` puts a game in a bucket; the standard list has The Sky Bridges.

## The rules the server applies (HoS 2026-12-02)
- 10 cents per right answer; $1 for every 10 right in a row; $3 for a new best on a level (once a day per level); at most $25 a day from all games together.
- No pay for placement, for an answer under 0.4 seconds, or for a level more than one below his current level.
- Each answer pays once (ledger key `gc:<sid>:<game>:<round id>:<n>`).
- A level is mastered when a round on it is 90%+ right at the target speed on two different days; placement can mark it "placed". A skill is mastered when all its levels are mastered or placed; the page then marks the lesson mastered in his state.
- Every answer becomes an evidence row (phase `game`) under the level's skill, for his teacher and the gap map.
- Kindergarten and Grade 1 boys: `gcMine` says `{ ok:false, why:'k1' }`.

## Boy's page (`TLGAME`)
```js
TLGAME.register({
  id: 'sky',
  name: 'The Sky Bridges',
  subj: 'Math', icon: '🌉', blurb: 'Math facts: every right answer lays a stone on the bridge',   /* its Game Pavilion tile and its subject on a boy's list */
  skills: ['MATH.OPS.L03.03', '...'],   /* exactly the server's masters keys plus its practices list (a test checks): review leaves these to the game (TLGAME.practises) */
  covers: /^MATH\.OPS\.L0[3-6]\./,   /* the lessons it practises (RegExp or list of ids): their Done screen offers "Practice game: <name>" (TLGAME.gameFor) */
  story: { lines: ['...'], say: '...' },        /* the opening, 10 seconds or less */
  answer: function (lv, d) { return 0; },        /* the right answer on the page (instant feedback); the server re-checks every one */
  /* input: the core draws a number pad; input: 'choices' draws 2-4 big key tiles instead (G-E1W, 2026-12-03): choices(item) gives the words
     (the right one is always kept on the ring), a tap or the keys 1-4 is the answer, a miss says "You picked ..." and marks the right tile */
  input: 'choices', choices: function (item) { return ['were', 'where', 'wear']; },
  keys: 'big',   /* optional (G-E4): the key tiles at 48 px (40 px on a phone), the B4 size; keep each tile's words short */
  show: function (item) { return { text: '7 × 8', say: '7 times 8' }; },   /* or { html: 'We {in} late.', say, long: true (a sentence: smaller, wraps), tag: 'Twin lock' }; html is the game's own escaped markup, {in} is where the answer goes */
  missSay: function (item) { return 'We were late.'; },   /* optional: what read-aloud says after a miss (default: "<say> is <answer>.") */
  words: { level: 'door', Level: 'Door', levels: 'doors', unit: 'lock', units: 'locks', Units: 'Locks', item: 'word', trail: 'tower', build: 'Open', builds: 'opens', built: 'opened', crossed: 'Door open!', higher: 'The tower wakes up!', rule: 'Each right key turns a lock. 20 locks open the door.', test: 'tower test', Test: 'Tower test', round: 'climb' },   /* optional: the game's own words on the core's screens (default: The Sky Bridges' bridge, stone, fact, trail; test/Test name the chapter test, default 'chapter test'; round names one play, default 'round': 'Next round', 'One more round') */
  /* inputs per item (G-E4, 2026-12-03): inputFor(item) returns 'pad' | 'choices' | 'spot' | 'multi' | 'blocks' | 'build' | 'order' | 'world'.
     multi: like spot (spot(item) gives the words), but he taps EVERY word that needs a fix (a second tap lets it go) and presses Check (or
     Enter); the answer is the tapped indices in order joined by ',' ('0,2'); a miss shows what he picked and rings every right word; no Clean key.
     spot: spot(item) gives the document's words; each word is a big tap target (40 px+) and a Clean key sits below; the answer is the word's
     index as a string, or 'ok' for Clean; a miss names the word he tapped and rings the right one. words.clean names the Clean key.
     blocks: blocks(item) gives up to 18 letter or mark blocks; he builds the answer (keyboard letters work too) and presses Check; the page
     and the server count curly and straight quotes and apostrophes as the same (gcSame_)
     build (G-E5): build(item) gives up to 4 places, biggest first: [{ name: 'Slabs', place: 'hundreds', value: 100 }, ...]; under each place is
     a row of 10 counting pegs, 0-9, marked as tallies (never a numeral, so the screen never shows the number he built); one tap sets that
     place, then Check; the answer is the sum of count x value; the keys 1-4 add one to that place, Shift takes one off, Backspace takes the
     last one off, Enter checks; a miss says "You built 3 hundreds, 0 tens, 7 ones"; each change calls world.build({ i, n, item }).
     order (G-E5): order(item) gives 2-4 tiles; he taps them in order (or the keys 1-4), each tapped tile shows its turn, Undo or Backspace
     takes the last back, the last tap answers; the answer is the tiles joined with ', ' (e.g. '239, 352, 407, 861'). words.undo names Undo.
     Each tap (and each Undo) calls world.pick({ i, tile, undo, at, picked, n, item }) (G-E7, 2026-12-08): i is the tile's index in order(item),
     at his turn (0 first), picked the indices tapped so far, n how many tiles; so the scene can play that step on the model (or take it back).
     The scene can also BE the input (G-E7, 2026-12-12): api.order(i) places tile i as a tap on it does (api.order('del') is Undo), so he can
     tap the step on the model; it returns false when refused (a tile already placed, no such tile, the key gate shut, the item answered).
     world (G-E6, 2026-12-08): the game's own scene is the input. targets(item) gives the lit targets, ['value', ...] or
     [{ v: 'value', name: 'the Atlantic Ocean' }, ...] (up to 9); the scene draws them and, on a tap, calls api.answer(value) (true when the
     value is lit; anything else is ignored). The core still shows the question card, How to do it and read-aloud. The keys 1-9 and Tab put
     the keyboard on a target (off-screen keys that show when focused; the scene hears world.focus({ i, v, name, item }) and shows where it
     is) and Enter lands. A miss says "You picked <name>" and marks the right one. words.land names the keys' group for screen readers.
     The scene reports the size of its smallest live target in px for the B4 check: world.px(api) returning a number, or api.px(n) whenever
     it changes (G-E7, 2026-12-08); TLGAME.targetPx() reads it (0 when the world never said, which fails B4).
     THE KEY GATE (G-E7, 2026-12-08; B5: no answer lands before the targets are shown): register liveGate: true and, at each item, every
     answer input (the keys 1-9, Enter, Tab, the key buttons, api.answer, a tap in the scene, TLGAME.pick) is inert until the world calls
     api.live() (the targets are on screen now) or api.live(ms) (they will be in ms, at most 8000). If the world says nothing, the core opens
     the gate 3 s after the item is drawn, so it never stays shut. His clock starts when the gate opens. Works for every input; without
     liveGate nothing changes.
     fill and step (G-E1X): fill(item) or step(item) gives { min, max, step, start, big, marks: [{ at, label }], count }: a tall gauge (fill)
     or a long line (step) from min to max in steps (at most 1000); four step keys (- big, - 1, + 1, + big, labelled in the item's own step,
     e.g. "+ 0.01") and the arrow keys (PageUp and PageDown for big) move it, Enter or Check answers; only the marks the game gives are
     labelled (label only the tenths for "count the hundredths"); the answer is the value where it stops, or with count: true the number of
     steps from min; values are counted in whole steps, so 0.1 + 0.2 never drifts; each move calls world.line({ k, n, value, item }).
     zoomBare: true (fill) leaves the numbers off the hundredths zoom while he works (its ends would print the tenth he must find,
     0.6 for 6/10); after a miss they come back to explain.
     slide (G-E1X): slide(item) gives { digits: '564', at: 0, hi: 4, lo: -3 }; at is the place of the last digit (0 ones, -1 tenths, 2
     hundreds); the load of digit tiles slides along the place-value arm (◀ ▶ or the arrow keys), the point fixed; a 0 tile fills every empty
     column between the load and the point (564 slid one left is 5 6 4 0; slid three right is 0.564), so the tiles always spell the answer;
     a phone shows the short place names (TTh Th H T O t h th); each slide calls world.slide({ at, value, item }).
     cents (G-E1X): cents(item) gives { pre: '$7 and', coins: [{ name: 'dime', value: 10 }, { name: 'penny', value: 1 }], max: 99 }; he taps a
     coin (or the keys 1-4) to lay it out, Undo or Backspace takes the last back; the tray shows the coins and the cents laid out, never the
     dollars added in; the answer is the number of cents; a miss says "You laid out 7 dimes, 9 pennies"; each change calls world.cents({ cents, item }).
     A fill gauge of hundredths (50 or more steps, a multiple of 10) gets a zoom beside it on the tenth he is in, its lines 22 units apart, so he can count them.
     He can also tap or drag on the gauge, its zoom or the line to set his mark there (the step keys and arrow keys still work).
     While he works with build, fill, step, slide or cents, his value never shows in the question's {in}. */
  inputFor: function (item) { return 'spot'; }, spot: function (item) { return ['We', 'saw', 'dovid', 'today.']; }, blocks: function (item) { return ['c', 'a', 'n', "'", 't']; }, targets: function (item) { return [{ v: 'atlantic', name: 'the Atlantic Ocean' }, { v: 'pacific', name: 'the Pacific Ocean' }]; },
  pad: { neg: true, dot: true },                  /* optional (2026-12-03): a minus key (−) and a point key (.) on the pad, for integers and decimals; the page and the server both count the same number typed another way as right (".75" for 0.75, "7.0" for 7; gcSame_) */
  howTo: function (item) { return { steps: ['...', '...'], example: '...', pic: '' }; },   /* every item has a How to do it box */
  why: function (item, his) { return svgOrHtml; },   /* the picture shown for 2 s after a miss (array, number line, map); his: what he answered (G-E1X, 2026-12-09), so it can name his mistake */
  world: {
    mount: function (el, api) {},  /* build your 3D world in el; api: { flat, reduce, sfx(name), say(text), sound(id, { vol, rate }), music(id), answer(v), live(ms), px(n) } */
    /* sound(id): a kit world sound or jingle (docs/games/ART-KIT.md), e.g. api.sound('game-sfx-stone-2', { rate: 1 + 0.03 * streak }); music(id): one kit loop ('' stops it).
       The core already plays the map, round and chapter-test music and the start, chapter and mastery jingles; register({ music: { map, play, boss } }) picks other kit loops. */
    item: function (item) {},      /* a new item is up (with liveGate: call api.live() once its targets are on screen) */
    answer: function (res) {},     /* res: { ok, item, ms, streak, stones, need, n (answers so far) } - make the world react within 100 ms */
                                   /* on a right answer it may return a number of ms (up to 1600) for the core to wait before the next item, so the boy sees the move (the Harbour: the lock fills, the gates swing, the boat glides) */
    roundEnd: function (sum) {},   /* sum: { right, of, stars, medianMs, best, newBest, cents, qualified, mastered } */
    finale: function (o, api) { return 1600; },   /* optional: the goal was just reached (o: { stones, need, mode, lv }); play your big moment (a door swings open) and return how many ms to show it, at most 2000. The round is saved meanwhile; the end card waits for it. Not called when he closes mid-round. */
    destroy: function () {}
  },
  follow: function (item) { return null; },   /* optional (G-E3, 2026-12-03): after a right answer in a round, the data of another item of the SAME level to come next (e.g. the same word in a new sentence); it arrives with item.follow = true; null for none */
  ramp: function (levelId, stones, items) { return null; },   /* optional (G-E1X, 2026-12-09): in a round (not placement), the items to draw from at this point (stones: right answers so far), so a level climbs from easy to hard inside one run; null or [] for all of them */
  again: function (item) { return null; },   /* optional (G-E1W, 2026-12-15): a missed item comes back 3 answers later as itself and 8 answers later as again(item): a new item of the same level with the same right answer (new words), so a round is not the same sentence three times; null keeps the item */
  pace: function (ms, best, round) { return null; },   /* optional (G-E1X, 2026-12-09): his pace told in the game's story, in place of the "n seconds a <item>" pill (shown after 5 answers at 80% right). ms: his median ms per right answer; best: his best on this level (ms) or null. Return a short line ("Shabbos is 2 hours away"), '' for no pill, or null for the core's own */
  reviewOk: function (cur, other) { return other.op === cur.op; },   /* optional (G-E3, 2026-12-03): which earlier levels (level objects) may mix into a round as review and as the easier items after two misses; default: all */
  levelFor: function (cur, stones, earlier) { return stones % 3 === 2 ? 'D2' : null; },   /* optional (G-E1X, 2026-12-12): the earlier level of the next item in play (a carry-over at fixed gates); only a finished earlier level the round may mix in counts, and never when his 12 answers on his own level would slip out of reach */
  /* optional hooks (G-E1G, 2026-12-02): a game that grows chapter by chapter shows its own progress, goals and story with them */
  mapTop: function (view) { return { html: '<svg>...</svg>', say: '...' }; },   /* a picture or story moment at the top of the map screen (html, or { html, say }) */
  hud: function (round) { return TLK.pill('now', 'Goal: ...'); },             /* button-kit pills on the play screen's top bar (redrawn every item) */
  endLines: function (sum) { return ['18 of 20 stones dry!']; }                  /* plain lines on the round's end card; sum adds { mode, lv, stones, need, enough (8 minutes played), cur } */
});
TLGAME.open('sky', { from: 'lesson' | 'bucket' | 'pavilion' });
```
For the page checks (`tests/lib/gamecheck.js`) and test drivers (G-E7, 2026-12-08): `TLGAME.isWorld()` is true when the item on screen answers in the scene (input 'world'); `TLGAME.targetPx()` is the smallest live target's size in px (see world above); `TLGAME.pick(v)` lands the lit target whose value is v as if he tapped it (a value that is not lit lands a lit target that is not the answer, so a driver can miss on purpose; false while the key gate is shut); `TLGAME.isLive()` is true while an item on screen takes answers (the gate is open). The check waits for `isLive()` before it answers.
The core draws the answer pad or tiles (button kit only), the question card, the How to do it button, the round's end card and the chapter map; your world draws everything behind them.

## The Game Duel (row G-E8): your game in the Chavrusa Arena
Two boys can duel on any level of your game that BOTH reached (`src/GameDuel.js`, design `docs/games/designs/G-E8.md`). **Your game joins in one hook** on its `GC_GAMES` entry:
```js
duel: function (lv, d) { return { q: '7 × 8 = ?', o: ['54', '63', '48'] }; }   /* the question in plain words and 2-3 WRONG answers; the Arena adds the right one from answer(), drops a wrong one equal to it, and shuffles */
```
Wrong answers must be real near misses, never the right answer, and (for numbers) spread on both sides of it so its place gives nothing away (`tests/lib/gameduel.js` checks every item of every level). A duel pays no money and changes nothing in his game: Arena points only. A game without `duel` is simply not offered in the Arena.

## My Kingdom (row G-META): every game is one island
The map that ties every game together (`src/GameKingdom.js`, `src/GameKingdomUI.html`, design `docs/games/designs/G-META.md`). Each region of the Mountain Kingdom is a floating island; every level a boy MASTERS (the server's rule) lights a lantern on his game's island, and a chapter mastered raises its landmark. A region with no live game sleeps in mist, with no name.
- **Your game joins its island in one line:** put its `GC_GAMES` id in its region's `games` list in `GK_REGIONS` (`src/GameKingdom.js`; each region names its board row). Your chapters become the island's landmarks and your levels its lanterns; nothing else to build. A region with a game of its own look (like the Sky Bridges' bridges) can get its own landmark drawing in `GameKingdomUI.html`; otherwise it gets the shared towers.
- `gcKingdom(token, sid)` -> `{ ok, regions:[{ id, name, live, games:[{ id, name, cur, curName, placed }], parts:[{ id, name, state:'asleep'|'waking'|'alive', lit, of, levels:[{ id, name, s }] }], lit, of }], light:{ lit, of }, streak, today:{ rounds }, next:{ game, region, text }, fresh:[{ region, part, what:'lantern'|'landmark', name }], first }`. Never money.
- `TLKINGDOM.open({ from, region, onClose })` opens it; the core shows its door (a quiet "My Kingdom") on the map screen and on a round that mastered something.

## The teacher's gap map (row G-GAPMAP)
Staff portal, Teachers › Track progress › Games gap map (`src/PortalGapMap.html`; design `docs/games/designs/G-GAPMAP.md`). Your game shows there by itself: it reads MS_Games and the evidence rows the core already writes.
- `gcGapMap(token, classId)` (`src/GameGapMap.js`, staff only, read only, never money) -> `{ ok, classes:[{ id, name, staff, mine, boys }], cls:{ id, name, staff, mine }, week:7, rule:{ answers, days, within }, partial?, since?, cut?:{ shown, of }, boys:[{ id, name, answers, minutes, games:[{ game, name, cur, curName, chapter, mastered, placed, built, working, stuck:[{ lv, name, answers, days, pct, why }], answers, right, minutes, started }] }], missed:[{ game, gameName, lv, lvName, text, misses, tries, boys, who }] }`
- **Optional `skillOf(levelId, item)`** on `GC_GAMES.<id>` (G-E3, 2026-12-03): the skill id this item's answer is evidence for, when one level practises several rungs (a sorting game: a noun car is evidence for the noun lesson). Return null or nothing to use the level's own `skill`. Only evidence changes; money and mastery stay per level.
- **Optional `show(levelId, item)`** on `GC_GAMES.<id>`: the item in a teacher's plain words for the "Most missed this week" box (e.g. `'7 × 8'`). Without it the core writes `a op b` from the level's `op` (`+`, `-`, `×`, `÷`; `+?` = `a + ? = b`), else the item's numbers.

- `TLGAME.reinput()` (G-E1W, 2026-12-15): a world that finished loading after the lock came may call it to switch the lock on screen from `choices` to `world` (its own `inputFor` must now say `world`). Only before he has tapped; returns true when it switched, and the world gets `item` again.
