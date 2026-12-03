# HANDOFF game G-E1X (https://claude.ai/code/session_01Ranvkmy5psGMsrkjXpFFHv)
- Done: design (docs/games/designs/G-E1X.md); the core pad with minus and point keys is live (#1285); server side src/GameHarbour.js
  (GC_GAMES.harbour: 4 chapters, 12 levels, 3156 items; masters only MATH.PV.L06.01 and MATH.NUM.L07.01); tests/lib/games.js re-checks every
  answer in whole numbers (a planted wrong answer is caught).
- Next: src/GameHarbourUI.html (copy src/GameSkyUI.html: TLGAME.register({ id:'harbour', pad:{neg:true,dot:true}, show, howTo, why, world, hooks }));
  flat harbour world (gates, buoys, boat); load it in src/Photos.js and src/Speed.js after GameSkyUI; a 'harbour' region in GK_REGIONS
  (src/GameKingdom.js); doors (G-DOORS rules); page test in tests/lib/games.js; playtest as 3 boys; reviewer; PR "Games G-E1X: ...".
- How to run the checks: node -e 'require("./tests/lib/games.js").server()' (server) and the page check (needs the kid page; see scratch gp.js pattern: build kid page with tests/lib/build.js, then games.page(pg)).
- Problems: none. 3D waits for G-3D.

## 2026-12-03 (later)
- Done: src/GameHarbourUI.html (flat canvas harbour: buoys, gates, boat, dock; chapter looks: cranes, ice floes, tide gauge; How to do it per kind; why pictures: jumps, depth line, place-value columns, 100-grid); loaded in Photos.js and Speed.js; 'harbour' region in GK_REGIONS; lesson door via the core's register({covers}); page test harbourPage() in tests/lib/games.js (passes locally, with the Sky test).
- Next: playtest as 3 boys (G3 struggling, G5, G7) at 1366 and 390, CPU 4x slow; pictures; reviewer; PR "Games G-E1X: The Harbour Pilot".
