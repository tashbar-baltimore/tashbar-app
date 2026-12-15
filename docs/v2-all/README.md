# All of 2.0 in one spot (HoS 2026-12-15, binding on every builder)

**What the HoS asked, in his words:** "consolidate everything ... about going from 1.0 to 2.0 ... games, curriculum, the Royal Road, whatever it may be ... to one place ... from now on all work that takes place to transfer 1.0 to 2.0 ... in one spot for review in its totality and in its code ... a change that happens can happen to all of them, and it can all be seen at once and understood at once."

## The one spot has three parts
1. **The code: branch `claude/v2-all`.** Every piece of 2.0, built or being built, merged together into one app under `v2/` (plus the 2.0 reading Review Rooms in `review-room/`, the gallery tools in `docs/v2-gallery/`, the Extras in `docs/extras/`). Every builder brings his newest work in here, always. Nothing 2.0 lives only on a side branch, a pull request, or a chat.
2. **The review page: `/all/`** in that app (`v2/app/all/index.html`). One page that opens every piece. Build it with `V2_OUT=<folder> node v2/build.js`, then open `<folder>/all/index.html` through a local web server (`python3 -m http.server`). The pull request of `claude/v2-all` gives it a look link.
3. **The cards: `docs/v2-all/pieces/<piece>.md`.** One card per piece (one file each, so builders never clash): what the HoS asked, where the code is, its link in `/all/`, its status, which shared core it uses, open questions. Reviews go in `docs/v2-all/reviews/<piece>.md`. The full map of what exists and its problems: `INVENTORY.md`.

## Rules
- **Bring it in, keep it in.** After every working step: merge your branch into `claude/v2-all`, run `node v2/build.js`, open `/all/` and your piece, push. If the push is refused, `git fetch origin claude/v2-all`, merge again, push. Never force-push, never rewrite it, never delete or overwrite another piece's files.
- **Shared files** (`v2/app/index.html` = the Royal Road home, `v2/app/all/index.html`, `art/CATALOG.md`, `v2/FEATURES.md`): add your lines; never remove someone else's.
- **One shared core, so one change reaches every piece.** Lessons use the one lesson stage (`v2/app/stage/`, rules `docs/LESSON-STAGE.md`) and the one button and look kit; no piece keeps its own copy of the engine, buttons, colors or guide. A change to how all lessons look or talk is made once, in the core, on `claude/v2-all`, written in `docs/v2-all/CHANGES.md`, and checked on every piece in `/all/`. (Pieces built before this rule list their own engine on their card until they move onto the core.)
- **Going live does not change:** a piece goes live only after an approver's line on its own pull request to main (`v2/README.md`). `claude/v2-all` is the review copy; it is never merged to main by itself.
- Every school rule still applies (CLAUDE.md, picture rules, no real student data, the checks decide "ready").
