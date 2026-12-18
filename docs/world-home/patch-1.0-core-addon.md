# 1.0 server change: "Core: he has to do it" or "Add-on: he can do it" (plan for Lane 3, 2026-12-18)

This is a plan only. It is its own 1.0 pull request later (it changes `src/`, which a 2.0 lane may not touch).
2.0's My Learning is built against the shape at the bottom, and the preview school already shows both kinds.

## What 1.0 does today (read from the code, 2026-12-18)

A boy's work for today comes from four places in 1.0:

| Where | Who sets it | Core or add-on today? | What a boy can read, and when |
|---|---|---|---|
| **His list** (the "bucket": `src/ClassesBucket.js`, `ycSaveBucket`, `ycBucketNow_`) | Any staff member: Teachers > Give work > Change his list. With no list of his own, the standard list `YC.AUTO` (core: Math, Sky Bridges game, Reading, Writing, Quick review; add-ons: Science, Social Studies, Computing). | **Yes, already.** `core` (3 to 8 things, any order) and `addons` (electives, trades, extras). In 1.0 the add-ons open only after all his core is done. | Only through `tmMine`, and only in the afternoon Independent Study period (Mon to Thu, 2:30 to 3:30). At any other time a boy has no call that returns it. |
| **Lessons a teacher gave him** (picks: `libApply` action `assign` in `src/Library.js`, `sgPick` in `src/StaffNotes.js`; tab `SG_Picks`, due dates in the `LIB.DUE` tab) | 2.0's Give Work (`libApply`), 1.0's Library and Staff Notes, parents (`libParentAssign`, marked `P-<id>`). | **No.** A pick has no core or add-on mark. | Any time: `sgMyDesk` (up to 8, with done) and `libMyLibrary` (with due dates). |
| **Today's list** (`src/DailyPlan.js`, `tdlToday`) | Nobody per boy: from where he stands on each ladder (Reading, Writing, Math, Kodesh, Science or Social Studies), amounts from `tdl:default` and `tdl:boy:<id>`. | It is all core by nature (it is what his daily bonus counts). | Any time: `tdlToday`. K–1 boys get none. |
| **His teacher's live class** (`tmStart`, `crStartClass`, Teacher Time `ycAssign`) | His teacher, for a class period. | Not a choice: he is locked to it. | `tmMine`; 2.0 already shows it as `cls` ("My Class"). |

## The smallest change (one 1.0 pull request)

1. **A pick carries the choice.** Add one column `need` to `SG_Picks` (`SGD.PICK_H` gets a 9th name, `'need'`, values `core` or `addon`).
   - `libApply` (`assign`) takes `req.need`: `'core'` or `'addon'`. With none given: `core` for a Reading, Writing or Math lesson (`READ.`, `LANG.`, `WRIT.`, `MATH.`), `addon` for anything else. Old rows with an empty cell read the same way.
   - `sgdPicks_` reads the 9th cell (rows written before the change have it empty; the default above applies).
   - `sgPick` and `libParentAssign` write `addon` (a parent's pick is never core).
2. **One read call for the boy's whole day, at any hour:** `ycMyDay(token)` in `src/ClassesBucket.js`, read-only, pays nothing.
   - His list resolved by `ycBucketNow_` whatever the hour (its `core` and `addons`, each with `done`).
   - His picks for today (no due date, or due today or later), each with `need`, `due`, `by` and `done` (`sgdDone_`).
   - Today's list lines from `tdlStatus_` when it is on for him, as core lines.
   - Same lesson twice: it shows once, as core if either source says core.
3. **Tests:** a pick with `need` and one without; the default by subject; a parent's pick is an add-on; `ycMyDay` outside the afternoon; nothing pays.

Nothing else changes in 1.0: the afternoon lock, the bucket screens, the daily bonus and the money are untouched.

## The shape 2.0 reads (`ycMyDay`)

```js
{ day: '2026-12-18',
  core:   [ {id:'MATH.L05.03', name:'Factor Hunt', subj:'MATH', kind:'lesson', done:false, due:'', by:'Rabbi Stern'}, ... ],
  addons: [ {id:'ELEC.ART.02', name:'Drawing Hands', subj:'ELEC', kind:'lesson', done:false, by:'Mr. Weiss'}, ... ],
  complete: false }   // every core piece done
```

- `kind`: `lesson`, `game` (id `GAME.<k>`), `review` (id `MR.REVIEW`) or `sheet` (id `SHEET.<id>`).
- `subj`: the first part of the id (`READ`, `LANG`, `MATH`, `SCI`, `SOC`, `COMP`, `ELEC`, `VOC`, `K:CHU`, ...). 2.0 picks the picture from it.
- 2.0 never adds, removes or reorders a piece. It shows what the server sent.

## One difference to know about

In 1.0 the add-ons stay closed until his core is done. The HoS's 2.0 decision (2026-12-18) is "Add-ons the teacher chose for him: lit, but with no halo. He can do them", and "Locks on doors: not now". So 2.0 shows add-ons open. `ycMyDay` sends them all; 1.0's own afternoon lock keeps its rule.
