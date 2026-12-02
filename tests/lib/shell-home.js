/* THE NEW SHELL's home (src/ShHome.html, docs/SHELL-OVERHAUL.md step 1) on the boy page, as a made-up grade 5 boy (the switch is on: every boy grade 2 and up):
   - the Great Terrace shows on the home tab: his greeting, ONE clock-and-money capsule, one Sign out, no tour tool; HIS DAY (My work merged in,
     HoS 2026-12-02): today's stones and the ONE gold Start (today's lesson, SHK.workNow), then exactly four doors (Learn, Money, Me, Play:
     docs/ONE-DOOR.md); every button is the kit's; every place tile carries its class-lock door;
   - the switch: a boy who is not a TEST- boy does not see it while SH_LIVE is 'test'; grade 1 never sees it; a class lock hides it;
   - Free time flies him up to the Golden City: the Game Pavilion, the Store and the Canteen, and one house back home;
   - a stand-in place opens today's screen (My money opens the money page) and the home comes back when he goes home.
   Restores the page afterwards. */
module.exports.page = async function (pg, map) {
  const fails = [], oks = [];
  const o = await pg.evaluate(async (map) => {
    const sleep = ms => new Promise(r => setTimeout(r, ms)), o = {};
    if (!window.SHK || !window.SH_SYNC) { o.missing = true; return o; }
    const map0 = window.TL_MAP; if (!window.TL_MAP && map) window.TL_MAP = JSON.parse(JSON.stringify(map)); if (!window.TL_MAP) { o.noMap = true; return o; }
    window.TL_MAP = Object.assign({}, window.TL_MAP, { sid: A.st.id });   /* his own map (the shell checks it is his) */
    const keep = { grade: TL_MAP.grade, id: A.st.id, tab: GM.tab, live: window.SH_LIVE };
    const home = () => document.getElementById('sh-home');
    const goHome = async () => { const b = document.createElement('button'); b.setAttribute('data-gmnav', 'home'); b.style.display = 'none'; document.body.appendChild(b); b.click(); b.remove(); await sleep(80); };
    try {
      TL_MAP.grade = 5; window.SH_LIVE = 'on';
      /* start from a clean home: no pop-up or lesson left open by an earlier test, nothing locked */
      const cls0 = ['k1-home', 'tm-on', 'yc-lock'].filter(c => document.body.classList.contains(c)); cls0.forEach(c => document.body.classList.remove(c)); o.leftCls = cls0;
      o.leftOv = !!A.overlay; A.overlay = null; o.leftView = A.view; A.view = 'hub'; A.play = null; SHK.closeAll();
      await goHome(); try { render(); } catch (e) {} await sleep(60); SH_SYNC();
      if (!home()) o.why = { live: window.SH_LIVE, on: SHK.on(), view: A.view, ov: !!A.overlay, tab: window.GM && GM.tab, gmOn: document.body.classList.contains('gm-on'), kit: !!window.TLK, body: document.body.className.slice(0, 200) };
      const h = home(); o.shown = !!h;
      if (h) {
        const btns = [...h.querySelectorAll('button')]; o.allKit = btns.every(b => b.classList.contains('tlk'));
        o.money = h.querySelectorAll('.sh-top .sh-me .shk-cap .shk-cash').length; o.clock = h.querySelectorAll('.sh-top .sh-me .shk-cap .shk-clock').length; o.out = h.querySelectorAll('[data-gm="pfout"]').length; o.tour = h.querySelectorAll('[data-gm="pftour"]').length;
        const tiles = [...h.querySelectorAll('.shk-tile')].filter(b => !b.hasAttribute('data-shrebbe')); o.first = tiles[0] && tiles[0].getAttribute('data-shgo');
        o.days = h.querySelectorAll('.sh-day').length; o.stones = h.querySelectorAll('.sh-day .sh-stone').length; o.mains = h.querySelectorAll('.tlk-main').length; o.city = h.querySelectorAll('[data-shgo="city"]').length; o.tiles = tiles.length; o.work = h.querySelectorAll('[data-shgo="work"]').length;
        /* ONE DOOR (docs/ONE-DOOR.md): under his day, exactly four doors, in this order */
        o.labels = tiles.map(b => (b.querySelector('b,.shk-tlab') || b).textContent.trim()).join(' | ');
        const need = { bank: 'store', profile: 'profile' }; o.doors = Object.keys(need).every(k => { const t = h.querySelector(`[data-shgo="${k}"]`); return t && t.getAttribute('data-shdoor') === need[k]; });
        /* one route to each thing (HoS 2026-12-01, docs/SHELL-ROUTES-AUDIT.md): the Trophy Hall lives in My profile, not on the home; Start opens today's lesson at once */
        o.noTrophies = !h.querySelector('[data-shgo="trophies"]');  const st = h.querySelector('.sh-day .tlk-main'); o.startNow = !st || (st.getAttribute('data-shnow') || '') === ((SHK.workNow && SHK.workNow()) || '') && !!st.getAttribute('data-shnow');
        const sig0 = h.innerHTML; SH_SYNC(); o.quiet = h.innerHTML === sig0;
        o.deleted = typeof window.welcome !== 'function' && typeof window.vHub !== 'function' && typeof window.journeyHTML !== 'function';   /* DELETED, not hidden (HoS 2026-12-02: "I need things actually deleted, not just covered up") */
      }
      const sid = TL_MAP.sid; window.SH_LIVE = 'test'; A.st.id = 'X-01'; TL_MAP.sid = 'X-01'; o.onForReal = SHK.on(); SH_SYNC(); o.hiddenForReal = o.onForReal && !home(); A.st.id = keep.id; TL_MAP.sid = sid; window.SH_LIVE = 'on';
      TL_MAP.grade = 1; SH_SYNC(); o.hiddenK1 = !home(); TL_MAP.grade = 5;
      document.body.classList.add('yc-lock'); SH_SYNC(); o.hiddenLock = !home(); document.body.classList.remove('yc-lock'); SH_SYNC();
      SHK.go('city'); await sleep(120); const c = document.getElementById('shk-city');
      o.cityOpen = !!c; if (c) { o.cityTiles = [...c.querySelectorAll('[data-shgo]')].map(b => b.getAttribute('data-shgo')).sort().join(','); o.cityHouse = c.querySelectorAll('.tlk-home').length; o.cityKit = [...c.querySelectorAll('button')].every(b => b.classList.contains('tlk')); c.querySelector('.tlk-home').click(); await sleep(120); }
      o.cityClosed = !document.getElementById('shk-city');
      document.querySelectorAll('.shk-fly').forEach(f => f.click()); await sleep(400);
      const bank = home() && home().querySelector('[data-shgo="bank"]'); if (bank) { bank.click(); await sleep(150); }
      o.bankTab = GM.tab; o.bankNew = !!document.getElementById('shk-bank'); o.bankHidesHome = o.bankNew || !home();   /* a stand-in opens today's money page; the rebuilt place (workstream A) opens its own page over the home */
      if (o.bankNew) { SHK.closeAll(); document.querySelectorAll('.shk-fly').forEach(f => f.remove()); }
      document.querySelectorAll('.shk-fly').forEach(f => f.click()); await sleep(400);
      await goHome(); o.backHome = !!home();
      /* a lesson he leaves (or finishes) lands back on the Great Terrace, never the old map home (docs/SHELL-AND-LESSONS.md, the way out) */
      const lid = Object.keys(BANK_ALL).find(id => /^MATH\./.test(id) && BANK_ALL[id].name);
      if (lid) { GM.tab = 'map'; GM.sig = ''; try { startMission('MATH', lid, 'skill'); } catch (e) {} await sleep(300); o.inLesson = A.view === 'play'; { const pf = document.getElementById('pf-cf'); if (pf) pf.remove(); }
        { const q = document.createElement('button'); q.setAttribute('data-act', 'quit-yes'); q.style.display = 'none'; document.body.appendChild(q); q.click(); q.remove(); } await sleep(200); SH_SYNC();
        o.landTab = GM.tab; o.landHome = !!home(); o.landFly = !!document.querySelector('.shk-fly'); document.querySelectorAll('.shk-fly').forEach(f => f.remove()); }
    } finally {
      SHK.closeAll(); TL_MAP.grade = keep.grade; A.st.id = keep.id; window.SH_LIVE = keep.live; GM.tab = keep.tab || 'home'; document.querySelectorAll('.shk-fly').forEach(f => f.remove());
      window.SH_LIVE = 'off'; try { render(); } catch (e) {} SH_SYNC(); o.leftOver = !!home(); window.SH_LIVE = keep.live; window.TL_MAP = map0; try { render(); } catch (e) {}
    }
    return o;
  }, map || null);
  const chk = (c, m) => { if (!c) fails.push('new shell home: ' + m + ' (got ' + JSON.stringify(o) + ')'); };
  chk(!o.noMap, 'no map to test with');
  chk(!o.missing, 'SHK or SH_SYNC is missing (src/ShellKit.html / src/ShHome.html did not load)');
  if (!o.missing) {
    chk(o.shown && o.allKit, 'the Great Terrace shows for a grade 5 TEST boy on the home tab, with only kit buttons');
    chk(o.money === 1 && o.clock === 1 && o.out === 1 && o.tour === 0, 'one clock-and-money capsule at the top (HoS 2026-12-02: the clock and the money on every page), one Sign out, and no tour tool (the button tour lives in Me only)');
    chk(o.days === 1 && o.stones >= 2 && o.mains <= 1 && o.work === 0, 'his day is on the home (My work merged in): today\'s stones, at most one gold button, no My work door');
    chk(o.first === 'map' && o.city === 1 && o.tiles === 4 && o.labels === 'Learn | Money | Me | Play', 'one door (docs/ONE-DOOR.md): exactly four doors under his day: Learn, Money, Me, Play (got ' + o.labels + ')');
    chk(o.doors, 'every place tile carries its class-lock door');
    chk(o.noTrophies, 'the Trophy Hall is not on the home (it lives in My profile)');
    chk(o.startNow, 'the home\'s one Start opens today\'s lesson at once (SHK.workNow)');
    chk(o.quiet, 'drawing again with nothing changed changes nothing');
    chk(o.deleted, 'the old Welcome back box, the old hub page and the old journey map are deleted from the page (they came back once when a file that hid them was cut)');
    chk(o.hiddenForReal && o.hiddenK1 && o.hiddenLock, 'with the switch on test only TEST- boys see it; never grade 1; never during a class lock');
    chk(o.cityOpen && o.cityHouse === 1 && o.cityKit && o.cityTiles === 'canteen,games,store' && o.cityClosed, 'Free time flies him to the Golden City: the Game Pavilion, the Store and the Canteen (only there), one house that brings him home (got ' + o.cityTiles + ')');
    chk((o.bankTab === 'money' || o.bankNew) && o.bankHidesHome && o.backHome, "My money opens (today's money page, or the rebuilt Treasury), and the home comes back when he goes home");
    chk(!o.inLesson || (o.landHome && o.landFly), 'leaving a lesson lands on the Great Terrace with a short flight (the old map is deleted)');
    chk(!o.leftOver, 'the page is restored afterwards');
  }
  if (!fails.length) oks.push('new shell home: the Great Terrace for every boy grade 2 and up: his day (stones, one Start), the clock and his money, four doors (Learn, Money, Me, Play) with their class-lock doors, Free time to the Golden City (Pavilion, Store, Canteen), kit buttons only; hidden for K-1 and during a class lock (and for non-TEST boys when the switch is on test); stand-ins open today\'s screens');
  return { fails, oks };
};
