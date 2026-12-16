# The handoff in 2.0: every lesson opens its game (2.0 job 2)

## Now seat BLEND (PROMPT-V4 section 4; session_011aBuQsUyEB9yyCFTy1sAVr, 2026-12-16): every lesson, one shared way
- **What the HoS asked, in his words (2026-12-16):** "the games get blended right into the lessons ... the teaching first half and the second half of the game."
- **For a boy:** after a passed check, every core lesson's gold button is **"On to <its game>"**. A ready level opens the game over the lesson, on his rung; its end card's "Back to the lesson" gives the lesson's stars. A level not ready yet shows the game's picture and **"Coming soon"**, and Finish still gives the stars. A lesson that is the whole job (odd and even, patterns, writing) shows Finish. A failed second check set shows Finish (1 star), never the game.
- **Code:** `v2/app/stage/pv.js` (`PV.half`, `PV.soon`; `PV.run` loads `games/half.js` and `stage/plan.js` for every lesson); `v2/app/games/half.js` (`HALF.map` ready levels, `HALF.games` names and pictures, `HALF.pick`, the overlay's safety exit); `v2/app/stage/plan.js` (made by `mk.py` from program.json). HANDOFF: `v2/app/stage/BLEND-HANDOFF.md`.
- **Ready now (opens the real game):** g2-math pv1-pv4 (The Builders' Yard), g2-math/num2 and g3-math div1, div2, times1-times5, g4-math/fact12 (The Sky Bridges), grammar g2-1 to g2-10 (The Switch Yard). **Coming soon:** g2-words ws1-15 (Snowline: waits on its "Back to the lesson"), every other words, grammar and math lesson whose level is "to come".
- **Test:** `node v2/tests/half.js` (map against every game's bank; a mapped game must hand back; the yard played to Done; three "Coming soon" lessons; the Switch Yard door and the safety exit).
- **Review:** BLEND-1 by REV3: Needs work (Snowline could trap him); every point fixed, re-review BLEND-1-FIX asked.

- **What the HoS asked, in his words (2026-12-15):** "What needs to be learned is learned through a lesson, and then everything else is played through a game." "Games need to be made to be part two of every core skill and complement and review and reinforce." Later the same day: "identify how it's gonna be aligning with the lessons and with the skills ... What's this gonna be a game for?"
- **Status:** IN for the place-value unit (2026-12-15), branch `claude/v2-handoff`, claim `claude/claim-v2-handoff`. Not reviewed by the HoS yet.
- **How it works for a boy:** he does the lesson (review, I do, we do, practice, SHOW ME). If he passes SHOW ME (5 of 6, on the first or second set), the gold button says **"On to The Builders' Yard"**. The game opens right over the lesson, straight on his skill: no menu, no map, no story. The guide says one line ("You learned it in the lesson. Now build with it!") and the orders start. At the end card the gold button is **"Back to the lesson"**, and the lesson shows its Done screen with his stars. He may also "Play on" first. If he misses SHOW ME twice, there is no game yet: the lesson re-teaches first.
- **Code:** `v2/app/games/half.js` (`HALF.map`: the one list of lesson → game → skill; `HALF.open`); `v2/app/stage/pv.js` (`PV.check`: the gold button after a passed SHOW ME); each lesson page loads `../games/half.js`; the yard reads `?skill=…&from=lesson` (`v2/app/games/yard/game.js`).
- **Test:** `node v2/tests/half.js`. It checks that every line of the map names a real lesson page and a real game level, and that every skill in a mapped game has its lesson. It also plays pv1 in a browser: a passed SHOW ME opens the yard on B1; 20 orders reach the end card; "Back to the lesson" closes the game and the lesson goes on to Done; a missed SHOW ME shows "Finish" (re-teach). `v2/tests/g2-math-pv.js` sets `__noHalf` so it still plays each lesson straight to Done.
- **Seen as a boy (2026-12-15):** pv1 at 1366x768 and 390x844: the "On to The Builders' Yard" button after "6 of 6. You have it!", then the yard opening on "Build 202" (phone: "Build 358").

## What each game is for (alignment, 2026-12-15)

| Game | The skill it practises | Its lessons (part one) | Handoff |
|---|---|---|---|
| The Builders' Yard | Grade 2 place value: build and read 3-digit numbers, expanded form, compare and order, 10 and 100 more or less | 2.0 `g2-math/pv1` (B1-B4), `pv2` (E1-E3), `pv3` (C1-C2), `pv4` (J1-J4) | **in** |
| Snowline | Grade 2-3 phonics: hear and swap sounds, short and long vowels, blends, digraphs, vowel teams, endings (68 sound rungs) | 1.0 READ.PA / READ.PHON L02-L03 lessons; **no 2.0 phonics lessons yet** | waits on the 2.0 phonics lessons |
| The Sky Bridges | math facts (add, subtract, times, divide) | 2.0 g2/g3 add, sub and times lessons | next, once Sky Bridges is rebuilt in 2.0 |
| The Word Tower | key words of every reading lesson | 2.0 Review Rooms (reading) | next, once rebuilt in 2.0 |
| The Case Files | capitals, punctuation, usage | no 2.0 writing lessons yet | waits |
| The Switch Yard | grammar | no 2.0 language lessons yet | waits |
| The Harbour Pilot | number line, decimals | 2.0 Grade 4-8 math (not built yet) | waits |

The gaps are the point of this table. Snowline is built, but the 2.0 lessons it should follow are not. The yard covers only the first place-value chapter: trading, fractions and area need their levels.

## Next
1. Each game rebuilt in 2.0 gets its line in `HALF.map` as soon as its level and its lesson both exist (the test fails if a mapped game has a skill with no lesson).
2. "One line on his list": when 2.0 has a home list, the lesson and its game show as one line (today a 2.0 lesson is opened by its own link).
3. OPEN: there is no way out of the game in the middle of a 20-order run, except the browser's back button. 1.0 behaves the same.
