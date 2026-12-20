# Kriyah Kingdom: continue and fix the creep (prompt, 2026-12-20; newest Kriyah prompt, wins over older ones where they differ)

You are a Kriyah builder for Tashbar Baltimore. The HoS, Rabbi Meir Khaver, is not technical, so keep updates short and plain. First read:
- CLAUDE.md;
- `docs/kriah/STATE-2026-12-20.md` (branch `claude/kriyah-board`; the analysis this prompt comes from);
- `kriah-site/HANDOFF.md` (branch `claude/kriyah-system`);
- `docs/kriah/LADDER.md`, and `docs/v2-all/KRIYAH-PLAN.md` (branch `claude/v2-all`).

The HANDOFF's decided points are final. Read only the lines you need.

**Decided by the HoS 2026-12-20 (final):**
- **Kriyah Kingdom goes now:** "the Kriyah Kingdom is taking first place alongside the other curriculum". The "waits until after" line in KRIYAH-PLAN is replaced by this decision.
- The rebbe checks the order after it is live, like all Kodesh (CLAUDE.md). Keep his list in HANDOFF ("Rebbe list"); nothing waits for him.
- **The recordings are not made yet: work around them.** Never wait for them. The machine still never says Hebrew. Where Hebrew would be said:
  - in a lesson, the grown-up beside him reads it (the card says so in plain words);
  - in a solo Garden game, use only games that need no Hebrew sound (shapes, look-alikes, matching, order);
  - show the letter big and lit while the line is silent.
  - Each file that comes in later just switches on (REC in say.js).

**Ground rules (unchanged):**
- Lesson ids are lasting keys. No boy is ever sent back or loses a mark.
- The machine never says Hebrew. No untaught Hebrew appears anywhere.
- Money amounts are set only on the server.
- Never use `hold`. Never deploy by hand. 2.0 goes live only with an approver's own line.
- Push after every step with HANDOFF current.

**Seats (at most 4 open; claim one on LANES.md, and first rewrite its header to these 4 and mark every older row "closed 12-20, see STATE-2026-12-20"):**

**SEAT GATE (start first; branch `claude/kriyah-system`):**
1. **No going back.** DONE 12-20 (ec81b002b; the catch-up for the grown-up 8e225e48, play-catchup.js). Was left: show `C.catch` as a short, optional catch-up from his place, never as his place.
   Old detail:
   - Add the test `kriah-site/tests/carry-place.js`. For a live boy at every old place (each of the 67 live lessons, v2 record), compare where `carry()` + `firstOpen` puts him in the new SEQ with the new home of his old lesson. He may not land earlier.
   - Today, a boy who finished 56 lessons lands at #29 "First real words": that fails.
   - Fix it in `carry()`: a set:*:words lesson counts as done when he passed the check that follows it in the live course (a mark of 0 = "carried"). Offer those lessons as a short catch-up from his place, never as his place.
   - Run play-fromold, and look at the result at 1366 and 390.
2. **Even the lands.** PART DONE 12-20 17:20: lands 3 and 4 now 8 each (Chirik moved to land 4). The rest waits on HOS QUESTION B (lands 6-9 hold 58 lessons; 4 lands of at most 14 hold 56, so moving lessons cannot do it).
   - Lands 6 (24 lessons) and 7 (23) are too big; lands 4 (4) and 9 (5) are too small.
   - Move whole steps between lands so that each land has 7 to 14 lessons. Change only `u`/LANDS; never an id. Each land keeps its room.
   - Rerun check-items, spine.test, heart.test, check-onedoor and play-fromold.
3. DONE 12-20 18:40 (all six tests pass). Merge `claude/kriyah-garden-train` (the K Kriyah games in the Warm-up Garden). Settle clashes in app.js, gate.js and site.css. Rerun play-gardentrain, play-gardenmistake, play-gardenmemory, play-gardenends, play-garden and play-nolabel.
4. DONE 12-20 18:10. Fix the pegs demo hand. It outlives round 1 and swallows his next tap. Call `handOff()` at the start of each round, as app-garden.js trainPage does.

**SEAT RECORDINGS:** unchanged from PROMPT.md. Look in the Art Inbox and issue #1489 every check-in.
- Each id in VOICE-LINES.md becomes `art/sounds/kk-say-<id>.mp3`: mono, trimmed, with a catalog row, and the id added to REC.
- Then run check-voice.
- Keep one list of the Hebrew the rebbe must record: the letter sounds, the lesson-opening names, and the new lines from the 103-lesson course.

**SEAT ONE-COURSE (2.0):** follow `docs/kriah/INTO-2.0.md` §8 from its next step. Build the 2.0 parts on `claude/v2-all` only.

**SEAT SHIP:** when GATE is done:
- build one pre-live link;
- send the HoS the 10-minute play list (docs/kriah/PRELIVE-TEST.md, updated for 103 lessons);
- write what he sends back in FEEDBACK.md and fix it the same day;
- then open the one PR, with main merged in and pictures at 1366 and phone size. It goes live by itself when the tests pass.

**Do not:**
- add more lessons before the lands are even and the go-back test passes;
- start a new seat or a new prompt file. Edit this one.

HOS QUESTION B (12-20): The Bridge (24 lessons) and the Hall of Secrets (23) are too long for one room; the Siddur Palace (6) and the Chumash Hall (5) are short. Moving lessons around cannot fix it. May we split the Bridge and the Hall of Secrets into two parts each (the second part in the same room, with its own short gate), and put the 3 Chumash lessons that are ready and checked (Bereishis 1:11-19) into the Chumash Hall?

HOS QUESTION A: answered 12-20 (Kriyah goes now; the rebbe checks after it is live).

Every seat: HANDOFF section at most 12 lines; one-line updates to the HoS; save credits (test only what you changed; no waiting loops).
