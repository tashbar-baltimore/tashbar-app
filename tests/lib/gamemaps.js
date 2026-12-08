/* THE MAP TOWER (Games Sprint row G-E6, docs/games/designs/G-E6.md; src/GameMaps.js).
   server(): on the real server code with MADE-UP boys only:
             - every item has the one item shape [op, prompt, RIGHT, targets, extra]; RIGHT is one of its lit targets; no target twice; no
               item twice in a level; the server's answer is RIGHT and it refuses an item that is not in its level;
             - every direction item matches the valley's own positions (re-derived here, not copied); every slot item's gap is its card's place
               in its list; every day and month item is re-derived from the week and the Jewish year;
             - word cards stay few (at most 3 different per level, at most 1 in 6 of a level's items);
             - the levels follow the ladder (src/Placement.js SS_K12) in order, and masters lists only GEO rungs;
             - a Grade 5 boy: 20 right landings pay exactly $4.00, a wrong one pays nothing, two strong days on Read the key master
               SS.GEO.L02.02, and every answer is an evidence row under its level's skill. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');

/* every pack question of packs/SocialMore.html by skill (teach, practice, check, re), read from its SSB tables the way a person would see them */
function packQs() {
  const h = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'packs', 'SocialMore.html'), 'utf8'), all = {}, out = {};
  const re = /const (SSB\w*)=\{/g; let m;
  while ((m = re.exec(h))) {
    let i = m.index + m[0].length - 1, d = 0, j = i;
    for (; j < h.length; j++) { const c = h[j]; if (c === '"') { j++; while (h[j] !== '"') { if (h[j] === '\\') j++; j++; } continue; } if (c === '{') d++; else if (c === '}') { d--; if (!d) break; } }
    try { Object.assign(all, JSON.parse(h.slice(i, j + 1))); } catch (e) { /* a table that is not plain JSON is skipped */ }
  }
  Object.keys(all).forEach(k => { const s = all[k]; out[k] = [].concat(s.teach || [], s.practice || [], s.check || [], s.re || []).map(q => q.q); });
  return out;
}

function server() {
  const fails = [], oks = [], f = m => fails.push('map tower (server): ' + m), BOOK = 'SELFTEST_GM1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  if (!ev('typeof GC_GAMES.maps === "object"')) return { fails: ['map tower (server): GC_GAMES.maps is missing'], oks };

  /* 1. the item shape, one right target, the server agrees */
  const L = ev('GC_GAMES.maps.levels.map(function (l) { return { id: l.id, op: l.op, ch: l.ch, skill: l.skill, items: l.items() }; })');
  const V = ev('GM_VALLEY'), K = ev('GM_KEYMAP'), LI = ev('GM_LISTS'), DAYS = ev('GM_DAYS'), MONTHS = ev('GM_MONTHS');
  const OPS = ['head', 'rel', 'key', 'wheel', 'slot', 'word', 'place', 'landform', 'year', 'scale', 'deliver', 'grid', 'compare'], bad = [];
  const MD = ev('GM_MD'), YRS = ev('GM_YEARS'), DEEDS = ev('GM_DEEDS'), LLP = ev('GM_LL');
  const ME = ev('GM_ME');
  /* the 8-way compass from a to b on the chapter 6 map: kept only when within 15 degrees of one of the 8 ways */
  const meWay = (a, b) => { if (!ME[a] || !ME[b]) return ''; const ang = Math.atan2(ME[b][1] - ME[a][1], ME[b][0] - ME[a][0]) * 180 / Math.PI, sec = Math.round(ang / 45);
    return Math.abs(ang - 45 * sec) > 15 ? '' : ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE'][((sec % 8) + 8) % 8]; };
  const meId = nm => nm === 'Mitzrayim' ? 'egypt' : byName(nm).filter(k => ME[k])[0];
  const yrHas = (y, name) => (YRS[y] || []).indexOf(name) >= 0;
  /* a grid line or crossing: lat<deg> (east to west), lon<deg> (north to south), <lat>N<lon>W */
  const gline = t => { let m = /^(lat|lon)(\d+)$/.exec(t); if (m) return { k: m[1], v: +m[2] }; m = /^(\d+)N(\d+)W$/.exec(t); return m ? { k: 'x', lat: +m[1], lon: +m[2] } : null; };
  /* the one compass way from a to b on Maryland's map: the bigger move wins, and it must be at least 1.5 times the other (else no clear way) */
  const mdWay = (a, b) => { const dx = MD[b][0] - MD[a][0], dy = MD[b][1] - MD[a][1];
    return Math.abs(dx) >= 1.5 * Math.abs(dy) ? (dx > 0 ? 'E' : 'W') : Math.abs(dy) >= 1.5 * Math.abs(dx) ? (dy > 0 ? 'N' : 'S') : ''; };
  const mdId = nm => Object.keys(MD).filter(k => P[k] && (P[k].n === nm || P[k].n === 'the ' + nm || (nm === 'Maryland\'s mountains' && k === 'westernmd')))[0];
  const P = ev('GM_PLACES'), LF = ev('GM_LANDFORMS');
  const contOf = id => { let x = id; for (let i = 0; i < 4 && P[x] && P[x].k !== 'continent'; i++) x = P[x].in; return x; };
  const byName = nm => Object.keys(P).filter(k => P[k].n === nm || P[k].n === 'the ' + nm);
  let n = 0;
  L.forEach(l => {
    const seen = {}, words = {};
    let nw = 0;
    if (l.items.length < 16) bad.push(l.id + ' has only ' + l.items.length + ' items (a round needs 16)');
    l.items.forEach(d => {
      n++; const key = JSON.stringify(d), T = String(d[3] || '').split('|');
      if (!Array.isArray(d) || d.length !== 5 || OPS.indexOf(d[0]) < 0 || !d[1] || d.some(x => typeof x !== 'string')) { bad.push(l.id + ' ' + key + ': not the item shape'); return; }
      if (T.indexOf(d[2]) < 0) bad.push(l.id + ' ' + key + ': the right target is not lit');
      if (new Set(T).size !== T.length || T.some(t => !t)) bad.push(l.id + ' ' + key + ': a target twice or empty');
      if (T.length < 2) bad.push(l.id + ' ' + key + ': at least two targets');
      if (seen[key]) bad.push(l.id + ': the same item twice'); seen[key] = 1;
      if (ev('gcRight_(GC_GAMES.maps,' + JSON.stringify(l.id) + ',' + key + ')') !== d[2]) bad.push(l.id + ' ' + key + ': the server\'s answer differs');
      if (d[0] === 'word') { nw++; words[d[1]] = 1; }
      /* re-derive the answers */
      const p = d[1], dir = { north: 'N', east: 'E', south: 'S', west: 'W' };
      const way = (a, b) => { const dx = V[b][0] - V[a][0], dy = V[b][1] - V[a][1]; return dx === 0 ? (dy > 0 ? 'N' : 'S') : dy === 0 ? (dx > 0 ? 'E' : 'W') : ''; };
      let m;
      if (d[0] === 'head' && (m = /^Fly (north|south|east|west)\.$/.exec(p)) && dir[m[1]] !== d[2]) bad.push(key + ': wrong way');
      if (d[0] === 'head' && (m = /Which way is the (\w+)\?$/.exec(p)) && way('school', m[1]) !== d[2]) bad.push(key + ': not the valley\'s way');
      if (d[0] === 'rel' && (m = /^Fly (\w+) from the school/.exec(p))) {
        const hits = Object.keys(V).filter(s => s !== 'school' && way('school', s) === dir[m[1]] && T.indexOf(s) >= 0);
        if (hits.length !== 1 || hits[0] !== d[2]) bad.push(key + ': not exactly one lit spot that way');
      }
      if (d[0] === 'head' && (m = /^You face (\w+)\. Turn (right|left|all the way around)\./.exec(p))) {
        const R4 = ['N', 'E', 'S', 'W'], i = R4.indexOf(dir[m[1]]), step = m[2] === 'right' ? 1 : m[2] === 'left' ? 3 : 2;
        if (R4[(i + step) % 4] !== d[2]) bad.push(key + ': wrong turn');
      }
      if (d[0] === 'head' && /rising sun/.test(p) && d[2] !== 'E') bad.push(key + ': the sun rises in the east');
      if (d[0] === 'head' && /setting sun/.test(p) && d[2] !== 'W') bad.push(key + ': the sun sets in the west');
      if (d[0] === 'key' && (m = /what (\w+) shows/.exec(p))) {
        const col = { blue: 'blue', green: 'green', black: 'black' }[m[1]];
        if (col && !(K[d[2]] && K[d[2]][2] === col)) bad.push(key + ': not the spot of that colour');
      }
      if (d[0] === 'rel' && /between the park and the lake/.test(p)) {
        const lo = Math.min(K.park[0], K.lake[0]), hi = Math.max(K.park[0], K.lake[0]);
        const hits = T.filter(s => K[s] && K[s][1] === K.park[1] && K[s][0] > lo && K[s][0] < hi);
        if (hits.length !== 1 || hits[0] !== d[2]) bad.push(key + ': not the one spot between');
      }
      if (d[0] === 'slot') {
        const ex = d[4].split(':'), list = LI[ex[0]];
        if (!list || list.indexOf(ex[1]) < 0 || String(list.indexOf(ex[1])) !== d[2] || T.length !== list.length) bad.push(key + ': the gap is not the card\'s place');
      }
      if (d[0] === 'wheel') {
        if ((m = /day after (\w+)\./.exec(p)) && DAYS[(DAYS.indexOf(m[1]) + 1) % 7] !== d[2]) bad.push(key + ': not the day after');
        if ((m = /day before (\w+)\./.exec(p)) && DAYS[(DAYS.indexOf(m[1]) + 6) % 7] !== d[2]) bad.push(key + ': not the day before');
        if (/seventh day/.test(p) && d[2] !== 'Shabbos') bad.push(key + ': the seventh day is Shabbos');
        if ((m = /^Today is (\w+)\. .* in 7 days\./.exec(p)) && m[1] !== d[2]) bad.push(key + ': 7 days on is the same day of the week');
        if (/when Shabbos starts/.test(p) && d[2] !== 'Friday') bad.push(key + ': Shabbos starts on Friday at sunset');
        if (/(Rosh Hashanah|starts the Jewish year)/.test(p) && d[2] !== 'Tishrei') bad.push(key + ': Tishrei');
        if (/Pesach/.test(p) && d[2] !== 'Nissan') bad.push(key + ': Nissan');
        if (/day of the week/.test(p) ? T.join('|') !== DAYS.join('|') : /month/.test(p) && T.join('|') !== MONTHS.join('|')) bad.push(key + ': the wheel must light all its days or months');
      }
      if (d[0] === 'place') {
        if (T.some(t => !P[t])) bad.push(key + ': a target that is not a place in GM_PLACES');
        if ((m = /^Land on (.+)\.$/.exec(p)) && byName(m[1]).length && byName(m[1])[0] !== d[2]) bad.push(key + ': not the place with that name');
        if ((m = /^(\w+(?: \w+)?) is (?:a big )?(?:a )?Jewish (?:community|city)\.? .*Land on its (country|continent)\.$/.exec(p)) || (m = /^(\w+(?: \w+)?) is in .*Land on its (continent)\.$/.exec(p))) {
          const c = byName(m[1])[0], want = m[2] === 'country' ? P[c] && P[c].in : contOf(c);
          if (!c || want !== d[2]) bad.push(key + ': not its ' + m[2]);
        }
        if ((m = /Land on the one that is an? (continent|ocean)\./.exec(p)) && T.filter(t => P[t].k === m[1]).join() !== d[2]) bad.push(key + ': not the one ' + m[1]);
      }
      if (d[0] === 'landform' && (T.some(t => LF.indexOf(t) < 0) || ((m = /^Land on the (\w+)\.$/.exec(p)) && m[1] !== d[2]))) bad.push(key + ': not that landform on the coast');
      if (d[0] === 'year' && T.every(t => /^\d{1,4}$/.test(t)) && /\b(first|earlier|later)\b/.test(p)) {
        const ys = T.map(Number), want = /later/.test(p) ? Math.max(...ys) : Math.min(...ys);
        if (String(want) !== d[2]) bad.push(key + ': not the ' + (/later/.test(p) ? 'later' : 'earlier') + ' year');
      }
      if (d[0] === 'head' && (m = /^(?:From|Drive from) (.+?)(?: to the beach at (.+?))?, which way (?:is|are) (.+?)\?$|^Drive from (.+?) to the beach at (.+?)\. Which way\?$/.exec(p))) {
        const a = mdId(m[1] || m[4]), b = mdId(m[3] || m[5]);
        if (!a || !b || mdWay(a, b) !== d[2]) bad.push(key + ': not Maryland\'s own way (' + a + ' to ' + b + ')');
      }
      if (d[0] === 'scale') {
        const s1 = /^1 inch = (\d+) miles\. .*? is (\d+) inch(?:es)? away\. How many miles\?$/.exec(p), s2 = /^1 inch = (\d+) miles\. The trip is (\d+) inches\. Abba drives (\d+) miles an hour\. How many hours\?$/.exec(p);
        const want = s1 ? s1[1] * s1[2] : s2 ? s2[1] * s2[2] / s2[3] : NaN;
        if (!(want > 0) || want % 1 || String(want) !== d[2]) bad.push(key + ': not the scale\'s miles or hours (whole numbers only)');
      }
      if (d[0] === 'deliver') {
        const deed = DEEDS[d[4]], fit = deed ? T.filter(t => deed.indexOf(t) >= 0) : [];
        if (fit.length !== 1 || fit[0] !== d[2]) bad.push(key + ': exactly one lit target must fit the traveller');
        if (T.some(t => !P[t] && !/^\d{1,4}$|^today$/.test(t))) bad.push(key + ': a target that is not a place or a year');
      }
      if (d[0] === 'year' && /^Land on the year /.test(p) && !/\b(first|earlier|later)\b/.test(p)) {
        const EVN = { 'the British attacked Fort McHenry': 'Fort McHenry is attacked', 'the B&O Railroad began': 'the B&O Railroad begins', 'Rabbi Avraham Rice came to Baltimore': 'Rabbi Avraham Rice arrives',
          'the Lloyd Street Synagogue was built': 'the Lloyd Street Synagogue is built', 'Ner Israel began': 'Ner Israel begins', 'Columbus sailed': 'Columbus sails west',
          'Spain forced the Jews to leave': 'Jews forced out of Spain', 'Maryland was started': 'Maryland is started', 'the 23 Jews reached New Amsterdam': '23 Jews arrive in New Amsterdam',
          'the Touro Synagogue opened': 'the Touro Synagogue opens', 'the Pilgrims landed': 'the Pilgrims land', 'of the harvest feast': 'the harvest feast',
          'of the Stamp Act': 'the Stamp Act', 'of the Boston Tea Party': 'the Boston Tea Party', 'fighting with Britain began': 'fighting begins',
          'of the Declaration of Independence': 'the Declaration of Independence', 'the Declaration was signed': 'the Declaration of Independence',
          'the colonies said they were free': 'the Declaration of Independence', 'the war with Britain ended': 'the war ends',
          'Francis Salvador was killed': 'Francis Salvador is killed', 'the Hebrew Sunday School started': 'the Hebrew Sunday School',
          'of the home for orphans': 'a home for orphans', 'of the Jewish foster home': 'a Jewish foster home', 'of the Louisiana Purchase': 'the Louisiana Purchase',
          'the Civil War began': 'the Civil War begins', 'slavery ended in all of the United States': 'the 13th Amendment ends slavery',
          'the second Beis Hamikdash was destroyed': 'the second Beis Hamikdash is destroyed', 'Rashi was born': 'Rashi is born', 'the Rambam was born': 'the Rambam is born',
          'of the First Crusade': 'the First Crusade', 'the Jews were forced out of England': 'Jews forced out of England', 'the Jews were forced out of France': 'Jews forced out of France',
          'the Jews were forced out of Spain': 'Jews forced out of Spain', 'the Jews were forced out of Portugal': 'Jews forced out of Portugal',
          'Sarah Schenirer opened Bais Yaakov': 'the first Bais Yaakov opens', 'the Baal Shem Tov was born': 'the Baal Shem Tov is born',
          'the great wave of immigrants began': 'the great wave of immigrants begins', 'the great wave of immigrants ended': 'the great wave of immigrants ends',
          'World War I began': 'World War I begins', 'World War I ended': 'World War I ends', 'America joined World War I': 'America joins World War I',
          'Germany invaded Poland': 'Germany invades Poland', 'Pearl Harbor was attacked': 'Pearl Harbor is attacked', 'of D-Day': 'D-Day', 'World War II ended': 'World War II ends',
          'of the Balfour Declaration': 'the Balfour Declaration', 'the State of Israel was declared': 'the State of Israel is declared',
          'the UN voted to divide the land': 'the UN votes to divide the land', 'of the Six-Day War': 'the Six-Day War', 'of the Yom Kippur War': 'the Yom Kippur War',
          'of peace with Egypt': 'peace with Egypt', 'the Soviet Union ended': 'the Soviet Union ends', 'the Berlin Wall fell': 'the Berlin Wall falls',
          'of the rally for Soviet Jews': 'the rally for Soviet Jews' };
        const ph = p.replace(/^Land on the year /, '').replace(/\.$/, ''), name = EVN[ph];
        if (!name) bad.push(key + ': a year item whose event the check does not know'); else if (!yrHas(d[2], name)) bad.push(key + ': not that event\'s year');
      }
      if (d[0] === 'grid') {
        const G = T.map(gline), r = gline(d[2]);
        if (G.some(g => !g)) bad.push(key + ': a target that is not a grid line or crossing');
        else if ((m = /^Land at (\d+)° N, (\d+)° W\.$/.exec(p))) { if (d[2] !== m[1] + 'N' + m[2] + 'W') bad.push(key + ': not that crossing'); }
        else {
          const want = /latitude|east to west|how far north or south/.test(p) ? 'lat' : /longitude|north to south|how far east or west/.test(p) ? 'lon' : /equator|hot all year/.test(p) ? 'lat0' : /Prime Meridian|England/.test(p) ? 'lon0' : '';
          const zero = (m = /(\d+)° (latitude|longitude)/.exec(p)) ? (m[2] === 'latitude' ? 'lat' : 'lon') + m[1] : want.length > 3 ? want : '';
          const hits = zero ? T.filter(t => t === zero) : T.filter(t => gline(t).k === want);
          if (!want && !zero) bad.push(key + ': a grid item the check does not know'); else if (hits.length !== 1 || hits[0] !== d[2]) bad.push(key + ': not exactly one lit line of that kind');
        }
      }
      if (d[0] === 'head' && (m = /^(?:Fly|Follow the \w+(?: \w+)? River) from (.+?) to (.+?)\. Which way(?: does it flow)?\?$/.exec(p)) && !MD[mdId(m[1])]) {
        const a = meId(m[1]), b = meId(m[2]);
        if (!a || !b || !meWay(a, b) || meWay(a, b) !== d[2]) bad.push(key + ': not the chapter 6 map\'s way (' + a + ' to ' + b + ')');
        if (d[3] !== 'N|NE|E|SE|S|SW|W|NW' && d[3] !== 'N|E|S|W') bad.push(key + ': a heading lights the compass');
      }
      if (d[0] === 'place' && (m = /^Land on the (?:country|sea|land) (north|northeast|east|southeast|south|southwest|west|northwest) of (.+?)\.$/.exec(p))) {
        const W8 = { north: 'N', northeast: 'NE', east: 'E', southeast: 'SE', south: 'S', southwest: 'SW', west: 'W', northwest: 'NW' }[m[1]];
        const from = meId(m[2]), hits = T.filter(t => meWay(from, t) === W8);
        if (from && (T.some(t => !ME[t]) || hits.length !== 1 || hits[0] !== d[2])) bad.push(key + ': not exactly one lit place that way on the chapter 6 map');
      }
      if (d[0] === 'compare') {
        const lat = t => { const g = gline(t); return g && g.k === 'lat' ? g.v : LLP[t] ? LLP[t][0] : NaN; };
        const ys = T.map(lat);
        if (ys.some(y => isNaN(y)) || T.length !== 2) bad.push(key + ': compare lights two places with a latitude (GM_LL) or two latitude lines');
        else {
          const sc = /farther north|closer to (it|the North Pole)/.test(p) ? y => y : /farther south/.test(p) ? y => -y : /closer to the equator/.test(p) ? y => -Math.abs(y) : null;
          if (!sc) bad.push(key + ': a compare item the check does not know');
          else if (Math.abs(sc(ys[0]) - sc(ys[1])) < 3 || T[sc(ys[0]) > sc(ys[1]) ? 0 : 1] !== d[2]) bad.push(key + ': not the one that fits (or less than 3° apart)');
          const said = p.match(/(\w+) is about (\d+)° north/g) || [];
          said.forEach(x => { const q = /(\w+) is about (\d+)° north/.exec(x), id = byName(q[1])[0]; if (!id || !LLP[id] || Math.round(LLP[id][0]) !== +q[2]) bad.push(key + ': ' + q[1] + ' is not about ' + q[2] + '° north'); });
        }
      }
      if (/[ӀЀ-ӿ]/.test(p) || /\bbite\b/i.test(p)) bad.push(key + ': stray letters or a word we never use');
    });
    if (Object.keys(words).length > 3 || nw * 6 > l.items.length) bad.push(l.id + ': too many word cards (' + nw + ' of ' + l.items.length + ')');
  });
  ['baltimore', 'jbalt', 'explore', 'jamerica', 'pilgrims', 'revolution', 'gratz', 'nation', 'expel', 'poland', 'ww1', 'ww2', 'israel', 'coldwar', 'chronicle'].forEach(k => { const ys = LI[k].map(c => (/(\d{4}|today)$/.exec(c) || [])[1]).map(y => y === 'today' ? 9999 : +y);
    if ((k !== 'pilgrims' && ys.some(y => !y)) || ys.filter(y => y).some((y, i, a) => i && y < a[i - 1]) || ys.some((y, i) => i && y && y === ys[i - 1])) bad.push('list ' + k + ': its cards must end in their year, oldest first');
    LI[k].forEach(c => { const y = /^(.*), (\d{4})$/.exec(c); if (y && !yrHas(y[2], y[1])) bad.push('list ' + k + ': "' + c + '" is not GM_YEARS ' + y[2]); }); });
  if (bad.length) f(bad.slice(0, 8).join('; '));
  /* 1b. the bank (src/GameMapsBank.js, design section 1): every pack question of a rung the game has a level for, each with a real form */
  {
    const BANK = ev('typeof GM_PACKBANK === "object" ? GM_PACKBANK : null'), PK = packQs(), bb = [];
    const ORD = ev('SS_K12.map(function (r) { return r[0]; })'), opsOf = {};
    L.forEach(l => { opsOf[l.id] = {}; l.items.forEach(d => { opsOf[l.id][d[0]] = 1; }); });
    if (!BANK) bb.push('GM_PACKBANK (src/GameMapsBank.js) is missing');
    else {
      const rungs = [...new Set(L.map(l => l.skill))];
      rungs.forEach(k => {
        const want = PK[k] || [], got = (BANK[k] || []).map(e => e[0]);
        if (!want.length) bb.push(k + ': no pack questions found');
        want.filter(q => got.indexOf(q) < 0).forEach(q => bb.push(k + ': pack question missing from the bank: "' + q.slice(0, 60) + '"'));
        got.filter(q => want.indexOf(q) < 0).forEach(q => bb.push(k + ': bank text not in the pack: "' + q.slice(0, 60) + '"'));
      });
      Object.keys(BANK).forEach(k => {
        if (rungs.indexOf(k) < 0) bb.push(k + ': in the bank but the game has no level for it');
        let lo = 0;
        BANK[k].forEach(e => {
          const fm = e[1], m2 = /^([A-H]\d) (\w+)$/.exec(fm || '');
          if (/^lesson only: \S/.test(fm)) { lo++; return; }
          const lv = m2 && L.find(l => l.id === m2[1]);
          if (!lv || !opsOf[lv.id][m2[2]] || ORD.indexOf(lv.skill) < 0 || ORD.indexOf(lv.skill) > ORD.indexOf(k)) bb.push(k + ': "' + fm + '" is not a level of this rung or an earlier one with that item kind');
          else if (m2[2] === 'word' && !/^SS\.GEO\./.test(k)) bb.push(k + ': a HIST, JHIST or COMM rung gets no word cards ("' + e[0].slice(0, 40) + '")');
        });
        if (/^SS\.GEO\./.test(k) && lo > 2) bb.push(k + ': ' + lo + ' lesson-only questions (a GEO rung that masters may have at most 2)');
      });
    }
    if (bb.length) f('bank: ' + bb.slice(0, 8).join('; '));
  }
  if (ev('gcRight_(GC_GAMES.maps, "A1", ["head", "Fly up.", "N", "N|E|S|W", ""])') !== null || ev('gcRight_(GC_GAMES.maps, "A1", ' + JSON.stringify(L.find(l => l.id === 'A3').items[0]) + ')') !== null) f('an item that is not in its level must be refused');

  /* 2. the ladder: levels in SS_K12 order, none from a skill the ladder does not have; masters only GEO */
  const ORDER = ev('SS_K12.map(function (r) { return r[0]; })'), pos = L.map(l => ORDER.indexOf(l.skill));
  if (pos.some(x => x < 0)) f('every level\'s skill must be a rung of SS_K12 (got ' + L.filter((l, i) => pos[i] < 0).map(l => l.skill).join(', ') + ')');
  if (pos.some((x, i) => i && x < pos[i - 1])) f('the levels must follow the ladder\'s order (SS_K12)');
  const M = ev('GC_GAMES.maps.masters'), ids = L.map(l => l.id);
  if (Object.keys(M).some(k => !/^SS\.GEO\./.test(k)) || Object.values(M).some(v => v.some(x => ids.indexOf(x) < 0))) f('masters may list only GEO rungs (GAME rows) and real levels (got ' + JSON.stringify(M) + ')');
  Object.keys(M).forEach(k => { if (L.filter(l => l.skill === k).some(l => M[k].indexOf(l.id) < 0)) f(k + ': every level on that rung must be in masters'); });

  /* 3. money, mastery and evidence for a made-up Grade 5 boy */
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(t => { bk.tabs['TL ' + t] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + t); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const roster = bk.tabs.MS_Roster.rows, row = roster[0].map(() => '');
  row[0] = 'TESTGM01'; row[1] = 'Made-up Boy M'; row[5] = 'gmsalt'; row[6] = H('gmsalt', '7531'); row[7] = true; row[8] = 'grade 5'; roster.push(row);
  const A = res('msSignInFast', '7531');
  if (!A || !A.token) return { fails: fails.concat('map tower (server): the made-up boy could not sign in'), oks };
  const SID = 'TESTGM01', setDay = d => vm.runInContext('gcDay_ = function () { return ' + JSON.stringify(d) + '; }', rt.ctx);
  const cents = () => ev("moneyRowsFor_('" + SID + "')").filter(r => /^gc:/.test(r.key)).reduce((a, r) => a + r.cents, 0);
  setDay('2026-12-03');
  let NOW = Date.parse('2026-12-03T15:00:00Z'); vm.runInContext('gcNow_ = function () { return globalThis.__gcNow; };', rt.ctx);
  const tick = ms => { NOW += ms; vm.runInContext('globalThis.__gcNow = ' + NOW, rt.ctx); }; tick(0);
  const m0 = res('gcMine', A.token, SID, 'maps');
  if (!m0 || !m0.ok || m0.cur !== 'A1' || m0.levels.length !== L.length || m0.target !== 7000) f('a new Grade 5 boy: cur A1, every level, a 7 second goal (got ' + JSON.stringify(m0 && { cur: m0.cur, t: m0.target, e: m0.error, w: m0.why }) + ')');
  const start = () => { const r = res('gcStart', A.token, SID, 'maps'); tick(600000); return r && r.id; };
  const items = id => L.find(l => l.id === id).items;
  const wrongOf = d => d[3].split('|').filter(t => t !== d[2])[0];
  const round = (id, k, ms, wrongAt) => { const I = items(id), a = []; for (let i = 0; i < k; i++) { const d = I[i % I.length]; a.push({ lv: id, d, g: wrongAt && wrongAt.indexOf(i) >= 0 ? wrongOf(d) : d[2], ms }); } return { id: start(), mode: 'play', lv: id, answers: a }; };
  const r1 = res('gcSave', A.token, SID, 'maps', round('A3', 20, 4000));
  if (!r1 || !r1.ok || r1.cents !== 400) f('20 right landings pay exactly $4.00 (got ' + JSON.stringify(r1 && { c: r1.cents, e: r1.error, w: r1.why }) + ')');
  const before = cents(), r2 = res('gcSave', A.token, SID, 'maps', round('A1', 12, 4000, [3, 8]));
  if (!r2 || r2.cents !== 100 || cents() - before !== 100) f('12 landings with 2 wrong pay exactly $1.00 (got ' + JSON.stringify(r2 && (r2.cents != null ? r2.cents : r2.error || r2.why)) + ')');
  setDay('2026-12-04'); const r3 = res('gcSave', A.token, SID, 'maps', round('A3', 20, 4000));
  if (!r3 || !(r3.mastered || []).includes('A3') || !(r3.masteredSkills || []).includes('SS.GEO.L02.02')) f('two strong days on Read the key master it and SS.GEO.L02.02 (got ' + JSON.stringify(r3 && { m: r3.mastered, s: r3.masteredSkills, e: r3.error }) + ')');
  const r4 = res('gcSave', A.token, SID, 'maps', round('A4', 20, 4000));
  if (r4 && (r4.masteredSkills || []).some(s => /^SS\.HIST\./.test(s))) f('a HIST rung (BOTH) is evidence only: the game never masters it');
  const evRows = bk.tabs.MS_Evidence ? bk.tabs.MS_Evidence.rows.filter(r => r[1] === SID && r[3] === 'game') : [];
  if (evRows.length < 60 || !evRows.some(r => r[2] === 'SS.GEO.L02.02') || !evRows.some(r => r[2] === 'SS.HIST.L02.01')) f('every answer is an evidence row under its level\'s skill (got ' + evRows.length + ')');
  if (!fails.length) oks.push('map tower (server): ' + n + ' items in ' + L.length + ' levels, each with one right target among the lit ones, re-derived from the valley, the lists and the calendar; levels in ladder order; 20 landings pay $4.00; wrong ones pay nothing; two strong days master Read the key (SS.GEO.L02.02); HIST is evidence only');
  return { fails, oks };
}

/* page(pg): the Map Tower page (src/GameMapsUI.html) on the kid page, a made-up Grade 3 boy, at Chromebook and phone size:
   the story and map each have one gold button; a round on Four ways uses the world input (the places and arrows are the targets, with
   off-screen keys, no number pad, no tiles); a miss shows why; the round plays to its end card; Close closes it. The server is faked here
   (the real server is checked by server() above). */
function freshView() {
  const rt = createRuntime({ store: { books: {}, props: {} } });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.maps; G.id = "maps"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GM9", 3, "2026-12-08"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], view = freshView();
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'map tower page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [], saves: [] }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLGAME || !TLGAME.has('maps')) { bad('GameMapsUI.html did not load (the maps game is missing)'); return out; }
      const KEEP = { st: A.st, view: A.view, tok: SRV.token, run: window.google.script.run };
      const V = JSON.parse(JSON.stringify(V0)), orig = KEEP.run;
      V.placed = true; V.cur = 'A1'; V.levels.forEach(l => { l.state = l.id === 'A1' ? 'working' : 'new'; });
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => {
          if (k === 'gcMine') return okf && okf(JSON.parse(JSON.stringify(V)));
          if (k === 'gcStart') return okf && okf({ ok: true, id: 'mtest' + Math.random().toString(36).slice(2, 10) });
          if (k === 'gcSave') { out.saves.push(a[3]); return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: 200 }], cents: 200, qualified: true, newBest: false, best: 5000, mastered: [], cur: 'A1', levels: V.levels, today: V.today, boss: {}, masteredSkills: [] }); }
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      const golds = () => document.querySelectorAll('#tlg .tlk-main').length;
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 5000)) { if (fn()) return true; await sleep(40); } return false; };
      const playing = () => TLGAME.state() && TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play';
      const rightOf = R => String(R.item.a != null ? R.item.a : R.item.d[2]);
      const keyFor = (R, v) => Q('#tlg [data-tlg="wt"][data-wt="' + R.world.findIndex(t => String(t.v) === v) + '"]');
      try {
        window.google.script.run = chain(null, null);
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GM9', name: 'Made-up Boy' }); A.st.grade = 3; A.st.skills = {}; A.st.balance = 5; A.view = 'hub';
        try { localStorage.removeItem('tlg-maps-seen-TEST-GM9'); } catch (e) {}
        if (!TLGAME.open('maps', { from: 'test' })) bad('TLGAME.open must open The Map Tower for a Grade 3 boy');
        if (!(await waitFor(() => Q('#tlg [data-tlg="go"]') || Q('#tlg [data-tlg="play"]')))) bad('the story or the map did not show');
        if (Q('#tlg [data-tlg="go"]')) { if (golds() !== 1) bad('the story has exactly one gold button (got ' + golds() + ')'); Q('#tlg [data-tlg="go"]').click(); }
        if (!(await waitFor(() => Q('#tlg [data-tlg="play"]')))) bad('the map with its Open button must show');
        else if (golds() !== 1) bad('the map has exactly one gold button (got ' + golds() + ')');
        Q('#tlg [data-tlg="play"]') && Q('#tlg [data-tlg="play"]').click();
        if (!(await waitFor(playing))) { bad('the round did not start'); return out; }
        let R = TLGAME.state().round;
        if (R.input !== 'world') bad('a Map Tower round uses the world input (got ' + R.input + ')');
        const keys = document.querySelectorAll('#tlg [data-tlg="wt"]');
        if (!R.world || R.world.length < 2 || R.world.length > 9 || keys.length !== R.world.length) bad('the world gives 2 to 9 targets, each with a key (got ' + (R.world || []).length + ' targets, ' + keys.length + ' keys)');
        if (Q('#tlg [data-tlg="k"]') || Q('#tlg [data-tlg="c"]')) bad('the Map Tower shows no number pad and no tiles');
        if (!Q('#tlg canvas')) bad('the valley (a canvas) is missing');
        if (/=\s*_+/.test((Q('#tlg .tlg-card') || {}).innerText || '')) bad('a direction question shows no "= ___" blank');
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        if (golds() > 1) bad('the play screen has at most one gold button');
        const wrong = R.world.find(t => String(t.v) !== rightOf(R)); keyFor(R, String(wrong.v)).click();
        if (!(await waitFor(() => Q('#tlg .tlg-why'), 1500))) bad('a miss must show the right answer and why');
        await sleep(2400);
        let guard = 0;
        while (TLGAME.state() && TLGAME.state().round && guard++ < 60) {
          if (!(await waitFor(playing, 4000))) break; R = TLGAME.state().round; if (!R) break;
          const k = keyFor(R, rightOf(R)); if (!k) { bad('the right target has no key for ' + JSON.stringify(R.item.d)); break; } k.click(); await sleep(80);
        }
        if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('the round must end with its end card');
        const play = out.saves.find(x => x.mode === 'play'); if (!play || play.answers.length < 21) bad('the round sends its answers to the server (got ' + JSON.stringify(play && play.answers.length) + ')');
        if (golds() !== 1) bad('the end card has exactly one gold button');
        const log = ((window.GMAPS || {}).log || []).map(e => e.k); if (log.indexOf('mount') < 0 || log.indexOf('item') < 0 || log.indexOf('answer') < 0) bad('the world must mount, take each item and hear each answer');
        const c = Q('#tlg [data-tlg="close"]'); if (c) c.click(); await sleep(100); if (Q('#tlg')) bad('Close must close the game');
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 200)); }
      finally { try { TLGAME.close(); } catch (e) {} A.st = KEEP.st; A.view = KEEP.view; SRV.token = KEEP.tok; window.google.script.run = KEEP.run; }
      return out;
    }, view);
    r.bad.forEach(b => fails.push(at + b));
    if (!r.bad.length) oks.push(at + 'story, map, a world round (miss, then right landings), end card, Close');
  }
  return { fails, oks };
}

module.exports = { server, page };
