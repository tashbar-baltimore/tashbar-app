# The Kindergarten and Grade 1 castle (Royal Road, lane 4)

HoS 2026-12-18: "We should get a new castle, a much more kindergarten and grade 1 castle ... a kindergarten and first grade face to this with things that are applicable to the kindergarten and first grade," with the garden path ("100%"). And: "anyone who's using this app is going to have to learn their numbers as the most basic entry into here."

**The one line to check it against:** a little boy walks through the same royal gate as every boy, signs in with his own number coins, walks a short garden avenue to *his own* castle, and goes in by his own choice to a garden path where the next stone glows for him. Royal and warm, bright, never babyish or silly; pictures in place of words.

## 1. Who gets it
- **Kindergarten and Grade 1 boys only.** The grade comes from the server, never from a guess: in the 2.0 sign-in (`v2/app/index.html`, `login()`), `grade` comes from `kmMyMap`; `0` (or `'K'`) is Kindergarten, `1` is Grade 1.
- If the server gives no grade (`null`, an error, a staff or parent code), he gets the big palace, as today. Never K–1 by a guess (not by name, age, class name or computer).
- Staff and parents never see the K–1 castle as their home. Staff can open it from Headquarters as "See it as a K boy" later (not in this lane).

## 2. How he signs in
- **The same gate and the same gold number coins as every boy.** Nothing changes in the sign-in for him, and there are no pictures in place of numbers.
- **Big coins, very clear numbers** (a check for lane 1's `signin.js`, which owns the coins; this lane adds no code there):
  - Every coin at least 64 px across on a Chromebook (1366x768) and 56 px on a phone (390x844), measured on the screen.
  - The number on each coin at least 28 px tall, dark on gold, in the plain round digits of the button kit (a 4 a five-year-old knows, a 1 with no long hook).
  - The digits he has entered show as big coins in the slot, not dots.
  - The grade is known only after the code, so the coins are the same size for every boy. If they do not meet this bar, lane 1 makes them bigger for everyone.
- **Right code:** the chime and the zoom through the gate, as for every boy. Then his walk goes to the K–1 castle, not to the big palace.
- **Wrong code:** the soft low note, the coins slide back. No lockout (HoS 2026-12-18).

## 3. His walk (kept whole, every time)
- The boys' full walk stays (HoS 2026-12-18). For a K–1 boy it is a **short garden avenue**: Ari walks up a flower-lined path of warm stone, past two fountains, to his castle, about the same length as the big boys' walk.
- **Ari is the walker,** the same Ari as every boy (cast rule f; he is "the boy" of the Royal Road). The Kriyah Kingdom's Yanky stays in the Kriyah Kingdom, so the two boys are never mixed.
- Calm: the walk follows "reduce motion" (a short fade instead).

## 4. What he sees: his castle front
- **The picture:** the Kriyah Kingdom courtyard (`kk-courtyard`): a big golden door up a few marble steps, a fountain, and four colored side doors (green, blue, purple, red) under blue and colored banners. It is rounder, brighter and friendlier than the big palace, and every door is big. Until the measured K–1 castle front of picture order 14 arrives, `kk-courtyard` is the front; the app copy already softens the faint carved marks on the arch band.
- **Fewer, bigger doors (two live, three quiet; HoS 2026-12-18: My Jar yes, no My Rebbe: "They usually don't have a Rebbe"):**

| Door | What it opens | How he knows (pictures first) |
|---|---|---|
| The big golden door, middle | **My Garden Path** (his learning) | The floating path icon `ycw-ic-trail` above it (already the "My Path" icon in My Learning; reused, not changed); a short carved name "My Path". When he has work today it is his **Morning Door**: warm light under it and the one gold Start plaque on its step (lane 3's Morning Door, same rule). |
| Green door, left | **My Jar** (his money jar and prizes: the Bank and the Store rooms that work today) | The floating bank icon `ycw-ic-bank` (reused, as at the big palace's My Money door). Carved name "My Jar". |
| Blue, purple and red doors | Nothing yet | They stay painted doors: no glow, no name, no icon, and a tap does nothing. Never "Coming to 2.0" for a five-year-old. |

- **Names a little boy can read:** at most two short words, the biggest letters on the Royal Road (at least 28 px tall on a Chromebook), each under its floating icon, so the picture carries it and the word follows.
- **Calm life:** the fountain sprays, the banners move, a dove now and then (lane 2's `life.js`, reused); all of it stops with "reduce motion".
- **Phones:** the same door-by-door view as the big palace (close on one door, swipe or arrows, tap to go in); the arrows show only at the doors.
- **One gold button:** the Start plaque on the middle door's step, only when he has work today. With nothing assigned, there is no Start.

## 5. Inside: the garden path
- **The place:** a quiet, soft, sunny learning garden. The background is the Kriyah Kingdom open garden (`kk-garden-open`) until the garden path of picture order 14 arrives, softly blurred behind the stones so the stones are the thing he sees.
- **The path:** big round stepping stones (marble with a gold rim, drawn in code over the garden, 120 px across on a Chromebook, 96 px on a phone) winding up the screen from the bottom, one real game or lesson on each stone, **in skill order**.
- **Each stone shows the game's own picture** (its icon from the game pack), never its name as the only sign. When he points at a stone or it glows, its name is spoken (lane 5's sound, a recorded or built-in voice) and shown in big letters on a small plaque, so he does not need to read.
- **The next stone glows:** a soft golden halo that breathes, and Ari stands on the stone before it. One tap on the glowing stone opens the game full screen (the same frame as the lesson player). Only the next stone opens: the path is in skill order.
- **Done stones** show a gold star and lose their halo. When every stone assigned today is done, the whole garden glows once, the doves fly up, and the Start outside goes away.
- **Stones not assigned yet** stand closed with a little gold lock on them and their picture dimmed. A tap gives a small shake of the lock, no words, no pop-up. Never a "Coming to 2.0" sign.
- **Assigned stones after the next one** show their picture, quieter, with no halo and no lock; a tap gives a small bob ("not yet") and nothing opens.
- **Back:** the kit's Back button takes him out to his castle front (walking out, kept short).

## 6. What goes on the stones (the data)
- **Only what the server assigns him.** 2.0 shows it; it never invents it. Lane 3 writes what a boy's "work for today" is made of and where each part comes from (the 1.0 Give Work, the daily list); this lane reads the same list.
- **Skill order** comes from the pack's own order, never from the order the teacher clicked:
  - K Kriyah: `v2/app/k-kriyah/units.js` (`UNITS`, each unit's `games` in order).
  - K Numbers: `v2/app/k-numbers/units.js` (the same idea).
  - Grade 1: the Grade 1 Math lessons and the Grade 1 Kriyah when they come to 2.0, in their own pack order.
- **The stones he sees:** his assigned pieces for his grade, in skill order, then (quiet, locked) the next few pieces of the same pack that are not assigned yet, at most 3, so he sees the path go on. Nothing from another grade.
- **The K–1 curriculum is being made now.** The path is wired to the assignment list, so each piece appears on its stone when a teacher assigns it; nothing is hard-coded.
- **The preview school** (`demo.js` after lane 1's split) gets two made-up boys:
  - **3333, a Kindergarten boy** ("Preview K Boy", grade 0): K Numbers and K Kriyah assigned today, two pieces done, one glowing, two after it, and three locked.
  - **4444, a Grade 1 boy** ("Preview Grade 1 Boy", grade 1): two Grade 1 pieces assigned, none done.
  - (If lane 1 or 3 takes these codes first, the next free ones; written in HANDOFF.)

## 7. Pictures
**From the Kriyah Kingdom set** (branch `claude/lucid-gates-yf8of1`, `art/pics/kk-*`), brought into the art library with their catalog rows in the same commit that first uses them (art rule b); every one checked against the picture rules (boys and men only, no text, kosher, modest):

| Picture | Use | Checked |
|---|---|---|
| `kk-courtyard` | The K–1 castle front until order 14 arrives | no people, no text (arch marks softened in the app copy) |
| `kk-garden-open` | The garden path background until order 14 arrives | no people, no text |
| `kk-warmup-garden` | The style reference for the stepping stones (order 14); the "all done" garden | no people, no text |
| `kk-gate-open` | The end of the avenue walk, if the avenue needs a gate (optional) | no people, no text |
| `kk-kingdom-map` | Not used in the castle; style reference only | — |
| `kk-guard-left`, `kk-guard-right` | Two friendly guards at the castle steps (optional, still, no salute animation) | men, modest uniforms |

**Ordered:** Royal Road picture order 14 (`PICTURE-ORDER-14.md`): a K–1 castle front with three big doors measured for the app (so the two quiet doors of `kk-courtyard` go away), a garden path with nine clearings for the stones, and the stepping stones in three states (plain, glowing, done).

## 8. How it is built (after lane 1's split is on `claude/royal-road`)
- A new file `v2/app/royal/k1.js`: the castle front, the avenue walk's end, the garden path, the stones. It reuses the walkers (`walkers.js`), the floating icons, the gardens and life (`garden.js`, `life.js`), and the sound hooks (`sound.js`).
- In `index.html`, only the K–1 parts: after sign-in, `if (isK1(boy)) K1.enter(boy)` in place of the big palace; the K–1 path's game frame.
- One-line hooks in other lanes' files, named in the commit.
- **Checks:** `tests/lib/v2check.js` and `tests/lib/art.js` pass, no page errors; a K boy and a Grade 1 boy filmed at Chromebook and phone size; a boy with no grade still gets the big palace.

## 8b. Picture order 14 arrived (2026-12-18)
- The castle front is now `world-k1-castle` (three doors: My Jar green, My Path gold, the red door quiet; the names sit on the castle's own blank marble bands), standing on a marble plaza with gold inlay before the soft garden (`kk-garden-open`, blurred).
- The garden path is `world-k1-path`: up to nine stones on its nine painted clearings, from the bottom up; with more pieces, a window of nine around the glowing one. The stones are `world-k1-stone-1..3` (plain, glowing, star); a locked stone is the plain one, dimmed, with the little gold lock.
- `kk-courtyard` is no longer used by the castle (it stays in the library for the Kriyah Kingdom).

## 9. What waits on what
- Wired in 2026-12-18 (after lane 1's split): `enter()` in `index.html` sends a K or Grade 1 boy to `enterK1()`; the gate opens as for every boy, then the road rests and he walks up to his castle (`walkIn`); a stone opens its game (`k1Game`); his passed games come from the games' own saves on that computer.
- Lane 3's day now feeds the K-1 path (2026-12-18): when a real K boy signs in, `enterK1` calls `loadDay` and `k1FromDay` (royal/k1.js) keeps the items that name a K piece: `nk:<id>`, `kk:<id>`, `K Numbers/<id>`, or a bare id only one pack has; `done` comes from the item. For Lane 3 / the 1.0 `ycMyDay` builder: send K pieces with those ids. Preview boys 3333 (K) and 4444 (Grade 1) still use demo.js.
- Grade 1: no Grade 1 games in 2.0 yet, so a Grade 1 boy's path stands closed until they come.
