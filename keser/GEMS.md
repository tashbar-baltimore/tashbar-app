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

## The Crown & Trophy Room (M. Heinemann 2026-12-01)

The server decides all of it (`myRoom` in `server/keser.js`); the girl's room (`app/room/`) only shows it.

- **Jewel levels, by her gems:** Pearl 0 · Amethyst 100 · Sapphire 300 · Emerald 700 · Ruby 1,500 · Diamond 3,000 · Crown 6,000.
- **Her crown** (M. Heinemann 2026-12-02: "the crown should get jewels based on the level that she is at like an amethyst for finishing the first level"): she starts with the pearl in the band; Amethyst, Sapphire, Emerald, Ruby and Diamond each set their jewel in a point of her crown; at the Crown level it shines.
- **Badges** (each pays its gems once, the "A badge" row above):

| Badge | What she does | Gems |
|---|---|---|
| First Step | Finish her first lesson | 5 |
| Busy Bee | Finish 10 lessons | 5 |
| Bookworm | Finish 50 lessons | 10 |
| Scholar | Finish 100 lessons | 20 |
| Sharp Eyes | 100 right answers | 5 |
| Bright Mind | 500 right answers | 10 |
| Shining Star | 1,000 right answers | 20 |
| On a Roll | 3 school days in a row | 5 |
| Steady | 5 school days in a row | 10 |
| Unstoppable | 10 school days in a row | 20 |
| Goal Getter | 3 lessons in one day (the daily goal) | 5 |
| Treasure Hunter | A treasure chest | 10 |

- **Trophies:** one for each jewel level she reaches (Amethyst to Crown), and one for finishing a whole lab (Rashi Reader: every Rashi Lab game).
