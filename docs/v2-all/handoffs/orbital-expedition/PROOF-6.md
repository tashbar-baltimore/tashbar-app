# Orbital Expedition proof 6 — replay-depth upgrade (not independently cleared)

Exact game commit `a04cee9dd16f059660055d52c85a2a96e46469d7`, isolated `claude/claim-g-orbital-expedition`. Frozen independently passed proof 5 `bc53ebd5f3a1d0774e124380ce4d7df31b025d29` unchanged in history. Shared Flight bank and app routes unchanged.

- Compared with 7 possible G3 cargo walks, there are now 500 mathematically distinct cargo walks, 1024 different missing rectangle corners, 72 dock plotting coordinates. The original Grade 4 grid5 skill ranges are preserved exactly (walk start 0–4, across/up 1–5 unequal; rectangle low corners 1–4 and high corners 6–9; drops 1–9 unequal). Canonical same-skill G1/G2/G3/G4 items are reused where they fit and geometry deduplicated.
- For equivalent generated practice, each stable private geometry key is recorded with `practiceSource: orbital-equivalent` and `item:null`, never a made-up canonical index; existing source items retain real level/index. Only source items call original bank judge. All equivalent correct targets, swaps and one-off errors use the precise plotted coordinate, not motion or proximity guesses.
- Shuffled fresh decks persist across consecutive Play again expeditions while page is open; no repeats until a deck exhausts (then no repeated item in the same expedition). No cross-session persistent storage; no learner records.
- Existing actual free flying/cargo capture/receiving dock, idle gating, two separate misses/teaching, layout bias correction and accessibility remain. No new artwork, audio, network, deployment or production changes.

## Owner tests
`node docs/v2-all/handoffs/orbital-expedition/test-replay.cjs .`: actual exact source pool/judge/deck/geometry; all 1596 unique items correct, 1596 wrong single-coordinate probes rejected, 260 expeditions / 3120 jobs with no repeat until exhaustion, 12,000 cargo layout samples no duplicate/out-of-bounds/start overlap/incorrect target.
`node docs/v2-all/handoffs/orbital-expedition/test-replay-mock.cjs .` (with @napi-rs/canvas installed): actual source bank simulated DOM + native canvas, 1366x490 and 390x405, 12 jobs, 9 first try, 22 decisions each; idle pause, keyboard/touch, per-phase wrong attempts and help, receipt source provenance all pass. Simulated times 35.7/34.8 s, not real browser performance.

Independent review requested REV-G-ORBITAL-6 fresh other reviewer, physical cold play both sizes at 150%, first-try evidence, actual generated variants at all bounds, no duplicate/visual correctness cue, replay through multiple expeditions; no real browser/Chromebook verified. This widens practice substantially but does NOT yet deliver different mission environments beyond three current physical tasks nor year-long persistent progress. No publish.
