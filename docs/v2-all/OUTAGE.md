# When 2.0 or the school server is down (outage plan, CONTINUE-PROMPT section 5)

Written 2026-12-21 from the code on `claude/v2-all` (`v2/app/stage/server.js`, `v2/build.js`). Nothing here needs a new service or any cost.

## What happens today (from the code)
2.0 has two parts that can fail apart from each other:
- **The site** (https://tashbar-learning-v2.web.app, Firebase Hosting): the lesson and game pages themselves.
- **The school server** (function `api`, the same one 1.0 uses): sign-in and money.

| What is down | What the student sees | What is lost |
|---|---|---|
| The site | Nothing loads. | Nothing new: no work could start. |
| The school server, **before** the lesson starts | The lesson plays normally, but the money jar stays a PREVIEW (`TLS.lesson` gets no sitting). | That lesson's money and its record: the server never hears of it. |
| The school server, **during** a lesson | The lesson keeps playing. Answers wait in the page (at most 80) and are sent again, waiting 2 s, 4 s ... up to 60 s between tries. | Answers still waiting when the tab is closed or the Chromebook sleeps for good: they are kept only in the page, **not on the device**. |
| The school server, during a **game** | The game plays. Its round is saved once at the end; if that save fails, nothing is paid. | That round's money. |
| Sign-in only | The student cannot sign in, so every lesson is a PREVIEW. | Money and records for the time it is down. |

Nothing is saved on the Chromebook between visits today (only the sign-in, in this tab's `sessionStorage`).

## What students and teachers do
1. **The site will not open:** the class does paper work from the teacher's folder for that subject (the week's worksheet). The teacher writes one line in the office log: time, what was down.
2. **The site opens but money shows PREVIEW, or sign-in fails:** students may keep learning (the lesson teaches the same), but **that work is not recorded and does not pay**. The teacher writes on the class list who did which lesson, so it can be given again or credited by hand by the office later.
3. **It breaks in the middle of a lesson:** keep the tab open and finish the lesson. Do not close the lid until the jar stops changing (the waiting answers are sent when the server is back).
4. Report it once to the office (not each student). The office tells the builders' channel.

## What can be built with no new service (not built yet)
- **Keep waiting answers on the device:** write the answer queue (`L.q`) to `localStorage` under the sitting id, and send it on the next visit. Needs the server to accept answers for a sitting that is a little late (today a closed sitting refuses them and the jar takes the money back). Owner: the seat that holds the server lesson code (`src/V2Lessons.js`).
- **Tell the student plainly:** when the server is unreachable, show one calm line ("Not saving right now. Keep going.") instead of a silent PREVIEW jar. Shared stage change (`stage.js` + `server.js`), with a test that blocks the API URL.
- **Teacher's page:** a line on Headquarters that shows "server reachable" and the time of the last answer received.

HOS QUESTION: When the server is down, should students keep doing 2.0 lessons that will not be recorded or paid, or switch to paper?
