# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 90 minutes (master prompt 4.3) is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Samples for the HoS** (version 4.3, HoS 2026-11-30): every pass the coordinator plays 3 newly live lessons as a made-up boy and puts their screens, with a few plain lines, in docs/samples/<date>/ in its pull request. Nothing waits for them.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_01BjtXCTnczHguxY6C2dGRdj | 2026-12-01 08:57 | Taken over 08:57 (lock quiet since 04:01). Pass 12: board, roles, HoS questions, from the lock branches. |
| quality-lead | QUALITY LEAD (master prompt 4.4, D5) | TAKEN | https://claude.ai/code/session_01A6aeyhGVwvw8wDcbN9cB5M | 2026-12-01 08:20 | Pass 7: #1086 gate fix (issue 1065), #1047 and #1064 merged main and screenshots out, Grade 1 books 1-9 pictures coming in. Plays 5 new lessons every 2-3 hours and sends back routine or shallow work ("Quality: <row>" issues). |
| kit-1 | KIT BUILDER (4.7: lesson flows first, KIT-WISHLIST 31) | OPEN (released 07:51) | | 2026-12-01 07:51 | Released: lesson flows (KIT-WISHLIST 31) live in #1029; only wish-only lines (29, 35) are left. Its holder builds rows. |
| kit-2 | KIT BUILDER (4.7: the phone fixes, KIT-WISHLIST 32-34) | TAKEN | https://claude.ai/code/session_01Ub8m787SQukuA7a6e5vY2g | 2026-12-01 08:24 | Active: line 32 in #1027 (part 1 passed, part 2 running); line 34 part 2 waits on the HOS QUESTION in #1055. |
| kit-3 | KIT BUILDER | retired (master prompt 4.7) | | 2026-11-30 16:33 | Its holder builds rows. |
| kit-4 | KIT BUILDER | retired (master prompt 4.7) | | 2026-11-30 19:33 | Released 19:33 after share (#936) and map atlantic (#954). |
| fixer | FIXER (master prompt 4.7, D6) | TAKEN | https://claude.ai/code/session_01884AzDCJ5B9GPii6xxVoSR | 2026-12-01 08:59 | Taken over 08:59. HoS 2026-12-01: send-backs whose builder is gone, the 618 heading-only help boxes, then rebuilding live lessons into flows. |
| staff | STAFF (master prompt 4.7, D7) | OPEN (stale since 07:33) | https://claude.ai/code/session_0131oV4SPjr9emHwp9PWakdY | 2026-12-01 07:33 | Stale since 07:33. Last: #1031 live; #1039 and #1041 in tests (still open). HoS 2026-12-01: one Today page, lesson names that say the skill, "Independent work" for "Bucket". |
| pictures | PICTURES | OPEN (released 08:58) | | 2026-12-01 08:58 | Released: that session cannot download Art Inbox files (the Drive tool returns base64 only, direct download is blocked). |
| art-desk | ART DESK | retired (master prompt 4.5; 4.8: builders email their own pictures straight to the image account, the coordinator sends any left NEW) | | 2026-12-01 | Do not take this seat. |
