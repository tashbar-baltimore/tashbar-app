# READING-NOTE: the pinned note no longer carries old answers in reading (2026-12-22)

**Seat:** READING-NOTE, the open fix in the GR-A-TAKE row (STATUS.md, section Q), taken 2026-12-22 19:05 UTC by
session_015qUdthmcFScsd7kKZgphq2. WS1-CONNEC/RD12-FIX (session_01CJTs1fjDA4DPEqJgaU7aDy), its last owner, had been quiet
since 14:10 UTC (two-hour rule). Work branch `claude/focused-ramanujan-edx8rd`, based on `claude/v2-all` 1bc99fbab.

**The fault (Dot/Meir QA 11:00 ET, COORD reproduced):** in reading, `gr-unit.js` wrote every right 3+ word sentence he picked
onto the note and kept the last 4 on every screen. r7-3: the warm-up answer "A small boy fell in the push." stayed pinned
through Watch me, Together, practice, the check and Done. r8-1: "Rabbi Chushiel was freed and opened a yeshiva." stayed from
teach3 through the check, whose story is a different one.

## What changed

1. `v2/app/grammar/gr-unit.js`, the scene's `SC.draw`: in a reading unit (`C.id` starts `rd-`, all 49 reading pages on the
   maker) the note holds only the clue lines he found in the story on screen now:
   - it starts empty whenever the part changes: warm-up (hook, review*) / the taught story (teach*, we*) / practice /
     big moment (big, oops) / mixed / check;
   - on the check and Done it is never drawn, so nothing on the note can answer a check question;
   - an empty note is not drawn at all (no blank paper).
   - A reteach after a check miss (teach/we screens) gets the story's note again; back in the check it is cleared.
   - **Grammar is unchanged:** the note still fills with every sentence he writes (his sentences are the lesson).
2. Same file, `lineOf`: a gap item's `<br>` becomes a space (the note read "Abba tells Eli the plan:We will ...").
3. `v2/app/stage/pv.css`, `@keyframes pvnote`: no scale on the newest line; the note clips its overflow, so the scaled
   line lost its first letter ("\A small boy ..."). The yellow flash stays.

4. `NAMES` (the GR-A-TAKE note from RD-BUILD-5A/2A): Hashem, Ima, Zaidy, Gavi, Choni keep their capital on a sort card or
   first build tile (a card read 'hashem ...'). No grammar lesson builds or sorts a sentence starting with one of them; the
   reading pages that do (r1-4, r1-5, r2-1, r2-2, r2-3, r2-5, r4-1, r4-6, r5-1, r7-2) are in the full run above.
5. **Art placed: `rd7-last-box.webp`** (order R78-1-2, in art/ since 12-22, used by nothing) is now r7-2 "The Last Box"'s story
   scene, hook and Done picture (it showed a math picture of a bookshelf on Done and a blue sefer on the hook). r7-2 untouched
   since 13:48 (RD78-FIX done). Seen at 1366 (Watch me Step 1) and 390 (Done). MISTAKES 0 on r7-2. Catalog row and order row
   updated. Note for its owner: the picture shows Binyamin *after* he changed (holding the old Chumash), on every screen,
   the "before" steps included; it is the story's turning point, as ordered.
   - Not placeable from this session: `rd7-shul-moves.webp` and `rd8-four-captives-map.webp` (Dot's delivery messages are
     not in this session's mailbox); they stay with RD-BUILD-78 / Z-READ as the order row says.

## Checks run (on this branch)

- Robot (`v2/tests/g2-math-pv.js`, G2FAILB, 1366 all right and 390 with misses) on reading r7-3, r8-1 and grammar g3-5,
  g5-38: 0 fails, 8 plays. **Full run (after every change below) on all 49 reading pages on the maker + grammar g2-6,
  g4-11, g5-15, g6-38, both sizes: 105 of 106 plays to Done, 0 page errors.** The one miss (r1-1 at 390 with misses, "no new
  question at check") came with 4 runs in parallel; r1-1 replayed alone: 0 fails at both sizes.
- `node docs/v2-all/program/mistakes.js -v reading/r7-3 reading/r8-1 grammar/g3-5 grammar/g5-38`: 0 found.
- Looked at the robot's screens (1366): r7-3 warm-up note shows its own answer on the warm-up only; Watch me Step 1 has
  no note; the check ("Before Shabbos") has no note. r8-1: the theme line is on the note during Together (same story),
  none on the check (Shloimy's story). g3-5 practice: the note still fills with his sentences.

## Left (not done here)

- **The board preview** still builds the old maker until someone runs the `v2-board` refresh (no publish from this seat).
- **Recheck by Z-READ** (session_013qbMrd6GWMK5zRbBXM4Kb7, owner of r7-3 and r8-1) on the preview, as the GR-A-TAKE row asks.
- **Merge into `claude/v2-all`:** this session may push only its own branch; whoever merges it (MON/COORD, or this session
  once allowed) merges `claude/focused-ramanujan-edx8rd`. Look passes taken on reading pages before this fix are stale.
