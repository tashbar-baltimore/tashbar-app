# Extras HANDOFF


> **NOTHING GOES LIVE (HoS 2026-12-14):** "Nothing's going live yet ... this stuff's all going into 2.0, but nothing's going live yet until we authorize it, until we see the full thing." Extras work never gets a pull request. It stays on its branch and in the Extras Review Room. When the HoS has seen a full course and authorizes it, it goes into 2.0 his way. (Pull request #1457, with the six Woodshop pictures and these docs, had already merged by itself before he said this. It changed nothing boys see.)
**Updated 2026-12-14. In charge: Claude on account 03 (branch `claude/charming-shannon-e36b4o`; it holds everything from `claude/gifted-darwin-v7advy`).**
Board (people review here): https://claude.ai/artifact/6ceRvfGZBcnc82XEN8sQgd
Extras Review Room (play the lessons): https://claude.ai/artifact/YJAqtTeGN8ykvh118UrNxw (source: `review-room/index.html`; republish with the claude-artifacts tools, slug `fd710229-4168-4863-9356-bb8f96f14058`, from account 03)

## Done
- Inventory: 316 lessons, 26 courses (`inventory-1.0.json`). The first pull request (#1454) is merged.
- Board: the six steps, the course table, the standard plus the HoS bar ("exciting, full of pictures, very clear commands, learn the skill, walk away with something real"), the decisions, and how to help.
- Woodshop: all 6 lessons plus Trades VOC.SAFE and VOC.MEAS audited (`WOOD.md`, board). Course planned as 7 lessons.
- Woodshop lesson 2, **Measure Twice**, built and in the Review Room: a working tape measure (hook it, pull it, read it), a close-up of the board's end, a "Who's right?" with sight lines, a "what went wrong", a check with no hints, and Yosef's stepped shelf, which gets built board by board. It played to the end at 1366×768 and 390 px with no errors.
- Canteen Crew audited and planned (`CREW.md`, board).
- All 6 ordered Woodshop pictures arrived from the image account (2026-12-13), each checked against its order and added to `art/` with catalog rows (`wood-shop-ready-boy`, `wood-shop-unsafe-bench`, `wood-sanding-block-hands`, `wood-nail-clothespin`, `wood-bit-beside-screw`, `wood-book-stand-done`). Every Woodshop picture is now in; nothing is waiting on an order. (Pixabay was searched first: it had none of these scenes.)
- Woodshop lesson 1, **Safety First**, built and in the Review Room: learn the four checks on a boy drawn in code (eyes, ears, sleeves, strings), watch me on the real picture, a "Who's right?" on tool licenses, dress Dovi for the shop (two wrong items), spot 6 dangers on the unsafe-bench picture, a cut cord "what went wrong", and a 3-question check with no hints. Played to the end at 1366x768 and 390 px with no errors. The Review Room page now holds several lessons (`LESSONS` in the script; each lesson is a `build...()` function).
- Woodshop lesson 3, **Mark It Square**, built and in the Review Room: warm-up from lesson 2 (find 3 and ½), learn the lip, blade, V and X, watch me, "Who's right?" (Tuvia's leaning square), then the big moment on Yosef's six boards: tap the tape to mark a V, slide the square to it (drag or ◀ ▶), drag the pencil along the blade, X the waste. A dull-pencil "what went wrong" and a 3-board check (a wrong V in the check stays where he put it). Opening picture from Pixabay (`wood-square-pencil-board`). Played to the end at 1366x768 and 390 px with no errors.
- Pictures: **Pixabay first** (HoS 2026-12-14: "Ideally, Pixabay is much better"); order from the image account only a scene Pixabay does not have.
- **HoS feedback 2026-12-14, applied to lessons 1 to 3:** "a little bit basic ... make it better"; "line edit ... fonts and format both consistent and easier and smoother to read"; "much more interactive ... simple but immersive. Not just measure this, measure this." Done:
  - One reading style for every lesson (CSS block "one reading style"): Rabbi Gold speaks in a bubble (`.say`), one yellow command per step (`.cmd`), feedback in a box (`.fb`: green "Yes!", red "Not yet." or "STOP!"). Every line edited: short sentences, Rabbi Gold's voice.
  - Safety First: Learn on the real photo (find 6 things on Ari), the routine "Before START: me, board, bench, floor, teacher", and Press START (`simEx`): he sets up a drill and sees what happens when he missed something. The check has 4 jobs, one a Press START with no hints.
  - Measure Twice: a wrong reading shows Yosef's cut (`fitSVG`: too long, or a gap); "Will it fit?" (measure a space on the wall, pick the board from the pile); the check is 3 different jobs (measure, read Yosef's tape, pick the 1 and ½ inch piece).
  - Mark It Square: Yosef saws on your line and it fits; "Check the lines" (put the square on three friends' lines, find the square one).
  - HoS 2026-12-14: "the graphics are still very stick figure and basic ... taking up pictures from Pixabay. [Rabbi] Gold looks weird. It should be very sharp, very professional." Done: no drawn people anywhere. Rabbi Gold's avatar is his real face cropped from `wood-shop-ready-boy` (`wood-rabbi-gold-face`). Safety First runs on photo cards (`INSP`, `inspCards`, `inspEx`: me / board / bench / floor, each a safe and an unsafe photo crop) and Pixabay gear photos (`GEARS`, `gearEx`: glasses, ear muffs, dust mask, music headphones as the trap). Boards in lessons 2-3 use the real pine texture (`px-pine-texture`, `pattern#woodtex`). 18 new pictures in `art/` with rows (9 crops of our own pictures, 9 Pixabay). Review Room version `1797209956-d5f0`.
  - HoS 2026-12-14: "the text is still very bland ... very cold and dry." Done: fonts Fredoka (headings, buttons, commands) and Nunito (reading); headings with a yellow marker line; coloured step badges (`tagKicks()`: Warm-up orange, Learn blue, Watch me purple, Who's right pink, We do teal, Your turn green, Check red); Rabbi Gold's bubble warm yellow with his name on top; key words in `<mark>`; numbered routine steps; every Rabbi Gold line rewritten in a livelier voice. New lessons use the same: one or two `<mark>` key words per Rabbi Gold line.
  - HoS 2026-12-14: "line edit everything one more time ... much funner, much more direct"; Rabbi Gold "is facing away ... get a different picture of a warm face looking directly forward"; "take a picture from Shabbos Island ... Code Aleph ... any of the other stories". Done: every feedback and info line edited again; Rabbi Gold's avatar is now `rabbi-gold-avatar` (face cropped from Code Aleph's `ca-cast-abba`, in `tashbar-baltimore/code-aleph` art/pics), used everywhere. Order EX-WOOD-8 (a front-facing portrait) was emailed first; it is no longer needed unless the HoS wants it.
  - Lesson 4, Sand With the Grain, built (`buildSand()`, `sandSim()`, `boardPic()`): big moment is a sanding bench on real pine (grit 80/120/180 from the real sandpaper photo; dragging along the grain removes saw marks, across leaves scratches, skipping a grit does nothing; side light shows rough spots). Played at both sizes, no errors, 3 of 3. Review Room version `1797212408-b545`.
  - Still drawn and still to upgrade: the shelf mission icon and the `fitSVG` cut drawings (lessons 2-3).
  - Every new task in a lesson must change something he can see (the shelf, a cut, a STOP). No row of the same drill.


## Working prompt: finish Woodshop (HoS 2026-12-14: "continue working through these lessons till the end ... line edit ... sharper, clearer, funner ... don't clutter with words, make instructions very, very simple ... the work should be understanding the concepts ... audit it yourself")
For each of lessons 5, 6, 7, in `review-room/index.html`:
1. Read the 1.0 lesson (`packs/ElectivesMore.html`, ELEC.WOOD.L06.0x): keep every fact and safety line it taught.
2. One big moment: a hands-on model where a wrong move shows its real result (bent nail, split board, wobbly stand). The boy must understand WHY, not tap words.
3. Order: opening (photo), warm-up from the lesson before, learn (1-2 hands-on cards), watch me, who's right, we do (hints), your turn (no hints), what went wrong, check (3, no hints), done (home task with grown-up and Shabbos line, reviewer notes).
4. Words: Rabbi Gold lines 1-3 short sentences, one or two <mark> key words; one command per screen in .cmd, 8 words or fewer; feedback starts "Yes!" or "Not yet." and says why in one sentence. No word a weak Grade 4 reader would stumble on.
5. Pictures: real (library, Pixabay, our stories); no drawn people.
6. Audit before publishing: play it with a script at 1366x768 and 390x844, look at the pictures, check every answer, fix, then publish to the Review Room and push. No pull request.
Then: a last line edit of all 7 lessons, the board, and this HANDOFF.

## Next step (exact)
1. Done: the board row for Woodshop says "In review", all 7 lessons playable.
2. All 7 Woodshop lessons are built and in the Review Room (version 1797213541-ce84). Lesson 7 = `buildStand()`, `standSVG()` (side view, tappable parts), `buildSim()` over `BSTEPS` (8 build steps; the stand grows with each right choice). Last line edit of all 7 done (check intros shortened to "Your score comes at the end", long feedback trimmed, Shmuel/Tuvia/Meir lines cut).
3. Done: Canteen Crew lesson 2, **Running the Kiosk** (Review Room version 1797214430-c2e9). `buildKiosk()`, `kioskSim(box,o,done)` (modes watch / we / you / check; 7 steps: turn the kiosk so he taps his own name, look away from his code, his Cash, fill the cart from `SNACK` photo cards, check Total and Left after, Buy once (a second tap is stopped), read it with him; sold out needs kind words and swaps; short Cash blocks Buy until he asks what to put back). Teacher: Reb Eitan (`reb-eitan-avatar`, cropped from Code Aleph `ca-cast-dod-eitan`; CSS `body.crew .say`). New art: `px-chips-bowl`, `px-popcorn-bowl`. Course plumbing: `CRSE`, `CREW_COURSE`, `ladder()`; LESSONS entry 3rd item = course. Played at both sizes, 3 of 3, no errors (scratchpad `play8.js`).
4. NEXT: Canteen Crew lesson 1, Honest Service (`CREW.md`: four customers at the counter, each a real choice; tap what you say; see the customer's face change). Then lessons 3 to 6 in order, same working prompt (above), teacher Reb Eitan.
How to check a lesson: copy `review-room/index.html` and the pictures it names (from `art/pics/`) into a scratch folder, open `index.html#<lesson-id>` with Playwright at 1366x768 and 390 px, play it to the end, look at the pictures. Republish with publish_files (slug above), listing index.html and any new picture.
Pixabay: `curl -s "https://pixabay.com/api/?key=$PIXABAY_API_KEY&q=<words>&image_type=photo&safesearch=true&per_page=20"` (never print the key); `pageURL` is the catalog source, licence Pixabay Content License.

## Decided, and why
- Pictures come from the art library and free stock photos (Wikimedia Commons), not orders to the image account (HoS 2026-12-13). `docs/art-orders/EXTRAS-WOOD.md` describes what each picture must show.
- Order: Woodshop first, then Canteen Crew (HoS 2026-12-13).
- Every lesson has a real job on screen, two- or three-word commands, and pictures on the answer buttons (HoS bar).
- Board = shared Claude Doc (people edit and comment without GitHub). Working files = this folder.

## Waiting on
- HoS decisions on the board (fact strands, grades for trades, Nuclear Science, who approves extras).
- Read-aloud voice (2.0 Voice and Sound Plan). Piano, Rhythm and Music need sound.
- The Review Room is private to account 03 until it is shared (Share button on its page).
