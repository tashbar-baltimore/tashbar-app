# App tour (PLAN, not built; waiting for Moshe's OK)

Moshe's ask (30 Nov 2026, his words, one line): "a separate tour card that explains what all the tabs on the home are and what they do and what my profile is, how to use the canteen ... a basic run through of the entire app main screens, how to use the buttons, what each section does ... really really clean, easy to understand, plain language for kids."

Written for the home Moshe sees when he signs in: six cards (My work, My map, Canteen, Store, Arcade, My profile), Sign out and the 💡 on top, the Workbook button top right, the Chumash & Timeline Lab button at the bottom. (The repository also holds a newer "picture home", Great Terrace and Golden City, that is switched on in the code but is not what boys see today. If it goes live first, the cards below get its names.)

## What the boy sees
- On My profile, under the "How the buttons work" card: a second card, **"How the app works"**, with 3 small pictures of the home. Tap it to start.
- Like the button tour, it plays on the real screens. Each card dims everything except one thing, and a white bubble under it says what that thing is. One gold **Next** button. The round ✕ top right stops the tour at any time.
- Short words: one or two sentences per card, 10 words or fewer each. "You" talk. 🔊 reads each card aloud.
- Where a card is about a place (Store, Canteen, My profile), the tour opens it, lights one thing inside, and comes back.

## The cards (grade 2 and up)
1. **Welcome.** "This is your home. Everything starts here."
2. **0 of 3 done today.** "Do 3 rounds of work each day."
3. **My work** (yellow, "Do this now"). "Today's work. Start here every day."
4. **My map.** "Every subject and your level in each one."
5. **Canteen.** "Buy real food with canteen money." (Opens the Canteen: "Pick food. Tap Buy. Pick it up at lunch.")
6. **Store.** "Your money: spend, save, give, or get canteen money." (Opens it and lights Spend, Save, Give, Canteen.)
7. **Arcade.** "Games open when today's work is done."
8. **My profile.** "Your picture, settings, levels and Sign out." (Opens it and lights the picture, Sound and Sign out.)
9. **Workbook** (top right). "Worksheets to finish on the screen."
10. **Chumash & Timeline Lab** (bottom). "Build timelines and learn the Chumash."
11. **Sign out and 💡.** "Sign out when you finish. 💡 shows the buttons again."
12. **In a lesson.** "The ✕ leaves. Check shows if you are right." (A picture of a lesson, not a real one.)
13. **Done.** "That's the app! Find this again in My profile."

Grades 2 and 3: the same cards but shorter, read aloud by itself; cards 9, 10 and 12 are left out.
K–1 is not in this tour: their home is only the games path.

## How it will be built (after the OK)
- The same engine as the button tour (`TLTOUR` at the end of `src/GameMap.html`): a list of cards, each with a place to light and its words. No new money, nothing saved but "seen the app tour".
- Pictures for the boy at 1366×768 and 390 px, grade 2 and grade 5, before it goes live.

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

**Suggestion (one clean set of six):** My work · My map · Canteen (and buying canteen money moves in here) · **My money** (the Store card renamed to what it opens; the Store is inside it) · Arcade · My profile (picture, settings, Sign out, badges, button tour; no levels, no bank, no bought list). This removes every double and keeps six cards.
