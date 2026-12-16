# Picture lead: handoff (HoS 2026-12-09)

HoS: "I need you to be in charge of pictures ... make sure that they go live in the app ... keep a lookout in the drive for more ...
request pictures that you think would enhance the app ... beefing up our library and adding pictures throughout the app to lessons
that you think would be enhanced with a good picture." And: "They don't necessarily need to be in the app library. They need to be
in our Drive library, so that we can put them into the app appropriately." Orders go by email to the image account khaver.meir@gmail.com.

## Where things are
- **Drive art folder ("Tashbar Art Inbox")**, id `1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W`: every picture the image account sends. This is the picture library.
- **Drive list of it:** "Picture library: every picture in Tashbar Art Inbox, and where it is in the app"
  (https://docs.google.com/spreadsheets/d/11GcAj4fDqYfJJC3o12Sxz_e04ePVNoW_XQB86MbrUgE). Made 2026-12-09: 1,311 pictures, 898 in the app, 413 not yet.
  Remake it after each batch (the scratch script builds it from a Drive listing + `art/pics` + the order files).
- **App library:** `art/` (rules `art/README.md`). A picture goes in only when a lesson or screen uses it.
- **Code Aleph pictures:** the private repository `tashbar-baltimore/code-aleph`, `art/pics` + `art/web` (run `tools/layout/web_pics.py`); the app reader
  shows a picture as soon as it is there, at the next publish. Orders: `art/orders/ORDER-NN.md` there.
- **Check every 2 hours:** scheduled task "Pictures: bring in new art, send picture orders" (this session).

## Done
- 2026-12-09: Code Aleph Book 1: 113 of 115 pictures + cover in code-aleph (Book 2, 5 covers too). Fixed against the rules: crosses painted out
  (ch26-3, ch29-1), holly berries out (ch32-2), an unclear figure faded (ch8-empty-wall), the print fold seam out of 14 spreads.
  Order 30 (ca-b1-ch15-1, ca-b1-ch9-3) emailed to the image account.
- 2026-12-09: Drive picture list made (above).
-- 2026-12-09 20:30: Order 30 back; Code Aleph Book 1 has all 115 chapter pictures + cover in code-aleph (live at the next publish).
  Print note: in ca-b1-ch15-1 Zeidy's face is about 7% left of the spread's middle; the designer should check the fold.

- 2026-12-10: 13 returned reading pictures live (#1419; G4 READ.LIT x10, G5 READ.FLU x3; newsboy sign blurred). Took over from the
  quiet "seat-pictures" session (session_013qb..., unreachable). Still open: read-lit-chanukah-bubby (candles visible; story says missing:
  re-order), read-lit-soup-neighbor, read-lit-science-fair-volcano, read-lit-chain-of-events (cards rebuilt; no spot now).
  world-* pictures in Drive belong to the Academy builder (branch sweet-euler); ycw-/ycb-/core-* uploads are copies of art/ already in the app.

## Next step
1. (Checked 08:25) The 6 rd4-mainidea-* pictures match no order in any branch and no lesson now (no Erie Canal, monarch, umbrella or
   headline text in G4 Reading); another builder is likely making a new G4 main-idea unit. Leave them in Drive for that builder; place
   them only once a lesson for them is on main.
2. The 34 items with no unit (scratchpad todo-nounit.json is gone after a restart: rebuild from the Drive sheet "not yet" rows):
   G2 picture books g2-lemon (F.G2.06), g2-sail (F.G2.04); READ.VOC.L05.02/.07/.08; sign-in door pictures (likely replaced).
3. Re-order 2026-12-09 12:30 came back 2026-12-10 14:44: all 5 checked (no steeples, boy reads as a boy, exactly 5 cups)
   and placed as openings: WRIT.PARA.L06.07, WRIT.PARA.L05.21, SS.HIST.L06.01, READ.LIT.L06.03, READ.COMP.L06.07.
4. G5 READ.FLU batch (QUEUE G5-READ.FLU-6..15) came 2026-12-10 14:34-14:49 and is placed: L06.16 hook+Try 2, L06.17 hook+Try 1,
   L06.18 Learn 1+Try 3 (chess hook kept: its words are about chess), L06.19 hook+Try 1, L06.20 hook, L06.22 Try 2 (trench hook from #1417 kept).
5. read-lit-chanukah-bubby re-ordered 2026-12-10 (same thread): menorah EMPTY, Refael with empty box, Yaakov with the bag in his coat.
   When it comes: READ.LIT.L05.03 hook (U_G4_READ_LIT.html), 1100x620.
6. 2026-12-10 20:23 check: Code Aleph Order 25 cast refs (7 of 8) filed in code-aleph art/pics + web (1d03974).
   Still to come: ca-cast-book6-uri-ages. game-*/garden-tex-* uploads of 19:32 belong to game builders: left alone.
7. 2026-12-11 02:23: ordered 4 G4 READ.COMP openings (QUEUE PL-G4RC-1..4: L05.05, .06, .08, .09; L05.07 skipped: a picture gives away the riddle).
   When they come: replace the hook's scene m with the photo, keep the scene's t as cap (L05.09's quote line matters).
   (That gap count was wrong: it missed hooks whose photo comes from a helper such as CH(n) in U_G4_READ_LIT. See item 9.)
8. 2026-12-11 14:23: G4 READ.COMP L05.05/.06/.08/.09 and READ.LIT.L05.03 (chanukah-bubby, re-made) placed.
   L05.05 and L05.09 hook t now carries the line the old scene showed (a caption does not show on the opening).
   Code Aleph: ca-b3-cover, ca-b4-cover (ORDER-03) and ca-cast-book6-uri-ages filed; they go live with the next publish.
   The -alt versions stay in Drive. game-tower-* files in the inbox belong to a game builder (no order in QUEUE): left alone.
9. 2026-12-11 20:23: re-counted hooks with no photo (counting helper calls like CH(n) as photos). G4 READ.LIT and G7 WRIT.PARA have none
   missing (L05.05 waits on read-lit-soup-neighbor, ordered 11-30). G2 READ.PHON hooks are word tasks with kpic picture words: no order.
   Ordered 11 openings (QUEUE PL-WR-1..11): G3 WRIT.ESSAY L04.01-.06 and G2 WRIT.PARA L03.04, .05, .06, .15, .16. Email sent 20:40 UTC.
   When they come: add m:{type:'photo',...,w:1100,h:825} to the hook (G3 WRIT.ESSAY is JSON style; G2 WRIT.PARA is JS style); keep the hook t.
   Remaining small gaps (1-5 each) are mostly math units; order only where a picture helps the question.
10. 2026-12-11 22:23: all 11 PL-WR pictures came back (20:40), passed the picture rules, placed in their hooks (1100x825).
   WRIT.ESSAY.L04.04: the scene held the jumbled tortoise facts, so they moved into hook t ("Yehoshua's page: ...").
11. 2026-12-12: paused the 2-hour check over Shabbos (04:23 to 23:40 UTC), then turned it back on.
   Ordered 5 more openings (QUEUE PL-WR-12..16): READ.VOC L04.04, .05, .07; LANG.GRAM.L05.03; MATH.MEAS.L04.05. Email sent 23:45 UTC.
   When they come: L05.03 and MEAS L04.05 have a scene m; move its t into the hook t before replacing m with the photo.
   These QUEUE rows are on the work branch only; they go in with the pull request that places the pictures.
   Skipped (the m is the task itself, or Ima is in the scene): LANG.GRAM.L05.02, LANG.MECH L04.03/.05, math area/rect models.
12. 2026-12-13 02:23: PL-WR-12..16 came back (00:41), passed the picture rules, placed. LANG.GRAM.L05.03 and MATH.MEAS.L04.05 scene lines moved into hook t.
   No orders are open now. Remaining gaps: lessons whose hook m is the task itself (math models, tiles, Cleveland Ohio); leave those.
13. 2026-12-13 12:23: found Code Aleph orders never filled: ORDER-20..23 (Book 5 Ch 1-40, 135 pictures, sent 12-03 by Builder-RZHT)
   and ORDER-29 (Book 7 Ch 1-27, 54 pictures, sent 12-09 from another account). None in the Art Inbox (only ca-b5-cover); no thread here.
   Book 5 PICTURES.md changed 12-09 (final-round rewrites), so 20-23 are out of date. Emailed the image account 12:40 UTC:
   did they arrive; do NOT start 20-23; go ahead with 29 if it arrived.
   Next: rebuild the Book 5 order from books/book-5/PICTURES.md (code-aleph tools/layout/pictures_to_order.py) and send it in batches
   of about 20; re-send Order 29 if the image account says it never came.
14. 2026-12-13 14:23: the image account has Orders 20-23 and 29. 20-23 are set aside; 29 is queued (their image service hit a usage limit).
   I approved the 4 Book 7 cast refs in the thread so all 54 can go ahead.
   Sent ORDER-31 (Book 5 Ch 1-10, 20 pictures, fresh from the rewritten chapters; prompts in an attached ORDER-31.txt, references as web JPGs).
   How: /tmp scratchpad fresh_order.py = pictures_to_order.py that ignores ORDER-20..23.json; then make_order.py; attachments must be copied to the scratchpad.
   Next: when 31 comes back, file it and send Book 5 Ch 11-20 as ORDER-32 the same way (then 21-30, 31-40).

## Decisions
- A picture that breaks a rule in a small way is retouched (crosses, holly, a fold seam); the Drive original stays untouched. The HoS is told.
- Swapping a lesson's stand-in picture for its ordered picture does not trip the quality gate (it excuses rules a lesson already breaks on main).

## Open
- 130 "dash-*" game pictures and 26 "01-aleph"-style letter pictures in Drive are not in the app; find which game or lesson they were made for before placing them.
- 2026-12-13 23:32 UTC: the image account sent Midbar Dash order 8's first part by email (4 Ari action strips, 4 Zeidy poses, transparent PNGs) and holds the other boys' strips until someone checks Ari in the game. That check belongs to the Midbar Dash builder (#925), not the picture lead; the HoS was told. Checks 22:23 and 00:23: no Code Aleph (ca-) files yet for Orders 29/31.
- 2026-12-15 14:23 UTC: no Code Aleph files for Orders 29/31 since 12-13 (checked every 2 hours). Sent one short status email on the orders thread asking for a date and whether anything blocks them. Next: wait for their answer; file pictures when they land.
- 2026-12-16 18:30 UTC: HoS ended this chat. The 2-hour picture check (trig_01FWmSuSyeL6LAzYSJo1azAc) is paused, not deleted. Open: Code Aleph Orders 29 (Book 7) and 31 (Book 5 Ch 1-10) not started by the image account; status email 12-15 unanswered; HoS asked to nudge them. Midbar Dash order 8 Ari strips wait for the game builder's check. Next picture lead: re-enable the check, file ca-b5/ca-b7 pictures when they land (steps in the check's prompt), then send Book 5 Ch 11-20 as ORDER-32.
