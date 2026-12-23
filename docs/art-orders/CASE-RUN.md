# Order CASE-RUN (2026-12-23) · status: SENT 2026-12-23 by email from the school account to the HoS's image account (seat G-CASE, session_015qUdtn5ti6T49iQawKfSYS), Gmail thread 1a2a0b1f45057405

For: **The Case Files 2.0, THE NOTE CHASE** (`v2/app/games/case/chase.js`). Avi and Dov now RUN down Lanternford after Reb Tzvi's
runaway note (camera behind them), but the library has them only standing and pointing (`game-e4-boys.webp`), so they slide instead of
run. Reference pictures attached: `game-e4-boys.webp` (Avi and Dov: same faces, clothes, yarmulkes, tzitzis), `game-e4-reb-tzvi.webp`.

**Line for every item:** "a warm stylized 3D animated-film painting, the same characters and style as the attached reference, soft dusk
light from the left, clean painted edges, on a truly transparent background". No text, letters or numbers. No logos. Boys and men only,
modest frum dress. PNG.

| # | File | Used as | Size | Prompt (after the line above) |
|---|---|---|---|---|
| 1 | `game-e4-boys-run` | the runners, seen from behind: a 4-frame run cycle | 2048 x 512, 4 cells of 512 x 512 | Avi and Dov (from the reference) running side by side AWAY from the viewer down a street, seen from behind and a little above, full body, the same size in every cell; four frames of one running stride (left foot forward, passing, right foot forward, passing); tzitzis swinging, one boy holding a small notepad |
| 2 | `game-e4-boys-leap` | a jump over a goat or a basket | 512 x 512 | Avi and Dov seen from behind, both in mid-leap, knees tucked, arms up, joyful, full body |
| 3 | `game-e4-boys-bump` | a comic bump into a shut gate or a mule | 512 x 512 | Avi and Dov seen from behind, bounced back a step, one rubbing his head, the other's yarmulke tipped, both laughing; harmless and funny |
| 4 | `game-e4-tzvi-run` | Reb Tzvi running beside them on the sidewalk | 1024 x 512, 2 cells of 512 x 512 | Reb Tzvi (from the reference: beard, apron, rolled newspaper) running, seen from the side and a little behind, one hand holding his hat on; two frames of a stride |

**When they arrive** (Drive "Tashbar Art Inbox", issue #1489): check each against its line and the picture rules; app-ready webp in
`art/pics/` with catalog rows; in `chase.js` swap `cut('game-e4-boys', ...)` for the run cells (frame by `run.t` and `run.v`), the leap
cell while `ST.air`, the bump cell while `run.stumble > 0`; Reb Tzvi's two cells the same way. Until then the standing cut-outs bob,
lean and hop (the game does not wait).
