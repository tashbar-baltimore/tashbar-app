# The 2.0 lesson player (HoS 2026-12-15)

The HoS's words: "go ahead with the lesson player, but don't add any lessons to it yet until we authorize which things are going in" and "things should be able to come into this 2.0 from anywhere, but just once it's authorized." Lessons will mostly come from the v2-all branch (`claude/v2-all`, the "2.0 in one spot" Drive), but they may come from anywhere.

## What it does
- A boy opens **My Learning**. Each subject room (Math, Reading, ...) that has authorized lessons for his grade opens a shelf of those lessons; a subject with none still says "Coming to 2.0".
- Tapping a lesson opens it full screen in the player: a Close button and the lesson's title on top, the lesson page below. Close (or the lesson's own last screen) brings him back to the room.
- The Today card shows his first authorized lesson he has not finished today.

## The one list: `v2/app/lessons/LESSONS.json`
Nothing reaches a boy unless it has a row here. It starts empty. A row:

```json
{ "id": "g2-math-add1", "title": "One Van", "skill": "I can add within 100 with a model",
  "subject": "Math", "grade": 2, "page": "g2-math/add1.html",
  "from": "claude/v2-all (v2/app/g2-math/add1.html)", "approvedBy": "Esti", "approvedAt": "2026-12-20" }
```

- `subject`: the name of a room in My Learning (Kodesh, Chumash Lab, Torah Tracks, English, Reading, Math, Science, ...).
- `grade`: 0 for Kindergarten, 1-8 for the grades. A boy sees only his grade's lessons.
- `page`: the lesson's page inside `v2/app/` (copy the page and everything it needs, such as its stage files, into `v2/app/` in the same pull request).
- `from`: where it came from (a branch and path, a Drive file, a pull request).
- `approvedBy`: a name on `v2/APPROVERS.json`; `approvedAt`: the day she or he said yes.

## How a lesson gets in
1. An approver looks at the lesson and says yes (in a chat, an email, a comment). Write down who and when.
2. In one pull request that changes only `v2/` (and `art/`): copy the lesson's page and files into `v2/app/<folder>/`, and add its row.
3. The 2.0 gate still applies: the pull request goes in only after an approver's Claude posts `APPROVED FOR 2.0 — <name>` on it.

## Talking to the player (optional for a lesson)
A lesson page works on its own. If it wants the boy's sign-in or to say it is done, it uses `window.parent.postMessage` (same site only):
- lesson sends `{tl2: 'ready'}`; the player answers `{tl2: 'hello', token, sid, name, grade}` (no token in the preview).
- lesson sends `{tl2: 'done', right, of, passed}` when he finishes; the player closes it and shows his score.
- lesson sends `{tl2: 'close'}` to close without finishing.
The player answers only its own lesson frame, and only messages from the same site.

## Games come in the same way (HoS 2026-12-16: "start getting ready to start absorbing curriculum ... and games")
- A game is a row with `"subject": "Games"` (it shows in the Games room of My Learning) or the subject it teaches (a math game in Math). Add `"kind": "game"` so the list can tell them apart later.
- It speaks the same three messages (`ready`, `done`, `close`). Money is never set by a game page: only the server pays (1.0 rule: `src/GameCore.js`, 10 cents a right answer, at most $25 a day).
- Before its row is added: it plays on a Chromebook at 1366x768 and on a phone, with every picture in (`art/`), and an approver has played it.

## Fast on Chromebooks (binding on everything that comes in)
- Each lesson or game page loads its own files only when it opens (the player is a frame), so nothing it carries slows the Royal Road.
- Pictures are webp, at most 200 KB and 1100 px wide (art rules); no video autoplay; no library from another website (copy it into the folder).
- Under 1.5 MB for the first screen of a lesson or game; check with the browser's network panel at "Fast 4G".

## Waiting on 1.0 (not a 2.0 change)
- Give Work (staff) gives 1.0 lessons today. To give an approved 2.0 lesson to a boy, the server must accept its id in `libApply` (a small 1.0 pull request). Until then, approved 2.0 lessons reach every boy of their grade in My Learning.
