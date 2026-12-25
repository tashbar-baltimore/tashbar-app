# REV-SPEECH-TRUTH: independent mock execution review of code 2238f616c / head 77c756dc3

Reviewer: 3CC, session_01F5TiTzfjSzVZdqsPzEGgCU (built nothing in the speech kit; builder C session_01AAtYymA1PAu7mozDtKdmwc). **MOCK ONLY, not a voice test:** made-up tokens and made-up listener sheets; no audio, no model, no provider, no names, no children, no real data. Nothing here says how well any engine hears anyone.

**Verdict: NOT PASSED for a real pilot: 2 MUSTs, both with a tested patch (`SPEECH-TRUTH-STRICT.patch`, 9 lines in kit.js and adapter.js; owner C applies, then a fresh check by someone else).** The core MUST from Dot 23:00 is met: every count is against each speaker's adjudicated truth, and held-out truth never moves the threshold.

## Reproduced
sha256 of kit.js `cdf751a8…`, adapter.js `b6af8692…`, infer.py `80d57318…`, hebrew.js `73fdad01…`, bench.js `c20957f0…`, as in the receipt. Self-tests: kit 35 ok, adapter all ok (85), infer all ok. The receipt's end-to-end run gives tau 0.3 and the same four lines, byte for byte.

## My own probes (`probe.py`, `attack.sh`; 34 ok, 1 fail)
- **No leakage (all ok):** (L1) every held-out-speaker truth label flipped → tau, fit line and calibration-speaker×held-out line unchanged, the HEADLINE changes (right 1/25, false red 20), so truth really is read; (L2) held-out phones' probabilities rerandomised → tau and fit unchanged; (L3) calibration speakers' truth flipped on held-out pairs only → unchanged; (L4) calibration phones weakened on held-out pairs only → unchanged; (L5) calibration truth flipped on calibration pairs → calibration reacts (no safe point), so the plan is not used.
- **Held-out actual errors (ok):** a clip the model hears as the card with high confidence, adjudicated NOT_YET → HEADLINE false green +1; a model NOT_YET adjudicated RIGHT → false red +1; UNRESOLVED counted apart, in no cell; adjudicated silent but the model reads it RIGHT → no-evidence total +1 without a grown-up send, shown as a shortfall.
- **Abstention (ok):** calibration speakers confidently wrong everywhere → tau NONE, all 100 held-out predictions UNCERTAIN; calibration speakers half unheard → tau NONE.
- **Strict truth matching (21 ok):** refused: BOM, lower-case or spaced label, UNCERTAIN or empty label, speaker in other case, MOCK-V03, a name, a real code on mock phones, mock True/empty/false-mismatch, extra column, reordered columns, lower-case id, one row dropped, one row twice, unknown clip, havara mismatch, one row in another havara, header only. Accepted and harmless: CRLF line ends and a fully quoted file (same headline).

## MUST 1: a split chosen after the results is accepted (threshold leakage by choice)
`adapter.js --split` takes any file. Swapping the frozen calibration and held-out pairs gave tau 0.35 instead of 0.3 and a different HEADLINE, with no warning. Speakers are not checked against SPLIT.json's own rule (odd enrollment codes calibrate, even are held out). In a real pilot that lets someone tune on held-out data. **Patch:** for a non-mock run, refuse SPLIT pairs that differ from the committed `docs/kriah/royal/speech-kit/SPLIT.json` and speakers that break the odd/even rule. Mock runs are unchanged, so the owner's receipt and self-tests still pass. Proof with made-up tokens re-flagged as non-mock (codes V1,V3 calibrate, V2 held out): frozen split → tau 0.3, same headline; swapped pairs → `REFUSED: SPLIT pairs differ from the frozen …`; V2 calibrating → `REFUSED: SPLIT speakers break the enrollment rule`.

## MUST 2: kit.js resolve collapses a tampered listener sheet instead of refusing
In AGREED.csv the same clip written twice is accepted and the last row wins (P01-A RIGHT became NO_EVIDENCE with no message), and a row for a clip that does not exist (Q01-A) is dropped silently. The adjudication can also overwrite an AGREED clip. adapter.js refuses a duplicate in actual-truth.csv, but by then the duplicate is gone. **Patch:** resolve refuses an AGREED clip twice, an AGREED clip not in the benchmark, and an adjudicated clip that is already in AGREED. After: `REFUSED: AGREED P01-A appears twice` / `REFUSED: AGREED Q01-A is not a clip of the benchmark`; kit self-test still 35 ok.

## SHOULD
- Report "no-evidence read as RIGHT" as its own count (a green for a silent reader) next to the false greens, not only as a shortfall in "to grown-up a/b".
- Plain `--calibrate` (one speaker, pair split) stays a dry-run tool; say "not a result" on its first line, as `--planned-labels` does.
