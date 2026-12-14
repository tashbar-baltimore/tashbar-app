# HANDOFF: 2.0 Grade 2 Math (branch claude/intelligent-lovelace-7ril24)

Plan: `docs/v2-g2-math/PLAN.md`. Art order: `docs/art-orders/G2-MATH-KIT.md`. Claim: row in `docs/v2-gallery/WORKING.json` (this branch adds the row; account 03's branch `claude/charming-shannon-e36b4o` holds the board file, so merge the row there).

## 2026-12-14 (later)
- Fresh review of PV1 (`docs/v2-gallery/reviews/g2-pv1.json`): overall 4, appeal 3, ready for final review; fixed: trades now taught (teach4, we5) before Level 3, Trade button on every mat, van picture on a wrong pack, "1 hundred" grammar, fixed form order in the ladder, check slips show their why, Naftali's chart.
- Lesson 2 "Zaidy's slips" (stretch and squeeze) built on the same tools; `v2/tests/g2-math-pv.js` plays both lessons, both sizes, all pass.
- Look page for the HoS (private to account 06 until shared): https://claude.ai/artifact/31tw6BLwggvjnFRPVjVfTq (slug 1052482a-f983-43e2-912c-959167f51d6c). Republish: copy dist, rewrite '/pics/' to '../pics/', publish_files patch.
- Next: Lesson 3 (compare), Lesson 4 (10/100 more and less), then one fresh review of Lessons 2-4.

## 2026-12-14
**Done**
- The shared stage for 2.0 lessons: `v2/app/stage/stage.js` + `stage.css` (port of the FX test: grower, jar, streak, voice, sounds, sparks, coin, stars, New best; money shown as a preview of the server's rates, pays nothing itself).
- Place value tools + runner: `v2/app/g2-math/pv.js`, `pv.css`.
- Lesson 1 sample "Zaidy's Kiddush" (`pv1.html`, `pv1.js`): hook (library picture) and tap 10 trays into a box; review 2; teach 3 (meet 100/10/1, worked 243, worked 305); together 4 (glow hints fade; Who's right 57 vs 507 with Dovid and Avi); practice 12 in 3 levels (build / read / words; zeros; mixed-up order and trades), fresh item after a miss; big moment: pack 3 orders, a wrong pack shows what the van brings, the third needs a trade (16 trays -> 1 box 6 trays), then 777 in all; What went wrong (Naftali's 46); mixed review 4 (10 more, compare, count by 10s, tens and ones); check 6, pass 5, set B; Done with stars, the 3 order slips and a home task.
- Played at 1366x768 (all right, 3 stars) and 390x844 (with misses: set A 4/6, set B 6/6, 2 stars). No page errors. `v2/tests/g2-math-pv1.js` passes.

**Next (exact)**
1. Fresh reviewer (did not write it) scores PV1 against STANDARD.md with fit and appeal -> `docs/v2-gallery/reviews/g2-pv1.json`; fix anything under 3.
2. Publish a look page for the HoS (artifact) with the lesson, then build Lesson 2 (stretch and squeeze) with the same tools while he looks.
3. When kit art arrives: swap the grid blocks' bins and grower for the rugelach cut-outs, add Zaidy poses beside instructions.

**Decided and why**
- Grade 2 Math: listed in `v2/FEATURES.md` as the second piece to move; nobody held it.
- Base-ten pieces are drawn in code as clean interface (they are the math model, like word tiles); illustrations only from the library / image account.
- Lesson 1 = 1.0 L03.02 (the boy's first in the skill map), not id order.
- Check pays nothing and gives no live feedback (LESSON-STAGE guardrail); money and the tray grow only on first-try right answers.

**Waits on**
- Money for lessons: a server piece (1.0) once the HoS says lessons pay like games.
- Kit art: the image account fills G2M-1..21.
- A 2.0 approver's look; the HoS sees the full thing before anything goes live.

**Run the checks**
`node v2/build.js` then serve `v2/dist` (any static server) and open `/g2-math/pv1.html`. Test alone: a Playwright browser passed to `require('./v2/tests/g2-math-pv1.js')`.
