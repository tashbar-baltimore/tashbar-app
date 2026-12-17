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

## Waits on
- `game-far-goldencity-2`: OUT until its creator answers (art rule g). A big golden dome over a walled Jerusalem-like city can read as a mosque dome. The Yard can use `-1` alone (mirror it for the other half). HOS QUESTION: may the second Golden City half (golden dome on the hilltop palace) go in, or should it be re-ordered without domes?

## Decided (and why)
- Title: crop instead of leaving it out, because the rest of the painting matches its order exactly and the temple sits in a strip at the very top.
- Golden City 2: leave out instead of crop, because the dome is in the middle of the strip and a crop would cut the palace in half.

## EXACT NEXT STEP
List the Art Inbox since 2026-12-17 04:30 UTC (`ca-b*-ch*`, `C0*_P*_r02`) and issue #1489, find whose each one is (grep the name in `docs/art-orders/`, `docs/v2-all/`), and bring in every one no other seat is bringing in.
