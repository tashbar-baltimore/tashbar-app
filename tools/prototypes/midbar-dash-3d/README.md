# Midbar Dash 3D (HD-2D) test run: a prototype

HoS 2026-12-01: two looks side by side, (A) the painted game and (B) a real 3D world with the painted boys, and later "two different games ... the same skills". This is (B)'s first test run. It is **not part of the app** and is not built or published by the site.

- A three.js 3D desert (dunes, long sun shadows, golden fog, glow) with the painted library pictures standing in it; walls with three doors (the right one swings open in light, a wrong one throws him back and stays shut); the storm; light orbs; the camp at the end.
- Build (from this folder): `npm install`, `node src/build-assets.js` (packs library pictures and the Hebrew font into `assets.js`), `npx esbuild src/main.js --bundle --minify --format=iife --outfile=game.js`, then open `index.html`.
- Test helpers: `?test` (fixed steps), `?auto=RRWR...` (self-playing: R right door, W wrong door first), `window.__hd.warp(i)`.
- Known gaps and what a finished game needs: see the builder's notes in `docs/games/midbar-dash-roadmap.md` (step 1).
