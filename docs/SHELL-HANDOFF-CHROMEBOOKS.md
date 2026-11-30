# Handoff: the new look on real Chromebooks (Esti, 2026-11-30)

**For the next builder.** Read `CLAUDE.md`, `CONTRIBUTING.md` and `docs/SHELL-CONTRACT.md` first. Esti is not technical: give her short, plain updates and ask only for real decisions.

## What Esti asked for, in her words
- "Some of the Chromebooks are not upgrading, and some of them are freezing up. This is the problem: too many layers on top of each other."
- "The text on the glass needs to be clear ... maybe make it bigger print."
- "The punch code should be a safe. It should be a whole thing. The whole view should be different."

## Already done (live, or waiting in a pull request)
- **#778 (live):** the world pictures (gate, terrace, vault, city, icons) were never copied to the site, because `tools/art-use.js` only matched full file names. Fixed. `tests/lib/art.js` now fails if a `YCW_ART` picture would be left off the site.
- **#807 (in tests; goes live by itself when they pass):**
  1. **Lighter look.** While the new look is up (`body.shk-on`), the end of the CSS in `src/ShellKit.html` turns off blur and the looping decorations, and stops the hidden old layers (`#hlx`, `#tlms`, `#ohsky`) from animating. Measured on the home at Chromebook speed:

     | | Before | After |
     |---|---|---|
     | Busy time out of 10 s | 3.7 s | 1.3 s |
     | Frames a second | 14 | 36 |
     | Running animations | 29 | 9 |
  2. **Words that read:** bigger words on a soft light reading band, and a solid gold main button.
  3. **Updates:** `/` (what boys open) was served with `max-age=3600`, so Chromebooks kept the old page for up to an hour. The publish script that is really used is `web/deploy_add.py`, which keeps the live header config; it now adds `no-cache` for `/` and `/staff/` (the #807 change to `web/deploy.py` alone did nothing). Check with `curl -sI https://tashbar-learning-live.web.app/ | grep -i cache-control`.
  4. **Quick lane:** a pull request that changes only `web/`, `tools/`, `docs/` or `art/` runs `LANE=quick` (about 5 minutes) instead of the whole kit.
- If #807 has not merged when you start, check it first: `mcp__github__pull_request_read get_check_runs`, pull request 807.

## Your jobs, in order

### 1. Step 4: delete the old layers under the new look (the freezing)
- **The problem:** the old home, old money show, old trails and old music layer are still loaded for every grade 2+ boy. About 30 timers from them run forever, every 0.4–1.5 s, even though their screens are hidden. 83% of the page's elements are hidden old screens. Memory is about 390 MB.
- **Timers that still run** (`grep -n setInterval src/*.html`):
  - `HomeLayout.html` (`arrange`, 500 ms)
  - `HomeLift.html` (3 timers)
  - `HomePage.html` (3)
  - `HomePlus.html` (`fxOn`, 400 ms)
  - `JellyTrail.html` (`sync`, 500 ms)
  - `OilTrail.html` (`sync`, 500 ms)
  - `OlamHaba.html` (3)
  - `MiddleSchoolPage.html` (`paint`)
  - `GameMap.html` (`pfDot` 800 ms; `clockClear` 1500 ms)
  - `ClassMode.html` (`doorCss` 700 ms, plus 4 more)
  - `MoneyShow.html`
  - `LearnFlow.html`
  - `CalmScreens.html` (a MutationObserver that scans the whole page on every change)
- **The safe way:**
  - Make each timer return at once when the new look is on. `SHK.on()` is the new look for grade 2 and up; K–1 keeps the old path, guarded by `tests/lib/k1home.js`.
  - Better still, stop loading the add-on for those boys. The add-ons are listed in `TL_PART_FILES` (`src/Photos.js` / `src/Speed.js`).
  - Do it one area at a time. Re-measure after each, and run the shell page tests.
  - The plan for removing the old shell area by area is in `docs/SHELL-OVERHAUL.md` (the step 4 table).
- **Do not touch** lessons or the lesson frame. Do not edit `src/UiKit.html` without a SEAM issue.

### 2. The safe (sign-in)
- Esti wants the code pad to be a vault or safe, with the whole sign-in view new: the keypad on a big round vault door that swings open when the code is right.
- The sign-in is drawn by `gate()` in `src/Warp3D.html`, which shows the Kingdom Gate behind the keypad. Every key, `data-act`, typing, `A.busy` and `A.err` must stay exactly as they are. `tests/lib/warp3d.js` guards it.
- **Art you can use** (check `art/CATALOG.md`):
  - `ycw-k-vault-door.webp`: the closed door, transparent background;
  - `ycw-k-vault-1..3.webp`: the open treasury behind it;
  - `ycw-ic-bank.webp`.
- Do **not** use `keser-vault-*`; those are Keser Girls only.
- Use only the button kit (`window.TLK`). Text must read clearly (use the reading band from job 1 of #807). No endless animations: the door opens once, on the 4th digit.
- Show Esti mock-ups at Chromebook and phone size before building.

### 3. Check that Chromebooks really update
- The page checks the server after each open (`web/boot.js`: `check()`, `swapIfIdle()`), but it swaps in the new page only while the sign-in screen shows.
- After #807 is live, ask Esti whether Chromebooks still show the old look after a sign-out and sign-in.
- If they do: swap at every sign-out as well, and drop the kept copy (`caches 'tl-page'`) whenever `page-hash.json` is newer.

## Tools
- **Speed:** `OUT=/tmp node tools/screens/chromebook-speed.js $PWD 4` prints busy time, frames a second, blur layers, animations, hidden elements and memory for a made-up grade 4 boy at Chromebook speed. Measure before and after every change.
- **Shell tests:** the `page(pg, map)` checks in `tests/lib/shell-*.js`, run on a `tests/lib/screens.js` kid page.
- **Screens:** `tools/screens/shell.js`, `tools/screens/afternoon.js`, `tools/screens/staff.js`.
- **The live site:** Playwright can open https://tashbar-learning-live.web.app. Sign-in calls fail from a cloud session, which is normal.

## Rules that bit us
- **GitHub's tests are the gate.** Keep `web/`, `tools/`, `docs/` and `art/` fixes in their own pull request so they get the quick lane.
- **Look at the live site** after it publishes, not only at local pictures. Local tests served pictures from disk, which hid the missing pictures fixed in #778.
- **Shell CSS** uses `:is(#sh-home,.shk-page,.shk-pop,.ycn,...)` at id-level specificity, so an override needs the same or higher specificity.
- **No timers that toggle body classes** (the K–1 quiet check).
