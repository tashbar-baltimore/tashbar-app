# MKT-ENDCARD: Market Street end card never offered Race Dovi again / Next shop / The street

| Field | Value |
|---|---|
| Claimed by | session_0185JPkz9NQxTgRGsGV4c2vT, 2026-12-23 ~06:05 UTC. The claim is private, on `claude/gifted-franklin-3i71t7`. No lock branch was pushed because this session may push only to its own branch. |
| Game owner | G-MARKET / MKT-REV, session_01TScHB2ZrNaVsGXfwZz7GUQ (last Market commit 03:08 UTC). This is one defect from review `docs/v2-gallery/reviews/market-pass2-rev1.json` (225a6e526), not the seat. |
| Base | `claude/v2-all` 1b3936d6f |
| Fix commit | aa5af59b3 (local, on top of 1b3936d6f); it is here as `mkt-endcard/MKT-ENDCARD.patch` |
| Files touched | `v2/app/games/market/game.js` only (3 lines added, 2 removed) |
| Status | **FIXED privately, waiting for the owner to adopt it.** Not merged and not on v2-all. |

## The bug
`game.js` line 36 sets `FROM = Q.get('from') === 'lesson'`. A second `var FROM = { ...lesson names... }` (line 220, added with MARKET-REVIEW.patch) sits in the same function and replaced it when the page loaded, so FROM was always truthy. As a result:
- every end card showed only "Back to the lesson", never Next shop, The street, Race Dovi again or Play this shop again, so pass 2's "Race Dovi again" could never show;
- teachAgain posted `half-teach` even outside a lesson.

The fix renames the table to `LESSON_NAME` and changes its one use (the "Remember the ... lesson?" line).

## Adopt (owner)
```
git checkout claude/v2-all && git am docs/v2-all/handoffs/mkt-endcard/MKT-ENDCARD.patch
```
(Take the patch from `claude/gifted-franklin-3i71t7`. That branch is otherwise an old Valley Flight copy; do not merge it.)

## Build and play (exact)
1. `V2_OUT=/tmp/site node v2/build.js` on v2-all 1b3936d6f plus the patch.
2. Standalone: `/games/market/index.html` → Start → (skip the story) → the street → The fruit stall → play to the end. The end card shows "Next shop: The ribbon counter", "The street" and "Race Dovi again" (after a lost race; "Play this shop again" after a won race).
3. Lesson entry: `/games/market/index.html?skill=MATH.MEAS.L02.03&from=lesson` → play to the end. The end card shows only "Back to the lesson", which sends `half-done`.
4. Robot: `MK_BANK=v2/app/games/market/bank.js node docs/v2-all/handoffs/mkt-endcard/flow.js /tmp/site /tmp/out 1366 768 keys standalone` (or `390 844 touch`, or `lesson`). Keep `mkact2.js` next to `flow.js`. It needs Playwright and takes 1.5 to 3 minutes.

## Results (simulated, SwiftShader; robot answers taken from the bank's own data)
| Run | Result |
|---|---|
| 1366 keys, standalone (fruit stall with 1 miss → Race Dovi again → fruit stall with 0 misses → Next shop → ribbon counter → The street) | 13 ok, 0 fail. Replay took 941 ms to reach play, starting fresh (errand 0, Dovi back at the start). The street showed both shops starred. No lesson messages. 0 page errors. |
| 390 touch, standalone (same route, taps) | 13 ok, 0 fail. Replay took 929 ms. 0 page errors. No sideways scroll. |
| 1366 keys, lesson (4 misses) | ok: only Back to the lesson; `half-teach` sent exactly when taught again (2×); `half-done` on Back. |
| 390 touch, lesson (4 misses) | same, all ok |
| Before the fix (v2-all 27832a2b0, review runs) | every end card showed only "Back to the lesson", also with no `from` |
| `v2/tests/market.js` on the fix | 43 ok, FAILS 0 |
| Choices | Every pick, key and coin on every card was on screen and not covered (0 covered cards in 6 shops played). The miss card names the skill ("Count on, biggest first.") and has "How to do it". |

**Independent look:** a fresh reviewer (a sonnet subagent that did not write the fix) gave PASS with no MUST fixes (`mkt-endcard/indep-look.json`). It checked the diff, scope and every FROM use, found no other repeated `var` names, ran its own lesson-entry checks at both sizes, and looked at the end cards. Its SHOULD ("Tab did not reach Got it") is the robot pressing Tab while the card fades in: the stage kit focuses Got it 50 ms after it opens (`stage/game-kit.js` line 130), so Enter works.

## Not seen / still open (owner)
- "Play this shop again" (a won race) was never seen. The robot lost every race, even with 0 misses (Dovi reached 8.5 to 10.2 of 8 shops). The condition (`R.race.rival < RUN`) is unchanged. Race balance is a SHOULD in review 225a6e526: phone pace and bump cost.
- Review 225a6e526's other SHOULDs are untouched: words drawn over words on the home stretch, the door picture already showing Dovi there, phone pace, and the HUD cut off on phone.
- Some lessons have no entry in `LESSON_NAME` and fall back to "Remember the last lesson?" (behaviour from before).
- No person look and no Chromebook FPS. This was no mic work.
