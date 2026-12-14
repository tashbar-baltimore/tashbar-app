# Staff and parent audit: 1.0 to 2.0 (2026-12-14)

HoS: "take the distilled, purified items and functions from 1.0 and bring them to 2.0 without cluttering ... only one of each thing ... very functional."

Source: the full 1.0 list in `docs/one-door/STAFF-FEATURES.md`, plus the parent page (`src/ParentPage.html`, `src/ParentLibrary.html`, `src/Access.js`).

## What 1.0 has today, in one look
- About 30 staff pages and about 240 staff features. One parent page.
- The same job is often done in several places:
  - Giving work: 5+ places (Assign work, Pin a lesson, Pick for a group, Work for a day, Independent Study, lesson plan, course map).
  - "Where is each boy": 5 places (Progress grid, Steps climbed, His map, Mastery map, Gap map).
  - "Who needs me": 4 places (Today, Needs me today, Walk-around, Class now).
  - Adding boys: 3 places. Adding or linking parents: 3 places. Setting a level: 3 places.
  - Parent reports: 3 places (Friday message, Parent report, whole-class parent reports).
  - Notes: 2 separate systems (staff notes, parent reminders).
- Parents can write to a teacher, but the answer goes to the boy, not back to the parent.

## The Canteen belongs to the boys (HoS 2026-12-14)
"The canteen is something that's run by the children for the children ... I wouldn't put it so heavily in the staff part ... I'd put it in the children's part."
- **Boys' My Money hall, The Canteen:** every boy sees the menu on gold plates, fills My tray, orders and pays from his Canteen Cash (cnOrderMenu, cnOrderPlace), sees his order waiting or ready, and can cancel it (money back, cnOrderCancel). Canteen hours and open or closed show at the top.
- **Canteen Crew boys** (cnKidInfo crew.isCrew) get a second tab: Orders to make (Ready, Handed over: cnCrewOrders, cnCrewOrderSet, only at canteen time, never their own order) and Open the counter (sell to a boy at the counter computer, the crew boy as cashier; the counter computer is opened once a day with the canteen code). A boy on the crew list who has not finished the Canteen Crew lessons sees how many he has done.
- **Staff keep only the office side**, in Headquarters > Office: the day's sales, Undo the last sale, the menu (and next: hours, who is on the crew). Cancelling an order with money back stays with staff.

## HoS decisions (2026-12-14)
"Okay, go ahead with all this." Plus:
- **Class lock is number one.** "Teachers are gonna set up their class, and during that time ... the boys that are in their class are gonna be locked out of everything else."
- **Keep Write my own lesson and uploaded worksheets.** "Definitely do not leave behind ... the teacher is gonna want to maybe sometimes put their own worksheet in."
- **The canteen kiosk is a very big part.** "That's where they spend their money ... That's the motivation of the whole thing."
- Two-way parent messages: yes. Parents see Limudei Kodesh progress: no (as in 1.0).

## 2.0: one door for each job

### Headquarters (staff): 6 rooms
1. **Today.** **Start class first:** pick the class and the lessons or worksheet, and the boys in that class are locked to it (everything else closed) until the teacher ends it or the time runs out (+10 minutes). Then one list, "Needs me now": boys stuck or waiting, boys not started, messages, work to check. Start class (lock screens, +10 minutes, end). Tashbar Points sign-off (attendance, on time, work, middos).
   *Replaces:* Today, Needs me today, Walk-around, Class now, Where boys get stuck, Teach it together.
2. **My Classes.** Each class and its boys in one grid of squares (where each boy is, by subject). Tap a boy to open his page: his map, his day, level, notes, sign-in code.
   *Replaces:* Progress grid (General Studies and Kodesh), Steps climbed, His map, Mastery map, Gap map, Same-step groups, Set levels (3 places).
3. **Give Work.** One tool: pick a boy, a group or the class; pick lessons from the shelf; today or a due date; take back; see who is not done.
   **My own:** write my own lesson (up to 25 questions) and upload or write my own worksheet; both sit on the shelf with the school's lessons, so they are given, locked to and checked the same way.
   *Replaces:* Write my own lesson, Worksheets, Assign work, Pin a lesson, Pick for a group, Work for a day, Independent Study, lesson plan "Assign it", course map assign, Calendar.
4. **Check Work.** One inbox of things to score or pass: writing, workbook pages, bechina.
   *Replaces:* Writing inbox, Workbook pages board, Bechina ready list.
5. **Families.** Two-way messages with parents. One note system: a note can be ticked "share with parents". The Friday message is built from the shared notes and the week (one boy or the whole class, print or send). Report cards.
   *Replaces:* staff Messages, Notes, Shout-outs, Friday family message, Parent report, whole-class parent reports, Report cards, Family contacts.
6. **Office** (Head and school admin only). People: staff, boys, parents and codes, in one place, with paste-a-list. Classes and the new school year. School settings: schedule, music, prizes, fix points. The canteen's menu, hours and the day's sales (Canteen Office). One export.
   *Replaces:* Staff accounts, Who sees which boys, Add a boy, Schools and families, Paste a class list, Confirm grades, New school year, Classes, parent linking (3 places), Teacher Time, Monthly prizes, Fix points, CSV downloads.

### Parent Clubhouse: 3 rooms
1. **My Sons.** One card per son: this week (skills mastered, streak, each subject on track or needs help), the teacher's shared notes, the Friday message, report cards.
2. **Messages.** Two-way with his teachers.
3. **At Home.** Reminders on his screen (daily, once, next sign-in). Practice at home at his own level, using the same lesson shelf as Give Work.

## Left behind (not brought to 2.0)
- Pathfinder level-check pages and Pathfinder export (switched off in 1.0).
- Departments: department setup, to-do board, curriculum review, "ask for a missing lesson".
- Playlists, Skill flow "play as a boy", curriculum menus, printed lesson plans.
- Steps climbed and Gap map (the grid in My Classes does this job).
- "Right now" switch and opening-time rules (Give Work's today or due date covers it).
- Every second and third door listed above.

## Next steps
1. Rooms named as above in the preview (done 2026-12-14).
1e. Canteen moved to the boys (2026-12-14): see "The Canteen belongs to the boys" above. Preview code 2222 is a Canteen Crew boy. Headquarters is back to 6 rooms; Office opens the Canteen Office.
1d. Canteen built (2026-12-14): Sell (who is buying, he types his own code, tap the menu, gold Buy, money left), Orders waiting (Handed over, Can't make it with money back), Today (sales, what sold, running low, Undo the last sale), Menu (change or add an item: name, price, emoji, how many left, on or off). Same canteen server as 1.0 (cnKiosk*, cnMenuList, cnMenuSave). The counter asks for the canteen code once a day (canteen staff accounts cannot sign in to the app itself: msSignInCode skips the canteen role). Next: boys see the menu and order ahead from My Money; canteen staff sign in on the palace keypad straight to the counter (a small 1.0 sign-in change).
The server fix for own lessons and worksheets: pull request tashbar-baltimore/tashbar-app#1464.
1c. Give Work built (2026-12-14): one screen. Who (a class, tap a boy to leave him out), What (school lessons, his own lessons with a star, his worksheets; up to 12), When is it due (Today, Tomorrow, Friday or a date), gold Give work, Take it back. Below: My own lessons and worksheets (Write a lesson: title, first lines, up to 25 questions with right and wrong answers and a tip; Add a worksheet: photos of the pages or typed questions). Server calls: libApply assign/unassign, crSaveLesson, crDeleteLesson, ycSheetNew/Page/Ready/Delete, ycSheets. WAITS ON a small 1.0 server change (its own branch and pull request): libApply (sgdLessonName_) and crStartClass must accept TCH.* lessons and SHEET.* worksheets, and the boy side must open them; until then the real server refuses own lessons and worksheets in Give Work, and worksheets in Start class.
1b. Today room built (2026-12-14): Start class (class, up to 12 lessons with his own lessons starred first, 15-90 minutes; crStartClass), Running now (+10 minutes tmExtend, End class crEndClass), Needs me now (sgNow, only his classes, every minute). A locked boy (tmMine) sees only "My Class" with its lessons; every other door does nothing. Preview codes: 7777 staff, 1111 a locked boy. Lessons do not run inside 2.0 yet, so a locked boy sees the lesson names only. Open: the other doors still show their names on the palace while he is locked.
2. Build in this order, each with a preview link: Today with Start class (class lock), Give Work with My own lessons and worksheets, Canteen, then the rest.
3. 2.0 uses the same school server; it may call only the functions on `API_ALLOW` in `src/ApiRoute.js`. The canteen kiosk calls (cnKiosk*) are not on it yet: adding them is a separate 1.0 pull request.
