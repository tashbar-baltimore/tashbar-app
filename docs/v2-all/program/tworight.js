/* CHECK2 (PROMPT-V6 2b, HoS 2026-12-18): THE TWO-RIGHT CHECK, made automatic. 16 of 63 reviews came back for a second right answer,
   mostly a build whose tiles make another correct sentence. This reads the lesson data the makers get (GRU: grammar and reading;
   WSU/L1U: Word Study) and fails on what reviewers kept finding:

   BUILDS (wbuild: word tiles; he may leave tiles unused; only n and its alt are taken):
     B1 two actions swapped:      'Hop sniffed the jam and hopped away.' -> 'Hop hopped away and sniffed the jam.'
     B2 a list in another order:  'Eli found the tooth, held it up, and cheered.' -> every other order of the three
     B3 two names or things swapped around 'and' / 'or':  'Eli and Dovid ran.' -> 'Dovid and Eli ran.'
     B4 a time word moved:        'Shmuli is happier now.' -> 'Shmuli is now happier.' / 'Now Shmuli is happier.'
     B5 the time part moved:      'When he lifted the box, Yehuda found the key.' <-> 'Yehuda found the key when he lifted the box.'
     B6 a word left out that the sentence does not need: 'The story shows that he is kind.' -> 'The story shows he is kind.'
     B7 a shorter sentence from the first tiles: 'He held it up and taped it.' -> 'He held it up.'
     B8 an extra tile in place of a word, when the two are listed as both right (SAME below): 'a' / 'the', 'big' / 'large' ...
   Every candidate must be made from the tiles on the screen (the first word gets its capital when the build is low).
   BLANKS: a pick with ___ whose choices hold two words from SAME (big / large ...): both fit (a / the are left out: their lessons give the cue).
   PICKS AND SORTS (parts of speech): a sort card or a "tap every <noun/verb/adjective/adverb>" card that the word list
   below also lists for another bin on the screen (cold is an adjective and a noun) fails.

   A candidate that is NOT right goes in the lesson's C.notRight: { 'the sentence': 'why it is not right' }; one that is right goes in
   alt (C.alt or the item's alt). An item whose order is fixed by its meaning (events in time order) may say so: { one: 'time order' }
   on the build, or C.oneOrder: { 'the sentence': 'why' } for the lesson; the check then skips B1-B3 for it and counts it.
   Usage: node docs/v2-all/program/tworight.js [pages: grammar/g3-61 reading/r6-1 ...] [-v] [--json] [--md docs/v2-all/TWORIGHT.md]
   Exit 1 when anything fails. Math makes its items in code: each math seat's own checker (chkl8a.js, yard-screen-check.js ...)
   works every key from the screen; this check does not read them. Word Study spelling builds are dictated (he hears the word),
   so letter orders cannot make a second right answer there. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), APP = path.join(ROOT, 'v2', 'app');
const strip = h => String(h && typeof h === 'object' ? (h.say || h.name || JSON.stringify(h)) : h).replace(/<[^>]+>/g, '').trim();
const WTOK = /[A-Za-z0-9'\u2019]+|[.?!,]/g, tok = s => String(s).match(WTOK) || [], J = a => a.join(' ');

/* ---------- the word list (what the reviewers use) ---------- */
const IRREG = 'ran sat ate held found took made gave went came saw said got put cut hid bit fell felt told threw drank swam sang rang ' +
  'wrote rode drove flew grew knew blew drew wore tore swore spoke broke woke chose froze stole shook forgot began kept slept swept ' +
  'wept left meant met led fed read bled sped spun won hung dug stuck struck lit sent spent built bent lent lost shot sold slid ' +
  'stood understood bought brought caught taught fought sought thought ran sank stank shrank spat split quit hit let set shut ' +
  'did had was were is are has does goes runs';
const PAST = new Set(IRREG.split(' '));
const NOTVERB = new Set('and the a an his her its their our my your this that these those red bed shed sled bread head ' +
  'is was are were has had does'.split(' '));   /* never taken as the first word of an action */
const form = w => { w = w.toLowerCase(); if (NOTVERB.has(w)) return null;
  if (/[a-z]{2,}ed$/.test(w) && !/(need|seed|feed|weed|speed|reed)$/.test(w)) return 'ed';
  if (PAST.has(w)) return 'ed';
  if (/^[a-z]{2,}[^s]s$/.test(w) && !/(ous|ness|less|ss|is|us|ys)$/.test(w)) return 's';
  return null; };
/* a time or "how" word that can stand in more than one place */
const MOVE = new Set('now then today tonight later soon yesterday tomorrow finally suddenly quickly slowly quietly softly loudly carefully happily sadly'.split(' '));
const PREP = /^(by|until|till|at|on|in|for|from|of|than|the|a|right|just|very|so|too|since|before|after|into|to|more|most|less|least)$/i;
/* a word the sentence can lose and stay right (only after these words) */
const DROP = { that: /^(said|says|say|knew|know|knows|thought|think|thinks|shows|showed|show|tells|told|hoped|hope|hopes|felt|feel|feels|saw|see|sees|learned|learns|meant|means|wished|wish|was sure|is sure|glad|sure)$/ };
const SUB = /^(when|after|before|if|because|since|while|until|as|once|unless)$/i;
/* words that are right in each other's place (a blank or an extra tile) */
const SAME = [['big', 'large'], ['small', 'little'], ['glad', 'happy'], ['sad', 'unhappy'], ['fast', 'quick'], ['shout', 'yell'], ['shouted', 'yelled'], ['said', 'told'], ['began', 'started'], ['begin', 'start'], ['close', 'shut'], ['closed', 'shut'], ['look', 'see']];
/* words that are more than one part of speech in a boy's books (noun / verb / adjective / adverb / pronoun) */
const POS = {};
const add = (pos, list) => list.split(' ').forEach(w => { (POS[w] = POS[w] || new Set()).add(pos); });
add('noun', 'cold light dark white black blue red green gold silver brown pink yellow orange purple warm right left fall spring play run walk jump swim cook clean dry fly wave cut ' +
  'rest help hope love smile laugh drink fish rain snow wind sleep dream kiss hug kick push pull look plan plant crash fear joy cry shout call race ride ' +
  'answer question trip step hop skip hit bake paint brush color fire ice water milk land rock stone iron sweet sour round chill hush need want');
add('verb', 'light dark warm right fall spring play run walk jump swim cook clean dry fly wave cut rest help hope love smile laugh drink fish rain snow sleep dream ' +
  'kiss hug kick push pull look plan plant crash fear cry shout call race ride answer question trip step hop skip hit bake paint brush color fire ice water land rock ' +
  'iron chill hush need want open close slow free empty fill clear stand sit fast steam best calm cool');
add('adjective', 'cold light dark white black blue red green gold silver brown pink yellow orange purple warm right left fast slow open closed close free empty full clear ' +
  'sweet sour round still kind fine fair hard soft quiet loud early late calm cool best well chilly sunny new old');
add('adverb', 'fast hard early late still well right left loud slow quick soft high low near far straight best');
add('pronoun', 'that this these those');
const posOf = w => POS[String(w).toLowerCase().replace(/[^a-z']/g, '')] || new Set();
const BIN = s => { s = strip(s).toLowerCase();
  for (const p of ['noun', 'verb', 'adjective', 'adverb', 'pronoun']) if (new RegExp('^(an? )?' + p + 's?\\b').test(s) || s === p + 's') return p;
  if (/^(action word|doing word)/.test(s)) return 'verb'; if (/^(naming word)/.test(s)) return 'noun'; if (/^(describing word)/.test(s)) return 'adjective';
  return null; };

/* ---------- build candidates ---------- */
function candidates(n, it) {
  const w = tok(n), end = /^[.?!]$/.test(w[w.length - 1]) ? w[w.length - 1] : '', body = end ? w.slice(0, -1) : w.slice(), out = [];
  const low = s => s.charAt(0).toLowerCase() + s.slice(1), capF = a => { a = a.slice(); a[0] = a[0].charAt(0).toUpperCase() + a[0].slice(1); return a; };
  const name = s => s === 'I' || (s === w[0] ? !it.low : /^[A-Z]/.test(s));   /* GR.build sets low when the first word is not a name */
  const fix = (a, why) => { a = a.slice(); if (it.low && !COMMON.test(w[0]) && a.indexOf(w[0]) > 0) return;   /* a name shown small cannot sit inside the sentence */ if (!name(w[0])) a = a.map((x, i) => i === 0 ? x : (x === w[0] && !name(x) ? low(x) : x)); out.push({ s: J(capF(a).concat(end ? [end] : [])), why: why }); };
  const fixed = it.one;
  const COMMON = /^(the|a|an|he|she|it|they|we|you|my|his|her|our|their|this|that|these|those|then|now|today|tonight|yesterday|tomorrow|soon|later|when|after|before|if|because|since|while|on|in|at|there|here|some|all|every|one|two|three|first|last|what|how|who|where|why|yes|no|please|look|let|do|don't|can|will|is|are|was|were)$/i;
  const andAt = body.map((x, i) => (x === 'and' || x === 'or') ? i : -1).filter(i => i > 0);
  /* B2 a list: ', ' separated parts with 'and' before the last */
  const commas = body.map((x, i) => x === ',' ? i : -1).filter(i => i >= 0);
  if (!fixed && commas.length >= 1 && andAt.length) {
    const a = andAt[andAt.length - 1];
    if (commas.every(c => c < a) && (body[a - 1] === ',' || commas.length >= 2)) {
      const seg = []; let st = null;
      const cuts = commas.filter(c => c !== a - 1).concat([a - 1 === commas[commas.length - 1] ? a - 1 : a]);
      /* the middle parts set the kind: verbs (ed/s) or short noun parts */
      const mids = []; for (let k = 0; k + 1 < cuts.length; k++) mids.push(body.slice(cuts[k] + 1, cuts[k + 1]).filter(x => x !== 'and'));
      const lastP = body.slice(a + 1);
      const f0 = mids.length ? form(mids[0][0]) : form(lastP[0]);
      let s0 = -1;
      if (f0) { for (let i = 0; i < cuts[0]; i++) if (form(body[i]) === f0) { s0 = i; break; } }
      else { const L = mids.length ? mids[0].length : 1; s0 = Math.max(0, cuts[0] - L); }
      if (s0 >= 0) {
        const LL = f0 ? lastP.length : (mids.length ? mids[0].length : 1), suf = f0 ? [] : lastP.slice(LL);
        const items = [body.slice(s0, cuts[0])].concat(mids).concat([lastP.slice(0, LL)]);
        const pre = body.slice(0, s0), oxford = body[a - 1] === ',';
        if (items.length >= 3 && items.length <= 4 && items.every(x => x.length && x.length <= 6)) {
          const perm = arr => arr.length <= 1 ? [arr] : arr.flatMap((x, i) => perm(arr.slice(0, i).concat(arr.slice(i + 1))).map(r => [x].concat(r)));
          perm(items.map((x, i) => i)).forEach(p => { if (p.every((x, i) => x === i)) return; if (items[items.length - 1].length === 1 && /^(I|me)$/.test(items[items.length - 1][0]) && p[p.length - 1] !== items.length - 1) return;   /* I or me stays last */
            const parts = p.map(i => items[i]); const s = pre.slice();
            parts.forEach((x, k) => { if (k) { if (k < parts.length - 1 || oxford) s.push(','); if (k === parts.length - 1) s.push('and'); } s.push.apply(s, x); });
            fix(s.concat(suf), 'B2 the list in another order'); });
        }
      }
    }
  }
  /* B1 two actions swapped and B3 two names or things swapped (no commas) */
  if (!fixed && andAt.length === 1 && !commas.length) {
    const a = andAt[0], R = body.slice(a + 1), f2 = form(R[0] || '');
    /* not when the second action shares the first one's object ('washed and dried the cups') or the 's' word is a noun ('plums and buns sold') */
    if (f2 && !(f2 === 's' && !/^(he|she|it)$/i.test(body[0]) && !name(body[0]))) { for (let i = 0; i < a; i++) if (form(body[i]) === f2) { if ((a - i === 1 && R.length > 1) || /^(is|was|are|were|am)$/i.test(body[i]) || R.some(y => /^(him|her|it|them|one)$/i.test(y))) break; fix(body.slice(0, i).concat(R, [body[a]], body.slice(i, a)), 'B1 two actions swapped'); break; } }
    const L1 = body[a - 1], R1 = body[a + 1];
    if (L1 && R1 && name(L1) && name(R1) && L1 !== 'I' && R1 !== 'I' && !(body[a + 2] && /^[A-Z]/.test(body[a + 2])) && !(a >= 2 && /^[A-Z]/.test(body[a - 2]) && (a - 2 > 0 || name(body[a - 2])))) {   /* not a two-word name (Tzvi Hirsch) */   /* 'Zeidy and I': I goes last (the rule the lessons teach) */ const s = body.slice(); s[a - 1] = R1; s[a + 1] = L1; fix(s, 'B3 two names swapped'); }
    else if (body[a - 2] && body[a + 2] && /^(the|a|an|his|my|her|their|our)$/i.test(body[a - 2]) && /^(the|a|an|his|my|her|their|our)$/i.test(body[a + 1])) {
      const s = body.slice(0, a - 2).concat([body[a + 1], body[a + 2], body[a], body[a - 2], body[a - 1]], body.slice(a + 3)); fix(s, 'B3 two things swapped'); }
  }
  /* B4 a time word moved: to the end, to the start (with or without its comma), after is/was/are */
  body.forEach((x, i) => { const lx = x.toLowerCase(); if (!MOVE.has(lx) || (i && PREP.test(body[i - 1])) || end === '?' || body.some(y => /^(and|but|or|so)$/.test(y)) || SUB.test(body[0]) || (i === 0 && /^(is|was|will|would|can|has|had|seems|seemed|feels|felt)$/i.test(body[1] || ''))) return;   /* not a time word that is the subject ('Today was colder') */
    const rest = body.slice(0, i).concat(body.slice(i + 1)).filter((y, k, A) => !(y === ',' && (k === 0 || k === A.length - 1)));
    if (i !== body.length - 1) fix(rest.concat([lx]), 'B4 "' + lx + '" moved to the end');
    if (i !== 0 && i === body.length - 1) { fix([lx].concat(rest), 'B4 "' + lx + '" moved to the start'); fix([lx, ','].concat(rest), 'B4 "' + lx + '," moved to the start'); }
    const be = rest.findIndex(y => /^(is|was|are|were|am)$/.test(y)); if (lx === 'now' && be >= 0 && i !== be + 1) fix(rest.slice(0, be + 1).concat([lx], rest.slice(be + 1)), 'B4 "' + lx + '" after ' + rest[be]); });
  /* B5 the time part moved */
  if (SUB.test(body[0]) && commas.length >= 1 && !body.slice(commas[0] + 1).some(y => /^(he|she|it|they|him|her|them|his|its|their)$/i.test(y))) { const c = commas[0]; fix(body.slice(c + 1).concat([low(body[0])], body.slice(1, c)), 'B5 the "' + body[0].toLowerCase() + '" part moved to the end'); }
  const si = body.findIndex((x, i) => i > 1 && SUB.test(x) && body[i - 1] !== ',');
  if (si > 1 && !commas.length) fix(body.slice(si).concat([','], body.slice(0, si).map((x, k) => k === 0 && !name(x) ? low(x) : x)), 'B5 the "' + body[si] + '" part moved to the start');
  /* B6 a word the sentence does not need */
  body.forEach((x, i) => { if (x === 'that' && i > 0 && (DROP.that.test(body[i - 1]) || DROP.that.test(body[i - 2] + ' ' + body[i - 1]))) fix(body.slice(0, i).concat(body.slice(i + 1)), 'B6 without "that"'); });
  /* B7 a shorter sentence: the part before 'and' or before ', and' (only with an end mark tile) */
  const shown = strip(it.show || '').toLowerCase().replace(/[^a-z ]/g, ''), seen = body.filter(y => /\w/.test(y)).every(y => shown.split(' ').includes(y.toLowerCase()));
  if (end && !seen && !SUB.test(body[0])) andAt.forEach(a => { const p = body.slice(0, body[a - 1] === ',' ? a - 1 : a); if (p.length >= 2 && !p.includes(',') && p.some(y => form(y))) fix(p, 'W7 a shorter sentence (warning: right only if the ask does not name the whole sentence)'); });
  /* B8 an extra tile in place of a word it is as right as */
  (it.extra || []).forEach(e => { SAME.forEach(g => { if (!g.includes(String(e).toLowerCase())) return; body.forEach((x, i) => { if (x.toLowerCase() !== String(e).toLowerCase() && g.includes(x.toLowerCase())) { const s = body.slice(); s[i] = /^[A-Z]/.test(x) ? e.charAt(0).toUpperCase() + e.slice(1) : e; fix(s, 'B8 "' + e + '" in place of "' + x + '"'); } }); }); });
  /* B9 (REV3, GRAM-G5-L4-C): an extra owner tile in place of a, an or the, when no shown sentence pins the words:
     'There is a ship on the map.' + their -> 'There is their ship on the map.' (he may leave a tile unused) */
  if (!it.show && !it.from) (it.extra || []).forEach(e => { const le = String(e).toLowerCase(); if (!/^(their|his|our|my|your|its)$/.test(le)) return;
    body.forEach((x, i) => { if (/^(a|an|the)$/i.test(x) && i > 0 && !body.some(y => /^(you're|it's|they're|he's)$/i.test(y) && y.slice(0, 2).toLowerCase() === le.slice(0, 2))) { const s = body.slice(); s[i] = le; fix(s, 'B9 "' + le + '" in place of "' + x + '"'); } }); });
  /* W10: an extra place tile added at the end ('went up.' + there -> 'went up there.'): right unless the ask or the shown line pins it */
  if (!it.show && !it.from && end) (it.extra || []).forEach(e => { const le = String(e).toLowerCase(); if (/^(there|here)$/.test(le) && !body.some(y => /^(there|here)$/i.test(y))) fix(body.concat([le]), 'W10 "' + le + '" added at the end (warning: right unless the ask pins the sentence)'); });
  /* B11 (REV3, GRAM-G5-L4-C): an appositive at the end swapped with the noun it renames:
     'We met Reb Shimon, a kind man.' -> 'We met a kind man, Reb Shimon.' */
  if (commas.length === 1 && /^(a|an|our)$/i.test(body[commas[0] + 1] || '') && !body.slice(commas[0] + 1).some(y => /^(and|or)$/i.test(y))) { const c = commas[0];
    let k = c - 1; while (k > 0 && /^[A-Z]/.test(body[k]) && !/^(I)$/.test(body[k])) k--;
    if (k === c - 1) { k = c - 1; while (k > 0 && !/^(the|a|an|our|his|their|my)$/i.test(body[k])) k--; }
    else k = k + 1;
    if (k > 1 && k < c && !/^[A-Z]/.test(body[k - 1] || 'A') ) { const np1 = body.slice(k, c), np2 = body.slice(c + 1);
      if (np1.length <= 4 && np2.length <= 5) fix(body.slice(0, k).concat(np2, [','], np1), 'B11 the appositive and its noun swapped'); } }
  return out;
}
/* the candidate can be made from the tiles (case of the first word free when the build is low or the word moved) */
function fromTiles(s, it) {
  const have = {}; tok(it.n).concat(it.extra || []).forEach(t => { const k = t.toLowerCase(); have[k] = (have[k] || 0) + 1; });
  const ok = tok(s).every(t => { const k = t.toLowerCase(); if (!have[k]) return false; have[k]--; return true; });
  if (!ok) return false;
  /* case: tiles keep their case except the first word when low; a capital word other than a name can only sit first if low */
  const nt = tok(it.n), first = tok(s)[0];
  if (!it.low && first !== nt[0] && !(it.extra || []).includes(first) && !nt.slice(1).includes(first)) return false;
  return true;
}

/* ---------- read the lessons ---------- */
const args = process.argv.slice(2), only = args.filter((a, i) => !a.startsWith('-') && args[i - 1] !== '--md'), files = [];
for (const d of fs.readdirSync(APP)) {
  const dir = path.join(APP, d); if (!fs.statSync(dir).isDirectory()) continue;
  if (!/^(grammar|reading|g\d-words)$/.test(d)) continue;
  for (const f of fs.readdirSync(dir).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })))
    if (/\.js$/.test(f) && !/unit\.js$|^data\.js$|bank|^check-/.test(f)) { const pg = d + '/' + f.replace(/\.js$/, ''); if (!only.length || only.includes(pg)) files.push([pg, path.join(dir, f)]); }
}
let nwarn = 0, checked = 0, builds = 0, sorts = 0, fails = 0, oneOrder = 0, notRight = 0; const report = {}, md = [];
for (const [pg, f] of files) {
  const src = fs.readFileSync(f, 'utf8'); let C = null;
  const ctx = { console, document:{createElement:()=>({}),head:{appendChild(){}},documentElement:{appendChild(){},classList:{add(){}}}}, window: {}, PV: { pick: a => a[0], rnd: a => a, shuf: a => a }, STAGE: {} };
  ctx.GRU = ctx.WSU = ctx.L1U = c => { C = c; }; ctx.window.GRU = ctx.GRU; ctx.window.WSU = ctx.WSU; ctx.window.L1U = ctx.L1U;
  try { vm.createContext(ctx);
    if (/^(grammar|reading)\//.test(pg)) { vm.runInContext(fs.readFileSync(path.join(APP, 'grammar', 'gr-unit.js'), 'utf8').replace(/window\./g, 'this.'), ctx); ctx.window.PV = ctx.PV; ctx.GRU = c => { C = c; }; }
    vm.runInContext(src, ctx, { filename: f }); } catch (e) { md.push(`- **${pg}**: could not read (${String(e).slice(0, 80)})`); continue; }
  if (!C) continue;
  checked++;
  const bad = [], warns = [], seen = new Set(), NR = C.notRight || {}, NRk = new Set(Object.keys(NR).map(x => J(tok(x))));
  const walk = (o, where) => {
    if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, where + '[' + i + ']')); return; }
    if (o.kind === 'wbuild' && o.n) { builds++; if (!o.one && C.oneOrder && C.oneOrder[o.n]) o.one = C.oneOrder[o.n]; if (o.one) oneOrder++;
      const oks = new Set([J(tok(o.n))].concat(((o.alt || []).concat((C.alt || {})[o.n] || [], (C.alt2 || {})[o.n] || [])).map(a => J(tok(a)))));
      const done = new Set();
      candidates(o.n, o).forEach(c => { const k = J(tok(c.s)); if (oks.has(k) || done.has(k)) return; done.add(k);
        if (!fromTiles(c.s, o)) return;
        if (NRk.has(k)) { notRight++; return; }
        (c.why.startsWith('W') ? warns : bad).push(`${where}: build "${o.n}": ${c.why}: "${c.s}" is also right? (add it to alt, or to C.notRight with why it is not)`); });
    }
    if (o.kind === 'sort' && Array.isArray(o.bins || o.cats || o.groups) && Array.isArray(o.cards || o.items)) { sorts++;
      const bins = (o.bins || o.cats || o.groups).map(BIN), cards = o.cards || o.items;
      if (bins.filter(Boolean).length >= 2) cards.forEach(c => { const word = strip(Array.isArray(c) ? c[0] : (c.w || c.t || c.text || c)), right = Array.isArray(c) ? c[1] : c.b;
        if (/\s/.test(word)) return;
        const P = posOf(word); bins.forEach((b, j) => { if (b && j !== right && P.has(b) && !(NR[word] && NR[word][b])) bad.push(`${where}: sort card "${word}" can also be ${b === 'adjective' || b === 'adverb' ? 'an' : 'a'} ${b} (bin "${strip((o.bins || o.cats || o.groups)[j])}")`); }); });
    }
    /* a blank with two choices that are right in each other's place (SAME, and a / the) */
    if (o.kind === 'pick' && Array.isArray(o.opts) && typeof o.right === 'number' && o.opts.every(x => typeof x === 'string') && /___/.test(strip(o.show || '') + ' ' + strip(o.say || ''))) {
      const op = o.opts.map(x => strip(x).toLowerCase()), r = op[o.right];
      SAME.forEach(g => { if (!g.includes(r)) return; op.forEach((x, j) => { if (j !== o.right && g.includes(x) && !(NR[strip(o.opts[j])])) bad.push(`${where}: blank "${strip(o.show || o.say).slice(0, 60)}": "${strip(o.opts[j])}" fits as well as "${strip(o.opts[o.right])}"`); }); });
    }
    if (o.kind === 'findall' && Array.isArray(o.cards) && Array.isArray(o.find)) {
      const m = !o.inline && strip(o.say).toLowerCase().match(/^tap (?:every|each|all the|the) (nouns?|verbs?|adjectives?|adverbs?|pronouns?)\.?$/);
      if (m) { const b = m[1].replace(/s$/, ''); o.cards.forEach(c => { const word = strip(c); if (o.find.includes(c) || o.find.includes(word)) return;
        if (posOf(word).has(b) && !(NR[word] && NR[word][b])) bad.push(`${where}: tap card "${word}" is not in find, but can be ${/^[aeiou]/.test(b) ? 'an' : 'a'} ${b} ("${strip(o.say).slice(0, 50)}")`); }); }
    }
    for (const k in o) if (k !== 'alt') walk(o[k], where + '.' + k);
  };
  walk(C, 'C');
  report[pg] = { fail: bad, warn: warns }; fails += bad.length; nwarn += warns.length;
  if (bad.length || (warns.length && args.includes('-w'))) md.push(`- **${pg}** (${bad.length})` + bad.map(b => '\n  - ' + b).join('') + (args.includes('-w') ? warns.map(b => '\n  - warn: ' + b).join('') : ''));
}
const head = `CHECK2 two-right: ${checked} lessons, ${builds} builds (${oneOrder} marked one order), ${sorts} sorts; ${fails} to look at (fail), ${nwarn} warnings (-w lists them); ${notRight} listed as not right by their builders.`;
if (args.includes('--json')) { console.log(JSON.stringify(report)); process.exit(0); }
const mi = args.indexOf('--md'); if (mi >= 0) fs.writeFileSync(path.join(ROOT, args[mi + 1]), '# The two-right report (made by docs/v2-all/program/tworight.js)\n\n' + head + '\n\n' + md.join('\n') + '\n');
console.log(head); if (args.includes('-v')) console.log(md.join('\n'));
process.exit(fails ? 1 : 0);
