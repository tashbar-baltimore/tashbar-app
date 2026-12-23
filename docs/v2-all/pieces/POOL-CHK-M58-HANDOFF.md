# POOL-CHK-M58 handoff (rules check, robot play and look: 16 math lessons)

| Field | Value |
|---|---|
| Seat / session | POOL-CHK-M58 / session_016N866vjsE4QFfM7kNNEmfc (claimed 2026-12-23 06:17 UTC; built none of these lessons) |
| Work branch | `claude/dazzling-sagan-1y9xft` |
| Base commit of `claude/v2-all` | 99a873f69 |
| HoS ask, his words | "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone on something new." / "Dot's original ChatGPT art only ... No stock stand-in without a specific art order." |
| Lessons | g3 dec3; g5 ord6 mfr6; g8 fn9 solve9 sys9 est9 pyth9 tran9 data9 table9 root9 real9 slope9 line9 exp9 |
| Shared files I changed | `v2/app/stage/pv.js` (plot kind, `PV.gridDemo`, `PV.smallGrid`, check's Look again), `v2/app/stage/pv.css` (`.pv-biggrid`) |

## Done
- **Rules check** (`audit.py` on a fresh run): all 16 meet every rule (772 of 772 in audit.json).
- **Robot play** (`v2/tests/g2-math-pv.js`, local build of 99a873f69): all 16 reach Done at 1366 (3 stars) and at 390 with misses (2 stars), FAILS 0. Merged into `play.json` at 99a873f69.
- **Look** at every screen of the run at both sizes (pictures from `G2SHOTS`), and every answer on them worked by hand: no wrong answer found. Teaching order (warm-up from earlier skills, each way shown then done together, a short try, a fresh check) is there in all 16.
- **Fixed (shared cause, once):**
  1. Phone grids too small to tap. fn9, slope9, line9, sys9 and tran9 lay their tap grid on the picture; at 390 each cell was about 16 px. Now `PV.smallGrid` sees cells under 22 px and the plot kind and `PV.gridDemo` draw the same grid (lines, pins, points, the readout) in the screen, about 30 px a cell. 1366 is unchanged (cells about 28-30 px, the grid stays on the picture). Seen on fn9 at 390.
  2. The check's "Look again" showed a sort's pile code as his answer ("Put each number in its pile. **10222**" in real9). A sort now shows nothing there; the reason below names the piles. 38 sort items use this.
  3. g3 dec3's Done picture was the Pixabay `bakery-bread-shelves.webp`; it is now Dot's canteen `cn-room-counter-1.webp`, as the rest of the lesson.
- **Art order** `docs/art-orders/M58-STOCK.md` (OPEN, for Dot): ord6's market scene (Wikimedia photo), root9's cube photo (Pixabay), exp9's earth-and-moon (Pixabay). sys9's bike photo was already ordered (`M8-SYS9.md`).

## Not recorded (and why)
- I did **not** add `look.js` records: I looked at a local build, not at the board link (this session cannot reach `tashbar-learning-v2--board-att1d7su.web.app`). A person (or a seat that opens the board link) records them.
- **Ready for a person's look record now** (no rule failing that I found; scores I would give, feel/words/teach/thinks): mfr6 4/4/5/4, solve9 4/4/4/4, est9 4/4/4/4, pyth9 4/4/4/4, data9 4/4/5/5, table9 4/4/4/4.
- **Waiting on art** (art rule still failing, label it, do not record): ord6, root9, exp9 (M58-STOCK), sys9 (M8-SYS9).
- **Changed by my shared fix** (a second person records): fn9, slope9, line9, tran9 (phone grid), real9 (Look again), dec3 (Done picture). Also touched, not in this seat: nonlin9, g5 cgrid6, g4 grid5, g6 quad7 (replayed below).

## Small things for the builders (not failing a rule)
- mfr6 check "Who's right?": when the fraction is 1/2, Avi says "4: 4 × 1. Times makes it bigger." (4 is not bigger). Owner: G5 math builder.
- dec3: with the pad, the big "2 dollars 9 cents = $?" wraps to 3 lines and the "?" stays under the answer after it is typed (shared big-text + pad layout).
- fn9 / slope9 hook asks a question before it is taught (a hook, the why teaches it).
- root9's Learn "cube root" could use the drawn cube (`iso`) instead of a photo until the art comes.

## Tests run
- `G2ONLY=<16 lessons> STDAUDIT=... G2SHOTS=... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`: FAILS 0, OKS 32.
- After the fixes: the same for fn9 slope9 line9 sys9 tran9 nonlin9 g5 cgrid6 g4 grid5 g6 quad7 dec3 (result below).

## Exact next step
A person opens the board link at 1366 and 390 and records the 6 ready lessons with `look.js add`; place M58-STOCK and M8-SYS9 art when Dot delivers.
