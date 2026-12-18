# Front door audit (HoS 2026-12-16: "not immersive enough ... over the top incredible, immersive, floating, smooth")

The yardstick: the opening of the best games children love (the hub world of a top console platformer, Monument Valley, the Disney castle intro, Duolingo ABC, Khan Academy Kids). What they all do: the world never stops moving, the camera flies instead of cutting, every tap answers in under a tenth of a second with sound, light and motion together, all sound is one score in one key, and nothing looks like a web page.

| # | Where | What a boy gets now (version 1) | What it must be |
|---|---|---|---|
| 1 | Sound | Library clips from different sets: coin clinks, bells, a whoosh, a chest; different loudness, no key, abrupt | One score in one key (D major): each coin a rising bell note, the four together a melody; the gate opens with a deep boom, a swelling chord and a harp sweep up; soft fountain and birds under everything; every tap a gentle musical note; one Sound on/off |
| 2 | Arrival | The page appears at once | Fade in from dark, the camera drifts down onto the gate, the General walks in, the coins rise one by one |
| 3 | The world | One still picture | It breathes: a slow drifting camera, depth that follows the mouse, golden light rays, floating sparkles in the air |
| 4 | The General | A cut-out that jumps between poses; a plain white box for words | He breathes, slides in, and changes pose by melting; his words sit on a parchment scroll, appearing word by word |
| 5 | Coins | Round buttons that bob | Gold coins that turn in the light with a moving glint, lift and glow under the finger, then spin up in an arc with a trail of sparks |
| 6 | Jewels | A flat glow | Each jewel ignites: a burst of sparks, a ring of light, a bell; the plate glows brighter with each one |
| 7 | Gate opening | Crossfade to the open picture, a small zoom | Jewels flare, a flash of light floods the screen, the open gate is there under the light, the camera flies forward toward the door while Yanky walks in |
| 8 | Who is reading | Six web buttons | Six gold-rimmed plaques that float up one after another |
| 9 | To the courtyard | A hard switch | Through white light; the camera settles down from above into the courtyard |
| 10 | Courtyard doors | A bar of web buttons at the bottom | Name plaques hang on the doors themselves and float gently; a door glows when he points at it; light rays pour from the golden door (on a narrow phone the doors are off screen, so the plaques stay in a row at the bottom) |
| 11 | Grown-up buttons | Web buttons in the corner | Quiet glass labels that do not pull the eye |
| 12 | Smoothness | Some moves use plain timing; pictures can pop in | Every move eases like a real object; pictures load before the scene shows; motion only through the GPU; reduce-motion still honoured |

Still to come after this pass (needs new art or voice): the General's real recorded voice (plan step 7); a short music theme from the image/sound account; separate sky, castle and foreground layers for true depth (picture order KRIAH-GATE-2); the 3D golden road (plan step 5).

## Audit 2 (2026-12-16): "a whole other level, no rough edges"

What was still rough after pass 2, and what pass 3 did about it:

1. **The General and Yanky were cut from sprite sheets at uneven spacing**: poses jittered and the staff tip of the next pose showed. Now each pose is its own file (`kk-gen-*`, `kk-yanky-*`, `kk-yanky-step-1..8`), feet on one line, head centred.
2. **Yanky stood still.** Now he is a companion: he stands by the coins, hops at each jewel, is amazed when the fourth lights, walks up the road through the open gate (8 real walk frames), and salutes or jumps in the courtyard and garden.
3. **The world was still.** Now the fountains throw droplets and the pools ripple, birds cross the sky, and dust drifts in the light.
4. **Coins felt flat.** Now they lean toward the finger and fly on an arc with a turn and a trail; the jewel lights with a ring.
5. **The motion stuttered on slow Chromebooks.** The easing now uses frame time, so it moves the same at any frame rate.
6. **Walking Yanky popped to the top of the screen** (an old stage rule `.gate img`). It's fixed with a stronger rule.
7. **What only new pictures can fix** (order KRIAH-GATE-2, 31 pictures, sent): true layers (sky, far hills, wall, door leaves that swing in 3D, foreground flowers) for deep parallax; an arrival fly-down; a General with a talking mouth; a coin edge so coins truly spin; Yanky's crown pose with his kippah.
