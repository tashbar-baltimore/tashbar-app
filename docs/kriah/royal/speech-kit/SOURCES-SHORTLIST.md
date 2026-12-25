# SPEECH-BENCH shortlist: speech technology and teaching sounds (2026-12-25)

This is research only. Nothing on this page was downloaded, signed up for, bought, contacted or run, apart from what the earlier research note records: the Meta model's public `vocab.json` was read once.

The page has two parts that are kept apart:
- **Part 1, what is verified:** the licence and the access, checked on the source's own page on the date shown.
- **Part 2, what is not verified:** what each source might do for us. Every line there is a guess until a consented adult test is run.

## Part 1: licence and access (verified)
| source | what it is | licence (where checked) | access | fits our rules? |
|---|---|---|---|---|
| Meta `facebook/wav2vec2-xlsr-53-espeak-cv-ft` | phone recognizer (outputs IPA phones, not words), 1.26 GB, 392 tokens | Apache-2.0 (Hugging Face model card/API, commit `2c733782da56`, checked 2026-12-24) | public, not gated, no account | **yes**: offline on the laptop; `infer.py` is built for it |
| Allosaurus (`xinjli/allosaurus`) | universal phone recognizer, WAV in, phones out | GPL-3.0, code and pretrained model (GitHub repo; a Hugging Face ONNX export repeats it; checked 2026-12-25) | public, pip, no account | yes for an offline research comparison. GPL-3.0 has obligations if it were ever shipped in the app, so research only |
| Montreal Forced Aligner | aligns a known text's phones to audio (Kaldi) | MIT (GitHub, PyPI and conda-forge listings, checked 2026-12-25; the LICENSE text itself not opened) | public, no account | yes, offline. Needs a pronunciation dictionary: we would write our own Ashkenazi one from `hebrew.js` |
| OpenAI Whisper (`openai/whisper`) | word transcriber (text, not sounds) | MIT for code and weights (GitHub README and LICENSE, checked 2026-12-25). Some Hugging Face checkpoints may list another licence: check the exact card before use | public, no account | yes, offline, as the **negative control** only (see Part 2) |
| Phonikud (`phonikud/phonikud`) | Hebrew text-to-phonemes (G2P), Modern Israeli | code CC BY 4.0 (GitHub); ONNX models list MIT (Hugging Face cards); its TTS and the ILSpeech data are **non-commercial** (checked 2026-12-25) | public | the G2P could be used as a reference only. Its TTS must not be used: generated speech is never evidence |
| Common Voice Hebrew | crowd sentences | CC0 | download now needs a Mozilla Data Collective **account** | **no**: an account is not allowed here |
| Lingua Libre Hebrew (Wikimedia Commons) | single-word recordings | per-file licences, not checked one by one (the Commons API rate-limited us) | public | **not yet**: Modern Israeli speakers, unpointed labels, no havara |
| ivrit.ai | Hebrew speech data and models | its own licence agreement (ivrit.ai/en/the-license) | an agreement is needed | **no** for now: Modern Israeli podcasts, no nekudos labels |
| SASPEECH, CoSIH, HUJI corpus | Modern Hebrew speech | non-commercial / CC BY 4.0 (phone calls) | public | **no**: Modern Israeli, no nekudos, no Ashkenazi reading |
| ELRA Hebrew Speecon | speech database | restricted, paid | paid | **no**: paid, and it includes children |
| Google Cloud / Azure speech, MyRabbi | hosted services | commercial | account and payment | **no**: paid, a provider and an upload. Azure lists no Hebrew pronunciation assessment |

### Teaching sounds we already hold (checked in `art/CATALOG.md` on main, 2026-12-25)
- **No human recording of a nekudah or a syllable is in the library.**
- `voice-sample-*-hebrew.mp3`, `voice-sample-litvish-sounds-*-slow.mp3` and the other voice samples are **Google text-to-speech** samples (catalog: "made with an AI voice tool"). They were made to choose a voice. They are **never** a pronunciation sample and never a test input.
- `sfx-say-*` are Kenney CC0 English number words, which are not relevant here.
- `kriah-site/VOICE-LINES.md`: every line with a Hebrew sound is said by the grown-up, and the machine stays silent until a real recording exists. That rule stays.
- **Corrected (Dot 22:00):** the only *presently verified* suitable source of Ashkenazi test audio is consenting school adults, recorded under the approved protocol. Licensed external human recordings may qualify if their licence, consent terms, havara and labels are separately verified first; none has been verified yet. The same holds for teaching sounds, which are a separate job: they need permission and a reader whose havara an expert has checked, and they are never generated speech. The benchmark session's files are deleted and are never teaching sounds.

## Part 2: what each might do (NOT verified; each needs the consented adult test)
1. **Meta phone model on adult Ashkenazi nekudos:**
   - Its vocabulary has every sound our four havara maps use: ɔ, a, eɪ, ɛ, i, oɪ, u, aɪ, ɔɪ, oʊ, x, v and more (checked).
   - Unknown: whether it actually **hears** ɔ against a (kamatz/patach), eɪ against ɛ (tzere/segol) and oɪ against u (cholam/kubutz) in these readers. It was trained on Common Voice phones, not on Ashkenazi reading.
2. **Allosaurus as a second phone model:** it might be steadier on single syllables, or worse. Comparing two models on the same consented audio would show whether the errors are in the sound or in one model.
3. **Forced alignment (MFA) against the target and its known wrong readings:** it may score "which of these two did he say" better than open recognition. Its risk is that alignment can pull a wrong read onto the expected text, which would give false greens. It must be scored against the 45 planned misses.
4. **Whisper and other word transcribers:** our fixture already shows the risk. Bare letters would accept 31 of 45 planned misses, because the misses differ only in nekudos. They remain a negative control, never a judge.
5. **Phonikud G2P:** it might help cross-check Modern Israeli forms. It is not Ashkenazi, so it cannot replace the provisional havara maps. Those wait for a qualified Ashkenazi reader's review.
6. **Children:** nothing here says anything about children's voices. Adult results never justify scoring a boy automatically.

Sources (opened or searched for this page):
- https://huggingface.co/facebook/wav2vec2-xlsr-53-espeak-cv-ft
- https://github.com/xinjli/allosaurus
- https://huggingface.co/TigreGotico/allosaurus-onnx
- https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner
- https://pypi.org/project/Montreal-Forced-Aligner/
- https://github.com/openai/whisper
- https://github.com/phonikud/phonikud
- https://huggingface.co/Phonikud/phonikud-onnx
- https://huggingface.co/datasets/Phonikud/ILSpeech
- Earlier note, with the rest of the sources: `../SPEECH-BENCH-RESEARCH.md`
