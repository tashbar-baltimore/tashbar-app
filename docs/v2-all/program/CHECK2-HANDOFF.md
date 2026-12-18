# CHECK2 (PROMPT-V6 2b): the two-right check — HANDOFF

## 2026-12-18, session_01WBvMX3XMUyay7ycvD1dbVJ (also REV4, BLEND)

Done:
- `docs/v2-all/program/tworight.js`: reads every grammar, reading and Word Study lesson's data (as choices.js does) and lists each build that the tiles can make in another right order (B1 two actions swapped, B2 a list in another order, B3 two names or things swapped, B4 a time word moved, B5 the when/if/after/because part moved, B8 an extra tile as right as a word), sort cards and word-list "tap every <part of speech>" cards that are also another bin's part of speech (word list in the file). W7 (a shorter sentence from the first part) is only a warning: most such builds ask him to join two parts.
- Recall checked on old versions: it finds by itself REV4's three build findings in g3-63/g3-65 and the cold/white sort cards in g3-61.
- `v2/tests/tworight.js` runs it in the kit against `tworight-baseline.json` (may only go down; a new lesson must have 0).
- A lesson answers an item with: the other order in `alt` (or `alt2`, which gr-unit.js now merges too), `notRight: {'sentence': 'why not'}`, or `oneOrder: {'sentence': 'why'}` (order fixed by meaning, e.g. time order).
- Fixed (seats quiet): Level 2 grammar (60 alts, 2 judged not right) and Level 4 (33 alts, 1 time order); g3-63's time lists marked oneOrder. Each changed lesson played at 1366 and 390 (G2ONLY, 0 FAIL).
- Numbers: 300 lessons, 2,182 builds, 399 sorts; found 227; 71 left, all in active seats (Level 3: 3L/3L2; Level 5: 3L3/3L4; Level 6). The full list: `docs/v2-all/TWORIGHT.md`.

Decided and why:
- The check proposes; the builder decides (alt or notRight or oneOrder). A rule that misreads is fixed in the check, never by adding a wrong sentence to alt (that would accept a wrong answer).
- Rules skip: I/me moved off last ("Zeidy and I"), a shared object ("washed and dried the cups"), be + adjective ("were cold and scared"), a pronoun that would come before what it means ("sold them and baked buns"), two-word names, a time word that is the subject, a when-part after a "he" that means its name.
- Math is not read: each math seat's own key checker works every answer from the screen.

Next (exact): when a seat goes quiet, fix its listed items the same way (script idea: the alt2 adder in this HANDOFF's commit message history; or by hand); keep the baseline going down; reviewers stop counting what it catches. Open idea: blank picks ("Which word fits?") with SAME-group words.

How to check: `node docs/v2-all/program/tworight.js <pages> -v` (add -w for warnings); `node v2/tests/tworight.js`.
