# Z-GRAM-S1 HANDOFF: the scene rule (S1) for every grammar and reading lesson, fixed once in the maker

Seat Z-GRAM-S1 · session_01Ngf5sZ1i7EPG3LkyboDv6S · branch `claude/z-gram-s1-scene` (from `claude/tender-heisenberg-0re9hf`) · board: STATUS.md section Z.
No pull request, no RULES KEPT / APPROVED line, no publish: nothing goes live without Meir's approval.

## Done
- `v2/app/grammar/gr-unit.js` (the one maker of all 215 grammar and 26 reading lessons):
  - **Scene:** `PV.run({ scene })` with the lesson's own story picture (`C.hook.pic`, already in art/CATALOG.md); a unit can name its own with `C.scene = { pic, alt }`; `C.scene = false` turns it off. Off on the Done screen.
  - **Grows:** two rows of 12 along the bottom of the picture, one piece per first-try right answer: a blank index card (`ws6-cut-card`) in grammar, a book (`ws1-piece-reads`) in reading. Catalog art only.
  - **Acts on the scene:** every choice question that has a sentence (`it.show`) is played on a board in the picture (lower part, faces stay clear): the sentence with an empty place (the ___ blank, right after the last word for end marks, or a tag under the sentence), and he moves the right piece from the tray into it; when every choice is a word of the sentence (once), he taps that word in the sentence itself. Pieces come in a new order each time. Same content, answers and order; a choice question with no sentence stays as it was. Marked `act: true`, `drawn: 1`, with `auto(wrong)` for the robot.
  - Big moment: with the scene on, the note is shown without its second picture.
- Result: `node docs/v2-all/program/mistakes.js grammar reading`: S1 241 → 2; no new finding of any kind in any lesson (before/after compared lesson by lesson). `mistakes-baseline.json`: 239 entries lowered, 192 lessons off the list.
- Looked at g3-5 and g2-1 played by the robot at 1366 and 390 (0 fails): scene beside the task (wide) / above it (phone), the board readable, cards growing.

## Exact next step
1. Robot play all 241 at both sizes (G2ONLY list of grammar/* and reading/* pages, 6 parts in parallel); fix any fail in the maker.
2. Done: g3-22 (plural choices now go into a sentence blank: "Abba baked two ___ of challah.", the "how do you make it plural" choices go under the word) and r3-4 (the opinion or question is on a card in the scene; he puts the reason under it). S1 = 0 on all 241.
3. Done: choices of every choice question are shuffled each time in the maker (`mix` in gr-unit.js; `it.keep` keeps the order): M3c 40 → 0. g3-70 M7c fixed (decoy sentences as long as the right one, still with no preposition); g3-19 M7c fixed (YD choices). Then the last 8 M7c fixed lesson by lesson (a wrong choice as long as the right one, still wrong): g2-9, g3-44, g4-30, g5-12, g6-5, r3-1, r3-7, r3-8. Grammar and reading: 0 findings; none left on the baseline.
4. Better still (after the gate is green): put the word-tile builds (wbuild) and the tap-the-words items on the board in the scene too.

## Decisions (and why)
- The scene is each lesson's own story picture, not one new picture per unit: it is real catalog art already chosen for the lesson's story, and it needs no art order before Monday. A unit that wants a different one sets `C.scene`.
- Only choice questions with a sentence become acts: there the choice really is putting a piece into the sentence. A choice between whole sentences with nothing to put them into stays a row of choices (not dressed up to pass the gate).

## How to run the checks
- Rules: `node docs/v2-all/program/mistakes.js grammar reading` (3 s); gate: `node v2/tests/mistakes.js`.
- Robot: scratch runner `const {chromium}=require('playwright'); ... require('v2/tests/g2-math-pv.js')(browser)` with `G2ONLY=grammar/g3-5,...` and `G2SHOTS=<dir>` for pictures.

## Open problems
- `node v2/tests/mistakes.js` also reports words not taught yet (decodable.py) in Level 2 units: not touched by this change.
