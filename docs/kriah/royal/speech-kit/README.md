# SPEECH-BENCH adult recording kit: DRAFT, NOT APPROVED, DO NOT USE

**Status (2026-12-25):** papers and tools only. Nobody has been asked, nothing has been recorded, no model has been run.
- **Every test so far is a mock test** (made-up phone tokens, made-up listener sheets). That is not a voice test, and it says nothing about any engine, reader or child.
- Nothing in this kit may be used until the Head of School writes an approval on the Royal board and each volunteer signs the consent in `../SPEECH-BENCH-VOLUNTEER-PROTOCOL.md`.
- **Version history:**
  - `37f570c52`: the first kit, kept as it was.
  - This version: Dot's 22:00 desk review (Royal board). Blind two-listener first pass, separate adjudication, calibration kept apart from held-out speakers and pairs, free text stays local, and the corrected sources wording.

## The files (made by `node kriah-site/tools/speech-bench/kit.js`; the same CSV gives the same files)
| file | for whom | what |
|---|---|---|
| `RECORDING-SCRIPT.md` | coordinator, volunteer | the 100 cards in one fixed order (seed 1225; the two cards of a pair are never next to each other); the one line said before card 1; the 5 action cards |
| `ANSWER-KEY.csv` | coordinator and the computer **only** | each card's intent, target, card text and the sounds each havara expects. **Never shown to a listener or the adjudicator.** (Replaces the old SCORER-SHEET.csv, which showed all this to the listeners.) |
| `SPLIT.json` | coordinator, `adapter.js --split` | calibration vs held-out prompt pairs (odd/even, 25/25, at least 2 of each in every group of 5). The rule for putting volunteer codes on each side, written in before the session |
| `MANIFEST-TEMPLATE.json` | coordinator | the shape `infer.py` needs. Refused as it is. `consent_ref` must be a volunteer code (V1), never a name |
| `SOURCES-SHORTLIST.md` | everyone | licence and access, kept apart from untested ideas |

## 1. Recording
- 100 cards from `SPEECH-BENCHMARK-100.csv` (Dot's CSV, unchanged):
  - 50 exact prompts;
  - 45 written wrong on purpose, so the adult says one specific Ashkenazi mistake just by reading what is written;
  - 5 actions: silence, room noise, half a sound, one Hebrew word of the volunteer's own, two readers at once (only with a second consenting adult).
- The volunteer sees only the card.

## 2. Blind first pass (two listeners, who never meet the script, the answer key or the engine)
- `kit.js blind --out <laptop folder>` writes:
  - `KEY.csv`: the coordinator's alone;
  - `BLIND-L1.csv` and `BLIND-L2.csv`: each with only `code,heard`;
  - `COPY-PLAN.txt`.
- **Codes:** each listener has a different set of crypto-random 6-letter codes, in a different order.
- **The copies:** the coordinator copies `<id>.wav` to `<code>.wav` into each listener's own folder, per COPY-PLAN.
- **What a listener writes:** for each code, what they heard, from the audio only.
  - Pointed Hebrew of at most 3 words, or
  - `UNCLEAR`, `NO_SPEECH`, or `OTHER_SPEECH` (any speech that is not a short Hebrew reading; never write the words).
- **Anything else is refused:** Latin letters, digits, punctuation, unpointed Hebrew, long text, an extra column, a code from the other listener, a missing code. This narrows what free text can hold but does **not** prevent a name: a short pointed Hebrew word can still spell one. So: a listener who hears a name writes OTHER_SPEECH; sheets stay offline, never synced, with no notes; only the report's counts leave the laptop.

## 3. Compare, then separate blind adjudication
- `kit.js merge --key KEY.csv --l1 ... --l2 ... --havara h --out <folder>` compares the two hearings **by sound** in that havara. If the spelling differs but the sound is the same, they agree.
- **Agreements** go to `AGREED.csv`.
- **Each disagreement** goes to `ADJUDICATE.csv`:
  - new random codes;
  - only the two hearings, in random A/B order;
  - no id, card or target.
- **The adjudicator** is a third adult, not listener 1 or 2. For each code they write `A`, `B`, `UNCLEAR`, or their own hearing in the same allowed form. UNCLEAR is left out and counted as unresolved.

## 4. Only now, against the target
`kit.js resolve --dir <folder> --adjudicated ADJUDICATE.csv --havara h --speaker V1` is the only step that sees the target. It writes `truth.csv` and `truth-corrections.csv` for the bench, and `actual-truth.csv` (one row per clip of that one speaker: `speaker,id,havara,actual_label,mock`) for the adapter:

| what was heard (agreed or adjudicated) | truth.csv | actual-truth.csv |
|---|---|---|
| the target's exact pointing | RIGHT | RIGHT |
| different sounds from the target in this havara | NOT_YET (difference named, e.g. ɔ→a) | NOT_YET |
| different pointing, same sounds in this havara | AMBIGUOUS (scored apart; P40-B in every havara, P10-B in chassidish) | AMBIGUOUS |
| NO_SPEECH, OTHER_SPEECH | UNCERTAIN | NO_EVIDENCE |
| UNCLEAR (both listeners), not readable as sounds | UNCERTAIN | UNRESOLVED |
| adjudicator UNCLEAR | left out, counted as unresolved | UNRESOLVED |

A sheet with an extra column or a row with an extra cell (a note can carry a name), a clip in neither AGREED nor the adjudication (a cut sheet), a clip twice, a clip that is not in the benchmark, or an adjudicated clip that is also agreed is refused; nothing collapses to the last row, and a refused run leaves no old truth file.

## 5. Calibration vs held-out (no tuning on the held-out data)
**Before the session:**
- `SPLIT.json` lists which prompt pairs calibrate.
- Each volunteer code is written into `calibration` or `heldout` at enrollment: odd enrollment numbers calibrate, even ones are held out, at least one of each.

**The run:**
```
adapter.js --phones <held-out V>.jsonl --split SPLIT.json --calibrate-from <cal V1>.jsonl,<cal V2>.jsonl \
           --truth <V1 dir>/actual-truth.csv,<V2 dir>/actual-truth.csv,<held-out V dir>/actual-truth.csv --out pred.csv
```
- **Every count is against what that speaker actually said** (Royal board MUST, DEC25), never the planned `proposed_label`. Each phones file is matched to exactly one truth file by speaker code, with the same havara and mock status. **Refused:** no `--truth`; a speaker with no truth file, or two; a truth file whose speaker is not in the run; the same file twice; a truth file with a missing, repeated or unknown clip, a name, two speakers or havaros, an unknown label or an extra column.
- **UNRESOLVED** (the listeners could not tell) and **AMBIGUOUS** are counted apart and scored in no cell. Only **NO_EVIDENCE** rows count as no-evidence.
- **The split is frozen** (REV-SPEECH-TRUTH): the pairs must equal the committed `SPLIT.json` on every run; in a real run the speaker codes must follow the enrollment rule (odd calibrate, even held out). A split written after the results is refused.
- The held-out speaker's truth is never passed to calibration: changing it changes only the headline, never tau or the fit (self-test).
- **A real run uses only the frozen speaker split** (REV-SPEECH-TRUTH-2): without `--split` and `--calibrate-from` it is refused, so no hand-picked `--tau` and no speaker calibrating on itself. A refused run leaves no old `--out` file behind. A SPLIT file of any other shape, or with a code like ` V1`, `V03` or a code twice, is refused.
- `--planned-labels` uses the plan instead of truth, only as a dry run of the pipe on MOCK tokens: it is refused for a speaker hold-out and for any real-format (`mock:false`) phones file, with or without `--tau`, `--calibrate` or the split.
- tau is chosen **only** from calibration speakers on calibration pairs.
- **Refused:** a held-out speaker used to calibrate; a calibration speaker used as the held-out file; a speaker on both sides; a pair on both sides; files with different havara, model or mock status.

**The report** has four cells. **The headline is held-out speaker × held-out pairs.**
- Plain `--calibrate` (one speaker) prints that it is a pair split only, not a speaker hold-out.

**Mock example (made-up tokens; nothing about any engine):**
- tau 0.3 from MOCK-V1 and MOCK-V2 sends every no-evidence trial to the grown-up on the calibration pairs.
- On held-out pairs, 4 of 6 (calibration speakers) and 2 of 3 (held-out speaker) go to the grown-up.
- So the hold-out catches a safety miss that calibration alone would hide. That is why it exists.

## Privacy (binding on top of the protocol)
- **Who:** adults only. Never a student, a child's voice, or a recording from the app.
- **Where:** one school laptop, offline from the session until deletion. No cloud, sync, backup, email, chat, upload or provider. The model is copied in beforehand; `infer.py` never downloads.
- **No names anywhere:**
  - files are `<id>.wav`, then listener copies `<code>.wav`;
  - the volunteer is a code (V1);
  - the manifest names roles;
  - `infer.py` refuses a `consent_ref` that is not a code like V1;
  - the adapter refuses a phones file whose speaker is not a code.
- **Free text stays local:** `kit.js` refuses to write real sheets, keys or truth files inside a git repository (only `--mock` may). Only the report's counts may enter the project.
- **Deletion:** WAVs, listener copies, phones.jsonl, sheets, keys, truth and predictions are deleted by `delete_by`; the coordinator signs it.
- **Never:** training or tuning any model; any decision about a boy; generated or computer speech as a pronunciation sample.

## Scoring and the draft gate
- **Engine scored against the truth (`bench.js`):** coverage, false green, false red, misses caught, wrong sound named, no-evidence to the grown-up. Per category and overall, each with Wilson 95% intervals.
- **Never a success:** an UNCERTAIN answer.
- **Counted and listed, never guessed:** disputed, unresolved and skipped trials.
- **Draft gate, assisted mode only, on the headline cell:**
  - right reads accepted ≥ 95%;
  - misses caught ≥ 95%;
  - false green ≤ 2%;
  - every no-evidence trial to the grown-up.

  With 2 to 4 volunteers the intervals stay wide. A pass means "worth a larger approved study", never "score boys automatically".

## Commands (offline, after approval only)
```
node kriah-site/tools/speech-bench/kit.js                                   # papers (already here)
node kriah-site/tools/speech-bench/kit.js blind --out <laptop>/s1
python3 kriah-site/tools/speech-bench/infer.py --manifest <laptop>/V1/manifest.json --model-dir <laptop>/model --out <laptop>/V1.jsonl   # per volunteer
node kriah-site/tools/speech-bench/kit.js merge --key <laptop>/s1/KEY.csv --l1 <laptop>/s1/BLIND-L1.csv --l2 <laptop>/s1/BLIND-L2.csv --havara <h> --out <laptop>/s1
node kriah-site/tools/speech-bench/kit.js resolve --dir <laptop>/s1 --adjudicated <laptop>/s1/ADJUDICATE.csv --havara <h> --speaker V1   # one session per volunteer
node kriah-site/tools/speech-bench/adapter.js --phones <laptop>/V2.jsonl --split <laptop>/SPLIT.json --calibrate-from <laptop>/V1.jsonl --truth <laptop>/s1/actual-truth.csv,<laptop>/s2/actual-truth.csv --out <laptop>/pred.csv
node kriah-site/tools/speech-bench/bench.js --csv <laptop>/s1/truth.csv --corrections <laptop>/s1/truth-corrections.csv --predictions <laptop>/pred.csv --out <laptop>
```
One blind session is per volunteer: the truth for each volunteer comes from that volunteer's own audio.

**Checks with no audio (all mock):**
- `node kit.js --self-test`: 47 ok
- `node adapter.js --self-test`: 104 ok, all ok
- `python3 infer.py --self-test`: 12 ok
- `node bench.js`: the fixture report, unchanged
