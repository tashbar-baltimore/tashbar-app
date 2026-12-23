# LOOK-WS67 handoff (session_01DTZeSAPqb1TExNZCfAHQRR)
| Field | Value |
|---|---|
| Seat / session | LOOK-WS67 / session_01DTZeSAPqb1TExNZCfAHQRR (took over 02:08 UTC 12-23, two-hour rule) |
| Branch | `claude/pensive-maxwell-6blxhb`, merged into `claude/v2-all` |
| Base | 86324b809 |
| Ask | Person look (1366, 390) + teaching gate + `look.js add` for g6-words ws1-16, g7-words ws1-9 |
| Files I touch | v2/app/g6-words/ws9-11,14.js, v2/app/g7-words/ws8.js (lines only); not ws-unit.js (shared) |

Done so far: teaching-gate read of all 25 (Watch me, Together, Who's right, Why wrong, proofread). Fixed:
- g6 ws10: com before b and m, con for other letters, were used in the sort and practice but never taught: two Watch me notes added.
- g6 ws11: vary -> various (y to i) asked in "Why is it wrong?" but never taught: note added.
- g6 ws14: able -> abil (ability) asked in Who's right but never taught: note added.
- g6 ws9: super's meaning (above) added; Who's right hint no longer spells the answer (hint-answer.js).
- g7 ws8: Together hint no longer names the word (hint-answer.js).
Next: robot play at 1366 and 390 (G2SHOTS contact sheets), look at them, replay changed 5, `look.js add`, results `docs/v2-gallery/reviews/look-ws67-1.json`.
Run: `G2ONLY=g6-words/ws1,... G2SHOTS=dir node run.js v2/tests/g2-math-pv.js` (runner passes a playwright browser).

**DONE 2026-12-23 ~02:25 UTC.** 25/25 pass; looks at 886c02da7; audit + play records for the 5 changed; review `docs/v2-gallery/reviews/look-ws67-1.json`. Claim released. Open for others: the board preview serves files from before the 5 fixes until COORD refreshes it.

# LOOK-GR6 (same session, claimed 02:27 UTC 12-23)
40 Grade 6 grammar lessons g6-1..g6-40 (REV-GR6 passed and fixed them; it cannot record). Teaching-gate read of all 40 done; fixed:
- g6-15: who's and they're used in Together/practice, Watch me showed only it's/you're: the contraction card's end line now names both.
- g6-19: "a uniform" (a before a you sound) asked in Together and practice, Watch me modeled only "an hour": a third step models it.
Next: robot run of all 40 (both sizes) in progress; replay g6-15 and g6-19; audit + play records; look.js add; `docs/v2-gallery/reviews/look-gr6-1.json`.
