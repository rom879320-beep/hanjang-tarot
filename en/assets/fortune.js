/* 오늘의 운세 · 별자리 · 띠별 운세: 날짜와 고른 값으로 하루 동안 같은 결과가 나와요. 문장은 모두 직접 썼어요. */
window.Fortune = (() => {
  const P = {
    total: [
      'The morning may get a little tangled, but things flow smoothly from the afternoon on. Save the important stuff for after lunch.',
      'Small bits of luck keep showing up today. Don\'t brush off the little coincidences you run into.',
      'Even if your mind is racing, rushing will cost you. Today, finishing one thing at a time wins.',
      'You\'ll hear praise you didn\'t expect. Take it humbly, but let yourself enjoy it.',
      'Your energy runs a bit low today. Push back any demanding plans and get to bed early.',
      'A perfect day to deal with the messages or tasks you\'ve been putting off. You\'ll feel lighter once they\'re done.',
      'Try something new and it\'ll be well received. Even walking a different route than usual can change your mood.',
      'You\'ll really feel the support of the people around you today. Don\'t hold back on saying thank you.',
      'Small slips of the tongue are easy today. Think twice before starting an important conversation.',
      'The work you\'ve kept at is finally starting to get noticed. Go ahead and give yourself some credit today.',
      'Even if plans change, things drift in a better direction. Roll with it.',
      'Time on your own brings you luck. A walk or a bit of tidying will clear your head.',
      'It may look like an ordinary day, but one moment will stick with you. Snap a photo of it.',
      'You\'ll find the answer to something you\'ve been hesitating over. Trust what drew you in first.'
    ],
    love: [
      'A quick "how are you?" you send first gets a warmer reply than you expect.',
      'If you\'re seeing someone, one small kind gesture changes the whole day. If you\'re single, someone in a new place catches your eye.',
      'It\'s easy to feel touchy today. Whatever hurt you can wait until tomorrow.',
      'A little flutter starts with a light joke. Don\'t overthink it.',
      'A slow reply doesn\'t mean their feelings have cooled. Today, the one who waits wins.',
      'One honest sentence brings the two of you a step closer.',
      'An old flame may come to mind. Memories are easier when you leave them as memories.',
      'Your charm shows naturally today. Just being yourself is more than enough.',
      'Sharing something delicious softens hearts. Go ahead and make plans.',
      'Watch what they do, not what they say, and you\'ll find your answer.',
      'When you focus on yourself instead of romance, love tends to find you.',
      'A small gift or message turns into something really touching.'
    ],
    money: [
      'Skip the impulse buys and it\'s a smooth day. Look at your cart again tomorrow.',
      'A small, unexpected bit of money comes in. Enjoy it, but don\'t spend it right away.',
      'Money may seem to be flying out, but it\'s spending you actually need. Just keep the receipts.',
      'Better not to bring up money today. Hold off on lending or borrowing.',
      'Keep an eye out for discounts and perks and you\'ll come out ahead. Look one more time before you buy.',
      'A good day to clean up subscriptions and auto-payments you forgot about.',
      'Small amounts add up to real strength. Try starting a spare-change jar.',
      'Treat someone to a meal and the kindness comes back to you in another form.',
      'An unplanned expense may pop up. Keep a little money set aside.',
      'An idea for making some pocket money comes to you. Jot it down; it\'ll come in handy.',
      'Tidy up your wallet and your money flow tidies up too.',
      'Luck is on the selling side, not the buying side. Try clearing out things you don\'t use.'
    ],
    work: [
      'Your focus is sharp, so you can finish what you\'ve been putting off.',
      'An idea you share in a meeting or class gets a great response.',
      'Small mistakes slip in easily. Check once more before you hit send.',
      'There\'s a hint hidden in what your boss or teacher says.',
      'Working with others picks up the pace more than going it alone.',
      'A better day for wrapping up what you\'ve started than for starting something new.',
      'Ideas keep bubbling up today. Write them down the moment they come.',
      'Something worth praising happens. Your effort is starting to show.',
      'Your schedule may get tangled. Start the morning by putting your to-dos in order.',
      'Low motivation is okay. Start with the easy stuff and you\'ll find your rhythm.',
      'Ask for help and things work out more easily than you think.',
      'Start a little earlier than usual and the whole day feels roomier.'
    ],
    advice: [
      'Today, try saying "later" just one less time.',
      'A glass of water and a short walk help more than you\'d think.',
      'Send a quick line to someone you\'re grateful for.',
      'Aim for done, not perfect.',
      'Put your phone down a little earlier before bed.',
      'Practice saying no with a smile.',
      'Write down one thing you did well today before you sleep.',
      'Start your day with a favorite song.',
      'Clear just one thing off your desk and your head clears too.',
      'Whatever\'s weighing on you, take one small step on it first.',
      'When you catch yourself comparing, pause and take a breath.',
      'Eat something warm and take care of your body.'
    ],
    color: ['Lavender', 'Cream', 'Sky blue', 'Coral', 'Mint', 'Navy', 'Lemon yellow', 'Burgundy', 'Silver gray', 'Green', 'Pink', 'White'],
    item: ['Handkerchief', 'Earbuds', 'Ballpoint pen', 'Hair tie', 'Tumbler', 'Postcard', 'Coin', 'Ring', 'Bookmark', 'Scented candle', 'Lip balm', 'Keychain']
  };
  const SIGNS = [
    ['aries', 'Aries', 'Mar 21 – Apr 19', 'A sign that\'s quick off the mark. Today, too, luck sticks to whoever moves first.'],
    ['taurus', 'Taurus', 'Apr 20 – May 20', 'A sign that goes slow but sure. You draw strength from what\'s familiar.'],
    ['gemini', 'Gemini', 'May 21 – Jun 21', 'A curious sign. You\'ll pick up good news in the middle of a conversation.'],
    ['cancer', 'Cancer', 'Jun 22 – Jul 22', 'A warm-hearted sign. The more you look after the people close to you, the more your luck grows.'],
    ['leo', 'Leo', 'Jul 23 – Aug 22', 'A sign that shines just by being there. It\'s a good day to step into the spotlight.'],
    ['virgo', 'Virgo', 'Aug 23 – Sep 22', 'A sign whose secret weapon is attention to detail. The little things make the difference.'],
    ['libra', 'Libra', 'Sep 23 – Oct 22', 'A sign that knows balance. Playing the go-between suits you well.'],
    ['scorpio', 'Scorpio', 'Oct 23 – Nov 22', 'A sign that digs deep. Look beneath the surface and the answer appears.'],
    ['sagittarius', 'Sagittarius', 'Nov 23 – Dec 21', 'A freedom-loving sign. A new place will lift your mood.'],
    ['capricorn', 'Capricorn', 'Dec 22 – Jan 19', 'A sign with serious staying power. What you\'ve quietly built up pays off today.'],
    ['aquarius', 'Aquarius', 'Jan 20 – Feb 18', 'A sign that thinks differently. Your one-of-a-kind ideas are welcome.'],
    ['pisces', 'Pisces', 'Feb 19 – Mar 20', 'A deeply sensitive sign. Trust your intuition and the path appears.']
  ];
  const TTI = [
    ['Rat', 'A quick-witted sign. You don\'t let small chances slip by.'],
    ['Ox', 'A sign whose strength is hard work. Steady effort comes back as results.'],
    ['Tiger', 'A sign with big courage. A good day to take on what you\'ve been hesitating over.'],
    ['Rabbit', 'A gentle, kind sign. Soft words bring people together.'],
    ['Dragon', 'A sign with big energy. A good day to think big.'],
    ['Snake', 'A thoughtful, deep sign. What you\'ve quietly prepared shines.'],
    ['Horse', 'An active sign. The more you move, the more luck follows.'],
    ['Goat', 'A mild-mannered sign. You benefit from the people by your side.'],
    ['Monkey', 'A sign full of wit. Quick thinking solves the problem.'],
    ['Rooster', 'A hardworking sign. Make good use of the morning and the whole day goes well.'],
    ['Dog', 'A deeply loyal sign. Keeping promises with people you trust brings luck.'],
    ['Pig', 'A sign blessed with good fortune. Today, what you give comes back to you.']
  ];
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const pick = (arr, seed, salt) => arr[hash(seed + '|' + salt) % arr.length];
  const stars = (seed, salt) => 2 + hash(seed + '#' + salt) % 4; /* 2~5개 */
  function read(key) {
    const seed = today() + '|' + key;
    const r = {};
    ['total', 'love', 'money', 'work', 'advice', 'color', 'item'].forEach(k => { r[k] = pick(P[k], seed, k); });
    r.s = { total: stars(seed, 't'), love: stars(seed, 'l'), money: stars(seed, 'm'), work: stars(seed, 'w') };
    r.num = 1 + hash(seed + 'n') % 9;
    return r;
  }
  function signOf(m, d) {
    const edges = [[1, 20, 10], [2, 19, 11], [3, 21, 0], [4, 20, 1], [5, 21, 2], [6, 22, 3], [7, 23, 4], [8, 23, 5], [9, 23, 6], [10, 23, 7], [11, 23, 8], [12, 22, 9]];
    const [, day, idx] = edges[m - 1];
    return d >= day ? idx : (idx + 11) % 12;
  }
  const ttiOf = y => ((y - 4) % 12 + 12) % 12;
  return { read, SIGNS, TTI, signOf, ttiOf, today };
})();
