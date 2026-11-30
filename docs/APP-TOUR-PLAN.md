# App tour (built 30 Nov 2026; Moshe OK'd it to go live)

Moshe's ask (30 Nov 2026, his words, one line): "a separate tour card that explains what all the tabs on the home are and what they do and what my profile is, how to use the canteen ... a basic run through of the entire app main screens, how to use the buttons, what each section does ... really really clean, easy to understand, plain language for kids."

Written for the home Moshe sees when he signs in: six cards (My work, My map, Canteen, Store, Arcade, My profile), Sign out and the 💡 on top, the Workbook button top right, the Chumash & Timeline Lab button at the bottom. (The repository also holds a newer "picture home", Great Terrace and Golden City, that is switched on in the code but is not what boys see today. If it goes live first, the cards below get its names.)

## Decided with Moshe (30 Nov 2026) and built
- **The lightbulb asks first.** Tapping 💡 on the home opens "What do you want to learn?" with two big choices: 👆 **The buttons** (the button tour) and 🏠 **The app** (this tour). The lightbulb's hint for the first 10 sign-ins stays, now saying "Tap it to learn how the buttons and the app work."
- **My profile** has a second card under "How the buttons work": **How the app works · Show me around**.
- **Tap the real card to go on.** Each card lights one place on the real home; the bubble says what it is for and "Your turn: Tap My map." The boy taps the real card (the tour catches the tap, so the place does not open in the middle). Welcome has a gold Start, the last card a gold Done. The round ✕ stops it any time.
- **Nothing the button tour already covers** (gold and white buttons, ✕, house, Back, purple tools, label colors, 💡).
- **My profile doubles some things on purpose** (Moshe: these boys are not tech savvy; one place with their levels, money and day, without looking for it). The tour says so; do not "fix" it.
- No home changes until the Head of School clears them.

## The cards (exact words)
1. **Welcome!** "This is your home. Let's see what everything does."
2. **My work.** "Your work for today. Start here every day."
3. **My map.** "All your subjects. See your level in each one."
4. **Canteen.** "Buy real food with canteen money."
5. **Store.** "Your money. Spend it, save it, or give tzedakah."
6. **Arcade.** "Games. They open when today's work is done."
7. **My profile.** "Everything about you in one place: levels, money, your day."
8. **Workbook.** "Worksheets you finish on the screen."
9. **Chumash & Timeline Lab.** "Build timelines and learn Chumash."
10. **Now you know your way around!** "You can see this again in My profile."

Grades 2–3: cards 1–7 and 10, read aloud by itself. Grade 4 and up: all 10, with a Read it to me tool. K–1: never (games only). A card whose place is not on his home is left out.

Code: the end of `src/GameMap.html` (`TLAPP`, after the button tour `TLTOUR`). Pictures: `node tools/screens/apptour.js OUT TAG GRADE`.

## Check of the six home cards (asked 30 Nov)

| Card | What it opens | Makes sense? | Doubles |
|---|---|---|---|
| My work | Today's 3 rounds | **Yes, keep.** The one thing to do. | A little with My map (both start lessons), but My work = today, My map = the whole road. Fine. |
| My map | Every subject, his level, the boss | **Yes, keep.** | **My profile shows "My levels" again** (the same levels and steps). |
| Canteen | The canteen: buy food | **Yes, keep.** | **The Store card's page has its own "Canteen" box** (turn bank money into canteen money). Two doors for canteen things. |
| Store | Not the Store: a **"My money"** page (Spend, Save, Give, Canteen, my money story, things I bought). The Store is one more tap ("Open the Store"). | **The name is wrong.** A boy taps "Store" and lands on his bank. | **Things I bought** is also on My profile ("Recently bought", "My stuff"). Its Canteen box doubles the Canteen card. |
| Arcade | Games, locked until today's work is done | **Yes, keep.** | Nothing. |
| My profile | Picture, settings, Sign out, levels, badges, button tour, recently finished, bank, bought, stuff | **Keep, but slim it.** | **Doubles My map** (levels) **and the Store card's page** (bank, what he bought). |

Also on the home but not a card: the **Workbook** button (top right) and the **Chumash & Timeline Lab** button (bottom). They are easy to miss and look different from the cards.

**Suggestion, not done (waiting for the Head of School):** My work · My map · Canteen (and buying canteen money moves in here) · **My money** (the Store card renamed to what it opens; the Store is inside it) · Arcade · My profile (picture, settings, Sign out, badges, button tour; no levels, no bank, no bought list). This removes every double and keeps six cards.
