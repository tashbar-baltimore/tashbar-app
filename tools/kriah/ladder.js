/* Kriah ladder: every skill from the ground up, as data (HoS 2026-12-14: "from the ground up the most basic stuff ... put the whole
   ladder in and how to review it"). Plan in plain words: docs/kriah/KRIAH-ENGINE.md. The brain that reads it: tools/kriah/engine.js.
   Havarah follows the app's live Kriyah lessons (Kometz "aw", Cholam "oh", Sav without dagesh "s").
   Every ITEM is one small thing a boy can know (one letter, one nekuda, one beat, one word). Every item belongs to one STEP;
   a step NEEDS earlier steps. The brain never blames a step until it has checked the steps it needs. */

// ---- Letters. group = the order they are taught; look-alike twins are always in different groups.
const LETTERS = [
  // ch, sound, group
  ['בּ', 'b', 1], ['מ', 'm', 1], ['שׁ', 'sh', 1], ['ל', 'l', 1],
  ['ד', 'd', 2], ['נ', 'n', 2], ['ס', 's', 2], ['תּ', 't', 2], ['א', '(quiet)', 2],
  ['ג', 'g', 3], ['ק', 'k', 3], ['י', 'y', 3], ['ע', '(quiet)', 3], ['פּ', 'p', 3],
  ['ה', 'h', 4], ['ו', 'v', 4], ['ט', 't', 4], ['צ', 'tz', 4],
  ['כּ', 'k', 5], ['ר', 'r', 5], ['ז', 'z', 5], ['ח', 'ch', 5],
  ['ב', 'v', 6], ['כ', 'ch', 6], ['פ', 'f', 6], ['שׂ', 's', 6], ['ת', 's', 6],
  ['ך', 'ch (end)', 7], ['ם', 'm (end)', 7], ['ן', 'n (end)', 7], ['ף', 'f (end)', 7], ['ץ', 'tz (end)', 7],
];

// ---- Twins: pairs boys mix up. kind says WHY they get mixed, and so which fix works.
//   look  = shapes look alike (fix: a spoken "what to look for" cue, teach apart, then a contrast drill)
//   dot   = the same letter with/without a dagesh dot, or a dot that moves (fix: "find the dot first")
//   sound = sound alike in Ashkenazi reading (fix: hear-and-tap the two sounds, mouth shape)
const TWINS = [
  ['בּ', 'כּ', 'look', 'Beis has a line at the bottom right; Kaf is round with no corner.'],
  ['ב', 'כ', 'look', 'Vais has a line at the bottom right; Chaf is round with no corner.'],
  ['ד', 'ר', 'look', 'Daled has a little corner sticking out; Reish is round.'],
  ['ד', 'ך', 'look', 'Chaf Sofis goes down below the line.'],
  ['ר', 'ך', 'look', 'Chaf Sofis goes down below the line.'],
  ['ה', 'ח', 'look', 'Hei has a gap at the top left; Ches is closed.'],
  ['ח', 'ת', 'look', 'Sav has a little foot on the bottom left.'],
  ['ה', 'ת', 'look', 'Hei has a gap; Sav has a foot.'],
  ['ו', 'ז', 'look', 'Zayin wears a hat sticking out both ways.'],
  ['ו', 'ן', 'look', 'Nun Sofis goes down below the line.'],
  ['ז', 'ן', 'look', 'Nun Sofis goes down below the line.'],
  ['ג', 'נ', 'look', 'Gimmel has a little foot that walks; Nun sits flat.'],
  ['ט', 'מ', 'look', 'Tes opens at the top; Mem opens at the bottom.'],
  ['ס', 'ם', 'look', 'Samech is round; Mem Sofis is square.'],
  ['ע', 'צ', 'look', 'Tzadi has a straight back; Ayin has two arms meeting at the bottom.'],
  ['ו', 'י', 'look', 'Yud is short and stays at the top.'],
  ['בּ', 'ב', 'dot', 'Find the dot first: dot = b, no dot = v.'],
  ['כּ', 'כ', 'dot', 'Find the dot first: dot = k, no dot = ch.'],
  ['פּ', 'פ', 'dot', 'Find the dot first: dot = p, no dot = f.'],
  ['תּ', 'ת', 'dot', 'Find the dot first: dot = t, no dot = s.'],
  ['שׁ', 'שׂ', 'dot', 'Dot on the right = sh; dot on the left = s.'],
  ['ס', 'שׂ', 'sound', 'Both say s: they look different, so this is a looking slip.'],
  ['ט', 'תּ', 'sound', 'Both say t.'],
  ['כּ', 'ק', 'sound', 'Both say k.'],
  ['ח', 'כ', 'sound', 'Both say ch.'],
  ['א', 'ע', 'sound', 'Both are quiet.'],
];

// ---- Nekudos, in teaching order (twins apart: Patach waits for Kometz, Segol waits for Tzeirei).
const NEKUDOS = [
  // key, mark (on a dotted circle), sound, order
  ['kometz', 'ָ', 'aw', 1], ['chirik', 'ִ', 'ee', 2], ['cholam', 'ֹ', 'oh', 3], ['kubutz', 'ֻ', 'oo', 4], ['shuruk', 'וּ', 'oo', 4],
  ['tzeirei', 'ֵ', 'ay', 5], ['patach', 'ַ', 'ah', 6], ['segol', 'ֶ', 'eh', 7], ['sheva', 'ְ', '(quick / quiet)', 8],
  ['chataf-patach', 'ֲ', 'ah (quick)', 9], ['chataf-segol', 'ֱ', 'eh (quick)', 9], ['chataf-kometz', 'ֳ', 'aw (quick)', 9],
  ['cholam-male', 'וֹ', 'oh', 10], ['chirik-male', 'ִי', 'ee', 10],
];
const NEKUDA_TWINS = [
  ['kometz', 'patach', 'look', 'Kometz has a little leg under the line (a T); Patach is just a line.'],
  ['tzeirei', 'segol', 'look', 'Tzeirei is two dots; Segol is three.'],
  ['chirik', 'sheva', 'look', 'Chirik is one dot; Sheva is two dots standing up.'],
  ['kubutz', 'segol', 'look', 'Kubutz walks down in a slant; Segol is a triangle.'],
  ['cholam-male', 'shuruk', 'dot', 'Dot on top of the Vav = oh; dot in its middle = oo.'],
  ['sheva', 'chataf-patach', 'look', 'A Chataf has a mark beside the two dots.'],
];

// ---- Steps (the ladder). stage 0 has no page at all: it checks the ear.
//   needs = the steps under it. target = seconds for one item to count as "fast" (answer time, after the sound ends).
const STEPS = [
  { id: 'E1', stage: 0, can: 'I can clap the beats in a word I hear.', mode: 'ear', target: 3, needs: [] },
  { id: 'E2', stage: 0, can: 'I can say the first sound of a word I hear.', mode: 'ear', target: 3, needs: ['E1'] },
  { id: 'E3', stage: 0, can: 'I can put sounds together: b ... aw is "baw".', mode: 'ear', target: 3, needs: ['E2'] },
  { id: 'E4', stage: 0, can: 'I can pull a beat apart into its sounds.', mode: 'ear', target: 3, needs: ['E3'] },
  ...[1, 2, 3, 4, 5, 6, 7].map(g => ({ id: 'L' + g, stage: 1, can: 'I can say the sound of each letter in group ' + g + '.', mode: 'letter', target: 1.5,
    needs: g === 1 ? ['E2'] : ['L' + (g - 1)], live: 'LK.KRI.L01.01-04' })),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(o => ({ id: 'N' + o, stage: 2, can: 'I can say the sound of ' + NEKUDOS.filter(n => n[3] === o).map(n => n[0]).join(' and ') + '.',
    mode: 'nekuda', target: 1.5, needs: o === 1 ? ['L1'] : ['N' + (o - 1)], live: 'LK.KRI.L01.05-08' })),
  { id: 'B1', stage: 3, can: 'I can read an open beat: a letter and its nekuda (בָּ = baw).', mode: 'beat', target: 2, needs: ['L1', 'N1', 'E3'], live: 'LK.KRI.L01.05' },
  { id: 'B2', stage: 3, can: 'I can read an open beat with any letter and nekuda I know.', mode: 'beat', target: 2, needs: ['B1', 'L4', 'N5'] },
  { id: 'C1', stage: 4, can: 'I can read a closed beat: a last letter closes it (דָּג).', mode: 'word', target: 3, needs: ['B2', 'E4'], live: 'LK.KRI.L02.02.a' },
  { id: 'C2', stage: 4, can: 'I can read a word of two or three beats.', mode: 'word', target: 4, needs: ['C1'], live: 'LK.KRI.L02.02.b' },
  { id: 'R1', stage: 5, can: 'I can read Sheva: quick at the start, quiet at the end of a beat.', mode: 'word', target: 4, needs: ['C2', 'N8'], live: 'LK.KRI.L02.01.a' },
  { id: 'R2', stage: 5, can: 'I can read the three jobs of Vav: v, oh, oo.', mode: 'word', target: 4, needs: ['C2', 'N10'], live: 'LK.KRI.L02.03.a' },
  { id: 'R3', stage: 5, can: 'I can skip quiet letters (א, ה, ע with no nekuda).', mode: 'word', target: 4, needs: ['C2'], live: 'LK.KRI.L02.03.b' },
  { id: 'R4', stage: 5, can: 'I can read a Chataf: say it quick.', mode: 'word', target: 4, needs: ['R1', 'N9'], live: 'LK.KRI.L02.04.a' },
  { id: 'R5', stage: 5, can: 'I can read a dot inside a middle letter: it works twice.', mode: 'word', target: 4, needs: ['C2', 'L6'], live: 'LK.KRI.L02.05.a' },
  { id: 'R6', stage: 5, can: 'I can read end letters and a Patach at the end (רוּחַ).', mode: 'word', target: 4, needs: ['C2', 'L7'] },
  { id: 'R7', stage: 5, can: 'I can tell Kometz Katan (short "oh") in the words that have it.', mode: 'word', target: 4, needs: ['R1'] },
  { id: 'F1', stage: 6, can: 'I can read siddur words smoothly.', mode: 'fluency', target: 2, needs: ['R1', 'R2', 'R3', 'R5', 'R6'], live: 'LK.KRI.L02.06.a' },
  { id: 'F2', stage: 6, can: 'I can read a line of the siddur at davening speed.', mode: 'fluency', target: 2, needs: ['F1', 'R4'] },
  { id: 'M1', stage: 7, can: 'I know what the 100 most common siddur words mean.', mode: 'meaning', target: 3, needs: ['F1'] },
  { id: 'M2', stage: 7, can: 'I can find the root (shoresh) and guess what a new word means.', mode: 'meaning', target: 4, needs: ['M1'] },
];

// ---- Items. A sample bank big enough to run the brain; the real bank is built per step (docs/kriah/KRIAH-ENGINE.md, "The bank").
function items() {
  const out = [];
  [['E1', ['כֶּלֶב', 'שֻׁלְחָן', 'בַּיִת']], ['E2', ['מַיִם', 'דָּג', 'סֵפֶר']], ['E3', ['b + aw', 'm + ee', 'sh + oh']], ['E4', ['baw', 'lee', 'dahg']]]
    .forEach(([s, xs]) => xs.forEach(x => out.push({ id: s + ':' + x, step: s, show: x, real: true })));
  LETTERS.forEach(([ch, snd, g]) => out.push({ id: 'L:' + ch, step: 'L' + g, show: ch, say: snd, letter: ch }));
  NEKUDOS.forEach(([k, m, snd, o]) => out.push({ id: 'N:' + k, step: 'N' + o, show: m.length > 1 ? m : 'א' + m, say: snd, nekuda: k }));
  const V = { kometz: 'ָ', chirik: 'ִ', cholam: 'ֹ', tzeirei: 'ֵ', patach: 'ַ', segol: 'ֶ' };
  ['בּ', 'מ', 'שׁ', 'ל'].forEach(l => ['kometz', 'chirik', 'cholam'].forEach(v => out.push({ id: 'B:' + l + V[v], step: 'B1', show: l + V[v], letter: l, nekuda: v })));
  ['ד', 'נ', 'ה', 'ג', 'כּ', 'ר'].forEach(l => ['tzeirei', 'patach', 'segol', 'kometz'].forEach(v => out.push({ id: 'B:' + l + V[v], step: 'B2', show: l + V[v], letter: l, nekuda: v })));
  // Words. real:false = made-up words (he cannot know them by heart), real:true = real siddur words. Both in every word step,
  // so the brain can tell reading from remembering.
  const W = {
    C1: [['דָּג', 1], ['בַּת', 1], ['שָׁם', 1], ['לָמ', 0], ['דִּיס', 0], ['גֹּש', 0]],
    C2: [['זָהָב', 1], ['מֶלֶךְ', 1], ['שָׁלוֹם', 1], ['לָמִיד', 0], ['שֶׁבוֹר', 0], ['נָגִים', 0]],
    R1: [['בְּרָכָה', 1], ['שְׁמַע', 1], ['יִשְׂרָאֵל', 1], ['נְדָמִים', 0], ['בְּלָגוֹת', 0], ['שְׁמוּדָה', 0]],
    F1: [['בָּרוּךְ', 1], ['אַתָּה', 1], ['הָעוֹלָם', 1], ['בָּרוּגְ', 0], ['אַתְּמָה', 0], ['הָעוֹמָל', 0]],
  };
  Object.keys(W).forEach(s => W[s].forEach(([w, r]) => out.push({ id: 'W:' + w, step: s, show: w, real: !!r })));
  return out;
}

module.exports = { LETTERS, TWINS, NEKUDOS, NEKUDA_TWINS, STEPS, items };
