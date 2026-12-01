# Independent Study that sets itself, one board, and a lesson shelf (plan, HoS 2026-12-01)

**Asked, in his words:** "Setting independent study work is going to be amongst the most used options." And on Assign work: "It says who and what, but how do I find the lesson? There's nothing to look through. I have to know everything by heart. That's very hard." And: "How do you know what the kid automatically gets?"

**The one-line check for the finished thing:** a teacher who does nothing still has every boy on the right independent work; a teacher who wants to change it does it on one page, in one tap, without knowing any lesson name by heart.

There are three problems. Each has its own fix below. Build them in this order: 1, then 2, then 3. Each part is useful alone.

---

## 1. Independent Study sets itself ("autopilot")

**Today:** Independent Study (Mon-Thu 2:30-3:30) shows a boy his bucket list only if a teacher built one for him (`src/ClassesBucket.js`, bucket rows `kind:'bkt'`; staff drawer `src/StaffClasses.html` "Buckets"). A boy with no bucket gets no Independent Study screen. Building buckets boy by boy is the hard part.

**Fix:** every boy in Grades 2-8 has a bucket by default, without anyone building it. A teacher's own bucket for a boy always wins over the default.

**The default bucket (decided by the HoS, 2026-12-01: "the core subjects, then the add-ons. Kodesh should be separate."):**
| Must do first | If he finishes |
|---|---|
| Math at his level | Science at his level |
| Reading at his level | Social Studies at his level |
| Writing at his level | Typing / Computing at his level |
| One review lesson (see below) | |

- **Kodesh is not in the default bucket.** It "really needs an overhaul and should be treated separately from the rest" (HoS 2026-12-01). A teacher may still add a Kodesh line to a boy's own bucket by hand.
- **Electives and Trades (vocational) are not in the default bucket** either: they "need a real new focus and overhaul and direction in all its aspects" (HoS 2026-12-01). Hand-added lines still work.
- **On for every boy** in Grades 2-8 that the afternoon covers, from the start (HoS: "yes").

**How the app knows what he gets (it already works this way today):** a line like "Math at his level" opens his **next lesson** in that subject, found by the rule the boy's own map and the staff grid already use (`sgCell_` in `src/StaffGrid.js`, read through `kmMapFor_` in `src/KidMap.js` and `ycNowIds_` in `src/ClassesBucket.js`):
1. **His level in that subject.** That is the level a teacher set for him. If nobody set one, it is his grade's level (Math, Reading, Writing only). The level check is not part of this plan (HoS 2026-12-01: "I thought we were taking out the levels check for now").
2. **The lessons of that subject in teaching order** (the curriculum's own order), starting at his level.
3. **The first lesson in that order that is built and that he has not mastered.** Mastered = he passed the lesson's check questions (Show me).

So if Moshe is at Math Level 3 and has mastered the first four Level 3 lessons, "Math at his level" opens the fifth. Tomorrow, after he masters it, it opens the sixth. Nobody picks anything.

**Three upgrades to that rule, so autopilot is safe to trust:**
- **Review line.** The app's existing spaced review (MasteryReview.html: every mastered lesson comes back after 1, 3, 7, 14, 30 and 60 days) gives a "Quick review" line on days when old lessons are due. With nothing due, the line is left out. (Built in #1154.)
- **Stuck rule.** If he tried his lesson twice and did not pass, his row on the board (part 2) shows "stuck" with a "Move back?" button for the teacher. He stays on the lesson (the lesson itself already gives him help after two misses). A plain "step back to the lesson before" was dropped: that lesson is already mastered, so the line could never count as done.
- **Level suggestions.** When he masters the last lesson of his level, or passes three lessons in a row on the first try, his row shows "Ready to move up?". After two stuck days in a row it shows "Move back a level?". One tap accepts. The app never changes a level by itself.

**Where to build:** `ycBucketNow_` in `src/ClassesBucket.js` falls back to the default bucket when the boy has none (a school setting holds the default list, set by the Head of School). The review and stuck rules are new helpers next to `ycNowIds_`. The Independent Study screen (`src/ClassMode.html`) does not change.

---

## 2. One board for levels and Independent Study

**Today:** a boy's level is set in one place (Find a boy > his page > level, or Students > Set level), and his bucket in another (Give work > Independent Study buckets, which still opens the old drawer). The teacher must remember what each boy is doing.

**Fix: one page, "Independent Study"** (Teachers > Give work, replacing "Independent Study buckets"; it is the one door to both levels-for-study and buckets, per `docs/ONE-DOOR.md`). One row per boy of the teacher's class (or a group, or Find a boy):

| Boy | Math | Reading | Writing | Today's list | Yesterday |
|---|---|---|---|---|---|
| Moshe K. | Level 3 ▲▼ | Level 4 ▲▼ | Level 3 ▲▼ | Add two-digit numbers · Main idea · Write a closing · Review: place value | ✓ all done |
| Yaakov D. | Level 2 ▲▼ "Ready to move up?" | ... | ... | ... | stuck in Math |

- **▲▼ on a level** moves it one level; his list follows by itself. Undo shows for 10 seconds.
- **Tap a line of today's list** to swap it: "Pick a different lesson" opens the shelf (part 3); "Skip today"; "Always do this one first".
- **Tick several boys** (or a level group chip) and do any of these to all at once: set a level, add a lesson, turn a subject on or off, "same as last week".
- **"Ready to move up?" / "Move back?"** buttons sit on the row; one tap accepts.
- Plain words only: "Must do first" and "If he finishes" (not "core" and "add-ons"); "1:20 class" and "1:55 class" (not "Teacher Time 1 and 2").

**Where to build:** a new `page:study` in `src/StaffPortal.html` (the native portal, like `page:assign` from #1132), reading the same server calls the drawer uses (`ycBuckets`-family in `src/ClassesBucket.js`, levels through the existing place call `libApply 'place'` with its Undo). Update the rows in `docs/one-door/STAFF-FEATURES.md` for the bucket drawer and the old "Set level" places. Look at it as staff at 1366x768 and phone size.

---

## 3. A lesson shelf to look through (no typing a name)

**Today:** every place a teacher picks a lesson is a typed search: Assign work ("Find a lesson…"), Work for a day, Pin a lesson, and the bucket ("Type at least 2 letters"). With nothing typed, nothing shows. He must know the lesson's name, and the name alone does not say what it teaches.

**Fix: one shared "Pick a lesson" shelf,** used by every one of those places (the same component, one door):
1. **Next for these boys** at the top: the lesson each picked boy is up to now, by subject ("Math: 12 of your boys are on Add two-digit numbers"). Usually one tap is all a teacher needs.
2. **Subject buttons:** Math, Reading, Writing, Chumash, Science ... (big kit buttons).
3. **His grade's units in teaching order,** opened on the picked boys' level, like a table of contents. Each unit shows its lessons in order.
4. **Each lesson as one plain line:** its "I can ..." sentence (lessons built or changed under master prompt 5 have one; older lessons show their skill in plain words, the second half of the map's name, e.g. "Multiply multi-digit numbers") and the lesson's name, with a **See it** button that plays the lesson as a made-up boy in a side panel, and a mark for how many picked boys already mastered it.
5. The search box stays, at the top, for teachers who do know the name.

**Where to build:** one picker in `src/StaffPortal.html` that replaces the four typed pickers (`#tpAl`, `#tpLq`, `#tpCq`, `#tpBp`) and the bucket's lesson search. The units and their order come from the same lists the map uses (`plList_`, the strands in `src/KidMap.js`, `src/Units.js`); "I can" comes from each lesson's `today`.

---

## Decided by the Head of School (2026-12-01)
1. The default list is the table in part 1: Math, Reading, Writing and a review first; Science, Social Studies and Typing after. Kodesh, Electives and Trades stay out (each gets its own overhaul).
2. Autopilot is on for every boy the afternoon covers, from the start.
3. Build all three parts now.

## Done means
- A boy no teacher touched opens Independent Study on Monday and sees his right list.
- A teacher changes a level and the list in one tap on one page, for one boy or a group.
- Nobody types a lesson name to assign anything.
- Every old place for buckets and levels is listed in `docs/one-door/STAFF-FEATURES.md` with its new home.
