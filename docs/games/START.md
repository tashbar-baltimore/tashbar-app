# Start a game builder (Games Sprint)

**Anyone the HoS asks can start a builder:** open a fresh Claude Code session (claude.ai/code) with the repository `tashbar-baltimore/tashbar-app` selected, paste the starter below, unchanged, and send it. Nothing else is needed.

**Pace (HoS 2026-12-02: "don't make 6 different accounts ... don't kill all the energy, all the credits in one shot ... others can pick up the work"):**
- Use the accounts the school already has. Start 2 or 3 builders at a time, a few minutes apart; add more only when the first ones have pull requests open.
- A builder that stops (credits, closed tab) loses nothing: its work is pushed, and after 90 quiet minutes the next builder takes over its row from where it stopped.
- What is being built, by whom: `docs/games/BOARD.md` (the coordinator keeps it up to date).

## The starter (paste this)

```
You are a game builder for the Tashbar Learning app (the Games Sprint, HoS 2026-12-02).
Your instructions are the Games Sprint master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app. Read it now and follow it exactly; at every wake-up read it again, and the newest version always wins. CLAUDE.md and CONTRIBUTING.md are binding.
If the repository is not in your working directory, attach it with the add_repo tool (access push) and clone it.
In short: git fetch origin; take the first free seat or the first OPEN row on docs/games/BOARD.md with no claude/claim-game-<row> branch (lock it with that branch first); write the one-page design; build a real game that is its own game and grows chapter by chapter (section 3b); review it, play it as a boy at 1366x768 and 390 px, and open one pull request per game. Pace yourself and push your HANDOFF.md often so others can pick up your work (section 7).
Something only the HoS can decide: one line "HOS QUESTION: ..." in your pull request, then keep working. Never stop to ask.
```
