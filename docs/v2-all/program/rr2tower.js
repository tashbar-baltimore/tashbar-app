/* docs/v2-all/program/rr2tower.js (seat RD-CORE, 2026-12-22): one Word Tower floor per Review Room lesson (the game half of
   reading/tNNNN), written to v2/app/games/word-tower/rr-bank.js (bank.js adds its levels after its own). The messages are the
   lesson's own "twin" stories (short new texts the Review Room wrote for each question, reviewed with the lesson), so the game
   practices exactly the lesson's skill on new texts:
     a twin with choices      -> 'pick' (three lanterns), or every third one -> 'line' (aim at the sentence that proves it)
     a twin with no choices   -> 'word' (a one-word answer in the message) or 'line' (the one sentence that holds the answer)
   Fewer than 8 twins: the story pages' own questions fill the floor. Every item passes the bank test's rules (v2/tests/word-tower.js).
   Usage: node docs/v2-all/program/rr2tower.js */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..', '..'), RR = path.join(R, 'review-room', 'lessons');
const lines = t => String(t).replace(/\b(Mr|Mrs|Ms|Dr)\./g, '$1\u0001').split(/\n+/).reduce((a, p) => a.concat(p.match(/[^.!?]+[.!?]+/g) || []), []).map(s => s.trim().replace(/\u0001/g, '.'));   /* the same as bank.js lines() */   /* "Mr. Levy" stays one sentence */
const CAPPIC = { frog: '/pics/bullfrog.webp', duck: '/pics/mallard-duck-on-pond.webp', penguin: '/pics/ws-w-penguin.webp' };   /* caption -> library picture */
const ends = s => /[.!?]["”’']*$/.test(String(s).trim()) ? '' : '.';
const norm = w => String(w).toLowerCase().replace(/[^a-z0-9']/g, '');   /* the same as bank.js */
const nn = s => String(s).toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
const inS = (s, p) => (' ' + nn(s) + ' ').indexOf(' ' + nn(p) + ' ') >= 0 && nn(p);
const idx = JSON.parse(fs.readFileSync(path.join(RR, 'index.json'), 'utf8')).filter(x => /^read/i.test(String(x.subject || '')) && x.job !== 'T-0002')
  .sort((a, b) => (+a.grade - +b.grade) || a.job.localeCompare(b.job));
const out = [], map = [];
for (const x of idx) {
  const L = JSON.parse(fs.readFileSync(path.join(RR, x.job + '.json'), 'utf8')), n = x.job.slice(2), g = +x.grade;
  const asks = []; L.scenes.forEach(s => [s.ask].concat(s.asks || []).forEach(a => { if (a) asks.push([a, s]); }));
  const items = []; let k = 0;
  const tryOne = (q, text, d, fromPage) => { const it = tryOne0(q, text, d, fromPage), cap = it && (String(it[1]).match(/(^|\n)\s*\^\s*(.*)/) || [])[2];
    if (it && it[0] === 'pick' && !it[6]) it[2] = String(it[2]).replace(/\s*Find the clue\.?\s*$/, '');   /* no clue step here: do not ask for one (review 2026-12-22) */
    if (cap) { const k = Object.keys(CAPPIC).filter(k => new RegExp('\\b' + k + '\\b', 'i').test(cap))[0]; while (it.length < 7) it.push(''); it[7] = CAPPIC[k]; }
    return it; };
  const tryOne0 = (q, text, d, fromPage) => {
    if (!text || !/[.!?]["”’']*$/.test(text.trim())) return null;
    /* G-TOWER review 2026-12-22: a message with a caption (^) needs its picture: one from the library (CAPPIC), or the message is left out */
    const cap = (String(text).match(/(^|\n)\s*\^\s*(.*)/) || [])[2], cp = cap && Object.keys(CAPPIC).filter(k => new RegExp('\\b' + k + '\\b', 'i').test(cap))[0];
    if (cap && !cp) return null;
    if (fromPage) text = String(text).split(/\n\s*\n/).filter(p => !/^[A-Z][A-Z' ]+$/.test(p.trim())).join('\n\n');   /* a run-in name heading (SHUEY) is not part of the message */
    if (fromPage && String(text).split(/\s+/).length > 70) {   /* a whole story page is too long for one game message on a phone (review: RR-0028 #7): keep the paragraph that holds the proof */
      const pf0 = [].concat(d.proof || []).flat().filter(x => typeof x === 'string'), para = String(text).split(/\n\s*\n/).filter(p => pf0.some(x => inS(p, x)));
      if (para.length !== 1 || para[0].split(/\s+/).length > 70 || lines(para[0]).length < 2) return null;
      const names = (String(q).match(/(?!^)\b[A-Z][a-z]+/g) || []).filter(n => !/^(What|Which|Who|Why|How|When|Where|Tap|Does|Is|Find|The|A|In)$/.test(n));
      const all0 = String(text).split(/\n\s*\n/).map(p => p.trim()), k0 = all0.indexOf(para[0].trim());
      let keep = para[0].trim();   /* the paragraphs just before the proof come along while it stays short (review 2: RR-0015 #6 lost what "walk it" meant) */
      for (let j = k0 - 1; j >= 0 && (all0[j] + ' ' + keep).split(/\s+/).length <= 70; j--) keep = all0[j] + '\n\n' + keep;   /* the question names someone the cut message no longer shows (review 2: Nachum): add the shortest paragraph that names him */
      const all = String(text).split(/\n\s*\n/).map(p => p.trim());
      for (const n of names.filter(n => keep.indexOf(n) < 0)) {
        const add = all.filter(p => p.indexOf(n) >= 0 && lines(p).length).sort((x, y) => x.length - y.length)[0];
        if (!add) continue;   /* not in the page at all (the narrator "I"): nothing to add */
        keep = all.indexOf(add) < all.indexOf(para[0].trim()) ? add + '\n\n' + keep : keep + '\n\n' + add;
      }
      if (keep.split(/\s+/).length > 100) return null;
      text = keep;
    }
    q = String(q).replace(/\s*Tap it\.?\s*$/, '');
    const ls = lines(text);
    if (loose && d.choices && new Set(d.choices).size === 4 && d.choices.indexOf(d.answer) >= 0) {   /* RD-BUILD-5A 2026-12-22 (only when a floor is short of 8): 4 choices -> keep the 2 wrong ones nearest the right one in length (three lanterns) */
      const w = d.choices.filter(c => c !== d.answer).sort((x, y) => Math.abs(x.length - d.answer.length) - Math.abs(y.length - d.answer.length)).slice(0, 2);
      d = Object.assign({}, d, { choices: d.choices.filter(c => c === d.answer || w.indexOf(c) >= 0) });
    }
    if (d.choices && new Set(d.choices).size === 3 && d.choices.indexOf(d.answer) >= 0) {
      const pf = [].concat(d.proof || []).flat(), one = !d.proofAll && pf.length ? ls.filter(s => pf.some(p => inS(s, p) || inS(p, s))) : [];
      if ((k++ % 3 === 2) && one.length === 1 && ls.length >= 3 && ls.filter(s => s === one[0]).length === 1)
        return ['line', text, q + ' Tap the sentence that shows it.', one[0], 'It says: <b>' + one[0] + '</b>'];
      const it = ['pick', text, q, [d.answer].concat(d.choices.filter(c => c !== d.answer)), 'Yes: <b>' + d.answer + '</b>' + (pf.length && typeof pf[0] === 'string' ? ends(d.answer) + ' It says: ' + pf[0] : '')];
      /* FIND THE CLUE FIRST (COORD proof 2026-12-22, Meir on Campout -> Word Tower: "disconnected, noise and a moving light"): when the lesson's
         proof is one whole sentence of a message of 3 or more sentences, he aims the beam at it first (d[6]), then lights the lantern. Not for quoted speech (the
         sentence buttons would split inside the quotes). */
      if (one.length === 1 && ls.length >= 3 && !/[“”"]/.test(text)) it.push('', one[0]);
      return it;
    }
    if (fromPage) return null;
    const ans = [d.answer].concat(d.also || []), toks = text.split(/\s+/).map(w => w.replace(/^[“"']+|[.,!?;:”"']+$/g, '')).filter(Boolean);
    const oneWord = ans.filter(a => !/\s/.test(a.trim()) && toks.some(w => norm(w) === norm(a)));
    if (loose && !oneWord.length && ans.length === 1 && /\s/.test(ans[0].trim()) && ans[0].trim().split(/\s+/).length <= 4) {   /* RD-BUILD-5A: a short phrase answer ("on the deck") -> tap its key word, each once in the message */
      const SM = ['a', 'an', 'the', 'at', 'on', 'in', 'of', 'his', 'her', 'to', 'it', 'he'];
      ans[0].trim().split(/\s+/).map(norm).filter(w => w && SM.indexOf(w) < 0 && toks.filter(t => norm(t) === w).length === 1).forEach(w => oneWord.push(w));
    }
    if (oneWord.length) return ['word', text, q + ' Tap the word.', oneWord, 'It says: <b>' + d.answer + '</b>'];
    const hit = ls.filter(s => ans.some(a => inS(s, a)));
    if (hit.length === 1 && ls.length >= 3) return ['line', text, q + ' Tap the sentence.', hit[0], 'It says: <b>' + d.answer + '</b>'];
    return null;
  };
  let loose = false;
  for (const pass of [0, 1]) { if (pass) { if (items.length >= 8) break; loose = true; items.length = 0; k = 0; }
  asks.forEach(([a]) => { if (a.twin && items.length < 10) { const it = tryOne(a.twin.q, a.twin.text, a.twin, false); if (it && !items.some(y => y[1] === it[1])) items.push(it); } });
  asks.forEach(([a, s]) => { if (items.length < 8 && s.type === 'page' && !/review/i.test(s.title || '')) { const it = tryOne(a.q, s.text, a, true); if (it && !items.some(y => y[1] === it[1])) items.push(it); } });
  }
  const skill = 'RDG.RR' + n + '.L0' + g, name = (x.title || '').split(/[:?]/)[0].trim().slice(0, 40);
  if (items.length < 8) { console.log('SKIP', x.job, 'only', items.length, 'items'); continue; }
  out.push({ id: 'RR-' + n, skill, lesson: 'reading/t' + n, name, items: items.slice(0, 8) });
  map.push([`reading/t${n}`, skill, name]);
}
fs.writeFileSync(path.join(R, 'v2', 'app', 'games', 'word-tower', 'rr-bank.js'), `/* v2/app/games/word-tower/rr-bank.js: MADE BY docs/v2-all/program/rr2tower.js (seat RD-CORE) from the Review Room lessons; do not edit here.
   One floor per reading/tNNNN lesson, its messages the lesson's own twin stories. bank.js adds these after its own floors. */
window.TOWER_RR = ${JSON.stringify(out, null, 1)};
`);
fs.writeFileSync(path.join(__dirname, 'rr-tower-map.json'), JSON.stringify(map, null, 1));
console.log(out.length, 'floors');
