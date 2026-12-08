# One door: no busyness, no old screens (2026-12-01)

**Asked for (staff, with the Head of School's approval, 2026-12-01):** "We don't want the busyness. And we don't want ending up in the old places ... let's start getting rid of all the other doors ... nothing lives in two places ... we shouldn't be saying all the stuff that are in it if it's not clickable. Like if you're writing something, it should be clickable and lookable ... a permanent fix and a real fix." And: "Let's make sure that every feature is accounted for and not lost in the deletion process."

## The rules (binding on every builder, boys' side and staff side)
1. **One thing, one door.** Every place and tool has ONE home and is reached from that home only. No second button, tile, link or menu item to the same thing.
2. **Nothing opens an old screen.** A new screen never sends a boy or a teacher into the old pages (the classic staff screen, the old map, the old Store, the old pop-ups). Rebuild what you need inside the new screen.
3. **If a page names it, it opens it.** No lists of things you cannot tap. If a word names a place or a tool, it is the button to it.
4. **No words about the app.** No "Everything in one place", "Nothing lives in two places", "Where everything is", "This is what a boy sees". The page shows the real work.
5. **One gold button per screen.** On the boys' side, only today's lesson has a gold **Start**; every other way to practice is a quiet button.
6. **No feature is lost.** Before an old file is deleted, every row for it in the feature lists below has a home in the new screens (or a written HoS decision to drop it).

## No check before a lesson (HoS decision, 2026-12-01)
His words: "lets take out all pathfinder tests and pre lesson checks for now. i think they are anticlimactic and drag the excitement a little down. maybe lets offer the pathfinder as a separate test and assessment ... a bonus option at the end of a lesson as a bonus round", and "Just jump right into the lesson, right into a hook, and then right into learning, and then right into earning money".
- Start always opens the lesson. Nothing pops before it. Switches (all 'off'; 'on' brings one back): `PF_LC_BEFORE` (level check, `src/PathfinderCard.html`), `CU_PRE` (unit pre-check) and `CU_GATE` (unit check of an earlier unit he finished but did not pass), both `src/CoreUnits.html`, `AD_FAST` (Fast track, `src/Adapt.html`), `OB_READY` (One Bite ready check, `src/OneBite.html`).
- The 25% pay cut for a level whose check is not taken is off: `PF_REWARD.ON = false` (`src/PathfinderGate.js`). Every lesson pays in full.
- Nothing is deleted. The engines stay for a later opt-in, bonus or staff assessment (step 2: a bonus offer at the end of a lesson, unit or level). Today a boy can still take his level check by choice from My learning (the "Level check" stop, or the quiet "Level check" button).
- Test: `tests/lib/shell-startnow.js`.

## How the tests hold it (`tests/lib/onedoor.js`)
- They count what is left of the old screens: every use of an old screen in the boys' shell (`src/Sh*.html`, `src/ShellKit.html`), and on the staff portal (`src/StaffPortal.html`) every tool that opens the classic staff screen, two doors to the same classic tool, tools that are only a description, the "Classic staff screen" button, and words about the app.
- Each count must be at or below its number in `tests/onedoor-baseline.json`. **The numbers may only go down.** When you remove a door, lower the number in the same pull request. Never raise a number; never add a new kind of old door.
- Numbers on 2026-12-01 (after the boys' four-door home and #1132): boys' shell 59 uses of old screens; staff portal 36 tools that open the classic screen, 10 doubled doors, 14 description-only tools, 1 Classic button, 4 lines about the app.

## Where everything goes (decided 2026-12-01)

### Boys (grade 2 and up; Kindergarten and Grade 1 keep their own games path)
```
HOME:  ★ Start  (today's lesson: the ONLY gold Start)
       My learning · My money · Me · Free time
 My learning: my map and levels, all my lessons, level checks, skill tree, Torah Tracks and Taryag Quest,
              Chumash by Parsha, My Library, the Workshop (Block Builders, Chumash & Timeline Lab), Chavrusa Arena, Daily Mix
 My money:    my money, ONE history (this week + story + bank statement in one list), Save, Give, $1,000 Club, money lessons
 Me:          my picture, ONE scoreboard (money and my rank: badges live inside the rank), My week, My stuff,
              settings (sound, finger effects, music), Talk to my Rebbe, notes from home, Olam Haba (no counter)
 Free time:   flies him up to THE GOLDEN CITY (HoS approval 2026-12-01: "don't make the student experience boring"):
              the Game Pavilion (every learning game on the game core, Mistake Detective, Kodesh Quest, Joke Book; open all day), the Store, the Canteen
```
- Clean and easy, never boring: the pictures, the flights, the petals behind the cards and the Golden City stay; what goes is the second and third door to the same thing.
- Scoreboards: **money and one rank**. XP, the bosses-beaten count, the stamps and mitzvos counters and the Olam Haba pearls stop being shown as scores (the learning and the progress behind them stay).
- Old layers that appear on their own are switched off or move into their one home: the corner menu (its copies of Sign out, Message my rebbe, Sound and Music), the welcome pop-up, the theme tune, the win moment and daily party (the lesson's own DONE screen stays), payday opening the old Store, the treasure chest pop-up, notes from home (into Me), the floating Workbook and picture buttons.

### Staff
```
TOP BAR (the only menu): Today · Limudei Kodesh · General Studies · Skills · Games · Students · Teachers · Parents · Administration · Review
TODAY (the front page): my class now, boys who need me, work waiting to be checked, messages, my calendar today. Every line opens it.
```
- The classic staff screen goes away. Every tool it has is rebuilt inside the portal, one section at a time (Teachers: Check work, Give work, Teach and Plan, Track and Encourage; Students and Administration; Messages and Parents). "Your Classes" (7 doors today) and "Access" (3 doors) are split into their own pages, one door each.
- Description-only tools ("This is what a boy sees") become a live look at that screen as a made-up boy, or are removed.

## The feature lists (nothing may be lost)
- Boys: [`docs/one-door/STUDENT-FEATURES.md`](one-door/STUDENT-FEATURES.md): every boy-facing feature, where it is today, its server calls, and whether it is rebuilt, still opens an old screen, appears on its own, or has no home yet.
- Staff: [`docs/one-door/STAFF-FEATURES.md`](one-door/STAFF-FEATURES.md): every classic staff feature and its portal home.
- A pull request that rebuilds or removes something updates its rows in the same pull request. An old file is deleted only when none of its rows still say OPENS OLD SCREEN, OLD LAYER, MISSING or ENGINE KEPT.

## Order of work
1. This page, the feature lists and the counting test.
2. Staff: the Today front page; the Classic button and the words about the app removed.
3. Boys: the home with one Start and four doors; one money history; one scoreboard.
4. Staff sections rebuilt one by one, until 0 tools open the classic screen; then the classic staff screen is deleted. **Done 2026-12-02** (StaffScreen.html keeps only sign-in and the staff data; `tests/lib/staffportal.js` opens every portal tool).
5. Boys: the inner doors rebuilt (level checks, Chumash page, Daily Mix, Kinder Kriyah, Block Builders, Chumash Lab, the tour), the old layers switched off, then the old files deleted.
