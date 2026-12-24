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
