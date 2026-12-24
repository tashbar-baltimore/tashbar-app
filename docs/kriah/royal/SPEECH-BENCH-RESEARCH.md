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

## Offline adapter (tested with MOCK token sequences only), hardened per Dot's noon review (ROYAL-BOARD 9e9d1f19)
- `infer.py`: reads only the WAV files of an approved local manifest. It refuses anything else (see the earlier note) and runs the model locally with the network off. It writes phone tokens, never audio.
  - **CTC:** the blank is the model's own `pad_token_id` (0, `<pad>` in its config.json and tokenizer), checked at load; nothing runs if the tokenizer and the model disagree.
  - Only a blank separates two equal tokens. `<s>`, `</s>`, `<unk>` and delimiters are never speech and are counted apart.
  - A token's confidence is the **mean** over its run of frames, with min, peak and frame count kept too. It is a research number from the softmax, not a validated acoustic probability.
  - `--self-test` 11/11 ok. The model was not downloaded or run.
- `adapter.js`: phone tokens to RIGHT / NOT_YET / UNCERTAIN, from the target, the havara and what was heard only.
  - **A whole phones file is refused:** a line that is not JSON or not an object, no id, an id not in the benchmark, the same trial twice, `mock` not true/false, an unknown havara, mixed mock and real, mixed model, model hash or havara, or an empty file.
  - **A row goes to the grown-up:** tokens or probabilities not lists, lengths differ, a token not text, a probability or speech share not a finite 0-1 number, under 20% speech, an `<unk>`, or only separators.
  - A threshold that is not a finite number in (0, 1] is refused on the command line.
  - **Calibration with no safe and useful threshold gives NO operating point:** every answer is UNCERTAIN and the output says why. This covers no threshold with 0 false green and every no-evidence row to the grown-up, and under 80% of calibration trials heard. It no longer falls back to 0.95.
  - **Ambiguity is evaluation-only ground truth:** the adapter has no runtime exception keyed to a benchmark row. P40-B heard as the target sounds gets an ordinary answer, and bench.js scores it AMBIGUOUS apart.
  - `--self-test`: 44 checks, all ok (14 decisions, 11 malformed rows, 5 bad thresholds, 10 refused files, 1 clean file, 2 no-operating-point cases, 1 no-runtime-exception case).
- `bench.js --predictions` refuses a file that repeats a trial, names an unknown trial, or mixes engine, version or havara. The report has a "same prompt, right and wrong reading sound the same" table (P10-B chassidish; P40-B all four).
- On made-up mock sequences (seed 7, yeshivish): tau 0.35; held-out half 0 false green, 1 false red, 3/3 no-evidence to the grown-up. **This describes the mock, not the model or any reader.**

## What the fixture found (see SPEECH-BENCH-REPORT.md)
- **P40-B (חֶ read as כֶ in לֶחֶם) is not a miss in any Ashkenazi havara:** chet and chaf without dagesh are both /x/. Now AMBIGUOUS for all four havaros in `SPEECH-BENCHMARK-100-CORRECTIONS.csv`; the original CSV is unchanged for the audit trail. Replace the probe after review.
- **P10-B (נִ read as נֻ) is not a miss in chassidish (Polish/Galician) havara,** where kubutz is read like chirik. Now AMBIGUOUS for chassidish only (still a miss in the other three).
- Pointed-text comparison is perfect on fixtures only because the fixture is the written utterance; no recognizer we know outputs reliable nekudos.
- Every rule sends all 5 no-evidence rows and all 13 no-evidence unknown cases to the grown-up.

Sources: https://huggingface.co/facebook/wav2vec2-xlsr-53-espeak-cv-ft · https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-heb · https://mozilladatacollective.com/datasets/cmu5pryjm010xmi07rcfd1gs1 · https://openslr.org/134/ · https://cosih.com/english/audio-and-data.html · https://github.com/NNLP-IL/Hebrew-Resources/blob/master/corpora_and_data_resources.rst · https://catalogue.elra.info/en-us/repository/browse/ELRA-S0169/
