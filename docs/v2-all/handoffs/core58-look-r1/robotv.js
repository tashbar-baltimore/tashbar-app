module.exports = async function robot(pg, w, miss, bad) { const errs = [], long = new Set(), out = { picks: [], fails: [], oks: [] }, page = "lesson";
    let last = '', same = 0, checkMiss = 0, practiceMissed = false, bigMissed = false, wide = false, lastAi = null;
    const next = async () => { await pg.click('#next'); await pg.waitForTimeout(60); };
    const key0 = st => st.pv.id + st.h1 + st.next + st.fb + st.head;
    const clickAll = async sel => { while (await pg.$(sel)) await pg.click(sel); };
    for (let step = 0; step < 600; step++) {
      const st = await pg.evaluate(() => ({ pv: window.__pv, ai: window.__ai, big: window.__big, next: !!document.querySelector('#next'), fb: (document.querySelector('#fb') || {}).className || '',
        h1: (document.querySelector('.st-cmd h1') || {}).textContent || '', head: (document.querySelector('main p') || {}).textContent || '', wide: document.documentElement.scrollWidth > innerWidth + 1 }));
      if (process.env.G2SHOTS && key0(st) !== last) await pg.screenshot({ path: `${process.env.G2SHOTS}/${page}-${w}-${String(step).padStart(3, '0')}-${st.pv.id}.png`, fullPage: false });
      if (st.wide && !wide) wide = st.pv.id;
      st.h1.split(/[.!?]/).forEach(s => { if (s.trim().split(/\s+/).filter(Boolean).length > 8) long.add(s.trim()); });
      if (process.env.STDAUDIT && st.pv && st.pv.id) await pg.evaluate(id => { const A = window.__aud; if (!A) return; const m = document.querySelector('#app') || document.body;
        const im = [...m.querySelectorAll('img')].filter(i => !i.classList.contains('st-guide') && i.offsetWidth > 60).map(i => i.getAttribute('src'));
        A.pics[id] = (A.pics[id] || []).concat(im.filter(s => !(A.pics[id] || []).includes(s))); A.words[id] = 1; }, st.pv.id);
      if (st.pv && st.pv.done) break;
      const key = st.pv.id + st.h1 + st.next + st.fb + st.head; if (key === last) { if (++same > 8) { bad(`stuck at ${st.pv.id} (${w}px)`); break; } } else same = 0; last = key;
      const id = st.pv.id, ai = st.ai || {}, inCheck = /On your own ·/.test(st.head), fresh = JSON.stringify(ai) !== lastAi;
      if (st.next && (/ok|no|info/.test(st.fb) || /^(hook|teach\d|check)$/.test(id) || /You got/.test(st.h1))) { await next(); continue; }
      if (id === 'hook2') { await clickAll('[data-a]'); await clickAll('[data-t]'); await clickAll('.dg:not(.pick)'); if (await pg.$('.card[data-c="1"]:not(.pick)')) await pg.click('.card[data-c="1"]'); continue; }
      if (/^teach/.test(id) && await pg.$('[data-g]:not(.pick)')) { await clickAll('[data-g]:not(.pick)'); continue; }
      if (id === 'teach1' && await pg.$('[data-m]')) { for (const i of [0, 1, 2]) await pg.click(`[data-m="${i}"]`); continue; }
      if (id === 'oops' && await pg.$('#nc [data-p]')) { const k = await pg.evaluate(() => window.__oops); await pg.click(`#nc [data-p="${k}"]`); continue; }
      if (/^teach/.test(id) && !st.next && await pg.$('#dmo')) { await pg.waitForSelector('#next', { timeout: 30000 }); continue; }   /* PV.sceneDemo: the guide shows it, then Next */
      if (!fresh && !st.next && id !== 'big') { bad(`no new question at ${id} (${w}px)`); break; }
      lastAi = JSON.stringify(ai);
      const wrong = miss && ((inCheck && (process.env.G2FAILB ? /· [12] of/.test(st.head) && ++checkMiss && checkMiss <= 4 : checkMiss < 2 && ++checkMiss)) || (!inCheck && id === 'practice' && !practiceMissed && (practiceMissed = true)));
      if (ai.drawn) { await pg.evaluate(w => window.__ai.auto(w), !!wrong); await pg.waitForTimeout(120); continue; }   /* a lesson's own act on its scene (it.draw): its auto(wrong) plays it with real taps (M1 2026-12-20) */
      const pack = async (a, start) => { start = start || [0, 0, 0]; for (let i = 0; i < 3; i++) for (let k = start[i]; k < a[i]; k++) await pg.click(`[data-add="${i}"]`); await pg.click('#matck'); await pg.waitForTimeout(60); };
      const hto = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
      const takeTo = async tgt => { for (let g = 0; g < 60; g++) { const cur = await pg.evaluate(() => [0, 1, 2].map(i => document.querySelectorAll(`[data-rm="${i}"]`).length));
          if (cur[2] < tgt[2] && cur[1] === 0 && cur[0] > 0 && await pg.$('[data-bk="0"]')) { await pg.click('[data-bk="0"]'); continue; }   /* across a zero (608 − 299): trade a hundred first, then a ten (M1 2026-12-20) */
          if (cur[2] < tgt[2] && cur[1] > 0 && await pg.$('[data-bk="1"]')) { await pg.click('[data-bk="1"]'); continue; }
          if (cur[1] < tgt[1] && cur[0] > 0 && await pg.$('[data-bk="0"]')) { await pg.click('[data-bk="0"]'); continue; }
          const i = [0, 1, 2].find(k => cur[k] > tgt[k]); if (i == null) break;
          try { await pg.click(`[data-rm="${i}"]`, { timeout: 8000 }); } catch (e) { const why = await pg.evaluate(k => { const b = [...document.querySelectorAll(`[data-rm="${k}"]`)].pop(); if (!b) return 'gone'; const r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return 'box ' + [r.x, r.y, r.width, r.height].map(Math.round).join(',') + ' covered by ' + (t ? t.tagName + '.' + t.className : 'nothing'); }, i); out.fails.push('2.0 G2 Math ' + page + ': cannot tap a piece on the mat at ' + id + ': ' + why); return; } }
        await pg.click('#matck'); await pg.waitForTimeout(60); };
      const less1 = a => { a = a.slice(); if (a[2]) a[2]--; else a[1]--; return a; };
      if (id === 'big' && st.big && st.big.cut && await pg.$('[data-cut]')) { lastAi = null;
        if (miss && !bigMissed) { bigMissed = true; const wc = st.big.cut === 2 ? 3 : 2; await pg.click(`[data-cut="${wc}"]`); await pg.waitForTimeout(60);
          if (await pg.evaluate(n => document.querySelectorAll('.partshow svg [stroke-width="4"]').length !== n, wc)) bad(`big: a wrong cut does not show ${wc} parts (${w}px)`); continue; }
        await pg.click(`[data-cut="${st.big.cut}"]`); await pg.waitForTimeout(60); continue; }
      if (id === 'big' && st.big && st.big.rank) { lastAi = null; for (const n of st.big.rank) await pg.click(`[data-n="${n}"]`);
        await pg.evaluate(k => { const A = window.__aud; if (A) A.ask.big = (A.ask.big || 0) + k; }, st.big.rank.length); continue; }   /* each load is one step of the big moment (as the work mat counts one per truck) */
      if (id === 'big' && st.big && st.big.make && await pg.$('#mk button:not([disabled])')) { lastAi = null; await pg.click('[data-m0="0"]'); if (!st.big.fixed) await pg.click('[data-m1="0"]'); await pg.click('[data-m2="0"]'); continue; }
      if (id === 'big' && st.big && st.big.sort) { lastAi = null; for (let i = 0; i < st.big.sort.length; i++) { await pg.click(`[data-s="${i}"]`); await pg.click(`[data-b="${st.big.sort[i]}"]`); } continue; }
      if (id === 'big' && st.big && st.big.start && !(await pg.$('[data-add]'))) { lastAi = null; await takeTo(hto(st.big.n)); continue; }
      if (id === 'big' && st.big && !st.big.make && !st.big.cut && !st.big.dots && !st.big.ask) { lastAi = null; const cur = await pg.evaluate(() => [...document.querySelectorAll('.col')].map(c => c.querySelectorAll('[data-rm]').length));
        if (cur[1] >= 10) { await clickAll('[data-tr]'); await pg.click('#matck'); await pg.waitForTimeout(60); } else { await clickAll('[data-rm]'); await pack(hto(st.big.n)); } continue; }
      if (ai.kind === 'build' && ai.start && ai.bins && !ai.bins.some(Boolean)) { await takeTo(wrong ? less1(hto(ai.n)) : hto(ai.n)); continue; }
      if (ai.kind === 'build' && ai.start) { await clickAll('[data-rm]'); const a = hto(ai.n); if (wrong) a[1] = (a[1] + 1) % 10; await pack(a); continue; }
      if (ai.kind === 'build') { const a = hto(ai.n); if (wrong) a[1] = (a[1] + 1) % 10; await pack(a); continue; }
      if (ai.kind === 'who' || ai.kind === 'compare') { await pg.click(`[data-c="${wrong ? (ai.right + 1) % (ai.opts || [0, 1]).length : ai.right}"]`); continue; }   /* 3L: a Who's right? may have three people */
      if (ai.kind === 'sign') { const g = wrong ? (ai.n === '=' ? '<' : '=') : ai.n; await pg.click(`[data-g="${g}"]`); continue; }
      if (ai.kind === 'rank') { const o = ai.nums.slice().sort((x, y) => x - y); if (wrong) o.reverse(); for (const n of o) await pg.click(`[data-r="${ai.nums.indexOf(n)}"]`); continue; }
      if (ai.kind === 'make') { const s = String(wrong ? ai.digits.join('') : ai.n), used = []; for (const c of s) { const i = ai.digits.findIndex((d, j) => String(d) === c && !used.includes(j)); used.push(i); await pg.click(`[data-i="${i}"]`); } await pg.click('#mkck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'pick') { if (fresh && !miss) out.picks.push({ page, id, say: ai.say, opts: ai.opts, right: ai.right });   /* for the status audit: is the right answer the longest choice too often? */
        await pg.click(`.pk[data-c="${wrong ? (ai.right + 1) % ai.opts.length : ai.right}"]`); continue; }
      if (ai.kind === 'digits') { await pg.click(`[data-d="${wrong ? (ai.right + 1) % String(ai.num).length : ai.right}"]`); continue; }
      if (ai.kind === 'stretch') { const a = hto(ai.n); let want = [a[0] * 100, a[1] * 10, a[2]].filter(x => x); const ld = a[0] ? a[0] : a[1];   /* the first digit that is there (Level 1: two digits) */ if (wrong) want = want.map((x, i) => i === 0 && want.length > 1 ? (want.indexOf(ld) < 0 ? ld : ld * 10) : x); /* a wrong slip never repeats a tile (565: 50 + 60 + 5, not 5 + 60 + 5) */ if (new Set(want).size < want.length) { want = [a[0] * 100, a[1] * 10, a[2]].filter(x => x); if (wrong && inCheck) checkMiss--; }   /* no wrong slip possible (555): answer it right, and miss a later check question instead */
        for (const x of want) await pg.click(`.tile[data-v="${x}"]`); await pg.click('#slck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'three') { const k = [0, 1, 2], pr = k.flatMap(i => k.filter(j => j > i && (ai.nums[i] + ai.nums[j]) % 10 === 0).map(j => [i, j]))[0]; for (const i of pr) await pg.click(`[data-t3="${i}"]`);
        const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'story') { if (wrong && !ai.alt) { await pg.click(`[data-op="${ai.op === '+' ? '-' : '+'}"]`); continue; } await pg.click(`[data-op="${ai.op}"]`);
        for (const c of String(ai.n)) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.act && await pg.$('#actok')) {   /* act on the picture (rows, clock, graph) instead of the keypad */
        if (ai.act === 'rows' || ai.act === 'addrows') { const rs = await pg.$$('.tkrow'); for (let i = 0; i < rs.length - (wrong ? 1 : 0); i++) await rs[i].click(); }
        if (ai.act === 'clock5') await pg.click(`[data-cn="${((wrong ? ai.n + 5 : ai.n) / 5) % 12 || 12}"]`);
        if (ai.act === 'scale') await pg.click(`[data-lv="${wrong ? ai.n + 1 : ai.n}"]`);
        if (ai.act === 'gap') for (let v = ai.vj + 1; v <= ai.vi - (wrong ? 1 : 0); v++) await pg.click(`[data-gc="${v}"]`);
        if (ai.act === 'longer') for (let v = ai.b + 1; v <= ai.a - (wrong ? 1 : 0); v++) await pg.click(`[data-lg="${v}"]`);
        if (ai.act === 'split') { const rs = await pg.$$('.tkrow'); await rs[0].click(); if (!wrong) await rs[rs.length - 1].click(); }
        if (ai.act === 'minus' && !wrong) { const rs = await pg.$$('.tkrow'); await rs[rs.length - 1].click(); }
        if (ai.act === 'upto') for (let v = 0; v < ai.n + (wrong ? 1 : 0); v++) await pg.click('.tkrow');
        if (ai.act === 'onerow') for (let v = 0; v < ai.n - (wrong ? 1 : 0); v++) await pg.click(`[data-or="${v}"]`);
        if (ai.act === 'pieces') await pg.evaluate(k => { for (let v = 0; v < k; v++) document.querySelector(`[data-pc="${v}"]`).dispatchEvent(new MouseEvent('click')); }, ai.n - (wrong ? 1 : 0));
        await pg.click('#actok'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'scene' && ai.op) { if (await pg.$('.pv-pc.tap, #pvpile')) { for (let i = 0; i < ai.b; i++) { if (ai.op === '+') await pg.click('#pvpile'); else await pg.click('.pv-pc.tap:not(.gone)'); } }   /* the first plank he may take (it.fromEnd: only the last one) */
        const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'scene' && ai.spots) { await pg.click(`[data-sp="${wrong ? (ai.ans + 1) % ai.spots.length : ai.ans}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'tenf') { const tap = await pg.$$('.tf-cell.tap'); if (tap.length && ai.op !== 'n') { const idx = ai.op === '+' ? [...Array(ai.b).keys()].map(i => ai.a + i) : [...Array(ai.b).keys()]; for (const i of idx) await pg.click(`[data-tf="${i}"]`); }
        const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'scat') { if (!wrong) for (let i = 0; i < ai.n; i++) await pg.click(`[data-sc="${i}"]`); const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'nline') { if (wrong) await pg.click(`[data-nl="${ai.from}"]`); else { const st = ai.step || 1; for (let h = st; h <= Math.abs(ai.by); h += st) await pg.click(`[data-nl="${ai.from + Math.sign(ai.by) * h}"]`); } await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'tno') { await pg.click('[data-tb="0"]'); await pg.click(`[data-tk="${wrong ? (ai.t + 1) % 10 : ai.t}"]`); await pg.click('[data-tb="1"]'); await pg.click(`[data-tk="${ai.o}"]`); await pg.click('[data-tk="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'count') { const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'units') { if (await pg.$('[data-ub]')) for (let k = 0; k < ai.n; k++) await pg.click('[data-ub="1"]'); const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'pay') { const V = { q: 25, d: 10, n: 5, p: 1 }; let n = ai.n; const cs = []; for (const c of (ai.bank || ['q', 'd', 'n', 'p'])) while (n >= V[c]) { cs.push(c); n -= V[c]; } if (wrong) cs.push('p');
        for (const c of cs) await pg.click(`[data-coin="${c}"]`); await pg.click('#mkc'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'tread') { await pg.click(`[data-th="${ai.h}"]`); await pg.click(`[data-tm="${wrong ? (ai.mins ? (ai.m === 0 ? 30 : 0) : (ai.m + 5) % 60) : ai.m}"]`); await pg.click('#tck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'tset') { const st = ai.step || 5, tot = (((ai.h % 12) * 60 + ai.m) - (((ai.sh || 12) % 12) * 60 + (ai.sm || 0)) + 720) % 720, rem = tot % 60, ms = Math.floor(rem / st) + (wrong && !ai.fine ? 1 : 0);   /* hours, then 5s, then 1s (it.fine); the minute hand carries into the hour */
        for (let k = 0; k < Math.floor(tot / 60); k++) await pg.click('[data-hv="1"]'); for (let k = 0; k < ms; k++) await pg.click(`[data-mv="${st}"]`); if (ai.fine) for (let k = 0; k < rem % st + (wrong ? 1 : 0); k++) await pg.click('[data-mf="1"]'); await pg.click('#tck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'rmeas' && await pg.$('.rdrag')) { const rd = await pg.evaluate(() => window.__rdrag);   /* slide the ruler so 0 is at the ribbon, then tap the end */
        for (let k = rd.o; k !== rd.a; k += rd.a > k ? 1 : -1) await pg.click(`[data-rs="${rd.a > k ? 1 : -1}"]`);
        await pg.click(`[data-rn="${wrong ? ai.n + 1 : ai.n}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'rmeas' && !ai.start) { await pg.click(`[data-rn="${wrong ? ai.n + 1 : ai.n}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'rmeas') { const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'rcut') { const d = ai.n - (ai.from || 1) + (wrong ? 1 : 0); for (let k = 0; k < d; k++) await pg.click('[data-rc="1"]'); await pg.click('#rck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'spell' && ai.parts) {   /* fill the gap / fix it (2026-12-20): only the rule part goes in; a fix first takes the wrong part out */
        const tl = await pg.evaluate(() => window.__ai.tiles), at = ai.fix ? ai.fix.at : ai.gap[0], right = ai.parts[at];
        if (ai.fix) await pg.click(`[data-sx="${at}"]`);
        const i = wrong ? tl.findIndex(t => t !== right) : tl.indexOf(right); await pg.click(`[data-st="${i}"]`);
        await pg.click('#spk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'spell') { const tl = await pg.evaluate(() => window.__ai.tiles), used = []; const want = [];   /* tiles may hold a letter team (sh, tch): take the longest tile that fits */
        for (let q = 0, u0 = []; q < ai.n.length;) { let b = -1; tl.forEach((t, j) => { if (!u0.includes(j) && ai.n.startsWith(t, q) && (b < 0 || t.length > tl[b].length)) b = j; }); if (b < 0) { want.push(ai.n[q]); q++; continue; } u0.push(b); want.push(tl[b]); q += tl[b].length; }
        if (wrong) { const d = tl.findIndex(t => !ai.n.includes(t)); want[Math.min(1, want.length - 1)] = tl[d]; }
        for (const c of want) { const i = tl.findIndex((t, j) => t === c && !used.includes(j)); used.push(i); await pg.click(`[data-st="${i}"]`); }
        await pg.click('#spk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'wbuild') { const tl = await pg.evaluate(() => window.__ai.tiles), used = []; const want = ai.want.slice(); if (wrong) { const x = want[0]; want[0] = want[1]; want[1] = x; }
        for (const t of want) { let i = tl.findIndex((v, j) => v === t && !used.includes(j)); if (i < 0) i = tl.findIndex((v, j) => v.toLowerCase() === t.toLowerCase() && !used.includes(j)); used.push(i); await pg.click(`[data-wb="${i}"]`); } await pg.click('#wbk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'sort') { for (let i = 0; i < ai.cards.length; i++) { const b = wrong && i === 0 ? (ai.cards[i][1] + 1) % ai.bins.length : ai.cards[i][1]; await pg.click(`[data-so="${i}"]`); await pg.click(`[data-sb="${b}"]`); }
        await pg.click('#sok'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'findall') { for (let i = 0; i < ai.cards.length; i++) if (ai.find.includes(ai.cards[i]) && !(wrong && ai.cards[i] === ai.find[0])) await pg.click(`[data-fa="${i}"]`);
        if (wrong && ai.find.length === 1) { const j = ai.cards.findIndex(c => !ai.find.includes(c)); if (j >= 0) await pg.click(`[data-fa="${j}"]`); }   /* a miss on a one-answer tap taps a wrong card (3L: no 'Tap a card first.' stall) */
        await pg.click('#fak'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'deal') { for (let i = 0; i < (ai.rem ? ai.n - ai.n % ai.k : ai.n); i++) await pg.click(`[data-pl="${wrong ? 0 : i % ai.k}"]`); await pg.click('#dlk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'round') { if (!ai.nop) { await pg.click(`[data-rt="${ai.v}"]`); await pg.waitForTimeout(60); } const lo = ai.lo, hi = ai.lo + 10 * (ai.st || 1); await pg.click(`[data-re="${wrong ? (ai.n === lo ? hi : lo) : ai.n}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'two') { const typ = async v => { for (const ch of String(v)) await pg.click(`[data-k="${ch}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); };
        await pg.click(`[data-op="${ai.op1}"]`); await typ(ai.r1); await pg.click(`[data-op="${ai.op2}"]`); await typ(wrong ? ai.n + 1 : ai.n); continue; }
      if (ai.kind === 'hchart') { if (ai.mode === 'color') { for (const v of ai.find.slice(wrong ? 1 : 0)) await pg.click(`[data-hc="${v}"]`); await pg.click('#hck'); }
        else { let l = ai.shown[ai.shown.length - 1]; for (let k = 0; k < ai.need; k++) { l += ai.j; await pg.click(`[data-hc="${wrong && !k ? (l + 2 <= (ai.max || 50) ? l + 2 : l - 2) : l}"]`); if (wrong) break; } } await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'fline') { if (ai.mode === 'place') await pg.click(`[data-fm="${wrong ? (ai.a > 1 ? ai.a - 1 : ai.a + 1) : ai.a}"]`);
        else { const m = wrong ? (ai.a > 1 ? ai.a - 1 : 2) : ai.a; for (let k = 1; k <= m; k++) await pg.click(`[data-fs="${k}"]`); await pg.click('#flk'); } await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'fbar') { const m = wrong ? (ai.n > 1 ? ai.n - 1 : 2) : ai.n; for (let k = 1; k <= m; k++) await pg.click(`[data-fb="${k}"]`); await pg.click('#fbk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'trays') { const m = wrong ? ai.n - 1 : ai.n; for (let k = 1; k <= m; k++) await pg.click(`[data-tr="${k}"]`); await pg.click('#trk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'fcmp') { if (!ai.pre && !ai.bare) { for (let k = 1; k <= ai.a1; k++) await pg.click(`[data-c1="${k}"]`); for (let k = 1; k <= ai.a2; k++) await pg.click(`[data-c2="${k}"]`); }
        await pg.click(`[data-g="${wrong ? (ai.n === '=' ? '<' : '=') : ai.n}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'fcut') { for (let k = 1; k < ai.d; k++) await pg.click('[data-cu="1"]'); const m = wrong ? (ai.a > 1 ? ai.a - 1 : 2) : ai.a; for (let k = 1; k <= m; k++) await pg.click(`[data-cs="${k}"]`); await pg.click('#fck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'atile') { const cs = ai.cells.slice(0, wrong ? ai.n - 1 : ai.n); for (const k of cs) await pg.click(`[data-at="${k}"]`); await pg.click('#agk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'group') { for (let i = 0; i < ai.n - (wrong ? ai.g : 0); i++) await pg.click('#gpile'); await pg.click('#grk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'arr') { const r = wrong ? (ai.r < 5 ? ai.r + 1 : ai.r - 1) : ai.r; await pg.click(`[data-ac="${r},${ai.c}"]`); await pg.click('#ark'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'pairs') { for (let i = 0; i < ai.n - (ai.n % 2); i++) await pg.click(`[data-tk="${i}"]`); const oe = ai.n % 2 ? 'odd' : 'even'; await pg.click(`[data-oe="${wrong ? (oe === 'odd' ? 'even' : 'odd') : oe}"]`); continue; }
      if (ai.kind === 'bset') { for (let i = 0; i < ai.cats.length; i++) { if ((ai.keep || []).includes(i)) continue; const fi = ai.cats.findIndex((_, j) => !(ai.keep || []).includes(j)); const v = ai.vals[i] + (wrong && i === fi ? 1 : 0); if (v > 0) await pg.click(`[data-bc="${i},${v}"]`); } await pg.click('#bsk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'shapes') { await pg.click(`[data-sh="${wrong ? (ai.right + 1) % ai.opts.length : ai.right}"]`); continue; }
      if (ai.kind === 'trace') { const k = wrong ? ai.pts.length - 1 : ai.pts.length; for (let i = 0; i < k; i++) await pg.click(`[data-tp="${i}"]`); await pg.click('#trk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'ineq') { await pg.click(`[data-iq="${ai.a}"]`); if (ai.op === '≥' || ai.op === '≤') await pg.click(`[data-iq="${ai.a}"]`);
        const right = ai.op === '>' || ai.op === '≥'; await pg.click((right !== !!wrong) ? '#iqr' : '#iql'); await pg.click('#iqk'); await pg.waitForTimeout(60); continue; }   /* a miss draws the arrow the wrong way */
      if (ai.kind === 'plot') { const M = ai.max || 10, p = wrong ? [ai.at[1] === ai.at[0] ? (ai.at[0] + 1) % (M + 1) : ai.at[1], ai.at[0]] : ai.at; await pg.click(`[data-pl="${p[0]},${p[1]}"]`); await pg.click('#plk'); await pg.waitForTimeout(60); continue; }   /* a miss taps the swapped point */
      if (ai.kind === 'dots') { const a = wrong ? ai.ans.slice(0, -1) : ai.ans; for (const p of a) await pg.click(`[data-dt="${p[0]},${p[1]}"]`); await pg.click('#dtk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'shade') { const k = wrong ? (ai.k < ai.n ? ai.k + 1 : ai.k - 1) : ai.k; for (let i = 0; i < k; i++) await pg.click(`[data-pt="${i}"]`); await pg.click('#shk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'equal') { await pg.click(`[data-eq="${wrong ? (ai.right + 1) % ai.opts.length : ai.right}"]`); continue; }
      if (ai.kind === 'hop') { const d = ai.to - ai.from, t = Math.floor(d / 10); for (let k = 0; k < t; k++) await pg.click('[data-h="10"]'); for (let k = 0; k < d % 10; k++) await pg.click('[data-h="1"]');
        const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'discs') { const np = ai.places || String(ai.n).length, tg = String(ai.n).padStart(np, '0').split('').map(Number); if (wrong) { const q = tg.findIndex(x => x < 9); tg[q]++; }
        for (let g = 0; g < 200; g++) { const cur = await pg.evaluate(np => [...document.querySelectorAll('.dcol')].map(c => c.querySelectorAll('[data-dr]').length), np);
          const i = cur.findIndex((x, k) => x !== tg[k]); if (i < 0) break; await pg.click(cur[i] < tg[i] ? `[data-da="${i}"]` : `.dcol:nth-child(${i + 1}) [data-dr]`); }
        await pg.click('#dck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'expr') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { await pg.click(`[data-xo="${sts[k][0]}"]`); await pg.waitForTimeout(30);
          const v = wrong && k === sts.length - 1 ? String(+sts[k][1] + 1) : sts[k][1]; for (const c of v) await pg.click(`#w [data-k="${c === '-' ? 'neg' : c === '.' ? 'dot' : c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'barq') { await pg.click(`[data-bo="${ai.op}"]`); await pg.waitForTimeout(30); const v = String(wrong ? ai.n + 1 : ai.n); for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'mcol') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === sts.length - 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'mul2') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === sts.length - 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`.areaw [data-k="${c}"]`); await pg.click('.areaw [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'area2') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === sts.length - 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`.areaw [data-k="${c}"]`); await pg.click('.areaw [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'qr') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < 2; k++) { const v = wrong && k === 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'ldiv') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === sts.length - 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'area') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === 0 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`.areaw [data-k="${c}"]`); await pg.click('.areaw [data-k="ck"]'); await pg.waitForTimeout(40); if (wrong && k === 0 && !inCheck) break; } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'col') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const s = sts[k]; if (s.tr) await pg.click('[data-ctr]');
          const v = wrong && k === 0 ? String((+s.v + 1) % 10) : s.v; for (const c of v) await pg.click(`.colwrap [data-k="${c}"]`); await pg.click('.colwrap [data-k="ck"]'); await pg.waitForTimeout(40);
          if (wrong && k === 0 && !inCheck) break; } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'pad') { const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c === '-' ? 'neg' : c === '.' ? 'dot' : c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.n != null) { let s = String(ai.n).padStart(ai.places || 3, '0'); if (wrong) s = s.slice(0, -1) + ((+s.slice(-1) + 1) % 10);
        for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (st.next) { await next(); continue; }
      bad(`no way forward at ${id} (${w}px)`); break;
    }
  return await pg.evaluate(() => ({ done: !!(window.__pv && window.__pv.done) })); };
