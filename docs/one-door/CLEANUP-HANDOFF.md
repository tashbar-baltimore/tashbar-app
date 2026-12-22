# One-door cleanup: where it stands and how to continue

HoS 2026-12-02: "the clean, top layer without 1,000 stuff colliding and clashing ... delete all the old layers, all the old tabs and old stuff ... I need things actually deleted, not just covered up ... nothing to open up that can bring people to weird places." Buttons only as big as needed; the clock and money on every page.

## Done (each one deleted, not hidden; `tests/lib/deleted.js` fails if any of it comes back)
1. Pathfinder deleted (PR 1264).
2. The old sign-in layers deleted; SignIn.html is the one sign-in (PR 1269).
3. The old home's helper code deleted: HomePlus, HomeLift, Shine, LblGateUI, the MasteryReview card (PR 1282).
4. One result screen: the old bank slip, level bar, new-land reveal, badge cards and paycheck pop-up deleted.
5. One page watcher (TL_WATCH in SignOutBar.html); the old per-file watchers deleted.
6. Subjects come from one list (TL_SUBJECT / TL_SUBJECTS in QuestPage, read by ShWork); the old level-panel chain and ReadMore's Find-level block deleted.
7. A Chromebook that stays signed in picks up a new version at a calm moment on the home (boot.js calmHome + SignIn resume).
8. Written work: a teacher reads and approves it on the boy's page in the staff portal (PortalBoy.html, msWritingList / msWritingMark). The old teacher page (MiddleSchoolPage.html), its `?ms=1` route, the `old=1` staff link and the server functions only it used are deleted.

Items 4 to 8 went up together in one pull request to save test runs (PR 1288, merged).
9. Kodesh Quest, Block Builders and the Chumash & Timeline Lab open in shell pages (`SHK.host`, ShellKit): the shell's top (house, Back, clock, money) and the engine draws inside. Their old frames, floating doors and top bars are deleted.
10. The Daily Mix and Keep it strong play as a round (`SHK.round`, ShellKit): the lesson frame at once with the clock and money on top, then ONE shell page with what happened, Practice for a missed skill and one gold Done. `TLREVIEW` and `tlMasteryQuick` are deleted. (The old Daily Mix also opened a whole lesson by mistake; fixed.)

Items 9 and 10 went up together in one pull request (PR 1296).
11. Nothing floats over a lesson (HoS 2026-12-03: "why are there still old screens coming in?"). The old floating learning clock (#tlclock), the "MY MONEY" box (#tlcash) and the Olam Haba cloud in the lesson corner were only HIDDEN on shell screens, and the door count does not count pieces that float, so they came back in every lesson. They are deleted; the lesson's own top bar (ShellKit `lessonTop`, the One Bite header and the result screen) holds the clock, the money meter and the cloud. `tests/lib/deleted.js` item 11 keeps them gone.
12. The child-view critique (same day), all in PR 1296: quick moves (the full flight once a day per world, then the page fades in), one money line on the result screen, Learn with today's lesson big and one "My lessons" door (All lessons, My subjects, Skill tree as tabs; deleted.js item 12), a gold "Next: <next plan item>" after a lesson on today's plan, a short greeting (a long thought folds), petals only on the home, the K-1 path shows the open game, 3 peeks and one "more games" card, and no white bars over the pictures (doors stand on the picture with their own small label; tabs sit on the picture).

## What is left
**Nothing in the boys' app.** `tests/onedoor-baseline.json` "boy" counts are all **0**: no door in the new shell opens an old screen. The staff count is 0 too.

Also open (not layers, decide with the HoS):
- **Send back written work.** The portal offers only Approve, because the boy's new home has no "fix this" screen. To bring back "Send it back with a note", build a small "Fix this" card on his home that opens the piece with the teacher's note, then add the button back in PortalBoy.html (msWritingMark accepts only 'approve' today).
- **Faster start.** KindsMore3's Hebrew-letters pass (K2RUN) rewrites every Kodesh and Hebrew lesson at start (about 1.2 s on a slow Chromebook). Running it only when an HEB/LK lesson opens would save that time. It is a speed project, not a cleanup, and touches every Kodesh lesson: its own careful pull request.
- Known, small: "5 in a row" can show twice in a lesson (the old goal strip and the meter); the One Bite Done screen still has its own "You earned" card under the meter.
- Not a duplicate: the gold money counter that drops down after a lesson is the money show (MoneyShow.html); it slides away after about 10 seconds.

## Prompt to continue (paste into a new Claude Code session on this repository)
> Continue the one-door cleanup of the Tashbar Learning app. Read CLAUDE.md, CONTRIBUTING.md, docs/ONE-DOOR.md and docs/one-door/CLEANUP-HANDOFF.md first.
> 1. Check the cleanup pull request (items 4 to 8) is merged; if its tests failed, find the real cause and fix it on the same branch.
> 2. Then take the "What is left" table in CLEANUP-HANDOFF.md one row at a time: rebuild that activity in the new shell's look (TLK buttons only, clock and money on top, one gold button, nothing popping over it), delete the old frame code (deleted, not hidden), lower its number in tests/onedoor-baseline.json, add the deleted code to tests/lib/deleted.js, and update docs/one-door/STUDENT-FEATURES.md. Keep every feature.
> 3. Before each pull request, play it as a made-up boy at 1366x768 and 390 px (tools/screens/look.js) and look at every screen; never real student names or data. GitHub's test check is the gate; auto-publish merges it.
> 4. Bundle closely related rows into one pull request when that saves test runs. Update this handoff file as rows are done. Report to the HoS in short plain words, and say plainly when the boy count in onedoor-baseline.json is all zeros.
