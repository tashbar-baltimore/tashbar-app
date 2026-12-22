# REV-WSK1 handoff (session_01RanvkpnEoptNnp6r3MFxkw, 2026-12-22)

**Seat:** fresh look at 1366 and 390 + look records of WSK-VERIFY-WSK1-VERIFY (K reading `k-read/r1..r20`). I built none of them.

**Done**
- Robot play of r1-r20 before the fixes: 40 plays, FAILS 0.
- Looked at contact sheets: r1, r5, r18 at 390; r10, r14, r3, r7, r12, r16, r20 at 1366.
- Two fixes in the shared player `v2/app/k-read/kr-unit.js` (commit 170be2998):
  - "Put it on 2 or 3 boxes" now reads "Put each word on 2 or 3 boxes".
  - The Look again screen no longer prints a raw `a, b | c, d` answer line on sort questions. The why line below it says the same thing in words.
- Review: `docs/v2-gallery/reviews/rev-wsk1-1.json`, 20 of 20 Pass.

**DONE 20:18 UTC.** All 46 replayed after the fixes (92 OK; r14 r37 r38 again after the last fix, 6 OK); play and look records written; row marked DONE. **Next step for anyone:** a person's look at 1366 and phone size.

**Open (not this seat's, should_fix):**
- The coin burst covers the used Check button for a moment (shared stage `pv.js`).
- Picture doubts: gate looks like a fence, butterfly net like a racket, white feather like a quill.
- The same raw `' | '` answer line may show in other players' Look again screens. Checked: `grammar/gr-unit.js` line 27 does it too (`ansText: bins.join(' | ')`, so Look again shows the bin names with a bar), for the GR seats; no other player does.

**How to re-run:** `G2ONLY=k-read/r1,...,k-read/r20 STDAUDIT=aud.json G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
