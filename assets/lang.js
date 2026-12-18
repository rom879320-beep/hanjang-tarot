/* 언어: 한국어(/), English(/en/), 日本語(/ja/). 고른 언어는 이 브라우저에 기억해요. 처음 오면 브라우저 언어로 골라요. */
(() => {
  const LANGS = { ko: '', en: 'en/', ja: 'ja/' };
  const NAMES = { ko: '한국어', en: 'English', ja: '日本語' };
  const page = (document.documentElement.lang || 'ko').slice(0, 2);
  const file = (location.pathname.split('/').pop() || 'index.html');
  const url = l => location.origin + '/' + LANGS[l] + (file === 'index.html' ? '' : file) + location.search + location.hash;
  let saved = null; try { saved = localStorage.getItem('hanjang_lang'); } catch (e) {}
  const bot = /bot|crawl|spider|slurp|google|bing|naver|yeti|daum|kakao|facebookexternal|twitter/i.test(navigator.userAgent);
  const isFile = location.protocol === 'file:' || !/^(\/|\/en\/|\/ja\/)[^/]*$/.test(location.pathname);
  if (!bot && !isFile) {
    let want = saved;
    if (!want && page === 'ko') { const b = (navigator.languages && navigator.languages[0] || navigator.language || 'ko').toLowerCase(); want = b.startsWith('ko') ? 'ko' : b.startsWith('ja') ? 'ja' : 'en'; }
    if (want && want !== page && LANGS[want] !== undefined) { location.replace(url(want)); return; }
  }
  function mount() {
    const nav = document.querySelector('header .wrap'); if (!nav || nav.querySelector('.langs')) return;
    const box = document.createElement('div'); box.className = 'langs'; box.setAttribute('translate', 'no'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Language');
    Object.keys(LANGS).forEach(l => {
      const a = document.createElement('a'); a.textContent = NAMES[l]; a.lang = l; a.hreflang = l;
      a.href = '/' + LANGS[l] + (file === 'index.html' ? '' : file);
      if (l === page) a.setAttribute('aria-current', 'true');
      a.onclick = e => { e.preventDefault(); try { localStorage.setItem('hanjang_lang', l); } catch (x) {} location.href = isFile ? a.href : url(l); };
      box.append(a);
    });
    nav.append(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
