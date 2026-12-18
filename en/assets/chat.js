/* 한장 타로 밤 채팅: 사람끼리 익명으로 나누는 밤 대화.
   config.js에 firebase 값이 있으면 실제 사람끼리 이어지고, demo가 true면 예시 대화로 돌아가요.
   둘 다 아니면 backend()가 null을 돌려줘서 '곧 문을 열어요' 화면만 보여요. */
window.NightChat = (() => {
  const C = window.TAROT_CONFIG || {};

  /* 닉네임: 형용사 + 명사 */
  const ADJ = ['Sleepy', 'Sparkly', 'Quiet', 'Shy', 'Brave', 'Mellow', 'Moonlit', 'Midnight', 'Violet', 'Squishy', 'Quirky', 'Kind', 'Sleepless', 'Dewy'];
  const NOUN = ['Fox', 'Cat', 'Owl', 'Bunny', 'Sock', 'Comet', 'Teacup', 'Penguin', 'Cloud', 'Bear', 'Candle', 'Jellyfish', 'Tangerine', 'Mole'];
  const nick = () => ADJ[Math.random() * ADJ.length | 0] + ' ' + NOUN[Math.random() * NOUN.length | 0];

  /* 말 거르기: 욕설은 가리고, 링크와 전화번호는 지워요 */
  /* 한국어 욕설은 \u 이스케이프로 적어 두었어요 (영어 화면에서도 걸러요) */
  const BAD = ['\uC2DC\uBC1C', '\uC528\uBC1C', '\uC528\uBC14', 'ㅅㅂ', 'ㅆㅂ', '\uBCD1\uC2E0', 'ㅂㅅ', '\uC886', '\uAC1C\uC0C8', '\uC9C0\uB784', '\uBBF8\uCE5C\uB188', '\uBBF8\uCE5C\uB144', '\uB2E5\uCCD0', '\uAEBC\uC838', '\uC139\uC2A4', 'fuck', 'shit', 'bitch', 'cunt', 'asshole', 'slut', 'whore', 'retard'];
  function clean(t) {
    let s = String(t).replace(/\s+/g, ' ').trim().slice(0, 200);
    s = s.replace(/(https?:\/\/|www\.)\S+|\b\S+\.(com|net|kr|io|me|ly|gg|xyz|co)\b\S*/gi, '(link hidden)');
    s = s.replace(/01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}/g, '(phone number hidden)');
    s = s.replace(/(\+\d{1,3}[-\s.]?)?\(?\d{3}\)?[-\s.]?\d{3}[-\s.]?\d{4}\b/g, '(phone number hidden)');
    BAD.forEach(w => { s = s.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '♡'.repeat(Math.min(w.length, 3))); });
    return s;
  }

  const THEMES = [
    { id: 'love', title: 'Love Troubles', desc: 'Texting, crushes, breakups' },
    { id: 'exam', title: 'Night Before the Exam', desc: 'Pulling an all-nighter together' },
    { id: 'work', title: 'Finally Off Work', desc: 'Let it all out about your workday' },
    { id: 'card', title: "Today's Card", desc: 'Bring the card you drew in Free Tarot and read it together' },
    { id: 'talk', title: 'Just Chatting', desc: "For everyone who can't sleep" }
  ];

  /* ---------- 미리보기용: 예시 사람들이 말을 거는 가짜 연결 ---------- */
  function demoBackend() {
    const SAY = {
      love: ['do you guys usually text first?', 'got The Lovers today, am I allowed to get my hopes up lol', 'no reply for 3 days… guess that means it\'s over', 'I\'m waiting too. let\'s hang in there together', 'drew a card about getting back together and got Judgement'],
      exam: ['exam at 9 tomorrow and I still have 2 chapters left, ugh', 'how many coffees are you on', 'got The Sun. I\'m choosing to believe', 'good luck everyone, you got this', 'one more hour and then I\'m sleeping'],
      work: ['worked late and just got home', 'tomorrow\'s Friday, that\'s the only thing keeping me going', 'asked about switching jobs and got the Six of Wands lol', 'you all worked hard today'],
      card: ['got The Star upright!', 'mine was The Tower reversed… scared me but the reading says it\'s ok', 'whoever got the Two of Cups, that\'s good love luck apparently', 'share your cards for today'],
      talk: ['hands up if you can\'t sleep', 'what are you snacking on tonight', 'any good songs for 3am?', 'it\'s raining outside my window']
    };
    const rooms = THEMES.map((t, i) => ({ id: t.id, title: t.title, desc: t.desc, theme: t.id, cap: 20, count: [12, 7, 5, 9, 16][i] }));
    let timer = null, me = null;
    const people = () => nick();
    return {
      demo: true,
      async start(n) { me = { uid: 'me', nick: n }; return me; },
      listRooms(cb) { cb(rooms.slice()); return () => {}; },
      async createRoom(title, cap) { const r = { id: 'r' + Date.now(), title, desc: 'Your room', theme: 'talk', cap, count: 1, mine: true }; rooms.unshift(r); return r; },
      join(room, onMsg) {
        const pool = SAY[room.theme] || SAY.talk;
        const others = Array.from({ length: 4 }, people);
        let i = 0;
        onMsg({ sys: true, text: `You've joined ${room.title}. The messages here are preview examples.` });
        const tick = () => { onMsg({ uid: 'u' + (i % 4), nick: others[i % 4], text: pool[i % pool.length], at: Date.now() }); i++; timer = setTimeout(tick, 3500 + Math.random() * 4000); };
        timer = setTimeout(tick, 1200);
        return () => clearTimeout(timer);
      },
      async send(room, msg, onMsg) { onMsg(Object.assign({ uid: me.uid, nick: me.nick, at: Date.now() }, msg)); },
      async report() { return true; },
      leave() { clearTimeout(timer); }
    };
  }

  /* ---------- 실제 연결: Firebase 실시간 데이터베이스 + 익명 로그인 ---------- */
  async function firebaseBackend(cfg) {
    const V = '10.12.2', base = `https://www.gstatic.com/firebasejs/${V}/`;
    const [{ initializeApp }, A, D] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-database.js')]);
    const app = initializeApp(cfg);
    const auth = A.getAuth(app), db = D.getDatabase(app);
    const { ref, push, set, remove, onValue, onChildAdded, query, orderByChild, limitToLast, serverTimestamp, onDisconnect, update } = D;
    let me = null, offs = [];
    const off = () => { offs.forEach(f => f()); offs = []; };
    return {
      demo: false,
      async start(n) { const c = await A.signInAnonymously(auth); me = { uid: c.user.uid, nick: n }; return me; },
      listRooms(cb) {
        /* 주제방은 늘 있고, 사람이 만든 방은 비면 목록에서 빠져요 */
        let rooms = {}, mem = {};
        const n = id => Object.keys(mem[id] || {}).length;
        const emit = () => {
          const themed = THEMES.map(t => ({ id: t.id, title: t.title, desc: t.desc, theme: t.id, cap: 20, count: n(t.id) }));
          const made = Object.entries(rooms).map(([id, r]) => ({ id, title: r.title, desc: 'Made by someone', theme: 'talk', cap: r.cap, count: n(id), fresh: Date.now() - (r.at || 0) < 6e4 }))
            .filter(r => r.count > 0 || r.fresh);
          cb(themed.concat(made));
        };
        const a = onValue(ref(db, 'rooms'), s => { rooms = s.val() || {}; emit(); });
        const b = onValue(ref(db, 'members'), s => { mem = s.val() || {}; emit(); });
        return () => { a(); b(); };
      },
      async createRoom(title, cap) {
        const r = push(ref(db, 'rooms'));
        await set(r, { title: clean(title).slice(0, 30), cap, owner: me.uid, at: serverTimestamp(), count: 1 });
        return { id: r.key, title, desc: 'Your room', theme: 'talk', cap, count: 1, mine: true };
      },
      join(room, onMsg) {
        off();
        const mref = ref(db, `members/${room.id}/${me.uid}`);
        set(mref, { nick: me.nick, at: serverTimestamp() }); onDisconnect(mref).remove();
        onMsg({ sys: true, text: `You've joined ${room.title}.` });
        offs.push(onChildAdded(query(ref(db, `msgs/${room.id}`), orderByChild('at'), limitToLast(60)), s => onMsg(Object.assign({ id: s.key }, s.val()))));
        offs.push(() => remove(mref));
        return off;
      },
      async send(room, msg) { await push(ref(db, `msgs/${room.id}`), Object.assign({ uid: me.uid, nick: me.nick, at: serverTimestamp() }, msg)); },
      async report(room, m, reason) { await push(ref(db, 'reports'), { room: room.id, msg: m.id || '', who: m.uid || '', text: (m.text || '').slice(0, 200), reason, by: me.uid, at: serverTimestamp() }); return true; },
      leave() { off(); }
    };
  }

  async function backend() {
    if (C.firebase && C.firebase.apiKey) { try { return await firebaseBackend(C.firebase); } catch (e) { console.warn('Firebase connection failed', e); return C.demo ? demoBackend() : null; } }
    return C.demo ? demoBackend() : null;
  }

  /* 무료 타로에서 뽑은 카드 (하루 동안 들고 다닐 수 있어요) */
  const DECK = (window.TAROT && window.TAROT.deck) || [];
  const byName = n => DECK.find(c => c.id === n || c.ko === n || c.kr === n) || null;
  /* 다른 언어 화면에서 보낸 카드도 알아보도록, 카드는 id(M0, C2…)로, 주제는 키(crush…)로 보내요 */
  const topicLabel = k => { const T = window.TAROT; return (T && T.topics && T.topics[k] && T.topics[k].kr) || String(k || ''); };
  function carried() {
    try {
      const s = JSON.parse(localStorage.getItem('hanjang_share') || 'null');
      if (!s || Date.now() - (s.t || 0) > 864e5) return null;
      const c = DECK.find(x => x.id === s.id);
      if (!c) return null;
      return { name: c.id, label: c.kr, rev: !!s.rev, topic: String(s.tk || '').replace(/[^a-z]/g, '').slice(0, 12), topicLabel: topicLabel(s.tk) || String(s.topic || '') };
    } catch (e) { return null; }
  }

  /* 운영 시간 (기본 밤 10시 ~ 아침 7시) */
  const HOURS = C.chatHours || [22, 7];
  function isOpen(d = new Date()) { const h = d.getHours(); return HOURS[0] > HOURS[1] ? (h >= HOURS[0] || h < HOURS[1]) : (h >= HOURS[0] && h < HOURS[1]); }
  function untilOpen(d = new Date()) { const o = new Date(d); o.setHours(HOURS[0], 0, 0, 0); if (o <= d) o.setDate(o.getDate() + 1); return o - d; }

  return { nick, clean, THEMES, backend, isOpen, untilOpen, HOURS, carried, byName, topicLabel };
})();
