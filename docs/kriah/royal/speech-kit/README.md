# SPEECH-BENCH adult recording kit: DRAFT, NOT APPROVED, DO NOT USE

**Status (2026-12-25):** papers and tools only. Nobody has been asked, nothing has been recorded, no model has been run.
The adapter and this kit have passed **mock** tests (made-up phone tokens, made-up listener sheets). **That is not a voice test** and says nothing about any engine, reader or child.
Nothing in this kit may be used until the Head of School writes an approval on the Royal board and each volunteer signs the consent in `../SPEECH-BENCH-VOLUNTEER-PROTOCOL.md`.

## The files (all made by `node kriah-site/tools/speech-bench/kit.js`; the same CSV gives the same files)
| file | for whom | what |
|---|---|---|
| `RECORDING-SCRIPT.md` | coordinator | the 100 cards in one fixed order (seed 1225; the two cards of a pair are never next to each other), the one line said before card 1, what to do for the 5 action cards |
| `SCORER-SHEET.csv` | two listeners | one row per card: the card as shown, the target (the exact prompt a boy would see), the intent, and the sounds each havara expects for the target and for the card, with the difference named |
| `MANIFEST-TEMPLATE.json` | coordinator | the shape `infer.py` needs; refused as it is (placeholders, no files) |
| `README.md` | everyone | this page: privacy, scoring rubric, the commands |

## Adults only, exact prompt vs intentionally wrong
- 100 cards from `SPEECH-BENCHMARK-100.csv` (Dot's CSV, unchanged):
  - **50 EXACT_PROMPT:** the card is the target.
  - **45 INTENTIONAL_WRONG:** the card is written wrong on purpose, so the adult says one specific Ashkenazi mistake by reading what is written, e.g. target בָּ, card בַּ.
  - **5 NO_EVIDENCE actions:** silence, room noise, half a sound, an unrelated sentence, and two readers at once (only with a second consenting adult; otherwise skipped).
- The volunteer sees only the card, never the id, the intent or the target.
- On the sheet, a pair the havara cannot tell apart reads the same sound for target and card. Examples: P40-B in every havara, and P10-B in chassidish. Those are scored AMBIGUOUS, never as a miss.

## Manifest and privacy (binding on top of the protocol)
- **Who:** adult staff volunteers only. Never a student, never a child's voice, never a recording from the app.
- **Where:** one school laptop, offline (airplane mode) from the session until deletion. No cloud sync, backup, email, chat, upload or provider. The model is copied onto the laptop beforehand; `infer.py` never downloads.
- **Names:** none in any file. Files are `<id>.wav`; the volunteer is a code (V1, V2 ...). The manifest names roles, never people. The listener sheet refuses any column that is not in the template, so a name column cannot slip in.
- **Manifest** (`infer.py` refuses it otherwise):
  - `approved_by` (a role);
  - `approval_ref` (the Royal board line with the approval);
  - `consent_ref` (the form code);
  - `havara`;
  - `delete_by` (at most 30 days after the session);
  - `items`: each with the id, the file name next to the manifest and its sha256.

  `infer.py` refuses files outside the folder, links, a wrong hash, anything that is not 16 kHz mono 16-bit PCM of 0.2 to 10 s, and every run after `delete_by`.
- **What may enter the project:** only the report's counts (`SPEECH-BENCH-REPORT.md`, `speech-bench-results.json`). Never audio, phone lists, filled sheets, the manifest, or anything per volunteer.
- **Deletion:** the WAVs, phones.jsonl, pred.csv, the filled sheets and truth files are deleted by `delete_by`, the trash emptied, and the coordinator signs the consent page.
- **Not used for:** training, tuning or improving any model; any decision about a boy. The game keeps the grown-up's Right / Not yet.
- **Never as evidence:** computer voices (text-to-speech), including the library's `voice-sample-*` files, are never a pronunciation sample. A model run on them proves nothing.

## Scoring rubric
**1. Ground truth comes from two listeners, not from the card.**
- Two adults who read in the session's havara, neither of them the volunteer, listen offline before any engine output is opened.
- For each card, each writes one of:

  | value | meaning |
  |---|---|
  | `CARD` | said exactly what the card shows |
  | `TARGET` | said the target, not the card |
  | `OTHER` + the pointed Hebrew actually said | something else |
  | `UNCLEAR` | cannot tell |
  | `NO_SPEECH` | nothing was said |
  | `NOT_RECORDED` | the card was skipped |

**2. `kit.js --truth` turns the sheet into truth for one havara**, comparing the sounds heard with the target's sounds:

| what the two listeners agree they heard | truth |
|---|---|
| the target's exact pointing | RIGHT |
| different sounds from the target in this havara | NOT_YET (the difference is named, e.g. ɔ→a) |
| different pointing, same sounds in this havara | AMBIGUOUS (scored apart, neither right nor wrong) |
| UNCLEAR, NO_SPEECH, text with no nekudos | UNCERTAIN (no evidence: the grown-up decides) |
| NOT_RECORDED by both | left out, counted as skipped |
| the two listeners disagree | DISPUTED: left out, counted, listed |

**3. The engine is scored against that truth** with the existing bench:
- **Per category:** coverage, false green (a real miss called RIGHT), false red (a right read called NOT_YET), how many misses were caught, and whether the wrong sound was named.
- **Overall:** the same counts, plus every no-evidence case going to the grown-up.
- Each count comes with a Wilson 95% interval.
- An UNCERTAIN answer is never counted as a success.

**4. Draft gate for assisted mode only (SPEECH-BENCHMARK.md):**
- at least 95% of right reads accepted;
- at least 95% of misses caught;
- at most 2% false green;
- every no-evidence case to the grown-up.

With 2 to 4 volunteers the intervals stay wide. A pass means "worth a larger approved study", never "score boys automatically".

**5. Report** the exact model and its sha256, the havara, the number of volunteers and listeners, the disputed and skipped counts, the laptop and the time per read. Report no names.

## The commands (offline, after approval only)
```
node kriah-site/tools/speech-bench/kit.js                                   # the papers (already in this folder)
python3 kriah-site/tools/speech-bench/infer.py --manifest <laptop>/manifest.json --model-dir <laptop>/model --out <laptop>/phones.jsonl
node kriah-site/tools/speech-bench/adapter.js --phones <laptop>/phones.jsonl --calibrate --out <laptop>/pred.csv
node kriah-site/tools/speech-bench/kit.js --truth <laptop>/sheet.csv --havara <havara> --out <laptop>
node kriah-site/tools/speech-bench/bench.js --csv <laptop>/truth.csv --corrections <laptop>/truth-corrections.csv --predictions <laptop>/pred.csv --out <laptop>
```
**Checks that need no audio:**
- `node kit.js --self-test` (22 checks)
- `node adapter.js --self-test` (44)
- `python3 infer.py --self-test` (11)
- `node bench.js` (the fixture report)
