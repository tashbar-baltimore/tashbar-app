# Kriyah Kingdom: handoff (rewritten by CLEANUP, 2026-12-18; at most 150 lines)

A handoff, not a diary. The full history up to 2026-12-18 02:30 UTC: `docs/kriah/history/HANDOFF-2026-12-17.md`
(search it for a seat's old notes: `grep -n "FOR SPINE" docs/kriah/history/HANDOFF-2026-12-17.md`).
Rules for this file: each seat's section at most 12 lines (done in one line, the exact next step, waits on); replace, never append.

## Links
- Prompt (binding for builders): `docs/kriah/PROMPT.md` on `claude/kriyah-board`; where it stands: `docs/kriah/STATE-2026-12-18.md`.
- Seats: `docs/kriah/LANES.md` (branch `claude/kriyah-board`). Plan (only the HoS changes it): `kriah-site/BLUEPRINT.md`.
- Work branch: `claude/kriyah-system` (not live; one pull request after the HoS plays the pre-live link: `docs/kriah/SHIP-PR-DRAFT.md`).
- Live today: https://kriyah-kingdom.web.app (the older Kriyah Kingdom from main).
- **Pre-live link:** https://kriyah-kingdom--prelive-z7g0icw6.web.app (saves only to the test database `kriyah-test`).
  It rebuilds by itself after every push to `claude/kriyah-system` (`.github/workflows/kriyah-prelive-kick.yml` starts main's
  `kriyah-prelive`). By hand: `gh api -X POST repos/tashbar-baltimore/tashbar-app/actions/workflows/kriyah-prelive.yml/dispatches -f ref=main`.
- The HoS's test list: `docs/kriah/PRELIVE-TEST.md`; note: `docs/kriah/HOS-PREVIEW-NOTE.html`; his changes: `docs/kriah/FEEDBACK.md`
  (seat FEEDBACK; made on first change). Checker's log: `docs/kriah/CHECK.md`. Lesson looks: `docs/kriah/LESSONS-LOOK.md`.
- One ladder (every feature's home): `docs/kriah/ONE-LADDER.md`. World plan: `docs/kriah/WORLD-PLAN.md` (on `claude/kriyah-board`). Voice lines: `kriah-site/VOICE-LINES.md`.

## Decided (never re-decide; PROMPT section 6 has the full list)
- Alef-Beis in order, reading with Kometz from lesson 1; listening games only in the Warm-up Garden and never count.
- Lesson ids are lasting keys (`n:<tokens>`, `check:<land>`); `carry()` keeps old progress; a live boy is never sent back to Alef.
- Ranks = lands passed; the race never counts; nothing random (every item from a checked fixed list, `course-items.js`).
- An untaught look-alike only as the other choice in a "point to" card. Reading indoors in each land's room.
- The child never has to read English; the machine never says Hebrew (say.js HEBW guards it).
- The pre-live copy saves only to `kriyah-test`; the HoS's look at the pre-live link is the only gate before the one pull request.
- Placement ends with the grown-up's choice; nothing moves until the grown-up chooses.

## Checks (run what you changed; GitHub plays every screen test on the pull request)
```
node kriah-site/tests/check-items.js && node kriah-site/tools/spell-items.js   # every Hebrew item; spelled list
node kriah-site/tests/check-reader2.js    # a second, separate reader of every item (new Kometz Katan word: add to KAT)
node kriah-site/tests/check-onedoor.js    # one door, every ONE-LADDER home
node kriah-site/tests/check-voice.js      # every spoken line on VOICE-LINES, no machine Hebrew
node kriah-site/tests/spine.test.js && SIM_SWEEP=1 node kriah-site/tests/sim-system.js   # the one record, placement, made-up boys
node kriah-site/tests/play-system.js && node kriah-site/tests/play-start.js && node kriah-site/tests/play-local.js
FROM=0 TO=66 node kriah-site/tests/play-lessons.js   # all 67 lessons at 390 and 1366 (slow; use FROM/TO)
node kriah-site/tests/play-room.js && node kriah-site/tests/play-secret.js && node kriah-site/tests/play-nolabel.js   # rooms, lights, GLORY, a finished land's secret place; no label on a picture (BASE=<pre-live link> plays it there)
cd kriah-site && npx firebase emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/play-cloud.js"
   (also tests/rules.test.js, tests/storage.test.js; needs Java and www.gstatic.com allowed)
```
Other screen tests: `ls kriah-site/tests/play-*.js`. Pictures for your own look: scale 1, scratchpad only.

## Questions waiting (keep working; never decide them yourself)
- Rebbe: the letter order; the bare ך at a word's end; Mah Tovu's dagesh; a made-up word starting with a soft ב כ פ ת; early beats
  ending in a sounded Alef (בָּאָ); Tuf/Suf or Tov/Sov; a Tzeirei as the look-alike in lessons 38 and 41; `kriah-site/ITEMS-SPELLED.md`;
  הָיְתָה, לָיְלָה; new real words גָּנָב "a thief", נָדָב "Nadav" (lesson 19, Nun) and צָב "a turtle" (lesson 27, Tzadik); the stand-in Siddur Palace and Chumash Hall rooms.
- HoS: who records the 167 voice lines (sent, Gmail thread 1a2867e43a77d840); may the moon shield be a choice; a lawyer reading the
  sign-up agreement; please play the pre-live link (`docs/kriah/PRELIVE-TEST.md`).

## Seats
### CURRICULUM (session_01RmCu9r5RXoTh17oU3uDMaM, 2026-12-20): the course to the 2.0 Kriyah plan (docs/kriah/CURRICULUM-PROMPT.md)
- Done: the ladder (`docs/kriah/LADDER.md`); Part A (lands 0-2: letters a few a lesson, `cmp:` side by side, dot pairs, end letters
  beside their letter; Golden Gate check is the old `a:all`) and Part B step 1 (`n:kometz+pasach`, `set:b1:2`-`set:b1:5`). New skills:
  `TW:` look-alike pairs; set lessons teach their B: beats. carry() v3 (old records by what he knew), placement (set cards, TW cards),
  blame/repair/warm-up for TW and set beats. heart.js "tricky" line also names a beat or a look-alike pair ("Ches with Kometz").
  BANK: 78 items dropped that held skills taught later (Pasach closed words), supplements added for thin beats.
  Tests changed for the new order (ids, not numbers): sim-system, spine, heart, check-items (letters-only lessons), check-reader2 floor
  1500 -> 1200 (Part A has no reading items), sim card cap 80 -> 85 (4 sets + 4 side-by-side lessons to find: 84).
- Also done: `set:b1:words` (first real words, after `n:quiet`); side-by-side and set lessons have a meet card (the pair together).
- Also done: names under the letters in Part B lessons (quest.js named/modeOf, L.names): aloud in I do/we do, whisper in you do
  (faded, a tap shows them, cards tapped are counted), think in the check; tapped on more than a third: the check stays at whisper and
  finish(..., {whisper:true}) does not pass (the lesson comes back). Not yet: names on the multi-beat I-do model (parts slide together).
- Also done: Part B step 2 (`n:chirik` as a set, `set:b2:2`, `set:b2:words`). `listen:` = the Part's end check (LADDER).
- Also done: Part B step 3 (`n:tzeirei+segol`, `set:b3:2`, `set:b3:words`). Checkup cap 85 -> 90 (one card a set; a skip rule was tried
  and reverted: it misplaced a boy weak in the skipped set).
- Also done: Part B steps 4-6 (land 5, see LADDER). system.js repairDone: a failed repair whose slips all share an older letter or
  nekudah repairs that one next (וֹ slips were blamed on Vov-Cholam twice before Cholam). sim: a beat's repair counts as its
  nekudah coming back (as its o.fixed already did).
- Also done: steps 7-8: `n:sheva` and `n:chataf` (moved to land 6) show names under the letters (s.names); no `set:b7:2`
  (a Sheva beat alone is not a sound to drill letter by letter; the Sheva lists already read it with many letters).
- Also done: Part C (21 `c:` lessons, see LADDER). Lists made by a one-time generator (not kept; rules in LADDER), checked by
  check-items; rebbe to look at the made-up words.
- Also done: Part D step 2: `n:closed` moved to the start of land 7 (then `n:kaf-sheva`, `n:sheva2`); every list before it ends open
  (LADDER, Built so far); two open library books. Fixer was a one-time script (not kept).
- Also done: Part D (d:1, d:3:*, d:4, d:6-d:9; see LADDER Built so far). Lists from one-time generators (not kept).
- Also done: Part E (n:endyud, n:mapik, n:yo, e:mid, n:ui; LADDER). Soft-letter beats got open bank items (sim sweep).
- Also done: Part H `h:mix` (land 8, before ph:0).
- Next (exact): timed rereading in ph:/ch: (a "read it again, a little faster" round at the end of each line lesson, quest.js;
  the time shows only to the grown-up, never a race for the boy), then LANES row and the rebbe list below.
- Decided: the plan (HoS 12-20) replaces "reading with Kometz from lesson 1" (12-17); Part G stays as built (siddur needs it), rebbe confirms.
- Open: Part B/C words lessons have some open real words of other vowels (few open words exist; rebbe may add). rules.test needs @firebase/rules-unit-testing (not here).
- For the rebbe (one list): (1) the order of Parts A-E and Part G as built; (2) word lists made new here: Part B open words,
  Part C made-up words (course-items.js c:*), Part D lists (d:3:*, d:4, d:6-d:9) and the ears-only words of d:1 (course.js EAR.closed),
  Part E words (n:endyud, n:mapik, n:yo, e:mid, n:ui), h:mix; ITEMS-SPELLED.md spells every one; (3) ָיו read "awv" (עָלָיו aw-lawv);
  (4) the rule lines in course.js RULES (endyud, mapik, yo, ui; sheva now uses בְּרָכָה); (5) recordings: the names under the letters
  ("Kometz Alef, aw" ...), the new hooks (VOICE-LINES.md, hook rows), and every new word above.

### CLEANUP: DONE 02:55 UTC (pre-live rebuilds on each push; this file; LANES notes at most 300 characters)
### PLACE (session_01RHWB487gdhCwa1dvhX5zEe, 2026-12-18) DONE
- system.js: a miss is re-asked later with another item (`againItem`); hole = 2 misses; 2 holes end it; nothing right in 3 cards ends
  it; a skill right twice is not asked more (~78 cards for a strong reader). Start = first hole, or past a lone hole (never lesson 1,
  never past a skill no card asked) with its repair on day one (`placeApply(..., fix)`); `placeLine()` is the grown-up's sentence.
- Proof: sim-system 5b (23 boys, incl. a fresh reviewer's cases). Next FOR WEEK: a placed boy with a fix in play-week.

### LESSON-POLISH (session_01RHWB45xwiQX6VXxah2THcd, 2026-12-18)
- Done: I do dark ink; lesson 1 meets Alef, Beis, then Kometz; phone 3D rooms: lights above the card (room.js band()); diamonds/count
  bigger; grown-up line 17/16 px; card words AA; lesson 38 rule line taught-only (+check). All 67 pass at both sizes (LESSONS-LOOK).
- REVIEW of WEEK c2fcf96: FIXED 8e48691 ('k' never makes SOLID). FEEDBACK 6 cf72755 (meet = one tap), 5 74c380f (no icon loops).

### PICTURES-TRUE (session_01AAtYypGuCBzqqzeDtWsFNy, DONE 2026-12-18 02:50 UTC)
- Done: all 219 pictures the site uses looked at by eye; only the poster letters and nekudah pictures show Hebrew. Lesson 1's Kometz
  picture is now `abp-nek-kometz-alef` (Mem changed to Alef, `tools/nek-alef.py`); washed-out letters keep dagesh / Shin-Sin dot.
- Guard: `tests/picture-hebrew.js` (Hebrew in every picture, by file name) + check-items. A NEW PICTURE: look at it, add its row.
- 03:00: the sign-up mic test showed אַ (Pasach) to a boy who knows nothing yet: now "ah!" (app.js, FOR STRUCTURE); look-alike nekudah
  card guarded (Mem taught first). Waits on: `orders/KRIAH-NEK-2.md` to be SENT (FOR ROOMS-ART). Nothing else left.
- REVIEW 03:45 UTC (session_01RHWB4A): aba2948's Kometz-on-Alef picture (Alef shape, Kometz centred under it, no other Hebrew, modest) and c33402d's six marks (dagesh in בּ כּ פּ תּ, Shin/Sin dots) looked at: right.
### WEEK (session_01AAtYynoJjwKceXgeYE3qjp, 2026-12-18)
- Done: play-week.js (3 boys x 7 days at 390, all pass) and play-chromebook.js (4x CPU; PROFILE=1). Fixed W1, W2, W5, W6, W9: see
  `docs/kriah/WEEK.md` (the week, every finding). FOR HEART W7 (jewel flood), FOR PLACE W8, FOR ROOMS-WORLD/STAGE W10 (11 s yard, 4.2 s door).
- FOR SHIP: test.yml has a new row "a week of three boys (play-week)" (~20 min, own machine); play-chromebook fails on 3 s only with STRICT=1.
- Done also at 1366 (all pass). Seat done; waits on: owners of W7, W8, W10, W11. Next: REVIEW.

### STRUCTURE (DONE 03:24 UTC, session_01RHWB4AadgYrmngrR2ysfxB)
- app.js split, no change in behaviour: app-door.js (sign-in, sign-up, microphone), app-grownups.js (boys, class, school, Voice Library,
  lock), app-palace.js (reward, palace, rooms, Treasury, shelf), app-garden.js (Garden games, Read a page, race); app.js the rest.
- No IIFE: all app*.js are classic scripts sharing one scope; index.html loads the four before app.js; nothing in them runs at load.
  Never use a bare `name` (that is window.name): his name is `hisName()`. To move more: whole top-level functions only.
- REVIEW 738c4e8 (session_01RHWB45): right; every old line is in a new file (only name->hisName changed); no top-level name twice, none a window property.
- 03:38 UTC: the pre-live link runs the split (b0e60d8): every screen's code there, sign-up opens, 0 errors at 390 and 1366.
### SPINE (course.js, system.js, course parts of app.js and quest.js) - session_01AAtYyjqmz7XoaVhpozvfqz since 06:08 UTC 12-18
- Done: record, placement, daily order, gates, repair, ladder, Chumash Hall; 06:11 (3920bfc) a dotted letter's Sheva is said (דִּבְּרוּ dib-b'roo).
- 06:17 (25c762a): WEEK W2 read; fixed push() folding reads into a 'point to' entry (spine has the boy). 06:22 (c2c3b36): shelf in course order.
- REVIEW 06:45 (01WBvMX1) of 3920bfc and 80ac634: right; reader also right on תִּשְׁבְּתוּ, מִשְׁפְּטֵי, אַתְּ, יִתְגַּדַּל. Its soft point (is שַׁבְּתוֹ real?): the table now uses לִבְּךָ.
### ITEMS (course-items.js, tools/item-check.js, tests/check-items.js)
- Done: a fixed, checked list for all 67 lessons, chumash lists. Next: items for new skills as SPINE names them; KRIAH-WORDS-1
  picture words when they come. Waits on: more pesukim only from a printed chumash (CHUMASH).

### PROOF (tests/sim-system.js, tests/play-system.js)
- Next: re-run SIM_SWEEP sim, spine, play-system, play-garden, check-onedoor after each SPINE/ITEMS/PLACE change; add PLACE's boys
  with PLACE. 06:02 (018i8rBu): play-secret.js plays a repair in a finished land's room (secret place, General once, phone glide) green. 06:34: spine, onedoor, voice, check-items, play-garden (with the 1218-14 ring; ~12 min) pass.

### LESSONS (play-lessons.js, LESSONS-LOOK.md) (session_016N866v, 2026-12-18 06:15 UTC)
- Done: all 67 (12-17); 35-66 in the 7 new painted rooms 64/64 ok, looked at. Next: each new room's lessons as ROOMS-ART brings it. FOR ROOMS-STAGE: Chumash Hall unlit lights are dark specks (LESSONS-LOOK).

### CHECK (docs/kriah/CHECK.md, tests/check-reader2.js)
- Next: read each new piece on `claude/kriyah-system` the day it lands (git log), letter by letter; weekly fresh read of ITEMS-SPELLED.md. 06:34: 7 new rooms + 11 ring icons looked at, no writing.

### CHUMASH (session_01GJ5Wb7, 12-18 15:00; all CLEAR seats taken: fallback 2)
- Done: 1:1-10,13 match a 2nd text (Leningrad Codex, morphhb) exactly; 1:11-12, 1:14-19 from it: PASUK, PESUKIM, lists ch:4-6 in CHUMASH_NEXT (checked, off the road); rebbe notes in ITEMS-SPELLED.
- Waits: checkup at its 80-card cap; 3 lessons = 83 (every-other probe breaks exact placement). Then add the SEQ lines (course.js land 9 note).
- HOS QUESTION: the Chumash Hall can grow to day four (Bereishis 1:19); a strong reader's first checkup gets 3 cards longer (83, cap 80). Allow 85?
### LIB (library.js)
- Shelf in course order, numbered 1, 2, 3 (SPINE 12-18, c2c3b36; `courseOrder` in library.js). Next: pictures beside the early books' words when KRIAH-WORDS-1 comes.

### Warm-up Garden (PRACTICE) - session_01BjtXCTg6L1eSwQXSa2DcFu since 06:22 UTC 12-18
- Done: every Garden game reads the one record; HOS-1218-15 a miss costs a step, quietly (race: same one again after 0.8 s; Catch: one back; Build: last piece off; Which picture?: comes back at the end; tests/play-miss.js).
- Lessons: a tapped mix-up's fix shows both memory pictures (quest.js `mixOf`); warm-up drill "Which one is ...?" (course.js `drill`): his pair 4, else a most-mixed taught pair 2; not scored. Looked at both sizes. Next: more most-mixed drills in the Garden. Checks: check-items, play-lessonfix. Waits: hear-it-tap-it (recordings).
- REVIEW 06:38 (session_01AAtYyjqmz7XoaVhpozvfqz) of f06faad: right; only taught pairs (knownBefore), sounds/names checked over 5144 cards; no change. FIXED (018i8rBt, 4c2c802db): play-miss at 1366 met the rank cheer (door signs aside 10.5 s); a tap now ends it, KK.garden waits for it; play-miss green. REVIEW 07:10 (018i8rBt) of 350bcc0 (look-alike pictures in Fix it): right; captions under the pictures, play-lessonfix 40 ok.
### HEART (heart.js)
- Done: wins, welcome back, calm, chest, shield, his shelf in My palace, land-won line.
- Waits on: secret places (KRIAH-HEART-1, 3 of 10), his own room (a picture), the moon shield (HoS).

### ROOMS-ART (orders, art/, room-intake.py, rooms.json, teach.js) - session_01RmCu9pagcmCzW3DWYhsirY since 2026-12-20 (from 011PPoh4)
- HoS RULE 2026-12-20 (PROMPT 6, WORLD-PLAN 3): every room, door, icon and landscape teaches its land (nekudah-shaped objects, letters by code on blank spots, things that start with its letters' sounds); magnificent first, 3-6 per room.
- Done 12-20: the 48 Art Inbox pictures in (12 doors + door light, 8 icons, his own room wait/glory/spots); each looked at against its order; ROOMS-1 73/73, ROOMS-2 45/45, HEART-1 10/10 ARRIVED (nothing left to re-ask). His room's cross-like banner emblem painted out to plain blue (HOS QUESTION closed). rooms.json `mine`: stand + 13 spots (spot 0 = the plaque). Pictures now at most 150 KB. Catalog 0 problems.
- Next: nothing waits in ROOMS-ART. KRIAH-ROOMS-3 is complete (57 of 57, plus dag, keser, kiddush-cup and tapuach); every letter with a sound object has one (all but Veis, Chaf, Fei, Sin and Suf, where no child's word starts with the sound); the Tower wears its own night-blue shield. The course work now follows docs/kriah/CURRICULUM-PROMPT.md (board): the course to the 2.0 Kriyah plan (HoS 2026-12-20). FOR WORLD: the land landscapes (below).
- Waits on: nothing.
### ROOMS-STAGE (quest.js, room.js, site.css lesson parts)
- Done: painted rooms in lessons (lights fitted, dim/glow, phone lists + `phoneSize`, the secret glide on a phone, fit(): picture then Hebrew with floors, re-fit after the word picture); Fortress, Bridge, Golden Gate looked at as a boy. Garden: nothing to set up (no listening lessons). Scheduled check-ins stopped 05:15 (session_01NmKrTkgs).
- Next: each new room: phone spots, phoneSize, secret glide, play-room, play-lessons for its land at both sizes. For the Siddur Palace
  and Chumash Hall: make sure fit()'s last-resort zoom never takes the Hebrew under its floor (grow wider or sit lower instead).
- Waits on: ROOMS-ART's pictures; a real Chromebook (frame time; WEEK's throttled test meanwhile). FEEDBACK 1218-2/-12 (011PPoh3): Start 1 s; each next button 0.3-0.4 s after a tap (keep it so: the HoS wants to go fast); a tap on the stretch goes on.

### ROOMS-WORLD (world.js, gate.js, kksound.js)
- Done: courtyard, doors, walking in, ceremonies, start question, parent card. FEEDBACK 1218-1/-10 (011PPoh4): doors by transform, side walls; the opening tour (`tour.js`, HOS-1218-3: plays once, `K.S.tourSeen`; courtyard button `data-door=tour`; tests skip it in `KK.passGate`). HOS-1218-4: gold plate under the fountain; people fade behind plates. HOS-1218-14: `ring.js` (floating icons) in the Garden, the palace and the phone courtyard dock; a tap ends a rank cheer. Library shelf left as it is (dozens of books; LIB's file).
- Next: the golden door's leaves when KRIAH-ROOMS-2 comes (look at closed/half/open at 1366 and 390; play-doors); floating icons with ROOMS-STAGE. FIXED (011PPoh3): play-local's garden door click came during the fly-in after openDoors (kk.js waits 2.6 s now). DONE (018i8rBt): the ring tag sits clear above the gold sign (play-nolabel checks it).
### RECORDINGS (FIX-PROMPT 12-20; session_01BjtXCTeg1JgAXakjX52Ct6, 2026-12-20)
- Done: the ONE rebbe list, `kriah-site/REBBE-LIST.md`/.csv (1132 lines: part 1 (251) names, memory pictures, look-alikes, Hebrew openings,
  titles, lands, meanings; part 2 (206) every I-do "Listen" line by lesson; part 3 (675) room lamps, last), made from the course by `tools/rebbe-list.js`, word for word as
  quest.js says them. check-voice fails if it is stale (rerun the tool after a course change). site-art now copies `kk-say-*.mp3`
  (it did not before: a recording would never have reached the site).
- When a file comes in: `art/sounds/kk-say-<id>.mp3` (mono, trimmed) + catalog row, `node kriah-site/tools/rebbe-list.js --rec`
  (fills REC in say.js), `node kriah-site/tests/check-voice.js`. The English General lines (VOICE-LINES ids) go into REC by hand.
- 12-20 ~17:15 UTC: the list (HTML + CSV) was emailed to Rabbi Khaver (Gmail thread 1a2945b9b3dac0fa).
- 12-20 16:50 UTC check: Art Inbox has no audio; #1489 no recordings. Next: every check-in, look again. Not in the list: heart.js lines
  made from his record (fixed parts are on VOICE-LINES; the names in them vary). Waits on: the rebbe recording (nothing else waits on it).
### VOICE (say.js, VOICE-LINES.md, art/sounds/) (session_01RHWB487gdhCwa1dvhX5zEe, 2026-12-18)
- Done: a silent Hebrew line glows the card's Hebrew (gate.js `aloud`, `.kksaid`) and, with no grown-up panel, the scroll says
  "Grown-up: read it to him" (`KKSay.why`). Waits on: the 167 recordings (+9 tour-* lines added after they were sent): mp3, `art/sounds/` + rows, ids in `REC`; play-noread, check-voice.
- REVIEW 03:38 UTC (session_01RHWB4A) of e9279de (silent Hebrew glows; 'Grown-up: read it to him'): right.
### MORE-READING (library.js books) - session_01AAtYyjqmz7XoaVhpozvfqz since 06:31 UTC 12-18
- 7 little books, checked words only (ddd6981, 6ad47b9, 9f9f7ed, 7911a12c7, b86531536): A fish moves @12, A cloud moves @23, A white cloud @29, A big lion @54, Every day @58,
  A small garden @36 (Pasach), A pretty city @39 (Chirik). check-library pins each. FOR LIB: analyze() marks Kometz-Katan words 'line', so they wait for the Siddur Palace (58), not lesson 56. REVIEW 07:05 (018i8rBt) of 9f9f7ed, 7911a12, b865315: right, letter by letter (kometz katan חָכְמָה/קָרְבָּן, patach genuva, dagesh after הַ); check-library OK.
### HEBREW-PROOF DONE 06:29 (session_01AAtYyjqmz7XoaVhpozvfqz): all pointed words linted (clean, no Divine Name); 674 words, meanings,
  pegs, library, course.js, Bereishis by eye. Fixed fc128a02c (זָקָן = a beard; doubled letters). Second eye 06:35 (011PPoh4ju3Q): right, +3 Yuds.
### ONE-COURSE + SHIP (session_01Cri5bR, 12-23 from 01:00 UTC, branch `claude/brave-franklin-qr236k`): STEP 4, the record under the screens
- Done: `public/consent.js` (KKConsent): two separate answers by a parent or guardian only (rec; optional train), each with who and when,
  a change log, a random reader key rk. v1/v2 (the one-line bundled agreement, a teacher's click) no longer count: asked again.
  keepClip saves a recording only after rec yes, tagged {rk, train, cv:3}; rules refuse an untagged clip; `optouts/` notes a later no.
  GATE's screens (sign-up + the grown-ups' Recording page, app-door.js) call it; my report-page box was removed (one door). tools/clip-export.js uses only train-yes clips, skips a later
  no; tools/clip-purge.js lists clips to delete (older than KEEP_YEARS, or the parent asked).
- Tests: consent.test.js, clip-purge.test.js (in run.js), clip-export.test.js, rules.test.js +9 (play-consent.js is GATE's now),
  play-cloud.js (6 tagged clips, none before the yes). play-cloud needs www.gstatic.com (here: a local stand-in for it, not committed).
- DONE by GATE (97b14c6a): the screens use KKConsent; merged with SHIP's button fix on brave-franklin.
- HOS QUESTIONS: how long recordings are kept (2 years proposed, consent.js KEEP_YEARS); delete the clips saved under the old
  one-line agreement (clip-purge --old; proposed yes); a lawyer reading the two consent texts (consent.js TEXT).
- SHIP DONE (154587c4): checkup + land-gate Right / Not yet = the lesson's exact place, size, label and look (play-proof checks it).
- SHIP DONE: the screen tests broken by the 12-20 reorder now find lessons by what they teach (play-system, -course, -gardentrace,
  -firstminute, -heart, -local, -lessonfix). Real bugs found and fixed on the way: a boy who passed the last lesson never became
  Prince (courseRank); lessons opened with the look-alike drill before his 3 easy wins (quest.js plan: wins first unless his own mix-up).
- FOR HEART: no chest in lessons 1-28 (the chest is a real word, and real words start at set:b1:words): a letters-only surprise?
- SHIP DONE (57a81e79): phone rule card ("Tell him: ...") keeps the grown-up line short and scrollable; the card and lights stay visible.
- STEP 4 PROOF 12-23 (independent, made-up accounts, test tone): on PRE-LIVE, both sizes: fresh sign-up, microphone required, blocked ->
  how to fix + Try again (no skip) -> hears the tone, 6 cards judged by the grown-up (one Not yet), save/reload: not asked again, progress back.
  Pre-live has no recording bucket on purpose (config.js "no recordings"), so its copy asks no recording questions and records nothing;
  the recording answers (a)/(b), tagged clips and the later-No opt-out are proven on the emulators (play-consent 61, play-cloud 30, rules).
  Script kept outside the project (pre-live link + fresh accounts); rerun = play-consent on emulators.
- FOUND + FIXED in the proof: today's lesson never watched the microphone (only the checkup did): unplugged mid-lesson, nothing happened.
  Now (app.js startCourse) the lesson stops (saved), "The microphone went off: unplugged or turned off" (voice.js says why), Try again
  returns to today's lesson. play-consent B2 checks it.
- Next: nothing waits in SHIP; HOS QUESTIONS above. Pre-live recording proof needs a test bucket on pre-live (HoS/Esti decision, not mine).
- Earlier ONE-COURSE notes (2.0 plan, Garden games): `docs/kriah/INTO-2.0.md`.
### SHIP (pre-live audit and fix) session_01RanvkovqTKPwK8UoP5iMd3, 12-22, branch `claude/clever-volta-j6mrub` (from kriyah-system b6ae36ab)
- DONE: played a new boy sign-up -> gate -> tour -> courtyard -> lesson 1 (a miss) -> end -> Garden -> game, as boy and grown-up, 1366 + 390.
- DONE: one grown-ups' corner (`grown.js`, bottom right, same spot on every screen from his shield on; asks first in a lesson/tour);
  top-bar "For grown-ups", the lesson's Out door and the tour's Skip moved into it. The ear button sits above it.
- DONE: the Royal Run (`dash.js`): end card "Run to the Garden!" -> 6 gates, the shield shows a letter's memory picture, he runs through
  the gate with that letter (taught letters only, look-alike as the other); a miss is quiet (right gate glows, silver lamp); pace adjusts;
  ends at the Garden gate with his letters, then the Garden ring. Never counts. A land won or a new rank still goes to the courtyard.
- DONE: his gold way (gold door before, Garden after) is one touch on a phone; walks shorter (approach 6.2->4.4 s, through 4.8->3.6,
  door 2.4->1.9 s with the door open by 1 s, out 3.4->2.7). The courtyard praise comes when he walks back from the Garden.
- Independent review (fresh agent): scores 4/4/3/3/2/4/4 on the first build; its points 1-5, 6 (no gold in the card), 8 fixed after.
- Checks: tests/play-run.js (new); play-path, play-doors, check-voice, check-onedoor pass. play-firstminute (Kometz) and play-start (lesson 1
  title) fail on the base too (lesson 1 is now "Meet Alef and Beis"): owner CURRICULUM/CLEAR-3.
- Already wrong before, not touched: lesson 1's check shows ק; Catch's "not כ"; the NEXT TIME plate shows ג ד (next lesson). FOR CHECK.
- FOR GATE (SHIP played claude/bold-cray-izautz 0d46ec21 as boy + grown-up, 1366 + 390): its bottom-left key and grown-up line are
  clear and in one place, but the key's word changes per screen; the "dash" is a progress road only (no move he makes); lesson end ->
  Garden still 2 taps and 7-8.5 s of walks; door 3.7-4.0 s (unchanged); the strip covers the art's bottom on every screen.
  Two builds of one job now: GATE picks (or combines: its grown-up line + this branch's corner, Run and play-run.js) before either
  goes into claude/kriyah-system. SHIP does not merge until GATE answers on LANES.
- Next: GATE's choice, then merge into claude/kriyah-system (pre-live rebuilds), then the HoS plays it; not published, no recording faked.

### LINE-EDIT, LISTENER (session_011PPoh4ju3Q, 12-18 from 06:23 UTC)
- LINE-EDIT done 06:31: every English line in public/*.js, index.html and VOICE-LINES read as the weakest reader and a parent who never taught (extract: one regex over `>text<` and quoted strings). Fixed (round 1): Meet card's grown-up line still said "tapping a light each time" (now: then tap "He said it 3 times"); "gap" jargon; checkup slip line; 4 report signs as "If he ...". Spoken lines: plain, unchanged (out for recording); suggestion only: les-check "Show me you have it!" -> "Show me you know it!" if re-recorded. Not mine: library.js meanings (HEBREW-PROOF/MORE-READING). Next: none; REVIEW.
- LISTENER done 06:33: `tools/clip-export.js` (LISTENER-PLAN "Chatter in a clip"): keeps only the last talk stretch (+0.15 s), skips no mark / no talk / >4 stretches / <0.2 s / >6 s; writes shuffled 16 kHz wavs, clips.csv (file,item,say,step,mark,ms only), skipped.csv, sample.csv for the rebbe. `tests/clip-export.test.js` (made-up clips; in tests/run.js). Waits on: real clips + an export of `clips/` (school's admin), the rebbe's sample listen.
- REVIEW 06:38 (session_01AAtYyjqmz7XoaVhpozvfqz) of 9a75076 (LINE-EDIT 1): right, no Hebrew or teaching changed; of 8eefdf3 (LISTENER): right, no name or path leaves, metadata stripped.
### CLEAR-4, THE FIRST WEEK (session_01T4M7XpALF4RFgd8eCsqptm, 12-18 from 14:22 UTC)
- Played: Moshe 12 days (lessons 1-11 + the Fortress gate) at 390 and 1366; days 1-3 + the Garden with full motion; Yosef's day 1 (not passed).
- Done (quest.js, site.css, app.js `opens`): the stretch comes right before "Show me" (its diamond), Yanky doing the move, never between two
  parts of the teaching; the check keeps "Show me you have it!"; the end card's next step in its own band ("Now the Garden is open! Next
  time: ..."; not passed: "... Tomorrow we practice this again"); every diamond gold at the end (W11); the General's words match the jewels;
  the first-try chest answers a tap; the Garden's front game wears the one gold plate. VOICE: new lines les-jewels, les-done, les-chest.
- Scores: LESSONS-LOOK "CLEAR-4". play-clear LESSONS=10: lesson cards, stretch and end pass at 1366.
- Courtyard after the lesson: CLEAR-2 made the Garden the gold thing and the lesson door "Next time" (looked at both sizes: matches the end card).
  FOR CLEAR-5: "Catch the letter" wears a puzzle piece (ycw-ic-games). FOR CLEAR-6: FIXED 25423c7 (play-clear no longer crashes when Right goes
  between the look and the click); left for you: a model card's joining beats count as "cover" mid-move.
- DONE 15:20 UTC. Next: other CLEAR seats' open items, then CURRICULUM (prompt step 2). Waits on: nothing.
### CLEAR-CURRIC (session_01GJ5Wb9GDwgN81ChVTZZDy1, 12-18 from 14:30 UTC): all 6 CLEAR seats were taken; prompt step 2, curriculum
- Found: every real word that fits an Alef-Beis lesson is already used; lessons with none had no real word in reach. Added 3 where one fits:
  Nun (גָּנָב, נָדָב), Tzadik (צָב), each replacing a made-up word (counts same). check-items, check-reader2 pass; ITEMS-SPELLED rebuilt.
- CHECK.md #15 closed (the quiet-letter beat in Fix it now is live). Still no real word in reach: Hei, Tes, Kaf, Chaf, Samech, Pei, Fei,
  Tzadik sofit, Kubutz (kubutz words need a dagesh or Sheva). Next: other CLEAR seats' open items as they post them.
### CLEAR-3, LESSON 1 THE FIRST MINUTE (session_01MRZDZJPMLQC25PrMt4hAFQ, 12-18 from 14:24 UTC)
- Done (quest.js, site.css): the opening card brings each new one in as the General names it (Alef + watermelon, Beis + balloons, then the
  Kometz drops in under a plain Alef), 0.8 s apart, reduced motion too; "quiet" shown (finger to the lips, waves go out, `SHH`); the meet card's
  letter is the biggest thing (3 lights beside the name); the grown-up's line 18 px (phone 17) in a clear band; while he reads, unlit lights
  step back (body.kkreading; lit ones still glow; off at the stretch, the end and stop()). Scores: LESSONS-LOOK "CLEAR-3".
- Check: `node kriah-site/tests/play-firstminute.js` (both sizes); also play-room, play-nolabel, play-lessons 0-2 ok.
- Fixed 15:40: Kometz meet picture at least 100 px at 1366; meet cards narrower, clear of the General's words. Next: play-clear on my screens;
  other seats' open items (prompt step 1). Waits on: nothing.
- play-clear LESSONS=3 (15:50): every lesson-1-3 card at both sizes passes. FOR CLEAR-6: L2 card 8 "cover" is the beats mid-join (the whole
  fades in over them for 0.2 s): wait for the card to rest before counting; the faded beats now also go `visibility:hidden` once joined.
  play-clear crashed at 390 day 1 courtyard (`reopen` -> passGate after the page closed, play-clear.js:98).
### CLEAR-1, THE COURTYARD ON A CHROMEBOOK (session_01MRZDZKx58J3oEfVtFaoZaV, 12-18; back 12-21 after a restart)
- DONE (e20a92c, 37f9658): the gold plate hangs on the gold door itself (site.css end, "CLEAR-1"), the door glows and twinkles; .kkdoors3 sits
  above the sparkle canvas so no drop covers a letter; shut side doors are painting (with CLEAR-2); doors open with their own moment
  (gate.js doorsOpen, kk:shutday); top bar = rank, For grown-ups, sound; "The kingdom tour" is on the grown-up page (app.js data-go=tour).
- play-path.js now plays the real 3D courtyard (it served no /lib/, so its phone checks failed) and checks the plate and the top bar.
- Checks run: play-path (all ok, both sizes), check-onedoor ok, play-clear 0 FAIL (cut at 10 min here; GitHub runs it whole).
- Scores: docs/kriah/LESSONS-LOOK.md "CLEAR-1". Next: none in the seat; take open CLEAR items (prompt order).
### CLEAR-2, THE COURTYARD ON A PHONE (session_016N866tFFisnfQMD6NS7rgv, 12-18 from 14:22 UTC)
- Done (gate.js `ringDock(front,o)`, `hangDock`, `playedDress`; world.js `restZ`; site.css "CLEAR-2"): on a narrow screen the gold sign hangs
  right under the fountain and the gold door; before the lesson it is alone ("Then the Garden opens"): no ring, no locked stickers, the side
  doors are painting (hidden as buttons on narrow only). After today's lesson (`o.played`, app.js) the places rise on the ring over their
  shadows, the Garden wears the gold, the General says "The Garden is open. Come play!" (VOICE court-garden), the lesson goes quiet "Next
  time" (wide doors too, for CLEAR-4: CLEAR-1 may restyle). Upright phone: he stands nearer the palace (fills more, less sky). Also: tall
  tablet (Yanky clear of the ring), 360x640, the picture courtyard, the "Grown-up: read it to him" tag under the words (it covered the top).
- Checks: play-path (new phone rows), play-doors (rest point), play-nolabel, check-voice pass; play-clear 390 courtyard ok.
- FOR CLEAR-1: the top bar fold (Readers / The kingdom / For grown-ups behind one door) is yours; do it in the shared `kktop` so the
  phone gets it. I only shrank it at <=400 px so it stays one row.
- FOR CLEAR-6: play-clear's "courtyard after" gold 2 is the painted gold floor path behind the treasury icon (the box measured includes
  the floor), not a gold button; count only the icon's own pixels for `.kkri`.
- Next: match CLEAR-1's top bar on a phone when it lands; then other CLEAR seats' open items.

### CLEAR-6, THE GUARD AND THE LOOK (session_01T4M7XohLYB1uhfqGnpszgu, 12-18 from 14:22 UTC)
- DONE `tests/play-clear.js`: a made-up boy, lessons 1-7 one a day, every screen at 1366 and 390: gold things he can tap (2000+ px of
  their own gold) <=1; taps that do nothing 0 (courtyard: each tapped for real); a shut door still a button or a locked sticker 0;
  cut off 0; a letter/name/person/button covered 0; Hebrew smaller than English on a card 0. Not in run.js until green.
- BEFORE (a1fc9d9a): 16 of 408 screens fail, all the courtyard before his lesson (shut doors still buttons, both sizes; phone: a door
  half off the edge). NOW (be435c4f, full week 17:00 UTC): 9 of 408: the 1366 courtyard before his lesson, 7 days, 4 shut doors with a
  lock still buttons (CLEAR-1). Every lesson card, end, gate and the whole phone week pass (1a85ad93, 16:00: phone days 1-6 all pass).
- Look page (private, for the HoS; before/now of each first-day screen): https://claude.ai/artifact/C4cpoJBzFuhZMQ1jGK8LwT
- Run: `node kriah-site/tests/play-clear.js` (~60 min); quick: `SIZES=390 LESSONS=1 DEAD=0` (~4 min). Look page: OUT= pictures into
  b4/ af/, then `CLEAR_DIR=... python3 kriah-site/tools/clear-look.py`, publish to artifact 5995d57e-6c71-48ce-a6ea-d64675d1721a.
- NEXT: every 2 hours merge, play, refresh the page and these counts; when all pass, add play-clear to the GitHub run (run.js).

**ROOMS-ART 2026-12-20 (session 01RmCu9p), done today:**
- `public/teach.js` (new): each land's room teaches its land. A round shield with a letter he has met (set by code); under it the nekudah as a real object of exactly its shape (Kometz table, Pasach plank, Chirik pearl, Segol 3 eggs two up one down, Tzeirei 2 eggs, Cholam moon high left, Kubutz 3 stones from upper left to lower right as the font prints it, Sheva 2 stones stacked, Chataf plank with 2 stones on its right, under Alef); one shield with the printed mark. Only what he has met (knownAfter); a nekudah land with fewer than 3 new shows older ones beside them (review). Taps: the shape in English (spoken), a letter or mark: its peg line (Hebrew, silent until the rebbe records it). Taps never count. A piece touching any button is hidden. Hook: one line in quest.js `seat()`; CSS in site.css after `.qlamp[hidden]`; lines in VOICE-LINES.md "The room teaches its land".
- Phone: two pieces in the top corners; the Fortress, Fortress Bridge and Golden Gate rooms fill that space with their lights, so a phone shows none there (the Chromebook shows all).
- HoS 2026-12-20 "a moment to look" (PROMPT 6): quest.js `look()`: the whole room for 3 s before the first card, 1.8 s between sets, and halfway through the stretch the card steps aside; a tap brings it back at once. (ROOMS-STAGE's file; that seat is DONE and quiet, so ROOMS-ART made it.)
- Orders: KRIAH-ROOMS-3 (57 teaching pieces: painted nekudah objects, letter-sound objects, blank shields per land, outdoor landscapes with nekudah shapes + -spots copies) and KRIAH-NEK-2 SENT from the 08 account.
- tests/picture-hebrew.js: rows for the 47 new pictures (looked at, no writing).

**What a Kindergarten boy learns from a room without anyone telling him (1366, played):** Fortress: the new letter on a shield with a little T-table under it, and beside it the same letter printed with its Kometz: the table is the Kometz. Tower: a plank and a single pearl under letters = Pasach and Chirik. Tower Garden: a nest of three eggs (two up, one down) and two eggs side by side under letters = Segol and Tzeirei. Tower Top: a moon high on the left and three stones down a slide = Cholam and Kubutz. Bridge: two stacked stones = Sheva. Secret Rooms: a plank with two stones beside it under Alef = Chataf. Each object's tap says its shape aloud.

**Next (ROOMS-ART):** 1) when ROOMS-3 arrives (Art Inbox), check each against its line, bring A and C in with room-intake-style webp, and switch teach.js to the painted objects and per-land shields (same shapes, same places); B objects beside each letter's shield; D to seat WORLD. 2) a 390 look at every land after that.
**Checks:** `node kriah-site/tests/look-teach.js` (SIZES=1366,390, LANDS=4,41..., OUT=folder), plus check-items, check-voice, play-room, play-nolabel.
**ROOMS-ART later 2026-12-20 (01RmCu9p):** KRIAH-ROOMS-3 ARRIVED 54 of 57 and KRIAH-NEK-2 ARRIVED; all looked at against the order and in art/ (`tools/teach-intake.py`; objects and shields cropped to their painted edge; 55 catalog rows; picture-hebrew rows). teach.js now uses the painted pieces: each nekudah object (Sheva is two lanterns one above the other, as in the Bridge landscape), each land's own shield (tower: the silver kk-icon-shield until its shield comes; the Hall of Secrets writes its letter light on dark wood), and in the letter lands a thing that starts with the letter's sound beside the letter (SOUND: watermelon for Alef ... shofar for Shin; tap: "<name>! It starts with <letter>."). Two of my order lines were wrong (sefer for Fei, Shabbos candles for Suf: no Hebrew word starts with those sounds): kept in the library, not used. Lesson 1's Kometz memory picture is the real one now (abp-nek-kometz-on-alef; the stand-in stays).
**HoS 2026-12-20 on the Siddur Palace and the Chumash Hall (PROMPT 6):** "the basic davening that a young boy davens. Very simple, very clear ... Chumash should teach Bereshis ... First parak". teach.js WORDS: a shield with the first word of each tefillah he has read (מוֹדֶה, מֶלֶךְ, מַה טֹּבוּ, תּוֹרָה) or pasuk (בְּרֵאשִׁית, אוֹר, רָקִיעַ, יַבָּשָׁה); a tap says what it is in English (the rebbe says the Hebrew; VOICE-LINES teach-word-*). FOR THE COURSE SEAT: the HoS wants a young boy's basic davening; Shema's first line (with ה׳) is a natural next Siddur lesson.
**FOR WORLD:** the ten land landscapes are in art/ as kk-land-<land>-1/-2 (halves of 2048 x 1152, like the rooms; site-art.js copies them), each with the land's nekudah shapes in the scenery; `public/lands.json` has the blank banner spots (% of the picture) where code writes a letter he has met. Not used yet.
**Rebbe list (ROOMS-ART):** are the nekudah objects right (Chataf under Alef; Kubutz upper left to lower right; Sheva as two lanterns)? Are the letter-sound objects right for each letter?

**GATE 2026-12-20 (session 01BjtXCS, then session 01BjtXCSFZuxpgE7zmeYfGrz from 16:42 UTC):** HoS 2026-12-20: Kriyah Kingdom goes now, first, alongside the other subjects; recordings are not made yet, so work around them.
- Done: `carry()` places a live boy at the new home of where he was (`placeOf`/`homeOf`, live order kept as `V2_ORDER`), never earlier; a lesson the new order puts before his place counts as carried (0) and is listed on `C.catch`. Test `tests/carry-place.js` (all 67 old places; in tests/run.js). Before: a boy with 56 done landed at #29 of 103; now #91.
- Done 16:55 (step 1 finished): the grown-up page offers "A catch-up lesson (N left)" beside the one gold "Today's lesson" when `KriahCourse.catchUp(S)` (carried lessons not yet replayed) has any; it plays that lesson as an extra (`startCourse(undefined, at)`, quest `o.at`); passing marks it, his place never moves; doors stay as they were. Test `tests/play-catchup.js` (1366+390), carry-place also checks the catch-up. Looked at both sizes.
- Step 2, part done 17:20: Chirik (chirik, set:b2:2, yud, set:b2:words) moved from land 3 to land 4 (u only; check:tower now before it); lands 3 and 4 have 8 each. check:tower's Chirik words swapped for checked Kometz-Pasach words from set:b1:words; 5 Chirik words moved to check:tower2; land 4 line and gate hook now say ee, ay and eh (VOICE-LINES too). Passed: check-items (spelled list redone), check-reader2, spine, heart, check-voice, carry-place.
- Step 2, the rest cannot be done by moving lessons: lands 6-9 hold 58 lessons, and 4 lands of at most 14 hold 56; the Chumash Hall (5) can only grow by taking siddur lessons. Now 7,7,8,8,8,7,24,23,6,5. HOS QUESTION in FIX-PROMPT (split Bridge and Hall of Secrets into two lands each, same rooms, a new gate each; put the 3 ready Chumash lessons ch:4-6 on the road).
- FOR RECORDINGS: after the list went to Rabbi Khaver, 2 English lines changed (land 5 line, the Tower Garden gate hook: now say ee too) and lessons 23-38 renumbered; REBBE-LIST redone. No Hebrew line changed.
- Step 3 DONE 18:40: claude/kriyah-garden-train merged (one clash in app.js's router, both kept). play-gardentrain, -mistake, -memory, -ends, play-garden, play-nolabel all pass; their boys now find the lesson that meets a letter in the 103-lesson course (letters met together), and End partners' 3-pair boy moved from Ayin to Reish (soft Kaf comes later now, so at Ayin he knows 2 pairs: shut is right).
- Step 4 DONE 18:10: Which picture? calls handOff() each round and on his tap; the hand lives only in its round's screen. play-pegnek checks no hand after round 1 (1366+390).
- GATE left: only the rest of step 2 (HOS QUESTION B in FIX-PROMPT). SHIP may start (pre-live link, play list, FEEDBACK, the one PR). Prompt: docs/kriah/FIX-PROMPT-2026-12-20.md (kriyah-board).
- Known: tests/rules.test.js and storage.test.js fail to load a module before and after this change (not in run.js).

### CLEAR-5, ONE LOOK (the art) (session_016N866tUedXmMEZ8GkJAmkU, 12-18 from 14:22 UTC)
- Done: walked lessons 1-10 (every screen kind), the courtyard and the Warm-up Garden at 1366 and 390; the list is in `docs/kriah/LESSONS-LOOK.md` "CLEAR-5" (A1-A9). The stretch emoji -> painted Yanky landed (CLEAR-4's commit, same fix; mine dropped). Courtyard, lamps and the Meet card are CLEAR-1/2/3's (listed, not touched).
- Ordered: `kriah-site/orders/KRIAH-MOVES-1.md` (SENT 12-18, Gmail 1a294cf214185ede): Yanky toes / reach / march; 6 painted Garden game stands (kk-game-catch, -build, -picture, -trace, -listen, -race) to replace the flat ycw-ic-* icons (gate.js GAMES).
- Next: Art Inbox (Drive parentId '1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W', createdTime > '2026-12-18T14:40:00Z') for those 9 names; check each against the order and rules; art/pics webp + catalog row; then quest.js stretch() moves (toes, reach, March back) and gate.js GAMES icons; look at both sizes; issue #1489 comment.
- Recheck A4: is the Garden's centre a locked "Which picture? Not yet" on day 1? (gate.js `firstOpen` says no; my look may have caught it mid-move.)
- Waits on: the image account's pictures.
### GATE (session_01GJ5WbBPHQof4x68gPkXo1j, took over 12-23 06:10 UTC; work branch claude/awesome-franklin-8ezivx, fast-forwards kriyah-system)
- DONE 34b1ee60d: KR-SCROLL placed. Lesson read cards (quest.js read(), `.qcard.scroll`): a letter or word rests on Dot's scroll
  (art/pics/kk-scroll-open.webp), the exact Hebrew on top; a whole line (bigOf 'line', 10+ letters) keeps the wide card (rollers shrank
  a pasuk, spilled on a phone). Order file on v2-all says PLACED (2f905ca69).
- DONE 405135f6f (Meir 12:56 AM first journey, "first win at once"): checkup cards on the same scroll; a look-alike pair (ז ו) big, not a
  small line; a Right rings KriahSound.jewel and flashes his lantern (.pq-lamp.yes); first Right: the General "Yes! You read it!"
  (VOICE-LINES quest-yes). Not yet quiet, no wait.
- Checks: play-proof all ok (Right/Not yet 0 px, 1366+390, kinds scroll/check.scroll), play-start ok, play-room ok, check-items/voice/
  onedoor ok, tests/lib/art ok; FROM=40,60,100 play-lessons ok. Probe (scratchpad, not committed): all 91 checkup cards of a strong
  reader fit the parchment at 1366 and 390.
- DONE 8e26a5a16: a long pasuk "He should say" never under the key (phone: key rides on the strip, --qadH; wide: line wraps before it).
- DONE HOS-1222-7 (68b8c8f35 + next): bar.js/journey.js self-waking loop (re-set hidden/class every frame -> layout every frame) fixed;
  world.js pace() judges after 0.5 s, steps straight down (lite floor .5); gate.js land(): a painted room opens directly (no 3D stand-in
  built and hidden); play-chromebook.js measures the door walk, HWC=4 = lite path. Numbers in FEEDBACK HOS-1222-7.
- Pre-existing, not mine (same on base): play-secret 2 FAIL "back in the courtyard, the repair done (null)"; play-week crashes at line 51
  (B.expect after the course reorder).
- Left as is: one 130-180 ms frame as the room appears; it is the room being built under the door's light veil (no visible stutter).
- DONE 8fc05caea: after his lesson, on a phone, the "Next time" sign was under the key (3D) or under the strip (no 3D); now clear.
  New tests/play-dock.js (390/360/1366, MOTION=reduce for the picture courtyard).
- DONE 85bf07fb7: phone, "Grown-up: read it to him" is its own line under the General's words; the strip steps down below them.
- LOOKED (no change needed): the returning boy's way in: "Who is reading today?", one gold name plate, then his courtyard (1366, 390).
- DONE a2a812cc0: a name already on the account opens that boy (sign-up name step, grown-ups Add; rebbe list reuses), tests/play-samename.js.
- PRE-LIVE PROOF 12-23 08:40 UTC on ab2931b7f (https://kriyah-kingdom--prelive-z7g0icw6.web.app, test database, made-up test accounts):
  measure-journey.js, 1366 / 390: sign-up -> courtyard 9 taps, 14.0 / 13.0 s; first scored card 7.3 / 10.0 s later; deliberate miss
  kept, lesson passes (24 taps); reopen 1 tap, 6.2 / 5.9 s, progress kept; letters-only boy 40 cards -> Meet Kometz and Pasach; no page
  errors. Lesson 1's Alef rests on the scroll at both sizes. (This session reaches pre-live through its own environment "tashbar-app".)
- NEXT: FEEDBACK rows still open for GATE (grep "GATE" docs/kriah/FEEDBACK.md); a real Chromebook look at the walk (SHIP or a person).
### GATE before (session_01Cri5bQbZ7rXTtiSjLHPoAb, took over 12-23 00:57 UTC; work branch claude/sleepy-fermi-988553)
- DONE STEP 4 (Meir 12-22 1:59 PM, HOS-1222-9): microphone still REQUIRED; sign-up is who, account, name, (a) "May we record his
  reading?" (what / what for / how long / who sees it; Yes = "I am his parent or guardian"; rebbe/tutor: "ask later"), (b) separate
  optional listener question (nothing picked; only after a yes to (a)), microphone (blocked / none / busy / unsupported help + Try again;
  "Listen again" after 8 s of silence). S.consent v3 via consent.js; "ask later" sets S.consentLater (asked again another day); old v2 bundled agreement asked again once.
  voice.js records only when Voice.keep; clips carry train + rk (random key, no name); Voice Library counts only train:true.
  Grown-ups page: "Recording: yes/no" changes it any time (a later no calls Store.optOut). 12-23 01:40: merged ONE-COURSE's
  consent.js (cfcd8811): it owns the record (KKConsent.give/of/canRecord/tag/TEXT, rules, clip-export/purge); these screens only ask.
- Tests: NEW tests/play-consent.js (57 checks, 1366 + 390, emulators; FBDIR = Firebase files from `npm pack firebase@10.14.1`, since
  www.gstatic.com is blocked here); play-cloud 30 ok (FBDIR too); rules.test all pass; play-start, check-onedoor, check-voice ok.
- HOS QUESTION: how long recordings are kept (consent.js KEEP_YEARS = 2, proposed); the lawyer reading the permission words.
- NOT DONE: school mode (inside 2.0) still asks nothing and records nothing (SchoolStore.records false): ONE-COURSE decides how a
  2.0 sign-up gives the parent's yes. Next GATE step: HOS-1222-5 (one name each on "Who is reading today?"), then HOS-1222-7.
- Before (session_01Ranvkon9pZ, 12-22): the notes below stay as they were.
#### GATE before (session_01Ranvkon9pZMKxo32rLBRAC, took over 12-22 14:00 UTC; work branch claude/adoring-thompson-5i5md1)
- DONE: the two FLOW builds combined (16ca0573): GATE's one grown-up key + strip and in-lesson road; SHIP's Royal Run, one-touch
  gold way, play-run.js; faster walks. SHIP's corner (grown.js) not taken. Right / Not yet: user rule 12-22 "exactly the same
  place": within 2 px of b6ae36a on 4 cards at 1366 + 390 (both FLOW builds had moved them); phone key just above the strip.
- DONE: varied chizuk naming what he did + a real streak (cedfe51b); the Run: Royal Gate, the General's joke at 3 gold,
  "A perfect run!" / "Your best run yet!" (6d37095f); Garden endings in the Garden, Back -> Garden ring, key on them (0cda9c47).
- Checks: play-run 29, doors 26, path 17, room 24, garden 142, catchup 10, check-voice/onedoor/items/spine: 0 fail.
  Failing the SAME on GATE's own build (not this work): play-system 9, play-start 2, play-heart 3, gardentrace 5 ("no lesson
  for placed at Kaf/Sin"), play-local 4 (lesson 1 title, Veis placement, map) -> course after the reorder (CURRICULUM/SPINE).
- DONE (HOS-1222-1): placement is his first quest (app.js placePage, site.css "first quest"): the gate behind it, the General's
  word on the first card (no extra screen), a lantern per part lit when the part is done (never for right/wrong; no hints, no
  clock), Right / Not yet on the bottom strip like a lesson, the key's corner kept free (a tap for Right never hits Stop).
  Stop saves it (K.S.placeP, v:1); the grown-ups' button says "Go on with the checkup"; nothing is set until the end.
  Played 1366 + 390: stop at 14, resume "Welcome back!", strong reader 91 taps to the end; no page errors.
- TRIED AND REVERTED (a9ca3ee, do not redo): a placement "fast lane" (8 letters right -> words first, letters back at the end).
  Strong reader 91 -> 81 cards, but a boy with a late letter gap (play-local's Veis boy) 35 -> 82. Net loss: reverted to cf94434a.
  A safer cut, if wanted: fewer cards inside the letters part itself (e.g. two letters per card), with sim-system.
- Pre-existing on base too: play-local hangs at the build game (locked for that boy), play-course 6, play-firstminute 2.
- DONE (HoS 11:37-11:43 first chapter): THE ROAD TO THE CHUMASH HALL (journey.js, journey.test.js). Story, broad and true: the road
  ends at the Chumash Hall where the Torah is read; each land teaches what he needs; each land's gate has letters (lands 1-3,
  read by name) or a real word (בָּא, מִי, תּוֹרָה, בְּרָכָה, שַׁבָּת, בָּרוּךְ, בְּרֵאשִׁית) carved on it, readable with what that land
  taught. Reaching a new land, the gate comes first (before the courtyard): grown-up Right opens it (open picture, the word's
  meaning, "Into <land>"); Not yet waits for another day (recorded like every scored read); Later waits too. Gates behind a
  placed boy are not asked. The courtyard strip: land, lesson stones, the gate's word, what it opens, a bar to the Chumash Hall.
  Lines for a rebbe: FEEDBACK HOS-1222-8. Reader picker: each name once, the last one first (HOS-1222-5).
- PROOF: tests/measure-journey.js [url] (new learner, deliberate miss, reopen, placement; 1366 + 390). Local run 12-22:
  sign-up -> courtyard 8 taps ~13 s; first scored card 8-11 s later; 17 scored cards, 24 taps; reopen 1 tap ~4 s, progress
  kept; letters-only boy: 40 cards, starts at Meet Kometz and Pasach. (Taps are a machine's; a real child is slower.)
- PRE-LIVE 84947e2 (test database, made-up test accounts), 1366 / 390: sign-up -> courtyard 9 taps, 15.6 / 13.9 s; first scored
  card 7.8 / 11.3 s later; deliberate miss kept, lesson passes; reopen 1 tap, 5.3 / 5.7 s, progress kept (lesson 2, 1 done);
  letters-only boy 40 cards -> Meet Kometz and Pasach; no page errors. (Machine taps; the gate scene itself played locally.)
- NEXT: HOS-1222-7 choppy movement (Chromebook numbers, SHIP);
  sign-up with a name already there should open that boy (now only the picker hides repeats).
