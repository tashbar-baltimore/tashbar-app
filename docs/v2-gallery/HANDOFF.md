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

## Next (exact)
1. The 2.0 pull requests in `pieces.json` (state ready): for each, fetch its branch, build `v2/` (`node v2/build.js`), serve it locally, and capture every screen of the piece (a capture script per kind: K Kriyah units, K Numbers units, K ABC units, K Shapes, Grade 1 Math, Chumash, Block Builders, sign-in). Write `manifests/<group>.json`, rebuild, publish, push.
2. Order: #248 sign-in, then K Kriyah 1-9, K Numbers 1-8, K ABC, K Shapes, Grade 1 Math, the rest.
