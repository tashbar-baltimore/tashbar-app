# The Castle of Keys: private proof 1 (seat G-CASTLE-PUZZLE)

Claim: lock branch `claude/claim-g-castle-puzzle` (session_01884AzBShwfLS2xY1WsYWLJ). Work branch: `claude/friendly-carson-3yud6f`, based on `claude/v2-all` 1997c0fce.
Direction: GAMES-2-REBUILD.md, Dec24 22:18 ET, "Castle Rescue / Puzzle Adventure".
Files: `v2/app/lab/castle-puzzle/index.html` and `castle.js` (lab only), plus this folder (`qa.cjs`).
Not linked from the app. No bank, route, server, money or release changes. No new pictures or sounds: the world is drawn in code.
No network calls, no saving (the Snowline bank's one localStorage write is skipped while it loads; QA checks `localStorage.length === 0`).
Open it locally: `python3 -m http.server 8875` from the repo root, then http://localhost:8875/v2/app/lab/castle-puzzle/

## What he does (the skill is the move; the banks judge every answer)
A top-down castle. He walks (arrow keys or WASD, the on-screen pad, or tap where to go) from the courtyard into one of three wings.
Each wing has 7 connected rooms: the Steward's worked example and then his own turn, 4 puzzle rooms (the door opens only when the machine works),
a fast **Chazara Hall** (4 in a row, no walking between them), and the crest room (summary). Each wing has a different machine and a different move:

| Wing | Band | Bank and levels (unchanged) | What he physically does |
|---|---|---|---|
| The Gate Wing | Grade 1 | `YARDBANK` A2 tens and ones (review K2 teens 11-20, A1 one more / ten more) | Turns the tens crank (beams of ten) and the ones crank (single stones) to load the gate lift, then steps on the plate. The portcullis rises only if the lift holds the number. Review items preload the lift ("It holds 47. Make it 10 more."). |
| The Rune Bridge | Grade 2 | `SNOWBANK` WS22 oi / oy spelling items (review WS21 ou / ow) | Picks up sound blocks from the floor and carries them onto the bridge, one block per sound, first sound first. Decoy blocks are the misspellings' own vowel teams. The bridge holds only if it spells the word. |
| The Drawbridge Tower | Grade 4 | `RIVERBANK` W4 add and take away fractions (review W1 equal fractions), the 'spot' items | Walks the marked rail (only 0, 1, 2... are labelled; he counts the steps), drops the anchor, pulls the lever. The drawbridge reaches the far bank only from the right place. The lamp marks the start for adding and taking away. |

- **Worked examples:** the Steward does one whole item, step by step, in every wing (Use or a tap skips him), then "Your turn" with a new item.
- **Helpful misses:** the first miss says what he built and how to fix it, in the lesson's own words: "Your lift holds 1 ten and 7 ones. That is 17. In 71, the first digit says how many beams of ten..."; the wrong bridge block turns red and falls off, with WS22's own rule; on the rail, "too far / not far enough, each step is 1/8", plus the bank's slip line when it is a known slip. The machine shows the miss (the gate jams, the bridge planks crack, the drawbridge falls short or overshoots).
- **No false credit:** a second miss, or "Show me", runs the Steward on THAT item, logs it as helped, and gives him a NEW item to do alone. A key is earned only by a first try with no help. Three stars need 80% first-try AND no help.
- **Earned rewards:** keys (first try, no help), gold torches in each room he got first try, streak praise, the crest and stars on the courtyard banner.
- **No idle mastery:** nothing moves or counts while he is idle (after 25 s a calm reminder of the next step) or paused.
- **Pause** (button or P/Esc) freezes everything, with "Back to the courtyard".

## Checks run on code commit c4727ebcf6d204417c2af8ee222391a1b50f6c84 (castle.js and index.html unchanged since), real Chromium, real input only
`node docs/v2-all/handoffs/castle-puzzle/qa.cjs all all` (fluent and struggling, 1366x768 with mouse and keyboard, 390x844 with touch taps). The test reads `window.CASTLE` but never changes it; it gets right answers only from the same bank the page asks.
- Cold start each run (new browser context): title, courtyard, all three wings end to end, crest summaries, back to the courtyard.
- Fluent: 27 of 27 first try in both sizes, 3 stars each wing; about 4 minutes for all three wings at test speed (about 1 minute per wing in A and C, under 2 in B).
- Struggling (two misses in room 1, one in room 3, every wing): the door never opens on a wrong answer; the shown item is logged helped and never mastered; a missed item never counts as first try; 2 stars each wing.
- Pause 2.5 s: nothing moves or counts. Idle 27 s: no progress, no credit, a calm reminder. No page errors. Nothing wider than the screen. localStorage empty.
- A test bug once made it miss 25+ times in a row in one room: the door never opened and no key was given (no way to guess through).

## Known gaps (honest)
- Not played by a person yet. No real Chromebook frame rate measured (one canvas, no images; should be light).
- On a phone, the Grade 4 rail is small when the line has many steps (0 to 3 in eighths: steps about 13 px apart). Walking with the pad and the snap ring works; tapping one exact step is fiddly. Next: zoom the rail on phones.
- Spelling needs a voice to be a real dictation. Where the computer has a voice, the word is spoken (bell, Hear it); where it has none (as in the test browser), the word shows on the stone until he lifts his first block (look, cover, build).
- WS22/WS21 have only 9 spelling items each, so a long session repeats words; more Word Study units with spelling items can join by level id.
- No server adapter (no v2GameStart/v2GameSave, no money): a lab proof only. The server must set any pay if it ever ships.
- Not yet the FOCUS-TRAINING pressure that adjusts every few answers.

## Review seat
**REV-G-CASTLE-PUZZLE**: independent cold play of this proof by a session that did not build it, at the exact SHA in the post, both sizes, all three wings: what he does with the skill in each wing, worked example, miss and help, idle and pause, no false credit, every answer re-solved against its bank. Not claimed yet.
