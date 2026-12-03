ROW: SEAT ART AND SOUND · WORK BRANCH: claude/work-game-art-5 · GATE REACHED: n/a (kit/core change)

DONE
- src/GameCoreUI.html: the game sounds (GS_IDS, gsSound, gsMusic, gsJingle): api.sound / api.music for every game; the core plays map/round/boss music and the start/chapter/summit jingles; music off when sound is off, school music off, or his own music plays; ducks under read-aloud.
- docs/games/ART-KIT.md (Playing them in a game), docs/games/CORE-API.md (api.sound, api.music, register({music})).

NEXT
1. Browser check: scratch harness (loads the boy page, runs tests/lib/games.js page(), logs fetched and started sounds). Expect: world sounds fetched on open; kingdom then play music loop started; start jingle; no page errors.
2. DONE: checks in tests/lib/games.js (map wants the Kingdom music; a round wants the play music + start jingle; close stops it; server(): every GS_IDS sound is in art/sounds with a catalog row, passes locally). Then open the pull request "Games core: the kit's music and sounds in every game".

DECIDED
- In the core, not a new file (a new file needs Photos.js + Speed.js registration). Gain 0.3, duck to 35% while speechSynthesis speaks.
- His own music wins: the game music does not start while Music.html is playing.

OPEN
- GAME-TEX-1 textures not in the Art Inbox yet (Drive folder 1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W).

RUN
- node <harness> (see NEXT 1); GitHub runs the full kit.
