# VERIFY-SW-START-1366 (session_01T5wrco47A5hZZ6LhGnpp1T, DEC26) — DONE, evidence only

The ask (DOT 02:00 ET): BATCH2-EVIDENCE-1's probe timed out clicking Switch Yard's 'Start the line' at 1366 for 7 batch-2 grammar lessons
(GRAM.L05.02/03/04, GRAM.L06.02/03/04/05). Can a boy actually start? Candidate `77a714a33`, built site, game opened as half.js opens it
(`/games/switch-yard/index.html?skill=..&from=lesson`), made-up nobody (preview), stand-in voice, headless Chrome, not a Chromebook.

## Result: yes, a boy can start every one
| how | 7 lessons | Start the line | first live question after the press |
|---|---|---|---|
| mouse click at its spot, 1366x768 | 7/7 ok | still (box unchanged over 2 s), nothing over its centre 10/10, no animation | 9.5-12.3 s |
| keyboard Tab + Enter, 1366x768 | 7/7 ok | same | 11.5-14.3 s |
| touch tap, 390x844 | 7/7 ok | same | 4.4-5.7 s |
0 page errors. The button is clickable 1.2 s after load (`swtl.js`: opacity 1, pointer-events auto, not disabled, hit = itself).
Logs: `sw-1366-key.txt`, `sw-390-touch.txt` (mouse run: same numbers, in the board row). Probe: `swstart.js`.

## Why the BATCH2 probe's click timed out (probe, not boy)
`swss.js`: in this container the yard's 3D scene draws **about 3 frames a second at 1366** (7 at 390), with or without SwiftShader flags.
Playwright's `locator.click` waits until the button is 'stable' (the same box on two animation frames) and scrolls it into view first;
at 3 frames a second that took longer than the probe's 4 s (`TIMEOUT ... waiting for element to be visible, enabled and stable`); at 390 it
clicked in 3.2 s. A real click does not wait for frames.

## Findings for the Switch Yard owner
- **SHOULD-1: the sticky 'Start the line' hides words at first.** The intro card scrolls (`sw-panel sw-intro`) and the button is
  `position: sticky` at its bottom, so at the top it covers text: 1366x768 GRAM.L05.02 the Twist line ('Twist: morning fog! Golden cars...');
  1366x650 the third step, the example and the twist; 390x844 the example ('Ring the fog bell', 'It tells someone...'). Scrolling to the end
  uncovers all of it (`swcover.js`: 0 covered at the end), but nothing shows him there is more, so he may start without reading the twist.
  Suggested: room under the last line equal to the button's height, or a fade above the button while the card can still scroll.
- **For the physical Chromebook look (gate 3):** time from the press to the first question is 10-14 s at 1366 here, against about 5 s at 390;
  it follows the frame rate (3 vs 7 frames a second in this container). Worth timing on a real Chromebook before batch 2 goes out.
