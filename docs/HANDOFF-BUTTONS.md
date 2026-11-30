# Button system handoff (for the next builder)

Rules: `docs/BUTTON-SYSTEM.md` (binding; kit `src/UiKit.html` `window.TLK`; test `tests/lib/uikit.js`).

## Done (live 24 Nov 2026)
- Round ✕ top right on every boy pop-up: #411 (shelf, music, week page, story, Gam Zu, note sent, find my levels, K–1 warm-up games) and #420 (store, bank/badges/journey/week rooms, Kodesh drawer, Kodesh Quest, Taryag, Torah Journey, Library, picture zoom, Spark Path).
- How it was done, reuse it:
  - `TLK.x(attrs,'tr')` for a pop-up card, `TLK.x(attrs,'')` inside a header row. Always with a fallback when `window.TLK` is missing.
  - Header CSS like `.xx-hd button{...}` must become `button:not(.tlk)` or it restyles the kit.
  - `src/GameMap.html`: `body:has(.overlay,#hlx-shelf,#lg-games,#gm-room,#tlstore,...) :is(#pr-av,#bbx-door,#tlmenu){visibility:hidden}` hides the Workbook button, profile circle and corner dots behind pop-ups. Add new pop-ups/pages to that list.
  - `src/SignOutBar.html` makeRoom() skips while the dots are hidden (it used to push buttons ~20–90 px away from the corner).
- Pictures and the overlap check: `tools/screens/` (README there).
- K–1 game ✕ is 84 px (size of its speaker button), Moshe's decision 24 Nov.

## Not done
- Seen, not changed: story "For the Shabbos table" box (white words on pale yellow); Spark Path cannot be reached from the new home and opens under it (no z-index on #tr-ov).
- Picture zoom ✕ was never seen in a picture (could not reach a lesson with a real picture).

## Done: step 2, the house top left on full pages (25 Nov 2026)
- The big yellow HOME bar `#gm-nav` is gone (`navHTML` returns nothing, `#gm-nav{display:none}`). Every full page in `src/GameMap.html` (My map, Change subject, My work, My profile, All my lessons, Store page, Arcade, ...) has `hud()` = Back (only when `GM.from` is set) + `TLK.home('data-gmnav="home"','',TLK.young(grade))` + the money chip, top left. Never on the home.
- Chumash page (`src/ChumashPage.html`) and the Block Builders Workbook home (`src/BlockBuildersUI.html`): the old ✕ became the kit house (same `data-chm="close"` / `data-bb="close"`). `#bbx button` is now `#bbx button:not(.tlk)` so it does not restyle the kit.
- Phone, My map with the Workbook door: the money chip moves under the house so the door does not cover it.
- Tests: `tests/run.js` now checks ONE kit house top left on every page but the home and no HOME bar.
- Pictures: `docs/screens/house-before-*.jpg`, `house-after-*.jpg`. Check: `node tools/screens/pages.js OUT TAG GRADE`.

## Done: step 3, Arena and Mistake Detective (25 Nov 2026)
- Arena (`src/ArenaPage.html` `outBtns()`): kit house top left; kit Back before it on inner pages (they come from the Arena menu). Phone: the title moves under the buttons when Back is there.
- Mistake Detective review (`src/Review.html`): kit ✕ top left (`TLK.x`). Corner dots, profile and Workbook hide behind it (`#mdx.on` in the GameMap hide list). Its end buttons ("New cases", "Done") are not changed.
- Pictures: `docs/screens/arena-before-*.jpg`, `arena-after-*.jpg`. Check: `node tools/screens/arena.js OUT TAG GRADE`.

## Done: step 4, Back on inner pages (25 Nov 2026)
- Workbook job page: kit Back (to the workbook, `data-bb="home"`) + kit house (leaves the workbook) top left, replacing "◀ 📘". K-3 phone: the job title moves under the buttons.
- Chumash inner pages: kit Back (`data-chm="home"`) before the house, replacing "⬅ parsha".
- Pictures: `docs/screens/inner-back-after-*.jpg`.

## Done: step 5, information on the kit labels (25 Nov 2026)
- Every label a boy only reads is a kit pill or box (`TLK.pill`, `TLK.box`), one color per meaning: money green, progress blue, do-this-now yellow, rank violet, locked gray, subject pink. Holders are flat (no shadow, no outline).
  - Home tiles (`src/GameMap.html` `homeHTML`): "Do this now" (now), "Done" (prog), Arcade "Locked" (lock), My map "Math · Level 5" (subj), Store "You have $…" (money), "0 of 3 done today" (prog).
  - The money by the house (`hud()`): a money pill, **no longer a button** (the Store opens from its home tile). Test: `tests/run.js` "button system step 5".
  - My map: unit bar (subject pill, "N to the boss" / "Boss now!" / "Cleared"), goal card ("Your next level", "Today's pick", subject + levels-to-boss). My work: each round's "Your turn" / "Next" / "Cleared" / "Locked" / "Picked for you", the treasure chest line. Money page: "My money" box, today/this-week pills, payday, money story amounts.
  - Store pop-up (`src/StoreKid.html`): "My money" box, prices (money), "Yours" (prog), "Need $… more" (lock), holiday "Back before …" (lock), order states, My week boxes.
  - Arena home (`src/ArenaPage.html`): Arena points, wins (rank), showdowns, taught, "N more points to become …" (prog), trophies (rank), topic "Mastered" (prog).
  - Workbook home (`src/BlockBuildersUI.html`): "Next" (now), "Page on the way" (lock). Chumash home (`src/ChumashPage.html`): Parsha (subj), this week's (now), pesukim (prog), level and mastered (rank).
  - K–1 games path (`src/K1Only.html`): each game's number (now / prog / lock).
- Mistake Detective end (`src/Review.html`): "New cases" = `TLK.main`, "Done" = `TLK.quiet`, words only. Enter/focus use `.mdkit .tlk-main`.
- Pictures: `docs/screens/info-before-*.jpg`, `info-after-*.jpg`. Check: `node tools/screens/info.js OUT TAG GRADE` (+ `pages.js`, `arena.js`).

## Done: step 6, the Store pop-up's buttons on the kit (25 Nov 2026)
- `src/StoreKid.html`: tabs are words only; the open tab is a `now` label (you are here), the others kit quiet buttons; on a phone they wrap.
- Each card: "Buy it", "Make it my goal", "Use it" are kit quiet buttons (many cards, so no main); "My goal" and "In use" are labels with a quiet "Not my goal" / "Stop using it".
- "Go to the canteen" quiet; gift amounts quiet (the chosen one a money label); "Send $…" main.
- "Buy …?" question: main "Buy it" / "Send" / "Give it" + quiet "Not now" (title now readable: it was light text on white). Done card: main "Yay!". Paycheck: main "Put it in my bank".
- CSS like `.sttabs button` / `.stcard button` / `.amts button` (and GameMap's `body.gm-nav .sttabs button`) now use `:not(.tlk)`.
- Pictures: `docs/screens/store-buttons-before-*.jpg`, `store-buttons-after-*.jpg`. Check: `node tools/screens/info.js OUT TAG 5 storepop,storegive,storeask`.
- Not changed: the old home's goal bar and store button (`goalBar`, `.stbtn`), which only show on the old home.

## Done: a Sign out button on the home (25 Nov 2026)
- HoS: the boys can't find how to sign out. The home (`homeHTML` in `src/GameMap.html`) now has ONE kit quiet "Sign out" (`data-gm="pfout"`, the same action as My profile's) on the "0 of 3 done today" line, right side. The home test allows exactly this one extra button.
- Pictures: `docs/screens/home-signout-*.jpg`.

## Done: step 7, Arena, Chumash and Workbook buttons on the kit (25 Nov 2026)
- Arena (`src/ArenaPage.html`), Chumash (`src/ChumashPage.html`), Workbook (`src/BlockBuildersUI.html`): plain action buttons are `TLK.main` (the one thing to do now) / `TLK.quiet`, words only (no ▶ ⬅ ✏️ 📘 inside). The whole Workbook is on the kit: job cards are kit tiles with pills (Next / Done / sheet stars), tools Tap/Pen/Eraser/Undo/Clear are quiet buttons (the chosen one a `now` label), 🔊 "Read it to me" is `TLK.tool`, the sound on/off is a separate tool (🔔/🔕) so it never looks like Read it to me.
- Not changed: Arena home's big colored tiles and topic cards, Chumash activity cards (they are cards, not yet `tlk-tile`), Workbook pen colors and answer chips.
- Pictures: `docs/screens/step7-after-*.jpg`. Check: `node tools/screens/step7.js OUT TAG GRADE` (made-up Chumash Parsha, since the real one comes from Drive).

## Done: labels and kit buttons on the pages that still lacked them (26 Nov 2026)
- Mistake Detective (`src/Review.html`): points = rank label, "Case 2 of 6" = progress label (dots in kit colors), case number = progress, topic = subject, "Step 1 · Spot it" = do-this-now; "Open case #1" / "Next case" / "See my rank" = `TLK.main`, words only; 🔊 = `TLK.tool`; end score = rank + progress labels; the old home card's "Start a case" = quiet.
- My week page (`growthHTML` in `src/GameMap.html`): XP = rank, steps / "N to Silver" = progress; the 4 stat boxes are `TLK.box` (weeks blue, streak and bosses violet).
- Old rooms (`room()`): badge count, "Earned" = progress, rewards = money, tier = rank; "Play my week" quiet, "My Shabbos page" main. Fixed: the panels' titles and words were white on white; the Chumash & Timeline Lab door (`#clab-door`) now hides behind pop-ups.
- Lessons: the "Learn it" card (`src/LearnFlow.html`) = now label, Read it to me tool, "I'm ready" main, "Show me step by step" quiet; "Help me" = quiet; the step names above the lesson are progress labels (the step he is on yellow). One Bite (`src/OneBite.html`): kit ✕ (asks "Leave this lesson?" with Keep learning main + Leave quiet), Read it to me and Easy-read tools, footer buttons main / quiet words only (no ▶), section tags = now labels, money earned = money label. Seen: a One Bite lesson and its "Leave this lesson?" (made-up boy, grade 5).
- Arena home (`src/ArenaPage.html`): the 5 big colored buttons are kit tiles (`TILE()`), normal case. Chumash (`src/ChumashPage.html`): activity and level cards are kit tiles (`ACT()`), stars = rank label ("Not started" = locked), "Your level" = now label.
- Pictures: `docs/screens/labels-before-*.jpg`, `labels-after-*.jpg` (grade 5), `labels-after-gr2-*.jpg` (grade 2). Check: `node tools/screens/labels.js OUT TAG GRADE` (prints any visible non-kit button and any label with a shadow).

## Done: the classic lesson frame on the kit (30 Nov 2026)
- `src/SignOutBar.html`: the "‹ Map" arrow top left is now the kit ✕; in a lesson it always asks "Leave this lesson?" (Keep learning main, Leave quiet); on the end screen it just leaves. A new last `<script>` there ("THE LESSON FRAME ON THE KIT") gives the old screens' buttons the kit look each time they draw (QuestPage.html is at its size limit): Check / Next / Finish / Turn it in / Next level / Try again / Start the questions / Flip it / Back to work = main; Take a picture / Write it / Teach me how / See my map / ‹ Back / Pause / Say it again / I give up = quiet, words only; 🔊 and 🚩 and the teacher show's voice button = round tools; "Start the questions ✕" = the round ✕ top right; "1 / 8" = progress label, "🔥 3 in a row" = rank label. Covers `.play`, `.result`, the teacher show `#tchb`, the Joke Jar `#jj-ctl`. Answer cards, tiles and map stops are not touched.
- Also: the clock moves bottom left during a lesson on wide screens (it was under the ✕); on a phone the goal bar starts after the ✕; the lesson ✕ hides while the teacher show or Joke Jar (which have their own) is open; K–2 get no "‹ Back" in the teacher show (rule: Back on teaching screens is grade 3+).
- Pictures: `docs/screens/lessonframe-before-*.jpg`, `lessonframe-after-*.jpg`, `lessonframe-after-gr2-*.jpg`. Check: `node tools/screens/lessonframe.js OUT TAG GRADE` (prints any visible non-kit button and underlined link; the only one left is the lesson clock, a picture of the time).

## Next
- Not changed: the lesson clock (`#tlclock`, tap to make it bigger) is its own widget, not a kit button. The generic `overlay()` pop-ups (phase intros, the Joke Jar) have no round ✕ top right. Mistake Detective's answer buttons, Arena avatars, subject/topic cards and the Joke Jar's punchline picks and votes are answer/picker cards, left as they are.

## Done: round speaker buttons (26 Nov 2026)
- HoS: small buttons are round. The lesson speaker (`.qrow .say`, and every `button.say`) is a perfect 52 px circle, icon only (`src/Shine.html`). Picture: `docs/screens/round-speaker-after.jpg`.
- Same day: small kit buttons (`tlk-small`: Sign out on the home, Turn off, Choose music, Change, Show me) are pills, and the lesson 🚩 (`.tlrep`, `src/Helpers.html`) is round. Rule in `docs/BUTTON-SYSTEM.md` ("Shape by size"). Picture: `docs/screens/shapes-after.jpg`.
## Done: the button tour (26 Nov 2026)
- Plan and HoS answers: `docs/BUTTON-TUTORIAL-PLAN.md` (#551). Round 💡 right of Sign out on the home (`data-gm="pftour"`, the home test allows exactly it), a "How the buttons work" card with 3 small previews on the right side of My profile, under My levels (`.pr-tour`); hint pop-up for the first 10 sign-ins; K–3 short spoken tour, 4+ 12 cards. Code at the end of `src/GameMap.html` (`TLTOUR`). Do not add a second `<script>` block to GameMap.html (Photos.js strips only the outer tags), and the `tt-` names belong to Torah Tracks (the tour uses `tlt-`).
- Later (Moshe 26 Nov, not now): a button on the tour card to move it to the bottom of My profile once a boy does not need it anymore.
## Done: the house's shadow on full pages (30 Nov 2026)
- `src/GameMap.html` `.gm-top` (the sticky top bar of My map, My work, My profile, My money, All my lessons ...) clips everything below its box (`clip-path`), which cut the kit house's and Back's soft shadow flat. Its bottom padding is now 22 px (was 4), so the whole shadow shows. The kit is not changed. Pictures: `docs/screens/house-shadow-before.jpg`, `house-shadow-after.jpg`. Arena and Workbook houses were already fine.
## Done: the app tour and the lightbulb's choice (30 Nov 2026, Moshe OK'd it)
- The 💡 on the home now asks "What do you want to learn?": 👆 The buttons (the button tour) or 🏠 The app (new). My profile has a "How the app works" card. The app tour lights each home card; the boy taps the real card to go on. Plan and exact words: `docs/APP-TOUR-PLAN.md`. Code: `TLAPP` at the end of `src/GameMap.html`. Pictures: `docs/screens/apptour-*.jpg`; check: `node tools/screens/apptour.js OUT TAG GRADE`.
## Done: his first letter as a picture choice (30 Nov 2026)
- My profile, "Pick your picture" (`pfPick` in `src/GameMap.html`): the first choice is his first letter (the start look). Tapping it clears `st.av` and the Arena's `arAv`, so the letter shows again. Nothing is typed. Pictures: `docs/screens/avatar-letter-*.jpg`. (The new shell's `src/ShProfile.html` picker, not live, is not changed.)
## Done: the staff look, step 1 (30 Nov 2026)
- Staff pages (adults; cleared with the HoS): one action button shape, pill choices, square status tags with a Color key, plain-word tabs. Rules and next steps: `docs/STAFF-LOOK-PLAN.md`. Code: the last script in `src/StaffHome.html` (`NOEMOJI` switch: the HoS may want emojis back).
