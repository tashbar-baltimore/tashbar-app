# PIXABAY PROMPT: word pictures for the 2.0 core lessons (HoS 2026-12-16: "dig into Pixabay")

> **THE 2.0 RULES ARE ONE PAGE: `docs/v2-all/RULES.md` (HoS 2026-12-16).** It says what must be true (NEVER BEND and AIM FOR); where this document differs for 2.0, RULES.md wins.


Paste into a NEW Claude Code chat on this repository: "Read docs/v2-all/program/PIXABAY-PROMPT.md on branch claude/v2-all and follow it exactly."

## 0. Before you start
- The HoS put his Pixabay key in this environment's settings as the environment variable `PIXABAY_KEY` (environment menu in the title bar, Edit, environment variables). Check it is there without printing it: `test -n "$PIXABAY_KEY" && echo set`. Never print, log, commit or write the key anywhere; it goes only in the request (`https://pixabay.com/api/?key=$PIXABAY_KEY&...`). If it is not set, tell the HoS in one line and stop.
- pixabay.com and cdn.pixabay.com are allowed on this environment's network.
- Read once: `docs/v2-all/program/LAUNCH-PROMPT.md` sections 3b and 4b, `docs/LESSON-STAGE.md` (the look), `art/README.md` (how a picture enters the library), `docs/HANDOFF-PICS.md` (the picture rules). Write yourself into `docs/v2-all/program/LANES.md` as seat **ART-PX (Pixabay word pictures)** and push before you start.

## 1. The job
The independent review of Word Study (`docs/v2-gallery/reviews/g2-words.json`) scored pictures 2 in every unit: the middle of every screen is words only. Scenes, backgrounds and cast poses were ordered from the HoS's image account (`docs/art-orders/WS-KIT-1.md`). **Your job is the word pictures:** one clear picture of each concrete word a boy spells, shown on its spelling item, so he sees what the word means.
1. List the concrete, picturable words of every Word Study unit built (`v2/app/g2-words/ws*.js`, `g4-words/`, `g5-words/`: groups, warm, review; skip words with no clear picture such as "has", "the", "what"). Search `art/CATALOG.md` first and reuse what fits.
2. For each, search Pixabay: `image_type=illustration` (then `vector`), `safesearch=true`, `orientation=horizontal` or square, simple subject on a plain or white background. One consistent look per unit (all flat illustrations, or all soft painted ones); do not mix photos with drawings in one unit.
3. **Look at every candidate yourself** (download the preview, open it) and keep it only if it meets every picture rule: no people unless boys or men dressed modestly (prefer objects and animals); no text, letters or numbers in it; kosher food only (no pig, shellfish, non-kosher meat, no meat with milk); no other religions' symbols, no holidays of other religions, no brands; nothing scary. It must show the word clearly to a 7-year-old (a "mule", not a horse; a "cube" of ice, not a box).
4. Download the large image (never hotlink), convert to WebP at most 800 px wide and within the library's size limit, and add it to `art/`: original in `art/originals/`, app file `art/pics/px-<word>.webp`, then `node tools/art-catalog.js` and fill the row: what it shows, source = its Pixabay page URL, licence = "Pixabay Content License", author = the Pixabay user, alt text. A picture that breaks a rule is never used and never added.
5. Join them to the lessons once, in the unit maker: `ws-unit.js` gets a `PIC` map (word -> `/pics/px-<word>.webp`) per unit (`C.pics`) and shows the picture on that word's spelling items (`show`), so every Grade 2, 4 and 5 unit gets it. A picture must never give the spelling away: no letters in it, and the word is not written next to it.
6. Test (LAUNCH-PROMPT 4b): `G2ONLY=g2-words/ws1,...` reaches Done at 1366 and 390 with misses, 0 fails; run the rules check (`audit.py`); look at the spelling screens at both sizes as a boy. Log the unit-maker change in `docs/v2-all/CHANGES.md`.
7. Batches of 5 units: commit with the HANDOFF in `docs/v2-all/pieces/khaver-core.md` ("Word pictures" section: units done, words with no good picture, next), merge `origin/claude/v2-all`, push to `claude/v2-all` (never main, never force, no pull request), rebuild the panel (`gh api -X POST repos/tashbar-baltimore/tashbar-app/actions/workflows/v2-board.yml/dispatches -f ref=main`), and tell the HoS in two lines what to look at.
8. After Word Study: the same for Grammar (`v2/app/grammar/`) and Grade 2-4 Math word problems, only where a lesson's own screen asks for an object picture. Coordinate in LANES.md; never edit another seat's lesson files, give them the pictures and a note in their card.

## 2. Never
Print or commit the key; use a picture you did not look at; use a picture with text, girls or women, non-kosher food or other religions' symbols; draw pictures in code; push to main; ask for approvals. Save credits: read only what you need, at most one helper agent.
