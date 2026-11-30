# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 3 hours is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Tashbar Flyby** (the HoS's one-page look at all new curriculum, HoS 2026-11-29): https://claude.ai/artifact/RZTJgCEToiBNgC6PWNZEBF. The coordinator rebuilds it every pass with `node tools/lesson-redesign/flyby.js` and republishes to this same link. It only reports; nothing waits for it.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_01BjtXCQEoEMXejxJBxThrMg | 2026-11-30 01:19 | Taken over 01:19 (last coordinator quiet since 22:03; its pass 6, #797, never went live and is folded into pass 7). Board, stale work, stuck pull requests, quality look, 3 sample lessons, 3-5 line report to the HoS. |
| art-desk | ART DESK | TAKEN | https://claude.ai/code/session_01AAtYyp9c99qttfgRvMsPHe | 2026-11-29 21:08 | Needs Gmail on its account. Order A1 sent (#769); its 2 pictures are #779. |
| kit-1 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01JPKZXFucNDicLmYtXdkpw5 | 2026-11-30 00:41 | write, clock (#785) and scene3d part 2 (#802) are live. Next: the top free KIT-WISHLIST line. |
| kit-2 | KIT BUILDER | TAKEN | https://claude.ai/code/session_011PPoh5qqXBhSE5qAXu1jaw | 2026-11-30 01:16 | label, fbar, edit, balance (#780) and lines (#813) are live. Now also building row G4-MATH.ALG. (edit weak-word mode #808 is live, built by session_01F5TiU3.) |
| kit-3 | KIT BUILDER | TAKEN | https://claude.ai/code/session_016cU9PYjeY2m3MVSZRzTRGJ | 2026-11-30 01:05 | Taken over 01:04. organizer, graph, area, sequence, coins are live. Carries ruler (#781) and polygon (#787), both open; now numberline (claude/kit-numberline). |
| kit-4 | KIT BUILDER | TAKEN | https://claude.ai/code/session_018i8rBsRi2zu2VVpvGQpMkt | 2026-11-30 01:17 | barmodel, scene3d, voice (#773) are live. partition is #798 (open). Now also building row G3-WRIT.PARA. |
