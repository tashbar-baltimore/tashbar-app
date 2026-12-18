# Royal Road look log (Lane 6: look and fix)

Lane 6 plays the whole morning as each made-up user after every merge into `claude/royal-road`, at Chromebook (1366×768) and phone (390×844) size, and writes every problem here with the lane that owns the file.

**How to look:** `node v2/build.js && node tools/royal-look.js --out <dir>` (all five users, both sizes; add `--mode reduce` for "reduce motion", `--mode flat` for no 3D, `--who boy,k,g1,work` for the new made-up boys once Lanes 3 and 4 add them). It films every 2 seconds into one contact sheet per user and size and prints page errors and missing files. Pictures stay out of the project; they go on the preview page.

## HANDOFF (Lane 6)
- **Branch:** `claude/optimistic-cori-uznqdl` (claim `claude/royal-claim-lane6`), made from `claude/royal-road`.
- **Preview page for the HoS:** https://claude.ai/artifact/NBdcKZtUdKenRa6Bn1MW6g (artifact slug ab8be91f-8cde-443d-af5c-4e7cebaef69d; private until shared from its page). Baseline version now; new pictures after each merge.
- **Done:** baseline look of `claude/royal-road` at `a61eadd` (before any lane merged): boy, boy in class, crew boy, staff, parent, both sizes, plus "reduce motion" and no 3D. The look tool `tools/royal-look.js`.
- **Next step:** when `claude/royal-road` moves (Lane 1's "SPLIT DONE" first), `git merge origin/claude/royal-road`, rebuild, run the tool, compare with the baseline below (the split must match frame for frame), log what changed, update the preview page.
- **Waits on:** every lane's merges. Until then, nothing in shared code is touched.

## Baseline, 2026-12-18 (`claude/royal-road` at a61eadd, before any lane)
No page errors and no missing files for any user, size or mode.

| # | Where | What a boy (or grown-up) sees | Owner | Status |
|---|---|---|---|---|
| B1 | Chromebook, at the doors | Carved door names are about 9–10 px tall; a Grade 2 boy cannot read them (audit 6). | Lane 2 | open |
| B2 | Chromebook, at the doors | Pointing the mouse at the middle door shows no visible light at film size. | Lane 2 | open |
| B3 | Phone, sign-in and walk | The round arrows show on top of the gold coins as soon as he types, and through the whole walk (audit 9). | Lane 1 | fixed by Lane 1 (f510086c1): the arrows show only while he stands at the doors |
| B4 | Phone, at the doors | "Good morning, PREVIEW" and the money sit on top of the TASHBAR frieze. Same with "reduce motion". | Lane 1 | open |
| B5 | Phone, next door | The name plate of the door he moved to ("My Money", blue ring) sits under the left arrow, half covered. | Lane 1 (arrows) / Lane 2 (names) | Lane 1: could not see it after the arrows fix (arrows at the bottom, names at the frieze); please look again |
| B6 | Phone, back from a hall | Escape (Home) puts him back far down the avenue, not at the doors where he was: names too small, he must walk again. On Chromebook he comes back to a middle spot, also not at the doors. | Lane 1 (camera, `road.js`) | fixed by Lane 1: back Home he stands at the doors, in front of the door he came out of, and it shuts behind him (phone and Chromebook checked) |
| B7 | Staff, both sizes | 7777 walks the full avenue (about 12 s) before Headquarters opens. The HoS wants staff in within 1.5 s. | Lane 1 | fixed by Lane 1 (f510086c1): staff go straight into Headquarters with one short fade (0.8–1.0 s here); back Home they stand at its door |
| B8 | No 3D, boy | A gold **Start** stands in "My Learning · today: Coming to 2.0" even with nothing assigned. The HoS: the one gold Start is on the Morning Door, and only when he has work. | Lane 3 (Start) / Lane 2 (no-3D look) | open |
| B9 | No 3D, sign-in | A small white keypad card with plain numbers, not the gold coins (audit 10). | Lane 2 | open (planned) |
| B10 | No 3D, boy | The halls are small plain cards with 7 px grey lines under each name. Arrow-up does not open My Learning (it does in 3D). | Lane 2 | open |
| B11 | No 3D, staff on phone | Only a small "ENTER HEADQUARTERS" plate on the painting; easy to miss. | Lane 1 (staff) | fixed by Lane 1 (f510086c1): staff go straight into Headquarters with no 3D too |
| B12 | Speed | Measured again with real bytes: 1.76 MB by 3 s after opening, at both sizes (three.js 655 KB, the page 198 KB, the two gate paintings 376 KB, road.js 89 KB). Under the 2 MB goal; keep it there after the split. | Lane 1 | ok, watch |
| B13 | Phone, My Learning | The gold title "MY LEARNING" on the bright window is hard to read. | Lane 3 | open |

Kept as they are by the HoS (not problems): the "Coming to 2.0" room tiles, the boy's full walk, the gate and the palace as two places, the floating icons, no wrong-code lockout.

## After each merge
(newest first: date, `claude/royal-road` commit, what changed, new problems with their owner, problems closed)
