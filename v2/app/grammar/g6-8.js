/* v2/app/grammar/g6-8.js: Grammar Level 6, Lesson 8: Linking verbs, predicate nouns and predicate adjectives (GRAM.L06.08). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the newsletter staff page).
   The rules taught, each checked against words that could break it:
   - A linking verb joins the subject to a word in the predicate: a predicate noun renames the subject, a predicate adjective
     describes it. The test: put in is or was; if it still makes sense, the verb links.
   - Breakers: look, feel, taste, smell, sound, grow, turn are action verbs too ('looked at the clock', 'felt the wall', 'tasted
     the soup', 'grew tomatoes', 'turned the page'): every 'linking or action?' item has one line of the kind asked, and the
     test (is/was) is in its How to do it; 'is' as a helper ('is singing') never appears here (Lesson 9); a word after an action
     verb is a direct object, the third choice in every 'What is the bold word?'.
   - Builds of a predicate noun can be turned round ('Our editor is Akiva' / 'Akiva is our editor'): each starts with Our or
     The, so the turned-round line (in alt) can be built (MISTAKES 80).
   TWO-RIGHT TEST: each 'What is the bold word?' sentence has one verb and one bold word with one job; each 'Which word is the
   linking verb?' has one verb; every 'uses X as a linking verb / action' pick has exactly one line of that kind. Who's right?:
   Yehuda right in Together, Binyamin in the check (MISTAKES 85). Builds on: Level 6, Lesson 7 (transitive and intransitive).
   Engine: gr-unit.js (C.per 5).
   GR6-FIX (2026-12-22, S1): 'Which word is the linking verb?' is a tap on the word in the sentence; a predicate noun or adjective is
   tapped where it stands (the direct-object lines stay 'What is the bold word?', so the contrast stays); 'which one uses X as a
   linking verb' is 'Tap every sentence with a linking verb' over four sentences, two of each kind. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var BOLD = 'What is the bold word?';
var PN3 = ['a predicate noun', 'a predicate adjective', 'a direct object'];
var LVQ = 'Which word is the linking verb?';
var LINK = 'Add a linking verb. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-8', code: 'GRAM.L06.08', per: 5,
  skill: 'I can find linking verbs and predicate words.',
  builds: 'Level 6, Lesson 7: transitive and intransitive verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L06.08' },
  alt: {
    'Our editor is Akiva.': ['Akiva is our editor.'],
    'The photographer is Menachem.': ['Menachem is the photographer.'] },
  photos: [['/pics/lang-mech7-red-pen-proof.webp', 'A boy circles a word on the sale notice with a red pen'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy marks the newsletter page with a red pen']],
  hook: { label: 'Linking verbs', title: 'The same <em>boy</em>?',
    pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word on the sale notice with a red pen',
    pair: [{ text: 'Akiva <b>is</b> the editor.' }, { text: 'Akiva <b>thanked</b> the editor.' }],
    point: 'In number 1, <b>is</b> links Akiva to editor: they are the same boy. In number 2, <b>thanked</b> is an action.',
    lines: ['Akiva is the editor.', 'Akiva thanked the editor.'] },
  hookb: P(BOLD, 'Akiva is the <b>editor</b>.', PN3, 0, '<b>Editor</b> renames Akiva: a predicate noun.', { pay: 'Predicate noun!' }),
  warm: [
    P('Which word is the direct object?', '<b>The choir sang softly.</b>', ['choir', 'softly', 'none'], 2, 'Sang what? Nothing. <b>Softly</b> tells how.'),
    P('Which sentence has a transitive verb?', '', ['The boys rested.', 'The boys painted the sign.', 'The boys sat quietly.'], 1, 'Painted what? <b>The sign</b>.')
  ],
  teach: [
    { label: 'predicate noun', title: 'A linking <em>verb</em>', text: 'Akiva is the editor.',
      steps: [['<b>Is</b> shows no action.', [1], 'hA'], ['It links Akiva to <b>editor</b>. Editor renames Akiva.', [3], 'hB']],
      end: 'A linking verb joins the subject to a word that renames it. That word is a predicate noun.' },
    { label: 'predicate adjective', title: 'A predicate <em>adjective</em>', text: 'The newsletter looks great.',
      steps: [['<b>Looks</b> links newsletter to great.', [2], 'hA'], ['<b>Great</b> describes the newsletter.', [3], 'hB']],
      end: 'A predicate adjective describes the subject.' },
    { label: 'the is test', title: 'Linking or <em>action</em>?', vs: 'The soup tasted salty.', text: 'Akiva tasted the soup.',
      steps: [['Put in was: <b>Akiva was the soup</b>? No.', [1], 'hA'], ['So <b>tasted</b> is an action here. <b>Soup</b> is a direct object.', [3], 'hB']],
      end: 'The test: put in is or was. If it still makes sense, the verb links.' }
  ],
  we: [
    T('The hall seemed empty.', ['seemed'], 'Tap the linking verb.', '<b>Seemed</b> links hall to empty. The hall was empty.', { hint: 'Which word joins hall to empty?' }),
    P(BOLD, 'The cocoa was <b>hot</b>.', PN3, 1, '<b>Hot</b> describes the cocoa: a predicate adjective.', { hint: 'Does it name the cocoa, or tell what it is like?' }),
    F('Tap every sentence with a linking verb.', ['The page looks neat.', 'Akiva looked at the page.', 'Ezra became the editor.', 'Ezra thanked the editor.'], ['The page looks neat.', 'Ezra became the editor.'], 'The page is neat. Ezra is the editor. The other two are actions.', { hint: 'Put in is or was. Does it still make sense?' }),
    W('Who is right?', '<b>Ezra felt the soft coat.</b> Is felt a linking verb?', ['Avrumi', 'Yes. Feel is on the list of linking verbs.'], ['Yehuda', 'No. Ezra was the coat? No. It is an action.'], 1, 'Put in was: <b>Ezra was the soft coat</b> makes no sense. So <b>felt</b> is an action, and <b>coat</b> is a direct object.', { c: ['Binyamin', 'Yes. Soft describes Ezra.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the linking verb', 'Level 2: noun, adjective or object?', 'Level 3: linking or action?'],
  L1: [
    T('Menachem is the photographer.', ['is'], 'Tap the linking verb.', '<b>Is</b> links Menachem to photographer.'),
    T('The snow looked deep.', ['looked'], 'Tap the linking verb.', '<b>Looked</b> links snow to deep. The snow was deep.'),
    T('The boys became reporters.', ['became'], 'Tap the linking verb.', '<b>Became</b> links boys to reporters.'),
    T('The soup smelled wonderful.', ['smelled'], 'Tap the linking verb.', '<b>Smelled</b> links soup to wonderful. The soup was wonderful.'),
    T('The hall was cold and dark.', ['cold', 'dark'], 'Tap the 2 predicate adjectives.', '<b>Cold</b> and <b>dark</b> describe the hall.'),
    T('Yisroel seemed tired.', ['seemed'], 'Tap the linking verb.', '<b>Seemed</b> links Yisroel to tired.'),
    T('Ezra is a writer and a singer.', ['writer', 'singer'], 'Tap the 2 predicate nouns.', '<b>Writer</b> and <b>singer</b> rename Ezra.')
  ],
  L2: [
    T('Ezra was the leader.', ['leader'], 'Tap the predicate noun.', '<b>Leader</b> renames Ezra: a predicate noun.'),
    T('The pages looked neat.', ['neat'], 'Tap the predicate adjective.', '<b>Neat</b> describes the pages: a predicate adjective.'),
    P(BOLD, 'Ezra thanked the <b>leader</b>.', PN3, 2, 'Thanked whom? The <b>leader</b>: a direct object. Thanked is an action.'),
    T('The rain became snow.', ['snow'], 'Tap the predicate noun.', 'The rain was snow: <b>snow</b> renames it. A predicate noun.'),
    T('The boys felt proud.', ['proud'], 'Tap the predicate adjective.', '<b>Proud</b> describes the boys: a predicate adjective.'),
    P(BOLD, 'Menachem drew a <b>picture</b>.', PN3, 2, 'Drew what? A <b>picture</b>: a direct object.'),
    T('The newsletter is short and funny.', ['short', 'funny'], 'Tap the 2 predicate adjectives.', '<b>Short</b> and <b>funny</b> describe the newsletter.')
  ],
  L3: [
    F('Tap every sentence with a linking verb.', ['Akiva looked tired.', 'Akiva looked at the clock.', 'The hall grew quiet.', 'Zeidy grew tomatoes.'], ['Akiva looked tired.', 'The hall grew quiet.'], 'Akiva was tired. The hall was quiet. Looked at the clock and grew tomatoes are actions.', { hint: 'Put in is or was. Does it still make sense?' }),
    F('Tap every sentence with a linking verb.', ['Ezra felt the wall.', 'Ezra felt happy.', 'The soup tasted salty.', 'Akiva tasted the soup.'], ['Ezra felt happy.', 'The soup tasted salty.'], 'Ezra was happy. The soup was salty. Felt the wall and tasted the soup are actions.', { hint: 'Put in is or was. Does it still make sense?' }),
    F('Tap every sentence with an action verb.', ['The sky turned gray.', 'Ezra turned the page.', 'The choir sounded great.', 'Ezra sounded the alarm.'], ['Ezra turned the page.', 'Ezra sounded the alarm.'], 'Ezra was the page? No. Ezra was the alarm? No. Those are actions. The sky was gray; the choir was great.', { hint: 'Put in is or was. If it makes no sense, it is an action.' })
  ],
  big: { label: 'Fix the staff page', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy marks the newsletter page with a red pen',
    lines: ['<b>Akiva\'s staff page:</b>', 'Akiva our editor. Menachem the photographer. The pictures sharp. Ezra became. The boys felt proud.'],
    steps: [
      B('Our editor is Akiva.', LINK, '<b>Is</b> links Akiva to editor.', ['thanked'], { from: 'Akiva our editor.', to: '*' }),
      B('The photographer is Menachem.', LINK, '<b>Is</b> links Menachem to photographer.', ['took'], { from: 'Menachem the photographer.', to: '*' }),
      B('The pictures look sharp.', LINK, '<b>Look</b> links pictures to sharp.', ['took'], { from: 'The pictures sharp.', to: 'The pictures look sharp.' }),
      P('What is wrong with it?', 'Ezra became.', ['Became needs a word after it.', 'It needs a comma.', 'Nothing is wrong with it.'], 0, 'Ezra became what? It needs a predicate noun.'),
      B('Ezra became our writer.', 'Fix it. Add a predicate noun.', '<b>Writer</b> renames Ezra: a predicate noun.', ['thanked'], { from: 'Ezra became.', to: 'Ezra became our writer.' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>In "Ezra tasted the latke," latke is a predicate noun.</b>',
    opts: ['Tasted is an action. Latke is a direct object.', 'Latke is a predicate adjective.', 'Nothing is wrong with it.'], right: 0,
    why: 'Put in was: <b>Ezra was the latke</b>? No. <b>Tasted</b> is an action, so <b>latke</b> is a direct object.', pay: 'Direct object!',
    fix: B('The latke tasted crisp.', 'Now use tasted as a linking verb.', '<b>Crisp</b> describes the latke: a predicate adjective.', []) },
  mixed: [
    P('Which word is the direct object?', '<b>Everyone waited outside.</b>', ['everyone', 'outside', 'none'], 2, 'Waited what? Nothing. <b>Outside</b> tells where.'),
    P('Which word is the indirect object?', '<b>Rabbi Rosen gave Akiva a pen.</b>', ['Akiva', 'pen', 'Rosen'], 0, 'Gave a pen to whom? <b>Akiva</b>.'),
    P(BOLD, 'Menachem is our <b>photographer</b>.', PN3, 0, '<b>Photographer</b> renames Menachem: a predicate noun.'),
    P('Which one is a fragment?', '', ['After the party ended.', 'The party ended.', 'End the party.'], 0, '<b>After the party ended</b> needs more.')
  ],
  check: [
    T('The room felt warm.', ['felt'], 'Tap the linking verb.', '<b>Felt</b> links room to warm. The room was warm.'),
    T('Ezra is our writer.', ['writer'], 'Tap the predicate noun.', '<b>Writer</b> renames Ezra: a predicate noun.'),
    T('The latkes were crisp.', ['crisp'], 'Tap the predicate adjective.', '<b>Crisp</b> describes the latkes: a predicate adjective.'),
    P(BOLD, 'Ezra called the <b>writer</b>.', PN3, 2, 'Called whom? The <b>writer</b>: a direct object.'),
    F('Tap every sentence with a linking verb.', ['Menachem looked for his camera.', 'Menachem looked happy.', 'The bread smelled fresh.', 'Menachem smelled the bread.'], ['Menachem looked happy.', 'The bread smelled fresh.'], 'Menachem was happy. The bread was fresh. Looked for and smelled the bread are actions.'),
    T('The night was cold and windy.', ['cold', 'windy'], 'Tap the 2 predicate adjectives.', '<b>Cold</b> and <b>windy</b> describe the night.'),
    T('Akiva became the editor.', ['became'], 'Tap the linking verb.', '<b>Became</b> links Akiva to editor.'),
    T('The music sounded loud.', ['loud'], 'Tap the predicate adjective.', '<b>Loud</b> describes the music: a predicate adjective.'),
    T('Yisroel became a reporter.', ['reporter'], 'Tap the predicate noun.', '<b>Reporter</b> renames Yisroel: a predicate noun.'),
    W('Who is right?', '<b>The soup smelled spicy.</b> What is spicy?', ['Avrumi', 'A direct object. Smelled what? Spicy.'], ['Yehuda', 'A predicate noun. It names the soup.'], 2, 'The soup was spicy. <b>Spicy</b> describes it: a <b>predicate adjective</b>.', { c: ['Binyamin', 'A predicate adjective. It describes the soup.'] }),
    P('Which one uses felt as an action?', '', ['Akiva felt sick.', 'Akiva felt the snow.', 'Akiva felt cold.'], 1, 'Akiva was the snow? No. <b>Felt the snow</b> is an action.'),
    P(BOLD, 'Menachem fixed the <b>camera</b>.', PN3, 2, 'Fixed what? The <b>camera</b>: a direct object.')
  ],
  done: { say: 'I can find linking verbs and predicate words!', pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word on the sale notice with a red pen',
    made: 'Akiva\'s staff page, fixed', home: 'Tell how your supper tasted. Use a linking verb.' }
});
