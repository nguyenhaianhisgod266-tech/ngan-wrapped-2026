/* =========================================================
   SỬA NỘI DUNG Ở ĐÂY 👇  (mọi thứ khác tự chạy)
   ========================================================= */
const DATA = {
  name: 'Ngân Millo',
  shortName: 'Ngân',
  age: 26,
  from: 'Hải Anh',

  cover: { title: 'NGÂN MILLO WRAPPED 2026', sub: 'Một món quà nhỏ, mở ra xem nhé.' },
  birthday: { title: 'Happy Birthday Ngân!', sub: 'Chúc em tuổi mới nhiều trải nghiệm hay và ít deadline dí.' },
  recap: { title: '365 ngày, không thiếu chuyện vui.', sub: 'Cùng tua lại vài khoảnh khắc đáng nhớ nhé.' },

  // Các trang ảnh: chỉ ảnh + một nhãn ngắn. Nhiều ảnh thì tự chuyển qua lại.
  moments: [
    { when: '02 / 2026', stamp: "'26 02 17", label: 'LUNAR NEW YEAR ERA', imgs: ['img/tet-1.jpg', 'img/tet-2.jpg'] },
    { when: '05 / 2026', stamp: "'26 05 25", label: 'ISLAND MODE: ON', imgs: ['img/lyson-1.jpg', 'img/lyson-2.jpg'] },
    { when: '07 / 2026', stamp: "'26 07 18", label: 'HOI AN DIARIES', imgs: ['img/hoian-2.jpg'] },
    { when: '10 / 2026', stamp: "'26 10 10", label: 'THE WEEKND & CITY LIGHTS', imgs: ['img/sg-concert.jpg', 'img/sg-marina.jpg'] },
    { when: '10 / 2026', stamp: "'26 10 24", label: 'VINYL NIGHT', imgs: ['img/vinyl.jpg'] },
  ],

  minutes: 525600,
  minutesText: ['Một năm có chừng ấy phút.', 'Và có kha khá phút trong đó anh nghĩ đến em.'],

  card: { photo: 'img/vinyl.jpg', topFan: 'Hải Anh', rank: '#1', line: 'Không cần thuật toán, anh tự chọn.' },

  timeMachine: [
    { year: 2024, word: 'New Discovery' },
    { year: 2025, word: 'Main Character' },
    { year: 2026, word: 'Premium Edition' },
  ],

  // Lời chúc in dạng hóa đơn
  receipt: {
    store: 'NGAN MILLO STORE',
    title: 'BIRTHDAY RECEIPT',
    items: [
      ['Tuổi mới', '+26'],
      ['Niềm vui', 'Unlimited'],
      ['Sức khỏe', 'Full bar'],
      ['Chuyến đi', 'More, please'],
      ['Kỷ niệm', 'Unforgettable'],
      ['May mắn', 'x100'],
      ['Người thương quý', 'Always nearby'],
    ],
    total: ['TỔNG', 'HAPPY 26'],
    footer: ['THANK YOU FOR EXISTING.', 'SEE YOU IN 2027!'],
    note: 'Chúc em tuổi 26 thật nhiều điều đáng mong chờ.',
  },

  // Wishlist 2027 — mặt sau album: mỗi track là một điều chúc
  wishlist: {
    title: 'WISHLIST 2027',
    sub: 'PRE-SAVE · 8 + 1 TRACKS',
    tracks: [
      ['Ngủ Ngon Nhé', '3:26', 'Ngủ đủ giấc, dậy không cần thương lượng với chiếc báo thức.'],
      ['Main Character', '3:48', 'Công việc thuận lợi, deadline biết điều và sếp luôn dễ tính.'],
      ['Full Pin', '4:02', 'Sức khỏe ổn định, năng lượng lúc nào cũng đầy pin.'],
      ['Next Destination', '3:51', 'Thêm nhiều chuyến đi hay, thêm những nơi đáng để nhớ.'],
      ['One More Song', '4:16', 'Sớm có thêm concert xịn, hát khản giọng vẫn thấy đáng tiền.'],
      ['Good Taste', '3:32', 'Ăn ngon, uống ngon, tìm được nhiều quán hợp gu.'],
      ['Good Company', '3:45', 'Luôn có những người bạn chân thành, vui vẻ và đáng tin.'],
      ['Just Be You', '3:59', 'Ngày càng hiểu mình muốn gì, thích gì và xứng đáng với gì.'],
    ],
    bonus: ['Bonus: See You Around', '3:08', 'Mong năm tới có vài cuộc hẹn tình cờ mà không cần tình cờ lắm.'],
  },

  // Liner notes — viết cùng ChatGPT
  linerNotes: [
    'Một năm nữa lại qua, và nhìn lại thì em cũng có kha khá highlight đấy. Từ Lý Sơn, Hội An đến Singapore xem The Weeknd, rồi Tết lại về Hà Nội. Lịch trình nghe thôi đã thấy không chịu ngồi yên rồi.',
    'Anh nghĩ 2026 của em có nhiều khoảnh khắc đáng nhớ. Mong là trong đó có cả những buổi nghe đĩa than thật chill, những chuyến đi không cần vội và những ngày chẳng có gì đặc biệt nhưng vẫn thấy vui.',
    'Sang 2027, chúc em có thêm nhiều thứ để mong chờ, nhiều nơi để khám phá, công việc suôn sẻ và luôn gặp được những người khiến em cảm thấy thoải mái khi ở cạnh. À, nhớ ngủ đủ nhé, không phải cứ sống như nhân vật chính là phải thức đến ba giờ sáng đâu.',
    'Còn anh thì hy vọng năm tới vẫn có cơ hội được nghe em kể thêm nhiều chuyện hay ho, thỉnh thoảng góp mặt trong vài kỷ niệm đẹp của em. Chúc mừng sinh nhật tuổi 26 nhé. Mong album tuổi mới của em toàn track hay, không có bài skip!',
  ],

  question: {
    lead: 'Anh có một chuyện hơi tò mò muốn hỏi em.',
    ask: 'Nếu anh muốn tìm hiểu em nhiều hơn, không chỉ đơn thuần là bạn bè, thì em có sẵn lòng cho anh một cơ hội không?',
    choices: [
      { id: 'yes', label: 'Có, mình thử tìm hiểu nhé.', reply: 'Vậy mình bắt đầu từ từ nhé. Anh rất vui vì em đồng ý.' },
      { id: 'no', label: 'Chắc là chưa, anh nhé.', reply: 'Anh hiểu mà. Cảm ơn em đã thành thật. Mình cứ thoải mái như trước nhé.' },
    ],
  },
};

// Câu trả lời được gửi về app ntfy (đăng ký đúng tên topic này trong app ntfy để nhận thông báo)
const NOTIFY_TOPIC = 'ngan-wr26-8e8004adac1fa2c139ec';

// Mỗi slide một bài (Spotify), at = giây bắt đầu đoạn hay nhất (điệp khúc).
// Đã đăng nhập Spotify trên trình duyệt: phát cả bài, tự tua tới `at`. Chưa đăng nhập: Spotify chỉ cho nghe preview 30 giây (không tua được).
const SONG = {
  tayto:   { uri: 'spotify:track:41aMYNen9G7uUbqLfV65cF', at: 138 }, // Tay To – Rapital, RPT MCK, Phongkhin
  dltad:   { uri: 'spotify:track:31VNCmwspR7nVJ6kruUuJt', at: 59 }, // Đừng Làm Trái Tim Anh Đau – Sơn Tùng M-TP
  hddba:   { uri: 'spotify:track:6qDzk36tXJDLqHCSlmb885', at: 55 }, // hãy đến đây bên anh trong một chiều mùa thu – Dangrangto, DONAL
  ddce:    { uri: 'spotify:track:2HEd2fkMbbIclpv8pYvWW0', at: 103 }, // để dành cho em – Dangrangto, DONAL
  die:     { uri: 'spotify:track:2LBqCSwhJGcFQeTHMVGwy3', at: 85 }, // Die For You – The Weeknd
  blind:   { uri: 'spotify:track:0VjIjW4GlUZAMYd2vXMi3b', at: 53 }, // Blinding Lights – The Weeknd
  tears:   { uri: 'spotify:track:5QO79kh1waicV47BqGRL3g', at: 66 }, // Save Your Tears – The Weeknd
  starboy: { uri: 'spotify:track:7MXVkk9YMctZqd1Srtv4MB', at: 41 }, // Starboy – The Weeknd
  oot:     { uri: 'spotify:track:2SLwbpExuoBDZBpjfefCtV', at: 60 }, // Out of Time – The Weeknd
  feel:    { uri: 'spotify:track:3dhjNA0jGA8vHBQ1VdD6vV', at: 59 }, // I Feel It Coming – The Weeknd
  eyes:    { uri: 'spotify:track:7szuecWAPwGoV1e5vGu8tl', at: 51 }, // In Your Eyes – The Weeknd
  cfmf:    { uri: 'spotify:track:22VdIZQfgXJea34mQxlt81', at: 26 }, // Can't Feel My Face – The Weeknd
  comn:    { uri: 'spotify:track:09mEdoA6zrmBPgTEN5qXmN', at: 51 }, // Call Out My Name – The Weeknd
  kyetya:  { uri: 'spotify:track:0e6fZkLArSmDIHnZcIua7t', at: 61 }, // Không Yêu Em Thì Yêu Ai? – Vũ., Low G
};
/* ========================================================= */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Number(n).toLocaleString('vi-VN');

/* ---------- colours (Cherry Film) ---------- */
const C = { ink: '#17110f', cream: '#f4ede3', cherry: '#d7263d', wine: '#7a1626', blush: '#f6b7c8', night: '#141a4a', electric: '#4c6fff', butter: '#f5d58a' };
const LIGHT = new Set(['t-cream', 't-blush', 't-butter']);

// soft colour orbs (plain radial gradients, animated with transform only)
function orbs(...list) {
  return list.map(([color, x, y, size = 120, b = false]) =>
    `<div class="orb${b ? ' b' : ''}" style="left:${x}cqw;top:${y}cqh;width:${size}cqw;height:${size}cqw;background:radial-gradient(circle at 50% 50%, ${color} 0%, ${color}00 68%)"></div>`).join('');
}

function momentSlide(m, acc, song) {
  return {
    theme: 't-ink', acc, dur: m.imgs.length > 1 ? 11000 : 8000, song, cls: 'photo',
    html: () => `
      <div class="ph">${m.imgs.map((src, i) => `<img src="${esc(src)}" alt="" class="${i ? '' : 'on'}">`).join('')}</div>
      <div class="ph-shade"></div>
      <div class="stamp">${esc(m.stamp || '')}</div>
      <div class="label r">${esc(m.when)}</div>
      <div class="disp d2 acc r" style="margin-top:6px">${esc(m.label)}</div>`,
    onIn: el => {
      const imgs = [...el.querySelectorAll('.ph img')];
      if (imgs.length < 2) return;
      let k = 0;
      const step = () => { if (!el.isConnected) return; imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); setTimeout(step, 5000); };
      setTimeout(step, 5000);
    },
  };
}

/* ---------- slides ---------- */
const MOMENT_SONGS = [SONG.hddba, SONG.ddce, SONG.die, SONG.blind, SONG.eyes];
const MOMENT_ACC = [C.blush, C.butter, C.blush, '#8fb0ff', C.butter];

const SLIDES = [
  { // cover
    theme: 't-cherry', acc: C.cream, dur: 0,
    bg: () => orbs([C.wine, -30, 40, 130], [C.blush + 'aa', 30, -25, 110, true]),
    html: () => `
      <div class="label r">Sinh nhật · 2026</div>
      <div class="disp d1 r" style="margin-top:10px">${esc(DATA.cover.title)}</div>
      <div class="serif r" style="font-size:20px;margin-top:12px">${esc(DATA.cover.sub)}</div>
      <button class="cta r" id="start">Mở quà</button>
      <div class="cover-tape"><span>${('HAPPY 26TH · NGÂN MILLO · WRAPPED 2026 · ').repeat(6)}</span></div>`,
  },
  { // birthday 26
    theme: 't-cream', acc: C.cherry, dur: 9000, song: SONG.tayto,
    bg: () => orbs([C.blush, 20, 45, 120], [C.butter + 'cc', -40, -20, 100, true]),
    html: () => `
      <div class="disp big acc r">${DATA.age}</div>
      <div class="disp d2 r">${esc(DATA.birthday.title)}</div>
      <div class="serif r" style="font-size:19px;line-height:1.35;margin-top:10px">${esc(DATA.birthday.sub)}</div>`,
    onIn: () => setTimeout(() => burst(180), 900),
  },
  { // fireworks
    theme: 't-night', acc: C.butter, dur: 11000, song: SONG.dltad, cls: 'bottom',
    html: () => `
      <div class="disp d2 r">${esc(DATA.recap.title)}</div>
      <div class="serif acc r" style="font-size:22px;margin-top:10px">${esc(DATA.recap.sub)}</div>`,
    onIn: () => fireworks(10500),
  },
  ...DATA.moments.map((m, i) => momentSlide(m, MOMENT_ACC[i % MOMENT_ACC.length], MOMENT_SONGS[i % MOMENT_SONGS.length])),
  { // minutes
    theme: 't-blush', acc: C.cherry, dur: 10000, song: SONG.tears, cls: 'minutes',
    bg: () => orbs([C.cream, 40, 55, 110], [C.cherry + '55', -45, -30, 110, true]),
    html: () => `
      <div class="disp num r count">0</div>
      <div class="disp d3 r">PHÚT</div>
      <div class="body r" style="margin-top:22px;font-size:17px">${esc(DATA.minutesText[0])}</div>
      <div class="serif r" style="font-size:23px;line-height:1.25;margin-top:6px">${esc(DATA.minutesText[1])}</div>`,
    onIn: el => countUp(el.querySelector('.count'), DATA.minutes, 2200),
  },
  { // top artist trading card
    theme: 't-night', acc: C.butter, dur: 0, song: SONG.starboy,
    bg: () => orbs(['#2a3ad0aa', -30, 50, 130], [C.cherry + '88', 40, -20, 100, true]),
    html: () => `
      <div class="label acc r" style="text-align:center">Top Artist 2026</div>
      <div class="card-wrap pop int">
        <div class="tcard">
          <div class="foil"></div>
          <div class="top"><span>WRAPPED '26</span><span class="rank">${esc(DATA.card.rank)} ARTIST</span></div>
          <div class="photo"><img src="${esc(DATA.card.photo)}" alt=""></div>
          <div class="nm">${esc(DATA.name)}</div>
          <div class="stats">
            <div><small>Top Fan</small><b>${esc(DATA.card.topFan)}</b></div>
            <div><small>Level</small><b>${DATA.age}</b></div>
          </div>
        </div>
      </div>
      <div class="why serif r">${esc(DATA.card.line)}</div>`,
    onIn: el => holoCard(el.querySelector('.tcard')),
  },
  { // time machine
    theme: 't-butter', acc: C.cherry, dur: 9000, song: SONG.oot,
    bg: () => orbs([C.cream, 30, 50, 110], [C.blush + 'aa', -40, -25, 100, true]),
    html: () => `
      <div class="label r">Time Machine</div>
      <div class="tm">
        ${DATA.timeMachine.map((t, i, a) => `
          <div class="yr ${i === a.length - 1 ? 'now' : ''}" style="animation-delay:${0.6 + i * 0.5}s">
            <div class="y">${t.year}</div><div class="w">${esc(t.word)}</div>
          </div>`).join('')}
      </div>`,
  },
  { // birthday receipt
    theme: 't-cherry', acc: C.cream, dur: 0, song: SONG.feel,
    bg: () => orbs([C.wine, -30, 50, 130], [C.blush + '88', 40, -25, 100, true]),
    html: () => {
      const R = DATA.receipt, d = new Date().toLocaleDateString('vi-VN');
      return `
      <div class="receipt-wrap pop">
        <div class="receipt">
          <div class="c">${esc(R.store)}</div>
          <h3 style="margin-top:4px">${esc(R.title)}</h3>
          <div class="c" style="margin-top:6px">${d}</div>
          <hr>
          ${R.items.map(([k, v], i) => `<div class="ln"><span>${String(i + 1).padStart(2, '0')}. ${esc(k)}</span><span>${esc(v)}</span></div>`).join('')}
          <hr>
          <div class="ln tot"><span>${esc(R.total[0])}</span><span>${esc(R.total[1])}</span></div>
          <hr>
          <div class="barcode"></div>
          ${R.footer.map(f => `<div class="c">${esc(f)}</div>`).join('')}
        </div>
      </div>
      <div class="hint r">Chạm mép phải · còn quà nữa</div>`;
    },
    onIn: () => setTimeout(() => burst(160), 700),
  },
  { // wishlist 2027 — album back cover
    theme: 't-cream', acc: C.cherry, dur: 0, song: SONG.cfmf,
    html: () => {
      const W = DATA.wishlist;
      const rows = [...W.tracks.map((t, i) => [String(i + 1).padStart(2, '0'), ...t, '']), ['★', ...W.bonus, 'bonus']];
      return `
      <div class="wl-head r"><div class="disp">${esc(W.title)}</div><small>${esc(W.sub).replace(' · ', '<br>')}</small></div>
      <div class="tracks">
        ${rows.map(([n, t, len, d, cls], i) => `
          <div class="trk ${cls}" style="animation-delay:${0.5 + i * 0.12}s">
            <span class="n">${n}</span><span class="t">${esc(t)}</span><span class="len">${esc(len)}</span>
            <span class="d">${esc(d)}</span>
          </div>`).join('')}
      </div>`;
    },
  },
  { // liner notes
    theme: 't-wine', acc: C.blush, dur: 0, song: SONG.comn,
    bg: () => orbs([C.cherry + 'aa', 20, 55, 120], [C.night + 'cc', -40, -30, 110, true]),
    html: () => `
      <div class="notes pop">
        <div class="label">Liner Notes</div>
        ${DATA.linerNotes.map(p => `<p>${esc(p)}</p>`).join('')}
        <div class="sig">— ${esc(DATA.from)}</div>
      </div>`,
  },
  { // the question
    theme: 't-wine', acc: C.blush, dur: 0, song: SONG.kyetya, cls: 'ask',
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
  s.onIn && s.onIn(el);
  bindButtons(el);
}

function schedule() { startedAt = Date.now(); timer = setTimeout(() => render(idx + 1), remain); }
function pause() { if (!SLIDES[idx].dur || app.classList.contains('paused')) return; clearTimeout(timer); remain -= Date.now() - startedAt; app.classList.add('paused'); }
function resume() { if (!app.classList.contains('paused')) return; app.classList.remove('paused'); schedule(); }

function bindButtons(el) {
  const start = el.querySelector('#start');
  if (start) start.onclick = () => render(1);
  const replay = el.querySelector('#replay');
  if (replay) replay.onclick = () => render(1);
}

// tap left/right, hold to pause — ignores buttons & interactive bits
const INTERACTIVE = 'button, .int, a, textarea, input';
let holdT = null, held = false, downOK = false;
app.addEventListener('pointerdown', e => {
  downOK = !(idx === 0 || e.target.closest(INTERACTIVE) || e.target.closest('#player'));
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

function countUp(el, to, ms) {
  const t0 = performance.now() + 600;
  const step = t => {
    const p = Math.max(0, Math.min(1, (t - t0) / ms));
    el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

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
    if (id === 'yes') burst(220);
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

/* ---------- trading card: CSS wobble when idle, follows finger/mouse when touched ---------- */
function holoCard(card) {
  if (!card) return;
  const set = (x, y) => { card.style.setProperty('--ry', ((x - .5) * 28) + 'deg'); card.style.setProperty('--rx', ((.5 - y) * 28) + 'deg'); };
  card.addEventListener('pointermove', e => {
    card.classList.add('touch');
    const r = card.getBoundingClientRect();
    set((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  });
  card.addEventListener('pointerleave', () => card.classList.remove('touch'));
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

/* ---------- music: one Spotify embed, a song per slide ---------- */
const Music = (() => {
  const box = document.getElementById('player');
  let ctrl = null, cur = null, want = null, on = true, playT = null, paused = true, seekFor = null, lastSeek = 0, tries = 0;
  const s = document.createElement('script');
  s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true;
  document.head.appendChild(s);
  window.onSpotifyIframeApiReady = api => {
    const first = want || SONG.tayto;
    api.createController(document.getElementById('spot'), { uri: first.uri, width: '100%', height: 80 }, c => {
      ctrl = c; cur = first.uri; seekFor = first; tries = 0;
      c.addListener('playback_update', e => {
        const d = e.data;
        paused = d.isPaused;
        // jump to the highlight once the track is actually playing (full track only; previews are 30s)
        if (seekFor && !d.isPaused && !d.isBuffering && d.duration > 0 && (!d.playingURI || d.playingURI === seekFor.uri)) {
          if (d.duration <= 35000 || !seekFor.at || d.position >= seekFor.at * 1000 - 3000 || tries >= 6) seekFor = null;
          else if (Date.now() - lastSeek > 1000) { lastSeek = Date.now(); tries++; c.seek(seekFor.at); }
        }
      });
      c.addListener('ready', () => { if (want && on) { if (want.uri !== cur) load(want); if (paused) kickPlay(); } });
    });
  };
  function load(song) { cur = song.uri; seekFor = song; tries = 0; lastSeek = Date.now(); ctrl.loadUri(song.uri); }
  function kickPlay() {
    if (!ctrl || !on) return;
    ctrl.play();
    clearTimeout(playT); playT = setTimeout(() => { if (on && paused) ctrl.play(); }, 1200); // loadUri can swallow the first play
  }
  return {
    play(song) {
      want = song; box.classList.add('show');
      if (!ctrl) return;
      if (song.uri !== cur) load(song);
      kickPlay();
    },
    toggle() {
      on = !on;
      if (ctrl) on ? ctrl.resume() : ctrl.pause();
      return on;
    },
  };
})();
document.getElementById('mute').onclick = e => { e.stopPropagation(); e.currentTarget.textContent = Music.toggle() ? '🔊' : '🔇'; };

render(+new URLSearchParams(location.search).get('s') || 0); // ?s=N mở thẳng slide N (để xem thử)
