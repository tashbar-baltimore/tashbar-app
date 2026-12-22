# The new shell: routes audit (2026-11-30)

**Asked for (staff, 2026-11-30):** "Another audit of the usability and function of all the different screens and frames. There shouldn't be two of the same anywhere, and things should be able to be accessed through a clear route. Kids should be able to understand where things are. They shouldn't be fishing around looking for stuff. But the screen should still be clean and clear, and things should be simple."

**How it was checked:** a script opened the home and every shell place as a made-up grade 2 and grade 5 boy, listed every button and clicked each one from a fresh start to see where it lands. The code was read for the places the test page cannot open (Library, Torah Tracks, Talk to my Rebbe). Grade 2 and grade 5 have the same routes, except that Skill tree and My week wait until a level above 2.

## 1. Today's map (what a boy can reach, and from where)

| Thing | Ways to reach it today | Count |
|---|---|---|
| My work (today's lessons) | Home: "My work" tile **and** its own Start button (both open the My work page, where he taps Start again); Game Pavilion and Arena: "Go to my work" when locked | 2 on home |
| Start a lesson | My work: Start (**Factor Hunt**); My map: Start (**Level Check**, a different lesson); My profile: All my lessons | **2 different "Start"s on 2 screens** |
| Trophies, ranks, badges | Home: Trophy Hall; My profile: "Trophy Hall" tile, "Open the Trophy Hall" button, "My badges" card | **4** |
| Torah Tracks / passport | Home: Torah Tracks; My profile: "My Torah passport" | 2 |
| My money / bank balance | Money chip at the top of every page; Home: My money; My money page: "Tashbar Bank"; My profile: "My bank" card + "Open my bank" | **4 names for one thing** (My money, Tashbar Bank, My bank, bank) |
| Store | Golden City: Store; My money: "The Grand Market", **"Save"**, **"Give"**, **"Canteen"** (all four open the Store); My profile: "Tashbar Store" | **6** |
| Canteen | Golden City: Canteen (the Canteen Court, buy food); My money: "Canteen" (opens the **Store's** Canteen Cards tab, not the Canteen) | 2 different places, same name |
| Give | My money: Give; Store: Give tab | 2 |
| Things I bought | Store: My stuff tab; My profile: My stuff; My money: things he bought | 3 |
| My week | Store: My week tab; My profile: My week | 2 |
| Money story | My money: "My money story" (Tashbar cash); Canteen: "My story" (**canteen money**, a separate balance) | 2 different stories, same name |
| Money lessons | My money: "Money lessons"; Canteen: "Lessons" (the same lesson list, plus Canteen Crew for crew boys) | 2 |
| Skill tree | My map: Skill tree; My profile: Skill tree | 2 |
| Find my level | My map: Level Check (today's pick); My profile: "Find my levels: a quick check each" (Math, Reading, Social Studies) | 2 |
| Music | Golden City: Music; My profile: Choose music | 2 |
| How the buttons work | Home: the 💡 button; My profile: "Show me how the buttons work" | 2 |
| Sign out | Home: Sign out; My profile: "Done for now? Sign out" | 2 |
| All my lessons | My profile only (a learning thing hidden in "me") | 1, hard to find |
| Change subject | My map only, as a small quiet button | 1 |
| Library, Talk to my Rebbe, Golden City, Arena, Workshop, Olam Haba | one route each | 1 |

**Hard to find, found and fixed already (pull request #968):** on phones, My map, My money and My profile were off the left edge of the home's place row.

## 2. Problems, in a boy's words
1. **"Which Start?"** My work says Factor Hunt, My map says Level Check. Two big gold Starts, two different lessons.
2. **"I pressed Start and got another Start."** On the home, Start opens the My work page, and he has to press Start again.
3. **"Canteen took me to the Store."** The money page's Canteen goes to Canteen Cards in the Store, not to the Canteen.
4. **"Where's my money: bank, Tashbar Bank, My money or My bank?"** One thing has four names.
5. **My profile is a junk drawer:** trophies (twice), badges, bank, store, passport, skill tree, my week, all my lessons, level checks, the button tour, music, sign out. 17 buttons, most of them copies.
6. **Learning things live in "me":** All my lessons and Find my levels sit in My profile, not with My map.

## 3. Proposed map: one home for each thing, one route to it

```
HOME (Mountain Kingdom: learning)
├─ ★ DO THIS NOW  (the big gold tile; Start starts today's lesson at once)
├─ My map         subjects, levels, Change subject, Skill tree, Level checks, All my lessons
├─ My Library     books
├─ Torah Tracks   passport, stamps
├─ Talk to my Rebbe
├─ My money       balance, Save (goal), Give, My money story, $1,000 Club, Money lessons, "Spend it in the Store →"
├─ My profile     my picture, Trophy Hall (ranks, badges, trophies), My week, My stuff, Settings (sound, finger effects, music)
└─ Golden City  (free time)
     Store · Canteen · Game Pavilion · Chavrusa Arena · Workshop · Olam Haba
Top of every page: house, time, money (information only), 💡 on the home, Sign out on the home.
```

The changes that make each thing appear once:
- **One Start per lesson:** the home's Start starts today's lesson directly. The My work tile opens the list of rounds. My map's gold Start becomes a quiet "Practice this skill", so the only gold Start is today's lesson.
- **Trophy Hall moves into My profile** (off the home row: one fewer tile on home). The badges card and "Open the Trophy Hall" are merged into it.
- **My profile keeps only "me" things:** picture, levels, Trophy Hall, My week, My stuff (and what he bought lately), Settings. Removed copies: Tashbar Store, My bank / Open my bank, My Torah passport, Skill tree, All my lessons and Find my levels (both move to My map), the button tour (the 💡 on home stays), Sign out (stays on home), Choose music (Music stays a setting here; see choice B).
- **Money in one place, one name, "My money":** the money page's Canteen tag is removed (the Canteen is in the Golden City); "Tashbar Bank" becomes "Bank statement"; the Store loses its My week tab (it lives in My profile) and its Give tab (Give lives in My money); "Things I bought" lives in My profile > My stuff only.
- **Canteen:** its "Lessons" door becomes "Canteen Crew" (only for a boy his school put on the crew; the money lessons live in My money). Its "My story" is canteen money, a different balance from Tashbar cash, so it stays and is renamed "Canteen story".

## 4. Decided (staff, 2026-12-01)
- **Trophy Hall** lives in My profile (off the home).
- **Music** is a setting in My profile (off the Golden City).
- **Give** lives in My money only.
- The rest of the plan: approved.

## 5. Built
- **Pull request 1, home and places:** the home's Start opens today's lesson at once (the same lesson as "Do this now", one shared answer `SHK.workNow`). Trophy Hall is off the home and Music is off the Golden City (`INSIDE` in `src/ShellKit.html`; both still open from My profile). My map's Start is quiet with no "Today's pick", and All my lessons sits there. My profile has only his things. The Canteen has Buy food, Get canteen money and Canteen story, plus Canteen Crew for crew boys. Pictures: `docs/screens/shell-routes/`.
- **Pull request 2, money:** one name "My money" ("Tashbar Bank" becomes "Bank statement"); the money page's Canteen and Things I bought tags go (the Canteen is in the Golden City; what he bought is in the Store's My stuff and My profile). **Give** moves from the Store into My money, as its own page. The Store's "My week" was really his **money** week (earned and spent per day, payday), not the learning My week in My profile, so it moves into My money as **"My money this week"**, and payday opens it there. The Store keeps 4 tabs: Fun, Real prizes, Canteen Cards, My stuff. Pictures: `docs/screens/shell-routes/money-*.jpg`.
