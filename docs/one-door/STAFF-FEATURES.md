# Classic staff screen: complete feature inventory and its home in the new staff portal

Read from `origin/main` (2026-12-01) and the open PR #1132 branch `claude/exciting-wright-85l3gb`. "k:xxx" = the portal box calls `SH.run('xxx')` (StaffHome.html), which presses a button on the classic screen, so it breaks when the classic screen is deleted. "#1132" = what PR #1132 changes. Role = what the server or the screen enforces.


**Done since this list was made (newest first; a row listed here has a home in the portal now):**
- 2026-12-02, **a boy's Pathfinder report is drawn on his page** (Find a boy › His work › His Pathfinder report, `src/PortalBoy.html`): every Pathfinder with its results (level, confidence, range, where he starts, strands, mistake patterns, solid / working / not yet), his level checks, the family note, Start a retake, Mark unreliable and retake, I saw the alert (rows 27, 74). The old Pathfinder page it opened (`?pf=1&report=`) and the TEST-only Read to Rebbe page (`?pf=1&rebbe=`) are deleted; an old link opens the staff portal.
- 2026-12-02, Teachers › Prepare › **Skill flow chart** (`src/PortalFlow.html`): pick a subject and a topic; its skills run grade by grade with arrows, missing ones dashed; tap a skill: what he learns, the standard, what it builds on and leads to, how it is taught, boys in the school on it, and my boys on it (stuck, working, mastered; each name opens his page) (row 106).
- 2026-12-02, a boy's page in the portal: **Subjects he sees** (next to Levels): the subjects open for him now and what he starts with today; Open a subject for him (this boy only) and Close it again (row 219).
- 2026-12-02, **the classic staff screen is deleted.** StaffScreen.html is now only the sign-in, the staff data loaded once (sgLoad) and sign-out; StaffHome.html and its 21 add-on files (StaffMore, StaffClasses, StoreStaff, StaffPlus, StaffDesk, StaffLive, StaffAccess, SchoolBuilderPage, StaffReviewPage, StuckSpotsPage, DepartmentsPage, DeptTodoUI, DeptCurrUI, DeptMapUI, SkillFlowUI, StudentLookupUI, GradeIntakeUI, StaffLibrary, StaffTeach, BlockBuildersStaff, CoreWriteStaff) are gone. Every row above was checked against the portal first; the two that had no home got one in `src/PortalMore.html`: **Work given log** (row 148), **Pathfinder export** (row 146). No timer redraws a hidden screen any more. Kept: BlockBuildersData/UI (Workbook pages) and every server file. Tests: `tests/lib/staffportal.js` opens every portal tool (it replaces staffcard.js and stafflook.js, which tested the deleted screen).
- 2026-12-02, **the last 4 classic doors** (0 tools open the classic staff screen now). Teachers › Give work › **This week** (`src/PortalWeek.html`): the week’s summary with shout-outs and Star of the week, Copy, Email, Print, week back; the notes from rebbeim and teachers; **Teach it together** on each lesson boys are stuck on (it shows in Class now); Parsha of the week, Chumash page levels, Chavrusa Arena; one goal for the class (rows 17, 87, 173–182). Good Shabbos, Torah moments and the class sky stay on Walk-around; the weekly letter for every family is Friday family message (row 179). Teachers › Teach › **Class Chidon** (`src/PortalChidon.html`, row 183; it was hidden inside This week). Administration › School settings › **Departments** (`src/PortalDept.html`): every department, its lessons with review (Approve, Flag, Clear), Ask for a missing lesson, Download as a spreadsheet, To do, Boys, People; make and retire departments (rows 116–118, 123–135). **Lesson plans** (`src/PortalLessonPlan.html`): the plan lives with its lesson (curriculum › a lesson › Lesson plan: Previous, Next, Print, Try it as a boy, Assign it; a planned lesson has Ask for this lesson), so the Teachers › Prepare › Lesson plans box is gone (rows 119–122); placing boys is Set levels (rows 107, 120). Administration › Schools › **Schools, families and pods** (`src/PortalSchools.html`): every school as a card; Start something new in 4 steps with welcome cards; one school’s kids (move with Undo, new codes and cards, add kids), parents (add one), name and look (rows 208–214).
- 2026-12-02, Teachers › Teach › **Walk-around** (`src/PortalWalk.html`): needs you now, working, not started, a class or group to show; per boy his page, a Torah moment and a shout-out; Good Shabbos message to all; the class Olam Haba sky (rows 3, 38, 88, 184–186). **Same-step groups** (rows 92). Teachers › Check work › **Writing inbox** (`src/PortalWriting.html`): read, score each row, note, send back or publish (rows 220–223). Teachers › Prepare › **Playlists** (`src/PortalLib.html`): every playlist, Give it (Assign work with its lessons picked), new from the shelf, change, delete (row 149). Administration › **Music for everyone**, **Store orders** (hand out, cancel and refund with why, totals, recent) and **Staff accounts** (Head: new, change, new code, on/off) (`src/PortalAdmin.html`, rows 194, 195, 226–230). Today’s “picked lessons not done” line now opens Assign work › What you gave (it pointed at a classic tool with no door). Teachers › Track progress › **Forgot a skill**, **Where boys get stuck**, **Lesson problem reports**; Encourage › **Stars and certificates**; Administration › **Monthly prizes** (`src/PortalTrack.html`, rows 72, 93–100). Administration › Boys › **Set levels** (`src/PortalLevels.html`): one page for the two classic doors Set levels and Boys with no level (rows 49–54). **Tashbar Points** and **Canteen and menu** open their own pages directly (rows 231, 232). Administration › **Grades and class lists** (`src/PortalGrades.html`, rows 215–218; row 219, Learn by level on a boy’s page, still lives on the classic Find a student page). The classic **Access & Parents** panel split into Administration › **Parents**, Staff › **Who sees which boys**, Schools › **Move boys between schools** (with the Schools tab: rename, kind, add) (`src/PortalAccess.html`, rows 64–67, 201–206). Teachers › Prepare › **Write my own lesson** (`src/PortalLib.html`, rows 191–193). Parents › **Friday family message** and Administration › **Family contacts** (`src/PortalFamily.html`, rows 196–199). Teachers › Check work › **Workbook pages** (`src/PortalWorkbook.html`, rows 224, 225; it needs BlockBuildersData.html and BlockBuildersUI.html, which boys use too, to stay on the staff page). Teachers › Check work › **Bechina** with Bechina day (`src/PortalBechina.html`, rows 45–48). 
- 2026-12-02, **Your Classes split into its own pages** (`src/PortalYC.html`; the classic drawer had 7 portal doors): Teachers › Plan › Class schedule (which Teacher Time, today-only and usual times, today and coming up, Change who is in it), Give work › Work for a day (class, day, up to 12 lessons from the shelf or his worksheets and own lessons, the whole class or chosen boys), Teach › Independent Study or Free Play now (with End, and Different work now), Prepare › Worksheets (upload a PDF or photos, write one, their work, one boy’s sheet, let him fix it, remove), Plan › Who gets what, when (opening times, take away, give back), Administration › School settings › Teacher Time for the school (Head). Rows 152–165, 167–172.
- 2026-12-01, the last two: Progress › General Studies, tap a square: the skills of any level (peek, row 21) with his ✓; tap a skill: my boys mastered / working on it / needs help / not there yet (row 112). **The "Classic staff screen" button is gone.** Tools that still open a classic tool show the "Tashbar Learning" tile to come back (35 left, the counter in tests/onedoor-baseline.json).
- 2026-12-01, Teachers › Give work › Independent Study (`src/PortalStudy.html`, HoS: "amongst the most used options"): one row per boy with his Math, Reading and Writing grade (up and down, the list follows), today's list (his own or the standard list), yesterday, stuck and ready to move up; change one boy's list or several at once with the lesson shelf; back to the standard list (row 166).
- 2026-12-01, the lesson shelf (`src/StaffShelf.js`, `src/StaffPortal.html`, HoS: "there's nothing to look through"): Assign work, Work for a day, Start a class lesson and Pin a lesson can be looked through: Next for these boys, then subject (Kodesh in its own row), grade, units in teaching order, each lesson in plain words with See it. It brings the Library's shelves (row 136) into the portal's own pickers.
- 2026-12-01, Teachers › Track progress › Report cards (`src/PortalReportCard.html`, `src/ReportCard.js`, HoS): any boy, any period, built live from the data: attendance and lateness, level and score per subject (weekly-averaged), marks only with enough data, work patterns, his rebbe's notes, how it was graded; print. It is the one home for the parent report (row 89) and replaces the Library's one-tap report cards.
- 2026-12-01, Writing inbox (`src/PortalWriting.html`, rows 220-223) and Bechina (`src/PortalBechina.html`, rows 45-46) are portal pages (PR #1145). **Still only behind the Classic button:** the bechina sheet to print (47) and bechina day (48).
- 2026-12-01, quick praise chips and a goal tied to a Kodesh track and level on a boy's page (rows 83, 84); the Pathfinder status under each name in Progress › General Studies (row 26); the curriculum tree is the portal's own curriculum ladders (row 115). **Still only behind the Classic button:** row 21 (peek at another level's skills in a square) and row 112 (each skill's colour tags for my boys on the Teach tab).
- 2026-12-01, Progress: show only stuck / no level / not working today, sort (A–Z, most stuck, most active, quietest), print the table, and a Kodesh square lists the bechinos he passed with Undo (rows 28, 29, 32, 41, 44). Today: "mastered something new since you last looked" with Mark as seen, and boys who went quiet with See everyone (rows 36, 37).
- 2026-12-01, My profile (`src/PortalMe.html`, the top bar button): my classes with their times and boys, what is assigned this week, classes running now (row 234).
- 2026-12-01, Administration › Grades and classes › Classes (`src/PortalClasses.html`): every class with its teacher, time and boys; boys in no class for the Head (rows 56, 57).
- 2026-12-01, Teachers › Track progress › Steps climbed (`src/PortalReports.html`): steps climbed this week or month by subject, who is moving and who is not, where boys get stuck, most-climbed steps (rows 101, 102, 103). On a boy's page, for the Head of School: his money and the points fixes, with Undo (rows 75, 77).
- 2026-12-03, THE OLD TEACHER PAGE DELETED (HoS: "delete all the old layers"): `MiddleSchoolPage.html` and its route (`?ms=1&staff=1&old=1`, `msDoGet_`) are gone. What it still did lives on his page in the portal: His work › His written work lists what he handed in on a lesson's check, with Approve (row 73; the old page's "Send back / Revise" had no screen on the boy's new home, so it is not offered; `msWritingList`, `msWritingMark`). Its unused server calls (`msSignIn`, `msEvidence`, `msReset`, `msSetRange`) and the teacher photo check (switched off since 2026-11-08) are deleted. `tests/lib/writtenwork.js` and `tests/lib/deleted.js` guard it.
- 2026-12-01, a boy's page in the portal (`src/PortalBoy.html`): his map for every subject and Kodesh track (rows 58, 71), picked lessons and Un-pick (81), his written work and his Pathfinder report (27, 73, 74), the parent report to print (89), link and remove a parent (64, 65), delete a note (85), type a code of your own (69).
- 2026-12-01, Today is the portal's front page: the "Needs me today" list (row 4): boys stuck or guessing, bechina ready, picks not done, skills slipping, messages, prizes, problem reports; every line opens its one page.

| # | Feature (plain words) | Classic: file + how reached | Server call(s) | Who | Portal home today (section › group › tool, or NONE) | How it opens today (and after #1132) |
|---|---|---|---|---|---|---|
| | **Shell and sign-in** | | | | | |
| 1 | Load the staff screen data (boys, subjects, levels, Pathfinder dots, staff name, head flag) | StaffScreen.html, on sign-in (`S.d`) | sgLoad, msAppUrl | All staff | StaffScreen.html (now only sign-in + sgLoad, loaded once) | built (no classic screen; portal me()/tok() read it) |
| 2 | Sign out | StaffScreen.html header `[data-act=out]`; StaffHome `data-sh=out` | (none; clears session) | All staff | Top bar › Sign out | built (but it clicks the classic `#app [data-act=out]` button) |
| 3 | "Needs you now" strip, refreshed (stuck, failed check again, guessing, stopped) | StaffScreen `nowHTML`, StaffPlus `nowLine`, StaffHome Today "Needs me today" | sgNow | All staff | Teachers › Teach › Walk-around | page:walk (built) |
| 4 | "Needs me today" to-do list (bechina ready, picks not done, slipping, messages, store, grades to confirm, reports, no level) | StaffHome Today area `needsHTML` | sgReviewAll, sgReports, stStaffOrders (+ reads SPD ready/desk) | All staff | Today (front page): Needs you | built (StaffPortal Today) |
| 5 | Running-class bar on top (+10 min, End class) | StaffScreen `clsHTML` | tmList, tmExtend, tmEnd | All staff | Teachers › Class now › Class now | page:class (built; tmExtend, crEndClass) |
| 6 | Greeting, three big buttons (Start a class lesson, Assign work, My classes), "how it works" strip | StaffHome Today `bigHTML`/`howHTML` | (none) | All staff | Today: Class now, My calendar, Assign work | built |
| 7 | "Where everything is" area cards (Today, Students, Teach, Reports, School) | StaffHome `whereHTML`, top nav (5 areas) | (none) | All staff | Portal home "Where everything is" | built |
| 8 | Find a student search bar (on every area) | StudentLookupUI.html `#slBar`; DeptMapUI band `[data-dmband=find]` | slFind | All staff | Top bar search; Administration › Boys › Find a boy | page:boys (built) |
| | **Teaching a class** | | | | | |
| 9 | Teacher mode: pick boys, pick lesson(s), pick minutes, lock their screens | StaffScreen `[data-act=tm]` (A.tm) | tmCatalog, tmStart | All staff | Teachers › Class now › Class now | page:class (built; clsStart) |
| 10 | Start a class lesson chooser (running now + start another) | StaffHome `dlg:start` (A.start) | tmExtend, tmEnd (via StaffScreen) | All staff | Teachers › Class now › Class now | page:class (built) |
| 11 | End a running class lesson | StaffScreen `tmend`, StaffMore `data-sx=end` | tmEnd, crEndClass | All staff | Teachers › Class now | page:class (built) |
| 12 | Add 10 minutes to a running class | StaffScreen `tmmore` | tmExtend | All staff | Teachers › Class now | page:class (built) |
| 13 | My classes: list my classes and who is in each | StaffMore `data-sx=cls` (A.mycls) | crClasses, crRunning | All staff | Teachers › Class now | page:class (built; crClasses) |
| 14 | New class / edit class (name, subject, pick boys) | StaffMore `newcls`/`editcls`/`savecls` | crSaveClass | All staff | Teachers › Class now | page:class (built; crSaveClass) |
| 15 | Remove a class | StaffMore `delcls` | crDeleteClass | All staff | Teachers › Class now | page:class (built) |
| 16 | Start one of my classes with up to 12 lessons and a length | StaffMore `startcls`/`pick`/`min`/`go` | crCatalog, crLessons, crStartClass | All staff | Teachers › Class now | page:class (built; clsStart) |
| 17 | Teach it together: boys stuck on the same lesson, start a short class for them | StaffDesk This week `teach`/`teach1`/`teachgo` | sgTeachTogether | All staff | Teachers › Give work › This week › Stuck on the same lesson › Teach it together | page:week (built) |
| 18 | Calendar and lesson planner (block out time, plan per block, start it) | (new in portal; no classic screen) | calList, calSave, calDelete, calSetup, calStart | All staff | Teachers › Plan › Calendar and lesson planner | page:calendar (built) |
| | **General Studies grid** | | | | | |
| 19 | General Studies grid: every boy × every subject, colored squares | StaffScreen `gridHTML` + StaffPlus tab `gs` | sgLoad | All staff | Teachers › Track progress › Progress › General Studies | page:progress (built) |
| 20 | Tap a square: where he is, now/next/previous skill, the skills in his level | StaffScreen `sq` | (S.d data) | All staff | Teachers › Track progress › Progress › a square | page:progress (built) |
| 21 | Peek at another level's skills in the square | StaffScreen `peek` | (none) | All staff | Teachers › Track progress › Progress › a square › skills of any level | page:progress (built) |
| 22 | Give a different skill (pick any skill) | StaffScreen `give`/`pick` | sgGive | All staff | Teachers › Track progress › Progress › a square (Skip ahead, Go back); His page (Find a boy) › Pin a lesson | page:progress, page:boys (built) |
| 23 | Skip ahead one skill | StaffScreen `skip` | sgGive | All staff | Teachers › Track progress › Progress | page:progress (built) |
| 24 | Go back a step | StaffScreen `back` | sgGive | All staff | Teachers › Track progress › Progress | page:progress (built) |
| 25 | Set his level from the square ("Set his level now") | StaffScreen `lvl` | sgLevel | All staff | His page (Find a boy) › Levels; Set levels | page:boys, page:levels (built) |
| 26 | Pathfinder column: status dot per boy, assessed level | StaffScreen `pfCellHTML` | (sgLoad pf) | All staff | Teachers › Track progress › Progress › General Studies (Pathfinder status under each name) | page:progress (built) |
| 27 | Open a boy's Pathfinder report (level checks, what was skipped) | StaffScreen `data-act=pf`; StaffHome boy card `pf` | pfReport, pfRetake, pfSeenAlert, pfAboutFamily (drawn on his page; the old `?pf=1&report=` page is deleted 2026-12-02) | All staff | His page (Find a boy) › Pathfinder report | page:boys (built, PortalBoy) |
| 28 | GS chips: needs help / no level / not working today | StaffPlus `gsFix` chips `gsf` | (sgToday) | All staff | Teachers › Track progress › Progress › Show (needs help, no level, not working today) | page:progress (built) |
| 29 | Sort the grid (A–Z, most stuck, most active, quiet) | StaffPlus `gss` | (none) | All staff | Teachers › Track progress › Progress › Sort | page:progress (built) |
| 30 | Show only one class/group (group picker) | StaffPlus `grp` | sgGroups | All staff | Teachers › Track progress › Progress | page:progress (built) |
| 31 | Export the view as a spreadsheet (CSV) | StaffPlus `csv` | (none) | All staff | Teachers › Track progress › Progress › Download | page:progress (built) |
| 32 | Print the view | StaffPlus `print` | (none) | All staff | Teachers › Track progress › Progress › Print | page:progress (built) |
| 33 | Refresh the data | StaffPlus `refresh` | sgToday, sgKodeshGrid, sgLevels | All staff | Teachers › Track progress › Progress | page:progress (built) |
| 34 | Color legend (mastered, working, stuck, not started) | StaffScreen bar legend | (none) | All staff | Teachers › Track progress › Progress | page:progress (built) |
| | **Today and walk-around** | | | | | |
| 35 | Today in detail: working today, not started, needs you now, minute by minute | StaffPlus tab `today` | sgToday, sgNow | All staff | Teachers › Track progress › Progress › Today | page:progress (built) |
| 36 | "See everyone" list toggle on Needs-you-now | StaffPlus `now` | sgNow | All staff | Teachers › Track progress › Progress › Today (Show everyone) | page:progress (built) |
| 37 | New since you last looked (mastered since, mark seen) | StaffDesk `sinceok` block | sgSince | All staff | Today (front page): new since you last looked | built (StaffPortal Today) |
| 38 | Walk-around (phone): who needs you now, working, not started | StaffLive (StaffPlus tab `now`) | sgNow, sgToday | All staff | Teachers › Teach › Walk-around | page:walk (built) |
| 39 | Today area class list (Today body, filters "stopped"/"needs") | StaffHome `td-body`, `data-sh=idle/needf` | sgToday, sgNow | All staff | Teachers › Track progress › Progress › Today | page:progress (built) |
| | **Limudei Kodesh grid and bechina** | | | | | |
| 40 | Limudei Kodesh grid: every boy × Kodesh track | StaffPlus tab `lk` | sgKodeshGrid | All staff | Teachers › Track progress › Progress › Limudei Kodesh | page:progress (built) |
| 41 | Kodesh filters (stuck etc.) | StaffPlus `lkf` | (none) | All staff | Teachers › Track progress › Progress › Limudei Kodesh › Show | page:progress (built) |
| 42 | Tap a Kodesh square: his lessons by level | StaffPlus `lksq`/`lklv` | sgKodeshBoy | All staff | Teachers › Track progress › Progress › Limudei Kodesh › a square | page:progress (built) |
| 43 | Mark a Kodesh lesson passed (bechina), tap twice to confirm | StaffPlus `mark` | sgKodeshMark | All staff | Teachers › Track progress › Progress › Limudei Kodesh; Teachers › Check work › Bechina | page:progress, page:bechina (built) |
| 44 | Undo a Kodesh pass | StaffPlus `unmark` | sgKodeshMark (undo) | All staff | Teachers › Check work › Bechina › Undo | page:bechina (built) |
| 45 | Ready for a level bechina list | StaffDesk `.sd-ready` (`rdy`); A.ready | sgBechinaReady | All staff | Teachers › Check work › Bechina | page:bechina (built: who is ready; Today’s line opens it) |
| 46 | Record a whole-level bechina passed | StaffDesk `lvb` | sgLevelBechina | All staff | Bechina | page:bechina (built: tap twice, with Undo) |
| 47 | Print a bechina sheet for a level | StaffDesk `bsheet` | (sgKodeshBoy data) | All staff | Bechina | page:bechina (built) |
| 48 | Bechina day: one boy at a time, tick lessons, pass / not yet / skip, print | StaffLive `bday`/`tk`/`bdpass`/`bdno`/`bdskip`/`bdprint` | sgBechinaReady, sgKodeshBoy, sgLevelBechina, sgNote | All staff | Bechina ("one boy at a time") | page:bechina › Bechina day (built) |
| | **Levels** | | | | | |
| 49 | Levels overview: every boy's level in each subject, missing first | StaffPlus tab `lv` | sgLevels | All staff | Administration › Boys › Set levels | page:levels (built) |
| 50 | Set or change one boy's level in one subject | StaffPlus `setlv`; StaffScreen `lvl` | sgLevel | All staff | Set levels; #1132 boy page | page:levels (built; also his page) |
| 51 | Levels filters (missing etc.) | StaffPlus `lvf` | (none) | All staff | Set levels | page:levels (built: no Math or Reading level / every boy) |
| 52 | Boys with no level (filtered list) | StaffHome Students `st:nolevel` | libRoster | All staff | Administration › Boys › Boys with no level | page:levels (built; opens on them when any; the separate door is gone) |
| 53 | Set a level for several boys at once, with Undo | StaffHome Students select + `dlgOpen` | libApply (place, undo) | All staff | Set levels / Boys with no level | page:levels (built, libApply place with Undo) |
| 54 | Placement & levels band shortcut | DeptMapUI `[data-dmband=levels]` | (none) | All staff | Set levels | page:levels (built) |
| | **Students area** | | | | | |
| 55 | Students list: every boy, search, grade filter, level chips | StaffHome Students area | libRoster | All staff | Administration › Boys › Find a boy | page:boys (built) |
| 56 | Classes view: every class with its teacher and its boys (Head sees all teachers) | StaffHome Students `data-scv=cls` | sgClasses | All staff (Head: all) | Administration › Grades and classes › Classes | page:classes (built) |
| 57 | "See class" from My profile | StaffHome `data-scsee` | sgClasses | All staff | My profile › my classes | page:me (built) |
| 58 | Boy's page header: his map (goal now, steps left in his unit) for each subject | StaffHome boy card `mapDraw` | sgKodeshMap, sgLoad | All staff | His page (Find a boy) › His map | page:boys (built, PortalBoy) |
| 59 | Add a student (name, grade, code or "make one for me") | StaffScreen `add`/`addgo`/`gencode` | sgAddStudent, sgFreeCode | All staff | Administration › Boys › Add a boy | page:addboy (built) |
| 60 | Add another student (after adding) | StaffScreen `addmore` | (none) | All staff | Add a boy | page:addboy (built) |
| | **Boy's page / card** | | | | | |
| 61 | Open the full student card (classic drawer) | StaffScreen `data-act=card`; StudentLookupUI `data-sl=card` | sgMoney (Head) | All staff | Find a boy | page:boys (built) |
| 62 | Details: name and grade, edit and save | StudentLookupUI `save` | slInfo, slSave | All staff | His page (Find a boy) | page:boys (built) |
| 63 | His parents: list with contacts | StudentLookupUI | slInfo | All staff | His page (Find a boy) › Parents | page:boys (built) |
| 64 | Link an existing parent to him | StudentLookupUI `link` | slLinkParent | School admin | Find a boy / Administration › Parents | page:parents (built; also on his page) |
| 65 | Remove a parent from him | StudentLookupUI `unlink` | slUnlinkParent | School admin | same | page:parents (built; also on his page) |
| 66 | Add a new parent from his page | StudentLookupUI `newpar`/`addpar` | acSaveParent | School admin | same | page:parents (built) |
| 67 | Move him to a school or family group | StudentLookupUI `move` | acMoveStudents | Head | Administration › Schools › Move boys between schools | page:movesch (built, Head) |
| 68 | Sign-in code: see it, give a new one | StudentLookupUI `ask`/`code`; StaffScreen `setcode`/`gencode` | sgFreeCode, sgSetCode | All staff | His page (Find a boy) › Sign-in code | page:boys (built) |
| 69 | Set a specific code typed by staff | StaffScreen `setcode` (`cd-code`) | sgSetCode | All staff | His page (Find a boy) › Sign-in code (type one) | page:boys (built, sgSetCode) |
| 70 | His day, minute by minute | StaffPlus card `.sp-day`; StaffHome `day` | sgBoyDay | All staff | His page (Find a boy) › His day | page:boys (built) |
| 71 | His Limudei Kodesh, where he is in each track | StaffPlus card `.sp-cardk`; StaffHome `kodesh` | sgKodeshBoy | All staff | Teachers › Track progress › Progress › Limudei Kodesh (his row) | page:progress (built) |
| 72 | Automatic and slipping, for one boy | StaffHome `slip` → StaffReviewPage | sgBoyReview | All staff | Teachers › Track progress › Forgot a skill | page:slip › Which skills (built; and his page) |
| 73 | Written work: check what he wrote or photographed | StaffScreen card "Written work"; StaffHome `work` | `msWritingList`, `msWritingMark` (the old page `?ms=1&staff=1&old=1`, MiddleSchoolPage.html, is DELETED 2026-12-03) | All staff | His page (Find a boy) › His work › His written work: read it, Approve (no Send back: the boy's home has no Revise screen yet); Teachers › Check work › Writing inbox | page:boys, page:writing (REBUILT) |
| 74 | Pathfinder section on his card | StaffScreen card | (sgLoad pf) | All staff | His page (Find a boy) › Pathfinder report | page:boys (built) |
| 75 | His money: balance and history | StaffScreen card (Head) | sgMoney | Head | His page (Find a boy) › Fix points (Head: balance and history) | page:boys (built, PortalBoy) |
| 76 | Fix points (amount and reason) | StaffScreen `fix`; StaffHome `points` | sgFixPoints | Head | His page (Find a boy) | page:boys (built) |
| 77 | Undo a points fix | StaffScreen `undo` | sgUndoFix | Head | His page (Find a boy) › Fix points › Undo | page:boys (built, sgUndoFix) |
| 78 | Remove student (confirm, work kept) | StaffScreen `arch1`/`arch`/`noarch`; StaffHome `remove` | sgArchive | All staff | His page (Find a boy) | page:boys (built) |
| 79 | Pick his next lesson (search the catalog, by subject) | StaffDesk `find`/`fsub`/`pickgo`; StaffHome `pick` | sgPickCatalog, sgPick | All staff | His page (Find a boy) › Pin a lesson | page:boys (built) |
| 80 | Pick a lesson for a whole group at once (with a note) | StaffDesk `pickgo` (all) | sgPick | All staff | Teachers › Give work › Assign work | page:assign (built) |
| 81 | Un-pick a lesson | StaffDesk `unpick` | sgPick (undo) | All staff | His page (Find a boy) › Picks › Un-pick; Assign work › Take back | page:boys, page:assign (built) |
| 82 | Write a note (note, praise, concern, parent contact, goal, star) | StaffDesk `kind`/`save`; StaffHome `note` | sgNote, sgNotes | All staff | His page (Find a boy) › Notes and shout-outs | page:boys (built) |
| 83 | Quick-text note chips | StaffDesk `quick` | (none) | All staff | His page (Find a boy) › Notes (quick praise chips) | page:boys (built) |
| 84 | Goal note tied to a track and level | StaffDesk `save` (goal + tk/tl) | sgNote | All staff | His page (Find a boy) › Notes (goal tied to a track and level) | page:boys (built) |
| 85 | Delete a note (tap twice) | StaffDesk `del` | sgNoteDelete | All staff | His page (Find a boy) › Notes › Delete | page:boys (built, PortalBoy) |
| 86 | Send a shout-out (big on his screen) | StaffDesk `jshout`/`shout`/`popgo`; StaffHome `shout` | sgNote (praise, to boy) | All staff | His page (Find a boy) | page:boys (built) |
| 87 | Star of the week message | StaffDesk `star`/`popgo` | sgNote (star) | All staff | Teachers › Give work › This week | page:week (built) |
| 88 | Torah moment for one boy | StaffLive `torah`/`tmgo`; StaffHome `torah` | sgNote | All staff | Teachers › Teach › Walk-around | page:walk (built) |
| 89 | Parent report for one boy (pick notes to include, note to parents, print) | StaffDesk `rep`/`repprint`; StaffHome `rep` | sgWeek, sgNotes | All staff | His page (Find a boy) › Parent report | page:boys (built, PortalBoy) |
| 90 | Jump links inside the card (to picks, notes) | StaffDesk `jump` | (none) | All staff | His page (Find a boy) (one page) | page:boys (built) |
| 91 | "More" menu on the boy card | StaffHome `moreDraw` | (none) | All staff | His page (Find a boy) (one page) | page:boys (built) |
| | **Groups, stars, reports** | | | | | |
| 92 | Same-step groups: boys on the same step, to teach together | StaffScreen `grp` | (S.d) | All staff | Teachers › Teach › Same-step groups | page:groups (built) |
| 93 | This month: most improved | StaffScreen `month` | (S.d) | All staff | Teachers › Encourage › Stars and certificates | page:stars (built) |
| 94 | Print a certificate | StaffScreen `cert` | (none) | All staff | Stars and certificates | page:stars (built) |
| 95 | Award the month's prizes (pays once) | StaffScreen `prize` | sgAwardPrizes | Head | Administration › Store and canteen › Monthly prizes | page:prizes (built, Head; asks once before paying) |
| 96 | Problem reports from boys and staff | StaffScreen `rep` | sgReports | All staff | Teachers › Track progress › Lesson problem reports | page:probrep (built) |
| 97 | Mark a problem report fixed | StaffScreen `repdone` | sgReportDone | All staff | Lesson problem reports | page:probrep (built) |
| 98 | Questions most students miss | StaffScreen `rep` page | sgReports | All staff | Lesson problem reports | page:probrep (built) |
| 99 | Where kids get stuck (most-missed questions and lessons) | StuckSpotsPage `#ss-btn` | sgStuckSpots | All staff | Teachers › Track progress › Where boys get stuck | page:stuck (built) |
| 100 | Automatic and slipping: every boy | StaffReviewPage `data-rv=all` | sgReviewAll | All staff | Teachers › Track progress › Forgot a skill | page:slip (built) |
| 101 | Reports area: steps climbed this week / month, by subject | StaffHome Reports `drawReport` | sgMapReport | All staff | Teachers › Track progress › Steps climbed | page:reports (built) |
| 102 | Reports: boys moving / not moving yet, with goal now | StaffHome Reports | sgMapReport, sgLoad | All staff | Steps climbed | page:reports (built) |
| 103 | Reports: where boys get stuck (by current skill) and most-climbed steps, "On the tree" | StaffHome Reports | sgMapReport | All staff | Steps climbed | page:reports (built) |
| | **Curriculum views** | | | | | |
| 104 | Curriculum map: lessons built on the ladder per subject and level | StaffScreen `map` (A.map) | (S.d) | All staff | General Studies menu (StaffHub pages) | page (curriculum menus, built) |
| 105 | Kodesh ladder: which Kodesh lessons are built | StaffScreen `lk` (A.lk) | sgKodesh | All staff | Limudei Kodesh menu (StaffHub pages) | page (built) |
| 106 | Skill flow chart / curriculum tree, by subject, topic, zoom | SkillFlowUI (`data-sfopen`, A.tree) | sfFlow | All staff | Teachers › Prepare › Skill flow chart (each subject and topic, skill to skill; tap a skill: builds on, leads to, how it is taught, my boys) | page:flow (built) |
| 107 | Skill flow: place a boy at this stop | SkillFlowUI `place` | libApply (place) | All staff | Administration › Boys › Set levels | page:levels (built) |
| 108 | Skill flow: play the lesson as a boy | SkillFlowUI `play` | (opens `?cp=1&skill=`) | All staff | Curriculum menus › Try it as a boy | play (built) |
| 109 | Skill flow: boys on this step → open boy | SkillFlowUI `boy` | (none) | All staff | Teachers › Teach › Same-step groups; Progress | page:groups, page:progress (built) |
| 110 | See what the kids see (play any lesson as a boy) | SchoolBuilderPage `see`, A.see | msAppUrl (`?cp=1`) | All staff | Curriculum menus + Students section "play:" boxes | play (built) |
| 111 | Teach tab: search every skill, class pills, subject and grade pills | StaffTeach `wt` | sfFlow | All staff | Curriculum menus (StaffHub) + "Find a skill" | page (built, but no class pills) |
| 112 | Teach tab: each skill's color tags for MY boys (mastered/working/needs help/not started) | StaffTeach skill rows | sfFlow, (S.d) | All staff | Teachers › Track progress › Progress › General Studies › a skill (my boys) | page:progress (built) |
| 113 | Teach tab: skill detail (how to do it, what the boy sees, which of my boys are on it) | StaffTeach `sk` | sfFlow | All staff | Curriculum menus › a lesson (how to do it, try it as a boy); my boys on it: Progress › a skill | page, page:progress (built) |
| 114 | Teach tab: Assign / Assign to the ones not done | StaffTeach `asg` | (opens Assign work) | All staff | Teachers › Give work › Assign work (What you gave: who is not done) | page:assign (built) |
| 115 | Teach tab: See it on the curriculum tree | StaffTeach `tree` | sfFlow | All staff | Curriculum menus (every skill in order) | page (built) |
| | **Course map, departments** | | | | | |
| 116 | Whole-school course map: big picture / every lesson / gaps / skill flow | DeptMapUI `[data-dmap=school]` | dmMap | All staff | Curriculum menus (every lesson by subject and grade, planned ones marked); Departments › Lessons (gaps: No lesson yet, Empty level) | page (built); page:dept (built) |
| 117 | Course map: subject family filter | DeptMapUI `fam` | dmMap | All staff | Curriculum menus (subject); Departments › Lessons › Every subject | page (built); page:dept (built) |
| 118 | Course map: download as spreadsheet | DeptMapUI `csv` | (none) | All staff | Administration › School settings › Departments › Lessons › Download as a spreadsheet | page:dept (built) |
| 119 | Course map: Assign a skill to boys (picker, grade tick) | DeptMapUI `assign` | libRoster, libApply (assign) | All staff | Curriculum menus › a lesson › Lesson plan › Assign it | page:lessonplan (built) |
| 120 | Course map: Start boys here (placement) | DeptMapUI `place` | libApply (place) | All staff | Administration › Boys › Set levels | page:levels (built) |
| 121 | Course map: Ask for a missing lesson | DeptMapUI `ask` | dpTask | All staff | Curriculum menus › a lesson › Lesson plan (a planned lesson: Ask for this lesson); Departments › Lessons › Ask for it | page:lessonplan, page:dept (built) |
| 122 | Lesson plan: open, previous/next, print | DeptMapUI `dmplan` | dmMap | All staff | Curriculum menus › a lesson › Lesson plan (Previous, Next, Print) | page:lessonplan (built) |
| 123 | Departments: my departments list | DepartmentsPage `#dp-btn` | dpMine | Dept members / Head | Administration › School settings › Departments | page:dept (built) |
| 124 | Open a department (Course map, Curriculum, To do, Students, People tabs) | DepartmentsPage `open`/`tab` | dpOpen | Dept members | Administration › School settings › Departments | page:dept (built) |
| 125 | Set up departments (who is in each) | DepartmentsPage `admin` | dpAdmin | Head | Administration › School settings › Departments | page:dept (built) |
| 126 | Add / remove a person in a department | DepartmentsPage `add`/`rm` | dpSave | Head (dept head for members) | Administration › School settings › Departments | page:dept (built) |
| 127 | Lessons without a shelf: put a lesson in a department | DepartmentsPage `move` | dpSave | Head / dept head | Administration › School settings › Departments | page:dept (built) |
| 128 | Make a department (name, icon, goal, subjects, lesson codes) | DeptCurrUI `mkdept` | dpDeptAdd | Head | Administration › School settings › Departments | page:dept (built) |
| 129 | Retire a department | DeptCurrUI `rmdept` | dpDeptRetire | Head | Administration › School settings › Departments | page:dept (built) |
| 130 | Department Curriculum grid (track × grade, flagged, to review) | DeptCurrUI `cell`/`f`/`clr`/`more` | dpCurr | Dept members | Administration › School settings › Departments | page:dept (built) |
| 131 | Approve / flag / clear a lesson review | DeptCurrUI `rv` | dpReview | Dept head / Head | Administration › School settings › Departments | page:dept (built) |
| 132 | Ask for a lesson (empty cell) / add a task from a lesson | DeptCurrUI `ask`/`task` | dpTask | Dept members | Administration › School settings › Departments | page:dept (built) |
| 133 | Department To do board: list, add, tick, remove, refresh | DeptTodoUI `add`/`tog`/`remove`/`reload` | dpTodo, dpTask | Dept members | Administration › School settings › Departments | page:dept (built) |
| 134 | To do: mark a problem report fixed | DeptTodoUI `rep` | dpTask | Dept members | Administration › School settings › Departments | page:dept (built) |
| 135 | Department Students tab → open a boy | DepartmentsPage `boy` | dpOpen | Dept members | Administration › School settings › Departments | page:dept (built) |
| | **Library and assigning** | | | | | |
| 136 | Library & Command Center: shelves, search every lesson | StaffLibrary `#lbx-btn` | libCatalog, libRoster | All staff | Curriculum menus (every lesson); Teachers › Prepare › Playlists | page, page:playlists (built) |
| 137 | Tick boys, group chips, Everyone, Clear, find a boy | StaffLibrary left pane | libRoster | All staff | Assign work | page:assign (built) |
| 138 | Assign lessons to ticked boys (with due date) | StaffLibrary `assign` | libApply (assign) | All staff | Assign work | page:assign (built) |
| 139 | Take back an assignment / undo | StaffLibrary Undo | libApply (undo) | All staff | Assign work | page:assign (built) |
| 140 | Class block (B) | StaffLibrary `block` | libApply (block) | All staff | Teachers › Class now | page:class (built) |
| 141 | Place here (start boys at this lesson) | StaffLibrary `place` | libApply (place) | All staff | Administration › Boys › Set levels | page:levels (built) |
| 142 | Mark passed | StaffLibrary `pass` | libApply (pass) | All staff | Teachers › Check work › Bechina; Progress › Limudei Kodesh | page:bechina, page:progress (built) |
| 143 | Set Chumash page level | StaffLibrary `placechm` | libApply (placechm) | All staff | Teachers › Give work › This week › Parsha | page:week (built) |
| 144 | Set grade for ticked boys | StaffLibrary `grade` | libApply (grade) | All staff | Administration › Grades and classes › Grades and class lists | page:grades (built) |
| 145 | Report cards for ticked boys (printable) | StaffLibrary `report` | (libMap data) | All staff | Teachers › Track progress › Report cards | page:reportcards (built) |
| 146 | Pathfinder export: today's five CSV files | StaffLibrary `pfx` | pfExportToday | All staff | Administration › School settings › Pathfinder export | page:pfexport (built, PortalMore) |
| 147 | Mastery Map of a boy: where he is, assigned, needs practice, mastered 30 days, needs you | StaffLibrary boy view | libMap | All staff | His page (Find a boy) › His map; Steps climbed | page:boys, page:reports (built) |
| 148 | Activity history / needs attention: assign again, open in Command Center | StaffLibrary `na` | libHistory | All staff | Administration › Boys › Work given log | page:libhist (built, PortalMore) |
| 149 | Playlists: save, add to, open, delete | StaffLibrary `plform`/`plsave`/`[data-pldel]` | libPlaylists, libSavePlaylist, libDeletePlaylist | All staff | Teachers › Prepare › Playlists | page:playlists (built; Give it opens Assign work with its lessons) |
| 150 | Picked lessons list (yours, done or not) | StaffDesk `.sd-desk` (A.picks) | sgDesk | All staff | Assign work › What you gave | page:assign (built) |
| | **Your classes and independent work (StaffClasses)** | | | | | |
| 151 | Your Classes panel: my afternoon classes, times, assigned work | StaffClasses `[data-yc=open]` | ycMine | All staff | Teachers › Plan › Class schedule; Give work › Work for a day | page:ycsched, page:ycday (built) |
| 152 | Work for a day: pick the day, lessons (≤12), boys or whole class, save | StaffClasses `assign`/`day`/`pick`/`boy`/`saveassign` | ycAssign, crCatalog, crLessons | All staff | Teachers › Give work › Work for a day | page:ycday (built) |
| 153 | Change times: today only / back to usual | StaffClasses `times`/`savetoday`/`cleartoday` | ycSetToday | All staff | Teachers › Plan › Class schedule | page:ycsched (built) |
| 154 | Change times: usual time / use the school's time | StaffClasses `saveusual`/`clearusual` | ycSetPeriod | All staff | Class schedule | page:ycsched (built) |
| 155 | Pick a period for a class | StaffClasses `period` | ycSetPeriod | All staff | Class schedule | page:ycsched (built) |
| 156 | Right now: Independent Study now / Free Play / Different work now (boys, minutes) | StaffClasses `now`/`savenow` | ycOverride | All staff | Teachers › Teach › Independent Study or Free Play now | page:ycnow (built) |
| 157 | End a "right now" switch | StaffClasses `endov` | ycEndOverride | All staff | same | page:ycnow (built) |
| 158 | Pick the boys (jumps to My classes edit) | StaffClasses `pickboys` | crClasses | All staff | Teachers › Class now | page:ycsched › Change who is in it → page:class (built) |
| 159 | Worksheets list | StaffClasses | ycSheets | All staff | Teachers › Prepare › Worksheets | page:ycsheets (built) |
| 160 | Upload a worksheet (PDF/images) | StaffClasses `upload`/`doupload` | ycSheetNew, ycSheetPage, ycSheetReady, ycSheetImg | All staff | Worksheets | page:ycsheets (built) |
| 161 | Write a worksheet (title and lines) | StaffClasses `write`/`dowrite` | ycSheetNew | All staff | Worksheets | page:ycsheets (built) |
| 162 | Remove a worksheet | StaffClasses `delsheet` | ycSheetDelete | All staff | Worksheets | page:ycsheets (built) |
| 163 | See their work on a worksheet | StaffClasses `work` | ycSheetWork | All staff | Worksheets | page:ycsheets (built) |
| 164 | See one boy's sheet | StaffClasses `seeone` | ycSheetAnswer, ycSheetImg | All staff | Worksheets | page:ycsheets (built) |
| 165 | Let him fix it (reopen his sheet) | StaffClasses `reopen` | ycSheetReopen | All staff | Worksheets | page:ycsheets (built) |
| 166 | Independent Study buckets: boys/groups, core and add-ons (subject at his level, exact lesson, worksheet), save or take away | StaffClasses `bkt`/`bboy`/`bgrp`/`badd`/`blesson`/`bsheet`/`bdel`/`savebkt` | ycBuckets, ycSaveBucket, sgGroups | All staff | Teachers › Give work › Independent Study | page:study (src/PortalStudy.html: the board; worksheets in a list still go through Work for a day) |
| 167 | Who gets what, when: list opening-time rules and take-aways | StaffClasses `acc` | ycAccess | All staff | Teachers › Plan › Who gets what, when | page:ycacc (built) |
| 168 | New / change an opening time (doors, days, from-to, every boy or core-done, class or boys) | StaffClasses `newrule`/`editrule`/`saverule` | ycSaveRule | All staff | Who gets what, when | page:ycacc (built) |
| 169 | Remove an opening time | StaffClasses `delrule` | ycDeleteRule | All staff | Who gets what, when | page:ycacc (built) |
| 170 | Take something away from a boy (doors, days, why) | StaffClasses `newnox`/`savenox` | ycTakeAway | All staff | Who gets what, when | page:ycacc (built) |
| 171 | Give it back now | StaffClasses `giveback` | ycGiveBack | All staff | Who gets what, when | page:ycacc (built) |
| 172 | School afternoon schedule: Teacher Time off/test/on, period times | StaffClasses `settings`/`live`/`savesettings` | ycSaveSettings | Head | Administration › School settings › Teacher Time for the school | page:ycset (built) |
| | **This week (StaffDesk + StaffLive)** | | | | | |
| 173 | This week summary: shining, big jump, needs a nudge, stuck on the same lesson, lessons mastered, where they are now | StaffDesk tab `wk` | sgWeek | All staff | Teachers › Give work › This week | page:week (built) |
| 174 | Week back / this week / reload | StaffDesk `wkb`/`wkre` | sgWeek | All staff | Teachers › Give work › This week | page:week (built) |
| 175 | Copy or email the weekly summary | StaffDesk `wkcopy`/`wkmail` | (none) | All staff | Teachers › Give work › This week | page:week (built) |
| 176 | From their rebbe and teachers (this week's notes) | StaffDesk | sgWeekNotes | All staff | Teachers › Give work › This week › From their rebbe and teachers | page:week (built) |
| 177 | One goal for the whole class (sent to every boy) | StaffDesk `cg`/`cggo` | sgNoteMany (goal) | All staff | Teachers › Give work › This week | page:week (built) |
| 178 | Shout-out from the week list (mazel tov / big jump) | StaffDesk `shout` | sgNote | All staff | Teachers › Give work › This week | page:week (built) |
| 179 | Parent reports for the whole class | StaffDesk `repall` | sgWeek, sgNotes | All staff | Parents › The school sends › Friday family message (print all) | page:famweek (built) |
| 180 | Parsha of the week: set, level, note, clear | StaffLive `parset`/`parclr` | sgParshaInfo, sgSetParsha | All staff | Teachers › Give work › This week | page:week (built) |
| 181 | Chavrusa Arena: open / close, list | StaffLive `aron`/`aroff`/`arlist` | arSet | All staff | Teachers › Give work › This week | page:week (built) |
| 182 | Chumash by Parsha: set the page level for everyone | StaffLive `chmopen`/`chall` | sgChmSetLevel | All staff | Teachers › Give work › This week | page:week (built) |
| 183 | Class Chidon: pick subject/topic or Parsha, teams, start, reveal, next, end, play again | StaffLive `chnew`/`subj`/`teams`/`go`/`start`/`reveal`/`next`/`end` | chOpen, chPoll, chStep, sgPickCatalog | All staff | Teachers › Teach › Class Chidon | page:chidon (built) |
| 184 | Class Olam Haba sky (full screen) | StaffLive `sky`/`skyfs` | sgClassSky | All staff | Teachers › Teach › Walk-around | page:walk (built) |
| 185 | Good Shabbos message to all | StaffLive `shab`/`tmgo` | sgNoteMany | All staff | Teachers › Teach › Walk-around | page:walk (built) |
| 186 | Torah moment for several boys | StaffLive `torah` (many) | sgNoteMany | All staff | Teachers › Teach › Walk-around | page:walk (built) |
| | **Messages, my lessons, staff (StaffMore)** | | | | | |
| 187 | Messages inbox with unread count | StaffMore `msg` | crInbox, crUnread | All staff | Teachers › Messages › Messages | page:messages (built) |
| 188 | Mark a message read | StaffMore | crMarkRead | All staff | Messages | page:messages (built) |
| 189 | Answer a boy once | StaffMore `rep`/`repsend` | crReply | All staff | Messages | page:messages (built) |
| 190 | Every answer staff sent to a boy | (portal only) | crReplies | Head | Administration › Staff › Every answer to a boy | page:replies (built) |
| 191 | My lessons: list | StaffMore `les` | crLessons | All staff | Teachers › Prepare › Write my own lesson | page:myles (built) |
| 192 | New / edit my lesson (title, subject, intro, up to 25 questions, wrong answers, how-to) | StaffMore `newles`/`editles`/`addq`/`delq`/`saveles` | crSaveLesson | All staff | Write my own lesson | page:myles (built) |
| 193 | Remove my lesson | StaffMore `delles` | crDeleteLesson | All staff | Write my own lesson | page:myles (built) |
| 194 | Staff accounts: list | StaffMore `stf` | crStaffAdmin | Head | Administration › Staff › Staff accounts | page:staffacc (built) |
| 195 | New / edit staff account (name, role, code, active) | StaffMore `newstf`/`editstf`/`savestf` | crStaffSave | Head | Staff accounts | page:staffacc (built) |
| | **Families, access, schools** | | | | | |
| 196 | Families: the Friday message for each family | StaffScreen `fam` | sgFamily | All staff | Parents › The school sends › Friday family message | page:famweek (built) |
| 197 | Print all family messages / print one | StaffScreen `famprint`/`famone` | (none) | All staff | Friday family message | page:famweek (built) |
| 198 | Edit a family contact (parents, email, phone) | StaffScreen `famedit`/`famsave` | sgFamilySet | Head | Administration › Parents and families › Family contacts | page:famcontacts (built, Head) |
| 199 | Paste a list of family contacts | StaffScreen `fambulk` | sgFamilyBulk | Head | Family contacts | page:famcontacts (built, Head) |
| 200 | Families & access chooser (Families, Access, Schools) | StaffHome `dlg:fam` (A.famall) | (none) | School admin | Administration (groups) | built (portal groups replace it) |
| 201 | Access & Parents panel | StaffAccess `#acOpen` | acAdminLoad, acMyScope | School admin | Administration › Parents and families › Parents | page:parents / page:scope / page:movesch (built; the panel is split) |
| 202 | Parents tab: add / edit a parent, his children, title, phone, email, active | StaffAccess Parents | acSaveParent | School admin | Parents | page:parents (built) |
| 203 | New parent code | StaffAccess `[data-code]` | acParentNewCode | School admin | Parents | page:parents (built; asks once, shown once) |
| 204 | Staff tab: each staff member's school, scope (whole school / my classes), role | StaffAccess Staff | acSaveStaffScope | School admin (admin role: Head) | Administration › Staff › Who sees which boys | page:scope (built) |
| 205 | Students tab: move picked students to a school | StaffAccess Students | acMoveStudents | Head (portal says School admin) | Administration › Schools › Move boys between schools | page:movesch (built; the tool now says Head of School, as the server does) |
| 206 | Schools tab: add a school, rename, kind | StaffAccess Schools | acSaveSchool | Head | Administration › Schools › Move boys between schools › Schools | page:movesch (built) |
| 207 | Curriculum button in Access panel | StaffAccess `#acCur` | msAppUrl | School admin | Curriculum menus | page (built) |
| 208 | Schools & Families home (every school, family, pod, kids, parents) | SchoolBuilderPage `open`/`school`/`home` | sbLoad, acMyScope | School admin / Head | Administration › Schools › Schools, families and pods | page:schools (built) |
| 209 | Make a school, family or pod (wizard: kind, name and look, kids, parents) | SchoolBuilderPage `wiz`/`kind`/... | sbCreate | Head | Administration › Schools › Schools, families and pods | page:schools (built) |
| 210 | Add kids (type or paste a list) | SchoolBuilderPage `addkids`/`kpaste`/`ago` | sbAddKids | School admin | Administration › Schools › Schools, families and pods | page:schools (built) |
| 211 | Add a parent to a school/family | SchoolBuilderPage `addpar`/`pgo` | acSaveParent | School admin | Administration › Schools › Schools, families and pods | page:schools (built) |
| 212 | Move kids between groups, Undo | SchoolBuilderPage `pick`/`move`/`undo` | sbMove | School admin | Administration › Schools › Schools, families and pods | page:schools (built) |
| 213 | New codes and welcome cards, print | SchoolBuilderPage `codes`/`print` | sbNewCode | School admin | Administration › Schools › Schools, families and pods | page:schools (built) |
| 214 | Name and look (emoji, color) | SchoolBuilderPage `style`/`ssave` | sbStyle | School admin | Administration › Schools › Schools, families and pods | page:schools (built) |
| | **Grades and class lists** | | | | | |
| 215 | Class lists and grades panel | GradeIntakeUI `#giBtn` | lblGradesToConfirm | School admin | Administration › Grades and classes › Grades and class lists | page:grades (built) |
| 216 | Paste a class list: preview, save all | GradeIntakeUI `preview`/`save` | lblClassPreview, lblClassSave | School admin | Grades and class lists | page:grades (built) |
| 217 | Grades to confirm (new boys) | GradeIntakeUI `confirm` | lblGradesToConfirm, lblConfirmGrade | School admin | Grades and class lists | page:grades (built) |
| 218 | New school year: show who moves up, move everyone up, undo | GradeIntakeUI `uppreview`/`up`/`undo` | lblGradeUpPreview, lblGradeUp, lblGradeUpUndo | School admin | Grades and class lists | page:grades (built; asks once before moving up) |
| 219 | Learn by level: open a subject for one boy (or close it again) | GradeIntakeUI (Find a student › Learn by level) | lblPlanStaff, lblSetOpen | All staff (his teachers) | Administration › Boys › Find a boy › his page › Subjects he sees | page:boy (built) |
| | **Check work, store, school life** | | | | | |
| 220 | Writing inbox: pieces the boys sent | CoreWriteStaff `#cws-btn` | cwInbox | All staff | Teachers › Check work › Writing inbox | page:writing (built: Waiting / Sent back / Published) |
| 221 | Score a writing piece | CoreWriteStaff `sc` | cwScore | All staff | Writing inbox | page:writing (built: score each row 1-4) |
| 222 | Send writing back to fix | CoreWriteStaff `return` | cwScore | All staff | Writing inbox | page:writing (built: note required) |
| 223 | Publish writing to his book | CoreWriteStaff `publish` | cwScore | All staff | Writing inbox | page:writing (built: every row scored first) |
| 224 | Block Builders workbook board by section | BlockBuildersStaff `#bbs-btn`/`sec` | bbClass | All staff | Teachers › Check work › Workbook pages | page:workbook (built) |
| 225 | Look at one boy's workbook page / pen work | BlockBuildersStaff `pg`/`back` | bbBoyPage | All staff | Workbook pages | page:workbook (built; his page full screen, the boy’s own look) |
| 226 | Store orders waiting (badge) | StoreStaff `data-sy=open` | stStaffOrders | All staff | Administration › Store and canteen › Store orders | page:store (built; the Today line opens it) |
| 227 | Store: handed out | StoreStaff `handed` | stStaffSet | All staff | Store orders | page:store (built) |
| 228 | Store: cancel and refund | StoreStaff `cancel` | stStaffSet | All staff | Store orders | page:store (built; why is typed on the page) |
| 229 | Store: recent activity | StoreStaff | stStaffOrders | All staff | Store orders | page:store (built) |
| 230 | Music on / off for the whole school | StaffScreen `music`; StaffHome School `data-sc=music` | sgMusicSet | All staff | Administration › School settings › Music for everyone | page:music (built) |
| 231 | Tashbar Points daily sign-off (attendance, on time, work, middos) | StaffScreen header link `?so=1` (SignOffPage.html) | (SignOffPage's own calls) | All staff | Teachers › Encourage › Tashbar Points | go:so=1, its own page (built; no classic link) |
| 232 | Canteen kiosk and menu | StaffScreen header link `?canteen=1` (CanteenPage.html) | (CanteenPage's own calls) | All staff | Administration › Store and canteen › Canteen and menu | go:canteen=1, its own page (built; no classic link) |
| 233 | School area status cards (store waiting, music, canteen) | StaffHome School area | stStaffOrders | All staff | Today (front page): prizes waiting; Administration boxes | built |
| 234 | My profile: my classes with times, my lessons, messages, what I can see | StaffHome `me` area | ycMine | All staff | My profile | page:me (built) |
| 235 | Today hub: my Teacher Time slot, classes today | StaffHome `hubHTML` | ycMine, sgMapReport | All staff | Teachers › Plan › Class schedule; My profile | page:ycsched, page:me (built) |
| 236 | Portal door on the classic screen ("Tashbar Learning" tile) | StaffHome A.hub | (none) | All staff | (is the portal) | built |
| 237 | Curriculum pages (Kodesh ladder, GS ladders, Skills, Games, Review, find a skill) | StaffHub.html (in portal) | hubCatalog, hubData, hubSaveCatalog | All staff | Limudei Kodesh / General Studies / Skills / Games / Review menus | page (built) |
| 238 | Games: play any practice game as a made-up boy, every level and chapter test open, nothing saved, no money (2026-12-02) | StaffHub `GAMES` → TL_CP.game → TLGAME.open(id, {preview}) | gcPreview | All staff | Curriculum › Games (the Tashbar Hub) | built |

**Counts.** 237 features. Today (main): 25 built into the portal, 200 open a classic tool (k:… or depend on the classic screen), 12 missing. After PR #1132: 65 built in, 139 open a classic tool, 33 missing.

## MISSING from the portal

### Missing today (no portal box at all)

- #4 "Needs me today" to-do list (bechina ready, picks not done, slipping, messages, store, grades to confirm, reports, no level) (StaffHome Today area `needsHTML`; sgReviewAll, sgReports, stStaffOrders (+ reads SPD ready/desk))
- #26 Pathfinder column: status dot per boy, assessed level (StaffScreen `pfCellHTML`; (sgLoad pf))
- #56 Classes view: every class with its teacher and its boys (Head sees all teachers) (StaffHome Students `data-scv=cls`; sgClasses)
- #57 "See class" from My profile (StaffHome `data-scsee`; sgClasses)
- #75 His money: balance and history (StaffScreen card (Head); sgMoney)
- #77 Undo a points fix (StaffScreen `undo`; sgUndoFix)
- #101 Reports area: steps climbed this week / month, by subject (StaffHome Reports `drawReport`; sgMapReport)
- #102 Reports: boys moving / not moving yet, with goal now (StaffHome Reports; sgMapReport, sgLoad)
- #103 Reports: where boys get stuck (by current skill) and most-climbed steps, "On the tree" (StaffHome Reports; sgMapReport)
- #112 Teach tab: each skill's color tags for MY boys (mastered/working/needs help/not started) (StaffTeach skill rows; sfFlow, (S.d))
- #115 Teach tab: See it on the curriculum tree (StaffTeach `tree`; sfFlow)
- #234 My profile: my classes with times, my lessons, messages, what I can see (StaffHome `me` area; ycMine)

### Also missing once PR #1132 replaces the classic door (the new built-in page drops it)

- #21 Peek at another level's skills in the square (StaffScreen `peek`; (none))
- #27 Open a boy's Pathfinder report (level checks, what was skipped) (StaffScreen `data-act=pf`; StaffHome boy card `pf`; (opens `?pf=1&report=<id>`))
- #28 GS chips: needs help / no level / not working today (StaffPlus `gsFix` chips `gsf`; (sgToday))
- #29 Sort the grid (A–Z, most stuck, most active, quiet) (StaffPlus `gss`; (none))
- #32 Print the view (StaffPlus `print`; (none))
- #36 "See everyone" list toggle on Needs-you-now (StaffPlus `now`; sgNow)
- #37 New since you last looked (mastered since, mark seen) (StaffDesk `sinceok` block; sgSince)
- #41 Kodesh filters (stuck etc.) (StaffPlus `lkf`; (none))
- #44 Undo a Kodesh pass (StaffPlus `unmark`; sgKodeshMark (undo))
- #58 Boy's page header: his map (goal now, steps left in his unit) for each subject (StaffHome boy card `mapDraw`; sgKodeshMap, sgLoad)
- #64 Link an existing parent to him (StudentLookupUI `link`; slLinkParent)
- #65 Remove a parent from him (StudentLookupUI `unlink`; slUnlinkParent)
- #69 Set a specific code typed by staff (StaffScreen `setcode` (`cd-code`); sgSetCode)
- #71 His Limudei Kodesh, where he is in each track (StaffPlus card `.sp-cardk`; StaffHome `kodesh`; sgKodeshBoy)
- #73 Written work: check what he wrote or photographed (StaffScreen card "Written work"; StaffHome `work`; (opens `?ms=1&staff=1&old=1`))
- #74 Pathfinder section on his card (StaffScreen card; (sgLoad pf))
- #81 Un-pick a lesson (StaffDesk `unpick`; sgPick (undo))
- #83 Quick-text note chips (StaffDesk `quick`; (none))
- #84 Goal note tied to a track and level (StaffDesk `save` (goal + tk/tl); sgNote)
- #85 Delete a note (tap twice) (StaffDesk `del`; sgNoteDelete)
- #89 Parent report for one boy (pick notes to include, note to parents, print) (StaffDesk `rep`/`repprint`; StaffHome `rep`; sgWeek, sgNotes)

### Reachable only by digging inside a classic tool (no portal box names them; they die with the classic screen)

- Report cards for ticked boys, Pathfinder export (5 CSV files), a boy's Mastery Map, activity history (all inside the Library, k:lib)
- Class Chidon game, Parsha of the week, Chavrusa Arena open/close, Chumash page level for all, weekly summary copy/email, one goal for the class, parent reports for the class (inside This week, k:wk)
- Class Olam Haba sky, Good Shabbos message to all, Torah moment for one or several boys, Bechina day (inside Walk-around / This week, k:now / k:wk)
- Skill flow chart / curriculum tree (inside the Course map's "Skill flow" tab, k:cmap)
- Schools tab of Access & Parents: add or rename a school (k:access)
- Same-step groups, This month and the Curriculum map/Kodesh ladder pages come from StaffScreen.html buttons

## Doors that point to the same classic tool

Counted in the portal TOOLS array (main: 73 boxes = 44 `k:`, 3 `page:`, 12 `play:`, 14 `info`; PR #1132: 70 boxes = 36 `k:`, 8 `page:`, 12 `play:`, 14 `info`).

| k: id | Boxes on main | Boxes after #1132 | Which boxes |
|---|---|---|---|
| k:yc | 7 | 7 | Class schedule (`>[data-yc=times]`), Who gets what, when (`>[data-yc=acc]`), Worksheets (hint), Independent Study or Free Play now (hint), Work for a day (`>[data-yc=assign]`), Independent Study buckets (`>[data-yc=bkt]`), Teacher Time for the school (`>[data-yc=settings]`) |
| k:access | 3 | 3 | Parents (Parents tab), Move boys between schools (Students tab), Who sees which boys (Staff tab) |
| k:lib | 2 | 1 | Playlists; Assign work (main only, #1132 makes it `page:assign`) |
| k:fam | 2 | 2 | Friday family message; Family contacts (hint "Tap Contacts") |
| k:month | 2 | 2 | Stars and certificates; Monthly prizes |
| every other k: id | 1 each | 1 each | k:cmap, k:myles, k:now, k:groups, k:wk, k:today*, k:picks*, k:cw, k:bb, k:ready, k:gs*, k:lkt*, k:slip, k:stuck, k:rep, k:points, k:msg*, k:find*, k:add*, k:levels, k:nolevel, k:classes, k:schools, k:staff, k:music, k:dept, k:store, k:canteen (* = gone after #1132) |

Also inside the classic screen, several doors lead to one tool: Assign work (Today big button, Teach tab "Assign", Students "Assign work") all open k:yc; Start a class lesson, Teacher mode and My classes "Start class" are three ways to the same lock; Find a student is reached from the search bar, the band button and the Students list.

## SH.run ids (StaffHome.html `var A={…}`, line ~262) and the file that implements each

`SH.run(k)` looks up `A[k]` = [icon, name, sub, how, 'app'?]. "how" is a CSS selector of a classic button that it clicks, or `tab:` (a StaffPlus tab), `st:` (StaffHome Students filter), `sf:` (SkillFlow), `dlg:`, `rv:`, `ready`, `hub`.

| id | how | Implemented in | Used by portal? |
|---|---|---|---|
| find | `[data-dmband=find]` → focuses `#slBar` | StudentLookupUI.html (search + student page), DeptMapUI.html (band), StaffHome.html (boy card `mapDraw`/`boyAct`) | yes (main); #1132 → page:boys |
| add | `[data-act=add]` | StaffScreen.html | yes (main); #1132 → page:addboy |
| nolevel | `st:nolevel` | StaffHome.html Students area (libRoster/libApply) | yes |
| levels | `tab:lv` | StaffPlus.html | yes |
| classes | `#giBtn` | GradeIntakeUI.html | yes |
| groups | `[data-act=grp]` | StaffScreen.html | yes |
| mycls | `[data-sx=cls]` | StaffMore.html | no (portal page:class) |
| yc | `[data-yc=open]` | StaffClasses.html | yes ×7 |
| now | `tab:now` | StaffPlus.html tab, drawn by StaffLive.html | yes |
| today | `tab:today` | StaffPlus.html (+ StaffDesk.html "new since") | main only |
| picks | `tab:today` then `.sd-desk` | StaffDesk.html | main only |
| tm | `[data-act=tm]` | StaffScreen.html | no (page:class) |
| start | `dlg:start` | StaffHome.html (`startOpen`) → StaffScreen.html Teacher mode | no (page:class) |
| msg | `[data-sx=msg]` | StaffMore.html | main only; #1132 → page:messages |
| points | `a.tb[href*="so=1"]` | link on StaffScreen.html header → SignOffPage.html (Canteen.js `cnSoDoGet_`) | yes |
| tree | `sf:ENGLISH` | SkillFlowUI.html | no |
| see | `[data-sb=see]` | SchoolBuilderPage.html | no (play:) |
| hub | `hub` | StaffPortal.html (fallback StaffHub.html) | is the portal |
| lib | `#lbx-btn` | StaffLibrary.html | yes |
| dept | `#dp-btn` | DepartmentsPage.html + DeptTodoUI.html + DeptCurrUI.html + DeptMapUI.html | yes |
| cmap | `[data-dmap=school]` | DeptMapUI.html (+ SkillFlowUI.html for its flow tab) | yes |
| myles | `[data-sx=les]` | StaffMore.html | yes |
| lk | `[data-act=lk]` | StaffScreen.html | no (curriculum menus) |
| map | `[data-act=map]` | StaffScreen.html | no (curriculum menus) |
| wk | `tab:wk` | StaffDesk.html (+ StaffLive.html Parsha, Arena, Chumash, Chidon, sky, Shabbos) | yes |
| gs | `tab:gs` | StaffPlus.html (upgrades StaffScreen.html grid) | main only; #1132 → page:progress |
| lkt | `tab:lk` | StaffPlus.html | main only; #1132 → page:progress |
| ready | `ready` (runs lkt, opens `.sd-ready`) | StaffDesk.html (+ StaffLive.html Bechina day) | yes |
| slip | `rv:all` | StaffReviewPage.html | yes |
| stuck | `#ss-btn` | StuckSpotsPage.html | yes |
| rep | `[data-act=rep]` | StaffScreen.html | yes |
| bb | `#bbs-btn` | BlockBuildersStaff.html (+ BlockBuildersData/UI) | yes |
| cw | `#cws-btn` | CoreWriteStaff.html | yes |
| month | `[data-act=month]` | StaffScreen.html | yes ×2 |
| staff | `[data-sx=stf]` | StaffMore.html | yes |
| access | `#acOpen` | StaffAccess.html | yes ×3 |
| fam | `[data-act=fam]` | StaffScreen.html | yes ×2 |
| schools | `[data-sb=open]` | SchoolBuilderPage.html | yes |
| famall | `dlg:fam` | StaffHome.html chooser | no |
| store | `[data-sy=open]` | StoreStaff.html | yes |
| canteen | `a.tb[href*="canteen=1"]` | link on StaffScreen.html header → CanteenPage.html (Canteen.js `cnKioskDoGet_`) | yes |
| music | `[data-act=music]` | StaffScreen.html | yes |

## Hidden dependencies to fix before deleting (not features, but deleting breaks them)

1. **Every `k:` box** (44 on main, 36 after #1132) calls `SH.run`, which lives in StaffHome.html and clicks buttons drawn by the other classic files. Delete the classic files and all of those boxes do nothing.
2. **The portal's sign-in state comes from the classic screen**: `tok()` and `me()` in StaffPortal.html read StaffScreen's global `S` (`S.token`, `S.d.staffName`, `S.d.head`); `tok()` falls back to `sessionStorage tl-session`, but `me()` (name, Head flag that hides Head-only boxes) has no fallback. StaffScreen.html also does the sign-in, the `sgLoad` and the polling (`sgNow`, `tmList`).
3. **Sign out** in the portal clicks the classic `#app [data-act=out]`.
4. **Tashbar Points and Canteen** open by clicking the classic header links (`a.tb[href*="so=1"]`, `a.tb[href*="canteen=1"]`); the pages themselves (SignOffPage.html, CanteenPage.html) are separate and stay, but the portal needs direct links (`?so=1`, `?canteen=1`).
5. **PR #1132's own pages still lean on classic data**: PortalProgress uses `sgLoad` data, and the curriculum pages (StaffHub.html) ask `TL_PORTAL`; check they get the token without `S`.
6. **`sgPage_()` in src/StaffGrid.js** assembles the page from StaffScreen.html + the 24 add-on files (StaffMore, StaffClasses, StoreStaff, StaffPlus, StaffDesk, StaffLive, StaffAccess, SchoolBuilderPage, FireLinks, ScreenFit, StaffReviewPage, StuckSpotsPage, DepartmentsPage, DeptTodoUI, DeptCurrUI, DeptMapUI, SkillFlowUI, StudentLookupUI, GradeIntakeUI, StaffLibrary, StaffTeach, BlockBuildersData/UI/Staff, CoreWriteStaff, StaffHome, StaffHub, StaffPortal); FireLinks.html and ScreenFit.html are shared plumbing, not staff features.
7. **ClassMode.html has no staff features**: it is the boy side of Teacher mode / Your Classes (loaded by `msQuestTools`, calls tmMine, ycSheetOpen/Save/Img). It must stay; the portal's Class now and the yc tools rely on it.
8. **Role mismatch seen**: portal lists "Move boys between schools" as School admin, but `acMoveStudents` allows the Head only.
