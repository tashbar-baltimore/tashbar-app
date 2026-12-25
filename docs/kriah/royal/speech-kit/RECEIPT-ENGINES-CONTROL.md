# SPEECH-ENGINES receipt: engines installed and run on NON-SPEECH controls only (2026-12-25)

**This is not a voice test and not an accuracy result.** No person's voice was recorded, used or processed. No paid service, account, provider upload, MyRabbi recording, Partners in Torah recording, child voice or generated speech was used. Every number below is about the software on three sounds that are **not speech** (digital silence, low white noise, a 120 Hz hum, 1.0 s each), or about what the engines can spell.

## What ran
- Machine: cloud container, 4 vCPU Intel Xeon 2.10 GHz, 15 GB RAM, CPU only.
- Python venv outside the repository: torch 2.16.0+cpu, transformers 5.27.1, allosaurus 1.0.2, openai-whisper 20250625, numpy 2.5.5.
- Models (public, no account, stored outside the repository; never committed):

| engine | model | weights sha256 | licence |
|---|---|---|---|
| meta-free, meta-fc | facebook/wav2vec2-xlsr-53-espeak-cv-ft, commit 2c733782da56 | `04366b6c8d24099e…` (pytorch_model.bin), vocab `d732ab2456c0c017…` | Apache-2.0 |
| allo | Allosaurus uni2005 (pip allosaurus 1.0.2) | `552751ac877abcba…` (model.pt, pinned) | GPL-3.0, research only |
| whisper | openai/whisper small | `9ecf779972d90ba4…` = the hash in the publisher's own download address (pinned) | MIT |

The Allosaurus and Whisper weights predate PyTorch's safe format; `run.py` opens such a file only when its sha256 is pinned, and refuses any other (self-test).

Commands (models in `$M`, outside the repository):
```
node engines/hyps.js --havara yeshivish --out hyps-y.json            # 100 items, 86 scorable, 14 to the grown-up
python3 engines/run.py --control-probes --hyps hyps-y.json --model-root $M --out controls.jsonl
python3 engines/run.py --control-probes --engines meta-fc --hyps hyps-y.json --model-root $M --out controls-fc.jsonl
```

## Actual results on the non-speech controls
| control | meta-free | allo | whisper small | load time |
|---|---|---|---|---|
| silence | no phones, speech share 0.0 | no phones | "" (no_speech_prob 1.0) | Meta 8.1 s (4.3 s warm), Whisper 2.2 s, Allosaurus 0.6 s |
| low noise | no phones, 0.0 | no phones | "" (1.0) | |
| 120 Hz hum | no phones, 0.0 | no phones | "" (1.0) | |
| time per 1.0 s clip | 188-225 ms | 38-41 ms (739 ms first call) | 988-1307 ms | |

**The forced choice must never run without a speech gate.** On each control, the Meta forced choice still "picks" a reading for every one of the 86 scorable cards:
| control | picks the target | of | margin median (nats) | margin max |
|---|---|---|---|---|
| silence | 32 | 86 | 3.75 | 11.87 |
| noise | 34 | 86 | 3.43 | 11.24 |
| hum | 32 | 86 | 3.35 | 9.41 |
So on silence, a margin threshold alone would turn about a third of the cards green. `score.js` therefore sends any clip with Meta speech share under 0.2 to the grown-up before the forced choice is looked at. The margins are also larger for shorter phone lists, so they favour whichever reading is shorter; the threshold may only come from calibration speakers.

## What each engine can spell (all four provisional havara maps)
| havara | scorable cards | sounds needed | Meta vocabulary lacks | Allosaurus uni2005 lacks |
|---|---|---|---|---|
| yeshivish | 86 / 100 | 26 | none | eɪ, oɪ |
| litvish | 86 / 100 | 25 | none | eɪ |
| chassidish | 84 / 100 | 25 | none | aɪ, ɔɪ |
| yekkish | 86 / 100 | 26 | none | eɪ, oʊ |

Allosaurus has no single symbol for the vowels that carry tzere and cholam, so `score.js` compares it letter by letter (eɪ = e + ɪ). Whether it actually *hears* tzere against segol is unknown until consented adult audio exists.

## Self-tests (no audio, no model unless stated)
- `node engines/hyps.js --self-test` 16 ok; `node engines/score.js --self-test` 13 ok (MOCK heard lines and MOCK truth: never an engine's accuracy); `node engines/clips.js --self-test` 12 ok; `python3 engines/run.py --self-test` 12 ok (11 without torch).
- `run.py` end to end on manifests, every one refused with no output left: no `adult_only`; source `tts`; marked `child`; licensed without licence and consent-terms refs; a consented manifest whose WAV is not there.

## What this does NOT show
Nothing about accuracy on any human voice, on Ashkenazi nekudos, or on children. No engine has heard a single syllable of Hebrew here. Accuracy waits on consented adult audio under the approved protocol, scored against the blind listeners' truth with the frozen split.

## Added 2026-12-25
CTRL-TONE (a 1 kHz beep): Meta speech share was 0.0 and Whisper was empty, but Allosaurus wrote `ɒ`. Allosaurus is now gated by Meta's speech share (at least 0.2), like forced choice. See `RECEIPT-PILOT-KIT.md`.
