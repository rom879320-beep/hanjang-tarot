/* 한장 타로 밤 채팅: 사람끼리 익명으로 나누는 밤 대화.
   config.js에 firebase 값이 있으면 실제 사람끼리 이어지고, demo가 true면 예시 대화로 돌아가요.
   둘 다 아니면 backend()가 null을 돌려줘서 '곧 문을 열어요' 화면만 보여요. */
window.NightChat = (() => {
  const C = window.TAROT_CONFIG || {};

  /* 닉네임: 형용사 + 명사 */
  const ADJ = ['졸린', '반짝이는', '조용한', '수줍은', '용감한', '느긋한', '달빛', '새벽', '보랏빛', '말랑한', '엉뚱한', '다정한', '잠 못 드는', '촉촉한'];
  const NOUN = ['여우', '고양이', '올빼미', '토끼', '양말', '별똥별', '찻잔', '펭귄', '구름', '곰', '촛불', '해파리', '귤', '두더지'];
  const nick = () => ADJ[Math.random() * ADJ.length | 0] + ' ' + NOUN[Math.random() * NOUN.length | 0];

  /* 말 거르기: 욕설은 가리고, 링크와 전화번호는 지워요 */
  const BAD = ['시발', '씨발', '씨바', 'ㅅㅂ', 'ㅆㅂ', '병신', 'ㅂㅅ', '좆', '개새', '지랄', '미친놈', '미친년', '닥쳐', '꺼져', '섹스', 'fuck', 'shit', 'bitch'];
  function clean(t) {
    let s = String(t).replace(/\s+/g, ' ').trim().slice(0, 200);
    s = s.replace(/(https?:\/\/|www\.)\S+|\b\S+\.(com|net|kr|io|me|ly|gg|xyz|co)\b\S*/gi, '(링크는 가려져요)');
    s = s.replace(/01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}/g, '(전화번호는 가려져요)');
    BAD.forEach(w => { s = s.split(w).join('♡'.repeat(Math.min(w.length, 3))); });
    return s;
  }

  const THEMES = [
    { id: 'love', title: '연애 고민방', desc: '연락, 썸, 이별 이야기' },
    { id: 'exam', title: '시험 전날방', desc: '같이 버티는 밤샘 공부' },
    { id: 'work', title: '퇴근했다방', desc: '오늘 회사 이야기 털기' },
    { id: 'card', title: '오늘의 카드방', desc: '무료 타로에서 뽑은 카드 들고 같이 풀기' },
    { id: 'talk', title: '그냥 수다방', desc: '잠 안 오는 사람 모여요' }
  ];

  /* ---------- 미리보기용: 예시 사람들이 말을 거는 가짜 연결 ---------- */
  function demoBackend() {
    const SAY = {
      love: ['다들 연락 먼저 하는 편이에요?', '오늘 카드에서 연인 나왔는데 설레도 되나요ㅋㅋ', '3일째 답장 없으면 끝난 거겠죠…', '저는 기다리는 중이에요. 같이 버텨요', '재회 카드 뽑아 봤는데 심판 나왔어요'],
      exam: ['내일 9시 시험인데 아직 2단원 남았어요ㅠ', '커피 몇 잔째세요', '태양 카드 나왔어요. 믿습니다', '다들 화이팅이에요', '한 시간만 더 하고 잘래요'],
      work: ['오늘 야근하고 이제 집 왔어요', '내일 금요일이라 버텨요', '이직 카드 뽑았는데 여섯 완드 나옴ㅋㅋ', '다들 고생 많았어요'],
      card: ['별 정방향 뽑았어요!', '저는 탑 역방향… 무서웠는데 풀이 보니 괜찮대요', '컵 2 나오신 분 연애운 좋대요', '오늘 카드 공유해 주세요'],
      talk: ['잠 안 오는 사람 손', '야식 뭐 드세요', '새벽에 듣기 좋은 노래 추천해 주세요', '창밖에 비 와요'],
      one: ['안녕하세요 :)', '잠이 안 와서 들어왔어요', '오늘 카드 뭐 나왔어요?', '오 그 카드 좋은 거 아니에요?', '저는 컵 2 나왔는데 연애운이 좋대요', '이야기 나눠서 좋았어요. 푹 자요']
    };
    const rooms = THEMES.map((t, i) => ({ id: t.id, title: t.title, desc: t.desc, theme: t.id, cap: 30, count: [12, 7, 5, 9, 16][i] }));
    let timer = null, me = null;
    const people = () => nick();
    return {
      demo: true,
      async start(n) { me = { uid: 'me', nick: n }; return me; },
      listRooms(cb) { cb(rooms.slice()); return () => {}; },
      async createRoom(title, cap) { const r = { id: 'r' + Date.now(), title, desc: '내가 만든 방', theme: 'talk', cap, count: 1, mine: true }; rooms.unshift(r); return r; },
      join(room, onMsg) {
        const pool = SAY[room.theme] || SAY.talk;
        const others = Array.from({ length: 4 }, people);
        let i = 0;
        onMsg({ sys: true, text: `${room.title}에 들어왔어요. 지금 보이는 대화는 미리보기용 예시예요.` });
        const tick = () => { onMsg({ uid: 'u' + (i % 4), nick: others[i % 4], text: pool[i % pool.length], at: Date.now() }); i++; timer = setTimeout(tick, 3500 + Math.random() * 4000); };
        timer = setTimeout(tick, 1200);
        return () => clearTimeout(timer);
      },
      async send(room, msg, onMsg) { onMsg(Object.assign({ uid: me.uid, nick: me.nick, at: Date.now() }, msg)); },
      random(onMatch) {
        const t = setTimeout(() => {
          const partner = people();
          const room = { id: 'one' + Date.now(), title: '1:1 대화', theme: 'one', cap: 2, count: 2, partner };
          onMatch(room);
        }, 2200);
        return () => clearTimeout(t);
      },
      joinOne(room, onMsg) {
        let i = 0;
        onMsg({ sys: true, text: `${room.partner} 님과 이어졌어요. 미리보기라 상대는 예시 대화로 답해요.` });
        const tick = () => { if (i >= SAY.one.length) return; onMsg({ uid: 'p', nick: room.partner, text: SAY.one[i++], at: Date.now() }); timer = setTimeout(tick, 4000 + Math.random() * 3000); };
        timer = setTimeout(tick, 1500);
        return () => clearTimeout(timer);
      },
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
    const { ref, push, set, remove, onValue, onChildAdded, query, orderByChild, limitToLast, serverTimestamp, onDisconnect, runTransaction, get, update } = D;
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
          const themed = THEMES.map(t => ({ id: t.id, title: t.title, desc: t.desc, theme: t.id, cap: 50, count: n(t.id) }));
          const made = Object.entries(rooms).map(([id, r]) => ({ id, title: r.title, desc: '누군가 만든 방', theme: 'talk', cap: r.cap, count: n(id), fresh: Date.now() - (r.at || 0) < 6e4 }))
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
        return { id: r.key, title, desc: '내가 만든 방', theme: 'talk', cap, count: 1, mine: true };
      },
      join(room, onMsg) {
        off();
        const mref = ref(db, `members/${room.id}/${me.uid}`);
        set(mref, { nick: me.nick, at: serverTimestamp() }); onDisconnect(mref).remove();
        onMsg({ sys: true, text: `${room.title}에 들어왔어요.` });
        offs.push(onChildAdded(query(ref(db, `msgs/${room.id}`), orderByChild('at'), limitToLast(60)), s => onMsg(Object.assign({ id: s.key }, s.val()))));
        offs.push(() => remove(mref));
        return off;
      },
      async send(room, msg) { await push(ref(db, `msgs/${room.id}`), Object.assign({ uid: me.uid, nick: me.nick, at: serverTimestamp() }, msg)); },
      /* 랜덤 1:1: 기다리는 사람이 있으면 바로 잇고, 없으면 내가 줄을 서요 */
      random(onMatch) {
        let stop = false;
        const mine = ref(db, `queue/${me.uid}`);
        (async () => {
          const snap = await get(query(ref(db, 'queue'), orderByChild('at'), limitToLast(20)));
          const waiting = Object.entries(snap.val() || {}).filter(([u, v]) => u !== me.uid && !v.room);
          for (const [u, v] of waiting) {
            if (stop) return;
            const roomId = 'one_' + [u, me.uid].sort().join('_');
            const res = await runTransaction(ref(db, `queue/${u}`), cur => (cur && !cur.room ? Object.assign(cur, { room: roomId, by: me.nick }) : undefined));
            if (res.committed) { onMatch({ id: roomId, title: '1:1 대화', theme: 'one', cap: 2, partner: v.nick }); return; }
          }
          await set(mine, { nick: me.nick, at: serverTimestamp() }); onDisconnect(mine).remove();
          offs.push(onValue(mine, s => { const v = s.val(); if (v && v.room && !stop) { remove(mine); onMatch({ id: v.room, title: '1:1 대화', theme: 'one', cap: 2, partner: v.by || '익명' }); } }));
        })();
        return () => { stop = true; remove(mine); };
      },
      joinOne(room, onMsg) { const o = this.join(room, onMsg); return o; },
      async report(room, m, reason) { await push(ref(db, 'reports'), { room: room.id, msg: m.id || '', who: m.uid || '', text: (m.text || '').slice(0, 200), reason, by: me.uid, at: serverTimestamp() }); return true; },
      leave() { off(); }
    };
  }

  async function backend() {
    if (C.firebase && C.firebase.apiKey) { try { return await firebaseBackend(C.firebase); } catch (e) { console.warn('Firebase 연결 실패', e); return C.demo ? demoBackend() : null; } }
    return C.demo ? demoBackend() : null;
  }

  /* 무료 타로에서 뽑은 카드 (하루 동안 들고 다닐 수 있어요) */
  const DECK = (window.TAROT && window.TAROT.deck) || [];
  const byName = n => DECK.find(c => c.kr === n) || null;
  function carried() {
    try {
      const s = JSON.parse(localStorage.getItem('hanjang_share') || 'null');
      if (!s || Date.now() - (s.t || 0) > 864e5) return null;
      const c = DECK.find(x => x.id === s.id);
      if (!c) return null;
      return { name: c.kr, rev: !!s.rev, topic: clean(String(s.topic || '')).replace(/[^가-힣0-9 ·]/g, '').slice(0, 12).trim() };
    } catch (e) { return null; }
  }

  /* 운영 시간 (기본 밤 10시 ~ 새벽 4시) */
  const HOURS = C.chatHours || [22, 4];
  function isOpen(d = new Date()) { const h = d.getHours(); return HOURS[0] > HOURS[1] ? (h >= HOURS[0] || h < HOURS[1]) : (h >= HOURS[0] && h < HOURS[1]); }
  function untilOpen(d = new Date()) { const o = new Date(d); o.setHours(HOURS[0], 0, 0, 0); if (o <= d) o.setDate(o.getDate() + 1); return o - d; }

  return { nick, clean, THEMES, backend, isOpen, untilOpen, HOURS, carried, byName };
})();
