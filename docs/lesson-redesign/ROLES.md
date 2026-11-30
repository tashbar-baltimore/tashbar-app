# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 90 minutes (master prompt 4.3) is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Samples for the HoS** (version 4.3, HoS 2026-11-30): every pass the coordinator plays 3 newly live lessons as a made-up boy and puts their screens, with a few plain lines, in docs/samples/<date>/ in its pull request. Nothing waits for them.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_01BjtXCQEoEMXejxJBxThrMg | 2026-11-30 07:40 | Master prompt 4.3 live (#846). Board, stale work (90 minutes), clash pull requests, 3 sample lessons each pass (docs/samples/), 3-5 line report to the HoS. |
| art-desk | ART DESK | TAKEN | https://claude.ai/code/session_01AAtYyp9c99qttfgRvMsPHe | 2026-11-29 21:08 | Needs Gmail on its account. Version 4.3 makes pictures required: expect many more orders in docs/art-orders/QUEUE.md. |
| kit-1 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01JPKZXFucNDicLmYtXdkpw5 | 2026-11-30 05:00 | write, clock, scene3d part 2 and scene3d see inside (#835) are live. |
| kit-2 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01BjtXCTnczHguxY6C2dGRdj | 2026-11-30 06:14 | write order check and write missing-word check (#860) are live. |
| kit-3 | KIT BUILDER | TAKEN | https://claude.ai/code/session_016cU9PYjeY2m3MVSZRzTRGJ | 2026-11-30 06:31 | numberline (#839), ruler and polygon are live. Now protractor (claude/work-kit-protractor-1, claimed by session_018i8rBw). |
| kit-4 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01TScHB4vrjjV8VuRNN2QCor | 2026-11-30 06:49 | partition is #798 (open; kit-3 stepped back from it). |
