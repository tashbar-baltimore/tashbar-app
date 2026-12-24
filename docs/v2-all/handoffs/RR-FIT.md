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
- **Full replay of all 77 affected pages at both sizes (b0269a0bb):** 154 plays reached Done, 0 fails, 0 page errors.
- **After the second pass (852251c69, plus the Next re-fit in the last commit):**
  - All 51 Review Room pages replayed at both sizes: 102 plays reached Done, 0 fails, 0 page errors. At 1366, 2 of 1951 screens ran past 768 (t0043 and t0048, Next on Say it with proof). The re-fit when Next appears fixes them: t0043 0 of 39, t0048 0 of 42, t0010 0 of 43.
  - The 8 needs-fix rows: 0 screens past 768 at 1366. Before, 27-39 in each.
  - Data: `core58-look-r1/rr-fit-replay.json`.
- **What changed in the second pass:**
  - The picture's height is set before the picture loads. Before, a picture that loaded late pushed the story down.
  - The longest Grade 6-8 plays (t0022 and similar) scroll inside their own story box. The page, the question and the choices stay still.
  - A tighter task-column size (17 px choices) is used only when the column would not fit.
  - A small picture (under 170 px) shows only the newest note.
  - Fit runs again when Next appears.
- **My own look** (screen-size pictures, 1366 and 390, the 8 rows): the story sits under the picture, the question and choices are on the right, and the proof notes pile up on the picture with the count. Phones are stacked as before (long passages still scroll the page there, as they did). Emulated Chromium, not a child or real hardware.
- **rd-unit pages, not changed by this fix:** at 1366, 53 of 588 screens still run past 768 (r4-3 up to 1007, r6-5 912, r6-4 905). That is rd-unit's own layout (sorts and Who's right cards), already routed to the stage owner in CORE29-FIX-R73.
- **Static checks:** v2check 0 fails. The MISTAKES test has 0 reading fails; its 19 fails are in k-read, g3-math/frac3e and the Word Study word list, which these files do not touch.

## I cannot sign off my own repairs

I built this fix and I looked at 6 of these lessons before it. Another reviewer replays every affected lesson at 1366x768 and 390x844, looks at every screen, and runs `look.js add` if they pass:
- all 51 Review Room pages (rd-room.js);
- the 26 rd-unit pages (the line-break change; r4-7 above all);
- the 8 needs-fix rows first: t0010 t0026 t0027 t0030 t0032 t0034 t0047 t0052, then r4-7.

Their rows stay in needs-fix.json until that reviewer clears them.

## REVIEW REQUEST for COORD (a fresh reviewer under the existing board; I do not clear anything myself)

- **Candidate:** branch `claude/gifted-franklin-3i71t7` at **e1b2dbd7e**. The fix commits are b0269a0bb, 852251c69 and e1b2dbd7e. They touch only `v2/app/reading/rd-room.js`, `v2/app/reading/rd-unit.js` and `v2/app/reading/r4-7.js`, plus handoff and evidence files.
- **The reviewer may not be** session_0185JPkz9NQxTgRGsGV4c2vT (built the fix, looked at 6 of these) or the builders of these lessons.
- **Affected pages, 77:**
  - **Review Room, rd-room.js, 51:** t0001 t0003 t0004 t0005 t0006 t0007 t0008 t0009 t0010 t0011 t0012 t0013 t0014 t0015 t0016 t0017 t0018 t0019 t0020 t0021 t0022 t0023 t0024 t0025 t0026 t0027 t0028 t0029 t0030 t0031 t0032 t0033 t0034 t0035 t0036 t0037 t0038 t0039 t0040 t0041 t0042 t0043 t0044 t0045 t0046 t0047 t0048 t0049 t0050 t0051 t0052 
  - **rd-unit.js, 26:** r1-1 r1-2 r1-3 r3-1 r3-2 r3-3 r3-4 r3-5 r3-6 r3-7 r3-8 r3-9 r4-1 r4-2 r4-3 r4-4 r4-5 r4-6 r4-7 r4-8 r6-1 r6-2 r6-3 r6-4 r6-5 r6-6 
- **Order:**
  1. The 8 needs-fix Review Room rows: t0010 t0026 t0027 t0030 t0032 t0034 t0047 t0052.
  2. r4-7.
  3. The other 43 Review Room pages.
  4. The other 25 rd-unit pages (the line-break change only).
- **Per page:** robot to Done at 1366x768 and 390x844, then look at every screen at screen size. Full-page shots resize the window and re-fit the layout, so they do not show the 768 view. Then the teaching gate and `look.js add` on a pass, or a needs-fix row on a fail. Clear a needs-fix row only on a pass.
- **What to judge:**
  - the choices, Hint and Next sit above 768 at 1366;
  - the story under the picture is readable, and the longest plays scroll inside their box;
  - the proof notes on the picture are fitting and never show in the check;
  - phones are unchanged except for the notes.

## Update 2026-12-24 ~04:40 UTC: aligned with the board (v2-all 66e0a5bdd)

- **This is row CORE29-FIX-RR8**, which names this session as owner. The **reviewer the board names** (CORE29-LOOK-AFTER) is **session_01DTZeS6fHAK3NWaT6FKnWgp**. I do not clear anything myself.
- **New candidate: ef7531ab3.** The fix commits are now b0269a0bb, 852251c69, e1b2dbd7e and ef7531ab3.
- **Added (the RR8 row asked for it):** t0026's answer-giving hints. "Find where he is." (answer: "Where he is") and the pick hint that listed the three choices now read "Read the first words of the story. What can he see from there?".
  - Changed in the source `review-room/lessons/T-0026.json`, then regenerated with `rr2stage.js T-0026 T-0033 T-0040 T-0047` (t0033, t0040 and t0047 carry the same story). Regenerating an unchanged source gives identical files, so nothing else moved.
  - hint-answer: 0 Review Room rows. mistakes: 0 on the 4. Robot 8 plays to Done, FAILS 0.
- **r4-7 is COORD's** (row CORE29-FIX-R47, claimed 01:59 UTC: take the capital items out, plus a scene that grows). My r4-7.js change (naming the strand in the "I can" line) is **withdrawn**: r4-7.js equals v2-all again.
  - **Offered to COORD for R47:** the rd-unit card line-break fix, the `wordOf`/`wordItem` change in `v2/app/reading/rd-unit.js` in commit b0269a0bb (3 lines). It fixes "KaganCalled: ... ZhetelDied:" in the tap view.
- **Affected pages: still 77** (the 51 Review Room pages plus the 26 rd-unit pages, listed above). The lesson files changed are t0026, t0033, t0040 and t0047.

## Update 2026-12-24 ~09:30 UTC: fixes for REV-RRFIT-A D1-D4 and phones (row CORE29-FIX-RR8). Not self-cleared

**New candidate:** the commit that adds this section on `claude/gifted-franklin-3i71t7`. Its exact SHA is reported to 12/00 and COORD. It replaces ef7531ab3.
- Shared causes are fixed once, in `v2/app/reading/rd-room.js`.
- The pictures come from source data (`review-room/lessons/T-00NN.json`, regenerated with `docs/v2-all/program/rr2stage.js`).
- `r4-7.js` is untouched (COORD's CORE29-FIX-R47).

**The fixes:**
- **D1, notes about an old story on a new picture:**
  - Each proof note keeps the story it came from.
  - The picture shows only the notes for the story on screen; the count still counts them all.
  - A screen with no story page shows no notes.
- **D2, the generic storybook picture:**
  - **43 twin stories** in t0010 t0022 t0026 t0027 t0030 t0032 t0034 t0043 t0047 t0048 t0052 now use approved library pictures that show the story. t0005 t0014 t0021 t0041 t0050 get the same pictures in their review. Each picture was checked against its question, so none shows the answer. No cut-outs.
  - "Watch me prove it" now uses the first twin that has its own picture. **None of the 8 batch-A pages, nor t0026 t0030 t0047, shows the storybook on Watch me prove it** (screens viewed).
  - **50 twins have no fair library picture.** They are ordered exactly in `docs/art-orders/RR-TWINS.md`: file name, screen, size and prompt for each, and no prompt shows the answer. It is not emailed (no outside messages in this session). Until a picture arrives, those twins keep the storybook picture when they come back after a miss.
- **D3, no sign of more text:** a story box that scrolls shows a fade and a "▼ Scroll down for more" button at its bottom until the end is in view. A tap on the button scrolls the box, and it is a real button that keyboard users can reach. It works on both sizes.
- **D4, a strip picture covered by notes:**
  - On wide screens the picture is never under 150 px.
  - Under 190 px, only the "⭐ n proofs found" count shows (no notes over faces).
- **Phones (D5, routed as existing; fixed here because the rule is the same: choices you can reach at both sizes):**
  - First the picture gets shorter (never under 160 px), then the story letters step from 19 to 17 px, then the choices get one step smaller. Then the picture goes down to 120 px, and last the story scrolls in its own box (never under 120 px, with the cue).
  - It fits again whenever a line comes in after a tap: a choice that loads late, the "not quite" line, Hint or Next.
  - It fits again whenever a new picture loads. Before, the load listener stayed on the first picture only.
- **Hints:** `docs/v2-all/program/hint-answer.js` finds no Review Room hint that holds its answer (it found none before either; t0026 was fixed in ef7531ab3).

**Replay: 16 pages, both sizes** (`core58-look-r1/rdlookv.js` + `robotv.js`, screen-size shots; the meter skips sentences clipped inside a scrolling story box). Numbers are in `core58-look-r1/rrfit-a-replay.json`.
- **All 32 plays reached Done, with 0 fails and 0 page errors.**
- **1366:** 0 of 610 screens have a choice, the story, Hint or Next past 768.
- **390:** 4 of 718 screens have a choice past 844, by 7-39 px (t0032 one, t0014 three).
  - The Next button that comes after an answer is past 844 on 10-20 screens per page. The stage already scrolls the answer line into view, and Next sits right under it.
- **MISTAKES** (`mistakes.js`): 113 found before and after, none in reading.

**Not checked:** sound, a real Chromebook or phone, a person. **I cannot sign this off.** 12/00 (REV-RRFIT-A) or another fresh seat re-looks batch A. session_01DTZeS6fHAK3NWaT6FKnWgp is named for t0026 t0030 t0047.

## Shared integration with COORD's question fix (2026-12-24 ~12:30 UTC)
- **Exact integration commit: `631fa531e`** on `claude/gifted-franklin-3i71t7` = merge of `origin/claude/v2-all` 3bb3d9b6f (which has Meir's 01:07 question fix 00cd901a4: `.rdq` is a heading, read after the instruction) into RR-FIT 97938975c. No conflict: both change `v2/app/reading/rd-room.js` in different lines; `pv.js` is only theirs. **COORD: merging `631fa531e` (or this branch's head) into v2-all is a fast-forward of RR-FIT on top of the current board; nothing else of mine rides along except REV-G-CART-2 notes and the Valley Flood work (separate handoffs).**
- Replay on the merged build, 16 pages × 2 sizes (`core58-look-r1/rrfit-int-replay.json`): 32 plays Done, 0 bad, 0 page errors, 0 fails. 1366: 0 of 606 screens with a choice, story, Hint or Next past 768. 390: 2 of 700 screens with a choice past 844 (t0014 practice 867, check 863); the other 215 low items are the Next button after an answer (the stage scrolls it into view). Matches COORD's local 28 plays 0 errors.
- Still not self-cleared: a fresh reviewer re-looks batch A.
