/* THE NEW SHELL's kit (src/ShellKit.html, docs/SHELL-CONTRACT.md), on the boy page:
   - every new shell file loaded (no page error), window.SHK is there;
   - a place's tile is the button kit's tile and carries its class-lock door;
   - a full page has exactly one house (top left), only kit buttons, and the house closes it; the clock and his money on every page;
   - a pop-up has exactly one round x (top right), only kit buttons; outside tap and Escape close it;
   - a flight leaves nothing behind (tap skips it), so nothing is drawn at rest.
   Restores the page afterwards. */
module.exports.page = async function (pg) {
  const fails = [], oks = [];
  /* DELETED, NOT HIDDEN (HoS 2026-12-02: "delete all the old cycles, all the old ideas ... so that they don't keep on popping up"): none of
     the old boxes or old ideas may come back into the boys' code */
  { const fs = require('fs'), gone = /function (welcome|vHub|journeyHTML|p3Full|p3LevelUp|p3QuestParty|p3Mystery|p3Replay|p3Shabbos|p3Quest|breakCard|tlFindLevel|guideTag|morning)\(/;
    ['Guides', 'TalkRebbe', 'DailyPath', 'PathfinderGo'].forEach(f => { if (fs.existsSync('src/' + f + '.html')) fails.push('new shell kit: the deleted old file src/' + f + '.html is back'); });
    fs.readdirSync('src').filter(f => /\.html$/.test(f)).forEach(f => { const m = gone.exec(fs.readFileSync('src/' + f, 'utf8')); if (m) fails.push('new shell kit: the deleted old box or idea "' + m[1] + '" is back in src/' + f); }); }
  /* every shell file's styling has its own name (2026-12-02: ShProfile and ShPlaces both used "shp-css", so whichever page opened second had no styling at all) */
  { const fs = require('fs'), seen = {};
    fs.readdirSync('src').filter(f => /^(Sh[A-Za-z]*|ShellKit|ChumashPage|Portal[A-Za-z]*)\.html$/.test(f)).forEach(f => { const t = fs.readFileSync('src/' + f, 'utf8'), re = /s\.id='([a-z0-9-]+-css)'/g; let m; const mine = new Set();
      while ((m = re.exec(t))) mine.add(m[1]); mine.forEach(id => { (seen[id] = seen[id] || []).push(f); }); });
    Object.keys(seen).filter(id => seen[id].length > 1).forEach(id => fails.push('new shell kit: two files use the same styling name "' + id + '" (' + seen[id].join(', ') + '): whichever page opens second has no styling')); }
  const o = await pg.evaluate(async () => {
    const sleep = ms => new Promise(r => setTimeout(r, ms)), o = {};
    const K = window.SHK; o.kit = !!K; if (!K) return o;
    const onlyKit = el => [...el.querySelectorAll('button')].every(b => b.classList.contains('tlk'));
    K.place({ id: 'zz-test', name: 'Made-up place', world: 'k', icon: 'ycw-ic-work', door: 'store', order: 99, sub: 'for the test', open: () => K.page({ id: 'zz-test', world: 'k', scene: 'ycw-k-hall', title: 'Made-up place', icon: 'ycw-ic-work', body: '<div class="shk-card"><p>Hello</p>' + window.TLK.main('Start', 'data-zz="go"') + '</div>' }) });
    const t = document.createElement('div'); t.innerHTML = K.tile('zz-test'); const b = t.firstElementChild;
    o.tile = !!(b && b.classList.contains('tlk') && b.classList.contains('tlk-tile') && b.getAttribute('data-shdoor') === 'store' && b.getAttribute('data-shgo') === 'zz-test');
    o.listed = K.places('k').some(d => d.id === 'zz-test');
    document.body.appendChild(t); b.focus(); b.click(); await sleep(60);
    const pgEl = document.getElementById('shk-zz-test');
    o.pageOpen = !!pgEl; if (pgEl) { const h = pgEl.querySelectorAll('.tlk-home'); o.houses = h.length; const r = h[0] && h[0].getBoundingClientRect(); o.houseTL = !!(r && r.left < 220 && r.top < 90); o.pageKit = onlyKit(pgEl); o.mains = pgEl.querySelectorAll('.tlk-main').length; o.cap = pgEl.querySelectorAll('.shk-top .shk-cap .shk-clock').length === 1 && pgEl.querySelectorAll('.shk-top .shk-cap .shk-cash').length === 1; h[0] && h[0].click(); await sleep(60); }
    o.pageClosed = !document.getElementById('shk-zz-test'); o.restored = document.activeElement===b;
    b.focus(); K.page({id:'zz-keyboard', title:'Keyboard page',body:TLK.main('Keep going','data-zz="next"')});
    const keypage=document.getElementById('shk-zz-keyboard'), first=keypage.querySelector('.tlk-home'), last=keypage.querySelector('.tlk-main');
    o.active = document.activeElement===keypage;
    last.focus(); document.dispatchEvent(new KeyboardEvent('keydown',{key:'Tab',cancelable:true}));
    o.wrap = document.activeElement===first;
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Tab',shiftKey:true,cancelable:true}));
    o.wrapBack = document.activeElement===last;
    K.pop({id:'zz-keys-pop',title:'Keyboard pop-up'});
    o.nestedFocus=keypage!==document.activeElement&&document.activeElement.closest('#shk-zz-keys-pop')!==null;
    K.close('zz-keys-pop','x'); o.nestedRestore=document.activeElement===last;
    K.close('zz-keyboard','x'); o.secondRestore=document.activeElement===b; t.remove();
    /* THE CLOCK AND HIS MONEY ON EVERY PAGE (HoS 2026-12-02): also on a page that asks for no money */
    K.page({ id: 'zz-nocash', world: 'k', title: 'Made-up page', cash: false, body: '<p>Hi</p>' }); await sleep(30); { const e = document.getElementById('shk-zz-nocash'); o.capAlways = !!e && e.querySelectorAll('.shk-cap .shk-clock').length === 1 && e.querySelectorAll('.shk-cap .shk-cash').length === 1; K.close('zz-nocash', 'x'); await sleep(20); }
    let closed = '';
    K.pop({ id: 'zz-pop', world: 'c', title: 'Made-up pop-up', icon: '⭐', body: '<p>Hi</p>' + window.TLK.quiet('Not now', 'data-zz="no"'), onClose: how => { closed = how; } });
    const pp = document.getElementById('shk-zz-pop'); o.popOpen = !!pp;
    if (pp) { const x = pp.querySelectorAll('.tlk-x'); o.xs = x.length; const r = x[0] && x[0].getBoundingClientRect(), c = pp.querySelector('.shk-card').getBoundingClientRect(); o.xTR = !!(r && r.left > c.left + c.width / 2 && r.top < c.top + 80); o.popKit = onlyKit(pp); }
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await sleep(30); o.escClosed = !document.getElementById('shk-zz-pop') && closed === 'x';
    K.pop({ id: 'zz-pop', title: 'Again' }); const sc = document.querySelector('#shk-zz-pop .shk-scrim'); sc && sc.click(); await sleep(30); o.outClosed = !document.getElementById('shk-zz-pop');
    document.querySelectorAll('.shk-fly').forEach(x => x.remove());   /* a landing flight left by an earlier test on the same page */
    let opened = 0; K.fly('c', () => { opened++; }, { force: true, full: true }); o.flyOpenedFirst = opened === 1; await sleep(80);
    const f = document.querySelector('.shk-fly'); o.flyShown = !!f; f && f.click(); await sleep(500); o.flyGone = !!f && !document.body.contains(f);   /* the flight he tapped is gone */
    /* FAST MOVES: once he has flown into a world today, the next move there has no flight; the new page fades in and takes taps at once */
    try { localStorage.setItem('shk-flown-c-' + new Date().toDateString(), '1'); } catch (e) {}
    K.page({ id: 'zz-fast', world: 'c', title: 'Fast' }); K.fly('c', () => {}, { force: true }); await sleep(30);
    o.fastNoFly = !document.querySelector('.shk-fly'); const fp = document.getElementById('shk-zz-fast'); o.fastFade = !!fp && fp.classList.contains('shk-in'); K.close('zz-fast');
    o.workDone = typeof K.workDone === 'function' && [true, false, null].includes(K.workDone()); K.unplace('zz-test'); o.unlisted = !K.places().some(d => d.id === 'zz-test'); o.left = K.open.length;
    return o;
  });
  const chk = (c, m) => { if (!c) fails.push('new shell kit: ' + m + ' (got ' + JSON.stringify(o) + ')'); };
  chk(o.fastNoFly && o.fastFade, 'a second move into a world the same day has no 2-second flight; the page fades in at once');
  chk(o.kit, 'window.SHK is missing (src/ShellKit.html did not load)');
  if (o.kit) {
    chk(o.tile && o.listed, "a place's tile is the kit's tlk-tile with its door (data-shdoor) and is listed");
    chk(o.pageOpen && o.houses === 1 && o.houseTL && o.pageKit && o.mains <= 1, 'a full page has one house top left, at most one main button, only kit buttons');
    chk(o.pageClosed && o.restored, 'the house closes the page and returns focus to its opener');
    chk(o.active&&o.wrap&&o.wrapBack&&o.nestedFocus&&o.nestedRestore&&o.secondRestore, 'keyboard focus stays in the top shell and returns to the actual opener on close');
    chk(o.cap && o.capAlways, 'every page has the clock and his money in one capsule at the top (HoS 2026-12-02: "the money should be on every page"), also a page that asks for no money');
    chk(o.popOpen && o.xs === 1 && o.xTR && o.popKit, 'a pop-up has one round x top right and only kit buttons');
    chk(o.escClosed && o.outClosed, 'Escape and a tap outside close a pop-up');
    chk(o.flyOpenedFirst && o.flyShown && o.flyGone, 'a flight opens the place at once, shows, and leaves nothing behind when tapped');
    chk(o.workDone, 'SHK.workDone() answers true, false or null (the shared "his work is done" signal)');
    chk(o.unlisted && o.left === 0, 'the test place is gone and no page is left open');
  }
  if (!fails.length) oks.push('new shell kit: tiles are the kit\'s with their class-lock door; a page has one house top left, a pop-up one x top right (Escape and outside tap close it); only kit buttons; a flight leaves nothing behind');
  return { fails, oks };
};
