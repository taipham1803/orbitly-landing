// Starfield
(() => {
  const c = document.getElementById('stars'); if (!c) return;
  const ctx = c.getContext('2d'); let stars = [];
  const resize = () => { c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio;
    stars = Array.from({ length: Math.round(innerWidth * innerHeight / 5000) }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.4 * devicePixelRatio + .3, p: Math.random() * 6.28 })); };
  resize(); addEventListener('resize', resize);
  const draw = (t) => { ctx.clearRect(0, 0, c.width, c.height);
    for (const s of stars) { ctx.globalAlpha = .35 + .35 * Math.sin(t / 900 + s.p); ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fillStyle = '#fff'; ctx.fill(); }
    // occasional "train"
    const k = (t / 14000) % 1, n = 9; ctx.globalAlpha = Math.sin(k * Math.PI) * .9;
    for (let i = 0; i < n; i++) { const x = (-.1 + k * 1.3) * c.width - i * 22 * devicePixelRatio, y = (.75 - k * .5) * c.height + i * 9 * devicePixelRatio;
      ctx.beginPath(); ctx.arc(x, y, 1.8 * devicePixelRatio, 0, 6.28); ctx.fill(); }
    requestAnimationFrame(draw); };
  requestAnimationFrame(draw);
})();

// i18n
const VI = {
  'nav.features': 'Tính năng', 'nav.faq': 'Hỏi đáp', 'nav.support': 'Hỗ trợ', 'hero.chip': 'THEO DÕI VỆ TINH',
  'hero.title': 'Trên trời là gì vậy?',
  'hero.sub': 'Vừa thấy một dải đèn di chuyển trên bầu trời đêm? Orbitly cho bạn biết chính xác đó là vệ tinh hay đoàn tàu Starlink nào — và khi nào đoàn tiếp theo bay qua.',
  'cta.store': 'Tải trên App Store', 'cta.more': 'Xem tính năng →',
  'stat.sats': 'vệ tinh theo dõi trực tiếp', 'stat.globe': 'địa cầu Metal thời gian thực', 'stat.days': 'ngày dự báo lượt bay', 'stat.loc': 'dữ liệu vị trí gửi đi',
  'f.title': 'Mọi thứ trên đầu bạn, giải thích rõ ràng',
  'f.lead': 'Quỹ đạo được tính ngay trên iPhone hoặc iPad bằng mô hình SGP4, từ dữ liệu quỹ đạo công khai cập nhật nhiều lần mỗi ngày.',
  'f1.t': 'Trên đầu bạn lúc này', 'f1.d': 'Mọi vệ tinh trên đường chân trời trên biểu đồ bầu trời trực tiếp, làm nổi bật những vệ tinh đủ sáng để nhìn bằng mắt.',
  'f2.t': 'Đoàn tàu Starlink', 'f2.d': 'Các đợt vừa phóng được gom thành một lượt bay, kèm giờ, hướng và độ sáng chính xác.',
  'f3.t': 'Địa cầu 3D trực tiếp', 'f3.d': '17.000 vệ tinh trên Trái Đất 3D mượt mà với ngày, đêm và ánh đèn thành phố. Chạm vào bất kỳ vệ tinh nào.',
  'f4.t': 'Sky View AR', 'f4.d': 'Giơ điện thoại lên trời để thấy tên vệ tinh trên bầu trời thật.',
  'f5.t': 'ISS & lịch phóng', 'f5.d': 'Vị trí trực tiếp của ISS và Thiên Cung, các lượt bay tới và lịch phóng Starlink kèm livestream.',
  'f6.t': 'Thông báo & widget', 'f6.d': 'Nhắc nhở, widget màn hình chính và màn hình khoá, đếm ngược Live Activity trước mỗi lượt bay.',
  'q.title': 'Hỏi đáp', 'q1.q': 'Dải đèn tôi vừa thấy là gì?',
  'q1.a': 'Nhiều khả năng là đoàn tàu Starlink: một đợt vệ tinh phóng cùng lúc, vẫn bay nối đuôi nhau trước khi tách ra về quỹ đạo cuối. Mở Orbitly và chạm “Tôi vừa thấy dải sáng trên trời” để kiểm tra.',
  'q2.q': 'Dự báo chính xác đến đâu?', 'q2.a': 'Orbitly tính quỹ đạo bằng SGP4 từ dữ liệu CelesTrak cập nhật nhiều lần mỗi ngày. Giờ lượt bay thường chính xác tới vài giây; các đợt Starlink mới phóng có thể lệch hơn cho tới khi có dữ liệu mới.',
  'q3.q': 'Orbitly có cần vị trí của tôi không?', 'q3.a': 'Chỉ để tính lượt bay, và vị trí không bao giờ rời khỏi thiết bị. Bạn cũng có thể chọn một thành phố.',
  'q4.q': 'Orbitly Pro gồm những gì?', 'q4.a': 'Sky View AR, mọi chòm vệ tinh, dự báo 10 ngày, thông báo không giới hạn và không quảng cáo. Chọn gói tuần có 3 ngày dùng thử, gói tháng hoặc mua trọn đời một lần.',
  'foot.ind': 'Orbitly không liên kết với SpaceX, Starlink hay NASA.', 'foot.privacy': 'Quyền riêng tư', 'foot.terms': 'Điều khoản',
};
(() => {
  const en = {}; document.querySelectorAll('[data-i18n]').forEach((e) => (en[e.dataset.i18n] = e.textContent));
  const btn = document.getElementById('lang');
  const apply = (l) => {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach((e) => { const v = (l === 'vi' ? VI : en)[e.dataset.i18n]; if (v) e.textContent = v; });
    if (btn) btn.textContent = l === 'vi' ? 'English' : 'Tiếng Việt';
    const shots = document.getElementById('shots');
    if (shots) shots.innerHTML = [1, 2, 3, 4, 5, 6, 7].map((i) => `<img loading="lazy" alt="" src="assets/shots/${l}/0${i}.jpg">`).join('');
    localStorage.setItem('lang', l);
  };
  const initial = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || (navigator.language.startsWith('vi') ? 'vi' : 'en');
  apply(initial);
  btn?.addEventListener('click', (e) => { e.preventDefault(); apply(document.documentElement.lang === 'vi' ? 'en' : 'vi'); });
})();
