// Royal Journey, lane B: the learning bench played as made-up readers at 1366x768 (mouse + keys R/N) and 390x844 (touch).
// Nothing is forced: a covered or moving button fails. Local static server; every request off this machine is blocked and counted.
// Synthetic mic only (the bench's pretend device); nothing is captured. Run: node kriah-site/public/royal/learning/tests/bench-play.js [shots]
const {chromium} = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const pub = path.join(__dirname, '..', '..', '..'), pics = path.join(pub, '..', '..', 'art', 'pics'), shots = process.argv[2];
const types = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u.startsWith('/art/') ? path.join(pics, path.basename(u)) : path.join(pub, u === '/' ? 'index.html' : u);
  if(!(f.startsWith(pub) || f.startsWith(pics)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); }
  r.writeHead(200, {'content-type': types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let fails = 0, first = null; const ok = (c, m, ev) => { if(!c){ fails++; if(!first) first = m; console.log('FAIL', m, ev !== undefined ? ':: ' + String(typeof ev === 'string' ? ev : JSON.stringify(ev)).slice(0, 260) : ''); } else console.log('ok  ', m, ev !== undefined && typeof ev === 'string' ? ':: ' + ev : ''); };

const look = p => p.evaluate(() => { const vis = e => { if(!e) return false; const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const top = e => { const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if(x < 0 || y < 0 || x > innerWidth || y > innerHeight) return 'off-screen'; const t = document.elementFromPoint(x, y); return t && (t === e || e.contains(t)) ? 'ok' : (t ? t.className || t.tagName : 'none'); };
  const box = e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)].join(','); };
  const okb = document.querySelector('.rjs-ok'), nob = document.querySelector('.rjs-no'), hebs = [...document.querySelectorAll('#card .heb, #card .choices button')].filter(vis);
  const golds = [...document.querySelectorAll('.gold')].filter(vis), cut = [...document.querySelectorAll('#card *')].filter(vis).filter(e => { const r = e.getBoundingClientRect(); return r.bottom > innerHeight - 96 + 1 && r.top < innerHeight - 96; });
  const st = window.__rj.st, s = st && !st.done ? st.steps[st.at] : null;
  return {strip: box(okb) + '|' + box(nob), stripTop: top(okb) + '/' + top(nob), live: !okb.disabled, heb: hebs.map(top), hebText: hebs.map(e => e.textContent.trim()).join(' '), gold: golds.length,
    kind: s ? s.kind + (s.mode ? ':' + s.mode : '') + (s.aid ? '+aid' : '') : st ? 'done' : 'place', item: s && s.item ? s.item.itemId : '', at: st ? st.at : -1, card: document.querySelector('#card').innerText.slice(0, 80).replace(/\s+/g, ' '),
    cut: cut.length, scrollH: document.documentElement.scrollHeight - innerHeight}; });

async function tapOrClick(p, sel, how){ const b = await p.$(sel); if(!b) throw new Error('missing ' + sel); const r = await b.boundingBox(); const x = r.x + r.width / 2, y = r.y + r.height / 2;
  if(how === 'touch') await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); }
async function strip(p, how, right){ if(how === 'kbd') await p.keyboard.press(right ? 'r' : 'n'); else await tapOrClick(p, right ? '.rjs-ok' : '.rjs-no', how); }

/* play the bench until the chapter is done (or max steps); a deliberate Not yet on the first unaided fresh read */
async function play(p, tag, how, o){ o = o || {}; const seen = new Set(), strips = new Set(); let missed = !!o.noMiss, steps = 0, stopAt = o.stopAt;
  for(; steps < 80; steps++){ await p.waitForTimeout(120); const L = await look(p);
    if(stopAt != null && L.at === stopAt) return L;
    if(L.kind === 'done'){ return L; }
    const scoredScreen = L.live; if(!seen.has(L.kind + L.item + L.at)){ seen.add(L.kind + L.item + L.at);
      ok(L.stripTop === 'ok/ok', `${tag} ${L.kind}: Right and Not yet on top, in reach`, L.stripTop);
      ok(L.heb.every(h => h === 'ok'), `${tag} ${L.kind}: the Hebrew is not covered`, L.heb.join(',') + ' ' + L.hebText);
      ok(L.gold <= 1, `${tag} ${L.kind}: at most one gold action`, String(L.gold));
      ok(L.cut === 0, `${tag} ${L.kind}: nothing on the card hides behind the strip`, String(L.cut));
      if(shots && steps < 30) await p.screenshot({path: path.join(shots, `${tag.replace(/\s+/g, '-')}-${String(steps).padStart(2, '0')}-${L.kind.replace(/[:+]/g, '_')}.png`)}); }
    strips.add(L.strip);
    if(scoredScreen){ const miss = !missed && /^fresh:read$/.test(L.kind) && !o.placing; if(miss) missed = true; await strip(p, how, !miss); continue; }
    if(L.kind === 'place'){ await p.waitForTimeout(150); continue; }
    if(/recognize/.test(L.kind)){ const ans = await p.evaluate(() => window.__rj.st.steps[window.__rj.st.at].item.answer);
      const sel = `.choices [data-o="${ans}"]`; if(how === 'kbd'){ await p.focus(sel); await p.keyboard.press('Enter'); } else await tapOrClick(p, sel, how); continue; }
    if(await p.$('.gold')){ if(how === 'kbd'){ await p.focus('.gold'); await p.keyboard.press('Enter'); } else await tapOrClick(p, '.gold', how); continue; }
    await p.waitForTimeout(200); }
  ok(strips.size === 1, `${tag}: the strip never moved (${[...strips].join(' vs ')})`); return await look(p); }

(async () => {
  await new Promise(r => srv.listen(0, r)); const base = 'http://localhost:' + srv.address().port + '/royal/learning/bench.html';
  const b = await chromium.launch(); const out = [];
  for(const vp of [{w: 1366, h: 768, how: 'kbd'}, {w: 390, h: 844, how: 'touch'}]){
    const ctx = await b.newContext({viewport: {width: vp.w, height: vp.h}, hasTouch: vp.how === 'touch', isMobile: vp.how === 'touch'});
    let offsite = 0; await ctx.route('**/*', r => { const u = r.request().url(); if(u.startsWith('http://localhost:')) return r.continue(); offsite++; return r.abort(); });
    const errs = []; const page = async () => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); return p; };

    /* 1. the new 4-year-old: placement (two Not yets), chapter 1 with one deliberate miss, the checkpoint; time and taps to his first right read */
    let p = await page(); const t0 = Date.now(); await p.goto(base + '?reader=novice4&fresh=1&mic=ready'); await p.waitForSelector('#card h2');
    for(let i = 0; i < 6 && (await look(p)).kind === 'place'; i++){ await p.waitForTimeout(150); const L = await look(p); if(L.live){ if(i === 0){ const LL = L; ok(LL.stripTop === 'ok/ok', `${vp.w} placement: Right and Not yet in reach`); } await strip(p, vp.how, false); } }
    const want = require(path.join(__dirname, '..', 'chapter.js')).start(0, {reader: 'synth-x'}).steps.map(x => x.kind + (x.mode || '')).join(),
      got = await p.evaluate(() => window.__rj.st.steps.map(x => x.kind + (x.mode || '')).join());
    ok(got === want, `${vp.w}: the browser's chapter 1 has exactly the steps the engine gives (${want.split(',').length})`, got);
    const L1 = await look(p); ok(L1.kind === 'model' && /Alef|Beis/.test(L1.card), `${vp.w} novice: after placement he starts at chapter 1 (Alef and Beis)`, L1.card);
    const end = await play(p, `${vp.w} novice`, vp.how); const T = await p.evaluate(() => window.__rj.T);
    ok(end.kind === 'done', `${vp.w} novice: chapter 1 played to the end`, end.kind);
    ok(T.firstRight != null && T.firstRight < 90000, `${vp.w} novice: first unaided right read after ${(T.firstRight / 1000).toFixed(1)} s (robot speed; target 60-90 s for a child after setup)`);
    const log = await p.evaluate(() => window.__rj.st.log); ok(log.some(x => x.k === 'fresh' && x.result === 'notyet') && log.findIndex(x => x.k === 'fresh' && x.result === 'notyet') < log.length - 1, `${vp.w} novice: the deliberate miss was followed by repair and more reading`);
    const reads = log.filter(x => x.mode === 'read'), recs = log.filter(x => x.mode === 'recognize');
    out.push(`${vp.w} novice: ${T.taps} taps/keys in all; reads aloud ${reads.filter(x => x.result === 'right' && !x.aid).length} right alone, ${reads.filter(x => x.aid).length} with help, ${reads.filter(x => x.result === 'notyet').length} Not yet; recognition ${recs.filter(x => x.result === 'right').length} of ${recs.length}; first right read ${(T.firstRight / 1000).toFixed(1)} s`);
    /* the skill map: spoken and pointing apart */
    await tapOrClick(p, '#adult', vp.how); await p.waitForSelector('.rjmap'); const map = await p.textContent('.rjmap');
    ok(/Read aloud to a grown-up: \d+ right of \d+/.test(map) && /Pointing and games \(not reading\): \d+ of \d+/.test(map) && /Nothing is scored by the microphone/.test(map), `${vp.w} skill map: reading aloud and pointing counted apart; says the mic scores nothing`);
    ok(/Alef/.test(map) && /of 3 different (items|reads)/.test(map), `${vp.w} skill map: Alef shows "n of 3 different items" (honest: not mastery yet)`, map.slice(0, 200));
    if(shots) await p.screenshot({path: path.join(shots, `${vp.w}-skillmap.png`)});
    const mapBox = await p.$eval('.map', e => { const r = e.getBoundingClientRect(); return r.bottom; }); ok(mapBox <= vp.h - 96 + 1, `${vp.w} skill map leaves the strip in place`);
    await p.close();

    /* 2. resume: close in the middle of chapter 1, reopen: the same step */
    p = await page(); await p.goto(base + '?reader=novice4&fresh=1&mic=ready'); await p.waitForSelector('#card h2');
    for(let i = 0; i < 6 && (await look(p)).kind === 'place'; i++){ await p.waitForTimeout(150); if((await look(p)).live) await strip(p, vp.how, false); }
    const mid = await play(p, `${vp.w} resume`, vp.how, {stopAt: 5}); await p.close();
    p = await page(); await p.goto(base + '?reader=novice4&mic=ready'); await p.waitForSelector('#card h2'); await p.waitForTimeout(300); const back = await look(p);
    ok(back.at === mid.at && back.kind === mid.kind && back.item === mid.item, `${vp.w} resume: reopened on the exact step`, `left ${mid.at} ${mid.kind} ${mid.item}; back ${back.at} ${back.kind} ${back.item}`);
    await p.close();

    /* 3. the returning reader (saved yesterday): opens where he stopped, not at the start */
    p = await page(); await p.goto(base + '?reader=returning&fresh=1&mic=ready'); await p.waitForSelector('#card h2'); await p.waitForTimeout(300); const ret = await look(p);
    ok(ret.at === 4 && ret.kind !== 'place', `${vp.w} returning: continues at his step (step ${ret.at}, ${ret.kind}), no placement again`);
    await p.close();

    /* 4. the 12-year-old who mixes Beis and Kaf: a short placement to the side-by-side lesson */
    p = await page(); await p.goto(base + '?reader=remedial12&fresh=1&mic=ready'); await p.waitForSelector('#card h2'); let n = 0;
    for(; n < 20 && (await look(p)).kind === 'place'; n++){ await p.waitForTimeout(150); const L = await look(p); if(!L.live) continue;
      const it = await p.evaluate(() => document.querySelector('#card .heb').textContent.trim()); await strip(p, vp.how, !/כּ/.test(it)); }
    const rem = await look(p); const title = await p.textContent('#today');
    ok(/Beis and Kaf/.test(title), `${vp.w} remedial: placed at "${title}" after ${n} reads`); await p.close();

    /* 5. mic blocked at the start: plain recovery, then "keep going with no recording" -> adult-scored teaching goes on */
    p = await page(); await p.goto(base + '?reader=novice4&fresh=1&mic=denied'); await p.waitForSelector('#card h2'); let c = await p.textContent('#card');
    ok(/blocked/.test(c) && /Try again/.test(c), `${vp.w} mic denied: a plain recovery card before reading`, c.slice(0, 90));
    await tapOrClick(p, '#again', vp.how); await p.waitForTimeout(200); ok(/blocked/.test(await p.textContent('#card')), `${vp.w} mic denied: Try again while still blocked stays on the card (no crash)`);
    await tapOrClick(p, '#norec', vp.how); await p.waitForTimeout(300); const L5 = await look(p); ok(L5.kind === 'place' && L5.live, `${vp.w} mic denied: keep going with no recording -> placement with the grown-up's Right / Not yet`);
    await p.close();

    /* 6. unplugged mid-lesson (synthetic): pause at that step; Try again unplugged stays; plugged in -> the SAME step */
    p = await page(); await p.goto(base + '?reader=returning&fresh=1&mic=ready&unplugAt=5'); await p.waitForSelector('#card h2'); await p.waitForTimeout(200);
    await play(p, `${vp.w} unplug`, vp.how, {stopAt: 5, noMiss: true}); await p.waitForTimeout(200); c = await p.textContent('#card'); const atU = (await look(p)).at;
    ok(/went off/.test(c), `${vp.w} unplugged mid-lesson: he is told plainly`, c.slice(0, 80)); const ev0 = await p.evaluate(() => window.__rj.R.log.length);
    await strip(p, vp.how, true); await p.waitForTimeout(150);
    await tapOrClick(p, '#again', vp.how); await p.waitForTimeout(200); ok(/went off/.test(await p.textContent('#card')), `${vp.w} unplugged: Try again with no mic keeps the card`);
    await p.evaluate(() => window.__rjMic.plug()); await tapOrClick(p, '#again', vp.how); await p.waitForTimeout(250); const LU = await look(p);
    ok(LU.at === atU && !/went off/.test(LU.card), `${vp.w} unplugged: plugged in, Try again returns to the same step (${LU.at} ${LU.kind})`);
    const evs = await p.evaluate(() => window.__rj.R.log.length); ok(evs === ev0, `${vp.w} unplugged: a Right pressed while paused writes nothing (${ev0} -> ${evs})`);
    await p.close();

    ok(offsite === 0, `${vp.w}: no request left this machine (${offsite} blocked)`);
    ok(errs.length === 0, `${vp.w}: no page errors`, errs.slice(0, 2).join(' | '));
    await ctx.close(); }
  await b.close(); srv.close(); out.forEach(l => console.log('COUNT', l)); console.log(first ? 'FIRST FAIL: ' + first : 'ALL PASS'); process.exitCode = fails ? 1 : 0;
})();
