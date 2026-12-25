# K1-AUDITION 1: Sprout and Sort (GPT package 9)

Auditioned by Enterprise (session_01JPKZXDSYPw7HZBdZUg2t7c), 2026-12-25, against `K1-GAME-OVERHAUL.md`. Built none of it.

**Exactly what was played.** `Tashbar_Sprout_and_Sort_Frozen.zip` from Drive `1GIEvWXNbVKKgR__VTfS09tnvPfSvbAZt`, 27,184 bytes, SHA256 `0a6b3ec1445cfabf00fc9405664269e2bab1915c10ef5785af5c6b69308b23d5` (matches the board). Its `SHA256SUMS.txt` matches all three files; HTML `acd66ed16d7c2172d797c6208bc2d1f2e5c6393142928910f13e8bcf43cd0023`. Opened as a local file in real Chromium (Playwright), the first real-browser run of it. Not in the repository, not on any site: nothing published.

**How.** Real input only: mouse clicks and the game's keys at 1366×768; real touch taps at 390×844 (phone emulation). Probes in `probes/`: `look.js` (words and buttons on screen), `step.js` (a scripted player), `fluent.js` (a right-first-time player). Screen text was read as a non-reader would read it: not at all.

## What a pre-reader gets (the overhaul's bar)

| Bar | Result |
|---|---|
| Zero required reading | **Fails.** The first screen has 113 words. All six choices are text buttons ("Plant a number", "Find the shelf" ...). The picture cards in the scene cannot be tapped. Every screen has 100-120 words. |
| Spoken instructions; a demo that works muted | **Fails.** The page has no sound at all: no speech, no AudioContext, no audio element. "Watch the example" is a still picture: the screen was the same at 0.25 s and at 2.75 s. Nothing shows the move. |
| Teach, then together, then alone | **Partly.** Example → "My turn!" → a new round. There is no guided round done together. |
| Error shows why; two misses reteach | **Partly.** Feedback names both numbers, in words only ("You planted 1. The sign asks for 3. Add more."; "One bed has 4, the other has 2. Move a seed from the bigger group to the smaller."). In Sort, the wrong shelves turn red but nothing shows the count. The same wrong Check twice gives the same sentence again, with no reteach. Help is one more sentence ("Touch each bud with your eyes as you count"). |
| No idle, help or retry credit | **Passes.** Check on empty is not a try. A miss then a fix gives "Practice complete ✓ · no first-try proof". 20 s idle then Check gives no credit. Pause blocks work. The next round after a miss is smaller (Share 6 → 4). |
| Real manipulation that teaches | **Plant**: one tap per seed with take-back, counted against the number. Real 1:1 counting. **Share**: deal a fixed basket into two beds until they are equal. Real. **Sort**: tap a pot, then a numbered shelf. A matching card with buds about 10 px across at 390. |
| Engaging, grows, three mission states | **Fails.** A fluent player finishes a patch in 2 rounds: 3.0 s for K at 390 touch, 4.9 s for G1 at 1366 (targets 3, 4 / 7, 9). Then "Next patch". The whole game is about 6 rounds. No rival, no unlock, no change of place. The garden picture adds a flower or two. |
| Art | Drawn in code (canvas and CSS) and pleasant, but not library art. School rule: real art from the library. |
| Layout | No sideways scroll at 390. Buttons at least 44 px. 0 page errors in 9 runs. |

## Verdict for the overhaul

**Replace the shell, keep the core.** A kindergarten non-reader cannot start, choose or follow it without an adult reading to him, and nothing speaks or moves to show him the move. Worth carrying into K1-NUMBER-OVERHAUL (K Numbers owner session_01T5wrcm8oP5WY38Hy7p6k1a, who has Sprout and Sort):
1. the honest state core (`sprout-core`): a first try is counted only when unaided, empty or idle Checks are not tries, a smaller next round after a miss;
2. **Share** as a real equal-sharing action, and **Plant** as 1:1 counting with take-back;
3. the K/G1 bands as instructional levels, not ages.

Missing pieces to build, not to patch: a spoken line for every instruction, target and feedback (school voice); an animated hand doing the example, which also works with sound off; a together round; a reteach after two misses that shows the counting (each seed lights as it is counted); picture-only patch choice; a longer mission with growth (rounds that change the place and the stakes); library art.

Would a K boy choose to play again? **No, not on his own:** he could not get past the first screen without someone reading it, and a fluent boy is done in under a minute. Would a G1 boy at K level? Same reason.

Not seen: Chromebook hardware, a real child, a screen reader (the Share and Plant buttons have no names).
