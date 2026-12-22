# Kriyah Kingdom: handoff (updated 2026-12-15)

> **PRE-LIVE (tonight's goal, HoS 2026-12-17): the link https://kriyah-kingdom--prelive-z7g0icw6.web.app** (#1512 merged; first run
> 2026-12-17 23:45 UTC passed; the address of the 'prelive' channel stays the same; every run's summary repeats it); it shows `claude/kriyah-system` within 30 minutes. **Its own test database** `kriyah-test`, so sign-in and
> onboarding can be tried without real boys: pull request #1513. **The HoS's test list: `docs/kriah/PRELIVE-TEST.md`** (25 things
> to try, each with what should happen). His changes: `docs/kriah/FEEDBACK.md` (seat FEEDBACK).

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
- **THE WARM-UP GARDEN, session_01NmKrTh76KRZ5tHadKSdxQ7 (took the seat over 2026-12-17 19:25 UTC; quiet since 04:40).** For: every minute he plays alone works on the letters his record says he needs, and never counts.
  - 19:36 DONE Trace it, the solo warm-up that needs no recordings (BLUEPRINT "tracing"): Garden dock `['trace','Trace it']`, app.js `traceList()` + `tracePage()`, site.css `.traceq`. 3 letters per round from the one record: slipping/not-yet first, then right once, then the look-alikes he mixes up (`S.sys.mix`, TWIN codes), then his newest; only letters taught before today (`gardenKnown()`), each base shape once. He traces each 3 times beside its memory picture; the hand shows the start dot in his first 3 games; the General says "Start at the dot. Follow the road." and "You traced them all!" (English only, through KKSay). Saves `K.S.traces` (day, letters); never writes the record. Decided: the Library shelf keeps its Trace button (looking up one letter he picks is a reference; the game is chosen by his record): ONE-LADDER row.
  - 19:51 DONE the other Garden games read the one record too: **Which picture?** (`pegRound`) asks his slipping / not-yet letters and nekudos first, then his mix-ups (now also `S.sys.mix`, the ones the grown-up tapped in lessons; before, only the old record's TWIN codes), then the rest; **Build the word** (`buildWords`) puts up to 4 words with a slipping letter, nekudah or rule first (the rest by turns, as before). No new Hebrew: every word still comes from ITEMS' checked lists. `window.__kriah` now also gives `buildWords, pegRound, traceList` (for tests). Checks: play-pegnek (a slipping letter comes first, both sizes), play-gardentrace (Build and Which picture? lead with his slipping letter).
  - 19:57 DONE Catch the letter: when he has no mix-up yet, a slipping / not-yet letter and its look-alike come first (before: the first letter met with a taught look-alike). play-gardentrace checks it (Kaf boy slipping ד: ד / ר; Sin boy slipping ג: ג / נ); play-catch passes. `window.__kriah.catchPair` for tests.
  - 19:59 REVIEW of CHECK 875405e (brain.js made words replaced; BANK פִּל): the 7 new words read right (גִסֶ gee-seh, סֶטְזֵם set-zaym, כַּשְׁצֵם kash-tzaym, דֵילַס day-las, כִּטֹּשׁ kit-tosh, כִּדוּחַ kee-doo-ach, דֵבוּחַ day-voo-ach; פִּל pil), clean. FOUND+FIXED (brain.js, CHECK's file, smallest change): 23 of brain.js's 156 made-up words began with a plain ג or ד (the printed page always dots them: גִּסֶ, דָּק, דֹּץ, דָּס, גְּלִק, גֹּכֶדַב, גֻּגֻתָך, גַּנְזֻג, דָּוִב, גִּיתִד, דִּישֹׁץ, דֵּילַס, גִּיזֵס, דֹּמָא, דֻּרָא, גֻּפֶה, גַּזָּם, גַּסֻּת, גִּנִּך, דַּסִיעַ, דֵּבוּחַ, גִּטוּחַ, גֹּזוֹחַ; sounds unchanged); they still reach a boy with an old record through the one-minute race. check-reader2 now checks a brain.js made word starts with its dot (fails 23 on the old file). **FOR CHECK:** 8 of brain.js's old `two` items (two beats) end open on a short sound: רִתִ לֻמֻ מַסֶ שֵׁפַ כָּמֻ גִּסֶ בֶּשֶׁ כֵּצִ. The course's rule "a made-up word ends open only on a long sound" was never run over brain.js; decide if two-beat drills count as words (if yes: end them on Kometz, Tzeirei or Cholam).
  - 20:05 REVIEW of HEART a64a51c (his shelf in the Treasury): right (only earned WORDS, 5 places, a tap takes one down, play-heart passes, 390 looked at: זָהָב zaw-hawv right). FIXED (app.js, HEART's hook, one line): the tap compared a stale stored shelf with the filtered one, so a word no longer earned could make 'Your shelf is full' come out wrongly.
  - 20:05 REVIEW of VOICE 48ca2ff + e6a28dc (the ear): right; Trace it's lines go through `speak`, so the ear says them again. (Times in these notes are commit times, UTC.)
  - 20:06 REVIEW of 655d254 (locked Garden plaques): right; Trace it locks with the others (`gardenLocked().trace`).
  - 21:12 check-in: read REVIEW's fixes to my work: 04187ee (Catch: a slipping letter's look-alike only if taught; right, the decided rule) and 91503aa (my shelf one-liner had put save(true) inside a comment; right, thanks); 6242f7f (the ear keeps each game's direction): right. play-gardentrace and play-pegnek pass on the head.
  - NEXT: every Garden game now reads the one record. REVIEW; ideas waiting: hear-it-tap-it waits on the rebbe's recordings.
  - Check: `node kriah-site/tests/play-gardentrace.js [pictures]` (new; GitHub plays every play-*.js): 3 boys x 2 sizes, slipping letter first, only taught letters, picture, dots, one gold, never counts, spoken, 0 errors.
- **REVIEW 18:28 UTC (session_018i8rBvXQB7rJU9mV1ugLos) FOR PRACTICE / SPINE / PROOF (two fixed, one note):** (1) FIXED (app.js, smallest change after the shuffle): Build the word showed its pieces already in the word's order, right to left, half the time with 2 pieces and 1 time in 6 with 3 (יָוָ, וָיָ, שָׁם, אַתָּה, חַלָּה ... seen): he copies, not reads. Now the row is turned until the real pieces are out of order; play-garden checks it (fails without the fix at 3 boys, passes with it: 120 ok, both sizes). (2) FIXED (site.css): a boy's game or lesson run (`body.inrun`) hid nothing of the site header: "Kriyah Kingdom ... Saved on this device only", and in the cloud the parent's name and **Sign out**, which a boy could tap. Now hidden like the palace (R3); the grown-up page keeps it. (3) FOR PROOF: play-garden crashed once in the Listening game ("element is not visible" clicking `.qadult .qok`, line ~66), then passed on a re-run: a timing flake worth a `{force:true}` or a wait. DONE 18:57 by REVIEW: the test taps it only when it is visible (148 ok). VOICE's showing hand in Build the word: read and looked at both sizes: it starts on the RIGHT slot and points at the right first piece (גָּיָד: גָּ); right.
- **(FIXED by PROOF 06:25, see PROOF) FOR PRACTICE (from PROOF, 2026-12-17 05:40): G1-G4 in the PROOF section** (Build the word and Catch show letters and nekudos not yet taught; 31 Build words not in printed-page form; Which picture? never opens for a course boy). Check: `node kriah-site/tests/play-garden.js`.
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

REVIEW for CHUMASH (session_0131oV4TaditbXGoJGTqMutM, 2026-12-17): a second eye (not the writer) read brain.js CWORD and
PASUK (Bereishis 1:1-10, 1:13) word by word against the text and spelled every word back by machine: every letter, nekudah,
dagesh, Shin/Sin dot and maqaf right; pausal שָׁמָיִם / לָמָיִם right. One style point, not an error: the doubling dot is written
doubled in the course items (ab-baw, tap-poo-ach) but not in the pesukim (ha-maw-yim, mi-ta-chas, ya-meem, yi-kaw-voo); the
grown-up's sound should follow one way once the Chumash land joins the course (rebbe: which). Also for the rebbe: Sheva after a
Kometz in הָיְתָה, לָיְלָה is written "haw-y'saw", "law-y'law" (Sheva Na); many read "hay-saw", "lai-law".
REVIEW for CHECK (claude/kriyah-check-rule390, brain.js sheva2): true and shorter; but its list of short sounds "(Pasach, Segol,
Chirik)" leaves out Kubutz, and שֻׁלְחָן "shool-chawn" (in the course) has a quiet Sheva after Kubutz: "(Pasach, Segol, Chirik,
Kubutz)". claude/kriyah-check-quietbeat (Fix it now for a quiet letter): right.
REVIEW for LIB (claude/kriyah-lib-steps, 4 new books, 32 lines): every letter, nekudah, dagesh and sound read right.

## Checks
```
node kriah-site/tests/play-local.js [pictures folder]
node kriah-site/tests/play-lessonfix.js   # memory pictures in the lesson fix-it; the Veis/Chaf look-alike card first
node kriah-site/tests/play-trace.js  # a finger along the road traces the letter; off the road does nothing
node kriah-site/tests/play-garden.js # the Warm-up Garden never counts and shows only what was taught (PROOF)
cd kriah-site && npx firebase emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/rules.test.js"
(the same for tests/storage.test.js and tests/play-cloud.js; needs firebase-tools, @firebase/rules-unit-testing and Java)
```

## 2026-12-15 (late): the front door plan
- PR 1487 merged and is live (checked on kriyah-kingdom.web.app: poster pegs, lesson.js, trace.js, config bucket).
- HoS asked for a very ambitious plan for the front door, built on the 2.0 Royal Road (branch `claude/sweet-euler-2m2yex`, `v2/app/royal/road.js`: the walk up the avenue, the gold-coin key, doors that are buttons, grown-up wings, the room ring).
- Written: `kriah-site/FRONT-DOOR-PLAN.md` (a proposal; BLUEPRINT unchanged). Also a page for the HoS: https://claude.ai/artifact/XoeWTYwvwBuwvdMjAdCPhP
- HoS answered (2026-12-16): the guide is the General (courageous, cool); a new boy, Yanky; parents may share "Then and now"; picture order KRIAH-GATE-1 (30 pictures, `orders/KRIAH-GATE-1.md`) sent, Gmail thread 1a27c6eb9fc2c32c. Pictures 1-2 (General and Yanky reference sheets) set the look for the rest.
- Next step: build step 1 of the plan (the 2D gate and courtyard: shields for brothers, 4 picture coins, "Who is reading with you?", courtyard with one gold door) with art we have; swap in KRIAH-GATE-1 pictures as they arrive (check each against its prompt and the picture rules, art/ + catalog rows).
- Still waiting: KRIAH-NEK-1 pictures (inbox thread 1a27ba18b7bd40ef).

## 2026-12-16: KRIAH-GATE-1 pictures in, front door step 1 built
- All 30 pictures arrived (Gmail thread 1a27c6eb9fc2c32c) and were checked against the order. They are in `art/` as `kk-*` with catalog rows, plus two cut-outs made in code: `kk-general-cut` (6 General poses) and `kk-yanky-cut` (8-frame walk).
- Notes from the check: `kk-courtyard` had faint carved marks on the arch band (softened in the app copy only; original unchanged). `kk-yanky-poses` pose (f) has a crown with no kippah: do not use it until a redo comes (HoS told). `kk-treasury` shows necklaces/earrings on stands (no people). `kk-siddur-*`: a rebbe may look it over.
- Built (`public/gate.js`, `site.css`, `app.js`): opening a reader goes to the Royal Gate (4 letter coins he knows light 4 jewels, the gate opens, Yanky walks in), then "Who is reading with you today?", then the courtyard (gold door = today's reading or the checkup; Warm-up Garden, Library, Treasury, Map Room; "For grown-ups" opens the old home page). Once a day per reader (`K.S.withToday`). Boy-facing "home" exits now go to the courtyard.
- Tests: `tests/kk.js` passes the gate; play-local, play-pegs, play-trace pass; play-cloud on the emulator.
- Next: kingdom map (step 2) with `kk-kingdom-map` and the castle pictures; the castle opening ceremony (step 3) on a new rank; shields for brothers on the readers list (`kk-shields`, 12 in a 6x2 sheet).

## 2026-12-16 (later): HoS "not immersive enough" -> audit and second pass
- HoS on the preview: sounds awkward, not sharp, not immersive, "over the top incredible, immersive, floating, smooth". Not live; nothing opened as a PR.
- Wrote `FRONT-DOOR-AUDIT.md` (12 points against the best children's game openings). Built the pass: `kksound.js` (one score in D major made in code: coin bells rising, gate boom + swell + harp sweep, fountain/birds/soft chord under it); `gate.js` rebuilt (living camera with drift, pointer depth and fly-ins; light rays; golden motes and spark bursts on a canvas; General breathes, melts between poses, words on a parchment scroll word by word; coins turn with a glint and fly in an arc with a trail; jewels ignite right to left like Hebrew; light flood then camera flies through the gate; courtyard plaques hang on the doors; every move to another place flies to it through light).
- Taps act on touch-down (a floating coin lost normal clicks).
- Next after the HoS's audit notes: his list first; then recorded voice for the General, a real music theme, layered art (order KRIAH-GATE-2) for true depth.

## 2026-12-16 pass 3 (audit 2)
- Done: per-pose art (18 new kk-gen-*/kk-yanky-* files, cataloged), Yanky as companion, fountains/birds/ripples, coin lean and arc, frame-rate-independent easing, walk-position fix. Audit 2 in FRONT-DOOR-AUDIT.md. Order KRIAH-GATE-2 (orders/KRIAH-GATE-2.md) sent, Gmail thread 1a27d015973e6548.
- Checks: art check ok; play-local ok (92). Looked at 1366x768 and 390x844.
- Next: when KRIAH-GATE-2 arrives, check each against the order, add to art/, build the layered gate (3D door leaves, fly-down, talking General). Not live; HoS has not said to open a PR.

## 2026-12-16 sign-up and the microphone (SIGN-IN-PLAN.md; HoS: "Start building all this now")
- Done, not live:
  - Welcome gate for signed-out visitors: one big "Sign in", one small "New here? Bring a reader".
  - Sign-up, four screens: who (Parent, Rebbe or teacher, Tutor, Someone in the family, Someone else), account (cloud only), his first name and grade (rebbe: many names and a class, or a class only; tutor: a parent's code), and the microphone check with the agreement. Then the gate.
  - Signed in: his shield on the gate ("Who is reading today?"). The HoS dropped the pass number.
  - The gate: his voice lights each coin; "I can't hear you" after 7 s, a tap fallback after 14 s; tap still works when there is no microphone.
  - Practice on a signed-in copy needs the microphone. A glowing mic replaces the red dot; practice stops if the mic goes off.
  - Start at Alef: the checkup no longer places him. A step counts only for items read right twice (brain.js sure()). Boys placed before keep it.
  - Voice Library counter (stats/library, rules + 8 rule checks): the panel on the grown-ups' readers page and a line in the Library room.
- Checks: play-local 96 ok; play-cloud ok on the emulator (sign-up, mic, agreement, counter); rules 72 ok; play-pegs and play-trace ok. Tests use Chromium's fake microphone.
- Open: HOS QUESTION about a lawyer reading the agreement. Next: the KRIAH-GATE-2 pictures when they arrive.

## 2026-12-16 KRIAH-GATE-2 pictures in: the front door in layers
- All 31 pictures checked against the order and in `art/` (originals and app copies, catalog rows filled, `kk2-*`). Their backgrounds were already clear. Edges cleaned and trimmed in code (`scratchpad g2proc.py`: union frame per character, so the poses never jump). Kept for later: `kk2-sparkles` (canvas sparkles are smoother). `kk-gate-open` is no longer used; the open gate is now real doors.
- Built (gate.js `LAYERS`, site.css "KRIAH-GATE-2" block):
  - Gate in 8 layers (sky, far hills, the doorway, a strip of the old gate picture as ground, wall, road, two flower banks). Each moves and zooms by its own depth.
  - The doorway: the sunlit courtyard beyond and two wooden leaves that swing open in 3D, with light pouring through.
  - Courtyard in 4 layers (sky, back, fountain, flower urns); the door buttons are unchanged.
  - The arrival: once a visit (sessionStorage `kk:arrived`), a 2-second fly-down over the kingdom to the gate, then a bright flash into the gate.
  - Real gold coins (with an edge while they spin) and real jewels (ruby, sapphire, emerald, topaz) in the gate's settings.
  - The parchment scroll for the General's words; gold and blue plaques for the buttons.
  - The General's new poses. Pose 1 talks: his mouth opens and shuts while the words appear.
  - Yanky's new poses: wave instead of salute, and the crown with his kippah when the gate's last jewel lights.
- Fixed on the way: on a phone with no microphone, the three-line help covered the coins; the coins now sit above it.
- Checks: play-local 96 ok, play-cloud 29 ok (emulator), play-pegs and play-trace ok, art check ok (4,455 files). Looked at 1366x768 and 390x844: the arrival, the gate, a coin flying, the jewels, the doors swinging, who, the courtyard, the welcome.

## 2026-12-16 night: HoS "work straight ... make the curriculum incredible" (THE CURRENT JOB)
HoS, in his words (short): the graphics are better but the words run over the pictures; everything should float like the
Royal Road rooms, and a boy should fly through; fewer labels; past the gate it is "back to buttons again". Reading four
letters to open the gate "is random ... just put in your code is easier; there's reading once the thing starts". The
flying a little slower. "The boy should be walking forward like he is in the Royal Road ... choosing to walk into the door
that he does his learning in", not watching Yanky from behind. The General with the long scroll is awkward: it cuts
into the page and the water. MOST IMPORTANT: "the actual Kriya part is not anywhere close ... you just took the Aleph
phase chart ... it doesn't link ... it's not a Kriya program yet. It's a great foundation." Work straight through the
night and after every reset: "make the curriculum incredible ... so deep, so amazing, so ambitious".
Decided (HoS): consent is one plain line at sign-up ("by signing up you agree that recordings, never with a name, may be
used to help other children learn"); no checkbox, no parent-only rule, always recording. No lawyer.

Work order (each step committed and pushed when it works; the preview updated at the end of each):
1. Consent: one line at sign-up instead of the checkbox. [done]
2. THE COURSE (course.js + COURSE-PLAN.md): a real Ashkenazi Kriyah program in lessons, one new sound at a time, each
   lesson: review, meet the new sound with its memory picture and story, I do / we do / you do, read real words made
   only of what he has learned (computed from the word's letters and nekudos), a game, a check; spaced review; units
   end in real siddur words and phrases. The grown-up listens and taps (blueprint). [done: course.js, 65 lessons, 9 lands; COURSE-PLAN.md]
3. The lesson in the world: each lesson is a quest he walks into (rooms, floating cards, the guide beside him). [done: quest.js + gate.js land(); the golden door = today's lesson; test tests/play-course.js]
4. The front door: the gate opens with his name (no four letters); first-person walk in (camera walks, gentle step
   bob); the courtyard doors themselves are the buttons, floating, few labels; slower flying; the General speaks in a
   small floating bubble that never covers the picture's important parts. [done in code: gate .kkname, R.walk(), doors-as-buttons, bubble; look at it next]
5. Look at every screen (1366 and 390), tests, push, preview, short note to the HoS. [done 2026-12-16 morning: looked at gate,
   walk-in, courtyard, a whole lesson at 1366 and 390; play-local, play-course, play-pegs, play-trace, play-cloud (29) pass;
   preview version 1797404564-06cc; later lands (Sheva, siddur lines) looked at, siddur "watch me" fixed]
6. The grown-ups' report shows the course (land, lesson, lessons done, sounds he slipped on lately). [done]
7. Builder prompt (docs/kriah/PROMPT.md) adopted; this is the FRONT seat. Hebrew check of the course done (sounds, doubling
   dot, narrowed rules, true letter-shape lines, no rude made-up words; siddur lessons word by word, 5-item check). [done]
8. Ranks follow the course (RANK_LAND in app.js: a rank per land finished), the Study Hall's road shows the lands, and the
   courtyard celebrates a new rank (General cheers, Yanky crowned, fireworks). Test: play-course. [done]
9. Shields for brothers: each boy's shield on the readers' gate shows his rank and land; the family list shows his lesson. [done]
10. After a checkup, if he already reads whole lands solidly (brain steps, LAND_NEEDS in app.js), the reward screen offers
    the grown-up "Start him at <land>" (never automatic). "Solid" = the step is done, or he read at least 4 (and 60%) of its
    items and each was right the last time, because a boy takes the checkup only once. Test: play-local (Dovid). [done]
11. Looked at the rank ceremony and shields at 390 (fine). Fixed: at the end of a land the lesson stopped (quest.js called
    KriahGate.still, which was not exported), so the castle never opened and the gold button never came. Now the open castle
    fades in inside the picture. play-course's phone pass plays the Fortress gate (end of a land) to test it. [done]
12. Library shelf fills from the course (S.course.met, written by quest.js meet()); the Treasury opens with "Castles won"
    and the words he read right twice in a row, and a letter or nekudah whose course lesson he passed shines. Tests: play-course. [done]
13. The grown-up's gap map names the course lesson that teaches each gap ("In the course: Meet Beis (The Letter Fortress)").
    play-local passes in full after items 11-13 (incl. the new checks). [done]
14. play-cloud passes (29). Course answers reach the gap finder: a lesson item that is also in the checkup's bank (same
    letters and nekudos) is recorded with mode 'course' (app.js startCourse record()). Test: play-course. [done]
15. A slip in a lesson asks the grown-up "What did he say?" with the look-alikes (Pasach for Kometz, Beis for Kaf ...) and
   "Something else"; the choice is saved with TWIN/NTWIN codes, as in the checkup, so the gap finder sees the mix-up.
   play-course checks it (390: NTWIN:kometz|pasach).
16. The Hall of Light's gold seals are the course's 10 rule lessons (A letter at the end ... Kometz Katan), lit when he
   has passed them (was: old steps). Looked at 390.
17. The rooms a boy opens all speak the course now (old step names stay only on grown-up screens: summary, family
   report bars, voice counter). The text report a parent sends says "In the course: <lesson> (<land>), lesson N of 65".
   play-local passes (0 FAIL); preview republished (1797433947-b932).
18. Rule lessons: the boy's card and the General show a 2-4 word hint (RULES[..].hint, e.g. "Short Kometz says o");
   the full rule with its example goes to the grown-up bar ("Tell him: ..."). Looked at lesson 57 at 390.
19. Fixes from looking at lessons 45, 51, 54, 57 at 390: the nekudah memory pictures (abp-nek-*) were never copied
   (tools/site-art.js only matched names followed by ".webp"; it now also matches pegs.js's "pic" names); a one-beat word
   (לֹא) no longer shows a "lo -> lo" join. Readings checked: שֹׁ sho, לֹא lo, מִצְוָה mitz-vaw, חָכְמָה choch-maw.
20. Look-alike cards: the boy sees the two letters with one name under each (Samech / Mem at the end); the how-to-tell
   line goes to the grown-up bar and the General says it. Looked at lessons 22 and 33 at 390 (חָכָם chaw-chawm right).
21. Looked at Siddur Palace lesson 61 at 1366: readings right; the dagesh in טֹּבוּ is a question for the rebbe (COURSE-PLAN.md).
22. (FRONT, session_01JPKZXGTLLr4nivcXdvp6bB) Looked at lessons 0-20 at 1366, every card (no text spilling out, no console errors). Fixed:
   a new nekudah is met under Mem (its picture's letter), not under Alef, which he meets only in lesson 16 (also on the look-alike card);
   made-up words never put a dotted בּ כּ פּ תּ right after a nekudah (38 items, e.g. שָׁבָּ "shaw-baw": in real Hebrew that dot doubles);
   real words with Pasach for lesson 15 (נַהַר na-har, דַּל dal, בַּר bar) and with Alef for lesson 16 (אָמַר aw-mar, אַל al), which had none;
   the General says a one-beat Watch me word (he kept the last word's line); Alef/Ayin Watch me says "Quiet letter! Just: aw!";
   a quick tap left the old card standing behind the new one (quest.js step: every showing card now leaves).
23. Treasury (1366 and 390): word shelf = real words he read right twice, each with its meaning, wider tiles (long words touched the
   edges; made-up beats were shown as treasure); boy wording "Every letter you learn is a crown jewel"; no "jewel"/"not yet" labels.
   play-course and play-local pass; preview 1797443817-7c45.
24. Looked at lessons 0-20 at 390 (one picture per kind of card, a spill/overlap check on every card): fine. Fixed: the rule
   card "A letter at the end" showed שָׁם and said מָם (final Mem comes a lesson later), now מָשָׁל; every rule example
   checked against what he knows; the course said Tof/Sof while the memory pictures and brain.js say Tuf/Suf (now Tuf/Suf).
   play-course passes; preview 1797444471-ca1d.
25. Looked at lessons 21-64 at 1366 (one picture per kind of card, spill/overlap check on every card, 0 errors, 0 missing files).
   Fixed: the Sheva lesson (50) said "Sheva says '" and "Shh!" (the quiet Sheva of lesson 51); now "a quick sound", "Quick!",
   and the rule with שְׁמַע. סֻכָּה with Kubutz as in a chumash (was the modern סוּכָּה). COURSE-PLAN's Mah Tovu question now says
   what the course prints (טֹּבוּ, "mah to-voo"). Checked as text: every real word of lessons 21-63 and its sound.
   Kept (common cheder practice): made-up beats may start with an undotted ב כ פ ת (בָ "vaw").
   Test note: never check out another branch in this folder while a look run is going (the board branch has no art, so
   pictures 404); the board is edited in a separate worktree (git worktree add ../kboard FETCH_HEAD).
   play-course passes; preview 1797446862-4f09.
26. Palace rooms (1366 and 390, at lesson 58 and 64): Trophy Hall now shows his course records (castles won, lessons won,
   words he can read, best days in a row) and hides zero records; every room line and door label speaks to the boy
   ("your", "you"). play-local passes; preview 1797447608-b1fc.
## 2026-12-16 HoS: "What happened to making it more immersive ... other people walking in and walking around ... much more like the Royal Road" (THE CURRENT JOB)
Honest answer given: the front door was built as flat layered pictures, not a 3D world; nobody walks in it; step 4 was marked
done too early. Now: a real 3D walk like the 2.0 Royal Road (v2/app/royal/road.js on claude/sweet-euler-2m2yex), in
`public/world.js` (three.js from web/vendor/three, copied to public/lib/):
  W1. The road: he walks (first person, eye height, gentle step bob) up a marble avenue to the Royal Gate; lawns, cypresses,
      balustrades, lamps, the skyline (Royal Road art from the shared library, copied with its catalog rows).
  W2. People: boys and men walking up the road and into the gate, some standing and talking, guards at the gate
      (Royal Road walkers now; order KRIAH-WALK-1 for front and side views and more people).
  W3. The gate opens with his name; the leaves swing in 3D; he walks through into the courtyard.
  W4. The courtyard in 3D: the five doors are the buttons (gold = today's lesson); boys walk in and out of the doors;
      the General and Yanky stand in the world. Tap a door: he walks to it, it opens, through the light into the lesson.
  W5. Fallback: no WebGL or reduced motion -> the old 2D gate (gate.js stays). Tests: kk.js passGate still passes.
Done 2026-12-16 (W1-W5): world.js built and wired (gate.js gate3/court3; old picture scenes kept for reduced motion, no 3D, ?flat;
?debug exposes window.__kkw). Road with cypresses and flowerbeds, the gate in 3D (leaves swing, his 4 jewels light in the arch
settings), the courtyard (palace front, fountain with water, hedges, columns), boys and men walking up the road, waiting at the gate,
walking in with him, crossing the courtyard to the doors. Doors are real buttons laid over the painted doors (.kkdoors3). Phone view
uses a fixed 76 degree view. Lessons 21-64 at 390 looked at: fine. play-local 101 ok, play-course ok; preview 1797450003-a22d.
Order KRIAH-WALK-1 (orders/KRIAH-WALK-1.md) sent, Gmail thread 1a2805f3fadbe95a: 5 people x front/back/side/talk + 2 gate guards.
Gotcha: a texture cloned before its picture loads must be dispose()d before needsUpdate, or WebGL refuses the bigger picture.
DONE 2026-12-16 (FRONT seat):
- W6 footsteps (kksound step). W7 the lesson rooms are 3D too (HoS: "Make the lesson rooms 3D also"): world.js createLand,
  gate.js land3 (falls back to the 2D picture room on reduced motion / no WebGL / ?flat); quest.js walks him one stretch per step.
- PICTURES BROUGHT IN (Drive "Tashbar Art Inbox", issue #1489): all 22 of KRIAH-WALK-1, checked against the order:
  kk-walk-{a,b,c,d,e}-{front,back,side,talk} (a Shmuli, b Dovi, c father, d rebbe with sefer, e Yitzy) and kk-guard-left/right.
  Originals in art/originals; walk sheets split into -1/-2 webp halves in art/pics; catalog rows. tools/site-art.js copies them.
- They are in the walk: boys and fathers walk up with him, come toward him, cross the courtyard (side view, turned to the way
  they walk), friends talk by the fountain, the rebbe walks with his sefer; the lesson-room paths have them too (world.js CAST).
- Guards: only frame 3 of each guard sheet shows a kippah, so they stand still on frame 3 (catalog row says so). HOS QUESTION sent:
  may frames 1, 2, 4 be used, or re-send with a kippah in every frame?
Checks: walk.js 1366 + 390 and look3.js L60: 0 errors, 0 missing files, looked at; play-local passes.
HoS 2026-12-16: "the academics need a focus. The academics is the main point here." and "Why not send as many pictures as you want?"
- Guards re-send asked (kippah in all 4 frames), thread 1a2805f3fadbe95a. Until it comes they stand on frame 3.
- Order KRIAH-WORDS-1 sent (orders/KRIAH-WORDS-1.md, thread 1a280c9761c67a9d): 62 pictures, one per picturable real word.
- Real words show their picture AFTER he reads the word (quest.js read(): on Right, the picture rises in the card and the
  General says the meaning, then the coin flies); the Treasury's "Words you can read" tiles show it small. Map: course.js WPIC
  (meaning -> kk-word-<name>), wordPic(); site-art.js copies kk-word-*. Until the pictures exist nothing changes on screen.
COURSE ORDER CHANGED 2026-12-17 (HoS: "Why doesn't it start with Aleph Beis the first level ... I don't get the curriculum"; he chose
"Aleph-Beis, reading at once" and "Move to the Warm-up Garden"): course.js SEQ is now the Alef-Beis in order, each letter with Kometz
from the day he meets it (lands: Letter Fortress א-ט, Fortress Bridge י-ס, Golden Gate ע-ת, then the nekudos). 62 lessons; every lesson
still has 6+ items and 4+ check items made only of what he met. Lesson ids are lasting names now (n:..., check:<land>, ph:N);
carry() moves a boy saved in the old order (c00..c63) over: every letter/nekudah he passed counts, gates are taken again.
The listening lessons are EARS (Warm-up Garden "Listening game", app.js startCourse(ear), never moves him on the road).
Tests updated: play-course (first lesson = Alef, Beis, Kometz; Fortress gate = 10; Gatekeeper at 35), play-local (golden door).
FIXED 2026-12-17 (HoS: "Why is the kk so glitches and spasm and freezing"), measured with scratchpad perf.js / door.js:
- One WebGL renderer and one picture cache for the whole visit (world.js shared(), TEXC): before, every lesson door made a new
  renderer and re-decoded + re-uploaded ~20 big pictures (door to lesson 5.3 s -> 3.4 s, 2.3 s of it is the walk to the door).
  stop() frees only that screen's things (cleanup()); a land's own painting (tex with onload) is never cached.
- Walkers pick their frame by texture coordinates (frameUV), no texture clones: before, each new walker re-sent a whole
  2048 px sheet to the graphics card (a hitch every 2-3 s); now 0 uploads while walking.
- No flicker: front/side/back change only past a clear angle (hysteresis); at a turn in his path a walker keeps his walking
  pose and direction (no one-frame standing flash). Sheet changes in the courtyard 16-19 -> 4 per 6 s.
- pace(): a machine that cannot keep 38 fps draws fewer pixels (pixel ratio steps .2 down to .6, climbs back when fast);
  start pixel ratio 1.25 (was 1.5). gate.js land3 puts the shared canvas in the room (L.canvas).
NEXT (FRONT seat), academics first: when KRIAH-WORDS-1 arrives, bring it in (check, art/, catalog) and look at lessons with
real words; the grown-ups' report and the Map Room follow the course (which land, which lesson, what he slips on). The world
(crowd sound, Warm-up Garden in 3D) comes after the reading work.

## AUDIT 2026-12-17 (HoS: "check for all such mistakes or other mistakes")
Fixed (FRONT branch, preview updated):
- Made-up beats no longer pair the same beat twice (אָאָ, בָּבָּ) or אָ with עָ (they sound alike).
- Letter lessons now also read the letter's name, and a look-alike letter beside the new one (LOOK map in `course.js`: בּ/כּ, ד/ר, ה/ח, ו/ז, ג/נ, ט/מ, ס/ם, ע/צ, ך/ן ...), so the first lessons are no longer the same 3 beats over and over.
- The check now prefers items he did not just read in the you-do.
- The "start him further along" offer after a checkup follows the new order: the letter lands need every letter right, the nekudos lands every nekudah (`LAND_NEEDS` in `app.js`); it used to point at the old order.
- The Hall of Light lists only lessons that teach a rule (it used to take a fixed slice of the old order).
- Warm-up Garden guide line says what the garden is ("Warm up your eyes and ears!").
Not fixed here (they are THE ONE SYSTEM build, `docs/kriah/PROMPT.md` on `claude/kriyah-board`, seats SPINE / ITEMS / PROOF):
- Two systems side by side (old checkup, gap finder, Today's practice, race, step ranks vs. the course); gaps do not drive the next lesson.
- Placement is coarse: only "skip the letters" or "skip the nekudos".
- Made-up words still come from a random maker, and can start with a soft ב כ פ ת or undotted ג ד (rebbe question).
- Lesson 1 is still thin (אָ בָּ בָּאָ and names).
Waiting: KRIAH-WORDS-1 pictures (word pictures 404 until then, the card simply has no picture), the guard re-send, the HoS look at the preview, the rebbe items (letter order, bare ך, Mah Tovu dagesh, soft BGDKPT at the start of a made-up word).
NEXT (FRONT): bring in KRIAH-WORDS-1 when it arrives; hand `course.js` and `quest.js` to SPINE when a session takes it.

## LIB seat (the library room's little books), session_0131oV4UYCemUyTZ3KhyjLdw, branch `claude/kriyah-lib-books`
- **REVIEW 19:26 UTC (session_018i8rBwuFbhmkBkJr9W7gHB, second eye, not a writer):** read letter by letter, nekudah by nekudah, sound by sound: Shema (Devarim 6:5-9, against the printed text), Shabbos table, Brachos on food, In the morning (Modeh Ani, Al netilas yadayim, Shema, Baruch shem), Good words, Many things, Good friends, In the sukkah, A happy boy, First words, Kometz words: all right; no finding (לְבָבְךָ stays the rebbe's question). Also read brain.js's grown-up rule lines against real words (מִצְוֹת, צָהֳרַיִם, מִשְׁכָּן, תֹהוּ, וַתֹּאמֶר, שֻׁלְחָן): true. Checks on head 19:25: check-items, check-voice, check-onedoor, check-library, spine, heart pass.
- **REVIEW 19:07 UTC (session_018i8rBvXQB7rJU9mV1ugLos) FOR LIB / SPINE (fixed, smallest change in app.js):** the Library's letter shelf ("Every letter and nekudah you have met. Tap one ...") filled only from the lesson 'meet' cards he saw (`S.course.met`) or the old practice history. A boy placed by the checkup at lesson 20 or 50 never saw those cards: empty shelf, under a line telling him to tap one. Now it also holds everything the course taught before his lesson (`KriahCourse.knownBefore(at)`), and the line shows only when there is something to tap. play-library checks a placed boy with no old history (0 before, 40 after; 27 ok). Looked at 390: Alef, Beis, Veis, Gimmel ... with their pictures.
- **(FIXED by PROOF 06:55, see PROOF) FOR LIB (from PROOF, 2026-12-17 05:40): L1 in the PROOF section** (a boy placed at lesson 56 finds all 15 books shut: the shelf reads the old record). Check: `node kriah-site/tests/play-garden.js` (the library line).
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

**REVIEW for LIB (session_0131oV4TaditbXGoJGTqMutM, 2026-12-17):** a second eye read all 15 books (117 lines) letter by letter:
every letter, nekudah, dagesh and siddur text right. One sound fixed on claude/kriyah-system: Shema וּבְשָׁכְבְּךָ is a Kometz
Katan, "oo-v'shoch-b'chaw" (was "shawch"); it is now in KATAN_WORDS so check-library holds it. **The same line is live on
main and in #1508: carry this one-line fix there.** For the rebbe: this Kometz Katan. Style only: the doubling dot is written
doubled in some lines (kid-doosh, rab-baw, maz-zawl) and not in others (ha-mo-tzee, a-taw, ha-ya-yin, v'tzi-vaw-noo).

## ITEMS (THE ONE SYSTEM, PROMPT B6 + B9), session_0131oV4VVe8mHX7xhunZMMTo, 2026-12-17
- **REVIEW 19:27 UTC (session_018i8rBwuFbhmkBkJr9W7gHB) FOR ITEMS (fixed, small change in your files):** `ITEMS-SPELLED.md`, the rebbe's list, did not have the Chumash Hall (lessons 63-67: 240 rows): it was never regenerated after the Hall landed. Regenerated (2,442 items); every new row read word by word against Bereishis 1:1-10 and 1:13 (pausal הַמָּיִם / לָמָיִם / שָׁמָיִם, יִקָּווּ, וַיַּבְדֵּל ...): right. `tools/spell-items.js --check` now fails when the list is out of date, and `tests/check-items.js` runs it, so the list can never fall behind again: **after any list change, run `node kriah-site/tools/spell-items.js` and commit ITEMS-SPELLED.md.**
Done (branch `claude/kriyah-system`):
- `public/course-items.js` (window.KriahItems; `LESSONS` = `ITEMS`, the name SPINE's `system.js` reads): a fixed list for
  every one of the 62 lessons: wedo, youdo (8+), check (6+, none from his you-do), check2 (a second set of 6+, none from the
  first check, for when the lesson comes back). Siddur lessons: 4+ (the lines and their parts). 1,404 items in all.
- Item kinds: beat, made (made-up word), real (real word + meaning), row (beats or words in a row, read one by one, like a
  cheder chart), name (say the letter's name), pick ("Which one is Beis?": `ask`, `answer`, the look-alike beside it; a
  look-alike not yet taught appears ONLY here, as the one he must not pick), part / line (siddur).
- Printed-page rules everywhere: בּ כּ פּ תּ and גּ דּ with their dot at the start; no soft ב כ פ ת at the start; no dotted
  letter after a nekudah before the doubling-dot lesson; end letters only at the end; no bare ך (rebbe question); Kubutz
  only in a closed beat; no two beats side by side that sound alike (אָעָ, vaw-vawz); no Sheva under א ה ע ח at the start;
  made-up words never spell a holy name, another religion, or anything unpleasant, and never sound rude (English, Hebrew,
  Yiddish: lists in `tools/item-check.js`).
- Lessons 1-3 (Alef-Beis-Kometz, Veis, Gimmel), the final Chaf and the Kometz Katan are written by hand; the rest were
  proposed by `tools/draft-course-items.js` and then read item by item (fixes: a few unpleasant or confusing items out,
  `נַהַר` -> `נָהָר`, `פִּי` left out (sounds like an English word), 40 more checked real words).
- `tools/item-check.js`: an independent reader (spell back letter by letter, and the Ashkenazi sound). It agrees with all
  140 course WORDS and the siddur lines.
- `tests/check-items.js` (in `tests/run.js`): every lesson has its lists; every item uses only what was taught by then
  (doubling dot and Kometz Katan included); printed-page rules; the written sound = the worked-out sound; clean; every new
  thing of the lesson is read in his you-do and in both checks.
- `ITEMS-SPELLED.md` (from `node kriah-site/tools/spell-items.js`): every item spelled back, for the rebbe.
Change items BY HAND in `public/course-items.js`, then run `node kriah-site/tests/check-items.js` and
`node kriah-site/tools/spell-items.js`. Never re-run the draft maker (it would throw away the hand checks).
Found for SPINE / CHECK (course.js, not mine to change):
- `need()`/`can()` do not know the doubling dot or the Kometz Katan, so `can('אַבָּא', K)` is true before lesson 55
  (`dagesh`) and `חָכְמָה` reads as plain Kometz + Sheva before `katan` unless it is in KATAN. course-items.js gates both
  (test: `readable()` in tests/check-items.js); `poolFor()` in system.js should too (or use `skillsOf` for them).
- WORDS `נַהַר` "na-har" is not a word: a river is `נָהָר` "naw-hawr". WORDS `פִּי` "pee" (my mouth): children laugh.
- NAME says Tuf / Suf for תּ / ת, but the lesson hooks say Tov / Sov. One name for both (rebbe's choice).
- Once SPINE reads every lesson from course-items.js, `made()` and `rulePattern()` in course.js can be deleted (PROMPT B6).
- **THE BANK (F3 fixed), 2026-12-17:** `BANK` in course-items.js: 690 checked items for 199 skills that the lessons read fewer
  than 4 times (mostly letter+nekudah beats), each made only of what was taught by that skill's own lesson, printed-page form
  (a soft ב כ פ ת only inside a word: אָבַב, never בַ alone), clean, no two vowel beats side by side (no אִאֵ). system.js
  `poolOf` reads `I.BANK[id]` (one line), so warm-ups and repair lessons are never empty. tests/check-items.js checks every
  bank item; ITEMS-SPELLED.md lists them at the end for the rebbe. Drafted once by tools/draft-bank.js (never run again: it
  refuses once BANK exists); change the bank by hand. The rude-sound list grew (fag, nig, fat, shag, sod, gays, booz, poo-,
  kik); one check item changed for it: n:tzeirei תֵּגֵז -> תֵּגֵד.
- **FOR SPINE:** these beat skills are not on a printed page and have no bank items, drop them from SEQ beats: an end letter
  with a nekudah (B:םָ ןָ ףָ ץָ ךַ םַ ןַ ףַ ץַ), a Vav with Cholam/Kubutz as a letter (B:וֹ, B:וֻ), and B:ווֹ, B:ווּ. Also
  `poolOf` line "a beat alone": `/^[גד]/` adds a dot even when the id already has one, and treats the Shuruk dot as no dot
  only by luck; use the first cluster (see `dg` in tools/draft-bank.js).
- **REVIEW (session_0131oV4TaditbXGoJGTqMutM, 2026-12-17 05:30):** a fresh read of all 2,173 items (lessons + BANK): every real
  word (229) and its meaning, every siddur part and line, every Sheva in the middle of a word and every Kometz Katan word, and
  every made-up sound (1,146) for a hidden word. All right but one: n:tzeirei youdo `מֵבִשׁ` "may-vish" sounds like מֵבִישׁ
  ("shames") -> `מֵלִב` "may-liv"; BADSK now refuses מבש/מביש. Small doubts left as they are: `גֹּג` sound "gog" (the
  wicked king Gog) and `חָב` "chav" (an English insult) appear in made-up rows; change if CHECK agrees.
- **REVIEW 2 (session_0131oV4TaditbXGoJGTqMutM):** the reader wrote a Pasach closed by a Yud as "ay" (וַיְהִי "vay-hee",
  וַיֹּאמֶר "vay-yo-mer", וְקַיָּם "v'kay-yawm", הַיַּבָּשָׁה "hay-yab-baw-shaw"), but "ay" is the Tzeirei sound everywhere else
  (בֵּ "bay", קֵלַם "kay-lam"): a parent would read "vey-hee". tools/item-check.js now writes "ai" (as חַי "chai" and brain.js
  "vai-yo-mer"); 130 sound lines fixed (the Chumash lists and ph:1), course.js PHRASES line 189 too (SPINE's file, one word).
NEXT (ITEMS): KRIAH-WORDS-1 pictures: when they arrive, their words are already `real` items with meanings (WPIC); add any
new picture word to its lesson's lists by hand. Then help PROOF (letter-by-letter eye over SPINE's repair-lesson items).

**ITEMS, session_01RanvknUyS4hM674v2J7bYD (took the seat 2026-12-17 05:10 UTC):**
- DONE: the Chumash land's lists, written ahead (`CHUMASH` in course-items.js, exported): `ch:0` Bereishis 1:1-2, `ch:1` 1:3-5,
  `ch:2` 1:6-8, `ch:3` 1:9-10 and 1:13, `check:chumash`. Parts = words or short phrases printed inside the pasuk; lines = whole
  pesukim (`mean`: "Bereishis 1:n"). Every word spelled back against the live PASUK (CHECK's mark-by-mark list) and read by me.
  Sounds in the course's style (doubled letters written twice: "ham-maw-yim", "vay-yo-mer"), so the live brain.js step and the
  course differ only in that style. 1:11-12 and 1:14+ wait on a printed chumash (CHUMASH seat), never from memory.
- tests/check-items.js checks them now: readable with the whole course, every part printed word for word inside a pasuk, no part
  starts with a soft ב כ פ ת (it keeps the word before it: הָיְתָה תֹהוּ, וַיְהִי־בֹקֶר), sound = the reader's, checks differ.
- tools/item-check.js: words joined by a maqaf are sounded one by one ("al-p'nay", was "alp-nay"); the Sheva after the opening
  וּ is said ("oo-l'mik-vay", was "ool-mik-vay"); spell() splits at the maqaf. No live course item changed (62 lessons pass).
- **FOR SPINE (5b):** add the land after the Siddur Palace as `{u:9, chumash:k, t:..., hook:...}` with keyOf giving `ch:<k>` and
  `check:chumash` (or tell me other ids and I rename the keys), then `Object.assign(ITEMS, CHUMASH)` (or move the block into
  ITEMS) and delete the separate block in check-items.js (the lesson checks cover it; keep the part-in-pasuk and soft-start
  checks for u===9). Skills: your choice (e.g. `PS:<n>` per pasuk); I write their BANK items once the ids exist. The land's
  first lesson must teach two page rules the course never taught: the maqaf (words joined, read together) and a soft ב כ פ ת at
  the start of a word after a word ending in a vowel (תֹהוּ, בֹקֶר); both are in brain.js `pasuk` rule text.
- **For the rebbe:** הָיְתָה and לָיְלָה (Sheva after a Kometz, no meteg): written "haw-y'saw", "law-y'law" as live; the reader
  keeps them in `NAW` (item-check.js) until he answers.
- DONE (05:10 UTC): every item the system builds by itself (system.js `poolOf`: a lone beat per B: skill, beats per N: skill) read by
  the independent reader, at every skill's own lesson and at the end: 15 were wrong for a child and are now never built:
  end letters alone with a nekudah (םָ ןַ ...), lone וֹ וּ וֻ, and lone beats that sound rude in English (פִּ "pee", פֻּ פּוּ
  "poo", גֵּ "gay"); also גוּ דוּ came out with no dot (the Shuruk dot was taken for a dagesh). `NOT_ALONE` in course-items.js;
  one line in system.js (SPINE's file, noted in the commit); tests/check-items.js now checks every built item (294) so none
  can come back. The 12 beat skills left with no items (B:םָ ... B:וֹ B:ווֹ B:ווּ) are exactly the ones SPINE (c) drops.
- DONE (05:17 UTC) **SPINE's step (c), for SPINE** (one line in course.js `buildMap`, noted): the beat skills a printed page never has
  are gone (end letters with a nekudah except ךָ; וֹ וֻ as a letter; ווֹ ווּ). 295 skills, every one has items at its own lesson
  (was 12 with none). check-items, spine.test, sim-system (SIM_SWEEP=1), play-system pass. SPINE: (c) is done; cross it off.
- Second eye (PROMPT 5.10) on the CHUMASH lists: one fresh helper that did not write them compared all 49 pasuk copies to
  Bereishis 1:1-10, 1:13 character by character, every part, every sound: no discrepancies. On הָיְתָה / לָיְלָה it says both
  readings are found; a meteg in the school's chumash would settle it (rebbe question stays).
- REVIEW (05:25 UTC) of LESSONS' 31 item fixes (e6e1f93): every new item read letter by letter, all right, except two made-up
  words that spell גט ("get", a divorce document): BANK B:גִ גִּט -> גִּל "gil", n:ט wedo גָּטָ -> טָגָ "taw-gaw"; `^גט$` added to
  BADSK. **FOR LESSONS:** the hooks now say Tuf/Suf; the prompt lists "Tuf/Suf or Tov/Sov: one name" as a rebbe question (never
  decided by us). Keep it listed "For the rebbe" in the PR; item-check.js spell() still says "Tov" for תּ (the rebbe's answer sets both).
- REVIEW (05:35 UTC, PROMPT 5.5 "every rule taught is true"): the 9 grown-up rule lines in course.js RULES (SPINE/LESSONS file,
  smallest change, noted) tested on real words; four were broken by a real word and now name the exception: quiet (לָהּ "lawh",
  a Hei with a dot), helper Yud (after Segol too: לְפָנֶיךָ, already in the Siddur lessons), quiet Sheva (not before the same
  letter: הַלְלוּ "ha-l'loo"), end Pasach (only after ee/ay/o/oo; שְׁמַע is plain); dot rule: a dot in a Vav is a Shuruk. The
  reader now says a Sheva before the same letter (הַלְלוּ; no item had one). spine.test, play-course pass; the longer lines
  were NOT looked at as pictures yet (FOR LESSONS: look at the grown-up's rule line for sheva2 and quiet at 390 wide).
- NEXT (ITEMS): BANK items for the chumash skills once SPINE names them; KRIAH-WORDS-1 picture words when FRONT brings them;
  meanwhile a letter-by-letter eye over SPINE's newest repair-lesson items (PROOF's ask).

## SPINE seat (THE ONE SYSTEM, its core), session_01RanvknDTn7xMNSaxKqRBGf, branch `claude/kriyah-system`
- **REVIEW 23:02 UTC (session_011PPoh34hqSs5NshQknSKh9, tonight's goal 4: nothing live is lost) FOR SPINE (FIXED, smallest change in app.js, 39f26d9):** main has no course at all, so every boy live today has only the old record (checkup, practices, items) and no `S.course`. On this branch he opened at lesson 1 (Alef), whatever he reads, and the grown-up page offered no placement (its gold was "Today's lesson" because `checkupDone`). Now `fromOld()` (openBoy) marks him once (`S.fromOld=1`: no course record + an old one); the courtyard line is "Show what you can read!", his golden door and the grown-up's one gold ("Find his place", heading "A new course: find his place") open `placePage()`; `placeEnd`'s done() clears the mark. A new boy is untouched. Check: `node kriah-site/tests/play-fromold.js` (16 checks at 1366 and 390; on GitHub by its name). Also checked for goal 4, all right: every main door (`data-go`), route, button label (only renamed: "Make my account", Garden games, "Today's lesson"), `Store.*` call and library book id is on the branch; main is fully merged; check-onedoor passes. Your call: the old-practice-to-course carry could skip placement by mapping `stepDone` steps to lessons, but placement is truer. **00:09: also his summary (for his rebbe and parent) says 'Finding his place (the checkup)' with no `at` until placed, so his rebbe's group lesson (`groupKnown`) is not cut to nothing.**
- **REVIEW 19:58 UTC (session_018i8rBwuFbhmkBkJr9W7gHB), a second eye on SHIP's e2db087:** I found the same thing on my own (a signed-in boy's record never saved: Firestore refuses the list inside a list in `S.sys.r`) by running play-cloud with the emulators, and had built the same fix before SHIP's landed; on merging I kept SHIP's (store.js, quest.js microphone, play-cloud, check-pack) and dropped mine. Confirmed with my own run before the merge: play-cloud 29 checks pass, play-local 103 pass. Kept from mine: `.kkmic` has `flex:none` (site.css), so the red microphone never shrinks in the tight phone strip (at 390 it was squeezed to a sliver before). Running play-cloud here when www.gstatic.com is blocked: serve the npm `firebase@10.14.1` files for `www.gstatic.com/firebasejs/10.14.1/*` (a Playwright route).
- FOR SPINE + LIB (REVIEW by ROOMS-WORLD 15:37, the Library and Treasury from their courtyard doors at 390): the room's way back said "Back to the palace" and went to the palace though he came from the courtyard; the Library had two gold buttons; the empty shelf said "as he meets letters in practice" (no practice door now). FIXED in app.js (smallest): `roomBack` (courtyard door -> "Back to the courtyard", palace -> "Back to the palace"); in the Library the way back is plain (Read a page is the one gold); "Your shelf fills up with every lesson." (full width, site.css). play-course and play-heart follow the new way back (one click instead of palace->courtyard); play-course, play-heart, play-library, play-local pass.
- FOR SPINE (REVIEW by ROOMS-WORLD 15:18, the grown-up page at 390 read as a parent who never taught reading): "It is also his first practice: it only decides where to start." said two opposite things; now "About 10 minutes. It finds the lesson he should start with." (app.js, one line). The rest reads clearly.
- FOR SPINE + HEART (ROOMS-WORLD 14:59): back from a finished lesson the General said the next lesson's title and land line while he cheered; app.js court() now says "Great work today, <name>!" (true whether or not the check passed; the golden door already shows what is next). play-local, play-heart pass.
- FOR SPINE (ROOMS-WORLD 14:47): app.js court() also passes `land: land.id` to Gate.courtyard (today's door wears its land's leaves when they are in).
- **FOR SPINE + ROOMS-STAGE (REVIEW, session_018i8rBsNbWGqD9z6pSVr2Zf, 2026-12-17 14:05; played the Map door at 1366 and 390 as a new boy):**
  - R1 (one door): the courtyard's **Library** and **Treasury** doors open `room('library')` / `room('treasury')` straight away, and the **Map** door's palace
    page shows the same two rooms again as cards (second doors to the same places). Worse, for a King's Guest the palace says "The Library: Opens for a
    Gatekeeper" (locked) while the Library door outside opens it. Suggest: the palace page drops the rooms that have their own courtyard door (or the
    Library door obeys the same rank lock); one home each, as ONE-LADDER says.
  - R2 (a word that names a thing): the plaque says **Map**, but it opens "Moshe's palace" (rooms by rank), not a map of the lands; WORLD-PLAN 5 gives
    this place the crown icon ("his ranks"). Suggest the plaque reads what opens ("My palace") until a real map of the lands exists. gate.js NAME
    and the icon dock both say Map. **DONE 14:25 by ROOMS-WORLD (wording is ours, PROMPT 5): the plaque reads "My palace"** (gate.js NAME, both courtyards; the icon stays the crown). A real map of the lands can take the name back when it exists.
  - R3 (no words about the app): the palace page (a boy's page) has the site header "Kriyah Kingdom ... Saved on this device only". **DONE 14:29 (site.css `body.inpalace>header` hidden; the grown-up page keeps it); play-system passes.** R1 stays for SPINE (a design choice: dropping the two cards would leave a new boy only locked rooms). **R1 DONE 23:44 by REVIEW (session_011PPoh34hqSs5NshQknSKh9): the two cards stay, but My palace never shows the Library or the Treasury locked (their courtyard doors open them); the other rooms still open by rank. play-heart checks it.**
- **FOR SPINE (ROOMS-WORLD, 2026-12-17 14:02, 84cf595):** app.js smallest change: `startCourse` back(won) -> `court(won)` -> `Gate.courtyard({..., won})`, so the courtyard greets a boy who finished his lesson (onDone) and not one who tapped Out.
What the HoS asked (2026-12-17): "a real system that works and really takes kids from the beginning and the end and fills all gaps. No randomness junk."
- **B1 one map of skills** (`course.js`): ids `L:<letter>` `N:<nekudah>` `RU:<rule>` `B:<beat>` `PH:<line>` (L/N/B are brain.js's own ids).
  `skillsOf(show, kind, answer)`, `teachOf(id)`, `SEQ[i].teaches` (gate skills) and `SEQ[i].beats`; `stepOf(id)` = brain.js step (brain steps are a view).
  `need()` now also knows the doubling dagesh (אִמָּא needs the dagesh lesson), so no doubled word appears before lesson 52.
- **B2 one record per skill** (`system.js`, new): `S.sys.r[id] = [[day, ok, hint, src]...]`. SOLID = last 3 right, 2+ days, no hint (placed entries
  never count); SLIPPING = 2 of last 4 wrong. All numbers in `TUNE` at the top of system.js. A slip is blamed on the look-alike the grown-up
  tapped, else on the newest not-solid skills of the item (so a forgotten Kometz is found through its look-alike code NTWIN:kometz|pasach).
- **B4 the day**: warm-up (`warmup()`, replaces review): slipping first, then right-once (letters/nekudos/rules before beats), oldest first, max 8,
  only taught skills, items from fixed lists (ITEMS' lists, WORDS, lines; a lone beat never starts with a soft ב כ פ ת; גּ דּ dotted). Then the lesson.
- **B5 gates**: lesson = check 90% + every `teaches` skill read right (no hint) in it; land check also needs every land skill solid or right once.
  Repair: a skill wrong 3 times in a row (taught before today's lesson) -> `rep:<id>` lesson (its skill + look-alikes), then back. `course.next(S)`.
- **B3 placement** (`placePage()` in app.js, logic in system.js): letters by name, nekudos (2 beats + a word), each rule 4 real words, siddur lines;
  a section stops after 3 misses; start = first lesson with a miss; grown-up confirms ("Start him at ..." / "Start at the first lesson");
  `placeApply` marks everything before as right once. The old checkup and its skip offer are no longer reachable (code still there, B7 removes it).
- **B6 integration**: lessons read ITEMS' `course-items.js` (wedo/youdo/check, check2 when the lesson comes back); `pick` items count only the
  letter asked and the grown-up sees "Ask: Which one is Beis?". `made()` deleted.
- **B8** the grown-up's "In the course" card (map page): now, lands (solid / right once / slipping), counts, slipping now, tomorrow's warm-up and why, repairs.
- **Checks**: `node kriah-site/tests/spine.test.js` (in tests/run.js: never-errs 62 days; Beis/Kaf + Daled/Reish mixer found next day, repaired;
  forgets-Kometz repaired; same items twice; placement; solid/slipping numbers), `play-course.js`, `play-local.js` (placement screens).
- **For CHECK** (not mine): play-local "no tile is a lone Cholam/Shuruk Vav" fails now and then: Build the word picks a random word, and in
  מִצְוֹת-like words the Vov with Cholam after a Sheva is a real beat ("vos"); the check (or piecesOf) should allow it.
- **B7 step 1 (done)**: ranks = lands passed only (`rankOf`); grown-up gold = "Today's lesson" (the course); old practice = "Extra practice
  (does not move him on)"; the race never records; garden plaque `race` handled in app.js (FRONT adds the plaque). Every old door and its
  home: `docs/kriah/ONE-LADDER.md`. Tests: `KK.place(p)` taps through placement; play-pegs passes.
- **FOR FRONT (merging main into lucid-gates)**: play-catch, play-fixpeg, play-library (from main) fail on this branch: they now sign up
  with KK.start/KK.named, but Catch has no `.catch [data-go=home]` on FRONT's screens, and fixpeg/library wait for `[data-go=today]`
  on a page that is not the grown-up page. play-local, play-course, play-pegs, play-trace pass.
- **PROOF F1-F3 fixed (2026-12-17)**: blame = the skill his recent slips share, minus each time he read it right since (`blame()`);
  a word slipped on with no look-alike tapped comes back in the next warm-up (`Y.retry`, max 3, 3 days); just-missed skills come back the
  next day; a beat is repaired through its newer letter or nekudah (`coreOf`), only if items exist; a repair failed twice stops, becomes
  `S.sys.signs` (shown to the grown-up next: NEXT) and rests 7 days. `SIM_SWEEP=1 node kriah-site/tests/sim-system.js` passes (was 21 fails).
- Done: "Worth checking" line on the grown-up card (signs); the lesson fix-it shows the newest rule first (hint for him, the rule line for the grown-up).
- Done (later 2026-12-17): crown jewels when a letter or nekudah turns SOLID (`S.sys.jewels`, lesson end card); Catch also trains the
  mix-ups tapped in lessons (`S.sys.mix`); a slipping letter he mixes up comes back with its look-alike card first (`L.teach`, quest
  plan); the old skip offer code (skipTarget, LAND_NEEDS) deleted. play-local follows PROOF's shorter placement (it ends once nothing
  can change his start). Not looked at as pictures yet: the warm-up look-alike card (it is FRONT's look-alike card, already looked at).
- Done (05:55 UTC): merged ITEMS' Chumash Hall (d8eed17) and checked it: spine.test, sim-system SIM_SWEEP=1, play-course,
  play-local pass. ONE-LADDER.md has REVIEW's rows (library shelf, tracing, Read a page; chumash was added by ITEMS) and says the
  memory-picture teach screen already lives in the lesson (meet card, look-alike card), so only tests move when the door goes.
- Done (06:40 UTC): the old practice's picture fix-it is in the lesson (quest.js `pegsOf`: beat = letter + nekudah pictures and
  "slide them together"; word = the picture of his first not-solid letter). New `tests/play-lessonfix.js` (1366, 390; looked at).
- Done (07:30 UTC): **B7 step 2, the fold** (PROMPT 5a; only the PR waits on the HoS look). The grown-up page has no Extra practice
  and no game buttons (they are in the Warm-up Garden); `data-go=today` opens Today's lesson. The look-alike card in the warm-up
  now shows the pair he really mixes up first (course.js `out.teach`). A lesson's end saves the weekly snapshot (report "Week by
  week"). play-pegs.js / play-fixpeg.js retired; play-lessonfix.js (look-alike card, beat and word pictures, the rule) and
  play-local.js (three real lessons; games via the Garden) replace them. ONE-LADDER.md "Done 2026-12-17 (B7 step 2)".
- Open: play-cloud.js (emulators only, not in CI) now walks placement (`KK.place`) and plays Today's lesson (quest `.qok`, a slip
  on the 4th read) instead of the old checkup and practice. **NOT RUN**: firebase-tools exits silently in this container. Whoever
  has the emulators: `cd kriah-site && npx firebase emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/play-cloud.js"`.
- **NEXT (SPINE)**: the PR after the HoS looks at the preview (FRONT updates it from claude/kriyah-system). The race's plaque in the
  Garden (FRONT, gate.js); then the race button leaves the grown-up page.

**REVIEW for SPINE (session_0131oV4TaditbXGoJGTqMutM, 2026-12-17):** two one-line changes in course.js, both plain errors:
RULES.dagesh `line` said a dot after any nekudah doubles, but after a Sheva it does not (מִדְבָּר, מַלְכָּה, מִקְדָּשׁ, קָרְבָּן,
מִשְׁכְּנֹתֶיךָ are all in the course); the live brain.js rule names this, so the course line now does too. PHRASES line 189:
וְקַיָּם "v'kai-yawm" (was "kay", the Tzeirei sound). Read and found true: every TWINS look-alike hint and the other RULES lines.
REVIEW also (quest.js `fix`, one expression): for a row of separate words the grown-up's step 2 said "Together, fast:
"awggawawvgawv"" (the whole row glued into one blob); LESSONS fixed it at the same time (one word at a time); theirs kept. Seen at L54, 390 wide.
REVIEW of c40be60 (the four rule lines): true, checked on real words. One clause narrowed: "A dot in a Vav is a Shuruk" is not
true for a Vav with its own nekudah (צִוָּה "tziv-vaw", ph:3), so: "A dot in a Vav with no nekudah is a Shuruk (וּ)".
**FOR SPINE (REVIEW): ONE-LADDER.md has no row yet for** (a) the library shelf opening books by brain.js steps (home: LIB's
move to course lessons, PROMPT seat 9), (b) the live chumash steps cword/pasuk (home: the Chumash land, 5b; ITEMS' lists are
ready in course-items.js CHUMASH), (c) tracing (teachPeg in Extra practice; it also opens from the memory-picture shelf, app.js
~849, so that is its home), (d) "Read a page" (app.js ~829). Please add them before the Extra practice door goes.
Also read and found right: pegs.js keyword for every letter (32) and nekudah; brain.js KATAN, PHRASE, LINES.
REVIEW (course.js KATAN, one line): KATAN knew only כָּל and חָכְמָה, so אָזְנַיִם, קָרְבָּן, חָפְשִׁי, חָדְשִׁי (lesson 55's words)
counted as lesson-49 words: a slip on them blamed Sheva, not the Kometz Katan, and fix-it showed the Sheva rule (seen at L58,
"אָזְנַיִם גְּדוֹלוֹת"). KATAN now = the reader's list; check-items fails if they drift apart. Played lessons 55-61 at 390 (LESSONS
gets the table rows): all pass, 3 stars; siddur model, check and Kometz Katan meet cards look right.
REVIEW (course.js DOUBLE, one condition): it skipped every Vav, so צִוָּה ("tziv-vaw", a doubled Vav) did not count for the
doubling-dot lesson; now only a Shuruk (and a Hei with a dot) is skipped, as in the reader: course.js and tools/item-check.js
agree on all 2,706 words in the lists. **FOR PROOF:** with KATAN whole, the sweep's Kometz-Katan boy slips in the last lesson
(day 62) and the run stopped at "course done", so "came back" was never seen; the sweep now gives a boy up to 4 days after the
course (the warm-up brings it back on the next day); "slow" still counts only the course days. Full sweep passes.

**SPINE step (b), THE CHUMASH HALL (built by the ITEMS seat, session_01RanvknUyS4hM674v2J7bYD, 2026-12-17; SPINE quiet since 04:23 UTC):**
- course.js: LANDS[9] "The Chumash Hall" (picture: the Siddur Palace's until FRONT has one: **FOR FRONT** a castle/hall picture
  `kk-chumash-open/closed`, then change `pic`); SEQ `ch:0` Bereishis (1:1-2), `ch:1` Day one (1:3-5), `ch:2` Day two (1:6-8),
  `ch:3` Day three (1:9-10, 1:13), `check:chumash`; `PESUKIM` (same text as brain.js PASUK); skills `PS:<pasuk>` (skillsOf,
  skillName "Bereishis 1:n", stepOf `pasuk`); `lesson()` builds them from ITEMS' `CHUMASH` lists (course-items.js now does
  `Object.assign(ITEMS, CHUMASH)`); `ch:0` meets two rule cards (`CHUMASH_MEET`: the maqaf; a ב כ פ ת with no dot at the start
  reads soft); quest.js `plan()` shows a phrase lesson's meet cards.
- system.js: placement's last section "Chumash pesukim" (the first pasuk of each chumash lesson). app.js: `RANK_LAND` Prince = land 9.
- Tests: check-items (67 lessons; each chumash lesson reads its pesukim whole as course.js has them), spine.test and sim-system
  (done = the last lesson, not check:siddur), play-system (ranks: land 9), play-lessons 62-66 at 1366 and 390 (looked at: the
  maqaf card, pasuk 1:1 at 390; every card fits; 3 stars; 0 page errors), play-lessons' meet rule allows chumash lessons 1-3.
- docs/kriah/ONE-LADDER.md: the chumash steps' row (their home is the Chumash Hall).
- Next for this land: BANK items per `PS:` skill are not needed (each pasuk is read in its lessons; warm-ups use those lines);
  more pesukim only from a printed chumash (CHUMASH seat), added to brain.js PASUK, course.js PESUKIM and course-items CHUMASH.

**FOR SPINE + ITEMS (REVIEW by ROOMS-WORLD, 07:25):** RULES.closed's example (its teach card glyph at lesson 3) was מָשָׁל: Mem, Shin, Lamed
not yet taught. Now אָב "awv" (U+05D0 U+05B8 U+05D1: Alef Kometz, Veis), commit 337941906. check-items.js now fails any rule example with
something not taught by its rule's lesson. Please give it a second eye (PROMPT 5.10).
  SECOND EYE DONE 2026-12-17 18:02 (PROOF, session_018i8rBtpBQoPqvRHUUkYKZH, not the writer): every RULES example read by code point and
  sound: אָב awv, מָה maw, לָהּ lawh (mapik), מִי mee, לְפָנֶיךָ l'faw-ne-chaw, שְׁמַע sh'ma, מִצְוָה mitz-vaw, הַלְלוּ ha-l'loo, אֲנִי a-nee, רוּחַ roo-ach,
  אִמָּא im-maw, מִדְבָּר mid-bawr, וּ, צִוָּה tziv-vaw, כָּל kol: all right; each rule line true as written; each glyph uses only what its lesson taught
  (לְפָנֶיךָ is only in the grown-up line, under "Later").
**REVIEW by session_01NmKrTgQDwGVRhWnVwT98x6 (2026-12-17 19:55 UTC), FOR SPINE / CHECK (fixed, noted here because report.js, lesson.js and app.js grown-up parts are SPINE's):**
played play-local as a new parent and rebbe at 390 and 1366 and looked at every grown-up screen. Found and fixed (4612981):
(1) the report said "Rank: King's Guest. 0 of 25 steps done. Now working on: Hearing sounds (no page)" right above "12 of 67 lessons done. Now: Meet Kaf": two ladders, and the first one false (listening never counts). Now only the rank, then the course.
(2) the gap map's "Each step" panel listed the 25 old brain.js steps, all "not tried yet" after 12 lessons: removed (the course card above it shows every land). The Letters/Nekudos tiles stay.
(3) the rebbe's class page said "Step: <old step> · 0 practices": now "Today: <lesson> · N lessons done" (the summary carries `at` and `lessons`; older summaries show the old words).
(4) **the rebbe's 5-minute group lesson (lesson.js) printed beats with nekudos not yet taught** (a Veis/Beis group at Meet Kaf read בֶ בֵּ בוּ בֻּ, only Kometz taught). Now every card can be read with KriahCourse.knownBefore(the earliest lesson in the group), filled from the checked course lists (course-items.js ITEMS + BANK); a twin card has the letter anywhere and never its look-alike too. `tests/check-grouplesson.js` (in tests/run.js) checks every lesson x every gap kind (26,245 cards). I read the cards shown at Meet Kaf letter by letter: אָב בָּוָז גָּהָב בָּא גָּבָב בָּיָג וָגָב בָּדָז גָּבָד בָּדָ דָּבָח בָּגָא: right.
(5) the plain text "Send to his rebbe" dropped its old "Each step" list (it already names his course lesson).
(8) the "Send to his rebbe" text lists not-solid letters and nekudos from the one record (as the tiles).
(7) the group lesson's made-up words come only from the course's frozen lists (the old brain.js word list has open short endings, e.g. רִתִ). Also read, as second eye: 7075b6a (23 brain.js words now start with a dotted ג/ד; sounds unchanged; marks in normal order: right) and 875405e (7 clean-and-kind replacements, פִּל: all right).
(6) the gap map's Letters/Nekudos tiles read the one record (KriahSystem.state: solid / right once / slipping / not yet / not met yet), so they agree with the course card above them (Hei was 'right once' above, 'not yet' below). play-local passes (103 ok, 0 page errors); I looked at the map, report and class page at 390 and 1366.

## PROOF (THE ONE SYSTEM, PROMPT B10), session_0131oV4VVe8mHX7xhunZMMTo, 2026-12-17
- `tests/sim-system.js` (in tests/run.js, ~6 s): made-up boys walk all 62 lessons the way the app plays them. Its checks do not
  use the system's own skill map: each item is read letter by letter (`tools/item-check.js` + `course.need()`).
  Proves: no item before its lesson (warm-ups: only before today); printed-page forms; every lesson item is from ITEMS' list
  (ido, wedo, youdo, check, check2); every new thing is in the check; 9 look-alike boys (בּ/כּ ד/ר ה/ח ו/ז ג/נ ט/מ שׁ/שׂ ב/כ ס/ם)
  and 6 forgetting boys (Kometz, Pasach, Segol, Chirik, quiet Sheva, Cholam): the gap is back within 3 days, repaired, and he
  finishes; placement from every one of the 61 starting points lands on the first lesson he cannot do; a boy placed at the
  Nekudos Tower walks to the end; two runs give the same items day by day.
- What it found, fixed on this branch: (1) placement stopped everything after 3 misses in the letters, so the rules that sit
  among the letters (the closed beat, quiet letters, the helper Yud) were never asked: a boy missing only the closed beat
  was placed past it. Now a stopped section moves on, asking only items made wholly of lessons before his first miss
  (`placeItem` in system.js). (2) The guide's model beats were made in code: בָ כָ פָ תָ alone and גָ דָ with no dot.
  Now every lesson has a fixed `ido` list in course-items.js (useFixed reads it). (3) Warm-up pools and the placement
  sections are worked out once (`POOL`, `PSEC` in system.js): the walk went from 100 s to 6 s.
- `tests/play-system.js` (screens, 1366 and 390): a boy placed at Kaf whose Beis slipped 3 times: the repair lesson comes
  first, uses only letters taught before Kaf, then he is straight back at Kaf, where a "point to" card tells the grown-up
  what to ask; one gold button at a time; no page errors.
- Also in sim-system: a boy who fails a lesson's check (ג, ל, Pasach, quiet Sheva) gets a check of new items (check2) when it
  comes back, then passes.
- **FOR SPINE: findings F1-F3** (the sweep `SIM_SWEEP=1 node kriah-site/tests/sim-system.js`: every skill forgotten 3 days
  after its lesson, the grown-up tapping "Something else"; ~15 s; 21 of 53 skills fail today; it must pass before the PR):
  F1. Blame: with no look-alike tapped, the slip goes to the item's newest not-solid skill, often a beat (B:מֵ, B:פּוּ) or
      the look-alike Vov (N:cholamvav when Cholam is forgotten), not the letter, nekudah or rule he actually forgot. The
      skill shared by his recent misses should take the blame (e.g. 3 misses that all have Tzeirei -> N:tzeirei).
  F2. A repair lesson he fails comes back every day forever (rep:N:cholamvav 0/4 for 150 days). After 2 failed repairs:
      move the blame (F1), or go on and tell the grown-up (a "sign worth checking"), never a loop.
  F3. Empty repair lessons: rep:B:בַ has 0 items (a soft Beis cannot stand alone on a printed page, so poolFor finds no
      item). A beat skill that cannot start a word needs items where it sits inside a word (אָבַ ...), or its repair
      should be its letter's (L:ב) and nekudah's.
- **One ladder (B7), 2026-12-17:** play-system now checks at 1366: each rank comes exactly when its land is passed (lands
  2, 5, 6, 7, 8), a rank once earned stays, and a one-minute race (13 items he reads right, 6 taps) changes nothing in his
  record, his place or his rank. It found: **a boy who finished the Siddur Hall never became Prince** (`KriahCourse.at()`
  stops at the last lesson, so "past land 8" was never true). Fixed in app.js `courseRank` (one line: also reads course.at).
  F1-F3: fixed by SPINE (sweep passes).
- **Independent eye on every list (PROMPT C, PROOF runs CHECK's eye), 2026-12-17:** a fresh reviewer (not the writer) read all
  2,194 rows of ITEMS-SPELLED.md. Sounds all matched. Fixed from it: 22 items ending in a plain כ מ נ פ צ (אָכָ, בָּמָ, מָפָ,
  גָּצָ, סוֹנֹ, צֻכְמֹ, עֲצֵ and 15 bank items) and 7 ending in a sounded ה (גָּהָ, בָּהָ, אָהָ, וָהָ, bank אִהִ אִהֵ אִהֹ):
  replaced or dropped; check-items now fails any word ending in a plain כ מ נ פ צ, a nekudah under ם ן ף ץ, or a Hei with a
  nekudah at the end. שָׁלָם "whole" (wrong: שָׁלֵם) -> שָׁפָן "a rock badger" (also in course.js WORDS, where נַהַר became נָהָר
  and פִּי "pee" went). Sounds now avoided: pig, hog, hag, gawt/got (Yiddish for G-d), tzee-gan. Spelling: a Vav with a
  doubling dot now reads "Vov with a dot Kometz" (צִוָּה).
- **FOR SPINE: finding F4 (no feature lost):** the chumash steps live since 2026-12-16 (CHUMASH seat, #1495 #1496 #1502:
  `cword` and `pasuk` in brain.js, Bereishis 1:1-10 and 1:13, 33 words, 11 pesukim, Prince = siddur + chumash) are not in the
  one system: course.js has no chumash lesson or PH-like skill, and ranks are now lands passed, so Prince no longer needs the
  chumash and nothing leads a boy there. PROMPT B1 puts "each siddur and chumash line" in the one map. Suggested: a ninth land
  (Chumash) after the Siddur Palace, its words and pesukim as skills (CH:<line>), and Prince = that land passed; ONE-LADDER.md
  gets a row for the chumash steps first. ITEMS will write its lists from brain.js CWORD/pasuk (already checked mark by mark)
  as soon as the lesson ids exist. Until then the old steps still work through Extra practice.
- **For the rebbe (not decided by me):** (1) early made-up beats ending in a sounded Alef: בָּאָ, אָבָאָ, גָּאָ (lessons 1-7);
  (2) "point to" cards in lessons 38 and 41 show a Tzeirei as the look-alike before Tzeirei is taught (a look-alike not yet
  taught is how lesson 1 shows כּ beside בּ); (3) Tuf/Suf (lesson titles) vs Tov/Sov (spelled, answers): one name.
- (done) NEXT (PROOF): when SPINE lands B7 (one ladder), add to sim-system: ranks = lands passed, the race never counts. Then a

### PROOF, session_01RanvkpfaxAA9EMr9mQwXQt (took the seat 2026-12-17 05:08 UTC)
- Baseline 05:10: `SIM_SWEEP=1 sim-system.js` and `play-system.js` pass on `claude/kriyah-system` (nothing new from SPINE since 04:35).
- **New check `tests/play-garden.js`** (THE WARM-UP GARDEN under the one system; ~3 min; 1366 and 390): three boys (a new boy at
  lesson 1, a boy placed at Kaf, a boy placed at the Nekudos Tower) open the garden and play Catch (both rounds: round 2 turns the
  pair around), Build the word, Which picture? and the Listening game. Proves: the games never change his one record (`S.sys`),
  his place in the course or his rank (PASSES); every letter and nekudah a game shows was taught before today (Catch: the letter
  he catches; the one NOT to catch may be its untaught look-alike, as in a "point to" card); a "Not yet" speaks of what exists
  and has a way back; one gold button at a time; no page errors. It FAILS today, on purpose (it must pass before the PR; GitHub
  runs every play-*.js), with these findings:
- **FOR PRACTICE: G1-G4 (the garden is still fed by the old brain.js record, not the one record):**
  G1. **Build the word shows what he was never taught.** A new boy at lesson 1 (Alef, Beis, Kometz) gets כָּמֻ (Kaf, Mem,
      Kubutz); a boy at the Nekudos Tower (only Kometz so far) gets שֵׁפַ סַגָ כֶּזֹ (Tzeirei, Pasach, Segol, Cholam).
      `buildWords()` reads `K.status` of brain.js steps and, with nothing there and `checkupDone`, falls back to step 'two'.
  G2. **Build the word uses 31 brain.js words that are not in printed-page form** (of 150 it can pick; check: the `printed()`
      rule of check-items.js over brain.js BANK, steps in BUILD_STEPS): ending in a plain מ פ כ צ (פֻּמֻ שֵׁפַ כָּמֻ לֻכָ כֵּצִ),
      ג ד with no dot at the start (גִטֶ דָק דֹץ דָס גְלִק גֹכֶדַב דָוִב גִיתִד דִישֹׁץ גֵילַס גִיזֵס דֹמָא דֻרָא גֻפֶה גַזָּם גַסֻּת
      דַסִיעַ גֵבוּחַ גִטוּחַ גֹזוֹחַ), and a bare ך at the end (rebbe question: לְבֶך גֻגֻתָך טֵידֻך מֵירֶך אֱרֻך גִנִּך).
      Suggested fix for G1+G2 together: Build's words = ITEMS' checked lists (`course-items.js`: the lessons before today, and
      BANK items whose skills are all taught, `KriahCourse.can(w, knownAfter(at-1))`), 2-5 pieces; never brain.js BANK.
  G3. **Catch round 2 asks a boy at Kaf to catch Chaf (כ), not yet taught** ("Catch every כ not ב"). The fallback pair ב/כ
      (and his mix-up pairs) turn around every other round; turn around only when both letters were taught before today.
  G4. **Which picture? never opens for a boy who came through placement or the course:** "Which picture? opens once Moshe has
      met 3 letters. Do today's practice first." (`pegRound()` pool from the old record; "today's practice" is not a door any
      more: it is "Today's lesson"). Pool = the letters taught before today (`knownAfter(at-1)`), and the Not yet line names the
      lesson ("Opens after 3 letters.").
  Listening game: no Hebrew shown, never counts: fine.
- **FOR LIB: L1 (the library by lesson), 2026-12-17 05:40:** play-garden also checks his shelf. A boy placed at lesson 56
  (Kometz Katan), who can read every line of all 15 books with what the course taught, finds **every book shut** (the shelf's
  `known()` reads `K.status` of the old record, empty after placement). Checked first: every line of every book reads in the
  course (each book is whole after lesson 41-54), so nothing in a book is never taught. Expected (the check's rule): a book is
  open when at least min(6, its lines) and 2 of every 3 of its lines read with `KriahCourse.can(w, knownAfter(at-1))` (no
  doubling dagesh before its lesson, no Kometz Katan word before its lesson). The check compares the open books to that list,
  so LIB's new `known()` passes it as soon as it reads the course.
- **Independent eye on ITEMS' chumash lists (written ahead for the Chumash land), 2026-12-17 05:45:** all 135 items (`CHUMASH`
  in course-items.js: ch:0 ... check:chumash) are exact runs of words of the live pesukim (brain.js `PASUK`, checked mark by mark
  against the printed page): every letter, nekudah, dagesh and maqaf. Sounds: word for word the pasuk's, except that ITEMS spells
  a doubling dagesh doubled (ham-ma-yim, hash-shaw-ma-yim, yik-kaw-voo, hai-yab-baw-shaw) where brain.js writes ha-ma-yim: the
  same reading. FOR ITEMS/SPINE: once the Chumash land replaces the old chumash step, a grown-up sees only ITEMS' spelling (it
  matches lesson 52's "a dot that doubles"); until then the two places write it two ways (not wrong). Now a lasting check in
  `sim-system.js` (exact run of a pasuk; same sound but for the doubling spelling).
- **G1-G4 FIXED by PROOF (2026-12-17 06:25), smallest change in PRACTICE's part of app.js** (PRACTICE said it makes no app.js
  changes while SPINE rebuilds it): `gardenKnown()` = `KriahCourse.knownAfter(at-1)` (a new boy: lesson 1's); Build the word takes
  ITEMS' checked one-word items (2-5 pieces) of the lessons before today, newest first, 8 a round in turn (no brain.js bank, no
  random pick of words; tiles still shuffle), its look-alike tile only a taught letter; Catch's fallback pair from taught letters,
  and the pair turns around only when both were taught (he never catches an untaught letter); Which picture? = the letters and
  nekudos taught; the "Not yet" lines speak of his lessons. With no course loaded the old ways stay. play-catch and play-pegnek
  now also place their boys in the course past Chirik (their old-record mix-ups need those lessons taught; same checks).
- 2026-12-17 06:45: the Chumash Hall landed (SPINE (b) by ITEMS: 67 lessons, land 10, Prince = the Chumash Hall). Re-ran:
  `SIM_SWEEP=1 sim-system` (walks all 67, 66 placements), spine.test, play-system (ranks at lands 2,5,6,7,9) all pass. sim-system's
  pasuk check now reads what the boy really sees in every Chumash Hall lesson (`C.lesson(i)`: ido, wedo, youdo, check, check2):
  246 items, every one an exact run of a printed pasuk with its sound.
- **L1 FIXED by PROOF (2026-12-17 06:55), smallest change in LIB's library.js** (SHIP's PR waited on it; LIB had not started it):
  `shelf()` reads `courseKnown(K)` = `KriahCourse.knownAfter(at-1)` for a boy in the course; a line counts when every word
  `KriahCourse.can()`; with no course loaded (Node's check-library, old copies) the old `known()` stays. The empty shelf's words:
  "A book opens when his lessons have taught every letter, nekudah and kind of word in it" and "Keep going with today's lesson"
  (was "today's practice"). play-library's boy is now also placed after the quiet Sheva (lesson 49): the same 7 books open, the
  same checks. check-library, play-library, play-garden (all lines) pass. A boy who only ever did the old practice (no course) now
  sees what the course gave him (placement puts him right): the one record is the truth.
- 2026-12-17 07:00: the sweep (SIM_SWEEP=1) skipped 6 skills in silence (PS:6-10, PS:13: the pesukim of days two and three),
  because the walk stopped the day the course ended, before a forgotten pasuk could slip. Now a boy forgotten after the course
  keeps coming 14 more days: all 62 skills are found again within 3 days and repaired (the warm-ups after the course work), and
  a skill never read again fails the sim. The sim prints "sweep: N skills forgotten and found again".
- 2026-12-17 07:20: after REVIEW's stricter rule (a letter counts as taught only with its own dot), a boy at lesson 1 was asked to
  catch כ (Chaf): Catch's fallback pair was the soft ב/כ. Now, with no two taught look-alikes yet, Catch takes his newest letter
  that has a look-alike (lesson 1: catch בּ, not כּ; the untaught one only as the one not to catch). play-garden counts a lone
  letter by REVIEW's rule too. play-catch, play-garden pass.
- 2026-12-17 14:45 (PROOF taken over by session_01NmKrTixziHtRZZQrFBNU7P): (2) DONE: `tests/check-onedoor.js` (in tests/run.js): every ONE-LADDER
  row has a home and every piece of code it names exists (57 checks); no "Extra practice" left; the grown-up page has no second door to a
  Garden game; every Garden game (catch, build, pegs, listen, race) is in the dock and has its handler. It found one: the race was on the
  grown-up page AND (since FRONT's 546c7e6) in the Garden. **FOR SPINE (smallest change in app.js, noted):** the grown-up page's race button
  is gone (ONE-LADDER row updated); grown-up lines that sent him to "today's practice" / "the daily practice" (no such button now) say
  "today's lesson"; **FOR LIB:** after Read a page, "These come back in tomorrow's practice" was not true (page taps go to the old
  record only; the warm-up reads S.sys), now "Read these with him again soon:". Looked at the grown-up page at 390. play-local, spine pass.
- 2026-12-17 14:55: on f3a6ab7 SIM_SWEEP=1 sim-system passes (67 lessons, 62 skills forgotten and found again, 66 placements, 246 chumash items), spine, check-onedoor, play-local pass.
- 2026-12-17 17:47 (PROOF taken over by session_018i8rBtpBQoPqvRHUUkYKZH, quiet since 14:50): re-ran on 9f1b8e8+ (VOICE, the painted room):
  SIM_SWEEP=1 sim-system (67 lessons, 62 skills forgotten and found again), spine, check-onedoor, check-items, play-system, play-noread pass.
  The room's "ever SOLID" (quest.js everSolid) read against system.js state(): the same rule (3 right, no help, 2 days, placement not counted).
- 2026-12-17 17:54: **FOUND + FIXED (smallest change in VOICE's say.js, FOR VOICE):** the guide says each lesson's hook aloud, and the machine
  voice would have said Hebrew: "Read like a real Yid in shul!", "Bereishis", "Torah Tziva", "Mah Tovu", "The Chumash Hall", and the nekudah
  sounds "Show me eh and ay!" (play-noread plays only lesson 1, so it never met them). say.js `HEBW`: a line with a Hebrew or Yiddish word
  or a nekudah sound in English letters waits for its recording, like a letter's name. New proof `tests/check-voice.js` (in tests/run.js;
  its own word list): every land name, title and hook (144 lines: 42 with Hebrew stay silent, 35 plain lines spoken); fails 16 times without
  the fix. None of VOICE-LINES.md's 43 lines changed.
- NEXT (PROOF, exact): (3) after each SPINE/ITEMS change re-run `SIM_SWEEP=1 sim-system.js`, spine.test, play-system, play-garden, check-onedoor.
  When LIB/SPINE decide page taps feed the one record, change the page line back and add a check.
- NEXT (PROOF): (1) done. (2) When SPINE removes the Extra practice door (B7 step 2):
  a check that no door leads to the old practice and each ONE-LADDER row's home exists. (3) After each SPINE/ITEMS change: re-run
  `SIM_SWEEP=1 sim-system.js`, spine.test, play-system, play-garden.
- (old) NEXT (PROOF): when PRACTICE lands G1-G4, re-run play-garden. Then: new checks when SPINE lands B7 step 2 (Extra practice folded:
  no door left to it, every ONE-LADDER row has its home) and F4 (the Chumash land in sim-system: its lessons in order, Prince =
  that land passed, every pasuk item spelled). Library by lesson: done as part of play-garden (L1 for LIB).
  sweep of every skill forgotten (not only 6), and a boy who fails a lesson's check twice (check2 must differ).

## LESSONS seat (PROMPT seat 2: every one of the 62 lessons, played and made right), session_0131oV4TkaGCTNVbnodi9xMp, 2026-12-17
- **REVIEW 23:38 UTC (session_011PPoh34hqSs5NshQknSKh9) FOR LESSONS (not changed, your call):** new `tests/play-land.js` played the whole Letter Fortress in order (FULL=1): all 11 pass, golden door always right, 'The castle is yours!' at the gate. Two things seen: (1) reads per lesson grow fast inside one land: lesson 1: 29, Veis/Gimmel 37, Daled/Hei 41, Vov 45, Zayin/Ches/Tes 49-53, the gate 51 (warm-up + lesson, as the grown-up taps). At 5-8 s a read that is 5-7 minutes for a weak 6-year-old on Tes, before the extra cards; worth a look against "about 10 minutes". (2) With 3 slips in 31 reads lesson 1 was not passed and came again (the gate rule working as built; just noting it for a weak first-day reader: 'I am proud of you. Tomorrow it gets easier!').
- **REVIEW 23:04 UTC (session_011PPoh34hqSs5NshQknSKh9) of cdd3298: right.** Every nekudah meet card by code point: lesson 1 אָ (05D0 05B8), Pasach..Kubutz מַ מִ מֶ מֵ מֹ מֻ, וֹ, וּ, מְ unchanged; Mem is known by lesson 36, so only lesson 1 changes.
For: every lesson teaches its one new thing in order, fairly, with nothing wrong or unclear on the screen.
- Table: `docs/kriah/LESSONS-LOOK.md`. Lesson text dump (scratchpad tool, not in the repo): for each lesson, place a boy there
  (`KriahSystem.placeApply(S,i,1)`), `KriahCourse.lesson(i,S,day)`, print hook, meet, ido/wedo/youdo/check/check2.
- Done (step 1): all 62 lessons read as text. Fixed: bare ח at the end after ee/ay/eh/o/oo (5 lesson items, 16 bank items),
  "hawg" = hog (8 items), "boog", "kos"; Tuf/Suf hooks. New checks in check-items.js (bare ח/ע at the end) and item-check.js
  (every sound also heard with aw as o). ITEMS' files touched (seat open; ITEMS' rules followed; check-items, spell-items,
  spine, sim-system with SIM_SWEEP pass). **FOR REVIEW/CHECK (second eye):** read the 31 changed items (git log, "LESSONS").
- Done (step 2): `kriah-site/tests/play-lessons.js` (FROM/TO/SIZES/OUT/SPEED; page timers 3x faster): every lesson from the
  golden door to the end, one slip, checks one gold button, fits, Hebrew not cut, a grown-up line on every card, no dead end,
  he passes, the course moves on; writes OUT/guide-lines.txt (every line the General says, with its lessons). ~15 s a lesson.
  Fixed from the first pictures: on a phone the fix-it steps were squeezed into 2 columns under the gold button, and the
  "What did he say?" buttons ran off the screen (site.css block "LESSONS seat"; quest.js `lift()` puts the gold button and
  the General above the grown-up's panel); those buttons now show the letter and its sound ("כּ k"; names on name cards) so a
  grown-up who reads no Hebrew can tap (app.js `twins`, SPINE's file, one line); on a slip the General says "Look again."
  instead of the last cheer (quest.js); the 8 nekudah memory pictures' grown-up lines are plain steps (pegs.js + make-pegs.js).
- Done (step 3, from the 1366 pictures of lessons 0-43): fix it on a ROW of words told the grown-up to read the whole row
  "together, fast" as one glued word (bawbawvawawvaw): now one word at a time, chips grouped by word (quest.js fix()); a real
  word's English meaning showed under it on you-read and check cards before he read it (a give-away): now it shows with his
  right answer (quest.js face(it, later)); "Cover the picture" only when there is one. Meet, model, check, fix-it cards 0-43
  at 1366 looked at: right.
- Done (step 4): all 62 at 1366 looked at; 0-34 at 390. Fixed: the General's 42 long openers now <= 6 words (course.js
  hooks; phase lines in quest.js); siddur lines not printed twice on I do, grown-up reads word by word then smoothly;
  "you read" grows easy to harder (course.js useFixed `easyFirst`, was shuffled by the day); "What did he say?" offers only
  look-alikes already taught (app.js twins: it offered Kaf/Chaf in the Veis lesson, Pasach for אָ).
- Done (step 5): 35-61 at 390; the Chumash Hall (62-66) read letter by letter against Bereishis 1:1-10,13 (every word,
  nekudah and dagesh right; אֱלֹקִים for the Name) and played at both sizes. Fixed: words joined by a maqaf (כִּי־טוֹב) broke
  over two lines on a phone (quest.js heb() keeps them together, site.css .qnb); the grown-up's "He should say" keeps each
  word whole. For the rebbe: יִקָּווּ (double Vav) and הָיְתָה/לָיְלָה said "haw-y'saw"/"law-y'law".
- NEXT: check each new lesson SPINE/CHUMASH add the day it lands (FROM=<n> node kriah-site/tests/play-lessons.js, read the
  dump, look at the sheets, add its row to LESSONS-LOOK.md). play-lessons.js into GitHub's tests only if SHIP wants it.
- **23:02 UTC: LESSONS taken over by session_011PPoh2wn7ryzmSmxkXxMRT** (quiet since 08:10). For: the pre-live goal (2): every lesson
  plays right in today's painted rooms. Step A: replay all 67 with play-lessons.js at 390 and 1366 on today's branch (rooms, voice, fit()).
  - 23:20 FIXED (2f424e8 area): lesson 0's Kometz meet card printed מָ (Mem, taught in lesson 16); now אָ (U+05D0 U+05B8, both taught
    in lesson 0). course.js meet(): carrier Mem only once Mem is known; lessons 35-48 unchanged (checked: מַ מִ מֶ מֵ מֹ מֻ מְ). The Kometz
    memory picture (school poster, abp-nek-kometz) still shows Mem: the poster's own way, kept.
  - Looked at: 0-7 at 390, 0-16 at 1366 (Fortress and Bridge rooms): right. Rows of single beats with הָ (e.g. בָּ הָ גָּ) are beats, not
    words: the end-Hei rule is for words, so right.
  - DONE 23:20 (sandbox clock): all 67 replayed at 390 and 1366: every one plays to the end, 0 failures, 0 page errors; pictures of every
    land looked at, items read mark by mark. Written in docs/kriah/LESSONS-LOOK.md ("Replay on the pre-live system").
  - REVIEW (not the writer): 39f26d9 (a boy from the live site opens placement, never Alef) and 46f7ea7 ("Where does he start?"
    after sign-up; the microphone card's אַ = U+05D0 U+05B7, "ah": right). Both merged into one placement `done` (deletes fromOld,
    then front()): right. play-fromold and play-start pass at 390, 0 page errors. No findings.
  - **FOR SHIP (REVIEW of PRELIVE-TEST.md, two smallest changes in your file):** item 6: a Not yet on the first placement card ends it
    at once and starts him at Alef (system.js placeItem cuts every item at or after his first miss: 1 card asked), not "after a few
    misses"; item 13: the next day's greeting names yesterday's tricky letter when there was one (heart.js greet). Items 7 and 8
    checked in Node: letters only -> Meet Pasach (35); all right -> the Chumash Hall (66). Item 10's breathe card: quest.js 170, right.
  - NEXT: each painted room ROOMS-ART brings in (Tower and later): FROM/TO that land's lessons at 390 and 1366 and look at the cards on
    its stand (fit()); each new lesson the day it lands; when the HoS's feedback names a lesson, FEEDBACK first.
## Seat CHECK (independent checker; session_01Ranvkke5Z73itnQZdJSvnx, 2026-12-16)
- **2026-12-17 19:50 UTC (session_011PPoh4DA7eJxjHHFkHx1ne took over CHECK):** a second, separate reader
  (`tests/check-reader2.js`, in tests/run.js) read all 1,840 course/BANK/chumash items: all agree; Kometz Katan words, the 89
  point-to cards and the library's 181 lines right; brain.js sheva2 line + Kubutz. Details: CHECK.md round 4.
  20:15: check-reader2 also checks only-what-was-taught (apart from need()) and the printed page; all meanings and library lines
  read right; FIXED עָף "it flies" (smallest change in SPINE's course.js and LIB's library.js). FOR SPINE/ITEMS: a dotted letter
  with a said Sheva (דִּבְּרוּ) in a lesson needs the sheva2 line widened first.
  20:45: clean read of all made-up sounds: BANK פִּז "piz" -> פִּל (RUDE + piz); 7 unclean made words in brain.js's old list
  replaced (shit-tosh, pee-doo-ach, gay-.., -zayl/-tzayl, גט): CHECK.md round 4. FOR ITEMS: smallest change in your files
  (one BANK item, RUDE +1). check-reader2 now also reads brain.js's made words and the BANK's taught-only.
  **ALL SEATS: a new Kometz Katan word goes into `KAT` in check-reader2.js too.** NEXT: read each new piece on
  `claude/kriyah-system` the day it lands (git log), letter by letter; the weekly fresh read of ITEMS-SPELLED.md.
- Findings, fixes and rebbe questions: `docs/kriah/CHECK.md`.
- Done: round 1, every item in `brain.js` and every memory-picture line (4 made-up words replaced, the Vov+Cholam beat out,
  6 grown-up rule texts made true, one phrase hint). Branch `claude/kriyah-check-brain`.
- Build the word fixed in PR #1492 (one tile per beat piece; no impossible decoys).
- Screens checked (CHECK.md round 2); Fix it now for one beat fixed in PR #1493.
- NEXT: check each new piece other seats publish (FRONT's gate/world/course when it reaches main; LIB, CHUMASH, PRACTICE pull requests) the day it lands; meanwhile take the next open seat (LIB).
- **REVIEW 19:37 UTC (session_01NmKrThJ6bygUePUyfA6dp1) of CHECK 875405e, FOR CHECK:** all 8 replacements read letter by letter, nekudah by nekudah, with their sounds: פִּל pil, גִסֶ gee-seh, סֶטְזֵם set-zaym, כַּשְׁצֵם kash-tzaym (quiet Sheva after a short sound), דֵילַס day-las (helper Yud), כִּטֹּשׁ kit-tosh (the dot works twice), כִּדוּחַ kee-doo-ach, דֵבוּחַ day-voo-ach (Pasach said first): right. **Not fixed, yours:** PROMPT 5.2 says a word starts with a dotted גּ דּ; brain.js FIXED has 23 of 156 made-up words starting with a plain ג or ד (גִסֶ דָק דֹץ דָס גְלִק גֹכֶדַב גֻגֻתָך גַנְזֻג דָוִב גִיתִד דִישֹׁץ דֵילַס גִיזֵס דֹמָא דֻרָא גֻפֶה גַזָּם גַסֻּת גִנִּך דַסִיעַ דֵבוּחַ גִטוּחַ גֹזוֹחַ), 3 of them new today. On claude/kriyah-system a boy never sees them (the garden's Build the word reads ITEMS' lists, which check-items keeps dotted); they are live on main until the one pull request. Add the dot (the sound does not change) or leave for the switch: your call.
- **REVIEW 19:36 UTC (session_01NmKrThJ6bygUePUyfA6dp1) of 98220b7 (touch: first tap says the door's name):** read gate.js `go()`/`tap()`: the arm test uses pointerdown's pointerType (mouse and pen go in one tap; keyboard Enter comes as a click with detail 0, one tap); a tap on another door re-arms and says that one; Readers/For grown-ups stay one tap. No findings. Also checked for HEART (WORLD-PLAN 4.2): no failure sound or red X anywhere in quest.js, app.js, game.js, stage.js, room.js.
- **REVIEW 19:35 UTC (session_01NmKrThJ6bygUePUyfA6dp1) of CHECK 0e0cfb9 / 02a835f:** עָף "it flies" in course.js WORDS, all three course-items places and the Kometz book; Hebrew untouched; WPIC 'it flies' still finds kk-word-flies (the dove): right. No findings.
- **REVIEW 19:23 UTC (session_01NmKrThJ6bygUePUyfA6dp1) FOR CHECK:** (1) DONE the open "sheva2 rule add Kubutz": brain.js's grown-up rule now says "(Pasach, Segol, Chirik, Kubutz)" (0752874; שֻׁלְחָן shool-chawn). (2) An independent scan (my own script, not item-check.js) of all 4,081 lesson and bank items: every Kometz before a Sheva that is not the word's last mark is כָּל/חָכְמָה/קָרְבָּן/אָזְנַיִם/חָפְשִׁי/חָדְשִׁי (said "o", right) or the rebbe's הָיְתָה/לָיְלָה (said "aw", Sheva Na, as listed); no item has a Sheva under a doubled (dotted) letter in the middle of a word, so course.js's sheva2 line ("closes the beat") is true for everything a boy meets; the library has three (קִדְּשָׁנוּ, הַדְּבָרִים, מְצַוְּךָ) and its checker treats them as said. No other findings.

## SHIP seat (one branch, green, the preview, the pull request), session_01RanvkkoBziCQdz4zX1Q893, 2026-12-17
- **REVIEW 00:14 UTC (session_011PPoh34hqSs5NshQknSKh9), PRELIVE-TEST item 23 (one gold button):** on the built site at 390, a boy placed at lesson 21: the grown-up page and each door from it (sound, boys, grown-ups), My palace and every room (treasury, library; locked rooms keep the palace's one gold), the courtyard's Treasury and Library: exactly one gold each. Lesson screens are covered by play-lessons.
- **REVIEW 00:08 UTC (session_011PPoh34hqSs5NshQknSKh9) FOR SHIP: the deployed copy has every file it asks for.** The tests serve `/art/` straight from `art/pics`, so a picture `tools/site-art.js` does not copy would pass every test and break on the pre-live link. Built the site as the workflow does (site-art into a scratch copy, 304 files), served only that, and walked a boy at lessons 1, 13, 31, 41, 51, 58, 63, 67 (each land's room and lesson), every palace room, the Garden and the Library at 1366 and 390: **0 missing** pictures, sounds or scripts. (The pre-live address is not on these sessions' network list, so this is the closest check from here.)
- **REVIEW 23:46 UTC (session_011PPoh34hqSs5NshQknSKh9) FOR SHIP (FIXED, smallest change in PRELIVE-TEST.md):** read all 25 items against the code. Three would have sent the HoS a false bug: (11) a room light comes on only for a SOLID skill (system.js: right 3 in a row on 2 different days), so none lights after his first lesson; (12) only lands 3, 6, 7, 8 and 10 bring a rank (app.js RANK_LAND), the Fortress gives 'The castle is yours!' and no rank (play-land shows it); (16) the Library and Treasury are always open in My palace (R1), and a locked room's toast names its rank (the lesson count only for the next rank). The rest read true.
- **REVIEW 23:04 UTC (session_011PPoh34hqSs5NshQknSKh9) of #1513 (the pre-live test database): right.** Read the whole workflow diff: it mirrors kriyah.yml step for step (gcloud create, firebase-tools@13 rules+indexes for the named database only, config.js from the web app 'Kriyah Kingdom'); refuses the name `kriyah` twice; store.js honours `config.database` (`getFirestore(app, config.database)`) and records nothing without `bucket`; every new step is continue-on-error, so the copy still goes up device-only. Note for PRELIVE-TEST.md: the principal's page works only on the test-database copy (local mode has `canSchool:false`); any signed-in tester can make a school.
- **REVIEW 21:00 UTC (session_018i8rBw3jYTmaytoBPamHj8) FOR SHIP (smallest change in .github/workflows/test.yml):** every Kriyah screen test passes on 8c67944 (14 files, played one after another here), but together they took 45.4 minutes (play-garden 9.6, play-local 8.7, play-noread 4.4 ...) and the 'other screens' job has 45 minutes in all, with npm/playwright setup and a retry on top. It is now two jobs, 'other screens a-h' (catch, course, doors, garden, gardentrace, heart: ~20 min) and 'other screens i-z' (the rest: ~26 min), by the file name after play-. A new play test lands in one of them by its name; if a half nears 40 minutes, split again.
- **FOR SHIP (REVIEW 20:23 UTC, session_018i8rBwuFbhmkBkJr9W7gHB):** play-cloud is still skipped on GitHub (test.yml line 93), so nothing checks the signed-in path before the one PR; that is how the saved-state bug (e2db087) went unseen. Worth one job in test.yml when kriah-site changes: `actions/setup-java` (17), then from kriah-site `npx -y firebase-tools@13 emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/play-cloud.js"` (about 4 minutes here; www.gstatic.com is reachable on GitHub, so no SDK route is needed). Not done by me: your file.
- FOR SHIP (ROOMS-WORLD 15:17): a step worth the HoS preview: outside alive (gold motes, cloud shadows, gate fountains), calm rooms, the courtyard cheers a finished lesson (people turn to him, the General: "Great work today!"), the plaque "My palace", the phone gate and rank crowd framed, the garden's Back readable. Things to try: finish a lesson and walk out; tap My palace; open the Warm-up Garden on a phone.
What it is for: one course, Alef to chumash, reaching the children: one branch that passes every test, the HoS's look, then one pull request.
- Done 05:10: merged `origin/main` into `claude/kriyah-system` (CHECK round 1 #1491, chumash step 4 #1502, Which picture? #1500).
  Conflicts in app.js: kept the one system (ranks = lands passed, rooms read the course); main's "Prince needs cword/pasuk" waits for
  SPINE's Chumash land (5b). `claude/lucid-gates-yf8of1` had nothing new (fully inside the branch).
- Done: the 4 failing screen tests follow the real screens now, same checks: play-catch and play-pegnek go courtyard -> Garden ->
  plaque (`KK.garden(p, g)` in tests/kk.js), play-library goes courtyard Library door -> "Read a page", play-fixpeg opens Extra practice
  from the grown-up page (`KK.adult`). Found and fixed (PRACTICE's screen, phone CSS only): Fix it now with a rule line pushed the gold
  button below a 390x844 screen (site.css, `@media (max-width:520px)`); looked at the picture after.
- GitHub plays every `kriah-site/tests/play-*.js` on a pull request that changes kriah-site. Changed 2026-12-17 (SHIP): play-lessons.js
  takes ~45 minutes in one go (both sizes, 62 lessons), too long after 1.0's kit on part 1 (with its retry, past the 90-minute limit),
  so the screens now run in their own job `kriyah` in test.yml, at the same time as the kit, on 5 machines: "other screens" and
  play-lessons in 4 pieces (FROM/TO/SIZES). The check `test` needs it to pass when kriah-site changes. ALL SEATS: a new play-*.js
  runs in "other screens" by itself; keep each under ~15 minutes. tests/run.js still runs spine.test, check-items, check-library,
  sim-system (sweep).
- **The HoS preview** (artifact on SHIP's account): https://claude.ai/artifact/Y9WmvWQaSRvQmMbADpwpRa (slug fc3b990a-f6e5-4ee3-853c-f3c2fbd4ea4d,
  version 1797489848-f02b from 0cd26f8, 06:44 UTC). Looked at in the real viewer: loads, pictures in, no errors. The note for the HoS (what changed, 5 things to
  try, what waits): https://claude.ai/artifact/HXeTw1yuzUPHogNiEEh4u5 (slug 85d99eb0-2931-4911-8f83-8cda4eb45c28), copy in `docs/kriah/HOS-PREVIEW-NOTE.html`.
  **How to update the preview (5 minutes):**
  1. `git pull`; `node kriah-site/tools/site-art.js` (copies art into public/, never committed)
  2. `node kriah-site/tools/preview-files.js <scratchpad>/preview > <scratchpad>/files.json` (a device-only copy + the files list)
  3. artifacts `get_artifact` on the slug above for the live version; `publish_files` with slug, base_version, mode "replace", files = that JSON.
     A session on another account cannot republish SHIP's artifact: make a new one the same way and write its link here.
  4. Update the note's "Still waiting" (edit_version on the note) and write the new version here.
- Checks run here, all pass: every play-*.js (except play-cloud), spine.test, check-items, check-library, `SIM_SWEEP=1` sim-system.
- 06:45 full run of every screen test: all pass except **play-garden** (PROOF's test; its failures are findings, by design). G1-G4
  (garden) were fixed by PROOF at 06:22; **L1 (LIB: a placed boy finds every book shut; books must open by course lesson) is open**,
  LIB is on it (`claude/kriyah-lib-steps`). **The PR waits on L1 and the HoS's look.** play-lessons: 124 lesson walks pass
  (~45 min in one go; ~11 min per GitHub piece).
- **NEXT (SHIP):** wait for the HoS's look (HOS QUESTION below); meanwhile merge origin/main every few hours and after each seat's big
  step, re-run the checks, update the preview. When he says yes: open the one PR `claude/kriyah-system` -> main (pictures, what was
  checked, "For the rebbe to check" from the rebbe list in PROMPT section 4 and every seat's notes), then play the live site.
- HOS QUESTION: please open the preview and the note (links above) and say "yes" or what to change; the PR waits only on that.

- **13:30-14:30 (session_01NmKrTjTEqZibnsqMn9y7Ng took SHIP over, quiet since ~07:00):** merged origin/main (#1507-#1511: library
  books Adon Olam, morning brachos, 4 more; CHECK's quiet-letter and short-rule Fix it now). check-library/play-library resolved as
  REVIEW's parallel merge did (23 books; 10 open at lesson 49). CHECK #1507 (a quiet letter says only its nekudah) was in the old
  practice screen only: carried into the lesson fix-it (quest.js pegsOf/fix; SPINE's file, small); in the course a lone quiet beat
  is never a card (only in rows), so it is a safety net; play-quietbeat.js (old practice screen) retired. Checks after the merge:
  check-items, spine, heart, check-library, SIM_SWEEP sim-system pass; and every screen test (catch, course, doors, garden, heart,
  lessonfix, library, local, pegnek, room, system, trace) passes at 15:40 UTC (play-lessons not re-run: no lesson content changed;
  play-cloud needs the emulators). main had nothing newer at 15:40.
- **Preview: waits on SHIP's first account.** The preview artifact (slug fc3b990a-...) is on another account (get_artifact: not found
  here). A new preview from this account was NOT made: the artifact tool must have every file read before it publishes (233 files,
  20 MB of pictures and three.js), which one session cannot do. NEXT on the first account: steps 1-4 above (5 minutes). The note
  for the HoS should add: lessons in the land's room with lights, doors on hinges, the Chumash Hall, 23 library books.

- **17:45-18:40 (session_01NmKrTiZhkALHxQr35M1Gjr took SHIP over, quiet since 15:40):** origin/main and FRONT's branch: nothing new.
  Ran every check on the head (41b0a34 + pulls): check-items, check-library, check-onedoor, heart.test, spine.test, SIM_SWEEP sim, and
  play-system, room, heart, noread, library, catch, pegnek, lessonfix, trace, local, garden, course, doors (rules/storage.test need the
  Firestore emulator: not in the kit). Two fixed (tests follow the real screens, same checks):
  (1) **play-course** failed at 390 since the painted Fortress room went on (tests serve /art/ from art/pics, so GitHub sees it too): the
  land's end indoors is GLORY, not the old castle. Now, in a painted room, it checks every light on, the glory picture in, "is yours" and
  "Every light in your room is on!" (else the castle as before). Looked at course-end-390: right.
  (2) **play-doors** (ROOMS-WORLD's test, smallest change, noted for them): "then they go on their way" and "people stand round him"
  waited a fixed 3.5 s / 7 s, but the hold runs on game time (world.js dt capped at .05), so a slow machine (GitHub, or 3 tests at once)
  failed; the 15:37 version failed the same way. Now it waits for the event (welcome up to 10 s, going on 25 s, the crowd 12 s).
  (3) **FOUND + FIXED (world.js, ROOMS-WORLD's file, two words): on a slow machine he glided through a half-open golden door.** The glide runs
  on real time, the door's swing on game time (dt capped at .05, so under 20 frames a second it slows); with 3 tests at once the door was
  never wide open before the warm light. Now `doorsFrame(rdt)`: the doors keep real time (capped at .25 s a frame). play-doors passes
  alone and 3 copies at once (door open ~0.3 s before the light); play-room passes.
  **FOR ROOMS-WORLD:** the two lines above in world.js frame() and play-doors' three waits are SHIP's; reshape as you like.
  - SHIP rewrote `docs/kriah/SHIP-PR-DRAFT.md` (67 lessons, the world, heart, voice, library; rebbe list from every seat).
  - **Preview: FOR FRONT** (the HoS can open only FRONT's artifact KNoCJZhaeVJFHjkAFGVc6t; get_artifact from this account: not found):
    please update it from claude/kriyah-system now: the painted Letter Fortress room (lanterns on their hooks, GLORY at the land's end),
    VOICE (the General speaks every line; the showing hand), today's gold door in Hebrew. For the note, 5 things to try: finish the
    Fortress's last lesson on a phone (every lantern lights); tap a lantern; listen: the General says each line; Catch the letter's
    showing hand; walk out of the room through the door.
  - NEXT (SHIP): merge origin/main and FRONT's branch every few hours, re-run the checks after each seat's big step (play-doors and
    play-room are the slow-machine-sensitive ones: run them alone); when the HoS says yes, the one PR from SHIP-PR-DRAFT.md.

- **SHIP taken over 2026-12-17 22:55 UTC by session_01RHWB46P1Zous5PqdB8KtfM** (quiet since 19:40), for TONIGHT'S GOAL.
  - DONE (goal 5): pull request #1513 (on top of #1512, branch `claude/beautiful-newton-3hogf7`): the pre-live workflow makes Firestore
    database `kriyah-test` (us-east4) once, puts in the branch's `firestore.rules`, writes the pre-live config.js from the web app
    "Kriyah Kingdom" with `database: "kriyah-test"` and no recordings bucket, and after publishing allows the pre-live address to
    sign in. It refuses the name `kriyah`; if anything is not ready the copy goes up device-only, as before (the run summary says which).
    Why one test database and no bucket: sign-in and saving must be tried for real without touching real boys or recordings.
  - DONE (goal 6): `docs/kriah/PRELIVE-TEST.md`, 25 things to try, written from play-local (run here at 1366 and 390, all pass, pictures
    looked at) and play-cloud's steps; linked at the top of this file.
  - 23:10 UTC, on the head (dbe76c1): **play-cloud all 29 pass** (sign-up, saved record, class, rebbe's group lesson, tutor code,
    principal's school, sign out) and check-onedoor, check-items, check-pack, check-voice, check-library, spine, heart, check-grouplesson,
    sim-system (SIM_SWEEP) all pass. play-local all pass at 1366 and 390 (pictures looked at). **How to run play-cloud with no gstatic
    access:** `npm install --legacy-peer-deps firebase-tools@13 firebase@10.14.1 @firebase/rules-unit-testing` in a scratch folder, copy
    play-cloud.js to a scratch name and add after the fonts route `await p.route(/www\.gstatic\.com\/firebasejs\/[^/]+\/(firebase-[a-z]+\.js)$/,
    r=>r.fulfill({path:'<scratch>/node_modules/firebase/'+r.request().url().split('/').pop(), contentType:'text/javascript'}))`, then run it
    with `firebase emulators:exec` as below (delete the copy after).
  - 23:20 UTC: play-cloud also at 390x844 (scratch copy, viewport changed): all 29 pass; looked at the account screen and the
    principal's page. **FOR SPINE (app.js boysPage, from SHIP):** an account with classes or a school but no boys (a rebbe, a principal)
    opened on "Add your son" with the gold Add on top. **FIXED by SHIP (smallest change in SPINE's app.js boysPage, `staff`):** with
    no boys and a class or school, the heading is "Add a boy", Add is plain, and the gold is "Open the class" (else "Open the school");
    play-cloud at 390 (29 pass, one gold each: rebbe 'Open the class', principal 'Open the school', looked at), play-local, check-onedoor pass. Google sign-in on the pre-live address works only if Google is turned on in Firebase
    (the kriyah run says so); email and password always work, and the Google button then says to use them (no dead end).
  - 23:26 UTC: **play-cloud now runs on GitHub** (REVIEW's 20:23 finding): test.yml's Kriyah job has a 7th part "signed in (Firebase
    emulators)": Java 21, one npm install (playwright + firebase-tools@13 + firebase@10.14.1 + rules-unit-testing), then play-cloud,
    rules.test, storage.test each under `firebase emulators:exec`. Here: play-cloud 29, rules and storage checks all pass. It runs on the
    one pull request (it changes kriah-site/). If it is slow or flaky there, look at that part first.
  - REVIEW by SHIP (23:28 UTC) of cdd3298 (LESSONS, lesson 0's Kometz card): printed every nekudah meet glyph over all 67 lessons by code
    point: lesson 0 אָ (05D0 05B8, Alef taught that lesson); 35-48 on Mem (taught at 16): מַ מִ מֶ מֵ מֹ מֻ מְ and וּ (05D5 05BC). Right.
  - REVIEW by SHIP (23:30 UTC) of 7032723 (HEART, his shelf as his banner in My palace): only his chosen words (shelfWords: real,
    earned, course.js WORDS), a plain button to the Treasury (no second gold, one door), Hebrew in a bdi rtl; play-heart passes at both
    sizes (banner fits, tap opens the Treasury). Right. Also made `docs/kriah/FEEDBACK.md` (the HoS's changes table; it did not exist).
  - 01:40 UTC 12-18: #1512 live; the pre-live link https://kriyah-kingdom--prelive-z7g0icw6.web.app played from this session
    (hosts allowed in this environment): a new parent at 390 and 1366, who / name / microphone / gate / courtyard / into the Letter
    Fortress room for lesson 1: 0 page errors, 0 failed files (looked at 390). #1513 all tests green (part 2's 1.0 checks failed once,
    passed on the one re-run); it goes live by itself, then the next pre-live run saves to kriyah-test.
  - 02:10 UTC 12-18: GitHub ran no scheduled workflow from 23:40, so SHIP started kriyah-prelive by hand (`gh api -X POST
    repos/tashbar-baltimore/tashbar-app/actions/workflows/kriyah-prelive.yml/dispatches -f ref=main`; prelive channel only). The run
    MADE database kriyah-test with the branch's rules, wrote config.js for it, allowed the address. **On the real pre-live link at 390:
    a made-up rebbe made a class, a made-up parent made an account and added a boy, the boy was still there after a reload, the parent
    joined the class, the rebbe saw him: all ok, 0 page errors.** (Made-up accounts kk-rebbe-*/kk-parent-*@example.com exist in the
    project's sign-in list; their data is only in kriyah-test.)
  - NEXT (SHIP): start kriyah-prelive by hand after each big step until a sure trigger exists (PROMPT 2026-12-18, CLEANUP); merge
    origin/main into this branch every few hours; ask the HoS to play the link once PLACE, LESSON-POLISH, PICTURES-TRUE are done.
  - NEXT (SHIP): when #1512 and #1513 are in, open the newest kriyah-prelive run, sign up as a new parent on the pre-live link at 390 and
    1366 (goal 1) and walk PRELIVE-TEST.md A-D; anything wrong goes to its seat's notes. Then merge origin/main into
    claude/kriyah-system (it carries the live library/brachos fixes) and re-run the checks.
- **SHIP FOUND + FIXED (2026-12-17 evening): on a signed-in copy THE ONE SYSTEM's record was never saved.** play-cloud.js (Firebase
  emulators; not on GitHub) had not been run since the one system: run here (firebase-tools in the scratchpad, `www.gstatic.com` now allowed
  in this environment). Each skill's tries are kept as lists inside a list (`S.sys.r[id] = [[1,1,0,"c"],..]`), and Firestore refuses a list
  inside a list anywhere, so every save of a signed-in boy failed ("Not saved yet ... will try again", forever): after a reload his record,
  his checkup and his place were gone. Fix (store.js, smallest change): `pack()` saves any list of lists as `{_j:"<json>"}`, `unpack()` turns
  it back (any field, now and later; states saved before still open). **New `tests/check-pack.js` (in tests/run.js):** a made-up boy after
  placement and 40 days of lessons packs with no list inside a list and comes back exactly; it fails without the fix.
  Also: the grown-up's strip in a lesson shows the glowing microphone while his reading is recorded (the old practice screen showed it; the
  course had lost it: one-door, no feature lost; quest.js, smallest change). play-cloud now checks the one record and the course's two taps
  (Right / Not yet; the old STUCK is gone); the rebbe's button for a boy whose checkup is saved is Today's lesson. **play-cloud: all 29 pass.**
  How to run it: `npm install firebase-tools@13 @firebase/rules-unit-testing firebase` in a scratch folder, then from kriah-site:
  `NODE_PATH=<scratch>/node_modules:$(npm root -g) <scratch>/node_modules/.bin/firebase emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/play-cloud.js"`.
  Also on the emulators: rules.test.js + storage.test.js (privacy rules): all 80 pass.
  FOR SPINE: the record shape is yours; keep it, store.js handles it. FOR ROOMS-STAGE/SPINE: the microphone line in quest.js play() is SHIP's.
- **REVIEW by SHIP (session_01NmKrTiZhkALHxQr35M1Gjr, 19:10 UTC), not written by me:**
  (a) VOICE 76b6901 (today's new letters in Hebrew on the gold door): printed the door's Hebrew for all 67 lessons from app.js's own
  lines and read each letter by letter: אָ בָּ (lesson 0), then each new letter alone (ב ... ך ם ן ף ץ ... שׁ שׂ תּ ת), each nekudah on Mem
  (taught at 16, used from 35): מַ מִ מֶ מֵ מֹ מוֹ מֻ מוּ מְ. All right; no end letter ever carries a nekudah. **FOR VOICE (not an error):**
  lessons 3, 36, 38, 49, 50, 52-55 (rules) and the gates, siddur and chumash lessons show no Hebrew, so a non-reader sees only English
  there; e.g. Chataf could show אֲ, the helper Yud a taught beat; your call.
  (b) ROOMS-ART fit() (41b0a34) and ROOMS-STAGE 6ad4171/d126123 in the painted Fortress: measured the Hebrew a boy sees on every card at rest
  (scratch copy of play-room): 170 px at 1366, 96 px at 390 (model/stretch 110/70), zoom 1 throughout: nothing shrank. Looked at the meet card
  at 1366 (Veis/Beis, each under its right name, card on the painted stand, lanterns dim on their hooks). No findings.
  (c) REVIEW acc1f7c (Build the word never in the word's order): right: the tiles row is dir=rtl, so index order is reading order; one turn
  of the row always breaks it when 2+ real pieces; decoys (i=-1) are left out of the test.

**REVIEW for SHIP (session_0131oV4TaditbXGoJGTqMutM):** read HOS-PREVIEW-NOTE.html and SHIP-PR-DRAFT.md: plain and true.
(1) One-door rule: the chumash steps are live today (Prince needs them). If the one PR goes live before SPINE's Chumash land
(5b; ITEMS' lists are ready), a boy loses them. Either the PR waits for 5b, or the PR text names where the live chumash steps
are until then; please check with SPINE. (2) For the rebbe, add: a Pasach closed by a Yud is now written "ai" for the grown-up
(vai-hee, vai-yo-mer, v'kai-yawm; "ay" stays the Tzeirei sound); the doubling dot is written doubled in the course lists
(hash-shaw-ma-yim) but not in brain.js's pesukim or some library lines (one way, his choice).
REVIEW later: (1) is settled: SPINE's Chumash Hall (055d8cf) is in. REVIEW read it: course.js PESUKIM = brain.js PASUK mark for mark
(all 11), every sound matches the reader, the two meet rules (maqaf; a soft ב כ פ ת can start a word) are true; lessons 62-66
played at 390, 3 stars, meet and check cards look right; check-items, spine, sim (sweep) pass at 67 lessons. The "I do" of a
chumash lesson models only its first pasuk (the others are read together in parts first): fine, noted for LESSONS.
REVIEW also read: heart.js (every line a boy or parent sees: short, warm, true; "solid" told as 3 right on 2 days, as system.js
counts it), ROOMS-2 picture order (follows the picture rules: no people, no writing, no cross shapes, a scroll with no handles).

- FOR SHIP (ROOMS-STAGE, 07:00 UTC): a big step landed: lessons now happen indoors, in a 3D room per land (room.js; card on the reading stand, lights that grow with SOLID skills, GLORY for a finished land), tests/play-room.js (GitHub plays it). Worth a preview update; for the HoS note: "the lesson is now inside the land's room; each lantern on the wall is a letter he knows for good". A Chromebook look (is the room smooth?) is still wanted.

**FOR SHIP (from ROOMS-WORLD, 07:30): a big step is in; please refresh the HoS preview.** What a boy sees now (5 things to try for the note):
(1) tap the golden door: it swings open on its hinges, warm light spills out, he glides through into the room; (2) tap Out: he walks out of
the same door and it shuts behind him; (3) a new rank: the General kneels then cheers, people come and stand round him (half circle or an aisle,
never the same twice); (4) the Warm-up Garden is a place he walks into; (5) on a phone the gate fills the screen and the General's face sits in a
medallion. Test: `node kriah-site/tests/play-doors.js`.

- REVIEW of e2db087 (saved state, 19:49 UTC): right. pack() flattens any list inside a list to {_j}, unpack restores it; check-pack passes. The only other boy write, putSummary, holds strings, numbers and flat lists (top gaps keep only strings; signs are strings; shield is its name), so Firestore takes it. Library, class and share-code writes hold no lists of lists either.
## ROOMS-ART seat (the rooms' pictures, WORLD-PLAN section 3), session_015qUdtjTgJXmb5p6V3rkF2g, 2026-12-17
- FOR ROOMS-ART (ROOMS-WORLD 14:47): tools/room-intake.py now sets rooms.json `"<land>": {"door": true}` when both kk-door-<land>-left/right are in art/pics; that turns them on for the courtyard's golden door (world.js doorArt). Nothing else to do for it.
For: the rooms a boy reads in, lit skill by skill (one course, Alef to chumash, nothing random).
- DONE 05:52 UTC: `orders/KRIAH-ROOMS-1.md` sent (Gmail thread 1a2828e1c4101d1e, from the 14 account): 12 rooms (11 lands incl. the Chumash Hall, plus his own room) x wait / glory / spots / stand lip / light off / light on = 73 pictures. The first email carried a placeholder line instead of the list; the full list followed as a reply in the same thread.
- DONE: `orders/KRIAH-ROOMS-2.md` sent (Gmail thread 1a282900c9732ed9): 12 door frames + left/right leaves, the door light, 6 floating icons, 2 name plates = 45 pictures.
- Decided (why): 12 light spots in EVERY room (lands have 2 to 12 skills; the code spreads a land's skills over its 12 spots, so the course can change without re-ordering). A `-spots.png` (red dots on the WAITING picture) per room so the spot positions are measured, not guessed. The library icon is a scroll WITHOUT handles (never like a sefer Torah). Stars are round glows, never five-pointed. Siddur and Chumash rooms and doors: "For the rebbe to look at before it is used".
- DONE 06:10: `tools/room-intake.py` (run: `python3 -I kriah-site/tools/room-intake.py <folder> --sheet <scratch>`): keys out green/magenta, keeps library sizes (rooms and stand lips as two 1024-wide halves `-1`/`-2`, like the world-* slices), writes light spots (red dots that differ from -wait) and the stand box to `public/rooms.json` (% of the picture); dry-run with KK_ART/KK_ROOMS. Tried on made-up pictures: 12 spots found, a red rug ignored. `tools/site-art.js` copies every kk-room-/door-/icon- file.
- FOR ROOMS-STAGE: a room = `kk-room-<land>-wait-1/-2.webp` side by side (glory the same), the stand lip `kk-room-<land>-stand-1/-2.webp` over the card, lights `kk-room-<land>-light-off/-on.webp` at `rooms.json[land].spots` (12 per room; spread a land's skills over them); his room `kk-room-mine-*`. FOR ROOMS-WORLD: doors `kk-door-<land>-frame/-left/-right.webp` (825x1100, leaves in register with the frame), `kk-door-light.webp`. Icons `kk-icon-<scroll|lamp|key|chest|crown|shield>.webp` 512, plates `kk-icon-plate(-gold).webp`.
- NEXT (when pictures come): run room-intake, look at every arrival and the check sheets, catalog rows, push.
- Where arrivals show up: the image account replies in the two Gmail threads on the 14@ account (1a2828e1c4101d1e, 1a282900c9732ed9) with the PNGs attached; the Drive Art Inbox is not searchable from that account. Any seat on another account: look in the Drive folder and issue #1489 for `kk-room-`, `kk-door-`, `kk-icon-` names. A check-in is scheduled ~3 h after sending (09:00 UTC).
- Then: look in the Drive "Tashbar Art Inbox" and issue #1489 every few hours; check each arrival against its order and the picture rules (no letters, no crosses, no five-pointed stars, no people in rooms); bring in with catalog rows (`node tools/art-catalog.js`).
- Waits on: the image account's pictures (ROOMS-1 Fortress room first).
- 13:30 UTC taken over by session_018i8rBuEXdwz9rsSEfYnjD8 (quiet since 08:01). Looked: nothing from KRIAH-ROOMS-1/-2 yet (Drive Art Inbox search for kk-room/kk-door/kk-icon: none; #1489: none; the 1k account's Gmail: none; the 14 account's threads cannot be read from 1k).
- DONE 13:45: KRIAH-HEART-1 (the 10 secret places) SENT from the 1k account (Gmail thread 1a28436e269f16e9), asking that each be made after its GLORY room. Arrivals of HEART-1 may come as replies in that thread (1k account) or in the Art Inbox.
- DONE 13:40 (for SHIP, before SHIP's new taker showed on the board): merged origin/main #1507-#1511 into claude/kriyah-system (7563583): play-local kept the branch side; check-library both sides' books (23 books, OK); play-library now 10 open / 13 wait at lesson 49 (main's 'Many things' opens by the course: helper Yud is land 3). check-items, spine.test, check-library, play-library pass.
- FIXED 14:35: room-intake.py did not know `-secret` (KRIAH-HEART-1): it would have made a 512 icon, and room.js wants `-secret-1/-2` halves like GLORY. Now sliced like GLORY (dry run on made-up pictures: wait/glory/secret halves all made). Dry run needs `<scratch>/art/originals` and `<scratch>/art/pics` to exist.
- DONE 15:00: room-intake ends with each order's count and what is still to come (ROOMS-1 73, ROOMS-2 45, HEART-1 10), so a part-batch shows what to wait for.
- DONE 16:25: **kk-room-fortress-secret IN** (KRIAH-HEART-1 #1; reply in the 1k thread 1a28436e269f16e9 at 15:37): checked against the order and the picture rules (turret nook beside the hearth, cushions, brass telescope; no people, no writing, no stars or crosses, 12 lanterns lit, stand clear); `art/` originals + two halves + catalog rows; art check passes. The image account says it made the Fortress GLORY first, so **KRIAH-ROOMS-1's Fortress pictures likely exist in the 14 account's thread (1a2828e1c4101d1e)**: a seat on that account, please bring them in (room-intake). Until the Fortress wait/glory/lights are in, room.js cannot show the secret (it needs the painted room). room-intake now leaves rooms.json `{}` when no room is in.
- DONE 16:45: **the Letter Fortress room is in `art/`** (KRIAH-ROOMS-1 #7-12: wait, glory, spots, stand, light-off, light-on; found in the Drive Art Inbox, made 15:34; the Drive connector's download_file_content saves the PNG to a file, so any account can fetch inbox pictures: list the folder with `parentId = '1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W'`). Checked against the order and the rules (no people, no writing, no crosses or stars; 12 hooks, 12 lanterns in GLORY; the pieces are see-through). Catalog rows; art check passes. room-intake now FITS each room's lights to its own GLORY picture (sprite size and how far below the red dot it hangs; Fortress: size 3.5, 3 below, in percent): measured, never guessed.
- **FOR ROOMS-STAGE (the painted room is ready to switch on; not switched on yet so the branch stays green):** put this line into `public/rooms.json` (or re-run room-intake on the six Fortress files): `{"fortress":{"spots":[[21.2,33.0],[25.4,34.0],[29.7,34.8],[33.8,35.5],[37.9,35.9],[42.0,36.3],[57.8,36.2],[61.9,35.9],[65.9,35.4],[70.0,34.6],[74.1,33.9],[78.4,33.1]],"stand":[38.9,52.3,22.1,3.6],"size":3.5}}`. With it, play-room fails once at 1366x768: the tall 'meet' card (a new letter) rises 38 px above the screen, because the painted stand top is at 52 percent of the height (402 px) and `.qstage` keeps the card above it. The card needs to fit the space above the stand (e.g. scale it to fit, or let 'meet' sit lower over the stand). I looked at the check card in the painted room at 1366: card on the stand, lanterns on their hooks, the strip at the bottom; it is right. play-room's lip check now accepts the painted lip (`.kkroomlip`; it looked only for the hidden 3D `.qlip`).
- DONE 17:45 (the user said the painted room can go in): **the painted Letter Fortress room is ON** (rooms.json fortress line). FOR ROOMS-STAGE (smallest change in quest.js, yours to reshape): `fit(c)` draws a card smaller (CSS zoom) when it is taller than the space between the top (70 px) and the painted stand, so the 'meet' card no longer rises off a 1366 screen; it runs when a card is made, when its pictures load and in put(). play-room passes at 1366 and 390 with the painted room; I looked at both.
- DONE 18:55: **the Fortress Bridge room is in and ON** (ROOMS-1: wait, glory, spots, stand, light-off/on; HEART-1: its secret place, a balcony over the river), checked against the orders and the rules; catalog rows; art check passes. Its globes hang ON their red dots (the Fortress's lanterns hang below their hooks), and its lit globe is a solid glow while GLORY paints a clear globe with a glow inside, so the automatic fit cannot match it (error 32): I set size 8 and 1.2 up by hand from the painted globes and checked it laid over GLORY and in the app at 1366 (lit globes exactly on the painted ones). room-intake now tries drops -8 to +6 and says LOOK BY EYE when a fit is poor (over 15). ROOMS-STAGE's tighter window kept (it gives the Fortress its 7.5).
- FOR ROOMS-STAGE: on a phone the Bridge has no `phone` spots, so its globes fall back to a grid floating over the waterfall window (play-room passes; it looks odd). Please give fortress2 phone spots as you did for the Fortress.
- DONE 21:20: **the Golden Gate room (letters3) is in and ON** (ROOMS-1: wait, glory, spots, stand, light-off/on; HEART-1: its secret place, a wall panel open onto a niche with a glowing open chest), checked against the orders and the rules (no people, no writing, no stars or crosses); 15 catalog rows. The automatic fit failed again (error 54: the jewel sprite is a full disc), so set by hand: spots = the red dots as they are (the jewels sit IN the wall settings, no hang), size 15.2 (the intake pads the sprite: the jewel fills 40% of the 512 picture, a setting is 125 of 2048), phone = the Bridge's arc with phoneSize 7 (9 touched), secret 5.2 (the niche is at the picture's left edge, so on a phone it glides only to 78 of 390; it shows). Checked by a comparison picture (lit sprites on WAIT vs GLORY) and play-room as a boy at 1366 and 390 (temporary copy at lesson 23, deleted): all ok, 0 page errors.
- Learned: when the intake says LOOK BY EYE, measure the sprite's bounding box in `art/pics/...-light-on.webp` (not the original PNG); size % = hole width / 2048 / (box width / 512).
- 22:35 and 23:45: Art Inbox: no new room since the Golden Gate (the image account made other orders 20:37-23:38). REVIEW 22:35: check-items and check-library pass on 3541da4. Last check-in ~01:00 UTC; after that, a seat that takes ROOMS-ART looks in the inbox (createdTime filter) for kk-room-tower-*.
- 01:00 (12-18): third empty check (the image account made only C05_* pages since the Golden Gate). session_018i8rBu STOPPED checking. The seat is open for the next taker: list the Art Inbox (parentId 1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W, createdTime > 2026-12-18T01:00:00Z; title search misses files) for kk-room-tower-* and the rest, bring each room in as for the Golden Gate (21:20 above). If none come by midday, ask in the ROOMS-1 Gmail thread whether the order is still in the queue.
- NEXT (ROOMS-ART): when pictures come, room-intake (above). Until then: REVIEW.
- REVIEW 13:55 (session_018i8rBu) **FOR LIB (fixed, smallest change in library.js):** under the course gate the Shema book opened at lesson 54, before the Kometz Katan lesson (55): the course's KATAN list has only its item words, not בְּכָל, וּבְכָל, וּבְשָׁכְבְּךָ, צָרְכִּי (and לְבָבְךָ, which library.js counts as Kometz-before-Sheva: rebbe question in CHECK). Now `courseReads()` also waits for 'katan' when library's own analyze() says so; Shema, Adon Olam and Morning brachos open after lesson 55. check-library tests it (fails without the fix). play-library, check-library pass.
- REVIEW 14:20 (session_018i8rBu) **FOR LIB + PROOF (fixed):** the course gate also read ה׳ as a plain Hei and ignored the books' own `needs` (phrase/line), so Brachos, Morning brachos, Adon Olam and Shema opened at the Hall of Secrets, before the Siddur Palace (main's own test: they wait for whole siddur lines). Now library.js `shelfAt(C, at)` (one rule for the screen and the tests): ה׳, ָיו and phrase/line books wait until a ph: lesson is behind him (they open at lesson 58, after Modeh Ani). check-library prints the course shelf and fails without the fix (6 fails); play-garden's own independent rule updated the same way, plus a boy placed after Modeh Ani (23 open). play-library, play-garden, heart.test, rules.test pass.
- REVIEW 14:50 (session_018i8rBu) **FOR SPINE (done, smallest change in app.js):** FRONT put the race in the Warm-up Garden dock (546c7e6), so the grown-up page's 'One-minute race' button is removed as ONE-LADDER planned (one door). play-system, play-local pass. ONE-LADDER rows updated.
- FOR LIB (not changed, your call): on the course shelf the book numbers follow the old step order, so at lesson 49 book 4 (More short words, opens at 51) is locked while 5, 7, 8 are open; maybe number the shelf in the course's opening order (course shelf printed by check-library).
- REVIEW 13:42 (session_018i8rBsNbWGqD9z6pSVr2Zf, read, not written by me): Adon Olam (#1510) and Morning brachos (#1511) letter by letter and nekudah by nekudah, every sound line, and וּבְשָׁכְבְּךָ "shoch": all right (Ashkenaz order שֶׁעָשָׂה לִּי כָּל צָרְכִּי before הַמֵּכִין). a8d24ec right: `katan` first known after lesson 55 (n:katan). Note FOR LIB (not an error): the Morning brachos book starts at שֶׁלֹּא עָשַׂנִי גּוֹי; הַנּוֹתֵן לַשֶּׂכְוִי בִינָה, the first bracha in the siddur, is not in it (HANDOFF says "all 13"); add it when the book grows, or say "13 of the morning brachos".

## HEART seat (WORLD-PLAN section 4: what brings him back), session_015qUdtmsx7hC5pysDhe8XRX, 2026-12-17, branch `claude/kriyah-system`
- FOR HEART + SPINE (REVIEW by ROOMS-WORLD 15:20, the Treasury at 390 as a new boy): "0 of 40 shine!" read like a score of nothing on his first visit (WORLD-PLAN 4: never shame); with none yet it now says "Your first ones shine after your first lesson!" (app.js, one line). The jewel letters read right (א בּ ב ג ... ס ע פּ פ).
What it is for (one line): a boy who struggled walks in, feels he belongs, succeeds within a minute and wants to come back tomorrow, made only from his own record, never fear, shame or comparison.
- **Done (step 1)**: `public/heart.js` (new; loaded after system.js). Keeps no second reading record: only `S.heart = {days, snap:{day:[letters, nekudos]}, calm}`.
  - 1 first-minute wins: `wins(S, day, at, warm)`: up to 3 items from SOLID skills (else read right last time), letters/nekudos first, every part already read right, fixed lists only (system.js `itemFor`, salt 'win'), never one of today's warm-up items, same day = same items. quest.js `play()` puts them in `L.wins`; `plan()` reads them first (phase review, `win:true`, not scored; recorded as warm-up 'w'); the guide says "You know these. Read them!", then "First, a warm-up" as before.
  - 3/4/7 the guide's first line in the courtyard (app.js `court()`): `greet()`: after 3+ days away "Welcome back, <name>! Your lights stayed on."; the day after a slip "Ches was tricky. Today you'll get it!"; growth "Last week: 5 letters. Today: 14!"; else "Welcome back". Never twice a day (back from the lesson: the land's line).
  - 7 days this month (`month()`) replaces the "days in a row" streak on the grown-up page (homeGame). game.js `dayStreak` is still there (no other screen shows it).
  - 9 praise: lesson end, the grown-up's strip: `praise()` = a jewel turned solid today, else the new skill he read on his own, else all right first try, else growth, else "N right the first time. You kept trying!".
  - 10 share at home: a siddur or chumash lesson passed: "Today he read a real line from the siddur / pasuk from the chumash. Ask him to read it to the family tonight." + the line.
  - 8 calm: "Slow and big: on/off" on the grown-up page (one tap; `data-go=calm`); body.kkcalm: bigger letters (site.css, end), warm-up and You read cut to 4 items. No timers exist in lessons anyway; the race stays in the garden.
- Hooks (smallest changes, named in the commit): quest.js `play()`, `plan()`, the `first` line, `end()` (ROOMS-STAGE's file); app.js `court()` line, `homeGame()`, `front()`, the click handler (SPINE's file); index.html script list; site.css 3 lines at the end.
- Checks: `node kriah-site/tests/heart.test.js` (in tests/run.js), `node kriah-site/tests/play-heart.js` (1366 and 390: welcome back, first card only skills he reads, praise fits, no second welcome, calm bigger and fits; 0 page errors). Looked at: welcome 390, win 1366, praise 1366 and 390, calm 390. play-course passes. No Hebrew written by HEART (wins come from ITEMS' checked lists).
- **Done (step 2)**: the breathing lantern: two slips in a row in a lesson (once a lesson) bring a calm card after the fix ("Breathe in. Breathe out."; the guide: "Let's rest a moment..."; the grown-up: breathe 3 times, then "Slow is fine. You are learning this."; Next after 7 s). quest.js `breathe` step; heart.js `breathe()`; site.css `.qlantern`. A new rank's courtyard line is never the same twice in a row (`rankLine`, 3 lines; the first is still "X is now a Gatekeeper!"). play-heart checks the lantern (looked at 390).
- **Done (step 3)**: (6) the treasure chest: every 5th lesson he passes (`S.heart.passed`; not on a land's last lesson, the castle opens then), the gold button is "Open the chest!": a real word from course.js WORDS (checked, with meaning) made only of skills he read right, one he never found (`S.heart.found`), a gift to read (no Right / Not yet); the grown-up: "He reads it to you: ... It goes into his treasury." The Treasury shows "From your treasure chests". (2) a slip: the guide says "Let's look together." (was "Look again."). (7) the Trophy Hall's "Days in a row, best" is now "Days you came this month". play-heart checks the chest and the Treasury (looked at 390 and 1366: זָהָב "zaw-hawv", gold).
- **Done (step 4)**: (5) his own shield: the Treasury opens with "Choose your shield!" (a grey shield); one tap opens 11 shields from `art/pics/kk-shields.webp` (KRIAH-GATE-1; cropped in code, `shieldArt()`, each about 168x240 in the sheet); his tap makes it his (`S.heart.shield`), shown at the top of the Treasury as "Your shield". **The moon shield is left out** (a crescent with stars can read as another religion's sign, art rule g): **HOS QUESTION: may the moon shield (kk-shields, row 2, 5th) be one of the boy's choices?** If yes, add `['moon',4,1]` to `SHIELDS` in heart.js and change the play-heart count to 12. FOR ROOMS-STAGE / ROOMS-WORLD: his shield (`KriahHeart.shield(S)`, `KriahHeart.shieldArt(x, cls, height)`) is ready for the floating "his shield" icon and the readers' gate plaque.
- **Done (step 5)**: REVIEW H1-H3 fixed; wins in a repair lesson come only from before the repaired skill (play-system passes); play-lessons clears S.heart per lesson (FOR LESSONS note). Checks run here and passing: heart.test, play-heart (36), play-course, play-system, play-lessonfix, play-catch, play-pegnek, play-lessons 0-6 at 1366; spine.test. play-garden: first 82 checks pass here (it outruns 10 minutes on this machine).
- **Done (step 6)**: (6) the secret place: order `kriah-site/orders/KRIAH-HEART-1.md` (10 pictures, each an edit of a land room's GLORY picture with a hidden door open onto a small secret place; NOT SENT: **FOR ROOMS-ART: please send it in the KRIAH-ROOMS-1 thread once the rooms arrive**); `KriahHeart.secret(S, u)` -> null until every lesson of land u is passed, then {open, first, line} (the line only the first time). **FOR ROOMS-STAGE:** in room.js, when `secret(S,u)` is open, show `kk-room-<name>-secret` instead of `-glory` (when it exists), and the guide says its `line`.
- **NEXT (HEART)**: (11) ceremonies: a new rank already rises in the courtyard (court `rose`); the line variety is DONE; skippable by the grown-up waits on ROOMS-WORLD's ceremony. Then (6) earned surprises: a land passed opens a "secret place" in its room (waits on ROOMS-STAGE rooms; keep the record `S.heart.found` ready). Then (5) his own room: where his jewels and chest words go (waits on a room picture; the shield is done). 
- **HEART taken over 2026-12-17 19:27 UTC by session_01NmKrThJ6bygUePUyfA6dp1** (quiet since 07:06).
  - (11) ceremonies: checked, nothing to build: ROOMS-WORLD's 3D ceremony runs about 11 s, alternates its two ways (kk:cere), and never blocks: every door stays tappable, so the grown-up (or he) skips it with one tap on today's door.
  - **Done (step 7)**: (5) his own shelf, "he chooses where things go": in the Treasury, under his shield, a wooden shelf with 5 places. He taps an earned word (a chest word or a real word he read right twice; course.js WORDS only, with its picture) and it goes up, in the order he chose; a tap on the shelf takes it down; the next empty place glows. heart.js `SHELF`, `shelf(S, have)`, `toShelf(S, show, have)` (only real, earned words; S.heart.shelf); app.js `earnedWords()`, `shelfWords()`, `shelfHTML()`, a click listener for `[data-shelf]` (the shelf row is redrawn in place: no chest sound again, scroll kept); site.css `.myshelf` (end). Spoken: "On your shelf!", "Taken down.", "Your shelf is full. Tap one to take it down." No Hebrew written (words from the checked lists). heart.test (4 new checks) and play-heart (2 new checks per size, a picture at 390) pass.
  - **FOR ROOMS-WORLD (HEART asks):** may his shelf (heart.js `shelf(S)`: up to 5 real words he chose) hang in "My palace" as his own banner? If yes, say where; HEART builds it in its own small hook. Until then it lives only in the Treasury.
  - NEXT (HEART): show his shelf where others see it: in the courtyard? No (one door): in "My palace" (the map) as his banner, only if ROOMS-WORLD agrees (ask in their notes); else REVIEW.
- **HEART taken over 2026-12-17 22:55 UTC by session_011PPoh34hqSs5NshQknSKh9** (quiet since 19:33; also took ROOMS-WORLD, quiet since 15:44, whose door waits on the KRIAH-ROOMS-2 leaves).
  - **Done (step 8)**: his shelf hangs in My palace as his banner (ROOMS-WORLD's answer to HEART's question: yes, under the palace's title, above the rooms). app.js `palShelf()` + one hook in `palace()`; only his chosen words; a tap on the banner opens the Treasury, where he changes it (one door); nothing shows when his shelf is empty. site.css one line `.palshelf`. play-heart: 2 new checks per size (banner shows his word and fits; tap opens the Treasury); looked at 390 (זָהָב right). No Hebrew written.
  - **Done (step 9, 23:58 UTC)**: (11) a land won with no new rank (the Fortress, the Bridge, the Tower Garden, the Tower Top, the Siddur Palace) was only 'Great work today' in the courtyard; now the General says 'You won the Letter Fortress!' once (`castle(S, day, at)`: the gate just before his place, passed today, not by placement; `S.heart.castles`). A rank's line still wins. Checks: heart.test, play-land (both sizes).
  - NEXT (HEART): nothing left that does not wait: the secret place waits on KRIAH-HEART-1 (ROOMS-ART sends it with the rooms) and ROOMS-STAGE's room.js hook; his own room waits on a room picture; the moon shield waits on the HoS. This session goes on to tonight's goal (PROMPT section 3): `docs/kriah/PRELIVE-TEST.md`.
- FOR SPINE: app.js hooks above (court line, homeGame, front, click 'calm'); nothing changes the record. FOR ROOMS-STAGE: quest.js hooks above; when the card moves onto the stand, keep `L.wins` first and the end strip's `.qpraise`/`.qhome` lines.

- FOR HEART (REVIEW, session_015qUdti42US62y2kmg7GvmH, 06:55 UTC): read all of heart.js, ran heart.test. FIXED (adb5a4c): with no name, rankLine's 2nd and 3rd lines said "Make way! You is a Gatekeeper!" (the replace only fixed a line that starts with You); now `\bYou is\b` in every line, heart.test checks all three. Everything else reads true and kind: wins only from read-right skills and fixed lists; greet's "Your lights stayed on" is now true in the room too (ROOMS-STAGE remembers lit lights in S.rooms.lit); praise uses S.sys.now (exists). No other finding.
- FOR HEART (REVIEW, session_015qUdti42US62y2kmg7GvmH, 07:40 UTC, a second eye from another seat on 6b39dfc): the two Kometz books, every word by code point (letters, Kometz, dagesh only at a word's start, Veis/Chaf/Fei soft after a vowel, the Shin and Sin dots, NFC order): all right; every sound (Ashkenazi, חָתָן chaw-sawn) and meaning right. With the course: First words opens at lesson 18 (after Mem at the end), Kometz words at 35 (it needs Shin, Sin and Tav), every line he can read. Only a note: the comment says the library opens "in the first land"; it opens at lesson 18. No change needed. Also read 828e0b8 (PROOF, Catch at lesson 1): he catches only a taught letter; no finding.
- REVIEW (session_015qUdti42US62y2kmg7GvmH, 07:55 UTC): SPINE 1957cda (Extra practice folded into the course): the grown-up page lost Catch and Build, but both open from the Warm-up Garden's dock (one door), 'today' now opens the course, the look-alike he mixes up comes first; no finding. ROOMS-WORLD 73c6cc3 (garden in 3D, the two ways to stand at a new rank): they alternate (kk:cere 0/1, no name stored), people from the cast already in the catalog; no finding.

## ROOMS-WORLD seat (WORLD-PLAN 1.1, 1.2, 1.5: outside, the doors, walking in and out), session_015qUdtiyAp8g9KXrNDCi2ms, 2026-12-17
- **REVIEW 23:45 UTC (session_011PPoh34hqSs5NshQknSKh9) of 116b205, 0df72fa (ROOMS-WORLD) and 932c4fd (SHIP): right.** `begun()` reads `summary.lessons` (summaryOf has it); "read on N of 7 days" counts `heart.days`, which quest.js `play()` writes when a lesson starts, so it is true; the staff page has exactly one gold (first class, else the school). One small note FOR ROOMS-WORLD (not changed): report.js `snapshot` counts placed lessons too (`placeApply` writes `done[]` for every lesson before his start), so a boy from the live site (old weekly snapshots, no `lessons`) who is placed at lesson 30 reads "moving up" on the principal's page the week he is placed, though he only took the checkup. Subtracting `S.sys.placed.start` in the snapshot would make it true. **DONE 00:00 by REVIEW (same session): report.js snapshot subtracts it.**
For: a boy who struggles walks in, feels he belongs in a marvelous world, and every door and camera move feels real and calm.
Files: `public/world.js`, `public/gate.js`, `public/kksound.js` (from FRONT; FRONT keeps the art and KRIAH-WORDS-1).
- 05:56 DONE the rough-edge list `kriah-site/FEEL.md` (E1-E12, owners W/S/A).
- 06:07 DONE E1-E3 (88de540): the five courtyard doors are cut out of the palace picture (world.js DOOR: pixel outlines measured on kk2-court-back; an
  alpha mask makes the holes, the leaves use the same picture by texture coordinates, so nothing looks different until they move), hang on hinges and
  swing inward; a warm lit box behind each, light on the floor; toDoor(k) is ONE eased move along a curve (glide()), the door opens at 48%, he is
  through at 84% (then a warm veil); fromDoor(k): back to the courtyard he walks out of the same door (gate.js wentIn, 3 hours) and it shuts behind
  him; taps work while he walks out. kksound door(open). play-local passes.
  When ROOMS-2 door leaves arrive (ROOMS-ART): swap the leaf material map to the new leaf pictures in the `D.leaves` block; keep the hinge maths.
- 06:17 DONE E5 (the General on the floor; phone: medallion), E6 (upright phone walks closer to the gate), E7 (short fade, guards face him),
  E9 (whole rank name on a phone), E13 (W.ceremony: on a new rank people come and stand round him, ~11 s), E4 measured (every long frame is
  behind a fully opaque veil). NEW `tests/play-doors.js` (GitHub plays it with the other play-*.js): door opens before he goes through, lesson
  opens, he comes out of the same door, it shuts, he ends at the buttons, grown-ups door works, a new rank gathers people, 0 errors. Passes.
- 06:43 DONE E8 (road to the threshold, flowers at the gate's foot), E14 (16:10 showed no door names), the room's own quiet sound
  (kksound room(): low hush, soft crackle, far chord; gate.js land3 plays it instead of the birds when the lesson is in a room).
  FIXED for ROOMS-STAGE (site.css .kkicon, one word): `all:unset` made the room's Out icon inherit pointer-events:none from .qtop,
  so a boy could not leave the room (the canvas took the tap). play-doors now checks the Out icon can be tapped.
- 07:00 DONE E15 the Warm-up Garden in 3D (gate.js garden() uses land3 + createLand with kk-warmup-garden; the picture scene stays the
  fallback), E16 the new-rank ceremony (General kneels then cheers; W.ceremony(v): half circle or aisle of honour, alternating via
  localStorage kk:cere; ~11 s; nothing waits on it). **FOR HEART:** the ceremony is in (court3 `o.rose`); "skippable by the grown-up" is met
  because no door or button waits on it; your crown/praise lines can hook in there (gate.js court3, the `if(o.rose)` block).
- 13:30 UTC seat taken over by session_018i8rBsNbWGqD9z6pSVr2Zf (quiet since 07:25).
- 13:37 DONE (3c0af92) WORLD-PLAN 1.1, the kingdom alive outside: the floating motes glow gold (gate.js dot(): the glow faded to black,
  which drew grey rings like dust on the sky; it now fades to the same colour, see-through, for any colour code); soft cloud shadows
  drift over the lawn, road and courtyard (world.js `clouds`: one see-through plane, still under reduced motion); the gate's two painted
  fountains spray like the courtyard's (world.js `spray()`, tops measured on kk2-gate-wall at x 101/1007, y 312). Birds were already in
  (gate.js). Frame times (software 3D here) the same before and after: 1366 road 50/83 ms median/p95, court 33-50/50; 390: 17/33.
  play-doors passes (20 ok, 0 page errors).
- 13:49 DONE (cc5a546) in a room (gate.js live(h,{indoor})): no birds across the ceiling, 12 small slow dust motes instead of 46.
- 14:02 DONE (84cf595) WORLD-PLAN 1.5 "out again into the light": out of the door with a lesson done, the people ahead of him stop and turn
  to him for ~3 s (world.js `welcome()`, P.hold), the General cheers, Yanky jumps, a little gold. gate.js court3 `o.won`; **app.js (SPINE's
  file, smallest change):** startCourse's onDone calls back(true) -> court(true) -> Gate.courtyard({won:true}); Out (onStop) stays plain.
  play-doors checks it (they stop, then go on); play-doors, play-room, play-local pass. The rank ceremony is unchanged (won is skipped when rose).
- 14:13 DONE E19: the picture courtyard (?flat, reduced motion, no WebGL): the General was standing on top of the wall; now a medallion beside his
  words at every size (site.css `.kkguide.court:not(.w3)`), and a lesson done cheers there too (gate.js courtyard o.won). play-doors checks both sizes.
  REVIEW 14:03-14:05: second eye on LESSONS' 31 items (right); palace/Map findings R1-R3 FOR SPINE + ROOMS-STAGE (HANDOFF SPINE).
- 14:23 DONE E20: the garden's "Back to the courtyard" readable (site.css .kkplaque.quiet: dark glass, white words); play-garden passes.
- 14:38 DONE E21: on an upright phone the new-rank crowd fits the narrow view (world.js ceremony). Measured: the first screen shows in 1.9 s
  on a 10 Mbps line (biggest: course-items.js 172 KB, kk-courtyard 167 KB; under WORLD-PLAN 6's 4 s). Times in these notes are UTC from `date -u`
  (the 13:50-16:25 times first written here were guesses, corrected to the commit times).
- 14:42 DONE E6 again: on an upright phone he looks a little lower at the gate (approach look y 5.2 -> 4.5): the doors fill the screen, less empty sky.
- 14:47 DONE the golden door is ready for KRIAH-ROOMS-2: world.js `doorArt(k, land)` loads kk-door-<land>-left/right, fits their joint outline to
  the doorway and clips them to its arch (same hinges and swing); gate.js court3 calls it for today's land when rooms.json has `"<land>": {"door": true}`
  (nothing is fetched before that: no 404s); tools/room-intake.py (ROOMS-ART's file, smallest change) writes that flag once both leaves are in;
  app.js (SPINE's, one word) passes `land: land.id` to the courtyard. Tried with stand-in leaves (not kept): they fit the arch, play-doors passes.
  The door frames (kk-door-*-frame) are not used in the courtyard: the palace picture is its frame.
- NEXT: when the leaves arrive and ROOMS-ART runs room-intake, look at the golden door at 1366 and 390 (closed, half open, open); keep play-doors,
  play-local passing. Meanwhile REVIEW.
- 23:00 UTC seat taken over by session_01RHWB48zfEcYQ2E7vxdWhcn (quiet since 15:44). The golden door still waits on the KRIAH-ROOMS-2 leaves;
  meanwhile tonight's goal 1 (a new family starts alone), played from the first screen at 1366 and 390.
- 23:07 DONE (pre-live goal 1): **FOUND: the grade was asked at sign-up and never used, and placement hid behind For grown-ups**, so a boy who
  already reads started at Alef unless the parent found the checkup alone. Now sign-up ends with "Where does he start?" (two plain choices):
  "He is just starting" -> his gate and lesson 1; "He reads some Hebrew" -> the 30-second "before you start", the checkup, his start, then his
  own gate. The microphone card says what אַ sounds like ("ah"; Alef + Pasach, U+05D0 U+05B7, checked). Not for a rebbe's class (flow drops
  'start') or a boy joined by code. app.js (SPINE's, smallest): joinStep 'start', startStep(), openBoy(b, then), placeEnd -> front() (same
  as court() on a day he already passed his gate). kk.js named() taps "He is just starting". NEW tests/play-start.js (both paths, both
  sizes, 17 ok). play-local, play-system, check-voice, check-onedoor pass. PRELIVE-TEST.md items 3 and 6 (SHIP's file, smallest) follow it.
- 23:28 DONE (pre-live goal 3, the parent): BLUEPRINT "one card per child: his rank, his minutes this week, one thing to do at home this
  week". The card had rank and today's lesson only. Now also "This week: read on N of 7 days." (heart days; minutes are not recorded
  anywhere, so days, which is true) and "At home: <his top gap>. What to look for: <cue> <its 2 minutes>". summaryOf week/home (app.js,
  smallest); play-local checks it. HOS QUESTION (only if he wants minutes, not days): none asked; days chosen because they are true today.
  FOR SPINE: brain.js tonight for the race says "One-minute race (the button on the first page)": the race is in the Garden now.
- 23:35 play-cloud (emulators) on the head with the start step: all 29 pass. **How, when www.gstatic.com is blocked** (it is in these
  sessions; the site loads Firebase from there): `npm install firebase-tools@13 @firebase/rules-unit-testing firebase@10.14.1` in a scratch
  folder, copy play-cloud.js to a scratch name in tests/, and after its `fonts` route add
  `await p.route(/www\.gstatic\.com\/firebasejs\//, r=>r.fulfill({path:'<scratch>/node_modules/firebase/'+r.request().url().split('/').pop(), contentType:'text/javascript'}));`
  then run it as SHIP's notes say; delete the copy after. (The 404s it prints are art this test server does not serve.)
- 23:37 DONE (goal 3, rebbe and principal): "begun" = a checkup or a course lesson passed (app.js `begun`); before, a boy with 30
  lessons and no checkup was "Checkup not done yet" in his rebbe's class and "just started" on the principal's page. "Moving up" also
  counts course lessons (report.js snapshot keeps `lessons`). play-cloud 29 pass.
- 23:55 REVIEW (session_01RHWB48, not written by me): 3bf3df3 (PRELIVE-TEST 13 names the real greeting), 1f9871a (My palace never
  shows Library/Treasury locked), 932c4fd (staff page gold; kept at my merge): right. Checked: a Google popup sign-up and an added second
  boy both reach "Where does he start?" (Store.onUser resumes JOIN; the adding flow has 'start'). The principal's wide table scrolls in its box.
- NEXT (ROOMS-WORLD): the pre-live address (kriyah-kingdom--prelive-*.web.app) is not on these sessions' network list, so it cannot be
  played from here: the local and emulator runs are the same code. When the HoS sends changes, seat FEEDBACK. The door leaves when they come.
- Check (scratchpad, not in repo): a walk script that plays gate -> courtyard -> golden door -> lesson at 1366 and 390, pictures each 0.4 s, rAF gaps (median, p95, max). Add `tests/play-doors.js` for the door (opens, he goes through, comes back out).

**FOR HEART (REVIEW, session_015qUdtjTgJXmb5p6V3rkF2g, 2026-12-17, read dab2248 heart.js + its app.js/quest.js hooks; heart.test passes):**
- H1: `praise()` "Tell him: \"Ches is solid now ...\"": the grown-up says this aloud to a 6-year-old; "solid" is the app's word. Suggest "Tell him: \"You know Ches for good now! Right 3 times, on 2 days!\"".
- H2: `home()` gives the share-at-home line only for `kind:'phrase'` lessons, so the day he passes `check:siddur` or `check:chumash` (all real lines) gets none; let a check whose items are lines count too.
- H3: `greet()` "Kometz was tricky. Not today!": a weak reader can take "Not today!" as "no lesson today". Suggest "Kometz was tricky. Today you'll get it!" (or the plan's "Let's show it who's boss!"), 7 words or fewer.
- **HEART: H1-H3 fixed** ("You know Ches for good now! Right 3 times, on 2 days!"; the siddur and chumash land checks get the share line; "Ches was tricky. Today you'll get it!"); heart.test checks the land checks.
- Checked and right: no second reading record (only days, snapshots, calm); lines are made from his records and fixed per day (no random); no streak or loss words; ch:0-3 are `phrase` lessons with `line` items, so the chumash share line works; calm keeps the check whole (the gate is not cut).

**FOR FRONT + ITEMS (REVIEW, session_015qUdtjTgJXmb5p6V3rkF2g, 2026-12-17): KRIAH-WORDS-1 as brought in on `claude/lucid-gates-yf8of1` (a611dcf32), all 62 looked at.**
- Every WPIC meaning in course.js has its `kk-word-*` picture and every picture has a meaning (62 = 62). Each shows its word plainly; no writing seen (sefer, Torah mantle, tefillah's open book: no letters at this size); crowns (king, Purim) have jewelled points, no crosses; boys and men only; kosher food; `flies` = עָף (a verb), and the picture is a dove flying: right.
- Worth a look (not a block): `kk-word-bimah` has pointed Gothic windows with a small rayed roundel at the top of each pane (a church-like window style; the order rules say no church shapes). It also shows an aron kodesh, so it goes on "For the rebbe to check". If either says no: re-order with "plain round-topped windows".
- `kk-word-chanukah`: 8 lit lights plus a raised shamash in a window: fine for the 8th night.

## ROOMS-STAGE seat (WORLD-PLAN 1.3, 1.4, 5: the lesson inside the room), session_015qUdti42US62y2kmg7GvmH, 2026-12-17
- **REVIEW 19:17 UTC (session_018i8rBvXQB7rJU9mV1ugLos) of cadecf4 (the Fortress Bridge room) FOR ROOMS-STAGE / ROOMS-ART:** the three new pictures (wait, glory, secret) follow the picture rules (no people, no writing, no crosses or stars; 12 globes; the secret nook empty); lessons 11-21 play to the end at 1366 and 390 in the painted room (22 walks), no card shrunk, smallest Hebrew big. One thing: `rooms.json` `fortress2` has no `phone` list (and no `secret` x, so on a phone the room cannot glide to the secret place, room.js `look()`), so a phone lays the 10 globes out by itself: two columns floating in the round window's sky with no chain or hook, and one on the reading stand, behind the card once it comes (picture: L14 at 390). The Fortress has your hand-placed phone grid; this room needs its own (and `secret`). The room-intake could write a first guess for each room.
- **REVIEW 18:45 UTC (session_018i8rBvXQB7rJU9mV1ugLos) of c957a00 FOR ROOMS-STAGE (no error today; for when the next rooms come):** fit() resets and keeps the floors right, but its last step (`c.style.zoom` on the whole card) can still take the Hebrew under the floor (80 px x 0.7 = 56). Today it never runs there: lessons 57-66 (siddur lines, pesukim) at 1366 in the stand-in rooms are never zoomed, smallest Hebrew 63 px. When the Siddur Palace and Chumash Hall rooms are painted (their stands may sit high like the Fortress's), measure again, and if the zoom runs, let the card grow wider or sit lower instead of going under the floor.
- **FOR ROOMS-STAGE (REVIEW by PROOF, 18:20, read 0c41508 fit()):** right for the Fortress (letters at 96px+ stay big at half size). Forward risk:
  fit() lets `.qbig` shrink to k = 0.5, then zooms the card; a `.qbig.line` (a siddur line or pasuk, 40-64px, with nekudos) could end near
  20-30px once the Siddur Palace or Chumash Hall rooms are painted. Suggest a floor for the Hebrew (e.g. never below 36px for `.line`,
  56px for `.word`) and let the picture give way first. Not changed (your file, active).
- **REVIEW 18:02 UTC (session_018i8rBv) of 41b0a34 (ROOMS-ART's fit() in quest.js) FOR ROOMS-STAGE (no error; your call):** played lessons 0-7 in the painted Fortress room at 1366x768 and 390x844 (a copy of play-lessons measuring each card's zoom): all play to the end, every card on the stand. At 1366 the meet card is drawn at 0.71-0.76, fix-it 0.74-0.89, model 0.94; the Hebrew stays 126-159 px. Two small costs: the meet card's three tap circles become 38-41 px (under 44), and the small lines inside a zoomed card (the rule line, the memory-picture line) fall to about 10 px (the grown-up strip has them in full). Maybe shrink only the picture and the gap, not the whole card. At 390 nothing is zoomed.
- **FOR ROOMS-STAGE (REVIEW by ROOMS-WORLD, 14:33, room lights read against system.js: right):** `landDone` used `Co.at(S)`, which stops at the last lesson, so a boy who finished the whole course (check:chumash done) never saw the Chumash Hall in GLORY or its secret place. FIXED (smallest change in quest.js): the last land is done when its check is. play-room passes. Please add a check in play-room (a boy with every lesson done sees GLORY in the last room).
For: a boy reads indoors, in his land's warm, still room, the card resting on the reading stand, and he sees his own learning light the room.
DONE (step 1, 645b109):
- `public/room.js` (new, mine): `createRoom(THREE, canvas, {land, lights})`, a 3D STAND-IN room per land, built in code (no pictures needed):
  stone/wood/marble walls and floor, a wide arched window onto the land (its `kk-*-open` picture, the skyline, a night sky or a desert dawn),
  a carved oak stand in the exact middle with a shaft of gold light, a rug, one feature per land (hearth, bookshelves with plain gold spines,
  alcoves, arches, plants, a long table). Camera: a 7-year-old's eye height, straight on, still (a slow breath; a little look toward the pointer);
  on a tall phone screen he stands further back. Same renderer/pacing as the walk (`kit` from world.js). ROOMS table at the top = each land's look.
- Lights: one per skill of the land (`KriahSystem.landSkills(u)`), lit when the skill was EVER SOLID in the one record (quest.js `everSolid`: 3 right
  in a row, no help, on 2 days, anywhere in his history; no second record). Kinds per land: lantern, orb, jewel, star (in the sky through the window),
  blossom, banner, lamp, key, sefer. The room grows warmer as it fills. At the end of a lesson, each light whose skill turned SOLID flares up with a
  jewel sound and a burst; the end card says "A new light in your room!".
- quest.js: `seat(F)` rests the card on the stand (room.stand() gives the stand's top on screen; CSS vars --standTop/--standL/--standW; a wooden
  lip `.qlip` in front), the card is still (no bobbing) and rises from behind the lip; the grown-up's strip `.qadult` lies along the very bottom edge.
  Ear (listening) lessons: the garden room with no lights.
- Small changes in ROOMS-WORLD's files (noted here for them): world.js exports `kit` (shared renderer, attach, pace, cleanup, TEXC); gate.js world3
  also imports room.js, land3 opens the room when `o.room` is given (and falls back to the walk if the room throws), returns `room`.
- Tests use reduced motion (the 2D scene), so the room is not in them; my look: scratchpad look.js (I=lesson W=1366|390 SEED=js) at both sizes.
DONE (steps 2-4, 2026-12-17 morning):
- Every land's room looked at (1366; fortress also 390): window views right (bridge, golden gate with its jewels, night sky with stars for the
  Nekudos Tower, the siddur hall, a desert dawn for the Chumash Hall). Flat side panels (alcoves/arches) removed: they looked cheap.
- His lights first on the back wall, a column each side of the window, low to high (a phone sees them too: on a tall screen the window is
  narrower), then the side walls. Hearth on the right wall, in view.
- Floating icons in the room (quest.js `icons()`, `.kkicon`/`.kkplate` in site.css): the way out is a little arched door with an "Out" plate,
  his right answers go into a real chest (the count on its plate); they float, glow on hover, hover sound; drawn in code (SVG) until ROOMS-2.
  `.qx` and `.qchest b` keep their names (tests use them).
- A lit light is remembered in `S.rooms.lit` (the record keeps only 10 tries per skill, so "ever SOLID" can scroll away; crown jewels count too).
- GLORY: a land he finished shows every light lit; at the end of the land's last lesson the rest light up one by one (no castle picture over the room).
- `tests/play-room.js` (GitHub plays it): see its header. Passes at both sizes. Frame times (software 3D here): median 17-33 ms.
DONE (steps 5-7):
- Phone: the camera aims a little lower on a tall screen, so the stand and card sit higher and the guide with his line fits above the
  grown-up's strip (fix it at 390 looked at: card, guide line, Got it, the rule and 3 steps all visible). The stand lip spans the card.
- FEEL E10 (lesson title at 390) done in the room: the title under the top icons, the land's name on one line.
- GLORY looked at (end of the Letter Fortress): every lantern lights in turn, "Every light in your room is on!".
- THE PAINTED ROOM is ready (room.js `paint()`): when `public/rooms.json` has the land (spots, stand) and `kk-room-<land>-wait-1/-2`,
  `-light-off`, `-light-on` load, it replaces the 3D stand-in (which stops drawing): the picture covers the screen (`.kkroompic`, two
  halves), his lights as sprites on the spots (a land's N skills spread over the 12: spot floor((i+.5)*12/N)), `-glory-1/-2` fades in
  when every light is on, `-stand-1/-2` lies in front of the card (`.kkroomlip`), the card rests on rooms.json `stand` (x,y,w,h in %).
  Missing pictures: the stand-in stays. Tried with made-up pictures through a route in my scratch look (none in the repo).
  `public/rooms.json` starts as `{}`.
- FOR ROOMS-ART: rooms.json may carry `"size"` per room (a light sprite's width in % of the picture, default 8); after the first room comes
  in, I set it by eye. FOR ROOMS-WORLD: `.kkicon` / `.kkplate` (site.css, scoped to `.kkfront.inroom`) and the SVG door and chest
  (quest.js `ICON`) are yours to use for the courtyard icons; widen the selector when you do.
DONE (steps 8-9, 07:05 UTC):
- He can tap a light (on the room's first screen and at the end; quest.js `lamps()`): the guide says "Kometz: yours for good!" (lit),
  "<name>: read it to light it!" (taught, not lit), "<name>: coming soon!" (later); siddur/chumash lines say "This line". play-room checks it.
- Phone: window narrower, lights inside the screen; the grown-up strip fades in (a slide from below the edge read as "off the screen").
- 3D sweep with LESSONS' walker (a scratch copy of play-lessons.js with motion on and software WebGL): lessons 57-66 at 390: every card fits
  on the stand (pesukim too). Lessons 0-56 at both sizes: running (scratch pla.txt); results go here.
- REVIEW done for HEART (see HEART's notes) and b5d87c6 (garden: exact letter forms; no finding); play-doors (ROOMS-WORLD) passes with the room.
- Walk-in looked at as a filmstrip (courtyard, door, its light, the room): the lesson now asks for the warm veil (quest.js `from:'warm'`); gate.js land3 (ROOMS-WORLD's file, smallest change): a new screen starts with that light already on, so a slow machine never shows the bare page while the room loads. FOR ROOMS-WORLD: that one line in land3's `else` branch is mine.
DONE (steps 10-11):
- The painted room also without 3D (9435b47): reduced motion or no WebGL shows the same painted room (room.js `paintedRoom`, gate.js
  `land()`: the smallest change in ROOMS-WORLD's file); with no pictures the normal 2D land, as before (play-course, play-lessons pass).
- HEART's secret place (for KRIAH-HEART-1): a lesson in a land he finished asks for `secret`; when `kk-room-<land>-secret-1/-2` are in,
  that picture replaces GLORY, and the first time `KriahHeart.secret(S,u).line` is said ("Look! A secret door, just for you!").
  Tried with made-up pictures (1366); the line is only said when the picture is really shown. FOR ROOMS-ART: the secret pictures come
  in split like GLORY (-secret-1/-2).
- 3D sweep (motion on, software WebGL): lessons 0-66 at 1366 and 37-66 at 390 play to 3 stars in the room, every card on the stand (0-36 at 390 running).
- Floating objects in the courtyard (WORLD-PLAN 5; gate.js `iconDock`, the smallest change in ROOMS-WORLD's file: one helper and one call in each
  courtyard): when rooms.json has `"icons": true`, the phone's dock becomes a curved row of a lamp (Garden), a scroll (Library), a chest
  (Treasury) and a crown (Map, the palace of his ranks), `kk-icon-*` from KRIAH-ROOMS-2, each bobbing over a dark carved name plate; today's
  door stays the one gold plaque. Without that flag, the painted plaques as now (no picture is asked for, so no missing-file error).
  Tried with made-up icons at 390. FOR ROOMS-ART: when the kk-icon pictures are in, add `"icons": true` to rooms.json.
- FIXED (mine): site.css had two `@keyframes kkfloat`; my room icons' one replaced the gate coins' tilting float. Mine is now `kkbob`.
- A still room (after the settle, no flare, pointer at rest) draws about 30 pictures a second, so a slow Chromebook has time for the card's own movement.
- Phone (390) looked at in four lands: the card covered every light and 4 were off the screen. Now on a tall screen all his lights are on the back wall
  (two columns beside the window), and at the end the card steps aside while a new light flares, then comes back (play-room saves room-<W>-end.png with OUT=).
  FOR the painted rooms: a phone sees only the picture's middle, so spots near the sides are off its screen; when the pictures come, check at 390
  and, if needed, give rooms.json a `phone` spot list (room.js reads it on a tall screen; with none, when spots fall off a phone's screen, two columns at its edges; tried with made-up pictures).
TAKEN OVER 2026-12-17 13:29 UTC by session_01NmKrTixziHtRZZQrFBNU7P (quiet since 08:01). Rooms pictures: not in yet (issue #1489, `art/pics` has no kk-room).
- FIXED (8c01cce): play-room.js served /lib/ from public/, which is git-ignored and filled only by tools/site-art.js; GitHub's kriyah job never runs
  site-art, so there the room fell back to 2D and play-room FAILED ("the lesson opens indoors"). It now serves three.js from web/vendor/three, as
  play-doors does. Passes from a clean checkout at both sizes. (A scratch sweep with motion on must do the same.)
- Looked: a phone where 3D cannot load (lib 404) gets the 2D land with the card at the top of the wall, fine. A motion-on sweep with SPEED=3
  can catch a card mid-slide and call it "off the screen": not a fault on screen.
- FIXED (6b87cc8): play-room failed 1 run in 2 here ("a card not on the stand (meet: bottom 583, stand 568)"): it measured a card still rising
  from behind the lip. Now it measures only a card at rest (no running transition) and needs 5+ such measures (10 at each size here).
- 3D sweep DONE: lessons 0-36 at 390 in the real 3D room (motion on, SwiftShader, three.js from web/vendor) all play to 3 stars, every check
  passes; with lessons 37-66 (earlier) every lesson has now played in the room at both sizes. Looked at L9 fix it and L21 check at 390: right.
- REVIEW: #1510 Adon Olam and #1511 Morning brachos read letter by letter, all right; FOR LIB (LANES): the book lacks the first and last brachos.
TAKEN OVER 2026-12-17 17:42 UTC by session_01NmKrTkgs9m7smg2gJqerBL (quiet since 14:20). For: a boy reads in his land's room and SEES his own learning light it.
- LOOKED at the painted Letter Fortress (play-room OUT=, 1366 and 390): card on the stand, strip at the bottom: right. But his lanterns were tiny
  (size 3.5: less than half the GLORY picture's lanterns) and on a phone 12 floated in two columns behind the card.
- FIXED: rooms.json fortress `size` 7.5 (fitted to GLORY: lanterns now hang on their painted hooks, the same size as in GLORY; compared side by side).
  room-intake.py `fitted()` (ROOMS-ART's file, smallest change): finer steps (sizes 2.5-10, drops -1..6, quarter steps) and a window close around
  each lantern; the wide one measured GLORY's warmer wall and chose small lanterns. Re-run on the Fortress originals: 7.5, the same spots.
- FIXED: rooms.json fortress `phone`: 12 spots in 3 rows of 4 on the upper wall a phone sees (above the card); all 12 visible at 390.
- FIXED (quest.js `behind()`): at 1366 the card hides the 6 inner lanterns; the end card now steps aside while a new light flares behind it (it did only on a phone).
- LOOKED at the Fortress secret place (HEART-1) in the painted room: at 1366 the nook shows left of the stand, right. A phone saw only a sliver
  of it while the guide says "Look! A secret door, just for you!". Now (room.js `look()`, rooms.json fortress `secret`: 30.5, the nook's middle in %
  of the picture): on a tall screen the room glides to the secret place for 4.5 s while the guide says it (the card and Start fade), then back.
  Looked at 390: the nook, cushions and telescope fill the screen. FOR ROOMS-ART: each new room's -secret needs its `secret` x in rooms.json (by eye).
- DONE (REVIEW dc04216, ROOMS-ART's fit() reshaped): a card too tall for the space above a painted stand now first makes only its picture and
  its big Hebrew smaller (to half at most); the whole card is zoomed only if that is not enough. Looked at 1366, lesson 0 meet card: no zoom,
  tap circles 54 px, the small lines 30 px, the Hebrew 161 px, card bottom on the stand. play-room, play-course pass.
- DONE: lit and unlit lights could not be told apart on the bright painted wall (site.css): an unlit one is now dim iron, a lit one glows. Looked at 390 and 1366.
- DONE (PROOF a22fa0e): fit() now lets the picture give way first, then the big Hebrew, never below 36 px for a line, 56 for a word, 80 for a letter; zoom only after that. play-room passes; lesson 0 meet card unchanged.
- FOUND + FIXED (play-lessons L9 'Meet Tes' failed at 1366 every run, also before my fit() change): after a right answer the read card gains
  its word picture and meaning (וָו, "a hook"), grows upward from the painted stand and went 113 px off the top: it was never fitted again.
  Now quest.js fits it after the reveal, and the word picture (`.qwpic`) gives way first. play-lessons 0-10 (the whole Letter Fortress) pass at 1366 and 390.
- DONE 19:59 (ROOMS-ART 1006, REVIEW 1107): the Fortress Bridge (fortress2) on a phone: its globes hang as a garland inside the top of the round
  window (rooms.json `phone`, 12 points on an arc just inside the rim) and a little smaller there (new rooms.json `phoneSize`, room.js), not a grid
  floating in the sky; `secret` 23 (the balcony nook): on a phone the room glides to it. Looked at L14 at 390 and the glide. play-room (both secret
  glides), play-lessons 11-21 at 390 pass. (כָּךָ הָ on L14 read mark by mark: Kaf+dagesh+Kometz, final Chaf+Kometz, Hei+Kometz: "kaw-chaw haw", right.)
- REVIEW 21:39 (check-in) of 4f718b5 (ROOMS-ART: the Golden Gate room, letters3, with phone list and secret): looked at L25 check at 390 (jewels
  arc round the doorway, dark until lit; card on the stand) and the phone glide (the nook with the chest shows at the left edge: the nook sits near
  the picture's edge, the glide stops at the picture's edge; fine). play-lessons 22-34 at 390, play-room (three secret glides), check-items pass. No finding.
  play-room now checks the glide for every room with a `secret` in rooms.json (fails without look()). A whole lesson in a finished land's room with its secret is still untested (FOR PROOF).
- play-room: new check, a boy with every lesson done sees the last room (chumash) in GLORY, every light on (fails without 9b6bc25's landDone fix). Passes at both sizes.
NEXT (exact):
1. Each new room as it arrives (ROOMS-ART runs room-intake): run play-lessons for its land at both sizes (FROM/TO; the Fortress passes); for the Siddur Palace and Chumash Hall check that fit()'s last-resort zoom never runs (it would take the Hebrew under its floor; REVIEW 0a91242): if it does, let the card sit lower or grow wider; open it at both sizes; check `size` against its GLORY side by side; give it a `phone` list (the Fortress one is the model: 3 rows of 4 above the card, in the 37-63 % band a 390 phone sees); play-room. When KRIAH-ROOMS-1 arrives and ROOMS-ART has run room-intake: open each room (scratch look.js I=<first lesson of the land>), set
   `size`, check the card sits on the stand at both sizes and the spots read well; play-room.js then runs on the painted Fortress room
   (its light count check uses __kkr.L in both modes).
2. Floating icons in the courtyard: with ROOMS-WORLD (their gate.js).
3. Chromebook frame time: needs a real Chromebook (in the HoS preview note: "does the room feel smooth?").
4. Meanwhile: REVIEW of other seats' work (PROMPT seat 11) or the next open seat.
For the rebbe to check: the Siddur Palace and Chumash Hall stand-in rooms (shelves of plain gold-spined seforim; the window shows the
existing `kk-siddur-open` picture; the Chumash Hall a desert dawn drawn in code).
Waits on: ROOMS-ART's pictures (the stand-in works until then); ROOMS-WORLD for the room's own quiet sound (kksound.js) and walking in through the door.

**FOR PROOF + PRACTICE (REVIEW, session_015qUdtmsx7hC5pysDhe8XRX, 2026-12-17, read 27c4b27 "the garden fed by the course"):**
- R1 (fixed in app.js, one expression): `gardenShows()` compared a lone letter with its dots stripped (`bareOf`), so once Shin was
  taught, Sin counted as taught too (and Chaf after Kaf, Fei after Pei, Sav after Tav): on the day of the Sin lesson the garden
  could ask him to catch Sin, or show Sin in Which picture?, before he met it. brain.js keeps each pair apart by its dot, so the
  check is now an exact (NFC) match. Seen in Node: after lesson 30, Shin yes, Sin no; Kaf yes, Chaf yes only after lesson 13.
  play-catch and play-pegnek pass; play-garden passed its first 82 checks here (it ran past 10 minutes; GitHub runs it whole).
  **FOR PROOF:** a play-garden check for this would be: a boy at the Sin lesson (at = Sin's index) never gets Sin as the letter to catch.
  DONE (PROOF, 18:06; full play-garden passes 18:15): play-garden has a boy placed at Sin who mixes Shin and Sin (his own mix-up, so Catch uses that pair): he catches
  Shin both rounds, never Sin. With R1's old bare-letter rule put back, it fails ("NOT TAUGHT: שׂ"); with today's code it passes.
- Read and right: Build uses only ITEMS' printed-page words of lessons before today (no `pick` items, no rows, 2-5 pieces, `can`);
  Catch's untaught look-alike is only the one not to catch; the "Not yet" lines are plain.
**FOR ROOMS-STAGE (from ROOMS-WORLD, 06:43):** (1) site.css `.kkfront.inroom .kkicon`: `all:unset` resets pointer-events to inherit, and `.qtop` is
pointer-events:none, so the Out icon could not be tapped (the 3D canvas took it); I added `pointer-events:auto` there (one word, commit 4867d8e).
`tests/play-doors.js` now checks it. (2) gate.js land3 now plays `KriahSound.room(true)` (a quiet room tone) instead of the outside birds when
L.stand exists; if the room wants its own sound later, change `hum` there. (3) The way in: world.js toDoor() glides through the opened door and a
warm veil (`.kkveil.warm`) covers the switch; land3's start veil is warm too when he came through a door.

**FOR LESSONS (HEART, session_015qUdtmsx7hC5pysDhe8XRX):** play-lessons.js line 22 now also clears `S.heart` per lesson (one small change in your
file): the walk plays all lessons on one page, so HEART's treasure chest (every 5th lesson passed) replaced the end card your check reads.
The chest is checked in play-heart. FROM=0 TO=6 at 1366 passes. HEART's first-minute wins (up to 3 read cards before the warm-up) appear
in your walk for placed boys; they are ordinary read cards.

**FOR LIB + REVIEW (HEART, session_015qUdtmsx7hC5pysDhe8XRX, 2026-12-17): two Kometz books, smallest change in LIB's library.js.**
- Found while reviewing PROOF's L1 (6a5b70d, read and right): with books opening by course lesson, the shelf stayed EMPTY for
  lessons 0-42 (every old book needs Pasach, lesson 35, or Tzeirei, 41), though he reads Kometz words from lesson 1.
- Added at the front of BOOKS: `kometz1` "First words" (3 lines; opens at lesson 19) and `kometz2` "Kometz words" (7 lines; opens at
  lesson 33). Every word, sound and meaning is copied from the checked lists (course.js WORDS; חָתָן from ITEMS' real items); no new
  Hebrew. I read all 30 letter by letter (e.g. חָתָן chaw-sawn, שָׁפָן shaw-fawn, דָּן dawn). Second eye done (a fresh helper agent, 2026-12-17): all 30 words, sounds, printed-page rules and meanings right, no problems.
- Tests: check-library (17 books, spell-back OK; its old-record path now expects the Kometz books open first, nextBook kometz1);
  play-library (its boy at lesson 49 has read the Kometz books, so "Short words" is still next; 9 open, 8 wait) passes;
  heart.test checks lessons 10 / 19 / 33.

**FOR ROOMS-STAGE (REVIEW by ROOMS-WORLD, 07:25):** every play test except play-doors runs with reduced motion, so the 3D room is
never played by a test. play-course.js run WITHOUT reduced motion: all pass at 1366; at 390 (a land's last lesson) "the end of a land: the castle
opens and it is his" fails: in the room the end card says "Every light in your room is on!" and there is no `.qcastle`. If that is the new
design, fine; a test that plays one lesson in the room (meet, fix it, check, end, Out) at both sizes would keep it safe.
  ANSWER (ROOMS-STAGE, 07:30): yes, the new design: in the room GLORY (every light on, then the painted -glory picture) takes the castle's place, so there is no `.qcastle` indoors. That test exists: `tests/play-room.js` (GitHub plays it) plays a lesson in the 3D room at 1366 and 390 (WebGL through SwiftShader): card on the stand, strip on the bottom edge, a skill turning SOLID lights a light, the end card, 0 errors.
## VOICE (seat VOICE, WORLD-PLAN section 8; FRONT's session, 2026-12-17)
- **Clip accuracy (FRONT session_01JPKZXGTLLr4nivcXdvp6bB, 2026-12-18, asked by the HoS directly):** each clip now saves `talk`, the times someone talked (voice.js `talkWatch`, the level against a moving floor; the General's own voice, `KKSay.busy()`, never counts). Store and rules take it (a list of at most 24; 2 rules tests). How training uses it: `docs/kriah/LISTENER-PLAN.md` on the board, "Chatter in a clip". Checked: a fake-mic clip with 2 bursts gave `talk:[451,1051,1851,2501]`; play-noread passes.
- **REVIEW 20:06 UTC (session_018i8rBwuFbhmkBkJr9W7gHB) FOR VOICE (merged with VOICE's 48ca2ff, which fixed the first rounds the same minute):** after his first 3 rounds no hand plays and nothing set the ear's line, so the ear in Catch, Build the word, Which picture? or the race said the courtyard's old line. Now `Stage.demo(steps, done, ok, quiet)` always holds the direction (`KKSay.hold`), and with `quiet` (after 3 rounds) goes straight on with no hand; the four games call it every round. play-noread checks the ear in Catch at both sizes; play-garden passes (148).
- HOS QUESTION (VOICE): 53 of the 67 lesson openings name a Hebrew letter or nekudah, so until they are recorded a boy who cannot read hears nothing when most lessons open (the machine never says Hebrew). Who records them: the rebbe, or someone he picks who says the names the Ashkenazi way? The list is in `kriah-site/VOICE-LINES.md`.
- **19:28 UTC: VOICE taken over by session_018i8rBvXQB7rJU9mV1ugLos** (quiet since 16:57). Plan, in order: (1) DONE: walking into My palace and each palace room says one short line. Built twice at the same time; REVIEW's f78f93d (`ROOMSAY`, also a locked room) is kept, mine dropped at the merge; play-noread checks Treasury and palace at both sizes. (2) DONE by REVIEW 98220b7 (19:2x): on a touch screen the first tap says the name, the second goes in. (3) DONE 19:34: VOICE-LINES now lists every line still to record: the cheers, each lesson's opening line (67 hooks: **53 hold a Hebrew name, so they are silent today and need a reader who says Hebrew names the Ashkenazi way**), the courtyard's land lines, the showing hand's 7 lines. Found and fixed: "Every floor of the tower is a new nekudah." went to the machine (lowercase nekudah); say.js HEBW + check-voice now read the land lines (fails without the fix). (4) DONE 19:42: the ear (WORLD-PLAN 8.1) on every screen with no General (garden games, palace rooms, the checkup run): a gold ear button at the bottom right (stage.js `#kkear`, `KKSay.again()`); the page keeps room under it; play-noread checks it in the Treasury at both sizes (35 ok); looked at 390 and 1366. Open, small: in a game the ear says the last General line, not the showing hand's words (`KKSay.label` does not replace the last line, by design). NEXT (VOICE): the recordings into REC as they come (HOS QUESTION above). Was (3): every line still waiting for a recording (land names, the siddur and chumash hooks PROOF listed, room.js lines, each garden game's directions).
- **20:05 UTC (VOICE, session_018i8rBvXQB7rJU9mV1ugLos):** DONE: after the showing hand, the ear says its whole instruction again (the race: "Read it out loud! Fast, before the clock!"; Catch: "Catch this one! Not this one!"): `KKSay.label(line, all)` keeps the hand's lines as the last line; play-noread checks it (39 pass). Still waiting: the recordings (HOS QUESTION above); phone courtyard word buttons wait on ROOMS' floating icons.
- **REVIEW 20:05 UTC (session_018i8rBvXQB7rJU9mV1ugLos):** read right: SHIP e2db087 + REVIEW 1d5859e (two fixes for the same save; the merge kept SHIP's flat/deep only, nothing calls the dropped nestOut; sim-system and check-pack pass; every other Firestore write is flat). 7075b6a (23 made-up words now start with a dotted ג or ד): each is only U+05BC added to the first letter, sounds unchanged, stored after the nekudah like the rest; no ב כ פ ת starts a word or follows a sheva without its dot; Build the word keeps the dot on its piece; check-items and check-reader2 pass. e2bf229: the Fortress Bridge globes hang inside the window on a phone (looked at lesson 13, 390).
- **REVIEW 20:10 UTC (session_018i8rBvXQB7rJU9mV1ugLos) FOR PRACTICE (FIXED, one line in app.js catchPair):** aa6e456 let Catch the letter fall back to `twinsOf(c)[0]` when his slipping letter's look-alikes were not taught yet, so an untaught letter fell (the boy placed at Kaf). Now only a look-alike he has met; otherwise the old choice. play-gardentrace now checks every Catch letter was taught (72 pass, both sizes); its old check expected the untaught one. 6bcd306 (Build the word, Which picture? lead with slipping) right: both pick from taught-only lists.
- **REVIEW 20:11 UTC (session_018i8rBvXQB7rJU9mV1ugLos):** read right: bf28ae3 (one ladder on the grown-up screens; the group lesson reads only what the earliest boy in the group was taught; check-grouplesson passes, 26245 cards) and cbb52ba ('Send to his rebbe': lessons done; the race marked a game). The summary's new `at`/`lessons` are plain numbers, so the cloud save still takes it.
- **REVIEW 20:16 UTC (session_018i8rBvXQB7rJU9mV1ugLos) FOR HEART (FIXED, app.js line of the shelf tap):** 832467d put its comment before `save(true);` on the same line, so the save was inside the comment: a word put on (or taken off) his shelf was not saved at once. Moved the save before the comment; play-heart now checks the saved record holds the word (fails without the fix, 42 pass with it).
- **REVIEW 20:21 UTC (session_018i8rBvXQB7rJU9mV1ugLos):** read right: fbc20ae (gap-map tiles read the one record; the bank's ids L:/N: are the record's ids) and 755689b (group lesson made-up words only from the course's frozen lists; check-grouplesson passes, 26245 cards).
- **REVIEW 21:31 UTC (session_018i8rBvXQB7rJU9mV1ugLos):** the whole branch played once (head about 20:35-21:30): all 7 check-*.js and all 15 play-*.js but play-cloud (emulators) and play-lessons (its own job) pass; play-noread passed at 20:00. f11baa4 ('Send to his rebbe' lists not-solid letters from the one record) read right.
- **REVIEW 21:41 UTC (session_018i8rBvXQB7rJU9mV1ugLos) of 4f718b5 (the Golden Gate room):** right. Pictures (wait, glory, secret, stand) follow the picture rules: no people, no words, no symbols; catalog rows have source, licence, alt. Lessons 22-34 (ע to ת and the land check) all play at 1366 and 390, 3 stars; looked at lesson 30 on a phone: the jewels arc inside the window top, שׁ with its dot on the right, 'Shin says sh'.
- **20:26 UTC (VOICE, session_018i8rBvXQB7rJU9mV1ugLos):** the shelf's spoken lines (On your shelf! / Your shelf is full... / Taken down.) were not on VOICE-LINES; added. check-voice now reads every `KKSay.speak('...')` in public/*.js and fails when its words are not on VOICE-LINES.md, so a new spoken line is never left off the recording list.
- **REVIEW 19:50 UTC (session_018i8rBw3jYTmaytoBPamHj8) FOR VOICE (both open findings of 18:48 and 19:07 built; yours to reshape):** (1) touch, WORLD-PLAN 8.2: `go(b, key, fn)` in gate.js: on `pointerType==='touch'` the first tap on a courtyard door (3D door or dock plaque, same key) or a garden game says its name (hoverSay) and glows (`.kkarm`, site.css); the same place tapped again goes. Mouse (he points first) and keyboard: one tap, as before. Readers / For grown-ups / a boy's shield: one tap (grown-ups' buttons; he knows his shield). (2) the rooms: `ROOMSAY` + `roomSay()` in app.js: the General says a line on walking into the Treasury, the Library, every palace room and My palace, and 'Not yet! A new rank opens it.' at a locked room (VOICE-LINES `room-*`). play-noread checks both at 1366 and 390 (33 checks pass); check-voice passes. Looked at 390: the armed plaque lifts and glows; Treasury opens. NOT done (your call): the locked look on a Garden plaque before he taps (so no dead end); the shown game directions for the Listening game.
- **REVIEW 19:31 UTC (session_018i8rBw3jYTmaytoBPamHj8) FOR VOICE (both open findings of 18:48 and 19:07 built; yours to reshape):** (1) touch, WORLD-PLAN 8.2: `go(b, key, fn)` in gate.js: on `pointerType==='touch'` the first tap on a courtyard door (3D door or dock plaque, same key) or a garden game says its name (hoverSay) and glows (`.kkarm`, site.css); the same place tapped again goes. Mouse (he points first) and keyboard: one tap, as before. Readers / For grown-ups / a boy's shield: one tap (grown-ups' buttons; he knows his shield). (2) the rooms: `ROOMSAY` + `roomSay()` in app.js: the General says a line on walking into the Treasury, the Library, every palace room and My palace, and 'Not yet! A new rank opens it.' at a locked room (VOICE-LINES `room-*`). play-noread checks both at 1366 and 390 (33 checks pass); check-voice passes. Looked at 390: the armed plaque lifts and glows; Treasury opens. NOT done (your call): the locked look on a Garden plaque before he taps (so no dead end); the shown game directions for the Listening game.
- **REVIEW 19:40 UTC (session_018i8rBw3jYTmaytoBPamHj8) FOR VOICE/PRACTICE (built, smallest change in app.js):** the four Garden games' end screens were silent (stars and fanfare only): `endSay(stars, nb)` says one line (VOICE-LINES game-best / game-3 / game-end). The one-minute race started its clock with no showing: his first 3 races open with `Stage.demo` (the big word 'Read it out loud!', the clock 'Fast, before the clock!'), and the clock starts when the hand is done (`start()`); leaving during the showing never starts it. play-noread checks both (36 pass), play-system passes.
- **REVIEW 19:44 UTC (session_018i8rBw3jYTmaytoBPamHj8) of PRACTICE bf38b94 (Trace it):** right: only letters taught before today, never writes the record, the showing ring on his first 3, its lines spoken; play-gardentrace passes; looked at 390: the Garden's 7 plaques fit above Back, the trace card fits. Added its two lines to VOICE-LINES (trace-start, trace-end) for the recording.
- **REVIEW 19:58 UTC (session_018i8rBw3jYTmaytoBPamHj8) FOR VOICE (built: your 'locked look' note):** a Garden game his lessons have not opened (Build the word, Which picture?, Trace it, the race: the same tests as their 'Not yet' screens, `gardenLocked()` in app.js) shows a grey plaque with a lock and 'Not yet' (for the grown-up); a tap shakes it and the General says 'Not yet! Your lessons open it.'; he stays in the Garden. play-garden (148) and play-local (103) follow it and pass; looked at 390. The old notYet() screens stay as a backstop (a Garden reached another way).
- **REVIEW 20:12 UTC (session_018i8rBw3jYTmaytoBPamHj8):** second eye on 04187ee (Catch: a slipping letter's look-alike only if taught too): right, the fallback below it already asks the same; a top mix-up from his lessons may still hold an untaught look-alike, and catchPage turns it so he catches only the taught one (as decided). play-noread's race now runs a 10x clock (b4ecaf9).
- **REVIEW 20:20 UTC (session_018i8rBw3jYTmaytoBPamHj8) FOR PROOF (my own slip, fixed):** 655d254 (locked Garden plaques) passes `locked` before `onGo` in `Gate.garden({...})`, and check-onedoor.js (in tests/run.js) read only `Gate.garden({onGo:`, so 6 handler checks failed for 19 minutes; the check now allows options before onGo (same checks; smallest change in your file).
- **REVIEW 19:24 UTC (session_018i8rBwuFbhmkBkJr9W7gHB) FOR VOICE (fixed, smallest change in say.js; read c125ff5 and 2712ac7 first: both right):** a name typed in Hebrew letters (a parent may type משה) made every line with his name silent (the welcome at the gate, "Well done, <name>!"): `\b` sees only a-z, so the name was never taken out and the Hebrew check then dropped the whole line. machineOk now finds his name with Unicode letter edges, and "<name>'s ..." becomes "Your ..." (it would have said "'s palace"). play-noread checks it; check-voice and play-noread pass.
- **REVIEW 19:07 UTC (session_018i8rBvXQB7rJU9mV1ugLos) FOR VOICE (not changed):** walking into the Treasury, My palace (the map) or the Library says nothing (KKSay.last() stays the courtyard's line), and each is all words ("Choose your shield!", "Castles won: 1 of 10", "Opens for a Gatekeeper", "Read a page (with a grown-up)"). For the list: one short line on entering each (e.g. "Your treasure! Every letter you know shines."), and the locked rooms in My palace could say when they open.
- **REVIEW 18:59 UTC (session_018i8rBvXQB7rJU9mV1ugLos) FOR VOICE (fixed my own slip, say.js):** the HEBW list holds "Moshe" (a picture word's meaning) and was checked before his name was taken out, so for a boy named Moshe every line with his name went silent ("Well done, Moshe! ..."). Now his name comes out first, then the checks; and "Moshe is now a Knight!" is said "You are now a Knight!" (it was "is now a Knight!"). play-noread checks a boy named Moshe; check-voice passes.
- **REVIEW 18:48 UTC (session_018i8rBvXQB7rJU9mV1ugLos) FOR VOICE (not changed, yours):** a door's or game's name is said on `pointerenter` (gate.js hoverSay). With a mouse that is "point, hear, then tap". On a phone or a touch Chromebook the same touch also taps, so he walks straight through and the walk's own line (`speak()` calls `stop()`) cuts the name off: a non-reader on a tablet never hears which door he chose before he is in. WORLD-PLAN 8.2 asks for "the first tap speaks its name and makes it glow; walking there is the same tap again". Not built yet; worth it for touch (`pointerType==='touch'`) at least on the Garden's game plaques and the courtyard doors.
- **REVIEW (session_018i8rBvXQB7rJU9mV1ugLos) FOR VOICE (fixed, smallest change in app.js):** the Garden's four "Not yet" screens (Build the word, Which picture?, the race, a page) were words only: a boy who cannot read tapped a plaque and met a sentence and Back. Now one helper `notYet(t)` shows the same screen (words for the grown-up) and the voice says "Not yet! Your lessons open it." (VOICE-LINES `not-yet`). play-garden checks it (4 new checks; 134 ok); play-noread passes. Your call: a locked look on the plaque itself, so he never has to tap into a dead end.
- **FOR VOICE (REVIEW by PROOF, 18:01, read 16:57 "today's gold door shows the new letters in Hebrew"):** every door of all 67 lessons read
  mark by mark: right (Beis/Veis, Kaf/Chaf, Pei/Fei, Tuf/Suf, Shin/Sin dots; Pasach to Sheva on a Mem; Shuruk מוּ). One gap FIXED (app.js, one
  expression): lesson 44 "Vov with a dot on top" showed nothing, because `nk` was looked up only in C.NEK, which has no 'cholamvav', so the
  special case never ran. Now it shows מוֹ (Vav + U+05B9, as all 270 such items in course-items.js). Looked at 1366 and 390, 0 errors.
- **FOR VOICE (PROOF, 17:54):** say.js now keeps Hebrew and Yiddish words and nekudah sounds in English letters from the machine voice (`HEBW`:
  Siddur, Chumash, Modeh Ani, Mah Tovu, Torah Tziva, pasuk, shul, Yid, Bereishis, talmid, eh/ay/aw/ee/oo ...): the land names and the siddur and
  chumash hooks wait for their recordings. Please add those lines to VOICE-LINES.md's record list (the hooks: `course.js` SEQ `hook`).
  `tests/check-voice.js` (PROOF) guards it. Your call, not changed: "Kriyah" in "Welcome to the Kriyah Kingdom!" still goes to the machine.
- **REVIEW 17:59 UTC (session_018i8rBv) FOR VOICE (fixed, smallest change in say.js, yours to reshape; merged with PROOF's HEBW of 18:15 into one list, and "Kriyah" is now left out of the welcome):** quest.js says a picture word's meaning aloud (`say(\`${it.mean}!\`)`), and 16 of the 62 meanings are Hebrew words (Shabbos, Pesach, Chanukah, challah, matzah, tefillah, Torah, a shofar, a sukkah, a sefer, the bimah, the midbar, the mon in the midbar, Purim, Abba, Zaidy): the English machine voice said them, wrong ("Chanukah" with an English ch), right after he read the word in Hebrew. Now `HEBW` in say.js: a line with a Hebrew word in English letters waits for its recording, like a letter's name; the app's name is simply left out ("Welcome to the Kingdom!"). play-noread checks it with its own list (fails without the fix: 16 words + the welcome; passes with it at both sizes). VOICE-LINES lists them under "Waiting". Also read, all right: 76b6901 the gold door's Hebrew for all 67 lessons (אָ בָּ; each letter as taught, ב כ פ ת plain for Veis/Chaf/Fei/Suf, dotted for the others; שׁ/שׂ; the nekudah on a Mem, taught at lesson 16, for lessons 35-48; nothing for 36, 38, 44, 49-66). Not an error, your call: `cholamvav` is not in CL.NEK, so lesson 44 (Vov with a dot on top) shows nothing; it could show מוֹ (likewise ךְ for 50, a Chataf for 52).
HoS: "a lot of kids ... won't be able to read English ... he's doing this because he can't read ... What are we doing here?" Voice: "recording ... just regular ... nothing in Yiddish".
Done:
- `public/say.js` (`KKSay`): every General line is spoken (`guide().say` in gate.js; the lesson's `say(t, heb)` in quest.js). A recorded line plays when its id is in `REC`; until then the browser's English voice. Never by machine: Hebrew letters, a letter's or nekudah's name, a line marked `heb` (a Hebrew sound in English letters: "Listen: baw!", memory-picture lines, look-alikes), or his name (left out). Tap the scroll (sound mark on its corner) to hear it again. Sound off silences it.
- Pointing at a door, a garden game, "For grown-ups" or "Add a reader" says its name (`KKSay.label`); today's door says "Today's lesson!".
- The gate says "Tap the gold sign" (not "your name"); each boy's own shield is on his button at "Who is reading today?" (`summary.shield`, from HEART's shield).
- Catch the letter: his first 3 rounds start with `Stage.demo`: a glowing hand points at the letter to catch ("Catch this one!") and the one to leave ("Not this one!"), then the game starts. Tap the hand to skip.
- `VOICE-LINES.md`: every child line with an id, for the recording.
Checks: play-local, play-heart, play-doors, play-catch; scratch checks for the spoken lines (speechSynthesis spied: the lines, his name left out, the letter-name line silent).
- Build the word and Which picture? open with the showing hand too (first 3 games).
- Today's gold door shows the lesson's new letters in Hebrew, big (אָ בָּ for lesson 1, then ב, ג ...; a nekudah on Mem: מַ מִ מוּ), over the English name (for the grown-up).
- `tests/play-noread.js` (GitHub plays it with the other Kriyah screen tests): every line the General shows goes to the voice; the machine never says Hebrew, a letter or nekudah name, a Hebrew sound or his name; pointing at a door says its name; the showing hand; his shield on his button; 0 errors; 1366 and 390.
NEXT: the phone courtyard's word buttons (ROOMS-WORLD/STAGE's floating icons replace them; VOICE only makes sure each says its name); the Listening game's own showing (it runs as a lesson: the grown-up does it with him, so it already has a person showing); the recordings when they come (REC in say.js).
Waits on: the recordings (who records: the HoS said a regular recording, English).
