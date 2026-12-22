# Kriyah Kingdom: the course (what a boy learns, in what order, and how)

HoS 2026-12-16: "the actual Kriya part is ... not anywhere close ... It's not an immersive learning experience ... make the curriculum incredible ... so deep, so amazing, so ambitious."

Before tonight, "practice" was the checkup's list (all the letters, then all the nekudos). That tests a boy; it does not teach him.
Now every boy walks one road of 62 lessons, one skill on top of the last, Orton-Gillingham style, inside the kingdom.
Code: `public/course.js` (what he reads), `public/quest.js` (how it feels), `gate.js` `land()` (the castle he stands in).

## The road: 9 lands, 62 lessons

HoS 2026-12-17: "Why doesn't it start with Aleph Beis the first level ... and grow ... I don't get the curriculum." He chose:
the Alef-Beis in order, each letter read with Kometz the day he meets it (he reads from the first day), then the other nekudos;
the three listening lessons (clap the beats, the first sound, push the sounds together) moved off the road into the Warm-up Garden
("Listening game"). Boys already on the road keep every letter they passed (course.js carry()); the gates they take again.

| Land (castle) | Lessons | What he can do at the end |
|---|---|---|
| The Letter Fortress | Kometz with Alef and Beis, then Veis, Gimmel, a letter at the end, Daled, Hei, Vov, Zayin, Ches, Tes, then a check | read beats and words like אָב, בָּד, דָּג with Kometz |
| The Fortress Bridge | Yud, Kaf, Chaf, Chaf sofit, Lamed, Mem, Mem sofit, Nun, Nun sofit, Samech, check | the middle of the Alef-Beis |
| The Golden Gate | Ayin, Pei, Fei, Fei sofit, Tzadik, Tzadik sofit, Kuf, Reish, Shin, Sin, Tov, Sov, check | the whole Alef-Beis, every letter read with Kometz |
| The Nekudos Tower | Pasach, quiet letters at the end, Chirik, the Yud helper (ִי), check | aw, ah and ee |
| The Tower Garden | Segol, Tzeirei, check | all the "eh" and "ay" sounds |
| The Tower Top | Cholam, Cholam with Vav, Kubutz, Shuruk, check | every vowel |
| The Bridge | Sheva at the start (says), Sheva in the middle (quiet), ךְ, check | two-beat and three-beat words |
| The Secret Rooms | Chataf, Pasach at the end (גְּנוּבָה), the Dagesh that doubles, Kometz Katan, check | the hard rules of the siddur |
| The Siddur Hall | Modeh Ani, its second half, Mah Tovu, Torah Tziva, check | reading real tefillah lines smoothly |

Every land ends with a castle that opens for him when he passes its check.

## One lesson (about 10 minutes), the proven order

1. **Warm up**: a few things he already knows, picked by spaced review (what he slipped on comes back sooner).
2. **Meet** the new letter, nekudah or rule: its memory picture and story, the big shape, he says it 3 times (3 lights). Look-alikes (Beis/Kaf, Dalet/Reish, Kometz/Pasach...) get their own "or" card right away.
3. **Watch me (I do)**: the parts float apart, then slide together into one beat. The grown-up reads it to him.
4. **Together (we do)**: they read it out loud together.
5. **You read (you do)**: at least 6 items, his alone; a short stand-up stretch in the middle.
6. **Real words**: real words he can now read, with their meaning.
7. **Show me (the check)**: at least 4 items, scored on the first try. 4 of 5 (80%) moves him on; less, the lesson comes back tomorrow with more practice (never a "fail" screen).

A slip is fixed on the spot (OG): the card turns blue, the grown-up gets 2-3 short steps (finger under each beat; together fast; he reads it alone), and that item comes back once more a little later.

**The rule that matters most: every item he is shown uses only what he has learned.** The checker (`scratchpad/c/check.js` during the build) went over every item of all 65 lessons: 0 items with a letter, nekudah or rule he has not met yet.

## The grown-up

One short line tells him what to listen for ("He should say: lah"), and two buttons: ✓ Right, Not yet. Signed-in copies record every answer (with no name) to grow the reading library.

## What a rebbe should check (kodesh review after it is live)

- The order of the letters and nekudos (does it match how our rebbeim teach in first grade?).
- The real-words list (`WORDS` in course.js) and their meanings; the siddur lines (`PHRASES`).
- Ashkenazi sounds in the "He should say" lines (aw for Kometz, o for Cholam, Sav for ת without a dot; a doubling dot splits the beats: אִמָּא is "im-maw").
- Kometz Katan words and the Sheva rules (which Sheva says, which is quiet).
- No holy names are used as practice words (the code blocks them).
- Chaf at the end: he meets ך in lesson 14 (counting from 0, as in course.js) and practices made-up beats ending in a bare ך (רֵך "raych"); ךְ with its Sheva comes in lesson 50, after Sheva. A printed siddur always has ךְ (or ךָ). Keep the bare ך for those lessons, or show ךְ from the start?
- Made-up words never have a dotted letter right after a nekudah (שָׁבָּ): in real Hebrew that dot doubles, so the made-up words would teach a wrong reading (fixed 2026-12-16).
- Siddur lines: the course prints מַה טֹּבוּ as a siddur does, with the dot in the Tes, and the grown-up hears "mah to-voo". The doubling lesson teaches a dot right after a nekudah inside one word; this dot starts a new word, so he is not taught to say "mat-to-voo". Is "mah to-voo" how our rebbeim want it read?

## Still to come

- The grown-ups' report and the Map Room follow the course (which land, which lesson).
- Spoken models (the General says the sounds) once the recordings exist.
