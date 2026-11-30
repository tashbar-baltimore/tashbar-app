/* RETIRED (HoS 2026-11-30, master prompt 4.3: "cancel the whole flyby page ... from time to time giving me samples, not to bog things down").
   Do not run it in a coordinator pass; the coordinator sends 3 sample lessons instead (PROMPTS.md D3, "SAMPLES FOR THE HoS"). */
/* TASHBAR FLYBY (HoS 2026-11-29): one page the HoS opens about every 6 hours, from any account, to fly by all the new curriculum.
   The coordinator runs this every pass, then republishes the page to the SAME artifact link (ROLES.md, "Flyby").
     node tools/lesson-redesign/flyby.js OUTDIR
   It reads origin/main (live) and every origin/claude/work-* branch (being built), finds every Round 2 lesson (style: set), runs the
   quality gate on each branch, plays each new or changed lesson as a made-up TEST- boy (tools/lesson-redesign/audit.js) and keeps
   5 screens of it, counts what repeats across all Round 2 lessons, lists who is working and what waits for the HoS, and writes
   OUTDIR/index.html + OUTDIR/pics/*.jpg + OUTDIR/files.json (the list to publish). OUTDIR/cache keeps work between runs.
   The quality check used is the coordinator's own tests/lib/obquality.js (run from a fresh origin/main), or GATE=<path>, so every branch is
   judged by the newest rules. The page only reads: it never holds, blocks or labels anything (HoS: "the flyby shouldn't hold back things from going live").
   Needs: git, node with playwright, python3 with Pillow, gh (search only). Made-up boy only; no real student data. */
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const REPO = path.resolve(__dirname, '..', '..'), OUT = path.resolve(process.argv[2] || 'flyby-out');
const CACHE = path.join(OUT, 'cache'), PICS = path.join(OUT, 'pics');
[OUT, CACHE, PICS].forEach(d => fs.mkdirSync(d, { recursive: true }));
const sh = (c, o) => cp.execSync(c, Object.assign({ cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }, o || {})).trim();
const tryj = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const now = Date.now(), H = 3600e3, esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 12);

/* 1. refs */
sh('git fetch -q --prune origin');
const heads = sh("git for-each-ref --format='%(refname:short)|%(objectname)|%(committerdate:unix)|%(subject)' refs/remotes/origin").split('\n')
  .map(l => { const [ref, sha, t, subj] = l.split('|'); return { ref, sha, t: +t * 1000, subj }; });
const main = heads.find(h => h.ref === 'origin/main'), work = heads.filter(h => /^origin\/claude\/work-/.test(h.ref));
const locks = heads.filter(h => /^origin\/claude\/(seat|claim|kit)-/.test(h.ref));

/* 2. lessons + quality gate per ref (cached by commit) */
async function scan(ref) {
  const cf = path.join(CACHE, 'scan-' + ref.sha + '.json'); const c = tryj(cf); if (c) return c;
  const wt = path.join(OUT, 'wt'); try { sh('git worktree remove --force ' + JSON.stringify(wt)); } catch (e) {}
  sh('git worktree add -q --detach ' + JSON.stringify(wt) + ' ' + ref.sha);
  try { fs.symlinkSync(path.join(REPO, 'node_modules'), path.join(wt, 'node_modules')); } catch (e) {}
  const { chromium } = require('playwright'), B = require(path.join(wt, 'tests/lib/build.js')), FAKE = require(path.join(wt, 'tools/audit/fake.js'));
  const K = B.kid(), br = await chromium.launch(), ctx = await br.newContext({ viewport: { width: 1366, height: 768 } });
  await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts }); const pg = await ctx.newPage();
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/');
  await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(12000);
  const lessons = await pg.evaluate(() => Object.keys(window.ONE_BITE || {}).filter(id => { const b = ONE_BITE[id]; return b && b.style != null && window.OB && OB.isNF && OB.isNF(b); }).map(id => {
    const b = ONE_BITE[id], L = JSON.stringify(b.learn);
    return { id, today: b.today || '', band: b.band, style: b.style, hook: b.hook && b.hook.kind, guess: !!(b.hook && Array.isArray(b.hook.o) && b.hook.o.length),
      learn: b.learn.map(c => c ? (c.act ? c.act.type : c.who ? 'who' : c.m ? 'pic:' + c.m.type : 'card') : '?'), play: b.play.map(a => a && a.type),
      chant: /"type":"chant"/.test(L), move: /"type":"move"/.test(L), raw: JSON.stringify([b.hook, b.learn, b.play]) }; }));
  let gate = {}; try { const q = await require(process.env.GATE || path.join(REPO, 'tests/lib/obquality.js'))(pg);
    q.fails.forEach(f => { const m = /QUALITY GATE: (\S+) (?:breaks the quality rules|got worse: now also breaks):? (.*?)( \(|$)/.exec(f); if (m) gate[m[1]] = m[2]; }); } catch (e) {}
  await br.close(); sh('git worktree remove --force ' + JSON.stringify(wt));
  lessons.forEach(l => { l.h = hash(l.raw); delete l.raw; l.gate = gate[l.id] || ''; });
  const res = { lessons }; fs.writeFileSync(cf, JSON.stringify(res)); return res;
}

/* 3. screens: play new lessons on their ref, keep 5 pictures (cached by lesson content) */
function shoot(ref, ids) {
  ids = ids.filter(l => !fs.existsSync(path.join(PICS, l.h + '-1.jpg'))); if (!ids.length) return;
  const wt = path.join(OUT, 'wt'), raw = path.join(OUT, 'raw'); try { sh('git worktree remove --force ' + JSON.stringify(wt)); } catch (e) {}
  sh('git worktree add -q --detach ' + JSON.stringify(wt) + ' ' + ref.sha); try { fs.symlinkSync(path.join(REPO, 'node_modules'), path.join(wt, 'node_modules')); } catch (e) {}
  fs.rmSync(raw, { recursive: true, force: true });
  try { cp.execSync('node tools/lesson-redesign/audit.js ' + JSON.stringify(raw) + ' ' + ids.map(l => l.id).join(','), { cwd: wt, stdio: 'ignore', timeout: 1800e3 }); } catch (e) {}
  const py = 'import sys,glob,os\nfrom PIL import Image\nraw,pics,id,h=sys.argv[1:5]\nfs=sorted(glob.glob(os.path.join(raw,id+"-*.png")))\n' +
    'pick=lambda st:[f for f in fs if f.endswith("-"+st+".png")]\nyour=pick("your")\nsel=(pick("hook")[:1]+pick("learn")[1:2]+your[:1]+your[-1:]+pick("q")[:1])\nsel=[f for i,f in enumerate(sel) if f not in sel[:i]][:5] or fs[:5]\n' +
    'for i,f in enumerate(sel):\n im=Image.open(f).convert("RGB"); im=im.resize((900,int(im.height*900/im.width))); im.save(os.path.join(pics,h+"-"+str(i+1)+".jpg"),quality=74)\n';
  ids.forEach(l => { try { cp.execFileSync('python3', ['-c', py, raw, PICS, l.id, l.h], { stdio: 'ignore' }); } catch (e) {} });
  sh('git worktree remove --force ' + JSON.stringify(wt));
}

/* 4. pull requests, "HoS:" lines (GitHub search only) */
function prs() { try { return JSON.parse(sh("gh api -X GET search/issues -f q='repo:tashbar-baltimore/tashbar-app is:pr is:open' -f per_page=100")).items || []; } catch (e) { return []; } }

(async () => {
  const seen = tryj(path.join(CACHE, 'seen.json'), {});
  const live = (await scan(main)).lessons; live.forEach(l => { l.where = 'live'; l.ref = main; });
  const liveH = new Map(live.map(l => [l.id, l.h])), building = [];
  for (const w of work.filter(w => now - w.t < 72 * H)) { const s = await scan(w);
    s.lessons.filter(l => liveH.get(l.id) !== l.h).forEach(l => { l.where = 'branch'; l.ref = w; l.branch = w.ref.replace('origin/', ''); building.push(l); }); }
  const byId = new Map(); live.concat(building).forEach(l => { const o = byId.get(l.id); if (!o || (l.where === 'branch' && (!o.ref || l.ref.t > o.ref.t))) byId.set(l.id, l); });
  const all = [...byId.values()];
  all.forEach(l => { seen[l.id + '@' + l.h] = seen[l.id + '@' + l.h] || now; l.first = seen[l.id + '@' + l.h]; });
  fs.writeFileSync(path.join(CACHE, 'seen.json'), JSON.stringify(seen));
  const byRef = new Map(); all.forEach(l => { const k = l.ref.sha; if (!byRef.has(k)) byRef.set(k, { ref: l.ref, ids: [] }); byRef.get(k).ids.push(l); });
  for (const { ref, ids } of byRef.values()) shoot(ref, ids);

  const P = prs(), prCache = {};
  const prFor = b => { if (!(b in prCache)) { try { prCache[b] = (JSON.parse(sh("gh api -X GET search/issues -f q='repo:tashbar-baltimore/tashbar-app is:pr is:open head:" + b + "'")).items || [])[0] || null; } catch (e) { prCache[b] = null; } } return prCache[b]; };
  all.forEach(l => { if (l.where === 'branch') { const p = prFor(l.branch); l.pr = p ? p.number : null; l.hold = p ? p.labels.some(x => x.name === 'hold') : false; l.back = p ? p.labels.some(x => x.name === 'sent-back') : false; } });
  const status = l => l.where === 'live' ? ['live', 'Live'] : l.back ? ['build', 'Sent back: being fixed'] : l.hold ? ['wait', 'Waiting for you'] : l.pr ? ['soon', 'Going live after its test'] : ['build', 'Being built'];
  const asks = P.flatMap(p => (p.body || '').split('\n').filter(x => /^\s*\**HOS QUESTION:/.test(x)).map(x => ({ n: p.number, t: x.replace(/\*/g, '').trim(), title: p.title })))
    .concat(P.filter(p => p.labels.some(x => x.name === 'hold') && !p.labels.some(x => x.name === 'sent-back')).map(p => ({ n: p.number, t: 'On hold: ' + p.title, title: p.title })));

  /* repeats */
  const cnt = (f) => { const c = {}; all.forEach(l => f(l).forEach(k => { c[k] = (c[k] || 0) + 1; })); return Object.entries(c).sort((a, b) => b[1] - a[1]); };
  const screens = all.reduce((n, l) => n + l.learn.length + l.play.length, 0) || 1;
  const kinds = cnt(l => l.learn.concat(l.play).filter(k => k && !/^(card|pic:)/.test(k)));
  const per = (f) => cnt(l => [f(l)]);
  const rep = [['Activity kinds (share of all screens)', kinds.slice(0, 8).map(([k, n]) => [k, n, n / screens])],
    ['Hook kinds (share of lessons)', per(l => l.hook).slice(0, 6).map(([k, n]) => [k, n, n / all.length])],
    ['Styles', per(l => l.style).slice(0, 9).map(([k, n]) => [k, n, n / all.length])],
    ['First Try it', per(l => l.play[0]).slice(0, 6).map(([k, n]) => [k, n, n / all.length])],
    ['Song or move', per(l => l.chant ? 'chant' : l.move ? 'move' : 'neither').map(([k, n]) => [k, n, n / all.length])],
    ['Hook with guess buttons', per(l => l.guess ? 'yes' : 'no').map(([k, n]) => [k, n, n / all.length])]];

  /* who is working */
  const people = locks.map(h => { const nm = h.ref.replace('origin/claude/', ''), sess = (/(session_\w+)/.exec(h.subj) || [])[1] || '';
    const wb = work.filter(w => w.ref.includes(nm.replace(/^(seat|claim)-/, ''))).sort((a, b) => b.t - a.t)[0], t = Math.max(h.t, wb ? wb.t : 0);
    return { nm, sess, t, stale: now - t > 3 * H }; }).filter(p => !/^kit-/.test(p.nm)).sort((a, b) => a.nm.localeCompare(b.nm));
  const kit = (() => { try { return sh('git show origin/main:docs/lesson-redesign/KIT-WISHLIST.md').split('\n').filter(l => /^\| \d+b? \|/.test(l)).map(l => { const c = l.split('|').map(x => x.trim()); return { k: c[2], what: c[3], st: c[6] }; }); } catch (e) { return []; } })();

  /* page */
  const fresh = l => now - l.first < 7 * H, units = {};
  all.forEach(l => { const u = l.id.replace(/\.\d+$/, ''); (units[u] = units[u] || []).push(l); });
  const G = { K1: 'K–1', B23: 'Grades 2–3', E45: 'Grades 4–5', M68: 'Grades 6–8' };
  const card = l => { const [sc, st] = status(l), pics = [1, 2, 3, 4, 5].filter(i => fs.existsSync(path.join(PICS, l.h + '-' + i + '.jpg')));
    return `<article class="les${fresh(l) ? ' new' : ''}"><div class="lh"><div><h3>${esc(l.today || l.id)}</h3><p class="meta">${esc(l.id)} · ${esc(G[l.band] || l.band)} · style ${esc(l.style)} · hook ${esc(l.hook)}${l.chant ? ' · chant' : l.move ? ' · move' : ''}</p></div><span class="chip c-${sc}">${st}${l.pr ? ` · <a href="https://github.com/tashbar-baltimore/tashbar-app/pull/${l.pr}">#${l.pr}</a>` : ''}</span></div>
      <p class="acts"><b>He does:</b> ${esc(l.learn.concat(l.play).filter(k => k && k !== 'card').join(' → '))}</p>
      ${l.gate ? `<p class="gate">Blocked by the quality check: ${esc(l.gate)}</p>` : ''}
      <div class="shots">${pics.map(i => `<a href="pics/${l.h}-${i}.jpg"><img loading="lazy" src="pics/${l.h}-${i}.jpg" alt="${esc(l.id)} screen ${i}"></a>`).join('') || '<p class="meta">Pictures come on the next pass.</p>'}</div></article>`; };
  const nLive = all.filter(l => l.where === 'live').length, nWait = all.filter(l => status(l)[0] === 'wait').length, nBuild = all.length - nLive - nWait;
  const stamp = new Date(now).toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
  const html = fs.readFileSync(path.join(__dirname, 'flyby-template.html'), 'utf8')
    .replace('{{STAMP}}', () => stamp).replace('{{LIVE}}', () => nLive).replace('{{WAIT}}', () => nWait).replace('{{BUILD}}', () => nBuild).replace('{{UNITS}}', () => Object.keys(units).length)
    .replace('{{PEOPLE}}', () => people.filter(p => !p.stale).length)
    .replace('{{ASKS}}', () => asks.length ? asks.map(a => `<li><a href="https://github.com/tashbar-baltimore/tashbar-app/pull/${a.n}">#${a.n}</a> ${esc(a.t)}</li>`).join('') : '<li>Nothing is waiting for you.</li>')
    .replace('{{NEW}}', () => all.filter(fresh).sort((a, b) => b.first - a.first).map(card).join('') || '<p class="meta">No new lessons since the last pass.</p>')
    .replace('{{REPEATS}}', () => rep.map(([t, rows]) => `<div class="rep"><h4>${esc(t)}</h4>${rows.map(([k, n, s]) => `<div class="bar${s > 0.15 && /Activity|Hook kinds|First/.test(t) ? ' hot' : ''}"><span>${esc(k)}</span><i style="width:${Math.round(s * 100)}%"></i><b>${n} · ${Math.round(s * 100)}%</b></div>`).join('')}</div>`).join(''))
    .replace('{{UNITLIST}}', () => Object.keys(units).sort().map(u => `<details class="unit"><summary><b>${esc(u)}</b> · ${units[u].length} lesson${units[u].length > 1 ? 's' : ''} · ${[...new Set(units[u].map(l => status(l)[1]))].join(', ')}</summary>${units[u].sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true })).map(card).join('')}</details>`).join('') || '<p class="meta">No Round 2 lessons yet.</p>')
    .replace('{{PEOPLELIST}}', () => people.map(p => `<tr><td>${esc(p.nm)}</td><td>${p.stale ? '<b class="stale">quiet ' + Math.round((now - p.t) / H) + ' h</b>' : 'working (' + Math.round((now - p.t) / 6e4) + ' min ago)'}</td></tr>`).join(''))
    .replace('{{KITS}}', () => kit.map(k => `<li class="${/DONE/.test(k.st) ? 'done' : ''}"><b>${esc(k.k)}</b> ${esc(k.what.split('(')[0].slice(0, 90))} <span>${/DONE/.test(k.st) ? 'ready' : 'coming'}</span></li>`).join(''));
  fs.writeFileSync(path.join(OUT, 'index.html'), html);
  const keep = new Set(all.map(l => l.h)), files = {}; fs.readdirSync(PICS).filter(f => keep.has(f.split('-')[0])).forEach(f => { files['pics/' + f] = 'pics/' + f; });
  fs.writeFileSync(path.join(OUT, 'files.json'), JSON.stringify(files));
  console.log('flyby: ' + all.length + ' Round 2 lessons (' + nLive + ' live, ' + nWait + ' waiting, ' + nBuild + ' building), ' + Object.keys(files).length + ' pictures -> ' + OUT);
})().catch(e => { console.log('flyby failed: ' + (e && e.stack || e)); process.exit(1); });
