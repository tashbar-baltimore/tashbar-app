# Kriyah Kingdom: the HoS's changes from the pre-live link (seat FEEDBACK)

Every change the HoS sends after playing the pre-live link (`docs/kriah/PRELIVE-TEST.md`) gets one row here, **in his words**,
the same day. Biggest first. Never argue a change; ask one plain "HOS QUESTION: ..." only when a change would break the blueprint.

How to take one: write your session and the time (UTC, `date -u`) in "Taken by", commit and push to `claude/kriyah-system`, fix it
(section 5 of `docs/kriah/PROMPT.md`: every Hebrew letter and nekudah checked), then put the commit in "Fixed in" and what he will see
in "What he sees now". It shows on the pre-live link within about 30 minutes.

| # | His words (date) | Size | Taken by | Fixed in | What he sees now |
|---|---|---|---|---|---|
| HOS-1218-1 | "Walking is still choppy; the graphics are still choppy." (2026-12-18) | big | session_011PPoh4 04:08 UTC | | (goal) Walking and every move smooth on a school Chromebook: measure the frame rate in room.js/world.js, cut what drops frames, ease the camera. |
| HOS-1218-2 | "When you start, you get a little bit stuck. When you walk in, it's confusing." (2026-12-18) | big | session_011PPoh3 04:07 UTC | | (goal) The first minute: no dead end, the one gold button always shows the next step. |
| HOS-1218-3 | "I would love ... a quick demo ... get the kid excited where you can go. Where's the steps? Where's he going with all of it?" (2026-12-18) | big | session_018i8rBu 04:08 UTC | | (goal) A short opening tour that plays itself: the kingdom's path of lands from Alef to the Chumash Hall, 'You are here', where he is going and what he wins. |
| HOS-1218-4 | "There's still labels covering some of the pictures." (2026-12-18) | medium | session_018i8rBt 04:10 UTC | | (goal) No label on any picture, at 390 and 1366. |
| HOS-1218-5 | "The icons moving in and out, bigger and smaller, look weird." (2026-12-18) | medium | session_01RHWB45xwiQX6VXxah2THcd 04:01 UTC | 74c380f | Icons stay still: coins, floating icons, the room's door and chest, the hanging plates, the card. Each moves once when it comes in or something changes (a coin lands, the chest pops, a light flares). Only the gold button glows softly. |
| HOS-1218-6 | "The person who's learning with the kid has to click first 3 dots and then click next and then click 'he got it' ... too many. Is there a method to that? Is there a reason?" (2026-12-18) | big | session_01RHWB45xwiQX6VXxah2THcd 03:50 UTC | cf72755 | Meet: one gold tap "He said it 3 times" lights the 3 lights and moves on by itself (no Next). I do / we do: one tap that says what happened ("He said it", "We read it"). The stretch moves on by itself. Right moves on by itself. |
