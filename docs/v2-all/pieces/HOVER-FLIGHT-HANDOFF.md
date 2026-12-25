# G-HOVER-FLIGHT: the Hover Run: race6 free flight, race7 road + sky, race8 (current)

## SKY COMMAND proof 13: REV-SKY-AV fixes, spoken first-flight coach, lit houses (2026-12-25, game exact SHA c1661a1285a0a95684c3744153cdfe97c81a9cda; ae93bc954 stays as reviewed)
Asked: fix REV-SKY-AV (MUST: built site missing airstrip, island-sea and the earned planes; SHOULD: clipping, pulsing loops, approach not heard, first takeoff/ring silent), test the real audio graph; then deeper terrain, reward variety, race look, a spoken picture tutorial where it fits. No deploy.

Built site, scripted player, emulated Chromium; audio measured at the audio graph (REV-SKY-AV probe). **Nobody listened**, no Chromebook. Numbers: `results.json` `proof13_rev_sky_av_fixes`.

- **MUST-1 fixed:** every model path is written out in full. New kit test `v2/tests/sky1-models.js` builds the site and checks every file (200) and the earned plane on screen, 11 runs at 1366 and 390: all ok; on the reviewed code 10 of 11 fail (the race had lost its earned planes too).
- **Sound:** limiter + shared room for cues that start together (peak 0.64-0.69, never over full scale); files decoded on page open, context held until his first tap (first takeoff and ring heard every run); approach cue louder, air loop steps back, cue keeps its level under the voice (lift median 3-4x); library stand-in loops play only their steady middle.
- **5 full missions on the built site** (Valley 1366 and 390 with Hawk; Relief 390 with Hawk and plain; Relief 1366 library set with Storm Wing): 3 stars, 40 delivered, 0 errors, every judged answer with a real sound start.
- **Spoken first-flight coach** (`sky-coach.js`): his first flight, one step at a time; the button glows, a short line sits right above it and is spoken ("Tap Faster to fly.", "Tap the arrows to turn.", "Fly over the house with the answer. Then tap Drop."); it ends when he presses it. The game never waits on it. Cards are now read aloud by the lesson voice.
- **Reward that grows:** a served house stays with a lit lantern, so the valley fills with lights; right lines vary. Modest from the flying camera.
- **Open:** a person listens on a Chromebook; Chromebook fps; race look unchanged; wall stripes up close; terrain beyond proof 12 not deepened this round.

## SKY COMMAND proof 12: the 8 procedural sound previews, guided retry, terrain (2026-12-25, game exact SHA ec1763f3f; ae93bc954 stays frozen for REV-SKY-AV)
Asked: evaluate the 8 original procedural previews from the Art Inbox ZIP (board daf3dd9a) and use them only if better, labelled procedural (not native Sound), originals kept; test event timing and controls; keep deepening picture, motion, terrain and the math in the missions. No publication.

Emulated Chromium, headless audio, scripted player with real keys and touch, sound ON. **Nobody listened**, and no Chromebook was used. Numbers: `v2/tests/sky1-input/results.json` `proof12_sound_preview`.

- **The previews** (`v2/app/lab/sky1/snd-preview/`, README there): the 8 MP3s unchanged from the ZIP (SHA-256 checked). Procedural, made in code by the audio desk; not native Sound, not recordings. The originals stay in the Inbox. They are NOT in `art/` yet, so the build does not take them: before any merge they move to `art/` with catalog rows after a by-ear yes, or they are dropped.
- **Better? Measured against the stand-ins:**

| Sound | Preview | Stand-in now |
|---|---|---|
| prop loop | steady (swing 0.028), seam clean in MP3 | sfx-launch swells every 1.3 s (0.343) |
| air loop | steady (0.04) | gust with silence at both ends (0.726) |
| drop, cloud-in | peak -3.6 dB | sfx-whoosh-2 clips (+3.1 dB) |
| touchdown | 1 s | 0.07 s click |
| ring | 0.4 s | 2 s sparkle |
| turbo | quieter, even | even |

  So the previews are the default in Valley and Relief; `?sndset=library` plays the old set to compare. The race is unchanged.
- **Timing:** 4 full missions with wrong answers, both sizes: every judged drop had its sound in the same frame (41 of 41 each run). Preview events heard in the log: ring, drop, touchdown, takeoff, cloud, turbo (Relief 24 and 27 plays).
- **Controls** (`sound-controls.js`): no sound before his first key or tap; pause stops it; sound off stays off after reload; sound on comes back; no missing files.
- **Guided retry in the cloud pass (the math):** a wrong height now teaches the lesson's first step. 8 × 9 too high: "10 × 8 is 80. Take away one 8." and a dashed mark at 80 on the height gauge. Wrong again: the whole working, "… Take away one 8: 72." Then he flies it. Steps follow the lessons (double, double again, 5 and 2 more, 10 take away one).
- **Terrain:** ridged canyon walls, scree rocks at the foot of the walls (never on steep slopes, never floating), more pines.
- **Checks:** netsplits 8 of 8; layout 18 of 18 sizes clean; edge arrows 30 (390) and 29 (1366), none cut.
- **Open:** a person listens on a Chromebook and says yes or no to each preview; Chromebook fps; wall stripes still show up close; race picture unchanged.

## SKY COMMAND proof 11: sound and picture pass (2026-12-25, game exact SHA ae93bc9542cdf88b62ed16de47d91fd6f3567d9f)
Asked: realistic terrain, a flight camera and plane that react, rings he can read, meaningful missions, the existing light models, and engine, turbo, ring and landing sounds driven by game events. Original sounds are coordinated with the art desk.

Everything below is emulated Chromium with headless audio and a scripted player using real keys and touch, with sound ON. No person listened, and no Chromebook was used.

- **Sound (`v2/app/lab/sky1/sky-audio.js`, Valley and Relief):**
  - Two loops (motor and air) follow speed, throttle, turbo and the runway every frame.
  - The game names each event: turbo, ring, drop, touchdown, takeoff, right, miss, storm, cloud, splash, load, kit, win. The file picks the library recordings, and each event is logged with its game time.
  - The loops go quieter while the voice speaks. Sound on/off is on the pause screen, and pause stops everything. Nothing plays before his first tap or key.
  - The race keeps its own engine (motor and wind already follow speed) and now logs every sound the same way.
- **Original sounds:** `docs/art-orders/SKY-AUDIO-1.md` orders 8 original recordings for the art desk: propeller loop, air loop, turbo, ring, touchdown, takeoff, drop and cloud-in. Each has its hook and a library stand-in until it arrives. No sound was made in code.
- **Ring he can read:** a ring lies on the ground round the boat or house he is heading for. It is white, and turns gold with a short chime when he is inside the drop circle. It shows for right and wrong targets alike, so it gives no hint.
- **Camera:** the view widens with speed (+5°) and turbo (+8°) and closes in to land (-3°). It swings with the turn, as before.
- **Terrain:** the valley rock is greyer, with big patches of light and shade. On low-power computers, gentle slopes no longer stretch into stripes.
- **Labels:** flags and edge arrows move up above the on-screen buttons.
- **Full missions, final SHA, sound on, 2 wrong answers each:**
  - Valley, 1366 keys: 322 s, 217 sounds.
  - Valley, 390 touch: 391 s, 217 sounds.
  - Relief, 390 touch: 337 s, 278 sounds.
  - Relief, 1366 keys: 378 s, 282 sounds.
  - Race, 1366 and 390: 260 s each, 86 sounds.
  - In Valley and Relief, every judged drop had its sound in the same frame (41 of 41), with 3 loops running. All runs: 3 stars, 0 page errors.
- **Regression:** layout at 18 sizes, 0 covered; edge arrows 30 and 30, 0 cut.
- **Open:**
  - The real flight sounds wait on SKY-AUDIO-1.
  - Chromebook sound and frame rate are not measured.
  - The race's camera and rings were not changed in this pass.
  - On the phone, a house number touched an edge arrow once.
  - The valley walls still show repeating rock layers up close.
- **Next:** fresh seat REV-SKY-AV, a cold play with sound on, at 1366 and 390.

## SKY COMMAND proof 10b: REV-SKY-DEPTH fixes (2026-12-25, game exact SHA be4e8684bb8153bc3683b59de6ec5f4c191e55c6; 95323d494 stays as reviewed)
Everything below is emulated Chromium with a scripted player using real keys and touch. No person and no Chromebook.
- **MUST-A1 fixed:** the net says its fact the lessons' way: "3 × 5 is 3 rows of 5." When the crate shows the turned-round fact, the next line says once "5 × 3 is the same as 3 × 5." The part labels and the "Loaded!" card use the same order.
- **MUST-A2 fixed:** the level's own smaller tables count as parts he knows, so every split the lessons show is accepted. `v2/tests/sky1-input/netsplits.js` checks all 8 (times2: 3 = 2 + 1, 4 = 2 + 2, 6 = 3 + 3; times3: 7 = 5 + 2, 8 = 4 + 4, 9 = 5 + 4); 8 of 8 pass. The driver now cuts the lesson's way. In full play, 6 rows were cut 3 + 3 by touch 5 times at 390, all accepted.
- **SHOULDs:**
  - White screen: a wrong height throws the plane straight out of the cloud, and the camera looks back at the plane in front of the cloud wall.
  - Repeats: the cloud pass asks a fact from the level's new tables and never one of the last two passes; a missed fact still comes back. Nets follow the same rule.
  - Phone: no key names under the buttons on touch, in both games.
  - Chromebook: still pending.
- **Full missions, 40 each, final SHA, each with one wrong answer and its recovery:**
  - Relief, 390 touch, T2: 357 s. Wrong total 35 for 6 × 5, then 30.
  - Relief, 1366 keys, T3: 333 s. Wrong total 45 for 8 × 5, then 40.
  - Valley, 1366 keys, T3: 344 s, longest stretch 42 s. Wrong height 72 for 8 × 8, then 64; the fact came back on the next load and was right.
  - Valley, 390 touch, T3: 397 s, longest stretch 37 s. Wrong height 30 for 3 × 9, then 27.
  - All four: 3 stars, 0 page errors. Each wrong answer counted as a miss and was not counted right the first time.
- **Regression:** layout at 18 sizes, 0 covered; 30 edge arrows at 390, 0 cut.
- **Next:** fresh seat REV-SKY-DEPTH-2 on be4e8684b.

## SKY COMMAND proof 10: game depth (2026-12-25, game exact SHA 95323d494d5eaad8d75df00e6e7203515f2e5d8c; c0eba2272 and 4bd3d7251 stay frozen for their reviewers)
Audit template (`docs/v2-all/GAME-DEPTH-AUDIT.md`, "Standard for every next proof"). Everything below is emulated Chromium (SwiftShader) with a scripted player using real key, number-pad and touch events. No person and no Chromebook.
- **GAME / skills / learner:** Sky Command, Grade 3 times facts. Levels: T1 = times 0, 1, 2, 5, 10; T2 = 3, 4, 6 ("two parts I know"); T3 = 7, 8, 9 ("from facts I know"). The missing factor is not used, because only the division lessons teach it.
- **Owner / SHA / baseline:** G-HOVER, session_015qUdtmpGrUMuMvnC96qe7r, branch `claude/vigilant-newton-uzx0a5` at 95323d494. Baseline is proof 9c, 4bd3d7251. Pages tested: `lab/sky1/valley.html`, `lab/sky1/relief.html`, served locally.
- **Lesson button -> game -> receipt:** NOT wired. These are lab pages (pending).
- **Three missions, different place, tool and goal:**
  1. Race (index.html): canyon gates.
  2. Valley Post: mail sacks to houses round a valley, with the new **cloud pass**.
  3. Island Relief: crates to boats and villages, with the new **split the net**.
- **New action 1, CLOUD PASS (Valley):** After his first sack of a load, a cloud bank (library cloud model, lit white) comes down across the valley ahead, and every house still to feed is past it.
  - He circles at the cloud's edge and is asked "Fly at height 7 × 7."
  - He sets the height on a gauge: hold ▲ Climb or ▼ Down, or arrows, or type the number. Then he flies in.
  - The gap is hidden in the cloud, so he cannot fly it by looks.
  - Too low hits the rocks (library rock model) and too high hits the storm (thunder). The card says "Too high: storm! You flew at 56." and "7 × 7 = 49. 7 rows of 7 is 49." (on a second miss, the lesson's two-parts steps). Then he comes round and tries again.
  - A missed fact comes back on the next load.
- **New action 2, SPLIT THE NET (Relief):** After a landing, the crew lays out one crate of the new load as rows of crates (library `g1y-crate`).
  - The card says "8 × 4 is 4 rows of 8. Cut it in two parts you know."
  - He moves the cut (arrows and Space, or tap a line between rows). A cut with a part he has not learned yet is refused, with an example: "like 6 rows and 1 row".
  - Each part shows its fact (2 × 8 = 16). He then types or taps the total and taps Load it.
  - A wrong total shows "Not 40. 16 + 16 = ?". The second time it shows the whole sum.
  - Flags are hidden while the net is open, so the answer cannot be read off a flag.
  - Only T2 and T3 have a net. T1 has no new table to split.
- **Catalog IDs chosen:** 002, 016, 019, 028, 042/049, 063, 065, 092 (posted on the board at caa4fa6f1). Rejected as noise: cosmetic unlocks and timed runs. 042 (engine and wind sound by speed) was NOT done; the pass uses only library wind, rain, thunder and whoosh sounds.
- **First 30 s / 5 min / full mission (1366, keys, T3):**
  - First 30 s: take-off and the first drops.
  - Relief, full 40 crates: 330 s, 7 nets (6 right the first time), 3 stars, 0 errors, 42 fps.
  - Valley, full 40 sacks: 481 s, 8 passes (7 right the first time). It had one 83 s stretch, because a house left behind the cloud meant flying round the valley. Fixed in 95323d494: the whole rest of the load moves past the cloud.
  - Valley after the fix, 20 sacks: 187 s, 5 passes. The longest stretch was 52 s, which includes holding at the cloud, one wrong height and the come-round. 3 stars, kit 3 of 3.
- **Fluent / struggling:**
  - Fluent: see the full missions above.
  - Struggling (Valley T2, keys, 3 wrong drops and 1 wrong height): 4 misses gave 1 star and no kit, so no false reward. The wrong height (36 for 6 × 5) was refused and 30 accepted on the retry.
- **Wrong / wait / idle / pause:**
  - Relief phone (390, touch, T2): 30 s idle inside the net counted 0 and the net did not change. Pause moved 0 and counted 0. The slow thinker still got 3 stars.
  - Valley numpad at 150% (911×512): 4 s idle in the hold counted 0; typed 15 for 5 × 3 and it was accepted.
- **Keys / numpad / touch / 150%:** all three inputs were played on both new actions.
  - lay.cjs at 18 sizes: 0 hidden and 0 off-screen in both games.
  - Edge arrows: 29 at 390 and 28 at 1366, 0 cut.
  - orbit.js: 24 + 24 spots, none circled; slowest 2.49 s.
- **Assets:** all from the library: game-cloud.glb, game-rock-2.glb, pics/g1y-crate.webp, and the library sounds. No new art or audio.
- **Chromebook:** PENDING. The emulated frame rate is 26-42 fps on a full mission.
- **Open (SHOULD):**
  - After a wrong height, the camera sits inside the cloud for about 1 s (a white screen; the card stays readable).
  - 042 engine sound not done.
  - Not wired to a lesson or a receipt.
  - The race has no new action in this proof.
- **Next:** a fresh, independent reviewer plays 95323d494 for 5+ minutes on both games ("would he continue?"). Then: wire these games to the lesson and receipt flow, and do 042.

## SKY COMMAND proof 9c (2026-12-25, game exact SHA 4bd3d7251dece4b5fcc86e8afc80a15e3ee13b65; c0eba2272 stays frozen for REV-SKY-CIVILIAN)
- **Asked:** fix the clipped Pine Post edge arrow on 390 and other long names; the race must show each earned plane's own model, not recoloured copies, with natural prop, pivots and camera; reproduce the 357 s Valley play and the slow one-finger landing across the heading, with no autopilot; real hand flying at 1366 and 390, pace, real rewards. New exact proof for an independent recheck. No publish, no new art.
- **Race (`index.html`):** loads `/models/<plane>.glb` for his plane (`mountPlane` from `plane-model.js`, scaled to the race size); the repaint code is gone (`plane-paint.js` is no longer used). Mail, Hawk, Storm and Gold each load their own file (checked by `M.planeFile`, both widths, 0 errors). The prop spins on its hub (hub on the nose line, off by 0.01-0.04 m). His own wheels or floats touch the runway: 0.03-0.06 m above it at touchdown (it was 0.83 m: a 1.2 m floor clamp overrode the gear height in the landing run). Camera distance follows the model's size; after touchdown on a phone the camera stays nearly in line, so the plane stays on screen.
- **Edge arrows (Valley, Relief):** each chip is measured once per name and kept its half-width from the side, and chips are spaced by their real widths. `edgechips.js`: 30 edge arrows at 390 and 28 at 1366 (Home Field, Pine Post, Lake Post, Snow Post, Home), 0 cut off. The same test on c0eba2272: 18 of 30 cut off (by up to 33 px).
- **The 357 s Valley play, found:** steering by hand to a house beside him at full speed, the tightest turn (about 17 m) is wider than the 11-15 m drop ring, so he circled the house (reproduced: 80 s round house 6, Left held the whole time). Game fix: steering by hand toward a close house slows the plane, just as the autopilot does (only while he has something to drop). `orbit.js` (24 start spots, 12-21 m away, 60-120 degrees to the side, steering like a boy): c0eba2272 circles from 5 (Valley) and 7 (Relief); 40f39117e reaches every one in 2.8 s or less. Keyboard plays now 122-145 s (largest gap between deliveries 21-23 s).
- **One-finger landing:** on a phone, every steering touch let go of Slower, so the plane sped up on the way in ("Too fast to land" 19 times; a 421 s play). Game fix: once he presses Slower on the way in to land, the plane stays slow until he lands, presses Faster or flies off. The same phone hand-flying play (one finger, no flag or airstrip taps, 0 autopilot frames): 125 s, 9.6 facts/min, 1 come-round; on the exact SHA 142 s, 8.5/min, 0 come-rounds. Relief phone hand-flying 60 s, 10/min. Laptop keys: Valley 124 s, 9.7/min; Relief 89 s, 6.7/min; 0 autopilot frames.
- **Refused landings, real input, no autopilot (0 frames with a goal, never two buttons at once):** off the line (Valley phone 34 m, laptop 24 m; Relief phone 22 m, laptop 16 m) and straight across the middle 60 m before the strip: never landed. Laptop crosses are square (1.35-1.74 rad) at 14 m/s. The Valley phone one-finger cross is not steady: of 7 tries, 3 crossed slowly (14-14.8 m/s, 0.57-1.23 rad) and were refused; 3 turned in a wide arc to within 24 degrees and 13 m of the line, which the game's rule treats as lined up, and were landed; 1 crossed at 23 m/s. Relief phone cross: 14 m/s, refused.
- **Rewards:** Valley loads 1 and 2 with 2 misses each: kit net and lamp only (2 of 3), 2 stars. Relief with 2 misses: 2 stars. Race with every canyon missed the first time: no Pass Pilot or Quick rudder; 2 stars, so the big boost tank but no gold trail; 1st at the summit gave Storm Racer; every boat right gave Supply Ace; Silver Storm Wing and Blue Sea Hawk unlocked. The waits and idle checks from 9b were not run again.
- **REV-SKY-CIVILIAN (3CC, NOT PASSED on c0eba2272) fixed:** MUST-1 (hold row over the buttons at laptop 150% and on a tablet) and MUST-2 ('1 rows of 0') with the reviewer's own patch `docs/v2-all/handoffs/rev-sky-civilian/SKY-CIVILIAN-REVIEW.patch`, applied as it is. SHOULD 'phone 150%' also fixed: on phones the hold row wraps; at 340 px or less the buttons get narrower and Relief's Boost sits above Drop. The reviewer's `lay.cjs` on 4bd3d7251: 0 covered buttons and nothing off the screen at all 18 sizes (1366, 1280, 1920 at 100-150%, 390 and 360 phones, 390 at 150%, 768 tablet). Full plays at 260x563 (a phone at 150%): Valley by hand 3 stars 9.6/min, Relief 3 stars 12.4/min; there the 2 s hint and the landing panel sometimes touch a flag (15 and 12 of about 200 samples; 0 at 390). Other SHOULDs (key hints on phone buttons, card over the HUD title at 768-911, Relief phone start line, a toast on a straight-across pass) not done.
- **Exact SHA:** the game logic runs above were on 40f39117e; 4bd3d7251 adds only the review layout and wording. Rerun on 4bd3d7251: edge arrows 30 at 390, 0 cut; Valley keys 1366 128 s 9.3/min 3 stars, kit 3/3, 0 autopilot; Valley phone by hand (Hawk) 139 s 8.7/min 0 come-rounds; Relief phone by hand (Storm) 122 s 4.9/min with 3 'Line up with the runway' come-rounds on the reload landing (the earlier run 60 s with none). Finding: Relief's 9 m lane is hard to meet with one finger; not changed (a rule change is the owner's call).
- **Checked:** emulated SwiftShader Chromium with a scripted player; not a person, not hardware. `results.json` `proof9c_hand_flight`.
- **Next:** fresh seat REV-SKY-CIVILIAN-2 cold-rechecks exact 4bd3d7251 (REV-SKY-CIVILIAN stays on c0eba2272; 3CC may not take it). No production.

## SKY COMMAND proof 9b (2026-12-25, game exact SHA c0eba22725b8831fb89f4b0c4de44ab137cc0de7; proof 9 9c6b42134, a33b8d26c and 071021034 stay exact)
- **Asked:** fix the Relief phone overlap; real model and landing performance at both widths; the G1 Sky label "ADD 8 AND 9" over "9 + 2"; a real test of the boost pressed off a crossing (B). Cold review, no deploy.
- **Phone layout (both games):** the card spans the top on a phone, and the counters, hold row and hint go under its real bottom (`lay()`, run on every card or hold change). Flags use the real flag size, try above then below, and never go into the card, hold or Lined up panel. Edge arrows stay above the laptop hold row. The Valley Lined up panel moved to the top right on a laptop. Measured by `perf-probe.js` every 250 ms: **0 overlaps** in every full phone play.
- **Performance (in-page rAF, SwiftShader):** phone 59.9 fps median and 10th percentile in flight and in every landing phase (glide, roll, stop, go). Laptop: Valley 30 median / 20 p10; Relief 60/30 flying, 30/30 landing. His plane model is on screen in 210-270 ms. Model cost: Valley ~65k triangles; Relief 9-19k.
- **Refused landings, real input (`offline.js`):**
  - Off the line: parallel to the runway, slow, pointed right. Laptop 24 m and 16 m out; phone one-finger 28 m and 22 m.
  - Straight across 60 m before the strip, slow.
  - Never landed; "Line up" / "Come round" shown; then he lands. Mutant copies (a 40 m lane; any heading allowed) land him and are caught.
  - Limits: the Valley phone cross was at 26.7 m/s, because one finger cannot turn and hold Slower at once. The first Relief phone off-line run drifted to 9.0 m (inside the 9 m lane) and was rightly landed; rerun 22 m out.
- **Sky Bridges (FIX-SKY-LABEL, separate patch `docs/v2-all/handoffs/fix-sky-label/`):** A1/A5 names; the real B key / rocket tap off a crossing test.
- **Open:** one laptop Valley play (vk) took 357 s (4 minutes between mail 11 and 13; the plane was far from the houses). The rerun took 126 s; cause not found. The race still repaints earned planes. Fresh reviewers: REV-SKY-CIVILIAN (on c0eba2272), REV-FIX-SKY-LABEL.

## SKY COMMAND proof 9 (2026-12-25, exact SHA 9c6b42134bb1ec9e1a7584d8ccebc6286e5615b4; a33b8d26c and 071021034 stay exact for review): the civilian models in play
- **Asked (12-25):** put the five civilian models (private `claude/claim-sky-civilian-planes` 7b89b4462) into Valley and Relief with their real meshes, props and pivots; line the island and airstrip up with terrain and water; fix the slow phone come-round and the Relief flags and words; real screenshots and full plays at both sizes with frame rates; no new art, no publish; flying stays interactive, no lane quiz.
- **Done:** the five GLBs and their two README files copied exactly from 7b89b4462, five catalog rows by hand. `plane-model.js` loads the plane he earned as its own model (Mail, Hawk floats, Storm, Gold twin-boom), one scale, the prop spins on its own hub. Valley: the airstrip model at each post, ground levelled under it, lamps along it, wheels or floats on the grass. Relief: island-sea at scale 1 on the water datum (houses on the 3 m crest), the home island carries the airstrip; reloading is now a real runway landing (glide, touch, roll, stop, load, take off), a Home chip on phones. Come-round fix: the autopilot picks the runway end from where he is, and says "Flying round to line up" while it repositions, not "try again". Relief flags no longer pile up (nearest first, far ones smaller, edge chips try both ways); words plainer ("Fly over a boat or village, then drop.").
- **Checked (emulated SwiftShader Chromium, scripted player; not a person, not hardware):** 19 full plays in `v2/tests/sky1-input/results.json` `proof9_civilian_models`. All 3 stars, 0 page errors. Valley keys 9.4-10/min (24-29 fps), phone 8/min (57-60 fps); Relief keys 8.4-8.5/min (43-47 fps), phone 7.2/min (60 fps). Slow plays with 6 s waits: 2.7-3.0/min, waits never counted, **0 come-rounds on the phone**. Idle 45 s and pause: nothing counted, plane still. Too fast or beside the strip on purpose: "Come round" with the reason, then a landing. Side views of all four planes on the runway and landing phase pictures looked at.
- **Honest costs and gaps:** Relief fell from about 10/min to 7-8.5/min because each reload is a real landing (~19 s). The race (`index.html`) still repaints earned planes (not in scope). `art/pics/cc-keepsakes.webp` fails the catalog size check before this work (not mine). My first batch could not count Valley come-rounds (driver code slipped into a comment in 83d9f4160); fixed in 9c6b42134 and the plays that matter were rerun.
- **Next:** fresh reviewer seat REV-SKY-CIVILIAN on the exact SHA; COORD private preview. No production.

## SKY COMMAND proof 8 (2026-12-25, on top of 071021034, which stays exact for review): VALLEY POST, free flight with real landings and earned kit
- **Asked (12-25):** a separate genuine free-flight mission with convincing landing and terrain and earned equipment, existing approved assets only, no new art requests that duplicate. (The Run 6 Sky 2.0 pause/boost fix was claimed by FIX-SKY-BOOST session_0185JPkz9NQxTgRGsGV4c2vT at 04:58 UTC before I could; not duplicated; my facts and an unproven guess are on MONDAY for that owner.)
- **What he does:** `v2/app/lab/sky1/valley.html` (exact proof SHA a33b8d26c). A ring valley in the mountains: meadow floor, cliff-rock walls, snow on the peaks, a lake where the valley dips, pine woods, far snow peaks, four gravel airstrips with lamps (Home Field, Pine Post, Lake Post, Snow Post). Five sacks, each a times fact; ten flags on houses (boats on the lake), each sack's answer and one real look-alike. He flies either way round, drops over the house (B.judge is the only rule). Hold empty: he LANDS himself at any airstrip: line up with the lamps and slow down (a Lined up / Slow panel shows both); glide, touch, roll, stop, load, take off. Not lined up or too fast: the card says which; he comes round; nothing lost. Tap an airstrip on a phone: the plane flies out onto its centre line; he still has to slow down.
- **Earned kit (hangar save `sky-command`.kit):** a load with one miss or none earns the next piece at the next landing: Cargo net (6 sacks, the library parachute crate hangs under the plane), Landing lamp (the library lantern on the nose; wider lane, faster landing allowed), Spotter glass (drops count 4 farther). Library models on the one approved plane; not new planes.
- **Fair:** nothing timed; hands off the plane follows the valley and never flies into the mountain; idle 45 s = 0 credit, still in the valley; Pause freezes (moved 0 in 3 s).
- **Runs (emulated, scripted player, all on a33b8d26c, `v2/tests/sky1-input/results.json` proof8_valley_post, driver `valley-play.js` with WAIT, WRONG, IDLE, PAUSECHK, BADLAND, BADLINE):** fluent 20 sacks: keys 1366 10.2/min, number pad 1366 10.8/min, touch 390 7.0/min, 4 landings each, all three kit pieces earned; slow thinker 6 s before every choice: keys 1366 3.6/min, touch 390 3.4/min, every wait fair; too fast on purpose: "Too fast to land. Slow down.", came round, landed; off the line on purpose: "Line up with the lamps.", came round, landed; all 3 stars, 0 page errors, 27-29 fps emulated at 1366 (60 at 390).
- **Open:** slow touch had 1 come-round from the autopilot itself before it landed (nothing lost); touch is slower than keys because the autopilot lines up from well out; real terrain and airstrip models need a model builder (art orders row 8 already lists the strip; nothing new ordered).
- **Next:** a fresh reviewer cold-plays exact a33b8d26c (and 071021034, 18f92431d, 8e965ac26 still wait); COORD private preview. Run: `node v2/tests/sky1-input/valley-play.js "<url>/lab/sky1/valley.html?snd=0&n=20&level=2" 390 844 touch 500`.

## SKY COMMAND proof 7 (2026-12-25, on top of 18f92431d, which stays exact for review): ISLAND RELIEF, a different kind of flying (Meir 22:18 ET)
- **What he does:** `v2/app/lab/sky1/relief.html`. Free flight over an open bay: no lanes, no answer gates, no rivals, no clock. Five crates in the hold, each a times fact; ten flags on boats and island villages (each crate's answer and one real look-alike from focus.js through B.row). He chooses which to fly to, finds it (or follows the edge arrows), flies over it and drops; B.judge says right or wrong. Wrong: "6 × 4 = 24. This boat needs 28." and the crate stays ("try again"). Hold empty: fly home (tap Home on touch) through the gate and land to load five more. Tap a flag on touch: the plane turns for it; he still drops.
- **Fair:** nothing timed; nothing drops by itself; a crate over open water comes back and counts nothing; Slow flying in Pause; idle 45 s = 0 credit; Pause freezes.
- **Runs (emulated, scripted player):** fluent 40 crates: keys 1366 10.0/min, number pad 1366 10.1/min, touch 390 9.5/min; slow thinker (6 s before each choice) keys 1366 2.7/min and touch 390 3.0/min, every wait fair; all 3 stars, 0 page errors. Race was 4.4-7.1/min. `v2/tests/sky1-input/results.json` proof7_island_relief; driver `relief-play.js` (WAIT, WRONG).
- **Next:** COORD/fresh reviewer cold-plays the exact SHA; real child steering untested; art gaps rows 7-8 (sea island, airstrip) and 4-6 (planes) need a model builder.

## SKY COMMAND proof 6 (2026-12-25, on top of 8e965ac26, which stays exact for the fresh reviewer): ADOPTED 19:43
- **Gate:** ADOPTED 19:43 row written in `docs/v2-all/GAMES-2-REBUILD.md` (Mail Run, Rescue Run, Canyon Post, exact proof).
- **Done:** opening crane shot with the mission story (he flies from the first second); moves he earns that only turn the plane (roll on 3 in a row, wing wave after a right drop, pull-up on a right wind, nose down on boost); working boats at sea and cliff-top houses (library models); start screen shows the three missions with best stars, paint swatches, the plane he flies; banner moved below the plane (it covered the answers at 1366); phone start card fits.
- **Cold-play by the author (a check, not a review):** all three missions, slow struggler and fast fluent, keyboard/numpad 1366 and touch 390: 7 runs, all 3 stars, 1st, 0 page errors, every slow question held. Facts per minute 2.8-7.1 (low: see results.json proof6_adopted_1943 honest_gaps).
- **Next step:** raise facts per minute without a timer: more choices per part (shorter SPACE, a second row in the sea part), then measure again; a fresh reviewer cold-plays the exact SHA; COORD asked for a private preview; plane models need a model builder (art orders 4-6).

## SKY COMMAND proof 5 (2026-12-25, on top of 73a6e6581, which stays the exact SHA under independent review): a year of play
- **Done:** three missions per level, a new one each flight (Mail Run; Rescue Run: boats drift, follow your boat; Canyon Post: low clouds over the canyons, stay low), each its own route. Four earned planes (Red Mail Plane; Blue Sea Hawk for every boat right the first time; Silver Storm Wing for 1st in the storm race; Gold Commander for the Level 4 check), picked on the start screen, locked ones say how to earn them; each changes handling. Earned planes repaint only the red parts of the approved `game-plane-2.glb` at load (no new file). No forced dive at sea after a pick. Storm sway and drifting boats stay within reach. End screen names a new plane on its own line. Test hooks: `?mission=0..2`, `?plane=id` (only if earned), `__sky.veh()`, `__sky.mis()`.
- **Runs (emulated Chromium only, `v2/tests/sky1-input/results.json` proof5_year_long):** slow reader waiting 6 s at every question, keys 1366 L2 Rescue and touch 390 L3 Canyon Post: 55 of 55 questions held (time stopped, question stayed, no place lost), 3 stars, 0 page errors. Fast fluent with boost after every answer, numpad 1366 L4 and touch 390 L1 Rescue: 28/28, 1st, every boost fired, Faster/Slower and numpad +/- change speed, 0 page errors, 0 splashes.
- **Merged G-HOVER-FLIGHT-3's patch 5 (`ef5462147`, quiet since 22:22 UTC) into this line, so there is one Sky Command, and fixed REV-SKY-COMMAND-P5's two MUSTs:** (1) the white sheet on the water ahead: it was the next part's flat land seen through near-white haze; at sea the haze is now the painted far hills' blue-grey (`LOOKS.coast` fog 0x9fb9cc, 90-430), so far land reads as hills, not ice (390 and 1366 strips checked). (2) the grey slab where the gorge floor starts: the height blend jumped from 60 to 240 units on one line at the lane edge (a straight step); it now eases across, the shore line wavers in coves and points (`wob`), and humps of rock rise on the way out of the water (`flight-look.js` land()).
- **Art gaps:** own models for the three earned planes, `docs/art-orders/G-HOVER-SKY.md` rows 4-6 (to build by the art seat; not sent).
- **Next:** a fresh reviewer cold-plays proof 5; then the start-hangar backdrop (order 3) when it arrives. Driver: `WAIT=6000 node v2/tests/sky1-input/play.js "<url>?level=2&mission=1&voice=0" 1366 768 keys 1100` (BOOST=1 THR=1 for the fast run).

## SKY COMMAND patch 4 (2026-12-24, on top of reviewed d274c28dc): scene and words
- Asked (13:53 ET): the far storm blocks, the blurry end picture (approved assets only), a landing instruction that stays, a short clear flow.
- Done: where the coast meets the next land its walls rise over 240 units, not 50 (no block in the sea); the end shot stands in front of the plane on
  the village road looking back down the valley to the dusk sky (the road runs on under where he stops); while he thinks the card keeps the part's
  instruction ("Take your time. Land through the gate with the answer."); the end screen hides the flight buttons, tiles and readouts (one gold next
  step); reward names without a stray full stop. No new art or sound; no test changed except added drivers.
- Evidence (emulated): results.json patch4_scene_words; shotfix.js (sea ahead, landing card, landed, end) at 1366 and 390; full L1 keys 1366 and L2
  touch 390 with misses; pause and idle exact.

## SKY COMMAND proof 3 (2026-12-24, lab/sky1): landing decision, clean sea boulders, softer wind
- Asked (11:00 ET): a meaningful landing decision, clean boulder collision, polished wind, independent proof; no new art or audio.
- Built: THE LANDING: three gateways (the summit gateway model, already approved) on the dusk valley floor before the village road; he lands
  through the gate with the answer (keys, tiles, steering). A miss: fog closes that gate, he is lifted over, the rows picture shows, and the same
  fact (with a new wrong number and the answer moved) comes back at a second gate row that opens only after a miss. No eagles after the summit.
  Sea boulders keep their near edge outside his lane. Wind columns: 14 smaller puffs, soft at both ends, fading near the camera. `?part=4` = landing.
- Measured (results.json proof3_*): landing miss then right (keys 1366), landing right (touch 390), full L3 keys 1366 and L4 touch 390 with misses,
  pause and idle exact, no page errors. Open: the wind still reads loosely as columns; no person, Chromebook or sound check.
- Independent check of 6b88175c5 (subagent, did not build it): landing real and fair; MUST plane above the gates; fixed next commit (flies into the
  opening), with sea edges kept off rocks and cliff, passed eagles hidden on the phone, tighter wind columns. Full L1 numpad 1366 and L3 touch 390 pass.

## SKY COMMAND proof 2 (2026-12-24, lab/sky1): speed, routes, equipment, hawks, throttle, Boost tested
- Asked: optimize the 15-20 fps desktop render without flattening it; canyon walls and answers visible; real-looking eagles; distinct routes and
  skill-linked difficulty and earned equipment per level; test real Boost (next choice right after), Faster/Slower, touch and number pad, and a slow
  thinker finishing with no time cap or penalty; approved art only, exact orders where missing.
- Done: weak-GPU path (no MSAA, cheaper materials, auto 0.6 render scale only if under 29 fps): 1366 single browser 19 -> 32-33 fps median (p10 25-29).
  Canyons: 5 rock towers, 4 openings, his own line closed by fog. Eagles: Dot's painted hawk (Midbar Dash order 7), 6 flap frames, glide, drawn nearer.
  Routes per level (ROUTES): L1 pass/coast/storm, L2 coast/red canyon/storm, L3 red canyon/evening bay/storm, L4 bay/snow pass/storm. HARD per level:
  faster boats, swaying wind columns, eagles farther ahead, gusts. Pace grows with his first-try streak. Faster/Slower (E/Q, numpad +/-, held buttons),
  Slow flying (Pause or L). Earned equipment shown on the start: boost tank 4, Supply Ace chute, Storm wings, Pass Pilot rudder, gold trail.
  Found and fixed in testing: a tapped right boat could still get a splashed crate at high speed; now the crate lands on the boat he chose.
- Measured (`v2/tests/sky1-input/results.json` proof2, emulated only): keys L1 25/26 with misses, Boost 24 times; touch 390 L2 28/28, 353 s; numpad L4
  28/28, 373 s; Boost after every answer and the next choice opened each time; Faster 1 -> 1.35 (v 30 -> 54), Slower 0.5; slow thinker L3 (slow mode,
  8 s at every choice, 2 misses) finished in 774 s, 3 stars, 1st place. No page errors.
- Art: three orders written, not sent (`docs/art-orders/G-HOVER-SKY.md`: cliff face, storm granite, start hangar). COORD or the HoS sends them.
- Independent cold play (a fresh subagent that did not build it, on d8e3acfce): feel 3, math 4, fairness 5, words 3, visibility 2. Its 3 MUSTs and
  most SHOULDs fixed in the next commit: rows picture for every fact to 10 x 10; eagles climb above the answers while a choice is open; near a choice
  the camera rises and centres so all 3 answers show (phone fully); the blank-sky start (a negative first time step) fixed; "You chose X." shows at
  once; one plain wrong line; lighter fog and the right canyon sparkles; wind columns bright and rising while he thinks; phone card below the readouts;
  big tank needs 2 stars. Regression: keys L1 1366 with 3 misses 393 s, touch L4 390 369 s, Boost and Faster/Slower, pause and idle exact, no errors.
- Still open from the cold play (SHOULD/NICE): boat labels can float away from their boats at a distance; the summit camera passes a wall; the village
  is one far box; the race is easy (1st even with misses); a wrong check answer is not explained; mostly low flying in valleys.
- Second independent re-check (9b271cd20): 1, 4, 5 fixed; the rest partly; one new MUST (phone: his plane off the screen at the edge). Fixed after it:
  phone camera keeps his plane on screen; behind canyon towers the camera follows straight behind him; a wrong canyon lifts him over the fog; numbers
  hide as he passes; the fact again swaps the number he chose for a near fact and moves the right answer; the storm race is earned (all storm first
  tries wrong: 4th, no Storm Racer; all right: 1st); shorter start and end words; village houses seated. Results: results.json proof2_recheck_fixes.
- Still open (SHOULD/NICE): wind puffs blocky up close; the landing has nothing to do; plane can pass a sea boulder; rows dots small on a phone.
- Not done: a person; a real Chromebook; sound heard by a person.

## SKY COMMAND proof 1 (2026-12-24, lab/sky1): the racing / flying flagship (MONDAY top row 1, GAMES-2-REBUILD.md 30284e87 adventure #1)
- Asked (Meir via COORD): a full immersive flight, not another ring reskin: one continuous 5-minute mission in 3 stages that truly differ, terrain, route goals
  and vehicle movement that change, boosts and unlocks earned by the skill, an exciting camera, natural flying, approved art only, keep the race12 input
  and teaching fixes, teach and prove each mode, independent cold play before "complete". Before: race11 `6018ba865` (and race12 `85a6f3dea`).
- Built (new page, nothing shared changed): `v2/app/lab/sky1/index.html` + `flight-look.js` (race12's land, three small options). One flight in
  Dot's red mail plane (3D model, spinning propeller, banks into turns, noses up to climb), chase camera that swings with the turn and widens with speed:
  1. THE MOUNTAIN PASS: rock towers split the pass into canyons; he flies into the canyon with the answer (fog closes a wrong one).
  2. THE SEA RUN: three boats sail below with crate numbers; he drops parachute crates on the boat with the answer (they fall for real; Space or Drop,
     or tap the number and the plane lines up and drops). A crate that misses every boat splashes; the boats come round again.
  3. THE STORM RACE: three eagles race him to the summit; three columns of rising cloud; the right one lifts him over the ridge and past an eagle, the
     wrong one lets him sink and an eagle passes. Boosts (one per first-try right, tank 3, then 4) pass eagles too. Then he glides down at dusk and lands
     on the village road by the shul.
- Kept: CARTBANK (B.judge only), race12's why line + rows picture, the fact back AT ONCE (counted once), twice-missed panel to the lesson, the level's
  own short check (3 of 4; mastery 5 of 6) opening the next level, exact Pause, keys/number pad/tiles/steering.
- Thinking time, no idle credit: near a choice he has not picked, time slows, then stops (he can still steer); no choice ever stands on his line
  (4 openings, his own is closed by fog), so a still boy answers nothing; the eagles move only with answers and boosts; "Watch me" never moves him on.
- Teach each mode: the first choice of each part is "Watch me" (the answer, its rows, the plane does it), then "Your turn".
- Earned: stars, badges (Pass Pilot, Supply Ace, Storm Racer), a bigger boost tank, a gold boost trail; levels open by the check (`sky-command` on the device).
- Measured: `v2/tests/sky1-input/results.json` (emulated Chromium only). Driver `play.js`, pause/idle `pause.js`. `?level=1..4`, `?part=2|3` for tests.
- Not done: independent cold play (required before "done"); a person; a real Chromebook (emulated 1366 runs 15-20 fps with two browsers at once);
  sound heard by a person. Camera framing in the pass still shows much canyon wall; eagles are small in the dark storm.
- Next: after the cold play, its fixes; then a second mission per level (new land order and new set pieces from the same parts), so a level is not one route.

## PROOF 12 (2026-12-24, lab/race12): REV-G-HOVER fixes
- Asked: hover-race10-rev1.json MUSTs 1-3 (comebacks not a second first-try error; the check covers the level's own facts; no 0-of-0 race) and fixes 4-9; keep race11's changes; independent reviewer required.
- Done: race12 = race11 + all of them (header comment lists each). Also found and fixed: Go on after a check kept the ?lv= link, so Level 2 asked Level 1 facts; a question the race ended on counted against a slow thinker's stars.
- Measured: `v2/tests/hover12-input/results.json` (whole path keys 1366 and touch 390 to Times Master, misses, pause, number pad, slow thinker, failed check, skip practice, ignored steering lesson, idle). Driver `v2/tests/hover12-input/play12.js`. Emulated only.
- Next: independent re-review of race12 (not me, not REV-G-HOVER's own fixes rule: any seat that did not build Hover); then a person play and a Chromebook.

## PROOF 11 (2026-12-24, lab/race11): the race10 hosted-play fixes
- Asked (Dot relay 11 PM ET, COORD 03:55 UTC): (1) a wrong 10 × 0 read "10 rows of 0. That is 1 too many": show empty rows and name what he chose; (2) the near ring filled the screen while far labels were tiny: answers readable at every distance, the rider never covers an answer.
- Done: race11 = race10 + (1) the wrong line is "You chose X. a rows of b is P." with a small rows picture (empty dashed rows for times 0, crystals for up to 5 rows of 10); (2) `race-loop.js` opt-in `portals.minPx` (a far answer grows to 40 px, 30 on a phone, capped at the gap to the next lane so answers never overlap) and `portals.nearRing` [2, 7, 0.25] (the ring he is about to fly through thins to see-through). Labels stay on top of the rider (labelsOnTop). race10 and every other page unchanged.
- Checked: `v2/tests/hover11-input/results.json` (1366 keys L1 and L4 with wrong answers, 390 touch L1 12/12 and check 4/4, no page errors). Emulated only.
- Next: the REV-G-HOVER reviewer's findings on race10 (still running) go into race11/race12; a person play; a real Chromebook.

## PROOF 10: level 4 (every fact), the short check, the level path (2026-12-24, session_015qUdtmpGrUMuMvnC96qe7r)
`/lab/race10/` (race9 kept as reviewed; no race-loop change). Everything from race9 kept (child-fired turbo, Space gas, B brake, Pause exact, road and sky routes, big rings and question).
- **Level 4 Mountain Rescue** (T4 `MATH.OPS.L04.01`, g3-math/times4, every fact to 10 × 10, mixed): all four lands (forest road, sea, red canyon, storm pass, evening village); every other gate a missing factor; every 3rd gate a **rescue call** (orange rings, "Rescue call!" on the card): a 7, 8 or 9 fact, or a fact he missed earlier. Right the first time: "Rescue! The climber is safe." Missed: "This call comes back." Fastest rivals (1.04-1.24). Missions: 4 rescues, 4 missing numbers, all first try, top 2.
- **The short check** (independent): after a race with 3 of every 4 right the first time, the end card offers "Take the check to open Level N" (Level 4: "the mastery check"). 4 fresh facts of the level (not the race's last 4), 3 answers, tap or keys 1 2 3; no rings, no clock, no help, no reward during it; the result at the end. 3 of 4 opens the next level (Level 4: the Times Master medal). Not yet: "Learn these: 7 × 8 = 56 ..." and "Play Level N again, then try the check." Every check is kept in the hangar (`HG.checks`).
- **The level path**: a start screen before every race (nothing moves until Start or Enter): the 4 levels with stars or "Locked", the level's skill in plain words ("Times 7, 8 and 9"), its goal, and how the next level opens. Stars come only from first-try accuracy (8+ questions: 3 = all, 2 = 3 of 4, 1 = half), never from speed or place; the same path is on the end card.
- **Thinking time is never punished**: braking to 7 m/s all race and answering every ring about 22 s after it shows still gives 3 stars and the check (L1 13/13, L3 12/12, both 4th place). Place is only the race. Idle: no stars, no check, no rescues, 0 right.

**Measured (emulation; `v2/tests/hover10-input/results.json`, driver `play10.js`, which presses Start and answers the check with pauses):**

| Run | Result |
|---|---|
| New player 1366, 6 min 4 s | L1 12/12 → check 4/4 → L2 13/13 → check 4/4 → L3 12/12 → check 4/4 → L4 11/11 (3 rescues) → mastery check 4/4: Times Master; no errors |
| L4 keys 1366 / numpad 1366 / touch 390 | 9/9 2nd / 11/11 1st / 11/11 2nd; mastery check 4/4 each |
| L4 two wrong 1366 | 9/11, 4th, 1 star, no check offered |
| L4 pause 4 s + skip | 532.35 = 532.35 m, clock 19.08 = 19.08, same card, overlay on; skip counted |
| L4 idle 390 (Start, then nothing) | 0 right, 4th, 0 stars, no check, 0 rescues |
| L1 check with 2 wrong (twice) | "Not yet." with the facts to learn; Level 2 stays locked |
| Slow thinker L1 1366 / L3 390 | 13/13 / 12/12, answer window 22.5 s, 4th place, 3 stars, check passed |
| L2 touch 390 | 13/13, 2nd (this run was before the end-card fix: the check button was below the phone screen; fixed, L4 touch rerun after it opened the check) |

Emulated fps 12-18 at 1366, 30-41 at 390 (not a Chromebook). **Pending, not claimed:** an independent person plays all four levels and the check; a real Chromebook (fps, sound, touch); real motor recordings.

## PROOF 9: three levels that change the play (2026-12-24, session_015qUdtmpGrUMuMvnC96qe7r)
Meir 6:40-6:41 PM (GAMES-2-REBUILD.md 8dcfb5cca, last section): "the level is not merely a different question bank". `/lab/race9/` (race8 unchanged; no race-loop change). All of race8 kept: banked turbo he fires (T / Enter / numpad + / button), Space gas, B brake, Pause exact, rank by racing, big rings and question.

**Skill map (data: `LEVELS` at the top of race9's script; one row per level):**

| Level | Skill (half.js / bank) | Route and scenery | The skill tool (changes the play) | Challenge | Abilities, reward |
|---|---|---|---|---|---|
| 1 Village Delivery (new learner) | T1 `MATH.OPS.L04.04` g3-math/times1 (×0 1 2 5 10) | road only: forest road, farm lane (trail), village (cobbles) | the question shows a rows of b crystals (Dot's Sky Bridges crystal, up to 5 rows); each right answer loads that many crystals: "You brought 171 crystals to the village!" | calm rivals (pace 0.86-1.05), no height to manage | turbo; missions: 5 in a row, bring 150 crystals, top 2, all first try |
| 2 Sea Cliff Run (growing) | T2 `MATH.OPS.L04.05` times2 (×3 4 6) | race8's course: road, take-off over the sea and sea rocks, pass with 2 ridges, village | a fact crystal floats up high before each gate: he CHOOSES to climb into it for the fact he knows ("2 × 8 = 16. Double it." / "5 × 6 = 30. One more 6."), or skips it and gets a bonus turbo; a miss shows the same known fact | side winds (safe, never in a ring's last 45 m), rivals push | turbo, Gust; missions: 4 right without help, double turbo, gust, beat Sam, top 2 |
| 3 Storm Canyon (fluent) | T3 `MATH.OPS.L04.06` times3 (×7 8 9; T4 via ?lv=T4) | red canyon (game-tex-canyon, canyon sky), storm pass in snow with 2 ridges (storm sky), village at evening | every other gate hides a factor: "7 × ? = 56" (rings show factors; the bank's judge decides: 7 × his number must be the answer); rings high, low and between | fast rivals (1.0-1.22): gas alone is not enough, turbos needed; storm winds | turbo, Gust, Shield (4 in a row; blocks the next wind); fireworks at the finish; missions: shield, 4 missing numbers, top 2, all first try |

A level opens when he gets 3 of every 4 right the first time (8+ questions) in the level before; the end screen has the level picker (`?level=N` opens any level for a test). Missions are per level. Next: T4 (every fact) as level 4 from the same data (a "rescue" mission with mixed facts), and the transfer check (a short no-ring quiz of 4 facts before a level opens).

**Measured (emulation, real key/numpad/touch events; `v2/tests/hover9-input/results.json`, driver `play9.js`):**

| Run | Result |
|---|---|
| L1 keys 1366 / touch 390 (tutorial) | 12/12 1st / 11/11 1st; cargo 228 / 235; level 2 opens |
| L2 keys 1366, no help / takes every crystal | 13/13 1st, 11 right with no help / 13/13, 12 helps taken, 0 bonus (help only when he climbs to it) |
| L2 keys 390 | 13/13 1st |
| L3 keys 1366 / numpad 1366 / touch 390 | 12/12 1st, 6 missing numbers / 11/11 1st / 11/11 2nd; winds 2-3, shields blocked 2 |
| Two wrong: L1 1366 / L3 390 | 11/13, 2nd / 10/12, 4th (fast rivals) |
| Idle (no tutorial, no practice): L1 1366 / L3 390 | 0 right, 4th / 0 right, 4th (14 / 13 nones) |
| Pause 4 s mid-question, L3 1366 | s 531.66 → 531.66, clock 19.40 → 19.40, same card, overlay on, moved 28.8 m after Go on; Skip counted |
| Sustained 1366 | 5 min 18 s, 4 races: L1 12/12 → L2 opens → L2 13/13 → L3 opens → L3 12/12, 12/12; Falcon, Helicopter, Skybolt earned; no errors |

Answer window 3.6-4.1 s min, 3.9-4.9 s median. Emulated fps 12-14 at 1366, 31-39 at 390 (not a Chromebook). **Pending, not claimed:** a person playing the three levels (the board's rule: "A person plays the 3 before it counts"), a real Chromebook (fps, sound, touch), real motor recordings (no network change requested), new art (none made; HOVER-ART-6 still queued).

## PROOF 8 (lab/race8), session_015qUdtmpGrUMuMvnC96qe7r, 2026-12-23 evening: Meir's race7 play (2:46-2:53 PM ET) + Dot QA, the acceptance list in the MONDAY row

**21:55 tester findings, checked on race8 (emulation):** a wrong practice ring now repeats the practice ("That was X. Fly into 5. Try again."; driver mode `pracwrong`: practice shown twice, practiceMiss 1); the "why" line says "rows of" (2 rows of 1); rivals fly in a band 4.8-6.6 m, above the cruising rings; idle rank is 4th (last), 0 right. wrong2 rerun after these: 11 right, 3rd, no errors.
**Asked:** no automatic turbo (bank it, fire it, double, never eats answer time); Space hold = gas, separate brake, turbo key, numpad, no clashes; rider not covering labels; place from fair racing; rings big at cruising height; per-craft sound with pitch, brake/bump/landing/boost/success, mute; Pause exact resume, Skip = unattempted; earned capped abilities (gust etc.); missions and upgrades.
**Built** (`v2/app/lab/race8/`, race-loop opt-ins only; race4-7 and the Downhill Run unchanged):
- **Banked turbo:** a first-try right answer banks one (meter top left, 2 tanks; a 3rd tank is a mission upgrade, never in `?arena=1`). He fires it: **T**, Enter or number pad +, or the **Turbo** button; firing again while it burns = DOUBLE turbo. It burns only while the next ring is over 70 m away (measured: never closer than 69 m), so it cannot eat his reading time. A right answer no longer changes his speed.
- **Pedals:** **Space held** = gas (number pad 0), let go = cruise 20; **B** = brake to 7 (number pad .); on screen **Gas** and **Brake** (hold). Arrows/WASD/number pad 4 6 8 2 steer and climb; 1 2 3 or a tile tap picks a ring; **P** or Esc pauses; **G** gust. Tutorial: steer, gas, brake.
- **Rings at his cruising height**, all three; no up/down held = he eases back to that height (no forced dive). Rider smaller (1.42 x 1.9, was 1.9 x 2.53), one forward picture per craft banked by a smooth tilt (no picture swapping), camera higher (up 3.5, aim 2.6): rings show above him. A passed ring goes at once.
- **Fair place:** rivals 22.6 / 25 / 27.8 m/s; idle (20) = 4th; all right with gas and no turbo = 2nd; all right with turbos = 1st; two wrong = 3rd (measured below). A rival right behind sometimes pushes hard (suspense).
- **Pause** (button, P, Esc): race clock, rivals, sound and voice stop; **Go on** resumes exactly; **Skip this question** leaves it unattempted and brings it back 2 questions later.
- **Wind gust** (3 right in a row, one at a time, G or button): the rival just ahead slows for a moment; it never touches an answer.
- **Mission each race** (5 in a row, double turbo, use a gust, top 2, all first try, pass Sam before the cliffs); 2 missions = 3rd turbo tank, 4 = longer gust (solo only).
- **Sound** (library recordings): a motor and air rush whose pitch and loudness follow his speed, louder in a turbo; brake, bump (near miss), landing (village), turbo, right, soft miss, ready, mission fanfare; all drop low while the voice speaks; stop in Pause; volume button loud / soft / off (kept). **Per-craft real motors (rotor, drone, car) are NOT in the library:** pixabay.com is refused by this session's network (a network change to allow it was offered at 23:40 UTC and declined, so this stays open); every craft uses the small engine until then.
- Rolling hills on the forest and village roads.

**Measured** (local build, Playwright + SwiftShader EMULATION, real key / touch events; driver `v2/tests/hover8-input/play8.js`, results `results.json`):
| Run | Result |
|---|---|
| Arrows + Space + T, 1366 | 12 of 12 right, 1st, 11 turbos fired by hand, answer window min 3.7 s / median 3.9 s at full gas, mission done |
| Number pad (4 6 8 2, 0, +), 1366 | 12 of 12, 1st |
| Two deliberate wrong rings, 1366 | 10 of 12 first try, 3rd, why line each, window median 5.0 s |
| Touch 390 (side hold, Gas/Brake/Turbo buttons, tile taps) | 11 of 11, 2nd, 10 turbos |
| Keys at 390 | 13 of 13, 1st |
| Pause mid-question 4 s, 1366 and 390 | position and race clock unchanged, same question, overlay on, moves on after Go on; Skip: 1 skipped, comes back |
| Gas held, never turbo, all right | 2nd (turbo decides 1st) |
| Idle (tutorial on) 1366 / 390 | 4th, 0 answers (the tutorial waits) |
| Idle, `?tut=0&practice=0` | 4th, 0 right, 14 gates refused, the same question kept |
| Turbo near a ring | never burned closer than 69 m (limit 70) |
| Emulated fps | 13 at 1366, 32-38 at 390 (SwiftShader, not a GPU) |
Sustained 3-race session: see results.json (`sustain-1366`).

**NOT done / honest status:** no Chromebook (fps, sound, touch) and no person play yet; sounds heard only as counts in emulation (no listening test); real motor recordings missing; rivals and sea rocks are still the old art; the high scenic flight (item 6) is not built (Chromebook cost first). HOVER-ART-6 is queued at the art desk (image tool limited until Dec 26).
**Next step:** a person plays `/lab/race8/` on the board link at 1366 and on a phone for 5 minutes, then a Chromebook; if pixabay.com is allowed, add real rotor / drone / car / brake recordings (catalog rows, licence) and map them per craft (`CRAFTS[*].sound`).

## PROOF 7 (lab/race7), session_015qUdtmpGrUMuMvnC96qe7r, took the seat over 2026-12-23 17:45 UTC (two-hour rule)
Work branch `claude/vigilant-newton-uzx0a5` (commits 9c268ce47, e1016e69d, bb9586ae7), also copied into `claude/v2-all` for the board look link `/lab/race7/`. race5 and race6 are unchanged.
**Asked (Meir 10:12 ET + COORD QA 17:50 UTC, their words in the MONDAY row):** keep the road race and free flight, a road that turns into other ground; distinct craft incl. a civilian rescue helicopter, equal speed; big rings with the hit matching the drawing, labels never hidden; easier climb/descent, gentle help that never chooses; more pick-up and an earlier, stronger turbo; no credit without a chosen answer; a controls and practice run; answer tiles for keys and touch; a control line on screen; reward accuracy.

**Built (all library art, nothing new made):**
- **No passive answers.** race-loop `o.ringHit` + `o.deliberate` + `o.onNone`: he answers only by flying INTO a ring's opening (middle to middle, radius 2.6) after he moved while that question was up. Passing beside the rings or never touching a key answers nothing; the same question stays and comes back at the next gate (nothing scored, the controls line shows after two). Rings never open on his line (the page moves all three aside), so a still boy is never inside one.
- **Choosing by tile:** tap an answer tile (phone), or press 1, 2 or 3: the craft flies to that ring by itself (`api.aim`); any arrow or finger on the game takes over. It is his choice, so it counts.
- **Road, sky, road:** the forest ROAD (Dot's track + kerbs, gentle banked bends, a low ceiling: he can hop, not fly off) → at the cliffs "Take off! The road ends. Fly!" over the sea and the pass → he glides down onto the cobbled village road to the shul (`flight-look.js` roads, `L.hiAt`).
- **Painted trees:** Dot's `game-sky-pines` (forest/village) and `mx-pines` (pass) as flat painted trees in one mesh each, in place of the low-poly cone models (`?trees=models` for the old ones; same emulated fps).
- **Rings:** radius 2.6 (was 1.5), at least 6.4 apart, 7.2 apart side by side on the road; the answer big inside each (labelScale 1.3); a passed ring leaves before the camera reaches it (`o.ringGone`).
- **Feel:** climb/dive rate 6.5 (was 5.5); gentle help (`o.assist`) only into the ring he has been lined up with for 0.4 s, never while he steers (`?assist=0` off); pick-up `o.accel` 3.2 (was 1.6), cruise 20 (was 17), turbo when chosen 0.8 s before the ring (was 1.2): +22 for 2 s (was +16 for 1.6 s), with gold and blue sparks; the judge, the why line, the come-back-3-later and the slower cruise after misses are unchanged.
- **Tutorial + practice:** steer, up, down on the road (each step ends when he does it; skipped after his first race; `?tut=0`), then a practice ring "fly into 5" (no score; `?practice=0`).
- **Craft (same speed):** Rescue Racer, Red Racer, Falcon (every gate right first try), Skybolt (3 races), **Rescue Helicopter** (`game-rescue-heli-back`, earned by 10 right in a row: accuracy). A new craft flies in big with sparks and a fanfare.
- Suspense line near the finish ("Eli is right behind you!"); toasts at take-off and landing.

**Measured (local build, Playwright + SwiftShader EMULATION, real key/touch events; `v2/tests/hover7-input/`, results.json):**
| Test | race6 (before) | race7 (after) |
|---|---|---|
| No input, 1366 | **3 right** in 100 s | 0 right, 0 answers, 21 gates kept the same question (12 of them "still": he drifted into a ring with no key, refused) |
| No input, 390 | **6 right** in 150 s | 0 right, 21 gates, same question |
| Arrows, every answer right, 1366 | 18 of 19 right, 10.6 answers a minute | 16-18 of 16-18 right, 13.8-16.7 a minute |
| Two deliberate wrong rings, 1366 / 390 | - | each wrong ring = W with the why line (screens viewed); 12.3 / 12.9 a minute |
| Number pad 4 6 8 2, 1366 | - | 17 of 17 (with help); 17 of 17 + one ring missed (question kept) with `?assist=0` |
| Held finger, 390 | - | 18 of 18, 18 a minute |
| Keys 1 2 3 / tile taps | - | 15 of 15 (1366) / 16 of 16 (390) |
| Emulated fps (SwiftShader, not a GPU) | 15-19 at 1366, 40-43 at 390 | 13-16 at 1366, 35-38 at 390 (painted trees vs models: 16 vs 15) |
Other checks: focus-run.js 3 ok, gfx-kit.js 3 ok (race-loop changes are opt-in). 0 page errors in every run.

**NOT done / pending (say so, never claim):** a real Chromebook (frame rate, sound, touch) has not been tested; no person has looked at race7 (only Claude's emulated plays); bots are not boys: the decision time a real boy needs is not measured. Rival craft are still Dot's single rear pictures (no bank poses); sea rocks are the library's low-poly rock model; the forest road texture is Dot's dirt race track. Art order `docs/art-orders/HOVER-ART-6.md` (helicopter bank poses, a leafy tree sheet, a mountain-road texture) is WRITTEN, NOT SENT: this session may not send outside messages.
**Next step:** a person plays `/lab/race7/` on the board link at 1366 and on a phone, then a Chromebook; Meir's look decides whether race7 replaces race6 as the Hover Run. Shared kit (QA 17:50): race4/race5 and the Downhill Run (`games/focus-cart/run.js`) still score the lane he is in when he passes a gate; their owners can turn on `o.ringHit` + `o.deliberate` + `o.onNone` (race-loop) the same way.

| Field | Value |
|---|---|
| Seat (MONDAY.md) / session | G-HOVER-FLIGHT / session_011zsETJC3tuAekwkzAKgd6V (claimed 2026-12-23 06:14 UTC) |
| Work branch | `claude/peaceful-goodall-00zdaj`, also pushed into `claude/v2-all` (board look link) |
| HoS ask, his words | Meir 2026-12-22 9:46 PM P2: "free flight over forests, ocean cliffs and mountain passes (up/down and side steering), clear answer rings (some fiery), safe near misses, depth, humor, suspense; Dot's art; keep the downhill flight and the math." 11:32 PM fix 3: varied landscape and meaningful features, keep race5's controls and academic loop. |
| Files I own | `v2/app/lab/race6/index.html`, `v2/app/lab/race6/flight-look.js`, `docs/art-orders/HOVER-ART-5.md`, this file |
| Shared file changed (opt-in only) | `v2/app/stage/race-loop.js`: `o.flight`, `o.heights`, `o.portals.fiery`, `o.onNear`. With none of them set, race5 and the Downhill Run run exactly as before (every new line is behind `FL` or the new options). |
| Look link | https://tashbar-learning-v2--board-att1d7su.web.app/lab/race6/ (board channel, rebuilt from claude/v2-all every 30 min) |

## What it is (proof 6)
- **He flies:** ← → steer, ↑ climb, ↓ dive. Phone: hold a side to steer, the top of the screen climbs, the bottom dives (a held finger can slide).
- **Real flight:** a dive trades height for speed, a climb costs speed (`o.flight.trade`); the early-answer turbo stays. A bend still pushes him (gentler bends than race5).
- **Rings at sides AND heights:** each gate stands its three rings in a new side spread and a new height shape (one high, one low, one between, order changing), always 1.8 over the land. The answer bar at the bottom keeps left / middle / right and shows ▲ or ▼ when a ring is above or below him.
- **One route, three lands + the finish:** pine FOREST (skim the treetops), OCEAN CLIFFS (open sea, Dot's far headlands, a cliff wall, sea rocks in his path, spray when he flies low), MOUNTAIN PASS (walls close in, snowy pines, two ridges to climb over, "Ridge ahead: climb!", an eagle crossing), the VILLAGE (houses, the finish gateway, the shul beyond).
- **Safe near misses:** treetops, sea rocks and ridges are a floor: he is lifted on a cushion of air with a short sound and a varied line ("Close one!", "Treetop shave!", at most one line every 5 s). Never a crash, never a lost answer, no penalty.
- **Fiery rings:** after two early right answers in a row the next rings burn orange (turbo rings).
- **Medals (earned by how he flies, never bought, saved with the hangar):** Wave Skimmer (4 s low over the sea), Treetop Ace (10 close calls), Ridge Climber (both ridges without a bump), Sharp Eye (5 turbos in a row). The end screen shows all four (earned, New!, or how to earn); close calls counted. Varied praise lines for a right answer and a turbo.
- **Pilots look forward:** Dot's HOVER-ART-4 rear views placed in race6 (rescue-back-r3, falcon-back-r3, skybolt-back-r2); race5 is COORD's.
- **Kept from race5:** CARTBANK facts and look-alikes, CARTBANK.judge as the only rule, a miss comes back 3 questions later with the why line, the card with the voice once + speaker button, the fluent lane (now: two early right answers; gap 110 m), the hangar (same 'hover-hangar' save), Race again.

## Measured (robot `r6bot.js` on the built site, software graphics in a container, NOT a Chromebook)
- Fluent (early right answers): 20 of 20, 104 s, about 11.5 facts a minute, at 1366 and 390. Steady (late answers): 16 of 16, 125 s, about 7.7 a minute. No page errors at either size.
- Phone end screen: Race again at 734-792 of 844 px (no scroll). race5 replayed after the race-loop change: 7 of 7 gates, no errors (unchanged).
- Near misses per race: 13 to 23 for the robot (it flies 2.5 over the land and does not look ahead at treetops).

## Next (exact)
1. Done: HOVER-ART-4 placed in race6.
2. HOVER-ART-5 (coast sky, sea-cliff texture, sea stack): send to Dot; place when READY.
3. A person look at 1366 and 390 on the look link; a real Chromebook frame-rate run (meter bottom right).
4. Medals for newly mastered facts; the server save of the hangar (with Meir).

## Sky Command patch 5: REV-SKY-COMMAND-P4 scenery MUSTs (G-HOVER-FLIGHT-3, session_016N866sAKHMoPj2b7GB3g36, 2026-12-24; owner quiet since 19:06 UTC)
On 73a6e6581, only `v2/app/lab/sky1/flight-look.js` and `v2/app/lab/sky1/index.html`; library art only (no new pictures), no game rule changed.
1. **Sea Run cliff (was a flat tan straw slab):** the cliff face wiggles outward only (his lane still ends at 17), with buttresses, coves,
   ledges and a rolling top; the sea-cliff texture at 20 units a band (was 9: thatch); a vertex tint (`o.tint`, `cliffTint`): grass on the
   flat tops, dark wet rock at the waterline, band shading. The gorge floor meets the water in 60 units (was 240: a rock floor with a
   puddle of sea); the walls still lower slowly (`coastBlend`).
2. **Sea Run seam (a white line at the horizon):** the sea plane's own fog colour (`o.seaFog`, shader patch on the sea material only):
   far water fades to the painted sea's blue (0x47b2e2 renders like the painting after tone mapping); cliffs keep the white haze.
3. **Storm Race (was the grey pass with a storm sky):** granite tinted dark and wet (`tint.storm`), darker closer fog (0x5e6878, 38-220),
   less sun; rain streaks round the plane (`o.storm`; softer and slower in Calm); a murk of soft grey drifting along the canyon walls,
   above his flying height, never across an answer; lightning every 3.5-8 s that lights the rock (an ambient flash, light only; none in
   Calm, none while paused) with the library thunder (`sfx-thunder-1`, `onLightning`).
Seen at 1366x768 and 390x844 (`?part=2`, `?part=3`, `?part=4`, a lightning frame): 0 page errors. Full flights (`v2/tests/sky1-input/play.js` on a local build): 1366 keys with misses at 2 and 4: 23 of 25 first try, 3 stars, 1st, 256 s; 390 touch: 27 of 27, 3 stars, 1st, 245 s. Not touched: the landing's
lavender fog wedge only softened (dusk fog 90-620: the right hillside is clean; a pale band remains on the left ridge at both sizes, likely the hemisphere light, not fog), the Mountain Pass, small boats (reviewer SHOULDs). Next: a fresh cold play (REV-SKY-COMMAND-P5) by a seat that built
none of it; a real Chromebook frame rate.
