# Royal Road look log (Lane 6: look and fix)

Lane 6 plays the whole morning as each made-up user after every merge into `claude/royal-road`, at Chromebook (1366×768) and phone (390×844) size, and writes every problem here with the lane that owns the file.

**How to look:** `node v2/build.js && node tools/royal-look.js --out <dir>` (all five users, both sizes; add `--mode reduce` for "reduce motion", `--mode flat` for no 3D, `--who boy,k,g1,work` for the new made-up boys once Lanes 3 and 4 add them). It films every 2 seconds into one contact sheet per user and size and prints page errors and missing files. Pictures stay out of the project; they go on the preview page.

## HANDOFF (Lane 6)
- **Branch:** `claude/optimistic-cori-uznqdl` (claim `claude/royal-claim-lane6`), made from `claude/royal-road`.
- **Preview page for the HoS:** https://claude.ai/artifact/NBdcKZtUdKenRa6Bn1MW6g (artifact slug ab8be91f-8cde-443d-af5c-4e7cebaef69d; private until shared from its page). Baseline version now; new pictures after each merge.
- **Done:** look after merge aa45388 (Lane 1 split + Lane 4 module; see below). Before that: baseline look of `claude/royal-road` at `a61eadd` (before any lane merged): boy, boy in class, crew boy, staff, parent, both sizes, plus "reduce motion" and no 3D. The look tool `tools/royal-look.js`.
- **Next step:** when `claude/royal-road` moves past aa45388, `git merge origin/claude/royal-road`, rebuild, run the tool, compare with the baseline below (the split must match frame for frame), log what changed, update the preview page.
- **Waits on:** every lane's merges. Until then, nothing in shared code is touched.

## Baseline, 2026-12-18 (`claude/royal-road` at a61eadd, before any lane)
No page errors and no missing files for any user, size or mode.

| # | Where | What a boy (or grown-up) sees | Owner | Status |
|---|---|---|---|---|
| B1 | Chromebook, at the doors | Carved door names are about 9–10 px tall; a Grade 2 boy cannot read them (audit 6). | Lane 2 | open |
| B2 | Chromebook, at the doors | Pointing the mouse at the middle door shows no visible light at film size. | Lane 2 | open |
| B3 | Phone, sign-in and walk | The round arrows show on top of the gold coins as soon as he types, and through the whole walk (audit 9). | Lane 1 | fixed by Lane 1 (f510086), seen aa45388 |
| B4 | Phone, at the doors | "Good morning, PREVIEW" and the money sit on top of the TASHBAR frieze. Same with "reduce motion". | Lane 1 | left as it is by Lane 1 for now: moving the band below the greeting would shrink the door names (B1) |
| B5 | Phone, next door | The name plate of the door he moved to ("My Money", blue ring) sits under the left arrow, half covered. | Lane 1 (arrows) / Lane 2 (names) | Lane 1: could not see it after the arrows fix (arrows at the bottom, names at the frieze); please look again |
| B6 | Phone, back from a hall | Escape (Home) puts him back far down the avenue, not at the doors where he was: names too small, he must walk again. On Chromebook he comes back to a middle spot, also not at the doors. | Lane 1 (camera, `road.js`) | fixed by Lane 1: back Home he stands at the doors, in front of the door he came out of, and it shuts behind him (phone and Chromebook checked) |
| B7 | Staff, both sizes | 7777 walks the full avenue (about 12 s) before Headquarters opens. The HoS wants staff in within 1.5 s. | Lane 1 | fixed by Lane 1: Headquarters open under 2 s at both sizes, seen aa45388 |
| B8 | No 3D, boy | A gold **Start** stands in "My Learning · today: Coming to 2.0" even with nothing assigned. The HoS: the one gold Start is on the Morning Door, and only when he has work. | Lane 3 (Start) / Lane 2 (no-3D look) | open |
| B9 | No 3D, sign-in | A small white keypad card with plain numbers, not the gold coins (audit 10). | Lane 2 | open (planned) |
| B10 | No 3D, boy | The halls are small plain cards with 7 px grey lines under each name. Arrow-up does not open My Learning (it does in 3D). | Lane 2 | open |
| B11 | No 3D, staff on phone | Only a small "ENTER HEADQUARTERS" plate on the painting; easy to miss. | Lane 1 (staff) | fixed by Lane 1: without 3D staff land in Headquarters with clear buttons, seen aa45388 |
| B12 | Speed | Measured again with real bytes: 1.76 MB by 3 s after opening, at both sizes (three.js 655 KB, the page 198 KB, the two gate paintings 376 KB, road.js 89 KB). Under the 2 MB goal; keep it there after the split. | Lane 1 | ok, watch |
| B13 | Phone, My Learning | The gold title "MY LEARNING" on the bright window is hard to read. | Lane 3 | open |

Kept as they are by the HoS (not problems): the "Coming to 2.0" room tiles, the boy's full walk, the gate and the palace as two places, the floating icons, no wrong-code lockout.

## After each merge
(newest first: date, `claude/royal-road` commit, what changed, new problems with their owner, problems closed)

### 2026-12-18 ~06:10 UTC, `claude/royal-road` at aa45388 (Lane 1 split, B6 fix, staff fast path; Lane 4 K-1 castle module and picture order 14)
- Played: boy, boy in class, crew boy, staff, parent at both sizes; boy and staff without 3D. No page errors, no missing files.
- **The split matches:** first screen identical to the baseline (difference 0.000 on Chromebook); the walk, the doors and My Learning look the same (small differences only from where the 2-second frame falls in the walk).
- First screen now about 0.9–1.0 MB (demo school moved out of index.html).
- Closed: B3 (no arrows on the coins or the walk), B6 (back from a hall he stands at the doors, both sizes), B7 (staff in Headquarters under 2 s), B11.
- Still open: B1, B2, B4, B5, B8 (gold Start still shows without 3D, nothing assigned), B9, B10, B13.
- **N1 (new, small): without 3D, opening Headquarters writes `room ring TypeError: Cannot read properties of null (reading 'WebGLRenderer')` to the console** (index.html `openRoom` imports `ring.js` with no three.js). It is caught and the room shows its buttons, so nothing breaks for the user; a guard `if (!T3)` before the import would stop it. Owner: Lane 1 (index.html, staff wing). Not fixed by Lane 6 because index.html is shared.
- Not yet seen: the K-1 castle (`royal/k1.js` is not wired into the page yet, and the preview school has no K or Grade 1 boy). Look again when Lane 4 wires it.
