# Prompt: stop lessons being called ready when they are not

For the session that owns the Tashbar Review Rooms (branch claude/focused-cerf-9arl4f: review-room/index.html, lessons/, build-kit/).
Head of School, 15 Dec 2026: "how do we stop these fails from happening".

WHY: on 15 Dec, 39 lessons said "PREVIEW READY". None had an outside reviewer's scores, and 26 failed build-kit/check-lesson.js. The label was typed by hand, nothing checked it, and old lessons were never rechecked when the 14 Dec rules came in. Do not start over: change the tools, then fix the labels.

1. ONLY THE CHECKS CAN SAY READY
- A lesson shows "PREVIEW READY" only when all three are true:
  a. check-lesson.js gives 0 FAIL on its current version;
  b. its gates were scored by a fresh reviewer (a session that did not write it) on that same version (gates.scoredVersion equals the lesson version), every gate 3 or more, no wrong answers;
  c. a person or session played it start to finish at 1366x768 and phone size, missing two answers on purpose, recorded in the lesson (playedVersion, playedBy, date).
- Otherwise the player and the room page show "DRAFT, not reviewed", whatever lessonStatus says. Work it out in the player and in merge-index.py; never trust a typed label.
- check-lesson.js gets a FAIL "status" when lessonStatus says ready and a, b or c is missing.

2. RECHECK EVERYTHING WHEN A RULE CHANGES
- Add build-kit/check-all.js: runs check-lesson.js on every lesson and writes build-kit/status.json (lesson, version, FAIL count, reviewed yes/no, played yes/no, shown status).
- Run it after every change to check-lesson.js or the rules, before every republish, and from a nightly scheduled task. A lesson that now fails drops back to draft by itself.
- The Home room shows one line per lesson from status.json, so anyone can see the real state.

3. TWO NEW CHECKS FOR EMPTY CLICKS
- Wrong choices about the story: WARN when a wrong choice has no content word found in the lesson's texts (it is about something the story never mentions); FAIL when both wrong choices in a question do.
- Proof that proves: the reviewer must answer, for every question, "Does the proof sentence alone show the answer is right?" Add gates.proofCheck: a list of every question with yes/no. Any "no" is a mustFix. check-lesson.js FAILs a reviewed lesson whose proofCheck is missing or has a "no".
- Keep audit-longest as a FAIL: the right answer may be the longest choice in at most a third of the questions.

4. EVERY ROOM IS SHARED FROM DAY ONE
- Share every Review Room page with the whole school (organization) when it is first published, and check all rooms now. A room nobody can open cannot be checked.

5. THEN FIX THE LABELS
- Run check-all.js. Every lesson that does not meet rule 1 shows "DRAFT, not reviewed". Republish all rooms.
- Rebuild the failing lessons to the master prompt (https://claude.ai/artifact/Tpkjy2bVMueEozx7zBwtCy, "Master prompt"), worst rooms first: Words and language, Point of view, then the Grade 2 lessons. Fix weak wrong choices in the lessons that pass too.

WHEN YOU FINISH: send the Head of School one plain line: how many lessons are really ready, how many are drafts, and what waits on whom.
