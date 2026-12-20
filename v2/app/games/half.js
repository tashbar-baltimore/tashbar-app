/* v2/app/games/half.js: THE HANDOFF (2.0 job 2; HoS 2026-12-15: "What needs to be learned is learned through a lesson, and then
   everything else is played through a game." "Games need to be made to be part two of every core skill").
   Each 2.0 lesson names the game level that is its part two. When he passes SHOW ME, the lesson's one gold button opens that game on his
   rung, over the lesson (no menu, no map, no story). The game's "Back to the lesson" (postMessage 'half-done') closes it and the lesson
   shows its Done screen. A weak SHOW ME does not open the game: a missed set A gives set B; a missed set B shows "Learn it again" (UPGRADE-PROMPT-2026-12-20: the
   same mistake twice sends him back to the teaching), then set C; a missed set C shows Finish (1 star). Every miss shows "What slipped".
   HALF.map is the one list: add a line here when a lesson or a game level is built. Test: node v2/tests/half.js. */
(function () {
  var MAP = {
    /* Level 4 Math geometry (seat C-GEO, docs/v2-all/pieces/C-GEO.md) -> The Valley Flight */
    'g4-math/grid5': { game: 'flight', name: 'The Valley Flight', skill: 'MATH.GEO.L05.03', lv: 'G1,G2,G3', does: 'drop crates on points of the farm grid' },
    'g4-math/shp5': { game: 'flight', name: 'The Valley Flight', skill: 'MATH.GEO.L05.02', lv: 'F1,F2,F3', does: 'land on fields by their sides, corners and folds' },
    /* Level 1 Math (seat 2L0) -> The Sky Bridges, chapter 1 (add and take away facts to 20) */
    'g1-math/add1': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L02.01', does: 'add facts to 20' },
    'g1-math/addsub': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L02.02', does: 'take-away facts' },
    'g1-math/dbl': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L02.04', does: 'doubles' },
    'g1-math/half': { game: 'bakery', name: 'The Bakery', skill: 'MATH.GEO.L02.02', does: 'cut pies in halves and quarters' },
    'g2-math/frac1': { game: 'bakery', name: 'The Bakery', skill: 'BAKE.FRAC.L02', does: 'fair shares: halves, thirds, fourths' },
    'g3-math/frac3e': { game: 'bakery', name: 'The Bakery', skill: 'MATH.FRAC.L04.02', does: 'cut the honey cake and box the part' },
    'g3-math/frac3a': { game: 'bakery', name: 'The Bakery', skill: 'MATH.FRAC.L04.01', does: 'cut the babka on the number line' },
    'g3-math/frac3b': { game: 'bakery', name: 'The Bakery', skill: 'MATH.FRAC.L04.03', does: 'box the same amount from another tray' },
    'g3-math/frac3c': { game: 'bakery', name: 'The Bakery', skill: 'MATH.FRAC.L04.04', does: 'send whole trays: 8/4 = 2' },
    'g3-math/frac3d': { game: 'bakery', name: 'The Bakery', skill: 'MATH.FRAC.L04.05', does: 'hand over the bigger share' },
    /* Level K Math (g0-math) -> The Builders' Yard, chapter c00 The Tiny Yard (seat 2G, YARD-K 2026-12-17): K1 count, K2 teens, K3 make ten, K4 put together and take away, K5 tens */
    /* Level K rungs (K1M, docs/v2-all/K1-MOVE.md): the K Numbers games are the game halves; h.page opens a page outside games/ */
    'g0-math/order10': { game: 'k-numbers', page: '/k-numbers/race6.html', name: 'K Numbers: Path race', skill: 'MATH.NUM.L01.06', does: 'race along the number path' },
    'g0-math/more10': { game: 'k-numbers', page: '/k-numbers/more7.html', name: 'K Numbers: More or less', skill: 'MATH.NUM.L01.04', does: 'tell which has more' },
    'g0-math/parts5': { game: 'k-numbers', page: '/k-numbers/shake8.html', name: 'K Numbers: Shake and Spill', skill: 'MATH.OPS.L01.03', does: 'spill 5 and see the two parts' },
    'g0-math/sort': { game: 'k-shapes', page: '/k-shapes/sort-colors.html', name: 'K Shapes: Clean-up boxes', skill: 'MATH.STAT.L01.01', does: 'sort toys by color and count each box' },
    'g0-math/kreview': { game: 'k-numbers', page: '/k-numbers/grad-mixed.html', name: 'K Numbers: Graduation', skill: 'MATH.NUM.L01.03', does: 'play the whole year in one graduation game' },
    'g0-math/num610': { game: 'k-numbers', page: '/k-numbers/beads.html', name: 'K Numbers: Bead push', skill: 'MATH.NUM.L01.03', does: 'push beads to show 6 to 10' },
    'g0-math/num05': { game: 'k-numbers', page: '/k-numbers/match4.html', name: 'K Numbers: Match the number', skill: 'MATH.NUM.L01.03', does: 'match numbers 0 to 5' },
    'g0-math/count10': { game: 'k-numbers', page: '/k-numbers/giveme.html', name: 'K Numbers: Give me', skill: 'MATH.NUM.L01.02', does: 'give the right number of things' },
    'g0-math/say10': { game: 'k-numbers', page: '/k-numbers/jump.html', name: 'K Numbers: Count and jump', skill: 'MATH.NUM.L01.06', does: 'count and jump to 10' },
    'g0-math/parts': { game: 'k-numbers', page: '/k-numbers/shake9.html', name: 'K Numbers: Shake and Spill to Ten', skill: 'MATH.OPS.L01.03', does: 'spill 6 to 10 and find the two parts' },
    'g0-math/which': { game: 'k-numbers', page: '/k-numbers/story12.html', name: 'K Numbers: Story builder', skill: 'MATH.OPS.L01.01', does: 'act out each Shabbos table story, then build it' },
    'g0-math/next': { game: 'k-numbers', page: '/k-numbers/race13.html', name: 'K Numbers: Path race to 20', skill: 'MATH.NUM.L01.06', does: 'race along the path to 20' },
    'g0-math/look5': { game: 'k-numbers', page: '/k-numbers/peek.html', name: 'K Numbers: Peek', skill: 'MATH.NUM.L01.01', does: 'peek and say how many' },
    'g0-math/count': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.NUM.L01.02', lv: 'K1,K8,K2', does: 'count blocks to 10' },
    'g0-math/teen': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.NUM.L01.03', does: 'build 11 to 20' },
    'g0-math/ten': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L01.04', does: 'make ten' },
    'g0-math/join': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L01.02', lv: 'K6', does: 'put together and take away' },
    'g0-math/take': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L01.02', lv: 'K7', does: 'put together and take away' },
    'g0-math/tens': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.NUM.L01.05', does: 'count by tens' },
    /* Level 1 Math (seat 2L0) -> The Builders' Yard, chapter c0 The Little Yard (seat 2G, 2026-12-16): A1 count on, A2-A4 tens and ones, A5 add tens and ones */
    'g1-math/count20': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.NUM.L02.01', lv: 'K2', does: 'count on by ones and tens' },
    'g1-math/tens1': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.NUM.L02.01', lv: 'K5', does: 'count on by ones and tens' },
    'g1-math/tens2': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L02.01', lv: 'A2', does: 'build tens and ones' },
    'g1-math/tens3': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L02.01', lv: 'A3', does: 'build tens and ones' },
    'g1-math/tens4': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L02.01', lv: 'A4', does: 'build tens and ones' },
    'g1-math/pv1': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L02.01', lv: 'AW', does: 'build tens and ones' },
    'g1-math/addt': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L02.10', does: 'add tens and ones' },
    'g1-math/cmp': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L02.02', does: 'compare two numbers' },
    'g1-math/tenml': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L02.03', does: 'ten more and ten less' },
    'g1-math/takt': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L02.11', does: 'take away tens' },
    'g2-math/add1': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.01', does: 'add within 100' },
    'g2-math/sub1': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.07', does: 'subtract within 100' },
    'g2-math/add4': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.02', does: 'add within 1,000' },
    'g2-math/sub2': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.09', does: 'subtract within 1,000' },
    'g2-math/add2': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.08', does: 'count up to find the missing part' },
    'g2-math/add3': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.05', lv: 'D6', does: 'add three numbers: find a ten first' },
    'g2-math/word1': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.06', lv: 'W1', does: 'story orders: add or take away' },
    'g2-math/word2': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.10', does: 'story orders to 1,000' },
    'g3-math/pv10k': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L04.02', does: 'place value to 10,000' },
    'g3-math/est1': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L04.01', does: 'round to the nearest ten and hundred' },
    'g3-math/est2': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L04.03', lv: 'R3,R4', does: 'estimate a sum or difference' },
    'g3-math/col3': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L04.14', does: 'add and take away to 10,000' },
    'g3-math/mul3': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L04.15', does: 'multiply a big number by one digit' },
    'g3-math/word3': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L04.09', does: 'two-step story orders' },
    'g4-math/mul5a': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.08', does: 'multiply by tens and hundreds' },
    'g4-math/mul5b': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.01', does: 'multiply up to 4 digits by 1 digit' },
    'g4-math/mul5c': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.09', does: 'multiply two digits by two digits' },
    'g4-math/expr5': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.13', does: 'work out brackets first' },
    'g3-math/rem3': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L04.16', does: 'share and tell what is left over' },
    'g4-math/div5a': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.10', does: 'divide with a left over' },
    'g4-math/div5b': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.02', does: 'long division by one digit' },
    'g4-math/word5': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.05', does: 'what the left over means in a story' },
    'g4-math/pv5a': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L05.01', does: 'writing big numbers in digits' },
    'g4-math/pv5b': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L05.03', does: 'each place 10 times the next' },
    'g4-math/pv5c': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L05.04', does: 'lining up big numbers' },
    'g4-math/pv5d': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L05.02', does: 'rounding big numbers' },
    'g4-math/add5': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.03', does: 'adding in columns past 9,999' },
    'g4-math/sub5': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L05.06', does: 'taking away in columns past 9,999' },
    'g5-math/mul6': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L06.01', does: 'multiplying in two rows' },
    'g5-math/div6a': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L06.06', does: 'dividing by a 2-digit number' },
    'g5-math/div6b': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L06.02', does: 'long division by a 2-digit number' },
    'g5-math/expr6': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L06.07', does: 'words into expressions' },
    'g5-math/ord6': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L06.05', does: 'working in the right order' },
    'g5-math/eq6': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L06.08', does: 'finding the letter' },
    'g5-math/pv6a': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L06.01', does: 'numbers to the billions and powers of ten' },
    'g6-math/gcf7': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.NUM.L07.02', does: 'the GCF and the LCM' },
    'g5-math/vol6': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.MEAS.L06.01', does: 'the cubes that fill a crate' },
    'g5-math/cgrid6': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.GEO.L06.01', does: 'points from a rule' },
    'g5-math/conv6': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.MEAS.L06.02', lv: 'U3,U4', does: 'changing the units' },
    'g1-math/miss': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L02.06', does: 'missing numbers' },
    'g1-math/ten': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L02.05', does: 'make a ten' },
    'g1-math/cback': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L02.03', does: 'count on and back' },
    'g1-math/frev': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L02.06', lv: 'C1,A2,A3,A5,A7,S2', does: 'every Level 1 fact bridge, the fast way' },
    /* Grade 2 Math, place value -> The Builders' Yard (v2/app/games/yard, levels by rung in its bank.js) */
    'g2-math/pv1': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L03.02', does: 'build and read 3-digit loads' },
    'g2-math/pv2': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L03.03', does: 'stretch and squeeze loads (expanded form)' },
    'g2-math/pv3': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L03.01', does: 'compare and line up loads' },
    'g2-math/times0': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L03.12', does: 'equal groups of 2, 5 and 10' },
    'g2-math/share0': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L03.13', does: 'fair shares' },
    /* Level 2 facts (seat 2L, batch 8): both share MATH.OPS.L03.03, so each names its levels (program.json rows) */
    'g2-math/fact1': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L03.03', lv: 'C1,A2,A4,A3,A1,A5,A6', does: 'add facts to 20, the fast way' },
    'g2-math/fact2': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L03.03', lv: 'A7,S1,S2,FX', does: 'take-away facts and fact families' },
    'g2-math/pv4': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L03.04', does: 'jump 10 or 100 more or less' },
    /* Grade 2 Word Study (Mrs. Khaver's units) -> Snowline (v2/app/games/snowline, one level per unit, ws-bank.js made from the lessons) */
    /* Grade 2 Math, arrays -> The Sky Bridges, level R1 (rows of chairs) */
    'g2-math/num2': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L03.04', does: 'rows of chairs (arrays)' },
    'g1-words/ws1': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U01', does: 'ski the gates for Level 1 Word Study Unit 1' },
    'g1-words/ws2': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U02', does: 'ski the gates for Level 1 Word Study Unit 2' },
    'g1-words/ws3': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U03', does: 'ski the gates for Level 1 Word Study Unit 3' },
    'g1-words/ws4': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U04', does: 'ski the gates for Level 1 Word Study Unit 4' },
    'g1-words/ws5': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U05', does: 'ski the gates for Level 1 Word Study Unit 5' },
    'g1-words/ws5b': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U05B', does: 'ski the gates for Level 1 Word Study Unit 5b' },
    'g1-words/ws6': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U06', does: 'ski the gates for Level 1 Word Study Unit 6' },
    'g1-words/ws7': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U07', does: 'ski the gates for Level 1 Word Study Unit 7' },
    'g1-words/ws8': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U08', does: 'ski the gates for Level 1 Word Study Unit 8' },
    'g1-words/ws8b': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U08B', does: 'ski the gates for Level 1 Word Study Unit 8b' },
    'g1-words/ws8c': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U08C', does: 'ski the gates for Level 1 Word Study Unit 8c' },
    'g1-words/ws9': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U09', does: 'ski the gates for Level 1 Word Study Unit 9' },
    'g1-words/ws9b': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U09B', does: 'ski the gates for Level 1 Word Study Unit 9b' },
    'g1-words/ws10': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U10', does: 'ski the gates for Level 1 Word Study Unit 10' },
    'g1-words/ws11': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U11', does: 'ski the gates for Level 1 Word Study Unit 11' },
    'g1-words/ws12': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U12', does: 'ski the gates for Level 1 Word Study Unit 12' },
    'g1-words/ws13': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U13', does: 'ski the gates for Level 1 Word Study Unit 13' },
    'g1-words/ws14': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U14', does: 'ski the gates for Level 1 Word Study Unit 14' },
    'g1-words/ws15': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U15', does: 'ski the gates for Level 1 Word Study Unit 15' },
    'g1-words/ws16': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U16', does: 'ski the gates for Level 1 Word Study Unit 16' },
    'g1-words/ws16b': { game: 'snowline', name: 'Snowline', skill: 'WS.G1.U16B', does: 'ski the gates for Level 1 Word Study Unit 16b' },
    'g2-words/ws1': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U01', does: 'ski the gates for Word Study Unit 1' },
    'g2-words/ws2': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U02', does: 'ski the gates for Word Study Unit 2' },
    'g2-words/ws3': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U03', does: 'ski the gates for Word Study Unit 3' },
    'g2-words/ws4': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U04', does: 'ski the gates for Word Study Unit 4' },
    'g2-words/ws5': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U05', does: 'ski the gates for Word Study Unit 5' },
    'g2-words/ws6': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U06', does: 'ski the gates for Word Study Unit 6' },
    'g2-words/ws7': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U07', does: 'ski the gates for Word Study Unit 7' },
    'g2-words/ws8': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U08', does: 'ski the gates for Word Study Unit 8' },
    'g2-words/ws9': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U09', does: 'ski the gates for Word Study Unit 9' },
    'g2-words/ws10': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U10', does: 'ski the gates for Word Study Unit 10' },
    'g2-words/ws11': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U11', does: 'ski the gates for Word Study Unit 11' },
    'g2-words/ws12': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U12', does: 'ski the gates for Word Study Unit 12' },
    'g2-words/ws13': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U13', does: 'ski the gates for Word Study Unit 13' },
    'g2-words/ws14': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U14', does: 'ski the gates for Word Study Unit 14' },
    'g2-words/ws15': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U15', does: 'ski the gates for Word Study Unit 15' },
    'g2-words/ws16': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U16', does: 'ski the gates for Word Study Unit 16' },
    'g2-words/ws17': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U17', does: 'ski the gates for Word Study Unit 17' },
    'g2-words/ws18': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U18', does: 'ski the gates for Word Study Unit 18' },
    'g2-words/ws19': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U19', does: 'ski the gates for Word Study Unit 19' },
    'g2-words/ws20': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U20', does: 'ski the gates for Word Study Unit 20' },
    'g2-words/ws21': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U21', does: 'ski the gates for Word Study Unit 21' },
    'g2-words/ws22': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U22', does: 'ski the gates for Word Study Unit 22' },
    'g2-words/ws23': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U23', does: 'ski the gates for Word Study Unit 23' },
    'g2-words/ws24': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U24', does: 'ski the gates for Word Study Unit 24' },
    'g2-words/ws25': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U25', does: 'ski the gates for Word Study Unit 25' },
    'g2-words/ws26': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U26', does: 'ski the gates for Word Study Unit 26' },
    'g2-words/ws27': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U27', does: 'ski the gates for Word Study Unit 27' },
    'g2-words/ws28': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U28', does: 'ski the gates for Word Study Unit 28' },
    'g2-words/ws29': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U29', does: 'ski the gates for Word Study Unit 29' },
    'g2-words/ws30': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U30', does: 'ski the gates for Word Study Unit 30' },
    /* Level 4 Word Study -> Snowline's Level 4 mountain (one level per unit, the same skill code) */
    'g4-words/ws1': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U01', does: 'ski the gates for Level 4 Word Study Unit 1' },
    'g4-words/ws2': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U02', does: 'ski the gates for Level 4 Word Study Unit 2' },
    'g4-words/ws3': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U03', does: 'ski the gates for Level 4 Word Study Unit 3' },
    'g4-words/ws4': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U04', does: 'ski the gates for Level 4 Word Study Unit 4' },
    'g4-words/ws5': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U05', does: 'ski the gates for Level 4 Word Study Unit 5' },
    'g4-words/ws6': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U06', does: 'ski the gates for Level 4 Word Study Unit 6' },
    'g4-words/ws7': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U07', does: 'ski the gates for Level 4 Word Study Unit 7' },
    'g4-words/ws8': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U08', does: 'ski the gates for Level 4 Word Study Unit 8' },
    'g4-words/ws9': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U09', does: 'ski the gates for Level 4 Word Study Unit 9' },
    'g4-words/ws10': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U10', does: 'ski the gates for Level 4 Word Study Unit 10' },
    'g4-words/ws11': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U11', does: 'ski the gates for Level 4 Word Study Unit 11' },
    'g4-words/ws12': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U12', does: 'ski the gates for Level 4 Word Study Unit 12' },
    'g4-words/ws13': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U13', does: 'ski the gates for Level 4 Word Study Unit 13' },
    'g4-words/ws14': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U14', does: 'ski the gates for Level 4 Word Study Unit 14' },
    'g4-words/ws15': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U15', does: 'ski the gates for Level 4 Word Study Unit 15' },
    'g4-words/ws16': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U16', does: 'ski the gates for Level 4 Word Study Unit 16' },
    'g4-words/ws17': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U17', does: 'ski the gates for Level 4 Word Study Unit 17' },
    'g4-words/ws18': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U18', does: 'ski the gates for Level 4 Word Study Unit 18' },
    'g4-words/ws19': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U19', does: 'ski the gates for Level 4 Word Study Unit 19' },
    'g4-words/ws20': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U20', does: 'ski the gates for Level 4 Word Study Unit 20' },
    'g4-words/ws21': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U21', does: 'ski the gates for Level 4 Word Study Unit 21' },
    'g4-words/ws22': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U22', does: 'ski the gates for Level 4 Word Study Unit 22' },
    'g4-words/ws23': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U23', does: 'ski the gates for Level 4 Word Study Unit 23' },
    'g4-words/ws24': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U24', does: 'ski the gates for Level 4 Word Study Unit 24' },
    'g4-words/ws25': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U25', does: 'ski the gates for Level 4 Word Study Unit 25' },
    'g4-words/ws26': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U26', does: 'ski the gates for Level 4 Word Study Unit 26' },
    'g4-words/ws27': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U27', does: 'ski the gates for Level 4 Word Study Unit 27' },
    'g4-words/ws28': { game: 'snowline', name: 'Snowline', skill: 'WS.G4.U28', does: 'ski the gates for Level 4 Word Study Unit 28' },
    'g5-words/ws1': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U01', does: 'ski the gates for Level 5 Word Study Unit 1' },
    'g5-words/ws2': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U02', does: 'ski the gates for Level 5 Word Study Unit 2' },
    'g5-words/ws3': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U03', does: 'ski the gates for Level 5 Word Study Unit 3' },
    'g5-words/ws4': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U04', does: 'ski the gates for Level 5 Word Study Unit 4' },
    'g5-words/ws5': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U05', does: 'ski the gates for Level 5 Word Study Unit 5' },
    'g5-words/ws6': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U06', does: 'ski the gates for Level 5 Word Study Unit 6' },
    'g5-words/ws7': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U07', does: 'ski the gates for Level 5 Word Study Unit 7' },
    'g5-words/ws8': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U08', does: 'ski the gates for Level 5 Word Study Unit 8' },
    'g5-words/ws9': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U09', does: 'ski the gates for Level 5 Word Study Unit 9' },
    'g5-words/ws10': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U10', does: 'ski the gates for Level 5 Word Study Unit 10' },
    'g5-words/ws11': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U11', does: 'ski the gates for Level 5 Word Study Unit 11' },
    'g5-words/ws12': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U12', does: 'ski the gates for Level 5 Word Study Unit 12' },
    'g5-words/ws13': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U13', does: 'ski the gates for Level 5 Word Study Unit 13' },
    'g5-words/ws14': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U14', does: 'ski the gates for Level 5 Word Study Unit 14' },
    'g5-words/ws15': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U15', does: 'ski the gates for Level 5 Word Study Unit 15' },
    'g5-words/ws16': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U16', does: 'ski the gates for Level 5 Word Study Unit 16' },
    'g5-words/ws17': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U17', does: 'ski the gates for Level 5 Word Study Unit 17' },
    'g5-words/ws18': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U18', does: 'ski the gates for Level 5 Word Study Unit 18' },
    'g5-words/ws19': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U19', does: 'ski the gates for Level 5 Word Study Unit 19' },
    'g5-words/ws20': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U20', does: 'ski the gates for Level 5 Word Study Unit 20' },
    'g5-words/ws21': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U21', does: 'ski the gates for Level 5 Word Study Unit 21' },
    'g5-words/ws22': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U22', does: 'ski the gates for Level 5 Word Study Unit 22' },
    'g5-words/ws23': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U23', does: 'ski the gates for Level 5 Word Study Unit 23' },
    'g5-words/ws24': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U24', does: 'ski the gates for Level 5 Word Study Unit 24' },
    'g5-words/ws25': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U25', does: 'ski the gates for Level 5 Word Study Unit 25' },
    'g5-words/ws26': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U26', does: 'ski the gates for Level 5 Word Study Unit 26' },
    'g5-words/ws27': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U27', does: 'ski the gates for Level 5 Word Study Unit 27' },
    'g5-words/ws28': { game: 'snowline', name: 'Snowline', skill: 'WS.G5.U28', does: 'ski the gates for Level 5 Word Study Unit 28' },
    /* Levels 6 and 7 (seat WS7, 2026-12-20): one Snowline level per unit, made by mk-ws.js from the lesson's own words and rule */
    'g6-words/ws1': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U01', does: 'ski the gates for Level 6 Word Study Unit 1' },
    'g6-words/ws2': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U02', does: 'ski the gates for Level 6 Word Study Unit 2' },
    'g6-words/ws3': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U03', does: 'ski the gates for Level 6 Word Study Unit 3' },
    'g6-words/ws4': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U04', does: 'ski the gates for Level 6 Word Study Unit 4' },
    'g6-words/ws5': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U05', does: 'ski the gates for Level 6 Word Study Unit 5' },
    'g6-words/ws6': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U06', does: 'ski the gates for Level 6 Word Study Unit 6' },
    'g6-words/ws7': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U07', does: 'ski the gates for Level 6 Word Study Unit 7' },
    'g6-words/ws8': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U08', does: 'ski the gates for Level 6 Word Study Unit 8' },
    'g6-words/ws9': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U09', does: 'ski the gates for Level 6 Word Study Unit 9' },
    'g6-words/ws10': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U10', does: 'ski the gates for Level 6 Word Study Unit 10' },
    'g6-words/ws11': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U11', does: 'ski the gates for Level 6 Word Study Unit 11' },
    'g6-words/ws12': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U12', does: 'ski the gates for Level 6 Word Study Unit 12' },
    'g6-words/ws13': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U13', does: 'ski the gates for Level 6 Word Study Unit 13' },
    'g6-words/ws14': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U14', does: 'ski the gates for Level 6 Word Study Unit 14' },
    'g6-words/ws15': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U15', does: 'ski the gates for Level 6 Word Study Unit 15' },
    'g6-words/ws16': { game: 'snowline', name: 'Snowline', skill: 'WS.G6.U16', does: 'ski the gates for Level 6 Word Study Unit 16' },
    'g7-words/ws1': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U01', does: 'ski the gates for Level 7 Word Study Unit 1' },
    'g7-words/ws2': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U02', does: 'ski the gates for Level 7 Word Study Unit 2' },
    'g7-words/ws3': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U03', does: 'ski the gates for Level 7 Word Study Unit 3' },
    'g7-words/ws4': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U04', does: 'ski the gates for Level 7 Word Study Unit 4' },
    'g7-words/ws5': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U05', does: 'ski the gates for Level 7 Word Study Unit 5' },
    'g7-words/ws6': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U06', does: 'ski the gates for Level 7 Word Study Unit 6' },
    'g7-words/ws7': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U07', does: 'ski the gates for Level 7 Word Study Unit 7' },
    'g7-words/ws8': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U08', does: 'ski the gates for Level 7 Word Study Unit 8' },
    'g7-words/ws9': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U09', does: 'ski the gates for Level 7 Word Study Unit 9' },
    'g7-words/ws10': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U10', does: 'ski the gates for Level 7 Word Study Unit 10' },
    'g7-words/ws11': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U11', does: 'ski the gates for Level 7 Word Study Unit 11' },
    'g7-words/ws12': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U12', does: 'ski the gates for Level 7 Word Study Unit 12' },
    'g7-words/ws13': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U13', does: 'ski the gates for Level 7 Word Study Unit 13' },
    'g7-words/ws14': { game: 'snowline', name: 'Snowline', skill: 'WS.G7.U14', does: 'ski the gates for Level 7 Word Study Unit 14' },
    /* Grade 2 Grammar (seat 3L) -> The Switch Yard (v2/app/games/switch-yard, seat 3G: one line per lesson, SWBANK.rung(code)); g2-7 opens
       1.0's Noun or Action word lines, g2-11 its group-word line; a lesson code in a line's `also` opens that line (SWBANK.rung). */
    'grammar/g2-1': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.01', does: 'sort word groups: sentence or fragment' },
    'grammar/g2-2': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.02', does: 'tell or ask: statement or question' },
    'grammar/g2-3': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.03', does: 'command or exclamation' },
    'grammar/g2-4': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.04', does: 'naming part or telling part' },
    'grammar/g2-5': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.05', does: 'find where the telling part starts' },
    'grammar/g2-6': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.06', does: 'join two sentences with and' },
    'grammar/g2-7': { game: 'switch-yard', name: 'The Switch Yard', skill: 'LANG.GRAM.L01.02', does: 'noun or action word' },
    'grammar/g2-8': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.08', does: 'plurals: add -s or -es' },
    'grammar/g2-9': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.09', does: 'common or proper noun: does it need a capital?' },
    'grammar/g2-10': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.10', does: 'plurals that change: teeth, mice, sheep' },
    'grammar/g2-11': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.11', does: 'group words: a flock, a team' },
    'grammar/g2-12': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.12', does: 'the owner’s mark (’s)' },
    'grammar/g2-14': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.13', does: 'find the action word' },
    'grammar/g3-1': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.01', does: 'sort word groups: sentence or fragment' },
    'grammar/g3-2': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.02', does: 'sort sentences: statement or question' },
    'grammar/g3-9': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.07', does: 'sort word groups: sentence or fragment' },
    'grammar/g3-13': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.11', does: 'sort sentences: compound or not' },
    'grammar/g4-22': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.21', does: 'pick the verb that agrees: runs or run' },
    'grammar/g3-15': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.12', does: 'what job a word does: noun, verb or describing word' },
    'grammar/g3-16': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.13', does: 'which nouns you can touch and which name feelings or ideas' },
    'grammar/g3-18': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.14', does: 'one or more than one: singular and plural nouns' },
    'grammar/g2-15': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.14', does: 'verbs for now: runs or run' },
    'grammar/g2-16': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.15', does: 'past, now or later: walked, walk, will walk' },
    'grammar/g2-20': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.19', does: 'verbs that change for the past: went, saw' },
    'grammar/g2-21': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.20', does: 'join two words with not: isn\'t, don\'t' },
    'grammar/g2-22': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.21', does: 'pick he, it or they for a noun' },
    'grammar/g2-23': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.22', does: 'pick I or me' },
    'grammar/g2-24': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.23', does: 'pick my, his, our or their' },
    'grammar/g2-25': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.24', does: 'join I am, he is, we are: I\'m, he\'s, we\'re' },
    'grammar/g2-27': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.26', does: 'pick a or an by the next word' },
    'grammar/g2-28': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.27', does: 'pick the -er or -est word' },
    'grammar/g2-29': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.28', does: 'sort adverbs: how, when or where' },
    'grammar/g2-30': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.29', does: 'pick in, on, under, by or behind' },
    'grammar/g2-31': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.30', does: 'two sentences joined, one sentence, or needs and or but' },
    'grammar/g3-22': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.17', does: 'how each noun spells more than one: -s, -es, -ies or -ves' },
    'grammar/g3-23': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.18', does: 'pants, scissors, sheep and moose: the word that fits' },
    'grammar/g3-26': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.20', does: "one owner gets 's; more than one that owns nothing gets no mark" },
    'grammar/g3-27': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.21', does: "many owners: boys' or men's" },
    'grammar/g3-29': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.22', does: 'the verb in each sentence: what it does or is' },
    'grammar/g3-49': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.35', does: 'went, saw, ate and more: the past that changes' },
    'grammar/g3-32': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.24', does: 'the verb for every day: -s, -es or nothing' },
    'grammar/g3-33': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.25', does: 'find the subject, then the verb that matches it' },
    'grammar/g3-36': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.27', does: 'past, present or future: the verb tells when' },
    'grammar/g3-37': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.28', does: 'after will, the plain verb' },
    'grammar/g3-39': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.29', does: 'one doer, many actions: commas and the same time' },
    'grammar/g3-40': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.30', does: 'is, am, are, was, were: the verb that links' },
    'grammar/g3-42': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.31', does: "can't, didn't, won't: where the apostrophe goes" },
    'grammar/g3-44': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.32', does: 'find the helping verb before the action' },
    'grammar/g3-46': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.33', does: 'compound or complex: the part that leans' },
    'grammar/g3-47': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.34', does: 'because, when or if: what the part tells' },
    'grammar/g3-50': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.36', does: 'has or have, does or do, had or did' },
    'grammar/g3-51': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.37', does: 'find the pronoun' },
    'grammar/g3-52': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.38', does: 'the pronoun that matches its noun, and capital I' },
    'grammar/g3-53': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.39', does: 'one or more than one pronoun' },
    'grammar/g3-7': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.05', does: "pull the lever of the subject" },
    'grammar/g3-8': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.06', does: "is the yellow part the whole subject?" },
    'grammar/g3-54': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.40', does: "the doer: he, I, we, they, it" },
    'grammar/g3-55': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.41', does: "after the action: me, him, us, them" },
    'grammar/g3-56': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.42', does: "he climbs, they climb" },
    'grammar/g3-57': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.43', does: "whose: my, his, its, our, their" },
    'grammar/g3-58': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.44', does: "mine, ours, himself, themselves" },
    'grammar/g3-59': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.45', does: "we're, I'll, he's, they've" },
    'grammar/g3-60': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.46', does: "its or it's, their or they're, your or you're" },
    'grammar/g3-62': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.48', does: "a, an or the" },
    'grammar/g3-64': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.49', does: "taller than, the tallest of all" },
    'grammar/g3-65': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.50', does: "bigger, nicer, funniest: spell it right" },
    'grammar/g3-66': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.51', does: "what kind, or how: quick or quickly" },
    'grammar/g3-67': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.52', does: "does it tell where, or when?" },
    'grammar/g3-68': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.53', does: "ran faster, ran the fastest" },
    'grammar/g3-69': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.54', does: "more careful, the most careful" },
    'grammar/g3-70': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.55', does: "pull the lever of the preposition" },
    'grammar/g3-71': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.56', does: "is the yellow part the whole phrase?" },
    'grammar/g3-34': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.26', does: 'how each verb adds -ed: just -ed, only -d, double it, or y to i' },
    'grammar/g3-4': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.03', does: 'command, fragment or statement: who and when' },
    'grammar/g3-5': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.04', does: 'question or exclamation: the word order decides the end mark' },
    'grammar/g3-10': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.08', does: 'find where the predicate starts, even with can, will or is' },
    'grammar/g3-11': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.09', does: 'one predicate, two predicates, or none' },
    'grammar/g3-12': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.10', does: 'simple, two joined, or a fragment' },
    'grammar/g3-25': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.19', does: 'two short sentences: join the doers, the things, or two ideas' },
    'grammar/g5-15': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.12', does: 'how each noun spells more than one: -s, -es, -ies or -ves' },
    'grammar/g2-26': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.25', does: 'describing words: what kind' },
    /* Level 4 grammar (seat 3L3) -> The Switch Yard's Night Express (seat 3G, 2026-12-16); g4-8 -> PL4 Spell the Plural */
    'grammar/g4-1': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.01', does: 'the four kinds of sentences' },
    'grammar/g4-2': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.02', does: 'find the simple subject' },
    'grammar/g4-3': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.03', does: 'compound subject or compound predicate' },
    'grammar/g4-4': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.04', does: 'compound sentence or not' },
    'grammar/g4-5': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.05', does: 'compound or complex' },
    'grammar/g4-8': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.08', does: 'spell the plural: -s, -es, -ies or -ves' },
    'grammar/g4-18': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.17', does: 'irregular past: sang, brought, thought' },
    'grammar/g2-17': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.16', does: 'future with will: will bake, not will bakes' },
    'grammar/g2-18': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.17', does: 'is, are, was or were' },
    'grammar/g2-19': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L02.18', does: 'has, have or had' },
    'grammar/g3-30': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.23', does: 'find the action word' },
    'grammar/g3-61': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.47', does: 'tell a describing word from a noun or a verb' },
    'grammar/g3-66': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.51', does: 'adverbs that tell how: quickly, softly' },   /* line A1 How Did He Do It? 1 (A1 also opens GRAM.L03.51) */
    'grammar/g5-13': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.11', does: 'sort nouns: a thing you can touch or an idea' },
    'grammar/g3-21': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.16', does: 'plurals that change: men, feet, geese' },
    'grammar/g3-19': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L03.15', does: 'plurals of y words: bunnies or trays' },
    'grammar/g4-14': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.13', does: 'the verb agrees: sings or sing' },
    'grammar/g4-15': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.14', does: 'find the helping verb' },
    'grammar/g4-16': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.15', does: 'is, are, was, were or will with -ing' },
    'grammar/g4-17': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.16', does: 'does the verb link or help?' },
    'grammar/g4-19': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.18', does: 'can, may or must' },
    'grammar/g4-21': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.20', does: 'I or me, he or him' },
    'grammar/g4-12': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.11', does: "find the action verb, even one you cannot see" },
    'grammar/g4-20': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.19', does: "he, it, they: match the noun" },
    'grammar/g4-23': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.22', does: "my map, the map is mine" },
    'grammar/g4-24': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.23', does: "their, there or they're" },
    'grammar/g4-26': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.25', does: "two describing words in order" },
    'grammar/g4-27': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.26', does: "-er or -est, spelled right" },
    'grammar/g4-28': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.27', does: "more careful, the most careful" },
    'grammar/g4-29': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.28', does: "good, better, best; bad, worse, worst" },
    'grammar/g4-31': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.30', does: "ran faster, spoke more politely" },
    'grammar/g4-32': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.31', does: "one no-word in a sentence" },
    'grammar/g4-33': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.32', does: "behind, across, after: the preposition that fits" },
    'grammar/g4-34': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.33', does: "join two short sentences the right way" },
    'grammar/g4-35': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.34', does: "to, too or two" },
    'grammar/g5-1': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.01', does: "whole sentence, or what is missing" },
    'grammar/g5-2': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.02', does: "command, exclamation or question, by word order" },
    'grammar/g5-3': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.03', does: "the simple predicate, with its helping verb" },
    'grammar/g5-4': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.04', does: "join two subjects or two verbs; they ring, he rings" },
    'grammar/g5-6': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.05', does: "and, but or or, by what it means" },
    'grammar/g5-7': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.06', does: "fix a run-on two ways" },
    'grammar/g5-9': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.07', does: "two short sentences become one" },
    'grammar/g5-10': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.08', does: "because, when, if, before, after" },
    'grammar/g5-11': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.09', does: "run-on, fragment or whole sentence" },
    'grammar/g5-12': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.10', does: "common noun or proper noun" },
    'grammar/g5-35': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.30', does: "Avrumi and I, Avrumi and me" },
    'grammar/g5-37': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.31', does: "find everyone, nobody, both, many" },
    'grammar/g5-38': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.32', does: "he climbs, both climb, everyone claps" },
    'grammar/g5-39': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.33', does: "I'm, they'll, you've" },
    'grammar/g5-41': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.34', does: "my map, the map is mine" },
    'grammar/g5-43': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.35', does: "here or hear, knew or new, to, two, too" },
    'grammar/g5-44': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.36', does: "its or it's, whose or who's" },
    'grammar/g5-46': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.37', does: "there, their or they're" },
    'grammar/g5-47': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.38', does: "can the clause stand alone?" },
    'grammar/g5-48': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.39', does: "commas around an appositive" },
    'grammar/g5-49': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L05.40', does: "clause or phrase" },
    'grammar/g4-30': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.29', does: 'adverbs: quick or quickly' },
    'grammar/g4-13': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.12', does: 'past, present or future' },
    'grammar/g4-6': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.06', does: 'find run-ons: no mark, or only a comma' },
    'grammar/g4-7': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.07', does: 'common or proper: which names need a capital' },
    'grammar/g4-9': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.09', does: 'plurals that change, and group words' },
    'grammar/g4-10': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.10', does: 'who owns it: one owner or many' },
    'grammar/g4-25': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L04.24', does: 'describing words: find the adjective' },
    /* Grade 3 Math, times and divide facts -> The Sky Bridges (v2/app/games/sky-bridges, levels by rung in its bank.js) */
    'g3-math/div1': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.07', does: 'share or make groups' },
    /* the times lessons -> The Fruit Cart (row C-FOCUS, HoS 2026-12-20: the first focus-training game; v2/app/games/focus-cart) */
    'g3-math/times1': { game: 'focus-cart', name: 'The Fruit Cart', skill: 'MATH.OPS.L04.04', does: 'catch times 0, 1, 2, 5 and 10' },
    'g3-math/times2': { game: 'focus-cart', name: 'The Fruit Cart', skill: 'MATH.OPS.L04.05', does: 'catch times 3, 4 and 6' },
    'g3-math/times3': { game: 'focus-cart', name: 'The Fruit Cart', skill: 'MATH.OPS.L04.06', does: 'catch times 7, 8 and 9' },
    'g3-math/times4': { game: 'focus-cart', name: 'The Fruit Cart', skill: 'MATH.OPS.L04.01', does: 'catch every times fact to 10 × 10' },
    'g3-math/div2': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.02', does: 'divide facts' },
    'g3-math/sq1': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.11', does: 'square facts' },
    'g3-math/div3': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.02', does: 'divide by 2, 5 and 10' },
    'g3-math/div4': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.13', does: 'divide by 9' },
    'g3-math/times5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.08', does: 'times tens (3 × 40)' },
    /* Level 6 Math (seat 2L) -> The Sky Bridges chapter 8 */
    'g6-math/exp7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L07.03', does: 'powers in the right order' },
    'g6-math/prop7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L07.05', does: 'swap, group and share to work it out fast' },
    'g6-math/int7a': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L07.01', does: 'add and take away negatives' },
    'g6-math/int7b': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L08.02', does: 'times and divide negatives' },
    'g6-math/expr7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L07.04', does: 'letters and square roots' },
    'g6-math/eq7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L07.06', does: 'find x: one-step equations' },
    /* Grade 4 Math (seat 2L) -> The Sky Bridges, chapter 7 */
    'g4-math/fact12': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L05.12', does: 'times and divide facts to 12' },
    'g4-math/cmp5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L05.04', does: 'times as many' },
    'g4-math/fact5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L05.11', does: 'factor pairs' },
    /* Levels 6-7 Math (seat 2L, 2L2) -> The Sky Bridges chapter 9 "The High Peaks" (2G2, 2026-12-18) */
    'g6-math/frac7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.FRAC.L07.01', does: 'times and divide fractions' },
    'g7-math/rat8a': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L08.01', does: 'add and take away below zero' },
    'g7-math/rat8b': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L08.03', does: 'times and divide below zero' },
    'g7-math/simp8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L08.03', does: 'simplify: share and like terms' },
    'g7-math/eq8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L08.04', does: 'two-step equations' },
    'g7-math/ineq8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L08.05', does: 'x on both sides, and inequalities' },
    'g7-math/prop8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L08.01', does: 'unit rates and proportions' },
    'g7-math/scale8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L08.01', does: 'scale drawings' },
    'g7-math/pct8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L08.02', does: 'percents and percent change' },
    'g7-math/story8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L08.05', does: 'stories below zero' },
    'g8-math/fn9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.FUNC.L09.01', does: 'function rules and patterns' },
    'g8-math/slope9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L09.01', does: 'slope: rise over run' },
    'g8-math/line9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.FUNC.L09.02', does: 'y = mx + b' },
    'g8-math/solve9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L09.03', does: 'equations with brackets' },
    'g8-math/sys9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L09.04', does: 'where two lines meet' },
    'g8-math/exp9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L09.02', does: 'powers and big numbers' },
    /* M6 (2026-12-20): lessons that fit a level already built */
    'g1-math/add3n': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.05', lv: 'D7', does: 'add three numbers: find a ten' },
    'g1-math/story': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.OPS.L03.06', lv: 'W3', does: 'story orders: add or take away?' },
    'g3-math/per3': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.MEAS.L05.02', lv: 'AR', does: 'area and perimeter' },
    /* M6 (2026-12-20): Level 6 lessons in Sky chapter c8, Level 8 est9 and pyth9 in c11 */
    'g6-math/area7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L07.01', lv: 'AZ', does: 'areas of shapes' },
    'g6-math/pct7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L07.03', lv: 'PU', does: 'percent of a number, a sale, maaser' },
    'g6-math/ratio7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L07.02', lv: 'RO', does: 'ratio tables, unit rates, map scale' },
    'g6-math/stat7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.STAT.L07.01', lv: 'SD', does: 'mean, median, range' },
    'g6-math/vol7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L07.02', lv: 'BX', does: 'wrap and fill boxes' },
    'g8-math/est9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L09.03', lv: 'ES', does: 'estimate a square root' },
    'g8-math/pyth9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L09.03', lv: 'PY', does: 'the long side and a leg' },
    /* M6 part 2 (2026-12-20) */
    'g1-math/eqs': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L02.08', lv: 'EQ', does: 'make both sides the same' },
    'g2-math/num1': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L03.11', lv: 'OE', does: 'odd and even' },
    'g3-math/pat1': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.10', lv: 'PT', does: 'find the rule' },
    'g3-math/meas3a': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.MEAS.L05.02', lv: 'AR', does: 'area: rows times columns' },
    'g8-math/nonlin9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'g8-math/nonlin9', lv: 'NL', does: 'linear or not' },
    'g8-math/root9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L09.02', does: 'square and cube roots' },
    'g8-math/real9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L09.01', does: 'rational or irrational' },
    /* Level 6-8 Math (seat M2, 2026-12-20) -> The Sky Bridges, its M2 levels (bank.js) */
    'g6-math/prob7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.STAT.L08.02', does: 'chance and outcomes' },
    'g6-math/quad7': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L07.05', does: 'four quadrants and inequalities' },
    'g7-math/int8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.ALG.L08.06', does: 'savings interest' },
    'g8-math/rep9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.NUM.L09.04', does: 'repeating decimals as fractions' },
    'g8-math/tran9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L09.01', does: 'slide, flip and turn' },
    'g8-math/ang9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L09.02', does: 'parallel lines and triangle angles' },
    'g8-math/vol9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L09.04', does: 'volume of cylinders, cones and balls' },
    'g8-math/data9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.STAT.L09.01', does: 'box plots and spread' },
    'g8-math/table9': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.STAT.L09.02', does: 'two-way tables' },
    /* passed lessons that had no game (seat 2G2, 2026-12-18): Level 4 in chapter c7, Level 7 in chapter c9 */
    'g4-math/area5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.MEAS.L05.02', does: 'area and perimeter' },
    'g4-math/plot5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.STAT.L05.01', does: 'mode, median and range' },
    'g4-math/neg5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'g4-math/neg5', lv: 'NG', does: 'temperatures below zero' },
    'g4-math/ang5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L05.01', does: 'angles in degrees' },
    'g7-math/circ8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L08.02', does: 'around a circle' },
    'g7-math/geo8': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.GEO.L08.03', does: 'volume of prisms and cylinders' },
    'g3-math/dec3': { game: 'harbour', name: 'The Harbour Pilot', skill: 'MATH.FRAC.L06.02', lv: 'T1,T2,T3', does: 'fill the lock to tenths and hundredths' },
    'g4-math/dec5': { game: 'harbour', name: 'The Harbour Pilot', skill: 'MATH.FRAC.L05.04', lv: 'K1,K2', does: 'thousandths, and which mark is higher' },
    'g4-math/adec5': { game: 'harbour', name: 'The Harbour Pilot', skill: 'MATH.OPS.L06.03', lv: 'Q1,Q2', does: 'add and take away decimals' },
    'g5-math/mdec6': { game: 'harbour', name: 'The Harbour Pilot', skill: 'MATH.FRAC.L06.04', lv: 'C1,C2', does: 'times a decimal' },
    'g6-math/dec7': { game: 'harbour', name: 'The Harbour Pilot', skill: 'MATH.OPS.L07.02', lv: 'M1,M2', does: 'times and share by a decimal' },
    'g6-math/fdp7': { game: 'harbour', name: 'The Harbour Pilot', skill: 'MATH.ALG.L07.07', lv: 'P1,P2', does: 'percent and decimal on one gauge' },
    'g7-math/dec8': { game: 'harbour', name: 'The Harbour Pilot', skill: 'MATH.NUM.L08.04', lv: 'N1,N2', does: 'fractions as decimals that stop or repeat' },
    /* Grammar mechanics (seat 3L family) -> The Case Files, one lesson level each (seat 3G2, 2026-12-18): the lesson's rule and words, in Lanternford */
    'grammar/g2-13': { game: 'case', name: 'The Case Files', skill: 'MECH.L02.01', does: 'fix the commas in lists and dates' },
    'grammar/g2-32': { game: 'case', name: 'The Case Files', skill: 'MECH.L02.02', does: 'put talking marks on what he says' },
    'grammar/g2-33': { game: 'case', name: 'The Case Files', skill: 'MECH.L02.03', does: 'capitals in book titles' },
    'grammar/g3-3': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.01', does: 'capitals and end marks' },
    'grammar/g3-6': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.02', does: 'a period or ! for commands' },
    'grammar/g3-14': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.03', does: 'a comma before and, but, or' },
    'grammar/g3-17': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.04', does: 'capitals on names' },
    'grammar/g3-20': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.05', does: 'the right end mark for each kind' },
    'grammar/g3-24': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.06', does: 'commas for places and letters' },
    'grammar/g3-28': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.07', does: 'whose is it? the apostrophe' },
    'grammar/g3-31': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.08', does: 'talking marks and times' },
    'grammar/g3-35': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.09', does: 'short forms: Mr., St., Jan.' },
    'grammar/g3-38': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.10', does: 'book titles: the last word too' },
    'grammar/g3-63': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.15', does: 'commas in lists of actions and dates' },
    'grammar/g4-11': { game: 'case', name: 'The Case Files', skill: 'MECH.L04.01', does: 'plural or owner? the apostrophe' },
    'grammar/g4-36': { game: 'case', name: 'The Case Files', skill: 'MECH.L04.02', does: 'commas after yes, with names, in lists' },
    'grammar/g4-37': { game: 'case', name: 'The Case Files', skill: 'MECH.L04.03', does: 'talking marks with said before or after' },
    'grammar/g4-38': { game: 'case', name: 'The Case Files', skill: 'MECH.L04.04', does: 'capitals in titles' },
    'grammar/g4-39': { game: 'case', name: 'The Case Files', skill: 'MECH.L04.05', does: 'short forms: Dr., Ave., Feb.' },
    'grammar/g4-40': { game: 'case', name: 'The Case Files', skill: 'MECH.L04.06', does: 'letters: the date, greeting and closing' },
    'grammar/g5-5': { game: 'case', name: 'The Case Files', skill: 'MECH.L05.01', does: 'commas around names and before isn\u2019t it' },
    'grammar/g5-8': { game: 'case', name: 'The Case Files', skill: 'MECH.L05.02', does: 'commas in compound sentences' },
    'grammar/g5-14': { game: 'case', name: 'The Case Files', skill: 'MECH.L05.03', does: 'capitals in names of two words' },
    'grammar/g6-35': { game: 'case', name: 'The Case Files', skill: 'MECH.L06.01', does: 'capitals: titles, months, seasons' },
    'grammar/g6-36': { game: 'case', name: 'The Case Files', skill: 'MECH.L06.02', does: "commas in lists, after openers, in joined sentences, and around names" },
    'grammar/g6-37': { game: 'case', name: 'The Case Files', skill: 'MECH.L06.03', does: "the semicolon between two whole sentences and the colon before a list" },
    'grammar/g6-38': { game: 'case', name: 'The Case Files', skill: 'MECH.L06.04', does: "talking marks around exact words, and how a title is written" },
    'grammar/g6-39': { game: 'case', name: 'The Case Files', skill: 'MECH.L06.05', does: "apostrophes, the hyphen in twenty-one, the dash and parentheses" },
    'grammar/g5-36': { game: 'case', name: 'The Case Files', skill: 'MECH.L05.06', does: "talking marks around his exact words, with said first or last" },
    'grammar/g5-40': { game: 'case', name: 'The Case Files', skill: 'MECH.L05.07', does: "short forms: Mr. and Dr., initials, a.m. and p.m." },
    'grammar/g5-42': { game: 'case', name: 'The Case Files', skill: 'MECH.L05.08', does: "the owner's apostrophe for one or more, and -self words" },
    'grammar/g5-45': { game: 'case', name: 'The Case Files', skill: 'MECH.L05.09', does: "capitals and end marks in our poem, and capitals in its title" },
    'grammar/g6-1': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.01', does: "sorts sentences into statement, question, command and exclamation by their job" },
    'grammar/g6-2': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.02', does: "sorts fragments, run-ons and whole sentences" },
    'grammar/g6-3': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.03', does: "sorts compound subjects, compound predicates and compound sentences" },
    'grammar/g6-4': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.04', does: "sorts nouns: common, proper, collective, compound" },
    'grammar/g6-5': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.05', does: "picks the owner's form for one or many owners, and the commas around an extra fact" },
    'grammar/g6-6': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.06', does: "sorts direct objects, indirect objects and words that are neither" },
    'grammar/g6-7': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.07', does: "sorts verbs in their sentence: transitive or intransitive" },
    'grammar/g6-8': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.08', does: "sorts the word after the verb: predicate noun, predicate adjective or direct object" },
    'grammar/g6-9': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.09', does: "sorts verbs into their four principal parts" },
    'grammar/g6-10': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.10', does: "picks have, had or will have from the clue in the sentence" },
    'grammar/g6-11': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.11', does: "picks is, was or will be (am, are, were) before an -ing verb from the clue" },
    'grammar/g6-12': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.12', does: "picks lie or lay, sit or set, rise or raise" },
    'grammar/g6-13': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.13', does: "picks I or me, he or him, we or us, they or them, covering the other name" },
    'grammar/g6-14': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.14', does: "picks the pronoun that matches its noun: his, their, its" },
    'grammar/g6-15': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.15', does: "picks its or it's, your or you're, their or they're, whose or who's" },
    'grammar/g6-16': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.16', does: "picks the verb that agrees with everyone, both, some of, each of" },
    'grammar/g6-17': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.17', does: "sorts -self words: reflexive or intensive" },
    'grammar/g6-18': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.18', does: "picks who, whom, whose, this, these, that, those" },
    'grammar/g6-19': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.19', does: "finds the adjective, proper adjectives with their capital" },
    'grammar/g6-20': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.20', does: "picks the comparing adjective: -er, -est, more, most, better, worst" },
    'grammar/g6-21': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.21', does: "picks the comparing adverb: faster, more slowly, best, earliest" },
    'grammar/g6-22': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.22', does: "picks good or well, bad or badly by the verb before it" },
    'grammar/g6-23': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.23', does: "picks the word that keeps one no-word in the sentence" },
    'grammar/g6-24': { game: 'switch-yard', name: 'The Switch Yard', skill: 'GRAM.L06.24', does: "sorts the yellow words: whole prepositional phrase, stops too soon, or not a phrase" },
    'grammar/g3-41': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.11', does: "whole sentences and their end marks" },
    'grammar/g3-43': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.12', does: "the apostrophe: doesn't, Shmuli's, no mark on two books" },
    'grammar/g3-45': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.13', does: "talking marks with said after" },
    'grammar/g3-48': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.14', does: "the comma after a leaning part that comes first" },
    'grammar/g3-72': { game: 'case', name: 'The Case Files', skill: 'MECH.L03.16', does: "a comma after Yes, Well, First" },
    /* Reading (seats RD, RD2) -> The Word Tower, one floor per lesson (seat GAME6, 2026-12-18) */
    /* The Last Cable Car (board row C-MEAS, 2026-12-20): time and units, taken over from The Sky Bridges (its EL and UN levels stay in its bank).
       Each lesson plays its own stops in a row, 6 jobs each (v2/app/games/cable-car/bank.js). */
    'g3-math/time3': { game: 'cable-car', name: 'The Last Cable Car', skill: 'MATH.MEAS.L04.07', lv: 'T1,T2,T3', does: 'set and read the watch to the minute, minutes later, how long' },
    'g3-math/unit3': { game: 'cable-car', name: 'The Last Cable Car', skill: 'MATH.MEAS.L05.01', lv: 'U1,U2', does: 'feet, yards, gallons, quarts, pounds: big to small and small to big' },
    'g4-math/unit5': { game: 'cable-car', name: 'The Last Cable Car', skill: 'MATH.MEAS.L05.01', lv: 'U3,U4,U5', does: 'meters, grams, liters, hours: change units, two parts, compare' },
    /* Market Street (seat GAME8, 2026-12-18): time, money, measurement, geometry and data, one shop per lesson, lowest level first */
    'g0-math/long': { game: 'market', name: 'Market Street', skill: 'MATH.MEAS.L01.01', does: 'find the longest and the shortest ribbon' },
    'g0-math/where': { game: 'market', name: 'Market Street', skill: 'MATH.GEO.L01.02', does: 'put the pear above, below, beside or between' },
    'g1-math/clock': { game: 'market', name: 'Market Street', skill: 'MATH.MEAS.L02.02', does: 'set the tower clock' },
    'g1-math/coins': { game: 'market', name: 'Market Street', skill: 'MATH.MEAS.L02.03', does: 'pay at the fruit stall' },
    'g1-math/meas': { game: 'market', name: 'Market Street', skill: 'MATH.MEAS.L02.01', does: 'measure the ribbon with cubes' },
    'g1-math/shp': { game: 'market', name: 'Market Street', skill: 'MATH.GEO.L02.01', does: 'find the sign by its sides and corners' },
    'g1-math/graph': { game: 'market', name: 'Market Street', skill: 'MATH.STAT.L02.01', does: 'read the picture graph of what sold' },
    /* Level 2 shops (seat M5, 2026-12-20): the lessons have no skill code, so each shop has the game's own */
    'g2-math/geo1': { game: 'market', name: 'Market Street', skill: 'MKT.GEO.L03', does: 'name signs by sides: quadrilaterals' },
    'g2-math/time1': { game: 'market', name: 'Market Street', skill: 'MKT.TIME.L03', does: 'set the tower clock to 5 minutes' },
    'g2-math/money1': { game: 'market', name: 'Market Street', skill: 'MKT.MONEY.L03', does: 'count coins with quarters and pay' },
    'g2-math/money2': { game: 'market', name: 'Market Street', skill: 'MKT.CHANGE.L03', does: 'give change from a dollar' },
    'g2-math/len1': { game: 'market', name: 'Market Street', skill: 'MKT.LEN.L03', does: 'measure and cut ribbon in inches' },
    'g2-math/len2': { game: 'market', name: 'Market Street', skill: 'MKT.CM.L03', does: 'measure in centimeters, how much longer' },
    'g2-math/cap1': { game: 'market', name: 'Market Street', skill: 'MKT.CAP.L03', does: 'measure in cups, pints and quarts' },
    'g2-math/data1': { game: 'market', name: 'Market Street', skill: 'MKT.STAT.L03', does: 'read and make the bar graph' },
    'reading/r3-1': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L03.01', does: 'guide the boat: who, what, where and when' },
    'reading/r3-2': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L03.02', does: 'guide the boat: why it happened' },
    'reading/r3-3': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L03.03', does: 'guide the boat: read the clues' },
    'reading/r3-4': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L03.04', does: 'guide the boat: what I think, and the reason' },
    'reading/r3-5': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L03.05', does: 'guide the boat: the message' },
    'reading/r4-1': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L04.01', does: 'guide the boat: prove it with a sentence' },
    'reading/r4-2': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L04.02', does: 'guide the boat: find why he did it' },
    'reading/r4-3': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L04.03', does: 'guide the boat: what the phrase means' },
    'reading/r4-4': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L04.04', does: 'guide the boat: what the story does not say' },
    'reading/r4-5': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L04.05', does: 'guide the boat: the message and its reason' },
    'reading/r4-6': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L04.06', does: 'guide the boat: the steps in order' },
    'reading/r4-7': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L04.07', does: 'guide the boat: read the biography card' },
    'reading/r4-8': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L04.08', does: 'guide the boat: sum it up' },
    'reading/r6-1': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L06.01', does: 'guide the boat: clues to a new word' },
    'reading/r6-2': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L06.02', does: 'guide the boat: what he wants, what is in the way' },
    'reading/r6-3': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L06.03', does: 'guide the boat: ways to begin' },
    'reading/r6-4': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L06.04', does: 'guide the boat: show, don\'t tell' },
    'reading/r6-5': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L06.05', does: 'guide the boat: the facts behind the story' },
    'reading/r6-6': { game: 'word-tower', name: 'The Word Tower', skill: 'RDG.L06.06', does: 'guide the boat: the clue words around a hard word' }
  };
  /* THE GAME HALF (seat BLEND, PROMPT-V4 section 4): every core game, its picture (from art/) and whether it can open from a lesson.
     A level is ready only when MAP above names it (v2/tests/half.js checks it is in the game's bank). Everything else shows "Coming soon". */
  var GAMES = {
    /* back: false would mark a game that does not post 'half-done' yet (its lines then show "Coming soon"); every game here hands back now */
    'snowline': { name: 'Snowline', pic: '/pics/snow-pano-day.webp', alt: 'A wide snowy mountain range under a blue sky' },
    'k-numbers': { name: 'K Numbers', pic: '/pics/g1-barn-cover.webp', alt: 'Shmuli, Eli, Abba and Zeidy peek over a fence at a red barn' },
    'k-shapes': { name: 'K Shapes', pic: '/pics/g2-clue-tidy-room.webp', alt: 'A bedroom split in two: tidy on one side with toys in a box, messy on the other' },
    'yard': { name: 'The Builders’ Yard', pic: '/pics/g1-building-yard-bg.webp', alt: 'A sunny building yard with bricks and boards' },
    'harbour': { name: 'The Harbour Pilot', pic: '/pics/game-harbour-title.webp', alt: 'A harbour town where canal locks climb a hill to a stone shul with glowing windows' },
    'sky-bridges': { name: 'The Sky Bridges', pic: '/pics/dash-bridge-path.webp', alt: 'A wooden plank bridge with rope rails' },
    'switch-yard': { name: 'The Switch Yard', pic: '/pics/core-w13-linking-today.webp', alt: 'A boy links the cars of a wooden toy train' },
    'case': { name: 'The Case Files', pic: '/pics/core-c45-u41-opener.webp', alt: 'Boys work as detectives' },
    'word-tower': { name: 'The Word Tower', pic: '/pics/core-c45-b5-cover.webp', alt: 'A lighthouse on iron legs in a stormy bay at night' },
    'market': { name: 'Market Street', pic: '/pics/g1-market-square-bg.webp', alt: 'A market square with fruit stalls under striped awnings' },
    'harbour': { name: 'The Harbour Pilot', pic: '/pics/g1-harbor-bg.webp', alt: 'A harbor with a dock, boats and a lighthouse' },
    'cable-car': { name: 'The Last Cable Car', pic: '/pics/g1-cable-car-mountain-bg.webp', alt: 'A snowy mountain slope with red cable cars on a cable' },
    'flight': { name: 'The Valley Flight', pic: '/pics/emek-haelah-valley-view.webp', alt: 'A wide green valley of fields between hills' },
    'focus-cart': { name: 'The Fruit Cart', pic: '/pics/g1-harvest-market-bg.webp', alt: 'A farm market with crates of fruit and a wooden cart' },
    'bakery': { name: 'The Bakery', pic: '/pics/core-c45-p-bakery.webp', alt: 'Tzvi Hirsch and the boys help Abba in the busy bakery' }
  };
  /* the family's game when nothing names one (a lesson builder fills `game` in its data; this is only the safety net) */
  var FAMILY = [[/^g\d-words\//, 'snowline'], [/^grammar\//, 'switch-yard']];
  function here() { var m = location.pathname.match(/([a-z0-9-]+\/[a-z0-9-]+)\.html$/); return m ? m[1] : ''; }
  var open = null;
  /* THE DAY (seat BLEND, PROMPT-V6 3.4, HoS 2026-12-18: "each lesson is threaded together with that game ... part of that day's work").
     One day = Learn (the lesson, its check passed) then Play (its game at the same skill, or "Coming soon"). Kept on this device:
     localStorage 'tl2-day' = { 'g3-math/col3': { learn: '2026-12-18', play: '2026-12-18' } }. Money stays the server's (never here).
     A lesson opened from the day page carries ?day=<the day page's address>; its game half then ends after one round (ROUND). */
  var DAYKEY = 'tl2-day', ROUND = 7 * 60000;
  var DAY = {
    ymd: function () { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); },
    all: function () { try { return JSON.parse(localStorage.getItem(DAYKEY) || '{}') || {}; } catch (e) { return {}; } },
    get: function (k) { return DAY.all()[k || here()] || {}; },
    mark: function (part, k) { var a = DAY.all(), x = a[k || here()] = a[k || here()] || {}; if (!x[part]) x[part] = DAY.ymd(); try { localStorage.setItem(DAYKEY, JSON.stringify(a)); } catch (e) {} },
    back: function () { var m = /[?&]day=([^&]+)/.exec(location.search); var u = m ? decodeURIComponent(m[1]) : ''; return /^\/day\//.test(u) ? u : ''; },
    round: ROUND
  };
  window.HALF = {
    map: MAP,
    day: DAY,
    of: function (k) { return window.__noHalf ? null : MAP[k || here()] || null; },   /* __noHalf: only the lesson tests that play to Done */
    games: GAMES,
    /* pick(k, own): the game half of lesson k. own = the lesson's own `game` ('snowline', 'none', or { game, skill }).
       Order: own, then MAP (ready levels), then the plan from program.json (stage/plan.js), then the family's game.
       Returns null (no game half: the lesson is the whole job) or { game, name, pic, alt, skill, does, ready }. */
    pick: function (k, own) {
      if (window.__noHalf) return null;
      k = k || here();
      var o = own ? (typeof own === 'string' ? { game: own } : own) : null, plan = (window.HALF_PLAN || {})[k], m = MAP[k], f = null;
      FAMILY.some(function (x) { return x[0].test(k) && (f = { game: x[1] }); });
      var h = o || (m && { game: m.game, skill: m.skill }) || plan || f;
      if (!h || h.game === 'none' || !GAMES[h.game]) return null;
      var skill = h.skill || (m && m.game === h.game ? m.skill : '') || (plan && plan.game === h.game ? plan.skill : '');
      var hit = null; Object.keys(MAP).some(function (x) { return MAP[x].game === h.game && MAP[x].skill === skill && (hit = MAP[x]); });
      var G = GAMES[h.game];
      /* lv (seat 2L): the lesson's own levels ("C1,A2,A4"), when two lessons share a skill code (sky-bridges reads ?lv=) */
      var lv = (o && o.lv) || (m && m.game === h.game && m.lv) || '';
      return { game: h.game, name: G.name, pic: G.pic, alt: G.alt, skill: skill, lv: lv, does: hit ? hit.does : '', ready: !!hit && G.back !== false };
    },
    url: function (h) { if (h.page) return h.page + (h.page.indexOf('?') < 0 ? '?' : '&') + 'from=lesson'; return '/games/' + h.game + '/index.html?skill=' + encodeURIComponent(h.skill) + (h.lv ? '&lv=' + encodeURIComponent(h.lv) : '') + '&from=lesson'; },
    /* opens the game over the lesson; onClose runs when he comes back. Returns false (and runs onClose) when the lesson has no game yet. */
    open: function (k, onClose) {
      var h = k && typeof k === 'object' ? k : this.of(k);   /* k may be a picked half ({ game, name, skill }) */
      if (!h || open) { if (!h && onClose) onClose(); return !!h; }
      var d = document.createElement('div');
      d.className = 'half-game';
      d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#0d1a33';
      d.innerHTML = '<iframe src="' + this.url(h) + '" title="' + h.name + '" allow="autoplay" style="border:0;width:100%;height:100%;display:block"></iframe>';
      document.body.appendChild(d);
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
      var f = d.firstChild, timer = null;
      /* SAFETY EXIT (REV3, BLEND-1): a game that does not load, or never says 'half-done', must never trap him. A small "Back to the
         lesson" shows on the overlay if the game has not loaded in 20 s, or after 6 minutes of play. */
      var x = document.createElement('button');
      x.className = 'half-exit'; x.textContent = 'Back to the lesson'; x.hidden = true;
      x.style.cssText = 'position:absolute;left:12px;bottom:12px;z-index:2;font:800 18px system-ui,sans-serif;padding:10px 18px;border-radius:999px;border:0;background:rgba(255,255,255,.92);color:#3550a0;box-shadow:0 3px 10px rgba(0,0,0,.25);cursor:pointer';
      d.appendChild(x);
      var showX = function () { x.hidden = false; };
      timer = setTimeout(showX, 20000);
      f.addEventListener('load', function () { clearTimeout(timer); timer = setTimeout(showX, 360000); });
      /* the day's round (BLEND, PROMPT-V6 3.4): from the day, the game ends after one fixed round and hands back, whatever level he is on */
      var inDay = !!(DAY.back() || window.HALF_DAY), rt = null;
      var roundEnd = function () {
        var c = document.createElement('div'); c.className = 'half-round';
        c.style.cssText = 'position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;background:rgba(13,26,51,.72);font-family:Andika,system-ui,sans-serif';
        c.innerHTML = '<div style="background:#fffdf6;border-radius:22px;padding:26px 30px;text-align:center;max-width:340px;box-shadow:0 10px 30px rgba(0,0,0,.35)"><p style="font-size:28px;font-weight:800;margin:0 0 6px;color:#3550a0">Great playing!</p><p style="font-size:20px;margin:0 0 18px">That is today\u2019s round.</p><button type="button" class="half-roundgo" style="font:800 24px Andika,system-ui,sans-serif;border:0;border-radius:18px;padding:14px 34px;background:linear-gradient(#ffd34d,#f4b400);color:#3a2400;box-shadow:0 5px 0 #a67400;cursor:pointer">Day done</button></div>';
        d.appendChild(c); c.querySelector('button').onclick = close; };
      if (inDay) rt = setTimeout(roundEnd, (window.HALF_ROUND_MS || ROUND));
      var close = function () {
        clearTimeout(timer); clearTimeout(rt); window.removeEventListener('message', open); open = null; d.remove();
        try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (y) {}
        if (onClose) onClose();
      };
      x.onclick = close;
      /* THE SEND-BACK (F4, seat F-LOOP): the game says {half:'reteach', mistake, skill, line} when he made the same mistake twice.
         The game steps aside (hidden, waiting where he was), the lesson teaches that mistake (HALF.reteach, by default PV.reteachFor),
         then the game shows again and hears {half:'resume'}. A page with no teaching answers {half:'resume', none:true} (the game's own steps). */
      var tell = function (m) { try { f.contentWindow.postMessage(m, location.origin); } catch (y) {} };
      var roundLeft = inDay ? (window.HALF_ROUND_MS || ROUND) : 0, roundAt = Date.now();
      open = function (e) {
        if (e.source !== f.contentWindow) return;
        var m = e.data;
        if (m && typeof m === 'object' && m.half === 'reteach') {
          var teach = window.HALF.reteach || (window.PV && window.PV.reteachFor);
          if (typeof teach !== 'function') { tell({ half: 'resume', none: true }); return; }
          tell({ half: 'reteach-ok' });
          if (rt) { clearTimeout(rt); roundLeft = Math.max(60000, roundLeft - (Date.now() - roundAt)); rt = null; }   /* the day's round waits while he learns */
          clearTimeout(timer); d.style.visibility = 'hidden';
          try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (y) {}
          teach({ mistake: String(m.mistake || ''), skill: String(m.skill || ''), line: String(m.line || '') }, function () {
            if (!d.parentNode) return;
            d.style.visibility = ''; timer = setTimeout(showX, 360000);
            if (inDay && !rt) { roundAt = Date.now(); rt = setTimeout(roundEnd, roundLeft); }
            tell({ half: 'resume' });
          });
          return;
        }
        if (m !== 'half-done') return;
        close();
      };
      window.addEventListener('message', open);
      return true;
    }
  };
})();
