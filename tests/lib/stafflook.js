/* THE STAFF LOOK (Moshe 2026-11-30, cleared with the Head of School; rules docs/STAFF-LOOK-PLAN.md), on the real staff page + real server code,
   MADE-UP boys only, at 1366x768 and 390x844, on Home, Today, Students, Reports and School:
   - no underlined words that do something (every action is a button);
   - every action button has the one staff button look (skx-btn);
   - every color tag is one of the seven in the key (and nothing else);
   - the top bar tabs are plain words (only while the NOEMOJI switch is on: the HoS may want emojis back), and "Color key" sits next to Sign out and opens the key (7 rows), which closes again;
   - choices (This week / This month ...) are pills, the picked one filled dark navy, never the action button look;
   - on Reports the number squares are key tags (no other colors);
   - Home is a hub: "At a glance" cards that open each tab (Moshe 2026-11-30);
   - on Students the grade keeps its white box with a thin gray border (no key color).
   Returns { fails: [...], oks: [...] }. */
const H = require('./staffscreens.js');
const KEY = ['skx-red', 'skx-yellow', 'skx-green', 'skx-blue', 'skx-gray', 'skx-pink', 'skx-violet'];
module.exports = async function staffLook(browser) {
  const fails = [], oks = [];
  for (const [w, h, nm] of [[1366, 768, '1366'], [390, 844, '390 px']]) {
    let ctx;
    try {
      const S = await H.staffPage({ browser, width: w, height: h, wait: 5000 }); ctx = S.ctx; const pg = S.pg;
      const look = async area => {
        if (area !== 'home') await pg.evaluate(a => { const b = document.querySelector('#sh-top [data-sh=area][data-v=' + a + ']'); if (b) b.click(); }, area);
        await pg.waitForTimeout(1500);
        return pg.evaluate(KEYS => {
          const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('aside.drawer,#sh-dlg,#skx-key'); };
          const o = {};
          o.underlined = [...document.querySelectorAll('a,button,[role=button]')].filter(e => vis(e) && /underline/.test(getComputedStyle(e).textDecorationLine)).map(e => e.textContent.trim().slice(0, 30));
          o.notKit = [...document.querySelectorAll('[data-sh=do],.go,[data-st=lv],.st-b .lvb,[data-sh=idle],.rp-row button:not(.nmb),.rp-bar button,.sc-stat')].filter(e => vis(e) && !e.closest('.sh-tlist') && !e.classList.contains('skx-btn')).map(e => e.textContent.trim().slice(0, 30));
          o.badTags = [...document.querySelectorAll('.skx-tag')].filter(e => vis(e) && KEYS.filter(k => e.classList.contains(k)).length !== 1).map(e => e.className + ':' + e.textContent.trim().slice(0, 20));
          o.tabEmoji = !document.body.classList.contains('skx-noemoji') ? [] : [...document.querySelectorAll('#sh-top [data-sh=area]')].filter(e => /[☀-➿\u{1F300}-\u{1FAFF}]/u.test(e.textContent)).map(e => e.textContent.trim());
          o.pills = [...document.querySelectorAll('.chip')].filter(e => vis(e) && (!e.classList.contains('skx-pill') || e.classList.contains('skx-btn') || (e.classList.contains('on') && getComputedStyle(e).backgroundColor !== 'rgb(31, 42, 68)'))).map(e => e.textContent.trim().slice(0, 20));
          o.numTags = [...document.querySelectorAll('.rp-row .n')].filter(e => vis(e) && !e.classList.contains('skx-tag')).map(e => e.textContent.trim());
          o.hub = document.querySelectorAll('#sh-hub .hub-c[data-sh=area]').length;
          o.keyBtn = !!document.querySelector('#sh-top #skx-keyb');
          const g = document.querySelector('.st-gr'); if (g && vis(g)) { const c = getComputedStyle(g); o.grade = c.backgroundColor === 'rgb(255, 255, 255)' && parseFloat(c.borderTopWidth) >= 1; }
          return o;
        }, KEY);
      };
      for (const area of ['home', 'today', 'students', 'reports', 'school']) {
        const o = await look(area), tag = 'staff look (' + nm + ', ' + area + ')';
        if (o.underlined.length) fails.push(tag + ': underlined words that do something should be buttons: ' + o.underlined.join(' | '));
        if (o.notKit.length) fails.push(tag + ': action buttons without the staff button look: ' + o.notKit.join(' | '));
        if (o.badTags.length) fails.push(tag + ': a color tag that is not one of the seven in the key: ' + o.badTags.join(' | '));
        if (o.tabEmoji.length) fails.push(tag + ': top bar tabs should be plain words: ' + o.tabEmoji.join(' | '));
        if (o.pills.length) fails.push(tag + ': choices should be pills (the picked one dark navy), not action buttons: ' + o.pills.join(' | '));
        if (o.numTags.length) fails.push(tag + ': the number squares should be color key tags: ' + o.numTags.join(' | '));
        if (area === 'home' && o.hub < 4) fails.push(tag + ': Home should have its "At a glance" cards (one per tab), got ' + o.hub);
        if (!o.keyBtn) fails.push(tag + ': no "Color key" button in the top bar');
        if (area === 'students' && o.grade === false) fails.push(tag + ': the grade should keep its white box with a thin gray border');
      }
      /* the pop-up panels: Your Classes & Bucket, Bucket, Who gets what, New opening time (Edit class uses the same rule) */
      const panel = async (open, name) => { await pg.evaluate(sel => { const b = document.querySelector(sel); if (b) b.click(); }, open); await pg.waitForTimeout(1500);
        const o = await pg.evaluate(() => { const d = document.querySelector('#app aside.drawer'); if (!d) return null; const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
          const bs = [...d.querySelectorAll('button')].filter(vis);
          return { look: d.classList.contains('skx-dr'), odd: bs.filter(b => !b.closest('.sxpick') && b.dataset.yc !== 'pick' && b.dataset.sx !== 'pick' && !['skx-btn', 'skx-pill', 'skx-circ'].some(c => b.classList.contains(c))).map(b => b.textContent.trim().slice(0, 30)),
            under: bs.filter(b => /underline/.test(getComputedStyle(b).textDecorationLine)).map(b => b.textContent.trim().slice(0, 30)),
            navy: bs.filter(b => b.classList.contains('skx-pill') && b.classList.contains('on') && getComputedStyle(b).backgroundColor !== 'rgb(31, 42, 68)').map(b => b.textContent.trim().slice(0, 30)) }; });
        const tag = 'staff look (' + nm + ', ' + name + ' panel)';
        if (!o) { fails.push(tag + ': the panel did not open'); return; }
        if (!o.look) fails.push(tag + ': the panel is not on the staff look');
        if (o.odd.length) fails.push(tag + ': buttons that are not an action button, a pill or a circle: ' + o.odd.join(' | '));
        if (o.under.length) fails.push(tag + ': underlined words that do something: ' + o.under.join(' | '));
        if (o.navy.length) fails.push(tag + ': a picked choice should be dark navy: ' + o.navy.join(' | ')); };
      await pg.evaluate(() => { const b = document.querySelector('#sh-top [data-sh=area][data-v=today]'); if (b) b.click(); }); await pg.waitForTimeout(1200);
      await panel('[data-sh=do][data-k=yc]', 'Your Classes & Bucket');
      await panel('#app aside.drawer [data-yc=bkt]', 'Bucket'); await panel('#app aside.drawer [data-yc=bgrp]', 'Bucket, a group picked'); await panel('#app aside.drawer [data-yc=cancel]', 'Your Classes & Bucket again');
      await panel('#app aside.drawer [data-yc=acc]', 'Who gets what'); await panel('#app aside.drawer [data-yc=newrule]', 'New opening time');
      await pg.evaluate(() => { const b = document.querySelector('#app aside.drawer [data-act=close]'); if (b) b.click(); }); await pg.waitForTimeout(600);
      const key = await pg.evaluate(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); const b = document.getElementById('skx-keyb'); if (!b) return {}; b.click(); await s(400);
        const k = document.getElementById('skx-key'), rows = k ? k.querySelectorAll('.skx-tag').length : 0; document.body.click(); await s(300); return { open: !!k, rows, closed: !document.getElementById('skx-key') }; });
      if (!key.open || key.rows < 7 || !key.closed) fails.push('staff look (' + nm + '): the Color key should open with the seven colors and close with a tap outside (got ' + JSON.stringify(key) + ')');
      if (!fails.length) oks.push('staff look (' + nm + '): Home, Today, Students, Reports, School and the pop-up panels: no underlined actions, one button look, pill choices, only the seven key colors, plain-word tabs, a Color key that opens and closes, the grade in its white box');
    } catch (e) { fails.push('staff look (' + nm + '): could not run: ' + String(e && e.message || e).slice(0, 200)); }
    try { ctx && await ctx.close(); } catch (e) {}
  }
  return { fails, oks };
};
