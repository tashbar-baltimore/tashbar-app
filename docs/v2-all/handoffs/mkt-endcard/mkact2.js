  async function act(pg, e, wrong) {
    /* the keypad (M5-REV1): he types the number, or the time as digits */
    const pad = e.kind === 'count' || e.kind === 'diff' || e.kind === 'rread' || e.kind === 'rdiff' || e.kind === 'tread' || e.kind === 'jug' || ((e.kind === 'graph' || e.kind === 'bar') && e.q !== 'most' && e.q !== 'fewest' && e.q !== 'set');
    if (pad) { const v = e.kind === 'tread' ? T(wrong ? e.h % 12 + 1 : e.h, e.m).replace(':', '') : String(wrong ? e.n + 1 : e.n);
      for (const d of v) await PRESS(pg, '.mk-key[data-k="' + d + '"]'); return PRESS(pg, '#padok'); }
    if (e.kind === 'smake') { const n = wrong ? (e.n < 8 ? e.n + 1 : e.n - 1) : e.n; for (let i = 3; i < n; i++) await PRESS(pg, '#cmore'); return PRESS(pg, '#mkok'); }
    if (e.kind === 'jugfill') { const n = wrong ? e.n + 1 : e.n; for (let i = 0; i < n; i++) await PRESS(pg, '#jmore'); return PRESS(pg, '#jok'); }
    if (e.kind === 'jugmore') { const o = ['0', '1', 'same'].find(i => B.judge(e, i).ok === !wrong); return PRESS(pg, '.mk-pick[data-v="' + o + '"]'); }
    if (e.kind === 'heavy') { return PRESS(pg, '.mk-pick[data-v="' + (wrong ? (e.right + 1) % 3 : e.right) + '"]'); }
    if (e.kind === 'len') { const t = e.most ? Math.max(...e.lens) : Math.min(...e.lens), ri = e.lens.indexOf(t); await PRESS(pg, '.mk-rib[data-v="' + (wrong ? (ri + 1) % 3 : ri) + '"]'); }
    else if (e.kind === 'put') { const ok = e.slots.filter(c => B.judge(e, c).ok), no = e.slots.filter(c => !B.judge(e, c).ok); await PRESS(pg, '.mk-cell[data-v="' + (wrong ? no[0] : ok[0]) + '"]'); }
    else if (e.kind === 'units') { const n = wrong ? e.n - 1 : e.n; for (let i = 0; i < n; i++) await PRESS(pg, '#more'); await PRESS(pg, '#done'); }
    else if (e.kind === 'sides') { const ri = e.shapes.findIndex(x => x.n === e.n); await PRESS(pg, '.mk-sign[data-v="' + (wrong ? (ri + 1) % 3 : ri) + '"]'); }
    else if (e.kind === 'sname') { const o = e.opts.find(x => wrong ? x !== e.shape.name : x === e.shape.name); await PRESS(pg, '.mk-pick[data-v="' + o + '"]'); }
    else if (e.kind === 'graph' && e.q === 'set') { const v = wrong ? (e.n > 1 ? e.n - 1 : e.n + 1) : e.n; await PRESS(pg, '.mk-gcell[data-v="' + v + '"]'); }
    else if (e.kind === 'rcut' || e.kind === 'barset') { const v = wrong ? (e.n > 1 ? e.n - 1 : e.n + 1) : e.n; await PRESS(pg, (e.kind === 'rcut' ? '.mk-tk' : '.mk-bcell') + '[data-v="' + v + '"]'); }
    else if (e.kind === 'tread' || e.kind === 'count' || e.kind === 'diff' || e.kind === 'graph' || e.kind === 'rread' || e.kind === 'rdiff' || e.kind === 'bar') { const right = e.kind === 'tread' ? T(e.h, e.m) : String(e.n); const o = e.opts.map(String).find(x => wrong ? x !== right : x === right); await PRESS(pg, '.mk-pick[data-v="' + o + '"]'); }
    else if (e.kind === 'tset') { await PRESS(pg, '.mk-hand[data-h="min"]'); await PRESS(pg, '.mk-num[data-n="' + B.MP(e.m) + '"]');
      await PRESS(pg, '.mk-hand[data-h="hour"]'); await PRESS(pg, '.mk-num[data-n="' + (wrong ? e.h % 12 + 1 : e.h) + '"]'); await PRESS(pg, '#ring'); }
    else if (e.kind === 'pay') { const cs = B.fewest(e.n, (e.coinset || []).indexOf('q') >= 0); if (wrong) cs.push('p'); for (const c of cs) await PRESS(pg, '.mk-coin[data-c="' + c + '"]'); await PRESS(pg, '#paybtn'); }
  }
