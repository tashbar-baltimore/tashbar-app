# RD: reading comprehension, her Canva reading ladder (HANDOFF)

Seat RD (PROMPT-V6 section 2, seat 4). Source: `docs/v2-all/khaver-core/sources/canva.md` section 4. Rules read at e6051767e.

## Done
- 2026-12-17 23:05, session_01NmKrTiFS9VaB1h7DrdHx4t: **step 1, the skill list.** `program.json` "Reading comprehension" now has her ladder,
  50 skills, codes `RDG.Lnn.mm` (READ.Lnn is taken by the quiz show; READ.COMP / READ.LIT are 1.0's codes in the Review Rooms):
  Levels 1-2 her decodable stories (5 each), Level 3 Reaching Higher (9), Level 4 (8), Level 5 (7), Levels 6-8 Expressions and her
  routines (6, 5, 5). Each Level 3-5 row carries its word-study strand in `note` (her growing homophone review: where/were/wear,
  to/too/two, see/sea + here/hear, write/right, week/weak, for/four, one/won, not/knot). `"reviewroom": true` keeps the 48 Reading
  Review Room lessons: mk.py now adds them after her ladder in each Level (before, `auto:review-room` replaced the whole list).
- mk.py run: data.js 648 skills.

## Decided (and why)
- Code family RDG (free; see above).
- Level 3 skills follow her Reaching Higher question climb: detail (recall, show where it says so) -> why -> infer -> what do you think and why
  -> the message; then context, order, mashal/nimshal, find the clue. Our Sages stories are named as the story source where READ-SAGES
  placed them (L4: 1-2, L5: 4, 9, L6: 6, 12, L7: 13, L8: the rest).
- Reading questions are taps (PROMPT-V6 seat 4): "what do you think, and why?" is a pick of the reason that fits his choice, never writing.

## Exact next step
3. Build the first 5 Level 3 lessons (RDG.L03.01-05) with the lesson stage, in `v2/app/reading/` (new files only). First read how a
   grammar page is wired (`v2/app/grammar/g3-56.html`, `gr-unit.js`) and decide: reuse GRU with the story chunk in each item's `show`,
   or a thin `rd-unit.js`. Rule 11: every word he reads is taught by Level 3 (Level 2 spelling Units 1-30 + heart words): run
   `python3 docs/v2-all/program/decodable.py` on the story text.

## Open
- None yet.

## How to check
- `python3 docs/v2-all/program/mk.py` (data.js count), then the audit count (must not go down).
