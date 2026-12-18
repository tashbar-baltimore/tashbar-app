# The listener: a tool that hears a child read (plan)

HoS 2026-12-15: children will mostly use Kriyah Kingdom alone, so "we need to build and train it".

## Why build our own
- General Hebrew speech recognition (Google, Microsoft, apps built on them) is made for Israeli
  Hebrew: it says Kometz and Pasach the same and has no Sav, so it cannot hear the mistakes we care
  about. It also forces what it hears into real words (no made-up words) and is built on adult voices.
- Research on children's reading in other languages is at the screening stage (Dutch study: best F1
  about 0.5 for reading mistakes; Polish children: F1 0.67, recall about 61%).
- Our job is much narrower: we always know what he should say and the few likely mistakes
  (the look-alikes), so the listener only has to choose among about four answers.

## Steps
1. **Record (built, in `kriah-site/`).** Each item he reads in practice is a short clip, saved with the
   adult's tap as its mark and no name: Storage `clips/<random id>`, details in Firestore `clips/`.
   The app can only add clips; nobody can read them from the app. Rules tested: `tests/rules.test.js`,
   `tests/storage.test.js`. (The school's own tool will export them for training.)
2. **Test early (when the rebbe's recordings arrive).** Check whether open listening models can tell
   look-alikes apart (בָּ/כָּ, Kometz/Pasach) on his clean recordings.
3. **Train (after a few thousand marked children's clips with `voice.train`).** Export with no names,
   train the chooser, measure it against the rebbeim's marks.
4. **Switch on piece by piece.** Only items where it agrees with the rebbeim about 95% of the time,
   letters and nekudos first. Everything else stays with a person.

## Chatter in a clip (HoS 2026-12-18: "a lot of just chatter and having to inspire the kid to read ... set it up however you think is the most effective way")
- A clip still holds everything said while the card is up (at most 20 seconds; a longer one is not kept).
- Each clip also saves `talk`: when someone was talking, as start and end times in ms (at most 12 stretches; `voice.js` talkWatch). Talk while the General speaks is not counted.
- Training uses only the LAST talk stretch before the adult's tap: that is almost always the boy's reading, after the coaxing.
- Training skips a clip with no talk, or with more than 4 stretches (mostly chatter), and a last stretch shorter than 0.2 s or longer than 6 s.
- A rebbe listens to a small random sample of the cut pieces before any training, to check that the rule picks the boy's reading.

## Decided by the HoS (2026-12-15)
- Recording is on for everyone who signs in (said on the sign-in screen, like "this call is recorded").
- A recording carries no child, account or class: only the item, what he should say and the adult's mark.
- Recordings are kept as long as needed to build the listener. The goal: a child talks into his device
  alone, and it tells him whether he read it right.

## Still open
- The wording on the sign-in screen, checked by whoever handles the school's privacy notices.
