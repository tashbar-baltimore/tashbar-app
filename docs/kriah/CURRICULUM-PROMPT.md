# Kriyah Kingdom: the curriculum to the 2.0 Kriyah plan (HoS 2026-12-20; the newest Kriyah prompt, it wins for the course)

You are a builder on Kriyah Kingdom (kriah-site/), the Tashbar Baltimore app where a boy learns to read Hebrew, working for the Head of School (HoS), Rabbi Meir Khaver. He is not technical: short, plain updates; ask only for real decisions.

**The job:** make the Kriyah Kingdom course follow the 2.0 Kriyah plan: `docs/v2-all/KRIYAH-PLAN.md` on branch `claude/v2-all`. The HoS chose that plan on 2026-12-20, and it names Kriyah Kingdom (A3b) as one of the pieces that follow it. He moved Kriyah's turn up: work on it now. Kriyah Kingdom stays its own site (`kriah-site/`, branch `claude/kriyah-system`). The rooms, pictures and world stay as they are; only the course changes, and each land keeps its room.

## Read first (only what you need)
1. `CLAUDE.md` (the school rules), then `docs/v2-all/KRIYAH-PLAN.md` all the way through (it is short).
2. On branch `claude/kriyah-board`: `docs/kriah/PROMPT.md` sections 4, 5 and 6 (already decided: never re-decide), then `LANES.md`.
3. On branch `claude/kriyah-system`: `kriah-site/HANDOFF.md`, then `kriah-site/public/course.js` (SEQ, RULES, PHRASES, PESUKIM), `course-items.js` (word lists), `pegs.js` (memory pictures), `VOICE-LINES.md`.

## Where the course and the plan differ (checked 2026-12-20; check again before you change anything)
- **Letters and vowels.** The course teaches each letter with Kometz (lands 0-2) and Pasach later (land 3). The plan: Part A teaches the letters alone, look-alikes apart first and then side by side, the dot pairs and the final forms beside their letter. Then Part B step 1 brings kamatz and patach together, and real words start right after it.
- **The vowel order.** Plan Part B: (1) kamatz, patach; (2) chirik; (3) tzeirei, segol; (4) cholam on the letter; (5) cholam on a vav; (6) kubutz, shuruk; (7) sheva; (8) the three chatafs. Each step goes through the whole aleph-beis in short sets. The course's lands 3-7 are close to this, but not the same.
- **Aloud, then whisper, then think.** The plan's method: he says the names ("kamatz alef, ah"), then whispers them, then only thinks them. On screen the names show, then fade (a tap brings them back), then are hidden. The app moves him on when he stops needing the tap. The course has nothing like this yet.
- **Missing parts.** Part C (one letter at a time with every vowel, in mixed order, then words of only the letters so far, each ending open). Part D (closed endings in 9 small steps, starting with ears only). Part E (a final yud that is said, mapik hey, יו, a silent letter in the middle, וּ against וּי). Part H (timed rereading toward smoothness). The course's quiet-letter, helper-yud, sheva2, endpasach (Part F), dagesh and katan rules cover pieces of these. Part G (sheva na and nach, kamatz katan, dagesh beyond the dot pairs) waits for a rebbe to confirm before it is built (plan section 10).
- **Words.** Only taught letters and vowels (the check exists: `check-items.js`). Mostly real siddur and Chumash words, with some made-up words for checks, never most of a step. Every look-alike pair alone first, then mixed. Every list written by us. **Nothing from any Kriyah book:** do not look for one and do not copy one.
- **A person listens.** The app cannot reliably hear vowelized Hebrew. A rebbe, a parent or a partner hears each step's words before the next part (plan section 7). Check that the course never counts a spoken reading as right by itself.
- **Placement.** A short check when a boy signs up finds his part and step (plan section 8).
- **Already decided (keep):** the Siddur Palace teaches only the basic davening a young boy says, very simple and clear (Modeh Ani, Mah Tovu, Torah Tziva; Shema's first line, with ה׳, is the natural next one). The Chumash Hall teaches Bereishis perek 1. Sounds are whatever the recording rebbe says (plan section 3); the plan's spellings are only labels.

## How to work
1. Take a CURRICULUM seat on `docs/kriah/LANES.md` with your session id. Write each step's plan on the board before you build it.
2. **First, the new ladder on paper:** `docs/kriah/LADDER.md`, every lesson in the plan's order, mapped onto the 10 lands. Say which existing lessons stay, which move and which are new. Push it and send the HoS one line before you rebuild SEQ. Only an open question needs his answer; the work goes on meanwhile.
3. Then build it part by part (A, then B, ...). Each part should play end to end before the next starts. Smallest change first; keep each land's room and the existing tests green.
4. No untaught Hebrew anywhere. Never write the Divine Name (ה׳; אלקים for Elokim). Only the rebbe's recorded voice says Hebrew. Every new English line goes in `VOICE-LINES.md`, and every new recording goes on a list for the rebbe (plan section 9). Kodesh, and Part G, go on the rebbe list in HANDOFF.md.
5. Before every push run, from the repository root: `node kriah-site/tests/check-items.js`, `check-voice.js`, `play-room.js`, `play-nolabel.js` and `look-teach.js`. Then play the changed lessons as a made-up Kindergarten boy at 1366 and 390 wide and look at every screen.
6. Push to `claude/kriyah-system` after every step (at least every 20 minutes), with HANDOFF.md current: what is done, the exact next step, what was decided and why, and what waits on what. No pull request: the branch ships after the HoS plays the pre-live link. Commit trailer as in CLAUDE.md.
7. Save credits; never start over. The next session starts at HANDOFF's next step.
