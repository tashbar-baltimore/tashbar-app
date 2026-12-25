# SPEECH-BENCH handoff (lane C / SPEECH-BENCH, lock `claude/claim-speech-bench`)

## Done (all on `claude/claim-speech-bench`)
| SHA | what |
|---|---|
| `ea2c769af` | `bench.js`: a fixture report of the 100 planned trials, 20 unknown cases, research note |
| `06b1f7b0c` | `infer.py` (offline, approved manifest only), `adapter.js` (phones to RIGHT / NOT_YET / UNCERTAIN, with calibrated abstain), havara-specific corrections, volunteer protocol draft |
| `468c86459` | Dot's noon review: bad or mixed input refused, true CTC blank, no safe calibration means no operating point, ambiguity only when scoring |
| this commit | `kit.js` and `docs/kriah/royal/speech-kit/`: recording script, scorer sheet, manifest template, privacy and rubric (README), sources shortlist, this handoff |

**What the tests are:** mock only (made-up phone tokens and made-up listener sheets). **This is not a voice test.** No audio was recorded or used, no model was run, no provider was used, nobody was contacted, nothing was released.

## Decided, and why
- **Truth = what two listeners heard, never what the card planned.** A volunteer can misread a card; the card is only the plan.
- **The kit finds ambiguity by sound.** It reached P40-B (all havaros) and P10-B (chassidish only) on its own, the same as the hand-written corrections. The corrections file stays as the audit record.
- **Disputed trials are left out and counted, never guessed.**
- **The listener sheet refuses unknown columns,** so no name can enter it.
- **Computer voices are never evidence.** The library's `voice-sample-*` files are text-to-speech.

## Next step (the exact one)
**It waits on the HoS.** He approves or changes `SPEECH-BENCH-VOLUNTEER-PROTOCOL.md` and `speech-kit/README.md` with one written line on the Royal board. Nobody does anything until that line exists.

**Work that waits on nothing:**
1. A qualified Ashkenazi reader reviews the four provisional havara maps in `hebrew.js` and the replacement for P40-B. This needs that person, so it is a HOS QUESTION, not something to do now.
2. Optional, offline: add an Allosaurus output reader to `adapter.js`, so the same consented audio can be compared on two phone models. Only when approved; it is GPL-3.0, so research only.

## How to run the checks (no audio, about 5 seconds)
```
cd kriah-site/tools/speech-bench
node kit.js --self-test        # 22 ok
node adapter.js --self-test    # all ok (44)
python3 infer.py --self-test   # all ok (11)
node bench.js                  # rewrites docs/kriah/royal/SPEECH-BENCH-REPORT.md (same input, same file)
node kit.js                    # rewrites speech-kit/ RECORDING-SCRIPT.md, SCORER-SHEET.csv, MANIFEST-TEMPLATE.json (same input, same files)
```

## Not mine, not duplicated
- The A/B Royal candidate work (candidate 7, the Friday offline package) belongs to A and B.
- This lane changes no game file and no 1.0 file.
