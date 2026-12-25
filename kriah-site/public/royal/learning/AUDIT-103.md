# Learning-quality audit of the 103 stages (lane B, Dec 25)

Tree audited: candidate 7, exact `0b6cfd93e` (kept exact; nothing changed in it). Made-up readers only, emulation, no device, no recording, no provider.

**Method.**
1. The actual path first: every chapter as A's `newChapter` builds it in the page (`RoyalJourney.startAt(i)` for i = 0..102). The steps, items and the words the grown-up should hear are dumped from the live page, not from the engine.
2. Older and returning readers: a fluent 12-year-old (placed at 102), a remedial 12-year-old (placed at 11) and a 4-year-old beginner. Each was played into chapters at stages 22, 45, 72, 80, 92 and 101.
3. Targeted source checks for every stage: the teaching line of each letter, nekudah, rule and look-alike pair (`course.js` RULES, NEK, TWINS, meet); the pronunciation of every item read aloud in the rule, word, tefillah and Chumash stages; and the error-correction path (`journey.js` read → miss → repair → read again; gate: 2 tries, the pair reversed).

**Verdict per point.**
- *Explicit, accurate teaching:* every stage opens with its own teaching (letters, nekudos, rules, pairs) or is a practice or review stage. Every rule line checked is accurate for Ashkenazi reading (Kometz "aw", Suf without a dot, sheva na and nach, dagesh chazak, Kometz Katan, pasach at the end). Pronunciations checked: all correct. One wording SHOULD (E1, below).
- *Simple, fixed next step:* yes. The end card names the next lesson. A lamp that is not lit brings the same lesson back.
- *Retrieval and chazara:* B's chazara (up to 3 reads before new teaching) plus old letters mixed into the letter rows. **MUST-B1 (fixed, `d2cd4ec76`):** chazara asked advanced readers to name bare letters.
- *Error correction:* every read alone has Not yet → "say it with me" → the same item again later. The gate allows 2 tries, the second with the pair reversed. SHOULD A5.
- *Not babyish for older readers:* the only babyish thing found was chazara by bare letter names (B1, fixed). The tasks inside the stages are reading at the stage's level.

**MUSTs.**
- **B1 (B, fixed in `d2cd4ec76`, needs another reviewer):** a fluent reader at stage 102 opened every chapter by naming בּ א ד; a remedial reader at 80 named נ. Now there is no bare letter name once the nekudos start, and real words from the closed words on (`review.js` `NEK0`, `WORDS0`).
- **A1 (A, `journey.js` twins branch, about line 253):** in stages 11, 12 and 18, look-alike pairs are taught but never read aloud, only tapped (pick, fly) and named at the gate. Not read aloud: 11 ג/נ, ט/מ; 12 ז/ן, ס/ם; 18 ה/ח, ה/תּ, ח/תּ, ע/צ. Recommended: for each pair taught that day, one `row` read alone, built with A's own `letterRow([a, b], [])` (at most 2 rows, the pairs joined 4 to a row). Then every taught pair has oral evidence.
- **A2 (A, `journey.js` blend branch, about line 249):** stage 45 *Meet Sheva* has no "we do". The blend branch takes only `kind === 'beat'` items from `wedo`, and 45's `wedo` is `real:לְבָנָה made:בְּגֹ made:שְׂגָ`. Recommended: when no beat exists, take one `WORDK` item from `wedo`, as the rule branch does (`take(ofK(L.wedo, WORDK), 1)`).

**SHOULDs.**
- A3: stage 98's lamp sign is the whole longest pasuk (12 words, one press). `gateOf` uses the shortest whole line only for the words and review shapes. Recommended: the same for the rule shape (98 has rule cards), so the sign is 7 words.
- A4: stage 45's lamp sign is the row `בָּ לְרֵשָׂ קְזֵשָׂ` (made-up words), while its `check` has the Sheva words בְּרָכָה and נְשָׁמָה. Recommended: a real word from `check`, as the rule shape does.
- A5: on a word, the repair says only "It says X. Say it with me." In a rule stage it could add that stage's hint (`meet[0].hint`, for example "Sheva stops the beat").
- A6: stages 78 and 81 (words) have no read-together step before the rows.
- E1 (engine owner, `course.js` RULES.dagesh): "A dot in a Vav with no nekudah is a Shuruk (וּ); צִוָּה says tziv-vaw." This reads as if צִוָּה were a Shuruk. Recommended: "A dot in a Vav with no nekudah is a Shuruk (וּ). With a nekudah it is the dot that works twice: צִוָּה says tziv-vaw."

**Stage table** (actual path of `0b6cfd93e`). *teach* = teaching cards (I do); *together* = read with him (we do); *alone* = rows and reads alone, chazara not counted (you do); *taps* = pick or fly (recognition, never reading credit); *lamp* = the sign read alone for the lamp.

| # | id | stage | shape | teach | together | alone | taps | lamp | finding |
|---|---|---|---|---|---|---|---|---|---|
| 0 | `n:א+בּ` | Meet Alef and Beis | letters | 2 | 2 | 0 | 2 | א בּ | ok |
| 1 | `n:ג+ד` | Meet Gimmel and Daled | letters | 2 | 2 | 2 | 2 | ג ד | ok |
| 2 | `n:ה+ו` | Meet Hei and Vov | letters | 2 | 2 | 3 | 2 | ה ו | ok |
| 3 | `n:ז+ח` | Meet Zayin and Ches | letters | 2 | 2 | 3 | 2 | ז ח | ok |
| 4 | `n:ט` | Meet Tes | letters | 1 | 1 | 3 | 2 | ט | ok |
| 5 | `cmp:ו+ז` | Side by side: Vov and Zayin | twins | 1 | 0 | 2 | 2 | ו ז | ok |
| 6 | `check:fortress` | The Fortress gate | review | 0 | 0 | 2 | 2 | ה ז ט | ok |
| 7 | `n:י+כּ+ך` | Meet Yud, Kaf and Chaf at the end | letters | 3 | 3 | 3 | 2 | י כּ ך | ok |
| 8 | `n:ל+מ+ם` | Meet Lamed, Mem and Mem at the end | letters | 3 | 3 | 3 | 2 | ל מ ם | ok |
| 9 | `n:נ+ן` | Meet Nun and Nun at the end | letters | 2 | 2 | 3 | 2 | נ ן | ok |
| 10 | `n:ס` | Meet Samech | letters | 1 | 1 | 3 | 2 | ס | ok |
| 11 | `cmp:בּ+כּ` | Side by side: Beis and Kaf | twins | 3 | 0 | 2 | 2 | בּ כּ | MUST-A1 pairs taught but never read aloud: ג/נ, ט/מ |
| 12 | `cmp:ן+ם` | Side by side: Nun and Mem at the end | twins | 3 | 0 | 1 | 2 | ו ן | MUST-A1 pairs taught but never read aloud: ז/ן, ס/ם |
| 13 | `check:fortress2` | The Bridge gate | review | 0 | 0 | 2 | 2 | מ נ ס | ok |
| 14 | `n:ע+פּ+ף` | Meet Ayin, Pei and Fei at the end | letters | 3 | 3 | 3 | 2 | ע פּ ף | ok |
| 15 | `n:צ+ץ+ק` | Meet Tzadik, Tzadik at the end and Kuf | letters | 3 | 3 | 3 | 2 | צ ץ ק | ok |
| 16 | `n:ר+שׁ` | Meet Reish and Shin | letters | 2 | 2 | 3 | 2 | ר שׁ | ok |
| 17 | `n:תּ` | Meet Tuf | letters | 1 | 1 | 3 | 2 | תּ | ok |
| 18 | `cmp:ר+ת` | Side by side: Daled and Reish | twins | 5 | 0 | 0 | 2 | ד ר | MUST-A1 pairs taught but never read aloud: ה/ח, ה/תּ, ח/תּ, ע/צ |
| 19 | `n:ב+כ` | Dot or no dot: Veis and Chaf | letters | 2 | 2 | 3 | 2 | ב כ | ok |
| 20 | `n:פ+ת+שׂ` | Dot or no dot: Fei, Suf and Sin | letters | 3 | 3 | 3 | 2 | פ ת שׂ | ok |
| 21 | `check:letters3` | The Golden Gate | review | 0 | 0 | 2 | 2 | תּ כ ת | ok |
| 22 | `n:kometz+pasach` | Meet Kometz and Pasach | blend | 2 | 2 | 4 | 1 | אָ בַּ גָּ | ok |
| 23 | `set:b1:2` | Kometz and Pasach: Vov to Tes | twins | 1 | 2 | 2 | 2 | וָ וַ | ok |
| 24 | `set:b1:3` | Kometz and Pasach: Yud to Samech | twins | 1 | 2 | 3 | 2 | מָ מַ | ok |
| 25 | `set:b1:4` | Kometz and Pasach: Ayin to Tuf | twins | 1 | 2 | 3 | 2 | עָ עַ | ok |
| 26 | `set:b1:5` | Kometz and Pasach: no dot | twins | 1 | 0 | 2 | 2 | בָ בַ | ok |
| 27 | `n:quiet` | Quiet letters at the end | rule | 1 | 2 | 4 | 0 | יָפָה | ok |
| 28 | `set:b1:words` | First real words | words | 0 | 1 | 3 | 0 | הָיָה | ok |
| 29 | `check:tower` | The Tower door | review | 0 | 0 | 3 | 0 | בָּא | ok |
| 30 | `n:chirik` | Meet Chirik | blend | 1 | 2 | 4 | 1 | אִ בִּ גִּ | ok |
| 31 | `set:b2:2` | Chirik: Yud to Tuf | blend | 1 | 2 | 4 | 1 | רִ שִׁ תִּ | ok |
| 32 | `n:yud` | The helper Yud | rule | 1 | 2 | 4 | 0 | מִיטָה | ok |
| 33 | `set:b2:words` | Words with Chirik | words | 0 | 1 | 3 | 0 | שִׁירָה | ok |
| 34 | `n:tzeirei+segol` | Meet Tzeirei and Segol | blend | 2 | 2 | 4 | 1 | טֵ גֶּ דֵּ | ok |
| 35 | `set:b3:2` | Tzeirei and Segol: Yud to Tuf | twins | 1 | 2 | 3 | 2 | מֵ מֶ | ok |
| 36 | `set:b3:words` | Words with Tzeirei and Segol | words | 0 | 1 | 3 | 0 | מָצָא | ok |
| 37 | `check:tower2` | The Tower Garden gate | review | 0 | 0 | 3 | 0 | מִי | ok |
| 38 | `n:cholam` | Meet Cholam | blend | 1 | 2 | 4 | 1 | דֹּ הֹ זֹ | ok |
| 39 | `set:b4:2` | Cholam: Yud to Tuf | blend | 1 | 2 | 4 | 1 | תֹּ שֹׂ מֹ | ok |
| 40 | `n:cholamvav` | Vov with a dot on top | blend | 1 | 2 | 3 | 0 | בּוֹ עָ מַ | ok |
| 41 | `n:kubutz+shuruk` | Meet Kubutz and Shuruk | blend | 2 | 2 | 4 | 1 | אוּ גֻּ הוּ | ok |
| 42 | `set:b6:2` | Kubutz and Shuruk: Yud to Tuf | twins | 1 | 2 | 2 | 2 | מֻ מוּ | ok |
| 43 | `set:b6:words` | Words with every nekudah | words | 0 | 1 | 3 | 0 | פֹּה | ok |
| 44 | `check:tower3` | The Tower top | review | 0 | 0 | 3 | 0 | תּוֹרָה | ok |
| 45 | `n:sheva` | Meet Sheva | blend | 1 | 0 | 1 | 0 | בָּ לְרֵשָׂ קְזֵשָׂ | MUST-A2 no "we do" (read together); SHOULD-A4 lamp sign is a row with made-up words, not a Sheva word |
| 46 | `n:chataf` | Chataf | rule | 1 | 2 | 4 | 0 | עֲבוֹדָה | ok |
| 47 | `c:א+ב` | Every nekudah: Alef and Beis | words | 0 | 1 | 5 | 0 | אוּבִ | ok |
| 48 | `c:ג` | Every nekudah: Gimmel | words | 0 | 1 | 5 | 0 | גַּבוּ | ok |
| 49 | `c:ד` | Every nekudah: Daled | words | 0 | 1 | 5 | 0 | דּוֹבָ | ok |
| 50 | `c:ה` | Every nekudah: Hei | words | 0 | 1 | 5 | 0 | הֵאוּ | ok |
| 51 | `c:ו` | Every nekudah: Vov | words | 0 | 1 | 5 | 0 | וִגֻ | ok |
| 52 | `c:ז` | Every nekudah: Zayin | words | 0 | 1 | 5 | 0 | בִּזֹ | ok |
| 53 | `c:ח` | Every nekudah: Ches | words | 0 | 1 | 5 | 0 | חוּדֵ | ok |
| 54 | `c:ט` | Every nekudah: Tes | words | 0 | 1 | 5 | 0 | טוֹבֹ | ok |
| 55 | `c:י` | Every nekudah: Yud | words | 0 | 1 | 5 | 0 | יוֹדָ | ok |
| 56 | `c:כ` | Every nekudah: Kaf | words | 0 | 1 | 5 | 0 | כִּזֻ | ok |
| 57 | `c:ל` | Every nekudah: Lamed | words | 0 | 1 | 5 | 0 | דִּלִ | ok |
| 58 | `c:מ` | Every nekudah: Mem | words | 0 | 1 | 5 | 0 | מִבֵ | ok |
| 59 | `c:נ` | Every nekudah: Nun | words | 0 | 1 | 5 | 0 | נִיֵ | ok |
| 60 | `c:ס` | Every nekudah: Samech | words | 0 | 1 | 5 | 0 | נוּסֵ | ok |
| 61 | `c:ע` | Every nekudah: Ayin | words | 0 | 1 | 5 | 0 | עוֹלֻ | ok |
| 62 | `c:פ` | Every nekudah: Pei | words | 0 | 1 | 5 | 0 | פֵּסָ | ok |
| 63 | `c:צ` | Every nekudah: Tzadik | words | 0 | 1 | 5 | 0 | צִחֹ | ok |
| 64 | `c:ק` | Every nekudah: Kuf | words | 0 | 1 | 5 | 0 | וִקִ | ok |
| 65 | `c:ר` | Every nekudah: Reish | words | 0 | 1 | 5 | 0 | נוֹרֵ | ok |
| 66 | `c:ש` | Every nekudah: Shin | words | 0 | 1 | 5 | 0 | שֵׁעִ | ok |
| 67 | `c:ת` | Every nekudah: Tuf | words | 0 | 1 | 5 | 0 | חִתַ | ok |
| 68 | `check:bridge` | Across the bridge | review | 0 | 0 | 3 | 0 | בְּרָכָה | ok |
| 69 | `d:1` | Open or closed? | listen | 0 | 0 | 0 | 0 | (listening gate) | ok |
| 70 | `n:closed` | A letter at the end | rule | 1 | 2 | 4 | 0 | אָגָב | ok |
| 71 | `d:3:kp` | Closed words: Kometz and Pasach | words | 0 | 1 | 3 | 0 | חָכָם | ok |
| 72 | `d:3:i` | Closed words: Chirik | words | 0 | 1 | 3 | 0 | אִם | ok |
| 73 | `d:3:ey` | Closed words: Tzeirei and Segol | words | 0 | 1 | 3 | 0 | חֵן | ok |
| 74 | `d:3:o` | Closed words: Cholam | words | 0 | 1 | 3 | 0 | אֹזֶן | ok |
| 75 | `d:3:u` | Closed words: Kubutz and Shuruk | words | 0 | 1 | 3 | 0 | רוּת | ok |
| 76 | `d:4` | Closed words: all mixed | words | 0 | 1 | 3 | 0 | שׁוֹפָר | ok |
| 77 | `n:kaf-sheva` | Chaf at the end with a Sheva | rule | 1 | 2 | 4 | 0 | מֶלֶךְ | ok |
| 78 | `d:6` | Open or closed? | words | 0 | 0 | 4 | 0 | דּוֹד | SHOULD no read-together step |
| 79 | `d:7` | Two beats, closed at the end | words | 0 | 1 | 3 | 0 | אֱמֶת | ok |
| 80 | `d:8` | Longer words | words | 0 | 1 | 3 | 0 | בְּרָכָה | ok |
| 81 | `d:9` | Closed words together | words | 0 | 0 | 2 | 0 | אֲבָנִים עַל הָאֲדָמָה | SHOULD no read-together step |
| 82 | `n:sheva2` | The quiet Sheva | rule | 1 | 2 | 4 | 0 | מִקְדָּשׁ | ok |
| 83 | `n:endyud` | A Yud at the end that is said | rule | 1 | 2 | 2 | 0 | אֵלַי | ok |
| 84 | `n:mapik` | A Hei with a dot at the end | rule | 1 | 2 | 2 | 0 | לָהּ | ok |
| 85 | `n:yo` | Kometz, Yud and Vov at the end | rule | 1 | 2 | 2 | 0 | עֲבָדָיו | ok |
| 86 | `e:mid` | Quiet in the middle | words | 0 | 1 | 3 | 0 | צֹאן | ok |
| 87 | `n:ui` | Shuruk and a Yud at the end | rule | 1 | 2 | 2 | 0 | רָצוּי | ok |
| 88 | `n:endpasach` | Pasach at the end | rule | 1 | 2 | 4 | 0 | רוּחַ | ok |
| 89 | `n:dagesh` | The dot that works twice | rule | 1 | 1 | 2 | 0 | כִּתָּה | ok |
| 90 | `n:katan` | Kometz Katan | rule | 1 | 2 | 4 | 0 | חָדְשִׁי | ok |
| 91 | `check:secrets` | The Hall of Secrets | review | 0 | 0 | 3 | 0 | שַׁבָּת | ok |
| 92 | `h:mix` | Everything mixed | words | 0 | 1 | 3 | 0 | לוּחַ | ok |
| 93 | `ph:0` | Modeh Ani | words | 0 | 1 | 3 | 0 | מוֹדֶה אֲנִי לְפָנֶיךָ | ok |
| 94 | `ph:1` | Modeh Ani, part 2 | words | 0 | 1 | 3 | 0 | מֶלֶךְ חַי וְקַיָּם | ok |
| 95 | `ph:2` | Mah Tovu | words | 0 | 1 | 3 | 0 | מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל | ok |
| 96 | `ph:3` | Torah Tziva | words | 0 | 1 | 3 | 0 | מוֹרָשָׁה קְהִלַּת יַעֲקֹב | ok |
| 97 | `check:siddur` | The Siddur Palace | review | 0 | 0 | 3 | 0 | מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל | ok |
| 98 | `ch:0` | Bereishis | rule | 2 | 2 | 2 | 0 | וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ … | SHOULD-A3 lamp sign is 12 words in one press |
| 99 | `ch:1` | Day one: light | words | 0 | 1 | 3 | 0 | וַיֹּאמֶר אֱלֹקִים יְהִי אוֹר … | ok |
| 100 | `ch:2` | Day two: the sky | words | 0 | 1 | 3 | 0 | וַיִּקְרָא אֱלֹקִים לָרָקִיעַ שָׁמָיִם … | ok |
| 101 | `ch:3` | Day three: dry land | words | 0 | 1 | 3 | 0 | וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי | ok |
| 102 | `check:chumash` | The Chumash Hall | review | 0 | 0 | 3 | 0 | וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי | ok |
