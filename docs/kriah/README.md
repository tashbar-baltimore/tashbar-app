# Kriah checkup and daily practice (the practical page)

HoS 2026-12-14: "Don't put anything yet into 2.0 ... make it a very practical job." One page, `index.html`, used by a parent or rebbe sitting next to a boy:
- **Checkup** (about 85 items, 10 minutes, bottom up; a section is skipped when the one under it was mostly wrong): letters, nekudos, no-page sound tasks, letter + nekudah, words (made-up words built from rules, so he cannot know them by heart, beside real siddur words).
- He reads aloud; the adult taps Right or what went wrong (look-alike, which one; nekudah; pieces not put together; guessed; order; stuck). The tap also times him.
- **Gap map:** the top hole with its evidence, what it means, the fix and a 2-minute "tonight"; each step's bar; every letter and nekudah as a green/yellow/red tile.
- **Today's practice:** warm-up, due reviews (spaced 1, 2, 4, 7, 14, 30 days), the fix for the top hole, a little new (none while he is forgetting), an easy last one. **One-minute race** with his best.
- **The ladder, in order** (added 2026-12-14, HoS: "only add in the sensible ladder way"): hearing sounds, letters, nekudos, one beat, two beats, closed beats, Sheva at the start, long words, siddur words; then the reading rules one at a time (quiet Sheva in the middle, Vav's three jobs, Yud after Chirik/Tzeirei, quiet letters at the end, Chataf, a dot that works twice, Pasach at the end, Kometz Katan); then siddur phrases and whole lines; and meaning as a second track that opens once siddur words are solid (common words, letters on the front, endings, the shoresh). New things come only from the lowest step not finished; each new rule opens with an "I do" card. The checkup places a boy: a step he got fully right counts as finished.
- Saved only in that browser, per first name. No server, no audio, no art.

Checked: a made-up boy who mixes ב/כ and Kometz/Pasach is found after the checkup and drilled each day; a boy who reads well but does not know meanings is found and placed at the reading rules; a boy with no problem gets no alarm (script: a Playwright run in the session scratchpad, not kept). Later ideas, not started: `PLAN-LATER.md`; the first brain and its 90 made-up boys: `BRAIN.md`, `*-v0.js`.

## Recordings (HoS 2026-12-15: "We'll record our own with a rebbe")
- `RECORDING-SCRIPT.html`: what the rebbe reads: 382 lines in 26 short parts (sounds that are the same are read once), with how to record on a phone. Made by `python3 docs/kriah/make_script.py` from `RECORDINGS.csv`.
- `CLIPS.csv`: which clip (p01-01.mp3 ...) each item plays.
- `cut_recordings.py PARTS_FOLDER OUT_FOLDER`: cuts each part at the pauses into clips, evens the loudness, and refuses a part whose count of sounds does not match its lines (tested on made-up recordings).
- Next: when the clips are in, the page gets a "Hear it" button (published together with the clips).
