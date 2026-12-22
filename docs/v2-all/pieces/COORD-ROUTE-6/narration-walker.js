/* Narration audit: a stand-in voice (0.6 s + 0.38 s a word) logs every line cut while still being said.
   The walker never acts until 2 s of silence (max 40 s), so a cut is the app's own, not a fast tap. Lesson: advances with PV.go(). */
const { chromium } = require('playwright');
const FAKE = () => { const log = window.__vlog = []; let until = 0, cur = null, t0 = Date.now(); const ss = window.speechSynthesis; if (!ss) return;
  Object.defineProperty(ss, 'speaking', { get: () => Date.now() < until, configurable: true });
  const cutNow = by => { if (Date.now() < until && cur && cur.text.trim()) log.push({ cut: cur.text, said: Math.round((Date.now() - cur.__t) / 1000 * 10) / 10, of: Math.round((until - cur.__t) / 100) / 10, scr: (window.__pv || {}).id, by: by }); };
  ss.cancel = () => { cutNow('cancel'); until = 0; };
  ss.speak = u => { cutNow('speak'); cur = u; u.__t = Date.now(); const d = 600 + u.text.split(/\s+/).length * 380; until = Date.now() + d; log.push({ say: u.text, scr: (window.__pv || {}).id });
    if (!window.__noend) setTimeout(() => { if (cur === u && u.onend) try { u.onend({}); } catch (e) {} }, d); }; };
const quiet = p => p.evaluate(() => new Promise(r => { let q = 0, t = 0; const iv = setInterval(() => { t += 100; q = speechSynthesis.speaking ? 0 : q + 100; if (q >= 2000 || t >= 40000) { clearInterval(iv); r(t); } }, 100); }));
(async () => { const [url, kind, vw] = process.argv.slice(2); const b = await chromium.launch(); const p = await b.newPage({ viewport: vw === 'ph' ? { width: 390, height: 844 } : { width: 1366, height: 768 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 120))); await p.addInitScript(FAKE); if (process.env.NOEND) await p.addInitScript(() => { window.__noend = 1; }); if (process.env.MUTE) await p.addInitScript(() => { addEventListener('DOMContentLoaded', () => setTimeout(() => { const m = document.getElementById('st-mute'); if (m) m.click(); }, 300)); });
  await p.goto('http://localhost:8795/' + url); await p.waitForTimeout(800);
  if (kind === 'lesson') { const seen = []; for (let i = 0; i < 40; i++) { await quiet(p); const id = await p.evaluate(() => (window.__pv || {}).id); if (!id || id === 'done' || seen.includes(id + i)) break; seen.push(id); if (/^(check|practice)/.test(id)) break; await p.evaluate(() => { const g = document.querySelector('#nav .st-go'); if (g && /Start|Let/.test(g.innerText)) g.click(); else PV.go(); }); await p.waitForTimeout(400); } console.log('screens', seen.join(' ')); }
  else { await quiet(p); const g = await p.$('.mk-gold, #go'); if (g) { await g.click().catch(() => {}); } for (let i = 0; i < 3; i++) await quiet(p); }
  const v = await p.evaluate(() => window.__vlog); console.log(url, vw || 'cb', 'lines', v.filter(x => x.say).length, 'CUT', v.filter(x => x.cut).length, errs.length ? 'errs ' + errs.join(';') : '');
  v.filter(x => x.cut).forEach(x => console.log('  [' + x.scr + '] cut by ' + x.by + ' after ' + x.said + ' of ' + x.of + ' s: "' + x.cut.slice(0, 110) + '"'));
  await b.close(); })();
