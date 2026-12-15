/* KESER GIRLS 3.0 · דקדוק, the Dikduk Lab (M. Heinemann 2026-12-10: "i would like to create a new lab for Dikduk").
   Her choices: built new here; Grades 4-8; three topics: boy/girl and one/many (זָכָר · נְקֵבָה · יָחִיד · רַבִּים), who is doing it (גּוּף),
   and when (זְמַן: עָבָר · הוֹוֶה · עָתִיד); five levels; Level 1 open, each next level opens after 20 right on the level before.
   Each level opens with a short Learn card (the rule and a chart), then three kinds of practice: Sort it (which box does the word go in),
   Build it (tap the ending or front letter that makes the word) and Find the clue (tap the letters that tell you).
   A wrong answer gets a kind hint and one more try; the second time she is shown the answer and why. Only a right answer on the first try
   counts toward the 20 and earns a gem (girl.js). Every answer goes to her records; each level she finishes is saved as a finished lesson.
   Review after live: M. Heinemann herself (her choice). */
(function () {
const QA = 'ָ', PA = 'ַ', SH = 'ְ', HI = 'ִ', HO = 'ֹ', TS = 'ֵ', SE = 'ֶ', DG = 'ּ';
const dg = l => ('בגדכפת'.indexOf(l[0]) >= 0 ? l[0] + DG + l.slice(1) : l);
const $ = id => document.getElementById(id);
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const split = w => w.match(/[א-ת][֑-ׇ]*/g) || [];
const H = s => '<span class="heb he" lang="he">' + s + '</span>';

/* ---------- the words ---------- */
/* Level 1: four forms of each word (one boy, one girl, many boys, many girls) */
const NOUNS = [
  [['מֶלֶךְ', 'a king'], ['מַלְכָּה', 'a queen'], ['מְלָכִים', 'kings'], ['מְלָכוֹת', 'queens']],
  [['תַּלְמִיד', 'a talmid'], ['תַּלְמִידָה', 'a talmidah'], ['תַּלְמִידִים', 'talmidim'], ['תַּלְמִידוֹת', 'talmidos']],
  [['סוּס', 'a horse'], ['סוּסָה', 'a mare'], ['סוּסִים', 'horses'], ['סוּסוֹת', 'mares']],
  [['יֶלֶד', 'a boy'], ['יַלְדָּה', 'a girl'], ['יְלָדִים', 'boys'], ['יְלָדוֹת', 'girls']],
  [['פַּר', 'a bull'], ['פָּרָה', 'a cow'], ['פָּרִים', 'bulls'], ['פָּרוֹת', 'cows']],
  [['גָּדוֹל', 'big (one boy)'], ['גְּדוֹלָה', 'big (one girl)'], ['גְּדוֹלִים', 'big (many boys)'], ['גְּדוֹלוֹת', 'big (many girls)']],
  [['קָטָן', 'small (one boy)'], ['קְטַנָּה', 'small (one girl)'], ['קְטַנִּים', 'small (many boys)'], ['קְטַנּוֹת', 'small (many girls)']],
  [['טוֹב', 'good (one boy)'], ['טוֹבָה', 'good (one girl)'], ['טוֹבִים', 'good (many boys)'], ['טוֹבוֹת', 'good (many girls)']],
  [['זָקֵן', 'an old man'], ['זְקֵנָה', 'an old woman'], ['זְקֵנִים', 'old men'], ['זְקֵנוֹת', 'old women']]];
const NF = [
  { id: 'ms', he: 'זָכָר יָחִיד', en: 'one · boy', end: 0, why: 'No ending: one boy (זָכָר יָחִיד).' },
  { id: 'fs', he: 'נְקֵבָה יְחִידָה', en: 'one · girl', end: 1, tile: 'ה', why: H('ה') + ' at the end: one girl (נְקֵבָה יְחִידָה).' },
  { id: 'mp', he: 'זָכָר רַבִּים', en: 'many · boys', end: 2, tile: 'ים', why: H('ים') + ' at the end: many boys (זָכָר רַבִּים).' },
  { id: 'fp', he: 'נְקֵבָה רַבּוֹת', en: 'many · girls', end: 2, tile: 'ות', why: H('ות') + ' at the end: many girls (נְקֵבָה רַבּוֹת).' }];

/* Levels 2-5: regular verbs (no tricky letters), in past, present and future */
const ROOTS = [[['שׁ', 'מ', 'ר'], 'guard', 'guarded', 'guarding'], [['ז', 'כ', 'ר'], 'remember', 'remembered', 'remembering'],
  [['ס', 'ג', 'ר'], 'close', 'closed', 'closing'], [['שׁ', 'ב', 'ר'], 'break', 'broke', 'breaking'], [['מ', 'כ', 'ר'], 'sell', 'sold', 'selling'],
  [['שׁ', 'פ', 'ט'], 'judge', 'judged', 'judging'], [['ל', 'ק', 'ט'], 'gather', 'gathered', 'gathering']];
const WHO = ['ani', 'ata', 'at', 'hu', 'hi', 'anachnu', 'hem'];
const P = { ani: ['אֲנִי', 'I'], ata: ['אַתָּה', 'you (one boy)'], at: ['אַתְּ', 'you (one girl)'], hu: ['הוּא', 'he'], hi: ['הִיא', 'she'], anachnu: ['אֲנַחְנוּ', 'we'], hem: ['הֵם', 'they'] };
const rootName = r => r.map(l => l[0] === 'ש' ? 'ש' : l).join('־');
/* past (עָבָר): the ending tells who. Returns the word, the letters that are the clue (from the end), and the ending tile */
const PAST_END = { ani: ['תִּי', 2], ata: ['תָּ', 1], at: ['תְּ', 1], hu: ['', 0], hi: ['ה', 1], anachnu: ['נוּ', 2], hem: ['וּ', 1] };
function past(r, p) { const [a, b, c] = r, e = PAST_END[p];
  const w = p === 'hi' ? a + QA + b + SH + c + QA + 'ה' : p === 'hem' ? a + QA + b + SH + c + 'וּ' : p === 'hu' ? a + QA + b + PA + c : a + QA + b + PA + c + SH + e[0];
  const n = split(w).length; return { w, clue: [...Array(e[1])].map((_, i) => n - e[1] + i), tile: e[0] }; }
/* future (עָתִיד): the letter in front tells who (and for אַתְּ and הֵם, the ending too) */
const FUT_PRE = { ani: 'א' + SE, ata: 'ת' + DG + HI, at: 'ת' + DG + HI, hu: 'י' + HI, hi: 'ת' + DG + HI, anachnu: 'נ' + HI, hem: 'י' + HI };
function future(r, p) { const [a, b, c] = r, pre = FUT_PRE[p];
  const w = p === 'at' ? pre + a + SH + dg(b) + SH + c + HI + 'י' : p === 'hem' ? pre + a + SH + dg(b) + SH + c + 'וּ' : pre + a + SH + dg(b) + HO + c;
  const n = split(w).length; return { w, clue: p === 'at' || p === 'hem' ? [0, n - 1] : [0], tile: pre }; }
/* present (הוֹוֶה): וֹ after the first letter; the ending tells boy/girl, one/many */
const PRES = [['ms', 'one boy is'], ['fs', 'one girl is'], ['mp', 'many boys are'], ['fp', 'many girls are']];
function present(r, f) { const [a, b, c] = r, o = a + 'וֹ';
  const w = f === 'ms' ? o + b + TS + c : f === 'fs' ? o + b + SE + c + SE + 'ת' : f === 'mp' ? o + b + SH + c + HI + 'ים' : o + b + SH + c + 'וֹת';
  return { w, clue: [1] }; }
const WHY_PAST = { ani: 'תִּי at the end: I.', ata: 'תָּ at the end: you (one boy).', at: 'תְּ at the end: you (one girl).', hu: 'No ending: he.',
  hi: 'ה at the end: she.', anachnu: 'נוּ at the end: we.', hem: 'וּ at the end: they.' };
const WHY_FUT = { ani: 'א in front: I.', ata: 'ת in front: you (one boy), or she.', hi: 'ת in front: she, or you (one boy).', hu: 'י in front: he.',
  anachnu: 'נ in front: we.', at: 'ת in front and י at the end: you (one girl).', hem: 'י in front and וּ at the end: they.' };
/* a run of Hebrew words (with the dots between them) stays together, right to left */
const heWhy = s => s.replace(/[א-ת][֑-ׇא-ת]*(?:[\s·]+[א-ת][֑-ׇא-ת]*)*/g, m => H(m));
const enFut = (p, r) => P[p][1].replace(/^./, c => c.toUpperCase()) + ' will ' + r[1];
const enPast = (p, r) => P[p][1].replace(/^./, c => c.toUpperCase()) + ' ' + r[2];

/* ---------- the levels ---------- */
const PER = 20;
const LEVELS = [
  { name: 'Boy or girl? One or many?', what: 'זָכָר · נְקֵבָה · יָחִיד · רַבִּים', kinds: ['sort', 'sort', 'build', 'clue'],
    rule: 'The <b>end</b> of a word tells you boy or girl, one or many.',
    chart: () => '<tr><th>one · boy</th><th>one · girl</th><th>many · boys</th><th>many · girls</th></tr><tr>' + NOUNS[0].map((x, i) => '<td>' + mark(x[0], NF[i].end ? [...Array(NF[i].end)].map((_, k) => split(x[0]).length - NF[i].end + k) : []) + '<br><small>' + x[1] + '</small></td>').join('') + '</tr>',
    hint: 'Look at the <b>end</b> of the word. ' + H('ה') + ' = one girl. ' + H('ים') + ' = many boys. ' + H('ות') + ' = many girls. No ending = one boy.' },
  { name: 'Who? In the past', what: 'עָבָר: the ending tells who', kinds: ['sort', 'sort', 'build', 'clue'],
    rule: 'In the past (<span class="he">עָבָר</span>), the <b>ending</b> tells you who did it.',
    chart: () => '<tr><th>who</th><th>the word</th><th>in English</th></tr>' + WHO.map(p => { const x = past(ROOTS[0][0], p); return '<tr><td>' + H(P[p][0]) + '</td><td>' + mark(x.w, x.clue) + '</td><td>' + enPast(p, ROOTS[0]) + '</td></tr>'; }).join(''),
    hint: 'Look at the <b>end</b>. ' + H('תִּי') + ' = I. ' + H('תָּ') + ' = you (boy). ' + H('תְּ') + ' = you (girl). No ending = he. ' + H('ה') + ' = she. ' + H('נוּ') + ' = we. ' + H('וּ') + ' = they.' },
  { name: 'Who? In the future', what: 'עָתִיד: the front letter tells who', kinds: ['sort', 'sort', 'build', 'clue'],
    rule: 'In the future (<span class="he">עָתִיד</span>), the <b>letter in front</b> tells you who will do it. Remember <b>אֵיתָ״ן</b>: ' + H('א') + ' ' + H('י') + ' ' + H('ת') + ' ' + H('נ') + '.',
    chart: () => '<tr><th>who</th><th>the word</th><th>in English</th></tr>' + WHO.map(p => { const x = future(ROOTS[0][0], p); return '<tr><td>' + H(P[p][0]) + '</td><td>' + mark(x.w, x.clue) + '</td><td>' + enFut(p, ROOTS[0]) + '</td></tr>'; }).join(''),
    hint: 'Look at the <b>front letter</b>. ' + H('א') + ' = I. ' + H('י') + ' = he. ' + H('נ') + ' = we. ' + H('ת') + ' = you or she. ' + H('ת') + ' with ' + H('י') + ' at the end = you (girl). ' + H('י') + ' with ' + H('וּ') + ' at the end = they.' },
  { name: 'When?', what: 'עָבָר · הוֹוֶה · עָתִיד', kinds: ['sort', 'sort', 'clue'],
    rule: 'Find the clue. An <b>ending</b> like ' + H('תִּי') + ' or ' + H('נוּ') + ': it already happened. ' + H('וֹ') + ' <b>after the first letter</b>: it is happening now. A <b>front letter</b> ' + H('א') + ' ' + H('י') + ' ' + H('ת') + ' ' + H('נ') + ': it will happen.',
    chart: () => { const r = ROOTS[0][0], a = past(r, 'ani'), b = present(r, 'ms'), c = future(r, 'ani');
      return '<tr><th>עָבָר · past</th><th>הוֹוֶה · now</th><th>עָתִיד · future</th></tr><tr><td>' + mark(a.w, a.clue) + '<br><small>I guarded</small></td><td>' + mark(b.w, b.clue) + '<br><small>he is guarding</small></td><td>' + mark(c.w, c.clue) + '<br><small>I will guard</small></td></tr>'; },
    hint: 'Look for the clue. An ending (' + H('תִּי') + ', ' + H('נוּ') + ', ' + H('ה') + ') = past. ' + H('וֹ') + ' after the first letter = now. ' + H('א') + ' ' + H('י') + ' ' + H('ת') + ' ' + H('נ') + ' in front = future.' },
  { name: 'Expert: who and when', what: 'עָבָר or עָתִיד, and who', kinds: ['both', 'both', 'clue'],
    rule: 'Now put it together. First find <b>when</b>: an ending, or a front letter? Then find <b>who</b>.',
    chart: () => '<tr><th>who</th><th>עָבָר · past</th><th>עָתִיד · future</th></tr>' + WHO.map(p => { const a = past(ROOTS[1][0], p), c = future(ROOTS[1][0], p); return '<tr><td>' + H(P[p][0]) + '</td><td>' + mark(a.w, a.clue) + '</td><td>' + mark(c.w, c.clue) + '</td></tr>'; }).join(''),
    hint: 'First: is there a front letter (' + H('א') + ' ' + H('י') + ' ' + H('ת') + ' ' + H('נ') + ')? Then it is the future, and the front letter tells who. No front letter? It is the past, and the ending tells who.' }];
function mark(w, clue) { return '<span class="heb he" lang="he">' + split(w).map((g, i) => clue.indexOf(i) >= 0 ? '<span class="clue">' + g + '</span>' : g).join('') + '</span>'; }

/* her level, kept on this computer for her (by her sign-in): Level 1 open, the next opens after 20 right on the one before */
const me = () => (window.KGIRL && KGIRL.me && KGIRL.me() && KGIRL.me().id) || 'guest';
const G = { lv: 1, n: 0, top: 1, learned: [] }, GKEY = () => 'dk-level.' + me();
try { const o = JSON.parse(localStorage.getItem(GKEY()) || 'null'); if (o && o.lv >= 1 && o.lv <= LEVELS.length) { G.lv = o.lv; G.n = Math.min(o.n || 0, PER - 1); G.top = Math.max(o.top || 1, o.lv); G.learned = Array.isArray(o.learned) ? o.learned : []; } } catch (e) {}
const gsave = () => { try { localStorage.setItem(GKEY(), JSON.stringify(G)); } catch (e) {} };
/* M. Heinemann 2026-12-15: her teacher's one switch (staff page) opens every level for her */
const lvOpen = v => !!(window.KGIRL && KGIRL.openAll) || v === 1 || v <= G.top;
function drawLevel() { const L = LEVELS[G.lv - 1], last = G.lv === LEVELS.length;
  $('lvName').textContent = 'Level ' + G.lv + ' · ' + L.name; $('lvWhat').innerHTML = heWhy(L.what);
  $('lvBar').style.width = (last ? 100 : G.n / PER * 100) + '%';
  $('lvLeft').textContent = last ? G.n + ' right · Top level! Keep going.' : G.n + ' of ' + PER + ' right · ' + (PER - G.n) + ' more to open Level ' + (G.lv + 1);
  document.querySelectorAll('#lvPick button').forEach(b => { const v = +b.dataset.lv, o = lvOpen(v);
    b.setAttribute('aria-pressed', v === G.lv); b.classList.toggle('got', v <= G.top); b.disabled = !o; b.textContent = o ? String(v) : v + ' 🔒';
    b.setAttribute('aria-label', 'Level ' + v + ', ' + LEVELS[v - 1].name + (o ? '' : ', locked: get 20 right on Level ' + (v - 1) + ' to open it'));
    b.title = o ? '' : 'Get 20 right on Level ' + (v - 1) + ' to open it'; }); }

/* ---------- one question ---------- */
const S = { q: null, tries: 0, done: false, last: '' };
const card = () => $('card');
function record(ok) { try { if (window.KGIRL && KGIRL.on) KGIRL.step('Dikduk Level ' + G.lv, S.q.word + ' (' + S.q.kind + ')', ok); } catch (e) {} }
function sound(n) { try { if (window.SND && SND[n]) SND[n](); } catch (e) {} }

function makeQ() { const L = LEVELS[G.lv - 1]; let q, guard = 0;
  do { q = build1(pick(L.kinds)); } while (q.word === S.last && guard++ < 8);
  S.last = q.word; return q; }
function build1(kind) {
  const lv = G.lv;
  if (lv === 1) { const n = pick(NOUNS), fi = kind === 'clue' ? 1 + rnd(3) : rnd(4), f = NF[fi], w = n[fi][0], gl = split(w).length;
    const base = { word: w, en: n[fi][1], why: f.why, kind };
    if (kind === 'sort') return Object.assign(base, { ask: 'Which box does this word go in?', bins: NF.map(x => ({ id: x.id, he: x.he, en: x.en })), right: [f.id] });
    if (kind === 'build') return Object.assign(base, { ask: 'Make it <b>' + f.en.replace(' · ', ', ') + '</b>: ' + n[fi][1] + '.', start: n[0][0],
      tiles: NF.map(x => ({ id: x.id, he: x.tile || '', en: x.tile ? '' : 'no ending' })), right: [f.id] });
    return Object.assign(base, { ask: 'Tap the letters that tell you: <b>' + f.en.replace(' · ', ', ') + '</b>.', clue: [...Array(f.end)].map((_, k) => gl - f.end + k) }); }
  const r = pick(ROOTS);
  if (lv === 2 || lv === 3) { const fut = lv === 3, p = kind === 'build' ? pick(fut ? ['ani', 'ata', 'hu', 'hi', 'anachnu'] : WHO) : kind === 'clue' && !fut ? pick(WHO.filter(x => x !== 'hu')) : pick(WHO);
    const x = fut ? future(r[0], p) : past(r[0], p), en = fut ? enFut(p, r) : enPast(p, r), why = heWhy((fut ? WHY_FUT : WHY_PAST)[p]);
    const ok = fut && (p === 'ata' || p === 'hi') ? ['ata', 'hi'] : [p];
    const base = { word: x.w, en, why, kind };
    if (kind === 'sort') { const others = shuffle(WHO.filter(y => ok.indexOf(y) < 0)).slice(0, 3);
      return Object.assign(base, { ask: 'Who is doing it?', bins: shuffle([p].concat(others)).map(y => ({ id: y, he: P[y][0], en: P[y][1] })), right: ok }); }
    if (kind === 'build') { const tiles = fut ? ['ani', 'ata', 'hu', 'anachnu'].map(y => ({ id: y === 'ata' ? 'ata' : y, he: FUT_PRE[y], en: '' }))
        : WHO.map(y => ({ id: y, he: PAST_END[y][0], en: PAST_END[y][0] ? '' : 'no ending' }));
      return Object.assign(base, { ask: 'Make it: <b>' + en + '</b>.', root: rootName(r[0]), start: fut ? r[0][0] + SH + dg(r[0][1]) + HO + r[0][2] : r[0][0] + QA + r[0][1] + PA + r[0][2],
        front: fut, tiles: shuffle(tiles), right: fut && (p === 'ata' || p === 'hi') ? ['ata'] : [p] }); }
    return Object.assign(base, { ask: 'Tap the letter' + (x.clue.length > 1 ? 's' : '') + ' that tell' + (x.clue.length > 1 ? '' : 's') + ' you <b>who</b>.', clue: x.clue }); }
  if (lv === 4) { const t = kind === 'clue' ? pick(['past', 'now', 'fut']) : pick(['past', 'now', 'fut']);
    let x, en, why;
    if (t === 'past') { const p = pick(kind === 'clue' ? WHO.filter(y => y !== 'hu') : WHO); x = past(r[0], p); en = enPast(p, r); why = heWhy(WHY_PAST[p]).replace(/\.$/, '') + ', in the past. It already happened.'; }
    else if (t === 'now') { const f = pick(PRES); x = present(r[0], f[0]); en = f[1].replace(/^./, c => c.toUpperCase()) + ' ' + r[3]; why = H('וֹ') + ' after the first letter: it is happening now.'; }
    else { const p = pick(WHO); x = future(r[0], p); en = enFut(p, r); why = 'A front letter (' + H(split(x.w)[0]) + '): it will happen.'; x = { w: x.w, clue: [0] }; }
    const base = { word: x.w, en, why, kind };
    if (kind === 'sort') return Object.assign(base, { ask: 'When is it?', bins: [{ id: 'past', he: 'עָבָר', en: 'past: it already happened' }, { id: 'now', he: 'הוֹוֶה', en: 'now: it is happening' }, { id: 'fut', he: 'עָתִיד', en: 'future: it will happen' }], right: [t] });
    return Object.assign(base, { ask: 'Tap the letter' + (x.clue.length > 1 ? 's' : '') + ' that tell' + (x.clue.length > 1 ? '' : 's') + ' you <b>when</b>.', clue: x.clue }); }
  /* Level 5: when and who together */
  const fut = Math.random() < 0.5, p = pick(kind === 'clue' && !fut ? WHO.filter(y => y !== 'hu') : WHO), x = fut ? future(r[0], p) : past(r[0], p);
  const ok = fut && (p === 'ata' || p === 'hi') ? ['ata', 'hi'] : [p];
  const base = { word: x.w, en: fut ? enFut(p, r) : enPast(p, r), why: (fut ? 'A front letter: the future. ' : 'No front letter: the past. ') + heWhy((fut ? WHY_FUT : WHY_PAST)[p]), kind };
  if (kind === 'both') return Object.assign(base, { ask: 'When is it? And who is doing it?', when: fut ? 'fut' : 'past',
    bins: shuffle([p].concat(shuffle(WHO.filter(y => ok.indexOf(y) < 0)).slice(0, 3))).map(y => ({ id: y, he: P[y][0], en: P[y][1] })), right: ok });
  return Object.assign(base, { ask: 'Tap the letter' + (x.clue.length > 1 ? 's' : '') + ' that tell' + (x.clue.length > 1 ? '' : 's') + ' you <b>who</b>.', clue: x.clue });
}

const KIND = { sort: 'Sort it', build: 'Build it', clue: 'Find the clue', both: 'When and who' };
function show() { const q = S.q = makeQ(); S.tries = 0; S.done = false; S.pick = []; S.when = null;
  let body = '<p class="kind">' + KIND[q.kind] + '</p><p class="prompt">' + q.ask + '</p>';
  if (q.kind === 'build') body += (q.root ? '<p class="prompt" style="font-size:14px;color:var(--muted)">The root: ' + H(q.root) + '</p>' : '') +
    '<div class="stage" id="stage">' + (q.front ? '<span class="slot" id="slot">&nbsp;</span>' + q.start : q.start + '<span class="plus">+</span><span class="slot" id="slot">&nbsp;</span>') + '</div>' +
    '<div class="tiles" id="tiles">' + q.tiles.map(t => '<button data-id="' + t.id + '"' + (t.he ? ' lang="he"' : ' style="font:600 15px/1.2 var(--ui)"') + '>' + (t.he || t.en) + '</button>').join('') + '</div>';
  else body += '<div class="stage" lang="he">' + (q.kind === 'clue' ? '' : q.word) + '</div>';
  if (q.kind === 'clue') body = body.replace('<div class="stage" lang="he"></div>', '') + '<div class="letters" id="letters">' + split(q.word).map((g, i) => '<button data-i="' + i + '" aria-pressed="false" lang="he">' + g + '</button>').join('') + '</div><div class="actions"><button class="btn" id="chk" disabled>Check</button></div>';
  if (q.kind === 'sort') body += '<div class="bins" id="bins">' + q.bins.map(b => '<button data-id="' + b.id + '"><span class="heb" lang="he">' + b.he + '</span><small>' + b.en + '</small></button>').join('') + '</div>';
  if (q.kind === 'both') body += '<p class="rowlabel">When?</p><div class="bins" id="whens"><button data-id="past"><span class="heb" lang="he">עָבָר</span><small>past</small></button><button data-id="fut"><span class="heb" lang="he">עָתִיד</span><small>future</small></button></div>' +
    '<p class="rowlabel">Who?</p><div class="bins" id="bins">' + q.bins.map(b => '<button data-id="' + b.id + '"><span class="heb" lang="he">' + b.he + '</span><small>' + b.en + '</small></button>').join('') + '</div><div class="actions"><button class="btn" id="chk" disabled>Check</button></div>';
  body += '<div id="fb"></div><details class="howto"><summary>How to do it</summary><p>' + LEVELS[G.lv - 1].hint + '</p></details>';
  card().innerHTML = body; wire(q); }

function wire(q) {
  if (q.kind === 'sort') document.querySelectorAll('#bins button').forEach(b => b.onclick = () => answer(q.right.indexOf(b.dataset.id) >= 0, b));
  if (q.kind === 'build') document.querySelectorAll('#tiles button').forEach(b => b.onclick = () => { if (S.done) return;
    const t = q.tiles.find(x => x.id === b.dataset.id); $('slot').textContent = t.he || '∅'; answer(q.right.indexOf(t.id) >= 0, b); });
  if (q.kind === 'clue') { document.querySelectorAll('#letters button').forEach(b => b.onclick = () => { if (S.done) return; sound('tap');
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); $('chk').disabled = !document.querySelector('#letters [aria-pressed="true"]'); });
    $('chk').onclick = () => { if (S.done) return; const got = [...document.querySelectorAll('#letters [aria-pressed="true"]')].map(b => +b.dataset.i).sort();
      answer(got.join() === q.clue.slice().sort().join(), null); }; }
  if (q.kind === 'both') { const ready = () => { $('chk').disabled = !(document.querySelector('#whens [aria-pressed="true"]') && document.querySelector('#bins [aria-pressed="true"]')); };
    ['whens', 'bins'].forEach(id => document.querySelectorAll('#' + id + ' button').forEach(b => b.onclick = () => { if (S.done) return; sound('tap');
      document.querySelectorAll('#' + id + ' button').forEach(x => x.setAttribute('aria-pressed', x === b)); ready(); }));
    $('chk').onclick = () => { if (S.done) return; const w = document.querySelector('#whens [aria-pressed="true"]').dataset.id, who = document.querySelector('#bins [aria-pressed="true"]').dataset.id;
      answer(w === q.when && q.right.indexOf(who) >= 0, null, w !== q.when ? 'when' : 'who'); }; }
}
function answer(ok, btn, missed) { const q = S.q;
  if (ok) { S.done = true; sound('right'); if (btn) btn.classList.add('yes'); if (q.kind === 'clue') q.clue.forEach(i => document.querySelector('#letters [data-i="' + i + '"]').classList.add('yes'));
    if (q.kind === 'build') $('slot').outerHTML = ''; if (q.kind === 'build') $('stage').innerHTML = mark(q.word, []);
    let up = ''; if (S.tries === 0) { record(true); up = climb(); }
    return finish('good', (S.tries === 0 ? 'Yes! ' : 'Yes, now you have it. ') + H(q.word) + ' = ' + q.en + '.<br>' + q.why, up); }
  S.tries++; sound('wrong'); if (S.tries === 1) record(false);
  if (btn) btn.classList.add('no');
  if (S.tries === 1) { const h = q.kind === 'both' ? (missed === 'when' ? 'Look again: is there a front letter?' : 'You got when. Now look again at the clue for who.')
      : q.kind === 'build' ? 'Not that one. Read what it should mean again, and try another.' : q.kind === 'clue' ? 'Not quite. Tap just the letters that tell you.' : 'Not yet. Look at the clue letters again.';
    if (q.kind === 'clue') document.querySelectorAll('#letters button').forEach(b => b.setAttribute('aria-pressed', 'false'));
    if (q.kind === 'clue' || q.kind === 'both') $('chk').disabled = q.kind === 'clue';
    if (q.kind === 'build') setTimeout(() => { if (!S.done && $('slot')) $('slot').innerHTML = '&nbsp;'; }, 700);
    $('fb').innerHTML = '<div class="feedback try">' + h + ' <br>' + LEVELS[G.lv - 1].hint + '</div>'; return; }
  /* second miss: show her the answer and why; the word comes back later */
  S.done = true;
  if (q.kind === 'clue') q.clue.forEach(i => { const b = document.querySelector('#letters [data-i="' + i + '"]'); b.classList.add('yes'); b.setAttribute('aria-pressed', 'true'); });
  if (q.kind === 'sort') document.querySelectorAll('#bins button').forEach(b => { if (q.right.indexOf(b.dataset.id) >= 0) b.classList.add('yes'); });
  if (q.kind === 'build') $('stage').innerHTML = mark(q.word, []);
  finish('bad', 'Here is how: ' + H(q.word) + ' = ' + q.en + '.<br>' + q.why, ''); }
function finish(cls, html, up) {
  $('fb').innerHTML = '<div class="feedback ' + cls + '">' + html + '</div>' + (up || '') + '<div class="actions" style="margin-top:12px"><button class="btn" id="nx">Next</button></div>';
  $('nx').onclick = next; $('nx').focus({ preventScroll: true }); }
/* one more right answer on the first try: 20 open the next level */
function climb() { G.n++; let up = '';
  if (G.lv < LEVELS.length && G.n >= PER) { try { if (window.KGIRL && KGIRL.on) KGIRL.done('Dikduk Level ' + G.lv); } catch (e) {}
    G.lv++; G.n = 0; G.top = Math.max(G.top, G.lv); up = G.lv; }
  gsave(); drawLevel(); if (!up) return '';
  setTimeout(() => sound('levelup'), 380);
  return '<div class="levelup" role="status"><b>Level ' + up + ' is open!</b> You got 20 right. Next: ' + LEVELS[up - 1].name + '.</div>'; }

/* ---------- the Learn card (the rule and a chart), before a level's practice ---------- */
function learn() { const L = LEVELS[G.lv - 1];
  card().innerHTML = '<div class="learn" style="display:grid;gap:14px"><p class="kind">Learn · Level ' + G.lv + '</p><h2>' + L.name + '</h2><p class="rule">' + L.rule + '</p>' +
    '<table class="chart" dir="rtl">' + L.chart() + '</table><p class="prompt" style="font-size:14px;color:var(--muted)">The gold letters are the clue.</p>' +
    '<div class="actions"><button class="btn" id="go">Let’s practice</button></div></div>';
  $('go').onclick = () => { if (G.learned.indexOf(G.lv) < 0) { G.learned.push(G.lv); gsave(); } show(); }; $('go').focus({ preventScroll: true }); }
function next() { if (G.learned.indexOf(G.lv) < 0) learn(); else show(); }

$('lvPick').innerHTML = LEVELS.map((l, i) => '<button data-lv="' + (i + 1) + '">' + (i + 1) + '</button>').join('');
document.querySelectorAll('#lvPick button').forEach(b => b.onclick = () => { const v = +b.dataset.lv; if (!lvOpen(v)) return; if (v !== G.lv) { G.lv = v; G.n = 0; gsave(); } drawLevel(); next(); });
$('learnBtn').onclick = learn;
drawLevel(); next();
addEventListener('keser-open', () => drawLevel());
window.KDIK = { state: S, level: G, levels: LEVELS, past, future, present, nouns: NOUNS, split, next, show, lvOpen, draw: drawLevel, roots: ROOTS };
})();
