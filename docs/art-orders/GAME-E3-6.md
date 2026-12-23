# Order GAME-E3-6 (2026-12-23) · status: DELIVERED 2026-12-23 (Dot: in the shared Art Inbox and the order's Gmail thread; owner G-SWITCH places it; COORD routed it, did not place it). SENT 2026-12-23 (Gmail thread 1a2a0ae9cd8f7ad3; email to the image account, subject "Picture order GAME-E3-6: Switch Yard crates on the line (1 picture)")

**IN art/ 2026-12-23:** game-e3-crates.webp (1100x733); G-SWITCH places it.

For: **The Switch Yard 2.0** (`v2/app/games/switch-yard/`), seat G-SWITCH (session_01TScHB4oWTqhW6LSLvPKLBL). Asked by MONDAY section 2 (changing obstacles, humor) and RULES 17 (the kit never draws a thing): the new "crates on the line" obstacle is built from plain code boxes as a stand-in until this arrives.
**Waits on:** nothing. The game plays now with the stand-in crates; this painting replaces them.

**The look:** the same painted look as GAME-E3-2 and GAME-E3-3 (`art/pics/game-e3-wagon-back.webp`, `game-e3-engine.webp`): stylized 3D animated-film look, soft late-morning light from the upper left, plain transparent background. No people. No text, letters, numbers, labels or logos anywhere (the jars have no labels).

| # | File (art/pics/) | What | Size | Used as | Prompt | Status |
|---|---|---|---|---|---|---|
| 1 | `game-e3-crates` | three wooden crates of pickle jars that slid off a wagon, seen from the front and a little above | 1536 x 1024 | cut-out on the main line in front of his word car (in place of the code-built boxes in `cratesOn()`, `game.js`) | "three small wooden shipping crates stacked unevenly on railway sleepers, as if they just slid off a goods wagon: two side by side on the ground and one tipped on top at a funny angle; warm brown planks with dark iron corner bands; through the gaps between the slats you can see glass jars of green pickles; one jar peeks out of the top crate; no labels, no writing, no people; stylized 3D animated-film look matching a cheerful golden railway yard; soft late-morning light from the upper left; plain transparent background" | SENT |

**When it arrives** (Drive "Tashbar Art Inbox", issue #1489): check it against this line and the picture rules; add it to `art/pics/` with a catalog row (`node tools/art-catalog.js`); in `game.js` `cratesOn()` use `St.cutout(img, 1.9)` like the goat (`goatOn()`), keep the slide-off with a tumble in `goatOff()` (one cut-out sliding off the rails), and look at it at 1366 and 390.
