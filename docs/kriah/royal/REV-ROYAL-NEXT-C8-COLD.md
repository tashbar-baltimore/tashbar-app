# REV-ROYAL-NEXT: cold play of candidate 8 (the BEFORE), exact `fcde61d2f`

Reviewer: session_01RanvkmNQFv2F4bBDimMPvS. Independent: built nothing in Kriyah. 2026-12-25, about 20:15-21:00 UTC.
How: a fresh worktree of `fcde61d2f`, my own driver (not the builders' tests). It plays as a person: it clicks what is on screen, at 1366x768 with a mouse and keys and at 390x844 with touch. Made-up name "Avi". The voice is captured, never played. Mic denied; "the grown-up listens". Emulated headless Chromium only, not a Chromebook. Pictures are in my scratchpad only.
This is the BEFORE for comparison. The verdict on points 1-8 comes on COORD's A-NEXT SHA.

## New findings (not in COORD's BEFORE list)
1. **MUST: the parent cannot finish setup.** On "For his parent or guardian", **Save and go on** sits under the dark bottom strip.
   - At 390x844 it is completely covered (the button runs from 787 to 851 on an 844-high screen; the point under its middle is `.rj-strip`), and nothing on the page scrolls. A tap does nothing, so the parent path stops here.
   - At 1366x768 only its top 23 px show above the strip; a click on its middle hits the strip.
   - The builders' tests take the teacher path ("A teacher"), which skips this form, so they never meet it.
   - The guide's bubble also covers question 2 at both sizes.
2. **SHOULD: a wrong tap in placement gets no answer.** He taps the wrong sign for "Which one is Nun?": nothing shows, it moves on, and the counter says "1 read".
3. **SHOULD: Not yet on a "together" step moves on** with no second try. Seen on L31 "Read it together: lee": the next screen was the row.
4. **SHOULD: the teaching is not spoken.** On teach and repair, the four-line bubble ("This is Alef. It has a slanted line...") is not sent to the voice; only the grown-up's strip guides. A pre-reader needs it read out, or the grown-up told to read it.
5. **Phone:** the lamp count ("0 of 7") is not shown at 390. The wall lamps are, and one lights; it is easy to miss.

## Confirmed from COORD's BEFORE
- Before the first reading: home, then name, who sets up, the consent form (parent path) and the mic check. That is 5 to 7 acts by the grown-up.
- Placement: the boy taps AND Right / Not yet show together, and the ask is in small type in the strip.
- The miss is repaired with the same teaching screen and words; then the letter comes back after one other card.
- Being placed is a text card ("Your journey starts here / Meet Alef and Beis / Begin").

## What works (keep it)
- Home: beautiful, one gold START, one line.
- Placement is short for a pre-reader (2 cards) and sensible for an older struggling reader: 14 cards, he knows the letters, misses segol and tzere, and starts at Chirik (L31) with a plain grown-up note.
- A miss on a pick shows the right sign ("This one is Beis.") and asks the same pick again.
- Flight: a tap or click on the scroll flies the ring there. On a miss: "Not that sign. Look at the two signs. Then fly again." and a retry. "You flew into the Letter Fortress!"
- The gate: "You read it! Your lamp is lit!", a wall lamp lights, the count goes 0 to 1. One full first lesson takes about 33 acts.
- Resume: a reload in the middle of a repair gives "Welcome back. Your next step on the road is ready." and CONTINUE goes back to that exact step.
- For grown-ups: a clear summary ("9 right of 11 ... reading alone: open 'Where he is'"), the level goal, Stop for today, Road length, Less movement and Back. It opens over the step and nothing moves.
- 0 page errors in every run.
