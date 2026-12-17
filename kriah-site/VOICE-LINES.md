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
| court-first | Your first lesson is ready. Today you start reading! |
| not-yet | Not yet! Your lessons open it. |
| game-best | A new best! Well done! |
| game-3 | Three stars! Well done! |
| game-end | Well done! Play again? |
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
| les-proud | I am proud of you. Tomorrow it gets easier! |
| les-rest | Let's rest a moment. Breathe with the lantern. |
| str-guard | Royal stretch! Stand up tall like a guard! |
| str-jump | Royal stretch! Jump 3 times! |
| str-march | Royal stretch! March in place, 5 steps! |
| str-toes | Royal stretch! Touch your toes, then reach the sky! |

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
| secret | Look! A secret door, just for you! |
| breathe | Breathe in. Breathe out. |

### Names of places (said when he points at them, `KKSay.label`)
Today's lesson! · Warm-up Garden · Library · Treasury · Map · For grown-ups · Add a reader · Catch the letter · Build the word · Which picture? · Listening game · One-minute race · Back to the courtyard

### Still to list (next step of VOICE)
`room.js` lines and each garden game's own directions (with its 3-second demonstration).
