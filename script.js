/* =========================================================
   SỬA NỘI DUNG Ở ĐÂY 👇  (mọi thứ khác tự chạy)
   Chữ hiển thị: viết theo gợi ý của ChatGPT (07/12/2026)
   ========================================================= */
const DATA = {
  name: 'Ngân Millo',
  shortName: 'Ngân',
  age: 25, // sinh 08/12/2001
  from: 'Hải Anh',

  // Màn mở đầu: 1 ảnh polaroid lớn + 3 ảnh nhỏ, nút dạng vé
  cover: {
    top: 'DECEMBER 08 · 2001 — 2026',
    kicker: 'MỘT NĂM CỦA', title: 'MILLO',
    sub: '365 ngày, khá nhiều chuyện hay ho.',
    stub: 'ADMIT ONE · 08.12', button: 'MỞ QUÀ →',
    main: 'img/m/26-02-04-01.jpg', caption: 'Millo, 25',
    side: ['img/m/26-07-18-02.jpg', 'img/m/26-10-10-01.jpg', 'img/m/26-05-25-01.jpg'],
  },
  birthday: { title: 'Happy Birthday Ngân!', sub: 'Chúc em tuổi mới nhiều trải nghiệm hay và ít deadline dí.' },

  // Khoảnh khắc (ảnh từ IG @ngn.millo). Nhiều ảnh thì tự chuyển. song = bài phát ở slide đó.
  moments: [
    { when: '12 / 2025', stamp: "'25 12 08", label: 'CHAPTER 24',       song: 'hddba',   imgs: ['25-12-08-01', '25-12-08-04', '25-12-08-08'] },
    { when: '02 / 2026', stamp: "'26 02 04", label: 'RED AFFAIR',       song: 'tears',   imgs: ['26-02-04-01', '26-02-04-03', '26-02-04-05'] },
    { when: '02 / 2026', stamp: "'26 02 17", label: 'TẾT IN BLOOM',     song: 'dltad',   imgs: ['26-02-17-01', '26-02-17-03', '26-02-17-06'] },
    { when: '03 / 2026', stamp: "'26 03 06", label: 'AFTER HOURS',      song: 'die',     imgs: ['26-03-06-01', '26-03-06-03', '26-03-06-06'] },
    { when: '04 / 2026', stamp: "'26 04 19", label: 'LOW LIGHTS',       song: 'oot',     imgs: ['26-04-19-01', '26-04-19-06', '26-04-19-04'] },
    { when: '05 / 2026', stamp: "'26 05 25", label: 'ISLAND ESCAPE',    song: 'feel',    imgs: ['26-05-25-01', '26-05-27-07', '26-05-27-01', '26-05-25-07'] },
    { when: '07 / 2026', stamp: "'26 07 18", label: 'HOI AN DAYS',      song: 'kyetya',  imgs: ['26-07-18-01', '26-07-18-02', '26-07-18-04', '26-07-18-08'] },
    { when: '10 / 2026', stamp: "'26 10 10", label: 'AFTER HOURS LIVE', song: 'blind',   imgs: ['26-10-10-01', '26-10-10-05', '26-10-10-04'] },
    { when: '10 / 2026', stamp: "'26 10 24", label: 'VINYL NIGHTS',     song: 'eyes',    imgs: ['26-10-24-01', '26-10-24-02'] },
    { when: '11 / 2026', stamp: "'26 11 28", label: 'CITY LIGHTS',      song: 'starboy', imgs: ['26-11-28-01', '26-11-28-07', '26-11-28-08'] },
    { when: '11 / 2026', stamp: "'26 11 28", label: 'LAST STOP',        song: 'hddba',   imgs: ['26-11-28-12', '26-11-28-11'] },
  ],

  // Con số có thật: những nơi đã đến trong năm
  places: {
    label: 'Một năm, bốn nơi', count: '04', unit: 'ĐIỂM ĐẾN',
    list: [['HÀ NỘI', '26-02-17-03'], ['LÝ SƠN', '26-05-25-07'], ['HỘI AN', '26-07-18-02'], ['SINGAPORE', '26-11-28-01']],
    lines: ['Một năm có những chuyến đi đáng nhớ.', 'Và cả những nơi vẫn còn chưa kịp đặt chân đến.'],
  },

  // Soundtrack: đĩa vinyl xoay + những bài đã đi cùng năm qua
  soundtrack: {
    label: 'SOUNDTRACK OF YOUR YEAR', disc: "MILLO'S SOUNDTRACK", artist: 'THE WEEKND',
    songs: ['Blinding Lights', 'Save Your Tears', 'Die For You', 'Out of Time', 'I Feel It Coming'],
    line: 'Có những bài hát nghe một lần là nhớ cả một thời điểm.',
  },

  // Lời chúc sinh nhật trình bày như hóa đơn
  receipt: {
    store: "MILL'O GOOD THINGS",
    est: 'EST. 08 DECEMBER 2001',
    title: 'BIRTHDAY RECEIPT',
    customer: 'CUSTOMER: MILLO',
    head: ['ITEM', 'QTY / PRICE'],
    items: [
      ['Good Health', '∞'],
      ['Happy Days', '365'],
      ['Main Character Energy', '100%'],
      ['Lucky Moments', 'Unlimited'],
      ['Great Friends', 'Extra'],
      ['New Adventures', '25+'],
      ['Bad Decisions', '0 (hopefully)'],
    ],
    total: ['TOTAL', 'HAPPY 25/25'],
    payment: 'PAYMENT: ALREADY PAID BY LIFE',
    footer: ['NO REFUNDS ON GOOD MEMORIES.', 'HAPPY BIRTHDAY, MILLO!'],
  },

  // Wishlist tuổi 25 — mặt sau đĩa than
  wishlist: {
    title: 'SIDE B', sub: 'AGE 25', album: 'MILLO — THE NEXT CHAPTER',
    tracks: [
      ['B1', 'Good Health', 'Luôn khỏe mạnh và tràn đầy năng lượng.'],
      ['B2', 'More Stamps', 'Có thêm nhiều dấu mộc trên hộ chiếu.'],
      ['B3', 'Big Wins', 'Công việc thuận lợi, mục tiêu đều thành hiện thực.'],
      ['B4', 'Soft Days', 'Có thêm nhiều ngày bình yên đúng nghĩa.'],
      ['B5', 'Good People', 'Luôn gặp được những người tử tế.'],
      ['B6', 'Plot Twist', 'Tuổi mới có nhiều bất ngờ đáng mong đợi.'],
    ],
    end: 'TO BE CONTINUED...',
  },

  // Lời chúc cuối, có pháo hoa
  wish: {
    title: 'Chúc mừng sinh nhật em!',
    lines: [
      '25 tuổi rồi đấy.',
      'Chúc em tuổi mới thật khỏe, làm gì cũng suôn sẻ, đi thêm được nhiều nơi em thích, và lúc nào cũng có người bên cạnh để cười cùng.',
      'Cứ vui vẻ và là chính mình như năm qua nhé.',
    ],
    sign: '— Hải Anh · 08.12.2026',
  },

  question: {
    lead: 'Track cuối, anh muốn hỏi em một chuyện.',
    ask: 'Anh muốn được tìm hiểu em nhiều hơn, không chỉ là bạn bè. Em cho anh một cơ hội nhé?',
    choices: [
      { id: 'yes', label: 'Có, mình thử tìm hiểu nhé.', reply: 'Vậy mình bắt đầu từ từ nhé. Anh rất vui vì em đồng ý.' },
      { id: 'no', label: 'Chắc là chưa, anh nhé.', reply: 'Anh hiểu mà. Cảm ơn em đã thành thật. Mình cứ thoải mái như trước nhé.' },
    ],
  },
};

// Câu trả lời được gửi về app ntfy (đăng ký đúng tên topic này trong app ntfy để nhận thông báo)
const NOTIFY_TOPIC = 'ngan-wr26-8e8004adac1fa2c139ec';

// Mỗi slide một bài: đoạn điệp khúc 30 giây đã cắt sẵn trong clips/ (cắt từ audio/, at = giây bắt đầu trong bài gốc)
const SONG = {
  tayto:   { src: 'clips/tayto.mp3' },   // Tay To – Rapital, RPT MCK, Phongkhin (at 50)
  dltad:   { src: 'clips/dltad.mp3' },   // Đừng Làm Trái Tim Anh Đau – Sơn Tùng M-TP (at 59)
  hddba:   { src: 'clips/hddba.mp3' },   // hãy đến đây bên anh trong một chiều mùa thu – Dangrangto, DONAL (at 55)
  ddce:    { src: 'clips/ddce.mp3' },    // để dành cho em – Dangrangto, DONAL (at 103)
  die:     { src: 'clips/die.mp3' },     // Die For You – The Weeknd (at 85)
  blind:   { src: 'clips/blind.mp3' },   // Blinding Lights – The Weeknd (at 53)
  tears:   { src: 'clips/tears.mp3' },   // Save Your Tears – The Weeknd (at 66)
  starboy: { src: 'clips/starboy.mp3' }, // Starboy – The Weeknd (at 41)
  oot:     { src: 'clips/oot.mp3' },     // Out of Time – The Weeknd (at 60)
  feel:    { src: 'clips/feel.mp3' },    // I Feel It Coming – The Weeknd (at 59)
  eyes:    { src: 'clips/eyes.mp3' },    // In Your Eyes – The Weeknd (at 51)
  kyetya:  { src: 'clips/kyetya.mp3' },  // Không Yêu Em Thì Yêu Ai? – Vũ., Low G (at 61)
};
/* ========================================================= */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IMG = id => `img/m/${id}.jpg`;

/* ---------- colours ---------- */
const C = { ink: '#17110f', cream: '#f4ede3', cherry: '#2b5fb4', wine: '#10224a', blush: '#f6b7c8', night: '#141a4a', electric: '#4c6fff', butter: '#f5d58a' };
const LIGHT = new Set(['t-cream', 't-blush', 't-butter']);

// soft colour orbs (plain radial gradients, animated with transform only)
function orbs(...list) {
  return list.map(([color, x, y, size = 120, b = false]) =>
    `<div class="orb${b ? ' b' : ''}" style="left:${x}cqw;top:${y}cqh;width:${size}cqw;height:${size}cqw;background:radial-gradient(circle at 50% 50%, ${color} 0%, ${color}00 68%)"></div>`).join('');
}

const PER_PHOTO = 3200; // ms mỗi ảnh trong một khoảnh khắc
function momentSlide(m, acc) {
  return {
    theme: 't-ink', acc, dur: m.imgs.length * PER_PHOTO + 800, song: SONG[m.song], cls: 'photo',
    html: () => `
      <div class="ph">${m.imgs.map((id, i) => `<img src="${esc(IMG(id))}" alt="" class="${i ? '' : 'on'}">`).join('')}</div>
      <div class="ph-shade"></div>
      <div class="stamp">${esc(m.stamp || '')}</div>
      <div class="label r">${esc(m.when)}</div>
      <div class="disp d2 acc r" style="margin-top:6px">${esc(m.label)}</div>`,
    onIn: el => {
      const imgs = [...el.querySelectorAll('.ph img')];
      if (imgs.length < 2) return;
      let k = 0;
      const step = () => { if (!el.isConnected) return; imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); setTimeout(step, PER_PHOTO); };
      setTimeout(step, PER_PHOTO);
    },
  };
}

/* ---------- slides ---------- */
const MOMENT_ACC = [C.blush, C.butter, C.blush, '#8fb0ff', C.butter];

const SLIDES = [
  { // cover: polaroid + vé
    theme: 't-wine', acc: C.cream, dur: 0, cls: 'cover',
    bg: () => orbs([C.cherry + 'cc', -40, 45, 140], [C.blush + '55', 35, -30, 110, true]),
    html: () => {
      const V = DATA.cover;
      return `
      <div class="cv-top">${esc(V.top)}</div>
      <div class="cv-stack">
        ${V.side.map((src, i) => `<figure class="pol s${i + 1}"><img src="${esc(src)}" alt=""></figure>`).join('')}
        <figure class="pol main"><img src="${esc(V.main)}" alt=""><figcaption>${esc(V.caption)}</figcaption></figure>
      </div>
      <div class="cv-flash"></div>
      <div class="cv-text">
        <div class="cv-kick">${esc(V.kicker)}</div>
        <div class="cv-title">${esc(V.title)}</div>
        <div class="cv-sub serif">${esc(V.sub)}</div>
      </div>
      <button class="ticket" id="start"><span class="stub">${esc(V.stub)}</span><span class="go">${esc(V.button)}</span></button>`;
    },
  },
  { // birthday 25
    theme: 't-cream', acc: C.cherry, dur: 9000, song: SONG.tayto,
    bg: () => orbs([C.blush, 20, 45, 120], [C.butter + 'cc', -40, -20, 100, true]),
    html: () => `
      <div class="disp big acc r">${DATA.age}</div>
      <div class="disp d2 r">${esc(DATA.birthday.title)}</div>
      <div class="serif r" style="font-size:19px;line-height:1.35;margin-top:10px">${esc(DATA.birthday.sub)}</div>`,
    onIn: () => { setTimeout(() => burst(180), 900); fireworks(8500); },
  },
  ...DATA.moments.map((m, i) => momentSlide(m, MOMENT_ACC[i % MOMENT_ACC.length])),
  { // places
    theme: 't-night', acc: C.butter, dur: 10000, song: SONG.tears, cls: 'places',
    bg: () => orbs(['#2a3ad0aa', -30, 50, 130], [C.cherry + '88', 40, -20, 100, true]),
    html: () => {
      const P = DATA.places;
      return `
      <div class="label acc r">${esc(P.label)}</div>
      <div class="pl-num r"><span class="disp">${esc(P.count)}</span><span class="disp u">${esc(P.unit)}</span></div>
      <div class="pl-grid">
        ${P.list.map(([name, id], i) => `<figure style="animation-delay:${0.9 + i * 0.25}s"><img src="${esc(IMG(id))}" alt=""><figcaption>${esc(name)}</figcaption></figure>`).join('')}
      </div>
      <div class="body r" style="margin-top:18px">${esc(P.lines[0])}</div>
      <div class="serif acc r" style="font-size:20px;line-height:1.3;margin-top:4px">${esc(P.lines[1])}</div>`;
    },
  },
  { // soundtrack
    theme: 't-cream', acc: C.cherry, dur: 0, song: SONG.blind, cls: 'sound',
    html: () => {
      const S = DATA.soundtrack;
      return `
      <div class="label acc r" style="text-align:center">${esc(S.label)}</div>
      <div class="vinyl pop"><div class="disc"><div class="lab"><span>${esc(S.disc)}</span></div></div></div>
      <div class="disp d1 r st-artist">${esc(S.artist)}</div>
      <ol class="st-list">${S.songs.map((s, i) => `<li style="animation-delay:${1.1 + i * 0.15}s"><b>${String(i + 1).padStart(2, '0')}</b>${esc(s)}</li>`).join('')}</ol>
      <div class="serif r" style="font-size:18px;line-height:1.3;margin-top:12px;text-align:center">${esc(S.line)}</div>`;
    },
  },
  { // birthday receipt
    theme: 't-cherry', acc: C.cream, dur: 0, song: SONG.kyetya,
    bg: () => orbs([C.wine, -30, 50, 130], [C.blush + '88', 40, -25, 100, true]),
    html: () => {
      const R = DATA.receipt, d = new Date().toLocaleDateString('vi-VN');
      return `
      <div class="receipt-wrap pop">
        <div class="receipt">
          <h3>${esc(R.store)}</h3>
          <div class="c" style="margin-top:4px">${esc(R.est)}</div>
          <hr>
          <div class="c"><b>${esc(R.title)}</b></div>
          <div class="ln"><span>${esc(R.customer)}</span><span>${d}</span></div>
          <hr>
          <div class="ln hd"><span>${esc(R.head[0])}</span><span>${esc(R.head[1])}</span></div>
          ${R.items.map(([k, v]) => `<div class="ln"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join('')}
          <hr>
          <div class="ln tot"><span>${esc(R.total[0])}</span><span>${esc(R.total[1])}</span></div>
          <div class="c" style="margin-top:4px">${esc(R.payment)}</div>
          <hr>
          <div class="barcode"></div>
          ${R.footer.map(f => `<div class="c">${esc(f)}</div>`).join('')}
        </div>
      </div>
      <div class="hint r">Chạm mép phải · còn quà nữa</div>`;
    },
    onIn: () => setTimeout(() => burst(160), 700),
  },
  { // wishlist — side B
    theme: 't-cream', acc: C.cherry, dur: 0, song: SONG.eyes,
    html: () => {
      const W = DATA.wishlist;
      return `
      <div class="wl-head r"><div class="disp">${esc(W.title)}</div><small>${esc(W.sub)}</small></div>
      <div class="wl-album r">${esc(W.album)}</div>
      <div class="tracks">
        ${W.tracks.map(([n, t, d], i) => `
          <div class="trk" style="animation-delay:${0.6 + i * 0.12}s">
            <span class="n">${esc(n)}</span><span class="t">${esc(t)}</span>
            <span class="d">${esc(d)}</span>
          </div>`).join('')}
      </div>
      <div class="wl-end r">${esc(W.end)}</div>`;
    },
  },
  { // lời chúc + pháo hoa
    theme: 't-night', acc: C.butter, dur: 0, song: SONG.feel, cls: 'wish',
    bg: () => orbs(['#2a3ad0aa', -30, 60, 130], [C.blush + '55', 40, -25, 100, true]),
    html: () => {
      const W = DATA.wish;
      return `
      <div class="disp d1 acc r">${esc(W.title)}</div>
      <div class="serif r" style="font-size:24px;margin-top:16px">${esc(W.lines[0])}</div>
      <div class="body r" style="font-size:16px;margin-top:10px">${esc(W.lines[1])}</div>
      <div class="body r" style="font-size:16px;margin-top:10px">${esc(W.lines[2])}</div>
      <div class="serif r" style="font-size:18px;margin-top:22px;opacity:.85">${esc(W.sign)}</div>
      <div class="hint r">Chạm mép phải · còn một điều nữa</div>`;
    },
    onIn: () => { setTimeout(() => burst(200), 600); fireworks(120000); },
  },
  { // the question
    theme: 't-wine', acc: C.blush, dur: 0, song: SONG.ddce, cls: 'ask',
    bg: () => orbs([C.cherry + 'aa', -30, 55, 130], [C.blush + '55', 35, -25, 100, true]),
    html: () => `
      <div class="serif r" style="font-size:22px;line-height:1.25">${esc(DATA.question.lead)}</div>
      <div class="q r">${esc(DATA.question.ask)}</div>
      <div class="choices r">
        ${DATA.question.choices.map(c => `<button class="choice int" data-id="${c.id}">${esc(c.label)}</button>`).join('')}
      </div>
      <div class="compose">
        <textarea id="note" class="int" maxlength="400" rows="2" placeholder="Gửi kèm vài dòng (không bắt buộc)"></textarea>
        <button class="cta" id="send">Gửi câu trả lời</button>
        <div class="err" id="err"></div>
      </div>
      <div class="answer">
        <div class="serif msg" style="font-size:21px;line-height:1.3"></div>
        <div class="row-btns">
          <button class="cta ghost" id="replay">Xem lại từ đầu</button>
          <button class="cta ghost" id="change">Đổi câu trả lời</button>
        </div>
      </div>`,
    onIn: el => askSlide(el),
  },
];

/* ---------- engine ---------- */
const stage = document.getElementById('stage');
const barsEl = document.getElementById('bars');
const app = document.getElementById('app');
let idx = 0, timer = null, remain = 0, startedAt = 0;

barsEl.innerHTML = SLIDES.map(() => '<div class="bar"><i></i></div>').join('');
const bars = [...barsEl.children];

function render(i) {
  clearTimeout(timer);
  fwStop();
  app.classList.remove('paused');
  idx = Math.max(0, Math.min(SLIDES.length - 1, i));
  const s = SLIDES[idx];
  const el = document.createElement('section');
  el.className = 'slide ' + (s.theme || '') + ' ' + (s.cls || '');
  app.classList.toggle('light', LIGHT.has(s.theme));
  el.style.setProperty('--acc', s.acc);
  el.innerHTML = `<div class="bg">${s.bg ? s.bg() : ''}</div>` + s.html();
  el.querySelectorAll('.r').forEach((r, k) => r.style.animationDelay = (0.15 + k * 0.35) + 's');
  const old = [...stage.children];
  stage.appendChild(el);
  setTimeout(() => old.forEach(o => o.remove()), 480);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));

  bars.forEach((b, j) => {
    b.className = 'bar' + (j < idx ? ' done' : '');
    const inner = b.firstElementChild;
    inner.style.animation = 'none'; void inner.offsetWidth; inner.style.animation = '';
  });
  if (s.dur) {
    bars[idx].classList.add('active');
    bars[idx].style.setProperty('--dur', s.dur + 'ms');
    remain = s.dur; schedule();
  } else if (idx > 0) {
    bars[idx].classList.add('wait');
  }
  if (s.song) Music.play(s.song);
  const nx = SLIDES[idx + 1]; if (nx && nx.song) Music.preload(nx.song);
  s.onIn && s.onIn(el);
  bindButtons(el);
}

function schedule() { startedAt = Date.now(); timer = setTimeout(() => render(idx + 1), remain); }
function pause() { if (!SLIDES[idx].dur || app.classList.contains('paused')) return; clearTimeout(timer); remain -= Date.now() - startedAt; app.classList.add('paused'); }
function resume() { if (!app.classList.contains('paused')) return; app.classList.remove('paused'); schedule(); }

function bindButtons(el) {
  const start = el.querySelector('#start');
  if (start) start.onclick = () => {
    if (el.classList.contains('opening')) return;
    Music.play(SLIDES[1].song); // phát ngay trong lúc chạm, để iOS mở khoá âm thanh
    el.classList.add('opening');
    setTimeout(() => render(1), 1100);
  };
  const replay = el.querySelector('#replay');
  if (replay) replay.onclick = () => render(1);
}

// tap left/right, hold to pause — ignores buttons & interactive bits
const INTERACTIVE = 'button, .int, a, textarea, input';
let holdT = null, held = false, downOK = false;
app.addEventListener('pointerdown', e => {
  downOK = !(idx === 0 || e.target.closest(INTERACTIVE));
  if (!downOK) return;
  held = false;
  holdT = setTimeout(() => { held = true; pause(); }, 220);
});
app.addEventListener('pointerup', e => {
  clearTimeout(holdT);
  if (!downOK) return;
  downOK = false;
  if (held) { resume(); return; }
  const r = app.getBoundingClientRect();
  if (e.clientX - r.left < r.width * 0.3) render(idx - 1);
  else if (idx < SLIDES.length - 1) render(idx + 1);
});
app.addEventListener('pointercancel', () => { clearTimeout(holdT); if (held) resume(); downOK = false; });
document.addEventListener('keydown', e => {
  if (idx === 0 || e.target.closest && e.target.closest('textarea, input')) return;
  if (e.key === 'ArrowRight' || e.key === ' ') render(idx + 1);
  if (e.key === 'ArrowLeft') render(idx - 1);
});

/* ---------- the question: pick → (note) → send to ntfy ---------- */
const ANSWER_KEY = 'ngan-wrapped-answer';
function askSlide(el) {
  const choices = [...el.querySelectorAll('.choice')];
  const compose = el.querySelector('.compose'), answer = el.querySelector('.answer');
  const send = el.querySelector('#send'), note = el.querySelector('#note'), err = el.querySelector('#err');
  let picked = null;

  const showAnswer = id => {
    const c = DATA.question.choices.find(x => x.id === id);
    choices.forEach(b => { b.disabled = true; b.classList.toggle('on', b.dataset.id === id); b.classList.toggle('off', b.dataset.id !== id); });
    compose.classList.remove('show');
    answer.querySelector('.msg').textContent = c ? c.reply : '';
    answer.classList.add('show');
    if (id === 'yes') { burst(220); fireworks(12000); }
  };

  const saved = (() => { try { return JSON.parse(localStorage.getItem(ANSWER_KEY)); } catch (e) { return null; } })();
  if (saved && saved.id) showAnswer(saved.id);

  choices.forEach(b => b.onclick = () => {
    picked = b.dataset.id;
    choices.forEach(x => x.classList.toggle('on', x === b));
    compose.classList.add('show');
    err.textContent = '';
  });

  send.onclick = async () => {
    if (!picked) return;
    const c = DATA.question.choices.find(x => x.id === picked);
    send.disabled = true; send.textContent = 'Đang gửi…'; err.textContent = '';
    const text = note.value.trim();
    try {
      const res = await fetch('https://ntfy.sh/', {
        method: 'POST',
        body: JSON.stringify({
          topic: NOTIFY_TOPIC,
          title: `${DATA.shortName} đã trả lời`,
          message: `${c.label}${text ? `\n\nLời nhắn: ${text}` : ''}\n\n${new Date().toLocaleString('vi-VN')}`,
          tags: [picked === 'yes' ? 'tada' : 'handshake'],
          priority: 5,
        }),
      });
      if (!res.ok) throw new Error(res.status);
      try { localStorage.setItem(ANSWER_KEY, JSON.stringify({ id: picked, at: Date.now() })); } catch (e) { /* private mode */ }
      showAnswer(picked);
    } catch (e) {
      err.textContent = 'Hình như mạng đang chập chờn, em thử gửi lại giúp anh nhé.';
    } finally {
      send.disabled = false; send.textContent = 'Gửi câu trả lời';
    }
  };

  el.querySelector('#change').onclick = () => {
    try { localStorage.removeItem(ANSWER_KEY); } catch (e) { /* ignore */ }
    picked = null; note.value = '';
    choices.forEach(b => { b.disabled = false; b.classList.remove('on', 'off'); });
    answer.classList.remove('show');
  };
}

/* ---------- confetti + fireworks (one canvas) ---------- */
const cv = document.getElementById('confetti'), cx = cv.getContext('2d');
let parts = [], running = false, fwTimer = null;
function size() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
addEventListener('resize', size); size();
const COLS = ['#F4948C', '#CCEC74', '#A0A0F4', '#78D8F0', '#F2B54A', '#fff'];
function kick() { if (!running) { running = true; requestAnimationFrame(tick); } }

function burst(n) {
  const r = app.getBoundingClientRect();
  for (let i = 0; i < n; i++) parts.push({
    k: 'c', x: r.left + r.width / 2 + (Math.random() - .5) * 200, y: r.top + r.height * .45,
    vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 4,
    w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
    c: COLS[i % COLS.length], life: 0, max: 400,
  });
  kick();
}
function rocket() {
  const r = app.getBoundingClientRect();
  const x = r.left + r.width * (.15 + Math.random() * .7);
  parts.push({ k: 'r', x, y: r.bottom, px: x, py: r.bottom, vx: (Math.random() - .5) * 1.5, vy: -(r.height * .016 + Math.random() * 3),
    ty: r.top + r.height * (.12 + Math.random() * .3), c: COLS[Math.floor(Math.random() * COLS.length)], life: 0, max: 200 });
  kick();
}
function explode(p) {
  const n = 70 + Math.floor(Math.random() * 40), sp = 2 + Math.random() * 3;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * 2 * i / n + Math.random() * .1, v = sp * (.5 + Math.random() * .6);
    parts.push({ k: 's', x: p.x, y: p.y, px: p.x, py: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      c: Math.random() < .25 ? '#fff' : p.c, life: 0, max: 55 + Math.random() * 35 });
  }
}
function fireworks(ms) {
  fwStop();
  const until = Date.now() + ms;
  const go = () => { if (Date.now() > until) return; rocket(); if (Math.random() < .35) rocket(); fwTimer = setTimeout(go, 380 + Math.random() * 520); };
  fwTimer = setTimeout(go, 500);
}
function fwStop() { clearTimeout(fwTimer); parts = parts.filter(p => p.k === 'c'); }

function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  const born = [];
  parts = parts.filter(p => {
    p.life++;
    if (p.k === 'c') return p.y < innerHeight + 40 && p.life < p.max;
    if (p.k === 'r') { if (p.y <= p.ty || p.vy >= -1) { born.push(p); return false; } return true; }
    return p.life < p.max;
  });
  born.forEach(explode);
  cx.lineCap = 'round';
  for (const p of parts) {
    if (p.k === 'c') {
      p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
      continue;
    }
    p.px = p.x; p.py = p.y;
    if (p.k === 'r') { p.vy *= .985; p.x += p.vx; p.y += p.vy; }
    else { p.vx *= .965; p.vy = p.vy * .965 + .07; p.x += p.vx; p.y += p.vy; }
    const a = p.k === 'r' ? 1 : Math.max(0, 1 - p.life / p.max);
    cx.globalAlpha = a; cx.strokeStyle = p.c; cx.lineWidth = p.k === 'r' ? 2.5 : 2;
    cx.beginPath(); cx.moveTo(p.px - (p.x - p.px) * 2, p.py - (p.y - p.py) * 2); cx.lineTo(p.x, p.y); cx.stroke();
  }
  cx.globalAlpha = 1;
  if (parts.length) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
}

/* ---------- music: one <audio>, a 30s highlight clip per slide (looped) ---------- */
// Dùng lại đúng một thẻ audio: sau lần chạm "Mở quà", iOS cho phép đổi bài mà không cần chạm thêm.
const Music = (() => {
  const au = new Audio();
  au.loop = true; au.preload = 'auto';
  const pre = new Audio(); pre.preload = 'auto';
  let on = true, cur = null;
  const tryPlay = () => { if (on && cur) au.play().catch(() => {}); };
  // mở thẳng ?s=N thì trình duyệt chặn tự phát: lần chạm đầu tiên sẽ bật nhạc
  addEventListener('pointerdown', () => { if (on && cur && au.paused) tryPlay(); }, { capture: true });
  return {
    play(song) {
      if (song.src !== cur) { cur = song.src; au.src = song.src; au.currentTime = 0; }
      tryPlay();
    },
    preload(song) { if (song && song.src !== cur && !pre.src.endsWith(song.src)) pre.src = song.src; },
    toggle() { on = !on; on ? tryPlay() : au.pause(); return on; },
  };
})();
document.getElementById('mute').onclick = e => { e.stopPropagation(); e.currentTarget.textContent = Music.toggle() ? '🔊' : '🔇'; };

render(+new URLSearchParams(location.search).get('s') || 0); // ?s=N mở thẳng slide N (để xem thử)
