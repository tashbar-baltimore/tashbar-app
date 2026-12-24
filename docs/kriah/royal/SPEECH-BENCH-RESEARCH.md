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
- **Blocker:** no open source has adult Ashkenazi reading of single nekudos syllables with labels a reviewer has confirmed. The lawful path is SPEECH-BENCHMARK.md's own: adult volunteers who give explicit consent to this specific evaluation, reading the 100 rows in a named havara, with two reviewer columns filled. **HOS QUESTION:** may we ask adult staff volunteers, with written consent, to record the 100 rows for an offline-only test (no upload, no third party, deleted after scoring)? Until then the bench runs on fixtures only.

## What the fixture found (see SPEECH-BENCH-REPORT.md)
- **P40-B (חֶ read as כֶ in לֶחֶם) is not a miss in any Ashkenazi havara:** chet and chaf without dagesh are both /x/. Replace it.
- **P10-B (נִ read as נֻ) is not a miss in chassidish (Polish/Galician) havara,** where kubutz is read like chirik. Route it to the grown-up for such readers.
- Pointed-text comparison is perfect on fixtures only because the fixture is the written utterance; no recognizer we know outputs reliable nekudos.
- Every rule sends all 5 no-evidence rows and all 13 no-evidence unknown cases to the grown-up.

Sources: https://huggingface.co/facebook/wav2vec2-xlsr-53-espeak-cv-ft · https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-heb · https://mozilladatacollective.com/datasets/cmu5pryjm010xmi07rcfd1gs1 · https://openslr.org/134/ · https://cosih.com/english/audio-and-data.html · https://github.com/NNLP-IL/Hebrew-Resources/blob/master/corpora_and_data_resources.rst · https://catalogue.elra.info/en-us/repository/browse/ELRA-S0169/
