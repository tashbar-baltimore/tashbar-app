# Midbar 3D: his camp

The 3D home base of Midbar 3D (design doc section 5). Light he earns by reading builds and decorates his own camp. No money, nothing for sale, no other boys.
Not wired into the app yet: the game plugs it in.

- `src/camp.js`: `mountCamp({ THREE, renderer, container, art, state, onBuild, onLeave, options })` returns `{ update(dt), dispose(), ready, setLight(n), getState(), debug }`. Also exports `CAMP_ART` (library pictures it uses), `CAMP_ITEMS`, `RUNNERS`.
- `src/items.js`: the 13 things he can build, 3 levels each (names, costs, slots, builders).
- Demo: `npm install` (or `NODE_PATH` to a node_modules with esbuild and three 0.160), `node build.js <outdir>`, open `<outdir>/index.html` (`?state=empty|some|full&light=120&runner=ari&night=0..1`).
- Look at it: `PLAYWRIGHT=<playwright module> node shoot.js <outdir> <shots dir> 1366 768` (and `390 844`).
