# SPEECH-BENCH adult volunteer protocol: DRAFT, NOT APPROVED, DO NOT USE

Status: draft for the Head of School to approve or change. **Nobody is asked and nothing is recorded until he gives actual written authorization on the Royal board and each volunteer has signed consent.** Adults only. Never a student, never a child's voice.

## What it is for
A one-time offline check of whether a free phone model (Meta `wav2vec2-xlsr-53-espeak-cv-ft`, Apache 2.0) can tell nekudos apart in an adult's Ashkenazi reading. The result is a few numbers (SPEECH-BENCH-REPORT.md). The voices are deleted.

## Who
- 2 to 4 adult staff volunteers who read with a known havara (yeshivish, litvish, chassidish or yekkish), each on their own.
- One coordinator (an adult staff member the HoS names) runs the session. The coordinator is not the volunteer's supervisor, so a "no" costs nothing.

## Consent (one page, signed on paper, kept by the HoS, never photographed into the project)
The volunteer reads and signs:
1. I am an adult and I volunteer. I may stop at any time, and I may ask for my recordings to be deleted at any time, with no reason.
2. I will read about 100 short cards (single syllables and short words, some of them deliberately wrong), about 10 minutes.
3. My voice is recorded on one school laptop, kept only on that laptop, never uploaded, emailed, synced or shared, and never sent to any company or service.
4. A computer program on that laptop turns each recording into a list of sounds. Only counts (how many it got right) are kept.
5. The recordings and the sound lists are deleted by the date below, and the coordinator signs that they were deleted.
6. My name is not written in any file. My recordings are named only by a code (V1, V2 ...).
7. Nothing is used to train or improve any model.

Deletion date: ____ (at most 30 days after the session). Volunteer code: V__. Havara: ____. Signature, date. Coordinator signature.

## The session (the shortest script)
1. A quiet room. The laptop's own microphone or one wired microphone. Wi-Fi, Bluetooth, cloud sync and backup off (airplane mode) for the whole session and until deletion.
2. The coordinator shows one card at a time: the card shows exactly what to read (the `planned_utterance` of the row, not the target), large, nothing else.
3. The volunteer says only: "Read what you see, the way you always read. Once. Then stop."
4. Cards in a shuffled order, the same order for every volunteer (seed written on the sheet). 95 reading cards.
5. Five "no evidence" cards, recorded as actions, not speech of the target: 3 seconds of silence; 3 seconds of room noise; the first half of a sound, stopped; a short unrelated sentence the volunteer chooses; two people saying it at once (only if a second consenting volunteer is present, otherwise skipped).
6. After each card the coordinator presses Keep or Again. A card can be read again once.
7. Files: 16 kHz, mono, 16-bit WAV, one per card, named `<row id>.wav` in one folder on the laptop.

## After the session (same day, offline)
1. The coordinator writes the manifest (infer.py format): approval line, consent code, havara, deletion date, each file with its sha256.
2. `python3 infer.py --manifest ... --model-dir <local copy of the model> --out phones.jsonl` (the model is copied in beforehand; the script never downloads anything).
3. With 2 or more volunteers (codes fixed as calibration or held out in SPLIT.json before the session): `node adapter.js --phones <held-out V>.jsonl --split SPLIT.json --calibrate-from <calibration V>.jsonl,... --out pred.csv`, then `node bench.js --csv truth.csv --corrections truth-corrections.csv --predictions pred.csv --out <laptop folder>`. The number reported is held-out speakers on held-out pairs; nothing is tuned on it. With one volunteer, say plainly that there is no speaker hold-out.
   Before step 2's output is looked at (changed after Dot's 22:00 review): **two blind listeners and a separate adjudicator**, all adults who read in that havara and did not record. Each listener gets only randomly coded copies (`kit.js blind`): no id, card, target, intent, expected sound or engine output. Each writes what they heard: pointed Hebrew of at most 3 words, or UNCLEAR / NO_SPEECH / OTHER_SPEECH. `kit.js merge` compares the two by sound. A disagreement goes to the adjudicator on a new blind sheet showing only the two hearings. Only `kit.js resolve` compares what was heard with the target. The engine is scored against that, never against the plan.
4. Only the report's numbers go into the project: no audio, phone lists, listener sheets, keys or per-volunteer file. The listener sheets, keys and truth files stay on the laptop (`kit.js` refuses to write real ones inside a git repository) and are deleted with the recordings.
5. Delete the WAV files, phones.jsonl and pred.csv; empty the trash; the coordinator signs the deletion line on the consent page. infer.py refuses any manifest past its deletion date.

## What this test can and cannot say
- It can say whether the model hears these adult readers' nekudos well enough to be worth a larger, approved study.
- It cannot say anything about children's reading, and it is never a reason to score a boy automatically. The game keeps the grown-up's Right / Not yet.
