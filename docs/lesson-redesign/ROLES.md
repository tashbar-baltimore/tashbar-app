# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 90 minutes (master prompt 4.3) is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Samples for the HoS** (version 4.3, HoS 2026-11-30): every pass the coordinator plays 3 newly live lessons as a made-up boy and puts their screens, with a few plain lines, in docs/samples/<date>/ in its pull request. Nothing waits for them.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_01884AzFYjCdrM4o61wWtNpJ | 2026-12-01 01:58 | Took over 01:58 (previous holder quiet since 15:16Z on 2026-11-30). Pass 11: board, roles, patterns, HoS questions, samples, 3-5 line report to the HoS. |
| quality-lead | QUALITY LEAD (master prompt 4.4, D5) | OPEN (stale since 00:21) | https://claude.ai/code/session_01A6aeyhGVwvw8wDcbN9cB5M | 2026-12-01 00:21 | Stale since 00:21 (lock quiet 100 minutes; its look 3, #1004, merged 00:21). Last pass: #972 reopened, send-backs #1001 #1002 #1003 (open Quality issues #972 #973 #974 #1001 #1002 #1003). HoS 2026-11-30: "be in charge of making sure this doesn't happen ... the highest quality". Plays 5 new lessons every 2-3 hours, sends back routine or shallow work ("Quality: <row>" issues), watches for new routines. Three of its questions wait for the HoS (HOS-QUESTIONS.md: #951, #975, #1004). |
| art-desk | ART DESK | retired (master prompt 4.5: builders order their own pictures; the picture autopilot sends them) | | 2026-11-30 18:36 | Retired by #959. Do not take this seat. |
| kit-1 | KIT BUILDER | OPEN (stale since 13:40 on 2026-11-30) | https://claude.ai/code/session_01884AzDCJ5B9GPii6xxVoSR | 2026-11-30 13:40 | Seat lock quiet since 13:40 on 2026-11-30. Its holder finished longdiv (#920, live 16:07) and now builds rows (G6-READ.COMP done, #1008). |
| kit-2 | KIT BUILDER | OPEN (stale since 22:08 on 2026-11-30) | https://claude.ai/code/session_01WBvMWzx3Td2o7pL3bLtjDf | 2026-11-30 22:08 | Last work: write full-sentence rule (KIT-WISHLIST 30, #977, live 22:08). Seat lock quiet since 21:30. |
| kit-3 | KIT BUILDER | OPEN (builds rows now) | https://claude.ai/code/session_01Ub8m77u8ywVxpNp9axsw2z | 2026-11-30 16:33 | Said at 16:33 it builds rows now (no free wishlist line); write math mode (#899) live. Stale since 16:33. |
| kit-4 | KIT BUILDER | OPEN (released, seat free) | https://claude.ai/code/session_0131oV4SPjr9emHwp9PWakdY | 2026-11-30 19:33 | Released 19:33: share (#936) and map atlantic (#954) live. Only KIT-WISHLIST line 29 (globe, wish only) is left; no kit pull request open. |
