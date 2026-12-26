const R0=process.argv[2];process.chdir(R0);
const {chromium}=require('playwright');
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = process.argv[2];
const VOICE = () => {   /* a stand-in voice: logs each line it is given, with when it started and ended, and whether it was cut */
  window.__said = [];
  const sy = { speaking: false, pending: false, q: [], cur: null, getVoices() { return [{ lang: 'en-US', name: 'Stand-in Male' }]; },
    speak(u) { this.q.push(u); this.pending = true; this._next(); },
    _next() { if (this.cur || !this.q.length) { this.pending = this.q.length > 0; return; } const u = this.cur = this.q.shift(); this.pending = this.q.length > 0; this.speaking = true;
      const rec = { t: String(u.text), s: Math.round(performance.now()), e: null, cut: false }; u._rec = rec; window.__said.push(rec);
      u._tm = setTimeout(() => { rec.e = Math.round(performance.now()); this.cur = null; this.speaking = false; if (u.onend) u.onend({}); this._next(); }, 300 + rec.t.split(/\s+/).length * 220); },
    cancel() { this.q = []; this.pending = false; const u = this.cur; if (!u) return; clearTimeout(u._tm); u._rec.cut = true; u._rec.e = Math.round(performance.now()); this.cur = null; this.speaking = false; if (u.onerror) u.onerror({}); } };
  Object.defineProperty(window, 'speechSynthesis', { value: sy, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  /* a lesson's game frame he has not touched yet (headless Chromium reports one as touched) */
  try { Object.defineProperty(navigator, 'userActivation', { value: { hasBeenActive: false, isActive: false }, configurable: true }); } catch (e) {}
};
async function main(browser){
  const out = { fails: [], oks: [] }; const F = (m) => out.fails.push(m), OK = (m) => out.oks.push(m);
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2skypre-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { F('Sky pre: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg' };
  const Q = 'skill=MATH.OPS.L02.01&lv=A5,A6&from=lesson';
  async function open(w, h, q, touch) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }, touch ? { hasTouch: true, isMobile: true } : {})), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(VOICE);
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/games/sky-bridges/index.html?' + q);
    await pg.waitForFunction(() => window.__sky && window.__sky.state().R, null, { timeout: 60000 });
    return { ctx, pg, errs };
  }
  const st = (pg) => pg.evaluate(() => { const s = window.__sky.state(), R = s.R || {}; return { pre: s.pre, cur: s.cur, armed: s.armed, fix: !!R.fix, move: R.move, answers: (R.answers || []).length, reteach: R.reteach || 0, seq: s.seq, slot: (document.querySelector('#slot') || {}).textContent || '', right: s.cur ? window.SKYBANK.judge(s.cur.lv, s.cur.i, '').right : '', seen: !!(s.P.pre && s.P.pre.seen) }; });
  async function enter(pg, v, touch) {   /* real input: the digits, then Build */
    for (const d of String(v)) { if (touch) { const b = await pg.$('#panel .sk-key[data-k="' + d + '"]'); const bb = await b.boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await pg.keyboard.press(d); await pg.waitForTimeout(120); }
    if (touch) { const b = await pg.$('#send'); const bb = await b.boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await pg.keyboard.press('Enter');
  }
  const wrongOf = (r) => String(Number(r) + (Number(r) > 3 ? -2 : 2));
  const Qs=[['1366',1366,768,false],['390',390,844,true]].filter(q=>!process.env.ONLY||q[0]===process.env.ONLY);
  for(const [tag,w,h,touch] of Qs){
    const {ctx,pg,errs}=await open(w,h,'skill=MATH.OPS.L02.01&lv=A5,A6&from=lesson',touch);
    const shot=async n=>pg.screenshot({path:process.argv[3]+'/sk-'+tag+'-'+n+'.png'});
    await pg.waitForSelector('#prego');await shot('0start');
    if(touch){const b=await (await pg.$('#prego')).boundingBox();await pg.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)}else await pg.click('#prego');
    let lastMove='',shots={},n=0,t0=Date.now(),wrongs=0;
    for(;;){ if(Date.now()-t0>420000){console.log(tag,'TIMEOUT');break}
      const s=await pg.evaluate(()=>{const s=__sky.state(),R=s.R||{};return{pre:s.cur&&s.cur.pre,armed:s.armed,move:R.move,fix:!!R.fix,seq:s.seq,right:s.cur?window.SKYBANK.judge(s.cur.lv,s.cur.i,'').right:'',ans:(R.answers||[]).length,end:!!document.querySelector('.sk-end,.sk-done,#end:not([hidden])'),banner:(document.querySelector('#banner:not([hidden])')||{}).textContent||'',chips:[...document.querySelectorAll('#panel [data-v]')].map(b=>b.dataset.v),stage:R.stage}});
      if(s.end||(!s.armed&&s.ans>=20)){await pg.waitForTimeout(3000);await shot('9end');break}
      if(!s.armed){await pg.waitForTimeout(200);continue}
      const key=(s.pre||'own')+'-'+s.move+'-'+s.stage; if(!shots[key]){shots[key]=1;await pg.waitForTimeout(1800);await shot(key)}
      if(s.pre==='watch'){await pg.waitForTimeout(300);continue}
      if(s.pre==='together'&&s.fix===false&&wrongs===0){/* answer right */}
      // own: miss twice at bridge 6 and 7 to see reteach
      if(process.env.THINK)await pg.waitForTimeout(+process.env.THINK); let v=String(s.right); const sq=s.seq;
      if(!s.pre&&(s.ans===3)&&!s.fix&&s.move==='type'){v=String(Number(v)+2)}
      if(s.move==='check'&&!s.fix){const t=await pg.$('[data-v]')||null; const btn=await pg.$('#panel button'); /* tap It fits or Fix it per state */
        const fits=await pg.evaluate(()=>{const s=__sky.state();return s.cur?window.SKYBANK.judge(s.cur.lv,s.cur.i,String((document.querySelector('#panel [data-fits]')||{}).dataset?.fits||'')).ok:false});
        await pg.evaluate(()=>__sky.answer('x'));await pg.waitForTimeout(400);continue}
      if(s.chips.length&&!s.fix){const sel='#panel [data-v="'+v+'"]';const b=await pg.$(sel);if(b){if(touch){const bb=await b.boundingBox();await pg.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2)}else await b.click()}else await pg.evaluate(v=>__sky.answer(v),v)}
      else await enter(pg,v,touch);
      for(let k=0;k<80;k++){await pg.waitForTimeout(150);const q=await pg.evaluate(()=>__sky.state().seq);const a=await pg.evaluate(()=>__sky.state().armed);if(q!==sq||(!a))break}
    }
    const said=await pg.evaluate(()=>window.__said.map(x=>(x.cut?'[CUT] ':'')+x.s+'-'+x.e+' '+x.t));
    console.log(tag,'errors',errs.length,errs.slice(0,2));console.log(tag,'LINES',said.length);said.forEach((x,i)=>console.log(' ',i,x.slice(0,170)));
    await ctx.close();
  }
}
(async()=>{const b=await chromium.launch();try{await main(b)}catch(e){console.log('ERR',String(e).slice(0,400))}await b.close()})();
