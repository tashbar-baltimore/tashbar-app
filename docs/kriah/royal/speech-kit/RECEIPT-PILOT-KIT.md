# RECEIPT: adult-only pilot kit (SPEECH-ENGINES), 2026-12-25

Scope: PILOT PREPARATION only (approved on the Royal board at exact fbcc61694, using forms 88b504e31).
Nobody was contacted. No real voice was recorded. No audio and no data went to the cloud or GitHub. Nothing was deployed.

## What the kit is
`kriah-site/tools/speech-bench/pilot/`: a local, offline kit for a school Windows laptop.
- **Install:** `SETUP-LAPTOP.bat` installs from a hash-checked bundle with no network: `pip --no-index --require-hashes` over 60 packages, plus pinned Python 3.13.17 and Node 22.24.0 installers.
- **Run:** `START-PILOT.bat` runs `pilot.py`.
- **Recorder:** `recorder.html` runs on 127.0.0.1 only. The operator uses Record / Keep / Again (once) / Skip.
- **Operator steps:** `OPERATOR-KIT.md` has one page of steps A–K and uses the existing printed forms (Page 1 consent, Page 2 checklist).
- **Models:** `models.lock.json` pins every model file by sha256: the Meta phoneme model at revision 2c733782…, Whisper small, and the Allosaurus uni2005 tar.

## Hard rules in the code (not just on paper)
- **Data folder:** `C:\KriyahPilot` by default. The kit refuses a folder that a sync service watches (OneDrive, Dropbox, Google Drive, iCloud) and any folder inside a git checkout.
- **Offline:** `record` and `score` refuse to run while the laptop is online.
- **Team:** `team` asks 7 yes/no questions (coordinator, 2 raters, a qualified havara expert, a delete date, the forms printed, the laptop offline). Any "no" stops it. No names are stored.
- **Session:** each adult gets one session. It needs 3 consent "yes" answers, a V-code (never a name), a havara, and a delete-by date at most 30 days out. A `TEST` session is the only session allowed without a team.
- **Clips:** each clip must be 16 kHz, mono, 16-bit and 0.2–10 s long. The recorder does no browser storage. Again works once.
- **Export:** `export` copies the score report only if it holds no card ids and no Hebrew text.
- **Delete:** `delete` overwrites every file with zeros, then removes it.

## Evidence, all in this sandbox (Linux), with non-speech input only
| Check | Result |
|---|---|
| Self-tests | pilot 26, run.py 14, score 14, hyps 16, clips 15, kit 47, teaching plan 7, teach-audio 23: all ok (counts as of a11cee38e) |
| `prepare` | bundle built in 14 s, 330 MB, 2 installers + 60 packages, all hash-checked |
| Offline resolve for win_amd64 | `pip download --no-index --require-hashes --platform win_amd64` resolved all 60 |
| `fetch-models` into an empty folder | 68 s, 1.8 GB, all shas match |
| Tampered `vocab.json` | refused by `verify` and by `dry-run` |
| `dry-run` (control signals only: silence, noise, hum, tone) | PASS in 14 s: Meta heard no phones (speech < 0.2) and Whisper heard no text |
| Recorder end to end (Chromium fake mic = beep, TEST session) | Record/Keep/Again/Skip worked; a second Again was disabled; the clipping warning showed; WAV was 16 kHz mono; `finish` gave a manifest of 4 kept and 1 skipped; run.py ran all 4 engines; `delete TEST` wiped the session |

## New finding: Allosaurus invents phones on a pure tone
On the beep, Allosaurus wrote phones (`b̥ i`, `i tʂ ɨ`, `ɒ`). Meta heard nothing (speech share 0.0) and Whisper heard nothing (empty).

Fix: Allosaurus is now scored only when Meta's speech share is at least 0.2, the same gate as forced choice. `score.js` has a self-test for this, and `run.py --control-probes` has a CTRL-TONE probe.

## Not tested, and what it waits on
- **A real Windows install:** waits on a school laptop. The whisper and unicodecsv packages come as source and build during install, which has only been checked on Linux.
- **Any accuracy number:** waits on a designated coordinator, 2 raters and a qualified havara expert, and then on adults who each consent one by one. Until then there is **no** accuracy claim of any kind.
- **Havara maps:** provisional until the expert signs them off.
- **Teacher-approved teaching clips:** Partners in Torah permission is still pending. MyRabbi is not a source (no API permission). The school-adult source has not started.
- **Children:** none, ever, in this kit.
