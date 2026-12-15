# Everything 2.0, found on 2026-12-15

Brought together into `claude/v2-all` from 46 open pull requests and 9 branches (log: `MERGE-LOG.txt`). It builds: 1,160 files; home, K pieces, Math and the side-by-side page open with no errors.

| Piece | Where the code was | Look / review page | Status found |
|---|---|---|---|
| Home: the Royal Road (boys, staff Headquarters, Parent Clubhouse, Families, Canteen, Bank, Store) | branch claude/sweet-euler-2m2yex, `v2/app/royal`, `v2/app/index.html` | `/` in v2-all | Building (12-14). Not in a pull request. |
| Sign-in + K–1 games, side by side with 1.0 | PR 248 | `/compare/` | Waiting for an approver since 11-23 |
| K Kriyah Units 1–10 | main (live, merged 12-03 as one piece). Old unit PRs 258–616 are older copies of it. | `/k-kriyah/` | **Live.** Unit 8 = shul; kitchen version (611) closed, HoS 12-15. v2-all uses the live files. |
| K Numbers Units 1–15 + graduation | Units 1–8 live on main (12-03, one piece); Units 9–15 in PRs 628–646, 1197, 1203, 1233 (stacked) | `/k-numbers/` | 9–15 waiting. **Their stack is older than the live 1–8:** v2-all uses the 1233 files; the K Numbers builder's first job is to bring the live 12-03 fixes into them. |
| K ABC | PRs 252, 317, 595, 603, 610, 612, 809 | `/k-abc/` | Waiting; two looks (3D worlds vs "calm" sample 809) |
| K Shapes (the year) | PRs 257, 260, 293, 301 | `/k-shapes/` | Waiting |
| Grade 1 Math map, Units 1–2 | PRs 578, 601, 623 | `/g1-math/` | Waiting |
| Grade 2 Math (22 lessons), Grade 3 Math (15) | branch claude/intelligent-lovelace-7ril24 | `/g2-math/…`, `/g3-math/…`, artifact 31tw6BLwggvjnFRPVjVfTq | Building (12-15). Not in a pull request. |
| Math Ladder K–8 sample | PR 438 | `/math/equal-parts.html` | Waiting since 11-25 |
| Kodesh Chumash daily; Chumash & Timeline Lab | PRs 542, 532 | `/kodesh/`, `/lab/` | Waiting |
| Block Builders workbook | PR 264 | `/workbook/` | Waiting since 11-23 |
| Reading Review Rooms Gr 2–8 (2.0 reading lessons) | branches claude/focused-cerf-9arl4f, claude/funny-thompson-f34ryz, `review-room/`; rules `docs/review-room/` (main) | artifact 55XTAbw41hvGEY8Mds7ToP; audit Tpkjy2bVMueEozx7zBwtCy | Building; audit 12-15: 26 of 39 failed the checker |
| 2.0 Gallery (every screen of 43 pieces, reviews, full-lesson standard) | branch claude/charming-shannon-e36b4o, `docs/v2-gallery/` | artifact N1BYc9jQsQUM2zBYyN3Tab | **Retired** 12-15 (HoS); /all/ replaces it |
| Extras: Woodshop 1–7, Canteen Crew, the new lesson stage test | branch claude/gifted-darwin-v7advy, `docs/extras/` | artifact YJAqtTeGN8ykvh118UrNxw | Building |
| Lesson stage rules ("every 2.0 piece follows LESSON-STAGE.md") | branch claude/lesson-stage-rules-2 (PR 1474) | — | Rules |
| Reading Grade 2 six-step model + Grades 2–8 plan; CURR-W03 sampling | branch claude/inspiring-hawking-fi7rh0, `docs/curriculum-sampling/` | artifacts 2654RnfQtjF332hspQqCSR, SenDVR9wWjX9V1nPiWRBps | Not the plan (HoS 12-15: the Review Rooms are). His notes: reviews/reading-hos-notes.md |
| Kriah 2.0 plan | branch claude/lucid-gates-yf8of1, `docs/kriah` | — | HoS 12-14: keep out of 2.0 for now (not merged in) |
| Already live in 2.0 (main) | `v2/app/k-kriyah`, `v2/app/k-numbers` (earlier parts) | https://tashbar-learning-v2.web.app | Live |

Not 2.0: the Games Sprint (1.0, `src/Game*`), Keser Girls 3.0 (`keser/`, its own app).

## Problems found (for the HoS)
1. **About 45 pieces have waited for an approver for 2–3 weeks**, many stacked on each other. Nothing could be seen together until now.
2. **Many separate engines and looks.** K Kriyah, K Numbers, K ABC, K Shapes, Math (stage), Reading Review Rooms, Extras, and the six-step Reading model each have their own. A change in one does not reach the others. One shared core is needed (see README).
3. ~~Reading built twice~~: decided 12-15, the Review Rooms are the plan.
4. **Front page:** the Royal Road, the old 2.0 home, and PRs 532/542/619 all changed it. v2-all uses the Royal Road; their buttons must be added to it.
5. Rabbi Khaver is a 2.0 approver (HoS 12-15); being added on main.
6. Lesson engine decided 12-15: the Math engine (README, decision 4). Pieces with their own engine: K Kriyah, K Numbers, K ABC, K Shapes, Grade 1 Math, Reading Review Rooms, Extras.
