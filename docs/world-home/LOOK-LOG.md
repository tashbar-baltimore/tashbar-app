# Royal Road look log (Lane 6: look and fix)

Lane 6 plays the whole morning as each made-up user after every merge into `claude/royal-road`, at Chromebook (1366×768) and phone (390×844) size, and writes every problem here with the lane that owns the file.

**How to look:** `node v2/build.js && node tools/royal-look.js --out <dir>` (all five users, both sizes; add `--mode reduce` for "reduce motion", `--mode flat` for no 3D, `--who boy,k,g1,work` for the new made-up boys once Lanes 3 and 4 add them). It films every 2 seconds into one contact sheet per user and size and prints page errors and missing files. Pictures stay out of the project; they go on the preview page.

## HANDOFF (Lane 6)
- **Branch:** `claude/optimistic-cori-uznqdl` (claim `claude/royal-claim-lane6`), made from `claude/royal-road`.
- **Preview page for the HoS:** https://claude.ai/artifact/NBdcKZtUdKenRa6Bn1MW6g (artifact slug ab8be91f-8cde-443d-af5c-4e7cebaef69d; private until shared from its page). Version 1797580521-b46b: "Now" after all five lanes (Morning Door, garden, K-1 castle) and "Before". New pictures after each merge.
- **Done:** looks after merges ed06056 (Lanes 3 and 4), 709e0f4 (Lanes 2 and 5) and aa45388 (Lane 1 split, Lane 4 module); see below. Before that: baseline look of `claude/royal-road` at `a61eadd` (before any lane merged): boy, boy in class, crew boy, staff, parent, both sizes, plus "reduce motion" and no 3D. The look tool `tools/royal-look.js`.
- **Next step:** when `claude/royal-road` moves past 934fd0d, `git merge origin/claude/royal-road`, rebuild, run the tool, compare with the baseline below (the split must match frame for frame), log what changed, update the preview page.
- **Paused (2026-12-18 11:35 UTC):** three check-ins (08:59, 10:02, 11:33) found no new merge into `claude/royal-road`, so Lane 6 stopped scheduling them (save-credits rule). Whoever merges next, or a new Lane 6 session, restarts the looks.
- **Waits on:** the lanes' fixes for the open items: Lane 1 (B5, N1, N12), Lane 2 (B1 measure, N3), Lane 3 (B8 without 3D, B13, N6 keyboard, N7 phone Start), Lane 4 (N8-N11), Lane 5 (N2).
- **To run the next look:** `git merge origin/claude/royal-road`, `node v2/build.js`, `node tools/royal-look.js --who <users the merge touches>` (codes in the tool: boy 8888, class 1111, crew 2222, staff 7777, parent 5555, work 6666, k 3333, g1 4444; `--mode flat` / `--mode reduce` when those parts change). Check the open items above, log under "After each merge", update the preview page (artifact slug ab8be91f-8cde-443d-af5c-4e7cebaef69d; its pictures are made at scale 2 and are not stored in the project), push, merge back into `claude/royal-road`. Taps on the 3D picture cannot be driven in this test browser; use keys or the buttons' own click.

## Baseline, 2026-12-18 (`claude/royal-road` at a61eadd, before any lane)
No page errors and no missing files for any user, size or mode.

| # | Where | What a boy (or grown-up) sees | Owner | Status |
|---|---|---|---|---|
| B1 | Chromebook, at the doors | Carved door names are about 9–10 px tall; a Grade 2 boy cannot read them (audit 6). | Lane 2 | nearly fixed by Lane 2: at the doors the capitals now measure 17–18 px by Lane 6 (dark letter rows on a 1366×768 frame); Lane 2 measures 19–21 px. Goal 18 px: agree on the measure, then a touch bigger if needed |
| B2 | Chromebook, at the doors | Pointing the mouse at the middle door shows no visible light at film size. | Lane 2 | fixed by Lane 2: the door he points at lights and its leaves part with gold light (seen 709e0f4) |
| B3 | Phone, sign-in and walk | The round arrows show on top of the gold coins as soon as he types, and through the whole walk (audit 9). | Lane 1 | fixed by Lane 1 (f510086), seen aa45388 |
| B4 | Phone, at the doors | "Good morning, PREVIEW" and the money sit on top of the TASHBAR frieze. Same with "reduce motion". | Lane 1 | left as it is by Lane 1 for now: moving the band below the greeting would shrink the door names (B1) |
| B5 | Phone, next door | The name plate of the door he moved to ("My Money", blue ring) sits under the left arrow, half covered. | Lane 1 (arrows) / Lane 2 (names) | Lane 1: could not see it after the arrows fix (arrows at the bottom, names at the frieze); please look again |
| B6 | Phone, back from a hall | Escape (Home) puts him back far down the avenue, not at the doors where he was: names too small, he must walk again. On Chromebook he comes back to a middle spot, also not at the doors. | Lane 1 (camera, `road.js`) | fixed by Lane 1: back Home he stands at the doors, in front of the door he came out of, and it shuts behind him (phone and Chromebook checked) |
| B7 | Staff, both sizes | 7777 walks the full avenue (about 12 s) before Headquarters opens. The HoS wants staff in within 1.5 s. | Lane 1 | fixed by Lane 1: Headquarters open under 2 s at both sizes, seen aa45388 |
| B8 | No 3D, boy | A gold **Start** stands in "My Learning · today: Coming to 2.0" even with nothing assigned. The HoS: the one gold Start is on the Morning Door, and only when he has work. | Lane 3 (Start) / Lane 2 (no-3D look) | fixed in 3D by Lane 3 (seen ed06056). **Still open without 3D:** a plain boy (no work) still gets the "My Learning · today: Coming to 2.0" card with a gold Start over the middle door. Lane 3 (the Start rule) with Lane 2 (`plain.js`) |
| B9 | No 3D, sign-in | A small white keypad card with plain numbers, not the gold coins (audit 10). | Lane 2 | fixed by Lane 2: no 3D now has the gold coins on the painting (seen 709e0f4) |
| B10 | No 3D, boy | The halls are small plain cards with 7 px grey lines under each name. Arrow-up does not open My Learning (it does in 3D). | Lane 2 | mostly fixed by Lane 2: painted door buttons with big names; arrow-up opens My Learning on Chromebook. See N3, N4 |
| B11 | No 3D, staff on phone | Only a small "ENTER HEADQUARTERS" plate on the painting; easy to miss. | Lane 1 (staff) | fixed by Lane 1: without 3D staff land in Headquarters with clear buttons, seen aa45388 |
| B12 | Speed | Measured again with real bytes: 1.76 MB by 3 s after opening, at both sizes (three.js 655 KB, the page 198 KB, the two gate paintings 376 KB, road.js 89 KB). Under the 2 MB goal; keep it there after the split. | Lane 1 | ok, watch |
| B13 | Phone, My Learning | The gold title "MY LEARNING" on the bright window is hard to read. | Lane 3 | open |

Kept as they are by the HoS (not problems): the "Coming to 2.0" room tiles, the boy's full walk, the gate and the palace as two places, the floating icons, no wrong-code lockout.

## After each merge
(newest first: date, `claude/royal-road` commit, what changed, new problems with their owner, problems closed)

### 2026-12-18 ~14:30 UTC, takeover fixes (branch `claude/cool-knuth-roospq`, merged with Lane 2's order 13)
- Closed (seen at both sizes, no page errors): B8, N5, B13, N6, N7, N3, N1, N8, N9, N10, N11. Details in the prompt's HANDOFF ("Open look-log items").
- Still open: B1 (measure again), B4 (left as is), B5 (look again), N2 (small; looked fine at the doors), N12.

### 2026-12-18 ~09:05 UTC, staff Give Work (no new merge; `claude/royal-road` still at the 08:00 commit)
- Staff 7777, Give Work in Headquarters, at both sizes (without 3D, where the buttons can be driven): pick a class, two lessons, then "Does he have to do it?" with **Core: he has to do it** / **Add-on: he can do it** for each lesson, Core already chosen for math and reading. Give work shows "Core: Gave 2 lessons to 4 boys, due Friday, Dec 18." with Take it back. One gold button (Give work). No money shown. No page errors.
- **N12 (small, older than today's work):** under "My own lessons and worksheets", each card shows its picture about 320 px tall on a Chromebook, half the panel, so a teacher scrolls far for each lesson. A small picture would do. Owner: whoever owns Give Work (Lane 1 staff wing, with Lane 3).
- When a teacher mixes Core and Add-on in one give, check that the note names both (only all-Core was tried).

, `claude/royal-road` at 1759c60 (Lane 5: the last sound hooks)
- Boy with work and K boy at both sizes: no page errors, no missing files; the pictures look the same as at ed06056. Sound itself not checked (pictures cannot show it).

### 2026-12-18 ~07:45 UTC, `claude/royal-road` at ed06056 (Lane 3: Morning Door, today's garden, Give Work core/add-on; Lane 4: K-1 castle wired in)
- The preview codes changed (`v2/app/demo.js`): 6666 a boy with work today, 3333 a Kindergarten boy, 4444 a Grade 1 boy, 8888 (any other) a plain boy. `tools/royal-look.js` updated to match.
- Played: boy with work, plain boy, K boy, Grade 1 boy at both sizes; into My Path on the K castle (Chromebook) and the Grade 1 castle (phone). No page errors, no missing files. First screen 0.9–1.1 MB.
- **Good:** the gold Start on the Morning Door step (only with work); the My Learning garden with core pieces haloed and add-ons above; a plain boy has no Start. K castle: My Jar and My Path, a gold Start on the step, the path with the done stone (star), the next stone glowing, the rest locked. Grade 1 boy with nothing assigned: no Start, three stones with gold locks, no "Coming to 2.0".
- **N6 (Lane 3, keyboard, real): with work today, arrow-right then arrow-left leaves the keyboard focus on My Money while the palace turns back to My Learning; arrow-up or Enter then opens My Money.** Cause: `body.haswork` hides `.tag[data-door="@today"]` (index.html line 111), so the arrow handler (line 1379) finds no `[data-go]` to focus. Fix: in that handler, when `id === '@today'` and the body has `haswork`, focus the Start in `#mstep`. Checked with a script at both sizes: 8888 goes bank → @today → library; 6666 goes bank → bank → library.
- **N7 (Lane 3, phone):** the gold Start stays in the middle of the bottom when he swipes to another door, so it sits under My Money (and comes back with him to My Money's door). On a phone it should show only while the middle door is in front, or move with it.
- **N8 (Lane 4):** the K-1 castle's third door (red, right) has an empty name plate and does nothing. A blank plate on a door looks unfinished to a boy: a name, a picture plate, or no plate.
- **N9 (Lane 4, phone):** on a phone the top third of the castle and of the path is a blurred, stretched copy of the picture (dome and flowers out of focus) above the sharp part. Use a taller crop or the sky.
- **N10 (Lane 4, Chromebook):** on the path, the top stone is cut off by the top edge of the screen.
- **N11 (Lane 4, small):** on the K castle, arrow-up does not go through the door (arrows and Enter do on the palace). Touch and mouse work.
- My Learning garden labels: on a Chromebook the piece names are about 15 px and the kind (MATH, SCIENCE) about 11 px; on a phone they are large. Readable; Lane 3 may want the names a little bigger to match the 18 px door names.
- Lane 6's test browser cannot drive taps on the 3D picture (a door tap does nothing there even for a plain boy), so taps on the 3D Start and doors are not checked by Lane 6; keys and the Start's own button were.
- No 3D, checked after: the boy with work gets the Start on the step and the garden opens; the K castle and path work the same; a plain boy still gets the gold Start card (B8, still open without 3D). Not seen: Give Work's new Core/Add-on choice in Headquarters.

### 2026-12-18 ~07:00 UTC, `claude/royal-road` at 709e0f4 (Lane 2 palace: names, life, lawns, no-3D look; Lane 5 sound)
- Played: boy, boy in class, staff, parent at both sizes; boy and staff without 3D; boy on phone with "reduce motion". No page errors, no missing files (only N1's caught console line without 3D).
- First screen 0.9–1.1 MB.
- Closed: B2, B9. Nearly: B1 (17–18 px by my measure). Mostly: B10.
- Still open: B4 (left as is by Lane 1), B5 (phone: the door name plate under the left arrow), B8 (gold Start, nothing assigned), B13, N1.
- **N2 (Lane 5, small):** on a phone the speaker button sits in the middle of the top bar, between the money and Sign out, and during the walk it sits on the TASHBAR name. The plan says "beside Sign out".
- **N3 (Lane 2, small):** no 3D on a phone: the first arrow-right only lights the door and does not move; arrow-left then moves to My Library. Keys should move one door each press, both ways.
- **N4 (Lane 3 / Lane 2):** no 3D, inside My Learning: 17 small chips in two rows at the bottom (Kodesh, Chumash Lab, ... Building) with words about 8 px tall on a Chromebook. Too small to read. Lane 3's garden of work will replace this; until then bigger chips.
- **N5 (Lane 3 / Lane 2):** no 3D, at the doors: the "My Learning · today: Coming to 2.0" card with its gold Start sits over the bottom of the middle door on both sizes (part of B8).
- Not seen: motion and sound (stills cannot show them; Lane 2 and Lane 5 checked their own); the K-1 castle (not wired yet).

### 2026-12-18 ~06:10 UTC, `claude/royal-road` at aa45388 (Lane 1 split, B6 fix, staff fast path; Lane 4 K-1 castle module and picture order 14)
- Played: boy, boy in class, crew boy, staff, parent at both sizes; boy and staff without 3D. No page errors, no missing files.
- **The split matches:** first screen identical to the baseline (difference 0.000 on Chromebook); the walk, the doors and My Learning look the same (small differences only from where the 2-second frame falls in the walk).
- First screen now about 0.9–1.0 MB (demo school moved out of index.html).
- Closed: B3 (no arrows on the coins or the walk), B6 (back from a hall he stands at the doors, both sizes), B7 (staff in Headquarters under 2 s), B11.
- Still open: B1, B2, B4, B5, B8 (gold Start still shows without 3D, nothing assigned), B9, B10, B13.
- **N1 (new, small): without 3D, opening Headquarters writes `room ring TypeError: Cannot read properties of null (reading 'WebGLRenderer')` to the console** (index.html `openRoom` imports `ring.js` with no three.js). It is caught and the room shows its buttons, so nothing breaks for the user; a guard `if (!T3)` before the import would stop it. Owner: Lane 1 (index.html, staff wing). Not fixed by Lane 6 because index.html is shared.
- Not yet seen: the K-1 castle (`royal/k1.js` is not wired into the page yet, and the preview school has no K or Grade 1 boy). Look again when Lane 4 wires it.
