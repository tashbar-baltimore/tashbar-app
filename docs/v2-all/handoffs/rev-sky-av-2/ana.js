const P = JSON.parse(require('fs').readFileSync(process.argv[2]));
const A = require(process.env.HOME + '/job/docs/v2-all/handoffs/rev-sky-av/analyse.js')(P);
const lv = P.lvl, over = lv.filter((x) => x[2] >= 1).length, pk = Math.max(...lv.map((x) => x[2]));
const firstEv = P.ev[0] && P.ev[0].t, firstStart = P.starts[0] && P.starts[0].t;
// level while the (mock) voice talks vs not, sampled only between events (loops only)
const talkT = P.ev.filter((e) => e.talk).length;
console.log(JSON.stringify({ starts: P.starts.length, fails: A.fails, loops: A.loops, states: A.states, samples: lv.length, peakMax: pk, samplesAtOrOverFullScale: over, firstStartMs: Math.round(firstStart), firstEventMs: Math.round(firstEv), startsBeforeFirstEvent: P.starts.filter((s) => s.t < firstEv - 5).map((s) => s.f + (s.loop ? '(loop)' : '')).slice(0, 6), eventsWhileTalking: talkT, events: A.events, silentRows: A.silentRows }, null, 1));
