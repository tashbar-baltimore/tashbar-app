# The rough-edge list: how the kingdom feels (seat ROOMS-WORLD, WORLD-PLAN 1.1, 1.2, 1.5)

What it is for: a boy who struggles walks in, feels he belongs in a marvelous world, and every move of the camera and every door
feels real and calm, never cheap, never a jolt. Looked at 2026-12-17 06:00 UTC on `claude/kriyah-system`, a made-up boy, 1366x768
and 390x844 (scale 1 pictures in the scratchpad, never in the repo). Frame times measured in the page (rAF gaps), software GL.

Owner: **W** = ROOMS-WORLD (world.js, gate.js, kksound.js), **S** = ROOMS-STAGE (the room and the card), **A** = ROOMS-ART (pictures).

| # | Where | What a boy sees now | Fix | Owner | State |
|---|---|---|---|---|---|
| E1 | Courtyard, golden door | He taps it, walks up, and the camera pushes into a flat painted door until it is a blur, then a white flash. The door never opens. | The five doors become real leaves on hinges that swing inward; warm light spills out onto the floor; the camera glides through the opening in one eased move; warm (not white) light carries him in. Until ROOMS-2 door leaves come, the leaves are cut from the painted palace itself (same pixels, nothing looks different until they move). | W | DONE 06:20 (88de540) |
| E2 | Courtyard to lesson | A white flash and a cut; the lesson then starts on an outdoor road (the old "land" path). | Gold-warm fade through the doorway; the door closes behind him with a soft thud; outside sound fades to the room's quiet. The room itself is S's (stand-in 3D room until pictures). | W + S | W part DONE 06:20 (warm light in, door creak, outside sound fades); the room is S (stand-in in, 645b109) |
| E3 | Lesson to courtyard | Back in the courtyard with a cut; the camera already standing in the middle. | Out into the light: he starts in the open doorway, glides back into the courtyard, the door closes behind him, then the cheer (and the rank ceremony when he has one). | W | DONE 06:20: he comes out of the door he went in by (within 3 hours), turns to the palace, the door shuts behind him |
| E4 | Walk to the door | 283-300 ms frozen frame at the switch to the lesson (both sizes); WORLD-PLAN 6 allows 100. | Build the room while the light covers the screen, in small pieces, or before the walk ends; measure again. | W | MEASURED 06:55: every frame over 100 ms falls while the light veil fully covers the screen (opacity 1: building the room or the courtyard); nothing frozen is seen. Recheck on a real Chromebook. |
| E5 | Courtyard, the General | At 1366 he stands on top of a column; at 390 he floats in the sky. | Stand him on the ground at the side (a screen overlay must touch the floor line), or bring him into the world. | W | DONE 06:40: wide, he stands on the floor at the bottom left, his words above his head; phone, his face in a gold medallion beside his words |
| E6 | Gate at 390 | The top half of the screen is empty blue sky; the gate is small at the bottom. | Look a little up from lower, or move the camera closer on a tall screen so the gate fills the middle. | W | DONE 06:40: on an upright phone he walks closer and looks up; the gate fills the screen when it opens |
| E7 | Walkers near the camera | A man passing close is half see-through (the fade near the camera); people are flat cut-outs when seen at an angle. | Fade only when very near and fast; keep people turning to face him (no paper-thin side views); shadows under every one. | W | DONE 06:55: the fade near him is short (0.5 m); people are always turned to him (billboards); the gate guards now turn fully too |
| E8 | Gate plate | The ground line under the gate picture is a hard straight edge where the painted ground meets the 3D road. | A soft blend strip (a low hedge or flowerbed) along the seam. | W | DONE 07:20: the road runs to the threshold; flowers along the foot of the gate wall |
| E9 | Rank pill at 390 | "King's Gues" cut off. | Shorter (crown + "1 of 6") on a phone, full name on a wide screen. | W (gate.js) | DONE 06:40: the whole rank name, the top row wraps if it must |
| E10 | Lesson title at 390 | "THE LETTER FORTRESS" small caps overlap "Meet Alef, Beis and Kometz". | Room title lives with the room (S); until then, space them. | S | |
| E11 | Close-up of painted pieces | The palace and the gate are single pictures; walking close shows their blur. | The camera never comes closer than the picture's own sharpness allows (stop at the threshold, the door opens, then through). | W | DONE with E1: the camera stops on the steps, the door opens, then he goes through |
| E12 | Sound | Footsteps and ambience; no door creak, no change of sound inside. | Door open/close sounds (library, `art/sounds`), outside ambience fades over 1 s when the door closes; room quiet sound (S picks the room's). | W | DONE with E1: door creak and soft close (kksound door), outside sound fades as he goes in |

| E13 | New rank in the courtyard | Sparkles and Yanky's hop only; nobody in the kingdom notices. | People come from all sides, stand round him facing him and cheer, then go on their way (W.ceremony, about 11 s). | W | DONE 06:55 |
| E14 | Courtyard at exactly 16:10 (1280x800, a common laptop) | No door names at all: the plaques hide below 16:10 and the dock hides from 16:10 up, so 16:10 had neither. | Plaques show at 16:10. | W | DONE 07:35 |

Not rough (keep): the gate leaves swing on hinges with light; people walk up, wait, and go in with him; the courtyard is a real
3D space with walkers; 0 console errors; 0 missing pictures; median frame 17-33 ms.
