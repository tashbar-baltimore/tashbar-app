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

**Before any option goes live:** the full `node tests/run.js` passes on the exact commit (GitHub's test), the art check is green (cc-keepsakes.webp is with its owner), and Meir's yes names the option and the commit.

## The 3 test accounts
- Made-up first names and last initials only (for example Testa A., Testb B., Testc C.), Grades 1, 3 and 5; the 4-digit codes live with the staff member who runs the test, never in the repository or the chat.
- No real boy is ever named in `V2B_TEST_BOYS`. No recordings.

## What the Chromebook test checks (CANDIDATE.md has the step-by-step plan)
Sign-in; the desk (one tile per subject: Math, Word Study, Grammar, Reading); one lesson per subject played to Done; leave a game early (not Done); fail a check once (Try again); Give Work: a Test only lesson to a test boy (first on his desk) and to a normal boy (refused); staff list Given → Started → Done; reload (asks for the code; state kept); no money shown; load time on school Wi-Fi.
