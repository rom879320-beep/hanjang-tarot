/* 카드 데이터: 메이저 22장은 직접 쓴 풀이, 마이너 56장은 수트 x 숫자 조합으로 풀이를 만들어요. */
window.TAROT = (() => {
  const M = (n, kr, en, kw, up, rev, love, money, work, motif) => ({ id: 'M' + n, major: true, num: n, kr, en, kw, up, rev, love, money, work, motif });
  const majors = [
    M(0,'The Fool','The Fool','New start · Freedom · Adventure','Your heart is moving ahead of the math. It\'s okay to take a light first step.','Jump in unprepared and you might miss your footing. Check one more time.','A thrilling connection is on its way, before it even has a name.','Try new income ideas on a small scale, and watch out for impulse spending.','You can see the seeds of a new field worth trying.','star'),
    M(1,'The Magician','The Magician','Talent · Action · The power to begin','You already hold the tools you need. Just take them out and use them.','Check whether you\'re all talk, or putting your talent in the wrong place.','If you make the first move, the response is better than you think.','The skills you have are about to turn into money.','A good time to turn the plans in your head into action.','infinity'),
    M(2,'The High Priestess','The High Priestess','Intuition · Secrets · Waiting','Not everything has come to light yet. Watch quietly and the answer will appear.','You\'re hiding your feelings too much, or ignoring your gut.','There are feelings no one has said out loud. Better not to rush.','Hold off on big decisions until you have more information.','A good time to study and prepare.','moon'),
    M(3,'The Empress','The Empress','Abundance · Care · Harvest','What you\'ve poured your heart into is ripening. Don\'t forget to look after yourself, too.','It\'s easy to slip into too much self-sacrifice, or to let things go slack.','Warm, steady affection is flowing.','Income grows and you feel more at ease.','Creative and design work goes especially well.','heart'),
    M(4,'The Emperor','The Emperor','Order · Responsibility · Leadership','Time to set your standards and hold your ground.','Stubbornness and control are making things stiff.','They may be dependable but not great at showing how they feel.','Money you\'ve managed with a plan starts to pay off.','A chance to lead, or a promotion, is on its way.','crown'),
    M(5,'The Hierophant','The Hierophant','Tradition · Advice · Learning','Proven methods and trustworthy advice will help you.','Are you bending too much to other people\'s standards?','A serious relationship, with the blessing of the people around you.','The safe, familiar way is the right answer.','Certificates, training or a mentor will open the way.','key'),
    M(6,'The Lovers','The Lovers','Choice · Attraction · Harmony','Look at both what your heart wants and what fits your values.','Your heart wavers and your expectations don\'t line up.','A strong pull, and you\'re standing at a fork in the relationship.','Opportunities come through things you do together.','You need to pick one of two paths.','heart'),
    M(7,'The Chariot','The Chariot','Momentum · Willpower · Victory','Once you pick a direction, you move fast.','Chase speed alone and you can lose your way.','Going straight for it works better than playing games.','You take a big step toward your money goal.','You pull a step ahead of the competition.','arrow'),
    M(8,'Strength','Strength','Patience · Gentle courage','You win by handling things gently, not by force.','Your confidence dips, or your emotions take over.','Kindness opens a closed heart.','What you\'ve saved bit by bit keeps adding up.','You handle difficult people and situations well.','infinity'),
    M(9,'The Hermit','The Hermit','Reflection · Time alone','Pause and look inward, and the path will appear.','Your time alone is starting to go on too long.','A time to step back and sort out your feelings.','A good time to cut back and review your spending.','Dig deep into one field and it becomes real expertise.','lantern'),
    M(10,'Wheel of Fortune','Wheel of Fortune','Turning point · Timing','The tide is turning. Grab the chance that comes.','The timing is off. It\'s fine to wait a little.','A fated meeting, or a reunion, is in the cards.','Unexpected money may come in.','A big change is beginning.','wheel'),
    M(11,'Justice','Justice','Balance · Fairness · Consequences','You get back what you put in. Judge honestly.','Things feel unfair, or a decision keeps getting pushed back.','Check the balance of what you give and what you get.','Read contracts and paperwork carefully.','Evaluations and reviews turn out fair.','scale'),
    M(12,'The Hanged Man','The Hanged Man','Pause · A new perspective','Look at it upside down and a new answer appears.','You\'re dragging things out with sacrifices that lead nowhere.','This relationship needs some patience.','Your money is tied up for now.','If you\'re stuck, try a different approach.','key'),
    M(13,'Death','Death','Endings · New beginnings','One thing has to end for the next to come. Time to clear things out.','You\'re holding on to something that needs to end.','A big change is coming to the relationship. Close one chapter, then start fresh.','A good time to break old spending habits.','One stage ends and a shift begins.','moon'),
    M(14,'Temperance','Temperance','Harmony · Adjustment · Recovery','The answer is moderation, not extremes.','Your balance is off and you\'re worn out.','A relationship where you slowly learn to fit together.','Balance the money coming in with the money going out.','Teamwork and coordination go smoothly.','scale'),
    M(15,'The Devil','The Devil','Obsession · Temptation · Bondage','Something you\'re drawn to is also tying you down. Look at what\'s holding you.','You\'re starting to break free from what bound you.','A strong attraction. Don\'t let it turn into obsession.','Watch out for overspending and debt.','You may be sticking with something just for the money.','eye'),
    M(16,'The Tower','The Tower','Sudden change · Revelation','An unexpected shake-up may come, but it shows you what\'s real.','You barely dodged a crisis, or you\'re putting off a change.','A sudden fight brings hidden stories to the surface.','Be ready for sudden expenses.','Your plans may change in a big way.','bolt'),
    M(17,'The Star','The Star','Hope · Healing · Inspiration','It\'s okay to believe again. Things are slowly getting better.','Your hopes took a hit and your motivation is low.','Wounds heal and a pure, simple fondness blooms.','Your long-term goals come into focus.','You\'re getting closer to the work you\'ve dreamed of.','star'),
    M(18,'The Moon','The Moon','Anxiety · Uncertainty · The unconscious','What you see isn\'t the whole story. Don\'t rush.','The fog is lifting and the truth starts to show.','There\'s a misunderstanding, or feelings haven\'t been confirmed yet.','Stay away from uncertain investments.','You don\'t have enough information. Check first.','moon'),
    M(19,'The Sun','The Sun','Success · Joy · Clarity','Everything comes to light and goes well.','Your joy may dim for a moment, but it brightens again soon.','An honest, happy relationship.','Good results land in your hands.','You get recognized and you succeed.','sun'),
    M(20,'Judgement','Judgement','A calling · Reassessment · Revival','Another chance is coming. Settle the past and answer the call.','You\'re stuck in self-blame or regret.','A reunion, a connection that starts over.','Money that\'s been sitting idle comes back to you.','News of a second try, or of passing, is on its way.','sun'),
    M(21,'The World','The World','Completion · Achievement · Wrapping up','You\'re closing a full circle well. The next stage is waiting.','One last piece is still missing.','A complete relationship. Talk of a shared future comes up.','You reach your goal.','You finish something big and move on to a wider world.','wheel')
  ];

  const suits = [
    { key:'W', kr:'Wands', en:'Wands', d:'passion and work', love:'An eager heart that rushes toward someone', money:'money you earn by working', work:'drive and new projects' },
    { key:'C', kr:'Cups', en:'Cups', d:'feelings and relationships', love:'A deepening bond', money:'money you spend where your heart goes', work:'your working relationships' },
    { key:'S', kr:'Swords', en:'Swords', d:'thoughts and words', love:'Honest conversation', money:'how you weigh the numbers', work:'your judgment and decisions' },
    { key:'P', kr:'Pentacles', en:'Pentacles', d:'money and everyday life', love:'Practical, steady security', money:'money you save and grow', work:'results and rewards' }
  ];
  /* 아래 받침·조사 도우미는 한국어판에서 쓰던 것이고, 영어판 화면 문장에는 쓰지 않아요 */
  const fin = w => { const c = w.charCodeAt(w.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0; };
  const I = w => w + (fin(w) ? '\uC774' : '\uAC00');
  const L = w => w + (fin(w) ? '\uC744' : '\uB97C');
  const N = w => w + (fin(w) ? '\uC740' : '\uB294');
  const cap = w => w.charAt(0).toUpperCase() + w.slice(1);
  const ranks = [
    { n:1, k:'Beginnings', kr:'Ace', en:'Ace', up:d=>`A new seed is sprouting in ${d}. It's a good time to start.`, rev:d=>`Things are slow to get going in ${d}. Don't rush it.`, tone:1 },
    { n:2, k:'Choice', kr:'Two', en:'Two', up:d=>`You're finding your balance in ${d}. Lay your options side by side and look.`, rev:d=>`You keep putting off a decision about ${d}.`, tone:0 },
    { n:3, k:'Teamwork', kr:'Three', en:'Three', up:d=>`Your world of ${d} grows thanks to the people beside you.`, rev:d=>`In ${d}, you and the people around you aren't quite in sync.`, tone:1 },
    { n:4, k:'Stability', kr:'Four', en:'Four', up:d=>`Things settle down in ${d}. It's fine to take a short rest.`, rev:d=>`Things have gotten too rigid in ${d}, and it feels stifling.`, tone:0 },
    { n:5, k:'Conflict', kr:'Five', en:'Five', up:d=>`There's friction or disappointment in ${d}.`, rev:d=>`The tension in ${d} is starting to ease.`, tone:-1 },
    { n:6, k:'Recovery', kr:'Six', en:'Six', up:d=>`Things recover in ${d}, and give-and-take flows easily.`, rev:d=>`In ${d}, you're still stuck on the past.`, tone:1 },
    { n:7, k:'Holding on', kr:'Seven', en:'Seven', up:d=>`In ${d}, it's time to stand firm and protect what's yours.`, rev:d=>`In ${d}, your strength is fading and you feel shaky.`, tone:0 },
    { n:8, k:'Speed', kr:'Eight', en:'Eight', up:d=>`Things move fast in ${d}. Keep your hands busy and steady.`, rev:d=>`Things get tangled and delayed in ${d}.`, tone:1 },
    { n:9, k:'The home stretch', kr:'Nine', en:'Nine', up:d=>`You're almost there in ${d}. Just a little further.`, rev:d=>`In ${d}, your worries have grown bigger than reality.`, tone:0 },
    { n:10, k:'Completion', kr:'Ten', en:'Ten', up:d=>`You come full circle in ${d}, and the weight of it comes too.`, rev:d=>`It's time to put down the burden you carry in ${d}.`, tone:0 },
    { n:11, k:'News', kr:'Page', en:'Page', up:d=>`News or a lesson about ${d} comes your way.`, rev:d=>`Inexperience shows in ${d}.`, tone:1 },
    { n:12, k:'Charging ahead', kr:'Knight', en:'Knight', up:d=>`You charge full speed toward your goals in ${d}.`, rev:d=>`In ${d}, watch out for rushing things.`, tone:1 },
    { n:13, k:'Care', kr:'Queen', en:'Queen', up:d=>`You handle ${d} with warmth and skill.`, rev:d=>`You're feeling sensitive when it comes to ${d}.`, tone:1 },
    { n:14, k:'Leadership', kr:'King', en:'King', up:d=>`You gain the power to lead in ${d}. The decision is yours.`, rev:d=>`You're getting stubborn when it comes to ${d}.`, tone:1 }
  ];
  const minors = [];
  suits.forEach(s => ranks.forEach(r => {
    minors.push({
      id: s.key + r.n, major: false, suit: s.key, num: r.n,
      kr: `${r.kr} of ${s.kr}`, en: `${r.en} of ${s.en}`,
      kw: `${r.k} · ${cap(s.d)}`,
      up: r.up(s.d), rev: r.rev(s.d),
      love: `${s.love} ${r.tone >= 0 ? 'comes alive' : 'hits a snag'}.`,
      money: `${r.tone >= 0 ? 'There\'s an opportunity in ' + s.money : 'Take a second look at ' + s.money}.`,
      work: `${r.tone >= 0 ? 'You get a boost in ' + s.work : 'Slow down and catch your breath in ' + s.work}.`
    });
  }));

  const topics = {
    today: { kr:'Today\'s Fortune', key:'up' },
    love:  { kr:'Love', key:'love' },
    reunion: { kr:'Getting Back Together', key:'love' },
    money: { kr:'Money', key:'money' },
    work:  { kr:'Work · Career', key:'work' }
  };

  return { majors, minors, deck: majors.concat(minors), suits, topics };
})();
