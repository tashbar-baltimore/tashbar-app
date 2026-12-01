# Keser Girls 3.0 · gems and house points

**M. Heinemann (owner), 2026-11-30:** "every 1000 gems should get a house point. They should get gems like I did in the app originally for getting things, finishing a section or getting a streak or doing it well ... whatever you had before was good."

So the gems follow the first app's reward table (`src/Money.js`, `MONEY.RULES`), **1 gem for every T$1 there** (a steady day of work is about 100 gems). Every **1,000 gems a girl earns adds 1 point to her house** (Keser Torah, Keser Malchus or Keser Kehuna). Her gems keep counting for her; the house gets a point each time her total passes another 1,000.

Rules for whoever builds it (with the girls' records, `keser/STAFF-PROMPT.md`):
- **The server sets every amount** and keeps the count; the page only shows it. Gems are never money: no store, no prices, no "$".
- **No gems or house points on staff screens** (school rule: no rewards on staff or admin screens).
- Each reward is paid once per thing (one lesson finished pays once, a streak pays once per day it is reached), as in the first app.
- To change a number, M. Heinemann says so and her Claude changes this table and writes it in `DECISIONS.md`.

| What she did | Gems | From the first app |
|---|---|---|
| A right answer | 1 | correct ($1) |
| Right on the first try (extra) | 1 | firstTry ($0.50, rounded up so gems stay whole) |
| Finished a lesson (a section) | 10 | lessonFinished ($10) |
| Fixed her work after her teacher's note | 5 | resubmitted ($5) |
| Her teacher marked the lesson done | 10 | teacherDone ($10) |
| Moved up a level in a topic | 25 | levelUp ($25) |
| Worked 3 school days in a row (streak) | 10 | streak3 ($10) |
| Worked 5 school days in a row (streak) | 25 | streak5 ($25) |
| 3 lessons in one day (daily goal) | 10 | dailyGoal ($10) |
| Daily goal on 4 days in one week (treasure chest) | 50 | weeklyChest ($50) |
| Mastered a skill | 10 | msSkillMastered ($10) |
| Mastered a skill with no misses (extra) | 5 | msSkillFirstTry ($5) |
| 3 skills mastered in one week | 15 | msWeek3 ($15) |
| A badge | 5 / 10 / 20 | msBadge50 / 100 / 200 |

Not carried over: interest (the school has none) and the monthly money prizes (the HoS's own button in 1.0); house points take their place for the girls.
