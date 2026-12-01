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
| kit-1 | KIT BUILDER (4.7: lesson flows first, KIT-WISHLIST 31) | OPEN (stale since 13:40 on 2026-11-30) | | 2026-11-30 13:40 | Its last holder finished longdiv (#920) and builds rows now. Next: lesson flows (KIT-WISHLIST 31): new lessons wait for them (4.7, B4). |
| kit-2 | KIT BUILDER (4.7: the phone fixes, KIT-WISHLIST 32-34) | TAKEN | https://claude.ai/code/session_01WBvMWzx3Td2o7pL3bLtjDf | 2026-12-01 02:13 | Now KIT-WISHLIST 32 (lock claude/kit-showme-first 02:13). Before: write full-sentence rule (#977, live 22:08). |
| kit-3 | KIT BUILDER | retired (master prompt 4.7) | | 2026-11-30 16:33 | Its holder builds rows. |
| kit-4 | KIT BUILDER | retired (master prompt 4.7) | | 2026-11-30 19:33 | Released 19:33 after share (#936) and map atlantic (#954). |
| fixer | FIXER (master prompt 4.7, D6) | OPEN | | | HoS 2026-12-01: send-backs whose builder is gone, the 618 heading-only help boxes, then rebuilding live lessons into flows. |
| staff | STAFF (master prompt 4.7, D7) | OPEN | | | HoS 2026-12-01: one Today page, lesson names that say the skill, "Independent work" for "Bucket". |
| art-desk | ART DESK | retired (master prompt 4.5; 4.8: builders email their own pictures straight to the image account, the coordinator sends any left NEW) | | 2026-12-01 | Do not take this seat. |
