# Kriyah Kingdom: handoff (updated 2026-12-15)

> **Binding plan: `kriah-site/BLUEPRINT.md`** (HoS 2026-12-15: "This is exactly what it should look like ... this should be the rules").

Everything for the Kriyah (Hebrew reading) program, for the HoS and for any Claude session that
continues it. Branch: `claude/lucid-gates-yf8of1` (nothing is live; no pull request yet).

## What the HoS asked for (his words, in short)
Find the exact gap in a child's Kriyah, focus on it, then advance through every skill to Kriyah master;
show the signs of a possible learning difficulty. For now an adult (parent, rebbe, tutor, sibling) sits
with the child and taps right or what went wrong, in words anyone understands. It must feel like a game
he wants to win. Solo play only for what needs no listener. Lean on Orton-Gillingham, memory pegs and
every way children learn. Use the art library and Pixabay. Eventually the child talks into the device
alone and it tells him if he was right.

## Where everything is
| What | Where |
|---|---|
| The site (Kriyah Kingdom) | `kriah-site/` (README there explains every file) |
| Preview to try (saves on the device only) | https://claude.ai/artifact/DaeJmzXf417vbLohcmUq9T |
| First one-page tool (same brain) | `docs/kriah/index.html`, https://claude.ai/artifact/A8KtTZyohGFsyLnbZ2cTCB |
| The ladder, how it works, how success is measured | `docs/kriah/OVERVIEW.html`, https://claude.ai/artifact/FuaokPF365eA7E1PAfWWgR |
| Review sheet for the rebbe (every item) | `docs/kriah/REVIEW-SHEET.html`, https://claude.ai/artifact/L6RAo9iCWd4Ep8GPARVPmk |
| Recording script for the rebbe + cutter | `docs/kriah/RECORDING-SCRIPT.html` (https://claude.ai/artifact/1BGf3VV66huuwCqhSarwtX), `docs/kriah/cut_recordings.py`, `CLIPS.csv` |
| Memory-peg research (a peg for every letter and nekudah) | `docs/kriah/reports/Hebrew letter and nekudah pegs.md` (notes in `docs/kriah/research_notes/`) |
| The listener plan (child talks, device checks) | `docs/kriah/LISTENER-PLAN.md` |
| Growing to many schools | `docs/kriah/SCALE-PLAN.md` |

## Built (all tested, see Checks)
- **Ladder brain** (`kriah-site/public/brain.js`): 23 steps, 547 items (156 made-up words, fixed list),
  checkup that places him, daily plan (review, his top gap, a little new), spaced review, gap finder.
- **Sign-in and saving**: Google or email; parents add boys by first name; rebbeim make classes with a
  6-letter code; a boy joins a class only when his parent types the code. Privacy rules: `firestore.rules`.
- **Marking in plain words**: every button says what happened with an example from that word, plus
  "Right, but slow" and "What do these mean?".
- **Game**: chime per right answer, 5 and 10 in a row, no buzzer for wrong, crown jewels for what becomes
  solid, Treasure room, daily quest from his own days, 3 stars at the end, days in a row, royal ranks
  (King's Guest, Gatekeeper, Palace Guard, Captain of the Guard, Royal Advisor, Prince of the Kingdom) with a crown screen.
  Sounds come from `art/sounds` (served at `/sfx/`).
- **Recording**: always on for signed-in users (said on the sign-in screen); no name on a recording; kept
  as long as needed to build the listener; the app can add but never read them (`storage.rules`).
- **Grown-ups' report** behind a lock (type a number written in words): where he is, his gap (what we
  saw, what it looks like, why, what the app does, tonight), his last mistakes, week by week, signs worth
  checking (patterns only, never a diagnosis).

## Decided by the HoS
- Own site, Tashbar first; Ashkenazi first; pilot with parents at home. Not in 1.0 or 2.0.
- Name: Kriyah Kingdom, with royal ranks. For girls and boys (girls' wording and pictures still to do).
- Adults tap for now. Recording always on, agreed at sign-in, no child on a recording, kept as long as needed.
- Signs worth checking: where a child does not see them by accident (the grown-ups' lock).
- Recordings of letters/nekudos: the school records its own with a rebbe.

- **Blueprint steps 1-3 (built 2026-12-15, after the first live setup):**
  - **The rebbe's 5-minute group lesson** (`public/lesson.js`): on the class page each group (boys with the
    same top gap) gets I do (1 min, with the memory pictures), we do (2 min, 6 cards), you do (2 min, each boy's
    own cards in turn), when one slips, send home tonight. Same lesson all day (seeded).
  - **A code for a tutor or the other parent**: the parent makes a 7-day code; the tutor types it and sees the
    boy and practices; he can step away but cannot erase the boy (only the first parent can).
  - **The principal's page**: "For principals: my school" makes a school and a code for rebbeim; a rebbe types it
    on his class page ("Add to the school", can take it out). The principal sees every class: moving up / no new
    step in 3 weeks / just started / signs worth checking, the most common gap per class, and which boys show a
    sign. Read-only: he cannot practice or change anything. Rules: `schools`, `schoolCodes`, `isHeadOfClass`.
  - **Build the word** (solo warm-up, part 5): pieces (letter with its nekudah) in order, right to left, one
    look-alike decoy with its clue. Words come from steps he already reads right. Never counts as reading.
- **The library room's page** (blueprint step 4, first version): "Read a page (with a grown-up)" in the Library room.
  16 words in 4 lines, only kinds of words he already reads right, made only of letters and nekudos he reads right.
  The grown-up taps any word he slips on; those are saved as wrong (mode 'page') and come back in practice.
  Right words are not counted (no timing). Code Aleph books and the Kriyah comics come later.
- Live since 2026-12-15 ~17:40 UTC with accounts, Google sign-in and recording (HoS gave github-deploy the
  Firebase Admin role, clicked Storage "Get started" and turned on Google).
- **Tracing for all 27 letters**: roads for ש, ת, ך, ם, ן, ף, ץ drawn by hand in `tools/make-trace.js` (HAND), each
  checked over its outline; the tracing box grows down for letters below the line.
- **Which picture?** (solo peg review, part 5): a letter he has met shows big; he taps its memory picture from three
  (look-alikes first); a wrong tap says which letter that picture is. Never counts as reading.
- NEXT: hear-it-tap-it waits for the rebbe's recordings; then the HoS's layout pass; girls' wording and pictures.

## Words the boy sees (HoS 2026-12-15: "everything should make sense for kids ... the pegs should be normal. It shouldn't be so wordy.")
- Every memory picture is a normal, everyday thing a frum boy knows, and its line is "Name. Thing. sound!"
  (3-5 words). No odd stories. Look-alike clues are one short line ("Dot: b. No dot: v.").
- Game hints are 2-4 words ("Start on the right.", "Look again."). No explanations on the boy's screens;
  explanations belong on the grown-up's screens only.
- Changed this day: zip line -> zipper (Zayin), cough drop -> candy (Kaf/Chaf), pizza -> tzedakah box (Tzadik),
  tack in a tire -> a dot (Tuf/Suf); all lines shortened. Pegs still need a rebbe's check.
- **Letter pictures = the school's Aleph-Beis poster** (HoS 2026-12-15: "use some of that for pegging ... nothing odd ...
  very natural, very kid-friendly"): all 32 letters use `art/pics/abp-*` (each letter made of a real thing whose Hebrew
  word has its sound: Avatiach, Balonim, Gevinah, Deles, ...). Line: "Gimmel. Gevinah. g!". As he learns a letter the
  picture washes out and the plain letter shows (`.pegart.photo`). `tools/site-art.js` copies the abp files in.
  The catalog rows say where they are used and that the HoS allowed it. Nekudos (2026-12-16): the 9 poster-style
  pictures from order KRIAH-NEK-1 (`art/pics/abp-nek-*`, the poster boy beside a plain Mem, the nekudah made of real
  things) are in; `tools/make-pegs.js` NEKPIC uses them, and as he learns one the picture washes out to the plain
  letter with its plain nekudah in ink. (pegs.js was rebuilt for the nekudos only; rebuilding it all with today's
  Noto Serif Hebrew nudges every letter outline slightly, so keep the letters as they are unless a letter changes.)

## Next steps, in the HoS's order
1. ~~Clear marking~~ (done) 2. ~~Gap report~~ (done) 4. ~~Game~~ (first version done)
3. ~~**Teach with pegs**~~ (first version done): `public/pegs.js` is made by `tools/make-pegs.js` (letter
   outlines from Noto Serif Hebrew, OFL; pictures drawn in code, so no catalog rows). When the plan teaches
   a new letter/nekudah or a look-alike pair, the grown-up gets "Meet X" / "Two look-alikes" with the
   picture, the line, the tell-apart note and 4 OG steps (see and hear, say 3 times, write from memory,
   which is which). The picture fades as he learns it (NEW 100%, RIGHT 45%, FAST/KEPT 15%). Peg cards
   also open from the treasure room. Next here: Pixabay/`art/` pictures for richer art (each with a
   catalog row, `docs/HANDOFF-PICS.md`), and a peg hint on a wrong answer in practice. A rebbe checks the pegs.
4b. ~~**Game stage**~~ (first version done, HoS 2026-12-15: "very exciting, very sharp ... letters fall out of
   the heavens or float ... kids with gaps, ADHD, who don't want to sit down"): `public/stage.js`. Practice
   happens in the sky (2.0 Kingdom art `ycw-*` from the shared library): each item comes down from the heavens,
   a brand-new one bursts up out of the mountain, it floats while he reads, flies gold into the treasure chest
   when right, floats back up when not (no buzzer). Every 8: a 12-second "Royal stretch" (stand, jump, march).
   The end: the royal gate's doors swing open onto the hall of light. The one-minute race runs in the sky too.
   Solo: "Catch the letter" (45 s; look-alikes fall, he taps only the one on the crown; uses the pair he mixes
   up most; a wrong tap shows which letter it was; not counted as reading). Library files are copied in for
   publishing by `tools/site-art.js` (firebase predeploy; never committed). Next here: the HoS's layout pass.
   HoS 2026-12-15: Midbar Dash as a second world is SET ASIDE ("stay focused on our original plan", the 5 steps).
3b. ~~**Fix it now**~~ (done): after a wrong tap in daily practice the grown-up gets 3 OG steps (show it, say it
   together, he says it alone) with the peg picture (both pegs for a look-alike mix-up) or the word; the missed
   one comes back once, 4 later. Not in the checkup (that only finds where he is). A 30-second "Before you start"
   guide shows before the very first checkup.
3c. ~~**Trace it**~~ (done for 20 letters): `public/tracer.js`, roads and outlines in `public/trace.js` made by
   `tools/make-trace.js` from 2.0 Kindergarten Kriyah (`v2/app/k-kriyah/letters.js`, `games/feel.js`). The teach
   screen has "Trace X" (3 times, saying the sound). Missing roads: ש, ת and the 5 sofis letters (they keep
   "write it on the table"); add them to make-trace.js by hand (font units: 100 per em, y up).
4c. ~~**Palace rooms**~~ (done): `palace()` / `room()` in app.js. Six rooms from the 2.0 Kingdom art, one per
   rank: Treasury (Guest: jewels), Library (Gatekeeper: memory pictures, tap to see full and trace), Trophy Hall
   (Palace Guard: his own records), Study Hall (Captain of the Guard: the road to Kriyah master), Hall of Light (Royal Advisor:
   reading rules as gold seals), Summit (Prince of the Kingdom: the crown). A locked room says how many steps to go.
   The old treasure page is gone (one door: the palace).
   NEXT, in the HoS's order: 5. solo warm-ups (never counted as reading): tracing, peg review, building words;
   hear-it-tap-it waits for the recordings.
5. **Palace look**: the 2.0 Royal Road art (shared `art/` library) for the entry and rooms by rank.
6. **Solo warm-ups** (hear it, tap it; build it): need the rebbe's recordings.
7. **Girls**: son/daughter, wording, girls' pictures (Keser library).
8. **Listener**: when recordings exist, test and train (`docs/kriah/LISTENER-PLAN.md`).

## Waiting on the HoS
- Nothing for hosting. HoS chose 2026-12-15 "School's Firebase": inside tashbar-learning-live, its own site
  kriyah-kingdom.web.app, its own database `kriyah` and bucket `tashbar-learning-live-kriyah`.
  `.github/workflows/kriyah.yml` makes all of it (safe to rerun) and publishes; auto-publish starts it after a merge
  that changes kriah-site/. The FIRST run must be started once by hand after the pull request with the workflow merges
  (Actions -> kriyah -> Run workflow), because auto-publish runs from the old main for that merge.
  Google sign-in may need one click (the workflow says so in its log); email sign-in works without it.
- 2026-12-15 first run: database `kriyah` MADE. Bucket REFUSED (the deploy account may not create buckets; the Firebase
  Storage API is off). So the site goes live with NO recording until the HoS clicks: Firebase console -> Build -> Storage ->
  Get started (Production mode). Then rerun
  the kriyah workflow: it links the bucket, puts in its rules and turns recording on (config.js gets `bucket`).
  Later the same day: the workflow now also switches on the storage and sign-in services itself, and if it may not make
  its own bucket it uses the project's Firebase storage (made by the Firebase Storage API, like "Get started"),
  recordings under clips/. Nothing else in the school uses Firebase storage rules.
- store.js now uses the modular Firebase SDK (compat cannot pick a named database); index.html loads it with import().
- A rebbe: check the review sheet and the pegs, record the script, confirm the school's sounds
  (how Cholam and Kometz are said).
- Privacy wording on the sign-in screen checked by whoever handles the school's notices.

## PRACTICE seat (better teaching inside practice), session_0131oV4UYCemUyTZ3KhyjLdw, branch `claude/kriyah-practice-hints`
- **Built 2026-12-16: memory pictures in "Fix it now" for beats and words.** A slip on a beat (בָּ) shows the letter's and the
  nekudah's memory pictures side by side, then "slide them together"; a slip on a word shows the picture of a letter or nekudah in it
  that is not solid yet (at most 2) above the word, with one more first step ("Show the picture and say its line together").
  Two pictures now sit side by side on a laptop too (before, they stacked and pushed the steps off the screen; this also helps
  the look-alike screen). Check: `node kriah-site/tests/play-fixpeg.js [pictures]`.
- **Rule card in Fix it now** (branch `claude/kriyah-practice-rule`, #1505): a slip on a word of a reading-rule step
  (quiet Sheva, Vav, helper Yud, ...) shows "The rule: ..." as the grown-up's first step. Check: play-fixpeg.js (third case).
- **Catch takes turns through his top 3 mix-ups** (#1506, live), letters and nekudos, two rounds each
  (each look-alike once as the one to catch). Check: `node kriah-site/tests/play-catch.js`.
- **Which picture? asks nekudos and starts with his mix-ups** (#1500): the letters and nekudos he mixes up come first. Check: `node kriah-site/tests/play-pegnek.js`.
- Also built: Catch uses nekudah pairs (#1498, live); GitHub plays every Kriyah screen (#1503, live); the rule first in Fix it now (#1505, live).
- **NEXT:** the solo warm-ups that need no recordings. Hear-it-tap-it waits on the
  rebbe's recordings.

## Seat CHUMASH (session_01Ranvkke5Z73itnQZdJSvnx, 2026-12-16)
- The ladder goes on after "Whole siddur lines" with chumash steps from Bereishis (the first parsha), in `brain.js` like the siddur steps.
- Step 1 built (branch `claude/kriyah-chumash-words`): `cword` "Chumash words", 18 words from Bereishis 1:1-5, each checked mark by mark
  (pausal forms kept as printed: הַמָּיִם "ha-maw-yim"); one rule for the grown-up: וַ + a letter with a dot says that letter twice
  (וַיֹּאמֶר vai-yo-mer, וַתֹּאמֶר vat-to-mer). Never the Name: the pesukim use אֱלֹקִים.
- Step 2 built (branch `claude/kriyah-chumash-pasuk`, on top of step 1): `pasuk` "Whole pesukim", Bereishis 1:1-5 as printed (בֹקֶר and
  תְהוֹם with no dot, pausal הַמָּיִם, לָיְלָה). The grown-up's line gives the pasuk's name and its sounds. Screens treat a pasuk like a
  siddur line (`LINEY` in app.js: line size, marked by mistakes, line steps in Fix it now).
- Step 2b (branch `claude/kriyah-chumash-rank`, on top of step 2): the top rank is now "reads the siddur and the chumash smoothly"
  (Prince needs phrase, line, cword, pasuk); the checkup's last reading section has 2 chumash words and the first pasuk.
- Step 3 (branch `claude/kriyah-chumash-day2`, on top of 2b): Bereishis 1:6-8, 8 more Chumash words and 3 more pesukim (pausal
  הַמָּיִם in 1:6, שָׁמָיִם in 1:8; כֵן with no dot after וַיְהִי־).
- Step 4 (branch `claude/kriyah-chumash-day3`, on top of step 3): Bereishis 1:9-10 and 1:13, 7 more words (33) and 3 more pesukim (11).
  1:11-12 WAIT: in עֹשֶׂה פְּרִי (1:11) and עֹשֶׂה־פְּרִי (1:12), does the פ keep its dot after a word ending in ה? Check against a printed
  chumash (or the rebbe) before adding them; never guess a dot.
- NEXT: Bereishis 1:14-19 (the fourth day) only where every mark is certain; otherwise the next seat in order (PRACTICE).

## Checks
```
node kriah-site/tests/play-local.js [pictures folder]
node kriah-site/tests/play-pegs.js   # peg teaching shows for a Veis/Chaf mix-up
node kriah-site/tests/play-trace.js  # a finger along the road traces the letter; off the road does nothing
cd kriah-site && npx firebase emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/rules.test.js"
(the same for tests/storage.test.js and tests/play-cloud.js; needs firebase-tools, @firebase/rules-unit-testing and Java)
```

## LIB seat (the library room's little books), session_0131oV4UYCemUyTZ3KhyjLdw, branch `claude/kriyah-lib-books`
- **Built 2026-12-16:** `public/library.js`. "Read a page (with a grown-up)" now opens **the library shelf**: 9 little books of real
  words, from one-beat words (גַּן דָּג יָד) to two-beat words, little sentences (יֶלֶד אָכַל לֶחֶם), a Sheva at the start, Vav, helper
  Yud and quiet letters, the Shabbos table, the brachos on food and the morning (Modeh Ani, Netilas Yadayim, Shema, Baruch Shem).
  Each line opens only when every letter, nekudah and kind of word in it is one he already reads right (same test as the page);
  a book opens with 6+ of its lines (and 2/3 of them). One gold button: the next book. The grown-up taps slips, can show
  "How it sounds" (each word's sound and what the line means) and reads page by page; the end gives stars, saves `S.books`,
  and names the words to read again tomorrow (a slipped siddur word also comes back in practice). The old page is "A mixed page".
- **How a word is read:** `analyze(word)` reads it mark by mark and asks for MORE when unsure (a Vav saying "vo", a Sheva after a
  long nekudah, an "ai" Yud: the top steps). Never less.
- **Checks:** `node kriah-site/tests/check-library.js` (every word read mark by mark, its sound spelled back Ashkenazi and compared,
  no Divine Name, books open in order; also in GitHub's static checks via `tests/run.js`), `node kriah-site/tests/play-library.js [pictures]`
  (shelf, read, slip, sounds, save, at 1366 and 390). The full check table: `docs/kriah/LIBRARY-CHECK.md`.
- **For the rebbe to check:** books 7-9 (Shabbos table, brachos on food, the morning) and their meanings.
- **For the CHECK seat (found while checking, not mine to change):** brain.js REAL writes שַׁבָּת "shab-bos" though Kometz is "aw"
  everywhere else (the books write "shab-baws"); REAL writes בָּרוּךְ "baw-ruch" (Shuruk is "oo": the books write "baw-rooch").
  Doubled letters: the sounds show doubling where it reads naturally (shab-baws, ab-baw, kid-doosh) and follow brain.js after הַ/וְ
  (ha-gaw-fen, ha-mo-tzee, v'ka-yawm); a rebbe may want one way.
- **2026-12-16, second batch (branch `claude/kriyah-lib-more`, after #1494):** 5 more books, 14 in all: More short words (דֹּב צָב חֵץ),
  Crown and king (כֶּתֶר מֶלֶךְ זָקֵן), A wise king (little sentences), In the palace (a quiet Sheva in the middle: מִגְדָּל, אַרְמוֹן,
  מִשְׁפָּחָה), Good words (בֹּקֶר טוֹב, תּוֹדָה רַבָּה, מַזָּל טוֹב, חַג שָׂמֵחַ, רְפוּאָה שְׁלֵמָה). The checker now knows the end Pasach.
  Decided: Kubutz is written "oo" like everywhere in brain.js (שֻׁלְחָן "shool-chawn"); חֹל left out (sand or weekday without its Vav).
- **A whole siddur page:** book 15, Shema: Veahavta (the first paragraph, 10 lines, kodesh). The analyzer learned a Yud before וּ
  (וְהָיוּ) and an Alef before וֹ (לְאוֹת); two Shevas in a row ask for the top step. 15 books, 314 words.
- **NEXT:** pictures beside the early books' words when FRONT's KRIAH-WORDS-1 pictures arrive (waits on the pictures).
- 2026-12-17: two more books (branch `claude/kriyah-lib-steps`): "Many things" (opens with the helper Yud: plurals, שְׁנֵי, בַּיִת) and "Good friends" (opens with Chataf: אֲנִי, חֲבֵרִים, אֱמֶת). "In the sukkah" (opens with A dot that works twice) and "A happy boy" (opens with Pasach at the end). 19 books, 387 words; the checker reads a doubled sh/ch/ts as one sound. Adon Olam (branch `claude/kriyah-lib-adon`, kodesh, first 8 half-lines, opens with whole siddur lines; for the rebbe to check). Morning brachos (branch `claude/kriyah-lib-shachar`, kodesh, the opening of a bracha and 13 Birchos HaShachar endings in siddur order). The checker now spells a Kometz before a quiet Sheva as "o" (the dot in the ב ג ד כ פ ת after the Sheva shows it is quiet: צָרְכִּי "tzor-ki"); that found וּבְשָׁכְבְּךָ in Shema said "shawch", now "shoch". NEXT: more siddur pages; not Mah Tovu until the rebbe answers its dagesh question.

## Seat CHECK (independent checker; session_01Ranvkke5Z73itnQZdJSvnx, 2026-12-16)
- Findings, fixes and rebbe questions: `docs/kriah/CHECK.md`.
- Done: round 1, every item in `brain.js` and every memory-picture line (4 made-up words replaced, the Vov+Cholam beat out,
  6 grown-up rule texts made true, one phrase hint). Branch `claude/kriyah-check-brain`.
- Build the word fixed in PR #1492 (one tile per beat piece; no impossible decoys).
- Screens checked (CHECK.md round 2); Fix it now for one beat fixed in PR #1493.
- NEXT: check each new piece other seats publish (FRONT's gate/world/course when it reaches main; LIB, CHUMASH, PRACTICE pull requests) the day it lands; meanwhile take the next open seat (LIB).
