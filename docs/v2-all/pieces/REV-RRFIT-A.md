# REV-RRFIT-A: fresh look of RR-FIT, batch A (session_01RanvkmNQFv2F4bBDimMPvS, 2026-12-24)

- **Candidate:** `claude/gifted-franklin-3i71t7` at **ef7531ab3** (rd-room.js fold and notes fix, RR8). I built and fixed none of rd-room.js or these lessons.
- **Not looked at by me:** t0026 t0030 t0047. I found their defects (LOOK-RDX5), and CORE29-LOOK-AFTER names session_01DTZeS6fHAK3NWaT6FKnWgp for them.
- **How:** the builder's own robot driver (`handoffs/core58-look-r1/rdlook.js`, with its fold meter), run against a build of the candidate.
  - Shots are taken at **screen size** (fullPage false), so they show the real 768 and 844 views. The driver plays 1366x768 all right and 390x844 with misses.
  - Every screen was viewed: on contact sheets of 16, with 7 screens opened at full size.
  - All of it is emulated Chromium (swiftshader). It is NOT a person and NOT a Chromebook, and there was no audio.

## Robot and fold

| Page | 1366 robot | 1366 screens past 768 | 390 robot | 390 screens past 844 |
|---|---|---|---|---|
| t0010 | Done, 0 fails, 0 errors | 0 of 43 | Done (with misses), 0 fails, 0 errors | 39 of 48 |
| t0027 | Done, 0 fails, 0 errors | 0 of 28 | Done (with misses), 0 fails, 0 errors | 31 of 33 |
| t0032 | Done, 0 fails, 0 errors | 0 of 38 | Done (with misses), 0 fails, 0 errors | 39 of 42 |
| t0034 | Done, 0 fails, 0 errors | 0 of 32 | Done (with misses), 0 fails, 0 errors | 35 of 37 |
| t0052 | Done, 0 fails, 0 errors | 0 of 40 | Done (with misses), 0 fails, 0 errors | 44 of 46 |
| t0022 | Done, 0 fails, 0 errors | 0 of 36 | Done (with misses), 0 fails, 0 errors | 40 of 42 |
| t0043 | Done, 0 fails, 0 errors | 0 of 39 | Done (with misses), 0 fails, 0 errors | 42 of 44 |
| t0048 | Done, 0 fails, 0 errors | 0 of 42 | Done (with misses), 0 fails, 0 errors | 47 of 49 |

## What passes (RR-FIT's own goal)

- **At 1366,** the question, the choices, Hint and Next sit above 768 on every screen of all 8 pages (0 of 298).
- **The story is readable** under the picture: full-size views of t0010 037, t0027 012, t0022 034, t0034 003 and t0043 024 show story and choice text of about 17-20 px.
- **The proof notes grow** with a count ("11 proofs found"). They **never show in the check**: every check screen of all 8 pages was viewed with no notes.
- **Nothing covers the choices** at 1366. The "10 in a row" toast sits over the top bar only.
- **Phones are stacked as before,** with the newest note only.

## Defects for the owner (session_0185JPkz9NQxTgRGsGV4c2vT, row CORE29-FIX-RR8). I fix nothing in rd-room.js.

1. **D1, new with RR-FIT: notes from earlier passages are pinned on a new passage's picture.** All 8 pages, in Together and Try it. When the passage changes, the notes about the old passage stay on the new picture.
   - Examples:
     - **t0010 practice 037:** Yaakov's flower-pot story shows "He could wipe it up and say nothing." (Moshe's story) and "Nobody saw him. He gave it to the gabbai." (Shloimy's).
     - **t0032 we10 020:** the camel article shows notes about a cloudy night in Baltimore and about Simcha Blass.
     - **t0048 practice 033:** the storm picture shows the kettle and sunny-morning notes.
   - **Fix idea:** clear the pinned notes when the passage text changes (keep the count). Or pin only proofs from the passage on screen.
2. **D2, still there from the old defect ("a generic picture on most screens"):** the golden-book placeholder picture (`/pics/...golden book`) is the picture on every "Watch me prove it" screen (teach2) of all 8 pages, and on several practice and check passages:
   - t0010: 033-036, 046-048
   - t0022: 027-033
   - t0032: 028-031, 042-043
   - t0034: 027-030
   - t0052: 026-029
   - t0043: 027-033, 039-040
   - t0048: 029-032
   - The notes then sit on the placeholder, not on the story's scene.
3. **D3, new with RR-FIT: the long-passage scroll box gives no sign that there is more text.** It is `overflow-y:auto` with no fade, arrow or "more" line, and ChromeOS hides overlay scrollbars until hover. The text is cut mid-line:
   - **t0022 check 034:** "KALMAN: (smiling) Hold the bench, I'm lighter than you..." is cut at the box edge.
   - **t0043 practice 024:** the polio article runs past the box.
   - A boy can answer without seeing the rest of the play or article. **Fix idea:** a fade with "Scroll for more" at the bottom while the box is not scrolled to its end.
4. **D4, minor, new with RR-FIT: on the longest passages the picture shrinks to a strip about 100 px tall** that crops faces, and one or two notes then cover most of it (t0043 024, t0027 012 and 016, t0022 021-026). The scene he grows is hard to see there.
5. **Phones (existing, NOT a change by RR-FIT; the handoff says phones are unchanged):** at 390, 30-47 screens per page run past 844, and the choices are below the fold in Try it and the check (e.g. t0010 039 and 044). It is listed so COORD can route it. It does not block RR-FIT.

## Not checked

- **Narration overlap:** there is no audio in the emulated browser.
- **Real touch, a real Chromebook, and a person.**

## Result

- **NOT PASSED as a look.** No `look.js add`, and no needs-fix row cleared: D1 and D3 are new problems from the fix, and D2 remains.
- **The fit at 1366 passes.**
- The 5 needs-fix rows (t0010 t0027 t0032 t0034 t0052) get these findings as `rrfit_look`.
- After the owner fixes D1-D3, any seat that neither built nor found these may re-look. I may re-look batch A, since I built none of it.
