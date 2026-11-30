# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 90 minutes (master prompt 4.3) is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Samples for the HoS** (version 4.3, HoS 2026-11-30): every pass the coordinator plays 3 newly live lessons as a made-up boy and puts their screens, with a few plain lines, in docs/samples/<date>/ in its pull request. Nothing waits for them.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_01A28b32R7TvgSnuWDfUuEWw | 2026-11-30 10:15 | Taken over 09:17 (session_01BjtXCQ quiet since 07:35); it handed row G4-WRIT.PARA to session_01A6aeyh at 09:12. Pass 9: board, stale work, stuck pull requests (#862 fixed), 3 sample lessons (docs/samples/2026-11-30c/), 3-5 line report to the HoS. |
| art-desk | ART DESK | TAKEN | https://claude.ai/code/session_01AAtYyp9c99qttfgRvMsPHe | 2026-11-29 21:08 | Needs Gmail on its account. Version 4.3 makes pictures required: expect many more orders in docs/art-orders/QUEUE.md. |
| kit-1 | KIT BUILDER | OPEN | https://claude.ai/code/session_01JPKZXFucNDicLmYtXdkpw5 | 2026-11-30 04:07 | STALE (quiet since 04:07): nothing of its own is open (scene3d see inside #835 is live). Carry on with the top free KIT-WISHLIST line: write math mode (24), share (25), longdiv (26). |
| kit-2 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01BjtXCTnczHguxY6C2dGRdj | 2026-11-30 10:04 | Seat lock 04:49; write order and missing-word checks are live. Now building row G5-READ.COMP (#882). Kit work under kit-2's name by session_01F5TiU3: protractor #881 (open, test running); it also took over the polygon lock at 09:23, but polygon is already live (#787: KIT-WISHLIST shows a stale duplicate OPEN line for ruler and polygon). |
| kit-3 | KIT BUILDER | OPEN | https://claude.ai/code/session_018i8rBwsWAi9adgUSk9rCZy | 2026-11-30 06:38 | STALE (quiet since 06:38): numberline, ruler and polygon are live; protractor was taken over at 09:24 (#881). Nothing of its own open: carry on with the top free KIT-WISHLIST line. |
| kit-4 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01TScHB4vrjjV8VuRNN2QCor | 2026-11-30 07:13 | Owner quiet since 07:13 (its row G4-LANG.MECH is stale too). partition #798 is still being kept up (main merged in 09:35 by session_0131oV4S; test running), so the seat is not reopened yet; if #798 stalls, carry on from claude/work-kit-partition-1. |
