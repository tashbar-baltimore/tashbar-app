# Repo lightening: measured results (2026-12-22, proposal for COORD/Dot to adopt; nothing moved or deleted)

## 1. Where the 4 GB is (GitHub tree API, no download)
| What | Size |
|---|---|
| GitHub repo (all history, 349 branches) | 3,990 MB |
| Current `claude/v2-all` tree (9,731 files) | **497 MB** (main: 482 MB) |
| so history + old copies (art/originals, v2/screens, docs/samples deleted 12-18, old art versions) | **~3,500 MB**: only removable by rewriting history (not allowed) |

Current tree by folder: art/pics 328 MB (3,926 .webp) · v2/app 53 · packs 35 (1.0, live) · src 27 (1.0, live) · art/sounds 15 · docs 18 (v2-all 5.5, v2-gallery 3.5) · review-room 5.5 · everything else < 3 each.
Exact duplicate files in the tree: 6.2 MB (three.module.min.js x6, a few lane-t2c pictures copied from art/pics).
2.0 build names 2,156 art files = **196 MB**; the other 150 MB of art is 1.0/Keser/catalog-only.

## 2. Clone: measured
| Method | Time | Disk |
|---|---|---|
| Full clone (as reported) | > 5 min | ~4 GB |
| `lane-checkout.sh` (blobless + depth 1 + one branch + sparse v2/ tests/ docs/v2-all/ + rule docs + v2-named art) | **7.8-9.1 s** (fresh, on head 191a7d1) | **221 MB** .git |
| Same without art (docs/rules/ledger work only) | **1.1 s** | 14 MB |

Then: `node v2/build.js` **1.4 s** (4,704 files); `--tests` picked the g1-math tests for `v2/app/g1-math/` and warned SHARED for `stage/game-kit.js`; `--run v2/tests/g1-math-unit1.js`: FAILS 0, exit 0, 84 s; with `kit3d.js` removed: FAILS 1, exit 1; a missing test file: exit 1. Playwright is preinstalled; package.json has no dependencies, so there is nothing to install or cache.

## 3. App speed is a different problem (from PERF seat's `docs/v2-all/perf/latest.json`, slow-Chromebook profile)
| Page | Ready | Download | Frozen (block) |
|---|---|---|---|
| Lessons (pv1, add1, r3-1, ws1, g3-1 ...) | ~1.0 s | 300-440 KB | 0 |
| 2D games (market, bakery, word-tower) | ~0.7 s | ~250 KB | 0 |
| **Home (index)** | **10.6 s** | **6.0 MB** | **23.4 s** |
| 3D games (case, yard, snowline, cedar-peak) | 9-15 s | 3-4.3 MB | 8-13 s |
| Any page, next morning | | 2-11 KB | |

**Routed, not built here (no second implementation):** the home page is owned by the Royal Road seat (STATUS A1, `claude/sweet-euler-2m2yex`), which already stages its downloads on purpose (`pieces/PERF-HANDOFF.md`); measuring is seat PERF (session_019CjfB4qT1cEs39jQxz6DS5, quiet since 12-21). Item for them: on the sign-in screen three.js (655 KB) loads before the keys can be tapped (ready 10.6 s on the slow profile, gated by the 3D gold coins); make the keys tappable in 2D first, then bring in 3D. Later, after Monday: one shared `/lib/three.module.min.js` instead of 6 copies (each unit downloads it again); `Cache-Control: max-age=604800` for `/pics/ /sounds/ /models/` in `v2/deploy.py`; self-host the Cinzel font (the sign-in page asks fonts.googleapis.com).

## 4. Archive candidates (AFTER Monday, only with the coordinator; keep a tag for rollback)
Savings are small (< 10 MB of a 497 MB tree); history keeps them anyway. Do not spend sprint time here.
| Candidate | Size | Status |
|---|---|---|
| three.js duplicates (see 3.2) | 3.4 MB | safe once tests point at `/lib/` |
| `review-room/build-kit/lane-t2c/pics/*` (same files as art/pics) | < 1 MB | check the lane-t2c owner |
| `docs/curriculum-sampling` | 0.5 MB | no reference found in v2, tests, tools, web, .github |
| `kriah-site/` | 2.1 MB | already gone from v2-all; main only |
| NOT candidates: `review-room/` (v2/tests/math-status.js, program/focus.py), `docs/v2-gallery` (g2-math-pv.js, batches.json), `docs/lesson-redesign` (tests/lib/obquality.js), packs/, src/, art/, k-kriyah, Code Aleph, Shabbos Island, any 1.0/2.0/Keser app | | in use |
Branches: 349 (315 `claude/*`); none are fetched by `lane-checkout.sh`, so they cost builders nothing. Leave them.

## 5. What saves builder time today
Builders start with `lane-checkout.sh` (and `WORKER-START.md`) instead of a full clone: **>5 min → ~8 s, 4 GB → 0.2 GB**, every session, no shared file moved.
