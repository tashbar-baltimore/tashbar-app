# Kriyah Kingdom

The full Kriah site: the same checkup, daily practice, gap map and one-minute race as
`docs/kriah/index.html`, plus sign-in, "my boys", and a rebbe's class view.
It is its own site (not 1.0, not 2.0). Plan and stages: `docs/kriah/SCALE-PLAN.md`.

## What a parent sees
1. Sign in (Google, or email and password).
2. Add his son by first name or nickname. Tap Start. The first time is the checkup.
3. Every day: Today's practice (10 minutes), the race, the gap map, "Send to his rebbe".
4. Optional: type the class code from his rebbe. Then the rebbe sees him too.

## What a rebbe sees
- "Make a class" gives a 6-letter code for the parents.
- The class page groups the boys by their top problem (all the Bet/Kaf boys together, and so on),
  with each boy's step and progress, a Print button, and "Practice with him".

## The game (public/game.js)
While he reads: a chime for each right answer, "5 in a row" and "10 in a row", and no buzzer for a wrong
answer. Crown jewels: one for each letter, nekudah or word that first becomes solid (right and quick);
the Treasure room shows them. A daily quest set from his own recent days (always reachable in today's
practice). At the end: up to 3 stars (finished, beat the goal, a new best run in a row), the jewels he
won, days in a row, and progress to the next rank. Rewards follow real progress only.
Sounds are the shared art library's own files (`art/sounds/*.mp3`, Kenney.nl CC0 and others, see
`art/CATALOG.md`), served at `/sfx/`, and pictures are the 2.0 Kingdom art (`art/pics/ycw-*`), served at `/art/`.
`tools/site-art.js` copies them in before publishing (firebase predeploy); the copies are never committed.

## Recording
Signing in means agreeing that practice is recorded (said on the sign-in screen). A recording carries
no child, account or class: only the item, what he should say and the adult's mark (`clips/`), to build
the listener (`docs/kriah/LISTENER-PLAN.md`). Nobody can read recordings from the app.

## The grown-ups' report (public/report.js)
Behind a lock (type a number written in words). Where he is, his gap (what we saw, what it looks like,
why, what the app does, tonight), his last mistakes, week by week, and signs worth checking (patterns
only, never a diagnosis).

## Royal ranks
A child earns a rank by finishing a whole part of the ladder, and never loses it:
King's Guest (start), Gatekeeper (hearing, letters, nekudos), Palace Guard (beats),
Captain of the Guard (words), Royal Advisor (the reading rules), Prince of the Kingdom (siddur phrases and lines).
The rank shows on his page, the family list, the class page and the rebbe summary, with a crown
screen the day he rises. Ranks follow real skill only (`rankOf` in `public/app.js`).

## Privacy (firestore.rules)
- A boy is saved by first name or nickname only; nothing else about him is asked.
- Only the parent who added him sees him. A rebbe sees him only after the parent types that class's
  code, and only until the parent taps "Leave the class". A rebbe may practice with him and update his
  progress, but cannot rename, remove or take him over. Codes cannot be listed or guessed in bulk.

## Files
- `public/brain.js`: the brain and the word list (the same code as the one-page tool).
- `public/store.js`: saving. With `config.js` filled in: Firebase sign-in and database.
  Without it: saved on this device only (that is also how the tests run).
- `public/app.js`, `index.html`, `site.css`: the screens.
- `firestore.rules`: who may see and change what. `firebase.json`: hosting settings.
- `tests/`: `play-local.js` (a made-up parent and rebbe, computer and phone size),
  `play-lessonfix.js` (memory pictures and look-alikes in the lesson), `rules.test.js` (34 privacy checks), `storage.test.js` (8), `play-cloud.js` (the signed-in site end to end).

## Running the checks
```
node kriah-site/tests/play-local.js [folder for pictures]
node kriah-site/tests/play-lessonfix.js
cd kriah-site && npx firebase emulators:exec --only firestore --project demo-kriah "node tests/rules.test.js"
cd kriah-site && npx firebase emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/play-cloud.js"
```
The last two need `firebase-tools` and `@firebase/rules-unit-testing` (npm) and Java.

## Where it lives (HoS 2026-12-15: "School's Firebase")
Inside the school's Firebase project `tashbar-learning-live`, kept apart from 1.0, 2.0 and Keser:
its own site https://kriyah-kingdom.web.app, its own Firestore database `kriyah`, its own recordings
bucket `tashbar-learning-live-kriyah`. The GitHub workflow `.github/workflows/kriyah.yml` makes what is
missing (safe to run again), puts in the privacy rules for those two only, turns on email sign-in,
makes the web app, writes `public/config.js` and publishes. No clicks, except perhaps one for
Google sign-in (Authentication, Sign-in method, Google, Enable); the workflow log says if so.

## Still to come
- "Hear it" buttons with the rebbe's recordings (`docs/kriah/RECORDING-SCRIPT.html`, cut with
  `docs/kriah/cut_recordings.py`).
- A second parent on the same boy (a share code), and a school view (all classes) when schools join.
