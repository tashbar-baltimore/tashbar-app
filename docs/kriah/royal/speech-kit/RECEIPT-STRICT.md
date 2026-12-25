# Receipt: SPEECH-TRUTH-STRICT (REV-SPEECH-TRUTH 2 MUSTs, 3CC) applied on 77c756dc3

**MOCK ONLY. Not a voice test.** Made-up tokens and made-up listener sheets. No audio, no model, no paid service, no real people, no names, no children. No number here says how well anything hears anyone.

## What changed
- **MUST 1, frozen split (adapter.js):** the reviewer's patch, plus one widening. The **pairs** must equal the committed `docs/kriah/royal/speech-kit/SPLIT.json` for **every** run, mock included (the patch froze them only for real runs; the reviewer's own probe P1 swaps pairs on a mock run and still failed). The **speaker partition** follows the enrollment rule (odd codes calibrate, even codes are held out) for every real-format run. Mock runs keep their MOCK speaker codes, so the earlier receipt reproduces byte for byte.
- **MUST 2, no collapsing (kit.js resolve):** the reviewer's patch (AGREED clip twice, AGREED clip not in the benchmark, adjudicated clip already in AGREED: refused), plus KEY-ADJ strictness (a code twice, a clip twice, a clip not in the benchmark: refused) and no stale output (resolve deletes its own old truth files first, so a refused run never leaves an earlier truth file behind).
- Every earlier assertion kept: kit 35 -> 43 ok (8 new), adapter 85 -> 92 ok (7 new), infer 12 ok. Kit papers and the bench fixture report unchanged. `RECEIPT-ACTUAL-TRUTH.md` end-to-end lines reproduce identically.

## Files (sha256)
```
2a2e84891a0272e61b315d45fa15358c1e103075d9db7db6a6c3c9ded549b0bf  kit.js
dd0a335fe418d59a4274b26152d9f501a92b4bf194fb04898c35cc7af485c12a  adapter.js
80d5731847f6eb2f5b41f0331cec423bb138494f1c4d01d7d7c1875031208bdb  infer.py
73fdad0196c44bb7883be2c73ec7f6895546869d31a8e64f7980bbfb9a13f824  hebrew.js
c20957f0ecc1c66f96447f6bab3bf0fdde6bd468688af8a5136b6a4ab980f870  bench.js
```

## Reproduce
`strict/repro.sh <kriah-site/tools/speech-bench> <empty folder outside the project>` (made-up files; real-format runs are the same made-up tokens re-flagged mock:false with codes V1-V3 only to reach the real-run path). The reviewer's `rev-speech-truth/probe.py` with its paths pointed at this checkout: **35 ok, 0 fail** (was 34 ok, 1 fail: P1).

### Old (77c756dc3)
```
== MUST 1a: frozen pairs, odd codes calibrate (V1 V3), V2 held out
havara yeshivish; scored against adjudicated actual truth per speaker; tau 0.3 from calibration speakers V1 V3 on calibration pairs only
  HEADLINE held-out speaker V2 x held-out pairs: right 23/25 (false red 0), misses caught 20/21 (false green 0), no-evidence to grown-up 2/3, uncertain 5; unresolved 0 an
== MUST 1b: pairs swapped after the results
havara yeshivish; scored against adjudicated actual truth per speaker; tau 0.35 from calibration speakers V1 V3 on calibration pairs only
  HEADLINE held-out speaker V2 x held-out pairs: right 22/25 (false red 1), misses caught 20/23 (false green 0), no-evidence to grown-up 2/2, uncertain 7; unresolved 0 an
== MUST 2 control: an untouched made-up session
truth: 100 trials {"RIGHT":50,"NOT_YET":45,"UNCERTAIN":5}; ambiguous P40-B; unresolved 0; actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVIDENCE":5}
== MUST 2a: AGREED has P01-A twice (second row NO_SPEECH)
truth: 100 trials {"UNCERTAIN":6,"NOT_YET":45,"RIGHT":49}; ambiguous P40-B; unresolved 0; actual-truth {"NO_EVIDENCE":6,"NOT_YET":44,"RIGHT":49,"AMBIGUOUS":1}
"MOCK-V1","P01-A","yeshivish","NO_EVIDENCE","true"
== MUST 2b: AGREED has a clip that does not exist (Q01-A)
truth: 100 trials {"RIGHT":50,"NOT_YET":45,"UNCERTAIN":5}; ambiguous P40-B; unresolved 0; actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVIDENCE":5}
== MUST 2c: the adjudicated clip P02-A is also in AGREED (NO_SPEECH)
truth: 100 trials {"RIGHT":50,"NOT_YET":45,"UNCERTAIN":5}; ambiguous P40-B; unresolved 0; actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVIDENCE":5}
"MOCK-V1","P02-A","yeshivish","RIGHT","true"
== MUST 2d: KEY-ADJ names a clip that does not exist (Q99-A)
REFUSED: P02-A: in neither AGREED nor the adjudication (a sheet was cut)
== MUST 2e: KEY-ADJ gives the code JAAAAA twice (P02-A, then P03-A)
REFUSED: P02-A: in neither AGREED nor the adjudication (a sheet was cut)
"MOCK-V1","P02-A","yeshivish","RIGHT","true"
"MOCK-V1","P03-A","yeshivish","RIGHT","true"
```
(2d and 2e were refused only by accident, through a missing P02-A, with a wrong reason; 2e left the earlier truth file in place.)

### New (this commit)
```
== MUST 1a: frozen pairs, odd codes calibrate (V1 V3), V2 held out
havara yeshivish; scored against adjudicated actual truth per speaker; tau 0.3 from calibration speakers V1 V3 on calibration pairs only
  HEADLINE held-out speaker V2 x held-out pairs: right 23/25 (false red 0), misses caught 20/21 (false green 0), no-evidence to grown-up 2/3, uncertain 5; unresolved 0 an
== MUST 1b: pairs swapped after the results
REFUSED: SPLIT pairs differ from the frozen docs/kriah/royal/speech-kit/SPLIT.json
== MUST 1c: an even code (V2) calibrates, V1 held out
REFUSED: SPLIT speakers break the enrollment rule: odd codes calibrate, even codes are held out
== MUST 2 control: an untouched made-up session
truth: 100 trials {"RIGHT":50,"NOT_YET":45,"UNCERTAIN":5}; ambiguous P40-B; unresolved 0; actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVIDENCE":5}
== MUST 2a: AGREED has P01-A twice (second row NO_SPEECH)
REFUSED: AGREED P01-A appears twice
== MUST 2b: AGREED has a clip that does not exist (Q01-A)
REFUSED: AGREED Q01-A is not a clip of the benchmark
== MUST 2c: the adjudicated clip P02-A is also in AGREED (NO_SPEECH)
REFUSED: adjudication JAAAAA: this clip is already in AGREED
== MUST 2d: KEY-ADJ names a clip that does not exist (Q99-A)
REFUSED: KEY-ADJ Q99-A is not a clip of the benchmark
== MUST 2e: KEY-ADJ gives the code JAAAAA twice (P02-A, then P03-A)
REFUSED: KEY-ADJ code JAAAAA appears twice
```
