# How it feels to a boy: the Royal Road and Kriyah Kingdom (2026-12-18)

The HoS (2026-12-18): "I still think things are choppy. Some of the graphics are choppy, and the functions are still very far from where we want them. It's like there's random icons. It's not a smooth experience at all. It's not a clear experience. It's more like overwhelming, busy, I don't know what to do next. When you open up to your alphabets, the first thing is like this weird situation."

This page is about what a boy sees and feels. Branches, merges, reviews and the go-live steps are in `docs/ASSESSMENT-2026-12-18.md` (branch `claude/amazing-ride-kp5fub`); this page does not repeat them.

How it was checked: played today as made-up boys, not from memory.
- Royal Road `claude/royal-road` at 9383c00f: a boy with work today, a boy in class, a K boy and the first K alphabet game, at Chromebook (1366x768) and phone size, with `tools/royal-look.js`.
- Kriyah Kingdom `claude/kriyah-system`: a new family, a boy who reads some, and lesson 1, at both sizes, with its own `play-start.js` and `play-lessons.js`.
- No page errors anywhere, and every test passes. **The tests pass, but the experience is not there yet.** The problem is clarity and calm, which no test checks today.

**HoS answer, 2026-12-18:** he agrees with the Kriyah Kingdom part only. The Royal Road part is withdrawn: the motion, the floating icons and the walk are meant to be exciting, "I'm not here to make it fast"; and My Learning is already handled (the core pieces light up or get an arrow on top). Do not use any earlier Royal Road prompt from this page. Kriyah Kingdom's work is the six-seat prompt in `docs/world-home/PROMPT-KRIYAH-CLEAR.md`.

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

## 3. The yardstick: exciting and clear

Motion, sparkle and excitement are welcome. On every screen a boy sees:
1. In 2 seconds he can tell what to do next.
2. Exactly one gold thing, and it is what the voice or words point to.
3. Nothing that looks tappable does nothing; no locked stickers in the middle of the scene.
4. Every picture has a job: no floating props, no empty plates.
5. One art style on a screen; nothing covers a letter, a name or a person.
6. Phone: nothing cut off, covered or doubled.
7. On a learning card the Hebrew is the biggest, clearest thing.

## 4. The prompt

The six-seat Kriyah Kingdom prompt is in `docs/world-home/PROMPT-KRIYAH-CLEAR.md`.
