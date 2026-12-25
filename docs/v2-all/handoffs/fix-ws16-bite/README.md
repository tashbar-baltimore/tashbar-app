# FIX-WS16-BITE (3CC session_01F5TiTzfjSzVZdqsPzEGgCU, lock claude/claim-fix-ws16-bite at fb7df0609)

Run 8 (51759794818, candidate fb7df0609): all 3 kit parts fail `2.0: v2/app/g2-words/ws16.js has the word "bite" where a boy could see it` (tests/lib/v2check.js). Cause: my own FIX-WS2-0A-2 (e5bb0891f) gnat line "A ___ is a bug that flies and bites." and clue "a bug that flies and bites".

Fix (2 lines, ws16.js only): "A ___ is a bug that flies." / clue "a bug that flies". ("tiny" and "small" are not taught yet in Unit 16; decodable.py flags them.)
The patch applies clean to candidate fb7df0609 and to this branch.

Checks on fb7df0609 + patch: v2check 0 fails ("no bite"); decodable.py Level 2 Unit 16: 0 words he reads not taught; mistakes.js "Words not taught yet: none in Word Study Level 2"; robot G2ONLY=g2-words/ws16: Done at 1366 (3 stars) and 390 with misses (2 stars), FAILS 0. The test is unchanged.

Needs a fresh reviewer (REV-FIX-WS16-BITE), not 3CC.

## r2 (run 8 shard 6): also the Snowline bank
Run 8 shard 6 'Snowline: ws-bank.js was not current with the Word Study units'. Cause: my FIX-WS2-0A-2 sentences (ws3, ws6, ws8, ws16) went into the candidate without the Snowline bank being rebuilt (my miss). `FIX-WS16-BITE-2.patch` = the ws16 lines + `v2/app/games/snowline/ws-bank.js` remade with `node v2/app/games/snowline/mk-ws.js` on fb7df0609; it applies clean to fb7df0609. The bank differs from the candidate's in exactly 4 items (WS3, WS6, WS8, WS16 'fit' sentences), all from those lessons. On fb7df0609 + this patch, `node v2/tests/snowline.js` prints no FAIL (bank current; 1366 steering also passed here, but that line needs c339a9798 on slow runners). Use this patch instead of FIX-WS16-BITE.patch.
