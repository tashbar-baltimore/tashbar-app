# AUDIT: report-only leads (session_01JPKZXHQLY9mCGdHr8nUR5s). Nothing here was changed: each one needs the HoS's decision.

## 1. v2-gate trusts the comment, not the person (read 2026-12-21, `.github/workflows/v2-gate.yml` on main)
What it does: on a 2.0 pull request whose `test` check passed on its newest commit, any comment posted after that commit by a non-bot account, with a line starting `APPROVED FOR 2.0 — <anything>` or `RULES KEPT FOR 2.0 — <anything>`, merges it and puts 2.0 live.
- The name after `APPROVED FOR 2.0 —` is not checked against `v2/APPROVERS.json`; any text passes.
- Who posted is not checked. By design everyone works through the one school GitHub account, so the login cannot tell an approver from a builder session.
- `RULES KEPT FOR 2.0` is the builder's own word. Nothing in the gate checks the section 0 checks, the fresh review scores or the look at 1366 and phone size. Only the `test` check is verified.
- Safe part: it counts only for the newest commit, it runs from main (a pull request cannot change it), and a pull request that mixes 1.0 and 2.0 files is refused.
Options for the HoS (none done):
- (a) Match the name to `v2/APPROVERS.json`. Cheap, but it stops only mistakes, not a session that writes a listed name.
- (b) Make `RULES KEPT` name its proof: the fresh review file in `docs/v2-gallery/reviews/`, whose scores the gate reads and checks for no score under 3 and no wrong answer.
- (c) Give approvers their own GitHub accounts and check the login. This is a sharing and access change, so it is the HoS's to make.
HOS QUESTION: Should v2-gate check (a) the approver's name and (b) a review file for RULES KEPT? (c) would need new accounts.

## 2. Kriah Kingdom recordings (read 2026-12-21)
- No 2.0 screen records a student today: no microphone code (`getUserMedia`, `MediaRecorder`) in `v2/app`.
- The planned recordings are adult and named: Rabbi Khaver's Section 12 letter sounds (`v2/app/k-kriyah/audio/README.md`). Until they come, the games use the computer voice.
- Open: `v2/curriculum/k-kriyah/MAP.md` line 174 offers "a child-friendly recorded voice" for the Alef-Beis chant. If that ever means a real child, then before anyone records:
  - name who records and who may hear it;
  - get written consent from a parent;
  - set where the file lives and when it is deleted.

  Never treat an unnamed voice as anonymous.
HOS QUESTION: Is the Alef-Beis chant voice an adult (the rebbe), or would it be a child? If a child, who gives consent?

## 3. LAUNCH.md first set (Dec 18) against the "Core Program green condition"
- There is no "Core Program green condition" anywhere in this repository, so the comparison cannot be made as asked. HOS QUESTION: where is that condition written?
- What can be said:
  - The first set is Grade 2 place value pv1–pv4 plus The Builders' Yard.
  - Its one open box (S0.3, the Yard pictures still drawn in code) waits on order GAME-E5-4. That order is marked "DRAFT, not sent", against CLAUDE.md rule (d): never leave an order written, not sent. The owner of the Yard art seat should send it.
  - pv1 changed on 2026-12-21: packing needs at most 12 pieces, and the Together hint now teaches. It still plays to Done at 1366 and 390, but its fresh review on record is older than this change.
