# K1-AUDITION 3b: The Word Tower, Reading Level 1 (Enterprise session_01JPKZXDSYPw7HZBdZUg2t7c)

Board `claude/v2-all` (`985134ef4` build), opened as the lesson does: `/games/word-tower/index.html?skill=RDG.L01.0x&from=lesson`.
A Grade 1 boy who reads at Kindergarten level; stand-in voice logs every line; taps only. R1-1 (who and what) at 1366 mouse, R1-2 (the
spot and the time) at 390 touch; one miss and its retry, a second miss on the floor, 30 s idle. Probe `probes/tower-play.js`. 0 page errors.
Both runs reached the end card (8 of 8 messages, 96-100 s of sailing, about 2 min in all).

**Verdict: keep the game. The reading model is right (tap the word in the message, or the lantern); add the pre-reader layer and fix two lines.**

## Good (seen)
- One gold Start, a 3-line spoken story; each message AND its question are read aloud as it appears; 🔊 to hear again.
- He answers by tapping the word in the message (the word is the answer) or a lantern; the 3D lanterns on the water match the card.
- A miss: the right lantern glows, a spoken reason ("A spot is a place. Find the place Dov is at."), the question is asked again; the retry counts, the first-try bar does not fill.
- The second miss on a floor opens How to do it by itself (spoken), with "Back to the lesson" (TEACH, PRACTICE, DEEPEN) and Got it.
- Idle earns nothing: 30 s idle, the message stays, no answer is given, no credit.

## SHOULD (to the G-TOWER owner; COORD to name one)
1. **The message is read aloud before he tries.** A boy who cannot read answers by listening; a boy who can read never has to. This is the pre-reader help, but in the reading game it is on for everyone at once. Teaching decision for the reading owner: say only the question first and the message on 🔊 or after a miss, or keep it for Level 1 only and say so. (Not a defect; HOS QUESTION if the owner is unsure.)
2. **Miss lines that are not plain English:** "Who is people. Find the names of the boys who dig." and "What is a thing. Find the thing Chaim has." (CLAUDE.md plain words). Suggest: "Who means a person. Find the boys who dig." / "What means a thing. Find what Chaim has."
3. **No Watch me before his first message.** The first item starts cold; muted, a pre-reader gets only text ("Tap the word in the message."). Show once: a hand taps the answer word in the first message while the voice says it, then his own.
4. **390: text-only toasts over the play while he reads**: "Bump! Steer around the rocks." and "Tap the word in the message." are not spoken; the boat bumps rocks while he reads the message (wq-01). Either stop the boat while a message is open on the phone, or say the line.
5. **Idle: nothing repeats.** After 30 s idle no line is said again and nothing pulses (same as Market Street). Repeat the question once after ~10 s.

## Limits
- Sound not heard; muted run not played (no demo exists, so muted = text only; SHOULD-3). R1-3 not played. Fluent-reader speed not timed.
- My bot pressed Got it 2.5 s after a How to do it opened, which cut its spoken steps (the button does not wait for the voice).
