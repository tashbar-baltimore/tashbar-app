# The Royal Gate: the front door of Kriyah Kingdom

**A plan for the HoS, 2026-12-15. Status: a proposal. Nothing here changes `BLUEPRINT.md`. Every part of it serves the blueprint's 5 parts and its 4 doors.**

**What the HoS asked, in his words:** "a very comprehensive, very ambitious, very large plan ... for the front door of the Kriya Kingdom. This front door is going to be the thing that loops, that links, that hooks all the kids to come into ... different palaces, different castles, different checkpoints ... the same way we have on the Royal Road ... you shoot those gold coins ... and then it opens up the door. With each level, it's a new place, a new castle ... beautiful and breathtaking and soaring and magnificent and larger than life."

## The idea in one breath

A child does not open a reading app. He walks up a golden road to a kingdom that is *his*. He taps his secret gold coins, the great doors swing open, and inside he sees his own kingdom map. Every castle on the map is a stage of reading: the letters, the nekudos, the beats, the rules, the siddur, and at the top, the Throne Room of meaning. Each castle he reaches is a new place to see, with a new gate to open. He reads with Abba, Ima, a big brother or his rebbe beside him, and the kingdom grows with every letter he truly knows. He never sees another child's score. He only sees how far *he* has come, and he wants to come back tomorrow.

## What we keep from the Royal Road, and what is new

The Royal Road (2.0's 3D home, branch `claude/sweet-euler-2m2yex`, `v2/app/royal/road.js`) already does these things beautifully. We take the same engine and the same feeling:

- **The walk up the avenue.** A painted boy walks up a marble road to a great gate. The camera follows him.
- **The gold-coin key.** Gold coins float in front of the gate. He taps them; each one spins, and a spark flies up and lights a jewel on the gate. When the code is complete, the jewels flash, the light glows and the doors swing in.
- **Doors that are the buttons.** Each door is the way in: tap it, he runs through, the doors open on the room behind.
- **Grown-ups on their own walkway.** On the Royal Road, staff and parents go to their own wings at the side of the plaza. Here the grown-ups' wing is the same idea.
- **The room ring.** Behind a door, the room's choices float on a slow turning ring.
- **Lite mode.** On small or slow screens it draws a lighter version, and with "reduce motion" it skips straight to the end.

**What is new for Kriyah Kingdom:**

1. **The coins are a reading key, not a number code.** A 4-year-old cannot remember "4721". So each child's secret code is **4 memory pictures** from the Aleph-Beis poster (for example the watermelon, the crown, the shofar and the candle). Each coin shows a poster picture. Every time he signs in, he is practicing his pegs.
2. **A kingdom with many castles, not one palace.** The road leads to a whole kingdom. Each castle is a new place with its own look, its own gate and its own opening moment.
3. **Families on one device.** Brothers share a tablet. At the gate, each boy taps his own **shield** (his colour and his chosen animal or picture), then his own coins.
4. **The person sitting with him has a seat at the gate.** Before reading starts: "Who is reading with you today?" Abba, Ima, Bubby, Zeidy, a brother, a tutor, the rebbe. This matters, because reading only counts with a grown-up beside him (blueprint part 5).

## The journey: one kingdom, seven castles

The kingdom map *is* the reading ladder in `brain.js`. A boy never jumps ahead; each castle opens when the one before it is solid. The map shows his road winding up a green valley to the palace on the mountain.

| # | Castle | What he learns there (steps in brain.js) | What it looks like | Its gate opens when |
|---|---|---|---|---|
| 1 | **The Listening Garden** | Hearing sounds (no page) | A garden of bells and birds by the first gate | He hears and claps the beats |
| 2 | **The Letter Fortress** | All 32 letters | A fortress with 32 windows; each window lights with its poster picture when he knows that letter | Every letter is solid |
| 3 | **The Nekudos Tower** | The nekudos | A tall tower; each floor is a nekudah, built from its own picture (the blue T, the eggs, the pea) | Every nekudah is solid |
| 4 | **The Bridge of Beats** | One beat, two beats, closed beats, Sheva at the start, long words | A long stone bridge over a river; one stone is laid for each kind of beat he reads | He reads two-beat and closed words well |
| 5 | **The Hall of Secrets** | The reading rules: quiet Sheva, the three jobs of Vav, quiet Yud, quiet letters at the end, Chataf, the dot that works twice, Pasach at the end, Kometz Katan | A palace of locked doors. Each rule is a door with a riddle. He learns the secret and the door opens forever | Each rule is solid (one door at a time) |
| 6 | **The Siddur Palace** | Siddur phrases, whole siddur lines | A shining shul-like hall with a great Aron and windows of light; the lines he reads light up the walls | He reads whole siddur lines smoothly |
| 7 | **The Throne Room** | Meaning: siddur words, letters on the front, endings, the shoresh | The top of the mountain: the throne, the crown, the view over the whole kingdom he built | Meaning steps solid. He is crowned **Prince of the Kingdom** |

**The ranks ride with the castles** (the blueprint's ranks, unchanged): King's Guest at the first gate, Gatekeeper at the Letter Fortress, Palace Guard at the Nekudos Tower, Captain of the Guard at the Bridge of Beats, Royal Advisor in the Hall of Secrets and the Siddur Palace, Prince of the Kingdom in the Throne Room.

## The opening of a new castle: the moment he will remember

This is the heart of the hook. It happens only a few times in a child's whole journey, so it should be **huge**:

1. The road reaches a new castle he has never seen. It stands closed, with music low and fog at its feet.
2. On its gate are **the very letters or nekudos he just mastered**, carved in gold. The guide says: "These are yours now. Read them, and the gate will open."
3. He reads them aloud to the grown-up beside him, one by one. As each is read, a gold coin flies from his bag into the gate and it lights.
4. The last one: trumpets, the doors swing open, light pours out, and the camera sweeps up and over the new castle and its new land.
5. His **new rank**: the guide places the new badge on him. The grown-up gets a certificate to print and hang on the fridge, and (if they want) a short message to send the rebbe and the family.
6. The map pulls back: he sees how far up the mountain he has come.

The gate is opened with what he already knows, so it is a celebration, not a test. Only the reading with the grown-up beside him counts (blueprint part 5).

## Every day at the gate: the 10-minute loop

What a child sees, every day, in order:

1. **The road and the gate.** A short, beautiful walk (3 seconds; tap to skip). Brothers pick their shield.
2. **The coins.** His 4 picture coins. Wrong coin? A soft "Try again" and the coins shuffle. Never locked out.
3. **"Who is reading with you today?"** One tap.
4. **The courtyard.** One big gold door: **"Read with Abba"** (or whoever is with him), today's 10 minutes. On the sides:
   - **The Warm-up Garden** (alone): Build the word, Which picture?, tracing. Never counted as reading.
   - **The Library Tower:** books and pages he can read, only with letters he knows.
   - **The Jewel Treasury:** his crown jewels, one for every letter, nekudah and word that became solid.
   - **The Map Room:** the whole kingdom, where he is on it.
5. **Reading** (the lesson already built: the 3-part drill, pegs, the grown-up taps).
6. **The ending.** Always on a win. Stars, new jewels fly into the treasury, and one sentence the grown-up says out loud: "Today you learned Kometz!"
7. **Back on the map.** His little figure takes a step up the road toward the next castle, so he can see the next gate coming.

**What brings him back tomorrow** (all gentle, none of it pressure):

- **Lanterns in his window:** one lantern lights for each day he reads. Shabbos and Yom Tov are never counted against him; the lanterns simply wait.
- **The next gate is always in view** on the map, with how many jewels are left until it opens ("3 more letters!").
- **The guide greets him by his shield** and remembers yesterday: "Yesterday you got Ches. Let's see if it's still there!"
- **The Shabbos crown:** on Friday, the parent gets a one-line summary to say at the Shabbos table: "This week Moshe learned Ches and Tes and read 40 new words." The child hears his own success in front of his family.

## The family: parents, siblings and recording

- **One family device, many children.** Each child has his own shield, coins, map and treasury. Nothing compares one brother to another.
- **The family lantern** (cooperative, never a race): the family's house on the map lights a window for every day *anyone* in the family read. Brothers build it together.
- **Big brothers can sit with little brothers.** A big brother can be the one beside him, and the big brother's reading time is his own.
- **Recording: "Then and now."** At the gate of each new castle, the app plays the recording of him reading at the *first* gate, then now. The parent hears the change; the child hears himself grow. This is the most powerful thing we have, and it is already possible with the recording that is live.
- **Recordings stay private.** Only the family and his rebbe can hear them. A parent may share a "Then and now" recording (HoS 2026-12-16: yes), one recording at a time.

## The four doors (blueprint), as wings of the palace

Like the Royal Road's wings, grown-ups walk a different path:

- **The child:** the golden road and the castles.
- **Whoever sits with him:** the seat at the gate, and the tap-pad during reading (the "royal scepter").
- **The parent:** the **Parent's Study** wing: his card, his recordings, the one thing to do at home this week, the join code for a tutor.
- **The rebbe and school:** the **Rebbe's Hall** (group lesson, class page) and the **Principal's Tower** (school page). Plain and fast, no game. Grown-up screens never show coins or rewards.

## The guide: the General, and the boy: Yanky (HoS 2026-12-16)

**The General** leads every boy through the kingdom. HoS: "someone like the general ... very courageous and cool ... commands respect and coolness, and you want to listen to him and you want to do what he says."
- A tall, strong, kind Jewish general: short dark beard, black velvet kippah, tzitzis, a crimson royal coat with gold, a dark-blue cape, a gold commander's staff (never a weapon).
- He speaks in short, sure commands (2-4 words on screen; his voice says the rest): "Forward!", "Read it to me.", "That's my soldier!"
- He kneels down to talk when a boy finds something hard, and salutes him when he wins.
- His voice should be a real rebbe's voice (the voice recordings already on the next-steps list).

**Yanky** is the new boy of Kriyah Kingdom (HoS: "Someone awesome, someone very lovable"): about 6, a huge gap-toothed grin, freckles, curly peyos, a royal-blue kippah, a short crimson cape and red sneakers. He walks the golden road, pushes open the gates and cheers. (His name can be changed any time.)

## Pictures and sound we need

What we already have and will reuse: the Aleph-Beis poster pictures (`abp-*`), the castle badge (`core-gm-castle`), the Royal Road's sky and garden pieces, coin sounds (`sfx-coin-*`).

**Picture order KRIAH-GATE-1 (30 pictures), sent to the HoS's image account 2026-12-16: `orders/KRIAH-GATE-1.md`.** Each one: painted storybook style matching the poster, boys and men only, no writing in the picture, warm and bright.

1. The kingdom map: a green valley, a road winding up to a palace on a mountain, seven castles along it (one wide picture, plus each castle as its own layer).
2. The golden road and the great front gate (wide, for the 3D walk).
3. The courtyard inside the gate, with one large gold door and four side doors.
4-10. The seven castles, each from the outside, closed and then open (14 pictures).
11. The General: a reference sheet and a sheet of poses.
12. Yanky: a reference sheet, walking frames and a sheet of poses.
13. The six rank badges.
14. Shields for brothers: 12 shield designs (animals and pictures).
15. The jewel treasury room.

**Sounds:** trumpets for a new gate, chimes for each coin, a soft walk-up melody, the new-rank fanfare. A short musical theme for the kingdom.

## Built for tens of thousands of children

- **Opens fast on a cheap phone or a school Chromebook.** The 3D walk is only the front; a painted 2D version is used automatically on small or slow devices, and the reading itself is always light.
- **Never blocks reading.** If the 3D fails, he goes straight to the courtyard. Every animation can be skipped with one tap.
- **Works in Hebrew and English** for the grown-ups' words; the child's words stay at 2-4 per screen.
- **Costs stay small:** recordings are kept short, and only the ones that matter are kept (the first one, one a week, and each new gate).
- **Privacy:** no child's real name is needed. A shield and a first name or nickname are enough.

## The build order

Each step is finished, looked at as a child at phone and Chromebook size, and then goes live by itself when the tests pass.

1. **The gate and the courtyard (2D painted).** Shields for brothers, the 4 picture coins, "Who is reading with you?", the courtyard with one gold door. Uses pictures we already have.
2. **The kingdom map** with the seven castles, his place on the road, the lanterns and the next gate in view.
3. **The opening of a new castle:** the gate ceremony, new rank, certificate, "Then and now" recording.
4. **The picture order KRIAH-GATE-1**, sent as soon as you say yes, and each picture placed as it arrives.
5. **The 3D golden road:** the Royal Road engine carried over, with the Kriyah gate, the coin seal and the castles in 3D.
6. **The Shabbos crown and the family lantern.**
7. **The General's voice**, once the rebbe's recordings are made.
8. **The Library Tower and Jewel Treasury** rebuilt as real rooms.

## Decided by the HoS (2026-12-16)

- The guide is **the General**, courageous and cool.
- A **new boy**, Yanky, just for Kriyah Kingdom.
- Parents **may share** a "Then and now" recording.
- The castle picture order **is sent** to the HoS's image account.
- Pictures: "much larger than life and incredible and so stunning and breathtaking."
