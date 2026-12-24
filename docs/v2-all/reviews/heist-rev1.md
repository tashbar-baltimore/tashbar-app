# The Great Heist Mystery: independent review 1 (2026-12-24)

Reviewer: a fresh session that did not build the game. Played cold at 1366x768 (keys) and 390x844 (touch), on the local build
(`/games/heist/index.html`, `?st=1|2|3`, `&from=lesson`). Then re-solved every case in `bank.js`. No game file was changed.
Pictures (scale 1): `/tmp/claude-0/s/398088360481/scratchpad/rev/` (k0 title, s1a-s2e docks, m1-m4 market, p0-p5 pier, e0-e1 finale, ph0-ph8 phone).

## Verdict: FAIL (close)

Strong start: the title is a moving harbour, the first case is a clear worked example by Reb Ezra, the miss line is short and
specific, idle earns nothing, pause freezes everything and resumes in place, and the end card is warm. But three things stop it
being "clear on first use" and fair: on a phone the walk pad covers the answers on the pier; in Stage 1 the game draws a trail to
the right door, so half of every docks case is given away; and at 1366 the case card hides one of the three door / arch labels.
Stage 3 is also mostly a quiz card at the end of a short walk.

| Point | Score | Why |
|---|---|---|
| Clarity of first action | 4 | "Start the case", then Reb Ezra shows the move; "Your turn. Follow the clue to the door." is plain. |
| Controls (keys and touch) | 2 | Keys, numbers, Space, P all work. Phone: the walk pad sits on top of the pier answers and swallows the tap (MUST 1). |
| The reading is the move (not a quiz) | 3 | Docks and market: he walks to each thing and reads it, good. Pier: walk right, then a 4-button quiz card. |
| Feedback on a miss | 4 | One specific line ("A snail does not show where the lantern went."), How to do it, streak resets, no pay twice. The miss box covers the case text. |
| Three stages truly differ | 4 | Dusk docks / fog arches / storm pier really look and play differently. |
| Visuals / immersion | 3 | Lovely sky and cut-out characters; but every shop is the same cottage with a label, the pier is a flat slab, waves are white puffs, and the lit lighthouse is never shown at the finale. |
| Age-appropriateness and tone | 5 | Frum, warm, nobody steals (Berel took the lamp to be fixed); shul, sefer, Shabbos; nothing babyish. |
| Correctness of every answer | 3 | No marked answer is flatly wrong, but the teaching case (umbrella) has a defensible second answer and three lines are shaky (below). |
| Phone layout | 2 | Pad covers answers; the case card covers arch labels; key hints ("Space", "P") shown on a phone. |

## MUST-FIX

1. **Phone: the walk pad blocks the pier answers.** 390x844 touch, `?st=3`, walk to Reb Shimon, wait for the model. The pad
   (`#pad`, bottom-left) sits on answers 2 and 3; a tap on "Berel wanted to help" hits the ▶ button instead (Playwright:
   "`<button data-d="1,0">` from `#pad` intercepts pointer events"). The right answer can be untappable. Hide the pad while the
   reader (`R.open`) or the end / pause card is up, or lift the reader above it. Check the gold act button vs the pad too.
2. **Stage 1 gives the door away.** `?st=1`, any non-model case: walk to the right clue, press Space. `act()` calls
   `W.trail(a, clue, rightDoor)` and a dotted trail runs straight to the right door (pic s2d: trail to "Harbour office").
   The door step ("some clues make him think": saw -> tool shed, cold air -> ice house) is then just "follow the dots".
   Keep the trail for the worked case only; in his own cases, no trail (or a trail that stops at the clue).
3. **The case card hides a choice label at 1366.** Docks (pic s1a: "Fish stall" behind the card) and market (pic m4: the third
   "I think: ..." arch label is under the card; m1 the same in the model). He can only read two of three thoughts unless he walks
   past the card. Keep door / arch labels out of the card's box (clamp, or move the camera / card), at 1366 and 390.
4. **The teaching case (Stage 2 "umbrella") has a second defensible answer.** "A big wet umbrella leans on the fish stall."
   Clue: "Berel walked home in the rain, but he is dry." If Berel walked home with it, it would be at his home, not the fish stall;
   meanwhile "Moishy buys two fish for Shabbos" puts Moishy at the stall. A careful boy can pick Moishy. Rewrite, e.g. "Berel just
   came to the fish stall in the rain, but he is dry." This is the case that teaches the move, so it must be airtight.

## SHOULD

- Pier: waves never cost anything (holding → reached each witness in about 6 s with 3 splashes). Make the wait-then-dash a real
  skill (a splash sends him back to the last lantern), or the stage is walk + quiz.
- Finale: "The great lamp shines!" is said but the lighthouse and its beam are never on screen (pic e0, e1). Show the camera
  swinging to the lit tower and the ship before the end card: it is the payoff of the whole story.
- Shops: Glass shop, Bakery, Ice house, Tool shed are the same cottage. One sign prop or colour each (bread, ice blocks, saw)
  would let the picture carry the clue.
- Stage 2 "reason" step: the card says "Why do you think so?" but never shows what he (or Reb Ezra) chose. Add "You think: Berel's".
- HUD "Clues 9 of 10" after a perfect stage 3 run (9 of 9 right): the worked case's step is counted as a slot. Fill it, or count 9.
- Phone title shows "Act: Space · Break: P"; show tap words on touch.
- Miss box sits over the case card's question; move it below the HUD row or dim the card.
- Content lines to tighten (not wrong keys, but a strong reader can argue):
  - S3 "moishy": "It glowed a little when it bumped" as proof it was the lamp is odd (an unlit lamp does not glow); "He walked
    toward the glass shop" is also evidence. Try "A big brass lamp top stuck out of the blanket."
  - S2 "baker": miss line "The cart went out full." states a fact the text never gives.
  - S1 "glove": the thread is on a saw at the planks on the dock, yet the glove is "on the tool shed bench, next to the saw".
    Put the saw at the tool shed door, or say "A red thread leads to the tool shed."
  - BIG2 "Who is inside?": the pier note says Mendel works inside the shop; ask "Who brought the lamp here?".
  - S1 "parcel" found line "Wrong cart, wrong place!" is unclear for a weak reader.
  - S3 "log": "Berel cut the glass himself" is called wrong because "Mendel is the glass maker": the log does not say who cut it;
    fine as "not told", but the why should say "The log does not say Berel cut it."

## What worked (keep)

- Title: a living harbour before any question; the stage list is clear and locked in order.
- Worked case per stage, then his turn; two misses light the place to look.
- Idle 20 s: $0.00 stays $0.00. A step he missed does not pay on the retry. Pause: P freezes walking, Calm option, resumes in place.
- `&from=lesson` end card: "Back to the lesson" gold, "Play again"; 3 stars, badge, "9 of 9 right the first time". No page errors.
