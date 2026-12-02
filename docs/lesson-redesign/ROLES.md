# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 90 minutes (master prompt 4.3) is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Samples for the HoS** (version 4.3, HoS 2026-11-30): every pass the coordinator plays 3 newly live lessons as a made-up boy and puts their screens, with a few plain lines, in docs/samples/<date>/ in its pull request. Nothing waits for them.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_01BjtXCTnczHguxY6C2dGRdj | 2026-12-02 00:00 | Pass 17 (00:00). Next pass about 03:00. |
| quality-lead | QUALITY LEAD (master prompt 4.4, D5) | TAKEN | https://claude.ai/code/session_01A6aeyhGVwvw8wDcbN9cB5M | 2026-12-01 23:33 | Active: Grade 3 and 4 books (#1173). |
| kit-1 | KIT BUILDER (4.7: lesson flows first, KIT-WISHLIST 31) | OPEN (released 15:32) | | 2026-12-01 15:32 | Released: scoop (KIT-WISHLIST 36) live in #1127; only wish lines left (29 globe, 35 tides). |
| kit-2 | KIT BUILDER (4.7: the phone fixes, KIT-WISHLIST 32-34) | OPEN (stale since 09:22) | https://claude.ai/code/session_01Ub8m787SQukuA7a6e5vY2g | 2026-12-01 08:24 | Lock quiet since 08:24, last work 09:22 (claude/work-kit-2-globe): free to take over. |
| kit-3 | KIT BUILDER | retired (master prompt 4.7) | | 2026-11-30 16:33 | Its holder builds rows. |
| kit-4 | KIT BUILDER | retired (master prompt 4.7) | | 2026-11-30 19:33 | Released 19:33 after share (#936) and map atlantic (#954). |
| fixer | FIXER (master prompt 4.7, D6) | OPEN (stale since 08:59) | https://claude.ai/code/session_01884AzDCJ5B9GPii6xxVoSR | 2026-12-01 08:59 | Taken over 08:59, no fixer work since: free. Master prompt 5 job: upgrade live lessons to the proven order (flow explicit, I can, bridge, review), most-used Grades 2-5 first. |
| staff | STAFF (master prompt 4.7, D7) | TAKEN | https://claude.ai/code/session_0131oV4SPjr9emHwp9PWakdY | 2026-12-01 19:59 | Independent Study autopilot, one board, lesson shelf (#1155, #1156; docs/staff/INDEPENDENT-STUDY-PLAN.md). |
| pictures | PICTURES | TAKEN | https://claude.ai/code/session_0131oV4SPjr9emHwp9PWakdY | 2026-12-01 23:37 | The 15:40-21:30 Art Inbox batch is all in or accounted for; held: g1-balloon-festival-bg, g3-clock-cover. |
| art-desk | ART DESK | retired (master prompt 4.5; 4.8: builders email their own pictures straight to the image account, the coordinator sends any left NEW) | | 2026-12-01 | Do not take this seat. |
