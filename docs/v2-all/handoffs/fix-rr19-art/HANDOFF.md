# FIX-RR19-ART: own pictures for twin stories in the 7 lessons LOOK-RR19 sent back (feel 3, storybook stand-in)

Session session_0185JPkz9NQxTgRGsGV4c2vT ("03"). Lock `claude/claim-fix-rr19-art`. The lessons are reading t0005, t0014, t0021, t0033, t0040, t0041 and t0050.

## What changed
Only library pictures that fit their story were used. No new art was made or ordered.

- Each picked picture was matched by catalog words and then checked by eye on a contact sheet.
- One candidate was dropped: g7-gram-park-drinks is sunny, but its story is in pouring rain.
- The edit is in the source files `review-room/lessons/T-*.json`: `pic` and `alt` (the catalog alt text) were added to each twin.
- The pages were regenerated with `node docs/v2-all/program/rr2stage.js` for the 7 lessons. The only change in the pages is those pic/alt lines.

| Lesson | Twin | Picture |
|---|---|---|
| T-0005 | 2 (salt on the shul steps) | g7-res-salt-truck |
| T-0014 | 5 (painting the sale sign) | lang-mech7-chesed-sale |
| T-0014 | 7 (the baker's uneven oven) | bake-abba-poses-1 |
| T-0014 | 9 (waiting for the dough) | core-math-meas0404-today |
| T-0014 | 10 (one Mishnah line, slowly) | core-w13-readaloud-today |
| T-0021 | 2 (snow on the shul steps) | mx-shul-dark |
| T-0021 | 10 (learned to swim at camp) | ws-u13-float |
| T-0021 | 11 (heat wave, the fountain ran dry) | wpara-hot-yeshiva-yard |
| T-0021 | 12 (the flood closed the bridge) | game-flight-bridge |
| T-0033 | 1 (the challah came out golden) | challah-on-shabbos-tray |
| T-0033 | 9 (the tower of blocks) | core-math-ops0405-today |
| T-0040 | 2 (the Chesed Run) | read-lit-relay-race |
| T-0040 | 4 (a fallen tree cut the power) | g7-essay-storm-branch |
| T-0040 | 7 (the flood reports) | game-river-open-2 |
| T-0040 | 9 (a branch fell on the wire) | g7-essay-storm-branch |
| T-0041 | 9 (the fish tank) | aquarium-with-plants |
| T-0050 | 1 (the bake sale) | lang-mech7-chesed-sale |
| T-0050 | 4 (Zeidy fixed old clocks) | g3-clock-c2 |
| T-0050 | 7 (a pizza left on the bus) | cheese-pizza-basil |
| T-0050 | 8 (kind to the new boy) | g7-lit-new-boy-seat |

## Proof
- g2-math-pv.js with `G2ONLY` set to the 7 pages gave FAILS 0 and 14 ok: every lesson reaches Done at 1366 (3 stars) and at 390 with misses (2 stars).
- I looked at the screens of t0021 at 1366. Watch me prove it now shows the snowy shul, and its practice screens show the hot yard and the flooded bridge. The stand-in now shows only on twins with no picture. Pictures are not stored.

## Still waiting for art (no library picture fits; new pictures are needed through the art queue: docs/art-orders/QUEUE.md, ordered by the image account; nothing ordered here)
These twins keep the storybook stand-in. LOOK-RR19's feel-3 finding is only partly fixed until they have pictures:
- T-0005 twin 1: The dentist picked up the drill. Moishy gripped the arms of the chair. His knuckles turned white.
- T-0005 twin 3: “Did you lock the back door?” Abba asked. Ima was already putting on her coat. “I think so,” she said, but she went back to check.
- T-0005 twin 4: Chaim sat alone at the edge of the field. The other boys were picking teams. Nobody had called his name in three days.
- T-0005 twin 5: Shloimy looked at the last slice of cake for a long time. Then he pushed the plate toward his little brother. “You have it,” he said. “You didn't get 
- T-0005 twin 6: Before the race, Akiva tied his little brother's sneakers twice. “You're the fastest runner I know,” he told him. He walked him all the way to the sta
- T-0005 twin 7: Mordy's hands shook as he stood up to lein. He read the first pasuk slowly. By the last pasuk, his voice rang out across the shul.
- T-0005 twin 8: All week, Abba listened to the weather on the radio. Twice a night, he went out to look at the river. He moved the sefarim to the top shelf.
- T-0005 twin 9: Nachum was afraid of deep water. At camp, his legs shook on the diving board. He held his nose and jumped anyway.
- T-0005 twin 10: A blue umbrella hung on the coat rack in shul. It was there after Maariv. A tall man looked at it and frowned, then walked out into the rain.
- T-0005 twin 11: A small boy stood by the bakery door, holding a coin. He read the prices on the board. Then he looked at his coin and slowly put it back in his pocket
- T-0005 twin 12: The window was broken, and a baseball lay on the rug. Outside, Yanky stood holding a bat. His cap was pulled low, and he would not look at the house.
- T-0014 twin 1: Mendy's uncle kept a small wooden box on the top shelf of the shed. Every year he took down the sukkah boards and the lights, but never the box. When 
- T-0014 twin 2: Dov's model bridge had to hold ten books by Friday. His cousin said, "Just glue a steel ruler under it. It will hold anything, and your teacher will n
- T-0014 twin 3: Reb Shlomo is writing a sefer Torah for the shul. His notebook has one line for each morning, going back four years. He never writes a second line on 
- T-0014 twin 4: Yaakov's cousin offered him last year's answers for the Chumash test. Yaakov thought about the easy mark. Then he gave the paper back and opened his o
- T-0014 twin 6: Rabbi Klein watched Eli rush through his Mishnah review. "Slow down," he said. "Learning it once with care is quicker than learning it three times in 
- T-0014 twin 8: When Moshe began the violin, he wanted to play songs on the first day. His teacher gave him only scales for a month. Now Moshe plays at every family s
- T-0021 twin 1: Dovid always rode his bike to shul. After the ice storm, the road was like glass. His bike slid sideways at the first corner. He got off and walked it
- T-0021 twin 3: Eli pushed on the shed door, but it would not move. All week, rain had soaked the old wood. Then a cold night had frozen it solid.
- T-0021 twin 4: Yehuda lay on his stomach on the frozen pond and reached for the little boys' lost ball. It took a long time. His gloves were soaked, and his face was
- T-0021 twin 5: Chaim's class trip was set for Sunday. But the bus company canceled all trips because of the storm. So the boys stayed in their classroom and played b
- T-0021 twin 6: Shmuel's bus would leave at 5:00. It was 4:50. The bus stop was a fifteen-minute walk through the mud.
- T-0021 twin 7: Noam sat alone at the end of the lunch table. He did not say a word. Yosef's own table was loud and had an empty seat. Yosef picked up his tray and wa
- T-0021 twin 8: The first snow fell on the camp overnight. In the morning, the lake and the fields were silent. Even a woodpecker tapping far away sounded clear.
- T-0021 twin 9: Yankel's team lost the final game in pouring rain. The boys walked slowly off the wet field. Then the coach handed out hot cocoa under his big umbrell
- T-0021 twin 13: The bungalow colony's shul had no roof yet, and it rained all Shabbos morning. So the men brought their siddurim into Reb Yaakov's big dining room. Th
- T-0033 twin 2: Shloimy climbs the ladder with the last branches for the sukkah roof. He reaches for the top. The ladder shakes. It shakes again. (End of Scene 1)
- T-0033 twin 3: End of Scene 1: The ladder shakes. It shakes again. Start of Scene 2: SHLOIMY: Abba, one leg of the ladder is on a rock! ABBA: Hold on. I'll move it t
- T-0033 twin 4: The bus to camp broke down on the highway. The boys waited three hours in the hot sun. They missed the first swim and the welcome barbecue.
- T-0033 twin 5: After Shloimy's scare, Abba bought a ladder with wide rubber feet. Now every family on the block borrows it for their sukkah.
- T-0033 twin 6: The shofar sounds on Rosh Hashanah morning. The shul is full and still. Then home we walk, past every tree, and up the little hill.
- T-0033 twin 7: From the top of the hill, we see the lake, so small and far and blue. We run down fast, and with a splash, we jump in, shoes and all!
- T-0033 twin 8: The snow came down, the roads were closed, the bakery was bare. But Mr. Stein knocked on our door with challah, two, to share.
- T-0033 twin 10: All week the rain came pouring down. We could not play outside. But Friday, sun! The puddles shone, and out we ran with pride.
- T-0040 twin 1: Coach Levi wrote about the big game: The gym was packed with fathers. We started slow. In the second half we changed our defense, and our boys stopped
- T-0040 twin 3: Dear Bubby, I made the hockey team! The tryout was hard, and I fell twice. Ima says you can come to my first game.
- T-0040 twin 5: The weather report: “The storm did not cause any floods in the city.” Dovid's text to his Zeidy: “Our basement stayed dry!”
- T-0040 twin 6: Moshe needs to know how many homes lost power. Yaakov wrote: “Our whole street went dark.” The electric company wrote: “3,000 homes lost power.”
- T-0040 twin 8: Account A, a man's memory: I was eight when the big snow came. It was so deep that Abba could not open our door. On Tuesday the plows finally reached 
- T-0041 twin 1: Shimmy wrote: Should our class trip be to the zoo or the science museum? Dovi wants the zoo. I want the museum. Dovi has good reasons, so I will tell 
- T-0041 twin 2: Dovi wrote: The zoo is cheaper. A zoo ticket costs $8, and the museum costs $15. It also has a picnic area for lunch. And it is open late on Sundays.
- T-0041 twin 3: Shimmy wrote: Dovi is right about one thing. The museum costs more to get in. So we should go on a Sunday, when it costs less.
- T-0041 twin 4: Dovi wrote: Second, the zoo teaches us about Hashem's creatures. Last year Rabbi Weiss's class went, and they wrote twenty pages about animals.
- T-0041 twin 5: Dovi wrote: The museum is boring. Everyone falls asleep there. The zoo has 400 kinds of animals. A zoo ticket costs only $8.
- T-0041 twin 6: Shimmy wrote: Dovi says the zoo is cheaper. But I called the museum. On Sundays, a ticket costs only $9.
- T-0041 twin 7: Dovi wrote: Some will say the zoo is too far. It is farther, yes. But the bus ride is only 20 minutes, and we can daven Mincha there.
- T-0041 twin 8: Some say the shul's new clock should not ring on the hour, because a bell will bother people who are learning. I disagree. The bell rings only once, s
- T-0050 twin 2: Mendel's alarm rang at five. He had slept three hours, and a huge pile of homework sat on his desk. “Wonderful,” he groaned. “My favorite way to start
- T-0050 twin 3: The camp play was called Final Bow. It was the last night of the summer. After the play, the boys bowed, then packed their bags for home.
- T-0050 twin 5: On the first day of camp, the counselor said, “Leave it better than you found it.” He meant the bunk. On the last day, he said it again as the boys le
- T-0050 twin 6: Shuey groaned, “You sound just like my grandfather.” Dov smiled and bowed. “Thank you. Your grandfather is a very smart man.”
- T-0050 twin 9: Yanky told a joke at the Chanukah party: “Why did the baker quit making donuts? He got tired of the hole business.” Everyone groaned and laughed.
Review seat REV-FIX-RR19-ART is free (a fresh look as a boy). I do not self-clear.

## Round 2 (2026-12-25): REV-FIX-RR19-ART MUST-1 fixed, exact (see the MONDAY post)
- MUST-1: 3CC's RR19-ART-DOUGH.patch applied as given (18c646495): T-0014 twin 9 ("Yitzy ... alone") has no library picture again; the picture showed him with others. rr2stage.js gives the same pages. Robot t0014 + t0021: FAILS 0, OK 4.
- The 53 twins with no fair picture (the 52 above plus that one) are a numbered order: `docs/art-orders/RR19-TWINS.md` (RR19-TWINS-1..53, `rr-twin-t00NN-<what>.webp`, 1100x620). Each prompt shows the story's place, never the answer to its question (6 rewritten for that). No file name or story is in RR-TWINS.md or art/pics. Not emailed, not generated.
- SHOULDs (loose fits; t0040 storm branch used twice) are left for the art: those twins get their own pictures in the order.
- RR19-ART.patch regenerated against the board (14 lesson files + the order file).

Review seat REV-FIX-RR19-ART-2 is free. I do not self-clear.

## Round 3 (2026-12-25): the order brief made neutral (Dot QA, MONDAY 07:32 ET)
- The twin's picture shows beside its question before he answers (rd-room.js: askItem and "Watch me prove it"), so a picture may show only the place, never the answer or a wrong choice.
- Dot's rows fixed: 18 (no flat bread), 19 (stands at a corner, no shul ahead), 20 (no ice on the door), 27 (rainy colony, no minyan in a home), 28 (no rock, no father), 31 (one sukkah, no rubber feet up close), 32 (an empty street and hill, no walk home), 44 (one boy writing at home, no other class), 52 (two boys talking, no bow). Row 21 stays (story, not an answer).
- My own recheck of all 53 (each prompt against its question and its three choices) fixed 10 more: 2, 9, 23, 25, 26, 29, 36, 38, 39, 40.
- File names, sizes and numbering unchanged; still not emailed, not generated. Independent recheck seat REV-RR19-TWINS-BRIEF free. I do not self-clear.
