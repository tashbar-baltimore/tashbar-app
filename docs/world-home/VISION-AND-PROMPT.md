# The Royal Road: the vision, and the prompt to finish it (2026-12-11)

## The vision (in the HoS's words, put together)

**Tashbar Learning 2.0 is the only place anything new launches.** The 1.0 app keeps running but will be discontinued. We stop building layers on top of layers in 1.0. We move over to 2.0 only what we want, how we want it, and only the upgraded, final editions of the curriculum and the features. Nothing launches until it is a fully working demo, totally approved and final. 1.0 may be used for a test drive first, if the HoS wants one.

**The Royal Road is 2.0's front door: the sign-in and the home.**
- **The look:** royal, rich, upscale, "like a $1 billion company", college level, but bright and fun for boys 7–14. Painted art everywhere; nothing on screen is a plain shape drawn in code.
- **The world:** a 3D world with the feel of Midbar Dash.
  - Sign-in: a calm glide up a royal avenue of marble, cypresses, gold lamps and flowers toward a palace gate. The boy types his 4-digit code.
  - Home: the boy, Ari, walks up the avenue to the gate. The gate has five royal doors, each with a small gold name tag.
- **Only four places, plus today's lesson:**
  - **My Learning:** lessons, Chumash Lab, Torah Tracks, The Arena, Games.
  - **My Library:** read for fun, the books his rebbe picked.
  - **My Money:** the Bank, the Store, the Canteen.
  - **Me:** talk to my rebbe, music, Olam Haba, my trophies.
  - The middle door is **today's lesson**, with the one gold **Start** button.
- **The movement has geschmack:** he walks calmly and clearly. He chooses a door, the doors swing open slowly, he steps into golden light, and the hall opens. Nothing silly: no squats, hops, sliding or sprinting.
- **Every hall** opens on its own painted room. Each room inside it is filled, one at a time, with the final upgraded edition of that feature from 1.0. Until then the room says "Coming to 2.0".
- **It is real:**
  - his own code, his name, his real money balance (always set by the server);
  - his real lesson for today once 2.0 lessons exist;
  - Kindergarten and Grade 1 boys get only their own path of real games, in skill order.
- **It works everywhere:** Chromebook (1366×768) and phone. There is a flat version for machines without 3D, and a calm version when "reduce motion" is on.
- **It follows every school rule:**
  - one door per place, the button system, no old screens;
  - the shared art library and the picture rules (boys and men only, no words in pictures, no other religions' symbols);
  - no real student data in the project.
- **The road to launch:**
  1. a preview page the HoS can play;
  2. he says what to fix, and it is fixed;
  3. he approves;
  4. only then, a 2.0 pull request (only `v2/` and `art/`), approved by a 2.0 approver after looking at its newest look link.
  Nobody else posts the approval line, and nothing is published by hand.

## Where it stands (2026-12-11)
- **Done** on branch `claude/sweet-euler-2m2yex`:
  - `v2/app/index.html` and `v2/app/royal/road.js`: sign-in, the Royal Road with the painted gate and garden, door tags, the calm walk, four hall pages, the crest (cross cut off);
  - picture orders 1 and 2 are in `art/`.
  - Preview: https://claude.ai/artifact/WGkTBbJdiLLohzX3RRR62z
- **Waiting:** picture order 3 (`PICTURE-ORDER-3.md`: Ari walking, standing, stepping through a door). Until it arrives, his walk is the running pictures slowed down.
- **The HoS said:** "I approve this. And don't put it live yet." Rabbi Khaver is added to `v2/APPROVERS.json` on the branch (not yet on main).
- **The 1.0 copy** behind `SH_WORLDHOME` (off) in `src/ShWorld.html` is for a test drive only.

---

## The prompt (paste into a new Claude Code session on tashbar-baltimore/tashbar-app)

```
You are finishing the Royal Road: the sign-in and home of Tashbar Learning 2.0, for the Head of School (Rabbi Khaver).
Read CLAUDE.md, CONTRIBUTING.md, v2/README.md, docs/world-home/VISION-AND-PROMPT.md and docs/world-home/README.md first,
and follow them. Work on branch claude/sweet-euler-2m2yex (pull it first). Nothing goes live until the HoS says so in his
own words: do not open a pull request before that, never post an "APPROVED FOR 2.0" line, never publish by hand.

Goal: a fully working, royal, upscale 2.0 entrance that the HoS can play as a boy and approve as final.

Do, in this order. Push after each step, and keep docs/world-home/README.md current.
1. Pictures. Check the image-account inbox for picture order 3 (Ari walking, standing, stepping through a door).
   - Check each picture against the order and the picture rules.
   - Add it to art/ with catalog rows (node tools/art-catalog.js).
   - In v2/app/royal/road.js, replace the slowed running frames with the walk sheet, the STAND frame with the stand
     sheet (breathing, looking left and right), and add the door push and step-through at the doorway.
   If the pictures have not come, do the steps below and come back to this one.
2. The walk with geschmack:
   - He walks at a calm, steady pace and his feet match the ground.
   - The doors swing open slowly, he steps into the golden light, then a soft fade into the hall.
   - The camera stays smooth and steady behind him.
   - Keys (left/right/up) and taps work; "reduce motion" skips the walk.
3. Royal polish:
   - Door tags read clearly at Chromebook and phone size.
   - Today's lesson card above the middle door, with the one gold Start.
   - No code-drawn shapes left in view; the flowers by the avenue are painted, not dots.
   - The sign-in card is clear over the avenue.
   - The phone layout keeps the doors and buttons uncovered.
   - Order any missing art from the image account, by email: a numbered list with file names, sizes and exact prompts,
     as in docs/world-home/PICTURE-ORDER-2.md.
4. Real data:
   - Sign-in with msSignInCode; name and balance from msLoad, set by the server only.
   - Today's lesson comes from 2.0 when 2.0 lessons exist; until then the Today page says so plainly.
   - Staff and parents are sent to the regular app.
   - Kindergarten and Grade 1 boys get only their own path of real games (tests/lib/k1home.js rule).
5. The halls:
   - List every room in the four halls against docs/one-door/STUDENT-FEATURES.md and v2/FEATURES.md.
   - For each, write which 1.0 feature is its "final upgraded edition" and what it needs.
   - Do not move a feature over without the HoS choosing it; write a one-line HOS QUESTION for each choice.
6. Look as a boy:
   - Play it with a made-up boy at 1366x768 and phone size; look at every screen (sign-in, home, each walk, each hall).
   - Fix what looks wrong.
   - Run the single checks you touched (art library, 2.0 check).
7. Preview:
   - Republish the preview page (claude-artifacts, slug ed0bf4a0-faf5-4c92-b161-ec63a067e6e7) with DEMO on and relative
     pics/ paths, after looking at every new picture.
   - Tell the HoS in a few plain lines what changed, what still waits on what, and any HOS QUESTION.

Done when: the HoS plays the preview, says it is final, and says to put it live. Then (only then) split the branch:
a 2.0 pull request with only v2/ and art/, its look link given to a 2.0 approver.
Short, plain updates. Save credits: read only what you need, test only what you changed.
```
