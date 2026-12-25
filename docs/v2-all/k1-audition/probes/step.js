// node step.js W H tag "action;action;..."  actions: click:<text> | key:<k> | tap:<css> | wait:<ms> | shot:<name> | dump | canvas:<x>,<y> (fraction of #garden)
const { chromium } = require('playwright'); const F = 'file:///tmp/claude-0/s/324797888978/scratchpad/sprout-zip/Tashbar_Sprout_and_Sort.html';
(async () => { const [W, H, tag, seq] = process.argv.slice(2); const touch = +W < 500; const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(F); await p.waitForTimeout(600);
  const dump = async (lab) => { const d = await p.evaluate(() => ({ words: document.body.innerText.split(/\s+/).filter(Boolean).length, fb: (document.getElementById('feedback') || {}).innerText, mission: (document.getElementById('mission') || {}).innerText, act: (document.getElementById('activity') || {}).innerText, ledger: (document.getElementById('ledger') || {}).innerText, modal: (document.getElementById('modal') && document.getElementById('modal').offsetParent ? document.getElementById('modal').innerText : ''), btns: [...document.querySelectorAll('button')].filter((x) => x.offsetParent && !x.disabled).map((x) => x.innerText.replace(/\s+/g, ' ').slice(0, 30)) }));
    console.log('--', lab, JSON.stringify(d).slice(0, 1600)); };
  for (const a of seq.split(';')) { const [k, ...r] = a.split(':'); const v = r.join(':');
    if (k === 'click') { const el = p.locator('button:visible').filter({ hasText: new RegExp(v) }).first(); if (touch) await el.tap(); else await el.click(); }
    else if (k === 'key') await p.keyboard.press(v); else if (k === 'tap') { if (touch) await p.tap(v); else await p.click(v); }
    else if (k === 'wait') await p.waitForTimeout(+v); else if (k === 'shot') await p.screenshot({ path: tag + '-' + v + '.png', fullPage: false }); else if (k === 'dump') await dump(v);
    await p.waitForTimeout(250); }
  console.log('errs', errs); await b.close(); })();
