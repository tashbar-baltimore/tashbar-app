# Fresh review task (STOP-THE-FAILS rule 1b, 15 Dec 2026)

You are a FRESH reviewer: you did not write these lessons. You judge; you never edit a lesson's scenes.
Rules to judge by: the master prompt (`git -C /home/user/tashbar-app show origin/main:docs/review-room/MASTER-PROMPT.md`).
The bar (HoS): "Does it teach them properly? ... or is it clicks and emptiness?" If a boy who did not read the
text can still get a question right, it does not count.

For each lesson (/home/user/review-room/lessons/T-xxxx.json), read the scenes, every question, its choices,
proof, hints and twin, and the next-day case. Then write ONLY the lesson's "gates" object (python, json.dump
indent=1, ensure_ascii=False), replacing what is there:
- g1_skill ... g12_independentProof: integer 1-5 each (keep these exact key names):
  g1 one clear "I can" skill, built on the grade before · g2 learning, not instructions to click · g3 he understands
  right away what to do · g4 clear, short, grade-right words · g5 nothing confusing or contradictory · g6 the flow
  (review, hook, tip, watch me, practice, build it, last case, tomorrow) · g7 real teaching: hints teach the move,
  wrong choices are tempting real mistakes, not silly · g8 fair, true content (every fact in a choice or
  feedback line is in the text; modest frum life; kosher; no Divine Name) · g9 pictures set the scene, never give
  the answer early, alt true · g10 interesting to a boy · g11 connects to the step before and after · g12 the last
  case and tomorrow prove he can do it alone.
- scoredBy: "fresh reviewer (did not write it)", scoredVersion: the lesson's meta.version (number), date: "2026-12-15".
- wrongAnswers: list every question whose marked answer or proof is wrong or not the only right one (empty list if none).
- proofCheck: a list with one entry for EVERY question that has choices (practice, twins, case, check, next day):
  {"q": <the question text exactly>, "ok": "yes" or "no", "note": <short, only if no>}.
  Ask: "Does the proof sentence alone show the answer is right?" Read ONLY the proof sentence(s) in "proof".
- mustFix: ONLY real blockers (the checker treats any open mustFix as "not reviewed"): every problem that must be fixed before a boy sees it (wrong answer, a "no" proof check, a silly or
  text-free wrong choice, a fact not in the text, a picture that gives the answer away, a confusing line).
  Each item names the scene index and the exact change you suggest.
- shouldFix: smaller things (wording polish, a nicer picture, an extra question that would help). A second review of a fixed version uses the same bar as the first: do not move the goalposts with new taste items as mustFix. notes: two lines at most.
- Keep "fixedAfterScoring" as it is.
Then run `node /home/user/review-room/build-kit/check-lesson.js lessons/T-xxxx.json` and include its FAIL lines.
Do not touch anything except the "gates" object. Do not commit, publish, or mark anything approved or ready.
Report per lesson: the 12 scores, wrongAnswers, the number of "no" proof checks, and the mustFix list.
