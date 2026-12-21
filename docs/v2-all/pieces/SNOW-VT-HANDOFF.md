# SNOW-VT: Snowline keeps vowel teams together (HANDOFF)

Owner: session_01BjtXCTiyxvrgU41UG458XG, lock `claude/claim-snow-vt`, work branch `claude/epic-einstein-cmwofh` (based on claude/v2-all b4e3486d).
Asked: fix Snowline splitting vowel teams (WS3 blocker 3: "Snowline G3U27 does not drill keeping a vowel team together").

## Done (commits fe70e3e0, b0a3fc0f)
- `v2/app/games/snowline/mk-ws.js` TEAMSPLIT: G3U27 gets 10 "Where does it split?" gates, one per unit word (pea-nut / pe-anut / pean-ut ...;
  one wrong gate cuts through the vowel or r team, all three the same length). Reads cut to 5. ws-bank.js remade (G3U27: 32 items).
- `game.js`: split gates are at least half of his own gates (like spelling levels; a level where every item is that kind is no longer cut down);
  in a team-split level only a split slip offers "Learn it again"; the first gate waits until the slope intro is said in full (at most 10 s).
- `help.js`: the miss card, How to do it, Remember and the send-back key talk about the team ("ai is a team. Never cut through a team.";
  spoken: "raincoat splits rain, coat. The team stays together.").

## Checks run (on b0a3fc0f)
- `node v2/tests/snowline.js`: 38 ok, 0 fail. `node docs/v2-all/program/game-mistakes.js`: snowline 177 levels, 8685 items, clean.
- Lesson g3-words/ws27 played by the robot (G2ONLY=g3-words/ws27 node v2/tests/g2-math-pv.js) to Done: 1366 3 stars, 390 with misses 2 stars.
- Snowline G3U27 from the lesson hand-off (?lv=G3U27&from=lesson), script `playsnow.js` (scratch, not in the project):
  all right 1366: 20/20, 5 split gates, marked. Misses on purpose 390: marked, one "Learn it again". Random guessing: 16/38 (1366) and 14/40 (390),
  never marked ("Get 15 of 17"), the send-back card came up 4 and 7 times. No page errors, nothing wider than the screen.
- Voice at real speed (fake voice 380 ms a word, answers only after it stops), 1366 and 390: no line cut off (before the fix the slope intro was).

## Open
- Not merged into claude/v2-all (told not to merge), so there is no look link yet. NEXT: whoever merges brings `claude/epic-einstein-cmwofh`
  (b0a3fc0f) into claude/v2-all; the v2-board rebuild then serves it at the board link, path /games/snowline/index.html?lv=G3U27.
- No fresh review of G3U27 yet (needed before RULES KEPT); a person should look at the gates on a real Chromebook.
