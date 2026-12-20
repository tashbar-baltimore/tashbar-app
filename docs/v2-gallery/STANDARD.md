# What a Full Lesson Has (approved by the HoS 2026-12-14)

> **THE 2.0 RULES ARE ONE PAGE: `docs/v2-all/RULES.md` (HoS 2026-12-16).** It says what must be true (NEVER BEND and AIM FOR); where this document differs for 2.0, RULES.md wins.

Doc: https://claude.ai/artifact/3kMpEJgaExtjx2WcCRB6XU. Every 2.0 piece is scored against this; each piece's gallery page shows a review box.

A full lesson keeps a boy learning 15-20 minutes and sends him away able to do something he could not do before. (Round 2 design and master prompt 5.3 still set order and variety; this sets how much is enough.)

| Row key | Part | Must have | Check |
|---|---|---|---|
| skill | The skill | One "I can ..." skill a person really uses | Stated at the top; last screen proves it |
| hook | Hook | Real situation he cares about, with a person, that the lesson solves | Same story first screen to last |
| review | Review | Quick pull from an earlier lesson | 1 screen, 2-3 items |
| teach | Teach (I do) | Idea on a real model, then 2 worked examples with why | 3+ teaching screens before he answers alone |
| together | Together (we do) | He does it with fading hints | 4+ items, hints shrink |
| practice | Practice (you do) | Easy to hard, more than one form | 8+ items (K), 12+ (Gr 1-5), 15+ (Gr 6-8), in 3+ levels, no two the same |
| big | Big moment | One hands-on build or simulation where a wrong move shows its real result | 2+ minutes, 5+ steps |
| mistakes | Mistakes | Each wrong answer says why, then a fresh item | Never only "try again" |
| mixed | Mixed review | Today's skill mixed with 1-2 earlier ones | 4+ items near the end |
| check | Check (alone) | No hints; passing means he has it | 6+ items, pass 5 of 6; a miss gives a new set |
| walkaway | Walk away with | Something he made or can now do | A product on screen + one thing to do at home |
| pictures | Pictures | Real pictures that teach, every screen | No screen only words |
| words | Words | Plain, literal, clear: every line says exactly what to do, in the simplest words of the grade (HoS 2026-12-20) | Read as the youngest boy in the grade: one line where he would not know exactly what to do, or a grown-up name for a method, scores 1 |
| feel | Feel (IRONCLAD, HoS 2026-12-20) | At least Khan Academy level: big drawn screens he acts on in a way that teaches the skill, almost no words, never repetitive, never a tapping game | Judged from the screenshots: a worksheet with a picture beside it, the same screen over and over, or taps that skip the thinking score 1; under 4 is a fail |
| pair | Lesson and game (HoS 2026-12-20) | The reviewer plays the lesson, then its game level: same skill and numbers, the game climbs, a wrong answer shows why | Under 4 is a fail; `docs/TEACH-PRACTICE-DEEPEN.md` |

Games (K-1 and the games sprint): 3+ levels, 15+ rounds in all, rounds that change, a teaching moment before level 1, a reason to play again. For a game piece, score rows skill, teach, practice (= rounds/levels), mistakes, check (= a mastery round), pictures, words, plus "replay" (reason to play again); mark the rest "n/a".

Empty test: finishable in under 8 minutes, or more than half the screens are one tap → not full.

## Where these ingredients come from (not invented here)
Each part of the standard comes from well-known teaching research:
- **Rosenshine, "Principles of Instruction" (2012):** 10 steps that the best teachers were seen to use.
  - Start with a short review.
  - Teach in small steps.
  - Show a worked model.
  - Guided practice, with lots of questions.
  - Check that every student understands.
  - Aim for a high success rate.
  - Give scaffolds, then remove them.
  - Independent practice.
  - Weekly and monthly review.
- **Explicit instruction (Archer and Hughes, 2011) and gradual release (Pearson and Gallagher, 1983):** I do, we do, you do.
- **Retrieval, spaced and mixed practice (Dunlosky et al. 2013; "Make It Stick", 2014):** mixed review, and the next-day warm-up.
- **Worked examples and cognitive load (Sweller):** short text, one step at a time, and a picture model.
- **Mastery learning (Bloom) and formative assessment (Wiliam):** a check with a pass mark, feedback on every miss, and a second set.

| Standard row | Source |
|---|---|
| review | Rosenshine 1 (daily review) |
| teach | Rosenshine 2, 4 (small steps, models); Sweller (worked examples) |
| together | Rosenshine 3, 5, 6 (guided practice, many questions); gradual release |
| practice | Rosenshine 7, 9 (high success, independent practice); feedback (Hattie) |
| mixed, replay | Retrieval and spaced practice; Rosenshine 10 (weekly and monthly review) |
| check | Rosenshine 6 (check for understanding); mastery learning |
| mistakes | Error-based learning; misconceptions are taught on purpose |
| words, pictures | Cognitive load; dual coding (Paivio, Mayer) |

## Review box (one JSON per piece in `reviews/<piece id>.json`)
```
{"id":"pr258","reviewer":"independent (did not build it)","date":"2026-12-14",
 "kind":"lesson|game|unit of games|plan|tool",
 "scores":{"skill":4,"hook":3,...},   // 1-5 or "n/a"
 "overall":3,
 "minutes":"about 6",                 // honest estimate of a boy's time
 "missing":["practice: 5 rounds, needs 15", ...],
 "change":["...", ...],
 "upgrade":["...", ...],              // 1-2 items that would make boys love it
 "fit":{"verdict":"Teach it","why":"..."}, "appeal":{"score":3,"why":"..."},
 "ready":"Ready for final review" | "Needs work"}
```
Two more judgments the HoS added (2026-12-14), in every review:
- "fit": {"verdict": "Teach it" | "Game it" | "Both", "why": "..."} — does this skill need real teaching (a new idea, a method, a reason, something he can't discover by playing), or can it be built up and made fast by a game (practice of something already taught)? Then: does the piece's form match? (A new skill taught only through a game, or a drill skill wrapped in a long wordy lesson, is a mismatch: put it in "change".)
- "appeal": {"score": 1-5, "why": "..."} — is it interesting? Would a boy want to look at it: real, inviting pictures and a page that pulls him in, or a lot of words and boringness? Judge from the screens (gallery pictures) as well as the code. Under 3 → "Needs work".

Any row below 3 → "Needs work". Counts must come from the code/data, not guesses.
