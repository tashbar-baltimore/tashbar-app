# The General's lines: what the child hears (seat VOICE, WORLD-PLAN section 8)

**HoS 2026-12-17:** the child never has to read English. Every line the General says to him is spoken aloud.
**Voice (HoS):** "recording ... just regular ... nothing in Yiddish": one warm, plain English voice, recorded.

## How it works now (`public/say.js`)
- Every line the General says (`guide().say` in `gate.js`; the lesson's `say()` in `quest.js`) goes to `KKSay.speak`.
- A line with a recording plays it (`art/sounds/kk-say-<id>.mp3`; add the id and its exact words to `REC` in `say.js`).
- Until it is recorded, the browser's own English voice says it, **except**:
  - a line with Hebrew letters, a letter's or a nekudah's name (Alef, Beis, Kometz ...), or a Hebrew sound in English letters ("Listen: baw!"; marked `true` where `quest.js` calls `say`): the machine stays silent and the grown-up says it (the app shows him what to say). These lines wait for a real recording, and the Hebrew in them for the rebbe's.
  - his name: the machine leaves it out ("Welcome, Moshe!" is spoken "Welcome!").
- Tap the General's scroll (the small sound mark on its corner) to hear the line again.
- Sound off (the speaker button) silences it.

## What to record (one file per line; plain, warm, slow; a short pause before and after)
Record the words exactly. A line written with `{...}` is recorded in parts (the part in braces is not recorded).

### At the gate and in the courtyard (`gate.js`)
| id | Words |
|---|---|
| gate-welcome | Welcome to the Kriyah Kingdom! Every child here is royalty. |
| gate-who | Who is reading today? |
| gate-open | The gate opens for you. |
| gate-tap | Tap the gold sign. The gate opens for you! |
| gate-back | Welcome back! Tap the gold sign to come in. |
| gate-in | Come in! |
| garden | Warm up your eyes and ears! These games are just for you. |
| court-first | Today you start reading! Tap the gold door. |
| not-yet | Not yet! Your lessons open it. |
| game-best | A new best! Well done! |
| game-3 | Three stars! Well done! |
| game-end | Well done! Play again? |
| trace-start | Start at the dot. Follow the road. |
| trace-end | You traced them all! |
| race-show-1 | Read it out loud! |
| race-show-2 | Fast, before the clock! |
| room-palace | Your palace! Each new rank opens a new room. |
| room-locked | Not yet! A new rank opens it. |
| room-treasury | Your treasure! Every letter you learn shines here. |
| room-library | Your library! Tap a picture to see it big. |
| room-trophies | Your trophies! Can you beat your best? |
| room-study | Your road! Every land you finish lights up. |
| room-light | The Hall of Light! Every rule you know is a gold seal. |
| room-summit | The Summit! The whole kingdom is proud of you! |
| court-garden | The Garden is open. Come play! |   (CLEAR-2: the courtyard after today's lesson; also said after "Great work today")

### In a lesson (`quest.js`)
| id | Words |
|---|---|
| les-win | You know these. Read them! |
| les-review | First, a warm-up. Read me these! |
| les-ido | Watch me first. Listen. |
| les-wedo | Now together with me! |
| les-youdo | Now you read! |
| les-real | Real words now! |
| les-check | Show me you have it! |
| les-look | Let's look together. |
| les-together | Let's do it together. Then you alone! |
| les-slow | Slow, beat by beat. Then fast! |
| les-close | Look closely. Say it with me! |
| les-yes | Yes! |
| les-know | Now you know it! |
| les-yours | It is yours! |
| les-treasure | A treasure word! You can read it! |
| les-castle | The castle is yours! |
| les-jewel | Well done! A new jewel for your crown. |
| les-jewels | Well done! New jewels for your crown! |
| les-done | Well done! |
| les-chest | Every one you read right the first time goes in your chest! |
| les-proud | I am proud of you. Tomorrow it gets easier! |
| les-rest | Let's rest a moment. Breathe with the lantern. |
| str-guard | Royal stretch! Stand up tall like a guard! |
| str-jump | Royal stretch! Jump 3 times! |
| str-march | Royal stretch! March in place, 5 steps! |
| str-toes | Royal stretch! Touch your toes, then reach the sky! |

### Cheers after a right answer (`quest.js` cheer; GATE 12-22: fixed a hard one / beat a look-alike / a whole word / 3 and 5 in a row / fast / plain, never the same twice in a row)
| id | Words |
|---|---|
| cheer-1 | Fast and right! |
| cheer-2 | Strong! |
| cheer-3 | Like a prince! |
| cheer-4 | Beautiful! |
| cheer-5 | Right! |
| cheer-6 | Good! |
| cheer-7 | You got it! |
| cheer-8 | Yes, keep going! |
| cheer-gold | {number} in a row of gold! Amazing! (record "in a row of gold! Amazing!"; the numbers 10, 20, 30 ... with the numbers above) |
| cheer-9 | Yes! |
| cheer-10 | Quick as a royal runner! |
| cheer-11 | Nice reading! |
| cheer-12 | That is it! |
| cheer-13 | Look at you go! |
| cheer-14 | You are getting stronger! |
| cheer-15 | You fixed it! |
| cheer-16 | You stuck with it, and you got it! |
| cheer-17 | That one was hard. Not anymore! |
| cheer-18 | See? You can do hard things! |
| cheer-19 | You did not give up! |
| cheer-20 | The look-alike did not fool you! |
| cheer-21 | Sharp eyes! |
| cheer-22 | You saw the difference! |
| cheer-23 | You knew which one it was! |
| cheer-24 | You read a whole word! |
| cheer-25 | A real word. You read it! |
| cheer-26 | Word after word. You are a reader! |
| cheer-27 | You put it together! |
| cheer-28 | Three in a row! |
| cheer-29 | Three in a row! Keep it going! |
| cheer-30 | Five in a row! You are on a roll! |
| cheer-31 | Five in a row! The whole room is watching! |

### Each lesson's opening line (`course.js` SEQ `hook`; the General says it when the lesson opens; "Again today. You can do it!" instead when he repeats a lesson)
Generated from course.js on 2026-12-17 (67 lessons). **53 of them hold a Hebrew name or word** (column "Hebrew"): the machine voice is silent on those today, so a boy who cannot read hears nothing when those lessons open until they are recorded. They need a reader who says the Hebrew names the Ashkenazi way (Alef, Beis, Kometz ...): the rebbe, or someone he chooses. 
| id | Lesson title | Words | Hebrew |
|---|---|---|---|
| hook n:א+בּ | Meet Alef and Beis | Alef and Beis. Look at them! | yes |
| hook n:ג+ד | Meet Gimmel and Daled | Gimmel has a foot. Daled has a corner. | yes |
| hook n:ה+ו | Meet Hei and Vov | Hei has a window. Vov is a line. | yes |
| hook n:ז+ח | Meet Zayin and Ches | Zayin wears a hat. Ches is closed. | yes |
| hook n:ט | Meet Tes | Tes is a basket. | yes |
| hook cmp:ו+ז | Side by side: Vov and Zayin | Vov or Zayin? Look at the hat! | yes |
| hook check:fortress | The Fortress gate | Show me the letters. The gate opens! | yes |
| hook n:י+כּ+ך | Meet Yud, Kaf and Chaf at the end | Yud is tiny. Kaf is round. | yes |
| hook n:ל+מ+ם | Meet Lamed, Mem and Mem at the end | Lamed is tall. Mem has two forms. | yes |
| hook n:נ+ן | Meet Nun and Nun at the end | Nun bows. At the end it stands tall. | yes |
| hook n:ס | Meet Samech | Samech is round all around. | yes |
| hook cmp:בּ+כּ | Side by side: Beis and Kaf | Look close. Which one is it? | yes |
| hook cmp:ן+ם | Side by side: Nun and Mem at the end | Look close. Which one is it? | yes |
| hook check:fortress2 | The Bridge gate | Show me them all. Cross the bridge! | yes |
| hook n:ע+פּ+ף | Meet Ayin, Pei and Fei at the end | Ayin, Pei, and Fei at the end. | yes |
| hook n:צ+ץ+ק | Meet Tzadik, Tzadik at the end and Kuf | Tzadik has a straight back. | yes |
| hook n:ר+שׁ | Meet Reish and Shin | Reish is round. Shin has three heads. | yes |
| hook n:תּ | Meet Tuf | Tuf has two legs and a dot. | yes |
| hook cmp:ר+ת | Side by side: Daled and Reish | Look close. Which one is it? | yes |
| hook n:ב+כ | Dot or no dot: Veis and Chaf | No dot! Veis and Chaf. | yes |
| hook n:פ+ת+שׂ | Dot or no dot: Fei, Suf and Sin | No dot: Fei, Suf. Dot on the left: Sin. | yes |
| hook check:letters3 | The Golden Gate | Show me every letter. The gate opens! | yes |
| hook n:kometz+pasach | Meet Kometz and Pasach | Kometz and Pasach. Now you read! | yes |
| hook set:b1:2 | Kometz and Pasach: Vov to Tes | Kometz and Pasach: Vov to Tes! | yes |
| hook set:b1:3 | Kometz and Pasach: Yud to Samech | Kometz and Pasach: Yud to Samech! | yes |
| hook set:b1:4 | Kometz and Pasach: Ayin to Tuf | Kometz and Pasach: Ayin to Tuf! | yes |
| hook set:b1:5 | Kometz and Pasach: no dot | Kometz and Pasach: no dot! | yes |
| hook n:quiet | Quiet letters at the end | Quiet letters at the end. Shhh! | yes |
| hook set:b1:words | First real words | Real words! You can read them! | yes |
| hook n:chirik | Meet Chirik | Chirik: one little dot. ee! | yes |
| hook set:b2:2 | Chirik: Yud to Tuf | Chirik: Yud to Tuf! | yes |
| hook n:yud | The helper Yud | A Yud that just helps! | yes |
| hook set:b2:words | Words with Chirik | More real words! You can read them! | yes |
| hook check:tower | The Tower door | Read these. The Tower opens! | yes |
| hook n:tzeirei+segol | Meet Tzeirei and Segol | Tzeirei says ay. Segol says eh! | yes |
| hook set:b3:2 | Tzeirei and Segol: Yud to Tuf | Tzeirei and Segol: Yud to Tuf! | yes |
| hook set:b3:words | Words with Tzeirei and Segol | Real words! The helper Yud after Tzeirei too! | yes |
| hook check:tower2 | The Tower Garden gate | Show me ee, ay and eh! | yes |
| hook n:cholam | Meet Cholam | Cholam: a dot up high. o! | yes |
| hook set:b4:2 | Cholam: Yud to Tuf | Cholam: Yud to Tuf! | yes |
| hook n:cholamvav | Vov with a dot on top | A Vov with a dot on top: o! | yes |
| hook n:kubutz+shuruk | Meet Kubutz and Shuruk | Kubutz and Shuruk both say oo! | yes |
| hook set:b6:2 | Kubutz and Shuruk: Yud to Tuf | Kubutz and Shuruk: Yud to Tuf! | yes |
| hook set:b6:words | Words with every nekudah | Real words with every nekudah! | yes |
| hook check:tower3 | The Tower top | Read from the tower top! | yes |
| hook n:sheva | Meet Sheva | Sheva: a tiny, quick sound. | yes |
| hook n:chataf | Chataf | Chataf: a quick nekudah! | yes |
| hook c:א+ב | Every nekudah: Alef and Beis | Alef and Beis with every nekudah! | yes |
| hook c:ג | Every nekudah: Gimmel | Gimmel with every nekudah! | yes |
| hook c:ד | Every nekudah: Daled | Daled with every nekudah! | yes |
| hook c:ה | Every nekudah: Hei | Hei with every nekudah! | yes |
| hook c:ו | Every nekudah: Vov | Vov with every nekudah! | yes |
| hook c:ז | Every nekudah: Zayin | Zayin with every nekudah! | yes |
| hook c:ח | Every nekudah: Ches | Ches with every nekudah! | yes |
| hook c:ט | Every nekudah: Tes | Tes with every nekudah! | yes |
| hook c:י | Every nekudah: Yud | Yud with every nekudah! | yes |
| hook c:כ | Every nekudah: Kaf | Kaf with every nekudah! | yes |
| hook c:ל | Every nekudah: Lamed | Lamed with every nekudah! | yes |
| hook c:מ | Every nekudah: Mem | Mem with every nekudah! | yes |
| hook c:נ | Every nekudah: Nun | Nun with every nekudah! | yes |
| hook c:ס | Every nekudah: Samech | Samech with every nekudah! | yes |
| hook c:ע | Every nekudah: Ayin | Ayin with every nekudah! | yes |
| hook c:פ | Every nekudah: Pei | Pei with every nekudah! | yes |
| hook c:צ | Every nekudah: Tzadik | Tzadik with every nekudah! | yes |
| hook c:ק | Every nekudah: Kuf | Kuf with every nekudah! | yes |
| hook c:ר | Every nekudah: Reish | Reish with every nekudah! | yes |
| hook c:ש | Every nekudah: Shin | Shin with every nekudah! | yes |
| hook c:ת | Every nekudah: Tuf | Tuf with every nekudah! | yes |
| hook check:bridge | Across the bridge | Long words! Cross the bridge! | yes |
| hook d:1 | Open or closed? | Listen! Does the word stay open? | yes |
| hook n:closed | A letter at the end | The last letter closes it! | yes |
| hook d:3:kp | Closed words: Kometz and Pasach | Short words. A letter closes each one! | yes |
| hook d:3:i | Closed words: Chirik | Closed words with Chirik! | yes |
| hook d:3:ey | Closed words: Tzeirei and Segol | Closed words with ay and eh! | yes |
| hook d:3:o | Closed words: Cholam | Closed words with o! | yes |
| hook d:3:u | Closed words: Kubutz and Shuruk | Closed words with oo! | yes |
| hook d:4 | Closed words: all mixed | Every nekudah, every word closed! | yes |
| hook n:kaf-sheva | Chaf at the end with a Sheva | Chaf at the end: ch! | yes |
| hook d:6 | Open or closed? | Open, then closed. Hear the difference! | yes |
| hook d:7 | Two beats, closed at the end | Two beats. The last one closes! | yes |
| hook d:8 | Longer words | Long words! Open or closed at the end? | yes |
| hook d:9 | Closed words together | Read them together, like a sentence! | yes |
| hook n:sheva2 | The quiet Sheva | Sheva stops the beat! | yes |
| hook n:endyud | A Yud at the end that is said | A Yud at the end can talk: chai! | yes |
| hook n:mapik | A Hei with a dot at the end | A Hei with a dot says h! | yes |
| hook n:yo | Kometz, Yud and Vov at the end | Aw, Yud, Vov: it says awv! | yes |
| hook e:mid | Quiet in the middle | Shhh! Alef and Hei can hide in the middle too. | yes |
| hook n:ui | Shuruk and a Yud at the end | Oo, or ooy? Look for the Yud! | yes |
| hook n:endpasach | Pasach at the end | Pasach at the end comes first: roo-ach! | yes |
| hook n:dagesh | The dot that works twice | A dot that works twice! | yes |
| hook n:katan | Kometz Katan | A secret: sometimes Kometz says o. | yes |
| hook check:secrets | The Hall of Secrets | You know every secret. Prove it! | yes |
| hook h:mix | Everything mixed | Every rule you know, all mixed up! | yes |
| hook ph:0 | Modeh Ani | The first words every morning. | yes |
| hook ph:1 | Modeh Ani, part 2 | Now the end of Modeh Ani. | yes |
| hook ph:2 | Mah Tovu | What we say walking into shul. | yes |
| hook ph:3 | Torah Tziva | The first pasuk a child learns. | yes |
| hook check:siddur | The Siddur Palace | Read like a real Yid in shul! | yes |
| hook ch:0 | Bereishis | The first words of the Torah! | yes |
| hook ch:1 | Day one: light | Let there be light! | yes |
| hook ch:2 | Day two: the sky | Water above, water below. | yes |
| hook ch:3 | Day three: dry land | The water gathers. Dry land! | yes |
| hook check:chumash | The Chumash Hall | Read Bereishis like a talmid! | yes |

### Look-alikes (`quest.js` twins; `course.js` TWINS): the General says "Look-alikes!" and the line, on the side-by-side card
| id | Words |
|---|---|
| tw-0 | Look-alikes! |
| tw-same | Two ways, one sound! Kubutz and Shuruk both say oo. |
| tw-1 | Beis has a corner. Kaf is round. |
| tw-2 | Veis has a corner. Chaf is round. |
| tw-3 | Daled has a corner. Reish is round. |
| tw-4 | Hei has a window open. Ches is closed. |
| tw-5 | Suf has a foot. Ches does not. |
| tw-6 | Zayin has a hat. Vov does not. |
| tw-7 | Nun at the end goes down low. |
| tw-8 | Yud is short and stays up top. |
| tw-9 | Gimmel has a foot. Nun does not. |
| tw-10 | Tes opens at the top. Mem opens at the bottom. |
| tw-11 | Samech is round. Mem at the end is a box. |
| tw-12 | Zayin has a hat. Nun at the end goes down low. |
| tw-13 | Hei has a window open. Tuf has a foot. |
| tw-14 | Tuf has a foot. Ches does not. |
| tw-15 | Tzadik has a straight back. Ayin does not. |
| tw-16 | Chaf at the end goes down low. |
| tw-17 | Dot: b. No dot: v. |
| tw-18 | Dot: k. No dot: ch. |
| tw-19 | Dot: p. No dot: f. |
| tw-20 | Dot: t. No dot: s. |
| tw-21 | Dot on the right: sh. Dot on the left: s. |
| tw-22 | Kometz is a little T: aw. Pasach is a flat line: ah. |
| tw-23 | Segol: three eggs, eh. Tzeirei: two eggs, ay. |
| tw-24 | Chirik: one dot, ee. Tzeirei: two dots, ay. |
| tw-25 | Dot up high: o. Dot in the Vov: oo. |

### In the courtyard: "Today: {lesson title}. {the land's line}" (`app.js`; record "Today:", each title, and each land line)
| id | Land | Words | Hebrew |
|---|---|---|---|
| land-1 | The Letter Fortress | Alef, Beis and on! Every letter reads with Kometz. | yes |
| land-2 | The Fortress Bridge | Yud to Samech: the middle of the Alef-Beis. | yes |
| land-3 | The Golden Gate | Ayin to Suf: the end of the Alef-Beis! | yes |
| land-4 | The Nekudos Tower | Every floor of the tower is a new nekudah. | yes |
| land-5 | The Tower Garden | Chirik, Tzeirei and Segol: ee, ay and eh. | yes |
| land-6 | The Tower Top | Cholam and the two Oo sounds. | yes |
| land-7 | The Bridge of Beats | Sheva: the beats join into long words. | yes |
| land-8 | The Hall of Secrets | Every door here hides a reading secret. |  |
| land-9 | The Siddur Palace | Now you read real tefillah, smooth and proud. | yes |
| land-10 | The Chumash Hall | The Torah itself: Bereishis, day by day. | yes |
| again | | Again today. You can do it! | |

### The room teaches its land (`teach.js`, HoS 2026-12-20): a tap on a nekudah-shaped object in the room

A tap on a letter's shield says that letter's peg line, and a tap on a printed mark says that nekudah's peg line (`pegs.js`, Hebrew: they wait for the rebbe's recording, below). The rebbe may also record the HoS's longer form, for example "Three eggs. That's a Segol shape!", under the same id.

| id | Words |
|---|---|
| teach-kometz | A little table under the letter. Like a little T! |
| teach-pasach | A flat plank under the letter! |
| teach-chirik | One shiny pearl under the letter! |
| teach-segol | Three eggs! Two on top, one below. |
| teach-tzeirei | Two eggs, side by side! |
| teach-cholam | A moon, up high on the left! |
| teach-kubutz | Three stones, going down the slide! |
| teach-sheva | Two lanterns, one above the other! |
| teach-chataf | A plank, and two stones beside it! |

The Siddur Palace and the Chumash Hall (HoS 2026-12-20: "the basic davening that a young boy davens. Very simple, very clear ... Chumash should teach Bereshis ... First parak"): a shield with the first word of each tefillah or pasuk he has read. These name Hebrew words, so only the rebbe says them (the scroll shows "Grown-up: read it to him" until he records them).

| id | Line |
|---|---|
| teach-word-modeh | Modeh Ani! The first words a boy says when he wakes up. |
| teach-word-melech | Melech chai v'kayam: the King who lives forever! |
| teach-word-mahtovu | Mah Tovu! We say it walking into shul. |
| teach-word-torah | Torah Tziva! The first pasuk a little boy learns. |
| teach-word-bereishis | Bereishis! The very first word of the Torah. |
| teach-word-ohr | Ohr means light. On day one, Hashem made light! |
| teach-word-rakia | Rakia means the sky. That was day two! |
| teach-word-yabasha | Yabasha means dry land. That was day three! |

A thing that starts with the letter's sound, beside the letter's shield in its land (KRIAH-ROOMS-3; tap: "<name>! It starts with <letter>."). Rebbe only (Hebrew names).

| id | Line |
|---|---|
| teach-sound-alef | Avatiach, a watermelon! It starts with Alef. |
| teach-sound-beis | Balonim, balloons! It starts with Beis. |
| teach-sound-gimmel | Gevinah, cheese! It starts with Gimmel. |
| teach-sound-hei | Havdalah! It starts with Hei. |
| teach-sound-vov | Vered, a rose! It starts with Vov. |
| teach-sound-zayin | Zayis, an olive! It starts with Zayin. |
| teach-sound-ches | Challah! It starts with Ches. |
| teach-sound-tes | Tallis! It starts with Tes. |
| teach-sound-yud | Yad, the Torah pointer! It starts with Yud. |
| teach-sound-lamed | Lulav! It starts with Lamed. |
| teach-sound-mem | Matzah! It starts with Mem. |
| teach-sound-nun | Ner, a candle! It starts with Nun. |
| teach-sound-samech | Sufganiyah, a doughnut! It starts with Samech. |
| teach-sound-pei | Perach, a flower! It starts with Pei. |
| teach-sound-reish | Rimon, a pomegranate! It starts with Reish. |
| teach-sound-shin | Shofar! It starts with Shin. |
| teach-sound-daled | Dag, a fish! It starts with Daled. |
| teach-sound-kaf | Keser, a crown! It starts with Kaf. |
| teach-sound-ayin | Ugah, a cake! It starts with Ayin. |
| teach-sound-tzadik | Tzitzis! It starts with Tzadik. |
| teach-sound-kuf | The Kiddush cup! It starts with Kuf. |
| teach-sound-tuf | Tapuach, an apple! It starts with Tuf. |

### The Royal Run, from his lesson to the Garden (`dash.js`, SHIP 2026-12-22; plain English, the letter is shown, never said)
| id | Words |
|---|---|
| run-start | Run to the Garden! Find the letter for the picture! |
| run-start2 | Run to the Garden! Find the same letter! |
| run-again | Look again. Look at the picture! |
| run-again2 | Look again. Find the same one! |
| run-c1 | Fast feet! |
| run-c2 | Sharp eyes! |
| run-c3 | You know it! |
| run-c4 | Strong running! |
| run-c5 | Keep going! |
| run-c6 | That is the one! |
| run-home | You ran all the way to the Garden! |
| run-home2 | You made it to the Garden! Your eyes are getting sharp! |
| run-last | Last gate! The Garden is right there! |
| run-joke1 | Whoa! Slow down! I can't keep up with you! |
| run-joke2 | Wait for me! My boots are too heavy! |
| run-perfect | A perfect run! All six gold! |
| run-best | Your best run yet! You beat your record! |
| quest-hi | Welcome to the kingdom! Read me what you can. |
| quest-back | Welcome back! On we go. |
| quest-cp1 | A lantern is lit! On to the next part. |
| quest-cp2 | One more lantern shines! Keep going. |
| quest-cp3 | Another part done! The road is getting brighter. |
| quest-end | Every lantern is lit! Your road starts here. |
| quest-yes | Yes! You read it! |

### Waiting for the rebbe's recordings (Hebrew inside; never a machine)
**The one list of these lines, word for word with ids, is `kriah-site/REBBE-LIST.md`** (made from the 103-lesson course by `tools/rebbe-list.js`; check-voice fails when it is out of date). The older `docs/kriah/RECORDINGS.csv` script (the first course) is replaced by it.
- The memory-picture lines ("Name. Thing. sound!", `pegs.js`) with "Say it 3 times!".
- "Listen: {sound}!", "Quiet letter! Just: {sound}!", the look-alike lines, and "{letter}: yours for good!" / "read it to light it!" / "coming soon!" in the rooms.
- The lesson titles with letter names ("Meet Alef, Beis and Kometz").
- A picture word's meaning when it is a Hebrew word (`quest.js` says the meaning aloud when its picture shows): the mon in the midbar, challah, matzah, Abba, Zaidy, the bimah, a sefer, Shabbos, Pesach, Torah, a shofar, a sukkah, Purim, the midbar, Chanukah, tefillah. Any line with a Hebrew word in English letters (`HEBW` in `say.js`) waits for its recording; only "Kriyah" in the welcome is left out, so the machine says "Welcome to the Kingdom!".

### Lines made from his own record (`heart.js`); record the fixed parts, the parts in braces are filled in
| id | Words |
|---|---|
| back-long | Welcome back! Your lights stayed on. |
| back | Welcome back! |
| tricky | {letter} was tricky. Today you'll get it! (waits for the rebbe's letter names) |
| growth | Last week: {number} {letters / nekudos}. Today: {number}! (record "Last week", "Today", the numbers 1 to 60, "letters", "nekudos") |
| rank-1 | {name} is now {rank}! (record each rank name; his name is never said by the machine) |
| rank-2 | Make way! {name} is {rank}! |
| rank-3 | The kingdom cheers: {name} is {rank}! |
| castle | You won {land}! (a land's gate passed with no new rank; record each land's name: the Letter Fortress, the Fortress Bridge, ...) |
| secret | Look! A secret door, just for you! |
| breathe | Breathe in. Breathe out. |
| shelf-on | On your shelf! (`app.js`, he puts an earned word on his shelf) |
| shelf-full | Your shelf is full. Tap one to take it down. |
| shelf-off | Taken down. |

### Names of places (said when he points at them, `KKSay.label`)
Today's lesson! · Warm-up Garden · Library · Treasury · Map · For grown-ups · Add a reader · Catch the letter · Build the word · Which picture? · Listening game · One-minute race · Trace it · The letter train · Find the mistake · Memory match · End partners · Back to the courtyard

### The showing hand in the games (`Stage.demo`, said with `KKSay.label`)
| id | Words |
|---|---|
| demo-catch | Catch this one! |
| demo-not | Not this one! |
| demo-start | Start here! |
| demo-find | Find this piece! |
| demo-put | Put it here! |
| demo-look | Look at this one. |
| demo-which | Which picture goes with it? |
| train-start | Fix the train! Which letter goes in the empty car? |
| demo-car | This car is empty. |
| demo-carwhich | Which letter goes in it? |
| mistake-start | Yaakov made a mistake on his train. Find it! |
| mistake-found | Yes! Now pick the right letter. |
| demo-carwrong | One car is wrong. |
| demo-tapwrong | Tap the car that is wrong. |
| memory-start | Find the pairs! A letter and its picture. |
| demo-card | Tap a card. |
| demo-partner | Find its partner. |
| ends-start | Find the partners! A letter and its end letter. |
| tour-kingdom | This is your kingdom! |
| tour-road | Your road starts here. |
| tour-here | You are here! |
| tour-gatekeeper | Here you become a Gatekeeper! |
| tour-guard | Here, a Palace Guard! |
| tour-captain | Here, a Captain! |
| tour-advisor | Here, a Royal Advisor! |
| tour-prince | At the top, you become a Prince! |
| tour-go | This is your kingdom. Let's go! |

The room's lights ("{letter}: yours for good!", "read it to light it!", "coming soon!") are under "Waiting for the rebbe's recordings" (a letter's name inside).
| road-1 | Your road ends at the Chumash Hall, where the Torah is read. |
| gate-word | Words are carved on this gate. Read them, and it opens. |
| gate-seal | Three letters are carved on this gate. Read them, and it opens. |
| gate-open | The gate opens! |
| gate-wait | Not yet. The gate will wait for you. Practise, and come back. |
| gate-after-3 | The gate opens! The gate says: came! Someone came through here. Now you. |
| gate-after-4 | The gate opens! "Who?" asks the gate. You answered by reading it! |
| gate-after-5 | The gate opens! Torah! That is where this road is going. |
| gate-after-6 | The gate opens! A bracha. Now you can read words like it. |
| gate-after-7 | The gate opens! Shabbos! You read the word of the holy day. |
| gate-after-8 | The gate opens! Baruch: the first word of every bracha in the siddur. |
| gate-after-9 | The gate opens! The first word of the Torah. You read it yourself. |
| road-gate-seal | Your road ends at the Chumash Hall, where the Torah is read. Three letters are carved on this gate. Read them, and it opens. |
| road-gate-word | Your road ends at the Chumash Hall, where the Torah is read. Words are carved on this gate. Read them, and it opens. |
