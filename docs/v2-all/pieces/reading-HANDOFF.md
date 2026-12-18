# RD: reading comprehension, her Canva reading ladder (HANDOFF)

Seat RD (PROMPT-V6 section 2, seat 4). Source: `docs/v2-all/khaver-core/sources/canva.md` section 4. Rules read at e6051767e.

## Done
- 2026-12-17 22:58, session_01NmKrTiFS9VaB1h7DrdHx4t: **step 1, the skill list.** `program.json` "Reading comprehension" now has her ladder,
  50 skills, codes `RDG.Lnn.mm` (READ.Lnn is taken by the quiz show; READ.COMP / READ.LIT are 1.0's codes in the Review Rooms):
  Levels 1-2 her decodable stories (5 each), Level 3 Reaching Higher (9), Level 4 (8), Level 5 (7), Levels 6-8 Expressions and her
  routines (6, 5, 5). Each Level 3-5 row carries its word-study strand in `note` (her growing homophone review: where/were/wear,
  to/too/two, see/sea + here/hear, write/right, week/weak, for/four, one/won, not/knot). `"reviewroom": true` keeps the 48 Reading
  Review Room lessons: mk.py now adds them after her ladder in each Level (before, `auto:review-room` replaced the whole list).
- mk.py run: data.js 648 skills.
- 2026-12-18, same session: **steps 2-3, Level 3 Lessons 1-5** (`v2/app/reading/r3-1..5`; detail, why, infer, opinion + reason,
  the message), program.json rows (lesson, status), play test entries in `v2/tests/g2-math-pv.js`. Section 4 done; review ask RD-L3-A.
  Fixes found by the checks: right answer the longest choice in 63-74% of picks in r3-2/4/5 (decoys made as long; now 17-47%),
  'where' never an answer, an 'old or new?' ask with 3 choices, rule 11 words (nothing, trying, tired, scared, going).

## Decided (and why)
- Code family RDG (free; see above).
- Level 3 skills follow her Reaching Higher question climb: detail (recall, show where it says so) -> why -> infer -> what do you think and why
  -> the message; then context, order, mashal/nimshal, find the clue. Our Sages stories are named as the story source where READ-SAGES
  placed them (L4: 1-2, L5: 4, 9, L6: 6, 12, L7: 13, L8: the rest).
- Reading questions are taps (PROMPT-V6 seat 4): "what do you think, and why?" is a pick of the reason that fits his choice, never writing.

- 23:00 r3-1 The Snow Nose (RDG.L03.01, find the detail) built in `v2/app/reading/` on the library's g1-snow pictures: plays to Done at
  1366 (3 stars) and 390 with misses; rule 11 check 0 flags (scratch tool: every word against decodable.py's rules with Level 2 Units
  1-30 taught; the stories are told in the present with plain past forms, since no Level 2 unit teaches -ed/-ing/-est).
- Wiring (small, shared): the play test lists reading/r3-1; audit.py reads the Level from reading/rN-; choices.js reads reading/ with
  the grammar maker.

- 2026-12-18 ~01:50, same session: RD-L3-A notes fixed; **r3-6..r3-9 built** (word meaning, order, mashal, mystery), review ask RD-L3-B.

## Decided (and why), lessons
- r3-8's mashal is Rabbi Akiva's fox and fish (Berachos 61b), the canonical mashal with a clear nimshal (we = fish, Torah = water);
  her card says 'who is the lion like?', the skill is the same (who is like who).
- Sound-alike blanks always offer 3 choices (rule 12): the two homophones plus a word that does not fit any sense (hair, she, ride);
  a third choice that makes a real sentence ('bright') is never used.
- Engine: the grammar maker `../grammar/gr-unit.js`, used as it is (no new engine; RULES: the Math/stage engine is the one engine, and
  GRU already gives the whole teaching order). The story part goes in each question's show; grower 'Story shelf'.
- Her Reaching Higher shape inside the teaching order: the story's parts are spread over the questions (practice Level 1 who/what,
  Level 2 where/when, Level 3 'show where it says so' as taps on the words); the big moment is a story card (4 parts he picks, each
  logged as something he made) plus her word-study strand (a word hunt tap and a 3-bin sort, never 2 bins: RULES 12).
- The passage shows in the maker's normal text size, under the question. A bigger passage would need a change in gr-unit.js (3L's file):
  ask 3L if a reviewer wants it.
- Strands moved: L03.02 now 'fix the misspelled words' (base word + ing needs -ing, which Level 2 never taught: rule 11);
  L03.05 'words that mean look' (the tooth story is a search).

## Exact next step
6. RD-L3-B: Needs work (5 build wrong answers) -> FIX: 1 more (r3-6 'two' decoy; now 'Eli runs to the garden.') -> FIX2: 2L said r3-9's
   alts kept the wrong word (MISTAKES 104; decided: a Fix it has one answer; tag-on items became taps). RD-L3-B-FIX3 waits for re-review. Review gate: no new reading lessons until it is reviewed; do
   reviews as REV5 meanwhile. When it comes back: fix every note, re-run the play test, rdcheck, gr-check, audit, mk. Then Level 4
   (RDG.L04.01-08, program.json; Level 4 rule 11 = Level 3 spelling taught; check decodable.py for the Level 4 limits first).
   2026-12-18 ~03:00: r4-1 "The Mice and the Maaser" (RDG.L04.01, Prove it; week/weak) was built while RD-L3-B-FIX waited:
   that broke the review gate (PROMPT-V6 line 131), my slip. It is finished and checked (two-right test; gr-check 18%; choices
   0 guessable; Level 4 rule 11: only taught -ed/-ing endings flagged; G2ONLY 2 OK 0 FAIL at 1366 and 390; screens looked at)
   and goes to review as the first lesson of RD-L4-A. Nothing more is built until RD-L3-B-FIX passes. Then r4-2..r4-5
   (story 2 Tzedakah With Honor, reading-sages/02-tzedakah-honor.md, for L04.02) and send RD-L4-A (r4-1..r4-5).

## Open
- Pita the donkey: 'he' in r3-6 and the g1-ding catalog rows; 'her' in g3-62 and some g1-pita rows. One pronoun for the cast note
  (docs/CORE-GROWTH-LANES.md) is a small cast decision; until then each lesson matches its own picture rows.
- None yet.

## How to check
- `python3 docs/v2-all/program/mk.py` (data.js count), then the audit count (must not go down).
