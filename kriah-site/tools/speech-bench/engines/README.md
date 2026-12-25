# SPEECH-ENGINES: private adult-only engine comparison (Royal board seat SPEECH-ENGINES)

Not for use on any recording until the HoS approves `SPEECH-BENCH-VOLUNTEER-PROTOCOL.md` with a written line on the Royal board. Adults only, offline, open engines stored locally; no paid API, account, provider upload or external private audio. Never a child's voice. Never generated speech.

| file | what it does |
|---|---|
| `hyps.js` | the choices for each of the 100 cards in one PROVISIONAL havara: the target and its planned wrong readings as phones; cards whose choices sound alike there, and the no-evidence probes, go to the grown-up |
| `run.py` | runs `meta-free` (Meta phones), `meta-fc` (phoneme-sensitive forced choice on the same model), `allo` (Allosaurus, GPL research only) and `whisper` (negative control) on an approved adult manifest; writes what each heard, never audio. `--control-probes` runs non-speech controls only |
| `score.js` | scores each engine ONLY against the blind listeners' adjudicated truth (`kit.js resolve`), thresholds from calibration speakers x calibration pairs, headline held-out x held-out, Wilson intervals, by category, latency |
| `clips.js` | checks the separate register of teacher-approved pronunciation clips (`docs/kriah/royal/teaching-sounds/register.json`) |

The order of a real run (only after approval): record per the protocol -> `kit.js blind` / `merge` / `resolve --speaker` (truth) -> `hyps.js` -> `run.py` per speaker -> `adapter.js` for meta-free and `score.js` for the others. Evidence so far: `docs/kriah/royal/speech-kit/RECEIPT-ENGINES-CONTROL.md` (non-speech controls only; no accuracy).

Manifest = infer.py's, plus `"adult_only": true` and `"source": "consented-adult-volunteer"` (or `"licensed-adult-recording"` with `licence_ref` and `consent_terms_ref`).

Allosaurus is scored only when Meta's speech share is at least 0.2, because it writes phones on a pure tone (`run.py --control-probes` has CTRL-TONE). The operator kit for a school laptop is `../pilot/OPERATOR-KIT.md`.
