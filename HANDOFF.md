# HANDOFF: help boxes in packs/HowToDo2.html (fixer work, master prompt 4.7 D6)
Lock: claude/claim-help-HowToDo2. Session: https://claude.ai/code/session_01XZmJ1d4TVdUMrmG3JYRoos

## Done
- Listed every LIVE check question (buildMission(id) phase 'check', all lessons) and the box it gets. 291 live boxes still start with "Think It Through!" / "Memory Hook!".
- This branch: the 55 of them that live in packs/HowToDo2.html for core subjects (science, social studies, writing, reading), in units with NO src/U_ file (units with a unit file get their fixes in that file, CLAUDE.md 2b). Each is now 2-3 steps for that question + a "Like this:" example on different things; none gives the answer (checked with AnswerGuard's own rule); no line over 12 words. TL_PACKS line updated.
- Seen in the app at 1366x768 and 390x844: all 55 show the new text, 0 page errors.

## Next
- Fresh reviewer pass (running), fix its MUST points, then open the pull request.
- Then: ELEC.NUC (55 live) and COMP.* boxes in HowToDo2; the src/-held Kodesh boxes (LK.PAR 49, LK.KRI 19, LK.YT 19, LK.MID 15 ...); HowToDo.html science (SCI.BODY/SKY/PLANT ~20).

## Problems
- Several check questions themselves have joke choices ("a birthday party", "turn blue", "dark sunglasses"): not fixed here (A4d says no joke choices in science; a separate check-question fix).
