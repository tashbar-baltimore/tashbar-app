# The Academy: a new boys' home (PREVIEW ONLY, nothing live)

**Asked for (HoS, 2026-12-10):** "a circular, immersive 3D type situation that they could fly through all the different options ... see what's happening all on one page ... brings them into like a vortex of their world"; "very royal, rich, upscale, high-end, college level, but very fun and bright ... absolutely gorgeous and stunning and breathtaking"; "we don't necessarily need all these icons to have a home ... the academic stuff, a library stuff, money stuff, like a profile stuff"; **"don't make anything live yet. Don't remove anything yet ... I want to fully be able to preview it before it goes live."**

## What it is
- `src/ShWorld.html`, behind the switch `SH_WORLDHOME` (**default 'off'**). Off: the Great Terrace (`src/ShHome.html`) exactly as before; every shell test passes unchanged. Only the preview turns it on.
- ONE page: his name, clock and money, today's lesson with the ONE gold Start, and **four halls**:
  - **My Learning** (`map`): the Chumash & Timeline Lab, Block Builders (Workshop), Torah Tracks, the Chavrusa Arena and the Game Pavilion (with Kodesh Quest) inside it.
  - **My Library** (`library`): its own hall.
  - **My Money** (`bank`): the Store and the Canteen inside it.
  - **Me** (`profile`): Talk to my Rebbe, Music, Olam Haba, Trophy Hall inside it.
  The rooms move with `SHK.insideOf` only while the switch is on, and are put back exactly when it is off. `src/ShMoney.html` draws `inside('bank')` (empty while off).
- **3D (three.js from our own site):** a bright marble rotunda floating above the clouds, an inlaid navy-and-gold floor medallion, a gold-domed Temple of Today in the middle (tap: today's lesson), and four grand gold-framed arches, each a window into its painted hall (art library: `ycw-k-hall-1`, `ycw-k-library-1`, `ycw-k-vault-1`, `ycw-k-room-1`), with waving banners in the hall's color, cypress trees and gold sparkles. Drag / arrows / wheel fly round; tapping an arch dives the camera into the painting through a gold vortex and opens the hall.
- Every hall name is a real kit tile floating under its arch. No 3D: the same page with four painted hall cards.

## Status and next steps (HANDOFF)
- Done: the home (desktop 1366x768 and phone 390x844 looked at), the switch, the rooms per hall.
- 2026-12-10, HoS after the first preview ("It doesn't look amazing yet ... take the midbar dash type like 3D feel ... run through this door to do this"): the round rotunda was replaced by THE ROYAL ROAD: Ari (Midbar Dash's painted runner, `dash-run-ari`, `dash-moves-ari`, copied into the library from the Midbar Dash branch with their catalog rows) runs up a marble avenue to a gate of five painted doors (today in the middle, the four halls); a tap and he sprints through, the doors open, light, the hall opens. Phone: the run on top, Today and the four halls as big buttons under it.
- Picture orders for the royal look: `docs/world-home/PICTURE-ORDER-1.md` (sent to the HoS image account). When they arrive: add to `art/` with catalog rows, then swap them in (`HALLS[].pic`, the sky, the facades).
- Preview: a private, playable copy of the boys' app with a made-up boy and made-up server answers, the switch on (`tools/world-preview.js` builds it). Published 2026-12-10 as a private Claude page "The Academy preview" (owner only). Rebuild: `node tools/world-preview.js <out> <list of pictures>`, then publish the folder (parts files and pictures in a second call).
- Next: restyle the four hall pages (My Learning, My Library, My Money, Me) in the same royal look; then the HoS looks again.
- **Go-live only after the HoS says so** (then: switch default 'on', update `tests/lib/shell-home.js` for the four halls, then remove the old home in a later pull request, each after his yes).

## Check it
- Look as a made-up boy: the screens harness (`tests/lib/screens.js`) with `window.SH_WORLDHOME='on'` set before the boy loads.
- Shell checks with the switch off: shell-home, shell-money, shell-profile, shell-city, shell-work, shell-places, shell-kit all pass.

## 2.0 (HoS 2026-12-10)
"This is going to be the 2.0 sign in for the 2.0 app ... only the upgraded final editions of all curriculum and all features from the 1.0 into the 2.0. The 1.0 eventually will be discontinued ... we're going to need a fully functioning demo before we launch anything ... 2.0 ... the only place it's going to be launched. Unless we just want to take it for a test drive in 1.0 first."
- 2.0's own copy: `v2/app/index.html` (sign-in at the start of the avenue, the run, the home, the hall pages), `v2/app/royal/road.js` (the 3D scene), `v2/app/lib/three.module.min.js`. Same school server and codes as 1.0 (`msSignInCode`, `msLoad`). `?demo=1`: a made-up boy, nothing saved.
- A room in a hall says "Coming to 2.0" until its 2.0 edition is finished and approved; then it opens.
- The 1.0 copy (`src/ShWorld.html`, switch off) stays only as a possible test drive in 1.0. **Before any pull request: split.** The 2.0 pull request carries only `v2/` and `art/` (CLAUDE.md, 2.0 rules); the 1.0 files go in their own pull request only if the HoS wants the test drive.
- Picture order 2 (15 pictures, `PICTURE-ORDER-2.md`) sent 2026-12-10.
- Next: when the pictures arrive, put them in (gate front, trees, fountains, sign-in view); the K-1 boys' door (their 2.0 games); real "today" once a 2.0 lesson exists; then a full demo for the HoS and a 2.0 approver.

## 2026-12-11: the pictures arrived
- Orders 1 and 2 are in `art/` (20 pictures, catalog rows filled). Each one was checked against its order and the picture rules. Cut-outs were cleaned of coloured fringes, and the gate's magenta doorways were cut out.
- Left out: `world-crest.png` (order 1 #7). Its crown has a cross on top, which breaks the rule against other religions' symbols. The page keeps the drawn crest. Not yet decided: cut the cross off, or reorder.
- Not used (the rotunda was dropped): world-hall-*, world-temple-today, world-floor.
- 2.0 `royal/road.js` changes:
  - The painted gate front sits over the code-built gate. The code gate (`deco`) is hidden once the picture loads.
  - DOOR x and size() now match the painted doorways.
  - Painted garden pieces stand up as sprites (`prop()`). Flower beds and hedges are flat strips (`strip()`).
  - Added: the sky panorama sphere, lawn and marble-path textures, light in the doorways as a door opens (`world-light-door`), and the four new hall rooms.
- Added Rabbi Khaver to `v2/APPROVERS.json` on his word. It counts only once it is on main, through a 2.0 pull request.
- Next step:
  1. Split the branch: a 2.0 pull request (v2/ + art/) when the HoS asks for one.
  2. Optionally do the same picture pass on the 1.0 copy (test-drive only).
  3. Move the preview note above the phone hall buttons.

## 2026-12-11 (later): tags, a calm walk, the crest
- HoS: "Cut it off" (the cross on the crest), "I approve this. And don't put it live yet."
  - The crest is cut (cross gone, a gold ball in its place). It is in art/ and on the sign-in card and the home bar.
  - No pull request was opened, and none will be until he says to put it live.
- HoS: "the doors should just have tags ... the movement should be much clearer, like the walking ... much more geschmack."
  - Each hall door now carries a small gold name plate. Today's lesson card sits above the middle arch.
  - The boy now walks: no squats, no hops, no sideways sliding. He stands at the front of the plaza (`REST`). When a door is picked, he walks to it, the doors swing open slowly, he steps into the light, and the hall opens (about 3.5 s; the page's cutoff is 4.5 s).
  - Sign-in shows the avenue with a slow glide toward the gate and no boy.
- Picture order 3 ARRIVED (2026-12-11) and is in (2026-12-13): WALK, STAND, PUSH sheets in road.js; the boy stands at REST=-8, walks to the door, pushes it open, steps in (about 4 s; page cutoff 7 s).

## 2026-12-13: sign in at the entry door (HoS: "make the keypad ... on the first door ... you walk past those doors, and then you walk into the main area")
- Done (commit c00f04bd, preview version 1797132983-9277): an entry gate stands on the avenue at z=ENT (12), cut at run time from the middle bay of world-gate-facade (`picTex` `crop`). The boy walks up to it (`wait()` = mode `gate`), and the keypad (`#signin`) is a brass plate projected onto its right door (`hooks.label('@entry')`, class `sw-door`). On a phone the keypad sits at the bottom and the picture is lifted above it (`setViewOffset`). The right code calls `road.enter()`: he pushes the doors open, walks through and on to the plaza, then `arrive` takes over and the door tags fade in. The entry is hidden in every other mode.
- Also done: every door is carved mahogany (drawn in code, `mahogany()`), both faces; garden pictures are upright planes with soft shadows (no more tipping sprites); the coloured dot flowers and ball bushes are gone (painted flower beds along the rails instead).
- Next (PROMPT-STUNNING pass, in order): brass name plates on the doors in the scene (keep the DOM buttons for taps and keys, invisible); bloom and a gentle vignette (UnrealBloomPass is in keser/app/vendor/postprocessing); picture order 4 if the drawn mahogany is not rich enough (painted leaves L/R, a blank brass plate). No pull request until the HoS says to put it live.
- 2026-12-13 later (HoS: "pushes and the doors open towards him ... name tags floating ... nothing looks real"): doors now swing inward; names are navy-and-gold plates in each arch (`plateMesh`, `road.plate(id,title,kicker)`); DOM tags unseen on wide screens. Commit 7d8b626d, preview 1797133875-d03a. Open: HOS QUESTION whether to redo all world art in a realistic rendered style (picture order 4); the painted pictures are the main reason it does not look real.
- 2026-12-13: HoS said yes to realistic pictures. Picture order 4 (26 pictures: palace front and entry with blank name plates and empty doorways, mahogany door leaves, a brass key plate, the five rooms behind the doors, sky, ground, garden pieces, the boy in the same realistic style) sent; see PICTURE-ORDER-4.md. Next when it arrives: check, add to art/, measure doorways, swap into road.js (rooms replace world-in-* behind the doors; the code writes the names on the blank plates).

## 2026-12-13: order 4 built in
- All Royal Road pictures are now the realistic order-4 pictures (world-r-*): the gate, the gatehouse, the doors, the rooms behind each door, sky, garden, the boy.
- Sign-in (HoS: "natural, not a bulky pad ... super cool and smooth ... immersive"): no keypad on the door. A thin glass row of round keys floats at the bottom; four gold lights on the gatehouse plate fill as he types (red and a door rattle on a wrong code); with the right code the doors swing in and he walks through to the gate.
- Next step: HoS looks at the preview; fix what he sends back. Not live (HoS: "don't put it live yet"); no pull request until he says so.
- Open: ask the image account for world-r-topiary-ball again with a clear background (optional; the cone is used everywhere).

## 2026-12-13 (later): gold coin keys, names carved in stone
- HoS: "the code is still ... pretty simple" → chose **gold coin keys**: ten gold coins (and a back coin) float low before the gatehouse, riding with the camera (road.js "the code"). Tap or type: the coin sinks and spins with a clink, a spark flies up to the plate and lights the next jewel with a ting; after four the jewels flash, the sun over the door glows (chord) and the doors swing in. Wrong code: the jewels go red and the doors rattle. The glass key row stays only for keyboard and screen readers; the flat (no-3D) page keeps its keypad.
- HoS: door names looked like "a sign hanging above it" → chose **carved in the stone**: the navy key-pattern frieze over each door is redrawn as marble with the name cut in and gilded (road.js FRIEZE, measured px of world-r-gate); the navy tablets in the gold shells became plain gold. Today's door has the keystone in the middle, so its lesson name sits either side. On wide screens the floating hall tags are invisible keyboard targets; today's lesson card with its one gold Start sits low in the middle of the screen.

## 2026-12-13 (later): the rooms behind the doors turn
- HoS: "once each door is opened ... spinning options of each of the tabs ... in the picture ... 3D immersive" (like the Keser ring of places). New `v2/app/royal/ring.js`: the room's own picture fills the screen; its places (HALLS rooms) float in midair on a slow invisible ring (HoS: only the icons; no discs, shadows or floor ring). Swipe, the side arrows or left/right turn it; the front one grows, glows and turns gently, its name shows below; tap it to open (for now: "... is coming to 2.0"), tap another to bring it to the front. After 7 s untouched it turns on by itself. Reduce motion: still. The flat page keeps the plain list; the places are also buttons for keyboard and screen readers.
- The middle door (Today's Lesson) opens the same way (HoS 2026-12-13): the Today room picture with the subjects on the ring: Kodesh, English, Math, Electives, Vocational (TODAY_ROOM in index.html). It opens on today's subject with "Today: <lesson>" under it. Vocational uses ycb-ic-trades; the HoS allowed it here ("That's not a cross ... That's fine.", written in its catalog row).
- The left door is now **The Arena** (HoS 2026-12-13): all learning goes through the middle door (each lesson's practice is its game; Chumash Lab and Torah Tracks become part of the Kodesh curriculum), "the arena is fine by itself". Its room still uses the study-hall picture; an arena room picture is to be ordered (picture order 5).
- "Me" is now **My Room** (HoS 2026-12-13: "they're all relevant to me. So we can rename me"). Picture order 5 (the Arena room) sent; see PICTURE-ORDER-5.md.
- The middle door shows only the boy's own subjects (HoS: "a boy's learning is only going to have what was assigned to him"): `boy.subjects` filters TODAY_ROOM. **Waits on the server:** msSignInCode/msLoad must send each boy's assigned subjects (and today's lesson); until then a real boy sees all five. The preview boy has Kodesh, English, Math. Rings with fewer than four places fan out in front and the arrows go round.
- **For now every room shows every icon that could belong there** (HoS 2026-12-13: "put all the potential icons in it so we can see what options we have ... take in and take out"). Today's Lesson: 16 (Kodesh, Chumash Lab, Torah Tracks, English, Reading, Math, Science, Electives, Vocational, Lessons, Games, Skills, This Week, Worksheets, My Path, Building); The Arena + Duels, Trophies; My Library + Homework; My Money + Locked prizes; My Room + My Passport. The preview boy has no subject list now, so he sees all. Next: the HoS says which to take out.
- **Layers** (HoS 2026-12-13: "when you click on one of the spinning things ... the next layer of options ... layers and layers"): a place may hold places (`[name, pic, kids]`); tapping it flies the next layer in (ring.setItems), Back / Escape goes up, the path shows above the title. Today's Lesson > Electives > Trades (Wood Shop, Fix It, Sewing, Knots, Kitchen), Studio (Art, Music, Photography, Piano, Rhythm), Thinking (Speaking, Logic), Life Skills (Money, Budgeting, Study Skills); Vocational opens Trades. Courses borrow near icons until picture order 6 arrives. The ring now waits 15 s before turning by itself.
- **The walk-in soars** (HoS 2026-12-13: "much more soaring, much more majestic and breathtaking"): on opening, a 6.5 s low sweeping glide in along the cypress avenue (from the left, 7.5 m up) down to behind the boy at the gatehouse; the coins come after it. A high crane shot was tried and dropped: from above the flat lawn and cut-out trees look like a toy. Through the gate the camera rises a little as the palace comes into view. Reduce motion: none of it.
- **No today's-lesson card on the home screen** (HoS: "why is on the bottom of the screen is there today's lesson? We don't need that"): the middle door is today's lesson; the card stays only as a keyboard target.
- **Picture order 7 sent** (HoS: "maximum glam ... soaring, breathtaking ... majestic"): a 4096x4096 soaring palace front (doorways in the bottom quarter, same places; blank marble bands over each door for the carved names), a towering 2048x3072 gatehouse, a far skyline, avenue columns, a grand fountain. See PICTURE-ORDER-7.md. **When they arrive:** measure the doorways and the marble bands again (GM, FRIEZE, FZ, ENTD and the entry plates in road.js), set the facade plane to the new height, line the avenue with the columns, and re-aim the walk-in camera so the palace towers.
- **Order 7 in (2026-12-13), all but the gate:** world-r2-entry (same 833px doorway as before, now 3072 tall with a gold dome; EH=3072, plates measured at y 1601 and 2051), world-r2-skyline (the sky cylinder, lowered to y 62 with a blue cap; the lawn is now a 296-radius disc and the fog a green haze so the hills meet it), world-r2-column (replaces every avenue lamp and the two by the gatehouse, lit finial and a glint), world-r2-fountain (the two plaza fountains, 4.8 tall). Sparkle: `glint()` star sprites flash on the 40 brightest gold spots of the gatehouse and on every column finial. The walk-in starts above the avenue (x -3.5, y 9.5) looking up at the dome; the gate view stands further back so TASHBAR shows over the doors. **Waiting:** world-r2-gate (4096x4096) is over Drive's 10 MB connector limit; a smaller copy was asked for by reply. When it comes: measure GM, FRIEZE and FZ again and make the facade plane square.
- Open orders: 5 (arena room), 6 (16 course icons), 7 (soaring palace). Check the inbox for replies.
- **Orders 5 and 6 in (2026-12-13):** world-r-room-arena is The Arena's room (door picture and ring background); the 16 world-ic-* course icons replace the borrowed icons in TRADES, STUDIO, THINKING, LIFE and ELECTIVES (no course borrows an icon now).
