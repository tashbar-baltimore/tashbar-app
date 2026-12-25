# RECEIPT-STRICT-2: REV-SPEECH-TRUTH-2 fixes (MOCK ONLY)

**Mock only.** Made-up phone tokens and made-up listener sheets; the real-format runs are the same made-up tokens re-flagged mock:false with codes V1-V3 only to reach the real-run path. No audio, no model, no provider, no fee, no person, no student data. **Nothing here says how well any engine hears any reader.** Not released, not published.

## What changed (on `6f8ee1feb`, kept)
- **MUST 1, no stale predictions (adapter.js):** the reviewer's patch. The old `--out` file is deleted before any check, and `--out` may not name an input file. A refused run leaves nothing that looks like its result.
- **MUST 2, real runs only on the frozen speaker split (adapter.js):** the reviewer's patch. A real-format run without `--split` + `--calibrate-from` is refused, so there is no hand-picked `--tau` and no speaker calibrating on itself. `--planned-labels` (the labelled dry run) and every mock mode are unchanged.
- **Split shape and tokens (adapter.js):** the patch's list check (a pairs string crashed before), plus: SPLIT must be an object with only `pairs` and `speakers` (and its read-me); `pairs` holds only calibration and heldout; `speakers` holds only calibration, heldout and the rule text of the committed SPLIT.json; pair codes like P01; speaker codes like V1 (MOCK-V1 for mock runs), no spaces, no leading 0; no code twice.
- **Sheets (kit.js, hebrew.js):** AGREED, KEY-ADJ and ADJUDICATE refuse an extra column or a row with an extra cell (a note column can carry a name). `parseCSV(text, columns)` is strict only when asked; every other caller is unchanged.
- Every earlier assertion kept: kit 43 -> 47 ok (4 new), adapter 92 -> 104 ok (12 new, "all ok"), infer all ok. Kit papers and the bench fixture report unchanged (`node kit.js`, `node bench.js` leave the tree clean).

## sha256 (kriah-site/tools/speech-bench)
```
514aa881fc07cf1c2c834667006ac685cfe094f07a49489cd85c29478eac8d32  kit.js
4ffd3c1f97cf1adb9372786997bb83a257ed6f888f9680427e85f3b4356e86ff  adapter.js
01cfd6c81045f3cb8942c49ddef0c825354c5b963e2bddbc645aa3763aed6861  hebrew.js
80d5731847f6eb2f5b41f0331cec423bb138494f1c4d01d7d7c1875031208bdb  infer.py
c20957f0ecc1c66f96447f6bab3bf0fdde6bd468688af8a5136b6a4ab980f870  bench.js
```

## Old fails, new passes
`strict2/repro2.sh <kriah-site/tools/speech-bench> <empty folder outside the project>` (made-up files only). Output on `6f8ee1feb`:
```
== MUST 1: a good run writes p.csv, then a refused run (pairs swapped) with the same --out
  HEADLINE held-out speaker V2 x held-out pairs: right 23/25 (false red 0), misses caught 20/21 (false green 0), no-evidence to grown-up 2/3, uncertai
   p.csv after the good run: present
REFUSED: SPLIT pairs differ from the frozen docs/kriah/royal/speech-kit/SPLIT.json
   p.csv after the refused run: STILL THERE
== MUST 2a: real format, hand-picked --tau 0.4, no split
havara yeshivish; scored against adjudicated actual truth per speaker; tau 0.4
== MUST 2b: real format, --calibrate on its own speaker, no split
havara yeshivish; scored against adjudicated actual truth per speaker; tau 0.3 (calibrated on the calibration pairs: right 22/25 (false red 1), misses
== SPLIT pairstring
TypeError: c.some is not a function
== SPLIT null
TypeError: Cannot read properties of null (reading 'pairs')
== SPLIT extrakey
  HEADLINE held-out speaker V2 x held-out pairs: right 23/25 (false red 0), misses caught 20/21 (false green 0), no-evidence to grown-up 2/3, uncertai
== SPLIT v03
REFUSED: D/V3.jsonl: speaker V3 is not a calibration speaker in SPLIT (a held-out speaker never choose
== SPLIT vbare
  HEADLINE held-out speaker V2 x held-out pairs: right 23/25 (false red 0), misses caught 20/21 (false green 0), no-evidence to grown-up 2/3, uncertai
== SPLIT twice
  HEADLINE held-out speaker V2 x held-out pairs: right 23/25 (false red 0), misses caught 20/21 (false green 0), no-evidence to grown-up 2/3, uncertai
== AGREED control (untouched made-up session)
truth: 100 trials {"RIGHT":50,"NOT_YET":45,"UNCERTAIN":5}; ambiguous P40-B; unresolved 0; actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVID
   truth files left: 1
== AGREED with an extra column (notes)
truth: 100 trials {"RIGHT":50,"NOT_YET":45,"UNCERTAIN":5}; ambiguous P40-B; unresolved 0; actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVID
   truth files left: 1
== AGREED with a row that has an extra cell
REFUSED: AGREED P50-B appears twice
   truth files left: 0
```
Output on this commit:
```
== MUST 1: a good run writes p.csv, then a refused run (pairs swapped) with the same --out
  HEADLINE held-out speaker V2 x held-out pairs: right 23/25 (false red 0), misses caught 20/21 (false green 0), no-evidence to grown-up 2/3, uncertai
   p.csv after the good run: present
REFUSED: SPLIT pairs differ from the frozen docs/kriah/royal/speech-kit/SPLIT.json
   p.csv after the refused run: gone
== MUST 2a: real format, hand-picked --tau 0.4, no split
REFUSED: a real run is scored only on the frozen speaker split: --split SPLIT.json --calibrate-from <calibration speakers>; never a hand-picked --tau 
== MUST 2b: real format, --calibrate on its own speaker, no split
REFUSED: a real run is scored only on the frozen speaker split: --split SPLIT.json --calibrate-from <calibration speakers>; never a hand-picked --tau 
== SPLIT pairstring
REFUSED: SPLIT pairs and speakers must be lists of codes
== SPLIT null
REFUSED: SPLIT must be an object with only pairs and speakers
== SPLIT extrakey
REFUSED: SPLIT pairs may hold only calibration and heldout
== SPLIT v03
REFUSED: SPLIT speakers must be codes like V1 (no spaces, no leading 0, no names)
== SPLIT vbare
REFUSED: SPLIT speakers must be codes like V1 (no spaces, no leading 0, no names)
== SPLIT twice
REFUSED: SPLIT lists a code twice
== AGREED control (untouched made-up session)
truth: 100 trials {"RIGHT":50,"NOT_YET":45,"UNCERTAIN":5}; ambiguous P40-B; unresolved 0; actual-truth {"RIGHT":50,"NOT_YET":44,"AMBIGUOUS":1,"NO_EVID
   truth files left: 1
== AGREED with an extra column (notes)
REFUSED: AGREED must have exactly the columns id,heard (it has id,heard,notes)
   truth files left: 0
== AGREED with a row that has an extra cell
REFUSED: AGREED row 102 has 3 cells, not 2
   truth files left: 0
```
(The old "extra cell" row was refused only by accident, as a doubled clip; the new refusal names the extra cell.)

## The reviewer's probes, paths pointed at this checkout
- `rev-speech-truth-2/probe2.py` (3CC, 44 checks + 2 more): on `6f8ee1feb` **40 ok, 6 fail** (as the review); on this commit **46 ok, 0 fail** (the 44 the review passed with its patch, plus the 2 AGREED extra-column checks it left failing).
- `rev-speech-truth/probe.py` (3CC, run after its `attack.sh`): **35 ok, 0 fail**. (It first failed its baseline here because the committed SPLIT.json carries a `rule` text under speakers; the rule text is now allowed and a self-test runs the committed file as it is.)

## Earlier receipts
- `strict/repro.sh` (RECEIPT-STRICT): 19 of 19 output lines identical.
- RECEIPT-ACTUAL-TRUTH end-to-end lines: identical (the last, refused run now also leaves no `p.csv`).

## What it does not prove
Nothing about any engine, model or reader; no real audio has ever been used. The next step is a fresh review by a session that is neither C (who wrote this) nor 3CC (who wrote the patch and its probes).
