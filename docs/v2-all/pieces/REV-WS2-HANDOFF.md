# REV-WS2 handoff (fresh review + look of WS2-VERIFY-WS2-0A, 30 Grade 2 word study lessons)

| Field | Value |
|---|---|
| Seat / session | REV-WS2 / session_01BjE2DdaTvBLeagdB3Dn9zs (took over 2026-12-22 19:50 UTC; session_011zsETJhg7b3MzrikJCvpFY claimed 15:32 and left no review) |
| Work branch | `claude/dreamy-pasteur-azq2ez` (merged into `claude/v2-all` after each step) |
| Base commit of `claude/v2-all` | 3b3690a |
| Ask, his words | "Teach, practice, deepen ... Read every teaching line aloud as the youngest boy; fix until it teaches" (MONDAY START HERE, teaching gate) |
| Files I changed | `v2/app/g2-words/ws11.js ws13.js ws14.js ws18.js ws29.js` (owner WS2-0A quiet on g2-words since 05:02 UTC) |
| Shared files I did NOT edit | `v2/app/g2-words/ws-unit.js` (Word Study engine, used by every grade) |
| Results | `docs/v2-gallery/reviews/rev-ws2-1.json` |

## Done
- Read every line a boy sees or hears in all 30 units (piles, tap lines, Watch me, Together, Who's right?, warm-up, SENT, CLUE, reteach) and the engine to see what the short shape shows.
- Robot play of all 30 at 1366 (all right) and 390 (with misses), screenshots; contact sheets looked at.
- **MUST found and fixed:** the sort and tap cards hide the part that decides the pile and the speaker says only the word. A word with a real sound-alike in another pile could not be sorted by ear: ws11 hay (hey), prey (pray), weigh (way), sleigh (slay); ws13 toe (tow); ws14 bee (be), we (wee); ws18 oar (or, ore). Each now has a meaning cue on its card (`cfg.cue`, as Units 19 and 20 already do). Seen in the pre-fix pictures: the ws11 test card "sl?" says only "sleigh".
- Line fixes: ws13 "Learn most by heart" removed (told, cold follow the same pattern); ws29 "Meadow has ea and ow" became "In meadow, ea says short e, like head." (ea there is not long e).

## Same fault in other grades (not mine; for their owners)
A pronunciation-dictionary scan of every Word Study unit (hidden part swapped for another pile's spelling gives a real word that sounds the same, no cue): g3-words/ws5 grown ~ groan, g4-words/ws2 weigh ~ way, g4-words/ws9 worn ~ warn, g5-words/ws5 surf ~ serf, g3-words/ws3 beach ~ beech. Fix: a `cue` on that word's card.

## Next
- DONE 20:20 UTC: review file `docs/v2-gallery/reviews/rev-ws2-1.json`, 30/30 pass after fixes; replay of the changed units FAILS 0; MISTAKES 0 in g2-words.
- If anything here is reopened: the SHOULD list in the review file (crammed Watch me end lines in ws3, ws9, ws11, ws14, ws23, ws29; ws23 models "room", a two-way word; ws30 er tap line includes doctor; ws28 "mid" sentence blanks part of "midnight"). Owner WS2-0A.
