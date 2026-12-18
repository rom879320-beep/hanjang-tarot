/* 공용 스크립트: 카드 그림, 카드 뽑기, 풀이 문장 */
window.TarotUI = (() => {
  const T = window.TAROT;
  const INK = '#2a1f3a', ACC = '#ff5d73', CARD = '#f7ece6';
  const roman = n => { if (n === 0) return '0'; const r = [[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]; let s = ''; for (const [v, l] of r) while (n >= v) { s += l; n -= v; } return s; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  const star = (cx, cy, R, r, k) => { let p = []; for (let i = 0; i < k * 2; i++) { const a = Math.PI / k * i - Math.PI / 2, d = i % 2 ? r : R; p.push((cx + Math.cos(a) * d).toFixed(1) + ',' + (cy + Math.sin(a) * d).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="${INK}"/>`; };
  const M = {
    sun: () => { let s = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += `<line x1="${60 + Math.cos(a) * 18}" y1="${98 + Math.sin(a) * 18}" x2="${60 + Math.cos(a) * 27}" y2="${98 + Math.sin(a) * 27}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; } return s + `<circle cx="60" cy="98" r="14" fill="${ACC}" stroke="${INK}" stroke-width="2.5"/>`; },
    moon: () => `<circle cx="60" cy="98" r="22" fill="${INK}"/><circle cx="70" cy="91" r="19" fill="${CARD}"/>${star(42,80,5,2,4)}`,
    star: () => star(60, 98, 26, 10, 8) + `<circle cx="60" cy="98" r="5" fill="${ACC}"/>`,
    heart: () => `<path d="M60 120 C30 100 32 76 48 76 C55 76 59 81 60 86 C61 81 65 76 72 76 C88 76 90 100 60 120Z" fill="${ACC}" stroke="${INK}" stroke-width="2.5"/>`,
    crown: () => `<path d="M36 114 L34 84 L47 96 L60 76 L73 96 L86 84 L84 114 Z" fill="${ACC}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><line x1="36" y1="120" x2="84" y2="120" stroke="${INK}" stroke-width="3"/>`,
    key: () => `<circle cx="60" cy="80" r="10" fill="none" stroke="${INK}" stroke-width="4"/><line x1="60" y1="90" x2="60" y2="122" stroke="${INK}" stroke-width="4"/><path d="M60 110 h9 M60 118 h12" stroke="${INK}" stroke-width="4"/>`,
    arrow: () => `<line x1="40" y1="118" x2="76" y2="82" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><polygon points="84,74 66,78 80,92" fill="${ACC}" stroke="${INK}" stroke-width="2"/>`,
    infinity: () => `<path d="M38 98 C38 84 54 84 60 98 C66 112 82 112 82 98 C82 84 66 84 60 98 C54 112 38 112 38 98Z" fill="none" stroke="${INK}" stroke-width="4"/>`,
    lantern: () => `<path d="M60 72 v6" stroke="${INK}" stroke-width="3"/><rect x="48" y="78" width="24" height="34" rx="5" fill="${ACC}" stroke="${INK}" stroke-width="2.5"/><path d="M46 78 h28 M46 112 h28" stroke="${INK}" stroke-width="3"/><circle cx="60" cy="95" r="5" fill="${CARD}"/>`,
    wheel: () => { let s = `<circle cx="60" cy="98" r="24" fill="none" stroke="${INK}" stroke-width="4"/>`; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += `<line x1="60" y1="98" x2="${60 + Math.cos(a) * 24}" y2="${98 + Math.sin(a) * 24}" stroke="${INK}" stroke-width="2"/>`; } return s + `<circle cx="60" cy="98" r="6" fill="${ACC}" stroke="${INK}" stroke-width="2"/>`; },
    scale: () => `<line x1="60" y1="76" x2="60" y2="122" stroke="${INK}" stroke-width="3"/><line x1="36" y1="84" x2="84" y2="84" stroke="${INK}" stroke-width="3"/><path d="M30 104 Q36 114 42 104 Z M78 104 Q84 114 90 104 Z" fill="${ACC}" stroke="${INK}" stroke-width="2"/><path d="M36 84 L30 104 M36 84 L42 104 M84 84 L78 104 M84 84 L90 104" stroke="${INK}" stroke-width="1.5"/><path d="M50 122 h20" stroke="${INK}" stroke-width="4"/>`,
    eye: () => `<path d="M32 98 Q60 72 88 98 Q60 124 32 98Z" fill="${CARD}" stroke="${INK}" stroke-width="3"/><circle cx="60" cy="98" r="9" fill="${ACC}" stroke="${INK}" stroke-width="2"/><circle cx="60" cy="98" r="3" fill="${INK}"/>`,
    bolt: () => `<polygon points="66,72 44,102 58,102 52,126 78,92 63,92" fill="${ACC}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    W: () => `<line x1="60" y1="70" x2="60" y2="126" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M60 82 q10 -8 14 -2 q-8 6 -14 2Z M60 96 q-10 -8 -14 -2 q8 6 14 2Z" fill="${ACC}" stroke="${INK}" stroke-width="1.5"/>`,
    C: () => `<path d="M42 78 h36 q0 26 -18 28 q-18 -2 -18 -28Z" fill="${ACC}" stroke="${INK}" stroke-width="2.5"/><line x1="60" y1="106" x2="60" y2="118" stroke="${INK}" stroke-width="4"/><path d="M48 122 h24" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
    S: () => `<polygon points="60,68 66,76 64,108 56,108 54,76" fill="${CARD}" stroke="${INK}" stroke-width="2.5"/><path d="M44 108 h32" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="110" x2="60" y2="124" stroke="${INK}" stroke-width="5"/><circle cx="60" cy="127" r="4" fill="${ACC}"/>`,
    P: () => `<circle cx="60" cy="98" r="24" fill="${ACC}" stroke="${INK}" stroke-width="3"/>${star(60, 98, 18, 7, 5)}`
  };
  const rankLabel = n => n === 1 ? 'A' : n <= 10 ? String(n) : ['', '', '', '', '', '', '', '', '', '', '', '시종', '기사', '여왕', '왕'][n];

  function face(c) {
    const m = c.major ? M[c.motif] : M[c.suit];
    const top = c.major ? roman(c.num) : rankLabel(c.num);
    const dots = !c.major && c.num >= 2 && c.num <= 10 ? Array.from({ length: c.num }, (_, i) => `<circle cx="${60 - (c.num - 1) * 4.5 + i * 9}" cy="150" r="2.6" fill="${INK}"/>`).join('') : '';
    return `<svg viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(c.kr)}">
<rect x="0" y="0" width="120" height="200" fill="${CARD}"/>
<rect x="5" y="5" width="110" height="190" rx="8" fill="none" stroke="${INK}" stroke-width="2"/>
<rect x="10" y="10" width="100" height="180" rx="5" fill="none" stroke="${INK}" stroke-width=".8"/>
<text x="60" y="34" text-anchor="middle" font-family="Gowun Batang,serif" font-size="16" font-weight="700" fill="${INK}">${top}</text>
<circle cx="60" cy="98" r="38" fill="${c.major ? '#b7a4ff55' : '#ff5d7326'}"/>
${m()}${dots}
<text x="60" y="176" text-anchor="middle" font-family="Gowun Batang,serif" font-size="${c.kr.length > 6 ? 11 : 14}" font-weight="700" fill="${INK}">${esc(c.kr)}</text>
</svg>`;
  }

  const backSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 200"><rect width="120" height="200" rx="10" fill="#2b2240"/><rect x="6" y="6" width="108" height="188" rx="7" fill="none" stroke="#ff5d73" stroke-width="1.5"/><rect x="11" y="11" width="98" height="178" rx="4" fill="none" stroke="#b7a4ff" stroke-width=".7"/><circle cx="60" cy="100" r="26" fill="#ff5d73"/><circle cx="70" cy="92" r="23" fill="#2b2240"/>${[[30,40],[88,48],[26,150],[92,160],[60,40],[60,162],[40,95],[96,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#f7ece6"/>`).join('')}</svg>`;
  document.documentElement.style.setProperty('--cardback', `url("data:image/svg+xml,${encodeURIComponent(backSvg)}")`);

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* 카드 뽑기: 덱을 펼치고 need장을 고르면 onDone 호출 */
  function deck(el, need, onPick, onDone) {
    const cards = shuffle(T.deck);
    const picks = [];
    el.innerHTML = cards.map((c, i) => `<button class="back" data-i="${i}" aria-label="${i + 1}번째 카드 고르기"></button>`).join('');
    el.onclick = e => {
      const b = e.target.closest('.back');
      if (!b || b.classList.contains('taken') || picks.length >= need) return;
      b.classList.add('taken');
      const p = { card: cards[+b.dataset.i], rev: Math.random() < 0.3 };
      picks.push(p);
      onPick(p, picks.length - 1);
      if (picks.length === need) setTimeout(() => onDone(picks), 900);
    };
    return {
      auto() { const free = [...el.querySelectorAll('.back:not(.taken)')]; const left = need - picks.length; shuffle(free).slice(0, left).forEach((b, k) => setTimeout(() => b.click(), k * 220)); }
    };
  }

  function slot(p, pos) {
    return `<div class="slot"><div class="pos">${esc(pos)}</div><div class="flip${p.rev ? ' rev' : ''}"><div class="in"><div class="b"></div><div class="f">${face(p.card)}</div></div></div><div class="nm">${esc(p.card.kr)}</div>${p.rev ? '<div class="rv">역방향</div>' : '<div class="rv" style="color:var(--soft)">정방향</div>'}</div>`;
  }
  function openLast(container) { const f = container.querySelectorAll('.flip'); const last = f[f.length - 1]; requestAnimationFrame(() => setTimeout(() => last && last.classList.add('open'), 60)); }

  const topicLine = (p, topic) => {
    const k = (T.topics[topic] || T.topics.today).key;
    if (k === 'up') return '';
    const base = p.card[k];
    return p.rev ? `${base} 다만 지금은 카드가 뒤집혀 나와서, 이 흐름이 늦게 오거나 약하게 올 수 있어요.` : base;
  };
  const main = p => p.rev ? p.card.rev : p.card.up;

  function summary(picks) {
    const majors = picks.filter(p => p.card.major).length;
    const revs = picks.filter(p => p.rev).length;
    const cnt = {}; picks.forEach(p => { if (!p.card.major) cnt[p.card.suit] = (cnt[p.card.suit] || 0) + 1; });
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
    const out = [];
    if (majors >= Math.ceil(picks.length / 2)) out.push(`메이저 카드가 ${majors}장이나 나왔어요. 작은 일이 아니라 삶의 큰 흐름이 움직이는 때예요.`);
    else if (majors === 0) out.push('메이저 카드가 없어요. 큰 운명보다 내 선택과 생활로 바꿀 수 있는 이야기예요.');
    if (top && top[1] >= 2) { const s = T.suits.find(x => x.key === top[0]); out.push(`${s.kr} 카드가 많아서 ${s.d} 쪽이 이번 질문의 중심이에요.`); }
    if (revs >= Math.ceil(picks.length / 2)) out.push('뒤집힌 카드가 많아요. 밀어붙이기보다 속도를 늦추고 정리하면 길이 보여요.');
    else if (revs === 0) out.push('뒤집힌 카드가 하나도 없어요. 흐름이 막힘없이 잘 통하고 있어요.');
    return out.join(' ');
  }
  const obj = w => { const c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0 ? '을' : '를'); };
  function advice(p) {
    return p.rev ? `조언: "${p.card.kr}" 카드가 뒤집혀 나왔으니, 지금 붙잡고 있는 것 하나를 내려놓는 데서 시작해 봐요.`
                 : `조언: "${p.card.kr}"의 키워드인 ${obj(p.card.kw.split(' · ')[0])} 오늘 할 수 있는 작은 행동 하나로 옮겨 봐요.`;
  }

  function toast(msg) { let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800); }
  function copy(text) { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast('결과를 복사했어요')).catch(() => toast('복사가 안 돼요. 길게 눌러 복사해 주세요')); }

  return { face, deck, slot, openLast, topicLine, main, summary, advice, toast, copy, esc, shuffle };
})();
