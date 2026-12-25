# K1-AUDITION 3a: Market Street, Kindergarten shops (Enterprise session_01JPKZXDSYPw7HZBdZUg2t7c)

Board `claude/v2-all` at `0d17b997b` (built with `v2/build.js`), opened as the lesson does: `/games/market/index.html?skill=<rung>&from=lesson`.
A Kindergarten boy who cannot read: a stand-in voice logs every spoken line, taps only, never reads. Real clicks/keys at 1366x768,
touch at 390x844. Probes: `probes/market-look.js`, `probes/market-play.js` (`node market-play.js W H tag skill missAt`).
Runs: ribbon shop (g0-math/long, MATH.MEAS.L01.01) 1366 x2 and 390 x2; fruit shelf (g0-math/where, MATH.GEO.L01.02) 390. 0 page errors.

**Verdict: keep the game; it already works for a pre-reader in most places. Add the pre-reader layer at three spots.**

## Good (seen)
- One gold Start; a 3-line spoken story (2 to 11 s); then each errand's ask is spoken ("Tap the longest ribbon.", "Put the pear above the apple.") with a 🔊 button to hear it again.
- The math is the picture: big ribbons on a start line; a 3x3 shelf with real pear and apple pictures; the corner signs are the same model (ribbons, fruit).
- A miss shows why in the world: the ribbons slide to line up at the start and the right one glows ("Line up the ends first!" on the trap ribbon); the right shelf cell glows ("Below is down."). Spoken.
- The same mistake twice sends him to "Let us learn it again", read aloud; then the errand comes back.
- Idle earns nothing: the street drives itself but a corner STOPS the wagon until he picks (230 s idle: no progress, no credit); errands wait for a tap.
- Whole run (10-11 errands, 3-4 corners) in 184-196 s, all three missions; touch: a tap on a corner sign picks that way (works at 390).

## SHOULD (to the G-MARKET owner; COORD to name one: latest Market claims G-MARKET-DEPTH-2 session_012aQwm2dTR6Hmws2oujQJwv, G-MARKET-COUNTER session_01MRZDZHQx3q5grcXoHrQ65T)
1. **No visual demonstration before his first try (pre-reader rule).** The first ribbon errand, the first shelf errand and the first corner start cold: spoken ask only. With Sound off a K boy gets only text. Add a short muted-safe Watch me on the first errand of each kind (a hand taps the longest ribbon after the ribbons slide to the start line; a pear flies to the cell above) and on the first corner (the wagon steers to a sign), then his own.
2. **The corner says its ask once and then waits in silence.** At every corner (8 of 8 seen) "Zeidy needs the SHORTEST ribbon. Steer to it!" is said once; idle 20 s (and 230 s in one run) brings no repeat and no help. The line under it, "Tap a sign to go that way." (the only how-to), is text only. Fix: say the how-to too, and after ~8 s idle repeat the ask and pulse all three signs (not the right one).
3. **"Let us learn it again" is a numbered text list** (3 lines) over the card, read aloud; nothing moves. For K, show it (the ribbons line up; the pear moves up/down/beside) while the voice says it.
4. **390: two banners overlap at the first corner of mission 2**: "Mission 2: The Clock-Tower Lanes. Pick the right way at every corner." sits on top of the corner ask (kw-06). The mission line is text only and not needed by a K boy; show it after the corner, or not on K.
5. **1366: the first stretch's steering hint is text only with keyboard words** ("Steer: ↑ ↓ Hop: Space. Hold → faster, ← slower. T turbo."), never spoken.

## NIT
- "Zeidy's first errand!" / "Next errand!" bubbles are text only (harmless). Praise lines "You're a pro at this!", "That's real skill!" are not plain K words (CLAUDE.md plain words); "Right!" / "You found the longest!" would be.

## Limits
- Sound not heard (speech stand-in); muted run not played (no demo exists, so muted = text; SHOULD-1). G1 shops (clock, coins) not played here; coins are covered by REV-G-MARKET-COUNTER.
- My bot pressed Got it on "Let us learn it again" after 6 s, which cut the spoken reteach at ~6 s (a boy may do the same: the button does not wait for the voice).
