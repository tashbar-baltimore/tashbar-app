# G4-SS.GEO: Grade 4 map skills (SS.GEO.L05.01 Five Regions, SS.GEO.L05.02 Latitude and Longitude), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving ... every screen should look different." "3D and immersive only as an enhancement."
**One line:** a Grade 4 boy who knows US geography BUILDS the region map from clues, SORTS what makes regions different (land, weather), PROVES a place's region from a clue, and WRITES it; and he BUILDS a latitude/longitude grid, KNOWS the two 0° lines, and DISCOVERS from a graph he builds that the farther north, the colder.

## Read this first
- **Where it lives (master prompt 4.2):** `src/U_G4_SS_GEO.html` only. `L(id, ...)` replaces the Round 1 lessons in `src/CoreDataS6.html` (left untouched). Check-question steps: `KEEP(...)` (as in `U_G3_READ_FLU.html`, since packs/HowToDo loads later).
- **Check questions** (fixed, `packs/SocialMore.html` SSB5, no generator): .01 "Which region has the Pacific coast and Alaska?" (the West), "Arizona has deserts. Which region?" (the Southwest), "How many regions?" (5). .02 "Which lines go north to south?" (longitude), "What is 0° longitude called?" (the Prime Meridian), "A place at 10° north: close to the equator or the North Pole?" (the equator). All answers right. **Unfair:** 4 of the 6 printed the answer in their picture (a region list; "Longitude lines go north-south (0° = Prime Meridian)"), and 2 hints pointed at it. Fixed in its own small pull request, #850 (packs/SocialMore.html + TL_PACKS line). The old HowToDo steps say "Read the line in the picture": replaced here with steps that show how.
- **Kit:** map (usa, usagrid), organizer (compare), evidence, findall, write, graph (bar), cloze. No missing kind. scene3d has no globe yet; the flat grid map does the job, so no 3D (A4).

## The plan
| | SS.GEO.L05.01 Five Regions | SS.GEO.L05.02 Latitude and Longitude |
|---|---|---|
| What an expert DOES | Groups places by land and weather, reads a clue and names the region, tells what a region is like | Reads a grid: across lines for north/south, up-down lines for east/west, uses both numbers for a spot, connects latitude to climate |
| Method | Read and build: each cousin's line builds one region on the map (we do, guided), then a compare chart of the common mix-up (Southwest vs Southeast), then on his own: prove from a note, find all, write | Discover: build the grid (we do), sort the two kinds and their 0° lines, then build a bar graph and find the pattern himself, apply (same latitude), solve a pilot's spot |
| Style | `immersive` (he follows the cousins across the country) | `discover` |
| Setting | Elchanan's bar mitzvah in Baltimore; cousins fly in from Monsey, Miami, Chicago, Phoenix, Los Angeles | Gedalya's class winter weather chart on Chanukah; a plane bringing a sefer Torah |
| Hook | `story`, no buttons: five answer cards with five cities | `mystery`, no buttons: Miami 70°, Duluth 10° on the same night |
| Learn | map usa (6 steps, guided) · organizer compare Southwest/Southeast × weather/land, 1 extra | map usagrid (3 steps) · organizer compare latitude/longitude × runs/0° line, 1 extra |
| Try it | evidence (Mendy's note: the Great Lake proves the Midwest; tap the reason) · findall (photos from the West, Alaska and Hawaii count; tap the reason) · write (Ovadia's region and one clue) | graph bar (4 cities by latitude, January °F; tap the reason) · cloze (Denver and Baltimore share a latitude; tap the reason) · write (26° N, 80° W: near Miami) |
| Real making | map, organizer, write | map, organizer, graph, write |
| Judging screen | none | none |
| Song or move | none (Grade 4, A8) | none |
| New words (≤3) | region (land, weather are known) | latitude, longitude, Prime Meridian (equator known from Grade 3) |
| Retrieval | compass directions (Grade 3 maps) | the regions from .01 (Miami Southeast, Duluth Midwest), the equator |

All texts are in the unit file (every line 10 words or fewer on learn cards; say lines start with an action word).

## Checks
- Gate: both pass every rule (0 failures). Styles differ, hooks differ and have no buttons, first Try kinds differ (evidence, graph), Try orders differ.
- Capped list: no hop, no order strip, no tiles, no sort or match, no "Who's right?", no storymap. Wrapper words: none.
- Read-aloud check (Grade 4 reading alone): region, latitude, longitude, Prime Meridian taught with a picture (the map, the chart); Monsey, Phoenix, Duluth, Houston are names shown on maps/charts; "swamps" (Southeast land) is the one harder word, shown next to beaches.
- Which part teaches which check question: West/Pacific/Alaska = map steps 5-6 and findall; Arizona = map step 4, the chart, the write; 5 regions = hook pay and the map; longitude runs north-south = map step 2 and the chart; Prime Meridian = the chart; 10° N near the equator = the graph (small latitude = near the equator, warm) and the hook.
- Visual support (docs/VISUAL-SUPPORT.md): places and directions HIGH: he builds both maps (compass rose and "You are here" always on).
