/* The guardian's permission to record (consent.js; FIX-PROMPT "STEP 4"). Made-up readers only, in Node.  node kriah-site/tests/consent.test.js */
'use strict';
const assert = require('assert'), K = require('../public/consent.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log('ok  ', m); };
const T0 = 1.8e12;

{ const S = {}; ok(K.needsAsk(S) && !K.canRecord(S) && !K.canTrain(S) && K.tag(S) === null, 'a new reader: asked first; nothing recorded, nothing trained'); }
{ const S = {consent:{v:2, role:'parent', at:T0, heard:true, saves:true}};
  ok(K.needsAsk(S) && !K.canRecord(S), 'the old one-line bundled agreement (v2) does not count: asked again'); }
{ const S = {}; assert.throws(() => K.give(S, {rec:true, train:true, by:'teacher'}), /parent or guardian/); n++; console.log('ok   a teacher\'s click cannot give it');
  ok(!S.consent && !K.canRecord(S), '... and nothing is saved'); }
{ const S = {}; assert.throws(() => K.give(S, {by:'parent'}), /yes or no/); n++; console.log('ok   question 1 must be answered (nothing pre-ticked)'); }

{ const S = {}, r = K.give(S, {rec:true, train:false, by:'parent'}, T0), c = S.consent;
  ok(K.canRecord(S) && !K.canTrain(S), 'yes to recording, no to training: recorded, never trained on');
  ok(c.rec.yes === true && c.rec.at === T0 && c.rec.by === 'parent' && c.train.yes === false && c.train.at === T0, 'the record keeps each answer, who gave it and when');
  ok(/^[A-Za-z0-9]{20}$/.test(c.rk) && c.v === 3 && c.keepYears === K.KEEP_YEARS && c.log.length === 1 && r.off === null, 'a random 20-letter reader key; one log line');
  const t = K.tag(S); ok(t.rk === c.rk && t.train === false && t.cv === 3 && Object.keys(t).length === 3, 'a recording carries only rk, train and cv (no name, no id)');
  const rk = c.rk, r2 = K.give(S, {rec:true, train:false, by:'parent'}, T0 + 1000);
  ok(S.consent.rec.at === T0 && S.consent.log.length === 1 && r2.off === null, 'the same answers again: nothing changes, the first time is kept');
  const r3 = K.give(S, {rec:true, train:true, by:'parent'}, T0 + 2000);
  ok(K.canTrain(S) && S.consent.train.at === T0 + 2000 && S.consent.rec.at === T0 && S.consent.rk === rk && S.consent.log.length === 2 && r3.off === null, 'later yes to training: its own time; the key stays');
  const r4 = K.give(S, {rec:true, train:false, by:'guardian'}, T0 + 3000);
  ok(!K.canTrain(S) && K.canRecord(S) && r4.off === 'train' && S.consent.train.by === 'guardian', 'training turned off later: off = "train" (the school\'s tools are told)');
  const r5 = K.give(S, {rec:false, train:true, by:'parent'}, T0 + 4000);
  ok(!K.canRecord(S) && !K.canTrain(S) && S.consent.train.yes === false && r5.off === 'all' && K.tag(S).train === false, 'recording turned off: no recording, and training cannot stay on; off = "all"');
  ok(S.consent.log.length === 4 && S.consent.rk === rk, 'the log has every change; the key never changes'); }

{ const S = {}; K.give(S, {rec:false, train:true, by:'parent'}, T0);
  ok(!K.canRecord(S) && !K.canTrain(S) && !K.needsAsk(S), 'no to recording: he still reads (microphone on), nothing saved, not asked again'); }

// the card: two separate questions, nothing ticked for a new reader; question 2 is off until question 1 is yes
{ const h = K.cardHTML({}, 'Dovi', 'parent');
  ok(/1\. Recording his reading/.test(h) && /2\. Teaching a computer to listen \(optional\)/.test(h), 'the card asks two separate questions');
  ok(!/kkc-rec" value="(yes|no)" checked/.test(h) && /id="kkc-train" disabled/.test(h), 'a new reader: question 1 has nothing ticked; question 2 waits for a yes');
  ok(/deleted after 2 years/.test(h) && /never give it to anyone outside the school/.test(h) && /Saying no changes nothing for Dovi/.test(h), 'it says how long it is kept, who can hear it, and that no changes nothing');
  ok(/parent or guardian/.test(K.cardHTML({}, 'Dovi', 'teacher')) && !/input/.test(K.cardHTML({}, 'Dovi', 'teacher')), 'a teacher sees why it must wait for the parent, and no buttons');
  ok(!/<script/.test(K.cardHTML({}, '<script>x</script>', 'parent')), 'his name is escaped'); }
console.log(`consent: all ${n} checks passed`);
