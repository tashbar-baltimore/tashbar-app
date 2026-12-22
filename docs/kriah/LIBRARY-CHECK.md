# Kriyah Kingdom library: the letter-by-letter check (LIB seat, written by kriah-site/tools/library-table.js)

Every word in every little book (`kriah-site/public/library.js`). Columns: the word; its letters and nekudos as the program reads them, mark by mark; the steps a boy must read right before the line can show; the sound written for the grown-up. `node kriah-site/tests/check-library.js` spells every word back from its own letters and nekudos (Ashkenazi: Kometz aw, Tzeirei ay, Cholam o, Suf s) and fails on any difference; it runs in GitHub's static checks.

How it was checked (2026-12-16): each word read by eye, letter by letter and nekudah by nekudah, against the spelled-back sound; each meaning checked; no made-up words (every word is real Hebrew), so none can spell something unpleasant; the English sounds checked too (בַּד "bad" and גַּג "gag" were left out for that reason).

## 1. Short words

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. garden, fish, hand | גַּן | Gimmel, Nun sofis | pasach | closed | gan |
|  | דָּג | Daled, Gimmel | kometz | closed | dawg |
|  | יָד | Yud, Daled | kometz | closed | yawd |
| 2. candle, tree, spoon | נֵר | Nun, Reish | tzeirei | closed | nayr |
|  | עֵץ | Ayin, Tzadik sofis | tzeirei | closed | aytz |
|  | כַּף | Kaf, Fei sofis | pasach | closed | kaf |
| 3. basket, sea, holiday | סַל | Samech, Lamed | pasach | closed | sal |
|  | יָם | Yud, Mem sofis | kometz | closed | yawm |
|  | חַג | Ches, Gimmel | pasach | closed | chag |
| 4. heart, son, name | לֵב | Lamed, Veis | tzeirei | closed | layv |
|  | בֵּן | Beis, Nun sofis | tzeirei | closed | bayn |
|  | שֵׁם | Shin, Mem sofis | tzeirei | closed | shaym |
| 5. cold, hot, also | קַר | Kuf, Reish | pasach | closed | kar |
|  | חַם | Ches, Mem sofis | pasach | closed | cham |
|  | גַּם | Gimmel, Mem sofis | pasach | closed | gam |
| 6. father, nation, only | אָב | Alef, Veis | kometz | closed | awv |
|  | עַם | Ayin, Mem sofis | pasach | closed | am |
|  | רַק | Reish, Kuf | pasach | closed | rak |
| 7. page, can, sharp | דַּף | Daled, Fei sofis | pasach | closed | daf |
|  | פַּח | Pei, Ches | pasach | closed | pach |
|  | חַד | Ches, Daled | pasach | closed | chad |
| 8. dew, sack, yes | טַל | Tes, Lamed | pasach | closed | tal |
|  | שַׁק | Shin, Kuf | pasach | closed | shak |
|  | כֵּן | Kaf, Nun sofis | tzeirei | closed | kayn |

## 2. More short words

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. bear, turtle, arrow | דֹּב | Daled, Veis | cholam | closed | dov |
|  | צָב | Tzadik, Veis | kometz | closed | tzawv |
|  | חֵץ | Ches, Tzadik sofis | tzeirei | closed | chaytz |
| 2. a law, heat, cold | חֹק | Ches, Kuf | cholam | closed | chok |
|  | חֹם | Ches, Mem sofis | cholam | closed | chom |
|  | קֹר | Kuf, Reish | cholam | closed | kor |
| 3. miracle, jug, drum | נֵס | Nun, Samech | tzeirei | closed | nays |
|  | פַּךְ | Pei, Chaf sofis | pasach | closed | pach |
|  | תֹּף | Tuf, Fei sofis | cholam | closed | tof |
| 4. there, manna, witness | שָׁם | Shin, Mem sofis | kometz | closed | shawm |
|  | מָן | Mem, Nun sofis | kometz | closed | mawn |
|  | עֵד | Ayin, Daled | tzeirei | closed | ayd |
| 5. tooth, nose, back | שֵׁן | Shin, Nun sofis | tzeirei | closed | shayn |
|  | אַף | Alef, Fei sofis | pasach | closed | af |
|  | גַּב | Gimmel, Veis | pasach | closed | gav |
| 6. wave, rabbi, grace | גַּל | Gimmel, Lamed | pasach | closed | gal |
|  | רַב | Reish, Veis | pasach | closed | rav |
|  | חֵן | Ches, Nun sofis | tzeirei | closed | chayn |

## 3. Two beats

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. thing, gold, white | דָּבָר | Daled, Veis, Reish | kometz | closed, two | daw-vawr |
|  | זָהָב | Zayin, Hei, Veis | kometz | closed, two | zaw-hawv |
|  | לָבָן | Lamed, Veis, Nun sofis | kometz | closed, two | law-vawn |
| 2. milk, camel, river | חָלָב | Ches, Lamed, Veis | kometz | closed, two | chaw-lawv |
|  | גָּמָל | Gimmel, Mem, Lamed | kometz | closed, two | gaw-mawl |
|  | נָהָר | Nun, Hei, Reish | kometz | closed, two | naw-hawr |
| 3. book, boy, dog | סֵפֶר | Samech, Fei, Reish | tzeirei, segol | closed, two | say-fer |
|  | יֶלֶד | Yud, Lamed, Daled | segol | closed, two | ye-led |
|  | כֶּלֶב | Kaf, Lamed, Veis | segol | closed, two | ke-lev |
| 4. bread, money, flag | לֶחֶם | Lamed, Ches, Mem sofis | segol | closed, two | le-chem |
|  | כֶּסֶף | Kaf, Samech, Fei sofis | segol | closed, two | ke-sef |
|  | דֶּגֶל | Daled, Gimmel, Lamed | segol | closed, two | de-gel |
| 5. sun, rain, snow | שֶׁמֶשׁ | Shin, Mem | segol | closed, two | she-mesh |
|  | גֶּשֶׁם | Gimmel, Shin, Mem sofis | segol | closed, two | ge-shem |
|  | שֶׁלֶג | Shin, Lamed, Gimmel | segol | closed, two | she-leg |
| 6. wrote, ate, guarded | כָּתַב | Kaf, Suf, Veis | kometz, pasach | closed, two | kaw-sav |
|  | אָכַל | Alef, Chaf, Lamed | kometz, pasach | closed, two | aw-chal |
|  | שָׁמַר | Shin, Mem, Reish | kometz, pasach | closed, two | shaw-mar |
| 7. water, cloud, groom | מַיִם | Mem, Yud, Mem sofis | pasach, chirik | closed, two | ma-yim |
|  | עָנָן | Ayin, Nun, Nun sofis | kometz | closed, two | aw-nawn |
|  | חָתָן | Ches, Suf, Nun sofis | kometz | closed, two | chaw-sawn |
| 8. land, clothing, vine | אֶרֶץ | Alef, Reish, Tzadik sofis | segol | closed, two | e-retz |
|  | בֶּגֶד | Beis, Gimmel, Daled | segol | closed, two | be-ged |
|  | גֶּפֶן | Gimmel, Fei, Nun sofis | segol | closed, two | ge-fen |

## 4. Crown and king

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. crown, king, old man | כֶּתֶר | Kaf, Suf, Reish | segol | closed, two | ke-ser |
|  | מֶלֶךְ | Mem, Lamed, Chaf sofis | segol | closed, two | me-lech |
|  | זָקֵן | Zayin, Kuf, Nun sofis | kometz, tzeirei | closed, two | zaw-kayn |
| 2. morning, evening, cheder | בֹּקֶר | Beis, Kuf, Reish | cholam, segol | closed, two | bo-ker |
|  | עֶרֶב | Ayin, Reish, Veis | segol | closed, two | e-rev |
|  | חֶדֶר | Ches, Daled, Reish | segol | closed, two | che-der |
| 3. small, wise, honest | קָטָן | Kuf, Tes, Nun sofis | kometz | closed, two | kaw-tawn |
|  | חָכָם | Ches, Chaf, Mem sofis | kometz | closed, two | chaw-chawm |
|  | יָשָׁר | Yud, Shin, Reish | kometz | closed, two | yaw-shawr |
| 4. road, rainbow, flower | דֶּרֶךְ | Daled, Reish, Chaf sofis | segol | closed, two | de-rech |
|  | קֶשֶׁת | Kuf, Shin, Suf | segol | closed, two | ke-shes |
|  | פֶּרַח | Pei, Reish, Ches | segol, pasach | closed, two | pe-rach |
| 5. tent, kohen, chametz | אֹהֶל | Alef, Hei, Lamed | cholam, segol | closed, two | o-hel |
|  | כֹּהֵן | Kaf, Hei, Nun sofis | cholam, tzeirei | closed, two | ko-hayn |
|  | חָמֵץ | Ches, Mem, Tzadik sofis | kometz, tzeirei | closed, two | chaw-maytz |
| 6. eye, ear, tail | עַיִן | Ayin, Yud, Nun sofis | pasach, chirik | closed, two | a-yin |
|  | אֹזֶן | Alef, Zayin, Nun sofis | cholam, segol | closed, two | o-zen |
|  | זָנָב | Zayin, Nun, Veis | kometz | closed, two | zaw-nawv |

## 5. A boy ate bread

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. A boy ate bread. | יֶלֶד | Yud, Lamed, Daled | segol | closed, two | ye-led |
|  | אָכַל | Alef, Chaf, Lamed | kometz, pasach | closed, two | aw-chal |
|  | לֶחֶם | Lamed, Ches, Mem sofis | segol | closed, two | le-chem |
| 2. A boy took a book. | יֶלֶד | Yud, Lamed, Daled | segol | closed, two | ye-led |
|  | לָקַח | Lamed, Kuf, Ches | kometz, pasach | closed, two | law-kach |
|  | סֵפֶר | Samech, Fei, Reish | tzeirei, segol | closed, two | say-fer |
| 3. A father wrote a book. | אָב | Alef, Veis | kometz | closed | awv |
|  | כָּתַב | Kaf, Suf, Veis | kometz, pasach | closed, two | kaw-sav |
|  | סֵפֶר | Samech, Fei, Reish | tzeirei, segol | closed, two | say-fer |
| 4. A dog guarded a house. | כֶּלֶב | Kaf, Lamed, Veis | segol | closed, two | ke-lev |
|  | שָׁמַר | Shin, Mem, Reish | kometz, pasach | closed, two | shaw-mar |
|  | בַּיִת | Beis, Yud, Suf | pasach, chirik | closed, two | ba-yis |
| 5. White snow. | שֶׁלֶג | Shin, Lamed, Gimmel | segol | closed, two | she-leg |
|  | לָבָן | Lamed, Veis, Nun sofis | kometz | closed, two | law-vawn |
| 6. White milk. | חָלָב | Ches, Lamed, Veis | kometz | closed, two | chaw-lawv |
|  | לָבָן | Lamed, Veis, Nun sofis | kometz | closed, two | law-vawn |
| 7. A white cloud. | עָנָן | Ayin, Nun, Nun sofis | kometz | closed, two | aw-nawn |
|  | לָבָן | Lamed, Veis, Nun sofis | kometz | closed, two | law-vawn |
| 8. A lot of rain. | גֶּשֶׁם | Gimmel, Shin, Mem sofis | segol | closed, two | ge-shem |
|  | רַב | Reish, Veis | pasach | closed | rav |

## 6. A wise king

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. A wise king. | מֶלֶךְ | Mem, Lamed, Chaf sofis | segol | closed, two | me-lech |
|  | חָכָם | Ches, Chaf, Mem sofis | kometz | closed, two | chaw-chawm |
| 2. A crown of gold. | כֶּתֶר | Kaf, Suf, Reish | segol | closed, two | ke-ser |
|  | זָהָב | Zayin, Hei, Veis | kometz | closed, two | zaw-hawv |
| 3. A king walked. | מֶלֶךְ | Mem, Lamed, Chaf sofis | segol | closed, two | me-lech |
|  | הָלַךְ | Hei, Lamed, Chaf sofis | kometz, pasach | closed, two | haw-lach |
| 4. An old man sat. | זָקֵן | Zayin, Kuf, Nun sofis | kometz, tzeirei | closed, two | zaw-kayn |
|  | יָשַׁב | Yud, Shin, Veis | kometz, pasach | closed, two | yaw-shav |
| 5. A small boy. | יֶלֶד | Yud, Lamed, Daled | segol | closed, two | ye-led |
|  | קָטָן | Kuf, Tes, Nun sofis | kometz | closed, two | kaw-tawn |
| 6. A white flower. | פֶּרַח | Pei, Reish, Ches | segol, pasach | closed, two | pe-rach |
|  | לָבָן | Lamed, Veis, Nun sofis | kometz | closed, two | law-vawn |
| 7. An old kohen. | כֹּהֵן | Kaf, Hei, Nun sofis | cholam, tzeirei | closed, two | ko-hayn |
|  | זָקֵן | Zayin, Kuf, Nun sofis | kometz, tzeirei | closed, two | zaw-kayn |
| 8. A small room. | חֶדֶר | Ches, Daled, Reish | segol | closed, two | che-der |
|  | קָטָן | Kuf, Tes, Nun sofis | kometz | closed, two | kaw-tawn |

## 7. In the garden

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. A boy in a garden. | יֶלֶד | Yud, Lamed, Daled | segol | closed, two | ye-led |
|  | בְּגַן | Beis, Gimmel, Nun sofis | pasach | sheva, closed | b'gan |
| 2. A fish in water. | דָּג | Daled, Gimmel | kometz | closed | dawg |
|  | בְּמַיִם | Beis, Mem, Yud, Mem sofis | pasach, chirik | sheva, closed, two | b'ma-yim |
| 3. Bread and fish. | לֶחֶם | Lamed, Ches, Mem sofis | segol | closed, two | le-chem |
|  | וְדָג | Vov, Daled, Gimmel | kometz | sheva, closed | v'dawg |
| 4. A book for a boy. | סֵפֶר | Samech, Fei, Reish | tzeirei, segol | closed, two | say-fer |
|  | לְיֶלֶד | Lamed, Yud, Daled | segol | sheva, closed, two | l'ye-led |
| 5. Gold and silver. | זָהָב | Zayin, Hei, Veis | kometz | closed, two | zaw-hawv |
|  | וְכֶסֶף | Vov, Chaf, Samech, Fei sofis | segol | sheva, closed, two | v'che-sef |
| 6. Rain and snow. | גֶּשֶׁם | Gimmel, Shin, Mem sofis | segol | closed, two | ge-shem |
|  | וְשֶׁלֶג | Vov, Shin, Lamed, Gimmel | segol | sheva, closed, two | v'she-leg |
| 7. Hand in hand. | יָד | Yud, Daled | kometz | closed | yawd |
|  | בְּיָד | Beis, Yud, Daled | kometz | sheva, closed | b'yawd |
| 8. A father and a son. | אָב | Alef, Veis | kometz | closed | awv |
|  | וּבֵן | Veis, Nun sofis | shuruk, tzeirei | vav, closed, two | oo-vayn |

## 8. A good day

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. A good day. | יוֹם | Yud, Mem sofis | cholam | vav, closed | yom |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 2. A great light. | אוֹר | Alef, Reish | cholam | vav, closed | or |
|  | גָּדוֹל | Gimmel, Daled, Lamed | kometz, cholam | vav, closed, two | gaw-dol |
| 3. A big horse. | סוּס | Samech | shuruk | closed | soos |
|  | גָּדוֹל | Gimmel, Daled, Lamed | kometz, cholam | vav, closed, two | gaw-dol |
| 4. A good boy. | יֶלֶד | Yud, Lamed, Daled | segol | closed, two | ye-led |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 5. Good bread. | לֶחֶם | Lamed, Ches, Mem sofis | segol | closed, two | le-chem |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 6. A white thread. | חוּט | Ches, Tes | shuruk | closed | choot |
|  | לָבָן | Lamed, Veis, Nun sofis | kometz | closed, two | law-vawn |
| 7. A big market. | שׁוּק | Shin, Kuf | shuruk | closed | shook |
|  | גָּדוֹל | Gimmel, Daled, Lamed | kometz, cholam | vav, closed, two | gaw-dol |
| 8. A good uncle. | דּוֹד | Daled | cholam | vav, closed | dod |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |

## 9. Around the house

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. A school (a house of books). | בֵּית | Beis, Suf | tzeirei | yud, closed | bays |
|  | סֵפֶר | Samech, Fei, Reish | tzeirei, segol | closed, two | say-fer |
| 2. A white wall. | קִיר | Kuf, Reish | chirik | yud, closed | keer |
|  | לָבָן | Lamed, Veis, Nun sofis | kometz | closed, two | law-vawn |
| 3. A pot of milk. | סִיר | Samech, Reish | chirik | yud, closed | seer |
|  | חָלָב | Ches, Lamed, Veis | kometz | closed, two | chaw-lawv |
| 4. A heavy bag. | תִּיק | Tuf, Kuf | chirik | yud, closed | teek |
|  | כָּבֵד | Kaf, Veis, Daled | kometz, tzeirei | closed, two | kaw-vayd |
| 5. A good song. | שִׁיר | Shin, Reish | chirik | yud, closed | sheer |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 6. A big home. | דִּירָה | Daled, Reish, Hei | chirik, kometz | yud, quiet, two | dee-raw |
|  | גְּדוֹלָה | Gimmel, Daled, Lamed, Hei | cholam, kometz | sheva, vav, quiet, two | g'do-law |
| 7. A white egg. | בֵּיצָה | Beis, Tzadik, Hei | tzeirei, kometz | yud, quiet, two | bay-tzaw |
|  | לְבָנָה | Lamed, Veis, Nun, Hei | kometz | sheva, quiet, two | l'vaw-naw |
| 8. A pretty field. | שָׂדֶה | Sin, Daled, Hei | kometz, segol | quiet, two | saw-deh |
|  | יָפֶה | Yud, Fei, Hei | kometz, segol | quiet, two | yaw-feh |

## 10. In the palace

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. A big tower. | מִגְדָּל | Mem, Gimmel, Daled, Lamed | chirik, kometz | sheva2, closed, two | mig-dawl |
|  | גָּדוֹל | Gimmel, Daled, Lamed | kometz, cholam | vav, closed, two | gaw-dol |
| 2. A king's palace. | אַרְמוֹן | Alef, Reish, Mem, Nun sofis | pasach, cholam | sheva2, vav, closed, two | ar-mon |
|  | מֶלֶךְ | Mem, Lamed, Chaf sofis | segol | closed, two | me-lech |
| 3. A long table. | שֻׁלְחָן | Shin, Lamed, Ches, Nun sofis | kubutz, kometz | sheva2, closed, two | shool-chawn |
|  | אָרֹךְ | Alef, Reish, Chaf sofis | kometz, cholam | closed, two | aw-roch |
| 4. A bottle of water. | בַּקְבּוּק | Beis, Kuf | pasach, shuruk | sheva2, closed, two | bak-book |
|  | מַיִם | Mem, Yud, Mem sofis | pasach, chirik | closed, two | ma-yim |
| 5. A white notebook. | מַחְבֶּרֶת | Mem, Ches, Beis, Reish, Suf | pasach, segol | sheva2, closed, two, long | mach-be-res |
|  | לְבָנָה | Lamed, Veis, Nun, Hei | kometz | sheva, quiet, two | l'vaw-naw |
| 6. A great joy. | שִׂמְחָה | Sin, Mem, Ches, Hei | chirik, kometz | sheva2, quiet, two | sim-chaw |
|  | גְּדוֹלָה | Gimmel, Daled, Lamed, Hei | cholam, kometz | sheva, vav, quiet, two | g'do-law |
| 7. A good family. | מִשְׁפָּחָה | Mem, Shin, Pei, Ches, Hei | chirik, kometz | sheva2, quiet, two, long | mish-paw-chaw |
|  | טוֹבָה | Tes, Veis, Hei | cholam, kometz | vav, quiet, two | to-vaw |
| 8. A great mitzvah. | מִצְוָה | Mem, Tzadik, Vov, Hei | chirik, kometz | sheva2, quiet, two | mitz-vaw |
|  | גְּדוֹלָה | Gimmel, Daled, Lamed, Hei | cholam, kometz | sheva, vav, quiet, two | g'do-law |

## 11. Good words

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. Good morning. | בֹּקֶר | Beis, Kuf, Reish | cholam, segol | closed, two | bo-ker |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 2. Good evening. | עֶרֶב | Ayin, Reish, Veis | segol | closed, two | e-rev |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 3. I am a boy. | אֲנִי | Alef, Nun | chirik | chataf, yud, two | a-nee |
|  | יֶלֶד | Yud, Lamed, Daled | segol | closed, two | ye-led |
| 4. Thank you very much. | תּוֹדָה | Tuf, Daled, Hei | cholam, kometz | vav, quiet, two | to-daw |
|  | רַבָּה | Reish, Beis, Hei | pasach, kometz | dagesh, quiet, two | rab-baw |
| 5. Mazal tov. | מַזָּל | Mem, Zayin, Lamed | pasach, kometz | dagesh, closed, two | maz-zawl |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 6. A good year. | שָׁנָה | Shin, Nun, Hei | kometz | quiet, two | shaw-naw |
|  | טוֹבָה | Tes, Veis, Hei | cholam, kometz | vav, quiet, two | to-vaw |
| 7. A happy Yom Tov. | חַג | Ches, Gimmel | pasach | closed | chag |
|  | שָׂמֵחַ | Sin, Mem, Ches | kometz, tzeirei, pasach | endpasach, two, long | saw-may-ach |
| 8. A full recovery (get well). | רְפוּאָה | Reish, Fei, Alef, Hei | shuruk, kometz | sheva, quiet, two | r'foo-aw |
|  | שְׁלֵמָה | Shin, Lamed, Mem, Hei | tzeirei, kometz | sheva, quiet, two | sh'lay-maw |

## 12. Many things

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. Beautiful books. | סְפָרִים | Samech, Fei, Reish, Mem sofis | kometz, chirik | sheva, yud, closed, two | s'faw-reem |
|  | יָפִים | Yud, Fei, Mem sofis | kometz, chirik | yud, closed, two | yaw-feem |
| 2. White flowers. | פְּרָחִים | Pei, Reish, Ches, Mem sofis | kometz, chirik | sheva, yud, closed, two | p'raw-cheem |
|  | לְבָנִים | Lamed, Veis, Nun, Mem sofis | kometz, chirik | sheva, yud, closed, two | l'vaw-neem |
| 3. Good boys. | יְלָדִים | Yud, Lamed, Daled, Mem sofis | kometz, chirik | sheva, yud, closed, two | y'law-deem |
|  | טוֹבִים | Tes, Veis, Mem sofis | cholam, chirik | vav, yud, closed, two | to-veem |
| 4. Kings are coming. | מְלָכִים | Mem, Lamed, Chaf, Mem sofis | kometz, chirik | sheva, yud, closed, two | m'law-cheem |
|  | בָּאִים | Beis, Alef, Mem sofis | kometz, chirik | yud, closed, two | baw-eem |
| 5. I have two books. | יֵשׁ | Yud, Shin | tzeirei | closed | yaysh |
|  | לִי | Lamed | chirik | yud | lee |
|  | שְׁנֵי | Shin, Nun | tzeirei | sheva, yud | sh'nay |
|  | סְפָרִים | Samech, Fei, Reish, Mem sofis | kometz, chirik | sheva, yud, closed, two | s'faw-reem |
| 6. There are flowers there. | שָׁם | Shin, Mem sofis | kometz | closed | shawm |
|  | יֵשׁ | Yud, Shin | tzeirei | closed | yaysh |
|  | פְּרָחִים | Pei, Reish, Ches, Mem sofis | kometz, chirik | sheva, yud, closed, two | p'raw-cheem |
| 7. I have a house too. | גַּם | Gimmel, Mem sofis | pasach | closed | gam |
|  | לִי | Lamed | chirik | yud | lee |
|  | יֵשׁ | Yud, Shin | tzeirei | closed | yaysh |
|  | בַּיִת | Beis, Yud, Suf | pasach, chirik | closed, two | ba-yis |
| 8. Boys are singing. | יְלָדִים | Yud, Lamed, Daled, Mem sofis | kometz, chirik | sheva, yud, closed, two | y'law-deem |
|  | שָׁרִים | Shin, Reish, Mem sofis | kometz, chirik | yud, closed, two | shaw-reem |

## 13. Good friends

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. I sing. | אֲנִי | Alef, Nun | chirik | chataf, yud, two | a-nee |
|  | שָׁר | Shin, Reish | kometz | closed | shawr |
| 2. We are friends. | אֲנַחְנוּ | Alef, Nun, Ches | pasach, shuruk | chataf, sheva2, two, long | a-nach-noo |
|  | חֲבֵרִים | Ches, Veis, Reish, Mem sofis | tzeirei, chirik | chataf, yud, closed, two, long | cha-vay-reem |
| 3. A donkey on the mountain. | חֲמוֹר | Ches, Mem, Reish | cholam | chataf, vav, closed, two | cha-mor |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | הָהָר | Hei, Reish | kometz | closed, two | haw-hawr |
| 4. Stones on the ground. | אֲבָנִים | Alef, Veis, Nun, Mem sofis | kometz, chirik | chataf, yud, closed, two, long | a-vaw-neem |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | הָאֲדָמָה | Hei, Alef, Daled, Mem | kometz | chataf, quiet, two, long | haw-a-daw-maw |
| 5. There are clouds. | יֵשׁ | Yud, Shin | tzeirei | closed | yaysh |
|  | עֲנָנִים | Ayin, Nun, Mem sofis | kometz, chirik | chataf, yud, closed, two, long | a-naw-neem |
| 6. A true word. | דְּבַר | Daled, Veis, Reish | pasach | sheva, closed | d'var |
|  | אֱמֶת | Alef, Mem, Suf | segol | chataf, closed, two | e-mes |
| 7. A good dream. | חֲלוֹם | Ches, Lamed, Mem sofis | cholam | chataf, vav, closed, two | cha-lom |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 8. I love to learn. | אֲנִי | Alef, Nun | chirik | chataf, yud, two | a-nee |
|  | אוֹהֵב | Alef, Hei, Veis | cholam, tzeirei | vav, closed, two | o-hayv |
|  | לִלְמֹד | Lamed, Mem, Daled | chirik, cholam | sheva2, closed, two | lil-mod |

## 14. In the sukkah

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. Father and Grandfather. | אַבָּא | Alef, Beis | pasach, kometz | dagesh, quiet, two | ab-baw |
|  | וְסַבָּא | Vov, Samech, Beis, Alef | pasach, kometz | sheva, dagesh, quiet, two | v'sab-baw |
| 2. Challah for Shabbos. | חַלָּה | Ches, Lamed, Hei | pasach, kometz | dagesh, quiet, two | chal-law |
|  | לְשַׁבָּת | Lamed, Shin, Beis, Suf | pasach, kometz | sheva, dagesh, closed, two | l'shab-baws |
| 3. A beautiful sukkah. | סֻכָּה | Samech, Kaf, Hei | kubutz, kometz | dagesh, quiet, two | sook-kaw |
|  | יָפָה | Yud, Fei, Hei | kometz | quiet, two | yaw-faw |
| 4. Father is in the sukkah. | אַבָּא | Alef, Beis | pasach, kometz | dagesh, quiet, two | ab-baw |
|  | בַּסֻּכָּה | Beis, Samech, Kaf, Hei | pasach, kubutz, kometz | dagesh, quiet, two, long | bas-sook-kaw |
| 5. A chair for Grandfather. | כִּסֵּא | Kaf, Samech, Alef | chirik, tzeirei | dagesh, quiet, two | kis-say |
|  | לְסַבָּא | Lamed, Samech, Beis, Alef | pasach, kometz | sheva, dagesh, quiet, two | l'sab-baw |
| 6. A gift for Grandfather. | מַתָּנָה | Mem, Tuf, Nun, Hei | pasach, kometz | dagesh, quiet, two, long | mat-taw-naw |
|  | לְסַבָּא | Lamed, Samech, Beis, Alef | pasach, kometz | sheva, dagesh, quiet, two | l'sab-baw |
| 7. A big ball. | כַּדּוּר | Kaf, Daled, Reish | pasach, shuruk | dagesh, closed, two | kad-door |
|  | גָּדוֹל | Gimmel, Daled, Lamed | kometz, cholam | vav, closed, two | gaw-dol |
| 8. The gardener is in the garden. | הַגַּנָּן | Hei, Gimmel, Nun, Nun sofis | pasach, kometz | dagesh, closed, two, long | hag-gan-nawn |
|  | בַּגַּן | Beis, Gimmel, Nun sofis | pasach | dagesh, closed, two | bag-gan |

## 15. A happy boy

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. A big moon. | יָרֵחַ | Yud, Reish, Ches | kometz, tzeirei, pasach | endpasach, two, long | yaw-ray-ach |
|  | גָּדוֹל | Gimmel, Daled, Lamed | kometz, cholam | vav, closed, two | gaw-dol |
| 2. A good apple. | תַּפּוּחַ | Tuf, Pei, Ches | pasach, shuruk | dagesh, endpasach, two, long | tap-poo-ach |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 3. A cold wind. | רוּחַ | Reish, Ches | shuruk, pasach | endpasach, two | roo-ach |
|  | קָרָה | Kuf, Reish, Hei | kometz | quiet, two | kaw-raw |
| 4. I am happy. | אֲנִי | Alef, Nun | chirik | chataf, yud, two | a-nee |
|  | שָׂמֵחַ | Sin, Mem, Ches | kometz, tzeirei, pasach | endpasach, two, long | saw-may-ach |
| 5. A happy boy. | יֶלֶד | Yud, Lamed, Daled | segol | closed, two | ye-led |
|  | שָׂמֵחַ | Sin, Mem, Ches | kometz, tzeirei, pasach | endpasach, two, long | saw-may-ach |
| 6. The gate is open. | הַשַּׁעַר | Hei, Shin, Ayin, Reish | pasach | dagesh, closed, two, long | hash-sha-ar |
|  | פָּתוּחַ | Pei, Suf, Ches | kometz, shuruk, pasach | endpasach, two, long | paw-soo-ach |
| 7. A good smell. | רֵיחַ | Reish, Ches | tzeirei, pasach | yud, endpasach, two | ray-ach |
|  | טוֹב | Tes, Veis | cholam | vav, closed | tov |
| 8. A board on the wall. | לוּחַ | Lamed, Ches | shuruk, pasach | endpasach, two | loo-ach |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | הַקִּיר | Hei, Kuf, Reish | pasach, chirik | dagesh, yud, closed, two | hak-keer |

## 16. Shabbos table (kodesh: for the rebbe to check)

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. Good Shabbos. | שַׁבָּת | Shin, Beis, Suf | pasach, kometz | dagesh, closed, two | shab-baws |
|  | שָׁלוֹם | Shin, Lamed, Mem sofis | kometz, cholam | vav, closed, two | shaw-lom |
| 2. Shabbos candles. | נֵרוֹת | Nun, Reish, Suf | tzeirei, cholam | vav, closed, two | nay-ros |
|  | שַׁבָּת | Shin, Beis, Suf | pasach, kometz | dagesh, closed, two | shab-baws |
| 3. A cup of wine. | כּוֹס | Kaf, Samech | cholam | vav, closed | kos |
|  | יַיִן | Yud, Nun sofis | pasach, chirik | closed, two | ya-yin |
| 4. Kiddush on the wine. | קִדּוּשׁ | Kuf, Daled, Shin | chirik, shuruk | dagesh, closed, two | kid-doosh |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | הַיַּיִן | Hei, Yud, Nun sofis | pasach, chirik | dagesh, closed, two, long | ha-ya-yin |
| 5. Challah and wine. | חַלָּה | Ches, Lamed, Hei | pasach, kometz | dagesh, quiet, two | chal-law |
|  | וְיַיִן | Vov, Yud, Nun sofis | pasach, chirik | sheva, closed, two | v'ya-yin |
| 6. Fish and meat. | דָּגִים | Daled, Gimmel, Mem sofis | kometz, chirik | yud, closed, two | daw-geem |
|  | וּבָשָׂר | Veis, Sin, Reish | shuruk, kometz | vav, closed, two, long | oo-vaw-sawr |
| 7. Zemiros (Shabbos songs). | זְמִירוֹת | Zayin, Mem, Reish, Suf | chirik, cholam | sheva, yud, vav, closed, two | z'mee-ros |
| 8. Abba says the bracha. | אַבָּא | Alef, Beis | pasach, kometz | dagesh, quiet, two | ab-baw |
|  | מְבָרֵךְ | Mem, Veis, Reish, Chaf sofis | kometz, tzeirei | sheva, closed, two | m'vaw-raych |

## 17. Brachos on food (kodesh: for the rebbe to check)

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. Blessed are You, Hashem our G-d, King of the world, | בָּרוּךְ | Beis, Reish, Chaf sofis | kometz, shuruk | closed, two | baw-rooch |
|  | אַתָּה | Alef, Tuf, Hei | pasach, kometz | dagesh, quiet, two | a-taw |
|  | ה׳ |  |  | siddur | (Hashem) |
|  | אֱלֹקֵינוּ | Alef, Lamed, Kuf, Nun | cholam, tzeirei, shuruk | chataf, yud, two, long | e-lo-kay-noo |
|  | מֶלֶךְ | Mem, Lamed, Chaf sofis | segol | closed, two | me-lech |
|  | הָעוֹלָם | Hei, Ayin, Lamed, Mem sofis | kometz, cholam | vav, closed, two, long | haw-o-lawm |
| 2. who brings bread out of the ground. (bread) | הַמּוֹצִיא | Hei, Mem, Tzadik, Alef | pasach, cholam, chirik | dagesh, vav, yud, quiet, two, long | ha-mo-tzee |
|  | לֶחֶם | Lamed, Ches, Mem sofis | segol | closed, two | le-chem |
|  | מִן | Mem, Nun sofis | chirik | closed | min |
|  | הָאָרֶץ | Hei, Alef, Reish, Tzadik sofis | kometz, segol | closed, two, long | haw-aw-retz |
| 3. who creates kinds of food. (cake, crackers) | בּוֹרֵא | Beis, Reish, Alef | cholam, tzeirei | vav, quiet, two | bo-ray |
|  | מִינֵי | Mem, Nun | chirik, tzeirei | yud, two | mee-nay |
|  | מְזוֹנוֹת | Mem, Zayin, Nun, Suf | cholam | sheva, vav, closed, two | m'zo-nos |
| 4. who creates the fruit of the vine. (wine, grape juice) | בּוֹרֵא | Beis, Reish, Alef | cholam, tzeirei | vav, quiet, two | bo-ray |
|  | פְּרִי | Pei, Reish | chirik | sheva, yud | p'ree |
|  | הַגָּפֶן | Hei, Gimmel, Fei, Nun sofis | pasach, kometz, segol | dagesh, closed, two, long | ha-gaw-fen |
| 5. who creates the fruit of the tree. (apple, orange) | בּוֹרֵא | Beis, Reish, Alef | cholam, tzeirei | vav, quiet, two | bo-ray |
|  | פְּרִי | Pei, Reish | chirik | sheva, yud | p'ree |
|  | הָעֵץ | Hei, Ayin, Tzadik sofis | kometz, tzeirei | closed, two | haw-aytz |
| 6. who creates the fruit of the ground. (potato, banana) | בּוֹרֵא | Beis, Reish, Alef | cholam, tzeirei | vav, quiet, two | bo-ray |
|  | פְּרִי | Pei, Reish | chirik | sheva, yud | p'ree |
|  | הָאֲדָמָה | Hei, Alef, Daled, Mem | kometz | chataf, quiet, two, long | haw-a-daw-maw |
| 7. that everything came to be by His word. (water, candy) | שֶׁהַכֹּל | Shin, Hei, Kaf, Lamed | segol, pasach, cholam | dagesh, closed, two, long | she-ha-kol |
|  | נִהְיָה | Nun, Hei, Yud | chirik, kometz | sheva2, quiet, two | nih-yaw |
|  | בִּדְבָרוֹ | Beis, Daled, Veis, Reish | chirik, kometz, cholam | sheva2, vav, two, long | bid-vaw-ro |

## 18. In the morning (kodesh: for the rebbe to check)

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. I thank You, | מוֹדֶה | Mem, Daled, Hei | cholam, segol | vav, quiet, two | mo-deh |
|  | אֲנִי | Alef, Nun | chirik | chataf, yud, two | a-nee |
|  | לְפָנֶיךָ | Lamed, Fei, Nun, Chaf sofis | kometz, segol | sheva, yud, two, long | l'faw-ne-chaw |
| 2. living and lasting King, | מֶלֶךְ | Mem, Lamed, Chaf sofis | segol | closed, two | me-lech |
|  | חַי | Ches | pasach | yud, phrase | chai |
|  | וְקַיָּם | Vov, Kuf, Yud, Mem sofis | pasach, kometz | sheva, dagesh, closed, two | v'ka-yawm |
| 3. for giving my soul back to me with kindness; | שֶׁהֶחֱזַרְתָּ | Shin, Hei, Ches, Zayin, Reish, Tuf | segol, pasach, kometz | chataf, sheva2, two, long | she-he-che-zar-taw |
|  | בִּי | Beis | chirik | yud | bee |
|  | נִשְׁמָתִי | Nun, Shin, Mem, Suf | chirik, kometz | sheva2, yud, two, long | nish-maw-see |
|  | בְּחֶמְלָה | Beis, Ches, Mem, Lamed, Hei | segol, kometz | sheva, sheva2, quiet, two | b'chem-law |
| 4. great is Your faithfulness. | רַבָּה | Reish, Beis, Hei | pasach, kometz | dagesh, quiet, two | rab-baw |
|  | אֱמוּנָתֶךָ | Alef, Mem, Nun, Suf, Chaf sofis | shuruk, kometz, segol | chataf, two, long | e-moo-naw-se-chaw |
| 5. (Washing hands) who made us holy with His mitzvos | אֲשֶׁר | Alef, Shin, Reish | segol | chataf, closed, two | a-sher |
|  | קִדְּשָׁנוּ | Kuf, Daled, Shin, Nun | chirik, kometz, shuruk | dagesh, sheva2, two, long | kid-d'shaw-noo |
|  | בְּמִצְוֹתָיו | Beis, Mem, Tzadik, Vov, Suf | chirik, cholam, kometz | sheva, sheva2, vav, line, yud, phrase, two, long | b'mitz-vo-sawv |
| 6. and told us to wash our hands. | וְצִוָּנוּ | Vov, Tzadik, Nun | chirik, kometz, shuruk | sheva, dagesh, two, long | v'tzi-vaw-noo |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | נְטִילַת | Nun, Tes, Lamed, Suf | chirik, pasach | sheva, yud, closed, two | n'tee-las |
|  | יָדָיִם | Yud, Daled, Mem sofis | kometz, chirik | closed, two, long | yaw-daw-yim |
| 7. Hear, Yisrael: Hashem is our G-d, Hashem is One. | שְׁמַע | Shin, Mem, Ayin | pasach | sheva, closed | sh'ma |
|  | יִשְׂרָאֵל | Yud, Sin, Reish, Alef, Lamed | chirik, kometz, tzeirei | sheva2, closed, two, long | yis-raw-ayl |
|  | ה׳ |  |  | siddur | (Hashem) |
|  | אֱלֹקֵינוּ | Alef, Lamed, Kuf, Nun | cholam, tzeirei, shuruk | chataf, yud, two, long | e-lo-kay-noo |
|  | ה׳ |  |  | siddur | (Hashem) |
|  | אֶחָד | Alef, Ches, Daled | segol, kometz | closed, two | e-chawd |
| 8. Blessed is the Name of the glory of His kingdom forever and ever. | בָּרוּךְ | Beis, Reish, Chaf sofis | kometz, shuruk | closed, two | baw-rooch |
|  | שֵׁם | Shin, Mem sofis | tzeirei | closed | shaym |
|  | כְּבוֹד | Kaf, Veis, Daled | cholam | sheva, vav, closed | k'vod |
|  | מַלְכוּתוֹ | Mem, Lamed, Chaf, Suf | pasach, shuruk, cholam | sheva2, vav, two, long | mal-choo-so |
|  | לְעוֹלָם | Lamed, Ayin, Mem sofis | cholam, kometz | sheva, vav, closed, two | l'o-lawm |
|  | וָעֶד | Vov, Ayin, Daled | kometz, segol | closed, two | vaw-ed |

## 19. Adon Olam (kodesh: for the rebbe to check)

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. Master of the world, Who reigned | אֲדוֹן | Alef, Daled, Nun sofis | cholam | chataf, vav, closed, two | a-don |
|  | עוֹלָם | Ayin, Lamed, Mem sofis | cholam, kometz | vav, closed, two | o-lawm |
|  | אֲשֶׁר | Alef, Shin, Reish | segol | chataf, closed, two | a-sher |
|  | מָלַךְ | Mem, Lamed, Chaf sofis | kometz, pasach | closed, two | maw-lach |
| 2. before anything was created. | בְּטֶרֶם | Beis, Tes, Reish, Mem sofis | segol | sheva, closed, two | b'te-rem |
|  | כָּל | Kaf, Lamed | kometz | closed, katan | kol |
|  | יְצִיר | Yud, Tzadik, Reish | chirik | sheva, yud, closed | y'tzeer |
|  | נִבְרָא | Nun, Veis, Reish, Alef | chirik, kometz | sheva2, quiet, two | niv-raw |
| 3. When all was made by His will, | לְעֵת | Lamed, Ayin, Suf | tzeirei | sheva, closed | l'ays |
|  | נַעֲשָׂה | Nun, Ayin, Sin, Hei | pasach, kometz | chataf, quiet, two, long | na-a-saw |
|  | בְחֶפְצוֹ | Veis, Ches, Fei, Tzadik | segol, cholam | sheva, sheva2, vav, two | v'chef-tzo |
|  | כֹּל | Kaf, Lamed | cholam | closed | kol |
| 4. then His Name was called King. | אֲזַי | Alef, Zayin | pasach | chataf, yud, phrase, two | a-zai |
|  | מֶלֶךְ | Mem, Lamed, Chaf sofis | segol | closed, two | me-lech |
|  | שְׁמוֹ | Shin, Mem | cholam | sheva, vav | sh'mo |
|  | נִקְרָא | Nun, Kuf, Reish, Alef | chirik, kometz | sheva2, quiet, two | nik-raw |
| 5. And after all is gone, | וְאַחֲרֵי | Vov, Alef, Ches, Reish | pasach, tzeirei | sheva, chataf, yud, two, long | v'a-cha-ray |
|  | כִּכְלוֹת | Kaf, Chaf, Lamed, Suf | chirik, cholam | sheva2, vav, closed, two | kich-los |
|  | הַכֹּל | Hei, Kaf, Lamed | pasach, cholam | dagesh, closed, two | hak-kol |
| 6. He alone, awesome, will reign. | לְבַדּוֹ | Lamed, Veis, Daled | pasach, cholam | sheva, dagesh, vav, two | l'vad-do |
|  | יִמְלוֹךְ | Yud, Mem, Lamed, Chaf sofis | chirik, cholam | sheva2, vav, closed, two | yim-loch |
|  | נוֹרָא | Nun, Reish, Alef | cholam, kometz | vav, quiet, two | no-raw |
| 7. He was, and He is, | וְהוּא | Vov, Hei, Alef | shuruk | sheva, quiet | v'hoo |
|  | הָיָה | Hei, Yud | kometz | quiet, two | haw-yaw |
|  | וְהוּא | Vov, Hei, Alef | shuruk | sheva, quiet | v'hoo |
|  | הֹוֶה | Hei, Vov | cholam, segol | quiet, two | ho-veh |
| 8. and He will be, in glory. | וְהוּא | Vov, Hei, Alef | shuruk | sheva, quiet | v'hoo |
|  | יִהְיֶה | Yud, Hei | chirik, segol | sheva2, quiet, two | yih-yeh |
|  | בְּתִפְאָרָה | Beis, Suf, Fei, Alef, Reish, Hei | chirik, kometz | sheva, sheva2, quiet, two, long | b'sif-aw-raw |

## 20. Morning brachos (kodesh: for the rebbe to check)

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. Blessed are You, Hashem our G-d, King of the world, | בָּרוּךְ | Beis, Reish, Chaf sofis | kometz, shuruk | closed, two | baw-rooch |
|  | אַתָּה | Alef, Tuf, Hei | pasach, kometz | dagesh, quiet, two | at-taw |
|  | ה׳ |  |  | siddur | (Hashem) |
|  | אֱלֹקֵינוּ | Alef, Lamed, Kuf, Nun | cholam, tzeirei, shuruk | chataf, yud, two, long | e-lo-kay-noo |
|  | מֶלֶךְ | Mem, Lamed, Chaf sofis | segol | closed, two | me-lech |
|  | הָעוֹלָם | Hei, Ayin, Lamed, Mem sofis | kometz, cholam | vav, closed, two, long | haw-o-lawm |
| 2. Who did not make me a goy. | שֶׁלֹּא | Shin, Lamed, Alef | segol, cholam | dagesh, quiet, two | shel-lo |
|  | עָשַׂנִי | Ayin, Sin, Nun | kometz, pasach, chirik | yud, two, long | aw-sa-nee |
|  | גּוֹי | Gimmel | cholam | vav, yud, phrase | goy |
| 3. Who did not make me a servant. | שֶׁלֹּא | Shin, Lamed, Alef | segol, cholam | dagesh, quiet, two | shel-lo |
|  | עָשַׂנִי | Ayin, Sin, Nun | kometz, pasach, chirik | yud, two, long | aw-sa-nee |
|  | עָבֶד | Ayin, Veis, Daled | kometz, segol | closed, two | aw-ved |
| 4. Who did not make me a woman. | שֶׁלֹּא | Shin, Lamed, Alef | segol, cholam | dagesh, quiet, two | shel-lo |
|  | עָשַׂנִי | Ayin, Sin, Nun | kometz, pasach, chirik | yud, two, long | aw-sa-nee |
|  | אִשָּׁה | Alef, Shin, Hei | chirik, kometz | dagesh, quiet, two | ish-shaw |
| 5. Who opens the eyes of the blind. | פּוֹקֵחַ | Pei, Kuf, Ches | cholam, tzeirei, pasach | vav, endpasach, two, long | po-kay-ach |
|  | עִוְרִים | Ayin, Vov, Reish, Mem sofis | chirik | sheva2, yud, closed, two | iv-reem |
| 6. Who gives clothes to those who have none. | מַלְבִּישׁ | Mem, Lamed, Beis, Shin | pasach, chirik | sheva2, yud, closed, two | mal-beesh |
|  | עֲרֻמִּים | Ayin, Reish, Mem, Mem sofis | kubutz, chirik | chataf, dagesh, yud, closed, two, long | a-room-meem |
| 7. Who sets free those who are tied up. | מַתִּיר | Mem, Tuf, Reish | pasach, chirik | dagesh, yud, closed, two | mat-teer |
|  | אֲסוּרִים | Alef, Samech, Reish, Mem sofis | shuruk, chirik | chataf, yud, closed, two, long | a-soo-reem |
| 8. Who straightens those who are bent. | זוֹקֵף | Zayin, Kuf, Fei sofis | cholam, tzeirei | vav, closed, two | zo-kayf |
|  | כְּפוּפִים | Kaf, Fei, Mem sofis | shuruk, chirik | sheva, yud, closed, two | k'foo-feem |
| 9. Who spreads the earth over the water. | רוֹקַע | Reish, Kuf, Ayin | cholam, pasach | vav, closed, two | ro-ka |
|  | הָאָרֶץ | Hei, Alef, Reish, Tzadik sofis | kometz, segol | closed, two, long | haw-aw-retz |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | הַמָּיִם | Hei, Mem, Yud, Mem sofis | pasach, kometz, chirik | dagesh, closed, two, long | ham-maw-yim |
| 10. Who gave me all I need. | שֶׁעָשָׂה | Shin, Ayin, Sin, Hei | segol, kometz | quiet, two, long | she-aw-saw |
|  | לִּי | Lamed | chirik | yud | lee |
|  | כָּל | Kaf, Lamed | kometz | closed, katan | kol |
|  | צָרְכִּי | Tzadik, Reish, Kaf | kometz, chirik | sheva2, line, katan, yud, two | tzor-ki |
| 11. Who makes ready the steps of a man. | הַמֵּכִין | Hei, Mem, Chaf, Nun sofis | pasach, tzeirei, chirik | dagesh, yud, closed, two, long | ham-may-cheen |
|  | מִצְעֲדֵי | Mem, Tzadik, Ayin, Daled | chirik, tzeirei | sheva2, chataf, yud, two, long | mitz-a-day |
|  | גָבֶר | Gimmel, Veis, Reish | kometz, segol | closed, two | gaw-ver |
| 12. Who gives Yisrael strength. | אוֹזֵר | Alef, Zayin, Reish | cholam, tzeirei | vav, closed, two | o-zayr |
|  | יִשְׂרָאֵל | Yud, Sin, Reish, Alef, Lamed | chirik, kometz, tzeirei | sheva2, closed, two, long | yis-raw-ayl |
|  | בִּגְבוּרָה | Beis, Gimmel, Veis, Reish, Hei | chirik, shuruk, kometz | sheva2, quiet, two, long | big-voo-raw |
| 13. Who crowns Yisrael with glory. | עוֹטֵר | Ayin, Tes, Reish | cholam, tzeirei | vav, closed, two | o-tayr |
|  | יִשְׂרָאֵל | Yud, Sin, Reish, Alef, Lamed | chirik, kometz, tzeirei | sheva2, closed, two, long | yis-raw-ayl |
|  | בְּתִפְאָרָה | Beis, Suf, Fei, Alef, Reish, Hei | chirik, kometz | sheva, sheva2, quiet, two, long | b'sif-aw-raw |
| 14. Who gives strength to the tired. | הַנּוֹתֵן | Hei, Nun, Suf, Nun sofis | pasach, cholam, tzeirei | dagesh, vav, closed, two, long | han-no-sayn |
|  | לַיָּעֵף | Lamed, Yud, Ayin, Fei sofis | pasach, kometz, tzeirei | dagesh, closed, two, long | lay-yaw-ayf |
|  | כֹּחַ | Kaf, Ches | cholam, pasach | endpasach, two | ko-ach |

## 21. Shema: Veahavta (kodesh: for the rebbe to check)

| Line | Word | Letters | Nekudos | Needs | Sound |
|---|---|---|---|---|---|
| 1. Love Hashem, your G-d, | וְאָהַבְתָּ | Vov, Alef, Hei, Veis, Tuf | kometz, pasach | sheva, sheva2, two, long | v'aw-hav-taw |
|  | אֵת | Alef, Suf | tzeirei | closed | ays |
|  | ה׳ |  |  | siddur | (Hashem) |
|  | אֱלֹקֶיךָ | Alef, Lamed, Kuf, Chaf sofis | cholam, segol, kometz | chataf, yud, two, long | e-lo-ke-chaw |
| 2. with all your heart, all your soul and all you have. | בְּכָל | Beis, Chaf, Lamed | kometz | sheva, closed, katan | b'chol |
|  | לְבָבְךָ | Lamed, Veis, Chaf sofis | kometz | sheva, sheva2, line, katan, two | l'vawv-chaw |
|  | וּבְכָל | Veis, Chaf, Lamed | shuruk, kometz | vav, sheva2, line, closed, katan, two | oo-v'chol |
|  | נַפְשְׁךָ | Nun, Fei, Shin, Chaf sofis | pasach, kometz | sheva2, line, two | naf-sh'chaw |
|  | וּבְכָל | Veis, Chaf, Lamed | shuruk, kometz | vav, sheva2, line, closed, katan, two | oo-v'chol |
|  | מְאֹדֶךָ | Mem, Alef, Daled, Chaf sofis | cholam, segol, kometz | sheva, two, long | m'o-de-chaw |
| 3. These words | וְהָיוּ | Vov, Hei, Yud | kometz, shuruk | sheva, two | v'haw-yoo |
|  | הַדְּבָרִים | Hei, Daled, Veis, Reish, Mem sofis | pasach, kometz, chirik | dagesh, sheva2, yud, closed, two, long | ha-d'vaw-reem |
|  | הָאֵלֶּה | Hei, Alef, Lamed | kometz, tzeirei, segol | dagesh, quiet, two, long | haw-ay-leh |
| 4. that I command you today shall be on your heart. | אֲשֶׁר | Alef, Shin, Reish | segol | chataf, closed, two | a-sher |
|  | אָנֹכִי | Alef, Nun, Chaf | kometz, cholam, chirik | yud, two, long | aw-no-chee |
|  | מְצַוְּךָ | Mem, Tzadik, Vov, Chaf sofis | pasach, kometz | sheva, dagesh, sheva2, two | m'tza-v'chaw |
|  | הַיּוֹם | Hei, Yud, Mem sofis | pasach, cholam | dagesh, vav, closed, two | ha-yom |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | לְבָבֶךָ | Lamed, Veis, Chaf sofis | kometz, segol | sheva, two, long | l'vaw-ve-chaw |
| 5. Teach them to your children and speak of them | וְשִׁנַּנְתָּם | Vov, Shin, Nun, Tuf, Mem sofis | chirik, pasach, kometz | sheva, dagesh, sheva2, closed, two, long | v'shi-nan-tawm |
|  | לְבָנֶיךָ | Lamed, Veis, Nun, Chaf sofis | kometz, segol | sheva, yud, two, long | l'vaw-ne-chaw |
|  | וְדִבַּרְתָּ | Vov, Daled, Beis, Reish, Tuf | chirik, pasach, kometz | sheva, dagesh, sheva2, two, long | v'di-bar-taw |
|  | בָּם | Beis, Mem sofis | kometz | closed | bawm |
| 6. when you sit at home and when you walk on the way, | בְּשִׁבְתְּךָ | Beis, Shin, Veis, Tuf, Chaf sofis | chirik, kometz | sheva, sheva2, line, two | b'shiv-t'chaw |
|  | בְּבֵיתֶךָ | Beis, Veis, Suf, Chaf sofis | tzeirei, segol, kometz | sheva, yud, two, long | b'vay-se-chaw |
|  | וּבְלֶכְתְּךָ | Veis, Lamed, Chaf, Tuf, Chaf sofis | shuruk, segol, kometz | vav, sheva2, line, two, long | oo-v'lech-t'chaw |
|  | בַדֶּרֶךְ | Veis, Daled, Reish, Chaf sofis | pasach, segol | dagesh, closed, two, long | va-de-rech |
| 7. when you lie down and when you get up. | וּבְשָׁכְבְּךָ | Veis, Shin, Chaf, Beis, Chaf sofis | shuruk, kometz | vav, sheva2, line, katan, two, long | oo-v'shoch-b'chaw |
|  | וּבְקוּמֶךָ | Veis, Kuf, Mem, Chaf sofis | shuruk, segol, kometz | vav, sheva2, line, two, long | oo-v'koo-me-chaw |
| 8. Tie them as a sign on your hand, | וּקְשַׁרְתָּם | Kuf, Shin, Reish, Tuf, Mem sofis | shuruk, pasach, kometz | vav, sheva2, line, closed, two, long | oo-k'shar-tawm |
|  | לְאוֹת | Lamed, Alef, Suf | cholam | sheva, vav, closed | l'os |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | יָדֶךָ | Yud, Daled, Chaf sofis | kometz, segol | two, long | yaw-de-chaw |
| 9. and they shall be tefillin between your eyes. | וְהָיוּ | Vov, Hei, Yud | kometz, shuruk | sheva, two | v'haw-yoo |
|  | לְטֹטָפֹת | Lamed, Tes, Fei, Suf | cholam, kometz | sheva, closed, two, long | l'to-taw-fos |
|  | בֵּין | Beis, Nun sofis | tzeirei | yud, closed | bayn |
|  | עֵינֶיךָ | Ayin, Nun, Chaf sofis | tzeirei, segol, kometz | yud, two, long | ay-ne-chaw |
| 10. Write them on the mezuzos of your house and your gates. | וּכְתַבְתָּם | Chaf, Suf, Veis, Tuf, Mem sofis | shuruk, pasach, kometz | vav, sheva2, line, closed, two, long | oo-ch'sav-tawm |
|  | עַל | Ayin, Lamed | pasach | closed | al |
|  | מְזֻזוֹת | Mem, Zayin, Suf | kubutz, cholam | sheva, vav, closed, two | m'zoo-zos |
|  | בֵּיתֶךָ | Beis, Suf, Chaf sofis | tzeirei, segol, kometz | yud, two, long | bay-se-chaw |
|  | וּבִשְׁעָרֶיךָ | Veis, Shin, Ayin, Reish, Chaf sofis | shuruk, chirik, kometz, segol | vav, sheva2, yud, two, long | oo-vish-aw-re-chaw |

