/* ===== 유니가 직접 채우는 설정 =====
   링크를 넣고 저장하면 사이트 버튼이 바로 바뀌어요. 비워 두면 '준비 중'으로 보여요. */
window.TAROT_CONFIG = {
  price: '$2.99',            // 심층 리딩 가격 (버튼과 안내에 표시)

  // 1순위: Gumroad 상품 링크 (유니가 만든 $2.99 심층 리딩 상품)
  gumroadLink: 'https://romulus22.gumroad.com/l/hanjang-tarot',           // 예: 'https://아이디.gumroad.com/l/상품코드'

  // 2순위: Lemon Squeezy 결제 링크 (나중에 가게 승인 나면 여기에 넣기)
  lemonCheckout: '',         // 예: 'https://내가게.lemonsqueezy.com/buy/....'

  // 3순위: PayPal 결제 링크 (지금 바로 쓸 것)
  paypalLink: '',            // 예: 'https://www.paypal.com/ncp/payment/....'  또는 'https://paypal.me/아이디/2.99USD'

  // 선택: 코인 지갑 주소 (지갑 만들면 넣기)
  cryptoLabel: 'USDT (TRC20)',
  cryptoAddress: '',

  // 결제 후 돌아올 심층 리딩 페이지 주소
  premiumPage: 'premium.html',

  // 밤 채팅이 열리는 시간 (24시간 기준, [여는 시각, 닫는 시각])
  chatHours: [22, 7],

  // 밤 채팅 연결: Firebase 콘솔 '웹 앱 추가'에서 나오는 firebaseConfig 값을 그대로 넣어요.
  // 비워 두면 첫 화면 채팅은 '곧 문을 열어요'로 보이고, 타로·운세는 그대로 쓸 수 있어요.
  firebase: {
    apiKey: "AIzaSyC89T53jW_0ayXY6UJ5j9p0ZkzCtHicFX4",
    authDomain: "tarot-4ea38.firebaseapp.com",
    databaseURL: "https://tarot-4ea38-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "tarot-4ea38",
    storageBucket: "tarot-4ea38.firebasestorage.app",
    messagingSenderId: "545599781816",
    appId: "1:545599781816:web:ef2548b920aab3398fed4d"
  },

  // true면 '미리보기: 결제 후 화면 보기' 링크가 보여요. 사이트 공개 전에 false로 바꾸기!
  demo: false
};
