/* 주제 세분화: 큰 주제 > 세부 주제. 세부 주제마다 쓰는 풀이, 세 장 자리 이름, 이야기 문장이 달라요.
   영어판 이야기 문장은 조사 표시 없이 {0} {1} {2}만 써요. 카드 핵심어(소문자 명사구)가 그 자리에 들어가요. */
(() => {
  const T = window.TAROT;
  const groups = [
    { k: 'today', kr: 'Today\'s Fortune', subs: ['today'] },
    { k: 'love', kr: 'Love', subs: ['crush', 'dating', 'reunion', 'mind'] },
    { k: 'study', kr: 'Study', subs: ['exam', 'focus'] },
    { k: 'money', kr: 'Money', subs: ['flow', 'save', 'side'] },
    { k: 'work', kr: 'Jobs · Work', subs: ['job', 'move', 'office'] },
    { k: 'people', kr: 'People', subs: ['friend', 'family', 'coworker'] }
  ];
  const topics = {
    today:   { kr: 'Today\'s Fortune', f: null, pos: ['The road behind', 'Right now', 'What\'s ahead'], ph: 'e.g. How should I spend today?' },
    crush:   { kr: 'Crush', f: 'love', pos: ['My heart', 'Their heart', 'Chance of it working out'], ph: 'e.g. Do they like me back?',
      st: 'Your heart holds {0}, and on their side you can see {1}. On the road that could bring you two together lies {2}.' },
    dating:  { kr: 'Dating', f: 'love', pos: ['Us right now', 'What we both want', 'Where it\'s heading'], ph: 'e.g. We\'ve been fighting a lot lately. Will we be okay?',
      st: 'Right now, {0} is flowing between you two. What you both really want is {1}. If things keep going this way, they lead to {2}.' },
    reunion: { kr: 'Getting Back Together', f: 're', pos: ['Why it ended', 'Them right now', 'Chance of meeting again'], ph: 'e.g. Will they reach out again?',
      st: 'What weighed most in the breakup was {0}. Right now they\'re caught up in {1}, and if you two meet again, the key will be {2}.' },
    mind:    { kr: 'Their Real Feelings', f: 'love', pos: ['What they show', 'What they hide', 'What they want from me'], ph: 'e.g. What do they really think of me?',
      st: 'On the outside they show {0}, but deep down they\'re holding on to {1}. What they want from you is {2}.' },
    exam:    { kr: 'Exams · Passing', f: 'study', pos: ['My skills now', 'What\'s left to do', 'The result'], ph: 'e.g. Will I pass this exam?',
      st: 'Your skills right now show {0}, and what\'s left to work on is {1}. In the result position, {2} came up.' },
    focus:   { kr: 'Study Flow', f: 'study', pos: ['How my studying is going', 'What gets in the way', 'What helps me'], ph: 'e.g. Why can\'t I focus on studying lately?',
      st: 'Lately, {0} runs through your studying. You\'re being held back by {1}, but {2} will be a big help.' },
    flow:    { kr: 'Money Flow', f: 'money', pos: ['Money coming in', 'Money going out', 'Money luck ahead'], ph: 'e.g. How will my money look this month?',
      st: 'On the money-coming-in side you can see {0}, and on the money-going-out side, {1}. Your money luck ahead leans toward {2}.' },
    save:    { kr: 'Spending · Saving', f: 'money', pos: ['My spending habits', 'Where money leaks', 'What to protect'], ph: 'e.g. What should I change to save more money?',
      st: 'Your spending habits carry a trace of {0}. Where your money leaks out, you can see {1}, and what you really need to protect is {2}.' },
    side:    { kr: 'Side Income', f: 'money', pos: ['The chance in front of me', 'What to watch out for', 'If I go for it'], ph: 'e.g. Is it a good idea to start a side gig?',
      st: 'The chance in front of you holds {0}. Something to watch out for is {1}, and if you go for it, it leads to {2}.' },
    job:     { kr: 'Job Hunting', f: 'work', pos: ['How ready I am', 'What I still need', 'Chances of getting in'], ph: 'e.g. How will this interview turn out?',
      st: 'Your preparation right now shows {0}. What you still need is {1}. In the position for getting in, {2} came up.' },
    move:    { kr: 'Changing Jobs', f: 'work', pos: ['My current job', 'The new place', 'If I make the move'], ph: 'e.g. Should I leave my company?',
      st: 'Your current job still holds {0}, while {1} is waiting at the new place. If you make the move, things flow toward {2}.' },
    office:  { kr: 'Work Life', f: 'work', pos: ['Where I stand', 'Coworkers and bosses', 'Where it\'s heading'], ph: 'e.g. Why is work so hard for me lately?',
      st: 'Where you stand right now, you can see {0}. Between you, your coworkers and your bosses flows {1}, and from here it leads to {2}.' },
    friend:  { kr: 'Friends', f: 'people', pos: ['Us right now', 'My friend\'s heart', 'How to get closer'], ph: 'e.g. Can I patch things up with a friend I\'ve drifted from?',
      st: 'Right now, there\'s {0} between you two. Your friend\'s heart shows {1}, and the clue to getting closer lies in {2}.' },
    family:  { kr: 'Family', f: 'people', pos: ['The mood at home', 'What hurts me', 'A way to work it out'], ph: 'e.g. I keep clashing with my family. What should I do?',
      st: 'Lately, the mood at home is tinged with {0}. The hurt you\'re carrying shows up as {1}. The clue to working things out lies in {2}.' },
    coworker:{ kr: 'Coworkers · Classmates', f: 'people', pos: ['Me and them', 'Why we clash', 'How to get along'], ph: 'e.g. Can I get along with a coworker who makes me uncomfortable?',
      st: 'Between you and this person flows {0}. The reason you clash seems to be {1}. The clue to getting along lies in {2}.' }
  };
  /* 예전 주소나 저장값의 주제 이름을 새 이름으로 이어 줘요 */
  const alias = { love: 'crush', money: 'flow', work: 'job' };
  const groupOf = k => (groups.find(g => g.subs.includes(k)) || groups[0]).k;

  T.groups = groups;
  T.topics = topics;
  T.topicAlias = k => topics[k] ? k : (alias[k] || 'today');
  T.groupOf = groupOf;
})();
