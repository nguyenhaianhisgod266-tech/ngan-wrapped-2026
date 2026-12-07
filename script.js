/* =========================================================
   SỬA NỘI DUNG Ở ĐÂY 👇  (mọi thứ khác tự chạy)
   ========================================================= */
const DATA = {
  name: 'Ngân Millo',
  shortName: 'Ngân',
  age: 25, // sinh 08/12/2001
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
  minutesText: ['Năm 2026 có chừng ấy phút.', 'Phần đáng tua lại nhất thì em vừa xem ở trên rồi.'],

  // Thẻ Top Artist: nghệ sĩ của năm (đã đi concert), không phải "em là nghệ sĩ"
  card: {
    label: 'Top Artist 2026', photo: 'img/sg-concert.jpg', name: 'THE WEEKND', rank: '#1',
    stats: [['Concert', 'Singapore'], ['Fan', 'Ngân']],
    line: 'Đi concert một lần, nghe lại cả năm.',
  },

  // Hóa đơn = tổng kết những gì đã có trong 2026 (lời chúc để dành cho Wishlist 2027)
  receipt: {
    store: 'NGAN MILLO STORE',
    title: '2026 RECEIPT',
    items: [
      ['Tết', '1'],
      ['Đảo', 'Lý Sơn'],
      ['Phố cổ', 'Hội An'],
      ['Concert', 'The Weeknd'],
      ['Đêm vinyl', '1'],
      ['Tuổi', '24 → 25'],
    ],
    total: ['TỔNG', 'ĐÃ THANH TOÁN'],
    footer: ['CẢM ƠN QUÝ KHÁCH.', 'HẸN GẶP LẠI NĂM 2027!'],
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
const fmt = n => Number(n).toLocaleString('vi-VN');

/* ---------- colours (Cherry Film) ---------- */
const C = { ink: '#17110f', cream: '#f4ede3', cherry: '#2b5fb4', wine: '#10224a', blush: '#f6b7c8', night: '#141a4a', electric: '#4c6fff', butter: '#f5d58a' };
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
const MOMENT_SONGS = [SONG.dltad, SONG.feel, SONG.kyetya, SONG.blind, SONG.eyes];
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
      <div class="cover-tape"><span>${('HAPPY 25TH · NGÂN MILLO · WRAPPED 2026 · ').repeat(6)}</span></div>`,
  },
  { // birthday
    theme: 't-cream', acc: C.cherry, dur: 9000, song: SONG.tayto,
    bg: () => orbs([C.blush, 20, 45, 120], [C.butter + 'cc', -40, -20, 100, true]),
    html: () => `
      <div class="disp big acc r">${DATA.age}</div>
      <div class="disp d2 r">${esc(DATA.birthday.title)}</div>
      <div class="serif r" style="font-size:19px;line-height:1.35;margin-top:10px">${esc(DATA.birthday.sub)}</div>`,
    onIn: () => setTimeout(() => burst(180), 900),
  },
  { // fireworks
    theme: 't-night', acc: C.butter, dur: 11000, song: SONG.tears, cls: 'bottom',
    html: () => `
      <div class="disp d2 r">${esc(DATA.recap.title)}</div>
      <div class="serif acc r" style="font-size:22px;margin-top:10px">${esc(DATA.recap.sub)}</div>`,
    onIn: () => fireworks(10500),
  },
  ...DATA.moments.map((m, i) => momentSlide(m, MOMENT_ACC[i % MOMENT_ACC.length], MOMENT_SONGS[i % MOMENT_SONGS.length])),
  { // minutes
    theme: 't-blush', acc: C.cherry, dur: 10000, song: SONG.oot, cls: 'minutes',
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
      <div class="label acc r" style="text-align:center">${esc(DATA.card.label)}</div>
      <div class="card-wrap pop int">
        <div class="tcard">
          <div class="foil"></div>
          <div class="top"><span>WRAPPED '26</span><span class="rank">${esc(DATA.card.rank)} ARTIST</span></div>
          <div class="photo"><img src="${esc(DATA.card.photo)}" alt=""></div>
          <div class="nm">${esc(DATA.card.name)}</div>
          <div class="stats">
            ${DATA.card.stats.map(([k, v]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}
          </div>
        </div>
      </div>
      <div class="why serif r">${esc(DATA.card.line)}</div>`,
    onIn: el => holoCard(el.querySelector('.tcard')),
  },
  { // birthday receipt
    theme: 't-cherry', acc: C.cream, dur: 0, song: SONG.ddce,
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
    theme: 't-cream', acc: C.cherry, dur: 0, song: SONG.die,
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
  { // the question
    theme: 't-wine', acc: C.blush, dur: 0, song: SONG.hddba, cls: 'ask',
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
  if (start) start.onclick = () => render(1);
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
