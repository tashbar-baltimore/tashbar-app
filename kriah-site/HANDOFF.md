# Kriyah Kingdom: handoff (2026-12-15)

## Done
- Site in `kriah-site/` (see README): sign-in, my boys, class view, privacy rules, ladder brain,
  plain-words marking with examples, ranks, the game (in a row, crown jewels, quest, stars, treasure room,
  sounds), always-on nameless recording, grown-ups' report behind a lock with signs worth checking.
- Research: `docs/kriah/reports/Hebrew letter and nekudah pegs.md` (a peg for every letter and nekudah).
- Preview (device-only mode): https://claude.ai/artifact/DaeJmzXf417vbLohcmUq9T

## Next step (HoS plan, in order)
3. Teach each letter and nekudah with its peg (picture built into the letter, faded; see, say, hear, write
   from memory), using the pegs report; pictures from `art/` and Pixabay with catalog rows; rebbe checks.
4. More game: the palace look (2.0 Royal Road art), palace rooms opening by rank.
5. Solo warm-ups (need the rebbe's recordings).

## Decided
- HoS: name Kriyah Kingdom, with ranks; for girls and boys later (son/daughter wording and pictures).
- HoS: adults tap for now; recording always on, agreed at sign-in, recordings carry no child.
- HoS: signs worth checking stay where a child does not see them by accident (grown-ups' lock).

## Waiting on the HoS
- Firebase project "kriyah-kingdom" (clicks in README), a rebbe for the review sheet, recordings and pegs,
  the school's Ashkenazi dialect (Cholam, Kometz), how long recordings are kept.

## Checks
node kriah-site/tests/play-local.js [pictures folder]
cd kriah-site && npx firebase emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/rules.test.js"   (also storage.test.js, play-cloud.js)
