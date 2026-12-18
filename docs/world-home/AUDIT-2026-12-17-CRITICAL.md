# The Royal Road: critical audit (2026-12-17)

**Asked for (HoS 2026-12-17):** "let's really go through the whole function of the [Royal Road]. A very critical audit ... bearing in mind our general intention here ... a full write up and ... a creative prompt based on that, and then we're gonna do all that."

**The intention it is measured against** (`VISION-AND-PROMPT.md`, the HoS's own words):
- 2.0's front door: the sign-in and the home.
- Royal, rich, "like a $1 billion company", bright and fun for boys 7–14; painted art everywhere.
- Calm movement with geschmack.
- Four places plus today's lesson; the middle door is today's lesson with the one gold Start.
- Every hall opens on a painted room, filled one at a time with the final edition of each feature.
- Real: his code, name, money, today's lesson. K–1 boys get only their own path of real games.
- Works on Chromebook and phone, flat without 3D, calm with "reduce motion". Every school rule applies.

**How it was checked:**
- Played in the 2.0 preview (`/?demo=1`, made-up school): boy, crew boy, boy in class, staff and parent; Chromebook 1366x768 and phone 390x844.
- Filmed every 2 seconds: first load, sign-in, the walk, keyboard use, a hall and back, the middle door, sign out and in again.
- Also run with "reduce motion" on, with 3D switched off, and with the page-error and missing-file logs on.
- Code read: `v2/app/index.html`, `v2/app/royal/road.js`.
- Not measurable here: the real frame rate on a school Chromebook. This test computer has no graphics chip.

## What works (keep it)
- **No errors and no missing files:** none for any of the five people, at either size, with "reduce motion" or without 3D.
- **Sign-in:** coins to tap or type, a clear message for a wrong code and for a server that does not answer.
- **Keyboard:** Tab reaches Sign out, Start and the four halls; left/right and Enter walk him through a door.
- **"Reduce motion":** skips the walk and puts him at the doors at once.
- **No 3D:** a working page with the keypad and the halls as cards.
- **The look (after 2026-12-17):** rich gilt, white veined marble, walnut doors set in the stone, one-line carved names. Phones: one door at a time, swipe or arrows, a tap to go in.
- **Grown-ups:** their own buildings, the long walk only on the first sign-in of the day, any tap skips. Their daily jobs take 1–2 taps (table in `AUDIT-2026-12-16b.md`).
- **Speed:** the first screen comes after 1.7 MB.

## What is wrong, most serious first

### A. The point of it
1. **A palace in front of empty rooms.**
   - Of about 50 room tiles behind the doors, 5 work: The Canteen, The Bank, The Store, Locked prizes, Talk to my Rebbe. The other 45 say "Coming to 2.0".
   - `lessons/LESSONS.json` is empty, as the HoS asked ("don't add any lessons to it yet until we authorize").
   - The 2.0 pieces already built (K Kriyah, K Numbers, the Math engine, the rest on `claude/v2-all`) have no door here.
   - So a boy who walks in finds nothing to learn. The front door is finished; the house is not.
   - **HOS QUESTION:** which first pieces go in (for example K Kriyah for K, the Grade 1–3 Math lessons)?
2. **Today's lesson is not the front of the screen.**
   - The vision: the middle door is today's lesson, with the one gold Start. Today there is no Start on the screen (taken off 2026-12-13, "We don't need that").
   - The middle door's name says "My Learning", and with no lesson today it opens the My Learning hall.
   - A boy has no way to see that something is waiting for him today, or what it is.
3. **The full walk every time.**
   - Each boy sign-in plays the whole arrival, about 7 seconds from his code to the doors. Walking into a hall is about 5 more.
   - Boys sign in many times a day; grown-ups already get the short walk after the first time each day.
   - From his code to the first useful screen is about 12–15 seconds.
4. **Kindergarten and Grade 1 are not built.** The vision (and the 1.0 rule `tests/lib/k1home.js`) says K–1 boys get only their own path of real games, in skill order. In 2.0 a K–1 boy gets the same palace as a Grade 8 boy.
5. **Two different palaces.**
   - The sign-in is one painting: a domed palace with blue banners and one big door. The zoom goes "into this building", and he arrives at a different palace (five doors, tall gold dome, different front).
   - It breaks the feeling the HoS asked for ("it just looks like we're walking into the real palace").

### B. The look and the feel
6. **The names are too small to read on a Chromebook.**
   - From where he stands, the carved door names are about 9–10 pixels tall. A Grade 2 boy cannot read them.
   - Nothing tells him to tap a door: the soft glow comes only when a mouse moves over one. On a touch Chromebook there is no sign at all.
7. **The palace stands still.** Once he arrives nothing moves except small glints: no banners waving, no birds, no fountain spray, no light passing over the stone. Ari stands small and still. It is a picture, not a place.
8. **The lawns look cheap:** flat, bright lime-green bands beside a painted palace. The floor in front of the side doors is plain white.
9. **Phone:** the round arrows appear during the sign-in zoom and the walk, on top of the gold coins. They should appear only when he stands at the doors. The greeting and money badge sit over the top of the palace.
10. **No 3D looks plain:** a small white keypad card and plain list cards. The vision says nothing on screen is a plain shape.
11. **Sound:** one small tone. No door, no footsteps, no music in the hall. Midbar Dash's feel comes from sound as much as from the picture.

### C. How it is built
12. **Hard to change safely.**
   - `index.html` is 200 KB in one file: boys' home, staff tools, parent tools and the made-up preview school. `road.js` is 90 KB.
   - 47 lines are over 400 characters long.
   - The doorways, name bands and 48 sparkle points are measured by hand in pixels of one palace picture. A new picture (order 9, sent 2026-12-14 and never arrived) means measuring all of it again.
13. **Not yet measured:** the frame rate on a real school Chromebook. Measure it on one before go-live.
14. **Safety, to check:** staff and parents sign in on the same 4-digit pad as boys. Check that the 1.0 server slows down or blocks repeated wrong codes. A refresh signs him out (right for shared Chromebooks).

## What waits on whom
- On the HoS: which first lessons and games go behind the doors (1); whether today's lesson gets its gold Start back on the screen (2); what the K–1 path holds (4).
- On pictures: a sign-in painting of the same palace (5), or no painting at all (see the prompt); lawn and floor pictures (8).
- On nobody: 3, 6, 7, 9, 10, 11, 12.

## The HoS's decisions (2026-12-18)
- **1, empty rooms:** not a problem. The core curriculum comes first; each room is moved over from 1.0 one at a time, with its own thought. Nobody uses 2.0 yet.
- **2, today's lesson:** yes. The Morning Door, and inside My Learning a "Start here": the work his teacher assigned (core, electives, vocational) lit up, and he chooses which to do first.
- **3, the full walk:** keep it for boys, every time ("he's walking into his own decision to go to school ... He's making choices"). Staff get in fast.
- **4, K–1:** yes. A new castle with a Kindergarten and Grade 1 face, and the garden path.
- **5, two palaces:** intended. The front gate first, then the real palace.
- **6–14:** fix all of them. The learning places should be gardens, borrowing from the Kriyah Kingdom art.
- **Locks on doors:** not now; decide later if boys take advantage.
- The work is split into five lanes for several builders: `PROMPT-ROYAL-ROAD-NEXT.md`.
- **2026-12-18, the HoS's answers:**
  - **My Learning:** three kinds of work. Core (he has to do it today: writing, math, reading and what the teacher marks core) carries a soft golden halo or a faint arrow, never a gold Start, and he does the core pieces in any order. Add-ons the teacher chose: he can do them. The rest (electives and other things): his to pick. The teacher marks each piece core or add-on.
  - **Sign-in:** a 5-year-old signs in with the same number coins ("learn their numbers as the most basic entry").
  - **Wrong codes:** do not block repeated wrong codes for now.

