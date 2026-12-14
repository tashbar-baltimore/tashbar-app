# Extras HANDOFF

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

## Next step (exact)
1. On the board, set Woodshop lessons 1 and 2 to "In review" and note that all Woodshop pictures are in.
2. Build Woodshop lesson 3, Mark It Square (set the square, draw the line; library: `try-square-on-wood`, `pencil-between-wood-boards`, `core-math-geo0501-today`), the same way, as `buildSquare()` in `review-room/index.html`. Then 4 (`wood-sanding-block-hands`, `wood-board-grain-lines`), 5 (`wood-nail-clothespin`), 6 (`wood-bit-beside-screw`), 7 (`wood-book-stand-done`).
3. Then Canteen Crew lesson 2, the practice kiosk (`CREW.md`).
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
