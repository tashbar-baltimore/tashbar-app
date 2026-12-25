# K1-ABC-OVERHAUL: private playable pilot (G-KABC owner 03, 2026-12-25)

Mandate: `docs/v2-all/K1-GAME-OVERHAUL.md` (Meir, Dec 25), work split item 2. Claim: `claude/claim-k1-abc-overhaul`.
**Private. Not released.** No door opens it. Open by link only: `k-abc/play.html?u=pilot&g=hear|build|blend` (add `&fast=1` for a quick robot run).

## What it is (one new file: `v2/app/k-abc/units/upilot.js`)
One sound, /m/, three missions that each use it. The rest of K ABC is unchanged: `game.js`, the live units, the money code and the tests are not touched, so 3CC's FIX-KABC-RECEIPT rounds/idle patch lands without conflict.

| Mission | What he does | What he sees grow |
|---|---|---|
| hear, The Market Crate | He hears "Mmm... magnet" and moves the picture that starts with mmm into the m crate. He can drag it, tap it, or use the arrow keys and Enter. | The crate fills, and the delivery van moves one stop along the road for each first-try right answer. |
| build, Build the Letter | He puts the three parts of m on the board in order: the stick, the first hump, the second hump. Then he finds m among other letters, twice, with the places changing each time. | The pale m turns red, part by part. |
| blend, The Sound Road | He pushes the first sound into the rest of the word and hears "Mmm... op. Mop." Then he finds the picture: mop, mug, map. | The tiles join into a word, then the real object appears. |

Each mission runs in four steps:
1. **Demo.** The guide does one while the voice explains. The pieces move along a light trail, so it still teaches with the sound off.
2. **Guided try.** The right one glows. It is not scored.
3. **His own.** He gets new items in new places.
4. **After a miss.** The voice says why (for example "Sss... six. We need mmm."), and he tries again. After a second miss on the same item, the guide shows the way again. In hear, he then gets a new item. In build and blend, the item is marked as helped.

**What counts as his:** only a first-try answer on his own item. A demo, a guided try, a helped answer or waiting never counts. `window.__pilot` records own, ownFirst, helped, guided, reteach, idle, keys and misses. The engine's `rounds` and `firstTry` follow the same rule.

**Idle:** after 9 s with no input, the voice repeats the instruction and shows where the piece goes (the crate bounces), never which piece. Nothing is answered.

**Sound:** only the school voice, saying real words and stretched first sounds ("Mmm", "Sss", "Rrr"). The voice never says one letter alone, because it would say the letter's name (fake pronunciation). For the same reason, blending is first sound plus the rest ("Mmm... op"). No synthesized letter sounds and no new audio.

**Pictures:** only library cut-outs (`art/pics/kabc-pic-*-cut.webp`, already in the catalog) and the app's existing 3D props. Nothing new was ordered or made.

**Server:** the pilot sends nothing. `upilot.js` wraps `window.TLS` so that gameAuto, gameAnswer and gameEnd do nothing on this page, so a signed-in boy who opens the link is not paid. Once 3CC's `G.noSrv` lands, use that instead.

## Checks (all run on this commit, fast mode, headless, voice unavailable because TTS hosts are blocked)
Run `node docs/v2-all/handoffs/k1-abc-overhaul/pilot-check.js` from the repo root. `ONLY=robot|keys|touch|idle|struggle` runs one part; `SHOTS=dir` saves screenshots (do not put them in the repo).
- Robot play: all 3 missions at 1366x768 and 390x844 reach the end. All own items are first-try, helped is 0, and the guided try never counts. There are no page errors and no outside hosts. No spoken line is over 12 words or says a letter name. TLS is quiet. Result: 6/6 ok.
- Keys only (arrows plus Enter after Play, no mouse): hear finished in 13 presses (5/5), build in 10 (3/3), blend in 12 (2/2).
- Touch only (390 phone, isMobile, taps with no drags): hear 5/5, build 3/3, blend 2/2.
- Idle (idle=1500, 6 s of waiting in the guided part and again in his own part): the instruction repeats; nothing is counted or answered (8 repeats in each mission; own 0; engine rounds 0).
- Struggling (2 wrong moves on his first own item; in blend, on the picture pick): the reason is said and the guide shows the way again. In hear, a new item replaces the missed one and the missed item does not count. In build and blend, the helped item does not count. Results: hear 5/5 first, helped 0, reteach 1 ("Rrr... rug. We need mmm."); build 2/3, helped 1 ("Not yet. First the tall stick."); blend 1/2, helped 1 ("That is rug. We made mug."). The engine counts match.
- A bug the struggle check found, now fixed: during the re-show a boy could still move the piece, which counted the item twice and stalled the game. Input is now locked while the guide shows the way. The keys, touch and idle runs came before this fix and never reach the re-show; robot and struggle were re-run after it.
- I looked at the screenshots (scale 1) at both sizes: the shelf, crate, van, board, pieces, letter tiles, road and joined word are all visible and not covered.

## Not mergeable yet (by design)
The pilot has no lesson door on purpose. `v2/tests/k-abc-paths.js` will correctly fail on this branch with "unit games have no way in: upilot:hear, upilot:build, upilot:blend". That failure is true and stays. Do not merge until the pilot has a real lesson door (COORD decides which) and that test passes.

## Pending (not claimed)
- **Pronunciation:** no listener has heard the school voice say "Mmm", "Sss", "Rrr", "op", "ug" or "ap". A person must listen. The sound lane's recorded phoneme set is needed before this is used beyond a pilot.
- **School Chromebook:** not tested. Only headless swiftshader was used.
- **A real pre-reader:** not tested with a child. No claims of child testing.
- **Teacher-assigned level, stepping down after struggles, stepping up after independence:** not built yet (next step).
- **More sounds:** reuse the three missions with another letter's word sets (s, a, t). The mission code takes the sound, the words and the strokes.
- **Fresh review:** seat REV-K1-ABC-OVERHAUL (free). The reviewer plays it cold at both sizes with the voice on. I do not clear it myself.

## Next exact step
After the review: give hear/build/blend a `sound` parameter (m, s, a, t), add a level that steps down after struggles, then ask COORD which lesson door should lead to it. That waits on the sound lane's recorded phonemes and on Meir's look.
