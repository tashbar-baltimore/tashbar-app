# The Shining Shul: handoff to a new chat

Start a new Claude Code session on this repository, branch `claude/exciting-gauss-dqis4a`, and say: **"Read docs/games/shining-shul-HANDOFF.md and continue."**

## Where things stand (2026-12-01)
- The HoS asked for a separate game teaching "what to do when, how to do it" in davening and "how to conduct himself in a shul", with suspense and happy vibes: "davening accomplishes something, davening is something to look forward to."
- **Design on paper done:** `docs/games/shining-shul-design.md` (the skill ladder, three ideas scored, one minute of play, the twelve points, five worlds = one morning of Shacharis, red team). Register row #3 in `docs/games/GAMES-REGISTER.md`.
- **Waiting on the HoS:** the questions in section j (minhagim, showing happy news after davening, ages, the chazzan's recordings).

## Done (2026-12-02)
- HoS answers: **the regular minhag**; order the pictures; recordings from Rabbi Khaver, not overwhelming; "just get this right" (happy news and Grades 2-5 as suggested).
- The action list: `docs/games/shining-shul-minhagim.md` (32 actions, checked by a fresh reviewer, its fixes applied; nine doubts listed for a rebbe).
- Picture order SS-1 (20 pictures) emailed to the HoS's image account with the Zoomers' and Zeidy Shlomo's pictures attached: `docs/games/shining-shul-picture-orders.md`.
- Recordings: World 1 only (six Birchos Hashachar brachos as the chazzan, file `shul-w1-rabbi`), emailed to Rabbi Khaver (subject "The Shining Shul: 6 short recordings for World 1"). Later worlds get short lists like it.

## Next (round 1: slice 1)
1. Send the nine rebbe doubts (minhagim file, end) to the HoS to pass to a rebbe, or ask whom to send them to.
2. Build World 1 (Coming in, Birchos Hashachar: rows 1-5) end to end, as Game Builder prompt Part 3 says: the shul scene, the moment ring, the action buttons, How to do it, saving, evidence rows (`DAV.SHUL.*`), the end screen; test `tests/lib/shiningshul.js`; look at 1366x768 and 390x844; a look link. Use the closest pictures from `art/` until order SS-1 arrives.
