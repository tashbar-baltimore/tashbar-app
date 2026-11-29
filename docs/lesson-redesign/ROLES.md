# Roles (HoS 2026-11-29)

> **PAUSED (HoS 2026-11-29):** take no seat until the HoS approves the two sample units and the PAUSED seats below are set back to OPEN.

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. Then open a pull request titled `Role claim: <seat>` that changes only that seat's row.
A seat with no activity for 3 hours is stale: take it over with an empty "takeover" commit pushed to its `claude/seat-<seat>` branch (a plain push; rejected means someone else took it first).
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | PAUSED | | | One only. Board, stale work, quality look, 3-5 line report to the HoS. |
| art-desk | ART DESK | TAKEN | https://claude.ai/code/session_01AAtYyp9c99qttfgRvMsPHe | 2026-11-29 | Needs Gmail on its account. Sends picture orders from docs/art-orders/QUEUE.md, checks replies hourly. |
| kit-1 | KIT BUILDER | PAUSED | | | New activity kinds from KIT-WISHLIST.md, most wanted first. |
| kit-2 | KIT BUILDER | PAUSED | | | Same list; never the same wishlist line as kit-1 (lock a line by writing your seat on it in your first pull request). |
