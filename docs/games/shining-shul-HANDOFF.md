# The Shining Shul: handoff to a new chat

Start a new Claude Code session on this repository, branch `claude/trusting-pasteur-pm8ud7` (World 1, on top of `claude/exciting-gauss-dqis4a`), and say: **"Read docs/games/shining-shul-HANDOFF.md and continue."**

## What it is
The how-to-daven game ("Counted", `docs/games/shining-shul-design.md`; register row #3). He turns bar mitzvah in 30 days and will count for the minyan; each morning Shimmy (an older bochur) walks him through one part of Shacharis in a warm wooden shul. Each moment arrives in the room; he does the right thing at the right time and a lamp lights. A wrong choice pauses the room in soft gold, shows How to do it, shuts that choice and holds him until he is right (recorded once). Doing nothing never passes a moment.

- **Look link (made-up boy, Morning 1, real pictures):** https://claude.ai/artifact/3hRVt45wwpubd6qbB9TS8b
- Source `tools/shining-shul/` (`data.js` the morning pack: beats in order; `src/main.js` screens and the morning; `src/room.js` the room in three.js; `src/sfx.js` room sounds). It imports Midbar 3D's `art.js` and `audio.js` and uses its installed esbuild and three.js (`cd tools/midbar-3d && npm install` once).
- Build `node tools/shining-shul/build.js` (`--preview <dir>` writes a stand-alone preview with a pretend app, a made-up boy and the real pictures from `art/pics`). Built game: `web/games/shining-shul/` (served at `/games/shining-shul/`).
- Test `tests/lib/shiningshul.js` (in `tests/run.js`, the full kit and the quick lane). Test hooks `window.SS` (made-up boys only): `fixed`, `hold`, `steps`, `auto(on,'R'|'W')`, `pick`, `amen`, `tryAgain`, `beat`.
- Evidence rows: `DAV.SHUL.W1.<item>` (11: door, siddur, order, fall, quiet, b1-b6). Save: the memory engine's own save (`learn.js` unchanged); `n` = mornings done (the countdown: 30 minus mornings).

## World 1 (Morning 1), built 2026-12-02
Title over the shul at dawn → Shimmy's story card (30 days, then you count) → in the empty shul: the door (walk in calmly), the siddur (take it with care), "which part comes first?" (Birchos Hashachar; the "You are here" strip shows all six parts), a practice Amen with Shimmy (the button glows when the bracha ends; not recorded), a siddur falls (pick it up and kiss it) → the gabbai counts 8, 9, the tenth man, "Ten! We have a minyan!", the chazzan appears at the amud → six brachos of Birchos Hashachar, word by word; Amen must come after the last word and within about 3 seconds (a golden ring closes around the Amen button); early or no Amen is a miss that holds him → between brachos 3 and 4 Dovi whispers a joke (smile and point to the siddur) → **big moment**: the windows blaze and sunbeams fill the shul → end screen (stars, Birchos Hashachar ribbon, 6 lamps lit, "29 days to your bar mitzvah").
Calm mode (two choices, no timers, the shul waits), Reduce motion (camera cuts, no flicker), sound button, keys (1/2/3, Space or A for Amen, Enter).

Looked at as a made-up boy at 1366x768 and 390x844 (test browser, no graphics chip): every screen above, a wrong choice, an early Amen, the ring, the big moment, the end screen. The play test passes.

## Not done yet (by the plan)
- **Shimmy, Eli, the gabbai and the minyan have no pictures** until order SS-2 arrives (check the SS-1 thread): Shimmy is a whisper card for now; the men are the count. Swap in ss2-shul-dawn/sun (plain panes), the title, Shimmy's sheet, the minyan sitting/standing as they come.
- **The rebbe's recording** (thread "The Shining Shul: 6 short recordings for World 1"): the game asks for clips `shul-w1-b1` ... `b6` and plays each at the start of its bracha. When it comes: cut it into six clips in `art/sounds/` (catalog rows) and time the word reveal to his voice. Note: the request email wrote bracha 1 as "...הַנּוֹתֵן לַשֶּׂכְוִי בִינָה"; the Siddur Ashkenaz text (and the game) is "אֲשֶׁר נָתַן לַשֶּׂכְוִי בִינָה"; he reads from his siddur, so this only matters if a clip is labelled from the email.
- **Two SS-1 pictures break a rule** (see `shining-shul-picture-orders.md`, Status): ss-siddur-shelf (arches) and ss-door (crossbars). Ask the HoS: redraw or exception.
- The fresh 12-point review's fixes (below), then World 2 (Pesukei D'zimra).
- **No door and no pull request yet**: this branch also carries the unmerged Midbar 3D and Morning Express work it was started from, which now conflicts with main in app files; the go-live round merges main first.

## Fresh review (2026-12-02)
See the section added below by this round.
