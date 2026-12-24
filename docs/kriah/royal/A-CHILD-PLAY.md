# Royal Journey, lane A: child play check (emulation only)

Three made-up readers, played by `kriah-site/public/royal/tests/play-children.js` in Chromium emulation. No Chromebook, no microphone hardware, no real audio: the microphone is a stub (`window.__setMic`), and nothing is recorded.

| Reader | Size, input | What is checked | Result |
|---|---|---|---|
| Noam (new) | 1366x768, keys | parent consent (recordings no); mic unplugged mid-chapter (pause card, a key press scores nothing, replug and Try again keeps the same step); mic turned off (the grown-up listens); misses on read, pick and flight; chapter 1, home, chapter 2 | all ok |
| Eli (returning) | 390x844, touch | teacher consent; chapter 1; page closed; reopened the next day: one gold button, CONTINUE goes to chapter 2 | all ok |
| Moshe (older, remedial) | 390 touch and 1366 mouse | mic blocked at the check, the grown-up listens; knows letters, no nekudos: placed at Kometz and Pasach after 9 cards; one miss and its repair | all ok |

Voice: no spoken line has a letter name or Hebrew. No page errors. The source page and the offline bundle both pass.

## What changed in A (this pass)
- **Each chapter has its own place and goal.** Reading happens in the land's painted reading room (`kk-room-<land>-wait-1/-2`), with one lamp (`-light-off` / `-light-on`) for each chapter of the land, on the spots 1.0 measured (`rooms.json`, read only). Today's lamp has a pulsing ring; the goal line says "Learn 2 new signs · Read the gate sign · Light lamp N". When he reads the gate alone, he comes back to the room and the lamp lights for good. Chapter 2 opens with lamp 1 lit and lamp 2 ringed. The fortress room and the tower room are different pictures. On a phone, the lamps hang in a row under the top bar, never behind the card. An unlit lamp shows a faint ring, so he can count what is left (a tower star is only a dot until it is lit).
- Top bar: "LAMPS 1 of 7" in place of the repeated "NEXT ... gate".
- Placement: a look-alike card ("Which one is Nun?") showed two letters on a scroll while the strip asked for one. It is now two big signs he taps (or he points and the grown-up scores it). Recognition only, never counted for mastery.
- The "starts at" card no longer keeps the stale guide line "Good. Read the next sign."
- Plain words: "Read the sign on the gate", not "Read the gate".

## Art
No new art is needed: every room, lamp and land scene used is already in `art/pics`.

## For other seats (not changed here)
- **C (flight):** the flight always uses `kk-land-fortress-1/-2`, so a reader placed in the tower land flies over the fortress. The land scenes for every land exist (`kk-land-<land id>-1/-2`, e.g. `kk-land-tower-1`).
- **B (placement):** a brand-new reader's first card can be a look-alike pair (Gimmel and Nun), because the search starts in the middle of the letters. A novice might do better starting with Alef.

## Checks (run on this commit)
play-royal (source 126 ok; bundle 126 ok), play-children (noam, eli, moshe on source; moshe on the bundle), learning.test (all pass), journey-check (all ok), play-privacy (52 ok), check-flight-combined (148 ok), flight-offline-regress (26 ok), play-royal-flight (32 ok).

Private preview build: `node kriah-site/public/royal/tests/bundle.js <out>` (deterministic; fingerprint `find . -type f | sort | xargs sha256sum | sha256sum`, first 16: see the board).


## Pass 2 (on COORD 34fc5a4d3): chapters shaped by the skill

Emulation only (Chromium at 1366x768 and 390x844; no Chromebook, no microphone hardware, no audio, nothing recorded; the machine voice never says Hebrew or a letter name, and the voice was on for these checks).

**What a chapter is now.** It happens in the land's reading room. The goal line names the skill, and the last sign is read alone right there, which lights the chapter's lamp. There is no extra door picture: the only outdoor scene is lane C's flight. The steps follow the skill being taught (1.0 lesson data):

| Shape | When | Steps |
|---|---|---|
| New letters | a lesson that meets letters | teach each, read it with the grown-up (held), tap the one named, flight, **a row read alone right to left** (today's letters mixed with ones he knows), read alone, last sign |
| A nekudah | a lesson that meets a nekudah | teach, showing how it joins a letter (`letter + ◌nekudah = beat`, right to left), read beats held, a row of beats alone, flight, a made-up word beat by beat, beats alone, last sign |
| Look-alike pair | a lesson that sets two near-twins | read held, tap the right one, two rows alone, flight, a word beat by beat, last sign |
| Land review | a land's check lesson | rows of the land's letters alone, tap, flight, three of its letters as the last sign |

Lane B's next-day review (chazara) comes first on a returning day.

**Miss, reteach, fresh read.** A wrong sign in a row (or a review read) is taught again right away. Then the whole row comes back fresh and is read alone; a second miss waits for next time. Only a fresh unaided read marked by the grown-up counts toward mastery (lane B's rule); taps and flight are recognition only.

**Played (bundle and source):**

| Reader | Size, input | Chapters | Path |
|---|---|---|---|
| Noam, new | 1366 keys, parent consent | Alef-Beis, then Gimmel-Daled | open > teach > held read > tap > flight > row > **repair > row again** > read > last sign; mic unplugged then turned off mid-chapter: pause card, nothing scored, grown-up listens |
| Eli, returning | 390 touch, teacher | Alef-Beis; next day Gimmel-Daled | day 2 starts with B's review read, one gold CONTINUE |
| Moshe, older remedial | 390 touch and 1366 mouse, mic blocked | placed at Kometz-Pasach (nekudah shape); next day the look-alike shape | review read > **repair > read again** > teach (blend) > held beat > row of beats > flight > read > last sign |
| Dovi | 1366 mouse | the Fortress review (test hook `startAt(6)`) | review read > repair > read again > letter rows > tap > flight > last sign Hei-Zayin-Tes |

**Visual audit (screenshots looked at, both sizes):**
- **Room:** each land's room fills the screen. Today's lamp has a ring, lit lamps glow, and unlit places show a faint dashed ring.
- **Lamp size:** the lamps are drawn larger than the 1.0 spot size so they read at 1366. The tower's stars are still small when lit (their picture is mostly glow); they are scaled ×3.4 and ringed.
- **Rows:** the bright sign is always the next one to read, on the right first. The strip names exactly what he should say. Right and Not yet stay in the same place on every screen.
- **Blend line:** the nekudah sits on a dotted circle (not on an Alef), so it does not read as "add an Alef".
- **Known small issue:** on the phone home screen, the guide's bubble partly covers the small "private test" line.

**Checks:**
- play-royal: source 166 ok, bundle 166 ok.
- play-children: noam, eli, moshe, dovi all ok, on both the source and the bundle.
- flight-offline-regress: 26 ok.
- learning.test 64, academic.test 30, journey-check 25, returning-flow 28: all pass.
- play-privacy: 52 ok.
- check-flight-combined 188 ok, play-royal-flight 32 ok.
- new-reader-flow: 32 ok and 2 GAPs. The only gap is its old wording check `/gate is open/` on the end card, which now says "Your lamp is lit!". That is B's file: B to accept `/lamp is lit/`.

**Bundle fixes:** the bundle now copies every file the page loads (it had missed B's `learning/review.js`), and it carries every lesson's data, because the review can bring back any lesson. Pictures are still limited to the preview's lessons and the ones after them.

**Teaching audio:** none recorded or synthesized in Hebrew. The 357-target inventory (a7cd092ba) waits on source permission; the grown-up reads and marks.

## Pass 3 (candidate 4: built and tested on COORD's db13133b0)

Tested tree: A 79ba480e8 = candidate 4 db13133b0 (A 473cc4500 + B e2c657e70 + C bbc77cfc5 + B's twin-gate wiring) merged with this lane's goal-bar work. B's and C's files are exactly as in db13133b0. Emulation only: Chromium at 1366x768 and 390x844, a synthetic microphone, made-up readers, nothing recorded, no machine Hebrew.

**What changed (COORD's and Meir's asks):**
- **Destination, not lights-out.** Home shows the road: every land as a stop, ending at the Siddur Palace and the Chumash Hall. The title reads "The road to the Siddur Palace", and the guide says: "This road goes to the Siddur Palace. There you will read the tefillos from a Siddur by yourself." A returning reader hears "Your next step on the road is ready."
- **His goal, always visible.** The top bar reads YOUR GOAL ("Read these letters by yourself" or "Read these nekudos by yourself") with today's signs in live Hebrew. Each sign turns gold once he reads it alone: an unaided right that the grown-up marked, in this chapter. The opening card shows the same goal with large signs, and the end card shows which ones he now reads alone.
- **Scroll and podium.** Every reading target (teach, held read, row, read alone, repair, last sign) is the approved scroll `kk-scroll-open` resting on the room's podium (the height comes from 1.0 `rooms.json`). The signs are sized to fit the blank parchment. There is no CSS panel or gold card any more, and the dotted-circle blend line was removed (it risked looking like fake Hebrew).
- **No grown-up words on his cards.** The placement reason, the end count ("he read X of Y alone") and the flight's "say the name" are all in the grown-up strip only. The strip is cleared before any gate opens: the reading gate and the last flight sign.
- **Flight inside the journey (CSS in royal.css only; C's flight.js untouched):** C's "Grown-up: say the name." line is hidden, the progress dots are 20px (15px on a phone), and the help line is one short line: "Arrows move the ring. Space flies." (1366) or "Tap the scroll." (phone).
- **B's lamp line:** a look-alike lesson's lamp is earned by reading its pair alone.

**Played:** Noam (new, 1366 keys, parent consent, mic unplugged then turned off), Eli (returning, 390 touch, next day), Moshe (older remedial, 390 touch and 1366 mouse, mic blocked, placed at 22, next day the look-alike chapter 23), Dovi (land review). All ok on the source page; Noam, Eli and Moshe also ok on the bundle.

**Checks on 898acca2c / 79ba480e8:** play-royal 166 ok (source and bundle); learning.test 65, academic.test 42 ALL PASS; academic-flow 71, journey-check 25, new-reader-flow 34, returning-flow 28 ok; play-privacy 52 ok; check-flight-combined 188, flight-offline-regress 26, play-royal-flight 32, flight-lands 61 ok.
**C's flight-look-combined (d563c1f7e):** 170 ok, 1 FAIL that is not A's: in C's fly-through ("cross", p=1.00) the chosen scroll grows to 2.6x while fading, and for a few frames it passes under A's top bar at 390 (once at 1366 under "For grown-ups"). The same FAIL shows on bare db13133b0. For C: cap the pass zoom or exclude a fading pass sign from the test.

## Pass 4: the journey beyond the first chapter (A patch on candidate 5 2e678a231, with B round 6 e5843a94d)

**Audit** (`kriah-site/public/royal/tests/audit-journey.js`, new). Four made-up readers, emulation only, nothing recorded:
- **Ari:** a new 4-year-old, 390 touch. Lessons 0 to 6 in a row: a missed read, then a lamp sign missed twice (the same lesson comes back), then the first land's review.
- **Shmuel:** 12, remedial, 1366 mouse. Placed at 22: Kometz and Pasach, then the vowel look-alikes 23-25, with wrong taps.
- **Eli:** returning, 1366 keys. Day 1, then the next day with B's review first, then the land review.
- **Avi:** further along, 390. Chapters the grown-up picks: rule 27, words 28, checkpoint 29, listening 69, Modeh Ani 93, Siddur Palace 97, Chumash 99.

Every screen is checked for: a purpose line, one action for the boy, the goal bar with his signs, no grown-up words on his cards, no mystical words, and Hebrew only on the scroll. A reload on every kind of screen must bring CONTINUE back to the same step, with nothing lost and nothing counted twice. An honesty check runs over all events: taps and flights are never adult-verified, never saved as reading, and a skill only ever tapped stays at "seen".

**Found and fixed (A's files only):**
1. **Lessons 27 to 102 were empty or wrong.** The words lessons, tefillos, the listening lesson and several checkpoints built a chapter of open, lamp, end, with nothing to read. From lesson 34 on, the lamp was often a word left over from an earlier lesson (בְּרָכָה for lessons 46-68), not today's skill. Now:
   - Rule lessons (quiet letters, Sheva, Dagesh...) have their own shape and a plain teach card on the rule's example.
   - Word sets, tefillos and checkpoints read words with him, then alone, before the lamp.
   - Each lamp tests the lesson itself: a word of the rule, a word of the set, the shortest line of the tefillah or pasuk. The land's gate word is used only at a checkpoint.
   - The goal bar shows the words he reads alone; each lights only when that word was read alone.
2. **Vowel look-alike lamps (23-26, 35, 42) showed "kometz pasach" in Latin letters.** They now show the Hebrew pair (וָ וַ, מֵ מֶ, מֻ מוּ) and record the real skills N:kometz/N:pasach (taught at 22), N:tzeirei/N:segol (34), N:kubutz/N:shuruk (41). B found the same flaw; B's both-Hebrew rule for letter pairs is taken too.
3. **The listening lesson 69 (open or closed?) had nothing to do.** Now the grown-up says each word from the strip and he taps Dot's open gate or closed gate (`kk-gate-open` / `kk-gate-closed`, approved art). The machine voice never says the word. A tap is saved as recognition, verified by no one, and never counts as reading.
4. **Long lines were unreadable.** A five-word pasuk was about 9px on a phone, and a goal chip spilled a whole pasuk down the screen. Now reads and lamps are at most four words (the lamp line is the lesson's shortest line). Lines wrap onto 2 or 3 lines on the parchment at a readable size, a maqaf word never breaks, and word chips size to their words.
5. **For grown-ups opened by one tap**, so a child could switch reader, add one, change the recording answers or reach Delete. Those now open only after a 1.5 s press-and-hold. One tap shows today's reading, "Stop for today" (the step is kept) and Back. C's pause still works with one tap.
6. **Leaving the flight any other way than finishing it left its keyboard listener running**, so arrow keys on the road could fly unseen. A's `view()` now stops the flight whenever the screen changes.
7. **Skill map wording:** "learning" said "seen, not yet read" for a boy practising a miss he had read right 10 times.

**B round 6 taken** (e5843a94d, inspected): the bundle carries 1.0's placement sections, so the preview places a boy like the real app, plus each land's second flight picture (64 pictures). B's twin line is merged with A's vowel pair. B's new every-lamp check passes on A's tree.

**Tested on cf5c86297 exactly** (= candidate 5 2e678a231 + A 09b0f9361 + A 82aa10257 + B e5843a94d; headless Chromium emulation at 1366 and 390, synthetic microphone; no hardware, no recording):
- A's suites:
  - audit-journey ari 34, shmuel 20, eli 19, avi 19 ok, plus avi on the bundle 19 ok
  - play-royal 166, source and bundle
  - play-children: noam, eli, moshe, dovi ok, plus noam and moshe on the bundle
- B's suites:
  - learning.test 66, academic.test 47 ALL PASS
  - journey-check 26, with B's new every-lamp check
  - new-reader-flow 34, returning-flow 28, academic-flow 101
- D's privacy: 52
- C's suites:
  - check-flight-combined 188, play-royal-flight 32, flight-lands 63
  - flight-look-combined 172: all ok this run; the fly-through overlap depends on timing and is C's open item
- **C's flight-offline-regress fails (1 ok, then a timeout).** It expects the first placement card to be a reading scroll. With B's bundle line the preview now places a boy like the real app, and that first card can be a "tap the one I name" pair. That is C's test to update; the journey is right. On 09b0f9361 (before B's line) it passed 26.

## Pass 5: the road run (blueprint 5b02511a, item 1: a continuous read-aloud mission), a separate private candidate after candidate 6
Candidate 6 (`cf5c86297`) is unchanged. This pass sits on top of it on the same lane branch: `277e024db` (the run) + `b08bca12c` (phone start).
Only A files changed (journey.js, royal.css, tests/audit-journey.js, tests/play-royal.js).

**What a boy does.** After his lamp is lit (he has shown the skill: the lamp sign was read alone), the land's gate painting fills the
screen with Shmuli (kk-walk-a-side, Dot's walking sheet) on its path and the first sign already on the scroll, with one line above it,
said once: "Read each sign out loud. Each one takes you one step to the gate." No extra start screen. Then a steady stream of signs, one
at a time, with no screen in between: he reads aloud, the grown-up presses Right (R) and Shmuli takes a step at once while the next sign is already there
(70-110 ms in the tests; the step animation runs alongside, nothing waits for it). The goal bar shows the footsteps left ("Read 5 to walk
to the gate"). At the goal the end card comes at once over the land's open gate (the open painting), with Shmuli standing at its door.

**A miss.** Not yet (N): he does not move; the sign stays, glowing, and the strip tells the grown-up "Read it together: <say>. Then press
Right." That read is saved as helped (aidUsed). The same sign comes back fresh two signs later, to be read alone. A second miss puts it
aside: nothing forced, a new sign in its place, and the end card tells the grown-up which signs wait for next time. Lane B's records
and practice take it from there (B owns the error map and targeted practice; A adds none).

**Which signs.** Only signs taught by this lesson (checked for all 103 lessons in the audit's plan check), Hebrew only, at most two words,
never the same sign twice in a row, never the lamp sign first. Today's own signs come first; every third sign is from the lessons before
(every second for a returning reader). Letter lessons: today's letters mixed with earlier letters, 5 signs (a 4-year-old's road).
Other lessons: 8 signs from the lesson's own words and beats. A listening lesson has no run (there is nothing to read). Too few signs
yet: no run.

**Pace.** No clock and no speed grading. He reads when he is ready; the grown-up's R/N set the pace. For grown-ups has a "Road" button (no
hold needed: it changes nothing about who reads or what is kept) that sets 4, 6 or 10 signs, from the next road. The end line gives the
grown-up "On the road: X of Y alone, about N a minute" (the rate counts at most 20 s for a pause, so a break is not slow reading).
Space is not used: the blueprint's optional proctor-mode Space key was left out, so no key of his can ever count.

**What it never does.** No credit for his keys or taps (tested: Space, Enter, arrows and a tap on the scroll change nothing). No new
quiz screen per sign, no lamp/quiz cycle. Helped reads are marked as help. The machine voice says only the English lines. No recording.
Resume: a reload in the middle of the road brings back the same sign and the same footsteps (tested).

**Status count.** A's fallback status (used only when lane B's records are not loaded) now counts a written item once, whatever step
read it (read:, again:, gate:, run:), as B's records.js itemKey does. B's records count the same sign once a day, so the run's extra reads
of today's signs add practice and a rate for the grown-up, never mastery.

**Seats.** C owns animation: the walk is a CSS frame step of Dot's sheet, which C may replace with its own movement. B owns
error maps and practice. No B, C or D file is changed.

**Tested on `567d8633a` exactly** (headless Chromium emulation, 1366x768 and 390x844, synthetic microphone, made-up readers, no hardware,
no recording; bundle 82 files, 69 pictures, fingerprint 9bd312c30adc8fbd; private owner-only page version 1798108116-8edb):
- A: play-royal 170 source and 170 bundle; play-children noam 8, eli 5, moshe 11, dovi 3, bundle noam 8, moshe 11; audit plan 2 (all 103
  lessons), ari 77, shmuel 45, eli 38, avi 63, avi on the bundle 63.
- B: learning.test 66, academic.test 47, new-reader-flow 34, returning-flow 28, academic-flow 101; journey-check 25 ok and 1 GAP (below).
- D: privacy 52.
- C: check-flight-combined 192, play-royal-flight 32, flight-lands 63; flight-look 175 ok and 1 FAIL (the known fly-through overlap, a sign
  under For grown-ups during a flight; the flight is unchanged here); flight-offline-regress stops at its first card (it expects a scroll,
  B's placement now opens with a pick; same as on candidate 6).

**Open for B (journey-check GAP, B's test):** its "3 different items" check strips the step prefix of each itemId and flags a skill with 3
ids but fewer than 3 written items. The run adds `run:` reads of the same sign on the same day (read:בּ, gate:בּ כּ, run:בּ), so the check
fires although the statuses are not inflated ("guided" / "learning"; records.js itemKey counts the sign once a day). Suggested: count with
records.itemKey plus the day, or flag only when the resolved status is independent or retained.

### Pass 5b: the attempt id and lane B's contract (COORD 034e5918, Dot a1b37efe, B CONTRACT.md b23cc57fd), `eca53f40e`
- **attemptId (A defines):** `att-<reader>-<n>`, one per grown-up press (R / N) or tap, the same on every skill event of that press,
  saved with them in the same step (a reload never re-sends it); the flight's taps get one id per tap. The road run moves one step and
  counts one read per press, never per skill. Tested: every event of every made-up reader carries its press's id, no id mixes two reads
  or repeats a skill; in the run, one Right on a word = all its skill events with one id, one step; a reload brings back the same sign
  with no new events.
- **The run on B's contract:** `arcade:<sign>` for an unaided read, `again:<sign>` for the fresh retry, `repair:<sign>` with aidUsed for
  the read together; every run event has `run` (`run-<lesson id>-<time>`); the grown-up's rate leaves out gaps over 60 s and shows only
  with 5+ unaided reads (B's precision view will derive it once wired, candidate 7).
- **Tested on `eca53f40e`** (same scope as above; bundle fp ed078dc2166f817f; owner-only page version 1798112480-c8be): A play-royal 170 +
  170 bundle; play-children all + bundle; audit plan 2, ari 85, shmuel 50, eli 42, avi 70, avi bundle 70. B learning 66, academic 47,
  new-reader 34, returning 28, academic-flow 101; journey-check 25 + the same 1 GAP (now `arcade:בּ`). D privacy 52. C check-flight-combined
  192, play-royal-flight 32, flight-lands 63; flight-look 1 FAIL (known fly-through overlap), flight-offline-regress (pick first card).
- **Not wired yet (candidate 7, after B and C post test SHAs):** B's precision.js / listener.js and C's RoyalRun (royal/run). The road run is
  A's own and can hand its movement to RoyalRun by press (attemptId) when C's part is ready.

### Pass 5c: timing and one save per press (Dot bbca72b8 items 1-2), `d566b57f3`
- Each unaided run read carries `activeMs`: from the moment the sign shows to the grown-up's press, with the clock stopped while the
  grown-up panel is open or the page is hidden; a gap over 60 s gives no time; reading together (help) has no time. Tested: the panel open
  ~1.6 s in the middle of a sign gives activeMs ~850 of ~2700 ms on the screen; every repair: read has no activeMs.
- One save per press: the run's step state changes first, then attempt() saves it together with the press's events.
- A shows no rate of its own (the end line says "On the road: X of Y alone"); B's precision view derives any rate (candidate 7).
- **Tested on `d566b57f3`** (emulation, 1366 + 390, made-up readers, nothing recorded; bundle fp 602898438e21906f; owner-only page version
  1798116378-6680): A play-royal 170 + 170 bundle; play-children all + bundle; audit plan 2, ari 92, shmuel 54, eli 45, avi 76, avi bundle 76.
  B learning 66, academic 47, new-reader 34, returning 28, academic-flow 101, journey-check 25 + the same 1 GAP. D privacy 52. C
  check-flight-combined 192, play-royal-flight 32, flight-lands 63; flight-look 1 FAIL (known overlap), flight-offline-regress (pick card).

### Pass 5d: B's two clock notes on d566b57f3, `de1bd64f7`
The page coming back to the front no longer restarts the clock while a panel is open, and any panel (For grown-ups, D's microphone
pause) stops it (a watcher on the page's panels). Tested: with the grown-up panel open, a visibility change in the middle gives no time
(activeMs ~850 of ~2700 ms). Full suite on `de1bd64f7` the same as d566b57f3 (bundle fp 8d1d8643b895ca17, page version 1798120319-049d):
A 170 + 170, play-children all + bundle, audit plan 2/ari 92/shmuel 54/eli 45/avi 76/avi bundle 76; B 66, 47, 34, 28, 101, journey-check
25 + 1 GAP (B fixed it on its own branch 38801a738: itemKey + day); D 52; C 192/32/63, flight-look 1 FAIL known, offline-regress pick card.

## Pass 6: candidate 7 integration (A owns; Royal board 7f23f2c9, dfadb576; owner 10:00 ET)
Tested tree **0b6cfd93e** (lane branch `claude/kriyah-2-royal-journey`): A de1bd64f7 + B 38801a738 (`royal/learning`, exact) + C bb42916fd
(`royal/flight`, `royal/run`, C's tests, exact) + C's A-ROAD patch, then A's integration (36495ec9c, 0b6cfd93e). Bundle fp 65d4cbe157ffea74
(86 files). Private owner-only artifact: https://claude.ai/artifact/4yCVrAAgF8aEAN9X91ssWE (version 1798134564-1c80). Candidate 6
(81e0ca5e3) and its artifact are untouched. No release, no voice service, no recording; emulation only (Chromium, made-up readers).

What changed for the grown-up and the boy:
- **One press guard.** `held()` (page hidden, or any panel open, including D's microphone pause) and `scoreOK()` are the one way in for the
  Right / Not yet buttons, taps and the R / N keys. A held key's repeats are ignored (one verdict). Two quick deliberate presses still count.
- **The clock.** A sign shown while the page is hidden starts its reading time only once it can be seen; the panel and a hidden page stop it.
- **One read, one move.** A word with several skills is one attemptId, one read in B's totals, one step of Shmuli (C's run counts presses).
  Help (reading it together) never moves him and is never counted as reading alone.
- **The gate.** The final press brings the end card at once, in the same press: the gate open, Shmuli in its doorway. One state is saved, so
  a reload right then shows the same one end card, and Next gives one new chapter (C's onGoal is guarded and its run destroyed with the view).
  Integration choice: C's 0.9 s door moment before the card is not used, because B's exact flow tests (and stable6) expect the end at once;
  A's end card shows the open gate itself.
- **For grown-ups.** B's precision view ("Exactly where he is": reads by press, help apart, rate only from activeMs) is in the panel; the
  read-aloud headline stays (B's flow test reads it), marked "reads with help included".

Full exact suite on 0b6cfd93e (t26, every line exit 0): play-royal source 198 and bundle 198; C flight-look 204, run-check 50,
check-flight-combined 220, flight-offline-regress 28, play-royal-flight 34, flight-lands 67; play-children noam 8, eli 5, moshe 11, dovi 3,
bundle noam 8, moshe 11; B learning 66, academic 47, journey-check 26, new-reader-flow 34, returning-flow 28, academic-flow 101,
precision.test 55, run-precision 20; A road-guard 31 (source) and 31 (bundle); D privacy 52; A audit plan 2, ari 99, shmuel 58, eli 48,
avi 82, avi on the bundle 82. The earlier C failures (fly-through overlap, offline first card) and B's journey-check GAP are gone.

New A test `tests/road-guard.js` (1366 keys, letters lesson 15; 390 touch, words lesson 34): quick presses, held R, held N, help, panel
open with its button focused plus clicks forced on Right / Not yet, hidden page, hidden-start clock, multi-skill words, final press then
reload, Next with no stale callback, precision totals, a later day's fresh road.
