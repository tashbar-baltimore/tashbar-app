# G6-SCI.LAND: Grade 6 science, The Restless Earth (SCI.LAND.L07.01-.04), unit plan (master prompt 5)

**What the HoS asked for:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work." Grade 5 science was too easy, so Grade 6 works with real numbers (depths in km, degrees, magnitude steps, cm a year) and real science tools (a cut-open earth, a labeled cutaway, bar models, a timeline, a GPS graph).
**Where:** `src/U_G6_SCI_LAND.html` only (already named in `src/Units.js`). The Round 1 versions in `src/CoreDataS3.html` stay and are replaced at load.
**Order:** the ladder in `src/SkillFlowData.js` is the id order (L06.04, L07.01, .02, .03, .04). Every lesson uses `flow:'explicit'`: hook, Try it 1 = review (review:true), the I do learn cards (one ends in a chavrusa teach-back), we do (help showing), you do with the BIG MOMENT, then Show me and DONE. No puzzle-first lesson: every check here is a fact or a calculation taught best by a worked example first.
**Books:** `texts/S/S.LAND6.01-03` (The Beacon newsroom: Akiva, Gavriel, Eli, Yoni, Benny, Mr. Gross). No deep-time claims are added.

## The ladder

| | SKILL (today) | BUILDS ON (bridge) | READY WHEN (the 3 check questions) |
|---|---|---|---|
| .01 | I can find how deep and hot each layer is | SCI.LAND.L06.03 Groundwater (depths under the ground: a well below its water table). The lane line says L06.04 (bal tashchis), but the skill underneath is depth, taught in L06.03. | He names the thinnest layer (crust); finds the depth of the outer core's top by adding the layers above it (30 + 2,900 = 2,930 km); orders a hot day, lava, outer core, inner core from coolest to hottest. |
| .02 | I can explain how magma rises and erupts as lava | SCI.LAND.L07.01 (the depth of each layer: magma forms about 100 km down, in the upper mantle) | He tells runny lava (less silica, gas slips out, oozes: Hawaii) from sticky lava (more silica, gas trapped, explodes); finds how far lava cools (1,150 − 700 = 450, the subtraction is in its How box); orders chamber, vent, crater, ash cloud from deepest to highest. |
| .03 | I can explain an earthquake and stay safe in one | SCI.LAND.L07.02 (pressure builds, then bursts out) | He picks the open spot outside (not a tree or a wall); finds that a magnitude 7 shakes 1,000 times a 4 (three steps of 10); orders drop, cover, hold on, check for damage. He also names the focus and the epicenter. |
| .04 | I can use GPS to find a plate’s speed | SCI.LAND.L07.03 (plates stick and slip at their edges) | He finds a speed from two GPS readings (16 cm in 8 years = 2 cm a year), a distance from a speed (2 cm a year for 30 years = 60 cm), and a long time in meters (2 cm a year for 5,000 years = 100 m); says rising magma fills the gap where plates pull apart; orders the GPS steps. |

## Screens, in the order he plays them (how each one teaches the skill)

### .01 Layers of the Earth
1. **Hook (mystery), photo: a boiled egg cut in half.** Which part is like the ground we live on? The thin shell; the crust is thinner still.
2. **Try it 1, REVIEW (balance), photo: Saba's well.** The water table is the top of the soaked ground (reminder); well 15 m, water table 11 m down: 4 m of well is below it (pool 1, 3, 4, 5, 6, 7).
3. **I do 1 (scene3d, the cut-open earth):** "No hole goes deeper than about 12 km. Earthquake waves show us the layers." Each layer's line: crust thinnest 5-70 km; mantle about 2,900 km of hot rock; outer core liquid metal, mostly iron, about 2,200 km; inner core solid, hottest, over 5,000 °C.
4. **I do 2 (the cutaway):** worked depth: crust 40 km + mantle 2,900 km = 2,940 km.
5. **I do 3 (lava photo):** deeper is hotter: lava about 1,100 °C, the inner core over 5,000 °C.
6. **I do 4 (Who's right, chavrusa teach-back):** ocean crust 10 km: 2,900 or 2,910 km to the core? (forgetting the crust).
7. **Try it 2, WE DO (bar model, join):** under mountains, crust 70 km + mantle 2,900 km = 2,970 km.
8. **Try it 3, YOU DO, BIG MOMENT (label the real cutaway):** Crust: thin rock / Mantle: thickest / Outer core: liquid / Inner core: hottest (wrong: Crust: thickest, Inner core: coolest); the tells give 2,900 km and 2,200 km so "thickest" can be checked.
9. **Try it 4, YOU DO (order, no picture):** boiling soup, lava, the deep mantle, the inner core: coolest to hottest, by depth.

### .02 Volcanoes
1. **Hook (mystery), photo: a volcano shooting lava.** From deep down, in the mantle: magma.
2. **Try it 1, REVIEW (bar model, compare), the cutaway:** crust 70 km, magma about 100 km down: 30 km below the crust; why: so it forms in the upper mantle.
3. **I do 1 (lava photo):** magma underground, lava outside.
4. **I do 2 (worked chain, two steps shown, he places the last two):** *less dense* (lighter for its size) magma rises like a cork, fills a chamber, pressure builds, it bursts up the vent.
5. **I do 3 (obsidian photo):** sticky lava has more *silica*, like glass and sand; silica makes lava thick, so gas is trapped.
6. **I do 4 (worked compare chart, teach a chavrusa; he places the last row):** runny: less silica, gas slips out, oozes; sticky: more silica, gas trapped, explodes.
7. **Try it 2, WE DO (edit), Hawaii photo:** Eli's draft "Hawaii's lava is sticky. It has more silica. Its gas is trapped. So the volcanoes explode." He fixes sticky, more, trapped, explode, with a hint for each.
8. **Try it 3, YOU DO, BIG MOMENT (label the volcano cutaway):** magma chamber, vent, crater, ash cloud, cooled lava layers.

### .03 Earthquakes and Staying Safe
1. **Hook (mystery), photo: a huge boulder split in two** (the text matches the photo until the ordered cracked-wall picture comes).
2. **Try it 1, REVIEW (label the volcano cutaway again, 3 parts):** why: gas pressure builds in the chamber (a quake also builds up, then lets go).
3. **I do 1 (plate map):** plates stick, then slip; most quakes and volcanoes line the same plate edges.
4. **I do 2 (label a cut-away drawn for this unit, art/pics/sci-land-focus-epicenter.webp):** *focus* (the star where rock slips), *epicenter* (on the surface right above), fault, seismic waves.
5. **I do 3 (drawn ladder, worked):** a *magnitude* number tells how strong a quake is: boxes named Magnitude 4, 5, 6 hold 1, 10, 100 times the shaking, with × 10 on each arrow.
6. **I do 4 (Who's right, chavrusa):** indoors drop, cover, hold on; outside at recess: the wall or the middle of the field?
7. **Try it 2, WE DO (storymap with named boxes, no picture):** Magnitude 5, 6, 7, 8: 1, 10, 100, 1,000 times; wrong cards 20 and 30 times ("not plus 10: each step multiplies by 10").
8. **Try it 3, YOU DO, BIG MOMENT (timeline):** before (stuck, stress), while it shakes (slip, drop, cover under a sturdy table: "sturdy means strong", hold on), after (check for damage).
9. **Try it 4, YOU DO (sort):** outside: open spots or things that could fall.

### .04 Moving Ground, Measured Today
1. **Hook (predict), photo: the rift in Iceland.** Still widening? About 2 cm a year; GPS measures it.
2. **Try it 1, REVIEW (timeline):** stuck, stress (before), slip, waves (during), the GPS station is in a new spot (after).
3. **I do 1 (label on the real plate map):** push together (Himalayas), pull apart (mid-Atlantic), slide past (San Andreas; the Yarden valley).
4. **I do 2 (basalt photo):** pull apart: magma rises, fills the gap, hardens.
5. **I do 3 (storymap, teach a chavrusa):** bolt a station, record its spot, record again, compare.
6. **I do 4 (worked, Iceland photo):** *speed* = distance ÷ years: 18 cm in 9 years is 2 cm a year; 1,000 years: 2,000 cm = 20 m.
7. **Try it 2, WE DO (bar model, equal groups):** Pacific plate 7 cm a year × 8 years = 56 cm.
8. **Try it 3, YOU DO (share):** 16 cm in 8 years: he shares the 16 cm fairly over 8 years (trading the ten for ones), then types the cm each year. The kit judges the exact number: only 2 passes (0.2, 2.5, 12, 1/2, 16, 8 and 288 were tried and fail).
9. **Try it 4, YOU DO, BIG MOMENT (bar graph from his own totals):** 2 cm a year after 5, 10, 15, 20 years; why: 5,000 years = 100 m.

## Check questions (packs/ScienceMore2.html, fixed)
All 12 are taught before they are asked, none prints its answer, and every right answer is judged right. Their "How to do it" boxes are new, in the unit file (2-3 steps and a worked example on other numbers or words), under both the plain text and "text || 🔬".

## Pictures
Library: boiled-egg-cut-in-half-shell, earth-layers-cutaway, lava-flow-glowing, round-stone-well, snowy-mountain-peaks, volcano-lava-fountain, hawaiian-islands-from-space, obsidian-black-glassy, volcano-inside-drawing, split-boulder-snow, tectonic-plates-world-map, path-through-meadow, iceland-rift-crack, basalt-columns. New, drawn in code: sci-land-focus-epicenter (art/, catalog row, TL_PICS). Check picture: "Order these from coolest to hottest" now shows lava-flow-glowing through TL_PIC_MAP (src/RealPics.html) with hide:true, so the pack's depth-bar drawing (which listed the layers in order and said 5,400 °C) is hidden. The lessons use one number for the inner core: over 5,000 °C.
Ordered (docs/art-orders/QUEUE.md, G6-SCI.LAND-1 to -5): the cracked Yerushalayim stone wall (.03 opening), boys in an earthquake drill under desks (.03), a GPS station on rock in Iceland (.04), plates pulling apart with magma rising (.04), a river of runny lava (.02).

## Visual support
Every "picture this" becomes something he works with: the layers on the cut-open 3D earth and the labeled cutaway; depths as bar models; the eruption's path as a storymap and the labeled volcano cutaway; the quake as a timeline with Start and End; plate edges labeled on the real plate map; the GPS measurements as a graph he builds.

## Seen as a boy
`tools/lesson-redesign/audit.js` at 1366x768 and 390x844: all four mastered, 0 page errors. The label screens put their label chips above the picture, so on a Chromebook the picture starts just under the fold (the kit's layout); labels were shortened so they fit inside the picture.
