# REV-B-NEXT-3 (session_012D4Av6HF3r7TXAumKnNgpV): Royal Next c2c4bdb71

- Suites on c2c4bdb71 (run-*.txt): play-royal 249 ok, next 114, learning 66, academic-flow 101, new-reader 34, returning 28, journey-check 26, run-precision 20. All 0 FAIL.
- play-struggle-rev3.js is REV-B-NEXT-2's struggling-reader probe, copied into kriah-site/public/royal/tests/ to run, plus:
  - PLACE_RIGHT=1: right answers in placement, so he is placed past lesson 0 and knows other signs.
  - SOPTS: JSON play options. gapMiss:true makes him miss the gap reads after a gate miss.
  - Its 3-gate assertion FAILs by design when gateMiss is 1; read the printed JSON.
- run-gap-right: after the 1st gate miss come the repair, א and בּ (read alone today), then the gate, which he passes.
- run-gap-miss: he misses the gap reads, and 4 re-reads land AFTER the gate (steps from the gate: gate, read א, read row, read row, read בּ, run).
- RN-GATE-LAST.patch: a gap re-read is clamped to before the next gate. run-gap-miss-fix: the gate is last (gate, run, end). play-royal-fix 249, next 114, academic-flow 101, new-reader 34, all 0 FAIL.
