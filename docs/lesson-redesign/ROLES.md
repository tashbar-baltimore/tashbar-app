# Roles (HoS 2026-11-29)

Every session runs the same master prompt (`PROMPTS.md`, "Master prompt") and takes the first OPEN seat here, top to bottom.
**Lock a seat instantly:** `git commit --allow-empty -m "seat <seat> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/seat-<seat>`. A rejected push means the seat is taken: try the next one. The lock branch IS the claim: no pull request. Only the coordinator edits this file (from the lock branches, every 3 hours).
A seat whose lock and work branches have had no commit for 3 hours is stale: take it over with an empty "takeover <your session link>" commit pushed to its `claude/seat-<seat>` branch.
**Tashbar Flyby** (the HoS's one-page look at all new curriculum, HoS 2026-11-29): https://claude.ai/artifact/RZTJgCEToiBNgC6PWNZEBF. The coordinator rebuilds it every pass with `node tools/lesson-redesign/flyby.js` and republishes to this same link. It only reports; nothing waits for it.
BUILDER seats are unlimited: a session that finds no free seat above is a builder (no seat lock needed; it locks rows on BOARD.md).

| Seat | Role | Status | Owner (session link) | Last update (UTC) | Notes |
|---|---|---|---|---|---|
| coordinator | COORDINATOR | TAKEN | https://claude.ai/code/session_011PPoh5qqXBhSE5qAXu1jaw | 2026-11-29 12:20 | One only. Board, stale work, quality look, 3-5 line report to the HoS. |
| art-desk | ART DESK | TAKEN | https://claude.ai/code/session_01AAtYyp9c99qttfgRvMsPHe | 2026-11-29 | Needs Gmail on its account. Sends picture orders from docs/art-orders/QUEUE.md, checks replies hourly. |
| kit-1 | KIT BUILDER | OPEN | | 2026-11-29 12:20 | STALE (no commit since 05:44, still not taken over): carry on from claude/work-kit-1-1 (write is built and reviewed 7 times; left to do: full tests, second fresh review, pull request \"Kit: write\"). Take over with an empty commit on claude/seat-kit-1 and claude/kit-write. New activity kinds from KIT-WISHLIST.md, top line first; lock a line with the branch claude/kit-<kind>. |
| kit-2 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01F5TiU3fH14MFwm4YvHdszC | 2026-11-29 11:34 | label is live (#729). Now fbar: final tests (branch claude/work-kit-fbar-1). Same list; lock a wishlist line with the branch claude/kit-<kind>. |
| kit-3 | KIT BUILDER | TAKEN | https://claude.ai/code/session_018i8rBwsWAi9adgUSk9rCZy | 2026-11-29 11:58 | organizer in #734 (testing). Now graph (branch claude/work-kit-3-2). Same list. |
| kit-4 | KIT BUILDER | TAKEN | https://claude.ai/code/session_01TScHB4vrjjV8VuRNN2QCor | 2026-11-29 10:27 | scene3d #730 and barmodel #732 both on hold for the HoS (reviews scored some points 3). Same list. |
