/* v2/app/grammar/g3-71.js: Grammar Level 3, Lesson 71: Prepositional phrases (GRAM.L03.56).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 95). Our own sentences.
   The rules taught: a prepositional phrase starts with a preposition and ends with a noun (under the table). Words that tell about
   the noun stay inside it (inside the yellow boots). The phrase tells where, when or how.
   Break-tested: every tap line has one phrase and no word twice (no The ... the lines), so the tapped words are one set; no to
   before a verb, no of, no two-word prepositions; a "whole phrase" choice is never decided by a comma (commas are Lesson 72);
   the big step fixes phrases that stop before their noun, and its wrong choices are not sentences (looked the table), never an
   adverb like looked in, which is right. A phrase can open the sentence, so every build lists that order in alt (MISTAKES 65);
   builds give the phrase in the prompt (Where? In the pond.) and the extra tile is a preposition that changes it.
   Every "What does it tell?" choice (where, when, how) is right at least once in practice and once in the check (MISTAKES 47).
   Two-right test: each pick has one phrase of the kind it asks for.
   Who's right?: Dovid (we), Chaim (L2), Avi (check).
   Builds on: Level 3, Lesson 70 (prepositions). Story: Pickle the turtle (g2-turtle). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var TPP = 'Tap the prepositional phrase.', WP = 'Which is the prepositional phrase?', WT = 'What does the phrase tell?',
  RT = 'Which is the whole phrase? Who\'s right?', END = 'Where does the phrase end?', WHOLE = 'Which one has a whole phrase?',
  WR = 'Which one is written right?', AW = 'Add the phrase that tells where. Build it.', AN = 'Add the phrase that tells when. Build it.',
  AH = 'Add the phrase that tells how. Build it.';
var BINS = ['Where', 'When', 'How'], TELL = ['where', 'when', 'how'];
GRU({
  id: 'gr-g3-71', code: 'GRAM.L03.56', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.56' },
  alt: { "Shmuli looked under the table.": ["Under the table Shmuli looked."], "Dov looked in the wooden box.": ["In the wooden box Dov looked."], "Now Pickle swims in the pond.": ["Pickle now swims in the pond.", "Pickle swims now in the pond.", "Pickle swims in the pond now."],   /* a phrase can open the sentence too (MISTAKES 65) */
    'Pickle hid under the rock.': ['Under the rock Pickle hid.'], 'Pickle swam in the pond.': ['In the pond Pickle swam.'],
    'Eli fed Pickle after lunch.': ['After lunch Eli fed Pickle.'], 'Shmuli caught Pickle with a net.': ['With a net Shmuli caught Pickle.'],
    'Pickle sat on the flat rock.': ['On the flat rock Pickle sat.'], 'Abba carried Pickle to the pond.': ['To the pond Abba carried Pickle.'],
    'Pickle ate after breakfast.': ['After breakfast Pickle ate.'], 'Hop sat on the step.': ['On the step Hop sat.'] },
  notRight: {"Dov looked in the box.": "finish the note: keep wooden", "Shmuli looked.": "finish the phrase: it ends at a noun", "Dov looked.": "finish the phrase: it ends at a noun", "Now Pickle swims.": "finish the phrase: it ends at a noun", "Pickle swims.": "finish the phrase: it ends at a noun"},
  skill: 'I can find prepositional phrases.',
  builds: 'Level 3, Lesson 70: prepositions',
  photos: [['/pics/g2-turtle-c1p3.webp', 'Shmuli and Eli crouch by a puddle on the wet sidewalk; Shmuli points at a little green turtle looking up at them'], ['/pics/g2-turtle-c2p1.webp', 'At a table by a sunny window, Shmuli pours pebbles and Eli plants a green plant in a clear tub; the turtle sits on a flat rock'], ['/pics/g2-turtle-c3p1.webp', 'Eli clutches his head in alarm beside a metal tub that holds only pebbles and water; Pickle is gone']],
  hook: { label: 'Where is Pickle?', title: 'Where did he <em>look</em>?',
    pic: '/pics/g2-turtle-c3p2.webp', alt: 'In the kitchen, boys search: Shmuli looks under the table, Eli feels inside a pair of yellow rain boots, Dov opens Hop\'s wooden box',
    pair: [{ text: 'Shmuli looked.' }, { text: 'Shmuli looked <b>under the table</b>.' }], point: 'Under the table tells where he looked.',
    lines: ['<b>Pickle the turtle was gone!</b>', 'The boys looked everywhere.', 'Today: prepositional phrases.'] },
  hookb: P(WP, S('Shmuli looked under the table.'), ['Shmuli looked under', 'looked under the', 'under the table'], 2, 'Under starts it, table ends it: <b>under the table</b>.', { pay: 'Under the table!' }),
  warm: [
    P('Which word is the preposition?', S('Pickle sat on a rock.'), ['sat', 'on', 'rock'], 1, 'On links Pickle to the rock: <b>on</b>.'),
    P('Which word tells how?', S('Eli held Pickle carefully.'), ['held', 'Pickle', 'carefully'], 2, 'How did he hold him? <b>Carefully</b>.')
  ],
  teach: [
    { label: 'the phrase', title: 'A phrase ends at a <em>noun</em>.', text: 'Pickle hid under the rock.',
      steps: [['<b>Under</b> starts the phrase.', [2], 'hB'], ['It ends at the noun: <b>the rock</b>.', [3, 4], 'hD']],
      end: 'Preposition + noun = a phrase.' },
    { label: 'words between', title: 'Words about the noun stay <em>inside</em>.', text: 'Eli looked inside the yellow boots.',
      steps: [['<b>Inside</b> starts it.', [2], 'hB'], ['<b>The yellow boots</b> ends it.', [3, 4, 5], 'hD']],
      end: 'Yellow tells about boots, so it stays in.' },
    { label: 'where, when, how', title: 'A phrase tells <em>where</em>, <em>when</em> or <em>how</em>.', text: 'Pickle swam in the pond after lunch.',
      steps: [['<b>In the pond</b> tells where.', [2, 3, 4], 'hB'], ['<b>After lunch</b> tells when.', [5, 6], 'hD']],
      end: 'With a net tells how.' }
  ],
  we: [
    T('Pickle hid in the boot.', ['in', 'the', 'boot'], TPP, 'In starts it, boot ends it: <b>in the boot</b>.', { hint: 'Start at the preposition. Stop at the noun.' }),
    W(RT, S('Eli looked inside the yellow boots.'), ['Chaim', 'Inside the. It starts with inside.'], ['Dovid', 'Inside the yellow boots. It ends at the noun.'], 1, 'It ends at the noun: <b>inside the yellow boots</b>.', { c: ['Avi', 'The yellow boots. It is a thing.'], hint: 'Where is the noun?', pay: 'Dovid got it!' }),
    So('What does the phrase tell?', BINS, [['in the tub', 0], ['under the table', 0], ['after breakfast', 1], ['before bedtime', 1], ['with a net', 2], ['with a smile', 2]], 'Where: <b>in, under</b>. When: <b>after, before</b>. How: <b>with</b>.', { hint: 'Ask: where? when? how?' }),
    B('Pickle hid under the rock.', AW, 'Where: <b>under the rock</b>.', ['over'], { show: S('Pickle hid. Where? Under the rock.'), hint: 'Put the phrase after hid.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick it', 'Level 3: build it'],
  L1: [
    T('Shmuli looked under the table.', ['under', 'the', 'table'], TPP, 'Under starts it, table ends it: <b>under the table</b>.'),
    P(WP, S('Dov opened the box after lunch.'), ['Dov opened the', 'opened the box', 'after lunch'], 2, 'After starts it, lunch ends it: <b>after lunch</b>.'),
    T('Pickle walked to the glass door.', ['to', 'the', 'glass', 'door'], TPP, 'To starts it, door ends it: <b>to the glass door</b>.'),
    P(WT, S('Eli caught Pickle with a net.'), TELL, 2, 'With a net tells <b>how</b>.'),
    T('Hop slept in his wooden box.', ['in', 'his', 'wooden', 'box'], TPP, 'In starts it, box ends it: <b>in his wooden box</b>.'),
    P(WT, S('Pickle swam before supper.'), TELL, 1, 'Before supper tells <b>when</b>.')
  ],
  L2: [
    P(END, S('Pickle sat on the flat rock.'), ['on', 'flat', 'rock'], 2, 'It ends at the noun: <b>rock</b>.'),
    P('Which phrase tells where?', S('Pickle swam in the pond after lunch.'), ['in the pond', 'after lunch', 'Pickle swam'], 0, 'Where: <b>in the pond</b>. After lunch tells when.'),
    W(RT, S('Abba sat on the big rock.'), ['Chaim', 'On the big rock. It ends at the noun.'], ['Naftali', 'On the. On starts it.'], 0, 'It ends at the noun: <b>on the big rock</b>.', { c: ['Dovid', 'The big rock. It is a thing.'], pay: 'Chaim got it!' }),
    P('Which phrase tells when?', S('Eli fed Pickle in the kitchen before bed.'), ['in the kitchen', 'before bed', 'Eli fed Pickle'], 1, 'When: <b>before bed</b>. In the kitchen tells where.'),
    P(WHOLE, '', ['Eli sat beside the.', 'Eli sat beside the tank.', 'Eli sat down beside.'], 1, 'Beside starts it, tank ends it: <b>beside the tank</b>.'),
    P(WT, S('Pickle ate in the tub.'), TELL, 0, 'In the tub tells <b>where</b>.')
  ],
  L3: [
    B('Pickle swam in the pond.', AW, 'Where: <b>in the pond</b>.', ['on'], { show: S('Pickle swam. Where? In the pond.') }),
    B('Eli fed Pickle after lunch.', AN, 'When: <b>after lunch</b>.', ['before'], { show: S('Eli fed Pickle. When? After lunch.') }),
    B('Shmuli caught Pickle with a net.', AH, 'How: <b>with a net</b>.', ['in'], { show: S('Shmuli caught Pickle. How? With a net.') }),
    B('Pickle sat on the flat rock.', AW, 'Where: <b>on the flat rock</b>.', ['under'], { show: S('Pickle sat. Where? On the flat rock.') })
  ],
  big: { label: 'The search note', pic: '/pics/g2-turtle-c3p3.webp', alt: 'Shmuli kneels at the glass door and points at Pickle, who stands at the door looking out at a pond',
    lines: ['<b>Eli wrote about the search.</b>', 'Each phrase lost its noun. Fix each line.'],
    steps: [
      B("Shmuli looked under the table.", "Finish the phrase. Build it.", "A phrase ends at a noun: <b>under the table</b>.", ["of"], {"from": "Shmuli looked under the.", "to": "*", "pay": "Fixed!"}),
      P("Which word ends the phrase?", S("Eli felt inside the yellow ___."), ["boots", "gently", "ran"], 0, "It ends at the noun: <b>inside the yellow boots</b>.", {"from": "Eli felt inside the yellow.", "to": "Eli felt inside the yellow boots."}),
      B("Dov looked in the wooden box.", "Finish the phrase. Build it.", "It ends at the noun: <b>in the wooden box</b>.", ["of"], {"from": "Dov looked in the wooden.", "to": "*"}),
      P("Which word ends the phrase?", S("We found Pickle at the glass ___."), ["door", "quickly", "found"], 0, "It ends at the noun: <b>at the glass door</b>.", {"from": "We found Pickle at the glass.", "to": "We found Pickle at the glass door."}),
      B("Now Pickle swims in the pond.", "Finish the phrase. Build it.", "It ends at the noun: <b>in the pond</b>.", ["of"], {"from": "Now Pickle swims in the.", "to": "*"})
    ] },
  oops: { who: 'Naftali', say: 'Naftali found the phrase. What went wrong?', wrote: 'Pickle sat on the flat rock. The phrase is <b>on the flat</b>.',
    opts: ['A phrase ends at the noun: on the flat rock.', 'Pickle is the phrase.', 'There is no phrase.'], right: 0,
    why: 'It ends at the noun: <b>on the flat rock</b>.', pay: 'Rock!',
    fix: B('Hop sat on the step.', AW, 'Where: <b>on the step</b>.', ['under'], { show: S('Hop sat. Where? On the step.') }) },
  mixed: [
    P('Which word is the preposition?', S('Hop sat behind a rock.'), ['sat', 'behind', 'rock'], 1, 'Behind links Hop to the rock: <b>behind</b>.'),
    P('Which word tells when?', S('We will look later.'), ['will', 'look', 'later'], 2, 'When will we look? <b>Later</b>.'),
    P('Which words fit?', S('Pickle is the ___ turtle of all.'), ['more famous', 'most famous', 'famousest'], 1, 'Of all: <b>most famous</b>.'),
    P('Which word fits?', S('Eli ran ___ than Shmuli.'), ['fast', 'faster', 'fastest'], 1, 'Than: two boys. <b>Faster</b>.')
  ],
  check: [
    T('Pickle hid behind a rock.', ['behind', 'a', 'rock'], TPP, 'Behind starts it, rock ends it: <b>behind a rock</b>.'),
    P(WP, S('Eli found Pickle after supper.'), ['Eli found Pickle', 'found Pickle after', 'after supper'], 2, 'After starts it, supper ends it: <b>after supper</b>.'),
    B('Pickle ate after breakfast.', AN, 'When: <b>after breakfast</b>.', ['before'], { show: S('Pickle ate. When? After breakfast.') }),
    P(WT, S('Pickle swam in the pond.'), TELL, 0, 'In the pond tells <b>where</b>.'),
    W(RT, S('Shmuli knelt by the glass door.'), ['Naftali', 'By the glass. By starts it.'], ['Avi', 'By the glass door. It ends at the noun.'], 1, 'It ends at the noun: <b>by the glass door</b>.', { c: ['Chaim', 'The glass door. It is a thing.'] }),
    So('What does the phrase tell?', BINS, [['on the step', 0], ['in the kitchen', 0], ['after Shabbos', 1], ['during the rain', 1], ['with a spoon', 2], ['with both hands', 2]], 'Where: <b>on, in</b>. When: <b>after, during</b>. How: <b>with</b>.'),
    P(END, S('Hop hid in the brown basket.'), ['in', 'brown', 'basket'], 2, 'It ends at the noun: <b>basket</b>.'),
    T('Eli held Pickle with both hands.', ['with', 'both', 'hands'], TPP, 'With starts it, hands ends it: <b>with both hands</b>.'),
    B('Abba carried Pickle to the pond.', AW, 'Where: <b>to the pond</b>.', ['from'], { show: S('Abba carried Pickle. Where? To the pond.') }),
    P(WT, S('Eli fed Pickle with a spoon.'), TELL, 2, 'With a spoon tells <b>how</b>.'),
    P(WHOLE, '', ['Pickle sat on the.', 'Pickle sat on the rock.', 'Pickle sat down on the.'], 1, 'On starts it, rock ends it: <b>on the rock</b>.'),
    P(WT, S('Pickle slept during the rain.'), TELL, 1, 'During the rain tells <b>when</b>.')
  ],
  done: { say: 'I can find prepositional phrases!', pic: '/pics/g2-turtle-c3p4.webp', alt: 'Abba, Shmuli and Eli watch from a rock as Pickle swims happily in a pond, with Hop beside them',
    made: 'The search note', home: 'At home, tell where your coat is with a phrase: on the hook.' }
});
