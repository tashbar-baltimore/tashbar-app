# G-GAPMAP: the teacher's gap map (design, 2026-12-03)

**The ask (board row G-GAPMAP; `docs/GAME-PLAN.md` section 4.5, HoS 2026-12-02):** "On the staff side, each boy's bridges (mastered, working, stuck) and the class's three most-missed facts, so Teacher Time can teach what the games found." The row: each boy's levels in every game (mastered, working, stuck), the class's three most-missed items, answers and minutes this week. No money on staff screens.

**Check against it:** a rebbe opens one page, picks his class, and in ten seconds knows which boy is stuck on which level, and which three facts to teach the class tomorrow.

It is not a game, so no mechanic and no answers per minute: it reads what the game core already keeps.

## Where it opens
Staff portal, **Teachers › Track progress › Games gap map** (`page:gapmap`, next to "Where boys get stuck"). One door: this is its only home. Each boy's name opens his page, as everywhere in the portal.

## What the teacher sees
1. **His classes** as pills at the top (only when he has more than one). A teacher sees his own classes (the ones he made in Teachers › Class now); the Head of School sees every class, with its teacher's name.
2. **Most missed this week:** three cards, each with the item in big plain words ("7 × 8", "6 + 6", "1 + ? = 10"), its game and level, how often it was missed and by which boys of this class. Ranked by **how many boys** missed it, then by how many misses: the core asks a missed fact again until he gets it, so one boy alone would otherwise fill every card. Empty: "No games played yet this week." or "Nothing missed this week."
3. **Needs you:** when anyone is stuck, one line first: "Needs you: <boy> – <level>" (each name opens his page). A note if the school wrote too many answers to read them all ("Only the last N days could be counted"), and if a class has more than 60 boys (the first 60 are shown).
3b. **One line of totals:** the class, its boys, how many played this week, how many are stuck.
4. **The table,** one row per boy per game he has played:
   Stuck boys first, then by name. Boy | Game | Where he is (level and chapter) | Mastered (+ placed) | Working (+ "need a 2nd day") | Stuck (each level named, with why and % right) | Answers in the last 7 days (with % right) | Minutes in the last 7 days.
   A boy who never played: "No games played yet". At 390 px the table becomes one card per row, with the column names on the left; no sideways scroll.
5. **One line under the table** that says what stuck means.

## The data it reads (`src/GameGapMap.js`, `gcGapMap(token, classId)`)
- **MS_Games** (the core's tab): one row per boy and game, `st.lv[level].s` = working / built / placed / mastered, `st.days[day].ms` = time played that day.
- **Evidence** (phase `game` rows the core writes for every answer: `[date, sid, skill, 'game', '<game> <level> <item json>', ok, ...]`): answers and misses this week, and per level the last 14 days.
- **Classes** (`MS_Classes`, `src/Classroom.js`), **roster** (`msRoster_`, which keeps the Access.js scope).
- Items are written in the teacher's words by the game's own `show(levelId, item)` if it has one (optional, `docs/games/CORE-API.md`), otherwise from the level's `op` ("7 × 8", "15 − 7", "3 + ? = 10").

"This week" = today and the 6 days before it, as New York calendar days, by the core's clock (`gcDay_`), the same for answers, misses and minutes (minutes come from `st.days`, which is kept by day). The stuck window is today and the 13 days before it.

The evidence tab holds every answer of every boy (lessons too), so it is read from the newest row backwards, 20,000 rows at a time, until a row older than the 14-day window, at most 400,000 rows. If that runs out first, the reply says `partial: true` and `since` (the first day counted), and the page says so.

**Known limit (placement):** the "find my level" answers are evidence rows like any other (phase `game`), and the core writes no mode tag and no placement time, so they cannot be told apart here. They are few (2-3 per level he passes) and are counted in answers and misses. Leaving them out needs a core change (a mode tag on the evidence row): its own small pull request.

## What "stuck" means
A level is **stuck** when all of these are true:
- he has not built it yet (state `working`: no strong round on it);
- in the last **14 days** he gave **24 or more answers** on it (two full rounds' worth; a round is 12);
- those answers were on **2 or more different days**.

Why this rule: the core builds a level the same day he has one strong round (90%+ right at the target speed), so a level still `working` after two days and two rounds of real practice is one the game alone is not moving. That is exactly where a few minutes with the rebbe help. It ignores a boy who just started a level today (not stuck, just new), and a level he left weeks ago (old data does not count). Each stuck level says **why**: under 90% right = "many wrong" (he does not know it yet: reteach); 90%+ right = "right, but not fast yet" (he knows it: more practice for speed). A level that is built and waits for its second day is not stuck ("need a 2nd day").

**Mastered** counts levels mastered by the server's rule (two strong days). **Placed** levels were skipped by his "find my level" start and are shown apart: placed is not mastered.

## Privacy and money
- Staff only: `sgStaff_` and `crMe_` (his own staff code). A boy's token is refused. A teacher gets only his own classes, even if he asks for another class's id; the Head of School gets every class. The Access.js scope still limits which boys anyone sees. TEST- boys are left out, as in Classes.
- The most-missed items name only boys of the class shown.
- **No money anywhere:** the call never reads or returns cents, balances or pay, and the page shows none (CLAUDE.md: no T$ on staff screens). The test checks every key and value of the reply.
- Boys never see this page or anyone else's data.

## Tests (`tests/lib/gapmap.js`, registered in `tests/run.js`)
Made-up class with made-up boys, game states and evidence: the right level and chapter, mastered / placed / built / working counts, the stuck level (and that one day of practice is not stuck), answers and minutes this week, the three most-missed items in order with the right words and boys, older misses and lesson rows left out, another class's boy never shown; a boy's token refused; teacher vs Head classes; no money words. The page opens at 1366x768 and 390x844 with no page error, no failed call, no money and no sideways scroll. The staff portal test (`tests/lib/staffportal.js`) also opens it with every other tool.

## Next (later pull requests)
- A "Teach these three" button that puts the most-missed items into a Class Chidon or Teacher Time plan.
- A short "Games" line on each boy's own page (Find a boy) from the same call.
