# PERF: Chromebook performance baseline (handoff)

Seat PERF, session_019CjfB4qT1cEs39jQxz6DS5, lock `claude/claim-v2-perf`, 2026-12-21. Work lands in `claude/v2-all`.
The ask (CONTINUE-PROMPT section 5): "set a baseline with a constrained browser profile (slow CPU, slow network) and record load
time, layout shift and frame rate. Fix the worst first, without dulling the art. A real Chromebook measurement stays an open gap
until someone with a device runs it."

## Done
- `v2/perf/chromebook.js`: the measurement (run by hand: `node v2/perf/chromebook.js`). CPU 4x slower, 1.6 Mbps / 150 ms,
  1366x768, text gzipped and the live host's cache headers (from `v2/deploy.py`), a first visit (empty cache) and a second visit
  (the next morning: everything re-checked). 18 pages: home, 8 lessons, 9 games. Writes `docs/v2-all/perf/latest.json`.
- Results and findings: `docs/v2-all/PERF.md`.

## Decided, and why
- **Not in the test kit** (`v2/tests/` runs in everyone's gate): timing on shared test machines is slow and noisy; a gate that
  fails at random is worse than none. It lives in `v2/perf/` and is run by hand.
- **3D frame rate is not measured here.** This container has no graphics card: WebGL draws in software, so Sky Bridges, Snowline,
  Cedar Peak, the Yard, the Case Files and the home page all draw about 2-5 frames a second here, even unthrottled. Their fps,
  ready and freeze numbers are worst cases, not facts about a Chromebook. Nothing was "fixed" on that evidence.
- **The first visit uses a working cache.** With the cache switched off, the 3D games looked like they fetched the same texture
  2-6 times (Case Files "2.5 MB wasted"); with a normal cache each file is fetched once (checked: 0 repeats on Case Files,
  Snowline, Cedar Peak, Yard, Downhill Run). Not a bug.
- The home page's downloads are staged on purpose by the Royal Road seat (palace after the first screen, rooms when he types);
  the rooms are needed after sign-in, so moving them later only moves the wait. Left as built.

## Exact next step
1. Done 2026-12-21: full baseline in PERF.md and `docs/v2-all/perf/latest.json` (18 pages, first visit and next day).
2. A real Chromebook run (needs a person with a device): open the 2.0 look link on a school Chromebook on school Wi-Fi, time
   the home keypad, one lesson's first button, and Snowline's Start; note whether the 3D games feel smooth. Until then 3D speed
   is an open gap.
3. Then fix the worst confirmed item first (PERF.md, "Worst first"): it sits in files other seats own (the 3D games, the Royal
   Road), so ask each owner on its card or take the job over only when it is quiet, and measure again with this tool after.
4. Not done yet: the same measurement at phone size (390x844). Looked as a student only at the home page at 1366 (1.5 s: blue
   sky and "Type your code" with no keys; 6 s: the painting and the coin keys).

## How to run
`node v2/perf/chromebook.js` (about 15 minutes; builds the site first) · `PERF_ONLY=index,g2-math/pv1 node v2/perf/chromebook.js`
· `PERF_DIST=<a built site>` skips the build.
