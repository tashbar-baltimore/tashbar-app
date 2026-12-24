# Proposed test batch for the 2.0 Chromebook candidate (for Meir to choose the exact scope; nothing is deployed)

Candidate: branch `claude/v2-core-candidate` (newest commit in CANDIDATE.md and on MONDAY). Today live: site main 9e440a783, server af15fc1ec, 51 approved lessons.

## What the candidate would change, for everyone and for test accounts only

| Part | For every boy and staff member (even with no test account named) | Only for the test accounts named in `V2B_TEST_BOYS` |
|---|---|---|
| Server: `src/V2Give.js` (new), `src/ApiRoute.js` (one route line) | Staff get Give Work for 2.0 lessons (the 51 approved), with Given, Started and Done | They can also be given the "Test only" lessons |
| Server: `src/V2Boys.js`, `src/V2Ladder.js` | Same lessons as today (the 51); finishing a lesson moves him up only when it is saved | The 703 ready lessons on their day, and opening and finishing them |
| Site: lesson player (honest finish) | A lesson is Done only after its check, its game and the save | Same |
| Site: desk | Word Study and Grammar get their own tiles; the Bank says "Money is not on yet." | Same |
| Site: lessons and games | The newest board versions of the 51 and of every game; same first-load size (4.3 MB) | The 703 ready lesson pages are reachable through their day |
| Money | Still off (`NO_MONEY`); nothing is paid | Same |

## Options (Meir picks one, by its letter)

- **A (smallest, recommended to start): server only, the scope still empty.** Deploy the server part with `V2B_TEST_BOYS` empty. Effect: staff get Give Work for the 51; nobody gets a new lesson. It proves the server on the live system. Rollback: revert the server commit.
- **B: A + the 3 test accounts.** After A, staff sign up 3 made-up boys on the 3 test Chromebooks, and COORD sets `V2B_TEST_BOYS` to those 3 ids. Effect: the server gives only those 3 accounts the 703 ready lessons. But today's live page shows only lessons on LESSONS.json, so on their desk a subject whose next lesson is a ready one says "Your lesson is on its way." until C. Rollback: empty the setting (no deploy).
- **C: B + the candidate site.** Deploy the candidate's site to the 2.0 site. Effect for everyone: the honest-finish lesson player, the desk tiles, the plain Bank line, and the newest lessons and games. Effect for the 3 accounts: the full 754 lessons. Rollback: the previous Hosting version (one click in the release list) plus emptying the setting.
- **C-preview (no change for anyone else): the candidate site on a private preview channel instead of the live 2.0 site,** used only from the 3 test Chromebooks, against the server from B. The preview link expires in 7 days.

**Before any option goes live:** the full `node tests/run.js` passes on the exact commit (GitHub's test), the art check is green (it is: 0 fails on b5655e290, cc-keepsakes.webp repacked 768×768 by its owner, 5d93be8a5), and Meir's yes names the option and the commit.

## The 3 test accounts
- Made-up first names and last initials only (for example Testa A., Testb B., Testc C.), Grades 1, 3 and 5; the 4-digit codes live with the staff member who runs the test, never in the repository or the chat.
- No real boy is ever named in `V2B_TEST_BOYS`. No recordings.

## What the Chromebook test checks (CANDIDATE.md has the step-by-step plan)
Sign-in; the desk (one tile per subject: Math, Word Study, Grammar, Reading); one lesson per subject played to Done; leave a game early (not Done); fail a check once (Try again); Give Work: a Test only lesson to a test boy (first on his desk) and to a normal boy (refused); staff list Given → Started → Done; reload (asks for the code; state kept); no money shown; load time on school Wi-Fi.

## Exact C-preview scope (prepared; nothing is deployed and no account is made until Meir names this option and the commit)
- **Site:** the candidate's built site (this commit) on a private preview channel of the 2.0 site. It expires after 7 days, it is not the live 2.0 address, and no link to it is posted anywhere a boy can see. The live 2.0 site stays at main 9e440a783.
- **Server:** the preview pages call the same live server, so C-preview needs A first (the server part, `V2B_TEST_BOYS` empty), then B (the 3 ids named). Without the named ids, the preview shows a test account exactly what a live boy gets (the 51).
- **Accounts:** 3 made-up boys signed up by the staff member who runs the test, on the 3 school test Chromebooks only. Codes stay with that staff member. No real boy is named, no recordings are made.
- **What each one gets on day one** (the teacher sets each subject to the first rung of his grade; worked out from this commit's `src/V2Ladder.js`):

| Account | Math | Word Study | Grammar | Reading |
|---|---|---|---|---|
| Made-up Grade 1 | g1-math-add1, Add with counters (test only) · Sky Bridges | g1-words-ws1, Short a (test only) · Snowline | none in Grade 1 (desk says "No lesson is ready at your level yet.") | reading-r1-1, Who and what (test only) · Word Tower |
| Made-up Grade 3 | g3-math-times1, Times 0, 1, 2, 5 and 10 (approved, live now) | g3-words-ws1, Short vowels in words with blends (test only) · Snowline | grammar-g3-1, Sentences and fragments (approved) · Switch Yard | reading-r3-1, Find the detail (approved) · Word Tower |
| Made-up Grade 5 | g5-math-pv6a, Numbers to the billions (test only) · Builders' Yard | g5-words-ws1, Short vowels (test only) · Snowline | grammar-g5-1, Sentences and fragments (test only) · Switch Yard | reading-r5-2, The halacha clue (test only) · Word Tower |

So the Grade 3 account checks that live lessons still work through the new player, and the Grade 1 and 5 accounts check the test-only lessons.
- **Rollback:** empty `V2B_TEST_BOYS` (no deploy); delete the preview channel; revert the server commit if A is undone.

## C or C-preview
| | C (candidate on the live 2.0 site) | C-preview (private channel) |
|---|---|---|
| Who sees the new player, desk tiles and Bank line | every 2.0 boy | only whoever opens the preview link (the 3 Chromebooks) |
| Who gets the 703 test-only lessons | the 3 named accounts | the 3 named accounts |
| Risk to the 51 live lessons | they now run in the new player for everyone | none (the live site is unchanged) |
| Rollback | the previous Hosting version, one step | delete the channel |
| What it proves | the real live load, cache and update path | the full flow, but not the live address's update path |

**COORD recommends C-preview first** (no change for any real boy), then C after Meir looks at the Chromebook results.
