# Worker start / handoff card (one page; fill it in, do not re-read 29K of prompts)

> **DEC25 08:20 ET — current builder kickoff (HoS):** Read [MONDAY.md](MONDAY.md), [GAME-FEATURE-CATALOG.md](GAME-FEATURE-CATALOG.md) (100 specific selectable features) and [GAME-DEPTH-AUDIT.md](GAME-DEPTH-AUDIT.md) (22 game-family depth audits). Claim one available priority job. Build genuinely rich, immersive, skill-driven games rather than flat quiz reskins, selecting 6–10 suitable catalog features across at least four families, including at least two that directly change skill-dependent gameplay. Add meaningful missions, movement, earned progression, fresh replay and authentic visuals; prove academic correctness AND voluntary replay appeal. Read exact current audit, preserve useful tested baseline, work in bounded coherent upgrades, not tiny cosmetic patches. Independently test the game, post exact proof, then immediately claim the next eligible job; if all claims are active, audit an unreviewed game/lesson or take a free independent review. Keep core curriculum and Kriyah Kingdom moving in their own lanes. Continue autonomously within normal capacity, no duplicate claims, no student data or production deployment.

> **DEC24 19:43 ET — MANDATORY HoS experience reset: the games are “not even close” and need “a million times better everything.”** Every game owner: read the new top section of [GAMES-2-REBUILD.md](GAMES-2-REBUILD.md) now, including if you already have a claim. Stop producing tiny incremental patches as the primary result. Build a complete premium adventure with at least three genuinely different skill-driven missions, cinematic changing worlds, beautiful authentic artwork, natural motion, dramatic earned progression and fast controls. Functional tests alone are not a PASS: independently cold-play and assess genuine replay desire, before/after visuals, academic action, and exact current playable proof. Keep core and Royal work moving separately; preserve existing gates and claims.

> **DEC24 00:53 ET OVERRIDE — MEIR: STOP LAME PATCHES, BUILD THE REAL GAMES.** Read the current 20-adventure portfolio and visual/experience rule in [GAMES-2-REBUILD.md](GAMES-2-REBUILD.md), then current [MONDAY.md](MONDAY.md) claim rows. Claim one eligible distinct job; full experience rebuilds where weak, real movement, gorgeous cinematic worlds, skill drives action, adult-quality age-neutral style, meaningful earned progression, complete private playable proof and fresh independent play, no tiny patches deemed complete. Keep core and Royal research/build lanes moving separately. No duplicate work or unapproved publishing; use normal account capacity and approved art, exact art order for gaps. Keep working autonomously.
>
> **START HERE — MEIR'S DEC 24 00:04 ET FINISH-SPRINT DIRECTIVE (all new and returning builders):** Join the Tashbar 2.0 finish sprint. Read the Worker Start guide and current Monday board. Claim an available job without duplicating anyone. Finish the core curriculum, rebuild the games into genuinely exciting, immersive learning adventures, or advance Kriyah Kingdom. Follow all the latest quality standards. Test your work thoroughly, report it to Teachers COORD, and immediately take your next eligible job. Keep working autonomously without waiting for Meir. Nothing goes live without approval.
>
> **Where to work:** Core = math, spelling/word study, grammar, reading; use the current LEDGER, the MONDAY claim rows, and [GAMES-2-REBUILD.md](GAMES-2-REBUILD.md) for game work. Kriyah 2.0 claims and handoffs are in `docs/kriah/ROYAL-BOARD.md` on `claude/kriyah-board`, not the legacy LANES tracker. Respect existing claims and separate builders from independent reviewers. If all your initial tasks have owners, claim a genuinely unowned independent QA/review or owner-approved game upgrade, not a duplicate or a new tracker. Report exact SHA, actual playable evidence and limits; normal account capacity only. Quality over the date.

Not a new tracker and not new rules: the board is `MONDAY.md` (MEIR'S DIRECTIVE at the top) + LEDGER "MONDAY"; the claim lives in its seat row and `program/monday.json`. Where this card and a rule file differ, the rule file wins.

**MEIR 2026-12-23 13:38 ET — GAMES 2.0: actual experience-first rebuild, not patchwork.** Read [GAMES-2-REBUILD.md](GAMES-2-REBUILD.md) before any new game work. It supersedes older "no broad rewrite" guidance for the games' own interaction/level/reward designs: preserve the old playable baseline and proven curriculum, assets, input, performance scaffolding and APIs; rebuild each game's experience where necessary. Hover is a STARTING POINT, not a benchmark or ceiling. Owners must deliver a genuinely fun end-to-end vertical slice with skill-driven play and layered progression, then expand and independently replay. Keep live test gates and other seats' files intact.

## 1. Start (about 15 s, about 225 MB instead of a 4 GB full clone)
```
curl -fsSL https://raw.githubusercontent.com/tashbar-baltimore/tashbar-app/claude/v2-all/docs/v2-all/program/lane-checkout.sh -o /tmp/lane.sh
bash /tmp/lane.sh ~/job [EXTRA_PATH ...]      # e.g. src/Money.js only if the job needs it; never the whole repo
```
Gives v2/, tests/, docs/v2-all/, the rule docs (docs/*.md, art/README + CATALOG) and only the art 2.0 names, at the newest `claude/v2-all`; warns if v2 names art that is missing. No other branches, no history: to take in newer work, `git fetch --depth 50 origin claude/v2-all && git rebase origin/claude/v2-all` (if it says shallow: `git fetch --deepen 200 origin claude/v2-all`); never force-push a shared branch. More files: `git sparse-checkout add /src/Money.js`.

**OVERNIGHT 2026-12-23 (Meir 12:56 AM ET):** take the first OPEN `POOL-` row in MONDAY's seat table (or `G-HOVER-FLIGHT`), or the Kriyah GATE seat (`docs/kriah/LANES.md` on `claude/kriyah-board`, first priority). One owner each; never a second copy of an active seat.

## 2. Fill in (top of your HANDOFF.md / seat row)
| Field | Value |
|---|---|
| Seat (MONDAY.md) / session id | |
| Lock branch pushed | `claude/...` |
| Base commit of `claude/v2-all` | `git rev-parse --short HEAD` |
| HoS ask, his words, one line | |
| Exact files I own | `v2/app/<folder>/...` |
| Shared files I must NOT edit (their owner seat, from MONDAY.md) | e.g. `stage/stage.js`, `game-kit.js` |
| Tests that cover my files | `bash /tmp/lane.sh --tests ~/job` |

- **Art (Meir 2026-12-22):** all original art is Dot's. Order it in `docs/art-orders/` (one owner per file name; path, size, reference, screen). Place any row marked `READY TO PLACE` when its owner is not working on that part: look at 1366 and 390, write `PLACED` with the commit and the link, release it. Full rule: START HERE, ART POOL.

**MEIR 01:00 ET — spectacular effects from the first build:** Every game should have its own thrilling, immediately readable feedback: energetic sound and music (optional mute/reduced motion), cinematic speed trails, fiery rings or glowing effects, colorful sparks, safe cartoon explosions and surprising visual/sound payoffs, satisfying celebrations, earned upgrades, suspense and humor where appropriate. Use precisely timed bursts that reward correct understanding or meaningful progress, not continuous noise or a distraction from the question; never obscure answers, slow the next learning action, or punish slow learners. Adaptive effect quality and accessible alternatives keep gameplay smooth. Choose the best effects for each game's world; go further than the current race, not copy the same effect everywhere. Demonstrate these in the first playable proof, not a future wish list.

**MEIR 2026-12-23 00:59 ET — ALL GAMES, not just Hover Run:** Treat the flying race as a starting point for energy, not a benchmark or universal mechanic. Every game owner and independent reviewer must actually play as a child and proactively find/fix the next obvious defect before sending Meir a preview. Replace slow passive quiz loops with skill-driven action, interesting choices, changing routes/scenes/levels, quick next action, high-quality cinematic Dot art, purposeful sound, varied sincere chizuk, friendly recovery, suspense/humor and earnable replay rewards; no needless pauses, guesses, blocked/disappearing labels, repeated answers, broken keys/touch, or cosmetic reskins. Make a fluent child want many more correct repetitions than paper without penalizing a struggling child. Aim beyond Midbar Dash and Hover Run, on the weakest Chromebook, without making every subject a race. Show actual before/after gameplay with same-skill learning, different answer placements, miss/recovery, replay/progression, input and performance evidence. Fix shared causes once, keep builders moving, no extra approval gate or date-over-quality tradeoff.

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- Dec 28 is a target, not permission for mediocre work. Extra time is worth it for award-level lessons that really teach, and games boys choose to play all year.
- **Lessons** clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone on something new. No filler, no repeated answers.
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; Games 2.0 may rebuild its own experience per the newer directive; no duplicate claim or broad unrelated rewrite.
- New builders claim quiet or unowned ledger work under the 2-hour rule (`WORKER-START.md`).

## 3. Never bend (short; the full text is in the linked file)
- Nothing goes live, merges to main or publishes without Meir; 1.0 untouched; no `hold`; no draft PRs ([CLAUDE.md](../../CLAUDE.md), MONDAY directive).
- Teach, practice, deepen; at least Khan Academy level; plain words; real art from `art/` ([CLAUDE.md](../../CLAUDE.md) Teaching standard, [TEACH-PRACTICE-DEEPEN](../TEACH-PRACTICE-DEEPEN.md), [LESSON-STAGE](../LESSON-STAGE.md) section 0, [RULES](RULES.md) "NEVER BEND").
- MISTAKES gate S1 and baselines only shrink ([MISTAKES](MISTAKES.md), `program/mistakes.js`, `mistakes-baseline.json`).
- Art: search the catalog first, never delete/rename library items, picture rules ([art/README](../../art/README.md), [HANDOFF-PICS](../HANDOFF-PICS.md)).
- Save credits: read line ranges, test only what you changed; push with a current HANDOFF at least every 20 minutes (CLAUDE.md "Save credits").

- **Teaching gate (Meir 2026-12-22 10:56 ET), every core lesson:** the warm-up uses only what was learned before (a model at once if he misses); a new rule is shown and said plainly, a worked example shows how and why, one step together with fading help, then alone, then a fresh check; a missed earlier skill is taught, not re-asked; the lesson's real word every time; quick, no extra text. A game may do the teaching itself (model, coached step, fresh check inside it); game choices must pass dealt-run checks (no always-middle, left or right; no cycles; a coached answer is not mastery). Review (chazara) is in games over days (F-LOOP schedule), not repeated lesson screens. Read every teaching line aloud as the youngest boy; fix until it teaches (models in MONDAY). Full text: the MONDAY START HERE block.

## 4. Check (local = quick signal only, NEVER launch clearance)
```
bash /tmp/lane.sh --tests ~/job                       # tests for the v2/app folders you changed
bash /tmp/lane.sh --run ~/job v2/tests/<that>.js      # one test, about 80 s (build itself is about 1.5 s)
```
`--run` exits 1 on any fail or crash. `--tests` prints SHARED CODE CHANGED for stage/lib/royal/program or `v2/build.js`: its list is a sample only. GitHub's `test` check runs the whole kit once; that and the reviewer/HoS look are the gate. Look at it as a boy (1366x768 + phone) before "done".

## 5. Handoff (every push; replaces re-explaining)
- Done since base commit: `git diff --stat <base>..HEAD` (paste it, nothing more)
- Tests run + result: name, FAILS n
- Exact next step (one line) · Decided and why · Waiting on what (who)
- Rule still failing (label it, never call it done)
