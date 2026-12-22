/* The classic lesson frame on the kit: a boss question, a skill question (after one wrong answer), the "Leave this lesson?" question,
   the teacher show ("Teach me how"), and the end screen, at 1366x768 and 390x844.
   node tools/screens/lessonframe.js OUT TAG GRADE [ids]   (2 = a K-3 boy, 5 = a grade 4+ boy). Made-up boy only.
   Prints any visible button that is not a kit button (answer cards, tiles and map nodes do not count) and any underlined link. */
const S = require('../../tests/lib/screens.js');
const OUT = process.argv[2], TAG = process.argv[3] || 'after', GR = Number(process.argv[4] || 5), ONLY = process.argv[5];
require('fs').mkdirSync(OUT, { recursive: true });
const W = ms => `await new Promise(r=>setTimeout(r,${ms}));`;
const CLOSEOV = `for(let k=0;k<4;k++){ const b=document.querySelector('.overlay [data-act="closeov"]'); if(!b) break; b.click(); ${W(400)} }`;
const SKILL = `const c=Object.keys(A.st.ranges||{}).find(k=>WORLD[k])||'MATH'; A.overlay=null; window.TL_OB_OFF=1; startMission(c,null,'boss'); ${W(500)} ${CLOSEOV}`;
const WRONG = `const p=A.play, it=p.items[p.i]; const o=[...document.querySelectorAll('.opt')].find(b=>!checkAnswer(it,b.dataset.v||b.textContent)); if(o) o.click(); else { const n=document.getElementById('numin'); if(n){ n.value='99999'; const f=document.querySelector('[data-act="numform"]'); f&&f.requestSubmit&&f.requestSubmit(); } }`;
const ITEMS = [
  ['boss', `(async()=>{ ${SKILL} })()`],
  ['wrong', `(async()=>{ ${SKILL} ${WRONG} })()`],
  ['leave', `(async()=>{ ${SKILL} ${WRONG} ${W(2600)} const b=document.querySelector('.tl-back'); b&&b.click(); })()`],
  ['teach', `(async()=>{ ${SKILL} ${W(600)} const b=document.querySelector('[data-tt]'); b&&b.click(); ${W(2500)} })()`],
  ['result', `(async()=>{ ${SKILL} const p=A.play; p.items.forEach((it,k)=>{ p.results[k]={ok:true,first:true,tries:1,phase:it.phase||'check',skill:p.id,q:''}; }); p.i=p.items.length-1; finish(); ${W(3500)} const pb=[...document.querySelectorAll('button')].find(b=>/Put it in my bank/.test(b.textContent)); pb&&pb.click(); ${W(2500)} const ctl=document.querySelector('#jj-ctl'); ctl&&ctl.scrollIntoView({block:'center'}); })()`],
  ['resultbtns', `(async()=>{ ${SKILL} const p=A.play; p.items.forEach((it,k)=>{ p.results[k]={ok:true,first:true,tries:1,phase:it.phase||'check',skill:p.id,q:''}; }); p.i=p.items.length-1; finish(); ${W(3500)} document.querySelectorAll('.overlay,#ovl').forEach(o=>o.remove()); A.overlay=null; A.res.shown=true; render(); ${W(800)} const rb=document.querySelector('.res-btns'); rb&&rb.scrollIntoView({block:'end'}); })()`],
];
const CLEAN = () => { try { document.querySelectorAll('.tl-bq,#tchb').forEach(e => e.remove()); A.overlay = null; A.play = null; A.view = 'hub'; render(); } catch (e) {} };
const CHECK = () => { const vis = e => !!(e.offsetParent || getComputedStyle(e).position === 'fixed') && getComputedStyle(e).visibility !== 'hidden' && e.getClientRects().length;
  const skip = '.opt,.tile,.node,.chip,.cm-bub,.cm-sub,.cm-trigger,#tlmenu button,.numin,[data-act="untile"],.lp-x';
  const nonkit = [...document.querySelectorAll('button:not(.tlk)')].filter(b => vis(b) && !b.matches(skip) && !b.closest('#tlmenu')).map(b => (b.className || b.dataset.act || '') + ':' + b.textContent.trim().slice(0, 22));
  const links = [...document.querySelectorAll('a')].filter(a => vis(a) && /underline/.test(getComputedStyle(a).textDecorationLine)).map(a => a.textContent.trim().slice(0, 22));
  return { nonkit: [...new Set(nonkit)].slice(0, 16), links }; };
(async () => {
  for (const [w, h, nm] of [[1366, 768, 'cb'], [390, 844, 'ph']]) {
    const { browser, pg, errs } = await S.kidPage({ width: w, height: h });
    await pg.evaluate(g => { TL_MAP.grade = g; A.st.grade = g; render(); }, GR);
    for (const [id, code] of ITEMS) {
      if (ONLY && !ONLY.split(',').includes(id)) continue;
      await pg.evaluate(CLEAN); await pg.waitForTimeout(300);
      try { await pg.evaluate(code); } catch (e) { console.log(id, 'ERR', String(e).slice(0, 150)); }
      await pg.waitForTimeout(id === 'result' ? 4500 : 1800);
      await pg.screenshot({ path: `${OUT}/${TAG}-${id}-${nm}.png` });
      console.log(nm, id, JSON.stringify(await pg.evaluate(CHECK)));
    }
    if (errs.length) console.log('page errors', errs.slice(0, 5));
    await browser.close();
  }
})();
