# RR-FIT: Review Room fold and scene fix, plus the r4-7 card and skill fix (session_0185JPkz9NQxTgRGsGV4c2vT, branch claude/gifted-franklin-3i71t7)

- **Claim, 2026-12-24 ~03:00 UTC, under the two-hour rule.** No FIX row covers it. `v2/app/reading/rd-room.js` was last changed 2026-12-22 20:04 (REV-RDT25). `r4-7.js` was last changed 12-23 by RD-NEWCHECK2 (02:14; DONE, quiet) and by POOL-BITE (21:41, a text swap). `rd-unit.js` was last changed at 711bd255d, 12-23 21:57. This session cannot push lock branches, so this file is the claim; COORD, please put it on the board.
- **Scope:**
  - (1) rd-room.js, one shared fix for the 8 Review Room rows in needs-fix.json (t0010 t0026 t0027 t0030 t0032 t0034 t0047 t0052): the passage and the choices fit above 768 at 1366 with no scrolling, and one scene that grows as he proves, using pictures already in the library.
  - (2) r4-7: the card keeps its line breaks in the tap view, and the capital-letter items are replaced with born, died and known-for items.
- **I cannot sign off my own repairs.** Another reviewer replays every affected lesson at 1366 and 390, does the look and runs `look.js add`. I also looked at 6 of these at e47b92b20, so I am out as their reviewer twice over.

## What changed (commit b0269a0bb, plus the replay below)

1. **`v2/app/reading/rd-room.js`** (all 51 Review Room pages):
   - **Fit at 1366x768.** On a wide screen (1000 px or more, landscape), the story page moves under the picture in the left column. The picture gives up height to it (never under 100 px), then the story's letters shrink (never under 17 px). The question and the choices keep the right column, all one steady size: 19 px, at least 48 px tall.
   - **On phones, nothing changes.** The layout stays stacked as before.
   - **How it works:** `PV.show` is wrapped after `PV.run`, which is where the stage makes it; a wrap made before `PV.run` is overwritten. It runs again on resize.
   - **The scene grows.** Every sentence he proves in Together, Watch me prove it, "One more like it" and Try it is pinned on the picture as a note, with a count ("⭐ n proofs found"). The newest note is stamped in, and the last two show. This is the rd-unit board that LOOK-RDFIX7 passed. There are no notes in the check (one could show an answer) and none from the warm-up (the lesson before's story). It uses no new art, only the pictures the lesson already has.
2. **`v2/app/reading/rd-unit.js`** (26 pages): "Tap the answer in the story" keeps a card's line breaks. Before, r4-7's card read "KaganCalled: ... ZhetelDied: ...".
3. **`v2/app/reading/r4-7.js`:** the "I can" line now names the capitals strand: "I can read a biography card: born, died and known for. Names get a capital."
   - Why: the capitals strand was planned, not a stray. The file's design note calls it the one word-study strand, Watch me teaches "Names get a capital", and practice Level 3 and 2 check items use it. So the mismatch was the "I can" line, not the items.
   - **For RD-NEWCHECK2 / the reading owner:** if the school would rather keep the check all biography, swap the 2 check items `P(CAP, ...)` (Princeton; and the one in the check bank) for born, died and known-for items on the Einstein card. That is one line each in r4-7.js.

## Measured (robot `core58-look-r1/rdlook.js` with a fold meter: the lowest choice, story, Hint or Next on each screen; run with no screenshots, because a full-page shot resizes the window)

- **Before**, the 8 rows at 1366: 27-39 screens past 768 px in each lesson.
- **After** (a build just before b0269a0bb, which adds the 100 px floor and the warm-up change): t0010 0 of 43, t0027 0 of 28, t0030 0 of 37, t0032 0 of 38, t0034 0 of 32, t0047 0 of 34, t0052 0 of 40, t0026 1 of 37. That one was a Watch me at 824 px, and the 100 px picture floor is for it.
- **Full replay of all 77 affected pages at both sizes:** see the next section.

## I cannot sign off my own repairs

I built this fix and I looked at 6 of these lessons before it. Another reviewer replays every affected lesson at 1366x768 and 390x844, looks at every screen, and runs `look.js add` if they pass:
- all 51 Review Room pages (rd-room.js);
- the 26 rd-unit pages (the line-break change; r4-7 above all);
- the 8 needs-fix rows first: t0010 t0026 t0027 t0030 t0032 t0034 t0047 t0052, then r4-7.

Their rows stay in needs-fix.json until that reviewer clears them.
