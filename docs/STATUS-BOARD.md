# Tashbar status board (one page, every lane)

Refreshed **2026-12-21 03:45 UTC** by the status coordinator (session_019CjfB7Ux3xWnGWrr1EoTgo, branch `claude/status-board`). Read-only: this page changes no claim table, merges nothing, publishes nothing. Each refresh replaces this page.

**Words:** LIVE = a publish run that put it on the real site (run linked) · TEST LINK = on a look link / pre-live link only · BRANCH ONLY = in a branch, on no site · BLOCKED = cannot move until the thing named. QUIET = no push for 2+ hours (before 01:45 UTC today). The live sites themselves could not be opened from this session (the network here does not allow `*.web.app`), so every LIVE below rests on a publish run, not a site date.

## 1. Every lane at a glance

| Lane | State | Evidence | Claimer, last push | Exact next step | Waits on |
|---|---|---|---|---|---|
| **1.0** (tashbar-learning-live) | LIVE, frozen (read only, HoS 12-20) | [firebase-deploy 12-20 18:20 UTC](https://github.com/tashbar-baltimore/tashbar-app/actions/runs/50662389525), from auto-publish of #1532 (rules only). auto-publish runs since then: skipped | nobody builds; main last commit 12-20 18:20 | keep alive; the 13 stuck line-edit PRs and C2 PRs (STATUS.md C1-C2) are 1.0 work and should be closed, not fixed | a HoS yes to close them (not done here) |
| **2.0 live site** (tashbar-learning-v2) | LIVE, but **6 days old** | last `publish-v2 what=live`: [12-15 04:50 UTC](https://github.com/tashbar-baltimore/tashbar-app/actions/runs/49466233469). All 5 publish-v2 runs on 12-20 were `what=preview` (look links) | — | nothing from `claude/v2-all` is on main; going live needs a 2.0 PR + `RULES KEPT FOR 2.0` or an approver line | STATUS.md D: "Nothing from 2.0 goes live for now" (HoS 12-15) vs CLAUDE.md "Royal Road is the front page" (12-20): see HOS QUESTION S1 |
| 2.0 everything (`claude/v2-all`) | TEST LINK | preview board refreshed by [v2-board 12-21 00:20 UTC](https://github.com/tashbar-baltimore/tashbar-app/actions/runs/50700201742); review copy PR #1479 (look only, updated 12-21 01:15) | 858 commits since 12-19; last 12-21 03:27 (L-23) | per seat, section 2 | per seat |
| 2.0 Royal Road front page (#1524) | TEST LINK | look link posted 12-20 18:31 (publish-v2 preview [15:11](https://github.com/tashbar-baltimore/tashbar-app/actions/runs/50642085940)/[18:07](https://github.com/tashbar-baltimore/tashbar-app/actions/runs/50660935316)); branch `claude/adoring-ramanujan-royal-launch` last push 12-20 16:11 | QUIET 11h | approver looks, `RULES KEPT` or `APPROVED FOR 2.0` | S1; also duplicate D2 |
| 2.0 sign-up (#1526) | TEST LINK | look link 12-20 05:39; branch `claude/v2-signup-royal` last push 12-20 04:41 (built on #1524). STATUS.md G: server on `claude/v2-signup-server` (that branch is **not on GitHub** any more) | session_01JPKZXFr3ZXoSNG8nCrq5JK, QUIET 23h | find where the server half went; one sign-up PR | D2 |
| 2.0 math (seats F) | BRANCH ONLY (on preview board) | v2-all commits, section 2 | 13 seats, mostly MOVING | per seat | art orders L23-*, L45-B, GAME-E5-4, GAME7-BAKERY |
| 2.0 word study (seats H) | BRANCH ONLY | WS7 Snowline DONE 12-21 01:36 (review 6 all 4) | 7 seats | WS4 Units 1-14 and WS5 Units 1-14 wait on scene pictures | art orders WS4-1, WS5-1 |
| 2.0 games (Snowline, Yard, Sky Bridges, Case Files, Switch Yard, Market, Bakery, Word Tower, Downhill Run, Trail Riders, Cedar Peak, Valley Flight, Midbar Dash) | BRANCH ONLY | `v2/app/games/*` on v2-all; Snowline is the only game called done (WS7) | see section 2 | GDIR re-scores; place arriving art | picture orders (section 4) |
| **1.0 Games Sprint board** (`docs/games/BOARD.md`, main) | frozen | last coordinator pass 12-09; HoS 12-20 rules added 12-20 18:20 | — | none: games now live in 2.0 (STATUS.md B). Board is history | — |
| **Kriyah Kingdom live** (kriyah-kingdom.web.app) | LIVE (67 lessons) | [kriyah 12-18 21:50 UTC](https://github.com/tashbar-baltimore/tashbar-app/actions/runs/50395664679) (PR #1518) | — | — | — |
| Kriyah Kingdom new course (103 lessons, `claude/kriyah-system`) | TEST LINK | pre-live link: [kriyah-prelive 12-20 23:57 UTC](https://github.com/tashbar-baltimore/tashbar-app/actions/runs/50697647348); branch last push 12-20 18:55 (CLEAR-5) | GATE: session_01BjtXCSFZuxpgE7zmeYfGrz, QUIET since 12-20 17:33 | GATE step 2 (even lands 6-9), then SHIP: play list, FEEDBACK, the one PR | **HOS QUESTION B** (split the Bridge and the Hall of Secrets); SHIP waits on GATE |
| Kriyah recordings | BLOCKED | `art/sounds/kk-say-*`: 0 files; 125+ Hebrew lines silent | RECORDINGS: session_01BjtXCTeg1JgAXakjX52Ct6, QUIET since 12-20 ~17:00 | rebbe records from REBBE-LIST.md | the rebbe |
| **Keser Girls 3.0** | LIVE (old) | last `publish-keser what=live`: [12-10 02:19 UTC](https://github.com/tashbar-baltimore/tashbar-app/actions/runs/48455530084); previews 12-15 and 12-18 | M. Heinemann owns it; PRs #1193 (12-18), #1422 (12-15), #1415, #1333 | her look and `APPROVED FOR KESER` | M. Heinemann |
| **Shabbos Island** (Drive only) | unknown here | `docs/drive-backlog/HANDOFF.md` line 143: "Drive only, not for the app yet". This session's Drive (searched title and full text "Shabbos Island", and every "HANDOFF" file since 12-10) finds **nothing**: the handoff lives in an account this session cannot see | unknown | someone with that Drive opens the newest Shabbos Island handoff and writes its one-line state here | access (S7) |

## 2. One claim queue (merged list; the source tables are unchanged)

Sources: **[A]** `docs/v2-all/STATUS.md` F/G/H/I on `claude/v2-all` (newest 2.0 seats, MATH-FINISH and WORD-STUDY prompts) · **[B]** `docs/v2-all/program/LANES.md` on `claude/v2-all` (older 2.0 seats, PROMPT-V6) · **[C]** `docs/kriah/LANES.md` on `claude/kriyah-board`. Last push = newest commit on `claude/v2-all` naming the seat (or its branch). QUIET = before 01:45 UTC 12-21.

| Seat | Src | Job | Claimer | Last push (UTC) | State |
|---|---|---|---|---|---|
| L-23 | A | Math G2-3 lessons | session_019CjfB7V7iMvuKUk3MgxuAE | 12-21 03:27 | moving |
| WS4 | A | Word Study L4 | session_016N866ut7J4quBHRzngUeSC | 12-21 02:48 | moving |
| G-MOTO | A | game: The Trail Riders | session_018i8rBvkeQBGb82E91rDnAE | 12-21 02:35 | moving |
| C-FOCUS | A | game: The Downhill Run | session_01RHWB46e2iEGSeWXz5Xef8t | 12-21 02:06 | moving |
| PERF | A | Chromebook speed | session_019CjfB4qT1cEs39jQxz6DS5 | 12-21 01:48 | moving |
| WS7 | A | Snowline | session_01BjtXCRejRF6GSzUycpfPpn | 12-21 01:36 | DONE |
| OUTAGE | A | outage plan | session_019CjfB4rBtypzD5y5pQ3sHy | 12-21 01:29 | QUIET (2h12m) |
| LEDGER | A | coverage ledger | session_01Ub8m75t8ANpLXAFDoYCn24 | 12-21 01:20 | QUIET |
| C-GEO | A | game: The Valley Flight | session_018i8rBvov6iy5BppMofqEJn | 12-21 01:14 | QUIET |
| L-68 | A | Math G6-8 | session_01Ub8m78pXi2xXNNvttUtgyX | 12-21 01:13 | QUIET |
| M2 | A | Math 5-8 | same as L-68 | 12-21 01:07 | DONE |
| L-K1 | A | Math K-1 (47 of 49) | session_01XZmJ1f9wT8uuWy1pRr3bZT | 12-21 01:05 | QUIET |
| G-SKI | A | game: Cedar Peak Cup | session_01Ub8m75wP8Bo44KhBCJA47o | 12-21 00:13 | QUIET |
| G-WATER | A | game: water race | session_01XZmJ1bEH2v8bRuYzH2NKJY | 12-21 00:08 | QUIET (only "CLAIMED, reading") |
| WS6 | A | Word Study L6-8 | session_01T5wrckMiz7NRSEWdjMijBZ | 12-20 20:38 | QUIET |
| WS5 | A | Word Study L5 | session_01T5wrcjgr9cy41TZCzVnzJU | 12-20 19:53 | QUIET (waits art) |
| WS1 | A | WS maker + K-1 | session_016N866vVn9ddNo1i3zy2wkE | 12-20 19:06 | QUIET |
| L-45 | A | Math G4-5 | session_019CjfB45MeJ14C7N8wWySCq | 12-20 18:05 | QUIET |
| F-LOOP | A | send-back F4/F5/F7 | session_01RHWB49YomLnnViMuGoqBnM | 12-20 17:29 | QUIET |
| M6 | A | lesson to game | session_01Ub8m74rdbD4AdrvAk2kRrp | 12-20 16:47 | STOPPED by MATH-FINISH |
| WS3 | A | Word Study L3 | session_01MRZDZMAPpXnwDoENcex7qi | 12-20 15:13 | QUIET (waits WS1 maker) |
| M1 | A | Math K-2 | session_01WBvMWzA3VnZy6ERdhw9c1x | 12-20 14:20 | DONE (waits cap1 game half) |
| M5 | A | Bakery + Market | session_01RHWB4AFs5HA836FPH2kbsP | 12-20 14:01 | QUIET |
| M3 | A | Builders' Yard | session_01RHWB46NiU4vYH19YunJa2r | 12-20 12:49 | QUIET (MATH-FINISH: no new Yard work) |
| M4 | A | Sky Bridges | session_01Ub8m74rdbD4AdrvAk2kRrp | 12-20 12:31 | DONE |
| SIGNUP | A | sign-up | session_01JPKZXFr3ZXoSNG8nCrq5JK | 12-20 05:14 | QUIET |
| WS2 | A | Word Study L2 | session_01MRZDZLtJgZ9PoWfU6i9Kno | none found since 12-17 | QUIET (waits WS1 maker) |
| AUDIT | A | audit fixes | session_01JPKZXHQLY9mCGdHr8nUR5s | no "AUDIT" commit found; CHANGES.md 12-21 entry | check |
| 1L, 1L0, 1L2, RD2, GAME6 | B | spelling, reading 6-8, Word Tower | session_01NmKrTheSif6umrBhqSUiss | RD2 12-18 05:46; Word Tower 12-18 15:19 | QUIET 2+ days, now covered by WS1-WS6 (D4) |
| 1G, REV4, BLEND, CHECK2, GAME7 | B | Snowline, reviews, game half, two-right check, Bakery | session_01WBvMX3XMUyay7ycvD1dbVJ | 12-18 | QUIET; Snowline now WS7, Bakery now M5 (D4) |
| 2G2, 3G, 3G2, 3L2, RD | B | Sky Bridges, Switch Yard, Case Files, grammar, reading | session_01T4M7XmBPAWixA958vhZtTx | RD 12-18 14:31 | QUIET |
| 3L, 3L3, 3L4 | B | grammar | session_018i8rBvUyK3ggNF77eCW9yY, _018i8rBt6sEmEQj1FzmkbuM4, _01GJ5WbBg4i9byRvmwJBt8da | 12-17 23:00 | QUIET 28h |
| 2L, 2L0, 2L2 | B | math | 01AAtYyt / 01Ub8m77 / 01NmKrTj | before 12-19 | superseded by L-K1..L-68 (D4) |
| FIX1-FIX4, REV1-REV5 | B | rule fixes, reviews | various | before 12-19 | QUIET |
| GDIR, GSHARED | B | game director, shared kit | session_011PPoh4jKpjcEYdBV1QDTVD | 12-17 14:41 | QUIET 37h |
| ART | B | picture intake | session_019CjfB3rJaT37yXz5jvDwUz | 12-17 23:48 (art still lands: GAME-RIVER-3 12-21 03:17) | QUIET as a seat |
| K1M | B | all K-1 into 2.0 | session_01RHWB49rnVv6aGdBmyKUErh | 12-18 18:18 | QUIET; overlaps L-K1, WS1 |
| 4, 5, 6 | B | Harbour Pilot; Word Tower; sign-up | open | — | open (6 = SIGNUP now) |
| GATE | C | Kriyah: lands, catch-up | session_01BjtXCSFZuxpgE7zmeYfGrz | 12-20 17:33 | QUIET; waits HOS QUESTION B |
| RECORDINGS | C | Kriyah voice | session_01BjtXCTeg1JgAXakjX52Ct6 | 12-20 ~17:00 | QUIET; waits the rebbe |
| ONE-COURSE | C | Kriyah into 2.0 | **open** | — | open |
| SHIP | C | Kriyah pre-live, one PR | **open (waits GATE)** | — | open |
| CLEAR-1..6, CLEAR-CURRIC, CHUMASH | C | Kriyah clarity | various | CLEAR-5 12-20 18:55 | QUIET |
| (older Kriyah rows) | C | | | | closed 12-20 per the table |

## 3. Duplicate work (same job in two places)

- **D1. Old 2.0 K Kriyah PRs vs Kriyah Kingdom.** Open: #258, #261, #268, #276, #318, #336, #372, #598, #616, #619 (all 11-23 to 12-03). HoS 12-18: Kriyah Kingdom is THE K-1 Kriyah; `STATE-2026-12-20.md` step 6 says close them with a note to `INTO-2.0.md`. Not closed yet. Also Midbar Dash: #925 (1.0 branch) vs `v2/app/games/midbar-dash/`.
- **D2. #1524 (Royal Road) and #1526 (sign-up) vs `claude/v2-all`.** Both are 2.0 PRs built outside the one spot; v2-all has its own Royal Road (A1, `claude/sweet-euler-2m2yex`) and SIGNUP seat. #1526 is built on top of #1524. Next: one owner decides which copy is the one, and the other is folded in.
- **D3. `claude/kriyah-garden-train`** (last push 12-18 18:27): GATE step 3 says the Garden games were merged into `claude/kriyah-system` 12-20 (commit "GATE 3"). The side branch is now a leftover.
- **D4. Old LANES seats vs new STATUS seats.** Snowline (1G vs WS7), Bakery (GAME7 vs M5), Word Tower (GAME6 vs B2), math (2L/2L0/2L2 vs L-K1/L-23/L-45/L-68, and K1M vs L-K1), spelling (1L/1L0/1L2/FIX1/FIX4 vs WS1-WS6), sign-up (seat 6 vs SIGNUP). LANES.md still shows them taken; nobody should take them from there.
- **D5. K-1 math/ABC/shapes PRs** (#253, #365-#373, #582-#646, #1197-#1233, #252, #257, #260, #293, #301, #317, #595-#612, #809, #601, #623, #578): folded into K1M / L-K1 / WS1 (STATUS.md A4-A7 "FINISH in K1M"). Still open.

## 4. Every open HOS QUESTION (one place)

- **S1 (new, from this board).** CLAUDE.md (12-20) says the Royal Road is the 2.0 front page and Chromebooks will open 2.0; STATUS.md D (12-15) still says "nothing from 2.0 goes live for now", and 2.0 was last put live 12-15. Is 2.0 going live piece by piece now (RULES KEPT), and is #1524 the first piece?
- **Kriyah B** (FIX-PROMPT 12-20): may the Bridge (24 lessons) and the Hall of Secrets (23) each be split in two? Blocks GATE and SHIP.
- **Kriyah 1** (INTO-2.0 §6): at school, who sits with a K or Grade 1 boy for his Kriyah lesson?
- **Kriyah 2:** may his home record and school record be one (class code once)?
- **Kriyah 3:** does the money jar pay for a lesson card a grown-up marks right, or only for games he plays alone? (Note: HoS 12-20 "all lessons and games will have money" may already answer it.)
- **Kriyah 4** (picture rule g): may Mommy and Bubby from 2.0 K Kriyah move into Kingdom as a one-time exception?
- **Outage 1** (`OUTAGE.md`): when the school server is down, who does the office call; should teachers keep a printed "paper day"?
- **Outage 2:** when students cannot sign in, keep doing unrecorded 2.0 lessons or switch to paper?
- **Gate** (`AUDIT-REPORTS.md`): should v2-gate check the approver's name and a review file for RULES KEPT?
- **Voice** (`AUDIT-REPORTS.md`): is the Alef-Beis chant voice an adult (the rebbe) or a child; if a child, who consents?
- **Audit** (`AUDIT-REPORTS.md`): where is the "Core Program green condition" written?
- **K-1 subjects** (`k1-move.md`): should K-1 Science, Social Studies and Electives be stones on the K-1 path?
- **Math prop7** (`math-HANDOFF.md`): keep area boxes for 4 × 23, or show 4 × (20 + 3)?
- **Math scoring** (`math.md`): may a fresh Claude session score the 38 lessons? (RULES KEPT 12-20 likely answers it.)
- **Canva** (`canva.md`): may 2.0 have the Rebbe Packet file for the Kodesh ladder?
- **L-23** (`L-23-HANDOFF.md`): times0's game pair comes from Sky Bridges E1, which is closed to new work: who fixes it?
- **Level 1 books** (`g1-words/HANDOFF.md`): Sun Fun and My Short Vowel Book text not found.
- **1.0 server half** (`LAUNCH.md`): may a builder open the 1.0 PR for 2.0's server half? (CLAUDE.md 12-20 "builders change `src/`, `functions/`, `server/` freely" likely answers it.)
- **ANSWERED, but seats still wait:** "the image account's address" (M3, M5, bakery, market, builders-yard, case-files, switch-yard HANDOFFs). CLAUDE.md (12-20) now gives it. **Next step for those seats: send orders GAME-E5-4, GAME7-BAKERY, GAME-E3-5, GAME-E4-1 and GAMES-SKY-5 if still unsent.**
- **S7 (new):** where is the Shabbos Island handoff, and which account can read it?

## 5. How this board is made (so the next refresh is quick)

```bash
git fetch origin main claude/v2-all claude/kriyah-board claude/kriyah-system
```
- Live 2.0 / Keser: list `publish-v2.yml` / `publish-keser.yml` runs; a run whose step "For a look link…" is `skipped` was `what=live`.
- 1.0: `firebase-deploy.yml` runs. Kriyah: `kriyah.yml` (live), `kriyah-prelive.yml` (pre-live link).
- Seats: STATUS.md F-I and LANES.md on v2-all, LANES.md on kriyah-board; last push = newest v2-all commit subject naming the seat.
- HOS QUESTIONs: `git grep -n 'HOS QUESTION'` on v2-all and kriyah-board, minus ANSWERED.
