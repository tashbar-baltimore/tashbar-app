# Staff pages: a clean, professional look (step 1 built 30 Nov 2026: top bar, Color key, Home, Today)

Moshe (30 Nov 2026), cleared with the Head of School to change the staff pages: "make sure that things are navigable and clear, easy to find and easy to read ... making underlined things that are supposed to be buttons into buttons, making buttons of uniform size and shape and a color coding system with a key so teachers can reference it." Adults, not boys: **no gold main button, no main/quiet, no "Are you sure?" pop-ups.**

## The shapes (each shape means one thing)
- **Rounded rectangle (8 px corners) = an action button.** One look everywhere: white, 1 px gray border (#D5DAE1), dark words (#111827), 36 px tall, 14 px semibold; light gray on hover. Every underlined link that does something becomes one. No emojis inside buttons (see "Emojis" below).
- **Pill = a choice you pick or filter by** (Everyone / Working now / Not started, days, boys, groups). Picked = filled dark navy (#1F2A44) with white words.
- **Circle (36 px) = an icon-only button** (✕, ⋯, ‹).
- **Square tag (4 px corners) = a color label, information only** (never tapped).
- **Top bar tabs:** plain words; the page you are on bold and underlined (on a phone the bottom menu is white, a line above the current page).
- **Tappable rows** (a boy, the "More for today" list): the whole row is the button, › at the end.

## The colors (with a "Color key" button next to Sign out on every page)
| Tag | Means | Colors (background / words) |
|---|---|---|
| Needs help | stuck, or needs you now | #FDECEC / #B42318 plus a small red dot before the words (Moshe chose B: the dot is what pink never has) |
| Waiting on you | work to check, a note to answer | #FEF3C7 / #92400E |
| Done | finished, mastered, on track | #E7F6EE / #146C43 |
| In progress | working now, counts | #E8F0FE / #1D4ED8 |
| Not started | not started, or off | #F1F3F6 / #4B5563 |
| Subject | Math, Chumash ... | #FCE7F3 / #9D174D (Moshe: pink stays) |
| Level | Level 4 | #EFEAFE / #5B21B6 |
No money (green or T$) on staff screens. Number boxes on Today get a thin left bar in their color.

## Emojis: may have to come back
The test look takes emojis out of the top bar, buttons and headings. **Moshe (30 Nov): the Head of School is attached to the emojis, so this may be reverted.** Build it so emojis are removed in ONE place (one switch in the staff look file), not by editing every page, so turning them back on is one line.

## Guard
`tests/lib/stafflook.js` (in `node tests/run.js`) checks Home, Today, Students, Teach, Reports and School at 1366 and 390 px: no underlined actions, one button look, only the seven key colors, plain-word tabs (while `NOEMOJI` is on), the Color key opens and closes, the grade in its white box. Add each new page to it as it moves to the new look.

## Status
- Built (Moshe approved the pictures, 30 Nov): the last script in `src/StaffHome.html` ("STAFF LOOK"). The emoji switch is `NOEMOJI` at its top. Top bar and Color key on every staff page; Home and Today fully on the new look. Pictures: `docs/screens/staff-look-*.jpg`.
- Students done (30 Nov, Moshe: "the topics are not red ... blue writing"): each subject line is a pink subject tag + violet level tag + plain "working on ..." (no blue); unit done = green tag; "No Math or Reading level yet" = yellow (waiting on you); grade = a white box with a thin gray border, in the same place as before (Moshe: teachers know where it is; no key color, since a grade is not a status); Set level / Open plain buttons. Pictures: `docs/screens/staff-students-*.jpg`.
- Reports done (30 Nov): "This week / This month" are pills (the picked one dark navy; they had the button look, so you could not see which was picked); "Open ›", "See the tree →", "On the tree →" are plain buttons; the colored number squares are key tags (moved = Done green, stuck = Needs help red, not moved = Not started gray, most-climbed = Done green); the subject bars are one blue (no violet); the "More reports" tiles are even white cards; emojis in the small lines go with `NOEMOJI`. Pictures: `docs/screens/staff-reports-*.jpg`. `tools/screens/staff.js` now gives three made-up boys a few steps this week so Reports has something to show.
- School done (30 Nov): Store orders, Music and Canteen are the same white card (no icons, no green frame); Music shows an On (green) / Off (gray) tag and no longer asks "Are you sure?" (tap again to turn it back); orders to hand out get a yellow Waiting on you tag. Pictures: `docs/screens/staff-school-*.jpg`.
- Panels done (30 Nov): Your Classes & Bucket, Assign work, Bucket, Who gets what (and New opening time, School afternoon schedule), Edit class. Choices (days, boys, groups, what opens, who it is on for) are pills, picked = dark navy (they were lavender); ✕ is a circle; every other button is the one plain button, Save included (the dark "Save class" bar is gone); emojis go with `NOEMOJI`; sections get a thin gray frame; the yellow "nothing assigned" note is plain gray (it is not "waiting on you"). Lesson lists stay plain rows. Kept: "Remove this worksheet?" and "Remove this opening time?" (they delete for good; Moshe can say to drop them). Pictures: `docs/screens/staff-panel-*.jpg`.
- Home as a hub (30 Nov, Moshe approved the mock-up): above the old Home (which stays whole) an "At a glance" row (a card per tab with a live number and key tags; tap = open the tab), "My day" (his classes, times, what is assigned today, Assign work where nothing is), and Messages / To check / Wins this week / Coming up. Only adds: no button moved or removed (Moshe: nothing disappears until all staff pages are done). Code: `hubHTML` in `src/StaffHome.html`. Pictures: `docs/screens/staff-hub-home-*.jpg`. 
- Today as the live class screen (30 Nov, only adds): the class happening now on top (time, what is assigned, Assign work if nothing), a card per boy (status tag, what he is doing, Help him for a stuck boy), filters with counts (Everyone / Needs help / Working now / Done today / Not started) and a Cards / List switch (List = the old rows). Pictures: `docs/screens/staff-today-cards-*.jpg`.
- His page (30 Nov, Moshe approved the mock-up): a boy's card is now a full page below the top bar (round back arrow). Header (name, grade box, class box, status tag), one row of actions (Pick his next lesson, Set his level, Write a note, More: Send a shout-out, Parent report), Today (with See his day), His subjects (one row each: subject + level tags, goal now, progress, Play it; the round arrow opens the unit, its steps as key tags, the whole level and See on the map; the round ? holds the "what is a unit" words), This week, Notes, About him (every row of the old "More about him"). Nothing from the old card is gone. Code: `mapDraw` in `src/StaffHome.html`. Pictures: `docs/screens/staff-hispage-*.jpg`.
- Later, once every staff page is done (Moshe: nothing disappears before that): trim Today's top (the number boxes repeat the filter counts) and role-based pages (teacher / office / Head of School).
- Earlier: the list Moshe gave is done (Reports, School, the panels). Other staff drawers (Messages, Stuck, Families ...) keep their old look until asked. Try a look without changing the app: `STAFFKIT=file.js node tools/screens/staff.js OUT TAG teacher home,today`.
- Teach redone (1 Dec 2026, Moshe approved mock-up v1, "I like the search idea"): title "Teach"; Assign work, Library and Play any lesson as a boy on top; a search over every skill (and "Search every lesson in the Library"); "Your classes" pills (the page opens at his class's subject and grade, not Kindergarten); subject and grade are pills; one line for his boys in this grade; each skill row has Color key tags for his boys (green mastered, blue working, red needs help, gray not started) and an Assign button (opens Assign work for his class with that skill picked; nothing saves until he taps Save); a tapped skill also lists which of his boys are on it and "Assign to the N not done". The old tool list became three side boxes (Lessons, Maps, Departments): every tool kept. The Head still sees Built / Check only / Coming. Server: `sfFlow(token, subject, 1)` adds his classes and boys (`sfMine_`, read only). Also: Home's "N more on Today" is now a plain button. Pictures: `docs/screens/staff-teach-*.jpg`.
