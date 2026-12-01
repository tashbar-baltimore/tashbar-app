/* "One button, one job" on the staff side (HoS 2026-11-21 simplify step 4), on the real staff page + real server code, MADE-UP boys only:
   - his page (Moshe 2026-11-30, #999; it replaced the boy card): an actions row (3 buttons + More) and an "About him" list;
   - "About him" has one row per job, and each row opens only its own part (never the whole old card);
   - closing that part brings his page back;
   - "Start a class lesson" opens the pick-the-boys / pick-the-lesson / Start screen at once, with the other ways as quiet links;
   - What we teach (step 5): a coverage line per grade, the grade's skills in order, one tap shows How to do it and See it as a boy, no tile wall.
   Returns { fails: [...], oks: [...] }. */
const H = require('./staffscreens.js');
module.exports = async function staffCard(browser) {
  const fails = [], oks = []; let ctx;
  try {
    const S = await H.staffPage({ browser, width: 1366, wait: 5000 }); ctx = S.ctx; const pg = S.pg;
    const o = await pg.evaluate(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), o = {};
      const tab = t => { const b = [...document.querySelectorAll('#sh-top button')].find(b => b.textContent.indexOf(t) >= 0); if (b) b.click(); };
      tab('Students'); await sleep(500);
      const n = [...document.querySelectorAll('[data-shb],[data-act=card]')].find(b => /Made-up Fifth/.test(b.textContent)); if (!n) return o; n.click(); await sleep(600);
      /* Moshe 2026-11-30 (#999): the card is now His page: an actions row (Pick his next lesson, Set his level, Write a note, More) and an "About him" list (one row per job) */
      o.acts = [...document.querySelectorAll('#sh-dlg.boyp .hp-acts button:not([data-hp=more])')].map(b => b.textContent.trim()); o.more = !!document.querySelector('#sh-dlg.boyp [data-hp=more]');
      o.rows = document.querySelectorAll('#sh-dlg.boyp .hp-row').length; o.rowBtns = document.querySelectorAll('#sh-dlg.boyp .hp-row[data-bc]').length;
      const cd = document.querySelector('#sh-dlg.boyp .hp-row[data-bc=code]'); if (cd) cd.click(); await sleep(1500);
      const d = document.querySelector('#app aside.drawer'); o.focus = !!(d && d.classList.contains('sh-focus'));
      o.shown = d ? [...d.children].filter(c => c.offsetParent !== null && !c.classList.contains('dh')).map(c => (c.querySelector('h3') || c).textContent.trim().slice(0, 20)) : [];
      const x = d && d.querySelector('button.x'); if (x) x.click(); await sleep(1200); o.back = !!document.querySelector('#sh-dlg.boyp .hp-acts');
      document.querySelectorAll('#sh-dlg [data-st=close]').forEach(b => b.click()); await sleep(200);
      tab('Today'); await sleep(500); const st = [...document.querySelectorAll('button')].find(b => /Start a class lesson/.test(b.textContent) && b.offsetParent); if (st) st.click(); await sleep(1800);
      const t = document.querySelector('#app aside.drawer'); o.tmTitle = t ? ((t.querySelector('h2') || {}).textContent || '') : ''; o.tmStart = !!(t && [...t.querySelectorAll('button')].some(b => /Start class lesson/.test(b.textContent)));
      o.alt = t ? t.querySelectorAll('.sh-alt button').length : 0; o.chooser = !!document.querySelector('#sh-dlg [data-shs=cls].opt');
      const tx = document.querySelector('#app aside.drawer button.x'); if (tx) tx.click(); await sleep(400); const bk = document.querySelector('#sh-back [data-sh=back]'); if (bk) bk.click(); await sleep(300);
      tab('Teach'); for (let i = 0; i < 40 && !document.querySelector('#wt .wt-sk'); i++) await sleep(150);
      o.wtSum = ((document.querySelector('#wt .wt-sum h2') || {}).textContent || ''); o.wtHead = (() => { try { return !!(new Function('try{ return S&&S.d&&S.d.head; }catch(e){ return false; }'))(); } catch (e) { return false; } })(); o.wtAny = /skills built|Check only/.test((document.querySelector('#wt') || {}).textContent || ''); o.wtGrades = document.querySelectorAll('#wt [data-wt=grade]').length; o.wtSkills = document.querySelectorAll('#wt .wt-sk').length;
      o.wtTiles = document.querySelectorAll('#sh-page .tiles .tile').length; const sk = document.querySelector('#wt .wt-sk'); if (sk) { sk.click(); await sleep(200); }
      o.wtHow = !!document.querySelector('#wt .wt-det .how'); o.wtPlay = !!document.querySelector('#wt .wt-det [data-mp=play]');
      return o; });
    if (!o.acts || o.acts.length !== 3) fails.push('staff his page: the actions row should be Pick his next lesson, Set his level, Write a note and More (got ' + JSON.stringify(o.acts) + ')');
    if (!o.more) fails.push('staff his page: the More button is missing');
    if (!(o.rows >= 8 && o.rows === o.rowBtns)) fails.push('staff his page: "About him" must be a list with one row per job (got ' + o.rows + ' rows)');
    if (!o.focus || o.shown.length !== 1 || !/Sign-in code/.test(o.shown[0] || '')) fails.push('staff boy card: "Sign-in code" must open ONLY that part of the old card (got ' + JSON.stringify(o.shown) + ')');
    if (!o.back) fails.push('staff his page: closing a part must bring his page back');
    if (!/Start a class lesson/.test(o.tmTitle || '') || !o.tmStart || o.chooser) fails.push('staff: "Start a class lesson" must open the pick-boys / pick-lesson / Start screen at once (got "' + o.tmTitle + '", start button ' + o.tmStart + ', chooser ' + o.chooser + ')');
    if ((o.wtHead ? !/skills built/.test(o.wtSum || '') : o.wtAny) || o.wtGrades < 5 || o.wtSkills < 5) fails.push('What we teach: needs a "N of M skills built" summary for the Head of School only (teachers see no build counts; Esti 2026-11-29), a coverage chip per grade and the grade\'s skills (got "' + o.wtSum + '", ' + o.wtGrades + ' grades, ' + o.wtSkills + ' skills)');
    if (o.wtTiles) fails.push('What we teach: no tile wall on the curriculum area (got ' + o.wtTiles + ' tiles)');
    if (!o.wtHow || !o.wtPlay) fails.push('What we teach: one tap on a skill must show its How to do it and "See it as a boy"');
    (await pg.evaluate(() => window.__srvErr)).forEach(e => fails.push('staff card: server call failed: ' + e)); S.errs.forEach(e => fails.push('staff card page: ' + e));
    if (!fails.length) oks.push('staff his page: actions row + More, "About him" list; each row opens only its part and comes back; "Start a class lesson" is one screen; What we teach: coverage per grade, skills in order, one tap shows How to do it + See it as a boy');
  } catch (e) { fails.push('staff card test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { if (ctx) await ctx.close(); } catch (e) {}
  return { fails, oks };
};
