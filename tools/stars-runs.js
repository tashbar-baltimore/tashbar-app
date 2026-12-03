/* THE STAR CHART (Games G-K2): find every pair of words in the game's rows of single words that stands side by side, in that order,
   in a pasuk with a Divine Name in it (master prompt L3: a row is never a pasuk's words in its own order, even with the Name left out).
   Run it whenever the game's banks change, and copy what it prints into RUNS in tests/lib/gamestars.js:
     node tools/stars-runs.js <folder of OSIS book files, e.g. the Open Scriptures Hebrew Bible wlc/ folder>
   It reads src/GameStars.js for the game's words, then every pasuk of Tanach. Words are compared without vowels, without ו, and
   without the maqaf; a pasuk "has a Name" for any form of a Name or its substitutes (wide on purpose: a longer list is only safer).
   The Tanach text is never stored in the project. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = process.argv[2];
if (!dir) { console.error('usage: node tools/stars-runs.js <osis folder>'); process.exit(1); }
const plain = s => String(s).replace(/[֑-ׇ]/g, '').replace(/[\/־]/g, '').replace(/ו/g, '');
const NAMEW = /^(יה|יהה|אל|אלה|אלי|אלהים|אלהי|אלה(י|ינ|יך|יכם|יהם|יה|יכ)|אלה|אלהא|שדי|אדני|אדני|צבאת)$/;   /* after ו is removed: יהוה -> יהה */
/* the game's words */
const c = {}; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'GameStars.js'), 'utf8'), c);
const vocab = new Set();
Object.keys(c.GS_BANK).forEach(lv => c.GS_BANK[lv].forEach(d => plain(d[1]).split(/\s*·\s*|\s+/).forEach(w => w && vocab.add(w))));
const runs = new Set();
fs.readdirSync(dir).filter(f => /\.xml$/.test(f)).forEach(f => {
  const t = fs.readFileSync(path.join(dir, f), 'utf8');
  t.split(/<verse /).slice(1).forEach(v => {
    const ws = []; v.replace(/<w [^>]*>([^<]*)<\/w>/g, (m, x) => { ws.push(plain(x)); return m; });
    const raw = ws.join(' ');
    if (!ws.some(w => NAMEW.test(w) || /יהה|אלהי|אלה(ים|ינ)/.test(w) || /^[בלכמש]?(יהה|אלהים|אלהי)/.test(w))) return;
    if (!/יהה|אל|שדי|אדני|יה/.test(raw)) return;
    for (let i = 1; i < ws.length; i++) if (vocab.has(ws[i - 1]) && vocab.has(ws[i])) runs.add(ws[i - 1] + ' ' + ws[i]);
  });
});
console.log(JSON.stringify([...runs].sort()));
