# G6-SCI.LAND: Grade 6 science, The Restless Earth (SCI.LAND.L07.01-.04), unit plan (master prompt 5)

**What the HoS asked for:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work." Grade 5 science was too easy, so Grade 6 works with real numbers (depths in km, degrees, magnitude steps, cm a year) and real science tools (a cut-open earth, a labeled cutaway, bar models, a timeline, a GPS graph).
**Where:** `src/U_G6_SCI_LAND.html` only (already named in `src/Units.js`). The Round 1 versions in `src/CoreDataS3.html` stay and are replaced at load.
**Order:** the ladder in `src/SkillFlowData.js` is the id order (L06.04, L07.01, .02, .03, .04). Every lesson uses `flow:'explicit'`: hook, Try it 1 = review (review:true), the I do learn cards (one ends in a chavrusa teach-back), we do (help showing), you do with the BIG MOMENT, then Show me and DONE. No puzzle-first lesson: every check here is a fact or a calculation taught best by a worked example first.
**Books:** `texts/S/S.LAND6.01-03` (The Beacon newsroom: Akiva, Gavriel, Eli, Yoni, Benny, Mr. Gross). No deep-time claims are added.

## The ladder

| | SKILL (today) | BUILDS ON (bridge) | READY WHEN (the 3 check questions) |
|---|---|---|---|
| .01 | I can find how deep and hot each layer is | SCI.LAND.L06.03 Groundwater (depths under the ground: a well below its water table). The lane line says L06.04 (bal tashchis), but the skill underneath is depth, taught in L06.03. | He names the thinnest layer (crust); finds the depth of the outer core's top by adding the layers above it (30 + 2,900 = 2,930 km); orders a hot day, lava, outer core, inner core from coolest to hottest. |
| .02 | I can explain how magma rises and erupts as lava | SCI.LAND.L07.01 (magma forms in the upper mantle) | He tells runny lava (Hawaii, oozes) from sticky lava (explodes); finds how far lava cools (1,150 − 700 = 450); orders chamber, vent, crater, ash cloud from deepest to highest. |
| .03 | I can explain an earthquake and stay safe in one | SCI.LAND.L07.02 (pressure builds, then bursts out) | He picks the open spot outside (not a tree or a wall); finds that a magnitude 7 shakes 1,000 times a 4 (three steps of 10); orders drop, cover, hold on, check for damage. |
| .04 | I can tell how plates move and measure it | SCI.LAND.L07.03 (plates stick and slip at their edges) | He says rising magma fills a gap where plates pull apart; works out 2 cm a year for 30 years (60 cm); orders the GPS steps (bolt, record, record again, compare). |

## Screens, in the order he plays them (how each one teaches the skill)

### .01 Layers of the Earth
1. **Hook (mystery), photo: a boiled egg cut in half.** Gavriel: "This is the earth." Which part is like the ground we live on? Pay-off: the thin shell; the crust is thinner still. Sets up "thinnest".
2. **Try it 1, REVIEW (balance), photo: Saba's well.** Well 15 m deep, water table 11 m down: how much of the well is below it (15 = 11 + 4). Pulls the depth skill from L06.03.
3. **I do 1 (scene3d, the real cut-open earth):** he turns it, cuts it open and taps each layer; each line gives the thickness, what it is made of and the heat (crust thinnest 5-70 km; mantle about 2,900 km of hot rock; outer core liquid iron and nickel; inner core solid, hottest, about 5,200 °C).
4. **I do 2 (the cutaway picture):** the worked depth: crust 40 km + mantle 2,900 km = 2,940 km.
5. **I do 3 (glowing lava photo):** deeper is hotter: lava about 1,100 °C, inner core about 5,200 °C.
6. **I do 4 (Who's right, chavrusa teach-back):** ocean crust 10 km: is the core's top 2,900 km or 2,910 km? The mistake at the heart of the check (forgetting the crust).
7. **Try it 2, WE DO (bar model, join), photo: snowy peaks.** Under mountains: crust 70 km + mantle 2,900 km = 2,970 km; the model walks him through parts and whole.
8. **Try it 3, YOU DO, BIG MOMENT (label on the real cutaway):** Crust: thin rock / Mantle: thickest / Outer core: liquid / Inner core: hottest; wrong labels are the real mix-ups (Crust: thickest, Inner core: coolest). Each right label teaches its tell line; why: the inner core is solid because the weight above squeezes it.
9. **Try it 4, YOU DO (order), photo: a thermometer.** Boiling soup, lava, the deep mantle, the inner core: coolest to hottest, by depth.
10. Show me, DONE.

### .02 Volcanoes
1. **Hook (mystery), photo: a volcano shooting lava.** Where does the melted rock come from? From near the mantle: magma.
2. **Try it 1, REVIEW (scene3d, layers):** cut the earth open and tap the layers outside in (magma forms in the upper mantle).
3. **I do 1 (lava photo):** magma underground, lava outside: the same rock, two names.
4. **I do 2 (storymap):** deep down (rock in the upper mantle melts), rising (light magma rises), waiting (chamber, gas pressure builds), bursting out (up the vent as lava); the wrong card "The core pours lava straight up" is answered.
5. **I do 3 (Hawaii from space):** runny lava lets gas out and flows; sticky lava traps gas and explodes.
6. **I do 4 (sort, teach it back to a chavrusa):** runny or sticky: lets gas out, traps gas, oozes in rivers, blows the top off a mountain.
7. **Try it 2, WE DO (bar model, compare), lava photo:** 1,200 °C at the vent, 700 °C when it stops: it cooled 500 degrees.
8. **Try it 3, YOU DO, BIG MOMENT (label the real volcano cutaway):** magma chamber, vent, crater, ash cloud, cooled lava layers (wrong label: outer core); why: pressure builds until it bursts out.
9. Show me, DONE.

### .03 Earthquakes and Staying Safe
1. **Hook (mystery), photo: a boulder split in two** (until the ordered cracked-wall picture comes). How can solid ground break stone? Plates stick, then slip.
2. **Try it 1, REVIEW (organizer chain), photo: an eruption.** Mount St. Helens: sticky lava trapped gas, so pressure built, so it burst. The same build-up and release as a quake.
3. **I do 1 (the real plate map):** the crust is broken into plates; their edges stick, then slip.
4. **I do 2 (bar model, equal groups):** each magnitude step is 10 times the shaking; 4 to 6 is two steps, 10 × 10 = 100.
5. **I do 3 (classroom photo):** indoors drop, cover, hold on; outside an open spot.
6. **I do 4 (Who's right, chavrusa teach-back):** recess: beside the brick wall, or the middle of the field?
7. **Try it 2, WE DO (bar model):** 5 to 7 is 100 times; one more step to 8 is 10 times more: 1,000.
8. **Try it 3, YOU DO, BIG MOMENT (timeline with Start and End anchors):** one earthquake: edges stuck and stress (before), the slip, drop, cover, hold on (while it shakes), check for damage (after).
9. **Try it 4, YOU DO (sort), photo: an open field.** Outside: middle of a park, empty lot (safe) or tall brick wall, big tree, power lines (danger).
10. Show me, DONE.

### .04 Moving Ground, Measured Today
1. **Hook (predict, 2 buttons), photo: the rift in Iceland.** Is the crack still getting wider? Yes, about 2 cm a year; GPS measures it.
2. **Try it 1, REVIEW (organizer chain), plate map:** why the Yarden valley gets earthquakes: edges stuck, stress builds, rocks slip.
3. **I do 1 (label on the real plate map):** Push together (India into Asia: the Himalayas), Pull apart (mid-Atlantic: magma fills the gap), Slide past (San Andreas; the Yarden valley too). Each hint names the place; each tell line teaches what happens.
4. **I do 2 (basalt photo):** plates pull apart; magma rises, fills the gap and hardens into new rock.
5. **I do 3 (storymap, teach a chavrusa how GPS shows plates move):** bolt a station to solid rock, record its spot, record it again a year later, compare (wrong card: guess how far it moved).
6. **Try it 2, WE DO (bar model, equal groups), Iceland photo:** 3 cm a year for 8 years = 24 cm.
7. **Try it 3, YOU DO, BIG MOMENT (bar graph he builds from his own totals):** 2 cm a year after 5, 10, 15, 20 years (10, 20, 30, 40 cm); why: 25 years is 50 cm.
8. Show me, DONE.

## Check questions (packs/ScienceMore2.html, fixed)
All 12 are taught before they are asked, none prints its answer, and every right answer is judged right. Their "How to do it" boxes are new, in the unit file (2-3 steps and a worked example on other numbers or words), under both the plain text and "text || 🔬".

## Pictures
Library: boiled-egg-cut-in-half-shell, earth-layers-cutaway, lava-flow-glowing, round-stone-well, snowy-mountain-peaks, thermometer-scale, volcano-lava-fountain, hawaiian-islands-from-space, volcano-inside-drawing, split-boulder-snow, tectonic-plates-world-map, empty-classroom-desks, roof-slates-falling-off, path-through-meadow, iceland-rift-crack, basalt-columns. The check pictures were already in TL_PICS (src/RealPics.html); none were added.
Ordered (docs/art-orders/QUEUE.md, G6-SCI.LAND-1 to -5): the cracked Yerushalayim stone wall (.03 opening), boys in an earthquake drill under desks (.03), a GPS station on rock in Iceland (.04), plates pulling apart with magma rising (.04), a river of runny lava (.02).

## Visual support
Every "picture this" becomes something he works with: the layers on the cut-open 3D earth and the labeled cutaway; depths as bar models; the eruption's path as a storymap and the labeled volcano cutaway; the quake as a timeline with Start and End; plate edges labeled on the real plate map; the GPS measurements as a graph he builds.

## Seen as a boy
`tools/lesson-redesign/audit.js` at 1366x768 and 390x844: all four mastered, 0 page errors. The label screens put their label chips above the picture, so on a Chromebook the picture starts just under the fold (the kit's layout); labels were shortened so they fit inside the picture.
