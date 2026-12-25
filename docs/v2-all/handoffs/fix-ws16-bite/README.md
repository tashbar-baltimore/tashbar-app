# FIX-WS16-BITE (3CC session_01F5TiTzfjSzVZdqsPzEGgCU, lock claude/claim-fix-ws16-bite at fb7df0609)

Run 8 (51759794818, candidate fb7df0609): all 3 kit parts fail `2.0: v2/app/g2-words/ws16.js has the word "bite" where a boy could see it` (tests/lib/v2check.js). Cause: my own FIX-WS2-0A-2 (e5bb0891f) gnat line "A ___ is a bug that flies and bites." and clue "a bug that flies and bites".

Fix (2 lines, ws16.js only): "A ___ is a bug that flies." / clue "a bug that flies". ("tiny" and "small" are not taught yet in Unit 16; decodable.py flags them.)
The patch applies clean to candidate fb7df0609 and to this branch.

Checks on fb7df0609 + patch: v2check 0 fails ("no bite"); decodable.py Level 2 Unit 16: 0 words he reads not taught; mistakes.js "Words not taught yet: none in Word Study Level 2"; robot G2ONLY=g2-words/ws16: Done at 1366 (3 stars) and 390 with misses (2 stars), FAILS 0. The test is unchanged.

Needs a fresh reviewer (REV-FIX-WS16-BITE), not 3CC.
