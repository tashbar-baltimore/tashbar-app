# G-META: My Kingdom (design, 2026-12-02)

**The ask (board row G-META, HoS 2026-12-02):** "the game builds on itself ... different goals ... a meaningful game ... that they want to come back to." The row: the Kingdom map that ties every game together: each game restores one region of the Mountain Kingdom; mastering skills in any game brings that region back to life on his own map; new regions open as games go live; one place he can see everything he has built; never paid in money, built by mastery.

**Skills:** all of them (it reads the mastery the server already keeps for every game, `src/GameCore.js`). No items of its own, so no answers per minute: it is the place a boy SEES what his answers built.

**The mechanic in one sentence:** every level he truly masters in any game (90% at speed on two different days, the server's rule) lights one lantern in that game's region, and a whole chapter mastered raises its landmark, so the Kingdom on his screen is exactly as alive as what he knows.

**How it differs from every live game:** it is not a game to answer in. The Sky Bridges is a bridge you build fact by fact; the K-1 path is a list of games; the old map (`src/GameMap.html`) is a lesson trail. My Kingdom is the one picture of ALL his games together, grown only by mastery, with a moment when a region comes back to life.

## The story
A winter storm dimmed the Mountain Kingdom. The bridges fell, the lanterns went out, and mist covered the islands around the great mountain. Reb Ezra (the guide, the shared `game-guide`) kept the plans. Every skill the boy masters wakes up a piece of the Kingdom. When every region shines, the Summit Lamp at the top lights the whole sky.

## The world (one screen, 3D, drawn in code)
- The great mountain in the middle, its Summit Lamp at the top (its glow = how much of the Kingdom he has woken).
- Around it, eight floating islands, one per region, each the home of one game (`src/GameKingdom.js` GK_REGIONS):
  1. **The Sky Bridges** (live, `sky`): six bridges between rocky peaks, one per chapter.
  2. The Word Tower (row G-E1W), 3. the Builders' Yard (G-E5), 4. the Map Tower (G-E6), 5. the Sorting Market (G-E3), 6. the Fix-It Hall (G-E4), 7. the Sky Garden (G-E7), 8. the Study Hall (G-K1, G-K2), plus the Echo Valley (G-E2). A region's island stays in mist, with no name, until its game is live (the builder of that row adds the game id to its region line: one line).
- Each live region: grey and misty at first; colour comes back as he works; one lantern per mastered level; each chapter mastered raises its landmark (a bridge, a tower floor, a garden bed) in gold; a region fully mastered gets its waterfall and the eagle circles it.
- The boy (`game-boy`) stands on the island where his next step is.

## Goals at every size
- **This visit:** the gold button names his very next step ("Go: The Sky Bridges, Times 3").
- **This region:** "4 of 20 lanterns lit" and the next landmark ("Next: the Pine Cliffs bridge, 2 more levels").
- **The whole Kingdom:** "Kingdom light: 4 of 20" (grows as games go live) and the Summit Lamp.
- **Daily:** "Today: one strong round" and his day streak (days in a row he played a round in any game).

## The moment (why he comes back)
The server remembers what he last saw. When he opens My Kingdom and something came alive since then (a level mastered, a chapter's landmark), the camera flies to that island, the lantern or landmark rises with light and sound (`game-sfx-rise`, `game-jingle-chapter`), and one line says what it was: "Times 3 mastered! A lantern is lit on the Sky Bridges." Then the camera pulls back to the whole Kingdom. Under 4 seconds, skippable with a tap.

## Doors (one door)
My Kingdom lives inside the game core: a quiet "My Kingdom" button on every game's map screen, and "See it in my Kingdom" on a round's end card when the round mastered something. Tapping a live island opens that region's card (its chapters and lanterns) with a quiet "Play" button; tapping a misty one says "This island is still asleep." HOS QUESTION in the pull request: should My Kingdom also be a stop under My learning?

## Flat version, speed
One canvas drawn in code (perspective projection, flat-shaded facets in the Kingdom palette, nothing to download but the shared flat pictures of the pine, lantern and boy, each a few KB). Reduce motion: no camera drift, the moment is a soft fade. A slow Chromebook (frames over 45 ms) drops to the flat picture: the same islands, drawn once, no animation.

## Server (`src/GameKingdom.js`)
`gcKingdom(token, sid)` -> `{ ok, regions:[{ id, name, live, games:[{ id, name, cur, curName }], parts:[{ id, name, state:'asleep'|'waking'|'alive', lit, of }], lit, of }], light:{ lit, of }, streak, today:{ rounds }, next:{ game, text }, fresh:[{ region, part, what }] }`. It reads each game's saved state; a level is lit only when the server says "mastered". `fresh` is what came alive since his last look (saved per boy; staff looking change nothing). Kindergarten and Grade 1: `{ ok:false, why:'k1' }`. No money anywhere.

## Tests (`tests/lib/kingdom.js`)
Server: a made-up boy with nothing sees the Sky Bridges island asleep; mastered levels light lanterns, a mastered chapter is alive, placed or built alone is only waking; `fresh` lists a new mastery once; the streak counts days; staff looking save nothing; K-1 refused; no money paid. Page: opens from the game's map, one gold button, the moment plays for a fresh mastery, tapping the island opens its card and Play opens the game, misty islands have no names, fits 1366 and 390 px, no page errors.
