# The shared game parts (seat GSHARED, PROMPT-V6 section 2.3)

GDIR found the same four weak points in nearly every game (`docs/v2-all/reviews/ALL-GAMES-great.md`). They are now built once, in the stage, for every game: `v2/app/stage/game-kit.js` and `game-kit.css` (`window.GKIT`). Model page: `v2/app/stage/game-kit-demo.html` (the Builders' Yard paintings). Test: `node v2/tests/game-kit.js`.

## Load it
After `stage.css` and `stage.js`:
```html
<link rel="stylesheet" href="../../stage/game-kit.css">
<script src="../../stage/game-kit.js"></script>
```
Name every picture as `/pics/<name>.webp` and every sound as `/sounds/<name>.mp3` somewhere in your game's code (a comment is enough), so `v2/build.js` copies it.

## 1. The opening, shown, not read (GREAT-GAMES 1)
```js
GKIT.opening({ title: 'The Builders’ Yard', music: 'game-music-city',
  scenes: [   // exactly 3; one line each, at most 12 words
    { bg: '/pics/<full painting>.webp', alt: '...', line: 'Families are moving to the new quarter before Pesach.', who: [{ pic: '/pics/<cut-out>.webp', alt: '...', side: 'left', h: 62, flip: false }] },
    ...],
  onDone: function (r) { /* r.skipped */ startFirstLevel(); } });
```
- Call it from your Start button: that tap lets the browser play the voice and music.
- It plays by itself: each painting slowly pans, its people step in and move, the voice says the line, and the next scene comes when the voice is done. Skip is always there.
- **Three different paintings** (REV5 GSHARED-1). `bg` must be a full painting (a far layer such as `game-far-goldencity-1` is a thin strip and leaves empty sky). If your game has only one full painting today, show a part of it on purpose with `focus: { x, y, zoom }` (x, y in % of the picture), as the model does, and order two more in your kit; `GKIT.warnings` flags the same painting shown the same way twice.
- `who` are cut-outs with a clear background (your cast). They stand on the scene's `ground` (feet line, % up from the bottom of the screen; default 13% in the opening, the bottom edge beside the card in the payoff on wide screens, just above the card on phones). Pick a ground where the painting has a floor: nobody stands on a wagon, a wall or in the air (MISTAKES 25). Give `h` (% of the screen) only when you must; the phone size then still shrinks it.
- Show it the first time; after that, go straight to your map (keep a "Watch the story" button on the map if you like).

## 2. The miss in one short line (RULES 15, GREAT-GAMES 6)
First show the mistake in your world (the wall tips, the car rolls back, the fix glows). Then hide or grey your own gold button while the bar is open (one gold button per screen: the bar brings its gold Got it). Then:
```js
GKIT.miss({ line: '2 beams missing.', howTo: function (m) { showYourSteps(); }, onGo: function () { next(); } });
```
- One line, at most 10 words; one gold "Got it"; "How to do it" opens your own steps (the long WHY lives there, never over the play area).
- The bar sits at the bottom of the screen; if your mistake shows low on the screen, pass `at: 'top'` (MISTAKES 71: nothing covers the spot where it happened; look at 390 and 1366 1.5 s after a miss). `GKIT.miss.close()` closes it (for example when your How to do it card's own Got it moves him on).

## 3. Music and sounds, recorded (GREAT-GAMES 9)
```js
GKIT.music.play('game-music-play');   // loops from art/sounds, fades in; the stage's mute button stops it
GKIT.music.level(streak);             // fuller as the streak climbs
GKIT.music.play('game-music-boss');   // the finale
GKIT.sound('game-sfx-crystal', 0.7);  // one recorded sound
```
Loops in `art/sounds/` today: `game-music-city`, `game-music-play`, `game-music-boss`, `game-music-kingdom`. A game whose place needs its own loop orders one in its art kit (RULES 17) and uses these until it comes.

## 4. The payoff, shown (GREAT-GAMES 1 and 8)
```js
GKIT.payoff({ bg: '/pics/<the place>.webp', focus: { x: 80, y: 0, zoom: 2 }, ground: 3, alt: '...', who: [{ pic: '/pics/<the people>.webp', alt: '...', side: 'left' }, ...],
  line: 'The families have homes before Pesach. Well done!', stars: 3, go: 'Next', onDone: function () { toMap(); } });
```
The place he worked on, the people the story is about walking in and cheering, sparks of light, the stars he won, one voice line (at most 12 words), one gold button. Use it at the end of every run; at the finale, use your biggest painting.

## Stopping the voice
`STAGE.speak('')` does not stop a line that is talking (it returns before it cancels). Skip, Next and Got it in the kit call `GKIT.hush()`, which also cancels; use it in your game where you mean "quiet now" (MISTAKES 90).

## What the kit never does
- Draw a person or a thing (RULES 17): it only moves your pictures and adds light and sparks.
- Pay money: the server's rules and `STAGE.right` do that, as before.
- Move for a boy whose device asks for less motion (everything stands still; `GKIT.still(true)` forces it).

`GKIT.warnings` lists any line that is too long or a picture not from `/pics/`; the console shows it too. Fix every one before you ask for review.

## Which game takes what first (from `ALL-GAMES-great.md`)
| Game (seat) | Opening | Miss | Music | Payoff |
|---|---|---|---|---|
| The Builders' Yard (2G) | yes | has its own (the model) | has it | yes |
| The Sky Bridges (2G2) | yes | yes | has it | yes |
| The Switch Yard (3G) | yes (its 4 GAME-E3 paintings) | yes | yes | yes |
| The Case Files (3G2) | yes | yes | yes | yes |
| Snowline (1G) | yes | yes | yes | yes |
| Midbar Dash (GAME5) | yes | yes | recorded in place of code-made | yes |
