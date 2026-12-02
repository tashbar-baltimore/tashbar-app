# The Button System (boys' app)

Decided by the Head of School, 23 Nov 2026. The pictures are on "The Button System" page (claude.ai artifact G6kqMhNm71M57ZUYS8QUYj).
The look (and, from 2026-12-01, the sound) lives in ONE file, `src/UiKit.html`, and the test `tests/lib/uikit.js` checks it. **Use the kit; do not draw your own buttons.**

## Buttons
| Kind | Job | Look | Kit |
|---|---|---|---|
| Main | The one thing to do now | Solid gold, words only, at most one per screen | `TLK.main('Start', 'data-act="…"')` |
| Quiet | Every other choice | White, thin outline, words only | `TLK.quiet('Not now', …)` |
| ✕ | Close a pop-up / leave a lesson | Round 44 px, icon only | `TLK.x(attrs, 'tr')` pop-up · `TLK.x(attrs, 'tl')` lesson |
| House | Leave a full page (My map, My work, My profile) | Grade 4+: round 44 px, icon only, top left. **K–3: a bigger button with the house and the word "Home"** (an exception to "icon or words") | `TLK.home(attrs, 'tl', TLK.young(grade))` |
| Back | Back to the menu page he came from | Grade 4+: round 44 px, the arrow only. **K–3: a bigger button with the arrow and the word "Back"** (like their Home) | `TLK.back(attrs, 'tl', TLK.young(grade))` |
| Tool | Read it to me, music, hint, Effects on/off | Round, one icon, one look per tool everywhere | `TLK.tool(icon, label, attrs)` |
| Tile | Opens a place | The whole card is the button; no "OPEN ▶" inside | class `tlk tlk-tile` |

- Every button **floats** (soft lift: solid color + soft wide shadow) and **settles** onto the page when tapped. Hand pointer; yellow ring with the keyboard.
- **Shape by size** (HoS 2026-11-26): small icon buttons are perfect circles (✕, house, Back, tools, speakers, 🚩); in-between buttons (`tlk-small`) are pills; big buttons (main, quiet, tiles) are rounded squares.
- **Icon or words, never both.** No "✕ Close", no "▶ Start". The exceptions: the K–3 Home and Back buttons (house + "Home", arrow + "Back"). The ▶ only ever means "play a sound or video".
- Never an underlined web link for an action.

## Where things sit
- **Pop-up** (bank, trophies, store, passport): one round ✕ **top right**. Nothing else closes it (tapping outside or Escape also closes it).
- **Full page** (My map, My work, My profile): the round **house top left**.
- **Lesson**: ✕ **top left**; it always asks "Leave this lesson?" with **Keep learning** (main) and **Leave** (quiet).
  Grade 3 and up: a quiet **‹ Back** beside Next on **teaching screens only** (never on questions; never for K–2).
- **Back** (HoS 2026-11-24): top left, before the house, only on a page he reached from another menu page (My profile → All my lessons, Skill tree, My week; My map → Change subject). Never on the home, never on a pop-up.
- Top left always means "out". The corner menu dots stay top right.

## Questions ("Buy this?", "Send this?")
A **main** button that says what happens + a **quiet "Not now"**. **No ✕.** Never "Yes / No". `TLK.ask({title, yes, yesAttrs, noAttrs})`.

## Information is never a button
Soft-tint pills and boxes, no shadow, no outline, no hand pointer, never a button's colors. **One color per meaning on every page:**

| Kind | Kit | For |
|---|---|---|
| Money | `TLK.pill('money', '$5.00')` (green) | prices, rewards, the money |
| Progress | `'prog'` (blue) | "0 of 8 earned", "2 of 3 done today" |
| Do this now | `'now'` (yellow) | what to do next, today's pick |
| Rank and trophies | `'rank'` (violet) | ranks, levels, streaks, trophies |
| Locked | `'lock'` (gray) | anything not open yet |
| Subject | `'subj'` (pink) | "Math · Level 5", "Chumash" |

Stat boxes: `TLK.box(kind, label, value)`, in the color of what they count.

**Key words** (HoS 2026-11-27: "the words that matter should be highlighted and pop"): inside lesson text, a word written `*like this*` shows with a warm marker behind it (`TLK.keys(text)`, `TLK.key(word)`, class `tlk-key`). It is part of the text, never a pill or a button. 1–3 per line.

## Dark (HoS 2026-12-01, the solemn lessons)
The kit has ONE theme hook: the class `tlk-dark` on `<body>` swaps the kit's color variables (`--tlk-*` in `src/UiKit.html`) for calm dark ones. Shapes, sizes, words and every rule above stay the same; the main button stays gold (a softer gold), quiet buttons turn dark slate with light words, information pills keep one color per meaning. It is used only by a lesson marked `solemn:true` (today the two Holocaust lessons, Grades 7 and 8), turned on and off by the lesson player. Screens that draw the kit's colors themselves read the same variables (`--tlk-white`, `--tlk-off-bg`, `--tlk-off-fg`, `--tlk-key-bg`, `--tlk-key-fg`, each with the normal color as its fallback), so they follow the hook too.

## Sound (HoS 2026-12-01: "sound effects literally everywhere in this app")
The kit now **sounds** as well as looks. Its look, shapes, words and every rule above stay exactly the same; only sound is added.
- **Every kit button clicks** by itself (main, quiet, ✕, house, Back, tool, tile), and so does every tab (`role="tab"`) and toggle (`role="switch"`, `aria-pressed`, a checkbox). A screen that uses the kit gets the sounds with no extra code.
- **The boy's moments** play from the shared sound library (`art/sounds/sfx-*`, 202 sounds from Kenney.nl, OpenGameArt.org and Wikimedia Commons, all CC0 or public domain): right answer, not yet (soft and low, never a buzzer), lesson done, mastered, level up, new badge, streak, personal best, money, a page or pop-up opening, a lesson opening, entering a place, warp, rocket launch, card flip, card slide, shuffle, dice, drag and drop, typing letters, footsteps on the map, a bell when time is up, an electric zap, unlocking, a treasure chest, a swish, a soft bump, the app thinking. A moment with several sounds picks one at random, so it never gets boring. Any screen calls `TLK.sfx(name)`; the names are in `TLK.SFX` (`src/UiKit.html`). **Everything means everything (HoS 2026-12-01):** the library is the app's one sound. The old beeps (`SND` in QuestPage, the recordings in Music.html, each screen's own tone helpers) play the library first and keep their old sound only as the fallback while a file loads.
- **The voice** (a man's voice, Kenney Voiceover Pack): after the tune of a big moment he hears a short cheer ("Congratulations!", "Mission completed!", "Level up!", "Power up!", "Correct!" for 3 in a row, "New high score!"), `TLK.readyGo()` says "Ready? Set? Go!" before a timed round, `TLK.count(n)` counts 1 to 10, and timed rounds can say "Hurry up!", "Time over!", "Round", "Final round!" and "It's a tie!". The voice never talks over read-aloud and is off in the read-aloud "quiet" mode.
- **Quiet by default, and his to control.** Sound starts only after his first tap (never autoplay) at a soft volume. The Sound switch in the corner menu mutes everything, and the device remembers it (`localStorage` `tlk-sfx`).
- **Never** on staff or admin screens. In a solemn lesson (`tlk-dark`) and the quiet time after it, only right and not-yet sound. "Reduce motion" on the device = softer, and no typing clicks. The read-aloud "quiet" mode keeps only the answer and celebration sounds.
- Do not add your own beeps or sound files outside the library: add a sound to `art/` (with its catalog row) and a name to `TLK.SFX`. The full guide (every moment, how to add a sound, licences): `docs/SOUND-LIBRARY.md`.

## Words (`TLK.WORDS`)
Start · Next · ‹ Back · Check · Buy it / Not now · Send / Not now · Keep learning / Leave · Try again.
Money is **"My money"**. The canteen's balance is always **"canteen money"** (never just "money"). **"Tashbar Bank"** stays wherever it names the bank itself (paychecks, deposit slips, the no-interest note, the $1,000 Club, money lessons).

## The effects switch (HoS 2026-12-01)
One switch turns his visual extras off and on (store pets and fireworks, finger trails and tap blasts, the olive oil and jelly trails, flying coins, sparkles, banners). It is a sparkle; a slashed sparkle means off (like the speaker for sound), and its name is "Effects on" / "Effects off". Where: the corner menu beside Sound (every screen), the lesson's top bar beside Read it to me and Aa (a kit tool), the Store pop-up beside My money (a kit tool, since the pop-up covers the corner menu), and My profile. Saved on his record. A quiet lesson has no switch (it is always quiet).
