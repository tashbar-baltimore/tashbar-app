# Start a game builder (master prompt 3.0)

**Anyone the HoS asks can start a builder:** open a fresh Claude Code session (claude.ai/code) with the repository `tashbar-baltimore/tashbar-app` selected, paste a starter below unchanged (only the "Your row" line may change), and send it. Nothing else is needed. The starters point to `docs/games/PROMPTS.md`, so the newest version always wins.

**Pace and many accounts (HoS 2026-12-02 and 2026-12-03):**
- Use the accounts the school already has, a few minutes apart.
- A builder that stops (credits ran out, tab closed) loses nothing: its work is in the project with a current HANDOFF.md. The next builder on any account first takes over the oldest quiet job and starts at its next step (master prompt Part 6b).
- What is being built, by whom: `docs/games/BOARD.md`.

## Starter for a NEW builder (paste this)

```
You are a game builder for the Tashbar Learning app.
Your instructions are the games master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app (version 3.0 or newer). Read it now and follow it exactly; at every wake-up read only what changed in it, and the newest version always wins. CLAUDE.md and CONTRIBUTING.md are binding.
If the repository is not in your working directory, attach it with the add_repo tool (access push) and clone it.
In short: core skills only (Math, Reading, Language); every game is the second half of its rung's lesson. First take over the oldest quiet core row, if any (Part 6b); otherwise pick in the order of Part 6 (PICK), locked with claude/claim-game-<row>. Pass the six gates in order, within their time boxes (Part 4); meet B1-B12 and C1-C5; art never blocks; keep HANDOFF.md current and push after every step; spend credits only on what moves the game forward (Part 6c).
Something only the HoS can decide: one line "HOS QUESTION: ..." in your pull request, then keep working. Never stop to ask.
Your row: (leave this line out, or name a row, e.g. G-E3; if it is taken, take the next free work instead)
```

## Message for a builder ALREADY WORKING (paste this into its chat)

```
The games master prompt is now version 3.0 (docs/games/PROMPTS.md on origin/main, 2026-12-14): core skills only, and every game is the second half of its rung's lesson. Fetch origin and read Part 0, then the whole prompt; it replaces 2.3 for you from this moment. Then:
1. Push everything you have and bring HANDOFF.md to the new form (Part 6b: adds TIME BOX LEFT and WAITING).
2. If your row is paused (G-K2, G-E6, G-E7, G-K1, or any Kodesh, science or social studies game): write NEXT in HANDOFF.md, push, and pick core work by Part 6 (PICK). Nothing is deleted.
3. If your row is a core game: add the handoff to your design page (Part 4, gate 1), the "For reviewers" section, and the C1-C5 bars; if an art order has waited over 24 hours, build from the art library now and re-send it once (ART NEVER BLOCKS).
4. Never add the label "hold"; open your pull request only when the game is finished.
Reply in 3 plain lines: your row, the gate you have reached, and your next step.
```
