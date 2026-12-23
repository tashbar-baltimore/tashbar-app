# Royal Journey seat D: privacy and voice

Owner: session_016N866vDcoutLXghqmEwMXf (took seat D 2026-12-23 07:32 UTC). Branch `claude/kriyah-2-privacy`, this folder only.
Blueprint: `docs/kriah/KRIYAH-2-ROYAL-JOURNEY.md` sections 6 and 7 D. Board: `docs/kriah/ROYAL-BOARD.md` (branch `claude/kriyah-board`).

## What is here
| File | What |
|---|---|
| `privacy.js` | `window.RoyalPrivacy`: the guardian's consent screen (1.0 STEP 4 `../../consent.js`, read only), withdraw, delete a reader, a microphone watch that never opens the mic, the For grown-ups recording and delete part, a storage report. Owns no storage: works on A's reader object and record. |
| `privacy.css` | The consent screen and panel on A's `.rj-card` look. |
| `index.html` | Private test page: one made-up reader (key `royal-privacy-test-v1`). |
| `tests/play-privacy.js` | `node kriah-site/public/royal/privacy/tests/play-privacy.js [shots dir]`: 52 checks, all ok. Rules in node; screens at 1366x768 (mouse and keys) and 390x844 (touch); mic revoked, unplugged and back; delete; lane A's real journey for storage isolation; no request leaves the page. |

## For A: wiring it in (A's files; D does not edit them)
1. `index.html`: load `../consent.js`, `privacy/privacy.css` and `privacy/privacy.js` before `journey.js` (the optional-loader list works too).
2. New reader: after the name and before `mic()`: `if(RoyalPrivacy.needsConsent(r) && !r.consentLater) return RoyalPrivacy.consentView(scene, r, {name:r.name, onDone:() => { save(); mic(); }})`. Teaching never waits on it: "A teacher is setting him up" goes on with recording off.
3. `grownUps()`: add `RoyalPrivacy.panelHTML(r)` and after it is in the page `RoyalPrivacy.bindPanel(p, r, {DB, save, ask:r => { closePanel(); RoyalPrivacy.consentView(scene, r, {name:r.name, onDone:() => { save(); home(); }}); }, done:() => { closePanel(); home(); }})`.
4. During a chapter: `const stop = RoyalPrivacy.micWatch(s => ...)`: 'denied' or 'unplugged' shows the plain recovery card and Try again returns to the same step (lane B `RoyalMic.pauses(state)`); `RoyalMic.stateOf(device, RoyalPrivacy.forMic(r))` gives the learning state. Only for a reader with `r.mic === 'ok'`.
5. Uploads: none. `RoyalPrivacy.mayUpload(r)` is false in this preview whatever the answers.

Found while testing A's 45186d769 (for A): the page loads its fonts from fonts.googleapis.com (a GET with no reader data; the school may want the fonts served from this site). No other request leaves the page, and 1.0's saved keys on the same site are never read or changed.

## What is proven (made-up readers only, synthetic microphone only)
- Declined: no recording and no training (a yes to training without recording is dropped); teaching goes on; nothing sent.
- Recording yes, training no: kept apart. A teacher cannot give the permission. Who answered and when is logged.
- Withdraw: everything off, his random key and the log kept so a later delete request can be honoured.
- Delete: the reader and all his reading are gone from the device; the device moves to the next reader.
- Reload keeps the answers (resume).
- Microphone blocked, unplugged and back are each seen at once, and the microphone is never opened by this file.
- Isolation: 2.0 and 1.0 share one site, so one browser storage. A full 2.0 session leaves every 1.0 key unchanged, never reads one, and writes only `royal-` keys.

## Still needed before any real recording (not engineering; for the HoS and the school's privacy lead)
1. The school's privacy lead and counsel decide what applies (FTC COPPA voice guidance; Dept of Education FERPA / student privacy) and approve the consent words (`consent.js` TEXT).
2. HOS QUESTION (open since 12-22): how long recordings are kept (2 years proposed, `KEEP_YEARS`).
3. A verified parent or guardian: today "Who is answering?" is the adult's word. The school decides how a parent is verified (signed form, the parent's own school account).
4. Where clips would live: a separate production store, encrypted, least access, an audit log, no clip ID reachable from another account, test and production kept apart.
5. Deletion and access requests: who handles them and how fast; the export only of opted-in clips whose consent is still valid (1.0 `tools/clip-export.js`, `clip-purge.js`).

## Listener roadmap (blueprint section 6; reconciles `docs/kriah/LISTENER-PLAN.md` with the two permissions)
- Phase 0 (now): wording and flow; the grown-up's Right / Not yet is the only spoken evidence; the manifest of rebbe recordings (`REBBE-LIST.md`); final adult voice on HOLD.
- Phase 1: after the approvals above, short clips only with a parent's recording yes, started and stopped visibly, tied to one card, with the grown-up's mark. Training use only with the separate training yes. LISTENER-PLAN's "chatter" export rule stays (last talk stretch only).
- Phase 2: a narrow listener (expected sounds against likely errors, Ashkenazi), benchmarked first on clean adult recordings; never a general model.
- Phase 3: shadow mode, reviewed by a rebbe, never scoring; then only high-confidence, reversible help with the grown-up's override.
