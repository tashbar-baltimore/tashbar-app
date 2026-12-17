# ART seat: picture intake (PROMPT-V6 seat G)

Seat ART: every picture that arrives (Art Inbox, issue #1489, the HoS's email replies) is checked against its order and the picture rules, put in `art/` with its catalog row the same day, and the seat it is for is told in its LANES row. Placing it in a game is that game's seat's job.

## Session log
- session_019CjfB3rJaT37yXz5jvDwUz took the open seat 2026-12-17 05:50 UTC. Rules read at `edccd4b27` (RULES, PROMPT-V6, GREAT-GAMES, MISTAKES).

## How to pull from the Art Inbox (what works)
- Drive folder `1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W`. List it with the Drive connector: `search_files` with `parentId = '<folder>'` (a name search misses files; earlier sessions said "no game-e5 file" while the files had been there since 2026-12-16 14:02).
- `download_file_content` saves the picture to disk (the result names the path under `~/.claude/projects/.../tool-results/`); no base64 lands in the chat.
- Processing script: `pip install scipy`, then the steps in "How" below.

## How (each picture)
1. Look at it against its order line and the picture rules (boys and men only, kosher, no words or numbers, no other religions' symbols, cast looks the same).
2. Cut-outs: drop stray specks (keep the alpha parts at least 3% of the largest), trim to the figure with 8 px.
3. `art/pics/<name>.webp`: at most 1,100 wide, at most 150 KB. `art/originals/<name>.png|jpg`: at most 1.45 MB.
4. `node tools/art-catalog.js` (slow: several minutes), then fill the row (what, band, order, licence, author, how it came, alt).
5. Mark the order line DONE; one line in the LANES row of the seat it is for.

## Done
- **GAME-E5-3 / E5-1 / E5-2 (The Builders' Yard), 7 of 8 in `art/`** (2026-12-17): `game-e5-reb-avraham`, `game-e5-workers`, `game-e5-family`, `game-e5-mule`, `game-e5-title`, `game-tex-dressed-stone`, `game-far-goldencity-1`. Order lines marked in `docs/art-orders/GAME-ART.md`.
  - `game-e5-title`: cropped to 1536 x 864 from y 130. The hilltop had a columned Greek-style temple (no other religions' symbols); the crop leaves it out, and the original in `art/originals` is the same crop.
  - `game-e5-reb-avraham`: his mason's square reads like the digit 7. In a number game show him mirrored (CSS `scaleX(-1)` or a flipped billboard).
  - `game-e5-mule`, `game-e5-family`: stray marks cut from the edges.

- **SNOW3 (Snowline), 4 of 4 in `art/`** (2026-12-17 06:02): `snow-map-mountain` (1100 wide webp, original 1260 jpg), `snow-gate-board`, `snow-gate-poles` and `snow-gate-flags` (kept as one file with 2 cells each, as ordered; 1G cuts the cells in code). All match their lines; transparent where asked. Order marked DONE.
- **MIDBAR-DASH-9 (Midbar Dash runners), 13 of 13 in `art/`** (2026-12-17 06:13): it had waited in the inbox since 2026-12-16 14:40. Slice map in the order file. All match the cast and the rules; halos trimmed.
- Not ours (owners named in issue #1489): `ca-b*-ch*` are Code Aleph book pictures (private repo `code-aleph`, the picture lead); `C0x_P..._N.._r02` are Shabbos Island; `world-r-*` and `ycb-*` are the Royal Road branch; `kk-*` are Kriyah Kingdom. GAMES-SKY-4 and GAME-E3-3 are already in `art/`.

## Waits on
- `game-far-goldencity-2`: OUT until its creator answers (art rule g). A big golden dome over a walled Jerusalem-like city can read as a mosque dome. The Yard can use `-1` alone (mirror it for the other half). HOS QUESTION: may the second Golden City half (golden dome on the hilltop palace) go in, or should it be re-ordered without domes?

## Decided (and why)
- Title: crop instead of leaving it out, because the rest of the painting matches its order exactly and the temple sits in a strip at the very top.
- Golden City 2: leave out instead of crop, because the dome is in the middle of the strip and a crop would cut the palace in half.

## Check-ins
- 06:14 UTC: all 2.0 arrivals in; every PROMPT-V6 seat and every review batch taken or claimed. Scheduled check-in 07:15 UTC (trig_01PFwJurEGs1mXW999t239av): Art Inbox + #1489, GAME-E4-3 first. Stop after 3 check-ins with nothing new.

## EXACT NEXT STEP
Every 2.0 order arrived so far is in `art/` (06:13). Still out: GAME-E4-3 (Case Files, sent 2026-12-17), GAMES-SKY-1 `ycw-k-*` (1.0 Sky world from 2026-12-10, superseded by GAMES-SKY-2/4: left alone). Check the open orders (`grep -l SENT docs/art-orders/*.md`) against the Art Inbox (`search_files` with parentId, newest first) every hour; bring in what arrives for a 2.0 seat. Between checks, take the next open seat in PROMPT-V6 section 2 H (1L0/2L0, BLEND, FIX4) or a review.
