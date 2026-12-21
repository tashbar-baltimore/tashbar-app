# Kriyah Kingdom: the new ladder, on paper (CURRICULUM seat, 2026-12-20)

The course (`kriah-site/public/course.js` SEQ) rebuilt to the 2.0 Kriyah plan (`docs/v2-all/KRIYAH-PLAN.md` on `claude/v2-all`,
chosen by the HoS 2026-12-20). Prompt: `docs/kriah/CURRICULUM-PROMPT.md` (branch `claude/kriyah-board`).
**Rooms, pictures and the world stay. Each land keeps its room.** Only the order of what is taught changes.
The plan's sound labels ("ah", "ee") are only labels: the rebbe's recording is right (plan section 3).

## 0. What changes, in one look

| | The course today (67 lessons) | The new ladder (plan order) |
|---|---|---|
| Lands 0-2 | each letter read with Kometz the day he meets it | **Part A:** the letters alone (shape and name), a few a lesson; look-alikes apart, then side by side; finals beside their letter; then the dot pairs |
| Land 3 | Pasach, quiet end letters, Chirik, helper Yud | **Part B 1-2:** Kometz and Pasach together through the whole Alef-Beis in short sets, then **the first real words**; Chirik |
| Land 4 | Segol, Tzeirei | **Part B 3:** Tzeirei and Segol together |
| Land 5 | Cholam, Vov-Cholam, Kubutz, Shuruk | **Part B 4-6:** the same, plus וֹ and וּ side by side |
| Land 6 | Sheva, quiet Sheva, final ךְ | **Part B 7-8** (Sheva, the three Chatafs) and **Part C** (one letter at a time with every vowel, open-ending words) |
| Land 7 | Chataf, end Pasach, dagesh, Kometz Katan | **Part D** (closed endings, 9 small steps), **Part E** (special endings, silent letters), **Part F** (end Pasach), **Part G** as built (for the rebbe) |
| Land 8-9 | Siddur Palace, Chumash Hall | the same lessons, inside **Part H** (fluency: everything mixed, timed rereading, then siddur and Chumash) |

**One older decision this replaces.** HoS 2026-12-17: "the Alef-Beis in order, reading with Kometz from the first lesson". The plan he
chose on 2026-12-20 teaches the letters first (Part A) and the vowels after (Part B). The newer plan wins (the prompt says so). Kept from
12-17: the Alef-Beis in order, and the race and listening games never count.

## 1. How every lesson runs (all parts)

- **The proven order:** review, I do, we do, you do, check (master prompt 5). The opening "moment to look at the room" stays.
- **Aloud, then whisper, then think (plan section 2), inside each lesson:**
  - I do and we do: **aloud.** The names show under each letter ("Kometz Alef"), the rebbe's recording says "Kometz Alef, aw".
  - You do: **whisper.** The names fade; a tap on a letter brings them back. The app counts the taps.
  - Check: **think.** The names are hidden.
  - If he tapped for the names on more than a third of the you-do cards, the check stays at whisper and the lesson comes back
    (the existing "comes back" path, its second check list). He moves on when he reads at think with at most one tap. A strong boy
    does each step in one lesson; a boy who needs more gets more. Part A has no vowel names: there the letter's name shows, then fades.
- **A person listens (plan section 7).** Every reading card already ends with the grown-up's two buttons (Right / Not yet): the app
  never counts a spoken reading by itself. Each Part also ends with a **"Read to me" listen lesson** (`listen:<part>`): the step's
  words, read to the rebbe, a parent or a partner, who marks each one right or "again". The next Part opens only after it. Where a
  recording works, the rebbe may listen later (LISTENER-PLAN).
  To check in the build: no solo path (no grown-up at hand) ever marks a spoken reading right by itself.
- **Words (plan section 5):** only taught letters and vowels (`check-items.js` already fails anything untaught); mostly real siddur and
  Chumash words; made-up words only for practice and checks, never most of a step; every look-alike alone first, then mixed;
  **until Part D every word ends open** (its last letter has its own vowel, or is a quiet א or ה). Every list is ours; nothing from any
  Kriyah book.
- **Every part from C on closes with a short fluency round** (`flu:<part>`): reread a short line, a little faster each time.

## 2. The ladder, land by land

Ids are lasting keys. Kept ids keep their records; new kinds of lesson get new key kinds (`a:`, `set:`, `cmp:`, `c:`, `d:`, `e:`,
`listen:`, `flu:`), added to `keyOf()` in course.js. "Was" names the lesson of today's course that the new one takes over.

### Land 0, The Letter Fortress (room kept): Part A, Alef to Tes
| # | Id | What is new | Was / status |
|---|---|---|---|
| 1 | `n:א+בּ` | Alef, Beis (names and shapes) | was `n:kometz+א+בּ` (Kometz moves to land 3) |
| 2 | `n:ג+ד` | Gimmel, Daled | was `n:ג`, `n:ד` |
| 3 | `n:ה+ו` | Hei, Vov | was `n:ה`, `n:ו` |
| 4 | `n:ז+ח` | Zayin, Ches (apart from Vov and Hei: other lesson) | was `n:ז`, `n:ח` |
| 5 | `n:ט` | Tes | was `n:ט` |
| 6 | `cmp:ו+ז` | Side by side: Vov and Zayin | new |
| 7 | `check:fortress` | The Fortress gate: names and "point to" | kept (new items) |

### Land 1, The Fortress Bridge (room kept): Part A, Yud to Samech
| # | Id | What is new | Was / status |
|---|---|---|---|
| 8 | `n:י+כּ+ך` | Yud, Kaf, and its end form beside it | was `n:י`, `n:כּ`, `n:ך` |
| 9 | `n:ל+מ+ם` | Lamed, Mem, Mem at the end | was `n:ל`, `n:מ`, `n:ם` |
| 10 | `n:נ+ן` | Nun, Nun at the end | was `n:נ`, `n:ן` |
| 11 | `n:ס` | Samech | was `n:ס` |
| 12 | `cmp:בּ+כּ` | Side by side: Beis and Kaf; Gimmel and Nun; Tes and Mem | new |
| 13 | `cmp:ן+ם` | Side by side: Vov, Zayin and Nun at the end; Samech and Mem at the end | new |
| 14 | `check:fortress2` | The Bridge gate | kept (new items) |

### Land 2, The Golden Gate (room kept): Part A, Ayin to Suf, the dot pairs
| # | Id | What is new | Was / status |
|---|---|---|---|
| 15 | `n:ע+פּ+ף` | Ayin, Pei, Fei at the end | was `n:ע`, `n:פּ`, `n:ף` |
| 16 | `n:צ+ץ+ק` | Tzadik, Tzadik at the end, Kuf (apart from Ayin) | was `n:צ`, `n:ץ`, `n:ק` |
| 17 | `n:ר+שׁ` | Reish, Shin | was `n:ר`, `n:שׁ` |
| 18 | `n:תּ` | Tuf | was `n:תּ` |
| 19 | `cmp:ר+ת` | Side by side: Daled and Reish; Hei, Ches and Tuf; Ayin and Tzadik | new |
| 20 | `n:ב+כ` | Dot pairs 1: Beis/Veis, Kaf/Chaf | was `n:ב`, `n:כ` |
| 21 | `n:פ+ת+שׂ` | Dot pairs 2: Pei/Fei, Tuf/Suf, Shin/Sin | was `n:פ`, `n:ת`, `n:שׂ` |
| 22 | `check:letters3` | The Golden Gate: every letter mixed, each end letter beside its letter (this is where `a:all` went) | kept (new items) |
| - | `listen:A` | Read to me: every letter's name (built with Part B's `listen:` kind, then placed here) | waits for Part B |

### Land 3, The Nekudos Tower (room kept): Part B steps 1-2
| # | Id | What is new | Was / status |
|---|---|---|---|
| 25 | `n:kometz+pasach` | Kometz and Pasach, with Alef to Hei | Kometz was in lesson 1, Pasach `n:pasach` |
| 26 | `set:b1:2` | the same, Vov to Tes | new |
| 27 | `set:b1:3` | the same, Yud to Samech (and ךָ) | new |
| 28 | `set:b1:4` | the same, Ayin to Tuf | new |
| 29 | `set:b1:5` | the same, the dot pairs (ב כ פ ת שׂ), mixed | new |
| 30 | `n:quiet` | A quiet א or ה at the end (the dotted הּ moves to Part E) | was `n:quiet` (narrowed) |
| 31 | `set:b1:words` | **First real words** (Kometz and Pasach, open endings) | new: the first "I can read!" |
| 32 | `n:chirik` | Chirik, Alef to Tes | was `n:chirik` |
| 33 | `set:b2:2` | Chirik, Yud to Tuf and the dot pairs | new |
| 34 | `n:yud` | The helper Yud after Chirik | was `n:yud` (Tzeirei part waits for land 4) |
| 35 | `set:b2:words` | Words with three vowels | new |
| 36 | `check:tower` | The Tower door | kept |

### Land 4, The Tower Garden (room kept): Part B step 3
| 37 | `n:tzeirei+segol` | Tzeirei and Segol, Alef to Tes | was `n:segol`, `n:tzeirei` |
| 38 | `set:b3:2` | the same, Yud to Tuf and the dot pairs | new |
| 39 | `set:b3:words` | Words, the helper Yud after Tzeirei too | new |
| 40 | `check:tower2` | The Tower Garden gate | kept |

### Land 5, The Tower Top (room kept): Part B steps 4-6
| 41 | `n:cholam` | Cholam on the letter, Alef to Tes | was `n:cholam` |
| 42 | `set:b4:2` | the same, Yud to Tuf | new |
| 43 | `n:cholamvav` | Cholam on a Vov (וֹ) | was `n:cholamvav` |
| 44 | `n:kubutz+shuruk` | Kubutz and Shuruk, the same sound, two shapes | was `n:kubutz`, `n:shuruk` |
| 45 | `set:b6:2` | the same, the whole Alef-Beis | new |
| 46 | `cmp:וֹ+וּ` | Side by side: וֹ and וּ | new |
| 47 | `set:b6:words` | Words with every full vowel | new |
| 48 | `check:tower3` | The Tower top | kept |

### Land 6, The Bridge of Beats (room kept): Part B steps 7-8, Part C
| 49 | `n:sheva` | Sheva, a quick sound at the start (and under a letter in sets) | was `n:sheva` |
| 50 | `set:b7:2` | Sheva through the Alef-Beis | new |
| 51 | `n:chataf` | The three Chatafs: a Sheva next to a vowel he knows | was `n:chataf` (land 7) |
| 52 | `listen:B` | Read to me: Part B's words | new |
| 53-74 | `c:א` ... `c:ת` | **Part C**, one letter a lesson (22): the letter with every vowel in mixed order, then words of only that letter and the ones before it, every word open; the dot pair inside its letter (`c:בּ` has ב) | new |
| 75 | `flu:C` + `listen:C` | Fluency round, then read to me | new |
| 76 | `check:bridge` | Across the bridge | kept |

### Land 7, The Hall of Secrets (room kept): Parts D, E, F, and G as built
| 77 | `d:1` | Hear it: open or closed, ears only ("ba ... ban") | new |
| 78 | `n:closed` | D2: two pieces slide into one sound | was `n:closed` (land 0, moves here) |
| 79-83 | `d:3:kp`, `d:3:i`, `d:3:ey`, `d:3:o`, `d:3:u` | D3: short closed words, one vowel at a time | new |
| 84 | `d:4` | D4: short closed words, vowels mixed | new |
| 85 | `n:kaf-sheva` | D5: the end letters closing a word, and ךְ | was `n:kaf-sheva` (land 6) |
| 86 | `d:6` | D6: open or closed? side by side | new |
| 87 | `d:7` | D7: two-part words ending closed | new |
| 88 | `d:8` | D8: longer words ending closed, open ones mixed in | new |
| 89 | `d:9` + `flu:D` + `listen:D` | D9: closed endings in real siddur and Chumash phrases; fluency; read to me | new |
| 90 | `e:yud` | A final Yud that is said (חַי, עָלַי), then mixed with a Chirik ending | new |
| 91 | `e:mapik` | A final הּ that is said (לָהּ), then mixed with the quiet ה | new (from `n:quiet`) |
| 92 | `e:yo` | Words ending in יו | new |
| 93 | `e:mid` | A quiet א or ה in the middle (יִשְׂרָאֵל) | new |
| 94 | `e:ui` | Ending in וּ or in וּי, side by side | new |
| 95 | `n:endpasach` | Part F: Pasach at the end comes first (רוּחַ) | kept |
| 96 | `n:sheva2`, `n:dagesh`, `n:katan` | Part G, **as already built**, for the rebbe to confirm | kept (sheva2 moves here from land 6) |
| 97 | `flu:E` + `listen:E` | Fluency; read to me | new |
| 98 | `check:secrets` | The Hall of Secrets | kept |

### Land 8, The Siddur Palace (room kept) and Land 9, The Chumash Hall (room kept): Part H
| 99 | `h:mix` | Everything mixed | new |
| 100-103 | `ph:0` ... `ph:3` | Modeh Ani (2), Mah Tovu, Torah Tziva, each with timed rereading toward smoothness | kept (+ timed rereading) |
| 104 | `check:siddur` | The Siddur Palace | kept |
| 105-108 | `ch:0` ... `ch:3` | Bereishis 1, with timed rereading | kept |
| 109 | `check:chumash` | The Chumash Hall | kept |

About 109 steps (some are short). Shema's first line (with ה׳) stays the natural next Siddur lesson, as decided.

### Built so far (2026-12-20): Part A and Part B step 1
- Lands 0-2 as above (21 lessons; `a:all` folded into the Golden Gate check, so the land is not one lesson longer).
- Land 3 today: `n:kometz+pasach`, `set:b1:2` to `set:b1:5`, then
  `n:quiet`, `set:b1:words` (built: first real words, each with its meaning; nothing new to meet), `n:chirik` (now a set: Alef to Tes),
  `set:b2:2` (Chirik, Yud to Tuf; no Pei: "pee" alone is never a card, so פִּ is first read in פִּיל), `n:yud`, `set:b2:words`, `check:tower`.
- Land 4 today: `n:tzeirei+segol` (a set: Alef to Tes), `set:b3:2`, `set:b3:words`, `check:tower2`.
- Land 5 today: `n:cholam` (a set: Alef to Tes, no Vov: וֹ is the Vov-vowel), `set:b4:2`, `n:cholamvav`, `n:kubutz+shuruk` (a set,
  Alef to Tes), `set:b6:2` (no Pei with a dot: "poo" alone is never a card), `set:b6:words`, `check:tower3`. `cmp:וֹ+וּ` is not built:
  the pick cards "Which one says oo?" (וּ beside וֹ) in the Kubutz-Shuruk lists do that job.
- Land 6 today: `n:sheva`, `n:chataf` (both with names under the letters), then **Part C**: `c:א+ב`, `c:ג` ... `c:ת` (21 lessons:
  Alef sits in the Beis lesson, since no word is made of Alef alone; each: the letter with every nekudah in mixed order, then open words
  of it and the letters before it, real where one exists, made-up otherwise; a Vov never has Cholam, Kubutz or Shuruk as a letter),
  then `check:bridge`. Part C teaches nothing new, so the checkup asks no card for it.
- The checkup asks one card a set (a strong reader to the Chumash: about 92 cards; the sim cap is now 95, see sim-system.js).
- A Part's end check is its "Read to me" (plan section 7): every card is already marked Right / Not yet by a grown-up and no path
  marks a reading by itself, so no separate `listen:` lessons were added (they would make each Part a lesson longer for the same thing). Lands 4-9 are the old course, unchanged, until their part is built.
- Look-alikes are their own skills (`TW:` ids, e.g. Veis or Chaf), taught in the `cmp:` lesson; a "point to" card with both of a taught
  pair counts for it. A Kometz or Pasach beat (B:) is taught in the set lesson that holds its letter.
- **Part D step 2 moved (2026-12-20):** `n:closed` now opens land 7, followed for now by `n:kaf-sheva` and `n:sheva2` (both close a
  beat), then `n:endpasach`, `n:dagesh`, `n:katan`. Every list before it now ends open: closed made-up items got an open ending
  (סִיף became סִי), closed real words were swapped for open real ones (שִׁיר became שִׁירָה, מִיטָה, סִירָה ...), and in a set
  lesson a closed real word became a made-up open item that keeps its beats. The bank (extra items per skill) may hold closed
  items: the system gives an item only once all its skills are taught, so they wait for land 7 (check-items says so).
- **Part D built (2026-12-20):** land 7 opens with `d:1` (ears only: the grown-up says "baw", "bawn" ... and asks open or closed),
  `n:closed`, `d:3:kp`, `d:3:i`, `d:3:ey`, `d:3:o`, `d:3:u` (short closed words, one vowel group at a time), `d:4` (mixed),
  `n:kaf-sheva` (D5), `d:6` (the open beat, then its closed word: "יָ  יָד"), `d:7` (two beats, closed at the end), `d:8` (three
  beats and more, open ones mixed in), `d:9` (short lines of real words from the little books), then `n:sheva2` (Part G, still
  here until Part E is built). Words come from the checked lists (the closed words taken out of lands 3-6 came back here) plus a
  few new real words (שָׁמַיִם, כּוֹכָבִים, יְרוּשָׁלַיִם ...) for the long words; made-up items only fill. `flu:D` is not a lesson:
  d:9's lines are the fluency round (reread a line), and the grown-up's buttons are the "Read to me".
- **Part E built (2026-12-20):** after `n:sheva2`: `n:endyud` (a Yud at the end that is said: חַי, גּוֹי; mixed with לִי, מִי),
  `n:mapik` (לָהּ, mixed with the quiet ה), `n:yo` (עָלָיו says aw-lawv; אָבִיו beside it), `e:mid` (quiet א and ה inside:
  רֹאשׁ, יִשְׂרָאֵל; a words lesson, since "quiet" is already taught), `n:ui` (קָנוּי beside קָנוּ). The four rules are new skills
  (RU:endyud, RU:mapik, RU:yo, RU:ui; course.js need()), so ids are `n:` like the other rule lessons, not `e:`. tools/item-check.js
  and tests/check-reader2.js now read ָיו as "awv". Then `n:endpasach` (Part F) as before.
- Soft-letter beats (כִ, פֶ, תוּ ...) never start a word, so before Part D their only bank items were closed; the bank now also has
  open ones (לָכִלָ, מָתוּ ...) so a boy who forgets one gets it back before land 7.
- **Part H started (2026-12-20):** `h:mix` opens land 8 (every rule mixed: real words only, about two of each rule). Not yet:
  timed rereading inside the `ph:` and `ch:` lessons (a fluency round needs a timer screen in quest.js).
- Library: two books of open words, "He came, he ran" (opens with `n:quiet`) and "Who came?" (with Tzeirei and Segol); the
  closed-word books open with `n:closed`.
- Aloud, whisper, think: built for the Kometz-Pasach sets and their first words (section 1); the multi-beat I-do model shows no names yet.
- A side-by-side lesson meets each new look-alike pair together; a set lesson meets its two nekudos side by side under its first letter.

## 3. Why Part G stays as built
The plan says Part G (Sheva na and nach, Kometz Katan, dagesh beyond the dot pairs) waits for a rebbe before it is **built**. It is
already built (`n:sheva2`, `n:dagesh`, `n:katan`), and every siddur and Chumash line needs it (check-items would fail without it).
So it stays, moved to the end of land 7, and goes first on the rebbe's list. Nothing new is built in Part G until he answers.

## 4. Old progress (never sent back to Alef)
`carry()` maps by what he knew: a boy who read letters with Kometz has those letters (Part A done for them) and starts at the first
Part A lesson he lacks, or at `n:kometz+pasach` if he had every letter. A boy past old land 3 (Pasach, Chirik) has step 1-2 sets done,
and so on up. The checkup (placement, plan section 8) walks the new ladder the same way it walks the old one: Part A by "point to"
and name cards, then one card per step.

## 5. Build order (each part plays end to end before the next)
1. Part A: course.js SEQ lands 0-2, a letter-only lesson kind (name and "point to" cards, the name shows then fades), its items, the
   `cmp:` kind; carry; placement; tests green.
2. Part B: the `set:` kind and the names under the letters (aloud, whisper, think) with the tap count; the sets and word lists; `listen:`.
3. Part C, then D, E and F, then H (timed rereading on `ph:` and `ch:`).

## 6. For the rebbe (also in HANDOFF)
The order of Part B; Part D's 9 steps; the rule examples; Part G as built; all new word lists (kodesh) and the new recordings:
the vowel names, each letter with each vowel both "Kometz Alef, aw" and the sound alone, and Part D step 1's open and closed pairs.
