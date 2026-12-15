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
1. **Record (built, in `kriah-site/`).** With the parent's permission (`voice.rec`), each item he reads
   in practice is a short clip, saved with the adult's tap as its mark. Parents and his rebbe can hear
   and re-mark clips ("Hear him read"). A second permission (`voice.train`) allows using his clips,
   with no name, to build the listener. Clips: Storage `voice/<boy>/<clip>`, details in
   `boys/<boy>/clips`. Rules tested: `tests/rules.test.js`, `tests/storage.test.js`.
2. **Test early (when the rebbe's recordings arrive).** Check whether open listening models can tell
   look-alikes apart (בָּ/כָּ, Kometz/Pasach) on his clean recordings.
3. **Train (after a few thousand marked children's clips with `voice.train`).** Export with no names,
   train the chooser, measure it against the rebbeim's marks.
4. **Switch on piece by piece.** Only items where it agrees with the rebbeim about 95% of the time,
   letters and nekudos first. Everything else stays with a person.

## Open questions for the HoS
- How long recordings are kept (suggestion: until the parent erases them, or 2 years).
- The wording of the permission screen, checked by whoever handles the school's privacy notices.
