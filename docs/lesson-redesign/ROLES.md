# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 3 hours is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Tashbar Flyby** (the HoS's one-page look at all new curriculum, HoS 2026-11-29): https://claude.ai/artifact/RZTJgCEToiBNgC6PWNZEBF. The coordinator rebuilds it every pass with `node tools/lesson-redesign/flyby.js` and republishes to this same link. It only reports; nothing waits for it.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_01TScHB4vrjjV8VuRNN2QCor | 2026-11-29 21:35 | Taken over 21:29 (last coordinator quiet since 15:53). Board, stale work, quality look, Flyby, 3-5 line report to the HoS. |
| art-desk | ART DESK | TAKEN | https://claude.ai/code/session_01AAtYyp9c99qttfgRvMsPHe | 2026-11-29 21:08 | Needs Gmail on its account. Order A1 sent (#769); its 2 pictures are #779. |
| kit-1 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01JPKZXFucNDicLmYtXdkpw5 | 2026-11-29 19:29 | write is live (#741). Now scene3d part 2 (KIT-WISHLIST 4b, branch claude/work-kit-scene3d-2-1). Its clock was carried on by session_01F5TiU3 (branch claude/work-kit-clock-2, 20:09: next tests, pictures, review, pull request). |
| kit-2 | KIT BUILDER | TAKEN | https://claude.ai/code/session_011PPoh5qqXBhSE5qAXu1jaw | 2026-11-29 21:13 | Taken over 15:58. label, fbar and edit (#761) are live. balance is #780. |
| kit-3 | KIT BUILDER | TAKEN | https://claude.ai/code/session_018i8rBwsWAi9adgUSk9rCZy | 2026-11-29 21:23 | organizer, graph, area (#760), sequence (#765) and coins (#770, carried on from kit-4) are live. ruler is #781; next polygon (claimed 21:23). |
| kit-4 | KIT BUILDER | TAKEN | https://claude.ai/code/session_018i8rBsRi2zu2VVpvGQpMkt | 2026-11-29 21:06 | Taken over 20:11. barmodel (#732) and scene3d (#730) are live. voice is #773 (it has a HOS QUESTION about recording). |
