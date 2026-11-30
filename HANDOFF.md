# HANDOFF: kit map base atlantic (KIT-WISHLIST line 28), seat kit-4

**Done**
- New base `atlantic` in src/CoreKitActs.html:
  - places in G (atlocean, americas, spain, islands, recife; outlines added to europe and africa);
  - MAPS.atlantic;
  - doc line at the top of the file.
- Two general map changes, which also affect the other bases:
  - a per-base height share (`vh`, default 64, unchanged);
  - pins clamped inside the map box.
- Test: tests/lib/mapatlantic.js, run from tests/lib/core.js at 360, 390 and 1366. It passes locally.
- SS.HIST.L05.01 learn 2 now uses the base.
- Wishlist line 28 is marked DONE, and the plan note is written.
- Pictures are in docs/screens/kit-map-atlantic/.

**Next:** review round 1 fixes done (the ocean taps and lights up; no overlapping pins on phone learn cards; bigger text; the Baltimore label clear of the New Amsterdam pin; the map reaches 18°S; history wording; all-bases pin test; the unused photo line removed). Round 2, then the pull request. Delete this file in the last commit before it.

**Problems:** none known.
- The quality gate has 0 failures.
- SS.HIST.L05.01 is mastered at both sizes with 0 page errors.
- The photo g4-ss-hist-sea-routes-wide stays in the art library; its unit-file line is removed.
