# HANDOFF: Midbar Dash 2.0 (job B9, claim branch claude/claim-v2-midbar-dash, work branch claude/v2-midbar-dash)

DONE (2026-12-15): 1.0's Midbar Dash 3D brought into 2.0 unchanged (source here, built game in v2/app/games/midbar-dash/, 213 pictures and their catalog rows in art/), a 2.0 host page with a preview boy, listed on the board. Played at 1366x768: title, story, meet cards, the run; no errors.

Phone (390x844) played 2026-12-15: works; the preview label now fades after 5 s; the bottom line under the gate runs under the sound button ("...the door that say"): fix in src (the line's right margin).

DONE also (2026-12-15): bottom line wraps clear of the sound button on phones; timed run (see the card); MY CAMP (main.js CAMP, myCamp, campBuild; scene.js buildCamp(z, D, built); learn.js keeps ls and cb), played: built 6 pieces, ran into camp, they stand there.

End card: now 3.2 s after arrival and on the right on wide screens (checked at 1366x768).

DONE (2026-12-15, step 1): the end camera rises back over his camp (play.js CAMV: wide = low view from the left, the camp beside the end card; phone = high view, the camp above the card). Played with 8 and 12 pieces built at 1366x768 and 390x844: every piece shows except what stands right under the card on wide (the stool). Test hook: MD3.R.endCam = [camX, camY, camZ, lookX, lookY, lookZ] (Z from the camp).

DONE (2026-12-15, step 2): THE EARLY WORLD EVENTS (moments.js herdStart, hawkStart, eventsTick; main.js afterGate): after his first gate (~5 s) three gazelles bound across the path about 13 m ahead (that stretch has no light ribbon, so they show); after his second (~8 s) a hawk swoops in over his head, flies ahead and drops a line of light into another lane: "Follow the hawk to the light!". Pictures dash-gazelle-run and dash-hawk-fly (ordered for this game on 12-01, never used before; build.js now ships them). Not in a calm run, the Fix-It Tent, the Daily Gate or placement. Gazelles hide where the ground rises into cliff (canyon). Played at 1366x768 (W1, W2) and 390x844 (W4). On a phone the gazelles look small. Test hook: MD3.events().

DONE (2026-12-15, step 3): A MISSION PER WORLD (main.js missionOf, skillLine; index.html .m3-wbadge .m3-mis .m3-goal .m3-now): each world tile shows who or what he saves there with a badge (the friend's cheering face for W1-3; lantern, water jar, tent for W4-6), the mission ("Free Mendel!", "Find Zeidy's lantern!"), its skill in one line, and "Yehuda is free!" once done; the world he is on has a gold ring and a gold "now" pill; the guide says "Your mission: ..." when the screen opens; the level screen shows the mission too. Looked at 1366x768 and 390x844.

DONE (2026-12-15, step 4): ORDER 9 written: docs/art-orders/MIDBAR-DASH-9.md (13 pictures: a 16-frame run, turning views and 16 moves for each boy, Zeidy's 4 poses; re-sends Order 8, which never arrived). NOT SENT: this session had no way to reach the HoS's image account (address not in the repo, not in the 04@ mailbox; orders 1-8 went from 00@). Whoever can, sends it and marks it SENT. Meanwhile, with the pictures there: he banks into lane changes (play.js draw, lean frames rotate with P.lean).

REVIEW 1 (2026-12-15, a fresh reviewer, played 1366x768 and 390x844, W1-W4): LOOK 4, CORRECTNESS 4, EXCITEMENT 3, FUN 3, FEEL 4. Not finished (G8 needs all 5s).
FIXED after review 1: with nothing built, the end showed empty road: his first tent now always stands where the end camera looks, and the NEXT piece he can build stands as a glowing ghost (scene.js buildCamp next); "Today you freed" no longer repeats a sound (deduped by what he sees); the wrong-answer card says "You ran to <the door he picked>." and the guide reads its line; the storm border is lighter (75%, phone 45%); the gazelle pop-up waits 2.3 s, clear of the door moment; My Camp tiles on a phone show their names and prices (grid rows max-content).

DONE (2026-12-16, review 1 fixes a-d): (a) phone: ~2 s before a door wall the camera closes in on its doors (play.js: R.zoom, fov fitted to the wall, look at the doors; lets go ~1 s before), each door ~90px wide at 390x844; test hooks MD3.R.fitW (half-width fitted, 4.15), MD3.R.zLookY, MD3.R.zoomOn=false. (c) the "Find the door" card steps aside to the top-left corner (smaller) once a wall is close, clear of the gold sign (#find.aside). (d) the first door wall of a run: a boy who has not moved yet slows to a stop with Go and "Pick a door! Swipe, or tap the door." (spoken); any steer or Go lets him run on (R.waitKind 'first', R.moved, R.passN). (b) "Which group?" doors (W4 and every rule gate) show a picture over the lesson's words (main.js RULE_ICON) and the guide reads each door, left to right, as the wall comes into view. Played at 390x844 (W1.2, W4.1) and 1366x768; no errors.

DONE (2026-12-16, review 1 fix e): MY CAMP IN 3D: the My Camp screen shows his camp in the oasis behind the card (play.js campView; scene.js campClear; main.js myCamp calls it, W1 world): the boy stands cheering at the back of his camp, the camera sways slowly (wide: the end camera CAMV[0], card on the right; phone: CAMP_PORT, card below with one sideways row of tiles), the piece he just built bursts with light, the next one glows as a ghost, the lantern glows near the camera are hidden. Back clears it (titleMode). Played at 1366x768 (0, 1, 8, 9 built) and 390x844 (9 built). Test hook MD3.R.campCam.

NEXT (exact): (f) a SECOND fresh reviewer (a new helper that did not build it) plays it at 1366x768 and 390x844 (W1, W2, W4, My Camp, the end at the camp) and scores LOOK, CORRECTNESS, EXCITEMENT, FUN, FEEL; fix what it finds; all 5s before it is called finished.

PLAY SCRIPT: drive the game inside the host page (/games/midbar-dash/), not play.html alone (alone it has no pictures); Playwright frame.evaluate on the play.html frame; MD3.finale() jumps to the camp. Serve the built site with an Access-Control-Allow-Origin header or the Hebrew font is blocked.

DECIDED: start from the 3D version (the HoS: "a different world"), not the 2D one; src/ unchanged on day one so the jump to 2.0 is clean; the kit comes from src/UiKit.html at build time.

OPEN: Order 9 SENT 2026-12-16 from the 01@ mailbox; when the pictures arrive, add them (order file says where each goes). No Hebrew sound (the rebbe's recordings are not in; HOS QUESTION in the card); 2.0 has no game server, so answers are judged in the frame (preview only).

CHECKS: npm install --ignore-scripts here once; node v2/games-src/midbar-dash/build.js; V2_OUT=<dir> node v2/build.js; play with window.MD3 hooks (card, "How to build and check").
