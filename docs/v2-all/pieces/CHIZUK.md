# CHIZUK: praise and coaching in every lesson and game (seat CHIZUK)

Seat CHIZUK, session_01A6aeygSZto6YdcXGwuEEKf, claimed 2026-12-22 06:20 UTC (MONDAY.md START HERE, section 1). Lock `claude/claim-chizuk`.

## What it is (one shared fix, no lesson file changed)
- `v2/app/stage/stage.js`: `STAGE.LINES`, 50 short lines for five moments: a right answer (12, plus 6 that name what he did), effort (7), a retry / coaching on a miss (8), getting better (8), mastery (5 streak lines + 4 for the end of a lesson).
  - `STAGE.right(el, { what })` / `STAGE.wrong(el, { what })` pick the moment by themselves: a right answer after 15 s is effort; a fixed miss, a gate that came back, or the first right after a miss is getting better; 3, 6 and 10 (and every 10) in a row is mastery.
  - Each moment's lines come round in a shuffled bag; never the same line twice in a row.
  - The last line is `STAGE.cheerLine` / `STAGE.cheerKind`; `STAGE.praise(moment, ctx)` gives a line; `STAGE.cheer(moment, ctx)` shows it; `STAGE.state().cheers` lists the last 20 (tests).
  - Sounds: four short right-answer tunes, a little higher as the streak climbs; a bigger tune at 3 and 6 in a row (10 keeps its banner and bonus); a soft two-note "hmm" on a miss instead of the old buzzer.
  - Big moments: 30 sparks instead of 14 at 3 / 6 / 10 in a row and on passing the check. No new banner over the question.
- Lessons (`v2/app/stage/pv.js`): the feedback box says the shared cheer and then the lesson's own pay line ("Spot on! Yehuda got it!"); a pay line that only says "Right!", "Yes!", "Sharp!" is dropped so the cheer varies. A miss opens with a warm coaching line above the lesson's own why. The voice says cheer + line only when both together are 12 words or fewer, else only the lesson's line. The check screen ends "You got 6 of 6." + a mastery line (set A) or an effort line (set B); a miss there says "Let's look" in three ways.
- Games: a small note by his answer ("Good eye!", bigger and orange at a milestone), gone in 1 to 1.5 s, that takes no tap and stays on the screen. The voice says a game's cheer only at a milestone and only when the voice is free (`speechSynthesis.speaking`), so it never talks over an instruction. A game's miss is coached by its own `GKIT.miss` line (no second note); `GKIT.miss` with no line uses a shared coaching line. `GKIT.cheer` / `GKIT.praise` for a game's own level end.
- Mute: no voice, no sounds. Calm (a device asking for less motion, `?calm=1`, `GKIT.still(true)`, or `body.calm`): no sparks; the note fades without moving.

## Checks run (commit in the push that carries this file)
- `v2/tests/chizuk.js` (new; run alone: `node docs/v2-all/program/run-test.js $PWD/v2/tests/chizuk.js`): 0 fails. 50 lines, five moments, 0 repeats in 60 answers, big moments at 3, 6, 10, names what he did, no shame words; game note takes no tap and stays on screen, sparks / no sparks in Calm, waits for the voice, silent when muted.
- Robot play at 1366 (all right) and 390 (with misses), `v2/tests/g2-math-pv.js`: g1-math/coins, reading/r7-3, grammar/g4-11 all reach Done at both sizes, money as before (0 fails). Sample of 12 more, one per grade and subject (k-read/r27, g0-math/where, g1-words/ws7, g2-words/ws27, g3-math/unit3, g4-math/neg5, g5-words/ws27, g6-math/pct7, g7-words/ws12, g8-math/ang9, reading/t0009, grammar/g6-9): all reach Done at both sizes, 0 fails (24 oks).
- `v2/tests/game-kit.js` 0 fails; `v2/tests/market.js` 0 fails (37 oks); `docs/v2-all/program/mistakes.js -v g1-math/coins grammar/g4-11 reading/r7-3`: 0 found.
- Looked at: reading/r7-3 practice at 1366 ("Right on!" in the box, sparks, coin); g1-math/coins miss at 390 (coaching line above the why, nothing off the screen); Market Street note at 1366 (synthetic call).
- Simulated only. Not yet listened to on a real Chromebook.

## Open / next
- A person listens on a Chromebook (voice timing of the milestone line next to a game's own lines).
- Games with their own praise text (Sky Bridges `banner('It fits! Good eye.')`, Word Tower, Focus Cart) can pass `{ what }` to `S.right` and drop their own fixed line: the game's owner seat (G-SKI, G-WATER, G-MOTO, GFX-KIT) does that in its upgrade.
- When NARRATION lands `STAGE.speakThen`, `STAGE.sayIdle` already uses it.
