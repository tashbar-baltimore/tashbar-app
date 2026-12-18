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
7. (session_01T4M7XmK4XtwSBwhjW8TZ35, 2026-12-18 06:00-06:40 UTC) RD-L3-B passed (REV3, FIX3). **Level 4 Lessons 2-5 built**
8. (session_01T4M7XmK4XtwSBwhjW8TZ35, 2026-12-18 07:20-07:35 UTC) RD-L4-A reviewed by 3L4 (rd-l4-a-3l4.json: one wrong item in r4-3 big step 3, two notes; all fixed). audit.py now reads a review whose "scores" are plain numbers per lesson (r4-1..5 meet every rule; 472 of 488). **Level 4 Lessons 6-8 built** (r4-6 bees steps, r4-7 Chofetz Chaim card, r4-8 sum it up); RD-L4-B waits for review. **Next: Levels 1-2 from reading-L1-plan.md and reading-L2-plan.md (while RD-L4-B waits, the review gate allows fixing notes, reviewing, or pictures; plans and texts checked by check-read are not new lessons), then Level 5.** Waits on: RD-L4-B review. Kodesh: r4-7 needs a rebbe's look after it is live. Picture order RD-1 (`docs/art-orders/RD-READING-L1-L2.md`, 7 opening pictures for Levels 1-2) is written, not sent: waits on the image account address.
   (r4-2 reason, Tzedakah With Honor; r4-3 figurative phrases, Yehuda's Siyum; r4-4 infer, The Late Bus, for/four/fur; r4-5 message,
   The Wallet on the Bench, said-words). r4-1 fixed: the Reuven build tile kept small (MISTAKES 101, now `low: false`); its teach texts
   moved to `ix()` (place found from the phrase). **RD-L4-A (r4-1..5) waits for review**: the review gate is on, no new reading
   lessons until it comes back. When it does: fix every point, re-run the play test (G2ONLY), tworight, gr-check, audit, mk.
   Then Level 4 Lessons 6-8 (RDG.L04.06 nonfiction steps, the bees; L04.07 biography card; L04.08 sum it up), RD-L4-B.
   Then Levels 1-2 (her decodable stories; rule 11: Level 1 = her Grade 1 book patterns only, Level 2 = the unit's taught patterns:
   run `decodable.py` rules on every word), then Level 5.
   Waits on: RD-L4-A review (3L4, session_01GJ5WbBg4i9byRvmwJBt8da, claimed 06:34 UTC). Before the ask, a fresh helper ran the
   two-right test on every question: 8 notes, all fixed, re-played 10 OK.
   While it waits: Level 1 stories drafted and checked (`docs/v2-all/pieces/reading-L1-plan.md`, rule 11 at Word Study Level 1: 0 flags).
   Also: Level 2 stories (`reading-L2-plan.md`, rule 11 by her Level 2 units: 6, 12, 20, 24, 30; 0 flags) and the RD-L4-B plan (`reading-L4-B-plan.md`).

## Decided (and why), Level 4
- Teach texts have no quote marks and no colons: the stage's word split (PV.WTOK) drops them, so "That was a piece of cake!" he says
  showed as That was a piece of cake! he says. Every teach step finds its words with `ix(text, phrase)` (it throws if the phrase is
  missing), never hand-counted places.
- Who's right? in Level 4: right faces rotate over the Glen Avenue Crew plus Chaim, Naftali, Dovid; the story's own boy is never a
  Who's right? person in his story; Avi is not used (he was wrong 6 times, never right: MISTAKES 99).
- Said-words: each blank pinned by a mark or a scene (?, Shh and a sleeping baby, Fire!); 'cried' never in the sort (it can mean
  called out), 'murmured' never next to a quiet 'yes'.
- Level 4 stories: 1-2 from her Our Sages (as decided), 3-5 our own, with the Levels 4-5 cast and their library pictures.

## For the engine's owner (3L, gr-unit.js; not changed here)
- A teach line can wrap before its last mark: at 390 "He sits next to Binyamin ." put the period alone on the next line (the word spans
  are inline-blocks, so the browser may break between a word and its mark). Worked around in r4-4 by a shorter line.

## Open
- Pita the donkey: 'he' in r3-6 and the g1-ding catalog rows; 'her' in g3-62 and some g1-pita rows. One pronoun for the cast note
  (docs/CORE-GROWTH-LANES.md) is a small cast decision; until then each lesson matches its own picture rows.
- None yet.

## How to check
- `python3 docs/v2-all/program/mk.py` (data.js count), then the audit count (must not go down).

## 2026-12-18 14:31 UTC (session_01T4M7XmBPAWixA958vhZtTx took RD over; quiet since 07:35)
- Doing RD-L4-B's notes (reviews/rd-l4-b-rev.json) only. Levels 1-2 (the next step above) stay open.
- DONE (14:33 UTC): RD-L4-B notes. r4-6: L1 decoy "He eats the cereal." (was "He washes the bowl.", which can also come before); mixed decoy "told" (was "shouted"); two check items are new now (no step words: what happens second; First/Next/Last with the cup), not copies of practice. r4-7: hook "A great tzaddik whose family had a little store."; big sort bins "true" / "not true" (true facts not on the card were in "on his card"); three check items new (which card line tells where he died; which one is a biography; who came to his yeshiva). r4-8: check key-or-detail item now "They gave it all to the Gold family." (a line the best summary keeps; "Neighbors came" was left out of it); the cocoa why shows CH[3] and CH[4].
- Checks: tworight 0; G2ONLY r4-6,7,8 Done at 1366 and 390 with misses, 0 FAIL; gr-check right longest 15%, 26%, 22%; audit 488 of 512 meet every rule.
- RD-L4-B passed before these notes, so no re-review is asked. Next for RD (open): Levels 1-2 from the plans, as written above.

## 2026-12-18 (session_01T4M7XmBPAWixA958vhZtTx, Level 1)
- DONE: r1-1 "The Red Hat" (RDG.L01.01, who and what), from reading-L1-plan.md. Story told in 5 parts; big moment = the hat card plus an ai strand (tap rain/pail/waits, sort ai / a-e / a); oops = Dovid swaps who.
- Checks: G2ONLY reading/r1-1 FAILS 0 (1366 and 390, misses); gr-check right longest 1 of 32; rd1check (scratchpad, check-read ok(w,16.5) + Level 1 heart words) 238 texts, only "about" in a spoken teach title. Looked at 1366 and 390: 0 console errors.
- Kept out by hand at Level 1: gives, two-beat words, er/ir/ur, soft c/g, old/ind, wr-, -ed/-ing, "story" and "today" on screen (questions are spoken, so "story" may stay there).
- DONE: r1-2 Ten Men (where/when; on screen "the spot and the time", since "where" is not taught at Level 1; Shacharis/now/then added as times). G2ONLY 0 FAIL, gr-check 21% right longest, rd1check 0 (OKW=shacharis,minyan,mitzvah).
- DONE: r1-3 The Nest (bank words; three eggs to match kabc-pic-nest; hook dove-sitting-on-its-nest; "bird", "her", "word" kept off the screen). KODESH: rebbe look after live. G2ONLY 0 FAIL, gr-check 27%, rd1check 0 (OKW=mitzvah).
- Play test: r1-N must be on LESSONS in v2/tests/g2-math-pv.js, or G2ONLY plays nothing and prints FAILS 0 (MISTAKES-worthy). r1-1..3 added; all reach Done at 1366 and 390 with misses; audit: every rule but the review.
- NEXT (exact): r1-4 Gam Zu (first/next/last; kabc-pic-gift), r1-5 bikur cholim (Eli sick in bed, Shmuli and Dov bring a book and a snack; g1-reads-p5). Copy r1-1.html, set program.json "lesson", mk.py, same checks, then ask RD-L1-A on LANES.
