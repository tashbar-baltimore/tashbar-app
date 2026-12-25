# The Escape Lab: HANDOFF (seat ADV-ESCAPE, 2026-12-25)

## What it is
Zeidy's attic lab has three locked rooms; punctuation is the mechanism of every lock (the move in the game is the skill):
- **The Comma Vault** (g4-36): the sentence is engraved on the vault door; he sets brass comma pegs in the gaps (tap, or arrows + Space/comma) and turns the wheel (Enter). Right: the wheel spins and the bolts slide back. Wrong: the wheel jams and the gap that is wrong glows red.
- **The Apostrophe Doors** (g4-11): the plaque has the owner, a keyhole and the thing owned, with "(one owner: the map belongs to Zeidy)". Three keys: 's, s', s (tap or 1 2 3). Wrong: the door jams and the misspelled word shows struck through.
- **The Title Code** (g4-38): a book title in small letters; each word is a lamp switch he lights for a capital, then Run the code. Wrong: the word that is wrong glows.

Each room: Watch me (worked lock, steps spoken, waits for Got it) → Together (help shown, unpaid) → 5 locks (the fifth the big one: all three comma rules / a long title) → a fresh practice lock of each kind he missed (unpaid). Same mistake twice opens How to do it. Three first tries earn a magnifier (up to 2; M): it points at the part of the rule, never the answer, and that lock is unpaid. Each room earns its brass key (lab map remembers them); "Escape the whole lab" runs all three rooms with the boss music in the last; best stars, times escaped, best time (for himself, no timer pressure). Pause (P/Esc, tab hidden), Calm. End: payoff, stars, "Back to the lesson" (postMessage half-done) when ?from=lesson.

Money: STAGE.right / STAGE.wrong only; server list src/V2Money.js 'escape'.

## Features from the catalog
002 mission framing, 005 rooms as levels, 009 world reacts to the answer (wheel/bolts/door/lamps), 012 named mistake shown in the world, 016 Watch me / Together, 024 earned tool (magnifier), 028 collectibles (keys), 036 boss room (last room, big lock), 045 practice of what he missed, 053 personal best, 057 replay (fresh deal), 063 keyboard play, 065 phone play, 081-083 pause / calm / sound.

## Proof (node v2/tests/escape.js: 7 ok, 0 fails)
- Bank: 600 deals of every room (14,400 locks); every possible comma placement tried (about 360,000 wrong answers): the right one (with or without the optional comma before "and") judged right, every other judged wrong, named in 10 words or fewer, and pointed at a gap; both wrong keys named; every single title word flipped is named and points at that word; no lock twice in a room; every kind dealt.
- Idle 90 s: nothing paid, nothing passed; Watch me waits.
- Pause stops the timers.
- Robot escaped the whole lab with real keys only; 2 misses on purpose: named, the wrong gap glowed and the wrong spelling showed, both back as practice unpaid; 3 keys; pay (preview) = first tries x rate.
- Magnifier: earned after 3 first tries, points at the rule, that lock paid nothing.
- Phone 390x844: every gap, key, switch and button on screen, nothing wider. No page errors, no missing files.
- Looked at as a boy at 1366 and 390 (each room, Together, a miss).

## Open gap (said plainly)
Meir's 00:52 visual directive (GAMES-2-REBUILD.md) asks for a moving world, not a still picture with sliding parts. The rooms today are still library pictures (dimmed) with animated mechanisms (wheel, bolts, door swing, lamps, doors parting between rooms). The punctuation play is complete; the room look is not yet at that bar. Next visual step: a layered lab (parallax shelves, swinging lamp, light through the door as it opens, Zeidy walking ahead between rooms).

## Next
1. REV-ADV-ESCAPE: a fresh cold play by a seat that did not build it.
2. COORD: wire into HALF.map as the game half of g4-36 / g4-11 / g4-38 (?r=comma / apos / title&from=lesson).
3. Art: uses library pictures only (core-w13-g3u4-opener, core-c45-u51-opener, core-c45-b4-ch2-map, core-c45-b4-cover, core-w13-ending-today). A proper lab/vault picture set could be ordered later; none needed to play.
