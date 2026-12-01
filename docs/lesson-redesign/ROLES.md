# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 90 minutes (master prompt 4.3) is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Samples for the HoS** (version 4.3, HoS 2026-11-30): every pass the coordinator plays 3 newly live lessons as a made-up boy and puts their screens, with a few plain lines, in docs/samples/<date>/ in its pull request. Nothing waits for them.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_01BjtXCTnczHguxY6C2dGRdj | 2026-12-01 15:00 | Pass 14 (15:00). Next pass about 18:00. |
| quality-lead | QUALITY LEAD (master prompt 4.4, D5) | TAKEN | https://claude.ai/code/session_01A6aeyhGVwvw8wDcbN9cB5M | 2026-12-01 14:17 | Active; also holds the pictures seat. |
| kit-1 | KIT BUILDER (4.7: lesson flows first, KIT-WISHLIST 31) | TAKEN | https://claude.ai/code/session_01WBvMWzx3Td2o7pL3bLtjDf | 2026-12-01 14:18 | Building scoop (KIT-WISHLIST 36), #1127. |
| kit-2 | KIT BUILDER (4.7: the phone fixes, KIT-WISHLIST 32-34) | TAKEN | https://claude.ai/code/session_01Ub8m787SQukuA7a6e5vY2g | 2026-12-01 08:24 | Active: line 32 in #1027 (part 1 passed, part 2 running); line 34 part 2 waits on the HOS QUESTION in #1055. |
| kit-3 | KIT BUILDER | retired (master prompt 4.7) | | 2026-11-30 16:33 | Its holder builds rows. |
| kit-4 | KIT BUILDER | retired (master prompt 4.7) | | 2026-11-30 19:33 | Released 19:33 after share (#936) and map atlantic (#954). |
| fixer | FIXER (master prompt 4.7, D6) | TAKEN | https://claude.ai/code/session_01884AzDCJ5B9GPii6xxVoSR | 2026-12-01 08:59 | Taken over 08:59. HoS 2026-12-01: send-backs whose builder is gone, the 618 heading-only help boxes, then rebuilding live lessons into flows. |
| staff | STAFF (master prompt 4.7, D7) | OPEN (released 10:34) | | 2026-12-01 10:34 | Released: the three D7 items are live (#1031, #1041 with #1039, #1097). |
| pictures | PICTURES | TAKEN | (the quality lead) | 2026-12-01 14:17 | Kept alive by the quality lead. Art Inbox pictures still cannot be brought in by a session (HOS-QUESTIONS.md). |
| art-desk | ART DESK | retired (master prompt 4.5; 4.8: builders email their own pictures straight to the image account, the coordinator sends any left NEW) | | 2026-12-01 | Do not take this seat. |
