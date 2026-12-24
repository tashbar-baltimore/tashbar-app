# Royal Flight (Kriyah 2.0, Lane C) — handoff to A

Blueprint: `docs/kriah/KRIYAH-2-ROYAL-JOURNEY.md` sections 4, 7, 8. Board: `docs/kriah/ROYAL-BOARD.md` (branch `claude/kriyah-board`).
Branch `claude/kriyah-2-flight`, from `claude/kriyah-system` 7baf8576b. Owner: Pictures account, session_01AAtYymA1PAu7mozDtKdmwc.
**One flight:** this is the Lane C improvement of COORD's first flight (`royal/flight.js`, 7773c6bb3/c003c68f0). Same global `RoyalFlight.play`, same contract events, and it takes COORD's item shape too (`{answer, say, choices}`). A mounts `royal/flight/flight.js` + `flight.css` in place of `royal/flight.js`; nothing else changes.
Files (all new, nothing in 1.0 edited): `flight.js`, `flight.css`, `index.html` (private test page), this file, `kriah-site/tests/play-royal-flight.js`.

## What he does
1. **Your signs today** (skip with `teach:false` when A's lesson has just taught them): each letter, its memory picture (pegs.js) and what is different, in the course's own words (TWINS lines and lesson hooks: "Beis has a corner.").
2. He flies toward the Letter Fortress (Dot's `kk-land-fortress-1/-2`; the camera glides toward the door as he passes signs). Round shields (Dot's `kk-icon-shield`, like the blank shields on the fortress wall) come out of the sky with **live Hebrew letters**. The goal stays at the top: **Fly through Beis**, with a speaker button.
3. He moves his gold ring onto a shield: arrows or WASD (desktop), a finger drag or a tap on the shield (touch). Space or Enter, or a tap, flies through at once; a ring resting on a shield flies through when the shields arrive. **No countdown:** if the ring is on no shield, the shields wait.
4. **Right:** sparks, a varied line that names what he did (the site's own CHIZUK lines from quest.js), and a faster glide after each first-try right (up to 1.8 times).
5. **Not yet:** the flight stops. A calm card shows the letter he chose beside the one asked (both memory pictures, the right one ringed) and what is different ("Beis has a corner. Find Beis."). Then a **fresh sign**: the same letter in a new place. That attempt carries `aidUsed:true`. A letter missed twice is listed in `summary.reteach` for A to teach again.
6. **The crossing:** the last sign brings Dot's fortress gate, closed and then open, and he flies in. The end card shows each letter (first try / after help) and tells the grown-up it is recognition only.

## Interface (the C row's)
```js
const ctl = RoyalFlight.play(hostElement, {
  items,          // engine 'pick' items {show:'א   בּ', kind:'pick', ask, say, answer, id}; or lesson: <course index>
  gates: 8, startAt: savedGate, history: savedEvents,   // resume
  reader: 'synthetic-...', teach: true, calm: false, voice: true, replay: false,
  onAttempt(event, info) {},   // A saves. event = {syntheticReaderKey, skillId, itemId, mode:'recognize'|'replay', aidUsed, verifiedBy:'none', result:'right'|'notyet', version:'royal-flight-1', at}
  onEnd(summary) {}            // {gates, right, firstTry, byLetter, reteach, ms, taps, version}
});
ctl.stop(); ctl.meter();       // {frames, slow, worst, fps}
RoyalFlight.itemsFor(lessonIndex, n, seed);   // the items it makes from KriahCourse (its letters and the ones before; look-alikes first)
```
The flight never saves and never counts as reading aloud. Needs `course.js` and `pegs.js` loaded first (`kksound.js` optional).

## Checks (run: `node kriah-site/tests/play-royal-flight.js [shots folder]`)
Result at this commit: **all ok** at 1366x768 (keyboard) and 390x844 (touch):
- the teaching card comes first;
- the goal stays at the top;
- signs far away and close up are live Hebrew, 30 px or more, apart, on screen and clear of the goal;
- arrows and WASD bring the ring onto a shield, and Space flies through;
- a touch tap flies through;
- a deliberate miss shows the repair, then a fresh sign in a new place;
- a ring resting on a shield flies through when the shields arrive, with keys on desktop and a finger drag on the phone;
- a reload resumes at the next sign, with the attempts kept;
- the right place never repeats twice in a row;
- the fortress gate opens;
- the end counts the whole run across the reload (9 of 9);
- every event is `recognize` / `none`;
- reduced motion makes the flight calm;
- no page errors.

Robot pace: 8 right and 1 not yet in about 10 taps. Frames 60 fps, worst 17-33 ms. This machine draws in software, so those are **not Chromebook results**.

## On A's combined build (`node kriah-site/tests/check-flight-combined.js <checkout of claude/kriyah-2-royal-journey>`)
Runs A's own `play-royal.js` (4 made-up readers, 1366 keys/mouse, 390 touch) and watches the flight inside each page: every spoken line while the flight is on screen (stub voice, nothing played or recorded), the goal's English name and grown-up cue, sign size and place at each deal, the same letter in a new place after a miss, one event per attempt. Vowel signs (e.g. Pasach, item say "ah") show "Fly through the one that says / ah / Grown-up: say the sound."

## Chapter lands, challenge ladder (royal-flight-1, after the combined candidate 34fc5a4d3)
- **Its own land:** the flight flies over the chapter's land (`kk-land-<id>-1/-2`) toward its gate (`<land pic>-closed/-open`), and every sign he passes lands on one of that land's own blank painted medallions (the tower: its three blank banners). `LANDART` holds each land's medallions (centre, radius in the joined picture), found by colour and shape and checked by eye on all 10 lands. Land = `opts.land` (a land object or id) if A passes it, else `KriahCourse.SEQ[lesson].u`; an unknown land flies to the fortress. The camera glides toward the medallion the next sign will land on. Half 2 of a land is drawn at half 1's height (6 of 10 lands have halves of different sizes).
- **For A (optional, one line):** preload with `RoyalFlight.artFor(c.lesson, land())` instead of the two fortress names (journey.js line 229), and pass `land: land()` to `play`. Without it the flight still finds the land itself and stays hidden until its pictures are ready.
- **Challenge ladder (recognition only):** 2 first-try signs in a row add a third sign (a taught look-alike first, never an untaught letter); 4 in a row and the right sign changes places with another while he flies ("Watch the signs!"), so he follows the letter, not the place; a miss goes back to the start. A resumed flight keeps his place on the ladder (from `history`). No swap with reduced motion.
- **Natural motion:** each sign rides the air a little (small sway and tilt); none with reduced motion.
- **Missing pictures never stop it:** if a land picture fails, after 2.5 s it flies over a plain sky; a gate picture that fails is removed.
- Events are unchanged: `recognize` / `verifiedBy:'none'`; reading aloud stays the grown-up's, scored apart.

## Scroll targets, clean land (after Meir's candidate 3 look, 4e55cdd1f)
- The targets are Dot's `kk-scroll-open`, the same open scroll A reads on (`royal.css .rj-scroll`, letter in its blank area, inset 16% 22% 18%). Close up a scroll is about 310 x 200 px at 1366 x 768 and 300-330 px wide on an upright phone (three rows, one above the other), letters 105 px and up; the Shin/Sin dot reads.
- Each scroll unrolls as it comes out of the air (none with reduced motion). A tap sends his gold ring flying to that scroll; it goes through when it gets there (it follows the scroll if the scrolls change places). A right sign pushes the camera forward; the land drifts under him; a soft shade at the edges keeps the scrolls the brightest thing.
- The land stays as Dot painted it: nothing is written on its plaques (the old faded letters on the wall are gone).
- The gate opens with no grown-up line left on it.
- The next sign never starts where the right one started or ended last time (after a swap too).
- If the scroll picture is missing, a plain parchment-coloured card holds the letter.
- `kk-scroll-open` must be in the build's art (it is in A's bundle list and on candidate 3).
- Check: `node kriah-site/tests/flight-lands.js <art/pics with kk-scroll-open>` section 6: every land at 1366 and 390, a new and an older learner, first try, a miss and its retry, the gate opening.

## Honest gaps
- **Voice:** voice rule (1.0 say.js, HoS 2026-12-17), as in COORD's c003c68f0: the browser voice says only plain English lines, never a letter name or Hebrew (filtered in code, checked by the test). The goal says "Grown-up: say the name." The real recorded voice is on HOLD.
- **Chromebook:** no real Chromebook run yet. The weakest test Chromebook must open the private test page and read `__rf.ctl.meter()`.
- **No flyer:** the flight is first person (the gold ring is the boy's aim). Dot's hover racer is a different, realistic style and would clash with the painted Kriyah Kingdom, so it is not used. A painted royal flyer would need a new Dot order.
- **The made-up readers here only choose a lesson and a pace.** B owns the real profiles and records.
- **Publishing:** `site-art.js` copies every picture this uses (kk-land-*, kk-icon-*, kk-fortress-* from journey.js, abp-* from pegs.js). Nothing is published from this branch.

## Next
1. A: call `RoyalFlight.play` from the journey after the lesson's I do and we do, with `teach:false`, the lesson's items, and `history` from the saved events.
2. C: Royal Messenger on the same engine (read a note to choose the route), unless COORD takes it (board Status line).
3. C: run on a real Chromebook once one is free.
