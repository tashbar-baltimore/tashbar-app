/* v2/tests/focus-run.js: THE DOWNHILL RUN on the 3D race loop (games/focus-cart/index.html + run.js + forms.js), seat G-CART 2026-12-23.
   No browser: the four gate kinds (fact, story, missing number, which fact) over every fact of every level, 12 deals each: exactly one
   right gate by the bank's judge (CARTFORMS.check agrees), no two gates the same, story sentences of 8 words or fewer, and nothing to
   guess by: the right gate's lane and its place among the gates (smallest, middle, biggest) are each between 20% and 47% (answers of
   0 or 1 left out: nothing is smaller). The kinds open in order (first race: facts and a story; later all four).
   Browser (1366x768 and 390x844): Start, the countdown, real arrow keys move the craft, a tap on an answer at the bottom steers it
   there by itself, the first card and its 3 answers are on screen and do not overlap the top bar, a right gate pays the jar and
   boosts, a wrong gate skids, shows the right answer and the way, and the fact comes back 3 gates later; adaptive quality is on;
   Calm runs too; no page errors. Run alone: node v2/tests/focus-run.js */
const path = require('path'), fs = require('fs'), vm = require('vm'), os = require('os');
const R = path.join(__dirname, '..', '..'), APP = path.join(R, 'v2', 'app');
function load() {
  const w = { Math, console, location: { search: '' }, addEventListener() {}, document: { addEventListener() {} }, localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} } }; w.window = w; vm.createContext(w);
  for (const f of ['games/sky-bridges/bank.js', 'stage/focus.js', 'games/focus-cart/bank.js', 'games/focus-cart/forms.js']) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), w);
  return w;
}
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, w = load(), B = w.CARTBANK, FM = w.CARTFORMS;
  /* 1. the gate kinds */
  const bad = [], st = {};
  for (const l of B.levels) for (const kind of ['fact', 'story', 'miss', 'make'].concat(FM.LEVELS[l.id] ? [FM.LEVELS[l.id].kind] : [])) for (let i = 0; i < l.count; i++) for (let s = 0; s < 12; s++) {
    const q = FM.ask(l.id, i, kind, 2, 2), k = q.kind, it = B.item(l.id, i);
    const r = q.items.filter((x) => x.right), rc = q.items.filter((x) => FM.check(l.id, i, q, x.v));
    if (r.length !== 1 || rc.length !== 1 || r[0] !== rc[0]) bad.push(`${l.id} ${k} "${q.card}": ${r.length} right, judge ${rc.length}`);
    if (new Set(q.items.map((x) => x.v)).size !== q.items.length) bad.push(`${l.id} ${k} "${q.card}": two gates the same`);
    if (q.items.length !== 3) bad.push(`${l.id} ${k} "${q.card}": ${q.items.length} gates`);
    if (k === 'story' && (q.card + ' ' + q.q).split(/[.?]/).some((t) => t.trim().split(/\s+/).length > 8)) bad.push('story too long: ' + q.card);
    if (it.a * it.b < 2) continue;
    st[k] = st[k] || { n: 0, lane: [0, 0, 0], rank: [0, 0, 0] }; st[k].n++;
    const p = q.items.findIndex((x) => x.right), val = (x) => { const m = /(\d+) × (\d+)/.exec(x.v); return m ? m[1] * m[2] : +x.v; };
    st[k].lane[p]++; st[k].rank[q.items.map(val).sort((a, b) => a - b).indexOf(val(q.items[p]))]++;
  }
  for (const k in st) { const s = st[k]; ['lane', 'rank'].forEach((t) => s[t].forEach((c, j) => { const f = c / s.n; if (f < 0.2 || f > 0.47) bad.push(`${k}: the right gate is ${t} ${j} in ${Math.round(f * 100)}% of ${s.n} deals`); })); }
  const k0 = FM.kinds(0, 0), k9 = FM.kinds(3, 3);
  if (k0.miss || k0.make || !k9.miss || !k9.make) bad.push('the kinds do not open in order (first race: ' + Object.keys(k0) + '; later: ' + Object.keys(k9) + ')');
  for (const l of B.levels) { const L = FM.LEVELS[l.id]; if (!L) { bad.push(l.id + ': no level gate (YEAR-LONG LEVELS)'); continue; } if (!(st[L.kind] && st[L.kind].n)) bad.push(l.id + ': its level gate ' + L.kind + ' never asked'); if (!FM.kinds(0, 0, l.id)[L.kind]) bad.push(l.id + ': its level gate is not in the first race'); }
  if (bad.length) out.fails.push('Downhill Run gates: ' + bad.slice(0, 6).join(' | ')); else out.oks.push('Downhill Run gates: 4 kinds plus each level\'s own gate over every fact, one right gate each (the judge agrees), no lane or size tell (20-47% each), short stories, kinds open in order');
  if (!browser) return out;
  /* 2. the page, as a boy */
  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-'));
  require('child_process').execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: site }), stdio: 'ignore' });
  const http = require('http'), srv = http.createServer((q, s) => { let f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
    fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' }[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); });
  await new Promise((ok) => srv.listen(0, ok)); const base = 'http://127.0.0.1:' + srv.address().port;
  try {
    for (const [W, H, calm] of [[1366, 768, ''], [390, 844, '&calm=1']]) {
      const ctx = await browser.newContext({ viewport: { width: W, height: H } }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', (e) => errs.push(e.message)); const tag = `${W}x${H}${calm ? ' calm' : ''}`;
      try {
        await pg.goto(base + '/games/focus-cart/index.html?lv=T3&skip=1&fresh=1&nomoney=0' + calm);
        await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go');
        await pg.waitForFunction(() => window.__run.R && window.__run.G.started, null, { timeout: 30000 });
        /* keys: holding the arrow moves the craft sideways */
        const off0 = await pg.evaluate(() => window.__run.R.P.off);
        await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(700); await pg.keyboard.up('ArrowRight');
        const off1 = await pg.evaluate(() => window.__run.R.P.off);
        if (!(off1 > off0 + 0.8)) out.fails.push(`Downhill Run ${tag}: the right arrow did not steer (${off0.toFixed(2)} -> ${off1.toFixed(2)})`);
        await pg.keyboard.down('ArrowUp');   /* full speed: the test reaches the gates sooner */
        /* the first card and its answers */
        await pg.waitForFunction(() => !document.getElementById('card').classList.contains('hide'), null, { timeout: 30000 });
        const box = await pg.evaluate(() => { const r = (s) => { const b = document.querySelector(s).getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; };
          return { card: r('#card'), top: r('#top .st-hud'), lanes: [...document.querySelectorAll('#lanes span')].filter((e) => e.style.display !== 'none').map((e) => [e.textContent, ...(() => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; })()]), text: document.getElementById('card').textContent }; });
        const over = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
        if (box.lanes.length !== 3 || box.lanes.some((l) => !l[0] || l[3] > W || l[1] < 0 || l[4] > H)) out.fails.push(`Downhill Run ${tag}: 3 answers on screen (${JSON.stringify(box.lanes)})`);
        if (over(box.card, box.top) || box.card[0] < 0 || box.card[2] > W) out.fails.push(`Downhill Run ${tag}: the card overlaps the top bar or leaves the screen (${box.card.map(Math.round)})`);
        if (!/\?/.test(box.text)) out.fails.push(`Downhill Run ${tag}: the card asks nothing ("${box.text}")`);
        /* gate 1 right by a TAP on its answer (the craft steers itself), gate 2 wrong by the keys */
        const g1 = await pg.evaluate(() => { const g = window.__run.R.G.list.find((x) => x.q && !x.done); return { i: g.i, rk: g.q.items.findIndex((x) => x.right) }; });
        /* run 6 flake (FIX-G-CART-6): the stale tap is made in the page on the first frame the green answer shows, so a slow machine cannot let the next card open first */
        await pg.evaluate((n) => { window.__stale = null; const G = window.__run.G; const f = () => { if (G.log.length > n) { const sp = document.querySelector('#lanes span.right');
            if (sp && !G.open) { const a0 = G.acted; sp.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); window.__stale = { tapped: true, acted: G.acted !== a0, open: G.open }; return; }   /* acted: did this tap change anything */
            if (G.open) { window.__stale = { tapped: false, late: true }; return; } } requestAnimationFrame(f); }; f(); }, g1.i);
        await pg.click(`#lanes span[data-k="${g1.rk}"]`);
        const c0 = await pg.evaluate(() => window.STAGE.cents);
        await pg.waitForFunction((i) => window.__run.G.log.length > i, g1.i, { timeout: 30000 });
        const r1 = await pg.evaluate(() => ({ log: window.__run.G.log.slice(-1)[0], cents: window.STAGE.cents, boost: window.__run.R.P.boost, card: document.getElementById('card').className }));
        if (!r1.log.ok || r1.cents <= c0 || r1.boost > 0.5 || r1.card !== 'ok')   /* G-CART part 2 (Meir 2:46 PM): a right answer no longer surges him forward; turbo is saved and fired by him */ out.fails.push(`Downhill Run ${tag}: a tap on the right answer: ${JSON.stringify(r1)}`);
        /* cold play 12-25: a tap on the last gate's green answer (still on screen while "Right!" shows) must not choose the next gate, whose numbers he has not seen */
        await pg.waitForFunction(() => window.__stale, null, { timeout: 10000 }).catch(() => {});
        const stale = await pg.evaluate(() => window.__stale || {});
        if (!stale.tapped || stale.acted || stale.open) out.fails.push(`Downhill Run ${tag}: a tap on the old answer chose the next gate ${JSON.stringify(stale)}`);
        await pg.waitForFunction(() => { const g = window.__run.R.G.list.find((x) => x.q && !x.done); return g && g.i === 1 && window.__run.G.open && document.getElementById('card').dataset.gate === '1'; }, null, { timeout: 30000 });   /* part 7: he steers once gate 2's card is on screen (it waits for the last answer's line; a choice before that does not count) */
        const g2 = await pg.evaluate(() => { const g = window.__run.R.G.list.find((x) => x.q && !x.done); return { rk: g.q.items.findIndex((x) => x.right), fi: window.__run.G.cur[1].fi }; });
        /* the skid starts at the miss and runs down in about a second, but the log line can come seconds later (COORD 2026-12-24: read 4-8 s after on
           both the board and the candidate): note the biggest skid on every frame from here, and judge that */
        await pg.evaluate(() => { window.__skidMax = 0; const f = () => { const k = window.__run.R.P.skid; if (k > window.__skidMax) window.__skidMax = k; requestAnimationFrame(f); }; f(); });
        const wk = (g2.rk + 1) % 3, want = [-3.7, 0, 3.7][wk];
        for (let t = 0; t < 40; t++) { const o = await pg.evaluate(() => window.__run.R.P.off), d = want - o; if (Math.abs(d) < 0.5) break; const key = d < 0 ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(key); await pg.waitForTimeout(Math.min(250, Math.abs(d) * 70)); await pg.keyboard.up(key); }
        await pg.keyboard.press(want < 0 ? 'ArrowLeft' : 'ArrowRight');   /* he chooses even when he is already in that lane: a gate he never steered or tapped for does not count (idle rule) */
        for (let t = 0; t < 120; t++) { const o = await pg.evaluate(() => [window.__run.R.P.off, window.__run.G.log.length]); if (o[1] > 1) break; const d = want - o[0]; if (Math.abs(d) > 0.6) { const key = d < 0 ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(key); await pg.waitForTimeout(Math.min(200, Math.abs(d) * 60)); await pg.keyboard.up(key); } else await pg.waitForTimeout(150); }   /* he holds his lane through the curves until the gate */
        await pg.waitForFunction(() => window.__run.G.log.length > 1, null, { timeout: 30000 });
        const r2 = await pg.evaluate(() => ({ log: window.__run.G.log[1], card: document.getElementById('card').className, text: document.getElementById('card').textContent, rightLane: !!document.querySelector('#lanes span.right'), skid: window.__skidMax, back: window.__run.G.back.slice() }));
        if (r2.log.ok || r2.card !== 'why' || !/=/.test(r2.text) || !r2.rightLane || !(r2.skid > 0) || !r2.back.some((b) => b.fi === g2.fi && b.at === 4)) out.fails.push(`Downhill Run ${tag}: a wrong gate: ${JSON.stringify(r2)}`);
        /* typing the answer (top-row digits) steers to the gate with that number, like a tap; a stray digit first does not stop it */
        if (W > 900) { await pg.waitForFunction(() => window.__run.G.open && ![...document.querySelectorAll('#lanes span')].some((e) => /×/.test(e.textContent)), null, { timeout: 40000 }).catch(() => {});
          const tv = await pg.evaluate(() => { const g = window.__run.R.G.list.find((x) => x.q && !x.done), k = g.q.items.findIndex((x) => x.right); return { k, v: document.querySelectorAll('#lanes span')[k].textContent, open: window.__run.G.open }; });
          if (tv.open && !/×/.test(tv.v)) { await pg.keyboard.press('Digit7'); for (const ch of tv.v) await pg.keyboard.press('Digit' + ch);
            const ty = await pg.evaluate((k) => ({ acted: window.__run.G.acted, typed: [...document.querySelectorAll('#lanes span')].map((e) => e.classList.contains('typed')) }), tv.k);
            if (!ty.acted || !ty.typed[tv.k] || ty.typed.filter(Boolean).length !== 1) out.fails.push(`Downhill Run ${tag}: typing ${tv.v} did not choose its gate ${JSON.stringify(ty)}`); } }
        await pg.keyboard.up('ArrowUp');
        /* ADOPTED 19:43 (part 6): three stages, each its own place, in order (forest or meadow, canyon, snow peak), the canyon the rockiest, a stage line on screen */
        const sg = await pg.evaluate(() => { const out = []; for (let ci = 0; ci < window.__run.courses.length; ci++) { const c = window.__run.build(ci); let at = 0; const th = [];
            c.segs.forEach((g) => { if (th[th.length - 1] !== g.theme) th.push(g.theme); at += g.len; });
            const n3 = c.gates.length / 3, e0 = c.gates[n3 - 1] + 40, e1 = c.gates[2 * n3 - 1] + 40, per = (a, b) => c.rocks.filter((r) => r[0] >= a && r[0] < b).length / ((b - a) / 100);
            const bare = c.gates.slice(n3, 2 * n3).filter((g, j) => !c.rocks.some((r) => r[0] > g + 25 && r[0] < (j === n3 - 1 ? e1 : c.gates[n3 + j + 1] - 50))).length;   /* FIX-G-CART-6: every canyon gate has a rockslide ahead to clear */
            out.push({ th: th.join('>'), r0: per(140, e0), r1: per(e0, e1), r2: per(e1, c.gates[c.gates.length - 1] + 150), bare }); }
          return { out, line: document.getElementById('mission').textContent }; });
        if (sg.out.some((o) => !/^(forest|meadow)>canyon>peak$/.test(o.th) || !(o.r1 > o.r0 && o.r1 > o.r2) || o.bare) || !/^Stage [123] of 3: /.test(sg.line)) out.fails.push(`Downhill Run ${tag}: three stages ${JSON.stringify(sg)}`);
        /* G-CART part 2: Space = gas, B = brake, T fires a saved turbo, P pauses exactly where he is */
        await pg.keyboard.down('Space'); const gas = await pg.evaluate(() => window.__run.R.ctx.held.up); await pg.keyboard.up('Space');
        await pg.keyboard.down('KeyB'); const brk = await pg.evaluate(() => window.__run.R.ctx.held.dn); await pg.keyboard.up('KeyB');
        const air0 = await pg.evaluate(() => window.__run.R.P.air);
        await pg.evaluate(() => { window.__run.R.P.bank = 1; }); await pg.keyboard.press('KeyT');
        const tb = await pg.evaluate(() => ({ bank: window.__run.R.P.bank, turbo: window.__run.R.P.turbo, air: window.__run.R.P.air }));
        await pg.keyboard.press('KeyP'); const s1 = await pg.evaluate(() => window.__run.R.P.s); await pg.waitForTimeout(700);
        const ps = await pg.evaluate(() => ({ s: window.__run.R.P.s, on: document.getElementById('paused').className, paused: window.__run.R.paused }));
        await pg.keyboard.press('KeyP'); await pg.waitForTimeout(500); const s2 = await pg.evaluate(() => ({ s: window.__run.R.P.s, paused: window.__run.R.paused }));
        if (gas !== 1 || brk !== 1 || tb.bank !== 0 || !(tb.turbo > 0) || ps.s !== s1 || ps.on !== 'on' || !ps.paused || s2.paused || !(s2.s > s1) || (tb.air && !air0))
          out.fails.push(`Downhill Run ${tag}: pedals, turbo, pause: ${JSON.stringify({ gas, brk, tb, s1, ps, s2 })}`);
        const q = await pg.evaluate(() => ({ q: !!window.__run.R.Q, fps: window.__run.R.M ? Math.round(window.__run.R.M.fps) : null }));
        if (!q.q) out.fails.push(`Downhill Run ${tag}: no adaptive quality`);
        /* part 7: a fair Sam. At the summit line he starts level (no head start) and keeps one pace however far ahead or behind he is, never above full speed (25);
           a banner is never covered by the next one */
        const fair = await pg.evaluate(() => { const W = window.__run, R = W.R, F = W.fair, sam = R.ctx.rivals.find((x) => x.name === 'Sam');
          R.P.s = F.edge[1] + 5; F.stageTick(); const d0 = Math.round(sam.s - R.P.s);
          sam.s = R.P.s + 150; F.rubber(); const ahead = sam.pace; sam.s = R.P.s - 150; F.rubber(); const behind = sam.pace;
          F.banner('<b>A</b>', 2000); F.banner('<b>B</b>'); const shown = document.getElementById('banner').textContent;
          return { d0, ahead, behind, v: +(ahead * 17).toFixed(2), shown }; });
        if (fair.d0 < 0 || fair.d0 > 6 || fair.ahead !== fair.behind || fair.v > 25.01 || fair.shown === 'B') out.fails.push(`Downhill Run ${tag}: a fair Sam and whole banners ${JSON.stringify(fair)}`);
        /* FIX-CUP (REV-G-CART-5 MUST-C1): only right answers win. A wrong portal costs ground and a saved turbo; Sam rides the same full speed (25);
           with no finger, arrow or tapped lane a bend does not carry him off the road (a boy with 15 of 15 right lost the Cup to the bends between gates) */
        const cup = await pg.evaluate(async () => { const W = window.__run, R = W.R, F = W.fair, P = R.P;
          P.bank = 1; P.v = 20; F.onResult(0, { ok: false }); const wrong = { bank: P.bank, v: +P.v.toFixed(1) };
          P.bank = 1; P.v = 20; F.onNone(0); const skip = { bank: P.bank, v: +P.v.toFixed(1) };   /* FIX-CUP 2: riding past the portals costs at least a wrong one */
          const t0 = F.lvs.top; F.lvs.top = 4 - 1; const cupLow = F.topOK(); F.lvs.top = 4; const cupOk = F.topOK(); F.lvs.top = t0;
          let s = F.edge[1] + 20, best = s; for (let x = s; x < s + 400; x += 2) if (Math.abs(R.ctx.C.at(x).curve || 0) > Math.abs(R.ctx.C.at(best).curve || 0)) best = x;
          W.steerTo(null); R.ctx.held.l = R.ctx.held.r = 0; P.s = best - 10; P.off = 0; P.vo = 0; P.v = 25; P.skid = 0; const curve = R.ctx.C.at(best).curve;
          await new Promise((ok) => setTimeout(ok, 1500)); return { wrong, skip, cupLow, cupOk, samv: F.samv(), curve: +curve.toFixed(4), off: +Math.abs(P.off).toFixed(2) }; });
        if (cup.wrong.bank !== 0 || cup.skip.bank !== 0 || cup.skip.v > 12.01 || cup.cupLow || !cup.cupOk || !(cup.wrong.v < 16) || cup.samv !== 25 || !(Math.abs(cup.curve) > 0.002) || cup.off > 0.5) out.fails.push(`Downhill Run ${tag}: only right answers win ${JSON.stringify(cup)}`);
        /* REV-G-CART-7 SHOULD-1: every gate right on the first try but not first place: he is praised for knowing the facts, not for speed */
        const slow = await pg.evaluate(() => { const W = window.__run, F = W.fair, G = W.G; G.first = G.right = F.n; G.fixed = []; F.lvs.top = 5; F.endCard({ place: 3, time: 140 }, false, false);
          const c = [...document.querySelectorAll('.dr-end')].pop(), t = c ? c.innerText : ''; if (c) c.closest('.dr-cover').remove(); return { facts: /You know these facts/.test(t), speed: /real speed/.test(t), head: (t.match(/You (won|finished)[^\n]*/) || [''])[0] }; });
        if (!slow.facts || slow.speed) out.fails.push(`Downhill Run ${tag}: a slow boy with every gate right (3rd) is praised for knowing the facts, not speed ${JSON.stringify(slow)}`);
        if (errs.length) out.fails.push(`Downhill Run ${tag}: page errors ${errs.slice(0, 3).join(' | ')}`);
        else out.oks.push(`Downhill Run ${tag}: keys steer, a tap flies to its answer, right pays (no surge), Space gas, B brake, T fires a saved turbo, P pauses exactly, wrong skids and shows the way, the fact comes back, answers clear of the top bar, Sam starts level on the summit and keeps one pace (never above full speed), banners never cover each other, a wrong portal or a gate ridden past costs ground and a saved turbo, the Cup needs 4 summit gates right, a slow 15 of 15 is praised for the facts (not speed), a bend never carries him off the road while he is not steering, three stages (forest, canyon, peak), a tap on the old answer chooses nothing${W > 900 ? ', typing a number steers to its gate' : ''}`);
      } catch (e) { out.fails.push(`Downhill Run ${tag}: ${String(e).slice(0, 200)}`); }
      await ctx.close();
    }
    /* G-CART DEPTH (2026-12-25): LOAD THE SLED and JUMP THE DITCH, each in place of one gate (?sled=2&jump=6 fix the places).
       Test setup only: the craft is moved ahead to just before each task (the gates before it marked done); everything after is played.
       1366 (keys): Brake stops him at the depot; the race and the rivals wait; Pause then Go on keeps it waiting; a wrong load (one pallet
       too many) is scored once as a miss with the plain line, the fact comes back, he fixes it and rides on; at the ditch J held until the
       (REV-G-CART-9 MUST-1) the old counting robot (hold J, wait, let go) gets no jump and no answer: nothing counts by
       itself; he types a × b and presses Enter: his number lands him on the landing, counts for the canyon and the next gate opens.
       390 (touch, calm): riding past the depot without braking gives no crate and no log, costs ground and the fact comes back; typing
       a × b + b on the screen pad and tapping Jump is a miss: it lands past the landing, slows him, the fact comes back and the
       teacher's record names the slip ('jump: too far'). */
    for (const [W, H] of [[1366, 768], [390, 844]]) {
      const ph = W < 600, ctx = await browser.newContext(ph ? { viewport: { width: W, height: H }, hasTouch: true, isMobile: true } : { viewport: { width: W, height: H } }), pg = await ctx.newPage(), errs = [], tag = `${W}x${H} depth`, bad = [];
      pg.on('pageerror', (e) => errs.push(e.message)); const ev = (f, a) => pg.evaluate(f, a);
      const press = async (sel, on) => { const bb = await (await pg.$(sel)).boundingBox(); await pg.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await (on ? pg.mouse.down() : pg.mouse.up()); };
      try {
        await pg.goto(base + '/games/focus-cart/index.html?lv=T3&skip=1&fresh=1&nomoney=0&sled=2&jump=6' + (ph ? '&calm=1' : ''));
        await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go');
        await pg.waitForFunction(() => window.__run.R && window.__run.G.started, null, { timeout: 30000 });
        await ev(() => { const R = window.__run.R; R.G.list.forEach((g) => { if (g.i < 2) g.done = true; }); R.P.s = 220 + 2 * 152 - 190; });
        await pg.waitForFunction(() => window.__run.tasks.t[2], null, { timeout: 15000 });
        const T = await ev(() => { const t = window.__run.tasks.t[2]; return { z0: t.z0, z1: t.z1, p: t.p, size: t.size, groups: t.groups }; });
        if (T.p !== T.size * T.groups || T.size < 2 || T.groups < 2) bad.push('depot order ' + JSON.stringify(T));
        await pg.waitForFunction((z) => window.__run.R.P.s > z - 30, T.z0, { timeout: 20000 });
        const s0 = await ev(() => ({ idle: window.__run.G.idle || 0, log: window.__run.G.log.length, back: window.__run.G.back.length }));
        if (!ph) {
          await pg.keyboard.down('KeyB'); await pg.waitForFunction(() => window.__run.tasks.cur || window.__run.tasks.t[2].state === 'done', null, { timeout: 15000 }); await pg.keyboard.up('KeyB');
          const d = await ev(() => ({ st: window.__run.tasks.t[2].state, s: window.__run.R.P.s, paused: window.__run.R.paused, riv: window.__run.R.ctx.rivals.map((r) => r.s) }));
          if (d.st !== 'load' || !d.paused || d.s < T.z0 - 2 || d.s > T.z1) bad.push('Brake did not stop him on the depot ' + JSON.stringify(d));
          await pg.keyboard.press('KeyP'); await pg.waitForTimeout(300); await pg.click('#goon'); await pg.waitForTimeout(900);
          const d2 = await ev(() => ({ paused: window.__run.R.paused, riv: window.__run.R.ctx.rivals.map((r) => r.s), panel: document.getElementById('task').className }));
          if (!d2.paused || d2.riv.some((x, k) => Math.abs(x - d.riv[k]) > 0.01) || d2.panel !== 'sled') bad.push('the race moved while he loads (or after Go on) ' + JSON.stringify([d.riv, d2]));
          for (let k = 0; k <= T.groups; k++) await pg.keyboard.press('NumpadAdd');
          await pg.keyboard.press('Enter'); await pg.waitForTimeout(200);
          const w = await ev(() => ({ why: document.getElementById('tkWhy').textContent, log: window.__run.G.log.slice(-1)[0], n: window.__run.G.log.length, back: window.__run.G.back.slice(-1)[0], st: window.__run.tasks.t[2].state }));
          if (!w.log || w.log.ok !== false || w.log.kind !== 'sled' || w.log.chose !== T.p + T.size || w.st !== 'load' || !new RegExp('The hut needs ' + T.p + '\\. Take a row off').test(w.why) || !w.back || w.back.at !== 5) bad.push('a wrong load is not a miss with its plain line and the fact back ' + JSON.stringify(w));
          await pg.click('#tkOff'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(1400);   /* REV-G-CART-10 MUST: the mouse on Take a row off, then Enter: Done (never one more click of the focused button) */
          const f = await ev(() => ({ st: window.__run.tasks.t[2].state, n: window.__run.G.log.length, paused: window.__run.R.paused, cur: !!window.__run.tasks.cur, crates: window.__run.LVS.crates, right: window.__run.G.right }));
          if (f.st !== 'done' || f.n !== w.n || f.paused || f.cur || f.crates !== 0 || f.right !== 0) bad.push('the fixed load is not scored again and the race goes on ' + JSON.stringify(f));
        } else {
          await pg.waitForFunction(() => window.__run.tasks.t[2].state === 'done', null, { timeout: 20000 });
          const r = await ev(() => ({ idle: window.__run.G.idle || 0, log: window.__run.G.log.length, back: window.__run.G.back.slice(-1)[0], crates: window.__run.LVS.crates, v: window.__run.R.P.v, skid: window.__run.R.P.skid }));
          if (r.idle !== s0.idle + 1 || r.log !== s0.log || !r.back || !r.back.idle || r.crates !== 0 || !(r.skid > 0.5)) bad.push('riding past the depot is not an unanswered fact with a cost ' + JSON.stringify([s0, r]));
        }
        await ev(() => { const R = window.__run.R; R.G.list.forEach((g) => { if (g.i < 6) g.done = true; }); R.P.s = 220 + 6 * 152 - 200; });
        await pg.waitForFunction(() => window.__run.tasks.cur && window.__run.tasks.cur.kind === 'jump', null, { timeout: 30000 });
        const J = await ev(() => { const t = window.__run.tasks.t[6]; return { lip: t.lip, gap: t.gap, p: t.p, size: t.size, groups: t.groups, s: window.__run.R.P.s, paused: window.__run.R.paused, q: document.querySelector('#task .tk-q').textContent }; });
        if (!J.paused || J.s > J.lip || J.q.indexOf(J.groups + '\u00a0×\u00a0' + J.size) < 0) bad.push('he does not stop at the ditch edge with its fact ' + JSON.stringify(J));
        const c0 = await ev(() => ({ cleared: window.__run.LVS.cleared, n: window.__run.G.log.length })), want = J.p + (ph ? J.size : 0);
        if (!ph) {   /* the robot that counted clicks: hold J 3 s and let go without typing: nothing counts up, no jump, no answer */
          await pg.keyboard.down('KeyJ'); await pg.waitForTimeout(3000); await pg.keyboard.up('KeyJ');
          const rb = await ev(() => ({ st: window.__run.tasks.t[6].state, c: window.__run.tasks.t[6].c, n: window.__run.G.log.length, shown: (document.getElementById('tkN') || {}).textContent, why: (document.getElementById('tkWhy') || {}).textContent || '' }));
          if (rb.st !== 'aim' || rb.c || rb.n !== c0.n || rb.shown !== '?' || !/Type a number first/.test(rb.why)) bad.push('holding Jump without a number jumped or counted ' + JSON.stringify(rb));
          if (rb.st !== 'aim') throw new Error('holding Jump without a number jumped ' + JSON.stringify(rb));
          for (const ch of String(want)) await pg.click('#task .tk-pad button[data-d="' + ch + '"]'); await pg.keyboard.press('Enter');   /* REV-G-CART-10 MUST: digits by mouse, then Enter jumps (it never types the last digit again: 18 became 188) */
        } else { for (const ch of String(want)) await pg.tap('#task .tk-pad button[data-d="' + ch + '"]'); await pg.tap('#tkJump'); }
        await pg.waitForFunction(() => window.__run.tasks.t[6].state === 'done', null, { timeout: 10000 }); await pg.waitForTimeout(300);
        const L = await ev(() => { const t = window.__run.tasks.t[6]; return { caught: Object.keys(window.FOCUS.report().caught), c: t.c, s: window.__run.R.P.s, v: window.__run.R.P.v, log: window.__run.G.log.slice(-1)[0], cleared: window.__run.LVS.cleared, card: document.getElementById('card').className + ': ' + document.getElementById('card').textContent, back: window.__run.G.back.slice(-1)[0] }; });
        const pad = [J.lip + J.gap + 2, J.lip + J.gap + 12];
        if (L.c !== want) bad.push(`typed ${want} but the jump took ${L.c}`);
        else if (!ph && (!L.log || L.log.ok !== true || L.log.kind !== 'jump' || L.s < pad[0] || L.s > pad[1] + 3 || L.cleared !== c0.cleared + 1 || !/^ok:/.test(L.card))) bad.push('the right count does not land on the landing and count ' + JSON.stringify([J, L]));
        else if (ph && (!L.log || L.log.ok !== false || L.s <= pad[1] || L.cleared !== c0.cleared || !/^why:.*Too far\. You jumped/.test(L.card) || !L.back || L.back.at !== 9 || L.v > 12 || L.caught.indexOf('jump: too far') < 0 || L.caught.indexOf('undefined') >= 0)) bad.push('one step too far is not a miss past the landing ' + JSON.stringify([J, L]));
        if (!ph) { await pg.waitForFunction(() => { const g = window.__run.R.G.list.find((x) => x.q && !x.done); return g && g.i === 7; }, null, { timeout: 15000 }).catch(() => bad.push('the next gate did not open after the ditch')); }
        if (errs.length) bad.push('page errors ' + errs.slice(0, 3).join(' | '));
        if (bad.length) bad.forEach((b) => out.fails.push(`Downhill Run ${tag}: ${b}`));
        else out.oks.push(`Downhill Run ${tag}: ` + (ph ? 'riding past the depot gives no crate and no answer, costs ground and the fact comes back; a typed a × b + b lands past the landing as a miss (the fact comes back, the record says jump: too far)' : 'Brake stops him at the depot, the race waits (Pause and Go on too), a wrong load is a miss with its plain line and is fixed, holding Jump without a number does nothing, the typed product lands on the landing and counts for the canyon, the next gate opens'));
      } catch (e) { out.fails.push(`Downhill Run ${tag}: ${String(e).slice(0, 200)}`); }
      await ctx.close();
    }
  } finally { srv.close(); }
  return out;
};
if (require.main === module) {
  (async () => { const { chromium } = require('playwright'); const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
    const r = await module.exports(br); await br.close(); r.oks.forEach((x) => console.log('ok   ' + x)); r.fails.forEach((x) => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); })();
}
