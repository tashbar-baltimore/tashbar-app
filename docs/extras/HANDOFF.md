# Extras HANDOFF

**Updated 2026-12-13. In charge: Claude on account 03 (branch `claude/gifted-darwin-v7advy`).**
Board (people review here): https://claude.ai/artifact/6ceRvfGZBcnc82XEN8sQgd
Extras Review Room (play the lessons): https://claude.ai/artifact/YJAqtTeGN8ykvh118UrNxw (source: `review-room/index.html`; republish with the claude-artifacts tools, slug `fd710229-4168-4863-9356-bb8f96f14058`, from account 03)

## Done
- Inventory: 316 lessons, 26 courses (`inventory-1.0.json`). The first pull request (#1454) is merged.
- Board: the six steps, the course table, the standard plus the HoS bar ("exciting, full of pictures, very clear commands, learn the skill, walk away with something real"), the decisions, and how to help.
- Woodshop: all 6 lessons plus Trades VOC.SAFE and VOC.MEAS audited (`WOOD.md`, board). Course planned as 7 lessons.
- Woodshop lesson 2, **Measure Twice**, built and in the Review Room: a working tape measure (hook it, pull it, read it), a close-up of the board's end, a "Who's right?" with sight lines, a "what went wrong", a check with no hints, and Yosef's stepped shelf, which gets built board by board. It played to the end at 1366×768 and 390 px with no errors.
- Canteen Crew audited and planned (`CREW.md`, board).

## Next step (exact)
1. Woodshop pictures: 6 ordered from the image account (EX-WOOD-1,2,4,5,6,7; see `docs/art-orders/EXTRAS-WOOD.md`); grain and workbench come from the library. When the replies arrive (account 03's inbox), check each against its order, add it to `art/` with its catalog row, and put it in the lessons. Stock sites (checked 2026-12-13): the environment now allows Pixabay, Unsplash, Pexels, Openverse, Flickr and Freesound, but Pixabay (403), Pexels (Cloudflare challenge) and Unsplash (anti-bot page) refuse automated visits; they work only through their APIs with a free key, which has to be added in the environment's settings (Pixabay puts the key in the URL; Pexels and Unsplash use their own header formats). Wikimedia and Openverse answered 429 (too many requests) that day; try them again in a new session before ordering.
   **Pixabay works through its API (2026-12-14):** the environment has `PIXABAY_API_KEY` (a session started after 2026-12-14 has it as an environment variable). Search: `curl -s "https://pixabay.com/api/?key=$PIXABAY_API_KEY&q=<words>&image_type=photo&safesearch=true&per_page=20"`; each hit's `largeImageURL` (cdn.pixabay.com) is the file and `pageURL` is the source for the catalog row (licence: Pixabay Content License). Never print the key. First job of the next session: fill the pictures still waiting on the image account from Pixabay if it has them (check every one against the picture rules), and cancel those orders by a reply on the same email thread.
2. Build Woodshop lesson 1, Safety First (dress the boy for the shop, spot the unsafe bench), the same way as Measure Twice. Then lessons 3 to 7.
3. Then Canteen Crew lesson 2, the practice kiosk.

## Decided, and why
- Pictures come from the art library and free stock photos (Wikimedia Commons), not orders to the image account (HoS 2026-12-13). `docs/art-orders/EXTRAS-WOOD.md` describes what each picture must show.
- Order: Woodshop first, then Canteen Crew (HoS 2026-12-13).
- Every lesson has a real job on screen, two- or three-word commands, and pictures on the answer buttons (HoS bar).
- Board = shared Claude Doc (people edit and comment without GitHub). Working files = this folder.

## Waiting on
- HoS decisions on the board (fact strands, grades for trades, Nuclear Science, who approves extras).
- Read-aloud voice (2.0 Voice and Sound Plan). Piano, Rhythm and Music need sound.
- The Review Room is private to account 03 until it is shared (Share button on its page).
