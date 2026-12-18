# How it feels to a boy: the Royal Road and Kriyah Kingdom (2026-12-18)

The HoS (2026-12-18): "I still think things are choppy. Some of the graphics are choppy, and the functions are still very far from where we want them. It's like there's random icons. It's not a smooth experience at all. It's not a clear experience. It's more like overwhelming, busy, I don't know what to do next. When you open up to your alphabets, the first thing is like this weird situation."

This page is about what a boy sees and feels. Branches, merges, reviews and the go-live steps are in `docs/ASSESSMENT-2026-12-18.md` (branch `claude/amazing-ride-kp5fub`); this page does not repeat them.

How it was checked: played today as made-up boys, not from memory.
- Royal Road `claude/royal-road` at 9383c00f: a boy with work today, a boy in class, a K boy and the first K alphabet game, at Chromebook (1366x768) and phone size, with `tools/royal-look.js`.
- Kriyah Kingdom `claude/kriyah-system`: a new family, a boy who reads some, and lesson 1, at both sizes, with its own `play-start.js` and `play-lessons.js`.
- No page errors anywhere, and every test passes. **The tests pass, but the experience is not there yet.** The problem is clarity and calm, which no test checks today.

## 1. The Royal Road (2.0's front door)

**What we have, and it works**
- **Sign-in:** the gold number coins, then a walk up to a real painted palace.
- **The doors:** five door names a boy can read, and the door he points at lights up.
- **Start:** the gold Start sits on the Morning Door step.
- **Rooms and extras:** My Learning as a garden, a K–1 castle, sounds, a no-3D palace, and staff and parents in fast.
- **Speed:** the first screen is about 1 MB.

**Where it is choppy (seen today)**
1. **Too long before he can do anything.** After the code he watches about 10–12 seconds of walking (gate, archway, avenue) before Start appears, every time he signs in.
2. **My Learning is the busiest screen in the app, and it is where the work is.**
   - About 30 birds swirl across the sky, and two bells have sound-wave marks around them.
   - The six pieces of work show as three big pedestals plus three small floating labels, in no order.
   - A strip of 11+ subject chips (Kodesh, Chumash Lab, Torah Tracks, English, Reading, Math, Science, Electives, Vocational, Lessons, …) runs off the right edge.
   - Nothing says "this one first", nothing shows 1-2-3, and nothing shows what is done.
   - This is "I don't know what to do next."
3. **Random icons.**
   - My Money opens on a vault with a sandwich floating in it, called "The Canteen", and a lock at the edge.
   - The K castle's third door has an empty name plate (look log N8).
   - The K castle stands on a blank cream floor that fills the bottom quarter of the screen.
4. **Phone.**
   - The sign-in coins sit in two uneven, overlapping rows.
   - The greeting sits on top of the TASHBAR band (B4).
   - Door names are cut off at the screen edges.
   - The name of the door he moved to hides under the arrow (B5).
   - The gold Start stays under whichever door he swipes to (N7).
   - The top of the K castle is blurred (N9).
5. **Keyboard.** After right then left, Up opens My Money, not My Learning (N6). On the K castle, Up does nothing (N11).
6. **The first alphabet a K boy opens (K Kriyah, unit 1, "Mendy's first day"). This is the "weird situation".**
   - **The first screen:** a big green play button is parked in front of a toy-block house, with a rebbe standing in front of the house. The street behind them is a blurred photo, and a boy is cut off at the left edge. There are no letters and no words.
   - **The only text:** a tiny note for grown-ups ("the computer voice for now").
   - **After play:** people pop in. Then a big blue Alef appears and a man stands right on top of it.
   - Nothing tells the boy what he is learning or what to do.
7. **The styles don't match.** Painted palaces, 3D toy figures, blurred photo backgrounds and flat cartoon icons all appear on the same screens. That is the choppy look.

## 2. Kriyah Kingdom (`kriah-site/`)

**What we have, and it works**
- **The course:** 67 lessons in 10 lands, with the checkup that finds where he starts and the grown-up's choice.
- **Lessons:** one card at a time, a grown-up line on every screen, and the pre-live link. Every lesson plays at both sizes.

**Where it is choppy (seen today)**
1. **The courtyard says one thing and shows another.**
   - **Chromebook:** the king says "Tap the gold door," but the gold button floats over the fountain, not on the door.
   - **Doors that do nothing:** four coloured doors (green, blue, purple, red) do nothing.
   - **Sticker cards:** four cards (Garden, Library, Treasury, My palace) sit on the scene, three with locks; "My palace" is half hidden in the flowers.
   - **The top bar:** the rank pill, three grey buttons and the sound button.
   - **In all:** about 12 things on screen before he has done anything.
2. **Phone courtyard:** a jewellery stand, a potted tree and a pile of books float on a dark band under the fountain. They are the "random icons." Below them are a locked "Garden – after your lesson" card, two arrows and the gold lesson button.
3. **Lesson 1's first minute is a lot for a 5-year-old.**
   - **The first card:** it shows three tiles at once (אָ, בּ, א) while the king says "Alef, Beis, Kometz. Let's read!" The Kometz appears on an Alef before he has met either one.
   - **The first lesson itself:** the first thing he learns is that Alef is "quiet". The letter's picture (a watermelon Alef) is a small square beside the plain letter. A "Royal stretch! Jump 3 times!" kangaroo comes in the middle of the lesson.
   - **The room:** it is the same on every screen, and its wall of hanging lamps reads as clutter.
   - **The grown-up's line:** it is in small type in a thin dark bar at the bottom.
   - (Kometz from lesson 1 and the order Alef, Beis, Kometz are decided. The fix is how it is shown, not what is taught.)
4. **Two K alphabet courses.** 2.0's K Kriyah (opened by the Royal Road's K castle) and Kriyah Kingdom both teach the Alef-Beis, in different ways and different looks. A boy or parent meeting both gets two different first days. HOS QUESTION, already asked in the other assessment.

## 3. What "smooth and clear" means: the yardstick both prompts use

Every screen a boy sees must pass all of these:
- **First seconds:** in the first 2 seconds he can tell what to do next.
- **One clear next step:** exactly one gold thing, and it is the thing the voice or words point to.
- **Few things to tap:** at most 5 things he can tap (Home, sound and Sign out count), and nothing on screen that does nothing when tapped.
- **No stray pictures:** no picture or icon without a job (no floating props, empty plates or locked stickers in the middle).
- **One look:** one art style per screen (no blurred photos behind cartoon people, no toy blocks in a painting), and nothing overlaps a letter, a name or a person.
- **Calm motion:** nothing moves that isn't telling him something; at most one moving thing besides the boy.
- **Phone:** nothing is cut off, covered or doubled.
- **Speed:** from code to the first useful tap takes at most 4 seconds (the long walk only once a day, and tapping skips it).

## 4. Prompt for the Royal Road: make it calm, clear and finished

```
You are a 2.0 Royal Road builder for Tashbar Baltimore (HoS: Rabbi Khaver). Read CLAUDE.md, then docs/world-home/ASSESSMENT-FEEL-2026-12-18.md (all of it: it is your job list and your yardstick), then the "Do not change" and "HANDOFF" parts of docs/world-home/PROMPT-ROYAL-ROAD-NEXT.md and docs/world-home/LOOK-LOG.md (branch claude/royal-road). Where the branch question is settled by docs/ASSESSMENT-2026-12-18.md Prompt C (moving to claude/v2-all), follow that; do not redo its merge work.

The HoS's words: "choppy ... random icons ... not a smooth experience ... overwhelming, busy, I don't know what to do next." Your one goal: every screen a boy sees passes the yardstick in section 3 of the assessment. Calm, clear, one next step. Do not add features; take things away and finish what is there.

Do not change, ever: the floating icons (the hall icons at the doors and the floating gold number coins). The one gold Start stays on the Morning Door outside; no gold Start inside My Learning. The HoS's decisions are final. Change only v2/, art/, tools/ and docs/world-home/. Never force-push, never open a pull request, never post "APPROVED FOR 2.0". Push at least every 20 minutes with a current HANDOFF.

Claim one seat by pushing an empty branch claude/royal-calm-<seat>; if it exists, take the next seat. One seat per session.

Seat 1, MY LEARNING ONE CLEAR LIST (the most important): today's work as one short list in order. The first piece is the one that glows (no second gold button; the Morning Door Start already opens it). Each piece shows its subject, its name, and a check when done. "Then:" shows the next one. The subject chips go behind one "All subjects" door, not a strip running off the screen. Calm the picture: no swirling birds, no bells with sound marks (if they are painted into the picture, order a calm version by email per PROMPT-ROYAL-ROAD-NEXT "Pictures"; until it comes, blur or cover them with the soft garden). Fix B13. Boy in class (1111) and boy with work (4444), both sizes.

Seat 2, FASTER TO START, AND THE PHONE: the walk-in plays in full once a day; any other sign-in, and any tap during the walk, goes straight to the doors in 2 seconds or less. Phone: sign-in coins in two even rows that never overlap; B4, B5, N7 (Start only under the Morning Door); names never cut off (the door he faces is whole; the neighbours may show a part, never a word cut in half). Keyboard N6.

Seat 3, EVERY ROOM HAS A JOB: walk through every door as a boy, a staff member and a parent. A room that is not ready shows one calm painted "coming soon" page in the same style, not a placeholder scene (no floating sandwich, no stray lock). Write the list in LOOK-LOG with what each room needs; order missing pictures by email.

Seat 4, THE K BOY'S FIRST MINUTE (the "weird situation"): the K castle (N8: name the third door or remove its plate; N9; N10; N11; the blank cream floor: path, lawn or the picture's own ground) and the first K alphabet game, v2/app/k-kriyah, unit 1 "Mendy's first day". Its first screen must say, in pictures and one spoken sentence, what he is about to learn ("Today you meet Alef!"). Inside: no play button parked on the scene, no one standing on a letter, no one cut off at the edge, no blurred photo behind cartoon people (one art style; order the backgrounds if needed), and no grown-up tech note on the boy's screen. Before you change v2/app/k-kriyah, read its own v2/curriculum/k-kriyah/HANDOFF-PROMPT.md and NOTES.md; keep its taught content and order; change only how it looks and opens. If someone owns that unit today, write to them in its HANDOFF and work on the castle side until they answer.

Every seat, before you say done:
- Film with node tools/royal-look.js (the boys you changed, cb and phone) and LOOK at every frame.
- Score each screen you touched against the 8 points of the yardstick in a table in your HANDOFF (pass/fail per point). A fail is not done.
- Add a script check where one can count it (gold buttons, tappable things, things off screen) to tests/lib/v2check.js or tools/royal-look.js, so it cannot come back.
- Update a single private look page and give its link; tell the HoS in two plain lines what a boy will feel differently.
- A question only he can answer: one line "HOS QUESTION: ..." and keep working.
Save credits: read only the lines you need; pictures at scale 1 for your own look.
```

## 5. Prompt for Kriyah Kingdom: make the first day clear and calm

```
You are a Kriyah Kingdom builder for Tashbar Baltimore (HoS: Rabbi Khaver). Read CLAUDE.md, then docs/world-home/ASSESSMENT-FEEL-2026-12-18.md sections 2 and 3 (branch claude/royal-road; it is your job list and your yardstick), then kriah-site/HANDOFF.md, kriah-site/FEEL.md and docs/kriah/PROMPT.md (branches claude/kriyah-system and claude/kriyah-board). Everything under "Decided" in HANDOFF is final (including the order Alef, Beis, Kometz and reading with Kometz from lesson 1): you change how it is shown, never what is taught or in what order. Work on claude/kriyah-system; push at least every 20 minutes; claim one seat on docs/kriah/LANES.md as "CALM-<n>". The go-live steps, voice recording, rebbe packet and proof tests are another prompt's job (docs/ASSESSMENT-2026-12-18.md, Prompt B); do not do them here.

The HoS's words: "choppy ... random icons ... not a smooth experience ... overwhelming, busy, I don't know what to do next. When you open up to your alphabets, the first thing is like this weird situation." Your one goal: a boy's first day (the courtyard, lesson 1, back to the courtyard) passes every point of the yardstick (section 3), at 1366x768 and 390x844.

Seat CALM-1, THE COURTYARD:
- What the king says is what is gold: the gold door itself is the lesson button (its name on the door), not a button floating over the fountain.
- A door or card that does nothing today is not shown as a door he can tap. Show it as part of the painting, or not at all; never as a locked sticker in the middle. "Garden after your lesson" appears after the lesson, where the lesson ends.
- The top bar shrinks to what a boy needs (his rank and the sound); "Readers", "The kingdom" and "For grown-ups" move to one grown-up door.
- Phone: no floating props on a dark band (the stand, the tree, the books): one calm painted courtyard and one gold lesson button.
- Count what is on the screen before and after, and put both counts in HANDOFF.

Seat CALM-2, LESSON 1's FIRST MINUTE:
- The opening card shows one thing at a time, in the decided order: Alef alone with its picture, then Beis, then Kometz under the Alef, each when the king names it. Never three tiles at once before he has met them.
- "Alef is quiet": show it, not just say it (a calm picture or gesture he understands at 5).
- The letter's picture is the big thing on the card when he meets the letter, the plain letter beside it.
- The stretch break comes where FEEL.md puts it; if it falls in lesson 1's first 2 minutes, move it after the first check (it is a "how", not a "what").
- The grown-up's line: at least 16 px, in a clear band that does not compete with the card.
- The room: less clutter behind the card (soften or crop the wall of lamps, same picture), so the card is the brightest, calmest thing.
- Play lessons 1-3 as a boy and fix each screen against the yardstick.

Seat CALM-3, ONE LOOK:
- Walk every screen a boy meets in his first week (play-week's boys). List every picture that does not match the land's painted style, every icon with no job, and everything that overlaps a letter, a person or a name.
- Fix what code can fix. Order the rest by email per CLAUDE.md (search art/CATALOG.md first; pictures come back to the Tashbar Art Inbox and issue #1489).
- Add a check to play-nolabel.js or a new play-calm.js that counts gold buttons, tappable things and things off screen on every first-day screen, so busy screens cannot come back.

Every seat, before you say done:
- Run the checks you touched (HANDOFF "Checks") and play the first day at both sizes, LOOKING at every screen.
- Score each screen against the 8 yardstick points in a table in your HANDOFF section (at most 12 lines; put the table in docs/kriah/LESSONS-LOOK.md).
- Update the pre-live link (it rebuilds on push) and tell the HoS in two plain lines what a boy will feel differently.
- One line "HOS QUESTION: ..." for what only he can answer, then keep going. Ask it once, here: "2.0's K Kriyah and Kriyah Kingdom both teach the Alef-Beis; which one is a K boy's course in 2.0?"
Save credits: read only the lines you need; pictures at scale 1 for your own look.
```
