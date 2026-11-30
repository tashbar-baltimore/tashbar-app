# The new shell: easy to read, easy to find (HoS 2026-11-30)

**Asked for (staff, 2026-11-30, for the HoS):** "In the current live app it's still hard to read things. The buttons are still hard to read. The format needs help. It has to be clear, cleaner. It's still very hard for kids to find things ... we have the graphic background, but the kids can see what things are ... play around with the opacity so it's clearer."

**One line:** every boy-facing new-shell screen keeps its world picture, but every word and button now sits on a near-solid card, and nothing is smaller than 16 px.

## What was wrong (looked at as a made-up grade 2 and grade 5 boy, 1366×768 and 390 px)
- **Clear glass everywhere** (the 2026-11-29 "all clear glass" rule): cards, buttons, chips and the ledge were 4–16% white, so the picture showed straight through. Each word needed its own little cream band, which made screens look patchy and busy.
- **Buttons that look like decoration:** quiet buttons (Turn off, Change, Skill tree, the Store's tabs) were thin clear rings on the picture.
- **Small labels:** TIME / MY MONEY 10.5 px, "Grade 5", "Math · Level 5", "BOSS NOW!", "LEVEL CHECK", "Locked", round labels at 11–15 px.
- **Hard to find (phone):** on the home, **My map, My money and My profile sat off the left edge** of the place row, where a boy could not scroll to them. Only Trophy Hall onwards showed.
- Profile: the three number boxes spilled out of their card; "More of my things" sat straight on the picture.

## What changed (src/ShellKit.html, plus 16 px floors in each Sh*.html)
- **Cards, the ledge, plaques, chips and notes are 94% white** with a soft edge and shadow. No text sits on the picture.
- **Buttons wear the button kit's own faces again** (src/UiKit.html is untouched): solid white quiet buttons and tiles with the kit edge and lift, the gold main button (21 px), solid round house / back / tour buttons. Information pills show the kit's colour for each meaning, solid.
- **Words:** dark ink, no glow. Nothing under 16 px, tile titles 20 px, the work tile's title 24 px. The main thing to do (the gold "Do this now" tile and Start) is still the biggest and brightest.
- **Scrim:** on a page, the picture is dimmed (30% dark) behind the content column and shows fully at the edges. On the home, nothing covers the picture except a soft shade under the ledge and the greeting. Pop-ups dim the page behind them (45%). No blur: blur froze Chromebooks (Esti 2026-11-30).
- **Calm idle:** after 8 seconds with no touch, key, mouse or scroll, the cards ease from 94% to 85% so the picture shows a little more. Any touch brings them back at once. Never below 85%, never blinking. Off with "reduce motion".
- **Fixes:** the phone place row now starts at My map; the home's main tile no longer runs under Start; the 7 place tags fit on one row on a Chromebook; the profile number boxes fit their card.
- **Not changed:** the sign-in. A new sign-in (wooden doors) is being built separately, so this pull request does not touch src/Warp3D.html. The button kit file and its rules are not changed, and no places were moved or removed.

## Contrast table (measured on every screen)
Measured by script on all 18 screens × 2 sizes (678 texts). Where a card lets the picture through, the ratio uses the worst case: pure black behind the card. Rule: at least 4.5:1. **Lowest: 6.37:1.** **Texts under 4.5:1: 0. Texts under 16 px: 0.**

| Text color | Background | Lowest ratio | Smallest size | Texts | Example |
|---|---|---|---|---|---|
| `#92400E` | #FEF3C7 (solid) | **6.37:1** | 16 px | 31 | Do this now |
| `#075985` | #E0F2FE (solid) | **6.59:1** | 16 px | 28 | 0 of 3 done today |
| `#9D174D` | #FCE7F3 (solid) | **6.71:1** | 16 px | 25 | Math · Level 5 |
| `#065F46` | card 94% white on the picture (black behind, worst case) | **6.72:1** | 18 px | 30 | $0.00 |
| `#065F46` | #D1FAE5 (solid) | **6.78:1** | 16 px | 4 | Payday is Thursday and Friday |
| `#4B4870` | card 94% white on the picture (black behind, worst case) | **7.47:1** | 16 px | 66 | Time |
| `#334155` | #E2E8F0 (solid) | **8.40:1** | 16 px | 6 | Locked |
| `#4C1D95` | #EDE9FE (solid) | **9.23:1** | 16 px | 9 | Level 5 |
| `#3E2C00` | #FFE27A (solid) | **10.49:1** | 21 px | 16 | Start |
| `#1E1B4B` | card 94% white on the picture (black behind, worst case) | **13.99:1** | 16 px | 264 | Good evening, Made-up! |
| `#1E1B4B` | card 90% + 94% white on the picture (black behind, worst case) | **15.05:1** | 16 px | 4 | BONUS ROUND |
| `#1E1B4B` | #FFF8E6 (solid) | **15.09:1** | 16 px | 16 | My work |
| `#1E1B4B` | card 94% + 94% white on the picture (black behind, worst case) | **15.86:1** | 16 px | 52 | Games open after your work. Th |
| `#1E1B4B` | #FFFFFF (solid) | **15.99:1** | 16 px | 127 | Sign out |

**Calm idle (cards at 85%), worst case with black behind:**

| Text color | Background | Ratio |
|---|---|---|
| `#065F46` | card 85% white, black behind (calm idle, worst case) | **5.44:1** |
| `#1E1B4B` | card 85% white, black behind (calm idle, worst case) | **11.33:1** |
| `#4B4870` | card 85% white, black behind (calm idle, worst case) | **6.05:1** |

## Pictures
Before (left) and after (right) for every screen: `docs/screens/shell-read/grade5-chromebook.jpg`, `grade5-phone.jpg`, `grade2-chromebook.jpg`, `grade2-phone.jpg`. The calm idle home: `calm-idle-home-chromebook.jpg`.
(The Store shelf shows "Opening the Store…" in both, because the picture tool has no store server. That is the same before and after.)
