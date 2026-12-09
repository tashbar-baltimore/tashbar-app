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
-## Next step
1. (Checked 08:25) The 6 rd4-mainidea-* pictures match no order in any branch and no lesson now (no Erie Canal, monarch, umbrella or
   headline text in G4 Reading); another builder is likely making a new G4 main-idea unit. Leave them in Drive for that builder; place
   them only once a lesson for them is on main.
2. The 34 items with no unit (scratchpad todo-nounit.json is gone after a restart: rebuild from the Drive sheet "not yet" rows):
   G2 picture books g2-lemon (F.G2.06), g2-sail (F.G2.04); READ.VOC.L05.02/.07/.08; sign-in door pictures (likely replaced).
3. Retouch or re-order the 4 rule-breakers above (steeples can be painted out; the girl needs a re-order).

026-12-09: Book 1-3 reader published (06:02 publish log: 120 chapters). Live picture check not done: this session cannot reach the live site.

## Next step
Put the pictures that came back for waiting lessons into their lessons (about 96, ordered in `QUEUE.md` and `docs/art-orders/*.md`,
in Drive since 2026-12-01..06, never installed). Per picture: download from Drive, check the picture rules, `install_pic.py` (webp <=1100 px,
<=195 KB + original jpg), put it in the lesson spot its order names only where it fits the lesson as it is now, `node tools/art-catalog.js`
and fill the row, mark the order line DONE. One pull request per few units.
Then: the Code Aleph cast references and the Hidden Library map (11 files, in Drive, not yet in code-aleph art/pics).

## Decisions
- A picture that breaks a rule in a small way is retouched (crosses, holly, a fold seam); the Drive original stays untouched. The HoS is told.
- Swapping a lesson's stand-in picture for its ordered picture does not trip the quality gate (it excuses rules a lesson already breaks on main).

## Open
- 130 "dash-*" game pictures and 26 "01-aleph"-style letter pictures in Drive are not in the app; find which game or lesson they were made for before placing them.
