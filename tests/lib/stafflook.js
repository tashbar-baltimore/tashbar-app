/* THE STAFF LOOK (Moshe 2026-11-30, cleared with the Head of School; rules docs/STAFF-LOOK-PLAN.md), on the real staff page + real server code,
   MADE-UP boys only, at 1366x768 and 390x844, on Today, Students, Teach, Reports, School and every staff panel moved so far:
   - no underlined words that do something (every action is a button);
   - every action button has the one staff button look (skx-btn);
   - every color tag is one of the seven in the key (and nothing else);
   - the top bar tabs are plain words (only while the NOEMOJI switch is on: the HoS may want emojis back), and "Color key" sits next to Sign out and opens the key (7 rows), which closes again;
   - choices (This week / This month ...) are pills, the picked one filled dark navy, never the action button look;
   - on Reports the number squares are key tags (no other colors);
   - Today shows a card per boy (Cards view by default; List keeps the old rows);
   - his page (a boy's card as a full page) uses only the staff look and keeps every action of the old card;
   - ONE Today (HoS 2026-12-01, D7 item 1: "merge Home and Today"): no Home tab, each tab once in the top bar, and Today opens first with
     three big buttons: Start a class lesson, Assign work, My classes (it replaces Home's "At a glance" cards, Moshe 2026-11-30);
   - Teach (Moshe 2026-12-01): a search that opens a skill at its grade, subject/grade/class pills, every skill with key tags and an
     Assign button, Assign work / Library / Play any lesson on top, and every old curriculum tool in the side boxes;
   - Students (Moshe 2026-12-01): one even row per boy with a Today tag, subject boxes, a centered arrow that opens the row straight down, and the white Pick several bar;
   - My profile (Moshe 2026-12-01): a round initials button in the top bar (letters centered) opens his name, My classes with Edit class,
     My lessons, Messages, What I can see and Sign out;
   - Students → Classes (Moshe 2026-12-01): Boys / Classes pills, a card per class whose round arrow (centered) opens and closes its boys;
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
        if (area !== 'first') await pg.evaluate(a => { const b = document.querySelector(a === 'me' ? '#sh-top [data-sh=me]' : '#sh-top [data-sh=area][data-v=' + a + ']'); if (b) b.click(); }, area);
        await pg.waitForTimeout(1500);
        return pg.evaluate(KEYS => {
          const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('aside.drawer,#sh-dlg,#skx-key'); };
          const o = {};
          o.underlined = [...document.querySelectorAll('a,button,[role=button]')].filter(e => vis(e) && /underline/.test(getComputedStyle(e).textDecorationLine)).map(e => e.textContent.trim().slice(0, 30));
          o.notKit = [...document.querySelectorAll('[data-sh=do],.go,[data-st=lv],.st-b .lvb,[data-sh=idle],.rp-row button:not(.nmb),.rp-bar button,.sc-stat,.td-go,.td-now [data-sh=do],#sh-needs .nd-more button,#wt [data-wt=asg],#wt [data-mp],#wt [data-wt=tree],#wt [data-wt=lib]')].filter(e => vis(e) && !e.closest('.sh-tlist') && !e.classList.contains('skx-btn')).map(e => e.textContent.trim().slice(0, 30));
          o.badTags = [...document.querySelectorAll('.skx-tag')].filter(e => vis(e) && KEYS.filter(k => e.classList.contains(k)).length !== 1).map(e => e.className + ':' + e.textContent.trim().slice(0, 20));
          o.tabEmoji = !document.body.classList.contains('skx-noemoji') ? [] : [...document.querySelectorAll('#sh-top [data-sh=area]')].filter(e => /[☀-➿\u{1F300}-\u{1FAFF}]/u.test(e.textContent)).map(e => e.textContent.trim());
          o.pills = [...document.querySelectorAll('.chip')].filter(e => vis(e) && (!e.classList.contains('skx-pill') || e.classList.contains('skx-btn') || (e.classList.contains('on') && getComputedStyle(e).backgroundColor !== 'rgb(31, 42, 68)'))).map(e => e.textContent.trim().slice(0, 20));
          o.numTags = [...document.querySelectorAll('.rp-row .n')].filter(e => vis(e) && !e.classList.contains('skx-tag')).map(e => e.textContent.trim());
          o.big = [...document.querySelectorAll('#sh-page .sh-big [data-sh=do]')].filter(vis).map(e => ((e.querySelector('b') || e).textContent || '').trim());
          o.tabs = [...document.querySelectorAll('#sh-top [data-sh=area]')].map(e => e.dataset.v); o.on = (document.querySelector('#sh-top [data-sh=area].on') || {}).dataset;
          o.cards = document.querySelectorAll('#td-class .td-bc').length;
          o.keyBtn = !!document.querySelector('#sh-top #skx-keyb');
          const av = document.querySelector('#sh-top [data-sh=me]'); if (av && vis(av)) { const r = av.getBoundingClientRect(), t = document.createRange(); t.selectNodeContents(av); const x = t.getBoundingClientRect(), tb = document.querySelector('#sh-top').getBoundingClientRect();
            o.av = { round: Math.abs(r.width - r.height) < 1 && parseFloat(getComputedStyle(av).borderTopLeftRadius) >= r.width / 2 - 1, centered: Math.abs((x.left + x.right) / 2 - (r.left + r.right) / 2) < 2 && Math.abs((x.top + x.bottom) / 2 - (r.top + r.bottom) / 2) < 2, inBar: r.bottom <= tb.bottom + 1 && r.top >= tb.top - 1 && tb.height < 80, text: av.textContent.trim() }; }
          const me = document.querySelector('#sh-me'); if (me && vis(me)) o.me = { h1: (document.querySelector('#sh-page h1') || {}).textContent || '', heads: [...me.querySelectorAll('.hub-k')].map(e => e.textContent.trim()), edit: me.querySelectorAll('[data-sh=do][data-k=yc],[data-sh=do][data-k=mycls]').length, mine: !!me.querySelector('[data-k=myles]'), msg: !!me.querySelector('[data-k=msg]'), out: !!document.querySelector('#sh-page .st-acts [data-sh=out].skx-btn'), on: !!document.querySelector('#sh-top [data-sh=me].on') };
          const g = document.querySelector('.st-gr'); if (g && vis(g)) { const c = getComputedStyle(g); o.grade = c.backgroundColor === 'rgb(255, 255, 255)' && parseFloat(c.borderTopWidth) >= 1; }
          return o;
        }, KEY);
      };
      for (const area of ['first', 'today', 'students', 'curriculum', 'reports', 'school', 'me']) {
        const o = await look(area), tag = 'staff look (' + nm + ', ' + area + ')';
        if (o.underlined.length) fails.push(tag + ': underlined words that do something should be buttons: ' + o.underlined.join(' | '));
        if (o.notKit.length) fails.push(tag + ': action buttons without the staff button look: ' + o.notKit.join(' | '));
        if (o.badTags.length) fails.push(tag + ': a color tag that is not one of the seven in the key: ' + o.badTags.join(' | '));
        if (o.tabEmoji.length) fails.push(tag + ': top bar tabs should be plain words: ' + o.tabEmoji.join(' | '));
        if (o.pills.length) fails.push(tag + ': choices should be pills (the picked one dark navy), not action buttons: ' + o.pills.join(' | '));
        if (o.numTags.length) fails.push(tag + ': the number squares should be color key tags: ' + o.numTags.join(' | '));
        if (area === 'first' && !(o.on && o.on.v === 'today')) fails.push(tag + ': the staff app should open on Today (got ' + JSON.stringify(o.on && o.on.v) + ')');
        if (o.tabs.includes('home') || new Set(o.tabs).size !== o.tabs.length) fails.push(tag + ': each place once in the top bar, and no Home beside Today (got ' + o.tabs.join(', ') + ')');
        if ((area === 'first' || area === 'today') && o.big.join('|') !== 'Start a class lesson|Assign work|My classes') fails.push(tag + ': Today should have three big buttons: Start a class lesson, Assign work, My classes (got ' + JSON.stringify(o.big) + ')');
        if ((area === 'first' || area === 'today') && !o.cards) fails.push(tag + ': Today should show a card per boy');
        if (!o.keyBtn) fails.push(tag + ': no "Color key" button in the top bar');
        if (area === 'curriculum') {   /* Teach (Moshe 2026-12-01): search, pills, key tags, Assign on each skill, every old tool kept */
          await pg.waitForTimeout(2500);
          const t = await pg.evaluate(() => { const W = document.getElementById('wt'); if (!W) return null; const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
            const pills = [...W.querySelectorAll('[data-wt=subj],[data-wt=grade],[data-wt=cls]')].filter(vis);
            return { find: !!document.getElementById('wt-q'), subj: W.querySelectorAll('[data-wt=subj]').length, grades: W.querySelectorAll('[data-wt=grade]').length,
              notPill: pills.filter(b => !b.classList.contains('skx-pill')).map(b => b.textContent.trim()),
              navy: pills.filter(b => b.classList.contains('on') && getComputedStyle(b).backgroundColor !== 'rgb(31, 42, 68)').map(b => b.textContent.trim()),
              rows: W.querySelectorAll('.wt-it [data-wt=sk]').length, asg: [...W.querySelectorAll('.wt-it [data-wt=asg]')].filter(b => b.classList.contains('skx-btn')).length,
              rowTags: W.querySelectorAll('.wt-it .wt-tags .skx-tag').length,
              top: ['yc', 'lib', 'see'].filter(k => !document.querySelector('#sh-page .st-acts [data-sh=do][data-k=' + k + ']')),
              side: ['lib', 'myles', 'map', 'cmap', 'lk', 'dept'].filter(k => !W.querySelector('.wt-side [data-sh=do][data-k=' + k + ']')),
              emoji: document.body.classList.contains('skx-noemoji') ? [...W.querySelectorAll('[data-wt=subj]')].filter(b => /[\u{1F300}-\u{1FAFF}]/u.test(b.innerText)).map(b => b.innerText.trim()) : [] }; });
          if (!t) fails.push(tag + ': the Teach page did not open');
          else {
            if (!t.find) fails.push(tag + ': no "Find a skill or lesson" search box');
            if (t.subj !== 4 || t.grades < 5) fails.push(tag + ': subject and grade pills missing (' + t.subj + ' subjects, ' + t.grades + ' grades)');
            if (t.notPill.length) fails.push(tag + ': subject, grade and class choices should be pills: ' + t.notPill.join(' | '));
            if (t.navy.length) fails.push(tag + ': the picked choice should be dark navy: ' + t.navy.join(' | '));
            if (!t.rows || t.asg < 1) fails.push(tag + ': the skills should be listed, each with an Assign button (' + t.rows + ' skills, ' + t.asg + ' Assign)');
            if (t.rows && t.rowTags < t.rows) fails.push(tag + ': every skill should show where the boys are with Color key tags');
            if (t.top.length) fails.push(tag + ': missing on top: ' + t.top.join(', '));
            if (t.side.length) fails.push(tag + ': a tool lost its place (side boxes): ' + t.side.join(', '));
            if (t.emoji.length) fails.push(tag + ': emojis should go with the NOEMOJI switch: ' + t.emoji.join(' | '));
            /* search: finds skills in every subject; a tap opens it at its grade */
            const sr = await pg.evaluate(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); const i = document.getElementById('wt-q'); i.value = 'fraction'; i.dispatchEvent(new Event('input', { bubbles: true })); await s(3000);
              const hits = document.querySelectorAll('#wt [data-wt=hit]').length, h = document.querySelector('#wt [data-wt=hit]'); if (!h) return { hits };
              const id = h.dataset.id; h.click(); await s(600); const open = document.querySelector('#wt .wt-it.open'); const out = { hits, opened: !!open && open.dataset.skill === id, cleared: document.getElementById('wt-q').value === '' };
              if (open) { const b = open.querySelector('.wt-det [data-mp=play]'); out.play = !!b && b.classList.contains('skx-btn'); } return out; });
            if (!sr.hits) fails.push(tag + ': searching "fraction" found no skill');
            else if (!sr.opened || !sr.cleared) fails.push(tag + ': tapping a search result should open that skill at its grade');
            else if (!sr.play) fails.push(tag + ': an opened skill should have "See it as a boy" as a plain button');
            await pg.evaluate(() => window.scrollTo(0, 0));
          }
        }
        if (area === 'students') {   /* Students (Moshe 2026-12-01, mock-up 4): one even row per boy, a Today tag by his name, one line of subject boxes; rows with more open straight down */
          await pg.waitForTimeout(800);
          const sr = await pg.evaluate(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); const rows = [...document.querySelectorAll('#st-list .sr')]; if (!rows.length) return null;
            const h = rows.map(r => Math.round(r.getBoundingClientRect().height)), out = { n: rows.length, even: Math.max(...h) - Math.min(...h) <= 2,
              tag: rows.filter(r => !r.querySelector('.sr-who .skx-tag')).length, box: [...document.querySelectorAll('#st-list .sr-box')].filter(b => !b.querySelector('.skx-pink')).length,
              moreBtn: rows.filter(r => !r.classList.contains('more') && getComputedStyle(r.querySelector('.sr-all')).visibility === 'visible').length, dark: !!document.getElementById('sh-selbar') };
            const m = document.querySelector('#st-list .sr.more'); out.more = !!m; if (!m) return out;
            const t = m.querySelector('.sr-tog'), sv = t.querySelector('svg').getBoundingClientRect(), tb = t.getBoundingClientRect();
            out.center = Math.abs(tb.x + tb.width / 2 - sv.x - sv.width / 2) < 1 && Math.abs(tb.y + tb.height / 2 - sv.y - sv.height / 2) < 1;
            const h0 = m.getBoundingClientRect().height, vis0 = [...m.querySelectorAll('.sr-box')].filter(b => b.getBoundingClientRect().bottom <= m.querySelector('.sr-subs').getBoundingClientRect().bottom + 1).length;
            t.click(); await s(100); const h1 = m.getBoundingClientRect().height, all = m.querySelectorAll('.sr-box').length, vis1 = [...m.querySelectorAll('.sr-box')].filter(b => b.getBoundingClientRect().bottom <= m.querySelector('.sr-subs').getBoundingClientRect().bottom + 1).length;
            out.opened = m.classList.contains('op') && h1 > h0 && vis1 === all && vis0 < all && t.getAttribute('aria-expanded') === 'true' && /Show less/.test(m.querySelector('.sr-all').textContent);
            m.querySelector('.sr-all').click(); await s(100); out.closed = !m.classList.contains('op') && Math.abs(m.getBoundingClientRect().height - h0) <= 1;
            const pk = document.querySelector('[data-st=pickmode]'); pk.click(); await s(200); const ck = document.querySelector('#st-list .sr-ck[data-st=pick]'); if (ck) { ck.click(); await s(150); }
            out.pickbar = !!document.querySelector('#sr-pickbar .sr-pb [data-st=lvmany].skx-btn') && !document.getElementById('sh-selbar');
            const pk2 = document.querySelector('[data-st=pickmode]'); pk2.click(); await s(200); return out; });
          if (!sr) fails.push(tag + ': no boy rows on Students');
          else {
            if (!sr.even) fails.push(tag + ': every closed boy row should be the same height');
            if (sr.tag) fails.push(tag + ': ' + sr.tag + ' boy row(s) without a Today tag by his name');
            if (sr.box) fails.push(tag + ': a subject box without its pink subject tag');
            if (sr.moreBtn) fails.push(tag + ': "All N subjects" shows on a row that has nothing more');
            if (!sr.more) fails.push(tag + ': the made-up boy with 5 subjects should have "All N subjects"');
            else { if (!sr.center) fails.push(tag + ': the arrow is not centered in its circle'); if (!sr.opened) fails.push(tag + ': the arrow should open his row straight down to every subject'); if (!sr.closed) fails.push(tag + ': "Show less" should close his row back to one line'); }
            if (!sr.pickbar) fails.push(tag + ': Pick several should show the white bar with plain buttons (not the dark bar)');
          }
        }
        if (!o.av || !o.av.round || !o.av.centered || !o.av.inBar || !/^[A-Z]{1,2}$|^Me$/.test(o.av.text)) fails.push(tag + ': the round initials button (My profile) should sit in the top bar, its letters centered: ' + JSON.stringify(o.av));
        if (area === 'me') {   /* My profile (Moshe 2026-12-01, basic mock-up): his name, My classes (Edit class), My work (My lessons, Messages), What I can see, Sign out; nothing new saved */
          const m = o.me;
          if (!m) fails.push(tag + ': the initials button should open My profile');
          else {
            if (!/Made-up/.test(m.h1)) fails.push(tag + ': My profile should show his name as the title, got "' + m.h1 + '"');
            if (['My classes', 'My work', 'What I can see'].some(x => !m.heads.some(h => h.toLowerCase() === x.toLowerCase()))) fails.push(tag + ': My profile should have My classes, My work and What I can see, got ' + m.heads.join(' | '));
            if (!m.edit) fails.push(tag + ': My classes should have Edit class (or Make a class when he has none)');
            if (!m.mine || !m.msg) fails.push(tag + ': My work should open My lessons and Messages');
            if (!m.out) fails.push(tag + ': My profile should have a Sign out button');
            if (!m.on) fails.push(tag + ': the initials button should look picked (dark navy) on My profile');
          }
        }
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
      { const ok = await pg.evaluate(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); const a = document.querySelector('#sh-top [data-sh=me]'); if (a) a.click(); await s(1200);
          const e = document.querySelector('#sh-me [data-sh=do][data-k=yc]'); if (!e) return document.querySelector('#sh-me [data-sh=do][data-k=mycls]') ? '' : 'no Edit class or Make a class button'; e.click(); await s(1500); const d = document.querySelector('#app aside.drawer'); const r = !!d && d.getBoundingClientRect().width > 0;
          const c = document.querySelector('#app aside.drawer [data-act=close]'); if (c) c.click(); await s(600); return r ? '' : 'Edit class did not open Your Classes'; });
        if (ok) fails.push('staff look (' + nm + ', My profile): ' + ok); }
      { /* Students → Classes (Moshe 2026-12-01): Boys / Classes pills; a card per class, the round arrow opens and closes its boys; only the staff look */
        try { S.call('crSaveClass', 'ss-staff', { name: 'Made-up Class', subject: 'Math', sids: ['TESTSS02', 'TESTSS05'] }); } catch (e) { fails.push('staff look (' + nm + ', Students → Classes): could not make a made-up class: ' + e); }   /* made here and removed below, so the other checks see the school as before */
        const r = await pg.evaluate(async KEYS => { const s = ms => new Promise(r => setTimeout(r, ms)); const t = document.querySelector('#sh-top [data-sh=area][data-v=students]'); if (t) t.click(); await s(1200);
          const v = document.querySelector('[data-scv=cls]'); if (!v) return 'no Classes pill on Students'; v.click(); await s(2500);
          const cards = document.querySelectorAll('#sc-body .sc-c[data-scid]'); if (!cards.length) { const e = document.querySelector('#sc-body .st-empty'); const ok = e && /no classes yet/i.test(e.textContent); document.querySelector('[data-scv=boys]').click(); await s(800); return ok ? '' : 'no class cards and no "You have no classes yet"'; }
          const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
          const odd = [...document.querySelectorAll('#sc-body button')].filter(b => vis(b) && !['skx-btn', 'skx-pill', 'skx-circ'].some(c => b.classList.contains(c))).map(b => b.textContent.trim().slice(0, 20));
          if (odd.length) return 'buttons that are not an action button, a pill or a circle: ' + odd.join(' | ');
          const bad = [...document.querySelectorAll('#sc-body .skx-tag')].filter(e => KEYS.filter(k => e.classList.contains(k)).length !== 1).map(e => e.textContent.trim()); if (bad.length) return 'tags not in the key: ' + bad.join(' | ');
          const on = document.querySelector('[data-scv=cls]'); if (!on || getComputedStyle(on).backgroundColor !== 'rgb(31, 42, 68)') return 'the picked pill (Classes) should be dark navy';
          const tog = cards[0].querySelector('.sc-tog'), n0 = cards[0].querySelectorAll('.sc-r [data-shb]').length; if (!tog || !n0) return 'the first class should open by itself, each boy with His page';
          const r = tog.getBoundingClientRect(), sv = tog.querySelector('svg').getBoundingClientRect(); if (Math.abs((r.left + r.right) / 2 - (sv.left + sv.right) / 2) > 1.5 || Math.abs((r.top + r.bottom) / 2 - (sv.top + sv.bottom) / 2) > 1.5) return 'the round arrow should sit centered in its circle';
          tog.click(); await s(400); const c2 = document.querySelector('#sc-body .sc-c[data-scid]'); if (c2.querySelectorAll('.sc-r').length) return 'the round arrow should close the class';
          c2.querySelector('.sc-tog').click(); await s(400); if (!document.querySelector('#sc-body .sc-c[data-scid] .sc-r')) return 'the round arrow should open the class again';
          document.querySelector('[data-scv=boys]').click(); await s(800); return document.querySelector('#st-list') ? '' : 'the Boys pill should bring back the boys list'; }, KEY);
        try { (S.call('crClasses', 'ss-staff').classes || []).filter(c => c.name === 'Made-up Class').forEach(c => S.call('crDeleteClass', 'ss-staff', c.id)); } catch (e) {}
        if (r) fails.push('staff look (' + nm + ', Students → Classes): ' + r); }
      await pg.evaluate(() => { const b = document.querySelector('#sh-top [data-sh=area][data-v=today]'); if (b) b.click(); }); await pg.waitForTimeout(1200);
      await panel('[data-sh=do][data-k=yc]', 'Your Classes & Bucket');
      await panel('#app aside.drawer [data-yc=bkt]', 'Bucket'); await panel('#app aside.drawer [data-yc=bgrp]', 'Bucket, a group picked'); await panel('#app aside.drawer [data-yc=cancel]', 'Your Classes & Bucket again');
      await panel('#app aside.drawer [data-yc=acc]', 'Who gets what'); await panel('#app aside.drawer [data-yc=newrule]', 'New opening time');
      await pg.evaluate(() => { const b = document.querySelector('#app aside.drawer [data-act=close]'); if (b) b.click(); }); await pg.waitForTimeout(600);
      /* every other panel and pop-up (Moshe 2026-12-01): Staff accounts, Store orders, Grades and class lists, Families & access: only the action button, pills and circles */
      for (const [k, name] of [['staff', 'Staff accounts'], ['store', 'Store orders'], ['classes', 'Grades and class lists'], ['famall', 'Families & access'], ['msg', 'Messages']]) {
        const o = await pg.evaluate(async k => { const s = ms => new Promise(r => setTimeout(r, ms)); if (!window.SH) return null; window.SH.run(k); await s(1500);
          const d = document.querySelector('#app aside.drawer.skx-gen,#giPg.skx-gen,#sh-dlg .box.skx-gen'); if (!d) return { none: 1 };
          const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
          const odd = [...d.querySelectorAll('button')].filter(b => vis(b) && !b.closest('.sxpick,.ycpick') && !b.classList.contains('opt') && !['skx-btn', 'skx-pill', 'skx-circ'].some(c => b.classList.contains(c))).map(b => b.textContent.trim().slice(0, 30));
          const under = [...d.querySelectorAll('button,a')].filter(b => vis(b) && /underline/.test(getComputedStyle(b).textDecorationLine)).map(b => b.textContent.trim().slice(0, 30));
          ['#app aside.drawer [data-act=close]', '#app aside.drawer [data-sy=close]', '[data-gi=close]', '#sh-dlg [data-shfam=close]'].forEach(q => { const x = document.querySelector(q); if (x) x.click(); }); await s(500);
          return { odd, under }; }, k);
        const tag = 'staff look (' + nm + ', ' + name + ')';
        if (!o || o.none) { fails.push(tag + ': the panel did not open on the staff look'); continue; }
        if (o.odd.length) fails.push(tag + ': buttons that are not an action button, a pill or a circle: ' + o.odd.join(' | '));
        if (o.under.length) fails.push(tag + ': underlined words that do something: ' + o.under.join(' | '));
      }
      /* Walk-around, This week and the two grids (Moshe 2026-12-01): only the action button, pills and circles; grid squares only in the key colors */
      const KEYBG = ['rgb(231, 246, 238)', 'rgb(232, 240, 254)', 'rgb(253, 236, 236)', 'rgb(241, 243, 246)'];
      for (const [k, name] of [['now', 'Walk-around'], ['wk', 'This week'], ['gs', 'General Studies grid'], ['lkt', 'Limudei Kodesh grid']]) {
        const o = await pg.evaluate(async ([k, KEYBG]) => { const s = ms => new Promise(r => setTimeout(r, ms)); if (!window.SH) return null; window.SH.run(k); await s(1800);
          const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('aside.drawer,#sh-dlg,#sh-top'); };
          const odd = [...document.querySelectorAll('#app button,#sh-back button')].filter(b => vis(b) && !b.closest('table') && !['skx-btn', 'skx-pill', 'skx-circ'].some(c => b.classList.contains(c)) && !(b.matches('.sl-b .nm'))).map(b => b.textContent.trim().slice(0, 30));
          const sq = [...document.querySelectorAll('#app .sq,#app .sp-sq')].filter(e => vis(e) && !KEYBG.includes(getComputedStyle(e).backgroundColor)).length;
          const bk = document.querySelector('#sh-back [data-sh=back]'); if (bk) bk.click(); await s(500);
          return { odd: [...new Set(odd)], sq }; }, [k, KEYBG]);
        const tag = 'staff look (' + nm + ', ' + name + ')';
        if (!o) { fails.push(tag + ': could not open'); continue; }
        if (o.odd.length) fails.push(tag + ': buttons that are not an action button, a pill or a circle: ' + o.odd.join(' | '));
        if (o.sq) fails.push(tag + ': ' + o.sq + ' grid squares not in the Color key colors');
      }
      /* his page (the boy's card as a full page): plain buttons, circles, key tags only; the back circle closes it */
      const hp = await pg.evaluate(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); const id = (document.querySelector('[data-shb]') || {}).dataset; if (!id || !window.SH) return { none: 1 };
        window.SH.boy(id.shb); await s(500); const d = document.querySelector('#sh-dlg.boyp'); if (!d) return { open: false };
        const m = d.querySelector('[data-hp=more]'); if (m) { m.click(); await s(200); } const u = d.querySelector('[data-hp=sub]'); if (u) { u.click(); await s(200); }
        const dd = document.querySelector('#sh-dlg.boyp'), bs = [...dd.querySelectorAll('button')];
        const odd = bs.filter(b => !['skx-btn', 'skx-circ', 'hp-row'].some(c => b.classList.contains(c))).map(b => b.textContent.trim().slice(0, 30));
        const tags = [...dd.querySelectorAll('.skx-tag')].filter(t => !/skx-(red|yellow|green|blue|gray|pink|violet)\b/.test(t.className)).length;
        const more = !!dd.querySelector('[data-bc=shout]') && !!dd.querySelector('[data-bc=rep]'), about = dd.querySelectorAll('.hp-row').length;
        dd.querySelector('[data-st=close]').click(); await s(300); return { open: true, odd, tags, more, about, closed: !document.querySelector('#sh-dlg') }; });
      if (!hp.none) { const tag = 'staff look (' + nm + ', his page)';
        if (!hp.open) fails.push(tag + ': tapping a boy should open his page');
        else { if (hp.odd.length) fails.push(tag + ': buttons not on the staff look: ' + hp.odd.join(' | ')); if (hp.tags) fails.push(tag + ': a tag that is not a Color key color');
          if (!hp.more) fails.push(tag + ': More should hold Send a shout-out and Parent report'); if (hp.about < 8) fails.push(tag + ': About him should list every row of the old "More about him" (got ' + hp.about + ')');
          if (!hp.closed) fails.push(tag + ': the back circle should close his page'); } }
      const key = await pg.evaluate(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); const b = document.getElementById('skx-keyb'); if (!b) return {}; b.click(); await s(400);
        const k = document.getElementById('skx-key'), rows = k ? k.querySelectorAll('.skx-tag').length : 0; document.body.click(); await s(300); return { open: !!k, rows, closed: !document.getElementById('skx-key') }; });
      if (!key.open || key.rows < 7 || !key.closed) fails.push('staff look (' + nm + '): the Color key should open with the seven colors and close with a tap outside (got ' + JSON.stringify(key) + ')');
      if (!fails.length) oks.push('staff look (' + nm + '): Today (one page, three big buttons), Students, Teach, Reports, School, the pop-up panels, Staff accounts, Store orders, Grades and class lists, Families & access, Messages, Walk-around, This week, the two grids: no underlined actions, one button look, pill choices, only the seven key colors, plain-word tabs, a Color key that opens and closes, the grade in its white box');
    } catch (e) { fails.push('staff look (' + nm + '): could not run: ' + String(e && e.message || e).slice(0, 200)); }
    try { ctx && await ctx.close(); } catch (e) {}
  }
  return { fails, oks };
};
