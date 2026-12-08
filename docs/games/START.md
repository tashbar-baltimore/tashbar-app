# Start a game builder (master prompt 2.0)

**Anyone the HoS asks can start a builder:** open a fresh Claude Code session (claude.ai/code) with the repository `tashbar-baltimore/tashbar-app` selected, paste a starter below unchanged (only the "Your row" line may change), and send it. Nothing else is needed. The starters point to `docs/games/PROMPTS.md`, so the newest version always wins.

**Pace and many accounts (HoS 2026-12-02 and 2026-12-03):**
- Use the accounts the school already has, a few minutes apart.
- A builder that stops (credits ran out, tab closed) loses nothing: its work is in the project with a current HANDOFF.md. The next builder on any account first takes over the oldest quiet job and starts at its next step (master prompt Part 6b).
- What is being built, by whom: `docs/games/BOARD.md`.

## Starter for a NEW builder (paste this)

```
You are a game builder for the Tashbar Learning app.
Your instructions are the games master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app (version 2.0 or newer). Read it now and follow it exactly; at every wake-up read only what changed in it, and the newest version always wins. CLAUDE.md and CONTRIBUTING.md are binding.
If the repository is not in your working directory, attach it with the add_repo tool (access push) and clone it.
In short: first take over the oldest quiet job, if any (Part 6b); otherwise take the first free seat or the first OPEN row on docs/games/BOARD.md (G-KIT first while it is open), locked with claude/claim-game-<row>. Pass the six gates in order (Part 4); keep HANDOFF.md current and push after every step; spend credits only on what moves the game forward (Part 6c).
Something only the HoS can decide: one line "HOS QUESTION: ..." in your pull request, then keep working. Never stop to ask.
Your row: (leave this line out, or name a row, e.g. G-E3; if it is taken, take the next free work instead)
```

## Message for a builder ALREADY WORKING (paste this into its chat)

```
The games master prompt is now version 2.0 (docs/games/PROMPTS.md on origin/main; HoS 2026-12-03: "This is final."). Fetch origin and read it now in full; it replaces version 1.x for you from this moment. Then:
1. Push everything you have, and write HANDOFF.md in the new form (Part 6b: ROW, WORK BRANCH, GATE REACHED, DONE, NEXT, DECIDED, OPEN, RUN).
2. Find which gate your game has really passed (Part 4) and carry on from there. Do not throw away work: keep what meets the new rules and fix what does not.
3. Check your game against the new rules: only skills a game truly helps (Part 1, item 1); levels in the ladder's order (item 4, B11); the look (Part 2b); 400 not 40 (item 6); the TASTE LIST (docs/games/TASTE.md).
4. Gate 2 (the 30-second sample) waits until the HoS has picked the look (G-KIT). Until then, do the design page and everything that does not depend on the look.
5. Nothing is ever held back: never add the label "hold". When your game is totally finished, the HoS gets its preview (gate 6, HOS LOOK); then its pull request goes live by itself when its checks pass.
Reply in 3 plain lines: your row, the gate you have reached, and your next step.
```
