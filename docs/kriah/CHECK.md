# Kriyah Kingdom: independent check (seat CHECK)

Checked against `docs/kriah/PROMPT.md` section 3. One row per finding: the item, what is wrong, the fix.
"Fixed" names the pull request branch. Kodesh questions are listed at the bottom for the rebbe.

## Round 1 (2026-12-16): the ladder data in `kriah-site/public/brain.js` (547 items) and the memory-picture lines in `pegs.js`

How it was checked: every item read letter by letter and nekudah by nekudah, and its sound for the grown-up worked out
from the letters (Ashkenazi: Kometz aw, Tzeirei ay, Cholam o, ת with no dot = s). A script also checked every Hebrew
string for stray characters, two nekudos on one letter, and the Divine Name (none; the 2 hits were נִהְיָה and גְּאֻלָּה, which are fine).
Each reading rule was tested against real siddur words that might break it.

| # | Item | What is wrong | Fix | Status |
|---|---|---|---|---|
| 1 | Quiet Sheva step, made-up word זִטְטָז "zit-tawz" | Breaks its own rule: a Sheva under the first of two same letters is said (zi-t'-tawz), so it is not a quiet Sheva. | Now זִסְטָז "zis-tawz". The maker (`RULE.sheva2`) never puts the same letter on both sides of the Sheva. | Fixed, `claude/kriyah-check-brain` |
| 2 | Two beats, פֻּמֻ "poo-moo" | Says an English bathroom word. | Now לֻמֻ "loo-moo". | Fixed, same |
| 3 | Closed beats, טִט "tit" | Says an English rude word. | Now טִס "tis". | Fixed, same |
| 4 | Vav step, זֹוָס "zo-vaws" | A Cholam right before a Vov sits where the dot of וֹ sits: a child sees "zo-o..." The word teaches the wrong look. | Now זֶוָס "zeh-vaws". The maker (`RULE.vav`) never puts a Cholam right before a Vov with its own nekudah. | Fixed, same |
| 5 | Beat וֹ "vo" (Vov + Cholam) | On the page וֹ alone is the Cholam Vav "o"; the Vav step teaches exactly that. A beat that says "vo" contradicts it. | Taken out of the beats (215 beats now). | Fixed, same |
| 6 | Rule: Quiet Sheva | Not true for two same letters (הַלְלוּ ha-l'loo) or a letter with a dot (דִּבְּרוּ dib-b'roo). | Both named in the rule. | Fixed, same |
| 7 | Rule: three jobs of Vav | Breaks on real siddur words: מִצְוֹת (vo, not o) and וְצִוָּנוּ (a dotted Vav with a Kometz is v). Both are in אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ. | Both named in the rule. | Fixed, same |
| 8 | Rule: Yud after Chirik or Tzeirei | Not quiet when the Yud has its own nekudah (מִיָּד mi-yawd). | Now "a Yud with no nekudah of its own". | Fixed, same |
| 9 | Rule: quiet letter at the end | A ה with a dot (הּ) at the end is said: לָהּ lawh. | Now "no nekudah and no dot", with the הּ example. | Fixed, same |
| 10 | Rule: Chataf ("say that nekudah") | A Chataf Kometz says "o", not "aw" (צָהֳרַיִם tzo-ho-ra-yim). | Named in the rule. | Fixed, same |
| 11 | Rule: a dot that works twice | Not true after a Sheva (מִשְׁכָּן mish-kawn: the dot only changes the sound), and a dot in a Vav is a Shuruk (בָּרוּךְ). | Now "right after a nekudah", with both named. | Fixed, same |
| 12 | Phrase בְּכָל לְבָבְךָ "b'chol l'vawv-chaw" | The Sheva after the long Kometz is said: l'vaw-v'chaw (siddurim mark it as a said Sheva). | Now "b'chol l'vaw-v'chaw". For the rebbe (how the school says it). | Fixed, same |
| 13 | Memory picture for Sheva: "Sheva. Two dots. Shh!" | He meets the Sheva first at the start of a word, where it is said (s'-tzaysh); "Shh!" teaches him it is always quiet. | Not changed: the picture (KRIAH-NEK-1, allowed by the HoS) shows the boy saying shh, and the grown-up line already says "At the start of a word it says a quick e". For the rebbe. | For the rebbe |
| 14 | Build the word tiles | A Cholam/Shuruk Vav, a helper Yud and a quiet last letter were their own tiles (טָ + ט + וֹ + ר); the decoy could be a Ches with a dot or a final letter first. | One tile per beat piece; only real decoys. | Fixed, `claude/kriyah-check-build` (#1492) |
| 15 | Fix it now after a missed one-beat card (כָּ) | Said "Say each beat: kaw. Slide them together: kaw": one beat has nothing to slide together, and the grown-up never hears the two sounds. | "Say the letter's sound, then slide into the nekudah: k … aw"; a quiet letter says only the nekudah. | Closed #1493: PRACTICE's #1497 rewrites the same lines with memory pictures. Still open there: a quiet-letter beat (אָ, עִ) falls to the word steps ("Say each beat: aw. Slide them together"). CHECK adds only that case once #1497 is live. | CLOSED 2026-12-18 (CLEAR-CURRIC): #1497 is live; a quiet-letter beat now gets "This letter is quiet. Only the nekudah is said" (app.js fix, quest.js fix `pg.quiet`). |

The same four made-up words and the phrase were changed in every copy: `docs/kriah/index.html`, `CLIPS.csv`,
`RECORDINGS.csv`, `RECORDING-SCRIPT.html`, `REVIEW-SHEET.html` (nothing was recorded yet).

Checked and right (no change): all 32 letters and sounds; the 9 nekudos; the 20 look-alike letter lines and 5 nekudah
lines; all 22 siddur words; the 6 Kometz Katan words; the other 11 phrases and 6 lines (ה׳ and אֱלֹקֵינוּ, never the Name);
all meaning words and roots; the other 152 made-up words (sound, rule and English/Yiddish/Hebrew meaning); all 32
letter memory pictures (each Hebrew word has that sound: Avatiach, Balonim, Kochav, ... Shabbos) and the 17 pair lines.

Noted, not changed (sounds are as people usually say them, not wrong): siddur hints "a-taw", "ha-gaw-fen" do not show
the doubled letter, while "shab-bos" does.

## Round 2 (2026-12-16): the screens
Played every screen in `tests/play-local.js` (sign-in, boys, practice, fix it now, catch, build, which picture, page, palace rooms, gap map, report, class page and 5-minute lesson, rank) at 1366 and 390, and read every line. One gold button on each screen; no words about the app; child hints 2-4 words (Build: "Start on the right."; catch clue one short line); royal stretch lines are short commands. Found rows 14 and 15.

Noted, small, not changed: the look-alike clue for ח/ת says "Suf has a foot" also when the word starts with a Tuf; the clue lines in `brain.js` (TW) and the memory-picture pair lines in `pegs.js` say the same thing in slightly different words. A grown-up who does not read Hebrew gets no sound guide for phrases and whole lines (only the name of the line).

## Round 3 (2026-12-16): other seats' open pull requests, before they go live
- LIB #1494, the 9 little books (72 lines): every word read letter by letter and nekudah by nekudah, its sound and its meaning. No errors.
  Dots after a prefix are right (בְּגַן, וְדָג, וְכֶסֶף with no dot). Small, not wrong: "shab-baws" there and "shab-bos" in the siddur words;
  "baw-rooch" there and "baw-ruch" in brain.js (one spelling of the sounds would be kinder to a parent). FIXED in #1491: brain.js now writes "shab-baws" and "baw-rooch" too.
- PRACTICE #1498 (Catch with a nekudah pair) and #1500 (Which picture? with nekudos): the pairs show under a plain Mem (מָ / מַ, מוּ for Shuruk), right.
- PRACTICE #1497 (memory pictures in Fix it now): right, except the quiet-letter beat above (fixed in #1507).
- LIB #1504 (live 2026-12-17), 6 more books and Shema: Veahavta: every word read mark by mark with its sound and meaning. No errors.
  Shema matches the siddur (בַדֶּרֶךְ with no dot after וּבְלֶכְתְּךָ; נַפְשְׁךָ naf-sh'chaw, the second of two Shevas said).
  One difference for the rebbe (below): the book reads לְבָבְךָ "l'vawv-chaw", brain.js's phrase "l'vaw-v'chaw".
- Test note for PRACTICE: `tests/play-local.js` "Fix it now" counts exactly 3 steps, but since #1497 a word with a letter not yet solid
  gets 4 (the picture step first). It fails about 1 run in 7 locally (main too); GitHub's Kriyah step retries once. Count 3 or 4.

## Round 4 (2026-12-17, session_011PPoh4): THE ONE SYSTEM's lists, read by a second reader
For: every item a boy reads in the one course has a sound the grown-up can trust, read by someone who did not write it.
- A separate Ashkenazi reader (`kriah-site/tests/check-reader2.js`, written apart from `tools/item-check.js`) read all 1,840
  items in the 67 lessons, the BANK and the chumash lists: every written sound agrees. It is now in `tests/run.js`, and a
  planted wrong sound ("baw-vay" for בָּבָ) fails it.
- Kometz Katan: every word with a Kometz before a Sheva was listed. Only the 5 taught Kometz Katan words (and כָּל) say "o";
  the two others, הָיְתָה and לָיְלָה (Kometz before a said Sheva, "haw-y'saw", "law-y'law"), are already rebbe questions. Right.
- The 89 point-to cards: each shows two different things, one of them its answer, and asks by the right name or sound. Right.
- The library's 181 lines read again by the same second reader: right. One style difference (not an error): the lessons write a
  doubled letter twice ("ham-maw-yim", "tziv-vaw"), the library once ("ha-yom", "v'tzi-vaw-noo"). FOR LIB/ITEMS: one way for both.
- Only what was taught, read apart from course.js's `need()`: every lesson's items use only the letters, nekudos, Sheva, Chataf,
  doubling dot, helper Yud and Vav vowels taught by then (67 lessons): right. The printed page over every item: right; the only
  soft starts are תֹהוּ and תְהוֹם after a word ending in a vowel, as the chumash prints them. Both are in check-reader2.js now.
- Meanings: all 248 in the lessons and the chumash lists and every line of the 23 library books read: right (pesukim, Modeh Ani,
  Adon Olam, Birchos Hashachar, Shema). FIXED: עָף "it flies" (was "flies", like the insects; its picture is a flying dove), in
  course.js, the lists and the library.
- The grown-up's rule lines in course.js, each tried on real words: true. No course item has a dotted letter with a said Sheva
  (דִּבְּרוּ, מְצַוְּךָ) that the quiet-Sheva line would misread; if one is added, the line needs "not on a dotted letter".
- Clean and kind, a fresh read of all 1,235 made-up sounds in the lessons and the BANK: one near-miss, פִּז "piz" (BANK B:פִּ),
  now פִּל "pil"; "piz" added to RUDE (never taken from). brain.js's own made-up list (it still feeds "Read a page" and Build the
  word outside the course) had 7 the list bars: שִׁטֹּשׁ "shit-tosh", פִּדוּחַ "pee-doo-ach", גֵבוּחַ "gay-voo-ach", גֵילַס "gay-las",
  סֶטְזֵל "set-zayl" and כַּשְׁצֵל "kash-tzayl" (end like a Divine Name), גִטֶ (skeleton גט). Now כִּטֹּשׁ, כִּדוּחַ, דֵבוּחַ, דֵילַס,
  סֶטְזֵם, כַּשְׁצֵם, גִסֶ (same step, same nekudos, read letter by letter). check-reader2 reads brain.js's made words too.
- course.js's own WORDS (139), PHRASES, MORE and PESUKIM read by the second reader: right; now in check-reader2. All 67 lesson
  titles and hooks read for letter facts: right. LIB's "FOR CHECK" (a Kometz before a quiet Sheva) done over the course lists.
- FIXED: brain.js's quiet-Sheva rule line now lists Kubutz with the short sounds (שֻׁלְחָן "shool-chawn"), as REVIEW found.

## Next (in order)
1. Check every new piece other seats publish, the day it reaches main (FRONT: gate, world, course; LIB; CHUMASH; PRACTICE).

## For the rebbe to check
- Row 12: בְּכָל לְבָבְךָ read l'vaw-v'chaw (said Sheva) in brain.js, but l'vawv-chaw (quiet Sheva) in the library's Shema book. Pick one; both places change to it.
- Rows 6-11: the six rule texts (grown-up screens only).
- Row 13: is "Sheva. Two dots. Shh!" right for a boy who first meets the Sheva at the start of a word (said quickly)? If not, the line becomes "Sheva. Two dots. Quick!" and the picture is re-ordered.
