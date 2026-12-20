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

### Cheers after a right answer (`quest.js` cheer)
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

### Each lesson's opening line (`course.js` SEQ `hook`; the General says it when the lesson opens; "Again today. You can do it!" instead when he repeats a lesson)
Generated from course.js on 2026-12-17 (67 lessons). **53 of them hold a Hebrew name or word** (column "Hebrew"): the machine voice is silent on those today, so a boy who cannot read hears nothing when those lessons open until they are recorded. They need a reader who says the Hebrew names the Ashkenazi way (Alef, Beis, Kometz ...): the rebbe, or someone he chooses. 
| id | Lesson title | Words | Hebrew |
|---|---|---|---|
| hook-1 | Meet Alef, Beis and Kometz | Alef, Beis, Kometz. Let's read! | yes |
| hook-2 | Meet Veis | Veis is Beis without the dot: v! | yes |
| hook-3 | Meet Gimmel | Gimmel walks with one foot out. g! | yes |
| hook-4 | A letter at the end | The last letter closes it! |  |
| hook-5 | Meet Daled | Daled has a corner on top. d! | yes |
| hook-6 | Meet Hei | Hei has a little window open. h! | yes |
| hook-7 | Meet Vov | Vov: a line with a head. v! | yes |
| hook-8 | Meet Zayin | Zayin wears a hat. z! | yes |
| hook-9 | Meet Ches | Ches has no window on top. ch! | yes |
| hook-10 | Meet Tes | Tes is a basket. t! | yes |
| hook-11 | The Fortress gate | Read these. The gate opens! |  |
| hook-12 | Meet Yud | Yud: tiny, up high. y! | yes |
| hook-13 | Meet Kaf | Kaf is round. k! | yes |
| hook-14 | Meet Chaf | Chaf is Kaf without the dot: ch! | yes |
| hook-15 | Meet Chaf at the end | Chaf at the end goes down low. | yes |
| hook-16 | Meet Lamed | Lamed: the tallest letter. l! | yes |
| hook-17 | Meet Mem | Mem opens at the bottom. m! | yes |
| hook-18 | Meet Mem at the end | Mem at the end: a box. m! | yes |
| hook-19 | Meet Nun | Nun bows like a boy. n! | yes |
| hook-20 | Meet Nun at the end | Nun at the end: tall. n! | yes |
| hook-21 | Meet Samech | Samech is round all around. s! | yes |
| hook-22 | The Bridge gate | Read them all. Cross the bridge! |  |
| hook-23 | Meet Ayin | Ayin is quiet. Its nekudah talks. | yes |
| hook-24 | Meet Pei | Pei has a dot inside. p! | yes |
| hook-25 | Meet Fei | Fei is Pei without the dot: f! | yes |
| hook-26 | Meet Fei at the end | Fei at the end goes down low. | yes |
| hook-27 | Meet Tzadik | Tzadik: straight back, arms up! | yes |
| hook-28 | Meet Tzadik at the end | Tzadik at the end goes down straight. | yes |
| hook-29 | Meet Kuf | Kuf's leg goes down low. k! | yes |
| hook-30 | Meet Reish | Reish is round. r! | yes |
| hook-31 | Meet Shin | Shin: dot on the right. sh! | yes |
| hook-32 | Meet Sin | Sin: dot on the left. s! | yes |
| hook-33 | Meet Tuf | Tuf: two legs, a dot. t! | yes |
| hook-34 | Meet Suf | Suf is Tuf without the dot: s! | yes |
| hook-35 | The Golden Gate | Read it all. The gate opens! |  |
| hook-36 | Meet Pasach | Pasach: a flat line. ah! | yes |
| hook-37 | Quiet letters at the end | Quiet letters at the end. Shhh! |  |
| hook-38 | Meet Chirik | Chirik: one little dot. ee! | yes |
| hook-39 | The helper Yud | A Yud that just helps! | yes |
| hook-40 | The Tower door | Read these. The Tower opens! |  |
| hook-41 | Meet Segol | Segol is three eggs: eh! | yes |
| hook-42 | Meet Tzeirei | Tzeirei: two eggs. ay! | yes |
| hook-43 | The Tower Garden gate | Show me eh and ay! | yes |
| hook-44 | Meet Cholam | Cholam: a dot up high. o! | yes |
| hook-45 | Vov with a dot on top | A Vov with a dot on top: o! | yes |
| hook-46 | Meet Kubutz | Kubutz slides down. oo! | yes |
| hook-47 | Meet Shuruk | A dot in the Vov: oo! | yes |
| hook-48 | The Tower top | Read from the tower top! |  |
| hook-49 | Meet Sheva | Sheva: a tiny, quick sound. | yes |
| hook-50 | The quiet Sheva | Sheva stops the beat! | yes |
| hook-51 | Chaf at the end with a Sheva | Chaf at the end: ch! | yes |
| hook-52 | Across the bridge | Long words! Cross the bridge! |  |
| hook-53 | Chataf | Chataf: a quick nekudah! | yes |
| hook-54 | Pasach at the end | Pasach at the end comes first: roo-ach! | yes |
| hook-55 | The dot that works twice | A dot that works twice! |  |
| hook-56 | Kometz Katan | A secret: sometimes Kometz says o. | yes |
| hook-57 | The Hall of Secrets | You know every secret. Prove it! |  |
| hook-58 | Modeh Ani | The first words every morning. |  |
| hook-59 | Modeh Ani, part 2 | Now the end of Modeh Ani. | yes |
| hook-60 | Mah Tovu | What we say walking into shul. | yes |
| hook-61 | Torah Tziva | The first pasuk a child learns. | yes |
| hook-62 | The Siddur Palace | Read like a real Yid in shul! | yes |
| hook-63 | Bereishis | The first words of the Torah! | yes |
| hook-64 | Day one: light | Let there be light! |  |
| hook-65 | Day two: the sky | Water above, water below. |  |
| hook-66 | Day three: dry land | The water gathers. Dry land! |  |
| hook-67 | The Chumash Hall | Read Bereishis like a talmid! | yes |

### In the courtyard: "Today: {lesson title}. {the land's line}" (`app.js`; record "Today:", each title, and each land line)
| id | Land | Words | Hebrew |
|---|---|---|---|
| land-1 | The Letter Fortress | Alef, Beis and on! Every letter reads with Kometz. | yes |
| land-2 | The Fortress Bridge | Yud to Samech: the middle of the Alef-Beis. | yes |
| land-3 | The Golden Gate | Ayin to Suf: the end of the Alef-Beis! | yes |
| land-4 | The Nekudos Tower | Every floor of the tower is a new nekudah. | yes |
| land-5 | The Tower Garden | Segol and Tzeirei: eh and ay. | yes |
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

### Waiting for the rebbe's recordings (Hebrew inside; never a machine)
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
Today's lesson! · Warm-up Garden · Library · Treasury · Map · For grown-ups · Add a reader · Catch the letter · Build the word · Which picture? · Listening game · One-minute race · Back to the courtyard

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
