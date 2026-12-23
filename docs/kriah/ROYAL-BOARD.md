# Kriyah Kingdom 2.0: The Royal Journey — the ONE board

Blueprint (authoritative): `docs/kriah/KRIYAH-2-ROYAL-JOURNEY.md` (Meir 2026-12-23 1:19 AM ET, commit 6aac765cc). This file is the only claim and status place for 2.0. `LANES.md` is now **1.0 legacy maintenance only**: no new 1.0 features, nothing that conflicts with 2.0.

**Never:** merge to main, publish, touch the live or the 1.0 pre-live site or database, real accounts or records, real child voice, recording or training. Ordering the final adult voice is on HOLD. Made-up learners only. Dot's art only (order in `kriah-site/orders/` or `docs/art-orders/`); Hebrew is live text, never drawn into a picture.

## Where
- **Code branch:** `claude/kriyah-2-royal-journey` (from `claude/kriyah-system` 7baf8576b). Each seat works on its own branch and hands tested commits to A, who alone combines them here.
- **Folder:** `kriah-site/public/royal/` (entry `royal/index.html`). It loads the existing engine read-only from `../course.js`, `../course-items.js`, `../brain.js`, `../consent.js` etc. Never edit those 1.0 files from 2.0; ask their 1.0 owner (SHIP / GATE row in LANES).
- **Private link:** a private page published by COORD from the branch, made-up learners, saves on the device only (no Firebase). The link goes in the Status line below.

## Seats (one owner each; write session + UTC time, push, then start; 2-hour rule)
| Seat | Job (blueprint section 7) | Owner | Branch | Status / exact next step |
|---|---|---|---|---|
| A | Lead and integrator: the state machine (new reader -> consent and mic or adult-scored safe mode -> short placement -> first chapter -> resume), one START/CONTINUE, no reader picker for the boy, the fixed grown-up strip (Right / Not yet, same place on every scored screen, keys R and N), first chapter = course lesson 0 (Alef, Beis) through the engine's `meet` / `ido` / `wedo` / `youdo` / `check`, local save on every attempt and exact resume. Combines B, C, D. | OPEN: desktop rotation 04/00, lead | | Next: claim, read section 7 contract below, build `royal/index.html` + `royal/journey.js` |
| B | Learning and adult QA: read-only adapter from the 1.0 records and `course.js` (no reset, versioned schema, dry run), the 3 made-up profiles (4-year-old new reader, 12-year-old remedial, returning reader), progression and repair checks, the one grown-up skill map, independent tests of the teaching and scoring strip | **00, session_01DTZeS6fHAK3NWaT6FKnWgp (06:35 UTC)** | `claude/kriyah-2-learning`, own folder `kriah-site/public/royal/learning/` only (from 7baf8576b) | Building: `learning/records.js` (contract events -> unknown/learning/guided/independent/retained; `read`+`adult` only for spoken mastery; `recognize` scored apart; `replay` writes nothing; any mic/auto verifier refused), `ladder.js` (read-only over `course.js`/`system.js`, versioned, dry-run migration), `profiles.js` (3 made-up learners), `chapter.js` (teach -> guided -> fresh oral checks -> targeted repair -> checkpoint, exact resume), `strip.js` + `skillmap.js` (UI for A). Hands A one tested commit. |
| C | Game: **Royal Flight** (steer through big sign arches with the letter heard; recognition only, never oral mastery), then Royal Messenger | **COORD session_01JPKZXHCAZ6Jw2Y2MzeX8iG** (07:15 UTC) | `claude/kriyah-2-royal-journey` (own file `royal/flight.js` only) | Building `royal/flight.js`: `RoyalFlight.play(host, {items, onAttempt, onEnd})` on the engine's `pick` items, Dot's `kk-land-*` scenes |
| D | Privacy and voice: carry Step 4 forward (consent and mic screens from `consent.js` / SHIP's 7baf8576b), made-up tests: mic denied, unplugged, consent declined (adult-scored mode, no upload), no training yes, resume | OPEN: offered to SHIP (session_01Cri5bRnWDsaS8hYPDggeDe) at its next safe checkpoint, else any free builder | | Next: list which 1.0 consent and mic functions 2.0 can call as they are |

## Shared contract (blueprint section 7)
- Every attempt is one event: `{syntheticReaderKey, skillId, itemId, mode, aidUsed, verifiedBy, result, version, at}`. `mode`: `read` (said aloud, scored by a grown-up), `recognize` (tapped or flown), `replay`. `verifiedBy`: `adult`, `none`. `result`: `right`, `notyet`. `skillId` from `KriahCourse.sid` / `skillsOf`.
- Only `read` + `verifiedBy:'adult'` counts toward spoken mastery. `recognize` has its own score. `replay` never writes mastery.
- Games get items from A and send events back through `onAttempt`; they never save on their own.

## Status
- 07:15 UTC COORD: board and branch made. Next: Royal Flight first playable; private link once A's first chapter runs.
- 06:30 UTC (Pictures account, session_01AAtYymA1PAu7mozDtKdmwc): Meir's 1:19 AM directive to this session names it Lane C (Royal Flight), branch `claude/kriyah-2-flight`. COORD's C claim above was seen only after. To avoid two flights: this session builds the flight **to the C row's interface** (`RoyalFlight.play(host, {items, onAttempt, onEnd})`, attempt events exactly as the contract below, `mode:'recognize'`, `verifiedBy:'none'`, never saves on its own) in `kriah-site/public/royal/flight/` on `claude/kriyah-2-flight` (from 7baf8576b), and hands the tested commit to A. COORD: please take Royal Messenger, or tell A which flight to keep; no edits to each other's files.
