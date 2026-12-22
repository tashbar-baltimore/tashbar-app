# G5-SS.CIV: Grade 5 civics (SS.CIV.L06.01-.02), Round 2 unit plan

**What the HoS asked for, in his words:** every lesson moves to the new shape (THINK, LEARN, TRY IT, SHOW ME, DONE); 4.4: "no click, click, click ... the highest quality".
**The one-line check for this unit:** a Grade 5 boy WORKS the three branches (who makes, carries out and explains a law, and how each checks the others) and the Bill of Rights (four First Amendment freedoms, Washington's 1790 letter to Newport, 1791), and explains why freedom of religion matters to us.

## Read this first
- Two lessons, both UPGRADES. The Round 1 versions live in `src/CoreDataS7.html` (lines 77-140). The Round 2 versions are ONLY in `src/U_G5_SS_CIV.html`; CoreDataS7.html is not touched.
- Skill lines (`src/CgIntent.html` 327-328): .01 "The Constitution (1787) and its three branches: who makes, carries out and judges the laws." .02 "The Bill of Rights (1791), with freedom of religion as the right that lets us live as Jews here."
- Book: `texts/S/S.NATN5.02` ("A Plan for a New Nation", parts 1-2). Names from the book: Avrumi Katz, Mr. Halpern (.01); Zeidy Benaim and Yehuda (Round 1 .02).
- Kit (all DONE): storymap, combine, edit, sequence, organizer (compare), findall, label (letter), sort, write, timeline.
- Gate set `SS.CIV.L06` (these two). The boy's order (unit, `src/CoreDataS11.html` 71): HIST.01, HIST.02, JHIST.01, CIV.01, CIV.02, JHIST.02, HIST.03.

## The check questions (Show me)
Three fixed tap questions per lesson (live text read in the app). The old "How to do it" lines pointed at screens that are gone ("Read the first explanation") or gave the answer ("Carries out laws.", "Worship.", "The first President."). New steps live in the unit file with `KEEP` (packs load after it), method only:

| Lesson | Question (right answer first) | Taught by |
|---|---|---|
| .01 | How many branches? **Three** / two / five | Learn 1 tiles, learn 2, the whole lesson |
| .01 | The President leads which branch? **Executive** / legislative / judicial | Learn 1 tiles (Executive: the President), learn 2 storymap (Executive box) |
| .01 | What is the Constitution? **The plan for America's government** / a ship / a famous song | Learn 1 text |
| .02 | Bill of Rights year? **1791** / 1776 / 1492 | Learn 1 text, Try 4 timeline (1776 vs 1791) |
| .02 | Which freedom does the First Amendment protect? **Religion** / owning a ship / a free house | Learn 2 findall (the two wrong options are its decoys) |
| .02 | Who wrote "to bigotry no sanction ..."? **George Washington** / Thomas Jefferson / Haym Salomon | Try 1 label (the letter, signed Washington), Try 3 write |

## The plan

| | **SS.CIV.L06.01 Who Holds the Power?** | **SS.CIV.L06.02 A Letter to Newport** |
|---|---|---|
| Style | `case` | `story` |
| Hook | `predict`, real picture: the Constitution (`constitution-we-the-people`) | `mystery`, real picture: Touro Synagogue (`touro-synagogue-newport`) |
| Learn | 1 tiles (three branches) · 2 storymap: Mr. Halpern's class acts the branches · 3 combine: veto, but Congress votes again | 1 tiles (amendment, Bill of Rights) · 2 findall: the four freedoms · 3 combine: chased away elsewhere, but guarded here |
| Try it | 1 edit: fix Shimmy's poster (big moment, mistake; why) · 2 sequence: one law's trip, Capitol, White House, Supreme Court (real pictures; why) · 3 organizer compare: each branch's check, jobs row shown (why) | 1 label: Washington's letter (big moment; why) · 2 sort, mis: allowed or breaks the First Amendment (why) · 3 write: Zeidy's answer for Moishy · 4 timeline: 1776, 1787, 1790, 1791 (why) |
| Real making | storymap, combine, organizer | combine, label, timeline |
| Slot screens | storymap, organizer (2) | findall, sort (2) |

## Batch 1 as built
Both lessons, one pull request. Quality gate passes; untaught check answers unchanged by this unit (none in SS.CIV); played to mastered at 1366x768 and 390x844 with 0 page errors.
