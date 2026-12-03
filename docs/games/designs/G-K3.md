# G-K3: the kriyah track (design and plan, master prompt 2.0, gate 1)

**The HoS (2026-12-03):** "we definitely want to do Kriya. We just don't want to get bogged down with Kriya ... it's a different work. We're going to have to do recording ... The Kriya stuff are very, very important." And: "The Kriya should definitely be a focus ... get work done already."

**One line:** kriyah practice is **Midbar Dash** (already built, pull requests tashbar-baltimore/tashbar-app#925 and tashbar-baltimore/tashbar-app#958, on `hold`): he runs through the midbar and steers through the gate whose Hebrew he heard or read; reading it right IS the move that opens the gate. This track does not start a second kriyah game. It finishes Midbar Dash, brings it up to master prompt 2.0, and gets the rebbe's recordings in.

## The rungs (the kriyah ladder, in its order, from `src/CurriculumIndex.js`) and where each is practised

| Rung | Lessons (teaching) | Midbar Dash | Needs recordings? |
|---|---|---|---|
| LK.KRI.L01.01 | Aleph-Beis 1-2: א to י | World 1, Aleph-Beis Oasis | yes (Part 1) |
| LK.KRI.L01.02 | Aleph-Beis 3-6: כּ to ת | World 1 | yes |
| LK.KRI.L01.03 | Aleph-Beis 7: the final letters | World 1 | yes |
| LK.KRI.L01.04 | Aleph-Beis 8: the whole Aleph-Beis (look-alikes) | World 1 | yes |
| LK.KRI.L01.05 | Dot Letters 1-3 | World 1 | yes |
| LK.KRI.L01.06 | Nekudos 1-2: Kometz, Patach | World 2, Nekudos Canyon | yes (Parts 2-3) |
| LK.KRI.L01.07 | Nekudos 3, 4, 7: Tzeirei, Segol, Chirik | World 2 | yes (Parts 3-4) |
| LK.KRI.L01.08 | Nekudos 6, 8: Cholam, Kubutz and Shuruk | World 2 | yes (Part 4) |
| LK.KRI.L02.01 | Nekudos 5: Sheva | World 2 | yes (Part 4) |
| LK.KRI.L02.02 | Blending 1-2: closed beats, two-beat words | World 3, Blending Bridge | yes (Part 5) |
| LK.KRI.L02.03 | Blending 3-4: the Vav's three jobs, quiet letters | World 3 | yes |
| LK.KRI.L02.04 | Nekudos 9: the Chatafim, and review | World 2 | yes |
| LK.KRI.L02.05 | Blending 5: the Dagesh in the middle | World 3 | yes |
| LK.KRI.L02.06 | Blending 6: first real words | World 3 | yes |
| LK.KRI.L03.01 | Kriyah 3-1: Kometz Katan | World 4, level W4.0 "The short o" (added 2026-12-03, from the lesson's own questions) | no |
| LK.KRI.L03.02-.06 | Sneaky Patach, Mapik Hei, Sheva in the middle, tricky dots, cold reading | World 4, Tricky Dunes | yes (Part 6) |
| LK.KRI.L03.07-.10 | Birchos Hashachar, Shema, Shemoneh Esrei, phrase reading | World 5, Siddur Springs (safe forms ה׳, אֱלֹקֵֽינוּ) | no |
| LK.KRI.L04.01-.07 | Torah reading: the beat, tune marks, glued words, the tent mark, kings and servants, hear-look-fix, a new line | **no game: stays a lesson** (HoS 2026-12-03: "leave it off ... Leave it as a lesson") | no |

World 6 (Chumash Camp, LK.CHU) is Chumash words, not kriyah: it overlaps row G-K2 (The Star Chart). Decide before G-K2 starts (OPEN 4).

## What Midbar Dash already meets, and what 2.0 still asks (the work list)

Already there: the answer is the move (hear it, steer through it); errorless first meeting, spacing over days, strength on two different days; look-alikes and sound-twins handled; a story (the storm, freeing his friends, Zeidy Shlomo); worlds, Great Gates, a Fix-It Tent for the boy who struggles; Calm run; the rebbe's view; a look harness `tools/screens/midbar-dash.js` (the model 2.0 names); two fresh reviews (answers 5; others 4); no computer voice ever says Hebrew.

Still to do, in this order (each its own pull request on top of #925/#958, which keep `hold` until the HoS says yes):
1. DONE 2026-12-03 (ae20a325, fe10fe73). **Bring it up to date with main** (`clash`): merging main into `claude/exciting-mayer-4sdbgr` meets 11 conflicts (`art/CATALOG.md`, `src/ClassMode.html`, `src/ClassesBucket.js`, `src/Photos.js`, `src/ShCity.html`, `src/Speed.js`, `src/StaffClasses.html`, `src/StaffGrid.js`, `src/StaffHome.html`, `tests/run.js`, `tools/screens/staff.js`). Main has since changed these by One Door (old screens removed), "nothing is a reward" (#1273: the Pavilion is open all day; Midbar Dash's "opens when his work is done" must go) and "a teacher can give a game" (#1280: use that, not Midbar Dash's own bucket button). Keep main's side and re-attach Midbar Dash to the new doors.
2. DONE 2026-12-03 (c9ff6609; the staff ladder page gcLadder does not exist on main yet). **On the ladder (2.0 Part 1 item 3, B11):** evidence under the real rung ids (`LK.KRI.L01.01` ...), not `KRI.DASH.*`; each level names its rung; the levels show on the staff ladder (`gcLadder`); the Done screen of a kriyah lesson opens the level for that rung; today's list and Independent Study open it the same way as every game.
3. DONE 2026-12-03 (c9ff6609, src/GameDash.js). **Money and mastery by the game core (L1):** pay through `src/GameCore.js` rules (10 cents, $1 per 10 in a row, $3 per new best, the $25 daily cap shared with every game), not `msCheckPay_`; mastery = 90% at target speed on two days, or the Great Gate.
4. ~~**Add the missing rung** LK.KRI.L03.01 (Kometz Katan) to World 4~~ DONE 2026-12-03 (d4adfe8b): W4.0.
5. **The look (Part 2b, B12):** Midbar Dash is a painted 2D world (PixiJS). The HoS picks the look once (G-KIT gate 0: a 3D world or a painted world). Midbar Dash is a ready example of the painted kind; if he picks 3D, Midbar Dash keeps its look until the kit can carry it (OPEN 2).
6. **The recordings** (below), then the HoS's look page (gate 6) and his yes.

## The recordings (the one thing only the HoS can do)
Rabbi Khaver records every Hebrew sound (our havara is Litvish; no computer voice ever says one). The script is `docs/games/midbar-dash-recordings.md` on `claude/exciting-mayer-4sdbgr`: Part 1 letter names (32), Part 2 nekuda names and vowel sounds, Part 3 sounds with Kometz, Patach, Tzeirei, Segol (76), Part 4 sounds with Chirik, Cholam, Kubutz, Sheva (76), Part 5 World 3 words (56), Part 6 World 4 words (12). He got the list and step-by-step instructions by email on 2026-11-30 and 2026-12-01. **How:** one phone recording per part, about 2 seconds of quiet between items; `node tools/midbar-dash-clips.js` cuts, checks the count, trims and evens out each clip and writes `art/sounds/md-*.mp3` with catalog rows. Worlds 5 and 6 need no recordings and can go first.

## Kodesh rules (L3)
No Divine Name (ה׳, אֱלֹקֵֽינוּ); no pasuk with it. The letters are never shot, smashed, stepped on or dropped: a gate he misses fades gently where it stands; the boy runs, the letters stay still on their stones. "REVIEW: Kodesh game (HoS)" with every word: `docs/games/midbar-dash-proof.md`.

## Decided
- No second kriyah game: Midbar Dash is the kriyah game, finished and brought up to 2.0 (it already covers ladder levels 1 to 3; starting over would waste days of work and the HoS's earlier feedback).
- Torah reading (LK.KRI.L04.01-.07, the beat and the tune marks) stays a lesson; no game for now (HoS 2026-12-03). The game's last kriyah rung is LK.KRI.L03.10.
- Worlds 5 and 6 (no recordings needed) can reach boys first, once the HoS says yes.
- The HoS's earlier Midbar Dash feedback (2026-11-30 and 2026-12-01: the challenge, the mission, not the same run twice, the honey, stakes) goes on the TASTE LIST, so every game gets it.

## Open (for the HoS)
1. The recordings: when can they be made (or may another rebbe with the same havara record them)?
2. The look: Midbar Dash is painted 2D; does it keep its look whatever G-KIT's look sample decides?
3. ~~Torah reading (LK.KRI.L04)~~ Answered 2026-12-03: stays a lesson, no game for now.
4. World 6 (Chumash words) or The Star Chart (G-K2) for shorashim and milim: which one?
