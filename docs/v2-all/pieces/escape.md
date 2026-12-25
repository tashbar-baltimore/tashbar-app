# The Escape Lab (ADV-ESCAPE)

- Piece: The Escape Lab, adventure #14 of Meir's 20 (docs/v2-all/GAMES-2-REBUILD.md).
- What the HoS asked, in his words: "The Escape Lab: decode messages, grammar, reading, logic solve physical puzzles and rooms".
- Skill: Grade 4 mechanics, the skills of grammar/g4-36 (commas: opener, a name you talk to, a list; MECH.L04.02), grammar/g4-11 (apostrophes for owners, one, many, irregular, and plain plurals; MECH.L04.01) and grammar/g4-38 (capitals in titles; MECH.L04.04).
- Code: v2/app/games/escape/ (index.html, game.js, bank.js, escape.css, HANDOFF.md); test v2/tests/escape.js; src/V2Money.js (game id 'escape').
- Open it: /all/ → /games/escape/ (?r=comma, ?r=apos, ?r=title pick a room; ?skipopen=1 skips the opening).
- Status: built, owner-tested, ready for a fresh cold play (REV-ADV-ESCAPE, by a seat that did not build it). Not wired into HALF.map (COORD's call: g4-36, g4-11, g4-38 game halves).
- Checks: node v2/tests/escape.js, 7 ok, 0 fails (see HANDOFF.md for the full proof).
