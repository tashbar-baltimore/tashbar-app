# 2.0 Gallery HANDOFF

**What the HoS asked (2026-12-14):** "a website that is simply all the things that are being worked on and prepared for 2.0, whether fresh or whether being transferred from 1.0 ... the full lesson for someone just to scroll right down it ... It shouldn't be locked ... see all the pages of each piece just by a glance." Then: "go ahead, do everything. Save as you go."

**The site:** https://claude.ai/artifact/N1BYc9jQsQUM2zBYyN3Tab (artifact slug `aa166910-4b6c-4b05-94b2-c7eeb24d54a4`, account 03, private to the HoS until he shares it). Home page lists every piece in `pieces.json`; each captured piece gets one long page of every screen (a = as the boy first sees it, b = after the right answer, `more` = extra frames).
**Screenshots never go in the repository** (master prompt 5: no screenshots stored in the project). They live only in the artifact. Manifests (`manifests/*.json`, text) and tools live here.

## Tools
- `capture-extras.js <src> <out>`: every screen of every Extras Review Room lesson (uses the `window.__rr` hook at the end of `docs/extras/review-room/index.html`).
- `build-site.py <site> <manifest dir>`: writes index.html and one page per captured piece.
- Publish: `publish_files` to the slug above, patch mode, listing new or changed files only (max 256 a call).

## Done
- The 2.0 pull requests: 32 pieces from the screens their builders saved in `v2/screens/` (`collect-screens.py`; each game's moments stacked into one picture; repeats from stacked earlier units skipped). Site version 1797219966-d384.
- Extras: Woodshop 1-7, Canteen Crew 2 (8 pieces, ~150 pictures). Site version 1797219443-75c7.

- The last 3: the Chumash and Timeline Lab (#532) played here (first screens of each of its 6 sections), and the two year plans (#260, #578) as text pages. All 43 pieces are on the site, version 1797220167-fa7b.
- Flagged on the site: a woman appears in K Kriyah Units 3, 5, 7, 8 (picture rule: boys and men only); the creator of those lessons decides (art rule g).

## Next (exact)
1. Keep it current: when a 2.0 pull request changes or a new one opens, refresh `prfiles/` (GitHub pulls/<n>/files, every page, and the head sha), add it to `pieces.json`, run `collect-screens.py`, `build-site.py`, publish the changed files, push.
2. Better pictures where builders saved few: K Numbers Units 2, 4, 5 (one picture per game) could be captured live by serving the branch's `v2/app` locally (as done for the Lab, `python3 -m http.server` with `pics` linked to `art/pics`).
3. The 11 pull requests that fail their tests (list: the 2.0 review doc) join once they are fixed.

## 2026-12-14: full-lesson standard (draft, waiting for the HoS)
- Draft standard Doc: https://claude.ai/artifact/3kMpEJgaExtjx2WcCRB6XU ("What a Full Lesson Has"). Numbers: 12+ practice in 3 levels, 2 worked examples, 4+ we-do, one 2-minute hands-on moment, 6-item solo check, 15-20 minutes; games 3 levels, 15+ rounds.
- Next once he approves: live-capture every piece, then an independent reviewer writes a review box (score per row, missing, change, upgrade, ready?) on each gallery page.
