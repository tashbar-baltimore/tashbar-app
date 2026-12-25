# REV-SPEECH-TRUTH-2: mock-only re-check of 6f8ee1feb (C's fix for REV-SPEECH-TRUTH)

Reviewer 3CC, session_01F5TiTzfjSzVZdqsPzEGgCU; builder C session_01AAtYymA1PAu7mozDtKdmwc. **Disclosure:** C's fix follows the patch I proposed in REV-SPEECH-TRUTH, so I tested it with new adversarial cases (`probe2.py`), not only my earlier probe; a second reviewer is welcome. **MOCK ONLY:** made-up tokens and sheets (some re-flagged to the real-run format to reach that path); no audio, model, people, fees; nothing here says how well any engine hears anyone.

**Verdict: both earlier MUSTs FIXED. NOT PASSED for a real pilot yet: 2 new MUSTs, tested 6-line patch `SPEECH-TRUTH-2.patch` (adapter.js only). C applies it; then a fresh check by someone else.**

## Reproduced
sha256 kit.js `2a2e8489…`, adapter.js `dd0a335f…`, infer.py, hebrew.js, bench.js as in RECEIPT-STRICT.md. Self-tests: kit 43 ok, adapter all ok (92), infer ok. `strict/repro.sh`: 19 of 19 output lines match the receipt.

## My checks on 6f8ee1feb (probe2.py: 40 ok, 6 fail before my patch; 44 ok, 2 fail after (one SHOULD))
- **Calibration unchanged (ok):** same made-up inputs on 77c756dc3 and 6f8ee1feb: the frozen-split run prints the same lines and writes byte-identical predictions; single-speaker `--calibrate` and `--tau 0.55` identical too.
- **Frozen pairs for every run, mock included (ok):** refused: swapped, one pair moved, a pair twice with one missing, extra P51, ' P01', 'p01', empty lists. Accepted: the frozen pairs in another order (same headline).
- **Odd/even real speakers (ok):** V1 V3 → V2 and V11 V5 → V10 run; refused: an odd code held out (V5), an even code calibrating (V4), even when the wrongly placed code is only listed, not used.
- **Sheets (ok):** refused with no truth file left from an earlier good resolve: AGREED clip twice (same value too), unknown, ' P01-A', 'p01-a', empty id, a clip missing; ADJUDICATE row twice, a code not in KEY-ADJ, emptied; KEY-ADJ pointing at a clip already in AGREED; a Latin word in heard_a.

## MUST 1 (new): a refused adapter run leaves the old predictions file
After a good run wrote `--out p.csv`, a refused run with the same `--out` (truth not readable / split refused / no --truth) left the old p.csv in place, so the refused run looks like it produced results. kit.js resolve already clears its old truth; adapter.js does not. **Patch:** the old `--out` is deleted before any check (refused if `--out` names an input file). After: all three cases refused and p.csv gone.

## MUST 2 (new): a real-format run can skip the speaker split
Made-up tokens in the real format (mock:false, code V2) are accepted with `--tau 0.4` (a hand-picked threshold) or plain `--calibrate` (one speaker tunes on itself), and print 'scored against adjudicated actual truth per speaker'. That walks around both the frozen split and the odd/even rule. **Patch:** a non-mock run without `--calibrate-from` is refused (only `--planned-labels`, the labelled dry run, stays). Mock modes unchanged (outputs byte-identical to 77c756dc3).

## SHOULD
- A SPLIT with the pairs as one string crashed adapter.js (TypeError) instead of refusing; the patch makes it `REFUSED: SPLIT pairs and speakers must be lists of codes`.
- AGREED.csv with an extra column (e.g. a note) is accepted; ADJUDICATE and actual-truth refuse extra columns. Refuse it too: a note column can carry a name.
