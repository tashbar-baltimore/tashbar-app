# Kriah 2.0: the full curriculum (teach, reinforce, find the hole, fix it)

> **Not started (HoS 2026-12-14: "don't put anything yet into 2.0 ... make it a very practical job").** Kept for later. What is in use now: `docs/kriah/index.html`, the practical page.

**What the HoS asked (2026-12-14), in his words:** "Kriya is the key that unlocks a Jewish boy to have access to everything ... We're building this fresh in 2.0 ... It has to be a full curriculum that can teach Kriya, that can remedial, can fix, can find holes, can reinforce ... the Orton-Gillingham approach, the reinforcements that we have elsewhere, the graphics and all that we have elsewhere. But it has to be full." Earlier the same day: "the assessment would be the actual learning itself."

**Checked against that line:** one program that (1) teaches every boy from the first letter to fluent davening and knowing what he says, (2) keeps what he learned alive with spaced review, (3) finds the exact hole from his everyday answers, and (4) fixes it from the ground up, for a Kindergarten boy and for a Grade 6 boy who is still stuck.

## 1. One program, one door

Kriah is the one home for reading Hebrew in 2.0. A boy has **one gold Start**. Behind it, the brain (`v2/app/kriah/brain.js`) builds today's 10–15 minutes from three things:

| Part of today | What it is | Where it comes from |
|---|---|---|
| **Keep it** | Review of what is due today, mixed | Every item has its own review date |
| **Fix it** | A few minutes on his top hole only | The hole finder (section 5) |
| **Learn it** | The next lesson on the ladder | The curriculum (section 3) |

A new boy starts with a short **Checkup** that is also his first lesson (it only decides where to start). A Kindergarten boy's "Learn it" is the approved K Kriyah games (`v2/app/k-kriyah/`, Units 1–20); every other step has Kriah's own screens. **Kindergarten Kriyah becomes Kriah's first year, not a second app** (one door; HoS approval for the move is part of the first Kriah pull request).

The rebbe and the parents get one page per boy: the **gap map** (section 7). No money on that page.

## 2. How it teaches: Orton-Gillingham, step by step

| Orton-Gillingham principle | How Kriah does it |
|---|---|
| **Explicit:** tell and show; never leave him to work it out | Every new item is I do (the guide shows and says it), we do (together, with a "Who's right?"), you do |
| **Systematic and cumulative:** a fixed order, each step on the one before | The ladder (section 3); a step opens only when the steps under it hold |
| **Multisensory:** see, hear, say, touch together | He hears it, sees it, says it aloud, and moves it (drags the nekudah under the letter, slides his finger under the beat) |
| **Diagnostic and prescriptive:** teach what this boy needs | Every wrong tap means something (section 4); the hole finder plans the fix |
| **Mastery:** not "right once" but automatic | Finished means right, fast, and still there after days away |
| **Look-alikes apart, then together** | A look-alike waits until its partner holds; then a contrast drill of just the two, with the difference glowing (the K Kriyah "Look-Alike Detective") |
| **Sound into sound, not names** | Blending slides the sound: "mmm-aw, maw". The Mesorah way ("Kometz, Beis, baw") names the parts first, then the beat is read as one sound |
| **Short, daily, ending on a win** | 10–15 minutes; warm-up wins first; an easy last item |

The lesson order inside a lesson follows the 2.0 standard (`docs/v2-gallery/STANDARD.md`, `docs/LESSON-STAGE.md`): skill line, hook, review, I do, we do, practice ladder, one big hands-on moment, one "What went wrong?", mixed review, check with no hints, Done.

**Research behind it** (the K Kriyah research table, `v2/curriculum/k-kriyah/RESEARCH.md`, holds for every year): National Reading Panel 2000 (explicit systematic phonics); Rosenshine 2012 and Archer & Hughes 2011 (I do, we do, you do); Carnine 1976, 1981 (look-alikes apart, then contrasted); Share & Bar-On 2018 (letter + nekudah read as one unit in Hebrew); Cepeda et al. 2006 (spaced review); Rohrer & Taylor 2007 (mixed practice); MacLeod et al. 2010 (saying it aloud); Bloom 1968 (mastery learning); precision teaching (short timed practice to fluency, so learning lasts).

**Standards:** there is no state standard for Kriah. Each step has an "I can" goal and a measured finish line (section 6). If the school writes a Kriah goal list per grade, each step is matched to it.

## 3. The ladder: every step, bottom up

Typical grade in brackets; a boy of any grade starts wherever the Checkup puts him.

### Part 0. The ear (no page) [K, and any boy whose Checkup shows an ear gap]
| Step | I can ... |
|---|---|
| E1 | clap the beats in a word I hear (Sha-bbos: 2) |
| E2 | hear the first sound (shofar starts with "sh") |
| E3 | put sounds together: b ... aw is "baw" |
| E4 | pull a beat apart: "baw" is b and aw |
| E5 | change one sound: "baw" with "m" is "maw" |

### Part A. The Alef-Beis [K: K Kriyah Units 1–10]
The approved K Kriyah order (Alef-Beis order; look-alikes taught apart, then compared). One step per K Kriyah unit:

| Step | Letters | Look-alike focus |
|---|---|---|
| A1 | א בּ ב | Beis / Veis (the dot) |
| A2 | ג ד ה | |
| A3 | ו ז ח | ו / ז, ה / ח |
| A4 | ט י כּ כ | ב / כ |
| A5 | ל מ נ | ג / נ, ט / מ |
| A6 | ס ע פּ פ | כ / פ, פּ / פ |
| A7 | צ ק ר | ד / ר |
| A8 | שׁ שׂ תּ ת | שׁ / שׂ, ה / ח / ת |
| A9 | ך ם ן ף ץ | ס / ם, ו / ן |
| A10 | the whole Alef-Beis, quickly, on two days | the gate to nekudos |

### Part B. The nekudos [K: K Kriyah Units 11–17]
| Step | Nekudah | Sound | Focus |
|---|---|---|---|
| B1 | Kometz ָ | aw | "Kometz, Beis, baw" |
| B2 | Pasach ַ | ah | Kometz / Pasach side by side |
| B3 | Segol ֶ | eh | |
| B4 | Tzeirei ֵ | A | Segol / Tzeirei (3 dots / 2) |
| B5 | Chirik ִ | ee | |
| B6 | Cholam ֹ | O | not Shin's dot |
| B7 | Kubutz ֻ and Shuruk וּ | oo | two looks, one sound; all nekudos review |

### Part C. Beats and first words [K: K Kriyah Units 18–20]
| Step | I can ... |
|---|---|
| C1 | read any letter with any nekudah as one beat, fast |
| C2 | read two beats smoothly (baw-ah) |
| C3 | read a letter at the end with no nekudah (its own sound closes the beat: דָּג) |
| C4 | read first words from known letters and nekudos (אַבָּא, שַׁבָּת, יָד) |

### Part D. The reading rules [Grade 1]
| Step | I can ... |
|---|---|
| D1 | read Sheva at the start of a word: quick (בְּ = b') |
| D2 | read Sheva that closes a beat: quiet; and two Shevas in a row |
| D3 | read the three jobs of Vav: v, O (וֹ), oo (וּ) |
| D4 | read Chirik and Tzeirei with a Yud after them (בִּי, בֵּי) |
| D5 | skip quiet letters: א, ה, ע with no nekudah |
| D6 | read the Chatafs: quick ah, eh, aw |
| D7 | read a dot that works twice (the letter is said in both beats) |
| D8 | read the dot in בּ גּ דּ כּ פּ תּ at the start of a word or beat |
| D9 | read end letters and a Pasach at the end (רוּחַ: roo-ach) |
| D10 | read Kometz Katan in the words that have it (כָּל) |
| D11 | read ה׳ and the siddur's short forms the way we say them |
| D12 | read long words: 3–5 beats, with prefixes (וְ, הַ, בְּ, לְ, מִ, שֶׁ) |

### Part E. Fluency: from words to davening [Grades 1–2]
| Step | I can ... |
|---|---|
| F1 | read siddur words smoothly, in one go |
| F2 | read 2–4 word phrases as phrases |
| F3 | read a whole siddur line at davening speed |
| F4 | read the tefillos in the order the class learns them (Modeh Ani, Netilas Yadayim, Brachos, Shema ...) at davening speed, with no slips |

Measured by one-minute reads of his own lines, charted; each tefillah has a target pace the rebbe sets.

### Part F. Meaning: knowing what he says [Grades 2–3, and alongside Part E]
| Step | I can ... |
|---|---|
| M1 | know the 50 most common siddur words |
| M2 | know the next 150 |
| M3 | read the little parts on the front: וְ and, הַ the, בְּ in, לְ to, כְּ like, מִ from, שֶׁ that |
| M4 | read the little parts on the end: ־נוּ our / us, ־ךָ your, ־וֹ his, ־י my |
| M5 | find the shoresh (3 root letters) and guess a new word's meaning |
| M6 | say in my own words what a line I daven means |

### The Remedial track [any boy, Grades 2–8]
Same ladder and brain; a different door and look:
- **The Checkup** puts him exactly; nothing he already knows is taught again, but it comes back in review to prove it.
- **No baby look.** An older boy gets a plain, grown-up look (no K cast); his practice uses siddur and Chumash words, and his chart is about speed and accuracy, like a sport.
- **His gap map goes to his rebbe and parents** with the one thing to do tonight.
- **ASK-ADULT** (section 5) tells the school when a pattern needs a reading specialist.

## 4. Every task is a lesson and a check

**There is no separate test.** Three things make the practice itself the assessment:
1. **Every wrong choice means something.** Each question has 4 wrong taps: the look-alike twin, a word that only starts the same (a guess), the word turned around (an order slip), and plain other choices. A wrong answer says what kind of wrong.
2. **Every answer is timed.** Right-and-slow is its own state.
3. **Every item comes back after days away,** which separates "never learned it" from "learned it and lost it."

**The task kinds** (each teaches and checks; the same few all year so he learns them once):
| Task | What he does | Scored by |
|---|---|---|
| Hear and Tap | hears a sound, beat or word; taps it among its twins | the app |
| Build a Beat | hears "baw"; drags the letter and the nekudah together | the app |
| Look-Alike Sort | sorts two twins, the difference glowing | the app |
| Uncover | reads a word one beat at a time as a card slides off | the adult (read aloud) |
| Read Aloud | reads the item; the adult taps ✓ or the kind of slip | the adult |
| Sprint | one minute of his own items; his number goes on his chart | the app (taps) or the adult (aloud) |
| Word and Picture / Meaning Match | reads a siddur word, drags it to its meaning | the app |
| What Went Wrong? | "Yaakov read this as 'baw'. Was he right? Fix it." | the app |

**Read aloud needs a person for now.** A computer judging a young boy's Ashkenazi reading aloud is not reliable enough today. The adult taps ✓, "mixed up a letter", "wrong nekudah", "guessed", "turned around" or "stuck". When speech checking is good enough, it replaces the tap and nothing else changes.

## 5. Finding the hole and fixing it

The brain checks from the bottom up, never blames a step before the steps under it, counts only recent answers (so a fixed hole goes away), and counts a kind of mistake only when it is much more common than a random slip.

| Hole | How the brain sees it | What it probably means | The fix it plans |
|---|---|---|---|
| EAR | no-page sound steps fail over 2+ days, or beats fail while letters, nekudos and the ear check say so | the gap is hearing sounds, not seeing letters | no-page sound work first |
| PART | beats with one letter or nekudah fail, and that part alone is not right | the beat is fine; one part is missing | that part alone |
| TWIN | the same look-alike chosen again and again | two things filed in one drawer | one at a time with a spoken cue, then a contrast drill |
| BLEND | parts right, beats wrong, ear fine | he says the parts, not the beat | slide sound into sound, finger under it |
| STUCK | a step under 60% for 3+ days, steps under it in place | the teaching step was too big | re-teach in smaller pieces |
| ORDER | turned-around words chosen far more than chance | right to left is not automatic | finger on the first letter, every word |
| MEMORY | siddur words 30+ points better than made-up words of the same shape | he remembers; he is not yet reading | made-up words, uncovered one beat at a time |
| GUESS | words that only start the same, far more than chance | reads the first beat, guesses the rest | every beat before the next is uncovered |
| FORGET | 35%+ of what he had is lost after 2+ days away | learned, not overlearned | shorter gaps, extra days past "right", nothing new until it holds |
| SLOW | right but well over the target time | not finished; this is where forgetting starts | daily one-minute sprints |
| MEANING | reads the word right, does not know what it means | a vocabulary gap, not a reading gap | Part F words, in the tefillah he is davening |
| ASK-ADULT | slow across many steps, including no-page steps | worth a reading specialist's look | keep practicing; specialist; vision and hearing check |

Every hole comes with three lines for the adult: what it means, the fix, and one 2-minute thing to do tonight.

**Tested on made-up boys** (`node docs/kriah/simulate-v0.js --all`): 88 of 90 boys read right; the 2 misses were boys with no problem briefly flagged while learning a new step.

## 6. Finished means right, fast and kept

Each item (a letter, a nekudah, a beat, a word) moves NEW → LEARNING → RIGHT (4 of his last 5) → FAST (also within the step's time) → KEPT (still fast after 4+ days away). A step is green when most of its items are FAST or KEPT, and, from Part C up, when his read-aloud tries agree. Review gaps grow 1, 2, 4, 7, 14, 30 days; a miss brings an item back today; while he is forgetting, the gaps are halved and nothing new comes in.

## 7. What the rebbe and parents see

One page per boy: every step green, yellow, red or not yet; the top hole in plain words with its evidence ("13 times he read ב as כ"); what it probably means; what the app is doing about it; the 2-minute thing to do tonight; and his one-minute chart. A class view shows the rebbe which boys share a hole, so he can teach it to a small group.

## 8. Look, sound and art

- **The stage** (`docs/LESSON-STAGE.md`): something that grows with each first-try right answer, the money jar (amounts only from the server), a streak, lively right and wrong answers, stars and "New best" at the end.
- **Words and letters are the interface, drawn in code:** big letters, nekudos that glow, tiles he drags, beats that light up under his finger. That is allowed for reading screens; one story picture per lesson comes from the kit.
- **Art:** the K Kriyah world and cast (Mendy and his friends, `kabc-*`, `kkriyah-*` in `art/CATALOG.md`) for Parts 0–C; one **Kriah world kit** ordered once for Parts D–F and the older look (section 10).
- **Voice:** the rebbe's recordings for every letter, nekudah, beat and word the screens say (list: `RECORDINGS.md`, made from the bank); the computer voice only for English instructions and until a recording arrives.

## 9. Order of the work

1. **Done:** the ladder, the brain and the made-up boys (`BRAIN.md`, `*-v0.js`).
2. **This pull request:** this plan; the brain in 2.0 (`v2/app/kriah/brain.js`) with the full ladder and a full generated bank; the first playable screens: Checkup, today's session (Hear and Tap, Build a Beat, Read Aloud with the adult's buttons, Sprint), and the gap map; a 2.0 test that plays a made-up boy through.
3. Part D screens (Uncover, the reading rules), lesson by lesson on the full-lesson standard, starting with D1 (Sheva) as the sample for the HoS.
4. Part E (siddur lines, with ה׳ in place of the Name) and Part F (meaning).
5. The Kriah world kit order and the rebbe's recording list.
6. Try it with real boys; tune every number in the brain from their answers.

## 10. Questions only the HoS (or the approver) can answer

- HOS QUESTION: May Kindergarten Kriyah become Kriah's first year behind the one Start (one door), instead of a separate app?
- HOS QUESTION: Which tefillos, in which order, for Part E, and who sets the davening-speed targets (the Grade 1–2 rebbeim)?
- HOS QUESTION: Remedial boys in Grades 2–8: may their rebbe see the gap map, and may parents get the "tonight" line by email?
