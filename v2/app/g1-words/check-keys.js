/* v2/app/g1-words/check-keys.js: the answer-key check for the Level 1 Word Study maker (MISTAKES 3, 3b, 3c, 4, 28).
   Run: node v2/app/g1-words/check-keys.js   (no browser). Draws every item maker of every unit 400 times and checks each answer. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const D = __dirname, ART = new Set(fs.readdirSync(path.join(D, '..', '..', '..', 'art', 'pics')));
const unitN = f => parseInt(f.slice(2)) + (/^ws\d+b/.test(f) ? 0.5 : /^ws\d+c/.test(f) ? 0.7 : 0);   /* ws5b after ws5, ws8c after ws8b */
const units = fs.readdirSync(D).filter(f => /^ws\d+[bc]?\.js$/.test(f)).sort((a, b) => unitN(a) - unitN(b));
let fails = 0; const bad = (u, m) => { fails++; if (fails < 60) console.log('FAIL', u, m); };
const strip = h => String(h).replace(/.*data-l1say="([a-z]+)".*/, '$1').replace(/^<span class="l1wc">([a-z]+)<\/span>$/, '$1');
for (const u of units) {
  const el = { appendChild() {}, style: {} };
  const win = { addEventListener() {} };
  const ctx = { window: win, document: { getElementById: () => null, createElement: () => el, head: el, addEventListener() {} }, console };
  win.window = win; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(D, 'l1-unit.js'), 'utf8'), ctx);
  ctx.L1U = win.L1U; vm.runInContext(fs.readFileSync(path.join(D, u), 'utf8'), ctx);
  const K = win.__L1, C = K.cfg, V = C.v, P = K.P, seg = K.seg;
  for (const w of Object.keys(K.PIC)) if (!ART.has(K.PIC[w].replace('/pics/', ''))) bad(u, 'no picture in art/pics: ' + K.PIC[w]);
  const vow = w => { for (const v in K.VOW) if (K.VOW[v].words.includes(w)) return v; return null; };
  const fam = w => K.RIME.findIndex(f => f.includes(w));
  for (const w of K.OTHER || []) if (/[wyr]$/.test(w) || /^[wy]/.test(w)) bad(u, 'middle-sound word whose vowel says another sound: ' + w);   /* cow, car (WS-G1-SPK) */
  for (const w of C.words) if (!C.SENT[w]) bad(u, 'no sentence for ' + w);
  for (const [w, s] of Object.entries(C.SENT)) { if (s.split(/\s+/).length > 6) bad(u, 'sentence over 6 words: ' + s); if ((s.match(/___/g) || []).length !== 1) bad(u, 'one blank: ' + s); }
  const rights = {};
  for (let t = 0; t < 400; t++) {
    const ps = K.picSort(4); const ws = ps.cards.map(c => strip(c[0])); for (const c of ws) if (!K.SAFE.includes(c)) bad(u, 'sort card not safe: ' + c);
    if (new Set(ws).size !== ws.length) bad(u, 'sort: a card twice ' + ws);
    ps.cards.forEach((c, i) => { const w = ws[i], v = vow(w), b = P ? P.sort.findIndex(s => s[1].includes(w)) : ps.bins.length === 2 && C.known.length === 0 ? (v === V ? 0 : 1) : C.known.concat([V]).slice(-3).indexOf(v); if (b !== c[1]) bad(u, 'sort: ' + w + ' in the wrong pile'); });
    if (P) {
      const w = (t % 2 ? P.other : C.words)[t % (t % 2 ? P.other : C.words).length], it = K.soundU(w);
      if (P.ls) { const isL = x => (P.isLong || /[aeiou][^aeiou]e$/).test(x), cs = it.cards.map(strip), fd = it.find.map(strip);
        if (it.kind !== 'findall' || cs.length !== 6 || fd.length !== 3 || new Set(cs).size !== 6 || !cs.includes(w)) bad(u, 'long-vowel find: wants 3 of 6 with ' + w + ': ' + cs);
        for (const c of cs) if (isL(c) !== fd.includes(c)) bad(u, 'long-vowel find: ' + c + ' marked wrong'); }
      else { const un = seg(w); let at = P.at(un); if (at < 0) at = Math.max(0, un.findIndex(x => /[aeiou]/.test(x))); const r = un[at]; if (!r || it.n !== r) bad(u, 'soundU: wrong answer ' + w); if (it.tiles.filter(x => x === r).length !== 1 || new Set(it.tiles).size !== it.tiles.length) bad(u, 'soundU: tiles ' + it.tiles + ' for ' + w);
        if (it.tiles.some(x => x !== r && K.twins(x, r))) bad(u, 'soundU: a decoy says the same sound ' + w); if (/sh|th|ch|wh|ph/.test(w) && !/sh|th|ch|wh|ph/.test(r) && !/(6|8b)$/.test(C.id)) bad(u, 'soundU: asks ' + r + ' in ' + w); }
    }
    if (!P) for (const p of [0, 1, 2]) { const w = C.words[t % C.words.length], it = K.sound(w, p);
      if (it.n !== w[p]) bad(u, 'sound: wrong answer ' + w + p); if (it.tiles.filter(x => x === w[p]).length !== 1) bad(u, 'sound: tiles ' + it.tiles);
      if (new Set(it.tiles).size !== it.tiles.length) bad(u, 'sound: same tile twice ' + it.tiles);
      if (p !== 1 && it.tiles.some(x => x !== w[p] && ((w[p] === 'c' && x === 'k') || (w[p] === 'k' && x === 'c') || (w[p] === 'j' && x === 'g')))) bad(u, 'sound: a decoy says the same sound ' + w); }
    const r = K.rhyme(); if (/rhymes? with/.test(r.say)) { const tg = r.say.match(/rhymes? with (\w+)/)[1]; const cards = r.cards.map(strip), find = r.find.map(strip);
    if (find.length < 1 || find.length > 2 || cards.length !== 6 || new Set(cards).size !== 6) bad(u, 'rhyme: wants 1-2 of 6 ' + tg + ' ' + cards);
    for (const c of cards) if (!K.SAFE.includes(c)) bad(u, 'rhyme card not safe: ' + c);
    for (const c of cards) { const rh = !!(K.RIME[fam(c)] && K.RIME[fam(c)][0] === tg); if (rh !== find.includes(c)) bad(u, 'rhyme: ' + c + (rh ? ' rhymes with ' : ' does not rhyme with ') + tg); if (!find.includes(c) && c.slice(-2) === tg.slice(-2)) bad(u, 'rhyme: decoy ' + c + ' looks like a rhyme of ' + tg); } }
    const w = K.READ[t % K.READ.length], rp = K.readPic(w), os = rp.opts.map(strip);
    if (os.length !== 3 || new Set(os).size !== 3 || os[rp.right] !== w) bad(u, 'read: options ' + os + ' for ' + w);
    rights[rp.right] = (rights[rp.right] || 0) + 1;
    const fs_ = K.findSound(); if (fs_.cards.length !== 6 || fs_.find.length !== 3 || new Set(fs_.cards.map(strip)).size !== 6) bad(u, 'find: wants 3 of 6 ' + fs_.cards.map(strip)); for (const c of fs_.cards.map(strip)) if (!K.SAFE.includes(c)) bad(u, 'find card not safe: ' + c);
     for (const c of fs_.cards.map(strip)) if ((P ? P.sort[0][1].includes(c) : vow(c) === V) !== fs_.find.map(strip).includes(c)) bad(u, 'find: ' + c);
    const sw = K.spellW(C.words[t % C.words.length]); const un = seg(sw.n); for (const ch of new Set(un)) if (sw.tiles.filter(x => x === ch).length < un.filter(x => x === ch).length) bad(u, 'spell: tiles miss ' + ch + ' in ' + sw.n);
    if (sw.tiles.some(x => !un.includes(x) && un.some(y => K.twins(x, y)))) bad(u, 'spell: a decoy tile says a sound of ' + sw.n + ': ' + sw.tiles);
    const cs = K.checkSet(); if (cs.length !== 6) bad(u, 'check: ' + cs.length + ' items');
    for (let i = 1; i < cs.length; i++) if (JSON.stringify(cs[i]) === JSON.stringify(cs[i - 1])) bad(u, 'check: same item twice');
  }
  const rs = Object.values(rights); if (rs.length < 3 || Math.min(...rs) < 60) bad(u, 'read: the right picture is not spread over the places ' + JSON.stringify(rights));
  console.log(u, 'checked: READ', K.READ.join(' '));
}
console.log(fails ? fails + ' FAILS' : '0 fails'); process.exit(fails ? 1 : 0);
