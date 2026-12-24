# Candidate 7: Chromebook and grown-up reading checklist (lane A)

**What is tested:** candidate 7, exact tree `0b6cfd93e`, on the owner-only page https://claude.ai/artifact/4yCVrAAgF8aEAN9X91ssWE
(bundle fp 65d4cbe157ffea74). Candidate 6 (`81e0ca5e3`) is a separate page and is not touched.

**Why this list:** every result so far comes from emulation (Chromium on a server, made-up readers, fake voice, synthetic microphone).
No Chromebook, no touchpad, no lid, no real microphone and no grown-up has tried candidate 7 yet. This list is for the first
real-device run. Write each result as **hardware**, never mixed with the emulated results.

## Rules for the run
- Made-up reader names only (for example "Test 1"). No real child names, codes or data anywhere: not on the device, in notes or in photos.
- Nothing is recorded. The microphone check only asks whether a microphone works; no sound is saved. Do not turn on any recording tool.
- Until the school's consent steps are done, **two grown-ups** run it: one reads aloud as "the boy", one scores. The reader may misread on
  purpose to test Not yet.
- No release. Results go on the board as notes; screenshots, if any, stay on the device and are not uploaded.

## Write down first
| Item | Value |
|---|---|
| Chromebook model, ChromeOS version, Chrome version | |
| Screen size and zoom (Settings, Display) | |
| Keyboard: built-in / external | |
| Touchscreen: yes / no | |
| Sound on, volume | |
| Date and time (ET) | |
| Who scored / who read (roles only, no names) | |

## The checks
Mark each row **Pass**, **Fail** or **Could not test**, with one line of what happened.

### A. Starting
| # | Do this | Expected |
|---|---|---|
| A1 | Open the page. Press Start, type "Test 1", go on. | One gold button per screen. Consent card for the grown-up, then the microphone card. |
| A2 | On the microphone card, choose the grown-up-listens path. | It goes on without the microphone. Nothing is recorded. |
| A3 | Do the short placement: score each read with R or N. | It places the reader and starts the first chapter. |

### B. Scoring by the grown-up (the press guard)
| # | Do this | Expected |
|---|---|---|
| B1 | On a sign, press **R** once. | One step forward, the next sign at once. |
| B2 | **Hold R down** for 2 seconds. | Exactly **one** step (the key's repeats do nothing). |
| B3 | **Hold N down** for 2 seconds. | Exactly **one** Not yet: he stops, the sign glows, "Read it together". |
| B4 | Press R twice quickly on purpose (two separate presses). | Two steps. |
| B5 | Tap **Right** on the touchpad, then on the touchscreen (if any). | One step each. |
| B6 | A double-tap on Right with the touchpad. | Note what happens: one or two steps. (Two taps are two presses; a grown-up should not double-tap.) |
| B7 | Press Space, Enter, arrows, letters other than R/N, and tap the sign itself. | Nothing moves, nothing is counted. |

### C. Help is never "read alone"
| # | Do this | Expected |
|---|---|---|
| C1 | Reader misreads; press N; read it together; press R. | No step for the helped read. The sign comes back a few signs later, fresh. |
| C2 | Open For grown-ups. | "Exactly where he is": help counted apart, never as reading alone. The top line says "reads with help included". |

### D. Pauses: panel, hidden page, lid, microphone
| # | Do this | Expected |
|---|---|---|
| D1 | Open For grown-ups in the middle of a sign. Press R and N. Close it. | Nothing scored while it was open. The same sign is still there. |
| D2 | Switch to another tab for 10 seconds, come back, press R. | One step. (Reading time does not count the 10 seconds; check in step F2.) |
| D3 | Close the lid for 10 seconds, open, unlock, press R. | Same place, one step, no error. |
| D4 | Unplug a USB microphone (if one is used) or block the microphone in the address bar. | The microphone pause card covers Right. R does nothing under it. Fix it: the same sign comes back. |
| D5 | Press the Chromebook's screen-lock key during a sign, unlock. | Same place, nothing scored meanwhile. |

### E. The road to the gate
| # | Do this | Expected |
|---|---|---|
| E1 | Pass the gate scroll; the road starts. | Shmuli walks one step for each Right. The goal bar says "Read N to walk to the gate". |
| E2 | Read a word with nekudos (a later lesson). | One press = one step, however many letters it has. |
| E3 | Final Right on the road. | The end card at once: the gate open, Shmuli in its doorway, "You read N signs by yourself today". |
| E4 | Right after the final Right, press the Chromebook's reload key. | CONTINUE, then the same one end card. Not a second one; no step past the gate. |
| E5 | Press Next. Wait 5 seconds. | One new chapter. Nothing jumps or repeats by itself. |
| E6 | For grown-ups: Road length 4, then play a road. | The road has 4 signs. |

### F. Grown-up view and coming back
| # | Do this | Expected |
|---|---|---|
| F1 | For grown-ups after a road. | Reads by press; help apart; the road line "X of Y alone". |
| F2 | Reading rate line. | Shown only after 5 or more timed reads alone on a road; otherwise "not applicable yet". Never a grade. |
| F3 | Close Chrome. Open the page the next day (or set the clock a day ahead, then set it back). | CONTINUE goes to the right place; a review comes first if it is due. A new road starts fresh. |
| F4 | Press-and-hold the grown-ups button. | Switching readers and recording answers open only after the hold. |

### G. Look and sound
| # | Do this | Expected |
|---|---|---|
| G1 | Look at each screen at full screen and with the window half-width. | Hebrew large and clear, never under the grown-up strip; Shmuli on the road, on screen. |
| G2 | Listen. | The voice never says Hebrew or letter names; one short line per screen. |
| G3 | Turn on "Less movement" in For grown-ups. | Shmuli moves without the walking sway; the road still works. |
| G4 | Turn Wi-Fi off after the page has loaded; play one sign. | Note what happens (the page should keep working; nothing is sent). |

## Open points to watch on the device
- **The gate moment:** candidate 7 shows the end card in the same press. Lane C's 0.9 s door moment is not used (B's exact flow tests
  expect the end at once). On the device, judge whether the change from road to end card feels sudden. Write it down; do not change it here.
- **Touchpad double-tap (B6):** emulation cannot show what a real grown-up's double-tap does. Two real taps are two presses by design.
- **Lid and screen lock (D3, D5):** emulation only simulated a hidden page; the real events may differ.

## After the run
Post one line per failed or untested row on the board (row number, what happened, device). Lane A fixes only a failure that is shown
on the device or reproduced in a test, on its own branch, never on candidate 7 itself.
