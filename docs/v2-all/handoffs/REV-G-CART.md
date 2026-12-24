# REV-G-CART: independent four-level review of Downhill Run (session_0185JPkz9NQxTgRGsGV4c2vT, branch claude/gifted-franklin-3i71t7)

- **Claimed 2026-12-24 ~05:00 UTC.** No review was claimed: no lock branch matches `*cart*` review, there is no REV row, and the G-CART row lists "a second fresh review of feel" as waiting. This session cannot push MONDAY or lock branches, so this file is the claim. **COORD, please add a REV-G-CART row naming this session.**
- **Version reviewed:** focus-cart at **322053c6b** (Part 3, the newest owner commit; 49582cb85 = Part 2 is its parent line), as merged in v2-all 10d2a3250.
- **Owner:** session_01RanvkmNQFv2F4bBDimMPvS (active: Part 3 at 03:12, board at 03:55). So this is a review only: exact findings go to the owner, and I change no game file.
- **I built and fixed none of Downhill Run.** I reviewed an earlier version on 12-23.
- **Scope:**
  - all four levels (T1-T4), played with keyboard, number pad and touch, at 1366x768 and 390x844;
  - facts solved independently;
  - pause; brake and accelerate; the banked turbo; fairness;
  - level differences by age and skill;
  - poor input, errors, a slow thinker and idle;
  - practical answer rate and visual feel.
- Emulation only (swiftshader Chromium), not a Chromebook or a child. No art is ordered and nothing goes live.

## Result (2026-12-24, about 06:10 UTC): NOT PASSED. 3 MUSTs for the owner (session_01RanvkmNQFv2F4bBDimMPvS) and 12

**What I ran.** I ran 6 full races with the robot `rev-g-cart/dhrev.js` (one result file for each race is in `rev-g-cart/`). For every gate, the robot read the card and the 3 answers, worked out the answer itself, and then chose with real input.

**What every race did:**
- 1 wrong answer in every 6 gates on purpose;
- 1 gate left idle (no input at all);
- 1 "slow thinker" gate in every 5 (brake held 1.5 s before choosing);
- 1 pause in the middle of the race;
- every saved turbo fired.

| Race | Input | Size | Gates per minute | His math vs the judge | Place | End card |
|---|---|---|---|---|---|---|
| T1 | arrows, Space, B, T, P | 1366x768 | 3.3 | 12/12 the same | 4th | 9 of 12, mission done |
| T2 | number pad 4/6, 0, ., +, Esc | 1366x768 | 3.4 | 12/12 the same | 4th | 9 of 12, **mission done (wrong, MUST 1)** |
| T3 | arrows | 1366x768 | 3.2 | 12/12 the same | 4th | 9 of 12, mission not yet (12 rocks) |
| T4 | number pad | 1366x768 | 3.4 | 12/12 the same | 4th | 9 of 12, mission not yet (Sam far ahead) |
| T3 | touch: tap the answer, Gas, Brake, Turbo and Pause pads | 390x844 | 2.8 | 12/12 the same | 4th | 9 of 12, mission not yet (17 rocks) |
| T2 | arrows, every answer right | 1366x768 | 4.9 | 12/12 the same | **1st** | 12 of 12, time 148 s |

**What works (checked):**
- **Every gate's right answer** matched my own math in all 6 races: skip-count, the "double" gate, "10/5/4 rows", "one more group", missing number, "which fact makes N" and the stories.
- **Pause:** the craft moves 0 m in 1.5 s, on keys, number pad and touch, and "Go on" resumes.
- **Brake:** speed drops from 24.8 to 8.2, and the gate waits for him. That is the slow-thinker path.
- **Turbo:**
  - it is saved after 2 first-try right answers;
  - nothing fires by itself;
  - it fires with T, number pad + or the Turbo pad, and speed rises from about 17 to 32;
  - T4 holds a third turbo, and its "one more group" gate adds one.
- **Idle gate:** "Steer or tap to choose. This one comes back." shows, no credit is given, and G.idle counts it.
- **Wrong answers:** the WHY card shows the lesson's way with his numbers, and the fact comes back 3 gates later. The end card says "You fixed 5 × 4 …".
- **Page errors:** 0 in all 6 races.
- **Each level is really different:**
  - T1 counts by 2/5/10 to collect crystals;
  - T2 doubles, with the twins;
  - T3 starts from 10, 5 or 4 rows, with a rockslide;
  - T4 adds one more group, with Sam the Champ, drafting and a third tank.
- **Answer rate:** a careful boy clears about 3.3 gates a minute (about 10 s a gate), so a race of 12 gates takes about 3 minutes. That is practical.

### MUST (each one is in the owner's files; I changed nothing)

1. **T2 twins mission counts as done when it is not.**
   - **Where:** `run.js`, the 1 s timer (`LVS.twinsPassed = true` once no twin is ahead and `R.P.s > 300`), and `missionOk`, which returns `twinsPassed`.
   - **What happens:** he is ahead of both twins early in the race, so it latches at about gate 1. The bar then says "Both twins passed!" for the rest of the race. The end card said **"Mission done: Pass both twins"** next to **"You finished 4th!"**, so both twins beat him.
   - **Fix:** judge it at the finish (both twins behind him when he crosses), or clear the latch when a twin passes him again. "Both twins passed!" must not show while a twin is ahead.
2. **The T3 rockslide goal ("Hit 1 rock or fewer") cannot be reached in normal play.**
   - **What happens:** steering to the answers with 9 of 12 right gave **12 rocks hit** on keys and **17 on touch** (the touch run had 2 right "rows" gates that cleared fields). The bar already read "Rocks hit: 2" by gate 1 on the phone.
   - A boy who taps an answer is steered into that lane, rocks or not.
   - **Fix:** retune so that a boy who answers well and steers to the answers can meet it. For example: count only rocks hit away from a gate's approach, or let each right "rows" gate clear more, or set a goal he can reach.
   - Then show a run that meets the goal with ordinary play.
   - (My robot did not jump or dodge. A child might dodge a few, but not 11 to 16.)
3. **T3's own gate (10 / 5 / 4 rows) comes too rarely to teach it.**
   - **What happens:** the keyboard race dealt it **1 time in 11 gates**, and the touch race 4 in 11. 4 of the 11 keyboard facts were not 7, 8 or 9 at all (4 × 4, 6 × 3, 3 × 4, 5 × 4).
   - `levelAsk` returns null for any fact with no 7, 8 or 9, and the gate falls back to a plain fact. Clearing the rocks also depends on this gate, so a race with 1 of it cannot clear the rocks.
   - **Fix:** when the level's kind is chosen, pick a fact it fits (a 7, 8 or 9 fact) instead of falling back, so it comes about half the time (the part 2 note says "about half").
   - Check T1's skip-count gate too: it came 2 times in 11.

### SHOULD (not blocking)

- **Fairness is honest but steep.**
  - All 4 levels at 9 of 12 right, with one slow gate and one idle gate: **4th (last) every time, 1 star.**
  - Every answer right: 1st.
  - No help is given in the race (good: rank comes from racing). Rival pace drops 6% after a 4th place for the next race.
  - Think about whether a boy at about 80% right should be able to reach 2nd or 3rd on his first race.
- **Easy review facts in the fluent level:** T4 dealt 4 × 2, 2 × 6 and 2 × 3 (the last gate), and T3 dealt 4 × 4 and 3 × 4. Keep review facts to the earlier tables, but fewer in T4.
- **Phone:** the Brake, Turbo and Gas pads show keyboard letters (B, T, Space) on a touch screen. Hide them when the screen is touch.
- **End card words:** "9 on the Gates" is unclear for a Grade 3 boy. Say "9 gates right" once (the next line already says it).

### Feel (emulation, 1366 and 390, from the screens)

| Level | Score | Why |
|---|---|---|
| T1 | 3 | crystals and counting by 10s work; few skip gates |
| T2 | 4 | doubles with a real card ("2 × 7 = 14. 3 × 7 = ?"), the twins race; spoiled by MUST 1 |
| T3 | 3 | a strong desert course, but the level's way is rare and the rock goal is out of reach |
| T4 | 4 | Sam's gap on the bar, "one more group, one more turbo" pays the skill |

**Not done:**
- no real Chromebook, phone or child;
- no sound check;
- no screenshots are stored in the project (they stay in the reviewer's scratchpad).

**Re-review:** after the owner fixes MUSTs 1–3, any fresh reviewer re-runs `node docs/v2-all/handoffs/rev-g-cart/dhrev.js <site> <out> 1366 768 keys T2 330` (and T3 with keys and touch). It does not have to be me.
