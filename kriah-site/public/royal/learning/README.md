# Royal Journey: lane B, learning (handoff to A)

Folder `kriah-site/public/royal/learning/`, branch `claude/kriyah-2-learning` (from `claude/kriyah-system` 7baf8576b). It touches no 1.0 file.
Every file is UMD: in the browser it sets a global, in Node it is `require`d. Load the 1.0 engine first, in this order:
`../../course-items.js`, `../../course.js`, `../../system.js`. Without `course-items.js`, `KriahCourse.lesson()` returns a short lesson.

| File | Global | What A calls |
|---|---|---|
| `records.js` | `RoyalRecords` | `empty(key)`, `add(R, event)` -> `{ok, why}` (refusals are kept in `R.refused`), `summary(R, skillId, day)`, `due(R, day)`, `counts(R)` |
| `ladder.js` | `RoyalLadder` | `chapter(i)`, `lessons()`, `await quickPlace(item => Promise<boolean>)`, `authorityPlace(fn)` (the full 1.0 checkup, for the grown-up's detailed check), `repairFor(skillId, {confusedWith, missed})`, `migrateDryRun(S1)`, `version()` |
| `chapter.js` | `RoyalChapter` | `start(i, {reader, warm})`, `current(st)`, `answer(st, 'right'|'notyet'|'next', {at, confusedWith})` -> `{state, event}`, `summary(st, R)`, `save(st)` / `load(json)` |
| `strip.js` | `RoyalStrip` | `mount(document.body, {onRight, onNotyet})` -> `{ask(html), idle(html)}`. Fixed at the bottom, 96 px high, keys R and N, no motion, never moves or hides |
| `skillmap.js` | `RoyalSkillMap` | `html(R, skillIds, day)`, for the grown-up's panel only |
| `mic.js` | `RoyalMic` | `stateOf(device, consent)`, `pauses(state)`, `LINES`. It never records and never scores (D owns the real consent and mic screens) |
| `profiles.js` | `RoyalProfiles` | made-up readers `novice4`, `remedial12`, `returning`, `fluent12` (test only, never in the child's path) |
| `bench.html` | | lane B's test bench: how the pieces fit, with made-up readers, saving on the device only. Not the child's journey (A owns that) |

**Contract** (ROYAL-BOARD): every scored step gives one event `{syntheticReaderKey, skillId, itemId, mode, aidUsed, verifiedBy, result, version, at}`, plus an optional `confusedWith`.
- `read` + `adult` is the only spoken evidence.
- `recognize` events are always `verifiedBy:'none'`, with their own score.
- A `read` with `none` is kept as "self-read", pending.
- `replay` writes nothing.
- Any other verifier (`mic`, `auto`, `asr`, `listener`, `model`) is refused.
- `itemId` is the item's own text plus its kind, so "3 different items" means 3 different texts.
- Reader keys must be made up (`synth-`, `test-`, `demo-`, `fake-`).

**Rules built in:**
- **Mastery:** 3 different items read right, alone, heard by a grown-up, since his last unaided Not yet.
- **Retained:** then a right read on a later spaced day (1, 3, 7, 14).
- **After a miss:** a Not yet drops him to learning and schedules repair for tomorrow.
- **Chapter order:** model, teach (read with help), guided (pointing with help), then fresh reads and picks woven together (at most 4 + 3), then a checkpoint.
- **Repair:** a miss on a fresh read brings repair at once: the look-alike's line from the engine's TWINS, then a fresh read with no help. A look-alike he hasn't been taught is shown only when the grown-up named that mix-up.
- **Struggling:** two misses in a row shorten the mission, and it ends on a success.
- **Placement:** at most 14 reads. It reads the later letter of each "Side by side" look-alike lesson before passing the letters band, so it never starts him past an unchecked lesson.

**Tests (no network, made-up readers):**
- `node kriah-site/public/royal/learning/tests/learning.test.js`: the rules, placement against the full 1.0 checkup, the chapter, repair, resume, mic states, and that no capture, network or database is used.
- `node kriah-site/public/royal/learning/tests/bench-play.js [shots]`: the bench at 1366x768 (keys) and 390x844 (touch), nothing forced. It checks:
  - every screen: strip on top and in one place, Hebrew not covered, at most one gold action, nothing behind the strip;
  - the chapter: the browser's chapter equals the engine's, the deliberate miss gets repair, exact resume, the returning reader continues;
  - placement and mic: the remedial reader is placed at Beis/Kaf, mic denied and unplugged recover to the same step, and a press while paused writes nothing;
  - the skill map keeps reading and pointing apart;
  - 0 requests leave the machine, 0 page errors.

**Honest gaps:**
- **Not a game:** the bench is plain cards on Dot's fortress art, not the Royal Journey game (A and C own that).
- **Mastery takes more than chapter 1:** lesson 0 has one spoken item per letter, so "reads it alone" can't happen until later lessons.
- **No voice:** voice is on hold, and the pointing question ("Which one is Beis?") needs a grown-up to say it.
- **Timing:** timings are robot timings, not a child's. No physical Chromebook was used.
- **Simple repair line:** for a letter with no taught look-alike, the repair line is plain ("Look again, then read it with the grown-up.").

**Finding for the 1.0 owner (SHIP / GATE):** a made-up 12-year-old who mixes Beis/Kaf and Daled/Reish is placed by the full 1.0 checkup at lesson 18 ("Side by side: Daled and Reish"), past "Side by side: Beis and Kaf" (lesson 11).

## Check of A's combined builds 45186d769 and ddab36e47 (2026-12-23, emulation only)

`tests/journey-check.js` plays A's real `royal/index.html` with the made-up readers (Chromium emulation, 1366x768 keys and 390x844 touch; no physical Chromebook):
`ROOT=<checkout>/kriah-site/public node kriah-site/public/royal/learning/tests/journey-check.js`

On 45186d769 and on ddab36e47 as pushed (same result): placement matches the bench for every profile (novice 0, remedial 11, returning 1, fluent 102), the strip stays on top in one place and never covers the Hebrew, tapping and flight stay apart from reading aloud, a miss gets repair and a fresh read, and the same step comes back after closing. 6 gaps:

1. `skillmap.js` is not loaded, so the grown-up panel has no "n of 3 different items" per skill.
2. Twin teach cards write skill ids that are not on the ladder (`L:בּ כּ`, `L:ג נ`, `L:ט מ`; they should be `TW:בּ|כּ`, `TW:ג|נ`, `TW:ט|מ`).
3. The panel's status has its own rule: after 3 unaided rights, a Not yet the next day still shows "independent" (records.js: "learning").
4. Exact resume: a Right pressed less than half a second before closing is saved, but the same read is asked again on reopen (1366 and 390), so a second press counts it twice.
5. `index.html` asks fonts.googleapis.com for its fonts (blocked in the test; a real device would call Google).
6. `chapter.js`, `strip.js` and `mic.js` are not used: A has its own steps, strip and mic card. No change asked; the steps and the strip pass the checks above.

`wiring/a-wiring-ddab36e47.patch` (applies cleanly to 45186d769 and ddab36e47; 9 lines added, 6 changed in `journey.js` and `index.html`) fixes 1 to 4. With it on ddab36e47, `journey-check.js` gives all ok (25) and A's own `tests/play-royal.js` still gives all ok (120); on 45186d769, 74 ok. Gap 5 is A's choice (fonts kept on the device).

## New reader, whole flow: local candidate vs integrated (2026-12-23, emulation only)

`tests/new-reader-flow.js` takes one made-up new reader through the whole page: name, consent, mic blocked, then unplugged, then back, placement, mic unplugged in the middle of a read, one deliberate miss, repair, the flight, the gate (reward), reopen. Then it checks the grown-up report and that the made-up 1.0 keys on the same site are never read or changed. Synthetic mic stand-in only (Chromium's fake device); 1366 keys and 390 touch; no Chromebook, no child.

| Build | Result |
|---|---|
| INTEGRATED: A's `claude/kriyah-2-royal-journey` **0025a9be9** (09:12 UTC; combines B 2411f93b7, C 14c9ff819, D 8e6e58fac) | **all ok (34)**; also `journey-check.js` 25 ok, A's `play-royal.js` 126 ok, `learning.test.js` ALL PASS. D's `play-privacy.js` stops at the consent screen (one line, below); with it, 52 ok. A's mic pause is a dialog over the page (`.rj-micpause`): nothing is scored while it is open, Try again returns to the same step |
| INTEGRATED: A's ddab36e47 as pushed (before 0025a9be9) | 26 ok, 8 gaps (4 at each size): no consent screen; mic unplugged mid-read shows no card and a Right pressed while it is off is saved; no skill map; no recording/delete part in the report |
| LOCAL CANDIDATE, not on any shared branch: ddab36e47 + `wiring/a-wiring-ddab36e47.patch` + seat D's `royal/privacy/` from 8e6e58fac, wired by D's README steps 1-4 (`wiring/candidate-B-D-ddab36e47.patch`, A's two files: 25 added, 9 changed) | all ok (34) |

The same in both: placement at lesson 0, mic blocked and unplugged at set-up give plain help, the miss gets repair and a fresh read, the gate opens and the lesson is marked done, flight events never change spoken evidence or status, the report's read-aloud total matches his events, reopen gives CONTINUE on lesson 1, 2.0 writes only `royal-journey-v1` and never reads a 1.0 key, nothing leaves the page except the font request (5 above).

On the candidate, A's `play-royal.js`, D's `play-privacy.js` and `journey-check.js` stop at the new consent screen. Each needs one line: when `.rp-card` shows, press "A teacher is setting him up" (`.rp-later`). With that line (local copies only for A's and D's), they give 120, 52 and 25 ok. `journey-check.js` has the line now.

## Academic rules, round 2 (2026-12-23 16:25-, on the newest combined build: COORD lane 3df1250f6)

What changed in `royal/learning/` (B's files only; no A UI or D privacy file was edited):

| File | Change | Why |
|---|---|---|
| `ladder.js` | Placement: a section only searches above what earlier sections already proved; skills taught below that get ONE item each (lowest first), and the first one he misses is his start. At most 14 reads, or 16 while he has missed at most 2. | A made-up 13-year-old who knows every nekudah was placed at lesson 32 instead of 45 (the rules section jumped to lesson 83, then the 14 reads ran out climbing from 27). Now 45, the same as the full 1.0 checkup; a reader who never learned the helper Yud starts at it (32), not past it. |
| `records.js` (rj-records-2) | "3 different reads" = a different written item, or the same item on another day. `read:X`, `again:X`, `review:X`, `gate:X` are one item (`itemKey`). | The same item asked again under another step name counted as new (overstated mastery). A single letter has no other item until nekudos (lesson 22), so on the old rule Alef could not reach "reads it alone" for weeks. |
| `review.js` (new) | `RoyalReview.plan(rec, today, lesson)`: up to 3 chazara reads at the start of a chapter: missed last time, then spaced checks that are due, then skills still being built, then one earlier skill never heard (cumulative). Fresh items when the course has them; only content taught before the lesson. | The journey had no chazara: spaced checks were never asked, so "remembers it" could not honestly happen. |
| `skillmap.js` | `RoyalSkillMap.goal(rec, lesson, today)`: the level's goal in plain words ("3 different reads each with no Not yet in between; then a check on a later day ... Opening the gate is one good read, not the goal"), and where he is on each skill. Wording "different reads". | Level goals visible to the grown-up; the gate is never shown as mastery. |
| `profiles.js` | 6 more made-up readers (letters7, mid9, nek10, sheva13, rule11, rule12). | Placement acceptance for older remedial readers. |

For A (or COORD) to take, 5 lines in A's two files, exactly `wiring/b-academic-wiring-3df1250f6.patch`:
1. `index.html`: add `'learning/review.js'` to the optional-loader list after `'learning/skillmap.js'`.
2. `journey.js` `keep()`: if the saved `r.rec.version` is not `RoyalRecords.VERSION`, rebuild `r.rec` from `r.events` first (made-up preview data, nothing lost).
3. `journey.js` `open()`: once per chapter (`c.rv`), splice `RoyalReview.plan(R().rec, RoyalRecords.dayOf(now()), c.lesson)` as `{t:'read', it, review:it.why}` steps right after the open step (the day is the day he opens it).
4. `journey.js` `grownUps()`: `RoyalSkillMap.goal(r.rec, r.ch.lesson, today).html` above the skill map.

Tests (all made-up readers; browser runs are EMULATION ONLY: Playwright Chromium 1366x768 keys and 390x844 touch, a JavaScript mic stand-in plus Chromium's fake device; no Chromebook, no child, nothing recorded):
- `tests/academic.test.js` (Node): course accuracy (2055 items, none uses a later skill, every scored item has the words to hear, letter items said with their name), placement for 10 made-up readers (short, at most 3 misses in a row, never past the first gap), different reads, recognition and help never count as reading alone, chazara order and content, spaced chain 1 then 3 days, level goal wording.
- `tests/returning-flow.js` (browser): one returning reader over 3 days (days simulated by moving his saved events back; no clock change), consent, fake mic, placement, chapter with a miss, chazara first on days 2 and 3, scored by the grown-up, saved record equal to one rebuilt from his events, level goal in the panel, no tap or flight counted as reading.
- `tests/rj-helpers.js`: shared helpers (copied from `new-reader-flow.js`).

## Academic QA, round 3 (2026-12-23 21:20-, on COORD's combined candidate 34fc5a4d3 = A c6790ec48 + B 8d48f0017 + B wiring)

New test `tests/academic-flow.js`: three made-up readers through the real page. Each learns what a chapter teaches but keeps his gaps: novice4 (4, 1366 keys), remedial12 (12, mixes Beis/Kaf, 390 touch), sheva13 (13, stops at Sheva, 1366 keys). Checks: quick start, decodable signs on every screen (flight included), reteach, no loops, mastery only from reading aloud, taps as recognition, and the next day's chazara.

Found on 34fc5a4d3 and fixed in B's files:
1. `review.js`: a placement miss came back as chazara minutes later, before the lesson that teaches it (remedial12 missed Kaf 3 times in one sitting). Now a repair is asked from the next day on, and never for a skill this lesson itself teaches or contrasts.
2. `records.js`: a Not yet on a word marked every sign in it for repair (sheva13 "knew every read", yet the next day was drilled on Beis-Kometz and Lamed-Kometz from a placement Sheva word). Now, when the page sends `itemSkills`, the miss is pinned on the word's newest sign. The older signs keep their count and get no repair. Without `itemSkills`, behaviour is unchanged.
3. `ladder.js`: the placement reason names the lesson ("He reads everything before Meet Sheva, not that yet") instead of "the first reading rules".

For A / COORD, ONE line: `wiring/b-itemskills-34fc5a4d3.patch` (`journey.js` `attempt()`: add `itemSkills:ids.length > 1 ? ids : undefined` to the event).

Results (EMULATION ONLY: Playwright Chromium 1366x768 keys + 390x844 touch, mic stand-in; no Chromebook, no child, nothing recorded):
- COMBINED 34fc5a4d3 as pushed: `academic-flow.js` 21 ok, 1 gap (Kaf missed 3 times).
- LOCAL CANDIDATE 34fc5a4d3 + B files + the line: `academic-flow.js` 22 ok (all), `returning-flow.js` 28 ok, `new-reader-flow.js` 34 ok, `journey-check.js` 25 ok, A's `play-royal.js` 138 ok, A's `play-children.js` 17 ok, D's `play-privacy.js` 52 ok. Node: `academic.test.js` and `learning.test.js` ALL PASS.
- Quick start (robot): novice 2 answers / 7 presses; remedial 4 / 9; sheva13 13 / 18 (cap 16 answers).

## Round 4 (candidate 3 4e55cdd1f, 2026-12-24)
- **Found:** A's rows are read one lit sign at a time, itemId `row:<row>#n`. Records keyed the read by row + place, so the two Alefs of one row were two "different reads". On candidate 3 as built, a made-up 4-year-old was "reads it alone" for Alef and Beis after ONE first-day chapter, even after missing Alef (academic-flow: `L:א א  בּ  א#0@day`, `#2@day`).
- **Fixed in records.js (rj-records-3, B folder only, no wiring):** a row part is keyed by its own sign (taken as A's partsOf does, and only when the sign carries the event's skill), the same key as `read:<sign>`; the same sign on the same day counts once. VERSION bump makes saved records rebuild from events (A's keep() already does this).
- **Repair granularity (decided):** A is right. A miss on a lit sign is a miss on THAT sign: Not yet only on its skill, the reteach is `repair:<sign>`, then the whole row is read again alone (one fresh try; a second miss on the same sign: "next time", no loop). academic-flow now judges the lit sign, not the whole row, and proves the chain with a deliberate first-sign miss for novice4.
- Tests: `academic.test.js` 4d; `academic-flow.js` (lit sign, `#n` stripped, row signs in the decodable check, miss -> repair of the sign -> fresh read alone, no place keys); `new-reader-flow.js` accepts "Your lamp is lit!".
- **Day 2 and the older novice (Meir's play notes, 23:58 UTC):** academic-flow now plays day 1, moves the saved events back a day, and plays the REAL next lesson end to end (chazara first). New made-up `novice11` (11, reads nothing, 390 touch): placed at lesson 0 in 2 answers, same deliberate miss -> reteach -> fresh read. After 2 days a new reader's Alef is "reads it alone" only from 3 different reads over 2 days (`א@d1`, the lamp `א בּ@d1`, `א@d2`), never from one sitting.
- **Found: look-alike lessons lit the lamp on a letter he already knew.** Lessons 5, 11, 12, 18 ("Side by side") have no new letter, so A's `gateOf` fell back to the longest single letter: lesson 11 (Beis/Kaf) lit on `בּ` while the made-up 12-year-old missed Kaf twice; lesson 12 lit on `ו`. **Wiring for A: `wiring/b-twin-gate-4e55cdd1f.patch` (one line in gateOf):** a look-alike lesson's lamp is the lesson's first pair, read alone in one go (`בּ כּ`, skills both; a Not yet pins on the newer letter). With it the 12-year-old's lamp stays dark, lesson 11 comes back the next day and its own teaching reteaches Kaf (chazara never asks cold what today's lesson teaches).

## Round 5 (candidate 4 db13133b0, 2026-12-24)
- New made-up `twin10` (10, reads lessons 0-11): one deliberate Not yet at the look-alike lamp (lesson 12, `ו ן`).
- **Found on candidate 4 as pushed:** (a) the lamp retry after the reteach is the same pair in the same order, right after the grown-up said it (an echo); (b) B's records cleared the repair on that echo, so the next day's chazara never retried final Nun.
- **Fixed in B (records.js):** a right read the same day as the Not yet is counted but keeps the repair; only a right read on a later day clears it. **Wiring for A: `wiring/b-twin-retry-db13133b0.patch` (one line in gate()):** a look-alike pair comes back reversed (`ן ו`), a fresh read, not an echo. With both: Not yet only on final Nun (Vov as context), the reversed retry lights the lamp, and day 2's chazara opens with final Nun.
- **Placement (ladder.js):** a reader whose level sits just above the midpoint got 6 misses in a row (search halved down from the top). After 2 misses in a row it now asks the lowest open lesson (no retry there): twin10 6 reads, at most 3 misses in a row (was 9 and 6); every other made-up reader unchanged.
- academic.test 4e; academic-flow: twin10, gate retries counted as one lamp miss count, "no silent mastery from taps" for every reader.

## Round 6 (candidate 5 2e678a231, 2026-12-24)
Exact candidate 5 (A 456a31f1b + C 745e93c1e; `royal/learning/` = 2e3c76cc6): academic-flow 101, new-reader 34, returning 28, journey-check 25, bench-play 194, learning.test and academic.test ALL PASS; A play-royal and play-children (source and bundle), D play-privacy, C flight-lands (63; swap worst overlap 0 px at 1366 and 390) all ok. Twin miss, same-day echo, next-day retry, older novice and "no mastery from taps" all hold. Emulation only.
Gaps found, with exact patches for A (B wrote neither file; another reviewer, A or COORD, checks them before they go in):
- `wiring/b-twin-letters-2e678a231.patch` (journey.js, one line). B's own look-alike lamp line (round 4) also fired in the vowel look-alike lessons 23-26, 35 and 42, whose pair is named in words: the lamp showed "kometz pasach" in English, the grown-up was told he should say "kometz, pasach", and the reads were saved as made-up skills L:kometz / L:pasach. Now the pair rule applies only when both twins are Hebrew letters; those lessons keep A's own lamp (a real read, e.g. וָ זַ חָ). New check in journey-check: every lesson's lamp (103) is Hebrew only and records only real skills (fails on candidate 5, passes with the line).
- `wiring/b-bundle-2e678a231.patch` (tests/bundle.js, two lines). The private preview bundle (a) had no `system.js`, so B's placement never ran there and older or fluent readers could start only at lessons 0-2: it now carries a snapshot of `placeSections()` (fixed data), and journey-check on the bundle places all four bench readers as on the source (25 ok); (b) copied only each land's `-1` picture, so the flight in the Nekudos Tower and the Bridge was bare sky: it now copies `-2` too.
- B test fix: academic-flow looks up a pair's skills sign by sign (the bundle's snapshot answers one sign at a time).

## Round 7: blueprint 2026-12-24 (B's items: precision view, exact chazara, read-verdict adapter)
Built only the gaps (skillmap.js, records.js and review.js already had status, help kept apart, confusions, repair and spacing):
- `precision.js` (new, pure): reads his log and replays it through records.js (no second scoring): unaided attempted and right, first-try accuracy (`again:`/`repair:` never first tries), help apart, recurring trouble by type (dagesh and look-alike only from a confusion the grown-up marked; never a guessed cause), the lesson that teaches it and a next item from `review.itemFor`, week-by-week growth, reading rate only inside a continuous `run`, "no evidence yet". No ranking. Rendered for the grown-up at 1366 and 390: no sideways scroll, Hebrew 1.6x.
- Exact chazara: verified, no change needed in review.js: a missed sign comes back the next day (never the same day) as that sign; a missed word repairs only its newest sign (e.g. בַּד -> the closed-syllable rule, asked next day as אָב); a missed Sheva comes back as a Sheva item; help and a same-day echo never clear a repair.
- `listener.js` (new, research only): verdict adapter `correct / notyet / uncertain` with confidence, provenance (human or shadow), havara chosen by a grown-up. Only the grown-up's verdict becomes a records event; shadow verdicts are research only; uncertain goes to the grown-up; a consonant-only match cannot pass a nekudah, dagesh, final form, blend or rule; no error without phoneme evidence. Mock benchmark on 7 made-up text fixtures (no audio): a consonant-skeleton mock would pass 2 wrong vowels; after the rules 0 false accepts.
- `CONTRACT.md`: the events A's continuous reading run sends (one per scored read per skill; `arcade:`/`again:`/`repair:` item ids; optional `run`, `confusedWith` only when marked).
- `tests/precision.test.js`: made-up novice 4, remedial 12, older reader, returning reader; ALL PASS. learning.test and academic.test unchanged, ALL PASS.
These are B modules; A decides if and where the grown-up panel shows `RoyalPrecision.html`. Nothing here is loaded by index.html yet.
- 2026-12-24 Dot's source review a1b37efe (B's part, COORD 034e5918): reading rate = unique presses (`attemptId`) over active time only (gaps over 60 s left out, no first-interval bias; under 5 reads not applicable); records.js counts an `attemptId` + skill once (a resend after a reload is ignored; one event per skill stays); listener: no evidence, empty "heard", missing or invalid confidence, or uncertain -> route 'adult'. New made-up tests: one press on בָּד (several skills) = one read; the same press after a reload = no duplicate; an overnight pause in a run; fewer than 5 reads; Dot's listener cases. precision.test 50 ok.

## Round 8: one read per press, A's active intervals (Dot bbca72b8, A d566b57f3)
- `precision.js`: totals and weeks count **physical reads** (one per `attemptId` press); the per-skill sums stay as `observations`.
  The reading rate uses only A's explicit `activeMs` (hidden page, grown-up panel and help never count), 5+ timed unaided reads or
  "not applicable"; the old wall-time gaps are gone. One rate in the app: B's (A removed its own in d566b57f3).
- `tests/precision.test.js` 55 ok: multi-skill single press (בָּד, 5 skills = 1 read), reload duplicate (nothing changes), a run with a
  Not yet, a help read, a retry, an untimed press, an overnight time and bad times, a skipped sign, 4 timed reads = no rate.
- `tests/run-precision.js` (new): A's real road run end to end through B's view, 1366 keys + 390 touch: hidden page 1.5 s and
  grown-up panel 1.5 s are not reading time, reload mid-run sends nothing again, one press = one read, help has no time.
  Run: `ROOT=<checkout>/kriah-site/public node kriah-site/public/royal/learning/tests/run-precision.js`
- `tests/journey-check.js`: "3 different items" keyed as records.js counts them (`itemKey` + day), as A asked (11:42 UTC);
  a GAP only when a skill shows as read alone with fewer than 3.

## B-NEXT: the learning side of Royal Next (`next.js`, `RoyalNext`; session_01CJTs1fWAqW8q387SbUjyK9, 2026-12-25)

Brief: `docs/kriah/royal/ROYAL-NEXT.md` (B-NEXT lane). Data and pure functions A reads; no DOM, audio, network or storage; no Hebrew of its own.

| Piece | What A calls | The rule |
|---|---|---|
| Placement path | `await RoyalNext.place(ask)` (same `ask` as `quickPlace`) | First sign is Alef, alone (a new reader: 1 sign, starts at lesson 0). After 2 misses in a row the next sign is a **breather** he already read right in this placement; a missed breather means he is tired: placement stops. It **ends on a success**: `landing.kind` `right` (his last read), `read` (one more sign he read right: "One you know. Read it to open the gate!") or `together` (no right read: the gate opens and they learn it together). Same start lesson as the candidate for all 12 made-up readers. `ladder.js quickPlace(ask, {entry, maxRun})`: both off by default, so the candidate is unchanged. |
| Retry rule | `RoyalNext.afterMiss({show, missesToday, inRow, teachStep, easy, goal, read})` -> steps; `RoyalNext.easySign(R, events, day, not)` | 1st miss: another way (aided), the same sign fresh 2 signs later. 2nd miss of the same sign: back to its teaching (**review signs too**, from the lesson that teaches them), then one fresh read. 3rd: said together, aside until tomorrow's chazara (at most 3 scored tries a sign a day). 2 misses in a row on any signs: the next read is a sign he already read alone today; a run's goal drops by one (never below 2 or below what he has read + 1). |
| Mastery | `RoyalNext.signs(R, ids, day)`, `RoyalNext.MASTERY` | new, learning, together (with help), alone (stars = different reads alone of 3), mastered (3 different reads alone, grown-up heard, no Not yet between), kept (right again on a later day). A tap, flight, pick, help or gate is never mastery. A Not yet alone resets the stars. |
| Grown-up map | `RoyalNext.map(R, {lesson, step, steps}, day)` | One line ("<land> · lesson n of m: <title> · step k of K"), the road for him (lands done / now / ahead, no words), per land signs / mastered / learning, trouble (missed 2+ or a marked mix-up), today's chazara, the next lesson. |

Checks: `node kriah-site/public/royal/learning/tests/next.test.js` (ALL PASS: 12 made-up readers' placement, a tired reader at every point, the retry table, a reader who misses every time, mastery states, the map, no DOM/network/Hebrew in next.js). learning, academic and precision tests still ALL PASS.

**Wiring offered to A / COORD** (commit after this one on `claude/claim-b-next`; journey.js + index.html only): placement through `RoyalNext.place` with the landing line, `nextMiss()` / `teachStepOf()` for the retry rule, `c.inRow` reset on a right read alone. With it, on the Royal Next tree: play-royal all ok (209; novice 1 placement read instead of 2; the test's struggling reader 12 instead of 9: the first easy sign, one breather, the landing), road-guard all ok, play-children all ok. A browser drive (Chromium emulation, keys 1366, touch 390): 2 misses in a row -> an easy sign he read; Alef (a review sign) missed twice -> "Let us learn it again", one fresh read, a third miss -> aside; landing "One you know. Read it to open the gate!"; 0 page errors. Not done: a person's look on a real Chromebook; no audio heard.

**Wiring offer 2 (map):** CONTINUE shows the grown-up one line from `RoyalNext.map` ("The Nekudos Tower · lesson 1 of 8: Meet Kometz and Pasach · step 2 of 16", plus today's chazara count); For grown-ups opens with "The road": lands behind him / he is here / next, signs, mastered, learning, what to practise, today's chazara, the next lesson and the mastery rule in plain words. play-royal all ok (209) with it; looked at 1366 and 390.
