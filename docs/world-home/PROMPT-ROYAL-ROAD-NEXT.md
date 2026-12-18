# The Royal Road, next: the builders' prompt (HoS decisions 2026-12-18)

Give everything below the line to each builder. It is one job split into **five lanes**, so several builders can work at once without stepping on each other. Each builder takes one free lane.

---

You are a 2.0 Royal Road builder for Tashbar Baltimore. The Head of School (HoS), Rabbi Khaver, read a critical audit of the Royal Road (`docs/world-home/AUDIT-2026-12-17-CRITICAL.md`) and decided what to do. His decisions are below and are final: do not reopen them. Take one lane, finish it to the last detail, and keep going until it is done. A question only he can answer is one line, "HOS QUESTION: ...", in your lane's HANDOFF, and the work goes on.

## What the HoS decided (2026-12-18, his words in short)

**Keep as it is, do not change:**
- **The empty rooms.** "We're working on the curriculum, and only once the curriculum is finished are we going to put it in slowly ... Each one of the room tiles represent a whole nother item that needs its own thought ... We're doing the core curriculum first ... No one's using this yet." Do not fill, hide or move any room tile.
- **The boy's full walk, every time.** "It's very rewarding that a kid feels like he's walking into his own decision to go to school, to learn, to make the right choice ... he signs in, and it's a whole experience to shoot his gold coins ... and then he clicks my learning, and then he clicks what he's doing. He's making choices." Never shorten or skip a boy's walk.
- **The sign-in gate and the palace are two places on purpose.** "One's the front gate, and then he walks into the real palace and he chooses where to go."
- **No limit on wrong codes** for now: "Let's not block repeated wrong codes for now." Build no lockout.
- **Every boy signs in with the number coins, Kindergarten too:** "anyone who's using this app is going to have to learn their numbers as the most basic entry into here."
- **Locks on doors** (for example The Arena before core learning): not now. "We can decide if we want to lock some things up if we see the kids are taking advantage of them."

**Build:**
- **My Learning with a "Start here."** "When you go into the my learning, there can be a start here. Once we assign someone the work ... electives, or their vocational stuff ... science, math, and reading ... core learning needs can be lit up, and they can choose which ones they want to do first." Also the Morning Door ("definitely").
- **Staff get in fast.** "Staff don't care for the whole show. They just want to get their work done as fast as possible."
- **Names a boy can read** ("a big problem"), a **living palace** ("100%"), **gardens** ("the learning should be gardens"), **sound**, the **phone arrows**, the **plain no-3D version**, the **code**, and **speed and safety**.
- **A Kindergarten and Grade 1 castle:** "We should get a new castle, a much more kindergarten and grade 1 castle ... a kindergarten and first grade face to this with things that are applicable to the kindergarten and first grade," with the garden path ("100%").
- **Borrow from the Kriyah Kingdom:** "a lot of palaces, a lot of kingdoms, a lot of gardens, a lot of learning hubs, quiet, soft places to learn ... apply that to here."

**The one line to check everything against:** a royal, rich, "$1 billion company" palace, bright and fun for boys. He walks in by his own choice, chooses his door, and in My Learning sees his own work lit up and chooses what to do first. Calm, never silly, never plain, every word readable.


## Pictures: ask for as many as you need (HoS 2026-12-18)
HoS: "they can email as many pictures as they want. As needed ... they should send their exact picture requests to ChatGPT account, and ... every hour pictures come back. But you have to know where to look for them and get them."
- **Send:** email your exact picture order to the image account **khaver.meir@gmail.com**, as many orders as you need, whenever you need them; no one has to approve it first. One email per order: a numbered list with the exact file name, size and prompt for each picture, the screen it is for, and the picture rules (boys and men only, no text, nothing of another religion). Attach style references from `art/pics/` when it helps. Search `art/CATALOG.md` first and order only what is missing. Write the order in `docs/world-home/PICTURE-ORDER-<n>.md` and mark it SENT with the date.
- **Where they come back (about every hour):** the shared Drive folder **"Tashbar Art Inbox"**, https://drive.google.com/drive/folders/1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W (open it by its id; a name search may not find it). Look for your file names, newest first (Drive search `parentId = '1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W'`, ordered by modifiedTime desc). GitHub issue #1489 also lists what arrived and which builder it is for; add a comment there when you bring yours in.
- **Bring them in:** check each picture against your order and the picture rules, then put it in `art/` (original in `art/originals/`, the app-ready webp in `art/pics/`, a catalog row) in the same commit that first uses it (art rule b). Not there yet? Keep working with what you have (CLAUDE.md 1b) and look again at your next check-in.
## Do not change (HoS 2026-12-18)
- **The floating icons stay exactly as they are** (HoS: "I really like the floating icons ... Don't mess with the icons. They're very nice."). That means the hall icons that float at the doors and the floating gold number coins. Do not redraw, replace, move or restyle them. A lane may only reuse them.
- **The one gold Start stays on the Morning Door outside.**

## Where things are
- **The Royal Road (2.0):**
  - Code: `v2/app/index.html` and `v2/app/royal/road.js` (`ring.js` draws the rooms).
  - History and rules: `docs/world-home/` (README, VISION-AND-PROMPT, the audits, OVERNIGHT-PROMPT's HANDOFF).
  - The newest work is on branch `claude/stoic-archimedes-gt3gmt`.
- **Kriyah Kingdom art to borrow:**
  - On branch `claude/lucid-gates-yf8of1` (`art/pics/kk-*`, about 40 pictures): open and closed gardens, courtyard, library, treasury, tower, throne, gate, bridge, fortress, the kingdom map, guards, the General, walking sheets.
  - Its site: `kriah-site/` on main (README, BLUEPRINT, `kriah-site/orders/`).
  - Already in the library: the 2.0 Kingdom set `art/pics/ycw-k-*` (nook, study, terrace, spring, waterfall, library, summit, trail, crystal, birds, clouds, sky) and the Kingdom buttons and plaques (`ycw-btn-k-*`, `ycw-ui-plaque-kingdom`).
  - The HoS's Drive also has Kriyah Kingdom material. If you cannot find it, write "HOS QUESTION: the Drive link to the Kriyah Kingdom art folder?" and use what is in the project.
  - Bring a `kk-*` picture into the art library with its catalog row (art rule b), in the same commit that first uses it. Check each against the picture rules (boys and men only in 2.0).
- **The preview:** `node v2/build.js`, serve `v2/dist`, open `/?demo=1`. Codes: 1111 boy in class, 2222 crew boy, 7777 staff, 5555 parent. Add made-up boys to the preview school as your lane needs them (a boy with work assigned today, a K boy, a Grade 1 boy).
- **Look as a boy:** Playwright with `--use-gl=swiftshader`, Chromebook 1366x768 and phone 390x844. Film every 2 seconds into a contact sheet.
- **Checks before every push:** `tests/lib/v2check.js` and `tests/lib/art.js` must pass, and there must be no page errors.

## How the lanes work together
1. **Claim a lane:** push an empty branch `claude/royal-claim-laneN`. If it already exists, the lane is taken: take the next free one. Write your working branch in your lane's HANDOFF below, in your first commit.
2. **Lane 1 goes first on the code.** It splits `road.js` into parts in its first hours, then pushes. Until that split is on `claude/royal-road`, the other lanes do only the work that touches no shared code: art (choose, bring in, order), sound design, the design sketch, the K–1 plan, the data plan. Then they build.
3. **One branch for all:** Lane 1 creates `claude/royal-road` from the newest of `claude/stoic-archimedes-gt3gmt` and `claude/sweet-euler-2m2yex`.
   - Every lane works on its own branch made from it, and merges into it when a job is done and checked (`git merge`, never a force push).
   - Pull `claude/royal-road` before every job.
4. **Each lane owns its files** (after the split):
   - Lane 1: the split itself, `royal/signin.js`, the staff and parent wings.
   - Lane 2: `royal/gate.js`, `royal/garden.js`, a new `royal/life.js`, the no-3D look.
   - Lane 3: the My Learning hall and the Morning Door (a new `royal/today.js`, and the My Learning part of `index.html`).
   - Lane 4: a new `royal/k1.js` and the K–1 parts of `index.html`.
   - Lane 5: a new `royal/sound.js`.
   - In another lane's file, add only a one-line hook call, and say so in your commit.
5. **Rules:**
   - 2.0 only: change only `v2/`, `art/`, `tools/` and `docs/world-home/`.
   - No pull request; the 2.0 approver opens it.
   - Never post "APPROVED FOR 2.0".
   - Push after every step, at least every 20 minutes.

## Lane 1: Foundations (do the split first)
1. **The split** (audit 12): nothing a boy sees may change. Film before and after; they must match frame for frame.
   - Split `road.js` into `royal/gate.js` (palace front, doors, names), `royal/walkers.js` (Ari, grown-ups, parents), `royal/signin.js` (coins, sign-in), `royal/garden.js` (lawns, trees, fountains, props) and `royal/road.js` (camera and moments).
   - Move the hand-measured numbers (`GM`, `FRIEZE`, `FZ`, the sparkle points) into `royal/gate.json`, with the picture they were measured on.
   - Move the made-up preview school out of `index.html` into `demo.js`.
   - Push it to `claude/royal-road` and write "SPLIT DONE" at the top of this file's HANDOFF.
2. **Phone arrows** (audit 9): they show only when he stands at the doors. Never on the coins, the walk or inside a hall.
3. **Staff get in fast:**
   - A staff code goes straight to Headquarters: one short fade, no walk, the room open within 1.5 seconds.
   - Parents keep the walk they have.
   - Boys keep the full walk, always.
4. **Safety** (audit 14): the HoS decided (2026-12-18) not to block repeated wrong codes for now. Build no lockout and change nothing in 1.0. Only write in HANDOFF what the 1.0 server does today with wrong codes, so the facts are ready if he asks later.
5. **Speed** (audit 13):
   - `?fps=1` on the preview shows a small frame-time meter in the corner, for reading the real speed on a school Chromebook. Write how in HANDOFF.
   - Keep the first screen under 2 MB.
6. Then help the other lanes merge. Write the combined preview link in HANDOFF.

## Lane 2: The palace (names, life, gardens, no-3D)
1. **Names a boy can read** (audit 6):
   - On a Chromebook, when he stands at the doors, every carved name must be at least 18 px tall. Measure it on the screen. Bring the camera closer, make the letters bigger and bolder, or both.
   - The door he points at (mouse, keys, or a first touch) lights its name from within, and its leaves part a finger's width, with gold light in the gap.
   - After 4 quiet seconds the doors glow once, left to right, as an invitation. No words like "tap a door".
2. **A living palace** (audit 7): calm life the whole time he is there, never silly.
   - The blue banners on the towers move in the wind.
   - Doves cross the sky now and then (`ycw-k-birds`).
   - The fountains spray. Soft cloud shadows slide over the lawn and stone.
   - The gold catches the sun as the camera moves.
   - Ari breathes, looks up at the palace, and turns toward the door he is choosing.
   - All of it stops with "reduce motion". Lite Chromebooks keep only the banners and the doves. Cost under 2 ms a frame.
3. **Gardens** (audit 8; "the learning should be gardens"):
   - Replace the flat lime lawn with a painted, mown-stripe lawn, and put marble and gold inlay in front of every door.
   - Use the Kriyah Kingdom and Kingdom art first: gardens, terraces, fountains, flower walks.
   - Order only what is missing (rule d), as Royal Road picture order 13 (`docs/world-home/PICTURE-ORDER-13.md`, ARRIVED and brought in 2026-12-18). Pictures arrive in the Art Inbox (issue #1489).
4. **No-3D that looks royal** (audit 10): the painted palace front is the picture, with the five doors as painted door buttons on it. The keypad is gold coins on the sign-in painting. Kit buttons only.

## Lane 3: My Learning and the Morning Door
1. **The data:**
   - Find what a teacher's Give Work assigns in 1.0 (the server: daily list, electives, vocational, lessons) and what the 2.0 sign-in already returns (`today`, `cls`, the lessons list).
   - Write in HANDOFF what a boy's "work for today" is made of and where each part comes from.
   - Give the preview school a boy with work assigned today: math, reading, science, one elective and one vocational item, so every screen can be seen.
   - Only the server decides what is assigned. 2.0 shows it; it never invents it.
2. **The Morning Door:**
   - When he has work today, the middle door glows warm, light spills from under it, and a gold Start plaque from the kit stands on its step. This is the one gold button on the screen.
   - The carved name stays "My Learning". One tap on the door or on Start, and he walks in.
   - With nothing assigned, there is no Start, and the door is as it is now.
3. **Inside My Learning: three kinds of work** (HoS 2026-12-18: "differentiate between the core skills that he has to learn, the subjects that were chosen for him, and then the electives and the other stuff").
   - The hall opens on a quiet, soft learning garden (borrow the Kriyah Kingdom and Kingdom learning places: nook, study, terrace, spring, garden).
   - **Core, he has to do it today** (his writing, math, reading and the rest the teacher marks core):
     - Each piece stands in its own spot with a soft golden halo, and perhaps a faint gold arrow resting toward it.
     - It is a sign anyone understands means "this is for today", without words like "you must" and without a gold Start button.
     - He may do the core pieces in any order he chooses.
   - **Add-ons the teacher chose for him:** lit, but with no halo. He can do them.
   - **The rest he can learn** (electives and other things open to him): there, quieter still, his to pick.
   - Done pieces show a gold mark and lose their halo. When every core piece is done, the garden glows, and the door outside loses its Start.
   - There is no gold Start inside My Learning (the HoS: "we don't necessarily have to have a gold start"). The one gold Start stays on the Morning Door outside.
   - Unassigned rooms stay exactly as they are.
   - **The teacher's side:**
     - When a teacher gives work in 2.0 (Give Work in Headquarters), she chooses for each piece: "Core: he has to do it" or "Add-on: he can do it". Core is the default for writing, math and reading.
     - Find whether the 1.0 server's assignments can carry that choice. If not, write the smallest 1.0 server change as a plan in `docs/world-home/patch-1.0-core-addon.md` (its own 1.0 pull request later). Build the 2.0 screens against it, with the preview school showing both kinds.
4. Film a whole morning at both sizes: sign-in, the walk, the Morning Door, Start here, a piece, back to the garden, the next piece.

## Lane 4: The Kindergarten and Grade 1 castle
1. **Plan first** (no shared code; start at once). Write `docs/world-home/K1-CASTLE.md`:
   - Who gets it: K and Grade 1 boys. The grade comes from the server, never from a guess.
   - What he sees: a smaller, friendlier castle with its own face for little boys. Rounder towers, brighter colours, bigger and fewer doors, pictures in place of words wherever possible. Royal and warm, never babyish or silly.
   - Its garden path: big round stepping stones, one real game or lesson each, in skill order. The next stone glows; done ones show a gold star.
   - How he signs in: the same gold number coins as every boy (HoS 2026-12-18: learning his numbers is the most basic entry). Make the coins big and the numbers very clear; no pictures in place of numbers.
   - Which Kriyah Kingdom pictures it uses (`kk-*`: gate, garden, courtyard, tower, guards, the kingdom map), and what must be ordered.
2. **Build it:**
   - Its own castle front (not the big palace) with its own short avenue and gardens.
   - Only his assigned K or Grade 1 work appears on the stones, in skill order. The K–1 curriculum is being made now: wire it to the assignments.
   - Until something is assigned, the stones stand closed with a little gold lock. Never a "Coming to 2.0" sign for a five-year-old.
3. **Order the pictures it needs** as Royal Road picture order 14 (a K–1 castle front with doors measured for the app, a garden path, stepping stones), with the Kriyah Kingdom pictures as the style reference.
4. Film a K boy and a Grade 1 boy at both sizes.

## Lane 5: Sound with geschmack
1. **A sound plan first** (no shared code): `docs/world-home/SOUND.md`.
   - Every moment and its sound:
     - the coins: a clink for each digit, a rich chime for the right code, a soft low note for a wrong one;
     - footsteps on marble, then on garden gravel;
     - the doors: a deep wooden creak and a warm, short swell of strings;
     - a quiet harp and garden birds in the halls;
     - the Morning Door's light;
     - a gold "done" mark in My Learning;
     - the K–1 castle: lighter and brighter.
   - Use `art/sounds` first (Kriyah Kingdom's sounds are there; `game-music-kingdom` is a calm Kingdom loop). Make in code (WebAudio) what is missing. Every new file goes into the library with its catalog row.
2. **`royal/sound.js`:**
   - Soft by default, and silent until his first tap.
   - A small speaker button from the kit beside Sign out; the choice is remembered on that computer.
   - No sound with "reduce motion" unless he turns it on. Quiet enough for a classroom.
3. Wire each sound with one-line hooks in the other lanes' files, after each lane has merged.

## Lane 6 (only if there are six builders): look and fix
- Play the whole morning as each made-up user (a boy in K–1, a boy in grades 2–8, a crew boy, staff, a parent) at Chromebook size (1366×768) and phone size, after each merge into `claude/royal-road`.
- Write every problem in `docs/world-home/LOOK-LOG.md` with the lane that owns the file. Fix small problems yourself in a file no lane is working in; otherwise tell the owning lane in its HANDOFF block.
- Keep one up-to-date preview page for the HoS (pictures, desktop and phone) and give its link in your HANDOFF.

## Every lane: finish and show
- **Your own look page:** publish a private look page for your lane, before and after at both sizes, and write its link at the top of your lane's HANDOFF.
- **The combined page (Lane 1):** when all lanes are merged, Lane 1 publishes one combined look page with a full morning filmed (a boy, a K boy, staff, a parent). It tells the HoS in a few plain lines what changed, and lists every HOS QUESTION.
- **Rules that always hold:**
  - Search the art catalog first.
  - Picture rules: boys and men only (the parents' couple is the one allowed exception), modest, no text inside pictures.
  - Kit buttons only, one gold button per screen.
  - No money on staff screens. No real student data.
  - Calm movement, nothing silly. Never go around a test.
  - Save credits: read only the lines you need, use small pictures for your own look.

## HANDOFF (one block per lane; write your branch, what is done, the exact next step)
**MOVED (2026-12-18 19:20 UTC, session_01WBvMX2jXSWaKE4hBpYiSze, claim `claude/claim-v2-royal`, Prompt C of `docs/ASSESSMENT-2026-12-18.md`): every lane now works on `claude/v2-all`. `claude/royal-road` (all 6 lanes merged into it) is merged into `claude/v2-all` (commit ff9fd5992), without `art/originals/` (main deleted them, #1517); the split parts in `v2/app/royal/` kept; `lessons/LESSONS.json` keeps the first launch set. `claude/royal-road` gets no new work.**
- **Step 1's look, already run (session_01RHWB483mkBjRKNyHvbWJFX, 2026-12-18 18:50 UTC, on an identical merge; it claimed claude/claim-v2-royal at 18:39, yours landed first, so it stepped off and took Kriyah Kingdom):** `node v2/build.js && node tools/royal-look.js --who boy,work,k,staff,parent --size cb,phone`: 0 page errors in all ten runs, first screen 0.77-1.02 MB, every screen as before (doors, Morning Door Start, My Learning garden, K castle My Path); `/all/` at 1366 and 390: 232 links, 0 errors. Step 2 can start.
- **Prompt C HANDOFF (keep current, session_01WBvMX2jXSWaKE4hBpYiSze):** Done: step 1 (merge pushed; played /?demo=1 as class, work, K, staff, parent at 1366x768 and 390x844 with `tools/royal-look.js`: 0 page errors, first screen 0.9-1.1 MB; /all/ 232 links, 0 errors at both sizes; look mirror `claude/v2-all-look` refreshed, PR #1479). Step 2: combined look page https://claude.ai/artifact/4P8cyqFoAd4NoeSaVToQJe (a full morning, 5 people x 2 sizes; the one open HOS QUESTION: the sounds). Step 3: the Chromebook note is on that page (and in the HoS message). Step 4: both 1.0 pull requests were opened by another session: #1519 (libApply accepts `V2.<id>`) merged 18:18; #1520 (Canteen Office staff sign-in) in its tests. **Done 19:45:** the Morning Door and "Start here" read real assigned 2.0 work: a pick `V2.<id>` (1.0 Give Work, #1519) shows with its subject and title from `lessons/LESSONS.json` (Math, Reading, Writing are core: the door glows and gets its Start), a V2 id not on the list is left out, "Start here" puts his given lesson first, a tap opens it in the lesson player (`royal/today.js` setLessons/v2Lesson; `index.html` loadToday, setToday, open; test `v2/tests/royal-today.js`). Played against a stand-in server (a made-up Grade 2 boy given `V2.g2-math-pv1`) at 1366x768 and 390x844: Start here 'Zeidy's Kiddush', the garden shows only it, the tap opens `g2-math/pv1.html`, 0 page errors. **Exact next step:** Step 5 checked 19:55: order 12 is in (aefb0715f); order 9 ARRIVED 2026-12-14 in the Art Inbox (world-r3-palace.png, -left, -right) but is not used: the palace front now uses the later world-r3-gate set, so nothing to re-send and nothing to bring in. Prompt C is done except what waits on people: the Chromebook photo (someone at school) and the sounds (HOS QUESTION). Next for whoever holds this job: the HoS's notes from the look page, then Royal Road work from the lanes' own HANDOFFs, on claude/v2-all. Known, not from this merge: `tests/lib/v2check.js` fails 19 2.0 files with the word "bite" (job 6 of the restart prompt).

**SPLIT DONE (2026-12-18, Lane 1): the code is split and on `claude/royal-road`. Every lane can build now.**
- Lane 1 (branch `claude/royal-road`, claim `claude/royal-claim-lane1`):
  - **Look page (before and after, phone and Chromebook):** https://claude.ai/artifact/2s4C58TYY9SyxkPwjFMBRP (private to the HoS-side account until shared).
  - **Done, the split** (nothing a boy sees changed):
    - `royal/road.js` keeps the camera, the moments (arrive, walk, run, wings) and the frame; it builds the parts in the old order.
    - The parts: `core.js` (renderer, picture loading, materials), `garden.js` (sky, lawns, avenue, props, lamps; `gardenLight` = sparkles and sun), `gate.js` (palace front, doors, names), `signin.js` (the sign-in picture, its door and the gold coins), `wings.js` (Headquarters and the Parent Clubhouse), `walkers.js` (Ari, grown-ups, the parents).
    - How the parts talk: each part is `export function name($r)`. It reads what earlier parts made from `$r` (one line at its top) and puts what later parts need on `$r` (`$r.name=name;`). The 15 values that several parts change (`codeDone`, `lit`, `zoomK`, `dirtyN`, ...) live on `$r.s` (written `$s.codeDone`). A new value a part shares: put it on `$r`; a shared value it changes: on `$s`.
    - `royal/gate.json`: the hand measurements (doors, name bands, the school's name band, the 48 sparkle points), in px of the 4096 gate picture, with the picture they were measured on. `gate.js` reads it.
    - `demo.js`: the made-up preview school, out of `index.html`; loaded only with `?demo=1`, so a real boy never downloads it.
    - How it was checked: the parts put back into one file match the old `road.js` token for token, except the 15 shared values (only their declarations changed). The `gate.json` numbers equal the old ones. Filming old against new is not exact in this test browser (software drawing, picture timing), and the pictures matched within that noise.
  - **Done, phone arrows:** they show only while he stands at the doors (`road` tells the page its mode; body class `atdoors`). Checked: none on the coins, the walk or inside a hall; there at the doors.
  - **Done, staff get in fast:** a staff code opens Headquarters with one short fade (0.8–1.0 s here); behind it the road jumps to their door, so back Home they stand at Headquarters' ENTER door. Parents keep their walk; boys keep the full walk.
  - **Done, speed meter:** add `&fps=1` to the address (`/?demo=1&fps=1`, or on the real site `/?fps=1`). A small meter in the top-left corner shows frames a second, the time to draw one frame and the slowest frame in the last second. On a school Chromebook: sign in, stand at the doors 10 seconds, read the numbers; 50+ fps and a slowest frame under 40 ms is smooth.
  - **Safety facts (no change, HoS 2026-12-18: no lockout for now):** the 1.0 server (`src/Kiosk.js` `msSignInCode`) takes a 4–8 digit code with no name, has no limit on wrong tries ("no lockout", HoS 2026-11-08) and no rate limit in `functions/index.js` (up to 50 server copies). Boys' codes are stored salted and hashed; a sign-in gives a token that lasts 6 hours. A 4-digit code is one of 10,000.
  - **Done, back from a hall (look log B6):** Home puts him at the doors again, in front of the door he came out of, and it swings shut; no walk again (`road.back()`). Grown-ups still get their short walk.
  - **Look log B4 (phone: the greeting over the TASHBAR band): left as it is for now.** Showing the band below the greeting would pull the camera back and shrink the door names, which matter more (Lane 2's 18 px rule). Lane 2 may move the band in `gate.js` if it wants it seen.
  - **Next:** measure the first screen again after the split (Lane 6's `tools/royal-look.js`; it was 1.76 MB before; the split adds about 5 KB and the preview school no longer loads for a real boy). Then, when the other lanes have merged, the combined look page (a boy, a K boy, staff, a parent) with every HOS QUESTION.
  - **From Lane 6 (look at aa45388):** first screen after the split is 0.9–1.0 MB at both sizes; the split matches the baseline; B3, B6, B7, B11 seen fixed. New small one for you: look log N1 (no 3D: `openRoom` imports `ring.js` without three.js, a caught console error; a `T3` guard stops it).
- Lane 2: branch `claude/kind-mayer-bvpuva` (claim `claude/royal-claim-lane2`), merged into `claude/royal-road`. **Done:** door names 19–21 px on a Chromebook and 19 px on a phone (were 8); the door he points at lights and parts with gold light; a 4-second invitation glow; banners in the wind, doves, fountain spray, cloud shadows, Ari breathes (`royal/life.js`); deeper lawns; the royal no-3D palace with gold-coin keypad (`royal/plain.js`, `plain.css`). Look page: https://claude.ai/artifact/HW3SeHzRkaWRYa4bZkmu6R. Picture order 13 arrived 2026-12-18: the royal lawn and painted doves are in. Details and next step: `docs/world-home/LANE2-HANDOFF.md`.
- Lane 3: see `docs/world-home/HANDOFF-LANE3.md` (branch `claude/wonderful-gauss-wdxtyo`, claim `claude/royal-claim-lane3`). **Wired and merged 2026-12-18:** the Morning Door (glow + the gold Start on its step) and today's garden in My Learning; preview code 6666.
  - **From Lane 6 (look at ed06056):** look log N6 (keyboard: with work today, right then left leaves focus on My Money; arrow-up opens it; one-line fix written there) and N7 (phone: the gold Start stays under the next door).
- Lane 4: **claimed** (claude/royal-claim-lane4); working branch `claude/royal-lane4-k1`.
  - Done: the plan `K1-CASTLE.md`; picture order 14 (arrived, in `art/`: `world-k1-castle-1..2`, `world-k1-path-1..2`, `world-k1-stone-1..3`; any lane may reuse them); `v2/app/royal/k1.js`; **wired in (2026-12-18)**: a boy whose server grade is K or 1 goes through the gate with his coins, then (instead of the big palace) walks up to his own castle: My Path (the garden path; the next stone glows, done ones carry the gold star, unassigned ones a little gold lock; a stone opens the real K Numbers or K Kriyah game full screen with one "← My Path") and My Jar (the My Money hall). Lane 5's K-1 sounds are hooked in. Preview: 3333 a K boy (K Numbers assigned, two done), 4444 a Grade 1 boy (nothing in 2.0 for Grade 1 yet: closed stones).
  - Lane 3's day now feeds the K-1 path (2026-12-18): when a real K boy signs in, `enterK1` calls `loadDay` and `k1FromDay` (royal/k1.js) keeps the items that name a K piece: `nk:<id>`, `kk:<id>`, `K Numbers/<id>`, or a bare id only one pack has; `done` comes from the item. For Lane 3 / the 1.0 `ycMyDay` builder: send K pieces with those ids. Preview boys 3333 (K) and 4444 (Grade 1) still use demo.js.
  - Next: Grade 1 games as they come to 2.0 (`k1Packs`); each game its own stone picture (now the lessons, trophy and games icons); the real server's grade for K (`kmMyMap` may send `'K'`, which `Number()` turns into NaN: check and map it).
  - HoS answered 2026-12-18: My Jar yes; no My Rebbe for K–1 ("They usually don't have a Rebbe"). The red door stays a quiet painted door.
  - **From Lane 6 (look at ed06056):** look log N8 (third door: empty name plate), N9 (phone: blurred top third of castle and path), N10 (path: top stone cut off on a Chromebook), N11 (arrow-up does not go in).
- Lane 5: branch `claude/optimistic-hawking-i9fv37` (claim `claude/royal-claim-lane5`). Look page (listen to every sound, private): https://claude.ai/artifact/VJYWFBdessH7n1HH6BckGC
  - Done: the sound plan `docs/world-home/SOUND.md`; 20 new sounds made in code (`tools/royal-road/sounds.js`, `node tools/royal-road/sounds.js <tmpdir>` remakes them), in `art/sounds/royal-*` with catalog rows; `v2/app/royal/sound.js` (`self.RoyalSound`: silent until the first tap, speaker button beside Sign out remembered in `localStorage` `tl2.sound`, no sound with reduce motion unless turned on, no ambience for staff and parents); its test `v2/tests/royal-sound.js` (7 checks pass: `node v2/tests/royal-sound.js`).
  - Done, wired (merged into `claude/royal-road` 2026-12-18): `index.html` loads `royal/sound.js`, puts the speaker button beside Sign out and tells it who signed in; `signin.js` `snd()` now uses the royal sounds (old tones stay only if sound.js is missing); `road.js` has the gate swell, a footstep each time a foot comes down (marble; gravel on the grown-ups' wing paths), the garden ambience at the doors, a harp note for each door he points at, the door creak and strings going in (and the hall ambience), and the soft close coming back. Played as boy 1111 and staff 7777 at 1366x768 and 390x844: every sound fired in order, garden > hall > garden for the boy, no ambience for staff, no page errors.
  - Done, every lane's hooks (2026-12-18 ~07:50 UTC): Lane 2 `gate.js` the doors' invitation (harp glissando, once per standing); Lane 3 in `index.html` the Morning Door light (when the door starts to glow) and the done mark / garden glow (all core done) in `done()`; Lane 4 had already wired its own (door, stones, sparkle, `ambience('k1')`). Look log N2 fixed: the speaker button sits beside Sign out on a phone. Played 6666 (work today) and 3333 (K) at both sizes: every sound fired, no page errors.
  - Next: nothing waits on Lane 5. Not heard by a person yet: HOS QUESTION: do the sounds on the listening page feel right (volume, the door creak, the hall harp)? Fixes go in `tools/royal-road/sounds.js` (re-run it; the files and their catalog sha change).
  - Checks: `node v2/tests/royal-sound.js` (7 checks); to hear what plays, a test sets `RoyalSound.log = []` before sound.js loads.
- Lane 6: branch `claude/optimistic-cori-uznqdl` (claim `claude/royal-claim-lane6`). Log, preview page and HANDOFF: `docs/world-home/LOOK-LOG.md`. Tool: `node tools/royal-look.js`.
- Open look-log items (takeover, branch `claude/cool-knuth-roospq`, session cool-knuth; Lanes 1–5 were 2+ hours quiet, Lane 6 paused):
  - **Fixed, played at 1366×768 and 390×844 (boy with work 6666, plain boy 8888, K 3333, Grade 1 4444, staff 7777; 3D and no 3D), merged into `claude/royal-road`:**
    - B8/N5: no 3D, the old "My Learning · today: Coming to 2.0" card with its gold Start is gone; the painted middle door is the way in (`plain.css`). The one gold Start is the Morning Door's, only with work.
    - B13: on a phone the room's gold title has a soft dark glow behind it (`index.html`).
    - N6: arrows back to My Learning put the keyboard on the Morning Door's Start; arrow-up then goes into My Learning (`index.html`).
    - N7: on a phone the Start shows only while the Morning Door is in front (`road.js`, one line).
    - N3: no 3D, each arrow press moves one door, both ways (`plain.js`). N1: no 3D, no ring import, no console error (`index.html`).
    - K–1 (`k1.js`): N8 a gold flower on the red door's blank plate; N9 on a phone the castle fills the screen and the path has real sky (`ycw-k-sky-1`) above it, not a blurred copy; N10 on a Chromebook the whole path fits the screen; N11 arrow-up goes through the door.
    - N12: Give Work, each of the teacher's own lessons and worksheets has a small 40 px picture (was about 320 px); seen as staff 7777 at both sizes.
    - B5: on a phone the name of the door he moved to (keys) now stands between the two arrows, not under the left one (`index.html`, phones only).
  - **Not done:** N2 (looked fine at the doors: the speaker sits beside Sign out); B1 (Lane 2 measured 19–21 px; Lane 6 to confirm on its next look).
  - **Done with the open list.** Next for whoever picks this up: Lane 1's combined look page once the lanes call their work finished.
