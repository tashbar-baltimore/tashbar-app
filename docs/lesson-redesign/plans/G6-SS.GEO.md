# G6-SS.GEO: Grade 6 geography (SS.GEO.L07.01), unit plan (master prompt 5)

**What the HoS asked for:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work."
**Where:** `src/U_G6_SS_GEO.html` only (already named in `src/Units.js`). One lesson, `flow:'explicit'` (review Try it, I do, we do, you do with the big moment, check). Opening a puzzle first would not teach better here: the check is about reading directions and following a river on a map, which is taught best by a worked example first.

| | |
|---|---|
| SKILL | I can find Eretz Yisroel’s neighbors and waters on a map |
| BUILDS ON | SS.GEO.L05.02 Latitude and Longitude (Grade 4): a bigger latitude is farther north. (SkillFlowData.js has no social studies lane; L05.02 is the geography skill right below in the SS.GEO ladder, and the bank's own "skill underneath" line names it.) |
| READY WHEN | He finds the neighbor in any compass direction from Eretz Yisroel, including the in-between ones (northeast: Syria); he follows the Jordan River south from the Kinneret to where it ends (the Dead Sea); he tells the very salty Dead Sea from the fresh Kinneret and Jordan River. |

**The 3 check questions (fixed in the bank, every one taught):** "The Jordan River ends in which sea?" (the Dead Sea: learn 2-3, we do, big moment) · "Which country is northeast of Eretz Yisroel?" (Syria: learn 1, big moment) · "Which body of water is so salty that people float in it?" (the Dead Sea: hook, learn 3, we do, big moment). None is unfair: no answer is printed on the page, and each wrong choice is a real place he has put on the map.

## Screens, in the order he plays them

1. **Hook (mystery), the painted map of Eretz Yisroel.** "One river joins two waters. One is fresh. One is so salty you float. Which water is which?" Points him at the two waters the check asks about.
2. **Try it 1, REVIEW (order, review:true), world map with the equator.** Stack the Kinneret 32.8° N, Yerushalayim 31.8° N, the Dead Sea 31.5° N, Eilat 29.5° N. Pulls the latitude skill onto today's places: a bigger latitude is farther north, so the Kinneret is north of the Dead Sea.
3. **I do 1 (map act, the real compass map, base `eretz`).** Each line says the way and the name ("Northeast is between north and east: up, then right. Syria is northeast."), he taps it. Worked example of reading all four neighbors and the sea, with the compass rose and the "You are here" star.
4. **I do 2 (picture: the Yarden).** The *Jordan River* flows out of the *Kinneret* and on south (it rises at springs under Mount Hermon, flows into the Kinneret, then out of it).
5. **I do 3 (picture: the Dead Sea shore).** It ends in the *Dead Sea*, so salty people float.
6. **I do 4 (Who's right?, chavrusas teach it back).** Eli: north, because north is up the map. Ovadia: south, downhill. The one mistake at the heart of the skill: north is up the paper, not uphill. (The M68 teach-it-back card.)
7. **Try it 2, WE DO (label on the real painted map).** Label the Mediterranean Sea, Kinneret, Jordan River and Dead Sea (decoy: Red Sea). Help showing: the panel says north is the top; How to do it gives the order; each right label teaches its line ("Where the river ends. So salty, people float!").
8. **Try it 3, YOU DO, the BIG MOMENT (map, base `waters`, the real compass map).** Akiva's family tours Eretz Yisroel for Sukkos: the fresh lake in the north, the river out of its south end, the salty sea where it ends (the side view of the river running downhill appears), Yerushalayim west of the Dead Sea, the country northeast, the country east across the river. Every place is unnamed until found; decoys Lebanon, Egypt, the Mediterranean; hints only after a miss.
9. **Show me (the 3 check questions), DONE** with his SKILL line.

Pictures: the painted map (opening, and the we-do label), the world map with the equator (review), the Yarden (I do 2), the Dead Sea shore (I do 3); the two compass maps are drawn by the kit from real latitude and longitude. Ordered: a clear color picture of the salty Dead Sea shore for I do 3 (`docs/art-orders/QUEUE.md`, G6-SS.GEO-1); the black-and-white shore photo stands in until it comes.

Check question 2 ("Which country is northeast?") showed the bank's old text map, which printed "Egypt (southwest)" and Syria at the top right and could not be read on a phone. It now shows the unlabeled painted map (src/RealPics.html, TL_PIC_MAP by question text, with hide:true so the text map is hidden).
