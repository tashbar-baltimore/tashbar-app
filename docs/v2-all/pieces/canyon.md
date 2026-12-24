# Canyon Wings (ADV-CANYON)

- Piece: Canyon Wings, adventure #16 of Meir's 20 (docs/v2-all/GAMES-2-REBUILD.md).
- What the HoS asked, in his words: "Canyon Wings: stunt-plane canyon obstacles and increasing maneuvers powered by mental math" (and the flight rules there, HoS 2:46-2:49 PM ET: Space gas, a separate slow, a banked turbo he fires when he chooses that never eats the answer time).
- Code (folders): v2/app/games/canyon/ (index.html, game.js, world.js, bank.js, canyon.css, HANDOFF.md); test v2/tests/canyon.js; models tools/game-art/models.js (game-canyon-arch-2, game-canyon-pillar-2); src/V2Money.js (game id 'canyon').
- Open it: /all/ → /games/canyon/ (straight in: ?m=K&go=1, ?m=A&go=1, ?m=S&go=1).
- Status: ready for review (a fresh cold play, REV-ADV-CANYON, by a seat that did not build it).
- Shared core it uses: stage.js (server pays, preview jar), game-kit.js (opening, miss line, payoff, sounds), gfx-kit.js (quality, particles, instanced props, labels pinned to 3D). Its own canyon world and camera (the canyon winds).
- The game: he flies a red plane down an endless winding red-rock canyon. A head-math question shows; three rings come up with three numbers; he steers through the answer. The wrong rings are the real mistakes, so a miss names his slip and How to do it shows the head-math way; the question comes back once, unpaid. First tries bank Power, spent when he chooses on a Turbo (refused near a ring, cut out 120 m before one) or the leg's stunt: a barrel roll under the Red Arch, a knife edge through the Needle, a loop at the Great Arch. Three legs (morning, noon, sunset): level rings; rings high and low under arches; pillars to weave and wind. Missions Cadet (Grades 2-3), Ace (3-4), Stunt Master (4-6).
- Checks: node v2/tests/canyon.js, 6 ok (bank 21,600 questions; idle 90 s pays nothing; pause; turbo timing; Cadet flown with the real keys, 2 misses named and retried unpaid, 3 legs, 3 stunts, payoff; 390 touch layout). Emulator: about 84k triangles, 38 draw calls.
- Its own pull request to main: none yet (after the cold play).
- Open questions: none. Art wanted (not blocking): a recorded small-plane engine loop (the wind recording stands in).
