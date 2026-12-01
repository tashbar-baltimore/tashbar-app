# One Today page (D7 item 1, HoS 2026-12-01)

Asked, in his words: "merge 'Home' and 'Today' (they show the same boys and the same counts) into one Today with three big buttons: Start a class lesson, Assign work, My classes. Each place appears once in the whole staff app."

Before: the staff app (src/StaffHome.html) had a Home tab (greeting, search, three big buttons, "At a glance" cards, My day, Messages/To check/Wins/Coming up, "Needs me today") and a Today tab (Start a class lesson, Your Classes & Bucket, Messages and Tashbar Points buttons, the numbers, a card per boy, "More for today"). Home's "Today" card and Today's numbers counted the same boys.

Plan:
1. Remove the Home tab. The staff app opens on Today; the top bar is Today, Students, Teach, Reports, School (each once).
2. Today, top to bottom: greeting, date and the "Show: my class" choice, Find a student, three big kit buttons (Start a class lesson; Assign work = Your Classes & Bucket; My classes = the class lists), Needs me today (3, then "Show N more"), the class right now, the numbers, a card per boy, My day, To check / Wins this week / Coming up, More for today.
3. Drop what showed twice: the "At a glance" cards (each only opened a top-bar tab; the Today card repeated Today's numbers), the small Start / Your Classes buttons at the top of Today, the "boys not worked today" row (Today's "Not started" number and filter show them), and the Messages, picked-lessons, problem-reports and bechina rows of the side panel (they are rows of Needs me today).
4. Keep every tool reachable: Messages and Tashbar Points move into "More for today"; This week stays under Coming up.
5. Buttons stay the kit's (skx-btn, the existing big-button look). No T$ anywhere. Only src/StaffHome.html, tools/screens/staff.js and the staff look test change.

One name, one place: a teacher assigns work in Your Classes & Bucket (per class: Assign work, pick the lessons and the whole class or chosen boys, Save). Every "Assign work" button opens it: Today's big button, Teach's top button, My day and "the class now" rows; Teach's per-skill "Assign" opens the same form with the skill picked. The Library keeps its own name ("Library" on Teach, "Library & Assign" in its side box) and is no longer on Today. "My classes" opens the class lists (StaffMore's My classes).
