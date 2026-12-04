# Midbar Dash: the plan to a real 2027 game

HoS 2026-12-01: "comparable to video games out there ... the top things that exist ... a happy game, a fun game ... incredibly entertaining and something that's extraordinary. Tell me about your plan to make it a cutting edge 2027 video game for Kriah."

## Where it is now (honest)
A good start, not yet a real game. What separates it from the top games kids play:
- **The hero barely moves.** A few painted poses per move; top games have smooth animation for every move.
- **The world is flat pictures sliding by.** Top runners are 3D: the camera swoops and the world has depth, light and weather.
- **Few big moments.** Most of a run is the same gate again. Top games put a set piece every 30 seconds (a chase, a collapse, a leap).
- **Computer-made sounds.** Top games have real sound effects and music that rises with the action.
- **Little reason to come back.** No home to build, nothing to collect beyond light and trails, no story scenes.

What stays the heart: **every door, chase and treasure opens only by reading.** The Fix-It Tent stays for boys who struggle.

## The plan
1. **Choose the look (first).** Two test runs side by side, the same level: (A) today's painted look pushed as far as it goes; (B) **"HD-2D"**: a real 3D desert (depth, sunlight, fog, glow, a swooping camera) with the painted boys and props standing in it, the look of acclaimed new console games. The HoS plays both and chooses. (B) runs in the browser on a Chromebook (WebGL), with no new tools for the boys.
2. **A hero who moves like a real game hero.** Smooth animation sheets (8–12 frames each) for every boy: run, jump, slide under, swerve, stumble, fall and get up, celebrate, ride the camel; the same for the friends and Zeidy.
3. **Every level a ride.** A big moment in every level, opened by reading: sprint across a collapsing bridge, a camel chase through the canyon, outrun the sandstorm, leap the waterfall, a night run by lantern light, and the Great Gate of each world as a boss with a cinematic opening.
4. **It must feel great ("juice").** Real recorded or licensed sound effects, music that builds with his streak, camera shake and slow motion on big reads, light bursts, weather, reactions from the friends running with him.
5. **A reason to come back every day.** His **own camp** that he rebuilds and decorates with the light he earns by reading; camels, outfits and friends to collect; a daily journey; badges; class goals (no names shown to other boys).
6. **A story he cares about.** Short animated story scenes between worlds, told by Zeidy in the rabbi's voice; each rescued friend gets a scene.
7. **Proven with boys.** 5–8 boys play at each step; we watch where they smile and where they get bored, and check that their reading grows.

## What it needs
- The HoS's choice of look after playing both test runs.
- Many more pictures (about 200 over the coming weeks, in orders like 1–7), and possibly a 3D-model tool if the HoS wants full 3D characters (his decision, it costs money).
- A sound-effects library with a licence that allows school use (free CC0 libraries exist; the HoS approves).
- The rabbi's recordings (Hebrew sounds, Zeidy's lines). Their places are already in the game (`tools/midbar-dash-clips.js`); they come last.

## Status
- 2026-12-01 night: wall with doors, wrong door holds him, storm replaces water, "How to get home" card; picture order 7 sent (walls, door rooms, animals, treasure, Great Gates, world openings, sandstorm); HD-2D test run built and playable (step 1, B): source in `tools/prototypes/midbar-dash-3d/`. Builder's notes: the boy and props are flat pictures that face the camera (they look like cut-outs when the camera swings); no stumble picture of his own; the light washes over him at a right door; sun rays show faintly through walls; the code-drawn sandstone looks like bricks; phone portrait shows a lot of sky; plain sand beside the path. A finished game needs more boy frames (turning, fall, get up, running toward us), props from 3-4 angles or simple 3D models, a painted stone texture and door, ground detail, real sounds, the app's lesson data and save, the four runners and the other worlds, and a speed check on a real Chromebook.
