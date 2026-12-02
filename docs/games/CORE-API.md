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
  target: function (grade) { return grade <= 3 ? 4000 : 3000; },   /* ms per answer for mastery speed */
  masters: { 'MATH.OPS.L03.03': ['A1','A2','A3','A4','A5','A6','S1','S2'] }   /* skill -> levels that master it (GAME skills only) */
};
```
The server never trusts the page: it re-checks every answer with `answer()`, and refuses an item that is not in its level.

## A game is curriculum: today's list (school 2026-12-02)
Every skill id your game lists as a key of `masters` joins the boy's day by itself (`src/DailyPlan.js` `tdlGameFor_`): when his next Reading, Writing or Math step is that lesson and he still has a level open in your game, his line for that subject IS your game (item `game: { id, name, skill: 'GAME.<id>' }`), the home's Start opens `TLGAME.open(id, { from: 'today' })`, and one full round (`GC.MIN_Q`+ answers, the core counts it in `st.days[day].f`) covers the line. So list in `masters` exactly the skills your game really teaches. Nothing else to wire.

## Server calls (the core)
- `gcMine(token, sid, game)` -> `{ ok, game, name, grade, target, levels:[{id, name, ch, op, skill, items, state:'new'|'working'|'placed'|'mastered', best, days}], chapters, boss, cur, placed, today:{cents, cap, rounds, ms}, rates, masteredSkills }`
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
  story: { lines: ['...'], say: '...' },        /* the opening, 10 seconds or less */
  answer: function (lv, d) { return 0; },        /* the right answer on the page (instant feedback); the server re-checks every one */
  /* input: the core draws a number pad today; 'choices' (2-4 big tiles) and 'custom' (your world takes the answer, e.g. a drag in 3D) are the next core pull request */
  show: function (item) { return { text: '7 × 8', say: '7 times 8' }; },
  howTo: function (item) { return { steps: ['...', '...'], example: '...', pic: '' }; },   /* every item has a How to do it box */
  why: function (item) { return svgOrHtml; },   /* the picture shown for 2 s after a miss (array, number line, map) */
  world: {
    mount: function (el, api) {},  /* build your 3D world in el; api: { flat, reduce, sfx(name), say(text) } */
    item: function (item) {},      /* a new item is up */
    answer: function (res) {},     /* res: { ok, item, ms, streak, stones, need, n (answers so far) } - make the world react within 100 ms */
    roundEnd: function (sum) {},   /* sum: { right, of, stars, medianMs, best, newBest, cents, qualified, mastered } */
    destroy: function () {}
  },
  /* optional hooks (G-E1G, 2026-12-02): a game that grows chapter by chapter shows its own progress, goals and story with them */
  mapTop: function (view) { return { html: '<svg>...</svg>', say: '...' }; },   /* a picture or story moment at the top of the map screen (html, or { html, say }) */
  hud: function (round) { return TLK.pill('now', 'Goal: ...'); },             /* button-kit pills on the play screen's top bar (redrawn every item) */
  endLines: function (sum) { return ['18 of 20 stones dry!']; }                  /* plain lines on the round's end card; sum adds { mode, lv, stones, need, enough (8 minutes played), cur } */
});
TLGAME.open('sky', { from: 'lesson' | 'bucket' | 'pavilion' });
```
The core draws the answer pad or tiles (button kit only), the question card, the How to do it button, the round's end card and the chapter map; your world draws everything behind them.
