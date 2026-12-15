# Grade 2 Math in 2.0: self-audit against the standard (2026-12-14)

The builder audited this, so it is not the independent review. The standard is `docs/v2-gallery/STANDARD.md`; the look is set by `docs/LESSON-STAGE.md`. Fresh independent reviews are in `docs/v2-gallery/reviews/g2-unit*.json`.

## What every lesson now meets (all 22)
- **Skill:** an "I can" line at the top, which the Done screen proves.
- **Hook:** one story from the first screen to the last.
- **Review:** 2 items.
- **Teach:** 3 screens, one line at a time.
- **Together:** 4 items with a "Who's right?". Hints shrink: open on the first, behind a Hint button on the 2nd and 3rd, none on the 4th.
- **Practice:** 12 items in 3 levels, with a fresh item after a miss.
- **Big moment:** redone after a miss.
- **What went wrong?**
- **Mixed review:** 4 items that include today's skill.
- **Check:** 6 items with no hints, passed at 5. A fail gives a new set, and no question repeats back to back.
- **Done:** stars and what he made, plus one thing to do at home.
- **The stage:** grower, money jar (preview), streak, sounds, and the guide's picture beside every instruction.

## Where it still falls short (honest)
| Row | Gap | Fix | Waits on |
|---|---|---|---|
| pictures, appeal | A story picture appears only on the hook, the big moment and Done, plus the guide. Mid-lesson screens are a code-drawn model in a white card, and practice can look like a worksheet with a keypad. The HoS: "very plain". | Build each screen from the world kit: Zaidy's poses, the bakery, the store, cut-outs of the rugelach trays, coins and ribbons. | Art order G2M-1..21 (`docs/art-orders/G2-MATH-KIT.md`) not yet sent; or the picture service the HoS offered |
| look (Khan Academy Kids) | About a third of practice answers are typed on a keypad or picked from words (odd/even, fraction names, "What went wrong?"). | Answer by acting on the scene: drag the coin into the hand, tap the slice, move the clock hand. Comes with the kit art. | Kit art for the scenes; the interaction can start now |
| big | A wrong move shows a "why" line, not its real result (an unfair cut does not show one boy with the big piece). | Show the result in the scene, then retry. | Kit cut-outs |
| coins, clock | Coins and the clock are drawn in code. Real coin pictures teach better. | Real coin photos (public domain, US Mint) or kit art. | Picture service |
| minutes | A strong boy finishes in about 12-15 minutes; the standard is 15-20. | Decided 2026-12-14: not added; the games (blended in soon) give the repetition. | Nothing |

## Self-scores (1-5)
| Lesson | Teaching rows | Appeal | Main gap |
|---|---|---|---|
| pv1-pv4 place value | 4 | 3 | rugelach trays drawn in code; wait on kit |
| add1-add4, sub1-sub2 | 4 | 3 | keypad answers in practice |
| word1-word2 | 4 | 3 | text-heavy by nature (stories); needs a picture per story |
| money1-money2 | 4 | 3 | coins drawn in code |
| time1 | 4 | 3.5 | real clock scenes help; hands drawn in code |
| len1-len2 | 4 | 3 | ribbon and ruler fine; scene only at hook |
| frac1 | 4 | 3 | cake drawn as plain shapes |
| geo1 | 4 | 3.5 | dot-grid build is lively |
| data1 | 4 | 3 | graphs clean; scene only at hook |
| num1-num2 | 4 | 3 | counters plain; socks and shtenders only at hook |

**Bottom line:** the teaching meets the standard. The look is at the edge (appeal 3). Moving it to 4-5 needs real pictures in the middle of the screens. That is the next job, once the kit or the picture service is available.

## Audit against `docs/LESSON-STAGE.md` and STANDARD.md (2026-12-15)
How: all 22 lessons played to Done at 1366x768 by a script that logged every screen (words, pictures, hint button, right/wrong shown, money), plus the test at 390 with misses. Counts come from that run, not guesses.

| Rule | Result |
|---|---|
| Order: skill, hook, review, teach (3), together (4, one "Who's right?"), practice 12 in 3 levels, big moment, "What went wrong?", mixed review 4, check 6 (pass 5, new set on a fail), Done | PASS, all 22 |
| A miss explains why, then a fresh item | PASS (test plays misses at 390) |
| Big moment: a wrong move shows its real result | PASS (`PV.resultOf`) |
| Done: something he made + one thing to do at home | PASS, all 22 |
| No screen only words (outside the check) | PASS: 0 of about 750 screens without a picture or a model |
| One instruction of 8 words or fewer | PASS (test) |
| Check: no hints, no right/wrong while he answers, no photo | PASS: 0 hint buttons, 0 feedback lines in the check |
| Money only for a first-try right answer, none in the check | PASS (test counts every pay) |
| Answers by acting on the picture | MOSTLY: ruler drag, tap rows, tap the gap, tap inches, clocks, coins, mats. Still typed: warm-ups, cm "how much longer", word problems |
| Lesson 15-20 minutes | DECIDED 2026-12-14: no; the games give the repetition |
| **Look: Khan Academy Kids, a big drawn scene he acts on** | **FAILS.** The middle of the screen is a small photo beside plain models, not a storybook scene. Waits on the world kit art (`docs/art-orders/G2-MATH-KIT.md`, G2M-1..30, still "to order") |
| **No picture drawn in code** | **FAILS in part.** Plain helpers are fine (graphs, tallies, number lines, mats, shapes to count). Objects still drawn in code: clock face, ruler and ribbons, fraction cakes and trays, round counters, base-ten blocks. Kit rows G2M-22..30 order them; the code keeps only moving them and the numbers |
| Independent review after today's changes | NOT DONE: the reviews in `docs/v2-gallery/reviews/g2-*.json` are from before the photos and acting screens |
| 2.0 approver, HoS look | WAITING |

Label until the kit art is in: "stage test; these lessons do not yet meet every look rule".
