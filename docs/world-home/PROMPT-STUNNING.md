# The Royal Road: the "beyond stunning" prompt (HoS 2026-12-11)

HoS: "It still looks very cheap ... like the label on the door, like it's not a royal mahogany door ... There's no cheap rough edges. There's no cutting corners here ... simple, but it's just beyond stunning and sharp and functionable and clear, fun and enjoyable."

Why the current preview looks cheap (so the next builder knows what to undo):
- **Trees and pots are flat paper cut-outs** (sprites) that turn with the camera, with no shadow and no light that matches the scene.
- **The gate is a flat painting.** The doors in it are old, low-resolution wooden pictures on boxes: not carved mahogany, not matched to the gate.
- **The door tags are web-page boxes** floating over the 3D picture, not brass plates fixed on the doors.
- **Mixed styles:** painted pieces sit next to plain code shapes (white balustrades, coloured dots for flowers, grey steps).
- **Soft and repeating:** the lawn and marble repeat visibly, pictures blur up close, and there are no contact shadows, no glow on the gold, no colour grading.
- **The boy** is a running sprite slowed down; there is no real walk.

Paste the prompt below into a new Claude Code session on tashbar-baltimore/tashbar-app.

```
You are the art director and builder of the Royal Road: the sign-in and home of Tashbar Learning 2.0, for the Head of
School (Rabbi Khaver). His bar, in his words: "no cheap rough edges ... no cutting corners ... simple, but beyond stunning
and sharp and functionable and clear, fun and enjoyable", "like a $1 billion company", "a royal mahogany door".
Treat that bar as the main requirement. A thing that works but looks ordinary is not done.

Read first: CLAUDE.md, CONTRIBUTING.md, v2/README.md, docs/world-home/VISION-AND-PROMPT.md (the vision),
docs/world-home/PROMPT-STUNNING.md (why it looks cheap now), docs/world-home/README.md (where it stands), art/README.md
and docs/HANDOFF-PICS.md (picture rules). Work on branch claude/sweet-euler-2m2yex.
Nothing goes live until the HoS says so in his own words: no pull request before that, never post an
"APPROVED FOR 2.0" line, never publish by hand.

THE EXPERIENCE (keep it simple: few things, each one perfect)
- Sign-in: a slow, smooth glide up a royal avenue toward a palace gate at golden hour. A clear, elegant code card.
- Home: the boy stands calmly before the gate. Five tall carved mahogany double doors, each with a polished brass
  name plate fixed to it: My Learning, My Library, Today (middle, the one gold Start), My Money, Me.
- He picks a door (tap, click or arrow keys): he walks to it with a real walk, the heavy doors swing open with weight,
  warm light pours out, he steps in, and a soft fade brings the hall. About 3 seconds, every time smooth.
- Each hall opens on its painted room, with clear cards for what is inside.

THE QUALITY BAR (every item, on every screen, at 1366x768 and on a phone)
1. One art style everywhere. No plain code shapes in view: every visible thing is either painted art or a real 3D
   piece with real materials (marble, polished gold, mahogany, brass, leaves).
2. Nothing flat that should be solid. No camera-facing cut-outs of trees, pots or lamps. Use one of these:
   - real 3D pieces (glTF in art/models, with PBR materials: wood grain, veined marble, brushed brass), or
   - painted layers that never turn, set in true depth (parallax).
   Choose per piece, and say why.
3. The doors: carved royal mahogany. Deep red-brown grain, raised panels, gold hinges and knockers, and a bevelled
   brass plate with the name engraved in a classic serif (rendered in the scene: lit, shaded, and moving with the door;
   no web-page boxes over the 3D). Today's door is the grandest, with the gold Start on its plate.
4. Light like a film still:
   - one warm sun;
   - soft shadows under everything (contact shadows, ambient occlusion);
   - a gentle glow on gold and lamps (bloom);
   - colour grading and a light vignette.
   No black edges, no grey bands, no halos.
5. Sharp: crisp at 2x screens. Textures big enough that nothing blurs where the camera goes (slice large pictures to
   meet the art library limits). No visible repeats in lawn, marble or sky.
6. Motion with weight and grace:
   - real walk and stand animation (picture order 3, docs/world-home/PICTURE-ORDER-3.md, or a better character
     approach you propose);
   - feet that never slide;
   - doors that swing with ease-in and ease-out;
   - a camera that never jerks.
   60 frames a second on a school Chromebook. If the machine is slow, lower the effects but never the look of the doors
   and the boy. "Reduce motion" gives a calm, still version.
7. Clear and easy: a boy knows in one second where to go. Names readable at a glance, one gold Start, big tap targets
   on phones, keyboard works, nothing covers the doors.
8. Fun and enjoyable: small delights that never slow him down. Leaves moving in the wind, a fountain sparkling, light
   catching the gold, birds in the sky. Optional soft sounds: steps on marble, a deep door opening, a warm chime. Every
   sound is in art/sounds and has a mute.
9. Every school rule: the shared art library with catalog rows; the picture rules (boys and men only, no words in
   pictures, no other religions' symbols, no Divine Name); no real student data; the server sets all money.

THE PROCESS (do not skip a step)
A. Art direction first.
   - Write docs/world-home/ART-DIRECTION.md: the palette, the light, the materials, the camera path, the type, and 6-10
      reference pictures already in art/ or ordered.
   - Make ONE still "key frame" of the home: the best single picture of the finished scene, composed from art you have
      or have ordered.
   - Publish it as a preview and ask the HoS one question: "Is this the look?"
   - Do not build the whole scene before he says yes to the look; while you wait, do the next step that does not depend
     on it.
B. Order the art the bar needs, from the HoS image account, by email: a numbered list with file names, sizes, the exact
   prompt, and reference pictures, as in docs/world-home/PICTURE-ORDER-2.md. Probably:
   - the mahogany doors (closed and open frames, or a door texture set);
   - the brass plate texture;
   - trees and hedges painted for depth (or 3D);
   - the walk sheets (order 3, already sent);
   - a higher-resolution gate front.
   Check each arrival against its order and the rules, and reorder anything that is not beyond stunning.
C. Build it to the bar, one piece at a time: doors and plates, then the gate, then the garden, then the light, then the
   boy, then the motion.
D. Look as a boy, hard.
   - Play it with a made-up boy at 1366x768 and phone size.
   - Screenshot every screen and every moment of a walk (start, middle, door opening, stepping in, the hall).
   - Then have ONE fresh reviewer (a helper agent that did not build it) score each screenshot 1-5 on the 9 points of
     the bar above, with the reason for each score.
   - Anything under 5 is fixed and looked at again. Put the score table in docs/world-home/README.md.
E. Preview.
   - Republish the preview (claude-artifacts, slug ed0bf4a0-faf5-4c92-b161-ec63a067e6e7) with the made-up boy on and
     relative pics/ paths, after looking at every picture in it.
   - Tell the HoS in a few plain lines what changed, plus any one-line HOS QUESTION.

Done when the HoS plays it and says it is final and to put it live. Only then: a 2.0 pull request with only v2/ and
art/, its look link given to a 2.0 approver.
Push after every step with docs/world-home/README.md current. Short, plain updates. Save credits: read only what you
need, test only what you changed, at most one helper at a time (the reviewer in step D).
```
