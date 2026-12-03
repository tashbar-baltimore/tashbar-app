# The Explorer: one place to see everything (plan, 2026-12-02)

**Asked for (HoS, 2026-12-02):** "a place for us all to be able to see each other's work ... everything should be able to be previewed and seen ... drop boxes to all the different skills, the different ways ... a full previewer. A new person ... a new employee, a new volunteer can see what's happening here, and they can want to get involved and help and add a niche and add a category, work on a category ... transparent, visible, accessible, readable, understandable, reviewable ... not necessarily to be broadcast publicly yet, but a one-stop shop." And for strangers: "in 2 seconds someone can understand what's happening here; 5 seconds, everything is understood ... the full ladder, the methodologies, helping boys where they are, special ed."

## Where it is
- **https://tashbar-learning-live.web.app/explore/** (not linked from the boys' app; search engines are told not to list it).
- Page: `web/site/index.html`. Data: `tools/explore.js`, run by `web/build.js` at every publish, so it is never out of date.

## What is on it now (version 1)
1. **The 5-second top:** one sentence, one picture, who it helps (boys, girls, schools, teachers, parents and homeschool, kids who learn differently).
2. **Explore everything** (tabs, each a set of drop-down boxes):
   - **Skill ladder:** every subject → every topic → every grade → every skill, with what it teaches, its standard, whether its lesson is built (full lesson / short lesson / quiz only / not built yet), and **Preview** (opens the real lesson in Curriculum Preview; staff sign-in). Search across all subjects.
   - **Programs:** every piece of Tashbar Learning 2.0 and Keser Girls and where it stands (read from `v2/FEATURES.md`, `keser/FEATURES.md`).
   - **Screens and tools:** every place a boy sees and every staff, parent and office tool (read from the staff portal's tool list).
   - **Being built now:** every open pull request, grouped by area, and what just went live (read live from GitHub).
   - **Help wanted:** every skill still missing a lesson, by subject and topic, and how to get involved.
   - **Team library:** the rules, the lesson design, the picture rules, the feature lists.
3. **About:** the programs, how it teaches (review, I do, we do, you do, check), the ladder, "he starts where he is" (his level, help built in, calm mode), who it is for, and the sign-in doors.

## Code Aleph reader (HoS 2026-12-02)
- **What:** `/explore/aleph/`, every Code Aleph book and chapter, the story bible, the word list, the teacher guide and tests, the pictures and printed PDFs, for everyone involved (editors, proofreaders, teachers, the team). HoS: "everyone that's going to be involved should have access ... see it, proofread it, experience it." Code Aleph's own CLAUDE.md says the same ("Sharing"), strict again for the final printed version.
- **How:** at every publish, `.github/workflows/firebase-deploy.yml` makes a read-only checkout of the private `tashbar-baltimore/code-aleph` (secret `CODE_ALEPH_TOKEN`: a fine-grained token, Contents read-only, that repository only) and `tools/aleph-reader.js` turns it into pages. Nothing from Code Aleph is stored in this public repository.
- **To close access:** set `ALEPH_OPEN = false` in `web/build.js` and publish; `web/deploy_add.py` removes `/explore/aleph/` from the site (`_drop.json`).
- **Until the secret is saved:** nothing changes on the site; the Explorer's "Read the books" button stays hidden.

## Library (HoS 2026-12-03)
- **Asked for:** "all the things that were created that can have a dual usage and can be identified independently, like all the books and short stories that we are creating, can be put in a library by itself, and lessons and lesson plans and artwork and all that type of ideas ... available resources that can be gleaned from all the primary work."
- **Where:** `/explore/library/` (page `web/site/library.html`), and a "Library" row of cards on the Explorer that opens it on one kind. Built at every publish by `tools/library.js` (called from `web/build.js` inside try/catch, so a failure never stops the publish).
- **What is in it**, with search and filters (kind, subject, grade):
  - **Books and stories:** every text in `texts/` (the chapter books shown as one book each, with all their chapters), each with a plain reading page made at publish (`read/<ID>.html`); the Code Aleph books when the reader is on the site (read from the checkout at publish, never stored here).
  - **Lessons:** every built lesson from the Explorer's own `data.json`, with Preview (staff sign-in). No second copy of the ladder.
  - **Lesson plans:** the unit plans (`docs/lesson-redesign/plans/`), the Visual Support Plans (`docs/visual-plans/`) and the chapter-book plans, linked on GitHub; each lesson's own plan (Teacher Time, questions, answers) stays in the staff portal and the page says where.
  - **Pictures:** every picture row in `art/CATALOG.md`, lazy-loaded, 48 at a time, with where it is from and its licence. Pictures 1.0 already serves are linked at `/pics/`; the few it does not serve are copied into `/explore/library/pics/`. Keser Girls pictures (rows marked "Keser Girls only" and every `keser-` picture) are never copied to this site: they appear only under the "Keser Girls" filter, shown from the Keser Girls site when it serves them.
  - **Sounds:** every sound row in the catalog, with a player (loads only when played).
  - **Teacher guides:** the Code Aleph teacher guide, tests, word list and printable PDFs (from the reader).
  - **Games:** the games from the games board, each linking to the Explorer's Games tab (`/explore/?tab=games#explore`).
- **Speed:** `library.json` (about 150 KB) loads first; `pics.json` and `data.json` load only when needed; images are lazy.
- **Not in it yet:** 3D models (no viewer on the page); worksheets (the only ones are teachers' own uploads, which are school records, not shared resources).

## Audit (HoS 2026-12-03: "more useful, more effective ... launchable ... don't boast ... so clear, so clean")
Done in this pass: order for a stranger (what it is, programs, how it works, at his level, who it helps, then Look inside, then sign in); about half the words; no emoji; plain tab names without counts; no words about how it was made; the Keser Girls door in Sign in.
Done in the second pass (2026-12-03):
- **See it** near the top: four real pieces that open with no sign-in (2.0 Kindergarten Numbers, 2.0 Kindergarten Kriyah, Spark Path: Electricity at `/pages/spark/`, Code Aleph Book 1 Chapter 1; the last shows only when the reader is on the site). No screenshots are stored.
- A picture on every program card from `art/pics/` (boys and men only; Keser's card has a picture with no people); the Code Aleph Book 1 cover loads from the reader and hides if it is missing.
- **Being worked on** shows the area and a plain summary per item (ids and numbers taken out, team-only items left out), newest first, at most 30, with the date, plus the last 10 that went live.
- **How it teaches:** one compact section with a real example each (an "I can" line from `src/U_G4_READ_BOOKS.html`, the proven order, The Sky Bridges, his own level, a real "How to do it" box). It replaces the old "How it works" and "At his level".
- **Faster first load:** `data.json` and the GitHub lists load only when the visitor nears Look inside or opens the work tab.
- The Code Aleph reader shows English lines that start with a Hebrew name left to right (`tools/aleph-reader.js`).
- **Taught in a lesson, practiced in a game** (HoS 2026-12-03: "all things in repetition and review ... we fall on games"): a section right after See it, two side-by-side cards (a lesson in the proven order with three examples; The Sky Bridges and The Word Tower live, a sound, map and bracha game coming) and one line on why; the old "Then a game" row and the Games tab's repeat line are gone so it is said once.

Still to do, in order:
1. **Try a lesson as a boy:** a demo boy (made-up, nothing saved to records) so a visitor can play a real 1.0 lesson in each grade without signing in. Needs app code in `src/` (a guest sign-in on the server and a demo path in the boy page); its own pull request.
2. **Three pictures of the product** (a lesson, The Sky Bridges, the teacher's Today page) can come only from that demo, live, since the project stores no screenshots.
3. **A page per method** (visual support, placement, read-aloud and calm mode) with one real example each, if the short section is not enough.
4. **Speed, part 2:** split `data.json` per tab; the Code Aleph cover (about 2.5 MB PNG) should get a small web copy in the reader build.

## Next layers (in order; each its own small pull request)
1. **A real look at each program without signing in:** a demo boy (made-up, no records saved) so a visitor can play a sample lesson in each grade, and 2.0 / Keser look links on their cards. (Today Preview needs a staff sign-in.)
2. **Every unit and book:** the Round 2 units (`src/Units.js`) and the chapter books, each with its opening picture, its "I can" lines and a Preview button.
3. **Games:** a card per game (Chavrusa Arena, Class Chidon, Mistake Detective, Kodesh Quest, Block Builders, the K–1 games) with a short clip or picture.
4. **Methods and special ed:** a page per method (One skill per lesson, the proven order, visual support, placement and levels, read-aloud and calm mode, rewards for effort) with a real example from a lesson.
5. **People and roles:** who leads what (2.0, Keser, each subject), named only with their permission, and "claim a topic" (today: the lesson board, `docs/lesson-redesign/BOARD.md`).
6. **Private or public:** decide with the HoS. To keep it team-only, put it behind the staff sign-in (the server already checks staff codes). To share it, remove `noindex`. No contact or "bring it to your school" line (HoS 2026-12-02).

## HoS decisions (2026-12-02)
- Keser Girls is shown, just as it is: one card, "being built".
- Nothing about "bring it to your school"; no contact line.

## Still open
- Team-only (behind staff sign-in) or open to anyone with the link? (Today: anyone with the link; not linked from the app; noindex.)
