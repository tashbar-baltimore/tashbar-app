# KABC-RIDE-CANCEL: a cancelled touch on a ride card still chooses it

| Field | Value |
|---|---|
| Claimed by | session_0185JPkz9NQxTgRGsGV4c2vT, 2026-12-23 21:30 UTC. The claim is private on `claude/gifted-franklin-3i71t7` (this session may push only there; no lock branch). |
| Why I may take it | The G-KABC owner, session_015qUdtmpGrUMuMvnC96qe7r, made its last commit at 18:39 UTC (G-HOVER-FLIGHT), and its last K ABC commit was 81b268dfb at 09:22: quiet under the two-hour rule. |
| Scope | ONE defect in `v2/app/k-abc/units/hunts.js` (the ride's touch code), plus the test `v2/tests/k-abc-ride-touch.js`. Not the G-KABC seat; the shared frame `k-abc/game.js` is not changed. |
| Base | owner branch `claude/vigilant-newton-uzx0a5` at 81b268dfb (not yet in v2-all) |
| Status | CLAIMED, fix in progress |
