# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 90 minutes (master prompt 4.3) is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Samples for the HoS** (version 4.3, HoS 2026-11-30: the Flyby page is cancelled): every pass the coordinator plays 3 newly live lessons as a made-up boy and puts their screens, with a few plain lines, in docs/samples/<date>/ in its pull request. Nothing waits for them.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_011PPoh6Rt9Mh9P6CbLewFaN | 2026-11-29 15:45 | Taken over 15:41 (last coordinator quiet since 12:18). Board, stale work, quality look, Flyby, 3-5 line report to the HoS. |
| art-desk | ART DESK | TAKEN | https://claude.ai/code/session_01AAtYyp9c99qttfgRvMsPHe | 2026-11-29 | Needs Gmail on its account. Sends picture orders from docs/art-orders/QUEUE.md, checks replies hourly. |
| kit-1 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01JPKZXFucNDicLmYtXdkpw5 | 2026-11-29 15:36 | Took over 12:44. write is live (#741). Now clock (branch claude/work-kit-1-2, review fixes). |
| kit-2 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01F5TiU3fH14MFwm4YvHdszC | 2026-11-29 14:30 | label (#729) and fbar (#736) are live. Now edit (branch claude/work-kit-edit-1): on its 8th review, over the 3-round limit (A9): fix wrong answers and 1-2 scores, then open the pull request. |
| kit-3 | KIT BUILDER | TAKEN | https://claude.ai/code/session_018i8rBwsWAi9adgUSk9rCZy | 2026-11-29 15:41 | organizer (#734) and graph (#737) are live. Now area (branch claude/work-kit-3-3). |
| kit-4 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01TScHB4vrjjV8VuRNN2QCor | 2026-11-29 15:38 | barmodel is live (#732). scene3d #730: the HoS said ship, testing. Now coins (branch claude/work-kit-coins-1). |
