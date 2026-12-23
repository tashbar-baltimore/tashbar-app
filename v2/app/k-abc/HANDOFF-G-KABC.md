# G-KABC handoff: K ABC upgrade (MONDAY section 2, the 46 Kindergarten word-study game halves)

| Field | Value |
|---|---|
| Seat / session | G-KABC / session_01GJ5WbBuoCoXB8ax7m62CBj |
| Lock branch | `claude/claim-g-kabc` |
| Work branch | `claude/elegant-shannon-qm7qmm`, merged into `claude/v2-all` after each step |
| HoS ask | "Younger boys get clear action they can see"; chizuk "short, real, varied ... never the same line twice in a row ... a bigger celebration at milestones" |
| Files I touch | `v2/app/k-abc/game.js` (the frame every K ABC game uses) only; the unit files stay WSK-GAME's |

## Done (12-22)
- **Chizuk for Kindergarten, once in the frame (all 46 halves):** the 6 stock praise lines became pools by moment (right 12, fixed 6, 3 in a row 3, 5 in a row 3, end by stars 3+3+3); never the same line twice in a row; never a letter's name; at most 6 words. A game's own line that names what he did ("Banana! Up, up!") still comes first; at 3 and 5 first tries in a row the streak line follows it ("Three right! Look at you go!").
- **Bigger cheer he can see at 3 and 5 in a row:** party chime, sparkle bursts on both sides of the sky, Mendy jumps again (between rounds, never over a question).
- **The finale:** bursts across the sky one after another (3 to 5 by stars), then the stars and buttons as before; the end line by stars ("You did it! Every one!" / "You finished! You kept trying!").
- Checks: `v2/tests/k-abc-unit5.js` ok (every game to the end with a real mouse, one wrong move each, phone first rounds, spoken lines 12 words or fewer). Played u5 b-hunt and u6 slide to the end at 1366 (simulated).
- `v2/tests/k-abc-unit1.js` fails on "the menu shows Unit 1 games" (the K ABC map page, not touched here): WSK-GAME's.

## Next step
1. A fresh review of 3 halves (u1 rhyme, u5 b-hunt, u7 sent) at 1366 and 390.
2. Then: more movement inside the hunts (kites that sail across the sky, eggs that wobble before they hatch), shared in `units/hunts.js` with WSK-GAME.

## Playable link
https://tashbar-learning-v2--board-att1d7su.web.app/k-abc/play.html?u=5&g=b-hunt (other halves: the `page` of each `k-read/rN` line in `v2/app/games/half.js`)

## Review 1 (docs/v2-gallery/reviews/kabc-chizuk-rev1.json): chizuk 4, never blocks 4, K clarity 3, celebration 4, nothing broke 5
Fixed: the streak resets on any miss (G.wrong sets A.run = 0); plain K lines ("Three right! Super!", "Three in a row! Yes!", "You did it! Great work!", "All done! You worked so hard!", "You did it! You kept going!"); streak bursts out at the sides and finale bursts above the star row. Bursts stay small (K clarity 10: a small burst, never a storm; only at 3 and 5 in a row and at the end).
Open: a real-speed listen with real speech; a fresh look at the other 42 halves.

## 2026-12-23: the ride hunt (session_015qUdtmpGrUMuMvnC96qe7r)
- Done (1af670b4b): `ride(sp)` in `units/hunts.js`; u5 `b-hunt` = The Picture Run, u6 `z-hunt` = The Word Run. Mendy steers down a stone path; three cards wait in lanes (no timer, names said); tap a lane / arrows / swipe, then go; right flies to the letter's helper beside him, wrong bounces back; rock hop between rounds.
- Checks: `node v2/tests/k-abc-unit5.js`, `k-abc-unit6.js` (via a launched browser) ok; played at 1366 and 390, 0 errors.
- Next: a fresh review of the ride; then use `ride` in other units where a "starts with" hunt fits.

## 2026-12-23 ride pass 2 (session_015qUdtmpGrUMuMvnC96qe7r, private branch claude/vigilant-newton-uzx0a5, NOT merged)
- Build: claude/v2-all 1b3936d6f + this commit. Synthetic boy, SwiftShader emulation; speech host blocked (spoken words not heard).
- Wrong card now explains (ride only; other hunts keep the shared wrongLine): "Octopus starts with /o/. We need /b/. Like bee." while the helper (bee + b) hops. The card's first sound comes from picks.js `snd1` (now exported); every lure the ride can deal (CLEAR pictures, READ words) has a plain first sound (no sh/ch/th, c/k = /k/).
- Round 3 twist: "Last one! Watch the cards!", then the right card and a neighbour switch lanes (0.9 s, they arc past each other); he must follow the card, not the lane he heard it in. Rounds 1-2 unchanged; the rock still comes between rounds.
- Steps: build, serve, open k-abc/play.html?u=5&g=b-hunt and ?u=6&g=z-hunt; play one wrong then right; in round 3 watch the switch. Robot (mouse taps, G.expect targets) 1366 and 390: 3 rounds, 1 miss, lines as above, 0 errors. `k-abc-unit5.js`, `k-abc-unit6.js`: ok.
- Not driven here: keys and swipe on the ride (code read only; the unit tests use a real mouse).
- PENDING (physical): real Chromebook frame rate and audio; a person look. Owner next: merge into claude/v2-all when agreed.
