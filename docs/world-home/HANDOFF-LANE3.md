# Lane 3 HANDOFF: My Learning and the Morning Door

- **Branch:** `claude/wonderful-gauss-wdxtyo` (made from `claude/royal-road`; claim branch `claude/royal-claim-lane3`).
- **Look page (before and after, Chromebook and phone, private until shared):** https://claude.ai/artifact/KgUMDhcrci1FCWWEVAkPgm
- **Waits on:** nothing for the 2.0 screens. The real data waits on the 1.0 change `ycMyDay` (plan: `patch-1.0-core-addon.md`, its own 1.0 pull request); until then 2.0 reads `sgMyDesk` + `tdlToday`.

## Done
1. Read the 1.0 server for "work for today" (below), wrote the smallest 1.0 change as a plan: `docs/world-home/patch-1.0-core-addon.md`.
2. Chose the art (below); brought `kk-garden-open` into the library with its catalog row.
3. `v2/app/royal/today.js` (new; nothing loads it yet): `normalizeDay`, `fromDeskAndList` (until `ycMyDay`), `loadDay`, `doorState`, `DEMO_DAY`, `openGarden` (the My Learning garden: core on stone stops with a golden halo and a faint gold arrow, add-ons lit, the rest as a quiet row, gold marks, the garden glow when all core is done), `markDone`, and `morningDoor(THREE, door)` (warm glow, light under the door, a pool on the step; one hook line in the palace file). Looked at the garden alone at 1366x768 and 390x844 (no page errors): readable, nothing overlaps. `v2check` and `art` pass.

4. Merged `claude/royal-road` (SPLIT DONE) and wired it (2026-12-18):
   - `index.html`: after a boy signs in, `loadToday` reads his day; the gold Start (`#mstep`) stands beside Ari on the Morning Door's step only while core work waits (body class `haswork` hides the old hidden "today" card, so it is the one gold button; the plain look shows it under the door); My Learning opens on the garden (`openToday`), its quiet row opens the room ring at that room, "‹ Today" brings the garden back; a piece that is a 2.0 lesson opens the lesson player, else "<name> is coming to 2.0"; in the preview a piece shows a note and gets its gold mark.
   - `road.js` (Lane 1's file, three one-line hooks, said in the commit): `morning(f,on)` in the API, `$r.morning.tick` each frame, and the `@step` label placed on the step.
   - `demo.js` (one line): code **6666** is a boy with work today.
   - Looked at the whole morning as 6666 at 1366x768 and 390x844, and with no 3D: sign-in, walk, the glowing door with Start, the garden, one piece done, a room and back, all core done (garden glows), Home: the door has no Start. No page errors (the no-3D room ring message is the existing fallback).

## Exact next step
1. Merge into `claude/royal-road`: MERGED 2026-12-18 (whole morning re-filmed on the combined branch, no page errors).
2. DONE 2026-12-18: Give Work asks "Does he have to do it?" for each piece (Core: he has to do it / Add-on: he can do it; core by default for Reading, Writing, Math) and sends `need` on `libApply`, one call per kind (the 1.0 server ignores it until the 1.0 change). Looked at it as 7777 at both sizes; no page errors.
3. Lane 5: hook `RoyalSound` into `openGarden` (a piece done, all core done) and `morningDoor`.
4. DONE: the look page (link at the top).
5. When the 1.0 change `ycMyDay` is live: nothing to change in 2.0 (`loadDay` asks it first). Then re-film with a real test boy.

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

## 2026-12-18 Prompt C step 4 (session_011PPoh37ayASqonsqGEiHr9, branch `claude/loving-mendel-ci7lic`, from `claude/royal-road`)
- 1.0 pull requests open (each goes live by itself when its tests pass): https://github.com/tashbar-baltimore/tashbar-app/pull/1519 (libApply takes `V2.<LESSONS id>` with its title in `names`; 1.0 screens hide V2 picks; test `tests/lib/v2give.js`) and https://github.com/tashbar-baltimore/tashbar-app/pull/1520 (`cnKioskFromStaff`, canteen or head role, on API_ALLOW; test `tests/lib/canteenoffice.js`).
- 2.0 on this branch: `today.js` reads V2 picks (title and subject from LESSONS.json), "Start here" on the first undone core piece; `index.html` opens V2 pieces in the lesson player, Give Work lists approved 2.0 lessons as `V2.<id>` and sends `names`.
- Looked at as 6666 and 7777 at both sizes (look-only LESSONS row in dist only): no page errors; v2check passes.
- Next: merge this branch into `claude/royal-road`; it goes live with the rest of 2.0 only on an approver's own line. Nothing a boy sees changes until LESSONS.json has an approved row.
