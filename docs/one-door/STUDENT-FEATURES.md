# Boys' side: every feature, old home vs new shell (read from origin/main 1213534, 2026-12-01)

Read-only inventory. Starting list: `docs/SHELL-OVERHAUL.md`; every row checked against code on origin/main. Line numbers are origin/main.

**How the shell really loads (it matters for every row):** `src/Photos.js:293-299` loads ShellKit, then **ShHome**, then ShMoney, ShProfile, ShWork, ShCity, ShPlaces. `SHK.place()` replaces a place with the same id (`ShellKit.html:351`), so **every stand-in in ShHome (`ShHome.html:30-46`) is overwritten by the workstream's real place**. The stand-ins' `nav()`/`door()`/`tap()` doors (ShHome:25-27, 101-102) are dead code today. The places the boy really gets:
- Great Terrace home (`#sh-home`, ShHome): his day (stones, one gold **Start**, his rebbe's picks), the clock-and-money capsule, confetti cannon (if bought), Sign out; four doors: Learn, Money, Me, Play (+ From my rebbe when there is a note). (2026-12-02: My work is merged into the home.)
- Golden City page (`city`, ShHome:49): Store, Canteen, Game Pavilion (if MD or KQ exists), Chavrusa Arena, The Workshop (if BB or Lab eligible), Olam Haba.
- `INSIDE` (ShellKit.html:356): Trophy Hall and Music are not on any home row; only from My profile.
- Under `#sh-home` (z-index 40) the old GameMap `#gm` home and the old `vHub()` home (HomePlus/HomeLift/HomeLayout/RebbePick/TorahPlus/...) are still drawn on every render. `body.shk-on` hides `#tlclock, #tlcash, .shm-badge, #tl-tourhint, #bbx-door, #clab-door, #pr-av, #ohsky` (ShellKit.html:119, 134) only while a shell page or the home is up.

- 2026-12-03, A TEACHER CAN GIVE A GAME (master prompt 1.4, "when something's assigned, the game should be the drills"; Games row G-DOORS): Teachers › Give work › Independent Study › Change his list has a "Games" row (every game on the game core, with its subject); the boy gets the game itself on his list, and his card names its subject ("Math game", no longer "Math facts game" for every game).
- 2026-12-02, EVERY LEARNING GAME IN THE GAME PAVILION (Games row G-DOORS): each game on the game core (`TLGAME.list`, today The Sky Bridges) is a tile at the top of the Game Pavilion (`src/ShCity.html`) with its subject; it opens the game itself, the same game his day can give him as his Math. No new place, no old screen.
**Done since this list was made (keep this short log up to date; newest first):**
- 2026-12-02, OLD HOME HELPER CODE DELETED (HoS: "I need things actually deleted, not just covered up"): HomePlus keeps only the effects switch and the FX (its sign-in logo wrapper, honeycomb card and old top-bar rules are gone); HomeLift keeps only the Olam Haba cloud, its glow and the "My Olam Haba" sheet (the chizuk band, the word strip, the wide-row layout and the old Pathfinder gate colors are gone); Shine keeps the lesson polish and the clock (the old home order, the "thought for today" ribbon and the "More worlds" row are gone, and its watcher on the whole page is now a render hook); LblGateUI keeps only the level gate (the Today box, Library filters and its page watcher are gone); MasteryReview's card for the old Library is gone (the review opens from Me › All my lessons). Dead names (#tlmenu, .tl-out, hlx-*, hptile) are cleaned out. LessonPop and LearnFlow stay: they style and run the lesson itself. `tests/lib/deleted.js` fails if any of it comes back.
- 2026-12-02, ONE SIGN-IN SCREEN (HoS: "the clean, top layer without 1,000 stuff colliding and clashing"): HomePage, SignInEnergy, Warp3D (the 3D galaxy, its welcome and map-home looks) and CalmScreens are DELETED; the sign-in is one file, `src/SignIn.html`: the royal Gate with the lock in its doors (unchanged), the 4th number signs in by itself, sign-in in one trip, the Tashbar thoughts. Also deleted: the 🎵 HYPE button and the floating 🎵 guest-sound button (TashbarSound) on the sign-in (music is in Me), the old corner menu (three dots, its bubbles and its two page watchers) and the floating "Sign out" button. SignOutBar keeps the sign-out engine (save first, 5 quiet minutes with "Still there?", `TL_MENU.actions`), the lesson's round X and the lesson frame, plus the page basics moved from CalmScreens/HomePage (pop-ups that fit and open at the top, calm pop-up fade, focus rings, soft shadows, now without a page watcher). The effects switch's home is Me › Settings (tests/lib/effects.js). `tests/lib/signin.js` (was warp3d.js) and `tests/lib/deleted.js` fail if an old layer comes back.
- 2026-12-02, GAMES ARE CURRICULUM (school: "this games should be curriculum ... I don't know why we're making it like a treat"; Games row G-DOORS): on his day (Today's list, `src/DailyPlan.js`), a Reading, Writing or Math line whose next step a live game teaches IS that game: the home names the game, its one gold Start opens it (`SHK.openLesson('GAME.<id>')`, ShellKit), and one full round covers the line. No new place and no new door: the game opens from his day's Start.
- 2026-12-02, NOTHING IS A REWARD (school: "there are no arcade games anywhere. evrything is educational"; Games row G-DOORS): the Chavrusa Arena and the Game Pavilion are open all day (no more "Opens when your work is done", `src/ShCity.html`), his day on the home no longer ends with a "Games / Play!" stone (`src/ShHome.html`), and SHK.today() has no lock line (`src/ShWork.html`). Same places, same doors; nothing removed.
- 2026-12-02, MY KINGDOM (Games row G-META, `src/GameKingdom.js`, `src/GameKingdomUI.html`): one new place, no old screen: the map of every practice game (islands lit by mastery). Its one door is inside the game core (a quiet "My Kingdom" on a game's map screen and on a round that mastered something); its island card's Play opens the same game (TLGAME) as everywhere else.
- 2026-12-02, THE OLD PATHFINDER PAGES DELETED (HoS: "delete all the old layers ... nothing to open up that can bring people to weird places"; Pathfinder is paused): PathfinderPage, PathfinderUxPage, PathfinderQuest (explorer, trail stations, chests, Coin Catch), PathfinderKodeshUI, PathfinderArtUI, PathfinderMore (v5 stops), PathfinderTapUI and the page route (`pfDoGet_`, the `pf`/`pfstaff` fast pages). An old `?pf=1` link now opens the boy's home. The engine stays for a later bonus or staff assessment; the Level Check a boy takes by choice and the bonus round (PathfinderCard `tlLevelCheckTake`, BonusOffer) are untouched. `tests/lib/deleted.js` fails if any of it comes back.
- 2026-12-02, OLD POP-UPS AND OLD IDEAS DELETED (HoS: "delete all the old cycles, all the old ideas that we're not using anymore ... so that they don't keep on popping up and they lighten up the whole program"): the Daily Quest and its toasts, personal bests, the mystery box, the old level-up, new-land and milestone boxes, the stretch break, the morning vort box (and its page watcher), the after-lesson Joke Jar box, the old math level check, the Rabbi K / Rabbi S guides (Guides.html), the old Talk to my Rebbe box (TalkRebbe.html), Today's path (DailyPath.html), the Pathfinder day-1 start (PathfinderGo.html). Teacher and parent reminders, the level gate's "not yet" note and every lesson question box now use the new pop-up look. shell-kit fails if a deleted box or file comes back.
- 2026-12-02, SHARP SCREENS (HoS: "all the buttons are clear ... the drop down boxes should be covering the full text ... very sharp and fresh"): every boys' page checked at 1366x768 and 390 px for cut-off button text, too-narrow drop-downs, overlapping buttons and text running off the screen. Fixed: Me and Talk to my Rebbe / the Canteen shared one style name, so whichever opened second had no styling (the Talk form showed a tiny drop-down and box); long labels now wrap inside their space; phone door labels fit; emoji doors look like the picture doors; the phone home's clock, money and Sign out sit on one row. `shell-kit` now fails if two files share a style name.
- 2026-12-02, DELETED, NOT HIDDEN (HoS: "I need things actually deleted, not just covered up"): the old "Welcome back" box with "Let's go" had come back after sign-in (the GameMap wrapper that hid it was cut that morning). Deleted from the code: the box (`welcome`), the old hub page (`vHub`) and its journey map, the old hub's "Look how far you've come" panel (`p3HubHTML`), and the old hub add-ons in TaryagQuest and TorahTracks; HomePlus, HomeLift, TaryagQuest and TorahTracks no longer depend on the old hub to run. Before the new home is ready the screen is empty for a moment, never an old page. A test now fails if any of them comes back.
- 2026-12-02, NO VOCALS OR WORDS IN ANY MUSIC (HoS: "make sure no music has any vocals or words"): every song is instrumental (classical, ragtime, game tunes, and the app's own high-energy music). Taken out: "Happy Whistling Ukulele" (whistling) and "In the Hall of the Mountain King" (one version has a choir). The rule is written at the top of the song list in src/MusicServer.js.
- 2026-12-02, A QUIET LESSON TOP (HoS: clear): while he plays a lesson there is no "Next goal" bar (only his 🔥 streak when he has one); a boss round shows one progress line (the boss's strength bar), not two rows of bars; the Olam Haba cloud waits in the bottom corner instead of covering the Check button.
- 2026-12-02, CLEAR PAGES (HoS: "we want it to be clear ... we don't necessarily want the buttons to fill up the whole screen"): Learn (was My learning) shows one goal card (subject, level and boss on one line, the lesson, You'll learn, Start) and its doors as picture stones on the ledge (Subjects, Skill tree, All lessons, Chavrusa Arena, The Workshop, Torah Tracks, My Library) instead of seven pill buttons; Me shows his card, his levels, the school goal and his stuff, with picture doors (Trophy Hall, My week, Olam Haba, Talk to my Rebbe, ⚙️ Settings) and his settings (Sound, Effects, Music, How it works) in one Settings pop-up; the home's Start is no longer full width on a phone.
- 2026-12-02, FOUR MUSIC MOODS (HoS approved the plan): the Music page has Calm (the calm songs), Happy (the cheerful songs), Energy (all the high-energy beats and the lively orchestra) and Quiet (no music) instead of 15 styles. A boy who saved an old style hears the nearest of the four.
- 2026-12-02, HIS DAY IS THE HOME (HoS: "insane simplicity, insane clarity"; the plan approved "yes to everything"): the My work page is gone; the home shows today's stones (done, now, next, the Game Pavilion), the lesson he does now with the ONE gold Start, his rebbe's picks, the treasure chest line and (for a crew boy) the Canteen Crew card, then four doors: Learn, Money, Me, Play (+ "From my rebbe" when there is a note). The clock and his money are one clean capsule on every page (HoS: "the money should be on every page"). The school goal moved to Me. Today's path (TEST boys only) is dropped.
- 2026-12-02, the old corner menu (⋮, SignOutBar `#tlmenu`) is hidden for every boy in the shell (grade 2 and up, `body.shk-boy`): Sign out is on the home and in Me, Sound, Music and Talk to my Rebbe are in Me. The engine (`TL_MENU`), the save before sign-out and the quiet-minutes sign-out stay; K-1 keeps its own Bye.
- 2026-12-02, the old homes are gone for grade 2 and up: the old hub (`vHub`) draws nothing under the shell (QuestPage `render`), and GameMap.html is cut from 213 KB to its engine (~45 KB: map data, plan, `GM_PLAY`, `GM_STATE`, `GM_VORT`, the new-look win moment and all-done party, the lesson look, `SH_SYNC`). Deleted with it: the old map pages and styles, the profile dot, map read-aloud, the button tour and app tour (`TLTOUR`, `TLAPP`), the old welcome and the theme tune (old layers, docs/ONE-DOOR.md). Kindergarten and Grade 1 keep their own path. The old-page tests (tests/run.js map home, tests/lib/dailyplan.js page) are replaced by the map engine check; tests/lib/shell-work.js already checks Today's list on the new My work.
- 2026-12-02, old layers deleted: WelcomeJoy, HomeFocus, TorahPlus, RebbePick, HomeLayout, BoyLibrary, ArenaPage and StoreKid are gone (the shell has its own Library, Arena and Store/money engine; ShWork keeps the rebbe's desk as `TL_DESK`); HomePlus keeps only the effects switch, the sign-in logo and the FX (the old home makeover and the treasure-chest pop-up are gone); HomeLift keeps only the Olam Haba cloud, the pop-up guide and the Olam Haba sheet (the chizuk band, old welcome and calm old home are gone). The Joke Book (section 3, item 1) has its one door in the Game Pavilion. A lesson that is not ready says so (never the old All my lessons page).
- 2026-12-02, the Chumash page (row 82) opens as a shell page on top of Torah Tracks (its house, one Back, a cream page behind the pesukim); the shell and the Golden City's Arena use its engine as `TLPAR` (the 15 old `tlChm` doors are 0); the old hub's Chumash card is gone.
- 2026-12-01, nothing pops before a lesson (HoS: "lets take out all pathfinder tests and pre lesson checks for now ... Just jump right into the lesson"): Start always opens the lesson. Switches, all default 'off' ('on' brings one back): `PF_LC_BEFORE` (level check, PathfinderCard), `CU_PRE` (unit pre-check) and `CU_GATE` (unit check of an unpassed earlier unit) in CoreUnits, `AD_FAST` (Fast track, Adapt), `OB_READY` (One Bite ready check). The 25% pay cut is off (`PF_REWARD.ON = false`). Every engine stays; the level check is taken by choice from My learning (the "Level check" stop and a quiet "Level check" button). Test: `tests/lib/shell-startnow.js`.
- 2026-12-01, old pop-ups off with the new shell: the welcome pop-up (it repeated the home with a second gold Play; today's vort is now on the home under his greeting), payday opening the old Store (My money shows payday), the old treasure-chest pop-up (a new-look card instead), the second big shout-out (My work shows it once), the old rank / Daily Quest / mystery-box pops. Kept on purpose: the corner menu (it holds the Effects on/off switch the HoS asked for on every screen), the theme tune, and the note-from-home pop-up (a real message from parents).
- 2026-12-01, inner doors: the old button tour is replaced by "How it works" in Me (a short card about the buttons; row 78); the win moment and the all-done party send Map to My learning and Arcade to the Golden City (never the old pages); the backup doors to the old Store, Canteen, Library and music panel are gone; a lesson that is not ready says so instead of opening the old All my lessons; the dead stand-ins on the home are gone. Still open: level checks, Daily Mix and review, Kinder Kriyah, Block Builders and Chumash Lab (learning tools, each opened from its one door), "More to learn" (old pack pop-ups) and the old Chumash page.
- 2026-12-01, home with one Start and four doors: the home has his work (the one gold Start) and four doors, My learning, My money, Me, Free time. Free time flies him up to the Golden City, where the Game Pavilion, the Store and the Canteen live (only there; My money keeps only money things); Torah Tracks, My Library, the Workshop and the Chavrusa Arena in My learning; Talk to my Rebbe and Olam Haba in Me. The 💡 tour is no longer on the home (it is in Me only; row 78). My money has ONE history (rows 60, 61, 65, 67: "My money history" holds the account, payday, this week, the latest deposit and every line). One scoreboard: no XP and no bosses count (rows 76 and the Trophy Hall), no stamps or mitzvos counters (row 79, Taryag), no "pearl still waiting" placeholders (row 93: only the pearls he found); My week is what he learned this week; Me shows his one rank. Torah Tracks' Start is quiet.

Status words: **REBUILT** (in a shell place, new code) · **OPENS OLD SCREEN** (a shell button opens an old file's screen/engine) · **OLD LAYER** (appears by itself: pop-up, floating button, corner menu, sound) · **MISSING** (no shell home; lost on delete) · **ENGINE KEPT** (old file is the engine the shell calls; deleting it breaks the shell place).

| # | Feature (plain words) | Old: file + how reached | Server call(s) | New shell home today (place id + where, or NONE) | Status | Duplicate doors (every other way in) |
|---|---|---|---|---|---|---|
| **A. Sign-in, frame, always-on** |||||||
| 1 | Sign-in keypad (4 dots, 0-9, delete, Sign in, staff/parent redirect) | QuestPage `vSignin` + HomePage fast sign-in | `msBootstrap`, `msSignInFast` (fallback `msSignInCode`, `msLoad`, `msAppUrl`) | SignIn.html (the Gate) | REBUILT 2026-12-02: the one sign-in screen, src/SignIn.html (QuestPage `vSignin` stays under it until QuestPage is cleaned) | — |
| 2 | Sign-in look: honey logo, chalkboard, Hebrew date, rocket/hype line, 🎵 HYPE, 3D galaxy keypad | HomePage, SignInEnergy, Warp3D | — | SignIn.html (the Gate: greeting, Hebrew date and thoughts on its clouds) | DELETED 2026-12-02 (one sign-in screen; HYPE dropped, music is in Me) | — |
| 3 | Gate fly-through after sign-in (grade 2+) | ClassMode `ycGate` | — | NONE (ClassMode, workstream 0) | OLD LAYER (shell-look art, in ClassMode.html) | — |
| 4 | Welcome pop-up "Welcome back, <name>!": streak, money, Your next level + gold **Play**, My home, Some chizuk, Today's vort | GameMap `welcome` wrapper (`GameMap.html:1500-1507`, restyled `.gmw.shw` when shell live); WelcomeJoy and base welcome skipped | — | NONE (drawn by GameMap over the shell) | OLD LAYER (GameMap). Its **Play** clicks `#gm .gm-goal .gm-play` (GameMap:1524), which exists only on the old map tab, so on the shell home it likely does nothing (verify by play) | Shell home Start; My work Start |
| 5 | "Some chizuk" / "What would help you today?" / Today's Vort morning box / Chizuk Minute | SimchaLife `sm-need`, `morning` | — | today's vort on the home | DELETED 2026-12-02 (the box and the page watcher that opened it) | — |
| 6 | Theme tune (Ma'oz Tzur, 20 s on sign-in) | GameMap 1321-1430 | fetch `/sounds/theme.mp3` | NONE | OLD LAYER (sound) | — |
| 7 | Corner menu (three dots): Sign out, Message my rebbe, Sound, Music pill, play/pause, next | SignOutBar `#tlmenu` (still shows over the shell, restyled ShellKit:42-43) | (`crSend` via TalkRebbe) | NONE as a place; Sign out on home; Sound/Music in `profile` settings | DELETED 2026-12-02 (the corner menu UI and its page watchers; `TL_MENU.actions` stays in SignOutBar) | Home Sign out; `profile` Sound/Music/Sign out; `talk` place |
| 8 | Auto sign-out after 5 quiet minutes + 30 s warning | SignOutBar:4-25 | `msSave` (save first) | NONE (behaviour) | ENGINE KEPT (SignOutBar, trimmed 2026-12-02) | — |
| 9 | Sign out saves first (`data-act="signout"` capture) | SignOutBar:8 | `msSave` | used by shell via `TL_MENU.actions.signOut` | ENGINE KEPT (SignOutBar) | Home Sign out (`data-gm="pfout"` → GameMap:705), profile Sign out, corner menu, K-1 Bye |
| 10 | Lesson Back arrow / "Go back to the map?" confirm | SignOutBar:30-75 `.tl-back` | — | lesson side (the seam) | ENGINE KEPT (SignOutBar: the kit round X, "Leave this lesson?") | lesson's own quit |
| 11 | Money badge `#tlcash` ("MY MONEY $x", +today) | StoreKid pill | — | shell money chip `SHK.cash()` on every page | REBUILT on shell pages; old badge still shows in lessons and on old GameMap pages | ShMoney badge engine (off while StoreKid loaded) |
| 12 | Clock `#tlclock` | Shine.html | — | shell clock chip `SHK.clock()` | REBUILT on shell pages; old clock still in lessons | — |
| 13 | Olam Haba sky column `#ohsky` (light grows, sparks) | OlamHaba.html | (`st.ohb` via `msSave`) | `olamhaba` (city) shows the cloud as a page | OLD LAYER (hidden under shell, shows in lessons; ShPlaces reads `st.ohb` that OlamHaba fills = ENGINE KEPT) | tapping `#ohb` in a lesson opens old `.ohsheet` |
| 14 | Floating Workbook door `#bbx-door`, Chumash Lab door `#clab-door`, profile dot `#pr-av` | BlockBuildersUI, ChumashLab, GameMap | — | `workshop` tags; `profile` tag | OLD LAYER (hidden by shk-on; visible on old GameMap pages and in the app tour) | — |
| 15 | Lightbulb hint `#tl-tourhint` (first 10 sign-ins) | GameMap 1534-1551 | — | NONE | OLD LAYER (hidden by shk-on) | — |
| 16 | Kid reminders "A note from home" pop-up + Got it | KidReminders | `kpMine`, `kpAck` | the new shell pop-up `kpr` (never during a lesson; closed by the app = comes back unread) | REBUILT 2026-12-02 (old box only without the shell) | — |
| 17 | Tap effects for everyone: big cursor, tap splash/swipe blade, cha-ching + count-up, honey jar in lessons, Sky Vault on right answers | HomePlus `HP_FX` | (`msSave`) | NONE (ShMoney carries store-item effects only; issue #648 says HP_FX needs an owner) | OLD LAYER / MISSING owner | — |
| 18 | Weekly treasure chest pop-up "Treasure chest! +$x" | HomePlus `chestOpen` (`.hpchestov`) when `msSave` returns `chest.paid` | `msSave` `.chest` | `bank` shows chest state; no pop-up in shell | OLD LAYER | — |
| 19 | Olive-oil Chanukah trail; Sufganiyah jelly trail | OilTrail, JellyTrail | — | `profile` "Finger effects" switch (st.fx) | OLD LAYER (engine kept; shell-aware) | Store wear |
| 20 | Boot cover, calm pop-up fade, focus rings, soft 3D | CalmScreens | — | cover lifted by SignIn.html; fade, focus rings, soft shadows in SignOutBar page basics | REBUILT 2026-12-02 (CalmScreens deleted; no page watcher) | — |
| 21 | "One moment…" tap hold while pieces load; K-1 "Getting your games ready" cover | Speed.js loader | `msQuestToolsParts` | NONE | infra (loader, keep) | — |
| 22 | FireLinks hand-off to parent/spark/canteen pages | FireLinks | `tlHandoff` | NONE | infra (keep) | — |
| 23 | Pathfinder day-1 auto start (`tl-pfgo`) | PathfinderGo | — | — | DELETED 2026-12-02 (TEST boys only) | — |
| 24 | Add-on notes 2.5 s after sign-in | `TLT.notes()` | — | NONE | OLD LAYER | — |
| **B. Home and today's work** |||||||
| 25 | Home greeting, his name dressed in crown/buddy/frame/title, home theme color, savings-goal line | GameMap home / StoreKid goal bar | — | `#sh-home` top plaque (ShHome:79-86, `SHM.nameHTML/goalLine/themeClass`) | REBUILT | — |
| 26 | "N of M done today" line | GameMap home | — | `#sh-home` plaque (ShHome:20-23) | REBUILT | `work` page |
| 27 | Gold Start: today's lesson at once | GameMap goal / old "Start my day" | — | `#sh-home` ledge main tile Start `data-shnow` (ShHome:83, 99) | REBUILT | `work` "Do this now" Start; welcome Play |
| 28 | Confetti cannon (bought bonus) | StoreKid `data-st=cannon` | — | `#sh-home` tool `data-shm-cannon` (ShMoney:559-560) | REBUILT | old home |
| 29 | "Just finished: X ✓" after a lesson | — | — | `#sh-home` pill (ShHome:85; ShellKit:380-382 landing) | REBUILT (new) | — |
| 30 | My work page: rounds / Today's list, Your turn, Next, "Nothing left, tell your rebbe", bonus round, chest line | GameMap `missions` | `tdlToday` | the HOME's day card (`SHK.day`, ShHome `dayHTML`): stones for the rounds / list, the Game Pavilion stone, the one gold Start, the chest line | REBUILT (2026-12-02: the My work page is merged into the home) | — |
| 31 | Today's list (Grade 2 up) rows ✓, opens only on server `complete` | DailyPlanUI `tlDailyPlan` | `tdlToday` | `work` (reads `TL_TDL` from DailyPlanUI or asks itself) | REBUILT (DailyPlanUI still runs; shared data) | — |
| 32 | Today's path (Pathfinder D, TEST boys): stops, booster, about N min, climb pop-up | DailyPath `#pfd-ov` | `pfdToday`, `msSave.pfd` | `shw-climb` pop only | DROPPED 2026-12-02 (HoS approved the plan: made-up TEST boys only, Pathfinder D paused; the climb pop-up after a save stays) | — |
| 33 | Rebbe picks "Picked for you" with Start | RebbePick `.rp` + GameMap rows | `sgMyDesk` | the home's day card (📌 picks) and the home's "From my rebbe" pop-up (`SHK.openRebbe`) | REBUILT | `library` "For me" tab |
| 34 | Shout-outs (star of the week, goals, praise, Torah moment, Good Shabbos, reply) + Thank you | RebbePick | `sgMyDesk`, `sgShoutSeen` | the home's "From my rebbe" door (shows only when there is a note) → `shw-rebbe` pop-up | REBUILT | — |
| 35 | New shout-out opens BIG once with confetti | RebbePick `.rp-ov` (polls every 1.5 s on the hidden old home) | `sgShoutSeen` | `shw-shout` pop on the home (ShWork:249-258, skips one RebbePick already showed) | REBUILT + OLD LAYER duplicate (RebbePick's pop can still appear over the shell) | — |
| 36 | School goal for the month + most improved | Helpers `.sgoal` | `msSchoolGoal` | `profile` (Me), `SHK.goalHTML` | REBUILT | — |
| 37 | Daily Mix spaced review (up to 8 questions) | Review.html `[data-rvmix]` | (state via `msSave`) | `games` Daily Mix tile (ShCity:393 → `TLREVIEW.startMix`); also `work` via the panel list | OPENS OLD SCREEN (Review.html engine) | `work` more-for-today; old My Stuff |
| 38 | Mastery review "Keep it strong" (1/3/7/14/30/60 days) | MasteryReview engine (`tlMasteryQuick`) | (state) | `profile` → All my lessons tile `data-shp="mr"` (ShProfile → `tlMasteryQuick`) | REBUILT (the old Library card `#mr-card` DELETED 2026-12-02) | — |
| 39 | Today's Quest (3 daily goals), quest chip, quest toasts | Motivation `p3Quest`, `p3Chip` | (state) | — | DELETED 2026-12-02 (old idea; it popped toasts in lessons) | — |
| 40 | Personal bests, mystery unlock, rank-up full-screen pop-ups; map marker pick | Motivation `p3Queue/p3Full/p3Mystery/p3LevelUp` | (state) | — | DELETED 2026-12-02 (old pop-ups); the new win moment stays | — |
| 41 | Play my week (replay) | Motivation `p3replay` | — | — | DELETED 2026-12-02 (old idea, not reachable) | — |
| 42 | My Shabbos page (print) | Motivation `p3shab`, `p3print` | — | — | DELETED 2026-12-02 (old idea, not reachable) | — |
| 43 | Journey map room, "Welcome to a new land" and "Milestone reached!" pop-ups, Stretch break | QuestPage `.journey`, result pop-ups, `breakCard` | — | — | DELETED 2026-12-02 | — |
| 44 | What's new (21-day NEW tags) | HomePlus `.hpnew` / HomeLift | — | NONE | MISSING | — |
| 45 | Chizuk band + rotating marquee | (was HomeLift `.hlband`, `.hlmq`) | — | the thought for today rotates on the sign-in (SignIn.html `TL_THOUGHTS`) | DELETED 2026-12-02 (old home layer) | — |
| 46 | Win moment: Level clear / Boss beaten / Rank up, loot, "You earned +$x" | GameMap `winMoment/celebrate` (`#gm-cel`, restyled `.shw-cel` GameMap:1025-1033) | — (ledger) | NONE as a place (fires on landing home) | OLD LAYER (GameMap). Its gold **Next level** → `play(nx)`; **Map** → `GM.tab='map'` = **old GameMap map page** (GameMap:880) | — |
| 47 | Daily party "All done today!" / "Challenge complete!" | GameMap `checkDaily` (GameMap:1050) | — (bonus by server) | NONE | OLD LAYER. Gold **Arcade** → `GM.tab='games'` = **old GameMap Arcade**; **Map** → old map | — |
| 48 | Level Check before a new Math/Reading level (#pf-cf, quarter-pay note) | PathfinderCard (wraps `startMission`) | `pfLevelCheckStart`, `pfLevelCheckSave`, `kmMyMap` | **SWITCHED OFF (HoS 2026-12-01: "turn off the level check everywhere ... instantly a kid can get right into the work")**: `PF_LC.ON` false in PathfinderLevel.js, so no level waits, the map shows no "Level check" stop and every lesson pays in full. Code kept, so it can be switched back on; even then it no longer pops before a lesson (`PF_LC_BEFORE` 'off', #1169) and opens by choice only | NONE (off) | — |
| 49 | Fast track offer. **No longer offered when a lesson starts (HoS 2026-12-01, `AD_FAST` 'off'); engine kept** | Adapt (wraps `startMission`) | — | none while off | ENGINE KEPT (switched off) | — |
| 50 | Chemdas sing-along before `LK.CHEM.L04.*` | TorahTracks `#csg` (wraps `startMission`) | — | seam | ENGINE KEPT (TorahTracks must stay or move) | — |
| **C. My map and subjects** |||||||
| 51 | My map trail: unit, N to boss, stops, BOSS, locked message, goal card, Read it to me, first-open glide | GameMap `map` | `kmMyMap` | `map` (ShWork) | REBUILT | old GameMap map (from win moment / daily party) |
| 52 | Change subject (worlds incl. Kodesh) | GameMap `subjects` | — | `map` → My subjects inner page | REBUILT | — |
| 53 | Skill tree + node sheet | GameMap `treeview` | — | `map` → Skill tree; also `profile` → Skill tree | REBUILT (twice) | 2 shell doors (audit wanted 1) |
| 54 | Find my levels (Math, Reading, Social Studies) | QuestPage/ReadMore `tlFindLevelCard` cards, HomePlus `data-hp=levels` | `msAppUrl` (placement) | **REMOVED (HoS 2026-12-01, level check off everywhere)**: no button in My map, My subjects, Profile or the old home; `tlOpenCheck` is defined only with `window.TL_LEVEL_CHECK_ON`. Staff set levels (Teachers › Give work › Independent Study); with none set he starts at his grade | NONE (removed) | 0 shell doors |
| 55 | "More to learn" subject panels: Limudei Kodesh ladders, Science, Electives (Atom, Thinking & Arts), Fact Finders, Spark Path, Computer Town, Life & Money, Social Studies, B'Simcha, Hashem Moments, KLearn Practice Again, K/G1-G6 packs, Algebra Ascent | `tlFindLevelCard` chain on the old hub → HomePlus drawers → HomeLayout cards → GameMap lib | `klMe` (packs), `msAppUrl` (Spark) | `map` → My subjects → More to learn → panel page (ShWork:337-372) | OPENS OLD SCREEN: `fire()` (ShWork:343-348) clicks a hidden copy of the pack's own button → pack overlays (`#sci-ov`, `#elec-ov`, `#algaov`, `#klov`…, Spark frame, SimchaLife story, KinderKriyah land) | old GameMap lib cards |
| 56 | All my lessons: search, filters, Pick up where you left off, bookshelf, subject cards | GameMap `lib` (proxies HomeLayout `.hlx-lib`) | — | `profile` → All my lessons (ShProfile) | REBUILT | old GameMap `lib` still reachable: `GM_PLAY` fallback when a lesson id is unknown (ShWork:387, GameMap `play`) |
| 57 | Opening a lesson (the seam) | `startMission` via GameMap `play` | — | `SHK.openLesson` → `GM_PLAY` (GameMap:1121, stand-in ShWork:380) | ENGINE KEPT (GameMap `play` is the seam today; issue #647) | every Start |
| 58 | Landing after a lesson (tohub / quit-yes) | QuestPage + GameMap keeps `GM.tab` | `kmMyMap` after mastery | ShellKit:379-382 lands on `#sh-home` with a short flight | REBUILT | — |
| 58b | Bonus round after a lesson (HoS 2026-12-01): ONE calm card "Bonus round! Take a quick Level Check (or unit check) and earn an extra $5." with **Take it** (kit main) / **Skip** (kit quiet); Take it runs the Level Check or the unit check, then shows the bonus the server paid; Skip: may come back after a later lesson, at most once a day; never for K-1, never after a quiet lesson | BonusOffer.html (new; uses PathfinderCard `tlLevelCheckTake` and `TLCORE.units.check`) | `btMine`, `pfLevelCheckStart`, `pfLevelCheckSave`, `cuMine`, `cuSave` | the lesson's **Done** screen (a pop-up over it), or the **Just finished** landing on `#sh-home` when he left Done first; never before a lesson | REBUILT (new; its only home is the Done/landing moment) | — |
| **D. Money** |||||||
| 59 | My money page: balance, +today, +week, payday pill, chest, Spend/Save/Give | GameMap `money` | `stInfo` | `bank` (ShMoney) | REBUILT | — |
| 60 | My money story (this week / everything, balance after each row) | GameMap `mstory` | `stInfo` | `bank` → My money story | REBUILT | — |
| 61 | Bank statement, latest deposit slip, no-interest note | QuestPage `.bank` room | — | `bank` → Bank statement | REBUILT | old bank room (GameMap) |
| 62 | $1,000 Club badge + progress | QuestPage badge | `msSave` | `bank` → $1,000 Club; also Trophy Hall badge | REBUILT | — |
| 63 | Money lessons (LIFE.FIN) | Canteen Lessons door / old home | — | `bank` → Money lessons (openLesson) | REBUILT | `canteen` Crew lessons |
| 64 | Give: tzedakah, send money to a friend, Builders' Wall | StoreKid Give tab | `stBuy('gift')` | `bank` → Give page | REBUILT | old Store Give tab (payday/class door) |
| 65 | My money this week (bar chart, earned/best/spent) | StoreKid My week tab | `stInfo.week` | `bank` → My money this week | REBUILT | old Store week tab (old payday) |
| 66 | Store: Fun shelves, Real prizes, Canteen Cards, My stuff; Buy (TLK.ask), done card, goal, Use it, previews, Tashbar sky | StoreKid `#tlstore` | `stInfo`, `stBuy` | `store` (ShMoney, city) | REBUILT | `bank` Spend tile; `profile` My stuff Change; `canteen` Get a Canteen Card |
| 67 | Payday (Thu/Fri, once a week, money rain) | StoreKid `weekly()` (StoreKid:232-233) | `stInfo`, `msSave` | ShMoney payday → My money this week (only when StoreKid is gone, ShMoney:565) | OLD LAYER today: opens **old StoreKid Store** on the My week tab over the shell | — |
| 68 | Paycheck receipt after a lesson (PAID stamp, Put it in my bank) | StoreKid `receipt` | (ledger) | ShMoney `receipt` (only when StoreKid gone) | OLD LAYER today (StoreKid) | lesson's deposit slip |
| 69 | Store item effects: tap blasts, trails, app colors, pet buddy, duck/drum, combo fireworks | StoreKid | (`msSave` wear) | ShMoney engine (only when StoreKid gone) | OLD LAYER today; ready in ShMoney | — |
| 70 | Level-Pass quarter note in Store/Canteen | StoreKid `tlQuarterHTML`, CanteenKid | — | `store`, `canteen` | REBUILT | — |
| **E. Profile, trophies, Torah** |||||||
| 71 | My profile: picture, name, grade, Days in a row/Badges/Lessons done, rank, school band | GameMap `more` | `stInfo`, `sbMySchool` | `profile` (ShProfile) | REBUILT | — |
| 72 | Picture picker (16) | GameMap `pfav` | `msSave` | `profile` pick pop | REBUILT | old Arena avatar (none now) |
| 73 | Settings: Sound, Music, Finger effects, Sign out | GameMap more + corner menu | `msSave` | `profile` settings (via `TL_MENU` in SignOutBar) | REBUILT (uses SignOutBar `TL_MENU` = ENGINE KEPT) | corner menu |
| 74 | My levels per subject | GameMap more `.pr-lv` | — | `profile` | REBUILT | `map` |
| 75 | Recently finished, Recently bought, My stuff shelves | GameMap more | `stInfo` | `profile` | REBUILT | `store` My stuff |
| 76 | My week (rank, XP, cheer, this/last week, bosses, learned this week) | GameMap `me` | — | `profile` → My week | REBUILT | — |
| 77 | Trophy Hall: rank ladder, 8 badges, Arena trophies | GameMap `me` + badges room + ArenaPage trophies | `arMyStats` | `trophies` (inside `profile` only) | REBUILT | `profile` badges card |
| 78 | Button tour / app tour ("How the buttons work", "What everything does") | GameMap `TLTOUR` + `TLAPP` (GameMap:1533-1700) | — | home 💡 (`data-gm="pftour"`, ShHome:86) and `profile` tour (ShProfile:369) | OPENS OLD SCREEN: both run GameMap's tours, which ring **old `#gm` home tiles** (`#gm .gm-ht.arcade` …) hidden under the shell; describes Arcade/old tiles | 2 shell doors |
| 79 | Torah Tracks: 7 lands, stations, Start/Review, passport stamps | TorahTracks `.tt-card`, `.tt-ov` | — | `passport` (ShProfile) | REBUILT | — |
| 80 | Taryag Quest: 14 Worlds, Six-Wall Room, mitzvah cards | TaryagQuest `.tq-ov` | — | `passport` → Taryag Quest | REBUILT (reads `window.TL_TRY` from **TaryagQuest.html** = ENGINE KEPT) | — |
| 81 | Torah Plus: Shabbos/Yom Tov banner, Did you daven today?, Parsha of the week, My Torah scroll | TorahPlus section | (`st.dav` via `msSave`; parsha from `sgMyDesk`) | `passport` | REBUILT (calls `tlOH` in OlamHaba) | — |
| 82 | Chumash page (54 parshiyos, pasuk words, levels) | ChumashPage `#chm-ov` | `chmParsha` | `passport` Chumash tile / Parsha card → `TLPAR.open`: a shell page `#shk-chumash` (house, one Back: to the Parsha, then Torah Tracks) | REBUILT (2026-12-02; ChumashPage stays its engine: `TLPAR` = page, quiz, the 54 names, this week) | Arena Parsha duels use `TLPAR.quiz` |
| **F. Golden City places** |||||||
| 83 | Canteen: Buy food (steps, tray, Buy it?), Track my order + cancel, Get canteen money, Canteen story, Canteen Crew lessons | CanteenKid `#cn-shop` 3D room | `cnKidInfo`, `cnOrderMenu`, `cnOrderPlace`, `cnOrderCancel` | `canteen` (ShPlaces) | REBUILT | old canteen via class door tile (ClassMode `go`), old Store canteen tab "Go to the canteen" |
| 84 | Chavrusa Arena: home, titles, avatar, new showdown, join code, Lightning, power-ups, cheers, end, rematch, handshake, He taught me, challenges, class showdown, Shtender duel, Parsha duels, Siyum chart | ArenaPage `#ar-ov` | `arMyStats, arCfList, arOpen, arJoin, arPoll, arAnswer, arPower, arCheer, arTeach, arShake, arCfMake, arCfGet, arCfAns, arCfDone, chJoin, chPoll, chQs, chAnswer` | `arena` (ShCity) | REBUILT (uses `tlChm.quiz` for Parsha) | old Arena via class door tile / old Arcade |
| 85 | Game Pavilion lock ("Opens when your work is done", Go to my work) | GameMap Arcade lock | — | `games` / `arena` lock (ShCity:40-45) | REBUILT | old Arcade |
| 86 | Mistake Detective (6 cases, spot/fix/prove, ranks, best on this Chromebook) | Review `#mdx` | — | `games` (ShCity, cases from `TL_MD.build` in **Review.html**) | REBUILT (data ENGINE KEPT) | old `#mdx` via class door tile / old Arcade |
| 87 | Kodesh Quest (112 games, Island Lessons; right answers paid via evidence) | KinderKriyah `#kkov` | (evidence → `msSave`) | `games` tiles Kodesh Quest / only Kodesh lands (ShCity:394) | OPENS OLD SCREEN (KinderKriyah frame, kept as engine) | `map` More to learn (Limudei Kodesh panel land buttons) |
| 88 | Torah Games (TorahGames.org in a sealed frame) | — | — | `games` → Torah Games (`#tgov`) | REBUILT (new) | — |
| 89 | Joke Book | JokeJar `tlJokeBook` | — | Golden City → Joke Book, a page in the new look with every joke for his grade band as a flip card | REBUILT 2026-12-02; the after-lesson Joke Jar box and its guessing game are DELETED | — |
| 90 | Block Builders workbook | BlockBuildersUI `#bbx` | `bbMine`, `bbPage`, `bbSave` | `workshop` tag → `BBX.openBook()` (ShCity:408) | OPENS OLD SCREEN (BlockBuildersUI engine) | `#bbx-door` (hidden by shk-on), `#workbook` hash, class door tile |
| 91 | Chumash & Timeline Lab | ChumashLab `#clab` | — (localStorage) | `workshop` tag → `CLAB.openLab()` | OPENS OLD SCREEN (ChumashLab engine) | `#clab-door`, class door tile |
| 92 | My Library bookshelf (For me, shelves, spines, Start) | BoyLibrary `#bl-ov` | `libMyLibrary` | `library` (ShPlaces, kingdom) | REBUILT | `profile` All my lessons "My bookshelf"; old `#bl-ov` via class door tile and ShProfile:357 fallback |
| 93 | My Olam Haba sheet (pearls, Avos, Keep going!) | OlamHaba `.ohsheet` via `#ohb` | — | `olamhaba` (ShPlaces, city) | REBUILT | `#ohb` in lessons opens the old sheet |
| 94 | Music panel: moods (2026-12-02: four, Calm, Happy, Energy, Quiet; an old saved style keeps the nearest one, `muFour`), volume, now playing, Next | Music `.mupanel` (`data-act=mubtn`) | `msMusicInfo`, `msMusicPart` | `music` (inside `profile` only) | REBUILT panel; player = Music.html ENGINE KEPT | corner menu Music → old panel; `profile` fallback (ShProfile:366) |
| 95 | Background music, play/pause/next | Music engine + corner menu | `msMusicPart` | `music` place | OLD LAYER (corner menu) + ENGINE KEPT | — |
| 96 | Talk to my Rebbe note (who, note, Send?, sent card) | TalkRebbe overlay | `crStaffList`, `crSend` | `talk` (ShPlaces); "Still stuck?" in a lesson and the Kodesh Quest help open it | REBUILT; the old box (TalkRebbe.html) is DELETED 2026-12-02 | — |
| **G. Classes, lock, doors (ClassMode, workstream 0 step 3)** |||||||
| 97 | Teacher Time Hall (class papers, Start, ring, next class) | ClassMode `ycHTML` (drawn with `SHK.scene/ledge`, `.ycn`) | `tmMine` | NONE as a place (ClassMode screen) | OLD SCREEN in shell look (stays in ClassMode) | — |
| 98 | Independent Study bucket (crystal bucket, done pile, add-ons, celebration) | ClassMode `ycISHTML` | `tmMine` | NONE (ClassMode) | OLD SCREEN in shell look | — |
| 99 | Old live-class cards (one lesson / several) | ClassMode `lockHTML/lockManyHTML` (not kit buttons) | `tmMine` | NONE | OLD SCREEN | — |
| 100 | Worksheet screen (pen, colors, type, eraser, undo, autosave, Hand it in) | ClassMode `#ysheet` | `ycSheetOpen`, `ycSheetImg`, `ycSheetSave` | NONE | OLD SCREEN (ClassMode) | — |
| 101 | Door tiles a teacher opened during class | ClassMode `doorTiles` → `TL_DOORS[k].go` (ClassMode:374-383) | — | NONE | OPENS OLD SCREEN: canteen → old CanteenKid; store → `tlStore` = **StoreKid** while it is loaded; arena → old ArenaPage; games → old `#mdx`; library → old BoyLibrary; bb/clab → engines | — |
| 102 | Airtight class lock + take-away doors (`data-shdoor` added to every door) | ClassMode guard | `tmMine` | shell tiles carry `data-shdoor` (ShellKit:358) | REBUILT hook; lock itself ClassMode | — |
| 103 | Golden City backgrounds behind old overlays (`ycBg`) and Great Terrace on old home (`yc-home`) | ClassMode 333-362 | — | superseded by shell scenes | OLD LAYER (dead once old overlays go) | — |
| **H. Lesson-side pieces the shell must keep working (not shell places)** |||||||
| 104 | Report a problem flag on every question | Helpers | `msReport` | lesson side | keep (lesson) | — |
| 105 | Deposit slip on the result screen | QuestPage `vResult` + DailyPlanUI relabel | `msSave` | lesson side; `bank` shows latest | keep (lesson) | — |
| 106 | Old hidden server calls the old home made (`sgMyDesk`, `msSchoolGoal`, `arMyStats`, `sbMySchool`, `libMyLibrary`, `tdlToday`, `pfdToday`, `stInfo`, `kmMyMap`, `cnKidInfo`) | vHub chain | as listed | now called by ShWork/ShProfile/ShPlaces/ShMoney themselves; `kpMine` (KidReminders), `klMe` (packs), `tmMine` (ClassMode) not | REBUILT except `kpMine` | — |
| **I. Dead today (no way in)** |||||||
| 107 | GameMap My Stuff tab (`mine`), `#gm-nav` bar, `[data-gmnav="store"]`, `.tl-out` fallback Sign out, HomeFocus three doors | GameMap / SignOutBar / HomeFocus | — | NONE | `.tl-out` floating Sign out DELETED 2026-12-02; the rest dead (may drop) | — |
| 108 | ShHome stand-ins + `data-shx` Workshop pop (ShHome:24-47, 100-102) | ShHome | — | overwritten by workstream places | dead code in the shell itself (remove at step 4) | — |

### K-1 keeps its own path (src/K1Only.html; never shown the shell, `SHK.on()` is grade 2+)
| # | Feature | Old: how | Server | Shell | Status |
|---|---|---|---|---|---|
| K1 | Who: roster grade 0/1, or non-TEST map all Level ≤2, `?k1=1/0` | K1Only `K1O.on()` | `klMe` | NONE (by design) | K-1 keeps its own path |
| K2 | Full-screen game path `#k1o`: Hi name, 🔊 say, 👋 Bye (`data-act=signout`), subject tabs, giant ▶ PLAY, tiles in skill order, unlock at score ≥2 | K1Only | — | NONE | K-1 keeps its own path |
| K3 | Game window (KL/KR/KK Level 1; G1M/G1R/KK Level 2) with voice bridge, `k1fit`, "Here comes your game!" cover, retry | K1Only + packs | — | NONE | K-1 keeps its own path |
| K4 | No pop-ups (welcome, reminders, payday, joke jar, level checks, find-your-level), no menus/money | K1Only wraps | — | NONE | K-1 keeps its own path |
| K5 | K-1 depends on old pieces: SignOutBar (Bye's save + 5-min auto sign-out), QuestPage `A`/`render`, Speed.js K-1 cover | — | `msSave` | — | must survive deletion |

---

## 1. Doors from the new shell into old screens (file:line in origin/main)

Live doors (reachable by a boy today):
1. `src/ShHome.html:86` `data-gm="pftour"` (💡) → GameMap `pfClick` (GameMap:706) → `TLAPP.choose()` / `TLTOUR.open()` (GameMap:1533-1700): tours that point at the **hidden old `#gm` home** tiles (Arcade, Store, Canteen…).
2. `src/ShProfile.html:369` `data-shp="tour"` → `TLTOUR.open()` (same old tour).
3. `src/ShHome.html:86` `data-gm="pfout"` and `src/ShProfile.html:367` → `TL_MENU.actions.signOut` (SignOutBar engine; not a screen, but SignOutBar must survive).
4. `src/ShellKit.html:366` `SHK.openLesson` → `window.GM_PLAY` = GameMap `play` (GameMap:1121); fallback `src/ShWork.html:380-387` → `startMission`, else **`GM.tab='lib'` = old GameMap All my lessons**.
5. `src/ShellKit.html:380-382` landing sets `GM.tab='home'` + `render()` → GameMap win moment / daily party (old layers whose Map/Arcade buttons open **old GameMap map/Arcade pages**, GameMap:880, 1050).
6. `src/ShWork.html:343-348` `fire()` (from More to learn panels, ShWork:371 `data-shw="item"`, handler ShWork:418) → clicks a hidden copy of the old pack button (`tlFindLevelCard` chain, ShWork:365) → old pack overlays, SimchaLife, KinderKriyah lands, Daily Mix (`data-rvmix`).
7. ~~`src/ShWork.html:376` `check()` → `tlOpenCheck` (HomePlus.html/HomePage.html) / `tlFindReadLevel` / `tlFindLevel` (packs; placement page).~~ Removed 2026-12-01 (level check off).
8. ~~`src/ShProfile.html:368` `data-shp="check"` → `tlOpenCheck` (HomePlus).~~ Removed 2026-12-01 (level check off).
9. ~~`src/ShProfile.html:355` `openChumash` → `tlChm.open` → old ChumashPage `#chm-ov`.~~ 2026-12-02: a shell page (`#shk-chumash`); the old hub card is gone.
10. `src/ShProfile.html:375` `data-shp="mr"` → `tlMasteryQuick` (MasteryReview).
11. `src/ShCity.html:393` `data-cy="mix"` → `TLREVIEW.startMix()` (Review.html).
12. `src/ShCity.html:394` `data-cy="kq"/"kqk"` → `tlKinderKriyah()` → old `#kkov` frame (KinderKriyah).
13. `src/ShCity.html:408` `data-cy="bb"` → `BBX.openBook()` (#bbx, BlockBuildersUI); `data-cy="clab"` → `CLAB.openLab()` (#clab, ChumashLab).
14. `src/ShProfile.html:364, 366` → `TL_MENU.actions.setSound / openMusicPanel` (SignOutBar → `act('mubtn')` = old Music panel; 366 only if `K.go('music')` fails).

Fallback-only doors (fire only if the new place is missing):
15. `src/ShProfile.html:357` library → click `[data-bl-open]` (old BoyLibrary).
16. `src/ShProfile.html:358` store → `tlStore(true)` (StoreKid while loaded).
17. `src/ShPlaces.html:198-199` canteen's Get a Canteen Card → hidden `data-st=open data-t=canteen` (old Store).
18. `src/ShMoney.html:453` Store canteen tab → `data-cno="open"` (old CanteenKid).

Dead doors (stand-ins overwritten because ShHome loads before the workstreams, Photos.js:294-299):
19. `src/ShHome.html:25` `nav()` (hidden `data-gmnav`) for work/map/bank/trophies/profile/games (31-35, 41).
20. `src/ShHome.html:26` `door()` → `TL_DOORS[k].go` for library/store/canteen/arena (37, 39, 40, 42) and 102 (bb/lab).
21. `src/ShHome.html:27` `tap()` for `[data-tj="pass"]` (36), `[data-tr="open"]` (38), `[data-act="mubtn"]` (44), `#ohb/#ohsky` (45).
22. `src/ShHome.html:28-29, 100-102` stand-in Workshop pop and its `data-shx` handler.

No `arOpen`, `data-tj`, `data-cno` door is live in Sh*.html (only the fallbacks above).

## 2. Old layers still showing on their own
- **Corner menu** `#tlmenu` (SignOutBar) over every shell screen; its "Message my rebbe" and "Music" open the **old** TalkRebbe and Music panel.
- **Welcome** pop-up (GameMap `.gmw.shw`) after sign-in; "Some chizuk" opens old SimchaLife; its gold **Play** likely does nothing on the shell home (clicks `#gm .gm-goal .gm-play`).
- **Theme tune** (GameMap) on sign-in.
- **Gate fly-through** (ClassMode) on sign-in.
- **Win moment** `#gm-cel` and **daily party** (GameMap) on landing; their Map/Arcade buttons go to old GameMap pages.
- **Payday** (StoreKid `weekly`) opens the **old Store** on Thursday/Friday.
- **Paycheck receipt** and **store-item effects** (StoreKid), while StoreKid is loaded (ShMoney's copies switch on only when StoreKid is gone).
- **Treasure chest** pop-up (HomePlus `.hpchestov`) and HomePlus HP_FX (tap splash, cha-ching, honey jar, Sky Vault).
- **Kid reminders** `#kpr` (KidReminders).
- **RebbePick big shout-out** `.rp-ov` (can show besides ShWork's own).
- **DailyPath climb** `#pfd-ov` (TEST boys).
- **Motivation** full-screen pops: Daily Quest complete, Mystery unlock, rank reached.
- In lessons only (hidden by `body.shk-on` on shell screens): `#ohsky` Olam Haba sky (tapping it opens the old sheet), `#tlclock`, `#tlcash`; on old GameMap pages also `#bbx-door`, `#clab-door`, `#pr-av`, `#tl-tourhint`.
- Seam wrappers that pop before a lesson: only the Chemdas song (TorahTracks, Chemdas Level 4). Since HoS 2026-12-01 ("take out all pathfinder tests and pre lesson checks") the Level Check `#pf-cf` (PathfinderCard), the unit pre-check and unit check `#cun` (CoreUnits), Fast track (Adapt) and the One Bite ready check no longer pop before a lesson (switches `PF_LC_BEFORE`, `CU_PRE`, `CU_GATE`, `AD_FAST`, `OB_READY`, all 'off').
- Page-wide: CalmScreens, Oil/Jelly trails, auto sign-out (SignOutBar), background music (Music).
- Under everything: the old GameMap `#gm` home and the whole old `vHub` stack still render on every `render()` (HomeLayout/HomeLift timers rest under `shk-on` since #819, merged 2026-12-01).

## 3. Features with no shell home (would be lost on delete)
1. ~~Joke Book / Joke Jar 2 (JokeJar.html; only door was the old Arcade).~~ 2026-12-02: Golden City › Game Pavilion › My Joke Book.
2. Today's Quest (3 daily goals) display + quest chip (Motivation).
3. Play my week replay (Motivation `p3replay`).
4. My Shabbos page + print (Motivation `p3shab`, `p3print`).
5. Journey map room (QuestPage `.journey`) and map-marker pick (`p3use`).
6. What's new 21-day NEW tags (HomePlus/HomeLift).
7. Chizuk band and marquee (HomeLift) (maybe drop on purpose).
8. Kid reminders pop-up (KidReminders; `kpMine`, `kpAck`) — no shell piece.
9. Treasure chest open pop-up (HomePlus `chestOpen`) and HP_FX for every boy (tap splash, cha-ching, honey jar, Sky Vault); issue #648 says these need an owner.
10. Welcome (GameMap `.gmw`: streak, money, next level, vort), theme tune, win moment, daily party: all live in GameMap.html; deleting GameMap removes them (and `GM_PLAY`, `GM_STATE`, `TLTOUR`/`TLAPP`, the 3-round `plan`, `kmMyMap` refresh, `tlDailyPlan` relabel hook).
11. Corner menu, auto sign-out after 5 minutes, sign-out save, lesson Back arrow (SignOutBar).
12. Sign-in keypad and its looks (QuestPage/HomePage/SignInEnergy/Warp3D) — outside shell scope but on the old-screen list.
13. "Message my rebbe" from a lesson ("Still stuck?") and from Kodesh Quest: still call old `tlTalkRebbe`; `SHP.talk(note)` (ShPlaces:365) is ready but unused.
14. Personal bests / mystery / rank-up pops (Motivation): no shell owner (lesson side?). The Fast track offer (Adapt) is switched off (HoS 2026-12-01).
Engines the shell itself still needs (deleting these breaks a REBUILT place): GameMap (`GM_PLAY`, `GM_STATE`, `TLTOUR`), HomePlus (`tlOpenCheck`), TaryagQuest (`TL_TRY`), ChumashPage (`TLPAR`), Review (`TL_MD`, `TLREVIEW`), MasteryReview, KinderKriyah, BlockBuildersUI, ChumashLab, Music, OlamHaba (`tlOH`, `st.ohb`), SignOutBar (`TL_MENU`), DailyPlanUI, DailyPath (`TL_PFD`), RebbePick (`TL_DESK`/`tlRP`), PathfinderCard (`tlLevelCheckFor`), TorahTracks (Chemdas song), and the `tlFindLevelCard` chain (ShWork reads it for More to learn).

## 4. Every gold/main Start or Play button a boy can see
| Where | Words | Opens | File:line |
|---|---|---|---|
| Shell home ledge (Great Terrace) | **Start** | today's lesson (`SHK.workNow`) | ShHome.html:83, 99 |
| My work, "Do this now" card | **Start** / **Next** | the same lesson | ShWork.html:206 |
| My map, skill tree node sheet | **Start** | that skill | ShWork.html:328 (map's own goal Start is quiet by design) |
| Today's path climb pop | **Start** / **Next** | closes pop | ShWork.html:265 |
| Shout-out pop | Thank you (gold) | thanks | ShWork.html:256 |
| My profile skill tree node | **Start** / **Play it again** | lesson | ShProfile.html:216 |
| Torah Tracks hero | **Start** | next station | ShProfile.html:317 |
| Torah Tracks station pop | **Start** / Review | station lesson | ShProfile.html:330 |
| Taryag Quest | **Start the Quest** / Next mitzvah | mitzvah lesson | ShProfile.html:336 |
| Taryag mitzvah card | Learn it / Review | lesson | ShProfile.html:347 |
| Arena | Mix of everything I mastered; This week: Parshas X; Join; Yasher koach!; Pick the subject; "X is ready" | duels | ShCity.html:153, 156, 162, 193, 233, 234 |
| Game Pavilion / Arena locked | Go to my work | `work` | ShCity.html:43 |
| Mistake Detective | Open case #1 / New cases / Next case / See my rank | cases | ShCity.html:362, 365, 376 |
| Canteen | Next (to checkout) | Buy it? | ShPlaces.html:141 |
| Olam Haba | Keep going! | closes | ShPlaces.html:276 |
| Talk to my Rebbe | Send my note | Send? ask | ShPlaces.html:329 |
| Store/bank | Yay! / Put it in my bank / buy done | — | ShMoney.html:486, 539 |
| **Old** welcome pop-up | **Play** | clicks old map goal (likely no-op on shell home) | GameMap.html:1504, 1524 |
| **Old** win moment | **Next level** (gold) / Map | lesson / old map page | GameMap.html:879-880, 1032 |
| **Old** daily party | **Arcade** (gold) / Map | old Arcade / old map | GameMap.html:1050 |
| **Old** Level Check `#pf-cf` | Start the check | level check | PathfinderCard (via seam) |
| ClassMode Teacher Time (1 skill) | **Start** | class lesson | ClassMode `ycHTML` |
| ClassMode old live class | Start the lesson / Practice again (not kit) | class lesson | ClassMode `lockHTML` |
| K-1 path | giant **▶ PLAY** | next game | K1Only `.k1-play` |
Result: on a normal day a grade 2+ boy sees **two** gold Starts for today's lesson (home ledge and My work, the same lesson by `SHK.workNow`), plus the old welcome **Play** right after sign-in (a third, likely dead) and the old win-moment **Next level** after each lesson.

## Open PRs touching this (noted, not duplicated)
- **#1135** (open) "New shell: every place in view on a phone (no sideways-scrolling rows)": changes only `src/ShellKit.html` (ledge layout on phones).
- **#819** "Chromebooks: old screens' timers rest under the new look (step 4, part 1)": **merged 2026-12-01**; its `shk-on` rests are already on main (StoreKid:176, HomeLift:83/102, HomeLayout:499, OlamHaba:111, Shine:114, GameMap clockClear).


## Bonus tests (HoS DECISION 2026-12-01)
- HoS, 2026-12-01: "I want the kids to be able to just start ... the learning right away ... we should have the assessment as like a whole nother element ... we can have a bonus pop up. Hey, earn yourself an extra $2, $5, $10 ... to take this test ... You want it or you want to skip it?" He approved **$5 for a Level Check and $5 for a unit check, set in one place**.
- The one place: `BONUS_TESTS = { LEVEL_CHECK: 5, UNIT_CHECK: 5 }` (dollars) in `src/BonusTests.js`. The server pays it as a normal lesson-pay ledger row ("Bonus: Level Check (Math Level 5) · for taking it", "Bonus: unit check (<unit>) · for taking it"), only when the server itself saved that he finished the test (`pfLevelCheckSave`, `cuSave`), once per test per boy, any score. The page never sends an amount.
- The checks no longer open before a lesson (separate pull request); their only door for a boy is now this offer after a lesson (row 58b).