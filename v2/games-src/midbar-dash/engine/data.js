/* Midbar Dash: ALL the game's reading content, in one place (MIDBAR-DASH prompt, PART 8).
   Every fact here comes from a checked source already in the app:
     letters, names, dagesh and Shin/Sin: src/VoicePro.html (LIT) and src/OneBiteDataKodesh.html (LK.KRI.L01.01-L01.05)
     nekudos and their sounds (Litvish havara): src/VoicePro.html (VOW; Cholam "oh" as in KriyahMore.html, HoS 2026-11-30) and src/KriyahMore.html (LK.KRI.L01.06-L02.04)
     memory hooks and look-alike lines: the wording of those lessons, shortened to 12 words or fewer
   Nothing is computed from a guess. Each item carries its LK.KRI step and the file it was checked against (checked).
   The rebbe's proof sheet (docs/games/midbar-dash-proof.md) is made from this file by tools/midbar-dash-proof.js.
   Hebrew sounds are ONLY the rebbe's recordings (clip names below; art/sounds/<clip>.mp3). No computer voice ever says them. */
(function (root) {
  'use strict';
  /* ---- the Litvish sound of each consonant (VoicePro.html LIT) and of each nekuda (VoicePro.html VOW) ---- */
  var L = [
    /* id,       glyph, name,          sound, step,              hook (12 words or fewer) */
    ['alef',    'א',  'Aleph',        '',   'LK.KRI.L01.01.a', 'Aleph is quiet. It makes no sound by itself.'],
    ['beis',    'בּ', 'Beis',         'b',  'LK.KRI.L01.01.a', 'Beis has a dot inside and a corner: b.'],
    ['gimmel',  'ג',  'Gimmel',       'g',  'LK.KRI.L01.01.a', 'Gimmel kicks a foot: g.'],
    ['daled',   'ד',  'Daled',        'd',  'LK.KRI.L01.01.a', 'Daled has a roof and one leg: d.'],
    ['hei',     'ה',  'Hei',          'h',  'LK.KRI.L01.01.a', 'Hei has a roof and two legs: h.'],
    ['vav',     'ו',  'Vav',          'v',  'LK.KRI.L01.01.b', 'Vav is a plain stick: v.'],
    ['zayin',   'ז',  'Zayin',        'z',  'LK.KRI.L01.01.b', 'Zayin wears a crown: z.'],
    ['ches',    'ח',  'Ches',         'ch', 'LK.KRI.L01.01.b', 'Ches: both legs touch the roof. It says ch.'],
    ['tes',     'ט',  'Tes',          't',  'LK.KRI.L01.01.b', 'Tes is a basket, open on top: t.'],
    ['yud',     'י',  'Yud',          'y',  'LK.KRI.L01.01.b', 'Yud is tiny and floats up high: y.'],
    ['kaf',     'כּ', 'Kaf',          'k',  'LK.KRI.L01.02.a', 'Kaf is a round cup with a dot: k.'],
    ['lamed',   'ל',  'Lamed',        'l',  'LK.KRI.L01.02.a', 'Lamed is the tallest letter: l.'],
    ['mem',     'מ',  'Mem',          'm',  'LK.KRI.L01.02.a', 'Mem has a little gap at the bottom: m.'],
    ['nun',     'נ',  'Nun',          'n',  'LK.KRI.L01.02.b', 'Nun sits flat: n.'],
    ['samech',  'ס',  'Samech',       's',  'LK.KRI.L01.02.b', 'Samech is round and closed: s.'],
    ['ayin',    'ע',  'Ayin',         '',   'LK.KRI.L01.02.b', 'Ayin is quiet, like Aleph.'],
    ['pei',     'פּ', 'Pei',          'p',  'LK.KRI.L01.02.b', 'Pei has a dot in its mouth: p.'],
    ['tzadi',   'צ',  'Tzadi',        'tz', 'LK.KRI.L01.02.c', 'Tzadi has a little arm and a flat floor: tz.'],
    ['kuf',     'ק',  'Kuf',          'k',  'LK.KRI.L01.02.c', 'Kuf’s leg dips below the line: k.'],
    ['reish',   'ר',  'Reish',        'r',  'LK.KRI.L01.02.c', 'Reish is round on top: r.'],
    ['shin',    'שׁ', 'Shin',         'sh', 'LK.KRI.L01.02.d', 'Three heads, dot on the right: sh.'],
    ['tav',     'תּ', 'Tav',          't',  'LK.KRI.L01.02.d', 'Tav has a foot. Dot inside: t.'],
    ['fchaf',   'ך',  'Final Chaf',   'ch', 'LK.KRI.L01.03.a', 'Final Chaf stretches its back down below the line: ch.'],
    ['fmem',    'ם',  'Final Mem',    'm',  'LK.KRI.L01.03.a', 'Final Mem is a closed square box.'],
    ['fnun',    'ן',  'Final Nun',    'n',  'LK.KRI.L01.03.a', 'Final Nun drops below the line. Vav stays up.'],
    ['ffei',    'ף',  'Final Fei',    'f',  'LK.KRI.L01.03.a', 'Final Fei keeps its tongue and drops down.'],
    ['ftzadi',  'ץ',  'Final Tzadi',  'tz', 'LK.KRI.L01.03.a', 'Final Tzadi keeps its arm and drops down.'],
    ['veis',    'ב',  'Veis',         'v',  'LK.KRI.L01.05.a', 'No dot inside? Veis says v.'],
    ['chaf',    'כ',  'Chaf',         'ch', 'LK.KRI.L01.05.a', 'No dot in the round cup? Chaf says ch.'],
    ['fei',     'פ',  'Fei',          'f',  'LK.KRI.L01.05.b', 'No dot inside the mouth? Fei says f.'],
    ['sav',     'ת',  'Sav',          's',  'LK.KRI.L01.05.b', 'Tav with no dot is Sav: s.'],
    ['sin',     'שׂ', 'Sin',          's',  'LK.KRI.L01.05.c', 'Three heads, dot on the left: s.']
  ];
  /* nekudos: id, mark (on a dotted circle when shown alone), name, Litvish sound (VOW), sound group, step, hook */
  var N = [
    ['kometz',  'ָ', 'Kometz',        'aw', 'aw', 'LK.KRI.L01.06.a', 'Kometz is a little T under the letter. It says aw.'],
    ['patach',  'ַ', 'Patach',        'ah', 'ah', 'LK.KRI.L01.06.b', 'Patach is a flat line, with no leg. It says ah.'],
    ['tzeirei', 'ֵ', 'Tzeirei',       'ay', 'ay', 'LK.KRI.L01.07.a', 'Two dots side by side, like eyes. Tzeirei says ay.'],
    ['segol',   'ֶ', 'Segol',         'eh', 'eh', 'LK.KRI.L01.07.b', 'Three dots like a little triangle. Segol says eh.'],
    ['sheva',   'ְ', 'Sheva',         '’', 'uh', 'LK.KRI.L02.01.a', 'Two dots, one on top of the other: Sheva.'],
    ['cholam',  'ֹ', 'Cholam',        'oh', 'oh', 'LK.KRI.L01.08.a', 'One dot on top, at the left corner. Cholam says oh.'],
    ['chirik',  'ִ', 'Chirik',        'ee', 'ee', 'LK.KRI.L01.07.c', 'One dot under the letter. Chirik says ee.'],
    ['kubutz',  'ֻ', 'Kubutz',        'oo', 'oo', 'LK.KRI.L01.08.b', 'Three slanted dots under the letter. Kubutz says oo.'],
    ['shuruk',  'וּ', 'Shuruk',  'oo', 'oo', 'LK.KRI.L01.08.b', 'A Vav with a dot in its middle also says oo.'],
    ['chpatach','ֲ', 'Chataf Patach', 'ah', 'ah', 'LK.KRI.L02.04.a', 'Patach with a Sheva beside it: a quick ah.'],
    ['chsegol', 'ֱ', 'Chataf Segol',  'eh', 'eh', 'LK.KRI.L02.04.a', 'Segol with a Sheva beside it: a quick eh.'],
    ['chkometz','ֳ', 'Chataf Kometz', 'aw', 'aw', 'LK.KRI.L02.04.a', 'Kometz with a Sheva beside it: a quick aw.']
  ];
  /* consonant sound -> clip-safe name (19 sounds; letters that sound the same share a sound) */
  var CS = { b: 'b', v: 'v', g: 'g', d: 'd', h: 'h', z: 'z', ch: 'ch', t: 't', y: 'y', k: 'k', l: 'l', m: 'm', n: 'n', s: 's', p: 'p', f: 'f', tz: 'tz', r: 'r', sh: 'sh' };
  var ITEMS = {}, ORDER = [];
  function add(it) { ITEMS[it.id] = it; ORDER.push(it.id); return it; }
  L.forEach(function (r) {
    add({ id: r[0], kind: 'letter', he: r[1], name: r[2], snd: 'L:' + (r[3] || '-'), cs: r[3], step: r[4], hook: r[5],
      clip: 'md-name-' + r[0], say: r[2], checked: 'src/VoicePro.html LIT; src/OneBiteDataKodesh.html ' + r[4] });
  });
  N.forEach(function (r) {
    add({ id: 'n.' + r[0], kind: 'nek', mark: r[1], he: r[0] === 'shuruk' ? 'וּ' : 'א' + r[1], name: r[2], vow: r[3], snd: 'N:' + r[4], vg: r[4], step: r[5], hook: r[6],
      clip: 'md-nek-' + r[0], vclip: r[4] === 'uh' ? '' : 'md-vow-' + r[4], say: r[2], checked: 'src/VoicePro.html VOW; src/KriyahMore.html ' + r[5] });
  });
  /* a syllable: one letter + one nekuda. Its sound is the letter's consonant + the nekuda's vowel group, so letters and nekudos
     that sound alike (Litvish) get the SAME sound key: those can never sit together in a listening gate. */
  function syl(letterId, nekId, glyph) {
    var l = ITEMS[letterId], n = ITEMS['n.' + nekId]; if (!l || !n) throw new Error('Midbar Dash data: unknown ' + letterId + '/' + nekId);
    var c = l.cs, vg = n.vg, sound = (c || '') + (vg === 'uh' ? '’' : vg);
    var clip = c ? 'md-syl-' + CS[c] + '-' + vg : (vg === 'uh' ? '' : 'md-vow-' + vg);
    var hook = vg === 'uh' ? l.name + ' with a Sheva at the start: a quick ' + c + '.'
      : (c ? l.name + ' says ' + c + '. ' + n.name + ' says ' + n.vow + '. Together: ' + sound + '.'
        : l.name + ' is quiet. ' + n.name + ' says ' + n.vow + '.');
    return add({ id: letterId + '.' + nekId, kind: 'syl', he: glyph, letter: letterId, nek: nekId, name: l.name + ' ' + n.name, sound: sound,
      snd: 'S:' + (c || '-') + ':' + vg, step: n.step, hook: hook, clip: clip, checked: 'src/KriyahMore.html ' + n.step + ' (same letter and nekuda, or the same rule)' });
  }
  /* World 2 syllables, by nekuda (letters he met in World 1; the shapes of KriyahMore.html's own questions) */
  var SY = {
    kometz:  [['alef', 'אָ'], ['beis', 'בָּ'], ['mem', 'מָ'], ['lamed', 'לָ'], ['daled', 'דָ'], ['shin', 'שָׁ'], ['nun', 'נָ']],
    patach:  [['alef', 'אַ'], ['beis', 'בַּ'], ['mem', 'מַ'], ['lamed', 'לַ'], ['gimmel', 'גַ'], ['reish', 'רַ'], ['shin', 'שַׁ']],
    tzeirei: [['alef', 'אֵ'], ['beis', 'בֵּ'], ['daled', 'דֵ'], ['lamed', 'לֵ'], ['nun', 'נֵ'], ['reish', 'רֵ'], ['shin', 'שֵׁ']],
    segol:   [['alef', 'אֶ'], ['beis', 'בֶּ'], ['mem', 'מֶ'], ['lamed', 'לֶ'], ['gimmel', 'גֶ'], ['ches', 'חֶ']],
    sheva:   [['beis', 'בְּ'], ['mem', 'מְ'], ['lamed', 'לְ'], ['shin', 'שְׁ'], ['nun', 'נְ'], ['daled', 'דְ']],
    cholam:  [['alef', 'אֹ'], ['beis', 'בֹּ'], ['lamed', 'לֹ'], ['daled', 'דֹ'], ['nun', 'נֹ'], ['mem', 'מוֹ']],
    chirik:  [['alef', 'אִ'], ['beis', 'בִּ'], ['mem', 'מִ'], ['lamed', 'לִ'], ['daled', 'דִ'], ['reish', 'רִ']],
    kubutz:  [['alef', 'אֻ'], ['beis', 'בֻּ'], ['lamed', 'לֻ'], ['daled', 'דֻ'], ['mem', 'מוּ', 'shuruk'], ['shin', 'שׁוּ', 'shuruk']],
    chataf:  [['alef', 'אֲ', 'chpatach'], ['hei', 'הֲ', 'chpatach'], ['ches', 'חֲ', 'chpatach'], ['alef', 'אֱ', 'chsegol'], ['alef', 'אֳ', 'chkometz'], ['ches', 'חֳ', 'chkometz']]
  };
  var SYL = {};
  Object.keys(SY).forEach(function (k) { SYL[k] = SY[k].map(function (s) { return syl(s[0], s[2] || k, s[1]).id; }); });

  /* ---- WORLD 3, Blending Bridge (part 2, HoS 2026-11-30): WHOLE WORDS, exactly as the app's live Blending lessons have them
     (src/KriyahMore.html K2, LK.KRI.L02.02.a-L02.06.a, lines 256-404; their sounds are the lessons' own). A word is split into beats ONLY where
     a lesson gives its pieces (OneBiteDataKodesh.html 792-797 tiles, KriyahMore.html 296/304/395): those are the Builder gates; every other word
     is read whole. Nothing is split by a rule. Left out on purpose: מִי and בֵּית from "Quiet Letters" (the lesson does not say which letter is quiet). */
  var WD = [
    /* step, hook kind, [he, sound, tiles?] */
    ['LK.KRI.L02.02.a', 'closed', [['בַּת', 'bas'], ['דָּג', 'dawg', ['דָּ', 'ג']], ['יָד', 'yawd'], ['שֵׁם', 'shaym', ['שֵׁ', 'ם']], ['גַּן', 'gan'], ['גַּם', 'gam'], ['גַּל', 'gal'], ['לֵב', 'layv'], ['נֵר', 'nayr'], ['עֵץ', 'aytz'], ['סַל', 'sal', ['סַ', 'ל']], ['מִן', 'min']]],
    ['LK.KRI.L02.02.b', 'two', [['זָהָב', 'zaw-hawv', ['זָ', 'הָ', 'ב']], ['יֶלֶד', 'yeh-led', ['יֶ', 'לֶ', 'ד']], ['סֵפֶר', 'say-fer'], ['לֶחֶם', 'leh-chem'], ['גָּמָל', 'gaw-mawl'], ['חָלָב', 'chaw-lawv'], ['כֶּלֶב', 'keh-lev', ['כֶּ', 'לֶ', 'ב']], ['שֶׁמֶשׁ', 'sheh-mesh'], ['דָּבָר', 'daw-vawr']]],
    ['LK.KRI.L02.03.a', 'vav', [['יוֹם', 'yohm', ['י', 'וֹ', 'ם']], ['סוּס', 'soos', ['ס', 'וּ', 'ס']], ['טוֹב', 'tohv'], ['הוּא', 'hoo'], ['אוֹר', 'ohr'], ['קוֹל', 'kohl'], ['שׁוּק', 'shook'], ['דּוֹד', 'dohd'], ['שׁוֹפָר', 'sho-fawr']]],
    ['LK.KRI.L02.03.b', 'quiet', [['מָה', 'maw', ['מָ', 'ה']], ['לֹא', 'loh', ['לֹ', 'א']], ['תּוֹרָה', 'toh-raw'], ['זֶה', 'zeh'], ['יָפֶה', 'yaw-feh'], ['בָּא', 'baw'], ['מֹשֶׁה', 'moh-sheh', ['מֹ', 'שֶׁ', 'ה']], ['שָׂדֶה', 'saw-deh', ['שָׂ', 'דֶ', 'ה']], ['קָרָא', 'kaw-raw']]],
    ['LK.KRI.L02.05.a', 'dagesh', [['שַׁבָּת', 'shab-bos'], ['אִמָּא', 'im-maw', ['אִ', 'מָּ', 'א']], ['סֻכָּה', 'sook-kaw', ['סֻ', 'כָּ', 'ה']], ['חַלָּה', 'chal-law'], ['מִטָּה', 'mit-taw'], ['אַבָּא', 'ab-baw'], ['כִּסֵּא', 'kis-say'], ['סֻכָה', 'soo-chaw', null, 'soo-chaw: no dot in the Kaf, so it says ch.'], ['חָלָה', 'chaw-law', null, 'chaw-law: no dot in the Lamed. Two open beats.']]],
    ['LK.KRI.L02.06.a', 'real', [['שָׁלוֹם', 'shaw-lohm'], ['אָמֵן', 'aw-mayn'], ['מִצְוָה', 'mitz-vaw'], ['אַבְרָהָם', 'av-raw-hawm', ['אַבְ', 'רָ', 'הָם']], ['אֱמֶת', 'eh-mes'], ['חֶסֶד', 'cheh-sed'], ['בָּרוּךְ', 'baw-rooch'], ['חֲנֻכָּה', 'cha-noo-kaw']]]
  ];
  /* the hook for each word (12 words or fewer), in the words of its lesson */
  function wordHook(kind, he, sound) {
    if (kind === 'closed') return sound + ': no nekudah on the last letter. It closes the beat.';
    if (kind === 'two') return sound + ': two beats. Read each beat, then slide them together.';
    if (kind === 'vav') return sound + (he.indexOf('וּ') >= 0 ? ': a Vav with a dot in its middle says oo.' : ': a Vav with a dot on top says oh.');
    if (kind === 'quiet') return sound + ': the last letter has no nekudah. It is quiet.';
    if (kind === 'dagesh') return sound + ': the dot in the middle closes one beat, opens the next.';
    return sound + ': read it beat by beat, then say the whole word.'; }
  var WORDS = {};
  WD.forEach(function (g) { var key = { 'LK.KRI.L02.02.a': 'closed', 'LK.KRI.L02.02.b': 'two', 'LK.KRI.L02.03.a': 'vav', 'LK.KRI.L02.03.b': 'quiet', 'LK.KRI.L02.05.a': 'dagesh', 'LK.KRI.L02.06.a': 'real' }[g[0]];
    WORDS[key] = g[2].map(function (w) { var id = 'w.' + w[1].replace(/[^a-z]/g, '');
      return add({ id: id, kind: 'word', he: w[0], name: w[1], sound: w[1], snd: 'W:' + w[1], step: g[0], hook: w[3] || wordHook(g[1], w[0], w[1]), tiles: w[2] || null,
        clip: 'md-word-' + id.slice(2), say: w[1], checked: 'src/KriyahMore.html K2 ' + g[0] + (w[2] ? '; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles' : '') }).id; }); });

  /* ---- WORLD 4, Tricky Dunes, first level: KAMATZ KATAN, the short o (LK.KRI.L03.01.a; G-K3 2026-12-03, the rung the ladder has before the
     sneaky Patach). From the live lesson's own questions (packs/KodeshMore.html, "Kriyah 3-1": teach, practice and check, each with its word): he reads
     the word and runs through the door with its right reading; the other doors are the lesson's own wrong readings. The lesson's first option is the
     right one; the doors are shuffled in the run. No recording needed (the readings are written, never spoken by a computer voice). */
  var W40SRC = [["כׇּל", ["kol", "kawl", "kal"], 0], ["בְּכׇל", ["bawchol", "b'chol", "b'chawl"], 1], ["וַיָּקׇם", ["vayawkawm", "vaykom", "vayawkom"], 2], ["וְכׇל", ["v'chol", "v'chawl", "vachol"], 0], ["מִכׇּל", ["mekol", "mikol", "mikawl"], 1], ["וַיָּמׇת", ["vayawmaws", "vayimos", "vayawmos"], 2], ["וַיָּרׇץ", ["vayawrotz", "vayawrawtz", "vayirotz"], 0], ["אׇהֳלוֹ", ["a Patach, ah", "a Kamatz Katan, short o", "a regular Kometz, aw"], 1], ["וַיָּשׇׁב", ["vayawshawv", "vayashuv", "vayawshov"], 2], ["לְכׇל", ["l'chol", "l'chawl", "lachol"], 0]];
  var W40 = W40SRC.map(function (c, n) { return add({ id: 'r.0301.' + n, kind: 'rule', he: c[0], name: c[1][c[2]], bins: c[1], bin: c[2], snd: 'R:0301' + n, step: 'LK.KRI.L03.01.a',
    hook: 'The small Kamatz says a short o.', ask: 'Read it. Run through the door that reads it right.', say: '', clip: '', checked: 'packs/KodeshMore.html LK.KRI.L03.01.a (the lesson\u2019s question and its options)' }).id; });

  /* ---- WORLD 4, Tricky Dunes (part 2): the app's live "tricky spots" lessons (src/OneBiteDataKodesh.html, LK.KRI.L03.02.a-L03.06.a). Generated from the
     lessons' own SORT activities (each word and the rule-bin the lesson puts it in, in the lesson's own words) and their MATCH pairs (word + its sound).
     Nothing is worked out by a rule here: a "rule" gate asks exactly the lesson's question about exactly the lesson's word. Hooks are each lesson's own
     summary line. (Kometz Katan, LK.KRI.L03.01.a, is World 4's first level, above.) */
  var W4SRC = [{"step": "LK.KRI.L03.02.a", "line": 228, "title": "Read the sneaky Patach under the last letter", "a": "At the very end: ah first, then the letter.", "sorts": [{"bins": ["Ah sneaks in first", "Read the normal way"], "cards": [["נֹחַ", 0], ["רוּחַ", 0], ["הַגָּבִיעַ", 0], ["וַיִּסַּע", 1], ["שָׁבַע", 1], ["בָרַח", 1]]}, {"bins": ["Under the very last letter", "Under an earlier letter"], "cards": [["אִשָּׁבֵֽעַ", 0], ["וְנָסוֹעַ", 0], ["שֹׁמֵעַ", 0], ["וַיִּסַּע", 1], ["מַיִם", 1], ["שָׁבַע", 1]]}, {"bins": ["Has a sneaky ah", "No sneaky ah"], "cards": [["אִשָּׁבֵֽעַ", 0], ["וַיֹּאמֶר", 1], ["אַבְרָהָם", 1], ["אָנֹכִי", 1]]}], "pairs": [["No-ach", "נֹחַ"], ["Roo-ach", "רוּחַ"], ["vaw-rach", "בָרַח"]]}, {"step": "LK.KRI.L03.03.a", "line": 255, "title": "Breathe out a last Hei with a dot inside", "a": "Dot inside: breathe out h. Empty: quiet.", "sorts": [{"bins": ["Breathe out h", "Quiet Hei"], "cards": [["לָהּ", 0], ["שְׁמָהּ", 0], ["כַּדָּהּ", 0], ["שָׂפָה", 1], ["דִּינָֽה", 1], ["אִשָּׁה", 1]]}, {"bins": ["Breathe out h", "Quiet Hei"], "cards": [["בָֽהּ", 0], ["לִקְרָאתָהּ", 0], ["וּלְרׇחְבָּהּ", 0], ["עֲקָרָה", 1], ["קְטוּרָֽה", 1], ["חָרָֽנָה", 1]]}, {"bins": ["Last Hei speaks", "No speaking Hei"], "cards": [["לָהּ", 0], ["וַתְּהִי", 1], ["שָׂרַי", 1], ["עֲקָרָה", 1], ["אֵין", 1], ["וָלָֽד", 1]]}], "pairs": [["kad-dawh", "כַּדָּהּ"], ["ish-shaw", "אִשָּׁה"], ["im-mawh", "אִמָּהּ"]]}, {"step": "LK.KRI.L03.04.a", "line": 282, "title": "Middle Sheva: read it or keep it quiet", "a": "Shut, then open. A strong dot opens it too.", "sorts": [{"bins": ["Sheva is read", "Sheva is quiet"], "cards": [["מִבְּאֵר", 0], ["הַדְּבָרִים", 0], ["הַשְּׁלִישִׁי", 0], ["לִשְׁאֹב", 1], ["יִשְׂרָאֵל", 1], ["אַבְרָהָם", 1]]}, {"bins": ["Read the Sheva", "Keep it quiet"], "cards": [["הַגְּמַלִּים", 0], ["הַשְּׁפָחוֹת", 0], ["כַּדְּבָרִים", 0], ["וַתִּשְׁאַב", 1], ["אַבְרָם", 1], ["וַיִּשְׁתַּחוּ", 1]]}], "pairs": []}, {"step": "LK.KRI.L03.05.a", "line": 309, "title": "Dot on top: check the letter before, Vav and Shin", "a": "Check the letter before!", "sorts": [{"bins": ["Vav says vo", "Vav says only oh"], "cards": [["מִצְוֺתַי", 0], ["עֲוֺן", 0], ["חֻקּוֹתַי", 1], ["וְתוֹרֹתָֽי", 1], ["הַגּוֹיִם", 1], ["יוֹם", 1]]}, {"bins": ["Says only oh", "Says vo"], "cards": [["שָׁלוֹם", 0], ["אוֹר", 0], ["לוֹ", 0], ["הַגּוֹיִם", 0], ["מִצְוֺתַי", 1], ["עֲוֺן", 1]]}, {"bins": ["Hat for the letter before", "Hat for the Shin or Sin"], "cards": [["שְׁלֹשָׁה", 0], ["יֹשֵׁב", 0], ["שֹׁמֵעַ", 1], ["כִּבְשֹׂת", 1]]}], "pairs": [["mitz-vo-sai", "מִצְוֺתַי"], ["a-von", "עֲוֺן"], ["chuk-ko-sai", "חֻקּוֹתַי"]]}, {"step": "LK.KRI.L03.06.a", "line": 653, "title": "Read a new word piece by piece, check the end", "a": "Pieces first, check the end, then fast.", "sorts": [{"bins": ["Ah first, then the letter", "Breathe out an h", "Keep the last letter quiet"], "cards": [["רוּחַ", 0], ["שֹׁמֵעַ", 0], ["כַּדָּהּ", 1], ["אִמָּהּ", 1], ["שָׁנָה", 2], ["אִשָּׁה", 2]]}, {"bins": ["A trick at the end", "No trick at the end"], "cards": [["לְאׇרְכָּהּ", 0], ["וּלְרׇחְבָּהּ", 0], ["קוּם", 1], ["בָּאָרֶץ", 1], ["אֶתְּנֶֽנָּה", 1]]}], "pairs": [["lig-ma-le-chaw", "לִגְמַלֶּיךָ"], ["mi-kad-daych", "מִכַּדֵּֽךְ"], ["va-yav-raych", "וַיַּבְרֵךְ"]]}];
  var W4 = {};
  W4SRC.forEach(function (L) { var key = L.step.slice(8, 13).replace('.', ''), ids = [];
    L.sorts.forEach(function (so, k) { so.cards.forEach(function (c, n) { ids.push(add({ id: 'r.' + key + '.' + k + n, kind: 'rule', he: c[0], name: so.bins[c[1]], bins: so.bins, bin: c[1], snd: 'R:' + key + k + n,
      step: L.step, hook: L.a, say: so.bins[c[1]], clip: '', checked: 'src/OneBiteDataKodesh.html line ' + L.line + ' (' + L.step + ', sort ' + (k + 1) + ')' }).id); }); });
    L.pairs.forEach(function (pr) { var id = 'w.' + pr[0].toLowerCase().replace(/[^a-z]/g, ''); if (ITEMS[id]) return;
      ids.push(add({ id: id, kind: 'word', he: pr[1], name: pr[0], sound: pr[0], snd: 'W:' + pr[0].toLowerCase(), step: L.step, hook: pr[0] + ': ' + L.a, tiles: null,
        clip: 'md-word-' + id.slice(2), say: pr[0], checked: 'src/OneBiteDataKodesh.html line ' + L.line + ' (' + L.step + ', match)' }).id); });
    W4[key] = ids; });

  /* ---- WORLD 5, Siddur Springs (part 2): the app's live tefillah-reading lessons (src/OneBiteDataKodesh.html, LK.KRI.L03.07.a-L03.10.a: Birchos
     Hashachar, Shema, Shemoneh Esrei, word trains), in the app's own safe forms (ה׳, אֱלֹקֵֽינוּ). Generated from the lessons' own activities:
     SORT cards (rule gates), MATCH pairs (read the phrase, run to its meaning: kind "phrase") and TILES in siddur order (build the order: kind
     "order"). Only pieces short enough to read on a plaque are used (16 letters or fewer); nothing is changed. */
  var W5SRC = [{"step": "LK.KRI.L03.07.a", "line": 680, "a": "The new end, right after Melech ha-olam.", "sorts": [{"bins": ["Same start: in every bracha", "New end: only in its bracha"], "cards": [["בָּרוּךְ אַתָּה", 0], ["מַלְבִּישׁ עֲרֻמִּים", 1], ["מֶֽלֶךְ הָעוֹלָם", 0], ["מַתִּיר אֲסוּרִים", 1], ["זוֹקֵף כְּפוּפִים", 1]]}, {"bins": ["Has a sneaky ah", "No sneaky ah"], "cards": [["פּוֹקֵֽחַ עִוְרִים", 0], ["מַתִּיר אֲסוּרִים", 1], ["הַנּוֹתֵן לַיָּעֵף כֹּֽחַ", 0], ["מַלְבִּישׁ עֲרֻמִּים", 1], ["זוֹקֵף כְּפוּפִים", 1], ["רוֹקַע הָאָֽרֶץ עַל הַמָּֽיִם", 1]]}], "pairs": [["Who gives", "הַנּוֹתֵן"], ["to the weary", "לַיָּעֵף"], ["strength", "כֹּֽחַ"], ["Who straightens the bent", "זוֹקֵף כְּפוּפִים"], ["Who gives strength to the weary", "הַנּוֹתֵן לַיָּעֵף כֹּֽחַ"], ["Who removes sleep from my eyes", "הַמַּעֲבִיר שֵׁנָה מֵעֵינָי"]], "orders": [{"w": ["פּוֹקֵֽחַ עִוְרִים", "מַלְבִּישׁ עֲרֻמִּים", "מַתִּיר אֲסוּרִים", "זוֹקֵף כְּפוּפִים"], "say": "Challenge: put the first four new ends in siddur order."}]}, {"step": "LK.KRI.L03.08.a", "line": 734, "a": "Read the key word: it tells the meaning.", "sorts": [{"bins": ["On the hand", "Between the eyes", "On the door"], "cards": [["לְאוֹת עַל־יָדֶֽךָ", 0], ["בֵּין עֵינֶֽיךָ", 1], ["עַל־מְזֻזוֹת בֵּיתֶֽךָ", 2], ["וּקְשַׁרְתָּם לְאוֹת עַל־יָדֶֽךָ", 0]]}], "pairs": [["song", "שִׁירָה"], ["new", "חֲדָשָׁה"], ["the sea", "הַיָּם"], ["teach your children", "וְשִׁנַּנְתָּם לְבָנֶֽיךָ"], ["doorposts of your house", "עַל־מְזֻזוֹת בֵּיתֶֽךָ"], ["a sign on your hand", "לְאוֹת עַל־יָדֶֽךָ"]], "orders": [{"w": ["בְּכָל־לְבָבְךָ", "וּבְכָל־נַפְשְׁךָ", "וּבְכָל־מְאֹדֶֽךָ"], "say": "Put the three pieces with all in order. Start on the right."}]}, {"step": "LK.KRI.L03.09.a", "line": 761, "a": "Praise first, asks in the middle, thanks at the end.", "sorts": [{"bins": ["Praise", "Ask", "Thank"], "cards": [["מָגֵן אַבְרָהָם", 0], ["מְחַיֵּה הַמֵּתִים", 0], ["חוֹנֵן הַדָּֽעַת", 1], ["הָרוֹצֶה בִּתְשׁוּבָה", 1], ["מוֹדִים אֲנַחְנוּ לָךְ", 2]]}, {"bins": ["First bracha: our Avos", "Last bracha: peace"], "cards": [["מָגֵן אַבְרָהָם", 0], ["שִׂים שָׁלוֹם טוֹבָה וּבְרָכָה", 1], ["וְזוֹכֵר חַסְדֵי אָבוֹת", 0]]}], "pairs": [["shield", "מָגֵן"], ["peace", "שָׁלוֹם"], ["we thank", "מוֹדִים"], ["bring us back", "הֲשִׁיבֵֽנוּ"], ["our Father", "אָבִֽינוּ"], ["to Your Torah", "לְתוֹרָתֶֽךָ"], ["blow", "תְּקַע"], ["with a shofar", "בְּשׁוֹפָר"], ["great", "גָּדוֹל"]], "orders": [{"w": ["מָגֵן אַבְרָהָם", "מְחַיֵּה הַמֵּתִים", "הָרוֹצֶה בִּתְשׁוּבָה", "גּוֹאֵל יִשְׂרָאֵל", "מוֹדִים אֲנַחְנוּ לָךְ"], "say": "Challenge: put these in Shemoneh Esrei order."}]}, {"step": "LK.KRI.L03.10.a", "line": 707, "a": "A train ends where its idea ends.", "sorts": [{"bins": ["Real train: one idea", "Broken train: cut apart"], "cards": [["סוֹמֵךְ נוֹפְלִים", 0], ["נוֹפְלִים וְרוֹפֵא", 1], ["וְרוֹפֵא חוֹלִים", 0], ["חוֹלִים וּמַתִּיר", 1], ["מְכַלְכֵּל חַיִּים בְּחֶֽסֶד", 0]]}, {"bins": ["Real train: one idea", "Broken train: cut apart"], "cards": [["וְהָאֵר עֵינֵֽינוּ בְּתוֹרָתֶֽךָ", 0], ["בְּתוֹרָתֶֽךָ וְדַבֵּק", 1], ["וְדַבֵּק לִבֵּֽנוּ בְּמִצְוֹתֶֽיךָ", 0], ["לִבֵּֽנוּ בְּמִצְוֹתֶֽיךָ וְיַחֵד", 1]]}], "pairs": [["feeds the living", "מְכַלְכֵּל חַיִּים בְּחֶֽסֶד"], ["holds up the falling", "סוֹמֵךְ נוֹפְלִים"], ["heals the sick", "וְרוֹפֵא חוֹלִים"], ["keep going, no stop", "כׇּל־יְמֵי־שֵׁת"], ["light up our eyes", "וְהָאֵר עֵינֵֽינוּ בְּתוֹרָתֶֽךָ"], ["attach our hearts", "וְדַבֵּק לִבֵּֽנוּ בְּמִצְוֹתֶֽיךָ"]], "orders": [{"w": ["שִׂים שָׁלוֹם", "טוֹבָה וּבְרָכָה", "חֵן וָחֶֽסֶד וְרַחֲמִים"], "say": "Build the start of the Sim Shalom line from its trains."}]}];
  var W5 = {};
  var VOICE = { 'a small breath': 1, 'keep going, no stop': 1, 'stop at the end': 1 };
  W5SRC.forEach(function (L) { var key = L.step.slice(8, 13).replace('.', ''), ids = [];
    L.sorts.forEach(function (so, k) { so.cards.forEach(function (c, n) { ids.push(add({ id: 'r.' + key + '.' + k + n, kind: 'rule', he: c[0], name: so.bins[c[1]], bins: so.bins, bin: c[1], snd: 'R:' + key + k + n,
      step: L.step, hook: L.a, say: so.bins[c[1]], clip: '', checked: 'src/OneBiteDataKodesh.html line ' + L.line + ' (' + L.step + ', sort ' + (k + 1) + ')' }).id); }); });
    L.pairs.forEach(function (pr, n) { if (VOICE[pr[0]]) return;   /* a reading-mark match (what the mark tells your voice) is not a meaning (fresh review 2026-11-30) */
      ids.push(add({ id: 'p.' + key + '.' + n, kind: 'phrase', he: pr[1], name: pr[0], mean: pr[0], snd: 'P:' + key + n, step: L.step,
      hook: 'It means: ' + pr[0] + '.', clip: '', say: pr[0], checked: 'src/OneBiteDataKodesh.html line ' + L.line + ' (' + L.step + ', match)' }).id); });
    L.orders.forEach(function (o, n) { ids.push(add({ id: 'o.' + key + '.' + n, kind: 'order', he: o.w.join(' · '), name: o.say, tiles: o.w, snd: 'O:' + key + n, step: L.step,
      hook: L.a, clip: '', say: o.say, checked: 'src/OneBiteDataKodesh.html line ' + L.line + ' (' + L.step + ', tiles in order)' }).id); });
    W5[key] = ids; });

  /* ---- WORLD 6, Chumash Camp (part 2): the app's live Chumash lessons (src/OneBiteDataKodesh.html, LK.CHU.L02.02-L03.07: picture words,
     the hook that means "and", front letters the/in/to/from, the root, whose-is-it endings, words that come again and again). Generated from
     their MATCH pairs (read the word, run to what it means) and SORT activities (run to where it belongs), as the lessons have them. A word
     that two lessons share is used once; two choices with the same meaning never sit together. */
  var W6SRC = [{"step": "LK.CHU.L02.02", "line": 1041, "title": "Chumash step 2: know the first picture words", "a": "Sun word: day. Up word: sky. Down word: land.", "sorts": [{"bins": ["Up high", "Down low"], "cards": [["שָׁמָיִם", 0], ["אוֹר", 0], ["אֶרֶץ", 1]]}, {"bins": ["Day one", "Day two", "Day three"], "cards": [["אוֹר", 0], ["יוֹם", 0], ["שָׁמָיִם", 1], ["אֶרֶץ", 2], ["עֵץ", 2]]}], "pairs": [["sky", "שָׁמָיִם"], ["day", "יוֹם"], ["night", "לָיְלָה"], ["land", "אֶרֶץ"], ["a tree", "עֵץ"], ["water", "מַיִם"]]}, {"step": "LK.CHU.L02.03", "line": 1042, "title": "Chumash step 3: the hook letter in front means and", "a": "A hook in front means and: and a tree.", "sorts": [{"bins": ["Hook in front", "No hook in front"], "cards": [["וְעֵץ", 0], ["וְחֹשֶׁךְ", 0], ["עֵץ", 1], ["אוֹר", 1]]}, {"bins": ["Means and", "Not and"], "cards": [["וָבֹהוּ", 0], ["וּבֵין", 0], ["תֹהוּ", 1], ["אוֹר", 1], ["יְעוֹפֵף", 1]]}], "pairs": [["and the land", "וְהָאָרֶץ"], ["the land", "הָאָרֶץ"], ["the sky", "הַשָּׁמַיִם"]]}, {"step": "LK.CHU.L02.04", "line": 1043, "title": "Chumash step 4: front letters add the, in, to, from", "a": "The front letter tells the little word: the, in, to, or from.", "sorts": [{"bins": ["Starts with the", "Starts with in"], "cards": [["הַיּוֹם", 0], ["הָאָרֶץ", 0], ["הַלָּיְלָה", 0], ["בַּיּוֹם", 1], ["בַּיַּמִּים", 1]]}, {"bins": ["Starts with to", "Starts with from"], "cards": [["לָאוֹר", 0], ["לַיַּבָּשָׁה", 0], ["לָרָקִיעַ", 0], ["מֵעַל", 1], ["מִתַּחַת", 1]]}], "pairs": [["the", "ה"], ["in", "ב"], ["to", "ל"], ["in the day", "בַּיּוֹם"], ["the day", "הַיּוֹם"], ["from above", "מֵעַל"]]}, {"step": "LK.CHU.L03.01", "line": 1046, "title": "Chumash step 7: find the root, know the word", "a": "Cover the front letters; the three root letters tell the meaning.", "sorts": [{"bins": ["Say root", "Call root"], "cards": [["וַיֹּאמֶר", 0], ["לֵאמֹר", 0], ["וַיִּקְרָא", 1], ["קָרָא", 1]]}], "pairs": []}, {"step": "LK.CHU.L03.02", "line": 1047, "title": "Chumash step 8: the tail tells whose it is", "a": "The tail tells whose: hook his or its, box them or their.", "sorts": [{"bins": ["Hook: his, its", "Box: them, their"], "cards": [["לְמִינוֹ", 0], ["אֹתוֹ", 0], ["מְלַאכְתּוֹ", 0], ["אֹתָם", 1], ["לָהֶם", 1]]}, {"bins": ["Them tail", "Just many"], "cards": [["אֹתָם", 0], ["לָהֶם", 0], ["לְמִֽינֵהֶם", 0], ["הַמָּיִם", 1], ["שָׁמָיִם", 1]]}], "pairs": [["them", "אֹתָם"], ["him", "אֹתוֹ"], ["to them", "לָהֶם"], ["his or its", "ו"], ["them or their", "ם"], ["her or its, with a dot", "הּ"]]}, {"step": "LK.CHU.L03.07", "line": 1052, "title": "Chumash step 13: the words that come again and again", "a": "See it, say it, picture it: then you know it every time.", "sorts": [{"bins": ["Water", "Heaven"], "cards": [["מַיִם", 0], ["הַמַּיִם", 0], ["שָׁמָיִם", 1], ["הַשָּׁמַיִם", 1]]}, {"bins": ["Up in the sky", "Down on land"], "cards": [["אוֹר", 0], ["שָׁמָיִם", 0], ["רָקִיעַ", 0], ["עֵץ", 1], ["פְּרִי", 1], ["זֶרַע", 1]]}], "pairs": [["water", "מַיִם"], ["a tree", "עֵץ"], ["fruit", "פְּרִי"], ["day", "יוֹם"], ["night", "לָיְלָה"], ["one", "אֶחָד"]]}];
  var W6 = {}, SEENHE = {};
  W6SRC.forEach(function (L) { var key = L.step.replace('LK.CHU.L', 'c').replace('.', ''), ids = [];
    L.sorts.forEach(function (so, k) { so.cards.forEach(function (c, n) { ids.push(add({ id: 'r.' + key + '.' + k + n, kind: 'rule', he: c[0], name: so.bins[c[1]], bins: so.bins, bin: c[1], snd: 'R:' + key + k + n,
      step: L.step, hook: L.a, say: so.bins[c[1]], clip: '', checked: 'src/OneBiteDataKodesh.html line ' + L.line + ' (' + L.step + ', sort ' + (k + 1) + ')' }).id); }); });
    L.pairs.forEach(function (pr, n) { if (SEENHE[pr[1]]) return; SEENHE[pr[1]] = 1; ids.push(add({ id: 'p.' + key + '.' + n, kind: 'phrase', he: pr[1], name: pr[0], mean: pr[0], snd: 'P:' + pr[0].toLowerCase(), step: L.step, part: pr[1].replace(/[\u0591-\u05C7]/g, '').length < 2 ? 1 : 0,
      hook: 'It means: ' + pr[0] + '.', clip: '', say: pr[0], checked: 'src/OneBiteDataKodesh.html line ' + L.line + ' (' + L.step + ', match)' }).id); });
    W6[key] = ids; });

  /* ---- SOUND-TWINS (critical, PART 1.4 A): pairs that sound the same in Litvish havara. Two items with the same sound key are
     twins automatically; these lists are the HoS's named pairs (checked by the test to really be twins) plus pairs the rebbe marks. */
  var TWINS_NAMED = [['veis', 'vav'], ['ches', 'chaf'], ['tes', 'tav'], ['kaf', 'kuf'], ['samech', 'sin'], ['samech', 'sav'], ['sin', 'sav'], ['alef', 'ayin'],
    ['n.patach', 'n.chpatach'], ['n.segol', 'n.chsegol'], ['n.kometz', 'n.chkometz']];
  var TWINS_REBBE = [];   /* add [idA, idB] here when the rebbe marks a pair */
  /* kept apart to be safe until the rebbe decides (fresh review 2026-11-30): a Sheva at the start sounds close to Segol. On the same letter
     these never sit together. Cholam says "oh" (HoS 2026-11-30), as in the app's lessons (KriyahMore.html). */
  var TWINS_CAUTION = [['n.sheva', 'n.segol'], ['n.sheva', 'n.chsegol']];

  /* ---- LOOK-ALIKES (PART 1.4 C): the gate shows one; the lanes show it and its look-alikes. After a miss the difference glows. */
  var LOOKS = [
    { ids: ['beis', 'kaf'], tell: 'Beis has a corner at the bottom. Kaf is round.' },
    { ids: ['veis', 'chaf'], tell: 'Veis has a corner at the bottom. Chaf is round.' },
    { ids: ['daled', 'reish', 'fchaf'], tell: 'Daled pokes out sharp. Reish is round. Final Chaf drops down.' },
    { ids: ['hei', 'ches', 'tav'], tell: 'Hei has a gap. Ches is closed. Tav has a foot.' },
    { ids: ['vav', 'zayin', 'fnun'], tell: 'Vav is a plain stick. Zayin wears a crown. Final Nun drops.' },
    { ids: ['samech', 'fmem'], tell: 'Samech is round. Final Mem has square corners.' },
    { ids: ['ayin', 'tzadi'], tell: 'Tzadi sits on a flat floor. Ayin’s floor slants down.' },
    { ids: ['gimmel', 'nun'], tell: 'Gimmel kicks a foot. Nun sits flat.' },
    { ids: ['tes', 'mem'], tell: 'Tes opens on top. Mem has a gap at the bottom.' },
    { ids: ['beis', 'veis'], tell: 'Beis has a dot: b. No dot? Veis: v.' },
    { ids: ['kaf', 'chaf'], tell: 'Kaf has a dot: k. No dot? Chaf: ch.' },
    { ids: ['pei', 'fei'], tell: 'Pei has a dot: p. No dot? Fei: f.' },
    { ids: ['tav', 'sav'], tell: 'Tav has a dot: t. No dot? Sav: s.' },
    { ids: ['shin', 'sin'], tell: 'Dot on the right: Shin. Dot on the left: Sin.' },
    { ids: ['n.kometz', 'n.patach'], tell: 'Kometz has a little leg. Patach is flat.' },
    { ids: ['n.tzeirei', 'n.segol'], tell: 'Count the dots: two is Tzeirei, three is Segol.' },
    { ids: ['n.tzeirei', 'n.sheva'], tell: 'Side by side: Tzeirei. One on top of the other: Sheva.' },
    { ids: ['n.segol', 'n.kubutz'], tell: 'Segol is a triangle. Kubutz is three slanted dots.' },
    { ids: ['n.chirik', 'n.cholam'], tell: 'Chirik’s dot is under. Cholam’s dot is on top.' },
    { ids: ['w.sookkaw', 'w.soochaw'], tell: 'A dot in the Kaf: sook-kaw. No dot: soo-chaw.' },
    { ids: ['w.challaw', 'w.chawlaw'], tell: 'A dot in the Lamed: chal-law. No dot: chaw-law.' }
  ];
  /* where the difference is on each look-alike letter (0..1 of the letter's box, from the top right): the part that glows */
  var SPOT = { beis: [0.12, 0.86], kaf: [0.12, 0.8], veis: [0.12, 0.86], chaf: [0.12, 0.8], daled: [0.1, 0.18], reish: [0.12, 0.2], fchaf: [0.14, 0.92],
    hei: [0.84, 0.32], ches: [0.84, 0.2], tav: [0.82, 0.9], vav: [0.5, 0.86], zayin: [0.5, 0.14], fnun: [0.5, 0.95], samech: [0.5, 0.9], fmem: [0.12, 0.88],
    ayin: [0.6, 0.9], tzadi: [0.5, 0.9], gimmel: [0.8, 0.88], nun: [0.5, 0.88], tes: [0.4, 0.12], mem: [0.8, 0.9], pei: [0.6, 0.45], fei: [0.6, 0.45], shin: [0.15, 0.1], sin: [0.85, 0.1] };

  /* ---- THE WORLDS AND LEVELS (PART 1.3), in the app's own Kriah order (TL_LK_ORDER; KriyahMore.html teaching order for nekudos) ---- */
  function ids(list) { return list; }
  var W = [
    { id: 'W1', name: 'Aleph-Beis Oasis', look: 'oasis', story: ['A great storm swept the midbar. Your friends are lost!', 'The letters are locked in the old stone gates.', 'Read each gate right to set its letter free.', '{f} is trapped behind the Great Gate. Go!'], goal: 'Name every letter. Never mix up the look-alikes.', kinds: ['hear', 'look', 'name'],
      levels: [
        { id: 'W1.1', step: 'LK.KRI.L01.01.a', title: 'Aleph to Hei', items: ids(['alef', 'beis', 'gimmel', 'daled', 'hei']) },
        { id: 'W1.2', step: 'LK.KRI.L01.01.b', title: 'Vav to Yud', items: ['vav', 'zayin', 'ches', 'tes', 'yud'] },
        { id: 'W1.3', step: 'LK.KRI.L01.02.a', title: 'Kaf to Mem', items: ['kaf', 'lamed', 'mem'] },
        { id: 'W1.R1', review: true, title: 'Review: Aleph to Mem', from: ['W1.1', 'W1.2', 'W1.3'] },
        { id: 'W1.4', step: 'LK.KRI.L01.02.b', title: 'Nun to Pei', items: ['nun', 'samech', 'ayin', 'pei'] },
        { id: 'W1.5', step: 'LK.KRI.L01.02.c', title: 'Tzadi to Reish', items: ['tzadi', 'kuf', 'reish'] },
        { id: 'W1.6', step: 'LK.KRI.L01.02.d', title: 'Shin and Tav', items: ['shin', 'tav'] },
        { id: 'W1.R2', review: true, title: 'Review: the whole Aleph-Beis', from: ['W1.4', 'W1.5', 'W1.6'] },
        { id: 'W1.7', step: 'LK.KRI.L01.03.a', title: 'The final letters', items: ['fchaf', 'fmem', 'fnun', 'ffei', 'ftzadi'] },
        { id: 'W1.8', step: 'LK.KRI.L01.04.a', title: 'Look-alikes', looks: true, items: ['beis', 'kaf', 'daled', 'reish', 'hei', 'ches', 'vav', 'zayin', 'samech', 'fmem', 'gimmel', 'nun', 'tes', 'mem', 'ayin', 'tzadi'] },
        { id: 'W1.9', step: 'LK.KRI.L01.05.a', title: 'Dot letters: Beis and Kaf', items: ['veis', 'chaf'] },
        { id: 'W1.10', step: 'LK.KRI.L01.05.b', title: 'Dot letters: Pei and Tav', items: ['fei', 'sav'] },
        { id: 'W1.11', step: 'LK.KRI.L01.05.c', title: 'Shin and Sin', items: ['sin'] },
        { id: 'W1.R3', review: true, boss: true, title: 'Review: Aleph-Beis Oasis', from: ['W1.7', 'W1.8', 'W1.9', 'W1.10', 'W1.11'] }
      ] },
    { id: 'W2', name: 'Nekudos Canyon', look: 'canyon', story: ['{f} is trapped at the end of the canyon!', 'Here letters and nekudos travel together.', 'Free every sound, and race to save him!'], goal: 'Sound any letter with any nekuda.', kinds: ['hear', 'look', 'name', 'build'],
      levels: [
        { id: 'W2.1', step: 'LK.KRI.L01.06.a', title: 'Kometz', items: ['n.kometz'].concat(SYL.kometz) },
        { id: 'W2.2', step: 'LK.KRI.L01.06.b', title: 'Patach', items: ['n.patach'].concat(SYL.patach) },
        { id: 'W2.3', step: 'LK.KRI.L01.07.a', title: 'Tzeirei', items: ['n.tzeirei'].concat(SYL.tzeirei) },
        { id: 'W2.R1', review: true, title: 'Review: Kometz, Patach, Tzeirei', from: ['W2.1', 'W2.2', 'W2.3'] },
        { id: 'W2.4', step: 'LK.KRI.L01.07.b', title: 'Segol', items: ['n.segol'].concat(SYL.segol) },
        { id: 'W2.5', step: 'LK.KRI.L02.01.a', title: 'Sheva', items: ['n.sheva'].concat(SYL.sheva) },
        { id: 'W2.6', step: 'LK.KRI.L01.08.a', title: 'Cholam', items: ['n.cholam'].concat(SYL.cholam) },
        { id: 'W2.R2', review: true, title: 'Review: Segol, Sheva, Cholam', from: ['W2.4', 'W2.5', 'W2.6'] },
        { id: 'W2.7', step: 'LK.KRI.L01.07.c', title: 'Chirik', items: ['n.chirik'].concat(SYL.chirik) },
        { id: 'W2.8', step: 'LK.KRI.L01.08.b', title: 'Kubutz and Shuruk', items: ['n.kubutz', 'n.shuruk'].concat(SYL.kubutz) },
        { id: 'W2.9', step: 'LK.KRI.L02.04.a', title: 'The Chatafim', items: ['n.chpatach', 'n.chsegol', 'n.chkometz'].concat(SYL.chataf) },
        { id: 'W2.R3', review: true, boss: true, title: 'Review: Nekudos Canyon', from: ['W2.7', 'W2.8', 'W2.9'] }
      ] }
    ,
    { id: 'W3', name: 'Blending Bridge', look: 'bridge', story: ['The storm broke the bridge! {f} waits across the river.', 'Every word you blend lays a new plank.', 'Read smoothly and race across to free him!'], goal: 'Blend the beats into real words.', kinds: ['hear', 'look', 'name', 'build'],
      levels: [
        { id: 'W3.1', step: 'LK.KRI.L02.02.a', title: 'Closed beats', items: WORDS.closed },
        { id: 'W3.2', step: 'LK.KRI.L02.02.b', title: 'Two-beat words', items: WORDS.two },
        { id: 'W3.3', step: 'LK.KRI.L02.03.a', title: 'The Vav has three jobs', items: WORDS.vav },
        { id: 'W3.R1', review: true, title: 'Review: beats and the Vav', from: ['W3.1', 'W3.2', 'W3.3'] },
        { id: 'W3.4', step: 'LK.KRI.L02.03.b', title: 'Quiet letters', items: WORDS.quiet },
        { id: 'W3.5', step: 'LK.KRI.L02.05.a', title: 'The dot in the middle', items: WORDS.dagesh },
        { id: 'W3.6', step: 'LK.KRI.L02.06.a', title: 'First real words', items: WORDS.real },
        { id: 'W3.R2', review: true, boss: true, title: 'Review: Blending Bridge', from: ['W3.4', 'W3.5', 'W3.6'] }
      ] }
    ,
    { id: 'W4', name: 'Tricky Dunes', look: 'dunes', story: ['Night is coming, and Zeidy\u2019s lantern is lost in the dunes.', 'Tricky spots hide here, like sneaky ah sounds.', 'Spot every trick to find the lantern!'], goal: 'Spot the tricky spots and read them right.', kinds: ['rule', 'hear', 'name'],
      levels: [
        { id: 'W4.0', step: 'LK.KRI.L03.01.a', title: 'The short o', items: W40 },
        { id: 'W4.1', step: 'LK.KRI.L03.02.a', title: 'The sneaky Patach', items: W4['0302'] },
        { id: 'W4.2', step: 'LK.KRI.L03.03.a', title: 'A Hei with a dot', items: W4['0303'] },
        { id: 'W4.R1', review: true, title: 'Review: short o, sneaky ah, Hei', from: ['W4.0', 'W4.1', 'W4.2'] },
        { id: 'W4.3', step: 'LK.KRI.L03.04.a', title: 'Sheva in the middle', items: W4['0304'] },
        { id: 'W4.4', step: 'LK.KRI.L03.05.a', title: 'Tricky dots', items: W4['0305'] },
        { id: 'W4.5', step: 'LK.KRI.L03.06.a', title: 'Check the end', items: W4['0306'] },
        { id: 'W4.R2', review: true, boss: true, title: 'Review: Tricky Dunes', from: ['W4.3', 'W4.4', 'W4.5'] }
      ] }
    ,
    { id: 'W5', name: 'Siddur Springs', look: 'springs', art: 'springs', story: ['The camp is thirsty! Bring water from the springs.', 'The springs flow with the words of davening.', 'Read each phrase and know what it means!'], goal: 'Read tefillah phrases smoothly and know what they mean.', kinds: ['rule', 'mean', 'build'],
      levels: [
        { id: 'W5.1', step: 'LK.KRI.L03.07.a', title: 'Birchos Hashachar', items: W5['0307'] },
        { id: 'W5.2', step: 'LK.KRI.L03.08.a', title: 'Shema', items: W5['0308'] },
        { id: 'W5.R1', review: true, title: 'Review: brachos and Shema', from: ['W5.1', 'W5.2'] },
        { id: 'W5.3', step: 'LK.KRI.L03.09.a', title: 'Shemoneh Esrei', items: W5['0309'] },
        { id: 'W5.4', step: 'LK.KRI.L03.10.a', title: 'Word trains', items: W5['0310'] },
        { id: 'W5.R2', review: true, boss: true, title: 'Review: Siddur Springs', from: ['W5.3', 'W5.4'] }
      ] }
    ,
    { id: 'W6', name: 'Chumash Camp', look: 'camp', bossName: 'The Gold Shoresh Gate!', story: ['The camp is close! Zeidy is waiting with the Chumash.', 'Read each word, know what it means,', 'and bring everyone home!'], goal: 'Read Chumash words and know what they mean.', kinds: ['mean', 'rule'],
      levels: [
        { id: 'W6.1', step: 'LK.CHU.L02.02', title: 'First Chumash words', items: W6.c0202 },
        { id: 'W6.2', step: 'LK.CHU.L02.03', title: 'The hook means and', items: W6.c0203 },
        { id: 'W6.3', step: 'LK.CHU.L02.04', title: 'The, in, to, from', items: W6.c0204 },
        { id: 'W6.R1', review: true, title: 'Review: words and front letters', from: ['W6.1', 'W6.2', 'W6.3'] },
        { id: 'W6.4', step: 'LK.CHU.L03.01', title: 'The root', items: W6.c0301 },
        { id: 'W6.5', step: 'LK.CHU.L03.02', title: 'Whose is it?', items: W6.c0302 },
        { id: 'W6.6', step: 'LK.CHU.L03.07', title: 'Again and again', items: W6.c0307 },
        { id: 'W6.R2', review: true, boss: true, title: 'Review: Chumash Camp', from: ['W6.4', 'W6.5', 'W6.6'] }
      ] }
  ];
  /* a review level has the items of the levels it reviews */
  W.forEach(function (w) { w.levels.forEach(function (lv) { lv.world = w.id; if (lv.review) { lv.items = []; lv.from.forEach(function (f) { w.levels.filter(function (x) { return x.id === f; })[0].items.forEach(function (i) { if (lv.items.indexOf(i) < 0) lv.items.push(i); }); }); lv.step = 'review'; } }); });
  /* the order the steps are taught (the app's LK.KRI order: TL_LK_ORDER after KriyahMore.html v203) */
  var STEPS = ['LK.KRI.L01.01.a', 'LK.KRI.L01.01.b', 'LK.KRI.L01.02.a', 'LK.KRI.L01.02.b', 'LK.KRI.L01.02.c', 'LK.KRI.L01.02.d', 'LK.KRI.L01.03.a', 'LK.KRI.L01.04.a',
    'LK.KRI.L01.05.a', 'LK.KRI.L01.05.b', 'LK.KRI.L01.05.c', 'LK.KRI.L01.06.a', 'LK.KRI.L01.06.b', 'LK.KRI.L01.07.a', 'LK.KRI.L01.07.b', 'LK.KRI.L02.01.a',
    'LK.KRI.L01.08.a', 'LK.KRI.L01.07.c', 'LK.KRI.L01.08.b', 'LK.KRI.L02.04.a',
    'LK.KRI.L02.02.a', 'LK.KRI.L02.02.b', 'LK.KRI.L02.03.a', 'LK.KRI.L02.03.b', 'LK.KRI.L02.05.a', 'LK.KRI.L02.06.a',
    'LK.KRI.L03.01.a', 'LK.KRI.L03.02.a', 'LK.KRI.L03.03.a', 'LK.KRI.L03.04.a', 'LK.KRI.L03.05.a', 'LK.KRI.L03.06.a',
    'LK.KRI.L03.07.a', 'LK.KRI.L03.08.a', 'LK.KRI.L03.09.a', 'LK.KRI.L03.10.a',
    'LK.CHU.L02.02', 'LK.CHU.L02.03', 'LK.CHU.L02.04', 'LK.CHU.L03.01', 'LK.CHU.L03.02', 'LK.CHU.L03.07'];

  /* ---- the rebbe's recordings: which worlds have every clip they need. Until a world is true, real boys see "Coming soon"
     there and TEST- boys play it silent (PART 5). Set a world to true only in the pull request that adds all its clips to art/sounds (Worlds 5 and 6 have none: reading and English meanings only). */
  var CLIPS_READY = { W1: false, W2: false, W3: false, W4: false, W5: true, W6: true };
  /* the game's pictures in art/pics (order 1, 2026-11-30). Anything not listed, or not loaded yet, is drawn in code (PART 3.6). */
  var ART = { 'game-tex-sandstone': 1, 'game-tex-planks': 1, 'game-tex-water': 1, 'game-tex-canyon': 1, 'game-tex-sand': 1, 'game-tex-rope': 1, 'dash-title': 2, 'dash-end': 2, 'dash-map': 2, 'dash-card': 1, 'dash-gate': 1, 'dash-gate-gold': 1,
    'dash-w1-sky': 2, 'dash-w1-far': 2, 'dash-w1-mid': 2, 'dash-w1-near': 2, 'dash-w2-sky': 2, 'dash-w2-far': 2, 'dash-w2-mid': 2, 'dash-w2-near': 2,
    'dash-yehuda-sheet': 2, 'dash-ari-sheet': 2, 'dash-mendel-sheet': 2, 'dash-tzvi-sheet': 2, 'dash-path': 1,
    /* order 2 (2026-11-30): run cycles and moves of each runner, plaques, props, light, clouds, Zeidy Shlomo, the map markers, the stone tablet */
    /* order 9 (2026-12-16): a 16-frame run, turning views (6 frames left, 6 right) and 16 action poses for each runner, Zeidy's 4 poses; 256 px cells, one ground line */
    'dash-run16-yehuda': 4, 'dash-run16-ari': 4, 'dash-run16-mendel': 4, 'dash-run16-tzvi': 4, 'dash-turn-yehuda': 4, 'dash-turn-ari': 4, 'dash-turn-mendel': 4, 'dash-turn-tzvi': 4,
    'dash-act-yehuda': 4, 'dash-act-ari': 4, 'dash-act-mendel': 4, 'dash-act-tzvi': 4, 'dash-act-zeidy': 2,
    'dash-run-yehuda': 2, 'dash-run-ari': 2, 'dash-run-mendel': 2, 'dash-run-tzvi': 2, 'dash-moves-yehuda': 2, 'dash-moves-ari': 2, 'dash-moves-mendel': 2, 'dash-moves-tzvi': 2,
    'dash-plaques': 2, 'dash-markers': 2, 'dash-fx': 2, 'dash-sky-fx': 2, 'dash-zeidy': 2, 'dash-props-oasis': 2, 'dash-props-canyon': 2, 'dash-tablet': 1,
    /* order 3 (2026-11-30): dunes, World 3's gorge and plank bridge, bridge and camp props, the stars, light streaks (the banner waits: see the picture orders) */
    'dash-w1-dunes': 2, 'dash-w2-dunes': 2, 'dash-w3-sky': 2, 'dash-w3-far': 2, 'dash-w3-mid': 2, 'dash-w3-near': 2, 'dash-bridge-path': 1, 'dash-props-bridge': 2, 'dash-props-camp': 2, 'dash-stars': 1, 'dash-run-dust': 2, 'dash-banner': 2,
    /* order 4 (2026-12-01): Worlds 4-6 their own places, the finale, the level stones */
    'dash-w4-sky': 2, 'dash-w4-far': 2, 'dash-w4-mid': 2, 'dash-w4-near': 2, 'dash-w5-sky': 2, 'dash-w5-far': 2, 'dash-w5-mid': 2, 'dash-w5-near': 2, 'dash-w6-sky': 2, 'dash-w6-far': 2, 'dash-w6-mid': 2, 'dash-w6-near': 2, 'dash-finale': 2, 'dash-level-stones': 2,
    /* order 5 (second areas) and order 6 (the camel ride) */
    'dash-w1b-far': 2, 'dash-w1b-mid': 2, 'dash-w1b-near': 2, 'dash-w2b-far': 2, 'dash-w2b-mid': 2, 'dash-w2b-near': 2, 'dash-w3b-far': 2, 'dash-w3b-mid': 2, 'dash-w3b-near': 2, 'dash-w4b-far': 2, 'dash-w4b-mid': 2, 'dash-w4b-near': 2, 'dash-w5b-far': 2, 'dash-w5b-mid': 2, 'dash-w5b-near': 2, 'dash-w6b-far': 2, 'dash-w6b-mid': 2, 'dash-w6b-near': 2, 'dash-w4b-sky': 2, 'dash-sky-noon': 2, 'dash-camel-run': 2, 'dash-ride-yehuda': 2, 'dash-ride-ari': 2, 'dash-ride-mendel': 2, 'dash-ride-tzvi': 2,
    /* order 7: walls, the rooms behind the doors, animals, treasure, the Great Gates, world openings, the storm (slices joined = the ordered size) */
    'dash-wall-stone': 2, 'dash-wall-red': 2, 'dash-wall-wood': 2, 'dash-door-rooms': 2, 'dash-gazelle-run': 3, 'dash-hawk-fly': 3, 'dash-critters': 3, 'dash-birds': 2, 'dash-treasure': 3,
    'dash-great-gate-1': 2, 'dash-great-gate-2': 2, 'dash-great-gate-3': 2, 'dash-open-w1': 2, 'dash-open-w2': 2, 'dash-open-w3': 2, 'dash-open-w4': 2, 'dash-open-w5': 2, 'dash-open-w6': 2,
    'dash-sandstorm': 2, 'dash-storm-near': 2 };
  /* each runner's sheets (order 2): run = 10 frames of one stride in a row (both slices joined), moves = 6 frames (lean left, lean right, take-off,
     in the air, landing, cheering to us); [frame width, frame height, the boy's usual height in it] in app-ready pixels; every frame stands on its bottom edge */
  /* order 6: the camel (6 frames) and each boy riding (2 frames: holding on, cheering); [frame width, frame height, usual height] */
  var RIDE = { camel: [141, 292, 284], yehuda: [228, 290, 285], ari: [233, 291, 286], mendel: [238, 293, 288], tzvi: [220, 291, 286] };
  var SHEETS = { yehuda: { run: [141, 301, 296], moves: [180, 301, 262] }, ari: { run: [148, 301, 293], moves: [203, 301, 277] },
    mendel: { run: [181, 301, 285], moves: [180, 301, 277] }, tzvi: { run: [148, 301, 289], moves: [196, 301, 281] } };
  /* where each piece is on the order-2 sheets (x, y, width, height of the slices joined) */
  var BOXES = { 'dash-sky-fx': [[18, 88, 476, 337], [525, 136, 486, 240], [1054, 134, 453, 244], [1552, 145, 481, 222]],
    'dash-plaques': [[14, 74, 654, 365], [696, 75, 657, 362], [1380, 76, 654, 361]], 'dash-markers': [[14, 70, 484, 372], [526, 70, 484, 372], [1037, 70, 486, 371], [1550, 69, 485, 374]] };
  /* things beside the path (part 2), cut from the world pictures until their own pictures arrive (order 2 #10-11): which layer, the box in the
     full picture (x, y, width, height of the two slices joined), how tall it stands (world units; the lanes are 1.25 apart), far = only well off the path, rock = also a rock he jumps over on the path */
  var PROPS = {
    oasis: [{ pic: 'dash-props-oasis', box: [49, 15, 267, 408], h: 2.6, far: 1, sway: 1 }, { pic: 'dash-props-oasis', box: [440, 175, 220, 248], h: 1.6, far: 1, sway: 1 },
      { pic: 'dash-props-oasis', box: [755, 235, 323, 188], h: 1.25, far: 1, wt: 0.6 }, { pic: 'dash-props-oasis', box: [1168, 251, 230, 172], h: 0.75, rock: 1 },
      { pic: 'dash-props-oasis', box: [1571, 285, 164, 138], h: 0.32, wt: 1.4 }, { pic: 'dash-props-oasis', box: [1909, 255, 215, 168], h: 0.45, wt: 1.2 },
      { pic: 'dash-w1-near', box: [164, 206, 492, 142], h: 0.9, wt: 0.8 }],
    canyon: [{ pic: 'dash-props-canyon', box: [91, 15, 185, 408], h: 2.8, far: 1 }, { pic: 'dash-props-canyon', box: [444, 235, 212, 188], h: 0.85, rock: 1 },
      { pic: 'dash-props-canyon', box: [813, 306, 207, 117], h: 0.38, wt: 1.3, rock: 1 }, { pic: 'dash-props-canyon', box: [1174, 239, 216, 184], h: 0.55 },
      { pic: 'dash-props-canyon', box: [1529, 228, 242, 195], h: 0.5 }, { pic: 'dash-props-canyon', box: [1875, 232, 283, 191], h: 0.85 },
      { pic: 'dash-w2-near', box: [307, 240, 348, 102], h: 0.9, wt: 0.8 }],
    bridge: [{ pic: 'dash-props-bridge', box: [44, 50, 231, 320], h: 1.1 }, { pic: 'dash-props-bridge', box: [297, 200, 418, 170], h: 0.45 },
      { pic: 'dash-props-bridge', box: [682, 70, 484, 300], h: 0.9, sway: 1 }, { pic: 'dash-props-bridge', box: [1100, 180, 385, 190], h: 0.5, rock: 1 },
      { pic: 'dash-props-bridge', box: [1500, 40, 304, 330], h: 1.5 }, { pic: 'dash-props-bridge', box: [1804, 120, 396, 250], h: 0.8, sway: 1 }],
    /* the camp: jars, dates, rolled rugs (allowed by the HoS 2026-12-01), the cooking fire, fruit, a stool, with the oasis palms and tents */
    camp: [{ pic: 'dash-props-camp', box: [24, 69, 324, 265], h: 0.9 }, { pic: 'dash-props-camp', box: [376, 161, 330, 168], h: 0.45 }, { pic: 'dash-props-camp', box: [713, 122, 381, 218], h: 0.55 },
      { pic: 'dash-props-camp', box: [1116, 119, 352, 215], h: 0.6 }, { pic: 'dash-props-camp', box: [1491, 132, 341, 203], h: 0.55 }, { pic: 'dash-props-camp', box: [1863, 146, 319, 192], h: 0.5 },
      { pic: 'dash-props-oasis', box: [49, 15, 267, 408], h: 2.6, far: 1, sway: 1 }, { pic: 'dash-props-oasis', box: [755, 235, 323, 188], h: 1.25, far: 1 }, { pic: 'dash-props-oasis', box: [1168, 251, 230, 172], h: 0.75, rock: 1 }]
  };   /* name: slices (art/pics/<name>-1.webp ...; 1 = one file) */

  /* where each pose is on a runner sheet (x, y, width, height in the full 2048 x 512 sheet; measured from the picture): run, jump, stumble, cheer */
  var FRAMES = {'yehuda': [[407, 78, 194, 373], [709, 65, 264, 289], [1051, 102, 286, 337], [1433, 68, 206, 382]], 'ari': [[402, 89, 188, 352], [746, 67, 180, 274], [1080, 110, 247, 328], [1470, 86, 196, 354]], 'mendel': [[316, 86, 236, 376], [623, 75, 295, 304], [993, 107, 299, 351], [1392, 79, 232, 385]], 'tzvi': [[360, 88, 192, 367], [711, 65, 203, 292], [1026, 107, 282, 335], [1446, 89, 206, 360]]};
  /* ---- the fun layer (part 2, HoS 2026-11-30: "why would a kid want to play it?") ----
     LIGHT: every right answer, every light orb and every rock he jumps over adds 1 light; it adds up from run to run (never taken away, never money).
     TRAILS: light opens new trails of light behind his runner (he always runs with the newest). Drawn in code. */
  var TRAILS = [{ id: 'gold', name: 'Gold sparks', at: 0 }, { id: 'stars', name: 'Starlight', at: 40 }, { id: 'sky', name: 'Sky blue', at: 120 },
    { id: 'comet', name: 'Comet', at: 250 }, { id: 'crown', name: 'Crown of light', at: 450 }];
  /* THE TREASURE TENT (HoS 2026-12-01: "the game should be the honey ... so rewarding, so motivating"): he spends the light he earned by
     reading on things that are his. Companions fly beside him; blankets dress the camel. Light is the game's own points, never money. */
  var TREASURES = [
    { id: 'c1', kind: 'c', name: 'Little star', cost: 30, col: 0xFFE27A }, { id: 'c2', kind: 'c', name: 'Sky glow', cost: 80, col: 0x8FD8FF },
    { id: 'c3', kind: 'c', name: 'Green spark', cost: 140, col: 0x9BF2A8 }, { id: 'c4', kind: 'c', name: 'Rose light', cost: 220, col: 0xFFA6C9 },
    { id: 'b1', kind: 'b', name: 'Blue and gold blanket', cost: 40, cols: ['#2E6FB0', '#F2C14E', '#2E6FB0', '#F2C14E', '#2E6FB0'] },
    { id: 'b2', kind: 'b', name: 'Green blanket', cost: 90, cols: ['#2F8F5B', '#F4E3B1', '#2F8F5B', '#F4E3B1', '#2F8F5B'] },
    { id: 'b3', kind: 'b', name: 'Purple blanket', cost: 160, cols: ['#6B3FA0', '#F2C14E', '#B07CE0', '#F2C14E', '#6B3FA0'] },
    { id: 'b4', kind: 'b', name: 'Golden blanket', cost: 260, cols: ['#E0A020', '#FFF1B8', '#E0A020', '#FFF1B8', '#E0A020'] }];
  /* the rest of the journey to the camp (shown on the map; built one world at a time, only from rebbe-checked content) */
  var COMING = [];   /* all six worlds are built; a later world goes here first */
  var D = { version: 1, items: ITEMS, order: ORDER, worlds: W, steps: STEPS, twinsNamed: TWINS_NAMED, twinsRebbe: TWINS_REBBE, twinsCaution: TWINS_CAUTION, looks: LOOKS, spot: SPOT,
    clipsReady: CLIPS_READY, art: ART, frames: FRAMES, cs: CS, props: PROPS, sheets: SHEETS, ride: RIDE, boxes: BOXES, trails: TRAILS, treasures: TREASURES, coming: COMING };
  /* are a and b sound-twins? (same Litvish sound, or a pair named above) */
  D.twins = function (a, b) {
    if (a === b) return true; var A = ITEMS[a], B = ITEMS[b]; if (!A || !B) return false; if (A.snd === B.snd) return true;
    var all = TWINS_NAMED.concat(TWINS_REBBE, TWINS_CAUTION);
    for (var i = 0; i < all.length; i++) if ((all[i][0] === a && all[i][1] === b) || (all[i][0] === b && all[i][1] === a)) return true;
    if (A.kind === 'syl' && B.kind === 'syl') { var la = A.letter, lb = B.letter; if (A.nek === B.nek && D.twins(la, lb)) return true; if (A.letter === B.letter && D.twins('n.' + A.nek, 'n.' + B.nek)) return true; if (D.twins(la, lb) && D.twins('n.' + A.nek, 'n.' + B.nek)) return true; }
    return false;
  };
  D.level = function (id) { for (var i = 0; i < W.length; i++) for (var j = 0; j < W[i].levels.length; j++) if (W[i].levels[j].id === id) return W[i].levels[j]; return null; };
  /* every clip a world needs (for the recording list and the readiness check) */
  D.clipsFor = function (wid) { var out = []; var w = W.filter(function (x) { return x.id === wid; })[0]; if (!w) return out;
    w.levels.forEach(function (lv) { lv.items.forEach(function (i) { var it = ITEMS[i]; [it.clip, it.vclip].forEach(function (c) { if (c && out.indexOf(c) < 0) out.push(c); }); if (it.kind === 'syl') { var l = ITEMS[it.letter]; if (out.indexOf(l.clip) < 0) out.push(l.clip); } }); });
    return out; };
  root.MD_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : this);
