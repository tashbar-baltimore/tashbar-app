# Trail 2 parts bin: offered to the G-MOTO owner (2026-12-24)

session_01T5wrcnEi6xHWFwsXspDD8g started a Games 2.0 slice of The Trail at 05:3x UTC on this branch, then found that
**session_01T5wrcioM3B3xQJACpttZ34 holds G-MOTO on the board (took it 05:16 UTC, branch claude/optimistic-mendel-5bk2z4)**.
So this session stepped off G-MOTO and claims nothing in `games/trail`. What it built is in a private lab copy, free for the owner to take or leave:

- `v2/app/lab/trail2/` (look: `/lab/trail2/?lv=R1`, `?lv=R4`, `?lv=H2`), a copy of games/trail plus:
  - **Coached first jump (R1):** "Watch Zaidy" (numbered steps, only the right ramp can be picked, pays nothing, doesn't count), then "Together", then his turn.
  - **Coin Run (R4):** coins float over the trail; he hops to grab them; the Jump board never shows his total; land exact = right; short/over = a miss with "You had 38¢. You need 7¢ more." Backspace drops a coin. The stream always holds the coins the amount needs.
  - **Race Dovi (H2):** a rival rider (bake-bike art) that follows the pressure speed, stops when the bike waits at the gate and on a break, plus a race line ("You lead by 6 m").
  - **Brake** (←/A, red pad), **turbo he banks and fires** (one cell per unaided first-try right, 3 at most; it burns only on the open trail), **Take a break** (P/Esc), and **engine sound** following speed (library sfx-launch + wind loops only).
- `v2/tests/trail2.js`: 15 checks (idle gives nothing, no total on the Jump board, exact/short coins, coached jump, turbo cell and wait, Dovi stops at the gate and on a break, resume, pads ≥44 px, no page errors). 0 fails, 2026-12-24 06:05 UTC.

Not reviewed independently; not on any live or board page. Next job of this session: adventure #3 Midbar Rally (see MONDAY).
