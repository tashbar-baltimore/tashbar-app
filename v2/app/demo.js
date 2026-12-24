/* Tashbar Learning 2.0: the preview's made-up school (?demo=1). Made-up names only; nothing is saved.
   Moved out of index.html (Royal Road Lane 1, 2026-12-18) so a real boy never downloads it: index.html imports it only in a preview.
   Codes: 8888 a made-up 2.0 boy (signed up, his own levels), 7777 staff, 5555 parent, 2222 a Canteen Crew boy, 1111 a boy in class (locked to its lessons), 6666 a boy with work today, 3333 a Kindergarten boy, 4444 a Grade 1 boy (both: the K-1 castle), any other 4 digits a boy.
   app gives the two things the made-up school reads from the page: the signed-in boy (app.boy) and the money format (app.d$). */
export function makeDemo(app) {
 /* Lane 4 (the K-1 castle): 3333 a Kindergarten boy with K Numbers assigned today (two done, the next glowing), 4444 a Grade 1 boy (no Grade 1 games in 2.0 yet: his path stands closed) */
 const K1 = {
  '3333': {kind:'kid', name:'Preview K Boy', money:3, grade:0, today:null, k1:{assigned:['u1-opener', 'meet123', 'meet45', 'match', 'fingers'].map(id => ({pack:'K Numbers', id})), done:['u1-opener', 'meet123']}},
  '4444': {kind:'kid', name:'Preview Grade 1 Boy', money:4, grade:1, today:null, k1:{assigned:[], done:[]}}};
 const signIn0 = c => K1[c] ? JSON.parse(JSON.stringify(K1[c])) : c === '6666' ? {kind:'kid', name:'Preview Boy', money:12.5, grade:5, today:null, code:'6666'} :   /* Lane 3: a boy with work today (royal/today.js DEMO_DAY) */ c === '7777' ? {kind:'staff', name:'Preview Rebbe'} : c === '5555' ? {kind:'parent', name:'Preview Parent'} : c === '2222' ? {kind:'kid', name:'Preview Crew', money:12.5, grade:5, today:null, crew:true} : c === '1111' ? {kind:'kid', name:'Preview Boy', money:12.5, grade:5, today:null, cls:{id:'r1', clsName:'5th grade Math', name:'Factor Hunt', skill:'MATH.L05.03', skills:['MATH.L05.03'], by:'Preview Rebbe', until:Date.now() + 25 * 60000}} : {kind:'kid', name:'Preview Boy', money:12.5, grade:5, today:null};   /* preview: 7777 staff, 5555 a parent, 1111 a boy in a locked class, 2222 a Canteen Crew boy, any other code a boy */;

 /* SIGN UP A NEW BOY FOR 2.0 (HoS 2026-12-20; server: src/V2Boys.js; card docs/v2-all/pieces/signup.md). The preview's made-up 2.0 boys; nothing is saved.
    8888 is a made-up boy already signed up (Grade 2, Math at Place Value 1). A boy signed up in the preview signs in with the code you gave him.
    Same rules as the server: every field given, codes not in use, a parent sees only his own sons, teachers change levels (recorded), no money. */
 const V2 = (() => {
  let LAD = null, AP = null;
  const lad = async () => LAD || (LAD = (await (await fetch('lessons/LADDER.json', {cache:'no-cache'})).json()).subjects);
  const appr = async () => AP || (AP = await fetch('lessons/LESSONS.json', {cache:'no-cache'}).then(r => r.json()).then(j => (j.lessons || []).filter(l => l && l.approvedBy)).catch(() => []));
  const gw = g => g === 0 ? 'Kindergarten' : 'Grade ' + g, label = (S, r) => gw(r.g) + ' ' + S.name + ': ' + (r.u && r.s.toLowerCase().indexOf(r.u.toLowerCase()) !== 0 ? r.u + ' \u00b7 ' : '') + r.s;
  const words = (S, k) => k === 'none' ? S.name + ': not this subject yet' : (r => r ? label(S, r) : S.name + ': not set')(S.rungs.find(r => r.k === k));
  const GAMES = {yard:"The Builders' Yard", 'cedar-peak':'The Cedar Peak Cup', 'sky-bridges':'The Sky Bridges', snowline:'Snowline', 'case-files':'The Case Files', bakery:'The Bakery', market:'Market Street'};
  const SUBJ = {math:'MATH', 'word study and spelling':'WORDS', grammar:'GRAMMAR', 'reading comprehension':'READING'};
  const classes = [{id:'c1', name:'5th grade Math', teacher:'Preview Rebbe'}, {id:'c2', name:'5th grade Reading', teacher:'Preview Rebbe'}];
  const used = ['7777', '5555', '2222', '1111', '6666', '3333', '4444'], boys = [], log = [], gave = [], opened = new Set();   /* gave: Give Work's 2.0 lessons; opened: boy|lesson he opened */
  const who = () => { const a = app.adult; return a ? {kind:a.kind, name:a.name, id: a.kind === 'parent' ? 'PP1' : 'PS1'} : null; };
  const mine = (w, b) => w && (w.kind === 'staff' || b.parent === w.id);
  const card = async (b, withLog) => { const L = await lad();
   return {id:b.id, name:b.first + ' ' + b.li + '.', grade:b.grade, gradeName:gw(b.grade), classes:b.classes, by:b.by, levels:L.map(S => ({key:S.key, subject:S.name, k:b.levels[S.key], words:words(S, b.levels[S.key])})),
    log: withLog ? log.filter(x => x.id === b.id).slice().reverse() : undefined, ...(await work(b, withLog))}; };
  /* his work (src/V2Boys.js v2bWork_): made-up here; the preview boy has his first lesson open, the rest from what he finished in this preview */
  const work = async (b, full) => { const A = await appr(), t = id => (A.find(x => x.id === id) || {}).title || id;
   const done = (b.done || []).map(id => ({id, title:t(id), last:Date.now()})), working = (b.open || []).filter(o => !(b.done || []).includes(o.id)).map(o => ({...o, title:t(o.id)}));
   return {working: working[0] ? working[0].title : '', workingCount: working.length, doneCount: done.length, ...(full ? {work:{working, done, games:[]}} : {})}; };
  const seed = (async () => { const L = await lad(), at = g => k => (L.find(S => S.key === k).rungs.find(r => r.g === g) || {}).k;
   boys.push({id:'V2B0001', first:'Preview', li:'N', grade:2, code:'8888', parent:'', classes:[], by:'Preview Rebbe', done:[], open:[{id:'g2-math-pv1', opened:Date.now() - 20 * 60000, last:Date.now() - 5 * 60000, answers:9}],
    levels:{MATH:'/g2-math/pv1.html', WORDS:at(2)('WORDS'), GRAMMAR:at(2)('GRAMMAR'), READING:at(2)('READING')}});
   L.forEach(S => log.push({id:'V2B0001', at:Date.now() - 864e5, subject:S.key, from:'', to:words(S, boys[0].levels[S.key]), why:'sign-up', by:'Preview Rebbe', byKind:'staff'})); })();
  const easy = c => /^(\d)\1{3}$/.test(c) || '0123456789'.includes(c) || '9876543210'.includes(c) || c === '7300';
  const next = async (b, S) => { const k = b.levels[S.key]; if (k === 'none') return {off:true, note:'Not part of your work yet.'};
   const i = S.rungs.findIndex(r => r.k === k); if (i < 0) return {note:'Your teacher will set your level.'}; const A = await appr();
   for (let j = i; j < S.rungs.length && S.rungs[j].g === S.rungs[i].g; j++) { const l = A.find(x => SUBJ[String(x.subject).toLowerCase()] === S.key && '/' + x.page === S.rungs[j].p && !b.done.includes(x.id)); if (l) return {l, j}; }
   return {note:'No lesson is ready at your level yet.'}; };
  return {
   kid: c => { const b = boys.find(x => x.code === c); return b ? {kind:'kid2', name:b.first + ' ' + b.li + '.', sid:b.id, token:null, money:null, grade:b.grade, today:null, code:c} : null; },
   seed,
   api: {
    v2bLadders: async () => ({subjects:(await lad()).map(S => ({key:S.key, name:S.name, rungs:S.rungs.map(r => ({k:r.k, grade:r.g, unit:r.u || '', skill:r.s, label:label(S, r)}))})), grades:[0, 1, 2, 3, 4, 5, 6, 7, 8].map(g => ({grade:g, name:gw(g)}))}),
    v2bSignUp: async (t, f) => { const w = who(), L = await lad(); f = f || {}; const lv = f.levels || {}, miss = [];
     if (!w) throw new Error('Please sign in as a staff member or a parent.');
     if (!String(f.first || '').trim()) miss.push('his first name'); if (!String(f.lastInitial || '').trim()) miss.push('the first letter of his last name');
     if (f.grade === '' || f.grade == null) miss.push('his grade'); if (!String(f.code || '')) miss.push('his sign-in code'); L.forEach(S => { if (!lv[S.key]) miss.push('his level in ' + S.name); });
     if (miss.length) throw new Error('Please fill in ' + miss.join(', ') + '.');
     const first = String(f.first).trim(), li = String(f.lastInitial).replace(/[\s.]/g, '').toUpperCase(), code = String(f.code).trim();
     if (!/^[A-Za-z][A-Za-z' -]{0,23}$/.test(first)) throw new Error('His first name: letters only, up to 24.'); if (!/^[A-Z]$/.test(li)) throw new Error('The last name: only its first letter.');
     if (!/^\d{4}$/.test(code)) throw new Error('His sign-in code must be 4 digits.'); if (easy(code)) throw new Error('That code is too easy to guess (like 1234 or 1111). Pick a different one.');
     if (used.includes(code) || boys.some(b => b.code === code)) throw new Error('That code is already used. Pick a different 4-digit code.');
     const b = {id:'V2B' + String(boys.length + 1).padStart(4, '0'), first:first[0].toUpperCase() + first.slice(1), li, grade:Number(f.grade), code, parent: w.kind === 'parent' ? w.id : '', classes:[], by:w.name + (w.kind === 'parent' ? ' (parent)' : ''), done:[], levels:{...lv}};
     boys.push(b); L.forEach(S => log.push({id:b.id, at:Date.now(), subject:S.key, from:'', to:words(S, lv[S.key]), why:'sign-up', by:w.name, byKind:w.kind})); return {ok:true, id:b.id, name:b.first + ' ' + li + '.'}; },
    v2Comeback: () => ({ok:true, due:[{page:'g2-math/pv1', title:"Zeidy's Kiddush", skill:'g2-math-pv1', game:'yard', rung:'MATH.PV.L03.02', window:14, passed:'2026-12-07', days:14}]}),   /* made-up: a skill that comes back (src/V2Loop.js) */
    v2MoneySons: async () => { const w = who(); if (!w || w.kind !== 'parent') throw new Error('Only a parent sees his sons\' money.'); await seed; return {ok:true, sons: boys.filter(b => mine(w, b)).map((b, i) => ({id:b.id, balance:3052 + i * 1500, week:2052, lessons:2}))}; },   /* made-up 2.0 money (src/V2Money.js) */
    v2bList: async () => { const w = who(); await seed; return {kind:w && w.kind, boys: await Promise.all(boys.filter(b => mine(w, b)).map(b => card(b, false)))}; },
    v2bBoy: async (t, id) => { const w = who(), b = boys.find(x => x.id === id); if (!b || !mine(w, b)) throw new Error('That boy is not on your list.'); return card(b, true); },
    v2bSetLevel: async (t, id, key, k) => { const w = who(); if (!w || w.kind !== 'staff') throw new Error('Only a teacher can do that.'); if (!k) throw new Error('Pick his new level.');
     const b = boys.find(x => x.id === id), S = (await lad()).find(x => x.key === key); const from = b.levels[key]; if (from !== k) { b.levels[key] = k; log.push({id, at:Date.now(), subject:key, from:words(S, from), to:words(S, k), why:'teacher change', by:w.name, byKind:'staff'}); }
     return {ok:true, boy: await card(b, true)}; },
    v2bClasses: async () => ({classes}),
    v2bAddToClass: async (t, id, cid) => { const b = boys.find(x => x.id === id), c = classes.find(x => x.id === cid); if (!c) throw new Error('Pick one of your classes.');
     if (!b.classes.some(x => x.id === cid)) b.classes.push({...c, by:(who() || {}).name}); return {ok:true, boy: await card(b, true)}; },
    v2bMyDay: async kid => { const b = boys.find(x => x.id === (kid && kid.sid)), L = await lad(), A = await appr(); if (!b) throw new Error('Please sign in with your code.');
     return {name:b.first + ' ' + b.li + '.', first:b.first, grade:b.grade, subjects: await Promise.all(L.map(async S => { let n = await next(b, S); const o = {key:S.key, subject:S.name, level:words(S, b.levels[S.key])};
      const g = gave.filter(x => x.boy === b.id && x.on && !x.done).sort((p, q) => p.due < q.due ? -1 : 1).map(x => [x, A.find(l => l.id === x.lesson)]).find(([, l]) => l && SUBJ[String(l.subject).toLowerCase()] === S.key);
      if (g) n = {l:g[1], given:{by:g[0].by, due:g[0].due}};   /* Give Work: a given lesson comes first on its subject (src/V2Give.js) */
      if (n.l) { o.lesson = {id:n.l.id, title:n.l.title, page:n.l.page}; if (n.given) o.given = n.given; if (n.l.game) o.game = {id:n.l.game, name:GAMES[n.l.game] || n.l.game, rung:n.l.rung}; } else { o.note = n.note; if (n.off) o.off = true; } return o; }))}; },
    /* GIVE WORK GIVES 2.0 LESSONS (HoS 2026-12-20 decision 5; server src/V2Give.js; board line LIVE-GIVE). Same rules: staff only, approved lessons, 2.0 boys, not twice. */
    v2bGiveSetup: async () => { const w = who(); if (!w || w.kind !== 'staff') throw new Error('Only a teacher can do that.'); await seed; const L = await lad(), A = await appr();
     const cls = classes.map(c => ({id:c.id, name:c.name, sids: boys.filter(b => b.classes.some(x => x.id === c.id)).map(b => b.id)})).filter(c => c.sids.length);
     return {by:w.name, boys: boys.map(b => ({id:b.id, name:b.first + ' ' + b.li + '.', grade:b.grade, gradeName:gw(b.grade)})).sort((a, b) => a.name.localeCompare(b.name)), classes:cls,
      lessons: A.map(l => { const S = L.find(x => x.key === SUBJ[String(l.subject).toLowerCase()]); return {id:l.id, title:l.title, subject:S ? S.key : '', subjectName:S ? S.name : String(l.subject), level:S ? words(S, '/' + l.page) : ''}; })}; },
    v2bGive: async (t, f) => { const w = who(); if (!w || w.kind !== 'staff') throw new Error('Only a teacher can do that.'); f = f || {}; const A = await appr();
     if (!(f.boys || []).length) throw new Error('Pick at least one student.'); if (!(f.lessons || []).length) throw new Error('Pick at least one lesson.'); if (!/^\d{4}-\d{2}-\d{2}$/.test(f.due || '')) throw new Error('Pick the day it is due.');
     let n = 0, already = 0, fin = 0;
     f.boys.forEach(bid => { const b = boys.find(x => x.id === bid); if (!b) throw new Error('That student is not signed up for 2.0.'); f.lessons.forEach(lid => { if (!A.some(l => l.id === lid)) throw new Error('That lesson is not ready in 2.0 yet.');
      if (gave.some(x => x.boy === bid && x.lesson === lid && x.on && !x.done)) already++; else if (b.done.includes(lid)) fin++; else { gave.push({id:'G' + (gave.length + 1), boy:bid, lesson:lid, due:f.due, by:w.name, at:Date.now(), on:true, done:0}); n++; } }); });
     let msg = n === 0 ? 'Nothing new to give.' : n === 1 ? 'Given: 1 lesson.' : 'Given: ' + n + ' lessons.'; if (already) msg += ' ' + already + (already === 1 ? ' was' : ' were') + ' already given.'; if (fin) msg += ' ' + fin + (fin === 1 ? ' was' : ' were') + ' already finished.';
     return {ok:true, given:n, already, done:fin, msg}; },
    v2bGiven: async (t, f) => { const w = who(); if (!w || w.kind !== 'staff') throw new Error('Only a teacher can do that.'); const A = await appr(), only = f && f.boy;
     return {list: gave.filter(x => x.on && (!only || x.boy === only)).map(x => { const b = boys.find(y => y.id === x.boy), l = A.find(y => y.id === x.lesson) || {};
      return {id:x.id, boy:x.boy, name:b.first + ' ' + b.li + '.', lesson:x.lesson, title:l.title || x.lesson, due:x.due, by:x.by, at:x.at, state: x.done ? 'done' : opened.has(x.boy + '|' + x.lesson) ? 'started' : 'given', doneAt:x.done}; }).sort((a, b) => b.at - a.at)}; },
    v2bDemoOpened: async (kid, id) => { if (kid && kid.sid) opened.add(kid.sid + '|' + id); return {ok:true}; },
    v2bUngive: async (t, ids) => { let n = 0; gave.forEach(x => { if ([].concat(ids).includes(x.id) && x.on && !x.done) { x.on = false; n++; } }); return {ok:true, taken:n, msg: n === 1 ? 'Taken back.' : n ? n + ' taken back.' : 'Nothing to take back.'}; },
    v2bFinished: async (kid, id) => { const b = boys.find(x => x.id === (kid && kid.sid)), L = await lad(), A = await appr(), l = A.find(x => x.id === id); if (!b || !l) throw new Error('That lesson is not in 2.0.');
     const S = L.find(x => x.key === SUBJ[String(l.subject).toLowerCase()]), n = await next(b, S), mine = gave.filter(x => x.boy === b.id && x.lesson === id && x.on && !x.done); mine.forEach(x => { x.done = Date.now(); });
     if (!n.l || n.l.id !== id) { if (mine.length) { if (!b.done.includes(id)) b.done.push(id); log.push({id:b.id, at:Date.now(), subject:S.key, from:words(S, b.levels[S.key]), to:words(S, b.levels[S.key]), why:'finished ' + l.title + ' (given)', by:b.first + ' ' + b.li + '.', byKind:'kid2'}); } return {ok:true, moved:false, given:mine.length > 0}; }
     const from = b.levels[S.key], to = (S.rungs[n.j + 1] || S.rungs[n.j]).k; b.done.push(id); b.levels[S.key] = to;
     log.push({id:b.id, at:Date.now(), subject:S.key, from:words(S, from), to:words(S, to), why:'finished ' + l.title, by:b.first + ' ' + b.li + '.', byKind:'kid2'}); return {ok:true, moved:true, level:words(S, to)}; }}};
 })();
 const signIn = c => V2.seed.then(() => V2.kid(c) || signIn0(c));
 const DEMO_API = (() => {   /* the preview's made-up school; nothing is saved */
  const boys = ['Dovid S.', 'Moshe L.', 'Yosef R.', 'Ari B.', 'Shmuel K.', 'Eli T.', 'Chaim G.', 'Yehuda M.'].map((n, i) => ({id:'P' + i, name:n}));
  const classes = [{id:'c1', name:'5th grade Math', sids:['P0', 'P1', 'P2', 'P3']}, {id:'c2', name:'5th grade Reading', sids:['P4', 'P5', 'P6', 'P7']}];
  const cat = [['MATH.L05.03', 'Factor Hunt: find all the factors of a number'], ['MATH.L05.04', 'Prime or not: sort numbers by their factors'], ['MATH.L05.07', 'Adding fractions with unlike denominators'],
   ['READ.L05.02', 'Main idea: what is the passage mostly about'], ['READ.L05.05', 'Cause and effect in a story'], ['WRIT.L05.01', 'A strong opening sentence']];
  let run = [];
  return {
   /* 2.0 Give Work (made-up test boys; mirrors V2Give.js answers) */
   _g2: [], v2bGiveSetup: () => ({by:'Preview teacher', boys:[{id:'T1', name:'Test Boy A', grade:2}, {id:'T2', name:'Test Boy B', grade:2}, {id:'T3', name:'Test Boy C', grade:3}], classes:[],
     lessons:[{id:'g2-math-pv1', title:"Zeidy's Kiddush", subject:'MATH', subjectName:'Math', level:'Level 1'}, {id:'g2-math-pv2', title:"Zeidy's Slips", subject:'MATH', subjectName:'Math', level:'Level 1'}]}),
   v2bGive: (t, f) => { const G = DEMO_API._g2; let n = 0, already = 0; f.boys.forEach(b => f.lessons.forEach(l => { if (G.some(g => g.boy === b && g.lesson === l && g.on)) { already++; return; } G.unshift({id:'G' + G.length, boy:b, name:{T1:'Test Boy A', T2:'Test Boy B', T3:'Test Boy C'}[b], lesson:l, title:l === 'g2-math-pv1' ? "Zeidy's Kiddush" : "Zeidy's Slips", due:'d:' + f.due, state:'given', on:true}); n++; }));
     return {ok:true, given:n, msg:(n === 0 ? 'Nothing new to give.' : n === 1 ? 'Given: 1 lesson.' : 'Given: ' + n + ' lessons.') + (already ? ' ' + already + (already === 1 ? ' was' : ' were') + ' already given.' : '')}; },
   v2bGiven: () => ({list: DEMO_API._g2.filter(g => g.on)}),
   v2bUngive: (t, ids) => { let n = 0; DEMO_API._g2.forEach(g => { if (ids.includes(g.id) && g.on) { g.on = false; n++; } }); return {ok:true, taken:n, msg:n === 1 ? 'Taken back.' : n + ' taken back.'}; },
   crClasses: () => ({classes, boys}), crCatalog: () => cat, crLessons: () => DEMO_API._mine, _mine: [{id:'m1', title:'My review: factors and multiples', intro:'', qs:[{q:'Which is a factor of 12?', right:'4', wrong:['5', '7'], how:'A factor divides 12 with nothing left over.'}]}], _sheets: [{id:'s2', skill:'SHEET.s2', title:'Adding fractions', kind:'text', pages:1, mine:true, by:'Preview Rebbe', lines:['What is a fraction with the same bottom number called? Write it.', 'Add: 3/8 + 2/8', 'How do you add 1/2 + 1/4? Show your steps.', 'Draw a picture of 3/4 of a pizza.']}, {id:'s1', skill:'SHEET.s1', title:'Fractions page 12', kind:'pages', pages:2, mine:true}], crRunning: () => run.filter(r => r.until > Date.now()),
   crStartClass: (t, cid, skills, min) => { const c = classes.find(x => x.id === cid); run = run.filter(r => r.cls !== cid); run.push({id:'r' + Date.now(), cls:cid, clsName:c.name, skills, name: skills.length === 1 ? (cat.find(x => x[0] === skills[0]) || [0, 'My own lesson'])[1].split(':')[0] : c.name, sids:c.sids, until:Date.now() + min * 60000}); return run; },
   tmExtend: (t, id, m) => { run.forEach(r => { if (r.id === id) r.until += m * 60000; }); return run; }, crEndClass: (t, id) => { run = run.filter(r => r.id !== id); return run; },
   libApply: (t, req) => ({ok:true, msg: (req.action === 'unassign' ? 'Took back ' : 'Gave ') + (req.cards.length === 1 ? 'one lesson' : req.cards.length + ' lessons') + (req.action === 'unassign' ? ' from ' : ' to ') + req.boys.length + ' boys' + (req.due && req.action !== 'unassign' ? ', due ' + new Date(req.due + 'T12:00').toLocaleDateString([], {weekday:'long', month:'short', day:'numeric'}) : '') + '.', undo: req.action === 'assign' ? {action:'unassign', boys:req.boys, cards:req.cards} : null}),
   crSaveLesson: (t, l) => { const L = DEMO_API._mine; const i = L.findIndex(x => x.id === l.id); const x = {...l, id: l.id || 'm' + Date.now()}; if (i >= 0) L[i] = x; else L.push(x); return L; },
   crDeleteLesson: (t, id) => { DEMO_API._mine.splice(DEMO_API._mine.findIndex(x => x.id === id), 1); return DEMO_API._mine; },
   ycStudyBoard: (t, sids) => ({boys: sids.map((sid, i) => ({id:sid, name:boys.find(b => b.id === sid).name, grade:5, levels:{MATH:{lv:5}, READ:{lv: i % 2 ? 4 : 5}, LANG:{lv:4}}, yday:[2, 0, 1, 3][i % 4],
    stuck: i === 1 ? [{k:'MATH', id:'MATH.L05.07', name:'Adding fractions with unlike denominators'}] : [], ready: i === 3 ? ['READ'] : []}))}),
   sgBoy: (t, sid) => ({id:sid, name:boys.find(b => b.id === sid).name, mm:7, mt:41, cells:{MATH:{level:5, status: sid === 'P1' ? 'red' : 'green', now:'MATH.L05.07'}, READ:{level:5, status:'yellow', now:'READ.L05.05'}, LANG:{level:4, status:'green', now:'WRIT.L05.01'}, SCI:{level:0, status:'gray', now:''}, HEB:{level:3, status:'green', now:''}}}),
   ycSheetWork: (t, id) => ({sheet:DEMO_API._sheets.find(s => s.id === id), boys: id === 's2' ? [{sid:'P0', name:'Dovid S.', status:'done', at:Date.now() - 36e5}, {sid:'P1', name:'Moshe L.', status:'started', at:Date.now() - 6e5}, {sid:'P2', name:'Yosef R.', status:'done', at:Date.now() - 72e5}] : []}),
   ycSheetAnswer: (t, id, sid) => ({sheet:DEMO_API._sheets.find(s => s.id === id), status: sid === 'P1' ? 'started' : 'done', at:Date.now() - 36e5,
    work:{pages:[{t:[{x:900, y:2350, v:'Fractions with the same bottom number'}, {x:900, y:3800, v:'3/8 + 2/8 = 5/8'}, {x:900, y:5250, v:'Make the bottoms the same: 1/2 = 2/4'}],
     s:[{c:'#C0392B', w:30, p:[8200, 3700, 8500, 4050, 9100, 3300]}, {c:'#1E3A8A', w:22, p:[900, 6800, 1400, 6950, 2000, 6800, 2600, 6950, 3200, 6800]}]}]}}),
   ycSheetReopen: (t, id, sid) => DEMO_API.ycSheetWork(t, id),
   ycSheets: () => DEMO_API._sheets, ycSheetNew: (t, x) => { const id = 's' + Date.now(); DEMO_API._sheets.unshift({id, skill:'SHEET.' + id, title:x.title, kind:x.kind, lines:x.lines, pages: x.kind === 'text' ? 1 : 0, mine:true}); return {id}; },
   ycSheetPage: () => ({ok:true}), ycSheetReady: (t, id, n) => { const s = DEMO_API._sheets.find(x => x.id === id); if (s) s.pages = n; return DEMO_API._sheets; },
   ycSheetDelete: (t, id) => { DEMO_API._sheets.splice(DEMO_API._sheets.findIndex(x => x.id === id), 1); return DEMO_API._sheets; },
   crInbox: () => DEMO_API._inbox, _inbox: [
    {id:'m1', at:new Date(Date.now() - 36e5).toISOString(), from:'Mrs. Stern (parent of Dovid S.)', sid:'P0', parent:true, read:false, text:'Dovid said fractions are hard for him this week. Is there something we can practice at home?', reply:null},
    {id:'m2', at:new Date(Date.now() - 5e6).toISOString(), from:'Moshe L.', sid:'P1', parent:false, read:false, text:'Can I do the next math lesson? I finished the factors one.', reply:null},
    {id:'m3', at:new Date(Date.now() - 9e7).toISOString(), from:'Mr. Rosen (parent of Yosef R.)', sid:'P2', parent:true, read:true, text:'Yosef will be picked up early on Thursday for a simcha.', reply:{text:'Thank you for letting me know. Mazel tov!', at:new Date(Date.now() - 8e7).toISOString()}}],
   crMarkRead: () => true, crReply: (t, id, text) => ({ok:true, reply:{text, at:new Date().toISOString()}}),
   sgFamily: () => ({week:Date.now() - new Date().getDay() * 864e5, head:false, boys:boys.map((b, i) => ({id:b.id, name:b.name, week: i % 3 === 2 ? [] : cat.slice(i % 3, i % 3 + 1 + (i % 2)).map(c => c[0]), streak:[4, 2, 0, 6, 1, 3, 5, 2][i], parents:['Mr. and Mrs. Stern', 'Mr. and Mrs. Levi', 'Mr. and Mrs. Rosen', '', 'Mr. and Mrs. Katz', '', 'Mr. and Mrs. Gold', ''][i], email: i % 2 ? '' : 'family' + i + '@example.org'}))}),
   rcCard: (t, sid, from, to) => ({sid, name:boys.find(b => b.id === sid).name, grade:'Grade 5', from, to, subjects:[{name:'Math', level:5, mastered:14, pct:86, mark:'Very good'}, {name:'Reading', level:5, mastered:9, pct:78, mark:'Good'}, {name:'Writing', level:4, mastered:3, pct:null, mark:''}],
    attendance:{present:62, late:3, absent:2, attendPct:97}, patterns:{activeDays:58, schoolDays:67, minutesPerDay:24, firstTryPct:74, trend:6}, notes:[{text:'Great focus on fractions this week!', by:'Rabbi Katz'}], basis:{rule:'Each subject’s score is the average of his weekly scores, so a few strong or weak days cannot change it much.'}}),
   v2Now: () => ({at:Date.now(), list:[{sid:'V2B9001', name:'Yossi T.', kind:'stuck', skill:'g2-math-pv2', title:"Zeidy's Slips", n:1, v2:true}, {sid:'V2B9002', name:'Avi R.', kind:'checkin', skill:'MATH.PV.L03.02', title:"Zeidy's Kiddush", n:2, v2:true}]}),   /* made-up 2.0 send-backs (src/V2Loop.js) */
   sgNow: () => ({at:Date.now(), list:[{sid:'P1', name:'Moshe L.', kind:'stuck', skill:'MATH.L05.03', n:5}, {sid:'P3', name:'Ari B.', kind:'idle', skill:'MATH.L05.04', n:14}, {sid:'P6', name:'Chaim G.', kind:'checkin', skill:'READ.L05.02', n:4}]})
  };
 })();
 const DEMO_CN = (() => {   /* the preview's made-up canteen; nothing is saved */
  const boys = ['Dovid S.', 'Moshe L.', 'Yosef R.', 'Ari B.', 'Shmuel K.', 'Eli T.', 'Chaim G.', 'Yehuda M.'].map((n, i) => ({id:'P' + i, name:n}));
  const bal = {P0:12.5, P1:4.25, P2:8, P3:1.5, P4:20, P5:6.75, P6:3, P7:9.5};
  const menu = [{id:'M001', name:'Pizza slice', price:2.5, emoji:'\u{1F355}', stock:14, on:true}, {id:'M002', name:'Pretzel', price:1.25, emoji:'\u{1F968}', stock:'', on:true}, {id:'M003', name:'Apple', price:.75, emoji:'\u{1F34E}', stock:20, on:true},
   {id:'M004', name:'Water', price:1, emoji:'\u{1F4A7}', stock:'', on:true}, {id:'M005', name:'Ice pop', price:1.5, emoji:'\u{1F367}', stock:3, on:true}, {id:'M006', name:'Granola bar', price:1, emoji:'\u{1F36A}', stock:0, on:true}, {id:'M007', name:'Bagel with cream cheese', price:2, emoji:'', stock:8, on:true},
   {id:'M008', name:'Chocolate chip cookie', price:.75, emoji:'', stock:'', on:true}, {id:'M009', name:'Orange juice', price:1.25, emoji:'', stock:'', on:true}, {id:'M010', name:'Chocolate milk', price:1, emoji:'', stock:12, on:true}];
  let orders = [{id:'o1', sid:'P5', name:'Eli T.', items:[{id:'M001', qty:1}, {id:'M004', qty:1}], est:3.5, paid:true}], done = [], last = null, sales = [];
  return {
   cnKioskSignIn: code => (String(code).length >= 4 ? {ok:true, token:'demo-cn', name:'Preview canteen'} : {ok:false}),
   cnKioskFromStaff: () => ({ok:true, token:'demo-cn', name:'Preview Rebbe', role:'head'}),
   cnKioskBoot: () => ({menu: menu.filter(m => m.on), boys}), cnMenuList: () => menu,
   cnKioskCheckBoy: (tk, sid, code) => (String(code).length >= 4 ? {ok:true, ticket:'t-' + sid, id:sid, name:boys.find(b => b.id === sid).name, balance:bal[sid]} : {ok:false}),
   cnKioskBuy: (tk, ticket, cart) => { const sid = ticket.slice(2), tot = cart.reduce((s, c) => s + menu.find(m => m.id === c.id).price * c.qty, 0);
    if (tot > bal[sid]) return {ok:false, short:true, before:bal[sid]}; bal[sid] = Math.round((bal[sid] - tot) * 100) / 100; cart.forEach(c => { const m = menu.find(x => x.id === c.id); if (m.stock !== '') m.stock -= c.qty; });
    const items = cart.map(c => menu.find(m => m.id === c.id).name + (c.qty > 1 ? ' x' + c.qty : '')).join(', '); last = {saleId:'s' + Date.now(), name:boys.find(b => b.id === sid).name, sid, items, total:tot}; sales.push(last); return {ok:true, total:tot, after:bal[sid], items}; },
   cnKioskOrders: () => ({open:orders, done}), cnKioskOrderSet: (tk, id) => { const o = orders.find(x => x.id === id); orders = orders.filter(x => x.id !== id); if (o) done.unshift(o); return {ok:true, orders:{open:orders, done}}; },
   cnKioskLastSale: () => last, cnKioskVoid: () => { if (last) { bal[last.sid] += last.total; sales.pop(); } last = null; return {ok:true}; },
   cnKioskReport: () => ({sales:sales.length, voids:0, net:sales.reduce((s, x) => s + x.total, 0), voided:0, items:[], low:menu.filter(m => m.on && m.stock !== '' && m.stock <= 5).map(m => ({name:m.name, stock:m.stock}))}),
   cnMenuSave: (tk, it) => { const i = menu.findIndex(m => m.id === it.id), x = {...it, price:Number(it.price) || 0, stock: it.stock === '' ? '' : Number(it.stock)}; if (i >= 0) menu[i] = x; else menu.push({...x, id:'M' + (menu.length + 1)}); return {ok:true}; }
  };
 })();
 const DEMO_PAR = (() => {   /* the preview's made-up family; nothing is saved */
  const kids = [{id:'P0', name:'Dovid Stern', first:'Dovid', streak:4, week:['Factor Hunt: find all the factors of a number', 'Main idea: what is the passage mostly about'], month:9, practice7:{skills:6, tries:84, right:71}, balance:12.5,
    subjects:[{key:'MATH', name:'Math', level:5, status:'green', now:'Adding fractions with unlike denominators'}, {key:'READ', name:'Reading', level:5, status:'yellow', now:'Cause and effect in a story'}, {key:'LANG', name:'Writing', level:4, status:'red', now:'A strong opening sentence'}, {key:'HEB', name:'Limudei Kodesh · Lashon Hakodesh', level:3, status:'green', now:''}],
    notes:[{id:'n1', text:'Time to take your medicine', kind:'reminder', repeat:'daily', time:'12:30', ack:Date.now() - 864e5}], teachers:[{id:'T1', name:'Rabbi Katz'}, {id:'T2', name:'Mr. Levine'}]},
   {id:'P8', name:'Avi Stern', first:'Avi', streak:1, week:[], month:3, practice7:{skills:2, tries:20, right:15}, balance:4, subjects:[{key:'MATH', name:'Math', level:2, status:'yellow', now:'Counting by 5s'}], notes:[], teachers:[{id:'T3', name:'Rabbi Adler'}]}];
  let msgs = [{id:'q1', at:Date.now() - 2 * 864e5, sid:'P0', to:'Rabbi Katz', text:'Dovid said fractions are hard for him this week. Is there something we can practice at home?', read:true, reply:{text:'Thank you for writing. Practice the fraction cards with him for 10 minutes.', by:'Rabbi Katz'}}];
  return {
   ppLoad: () => ({parent:{id:'PAR-D', name:'Mr. Stern', title:'Mr. Stern'}, kids, today:new Date().toISOString().slice(0, 10), msgs}),
   ppMessageTeacher: (sid, to, text) => { if (String(text || '').trim().length < 2) throw new Error('Type your message.'); const k = kids.find(x => x.id === sid); msgs = [{id:'q' + Date.now(), at:Date.now(), sid, to:k.teachers.find(x => x.id === to).name, text, read:false, reply:null}, ...msgs]; return {ok:true}; },
   ppSaveNote: (sid, n) => { if (String(n.text || '').trim().length < 2) throw new Error('Type the reminder.'); kids.find(x => x.id === sid).notes.push({id:'n' + Date.now(), ...n}); return {ok:true}; },
   ppDeleteNote: (id) => { kids.forEach(k => { k.notes = k.notes.filter(n => n.id !== id); }); return {ok:true}; }
  };
 })();
 Object.assign(DEMO_API, (() => {
  const B = {P0:{core:[{t:'subj', k:'MATH', name:'Math at his level'}, {t:'subj', k:'READ', name:'Reading at his level'}, {t:'subj', k:'LANG', name:'Writing at his level'}], addons:[{t:'subj', k:'SCI', name:'Science at his level'}, {t:'subj', k:'VOC', name:'Trades at his level'}], by:'Rabbi Katz'}};
  const doors = [['canteen', 'Canteen', '🥪'], ['store', 'Store', '🛍️'], ['arena', 'Chavrusa duels', '⚔️'], ['games', 'Mistake Detective & Kodesh Quest', '🕵️'], ['library', 'My Library (books)', '📚'], ['music', 'Music', '🎵'], ['profile', 'My profile', '🎒']];
  let nox = [{id:'n1', sids:['P1'], doors:['store'], until:Date.now() + 864e5, why:'', by:'Rabbi Katz', mine:true}];
  const acc = () => ({doors: doors.map(d => ({id:d[0], name:d[1], icon:d[2], rule:true})), takeaways: nox.filter(x => x.until > Date.now()).map(x => ({...x, names:[]}))});
  return {
   ycBuckets: () => ({boys:[], buckets:B, subjects:[]}),
   ycSaveBucket: (t, sids, core, addons) => { sids.forEach(sid => { B[sid] = core.length ? {core, addons, by:'You'} : undefined; }); return {buckets:B}; },
   ycAccess: acc,
   ycTakeAway: (t, x) => { nox.push({id:'n' + Date.now(), sids:x.sids, doors:x.doors, until:x.until, why:x.why || '', by:'You', mine:true}); return acc(); },
   ycGiveBack: (t, id) => { nox = nox.filter(x => x.id !== id); return acc(); },
   sgFreeCode: () => ({code: String(2000 + Math.floor(Math.random() * 7000))}),
   sgSetCode: (t, sid, code) => ({ok:true, name:sid})
  };
 })());
 const DEMO_KID = (() => {   /* the preview's made-up canteen for a boy; 2222 is a Canteen Crew boy */
  let cash = 12.5, open = [];
  const menu = () => DEMO_CN.cnKioskBoot().menu.map(m => ({...m, out: m.stock !== '' && m.stock <= 0, left: m.stock === '' ? null : m.stock}));
  let crewOrders = [{id:'o2', sid:'P2', name:'Yosef R.', items:'Pizza slice, Water', status:'pending'}, {id:'o3', sid:'P6', name:'Chaim G.', items:'Pretzel x2', status:'ready'}], crewDone = [];
  return {
   cnKidInfo: () => ({ok:true, cash, openNow:true, hours:'Sun–Fri 10:00–10:15 · 11:00–11:15 · 12:00–12:15', crew:{assigned: !!(app.boy && app.boy.crew), isCrew: !!(app.boy && app.boy.crew), done:[], all:[]}}),
   cnOrderMenu: () => ({ok:true, cash, menu:menu(), open, recent:[{id:'o0', items:[{id:'M001', qty:1}, {id:'M009', qty:1}], status:'done'}]}),
   cnOrderPlace: (c) => { const items = c.map(x => { const m = menu().find(y => y.id === x.id); return {id:x.id, qty:x.qty, name:m.name, price:m.price}; }), est = items.reduce((n, i) => n + i.price * i.qty, 0);
    if (est > cash) return {ok:false, short:true, cash}; cash = Math.round((cash - est) * 100) / 100; open = [{id:'o' + Date.now(), items, est, status:'pending'}]; return {ok:true, cash}; },
   cnOrderCancel: () => { if (open[0]) cash += open[0].est; open = []; return {ok:true}; },
   cnCrewOrders: () => ({ok:true, open:true, text:'Sun–Fri 10:00–10:15', me:'P9', orders:crewOrders, done:crewDone}),
   cnCrewOrderSet: (id, st) => { const o = crewOrders.find(x => x.id === id); if (st === 'ready' && o) o.status = 'ready'; if (st === 'done' && o) { crewOrders = crewOrders.filter(x => x !== o); crewDone.unshift(o); } return {ok:true, open:true, text:'', me:'P9', orders:crewOrders, done:crewDone}; }
  };
 })();
 Object.assign(DEMO_KID, (() => {   /* the preview's made-up bank, store and notes for a boy */
  let cents = 1250 * 100, orders = [{id:'o1', at:Date.now() - 3 * 864e5, item:'p-song', label:'Pick the class niggun', emoji:'&#127926;', cents:30000, status:'waiting'}, {id:'o0', at:Date.now() - 9 * 864e5, item:'give-25', label:'Give $25 to Tashbar', emoji:'&#128157;', cents:2500, status:'done'}];
  const owned = ['crown'], thanked = {};
  const items = [['real', 'p-cert', '&#128195;', 'Certificate of Excellence to take home', 25000, 'prize', 'A real certificate with your name, signed by the Head of School.'], ['real', 'p-song', '&#127926;', 'Pick the class niggun', 30000, 'prize', 'You choose the niggun the class sings today.'],
   ['real', 'p-call', '&#128222;', 'A proud phone call home', 40000, 'prize', 'Your rebbe calls home to tell your parents how proud he is.'], ['real', 'p-helper', '&#128587;', "Rebbe's helper for a day", 50000, 'prize', 'Hand out papers, run errands and help your rebbe all day.'],
   ['real', 'p-dvar', '&#127908;', 'Say the dvar Torah on the loudspeaker', 100000, 'prize', 'The whole school hears your dvar Torah.'], ['real', 'p-hw', '&#128221;', 'Homework pass (one assignment)', 150000, 'prize', 'Skip one homework assignment, with your rebbe&rsquo;s OK.'],
   ['real', 'p-lunch', '&#127869;', 'Lunch with your Rebbe', 250000, 'prize', 'Eat your lunch with your rebbe. Just the two of you.'], ['real', 'p-sefer', '&#128218;', 'A sefer or book of your choice', 750000, 'prize', 'Pick a sefer or a book (staff approve it). It is yours to keep.'],
   ['fun', 'frame-gold', '&#128444;', 'Gold name frame', 15000, 'wear', 'Your name shines in a gold frame on your home page.'], ['fun', 'crown', '&#128081;', 'Royal crown', 30000, 'wear', 'A crown next to your name. Fit for a king of learning.'], ['fun', 'title-wiz', '&#129497;', 'Title: Math Wizard', 40000, 'wear', 'This title shows under your name.'],
   ['canteen', 'card-1', '&#128179;', 'Canteen Card $1', 20000, 'card', '$1.00 goes into your Canteen Cash. Buy food at the canteen.'], ['canteen', 'card-5', '&#128179;', 'Canteen Card $5', 100000, 'card', '$5.00 goes into your Canteen Cash.'],
   ['give', 'give-10', '&#128157;', 'Give $10 to Tashbar', 1000, 'donate', 'Tzedakah! Your money goes back to Tashbar.'], ['give', 'brick', '&#129521;', "A brick on the Builders' Wall", 25000, 'donate', 'Give $250 to Tashbar and your name goes on a brick of the Builders&rsquo; Wall.'], ['give', 'gift', '&#127873;', 'Send money to a friend', 0, 'gift', 'Pick a friend and how much to send. Up to $100 a day.']]
   .map(x => ({cat:x[0], id:x[1], emoji:x[2], name:x[3].replace(/&rsquo;/g, '’'), cents:x[4], kind:x[5], desc:x[6].replace(/&rsquo;/g, '’'), open:true}));
  items.forEach(x => { x.emoji = x.emoji.replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)); }); orders.forEach(o => { o.emoji = o.emoji.replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)); });
  const wk = [3120, 4480, 2250, 5110, 0, 0];
  const shouts = [{id:'n1', by:'Rabbi Katz', kind:'reply', text:'I got your note. Yes, bring your Chumash on Thursday and we will learn it together.', at:Date.now() - 864e5}, {id:'n2', by:'Mr. Levine', kind:'star', text:'Great work on fractions today. You did not give up!', at:Date.now() - 2 * 864e5}];
  return {
   v2Money: () => { const now = Date.now(), r = (h, c, why, kind) => ({at:now - h * 36e5, cents:c, why, kind}), rows = [r(1, 1000, 'Place Value 1 · passed the lesson', 'lesson'), r(1, 500, 'Place Value 1 · passed with no mistakes', 'lesson'), r(1.2, 100, 'Place Value 1 · 10 right in a row', 'lesson'),
     ...Array.from({length:9}, (_, i) => r(1.3 + i * .02, 50, 'Place Value 1 · right on the first try', 'lesson')), r(0.5, 2, "The Builders' Yard · right answer", 'game'), r(26, 1000, 'Place Value 2 · passed the lesson', 'lesson')];   /* a made-up 2.0 jar (src/V2Money.js shape) */
    const today = rows.filter(x => now - x.at < 12 * 36e5).reduce((a, x) => a + x.cents, 0), bal = rows.reduce((a, x) => a + x.cents, 0), d = new Date().getDay();
    return {ok:true, balance:bal, today, gamesToday:{cents:2, cap:300}, pay:{lesson:{right:50, streak:100, passed:1000, clean:500}, game:{right:2, streak:20, best:50, cap:300}},
     week:{days:[0, 1, 2, 3, 4, 5].map(i => ({day:'', cents: i === d ? today : i === d - 1 ? bal - today : 0})), earned:bal}, rows}; },
   stInfo: () => ({balance:cents / 100, items, owned, orders, canteen:{cash:12.5, rate:200, weekMax:500, weekUsed:100}, friends:[{id:'P1', name:'Moshe L.'}, {id:'P2', name:'Yosef R.'}], given:{mine:2500},
    week:{days:wk.map((c, i) => ({d:'', cents:c})), earned:wk.reduce((a, b) => a + b, 0), interest:620, spent:30000}}),
   stBuy: (id, opt) => { const x = items.find(i => i.id === id), c = x.kind === 'gift' ? opt.amount * 100 : x.cents; if (c > cents) throw new Error('You need ' + app.d$(c - cents) + ' more.'); if (owned.includes(id)) throw new Error('You already have it!');
    cents -= c; if (x.kind === 'wear' || x.kind === 'keep') owned.push(id); const o = {id:'o' + Date.now(), at:Date.now(), item:id, label: x.kind === 'gift' ? 'Gift to a friend' : x.name, emoji:x.emoji, cents:c, status: x.kind === 'prize' ? 'waiting' : 'done'}; orders.unshift(o); return {ok:true, order:o}; },
   talkLoad: () => ({staff:[{id:'T1', name:'Rabbi Katz'}, {id:'T2', name:'Mr. Levine'}, {id:'T3', name:'Rabbi Adler'}], shouts: shouts.map(n => ({...n, thanked:!!thanked[n.id]})), balance:cents / 100}),
   crSend: (to, text) => { if (String(text || '').trim().length < 1) throw new Error('Write your note first.'); return {ok:true, to:{T1:'Rabbi Katz', T2:'Mr. Levine', T3:'Rabbi Adler'}[to]}; },
   sgShoutSeen: (ids, thx) => { ids.forEach(i => { thanked[i] = thx; }); return {ok:true}; }
  };
 })());
 Object.assign(DEMO_API, V2.api);
 return {signIn, DEMO_API, DEMO_CN, DEMO_PAR, DEMO_KID};
}
