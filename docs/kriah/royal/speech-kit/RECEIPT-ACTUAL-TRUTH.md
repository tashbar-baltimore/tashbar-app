# Receipt: adapter counts against adjudicated actual truth (Royal board MUST, DEC25, on f2e9e04ed)

**MOCK ONLY. Not a voice test.** Made-up phone tokens and made-up listener sheets; no audio, no model, no provider, no names, no children, nobody contacted. The numbers describe made-up tokens, not any engine or reader.

## What changed
- `kit.js resolve --speaker V1` also writes `actual-truth.csv`: one row per clip of that one speaker (`speaker,id,havara,actual_label,mock`), from what the blind listeners (or the adjudicator) heard: RIGHT / NOT_YET / AMBIGUOUS / NO_EVIDENCE (NO_SPEECH, OTHER_SPEECH) / UNRESOLVED (UNCLEAR, or not readable as sounds). A clip in neither AGREED nor the adjudication is refused.
- `adapter.js`: `tally`, `calibrate` and the report count against `--truth` (one file per speaker), never `proposed_label`. Each phones file is matched to exactly one truth file by speaker, havara and mock status. UNRESOLVED and AMBIGUOUS are counted apart and scored in no cell; only NO_EVIDENCE is no-evidence. The held-out speaker's truth is never passed to `calibrate`.
- Refused: no `--truth`; `--planned-labels` on a speaker hold-out; a speaker with no truth file or two; a truth file whose speaker is not in the run; the same file twice; a truth file with a missing, repeated or unknown clip, a name, two speakers or havaros, an unknown label or an extra column.
- Unchanged: the kit papers (`node kit.js` rewrites the same files), the bench fixture report, `truth.csv` for `bench.js`, `infer.py`. The proofs `37f570c52` and `f2e9e04ed` stay in the history.

## Files (sha256)
```
e7b9ebea36c2a50079f3bb77e653044486a6c5f967116f88aeb31b81a4b70c02  kit.js
b6af8692482ae1477280bc86dacf71db03660fd582dfaf8719149df1369365b6  adapter.js
80d5731847f6eb2f5b41f0331cec423bb138494f1c4d01d7d7c1875031208bdb  infer.py
73fdad0196c44bb7883be2c73ec7f6895546869d31a8e64f7980bbfb9a13f824  hebrew.js
c20957f0ecc1c66f96447f6bab3bf0fdde6bd468688af8a5136b6a4ab980f870  bench.js
```

## Reproduce (from `kriah-site/tools/speech-bench`, about 10 seconds; D = any empty folder outside the project)
```
node kit.js --self-test
node adapter.js --self-test
python3 infer.py --self-test
for v in 1 2 3; do node adapter.js --make-mock D/MOCK-V$v.jsonl --seed $((10+v)) --speaker MOCK-V$v; done
node kit.js mock-session --out D/t1 --speaker MOCK-V1 --seed 21
node kit.js mock-session --out D/t2 --speaker MOCK-V2 --seed 22
node kit.js mock-session --out D/t3 --speaker MOCK-V3 --seed 23
node kit.js mock-session --out D/t3x --speaker MOCK-V3 --seed 31 --heard 'P02-A=מַ,P02-B=מָ,P04-A=UNCLEAR,P04-B=NO_SPEECH'
# D/split.json: pairs odd = calibration, even = held out; speakers calibration MOCK-V1 MOCK-V2, held out MOCK-V3
B="--phones D/MOCK-V3.jsonl --out D/p.csv --split D/split.json --calibrate-from D/MOCK-V1.jsonl,D/MOCK-V2.jsonl"
node adapter.js $B --truth D/t1/actual-truth.csv,D/t2/actual-truth.csv,D/t3/actual-truth.csv
node adapter.js $B --truth D/t1/actual-truth.csv,D/t2/actual-truth.csv,D/t3x/actual-truth.csv
node adapter.js $B
node adapter.js $B --truth D/t1/actual-truth.csv,D/t3/actual-truth.csv
```

## Output (2026-12-25)
```
$ node kit.js --self-test | tail -1
35 ok, 0 failed (MOCK sheets; no voice, no audio; says nothing about any engine or reader)
$ node adapter.js --self-test | tail -1
all ok
85
$ python3 infer.py --self-test | tail -1
all ok
MOCK session MOCK-V1 (made-up listeners, no audio): actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVIDENCE":5} -> D/t1/actual-truth.csv
MOCK session MOCK-V2 (made-up listeners, no audio): actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVIDENCE":5} -> D/t2/actual-truth.csv
MOCK session MOCK-V3 (made-up listeners, no audio): actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVIDENCE":5} -> D/t3/actual-truth.csv
MOCK session MOCK-V3 (made-up listeners, no audio): actual-truth {"RIGHT":49,"NOT_YET":43,"UNRESOLVED":1,"NO_EVIDENCE":6,"AMBIGUOUS":1} -> D/t3x/actual-truth.csv
$ adapter (held-out truth as planned)
MOCK tokens (no audio; says nothing about any engine or reader). havara yeshivish; scored against adjudicated actual truth per speaker; tau 0.3 from calibration speakers MOCK-V1 MOCK-V2 on calibration pairs only
  fit (calibration speakers x calibration pairs): right 44/50 (false red 3), misses caught 44/46 (false green 0), no-evidence to grown-up 4/4, uncertain 9; unresolved 0 and ambiguous 0 not scored
  calibration speakers x held-out pairs: right 47/50 (false red 0), misses caught 39/42 (false green 0), no-evidence to grown-up 4/6, uncertain 10; unresolved 0 and ambiguous 2 not scored
  held-out speaker MOCK-V3 x calibration pairs: right 24/25 (false red 0), misses caught 20/23 (false green 0), no-evidence to grown-up 2/2, uncertain 6; unresolved 0 and ambiguous 0 not scored
  HEADLINE held-out speaker MOCK-V3 x held-out pairs: right 20/25 (false red 1), misses caught 19/21 (false green 0), no-evidence to grown-up 2/3, uncertain 8; unresolved 0 and ambiguous 1 not scored
-> D/p.csv
$ adapter (held-out MOCK-V3 truth: P02-A misread, P02-B read right, P04-A UNCLEAR, P04-B silent)
MOCK tokens (no audio; says nothing about any engine or reader). havara yeshivish; scored against adjudicated actual truth per speaker; tau 0.3 from calibration speakers MOCK-V1 MOCK-V2 on calibration pairs only
  fit (calibration speakers x calibration pairs): right 44/50 (false red 3), misses caught 44/46 (false green 0), no-evidence to grown-up 4/4, uncertain 9; unresolved 0 and ambiguous 0 not scored
  calibration speakers x held-out pairs: right 47/50 (false red 0), misses caught 39/42 (false green 0), no-evidence to grown-up 4/6, uncertain 10; unresolved 0 and ambiguous 2 not scored
  held-out speaker MOCK-V3 x calibration pairs: right 24/25 (false red 0), misses caught 20/23 (false green 0), no-evidence to grown-up 2/2, uncertain 6; unresolved 0 and ambiguous 0 not scored
  HEADLINE held-out speaker MOCK-V3 x held-out pairs: right 19/24 (false red 2), misses caught 17/20 (false green 0), no-evidence to grown-up 2/4, uncertain 8; unresolved 1 and ambiguous 1 not scored
-> D/p.csv
$ adapter without --truth
REFUSED: --truth actual-truth.csv[,...] is needed (what each speaker really said, from kit.js resolve); --planned-labels only for a dry run of the pipe
$ adapter with the MOCK-V2 truth missing
REFUSED: D/MOCK-V2.jsonl: no truth file for speaker MOCK-V2
```

## What it proves (and what it does not)
- **Planned RIGHT, actually read wrong** (self-test, P02-A, model hears the card): 0 false greens against the plan, **1 false green against truth**.
- **Planned NOT_YET, actually read right** (P02-B): 0 false reds against the plan, **1 false red against truth**.
- **UNCLEAR** (P04-A): unresolved 1, taken out of the right count; never counted as no-evidence. **Actually silent** (P04-B) where the model claims a reading: no-evidence to the grown-up 2/4 instead of 2/3.
- **Held-out untouched:** changing only the held-out speaker's truth changes the HEADLINE and nothing else: tau 0.3 and the fit line are byte-identical in both runs.
- In the end-to-end run, P02-A's made-up tokens happen to contain a sound outside the havara, so the adapter said UNCERTAIN there (no false green in that run); the deterministic case is in the self-test.
- It does not show how well any engine hears anyone. Nothing acoustic was measured.

**Later, d9488f4c4 (wording only):** a comment in kit.js now says the Hebrew-only filter narrows free text but does not prevent a name (Dot 23:00). No code changed; kit.js sha256 is now `cdf751a88820e2b284b072421c180a929b5bfe9a6c462f281880017d80344ef8`; kit self-test 35 ok.
