# SPEECH-BENCH handoff (lane C / SPEECH-BENCH, lock `claude/claim-speech-bench`)

## Done (all on `claude/claim-speech-bench`)
| SHA | what |
|---|---|
| `ea2c769af` | `bench.js`: a fixture report of the 100 planned trials, 20 unknown cases, research note |
| `06b1f7b0c` | `infer.py` (offline, approved manifest only), `adapter.js` (phones to RIGHT / NOT_YET / UNCERTAIN, with calibrated abstain), havara-specific corrections, volunteer protocol draft |
| `468c86459` | Dot's noon review: bad or mixed input refused, true CTC blank, no safe calibration means no operating point, ambiguity only when scoring |
| `37f570c52` | first kit: recording script, scorer sheet, manifest template, rubric, sources shortlist, handoff (kept as the proof Dot reviewed) |
| `f2e9e04ed` | Dot's 22:00 review: blind two-listener first pass with crypto-random codes (`kit.js blind/merge`), separate blind adjudication, truth against the target only at the end (`kit.js resolve`); ANSWER-KEY replaces the scorer sheet (never shown to listeners); SPLIT.json + `adapter.js --split --calibrate-from` (held-out speakers and pairs, headline = held-out x held-out, refusals for any leak); speaker codes in infer.py and phones files (names refused); free text limited to short pointed Hebrew or fixed words, real sheets refused inside a git worktree; corrected sources wording; protocol steps updated |
| `2238f616c` (head `77c756dc3`) | Royal board MUST (DEC25) on f2e9e04ed: the adapter's tally, calibration and report now count against each speaker's ADJUDICATED actual truth (`kit.js resolve --speaker` writes `actual-truth.csv`; `adapter.js --truth`), never the planned `proposed_label`; strict speaker/clip/havara/mock matching with refusals for missing, repeated, extra or mismatched truth; UNRESOLVED and AMBIGUOUS counted apart from NO_EVIDENCE; held-out truth never reaches calibration; `kit.js mock-session` for made-up sessions; receipt `speech-kit/RECEIPT-ACTUAL-TRUTH.md` |
| `6f8ee1feb` | REV-SPEECH-TRUTH (3CC) 2 MUSTs: SPEECH-TRUTH-STRICT patch applied; pairs frozen to the committed SPLIT.json for every run, speakers by the enrollment rule (odd calibrate, even held out) for real runs; kit.js resolve refuses doubled or unknown AGREED / KEY-ADJ rows and an adjudicated clip already agreed, and leaves no stale truth; receipt `speech-kit/RECEIPT-STRICT.md`, `strict/repro.sh` |
| this commit | REV-SPEECH-TRUTH-2 (3CC) 2 MUSTs and 2 SHOULDs: SPEECH-TRUTH-2 patch applied; a refused adapter run leaves no old `--out` (and `--out` may not name an input); a real-format run without `--split` + `--calibrate-from` is refused (no hand-picked `--tau`, no speaker calibrating on itself); SPLIT shape and tokens are strict (an object with pairs and speakers only, the rule text allowed; codes P01 / V1 or MOCK-V1, no leading 0, no code twice; never a crash); AGREED, KEY-ADJ and ADJUDICATE refuse an extra column or a row with an extra cell. Every earlier assertion kept (kit 43 -> 47, adapter 92 -> 104). Receipt `RECEIPT-STRICT-2.md`, `strict2/repro2.sh`. |

**What the tests are:** mock only (made-up phone tokens and made-up listener sheets). **This is not a voice test.** No audio was recorded or used, no model was run, no provider was used, nobody was contacted, nothing was released.

## Decided, and why
- **Truth = what two BLIND listeners heard (and, where they differ, a separate blind adjudicator), never what the card planned.** Listeners see only random codes; the target enters only in `kit.js resolve` (Dot 22:00: the old scorer sheet showed target, card and expected sounds to the raters).
- **The kit finds ambiguity by sound.** It reached P40-B (all havaros) and P10-B (chassidish only) on its own, the same as the hand-written corrections. The corrections file stays as the audit record.
- **Unresolved trials (adjudicator UNCLEAR) are left out and counted, never guessed.**
- **The adapter scores against what each speaker actually said, never the plan** (Royal board MUST, DEC25). A volunteer who misreads a RIGHT card makes that clip NOT_YET for that volunteer only; a model that says RIGHT there is a false green. UNRESOLVED (listeners could not tell) is counted apart and is never no-evidence. `--planned-labels` is a dry run only and is refused for a speaker hold-out.
- **Free text is narrowed, not name-proof** (Dot 23:00): only pointed Hebrew of at most 3 words or UNCLEAR / NO_SPEECH / OTHER_SPEECH; Latin, digits, punctuation, long or unpointed text refused; real sheets refused inside a git worktree. A short pointed Hebrew word can still spell a name, so a heard name is written OTHER_SPEECH, sheets stay offline and unsynced, and only counts leave the laptop.
- **No tuning on held-out data:** tau comes only from calibration speakers on calibration pairs; the headline is held-out speaker x held-out pairs. On MOCK tokens the hold-out already shows its value: a tau safe on calibration (every no-evidence to the grown-up) let 2 of 6 held-out no-evidence trials through. Not tuned away: it is what a real run must check.
- **Sources:** the only *presently verified* suitable source of test audio is consenting school adults; licensed external human recordings may qualify if separately verified.
- **Computer voices are never evidence.** The library's `voice-sample-*` files are text-to-speech.

## Next step (the exact one)
**It waits on the HoS.** He approves or changes `SPEECH-BENCH-VOLUNTEER-PROTOCOL.md` and `speech-kit/README.md` with one written line on the Royal board. Nobody does anything until that line exists.

**Work that waits on nothing:**
1. A qualified Ashkenazi reader reviews the four provisional havara maps in `hebrew.js` and the replacement for P40-B. This needs that person, so it is a HOS QUESTION, not something to do now.
2. Optional, offline: add an Allosaurus output reader to `adapter.js`, so the same consented audio can be compared on two phone models. Only when approved; it is GPL-3.0, so research only.

## How to run the checks (no audio, about 5 seconds)
```
cd kriah-site/tools/speech-bench
node kit.js --self-test        # 47 ok (MOCK sheets)
node adapter.js --self-test    # all ok (104, MOCK tokens; split and truth refusals, planned-right/actual-wrong and converse)
python3 infer.py --self-test   # all ok (12)
node bench.js                  # rewrites docs/kriah/royal/SPEECH-BENCH-REPORT.md (same input, same file)
node kit.js                    # rewrites speech-kit/ RECORDING-SCRIPT.md, ANSWER-KEY.csv, SPLIT.json, MANIFEST-TEMPLATE.json (same input, same files)
```

## Not mine, not duplicated
- The A/B Royal candidate work (candidate 7, the Friday offline package) belongs to A and B.
- This lane changes no game file and no 1.0 file.

## STRICT-3 (DEC25, REV-SPEECH-TRUTH-3 SHOULD)
- `--planned-labels` on real-format phones is refused (any tau, calibrate or split); MOCK dry runs unchanged. Adapter 107 ok, kit 47 ok, both receipts identical, reviewer probes 54/55 identical plus the intended refusal. `RECEIPT-STRICT-3.md`.
- Next: a fresh reviewer (not this session, not 3CC) re-looks; mock only, no real voice.

## SPEECH-ENGINES (separate seat, branch `claude/claim-speech-engines`, from strict3 `2074a2c0c`, which stays frozen for REV-SPEECH-TRUTH-4)
- **Done:** `engines/` (hyps.js, run.py, score.js, clips.js, README) and the teaching-clip register `docs/kriah/royal/teaching-sounds/register.json`. Four open engines installed and run locally on non-speech controls only: receipt `RECEIPT-ENGINES-CONTROL.md`. No voice, no accuracy.
- **Decided:** forced choice only behind a speech gate (it "picks" readings on silence); Allosaurus compared letter by letter (no eɪ/oɪ symbols); Whisper is a negative control only; teaching clips are a separate register and need granted permission, an adult reader, an expert havara check and a teacher's approval; generated speech refused.
- **Pilot kit (2026-12-25, HoS approved PILOT PREPARATION, Royal fbcc61694, forms 88b504e31):** `pilot/` is a Windows offline kit: setup and launcher .bat files, pinned models, a control-only dry-run, the recorder and the operator page. Receipt: `RECEIPT-PILOT-KIT.md`. Allosaurus is now gated by Meta speech share, because it invents phones on a beep.
- **Next step:** the HoS designates the coordinator, 2 raters and a qualified havara expert; then a real Windows install test (`pilot.py prepare`, `SETUP-LAPTOP.bat`, `START-PILOT.bat dry-run`). Only after that, adults who each consent. Meanwhile: a fresh reviewer for `engines/` + `pilot/` (not me).
- **Teaching voice (2026-12-25):** `teaching/plan.js` builds the chapter-1 clip list (10 needs) from the candidate at fcde61d2f into `docs/kriah/royal/teaching-sounds/chapter-1-assets.json`. `teaching/teach-audio.js` (KKTeach) plays only approved clips, else 'grownup'; it pauses listening while a clip plays. `run.py` refuses teaching clips. The plan and the proposed say.js hook for the A/B owner: `docs/kriah/royal/teaching-sounds/TEACHING-PLAN.md`. Checks: `node teaching/plan.js --self-test` (7), `node teaching/teach-audio.test.js` (23), clips 15, run.py 14.
- **Blockers:** no approved adult audio; havara maps provisional (qualified Ashkenazi reader); Partners in Torah permission requested, not granted; MyRabbi has no integration or API permission and its recordings are never copied (manual UI check only after approval).
- **Checks:** `node engines/hyps.js --self-test` (16), `node engines/score.js --self-test` (14), `python3 pilot/pilot.py --self-test` (26), `node engines/clips.js --self-test` (12), `python3 engines/run.py --self-test` (12 with torch).
