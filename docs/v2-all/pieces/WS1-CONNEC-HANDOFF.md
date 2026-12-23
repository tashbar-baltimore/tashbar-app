# WS1-CONNEC handoff (session_01CJTs1fjDA4DPEqJgaU7aDy, branch claude/charming-meitner-a2anzp, merged into claude/v2-all)

## Done
- **Game halves for Grade 1 `g1-words/parts` (G1-R22) and `g1-words/ends` (G1-R23)**: Snowline levels G1R22 and G1R23, made by
  `v2/app/games/snowline/mk-ws.js` from the lessons' own lists in `k-read/kr-unit.js` (PARTS, ONE, ENDS, ED). G1R22: where does the long
  word split (wrong cuts never two readable parts: no muff-in, butt-on, eggs-hell), clap it: which word has 1 part / 2 parts, read the long
  word he hears. G1R23: read the word he hears among its family (jump, jumped, jumping), which ending fits (Now I am _. Yesterday I _. I see two _. I have one _.).
  `half.js` maps both; `bank.js` opens ?lv=G1R22; `help.js` uses the lesson's words (parts, clap) and only the endings taught.
  `v2/tests/snowline.js` checks the reading levels' code, kinds and place.
- Lessons: warm-ups added (parts: clap the parts; ends: build a two-part word, G1-R22); long words fit their scene bins (krg1w in kr-unit.js).
- Reviews: game `docs/v2-all/reviews/ws1-connec-g1r-rev1.json` (fixed); lessons `docs/v2-gallery/reviews/g1-words-parts-ends-rev1.json`
  (parts Fail, fixed) and `g1-words-parts-rev2.json` (parts Pass, ends Pass). Both lessons meet every rule; robot Done at 1366 and 390.
- **WS1-VERIFY**: g1-words ws2 ws5 ws5b ws6-ws10 ws8b ws8c ws9b ws13 ws14: robot Done at both sizes, 0 fails, every rule met.
- **WS678-VERIFY**: all 42 g6/g7/g8-words: robot Done at both sizes (run one lesson at a time; a 42-lesson run in one process timed out
  waiting for [data-st="-1"], not reproduced per lesson), 0 fails. 25 meet every rule; g7 ws10-14 and g8 ws1-12 lacked a lesson review in
  docs/v2-gallery/reviews (WS6's samples are in docs/v2-all/reviews, which audit.py does not read): fresh review `ws-g78-verify-rev1.json` running.

- WS678 review: handed to WS78-REV (it claimed that review 09:56 first; my agent stopped).
- **RD5-BUILD** (RDG.L05.04-07, claimed 13:20 UTC, RD-BUILD-78 quiet since 03:32): built `v2/app/reading/r5-4..r5-7` in RD-BUILD-5A's
  r5-1..3 shape (gr-unit.js, short: true), each with a Word Tower floor R5-4..R5-7 (word-tower/bank.js) and a half.js MAP line;
  program.json rows filled; pages added to v2/tests/g2-math-pv.js LESSONS. r5-4 compare two stories (The Tenth Man vs The Last Challah,
  core-c45-p-bakery); r5-5 nonfiction steps and compare (how bees and wasps build, core-c45-p-bees); r5-6 summarize in 5 steps
  Somebody/Wanted/But/So/Then (The Wind Alarm, core-c45-p-gadget); r5-7 the message (The Stone Arrow, core-c45-b2-ch6-wide).
  mistakes.js 0 found each; robot Done at 1366 and 390 with misses, 0 fails; audit: every rule met but the independent review.
  Looked: hook, teach, practice, Who's right at 1366; the whole check at 390; the 5-bin sort at 390 (tall, it scrolls; readable).
  Fresh review running -> docs/v2-gallery/reviews/rd5-build-r5-4-7-rev1.json.

- RD5-BUILD review: rev1 failed r5-4 and r5-6 (two-right taps/decoys, names); fixed; `rd5-build-r5-4-7-rev2.json` all 4 Pass.
  Replayed both sizes 0 fails; audit: r5-4..r5-7 meet every rule -> VERIFY (look).
- **MK-FIX g0-math/say10** (claimed 14:15): both must-fixes were already in the code; fresh `l-k1-say10-rev2.json` Pass (words 4,
  was 1); replayed; meets every rule -> VERIFY (look).
- **RD5-FIX r5-1..r5-3** (claimed 14:35; RD-BUILD-5A quiet since 04:59): all text must-fixes of rd-build-5a-r5.json applied (one-right
  tap keys, plain asks, sort pair, Gemara borrowed with permission, 8-word asks); grower slots 18 on r5-1..r5-7 (the bar could not
  fill). Replayed 0 fails. The "feel" musts that need new visuals are not built: picture order `docs/art-orders/RD5.md` (not emailed:
  this seat has no image-account address). Fresh re-review running -> rd-build-5a-r5-rev2.json.

- RD5-FIX result: rev2 then rev3 reviews; r5-2 and r5-3 Pass and meet every rule (VERIFY look). **r5-1: waiting for art** — no wrong
  answers left (rev3), only pictures 2: the mashal (orchard, two guards, king) is never shown. Order in docs/art-orders/RD5.md (2 pictures)
  needs to be emailed to the image account by someone who has its address; when they arrive, add them to art/ + catalog, show them
  in r5-1 (scene and the Match-each-part screens), replay, and ask a fresh review of pictures/feel.

- **RD12-FIX** (claimed 15:45; RD-BUILD-2A quiet since 05:36): r1-4 rule 12 (first/last as 3-choice picks) -> meets every rule;
  r1-3 bank holds every keyed word -> rd12-fix-rev1 Pass, meets every rule; r2-3 quote marks -> Pass, meets every rule;
  r2-5 quote marks + floor marks -> meets every rule; r2-2 quote marks, teach 2 highlights [9,10]/[1..6], floor marks, R2-2 item 5.
  Shared engine fix (small, additive): gr-unit.js `split` keeps an opening quote on the first word (`lead`), pv.js draws `it.lead`
  before inline tap words (grammar/g5-5 replayed as a smoke test, 0 fails). Narrow re-review of r2-2/r2-5 running -> rd12-fix-rev2.json.

## Next step
STALE-RD5 DONE: reading r3-1 r3-2 r3-3 r5-2 r8-5 replayed (Done at 1366 and 390, 0 fails), all rules met, recorded. 2026-12-23 02:30 UTC: r4-8 DONE to VERIFY (look): RD34-15..17 placed; the phone 'stall' was the lesson robot's auto tap landing before a drawn check item was on screen (load only), so v2/tests/g2-math-pv.js now re-taps up to 5 times (a real stall still fails); fresh review ws1-r34-r48-rev1 Pass. STALE-RDT DONE: 18 Review Room pages (reading/t00NN) replayed at both sizes, 0 fails, all rules met. r3-4 DONE to VERIFY (look): The Red Hat check story has 12 sentences and 11 one-answer questions (each set 5-6 on the new story); four fresh reviews (ws1-r34-r48-rev1, ws1-r34-rev2..4), the last with no score below 3 and its one two-right item keyed as proposed; robot Done at both sizes, MISTAKES 0, all rules met. Ledger: FIX 0; every required lesson waits only on a person's look. Open for the rd-unit owner: the 'Look again' line runs question and answer together. Next: claim the next stalled task (check activity first). STALE-CHECKS done 2026-12-23: grammar/g5-38, g5-43, g2-words ws11 ws13 ws14 ws18 ws29, g4-words/ws20, g3-words ws3 ws5, g2-math/add2, g5-words ws5 ws14 replayed (Done at 1366 and 390, 0 fails) and meet every rule; recorded in play.json. RD12-FIX done (r1-3, r1-4, r2-2, r2-3, r2-5 meet every rule). RD-VERIFY done: 51 Review Room pages replayed (one page per process, xargs -P3) and audited, all meet every rule. Next: claim the next stalled task (check activity first).

## Left for a person
The look at 1366 and phone size on all of the above (VERIFY (look)).
