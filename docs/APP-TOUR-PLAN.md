# App tour (PLAN, not built; waiting for Moshe's OK)

Moshe's ask (30 Nov 2026, his words, one line): "a separate tour card that explains what all the tabs on the home are and what they do and what my profile is, how to use the canteen ... a basic run through of the entire app main screens, how to use the buttons, what each section does ... really really clean, easy to understand, plain language for kids."

## What the boy sees
- On My profile, under the "How the buttons work" card: a second card, **"How the app works"**, with 3 small pictures of the home. Tap it to start.
- Like the button tour, it plays on the real screens. Each card dims everything except one thing, and a white bubble under it says what that thing is. One gold **Next** button. The round ✕ top right stops the tour at any time.
- Short words: one or two sentences per card, 10 words or fewer each. "You" talk. No new words without a picture. 🔊 reads each card aloud.
- Where a card is about a place (Canteen, Store, Game Pavilion), the tour opens that place, shows one thing inside, and comes back.

## The cards (grade 2 and up, the new picture home)
1. **Welcome.** "This is your home. Everything starts here."
2. **My work** (the big card). "This is today's work. Tap Start to begin."
3. **Your money** (top). "This is your money. You earn it by learning."
4. **My map.** "See every subject and your level in each one."
5. **My money.** "Your bank. See what you earned and when."
6. **Trophy Hall.** "Your ranks, badges and days in a row."
7. **My profile.** "Your picture, your settings and Sign out."
8. **Torah Tracks.** "Halacha, Tefillah, Yom Tov and more. Collect stamps."
9. **My Library.** "Books to read, at your level."
10. **More (+2).** "More places hide here. Tap to see them."
11. **The Golden City** (the way up). "Free time! The Store, Canteen and games live here."
12. **Store.** "Spend your money on fun things for the app."
13. **Canteen.** "Buy real food with canteen money. Pick, pay, pick it up." (The tour opens the Canteen and points at one food and the pay button.)
14. **Game Pavilion.** "Games open when today's work is done."
15. **Chavrusa Arena.** "Learning duels with friends."
16. **In a lesson.** "The ✕ leaves. Check shows if you are right." (One card with a picture of a lesson, not a real lesson.)
17. **Done.** "That's the app! Tap the lightbulb any time to see this again."

K–3 (grades 2 and 3): the same cards but shorter, read aloud by itself. Cards 8, 10, 15 and 16 are left out.
K–1 is not in this tour: their home is only the games path.

## How it will be built (after the OK)
- The same engine as the button tour (`TLTOUR` at the end of `src/GameMap.html`): a list of cards, each with a place to light and its words. No new money, nothing saved but "seen the app tour".
- Pictures for the boy at 1366×768 and 390 px, grade 2 and grade 5, before it goes live.

## Check of the home's six tiles (asked 30 Nov)
What each opens today, and whether it doubles something else:

| Tile | Opens | Makes sense? | Doubles |
|---|---|---|---|
| My map | Every subject, his level, the boss | **Yes, keep.** | A little with the big My work card (both start lessons), but My work = today, My map = the whole road. Fine. |
| My money | His bank: balance, today, this week, payday | **Yes, keep, as the one money place.** | **My profile also has a "My bank" section.** The Store tile shows the money too (that's fine as a label). |
| My profile | His picture, settings, Sign out, levels, badges, bank, what he bought, his stuff | **Keep, but slim it.** | **Doubles three tiles:** "My levels" = My map, "My badges" = Trophy Hall, "My bank" = My money. Its tile says "my week" but My week opens from Trophy Hall. |
| Trophy Hall | His week page: points, steps, streak, bosses | **Keep, or fold into My profile.** | **Doubles My profile's badges and days in a row.** Its name says "trophies", but it opens "My week". |
| Torah Tracks | Halacha, Tefillah, Yom Tov, Middos, Parsha, Navi + passport | **Yes, keep.** It is learning, not "my stuff". | Nothing. |
| My Library | Books to read | **Yes, keep.** | Nothing. |
| (+2 More) | Talk to my Rebbe, and one more | — | **Talk to my Rebbe is hidden here.** It matters more than some tiles in front. |

**Suggestion (one clean set):** My map · My money · My profile (picture, settings, Sign out, what he owns; no levels, badges or bank) · Trophy Hall (all ranks, badges, streaks, his week) · Torah Tracks · My Library. Bring **Talk to my Rebbe** out of "More" so a boy can find it. This removes every double and keeps six tiles in front.
