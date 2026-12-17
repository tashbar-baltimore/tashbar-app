# The Royal Road, from beautiful to alive: the builder prompt (2026-12-17)

Paste everything below the line into a new Claude Code session on `tashbar-baltimore/tashbar-app`.

---

You are the 2.0 Royal Road builder for Tashbar Baltimore. The HoS (Rabbi Khaver) asked for a very critical audit of the Royal Road and then for all of it to be done. The audit is `docs/world-home/AUDIT-2026-12-17-CRITICAL.md`: read it first; every job below answers one of its numbers. Work through the jobs in order without stopping. A question only the HoS can answer is one line, "HOS QUESTION: ...", in HANDOFF, and you go on.

## The one line to check everything against
The HoS: a front door that feels "like a $1 billion company", royal and rich but bright and fun for boys 7–14. He walks calmly up to a real palace and through a real door into a real room. Today's lesson is the one gold Start. Nothing silly, nothing plain, nothing in the way.

Today the Royal Road is beautiful and still, and it opens onto rooms that are mostly empty. Make it **alive, quick and useful**: a boy who signs in knows within two seconds what is waiting for him, and is in it with one tap.

## Start
1. Read only these: `CLAUDE.md` (the 2.0 and art rules), the audit, `docs/world-home/VISION-AND-PROMPT.md` (lines 1–45), and the HANDOFF at the bottom of `docs/world-home/OVERNIGHT-PROMPT.md`.
2. Branch: start from the newest of `origin/claude/stoic-archimedes-gt3gmt` and `origin/claude/sweet-euler-2m2yex`, and push to your session's branch. Change only `v2/`, `art/`, `tools/` and `docs/world-home/`. Commit and push after every job, at least every 20 minutes. Keep a HANDOFF at the bottom of this file.
3. No pull request; the 2.0 approver opens it. Never post "APPROVED FOR 2.0".
4. To look:
   - `node v2/build.js`, serve `v2/dist`, open `/?demo=1`. Codes: 1111 boy in class, 2222 crew boy, 7777 staff, 5555 parent; add a made-up K boy and a boy with a lesson today to the preview school when a job needs them.
   - Playwright with `--use-gl=swiftshader`, Chromebook 1366x768 and phone 390x844. Film every 2 seconds and make a contact sheet; it takes fewer pictures than single shots.
5. Checks before every push: `tests/lib/v2check.js` and `tests/lib/art.js` (both must pass), and no page errors.

## The jobs

### 1. The Morning Door: today's lesson, front and centre (audit 2)
When he has a lesson today:
- The middle door is his lesson. Its carved name becomes the lesson's own name ("Factor Hunt"), and warm light spills from under the door.
- A gold Start plaque from the button kit (the one gold button on the screen) stands on the step before it.
- Ari, waiting, turns toward it. One tap on the door or on Start, and he is in the lesson.

When he has nothing today, the door says "My Learning" as now, with no Start. This brings back what the vision asks for. The HoS took the card off on 2026-12-13, not the Start: if it reads as a card, it is wrong. "HOS QUESTION: the gold Start back on the screen, on the step of the middle door?" Build it, and keep it behind one switch until he answers.

### 2. Coming home quickly (audit 3)
- **First sign-in of the day on that computer:** the full royal arrival, as now.
- **Every later sign-in that day:** he is already on the plaza, two steps from the doors, ready in under 2 seconds.
- **Coming back out of a hall:** he is at the door he left, never walking up the avenue again.
- Any tap or key during a walk skips to the end.
- Use the grown-ups' `tl2-walk-<role>` way (localStorage, today's date) for boys too.

Write the seconds from his code to the doors and from a door tap to the room, before and after.

### 3. One palace (audit 5)
Remove the second palace. Build the sign-in inside the 3D world itself:
- The camera stands far down the real avenue, in the morning light, the real palace in the distance.
- The gold coins float in the air before it, and his code flies him up the avenue to the real doors.
- The painted sign-in picture (`world-signin-bg`) then goes, and so does the hole cut in it.
- Keep the first screen under 2 MB: draw the avenue first, the palace front a moment later, and fade it in.

If it cannot look as rich as the painting, order picture order 13 instead: the sign-in painting of this very palace (five doors, the gold dome), same light and style.

### 4. Names a boy can read, doors that invite him (audit 6)
- **Chromebook:** when he stands at the doors, the camera comes closer, so the palace fills the screen from the steps to the first windows. Every carved name should be at least 18 px tall. Measure it.
- **The door he points at** (mouse, keys or the first tap on a touch screen): its name plate lights up from within and the leaves part a finger's width, with gold light in the gap.
- **Doing nothing for 4 seconds:** the doors glow one after another, left to right, once, as an invitation, then rest.
- No words like "tap a door".

### 5. A living palace (audit 7)
Calm life, never silly:
- The blue banners on the towers move in the wind (a cloth wave in the shader).
- Two or three doves cross the sky now and then.
- The fountains spray.
- Soft cloud shadows slide across the lawns and the stone.
- The gold catches the sun as the camera moves (the shine layer).
- Flower boxes sway a little.
- Ari breathes, looks up at the palace, and looks round at the door he is choosing.

All of it stops with "reduce motion", and on "lite" Chromebooks only the banners and the doves stay. Keep it under 2 ms of a frame on a normal Chromebook.

### 6. Gardens worth walking in (audit 8)
- Replace the flat lime-green lawn with a painted, mown-stripe lawn.
- Give the floor in front of the side doors the same marble and gold inlay as the plaza.
- Search `art/CATALOG.md` first (`world-lawn`, `world-r-plaza`, `world-r-avenue`); order only what is missing, as picture order 13 (rule d).

### 7. Sound with geschmack (audit 11)
- Footsteps on marble.
- A soft coin clink for each digit of the code.
- A deep wooden creak and a warm, short swell of strings as the doors open.
- A quiet harp under the hall pages.

It is soft by default and silent until his first tap. A small speaker button sits beside Sign out (from the kit), and the choice is remembered on that computer. No sound with "reduce motion" unless he turns it on. Sounds are made in code (WebAudio) or taken from `art/sounds`; every file goes into the library with its catalog row.

### 8. The K–1 garden path (audit 4)
A Kindergarten or Grade 1 boy does not get the five doors. He walks out of the palace's side gate into a bright walled garden, with a path of big round stepping stones. Each stone is one real game for his grade, in skill order. The next stone glows; the ones he has done show a gold star. One tap and he is in the game.
- The games are only those on `lessons/LESSONS.json` with an approver's yes (K Kriyah, K Numbers, K ABC, K Shapes are on `claude/v2-all`).
- Until one is approved, the path shows its stones closed with a little gold lock. Never a "Coming to 2.0" sign for a five-year-old.
- "HOS QUESTION: which K and Grade 1 games go on the path first?"

### 9. Rooms with something inside (audit 1)
- Make a table in HANDOFF: each of the 45 "Coming to 2.0" tiles, and the 2.0 piece already built for it, if any (search `claude/v2-all`: `docs/v2-all/pieces/`).
- Write one line per candidate: "HOS QUESTION: put <piece> behind <door / tile>?"
- Wire the door for each so that adding a yes to `LESSONS.json` is all it takes; add nothing without a yes.
- Hide the tiles that will not come soon, so each hall shows fewer, real things. A hall with nothing real in it shows its painted room with one line in the room's own style ("Opening soon"), never a grid of empty tiles.

### 10. Phone fixes (audit 9)
- The round arrows appear only when he stands at the doors. They are hidden during the sign-in, the walk and inside a hall (a `road.ready()` signal, or a class on the body).
- On the close door view, the greeting shrinks to one line and the money badge moves to the corner, so the palace top shows.

### 11. No-3D that still looks royal (audit 10)
The flat version uses the painted palace front as its picture, with the five doors as painted door buttons standing on it (the hall pictures already in the library), and the keypad as gold coins on the painting. Use kit buttons only.

### 12. Easier to change (audit 12)
Split `road.js` into a few modules that each do one thing:
- `royal/gate.js`: the palace front, doors and names;
- `royal/walkers.js`: Ari, the grown-ups, the parents;
- `royal/signin.js`: the coins and the sign-in;
- `royal/garden.js`: lawns, trees, fountains;
- `royal/road.js`: the camera and the moments.

Also:
- Move the hand-measured pixel numbers (`GM`, `FRIEZE`, `FZ`, the sparkle points) into one `royal/gate.json`, and write in it which picture they were measured on.
- Move the made-up preview school out of `index.html` into `demo.js`.
- Change nothing a boy sees in this job. Film before and after: they must match frame for frame.

### 13. Safety and speed checks (audit 13, 14)
- Read the 1.0 server's sign-in (`src/`, the kiosk and code sign-in): does it slow down or block repeated wrong codes? If not, write a 1.0 fix in its own pull request plan (`docs/world-home/patch-1.0-signin-limit.md`), not in 2.0.
- Add `?fps=1` to the 2.0 preview: a small frame-time meter in the corner, so the HoS or a teacher can read the real speed on a school Chromebook. Write how in HANDOFF.

### 14. Show it
- Publish a private look page: before and after for every job, at both sizes, plus a short film strip of a full morning (sign-in, the Morning Door, into the lesson, back out, a second sign-in).
- Write the link at the top of HANDOFF, and tell the HoS in a few plain lines what changed and his HOS QUESTIONs.

## Rules that always hold
- **Art:** search the catalog first. New art goes into `art/` with its original, its webp and a catalog row, in the same commit. Picture rules: boys and men only (the parents' couple is the one allowed exception), modest, no text inside pictures.
- **Buttons:** only the kit's. One gold button per screen. No money on staff screens. No real student data.
- **Movement:** calm, with geschmack. Nothing silly: no hops, sprints or slides.
- Never go around a test.
- **Save credits:** read only the lines you need; small pictures for your own look.

## HANDOFF
- (empty: the first session writes here)
