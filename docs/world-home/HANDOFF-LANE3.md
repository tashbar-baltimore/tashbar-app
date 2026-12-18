# Lane 3 HANDOFF: My Learning and the Morning Door

- **Branch:** `claude/wonderful-gauss-wdxtyo` (made from `claude/royal-road`; claim branch `claude/royal-claim-lane3`).
- **Look page:** not yet (comes with the first build).
- **Waits on:** Lane 1's split on `claude/royal-road` ("SPLIT DONE") before I touch `index.html` or `road.js`. Until then: plan, data, art, and `royal/today.js` as a new file nothing loads yet.

## Done
1. Read the 1.0 server for "work for today" (below), wrote the smallest 1.0 change as a plan: `docs/world-home/patch-1.0-core-addon.md`.
2. Chose the art (below); brought `kk-garden-open` into the library with its catalog row.
3. `v2/app/royal/today.js` (new; nothing loads it yet): `normalizeDay`, `fromDeskAndList` (until `ycMyDay`), `loadDay`, `doorState`, `DEMO_DAY`, `openGarden` (the My Learning garden: core on stone stops with a golden halo and a faint gold arrow, add-ons lit, the rest as a quiet row, gold marks, the garden glow when all core is done), `markDone`, and `morningDoor(THREE, door)` (warm glow, light under the door, a pool on the step; one hook line in the palace file). Looked at the garden alone at 1366x768 and 390x844 (no page errors): readable, nothing overlaps. `v2check` and `art` pass.

## Exact next step
Once SPLIT DONE is on `claude/royal-road`: merge it in, then hook `today.js` into `index.html`: (a) the preview boy 3333 with `DEMO_DAY` (one line in `demo.js`); (b) after sign-in, `boy.day = await loadDay(call, token)`; (c) `openPage('@today')` with `boy.day.has` opens the garden on top of the room page, its quiet row opening the ring at that room; a piece that is a 2.0 lesson opens `playLesson`, else the garden says "<name> is coming to 2.0" (preview: a stand-in that marks it done); (d) the Morning Door: `doorState(boy.day)`: one hook line in `royal/gate.js` for the warm glow and the light under the door, and the kit gold Start on its step (the one gold button). Then film a whole morning at both sizes.

## A boy's "work for today": what it is made of and where each part comes from (1.0 server, read 2026-12-18)
| Part | 1.0 source | Core or add-on | Can a boy read it now? |
|---|---|---|---|
| His list (the "bucket") | `ClassesBucket.js` `ycSaveBucket` / `ycBucketNow_`; staff: Give work > Change his list; with none, the standard list `YC.AUTO` | **Already core and add-ons** | Only via `tmMine`, only Mon–Thu 2:30–3:30 |
| Lessons a teacher gave him | `libApply` `assign` (2.0's Give Work), `sgPick`, parents' `libParentAssign`; tab `SG_Picks`, due dates in `LIB.DUE` | No mark today | Any time: `sgMyDesk`, `libMyLibrary` (with due) |
| Today's list | `DailyPlan.js` `tdlToday` (from his ladders; K–1 none) | Core by nature | Any time |
| His teacher's live class | `tmMine` | A lock, not a choice | Already shown in 2.0 as `cls` |

What 2.0 sign-in returns today (`v2/app/index.html` login): `{kind, token, sid, name, money, today:null, cls, grade}`. `today` is always null; no list is read.

**Decision (mine, within the HoS's decisions):** 2.0 reads one call, `ycMyDay(token)` (the plan), and shows exactly what it sends: `core`, `addons`, `complete`. Until that 1.0 change is live, 2.0 builds the same shape from what already exists: `sgMyDesk` picks (Reading/Writing/Math = core, the rest = add-ons) plus `tdlToday` lines (core). The preview school has a boy with all kinds.

**Note for the HoS (not a question):** in 1.0 the add-ons stay closed until his core is done. Per "Locks on doors: not now", 2.0 shows them open; 1.0's afternoon lock keeps its own rule.

## Art (searched the catalog first)
- My Learning garden backdrop: `kk-garden-open` (Kriyah Kingdom, the Listening Garden, open and glowing; no people). Lane 3 brings it into `art/` with its catalog row from `claude/lucid-gates-yf8of1` in the commit that first uses it. Other lanes: don't bring the same file twice.
- A core spot: `ycw-k-stop` (round stone platform with a soft gold ring), already in the library, with the subject icons (`ycb-ic-*`) standing on it; the halo is drawn in code.
- Done: `ycw-k-crystal-lit` style sparkle drawn in code + a gold mark; the garden glow when all core is done: `ycw-k-board-glow` (already in the library).
- The Start plaque on the door step: a kit gold button (`window.TLK`), no new art.

## Open problems
- none yet

## How to run the checks
`node v2/build.js && npx http-server v2/dist` then `/?demo=1`; `node tests/lib/v2check.js`; `node tests/lib/art.js`.
