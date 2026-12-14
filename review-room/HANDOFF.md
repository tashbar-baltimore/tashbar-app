# HANDOFF: 2.0 comprehension Review Rooms (branch claude/focused-cerf-9arl4f)

Instructions: `review-room/build-kit/HANDOFF-PROMPT.md` (the HoS's handoff, binding), plan in `review-room/build-kit/README.md`.

## Done (2026-12-14)
- Copied the first Review Room (slug edb51871-…, version 1797210657-668b, 452 files) here; every file matched its sha256. pics/ come from art/pics (all present) plus the 4 t2c-* pictures in build-kit/lane-t2c/pics.
- HoS chose one Review Room per skill. Nine rooms created on account 02 (see build-kit/rooms.json for slugs, urls, versions). Home room holds the plan, ladders and T-0002; the eight skill rooms are shells until their lessons' picture pass is done; until then their lessons link to the first room.
- Player edit: room.json links (recorded in build-kit/player-edits.json). db + user declared on every room.

## Next step
1. Picture pass (Job A) on the 37 published lessons, skill by skill, with lane folders `build-kit/lane-<worker>/`; then publish each skill room with its lessons (rooms.py) and mark them `live` in rooms.json.
2. First art-library PR: the 4 t2c-* pictures + the first ~36 new ones.
3. Build T-0033–36, T-0040–43, T-0047–50, then the rest of plan.json.

## Open
- The first room (owned by the HoS) cannot be edited from account 02; once all lessons have moved, the HoS can point it at the new home room.
