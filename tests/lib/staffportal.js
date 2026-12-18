/* THE STAFF PORTAL, every tool (ONE DOOR, HoS approval 2026-12-01, docs/ONE-DOOR.md). It replaces staffcard.js and stafflook.js, which
   tested the classic staff screen (deleted 2026-12-02). On the real staff page + real server code, MADE-UP boys only, at 1366x768:
   - the portal opens by itself for a signed-in staff member (no classic screen underneath, no "Tashbar Learning" back tile);
   - every tool in the portal menu opens its own portal page (never the classic screen) with no page error and no failed server call;
   - Sign out ends the session.
   Returns { fails: [...], oks: [...] }. */
const H = require('./staffscreens.js');
module.exports = async function staffPortal(browser) {
  const fails = [], oks = []; let ctx;
  try {
    const S = await H.staffPage({ browser, width: 1366, wait: 5000 }); ctx = S.ctx; const pg = S.pg;
    const shown = await pg.evaluate(() => { const t = document.getElementById('tp'); return !!t && getComputedStyle(t).display !== 'none'; });
    if (!shown) fails.push('staff portal: it did not open by itself for a signed-in staff member');
    const old = await pg.evaluate(() => ({ back: !!document.getElementById('tpBack'), sh: !!window.SH, top: !!document.getElementById('sh-top') }));
    if (old.back || old.sh || old.top) fails.push('staff portal: a piece of the deleted classic staff screen is still on the page (' + JSON.stringify(old) + ')');
    const list = await pg.evaluate(() => { const src = [...document.scripts].map(s => s.textContent).join('\n'); const m = src.match(/'page:[a-z]+'/g) || []; return [...new Set(m.map(x => x.slice(6, -1)))]; });
    let opened = 0;
    for (const k of list) {
      const before = S.errs.length;
      const ok = await pg.evaluate(k => { const ix = TL_PORTAL.kit.toolIx('page:' + k); if (ix < 0) return false; const b = document.createElement('button'); b.setAttribute('data-tool', String(ix)); b.hidden = true; document.getElementById('tp').appendChild(b); b.click(); b.remove(); return true; }, k);
      if (!ok) continue;
      await pg.waitForTimeout(1500);
      const st = await pg.evaluate(() => ({ view: TL_PORTAL.kit.P.view, text: (document.getElementById('tpM') || {}).innerText || '' }));
      if (st.view !== k) fails.push('staff portal: the tool page:' + k + ' did not open its page (view is "' + st.view + '")');
      else if (st.text.trim().length < 20) fails.push('staff portal: page:' + k + ' opened empty');
      else opened++;
      S.errs.slice(before).forEach(e => fails.push('staff portal page:' + k + ': ' + e));
    }
    await pg.setViewportSize({ width: 800, height: 600 });
    try {
      const more = pg.locator('#tpNav [data-m="more"]');
      await more.waitFor({ timeout: 3000 });
      const r=await more.boundingBox();
      if(!r || r.x+r.width>800) fails.push('staff portal: More is clipped on the short Chromebook');
      await more.click();
      await pg.locator('#tpMM [data-m="admin"]').waitFor({timeout:3000});
      await pg.locator('#tpMM [data-m="review"]').waitFor({timeout:3000});
      await pg.locator('#tpMM [data-m="admin"]').click();
      if((await more.getAttribute('aria-expanded'))!=='true') fails.push('staff portal: More does not reflect the open Administration menu');
      await pg.keyboard.press('Escape');
      if(!(await more.evaluate(b=>document.activeElement===b))) fails.push('staff portal: Escape did not return to More');
    } catch(e) { fails.push('staff portal: 800px menu overflow check: '+String(e.message).slice(0,190)); }
    (await pg.evaluate(() => window.__srvErr || [])).forEach(e => fails.push('staff portal: server call failed: ' + e));
    const out = await pg.evaluate(() => { let went = ''; window.open = u => { went = String(u); return null; };   /* Sign out goes back to the sign-in screen; caught here so the page stays */
      const b = document.querySelector('#tp [data-out]'); if (b) b.click(); let s = 'x'; try { s = sessionStorage.getItem('tl-session'); } catch (e) {} return { s, went }; });
    if (out.s) fails.push('staff portal: Sign out did not end the session');
    if (!fails.length) oks.push('staff portal: opens by itself, ' + opened + ' tools each open their own page with no error and no failed server call, nothing of the classic screen left, Sign out ends the session');
  } catch (e) { fails.push('staff portal test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  if (ctx) await ctx.close();
  return { fails, oks };
};
