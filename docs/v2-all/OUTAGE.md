# When the site or the school server is down (2.0 outage plan)

Asked (CONTINUE-PROMPT section 5): "write the plan (what students and teachers do when the site or school server is down; what is saved on the device). Build only what needs no new service or cost."

Seat OUTAGE, lock `claude/claim-v2-outage`, started 2026-12-21. Handoff: `pieces/OUTAGE-HANDOFF.md`. Merged 2026-12-21 with the plan the LEDGER seat wrote the same hour (commit 6e26c2aef): its "what happens today" table described the code before the fix below; its teacher steps, teacher's page and question are kept here.

## 1. The two things that can be down
| What is down | What a student sees today | What is built |
|---|---|---|
| **The school server** (the `api` function: sign-in, saving, money) | Sign-in: "Can’t reach the school. Check the Wi-Fi and try again." A student already signed in keeps working: lessons and games play the same, because every page carries its own questions. | **2026-12-21:** a lesson keeps every answer and sends it when the server is back, even if the server was down when the lesson opened (before: the whole sitting silently became a preview, nothing saved or paid). A reload or the next page in the same tab sends what was left. A game round that could not be saved is kept and sent later. Check: `v2/tests/outage.js`. |
| **The 2.0 site** (Firebase Hosting, https://tashbar-learning-v2.web.app) | Pages do not open. A page already open keeps working until the student leaves it. | Nothing yet (see 4). |

## 2. What is saved on the device
- **Unsent answers only**, in the browser tab (`sessionStorage`, key `tl2-wait`): the lesson, the sitting number the server gave, the student's sign-in for this tab, and each answer (item number, right or not, first try or not, which part of the lesson, time on it). At most 10 lessons' worth, 80 answers each.
- It lives only as long as the tab. Closing the tab, or the Chromebook signing out, ends it. Nothing is kept across students or across days, and nothing is written to the Chromebook's disk storage meant to last (`localStorage`). This was chosen on purpose: school Chromebooks are shared.
- Money is never worked out on the device. The server still sets every amount, when the answers arrive, with its own rules: a lesson sitting stays open 3 hours (`V2L.ROUND_MS`), answers can never claim more time than really passed since the sitting opened, and the $25 day cap is counted on the day the server takes them. So a long outage pays later, not more.

## 3. What students and teachers do
**Server down (sign-in fails, or the jar says "preview" for a signed-in student):**
1. Students already in a lesson keep going and **keep the tab open** until the lesson ends. Their work is sent by itself when the server is back.
2. Students who cannot sign in do work that needs no sign-in: the teacher's own paper practice for today's lesson, or reading.
3. If students cannot sign in at all, the teacher writes on the class list who did which lesson on paper, so it can be given again or credited by the office later.
4. Report it once to the office (not each student), with the time and what was down. The office tells the builders (HOS QUESTION below).
5. When it is back, students sign in and carry on. Nothing needs to be typed again.

**Site down (pages do not open):**
1. Students with a lesson already open finish it in that tab.
2. Everyone else does the paper plan for the day.
3. Same report path as above.

**A teacher's own work** (Give Work, sign-up, staff views) waits until the server is back; nothing on those screens is kept on the device.

## 4. Next steps (no new service, no cost)
1. **The jar's word while waiting.** Today it says "preview" while the server is out, even for a signed-in student whose answers are being kept. Better: a calm "saving…" until the server answers. This is a stage change (`stage.js` HUD, button kit rules), so it gets its own fresh review.
2. **Opening pages when the site is down:** a small offline copy of the pages a student has already opened (a service worker on the 2.0 site). No new service or cost, but it can serve an old page after a fix goes live, so it needs a careful update rule and its own check before it is built.
3. **Old 1.0-style saving in `v2/app/core.js`** (K-1 path): it already keeps answers and tries again while the page is open; nothing is kept across a reload. Same treatment if the K-1 path stays.
4. **Teacher's page:** a line on Headquarters that shows "server reachable" and the time of the last answer received (idea from the LEDGER seat's plan).
5. A real Chromebook test with the Wi-Fi turned off mid-lesson. Still open: needs someone with a device.

## 5. Questions only the HoS can answer
- HOS QUESTION: When the school server is down, who should the office call, and should teachers keep a printed "paper day" for each class?
- HOS QUESTION: When students cannot sign in at all, should they keep doing 2.0 lessons that will not be recorded or paid, or switch to paper? (Once signed in, their work is now kept and sent later.)
