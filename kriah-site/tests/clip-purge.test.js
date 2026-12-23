/* clip-purge.js on made-up documents only (STEP 4: kept KEEP_YEARS, or deleted sooner when the parent asks).  node kriah-site/tests/clip-purge.test.js */
'use strict';
const assert = require('assert'), {purge} = require('../tools/clip-purge.js'), {KEEP_YEARS} = require('../public/consent.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log('ok  ', m); };
const RK = 'AbCdEfGhJkMnPqRsTuVw', now = Date.parse('2030-06-01'), day = 864e5;
const clips = [
  {id:'new1', path:'clips/new1.webm', at:new Date(now - 30*day).toISOString(), rk:RK, cv:3},
  {id:'old1', path:'clips/old1.webm', at:{seconds:(now - (KEEP_YEARS*365.25 + 2)*day)/1000}, rk:'ZyXwVuTsRqPnMkJhGfEd', cv:3},
  {id:'mine', path:'clips/mine.webm', at:now - 5*day, rk:'QqQqQqQqQqQqQqQqQqQq', cv:3},
  {id:'bund', path:'clips/bund.webm', at:now - 5*day},
];
const opt = [{rk:'QqQqQqQqQqQqQqQqQqQq', what:'all'}, {rk:RK, what:'train'}];
const a = purge(clips, opt, {now}), ids = a.map(x => x.id).sort().join(',');
ok(ids === 'mine,old1', `deleted: past ${KEEP_YEARS} years (old1) and the parent's "delete" (mine) (got ${ids})`);
ok(!a.some(x => x.id === 'new1'), 'a "no to training" note does not delete; a 30-day-old clip is kept');
ok(a.find(x => x.id === 'mine').why === 'parent asked to delete', 'the reason is written');
ok(purge(clips, opt, {now, old:true}).some(x => x.id === 'bund' && /old one-line/.test(x.why)), '--old also lists clips from the old one-line agreement');
console.log(`clip-purge: all ${n} checks passed`);
