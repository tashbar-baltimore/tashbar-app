# SPEECH-BENCH research notes (lane SPEECH-BENCH, 2026-12-24)

Private research, no audio tested, nothing downloaded except the Meta model's public 4.6 KB `vocab.json` (Apache 2.0), read once to check symbols and not stored in the repository. No sign-in, account, purchase, scraping, generated speech, child data or recording.

## Meta phone model: `facebook/wav2vec2-xlsr-53-espeak-cv-ft`
- Hugging Face API, commit `2c733782da56`: licence apache-2.0, not gated, `Wav2Vec2ForCTC`, trained on Common Voice phones, tags `phoneme-recognition`. Files: `pytorch_model.bin` 1,263,535,127 bytes; vocabulary 392 tokens.
- It outputs **phones, not Hebrew words**. Every phone our four provisional havara maps need is in its vocabulary: ɔ a eɪ ɛ i oɪ u aɪ ɔɪ oʊ ə b v k x p f t s ʃ ts j l m n r ʁ ɹ ɡ d z h χ. It spells g as `ɡ` (U+0261), and has several r symbols (r ɾ ʁ ɹ), so the bench treats r variants as one sound.
- Word transcription (Google, Azure, Whisper, general Hebrew ASR) outputs unpointed Modern Hebrew words. Our fixture shows a bare consonant comparison of such text would accept 31 of 45 planned misses, and 4 of 20 unknown cases (unpointed letters, a shin with no dot, an unpointed target). A phone model can name the wrong sound; a word transcriber cannot.
- Not done: running the model. torch and transformers are not installed here, the weights are 1.26 GB, and **there is no lawful labelled adult audio to run it on** (below). Running it on generated speech is not allowed and would prove nothing.

## Genuine adult Ashkenazi samples with precise labels: none found
- Lingua Libre Hebrew on Wikimedia Commons (about 3,600 word files, per-file licences): Modern Israeli speakers named by user, unpointed word labels, no Ashkenazi havara, words rather than nekudos syllables. The Commons API refused this shared address as rate-limited, so file licences were not checked one by one; no file was fetched.
- Common Voice Hebrew (CC0): Modern Hebrew sentences, and download now goes through Mozilla Data Collective, which needs an account. Excluded.
- SASPEECH (one speaker, non-commercial custom licence), CoSIH (non-commercial), HUJI spoken corpus (CC BY 4.0, phone calls), ivrit.ai (podcasts, licence agreement): Modern Israeli speech, no nekudos labels, no Ashkenazi reading.
- ELRA Hebrew Speecon: restricted and paid, and includes child speakers. Excluded.
- **Blocker:** no open source has adult Ashkenazi reading of single nekudos syllables with labels a reviewer has confirmed. The lawful path is SPEECH-BENCHMARK.md's own: adult volunteers who give explicit consent to this specific evaluation, reading the 100 rows in a named havara, with two reviewer columns filled. The protocol for that is drafted in `SPEECH-BENCH-VOLUNTEER-PROTOCOL.md` (not approved; nobody is asked and nothing is recorded until the HoS approves it). Until then the bench runs on fixtures and mock tokens only.

## Offline adapter (tested with MOCK token sequences only)
- `infer.py`: reads only the WAV files of an approved local manifest (approval line, consent code, havara, deletion date, sha256 per file; refuses URLs, paths outside its folder, links, wrong hashes, files that are not 16 kHz mono PCM16, and any manifest past its deletion date), runs the model from a local folder with all network paths off, and writes phone tokens only. `--self-test`: 10 refusals and the greedy CTC step, all ok. The model itself was not run (no torch here, no approved audio).
- `adapter.js`: phone tokens -> RIGHT / NOT_YET / UNCERTAIN per row, using only the target, the havara and what was heard (never the label or the planned utterance). It abstains on no speech, weak sounds, a sound outside the havara, bad model output and every row a correction makes ambiguous for that havara. The threshold is calibrated on the odd half: no false green and every no-evidence row to the grown-up, then the lowest cost (a false red costs 3, an abstention 1). It is reported on the held-out even half. `--self-test`: 14 fixed mock sequences plus the corrections, all ok.
- On the made-up mock sequences (seed 7, yeshivish), tau came out at 0.35. Held-out half: 20/25 right accepted, 1 false red (a weak trailing schwa), 17/21 misses caught, 0 false green, 3/3 no-evidence to the grown-up. **These numbers describe the mock, not the model or any reader.**

## What the fixture found (see SPEECH-BENCH-REPORT.md)
- **P40-B (חֶ read as כֶ in לֶחֶם) is not a miss in any Ashkenazi havara:** chet and chaf without dagesh are both /x/. Now AMBIGUOUS for all four havaros in `SPEECH-BENCHMARK-100-CORRECTIONS.csv`; the original CSV is unchanged for the audit trail. Replace the probe after review.
- **P10-B (נִ read as נֻ) is not a miss in chassidish (Polish/Galician) havara,** where kubutz is read like chirik. Now AMBIGUOUS for chassidish only (still a miss in the other three).
- Pointed-text comparison is perfect on fixtures only because the fixture is the written utterance; no recognizer we know outputs reliable nekudos.
- Every rule sends all 5 no-evidence rows and all 13 no-evidence unknown cases to the grown-up.

Sources: https://huggingface.co/facebook/wav2vec2-xlsr-53-espeak-cv-ft · https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-heb · https://mozilladatacollective.com/datasets/cmu5pryjm010xmi07rcfd1gs1 · https://openslr.org/134/ · https://cosih.com/english/audio-and-data.html · https://github.com/NNLP-IL/Hebrew-Resources/blob/master/corpora_and_data_resources.rst · https://catalogue.elra.info/en-us/repository/browse/ELRA-S0169/
