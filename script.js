/* =========================================================
   SỬA NỘI DUNG Ở ĐÂY 👇  (mọi thứ khác tự chạy)
   ========================================================= */
const DATA = {
  name: 'Ngân Millo',
  shortName: 'Ngân',
  age: null,             // ví dụ 20 → slide "Đoán tuổi" sẽ hỏi tuổi thật. Để null = đáp án "Mãi mãi 18"
  avatar: '',            // ví dụ 'ngan.jpg' (bỏ ảnh vào cùng thư mục). Để trống = 🎂
  from: 'Hải Anh',       // người gửi
  fromAvatar: '',        // ảnh người gửi (tùy chọn). Để trống = 🎁

  // Intro Track: "bài" đầu tiên của năm
  introTrack: { emoji: '🎆', title: 'Pháo hoa đêm Giao thừa', sub: 'Phát lúc 00:00 · 01/01/2026' },

  minutes: 525600,

  // Top Song Journey: top 3, số lần phát, lần đầu "nghe"
  topSongs: [
    { title: 'Cười không nhặt được mồm', plays: 1204, first: '01/01' },
    { title: 'Trà sữa full topping', plays: 365, first: '03/01' },
    { title: 'Ngủ thêm 5 phút nữa thôi', plays: 300, first: '02/01' },
  ],

  // Top 5 Genres (chạm để nghe "signature sound")
  genres: ['Dễ thương', 'Hài hước', 'Ăn uống', 'Ngủ nướng', 'Selfie'],

  // Sound Status: 1 trong 6
  soundStatus: {
    me: 'Đang yêu… đời',
    desc: 'Bạn thả tim cho mọi thứ: bài hát mới, quán mới, và cả những ngày bình thường nhất.',
    all: ['Độc thân vui vẻ', 'Yêu xa', 'Tam giác tình yêu', 'Mới quen', 'Đang yêu… đời', 'Chung thủy'],
  },

  // Listening Place
  listeningPlace: {
    place: 'một quán cà phê nhỏ lúc 4 giờ chiều',
    desc: 'nắng xiên qua cửa kính, ly trà sữa còn nửa, và ai đó vừa kể chuyện làm bạn cười sặc.',
    moods: ['Chill', 'Ngọt ngào', 'Ồn ào dễ thương', 'Tràn năng lượng'],
  },

  // Audio Twin
  twin: { distance: '1 tin nhắn', shared: 'Cùng mê đồ ngọt và cười to quá mức cần thiết' },

  // Top Artist Trading Card
  card: { topFan: '100%', hours: '8.760', fans: '#1', why: 'Vì không ai làm năm 2026 vui bằng bạn.' },

  // Time Machine
  timeMachine: [
    { year: 2024, word: 'Dễ thương' },
    { year: 2025, word: 'Dễ thương hơn' },
    { year: 2026, word: 'Dễ thương nhất (chính thức)' },
  ],

  wish: `Chúc Ngân tuổi mới
luôn xinh đẹp, rạng rỡ và thật nhiều sức khỏe,
học gì cũng giỏi, làm gì cũng suôn,
gặp toàn người tốt, ăn gì cũng ngon mà không lo tăng cân 😆

Mong playlist năm nay của bạn
toàn bài vui, không có bài nào buồn.

Happy Birthday! 🎂💖`,
};
/* ========================================================= */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = (src, fallback) => src ? `<img src="${esc(src)}" alt="">` : fallback;
const fmt = n => Number(n).toLocaleString('vi-VN');

/* ---------- palettes (dark rim → bright core) ---------- */
const PAL = {
  coral: ['#6A782E', '#F8715F', '#989CFB', '#CFF6FC', '#67CFD6'],
  neon:  ['#643837', '#B16254', '#14D66B', '#48A2DC', '#A4DEF8'],
  lime:  ['#3E3A6D', '#4C4A97', '#A0A0F4', '#7FA83A', '#CCEC74'],
  crate: ['#3A35B0', '#6F6AF0', '#3FBF7A', '#C9E46A', '#F2B54A'],
  glow:  ['#3E3A8C', '#F4948C', '#78D8F0', '#A0A0F4', '#DCD8FF'],
};
const ACC = { coral: '#F4948C', lime: '#CCEC74', lav: '#A0A0F4' };

let uid = 0;
function topo(pal, pos, seed = 3) {
  const id = 'w' + (++uid);
  const rings = pal.map((c, i) => `<circle r="${290 - i * 52}" fill="${c}"/>`).join('');
  return `<div class="topo" style="${pos}"><div class="pulse">
    <svg viewBox="-300 -300 600 600" aria-hidden="true">
      <defs><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.007" numOctaves="2" seed="${seed}">
          <animate attributeName="baseFrequency" values="0.006;0.011;0.006" dur="16s" repeatCount="indefinite"/>
        </feTurbulence>
        <feDisplacementMap in="SourceGraphic" scale="110"/>
      </filter></defs>
      <g filter="url(#${id})">${rings}</g>
    </svg></div></div>`;
}
function arcs(color, n = 5) {
  let s = '';
  for (let i = 0; i < n; i++) s += `<i style="width:${100 - i * 16}%;height:${150 - i * 24}px;border-color:${color};opacity:${1 - i * .15}"></i>`;
  return `<div class="arcs">${s}</div>`;
}
const corner = {
  tr: 'top:-80cqw;right:-80cqw',
  tl: 'top:-80cqw;left:-80cqw',
  br: 'bottom:-80cqw;right:-80cqw',
  bl: 'bottom:-80cqw;left:-80cqw',
  b:  'bottom:-100cqw;left:-25cqw',
  t:  'top:-100cqw;left:-25cqw',
};

/* ---------- slides ---------- */
const SLIDES = [
  { // 0 cover
    acc: ACC.lime, dur: 0,
    bg: () => topo(PAL.lime, corner.b, 4) + topo(PAL.coral, corner.tr, 9),
    html: () => `
      <div class="label r">Sinh nhật · 2026</div>
      <div class="disp d1 r" style="margin-top:10px">${esc(DATA.name)}, năm 2026 của bạn đã được gói lại.</div>
      <div class="body r" style="margin-top:14px">Bật âm thanh lên nhé 🔊</div>
      <button class="cta r" id="start">Mở quà</button>`,
  },
  { // 1 intro track
    acc: ACC.coral, dur: 7000,
    bg: () => topo(PAL.coral, corner.bl, 7),
    html: () => `
      <div class="label acc r">Intro Track</div>
      <div class="disp d2 r" style="margin-top:10px">Mọi thứ bắt đầu từ đây.</div>
      <div class="body r" style="margin-top:10px">Khoảnh khắc đầu tiên bạn “phát” trong năm 2026:</div>
      <div class="track-card r">
        <div class="art">${DATA.introTrack.emoji}</div>
        <div><div class="t">${esc(DATA.introTrack.title)}</div><div class="s">${esc(DATA.introTrack.sub)}</div></div>
        <div class="eq"><i></i><i></i><i></i><i></i></div>
      </div>`,
  },
  { // 2 minutes
    acc: ACC.lime, dur: 7000,
    bg: () => arcs(ACC.lime) + topo(PAL.neon, corner.br, 2),
    html: () => `
      <div class="label r">Năm nay bạn đã tỏa sáng</div>
      <div class="disp num acc r count">0</div>
      <div class="disp d3 r">phút.</div>
      <div class="body r" style="margin-top:14px">Không nghỉ phút nào. Top 0,001% người rạng rỡ nhất hành tinh.</div>`,
    onIn: el => countUp(el.querySelector('.count'), DATA.minutes, 2200),
  },
  { // 3 top song journey
    acc: ACC.lav, dur: 9000,
    bg: () => topo(PAL.glow, corner.tr, 11),
    html: () => `
      <div class="label acc r">Top Song Journey</div>
      <div class="disp d2 r" style="margin-top:8px">3 thứ bạn phát đi phát lại nhiều nhất.</div>
      <div class="journey">
        ${DATA.topSongs.map((s, i) => `
          <div class="jrow" style="animation-delay:${0.9 + i * 0.35}s">
            <span class="disp rk">${i + 1}</span>
            <span><div class="t">${esc(s.title)}</div><div class="s">Lần đầu: ${esc(s.first)}</div></span>
            <span class="pl">${fmt(s.plays)}<small>lượt phát</small></span>
          </div>`).join('')}
      </div>`,
  },
  { // 4 top 5 genres
    acc: ACC.coral, dur: 0,
    bg: () => topo(PAL.coral, corner.br, 5),
    html: () => `
      <div class="label acc r">Top 5 Genres</div>
      <div class="disp d2 r" style="margin-top:8px">Thể loại làm nên ${esc(DATA.shortName)}.</div>
      <div class="genres">
        ${DATA.genres.slice(0, 5).map((g, i) => `
          <button class="genre int" data-i="${i}" style="animation-delay:${0.8 + i * 0.25}s">
            <span class="fillbar" data-w="${100 - i * 16}"></span>
            <span class="disp rk">${i + 1}</span><span class="n">${esc(g)}</span><span class="ic">▶</span>
          </button>`).join('')}
      </div>
      <div class="hint r">Chạm vào để nghe · chạm mép phải để tiếp</div>`,
    onIn: el => {
      setTimeout(() => el.querySelectorAll('.fillbar').forEach(b => b.style.width = b.dataset.w + '%'), 1600);
      el.querySelectorAll('.genre').forEach(b => b.onclick = () => {
        el.querySelectorAll('.genre').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        Music.signature(+b.dataset.i);
      });
    },
  },
  { // 5 sound status
    acc: ACC.lav, dur: 9000,
    bg: () => topo(PAL.lime, corner.tl, 13),
    html: () => `
      <div class="label acc r">Sound Status</div>
      <svg class="status-illu r" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#3E3A8C"/>
        <path d="M60 92 C 20 66, 26 30, 48 30 C 56 30, 60 38, 60 42 C 60 38, 64 30, 72 30 C 94 30, 100 66, 60 92Z" fill="#F4948C"/>
        <circle cx="60" cy="60" r="56" fill="none" stroke="#CCEC74" stroke-width="3" stroke-dasharray="4 7"/>
      </svg>
      <div class="disp d1 r">${esc(DATA.soundStatus.me)}</div>
      <div class="body r" style="margin-top:12px">${esc(DATA.soundStatus.desc)}</div>
      <div class="statuses r">${DATA.soundStatus.all.map(s => `<span class="${s === DATA.soundStatus.me ? 'me' : ''}">${esc(s)}</span>`).join('')}</div>`,
  },
  { // 6 listening place
    acc: ACC.lime, dur: 9000,
    bg: () => topo(PAL.crate, corner.t, 21),
    cls: 'bottom',
    html: () => `
      <div class="label acc r">Listening Place</div>
      <div class="disp d3 r" style="margin-top:8px">Nếu năm 2026 của bạn là một nơi chốn, nó sẽ là…</div>
      <div class="disp d1 acc r" style="margin-top:12px">${esc(DATA.listeningPlace.place)}</div>
      <div class="body r" style="margin-top:12px">${esc(DATA.listeningPlace.desc)}</div>
      <div class="chips r">${DATA.listeningPlace.moods.map(m => `<span>${esc(m)}</span>`).join('')}</div>`,
  },
  { // 7 listening age (guess first)
    acc: ACC.coral, dur: 0,
    bg: () => arcs(ACC.coral, 4) + topo(PAL.coral, corner.bl, 17),
    html: () => {
      const answer = DATA.age ? String(DATA.age) : 'Mãi mãi 18';
      const opts = DATA.age ? [DATA.age - 2, DATA.age, DATA.age + 3].map(String) : ['17', 'Mãi mãi 18', '25'];
      return `
      <div class="label acc r">Listening Age</div>
      <div class="disp d2 r" style="margin-top:8px">Đoán xem, hôm nay ${esc(DATA.shortName)} bước sang tuổi mấy?</div>
      <div class="guesses r">${opts.map(o => `<button class="guess int" data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <div class="reveal" data-answer="${esc(answer)}">
        <div class="disp d3 msg"></div>
        <div class="hint">Chạm mép phải để tiếp</div>
      </div>`;
    },
    onIn: el => {
      const rv = el.querySelector('.reveal'), ans = rv.dataset.answer;
      el.querySelectorAll('.guess').forEach(b => b.onclick = () => {
        if (rv.classList.contains('show')) return;
        el.querySelectorAll('.guess').forEach(x => x.classList.add(x.dataset.a === ans ? 'right' : 'wrong'));
        rv.querySelector('.msg').textContent = b.dataset.a === ans ? 'Chuẩn luôn! 🎉 Chúc mừng tuổi mới!' : `Sai rồi 😝 Là ${ans} nhé. Chúc mừng tuổi mới!`;
        rv.classList.add('show');
        burst(200);
      });
    },
  },
  { // 8 audio twin
    acc: ACC.lime, dur: 8000,
    bg: () => topo(PAL.neon, corner.tr, 25),
    html: () => `
      <div class="label acc r">Audio Twin</div>
      <div class="twins r">
        <div class="av" style="background:${ACC.coral}">${img(DATA.avatar, '🎂')}</div>
        <div class="av" style="background:${ACC.lav}">${img(DATA.fromAvatar, '🎁')}</div>
      </div>
      <span class="match r">Hợp gu 99%</span>
      <div class="disp d2 r">Audio Twin của bạn là ${esc(DATA.from)}.</div>
      <div class="body r" style="margin-top:10px">Ở cách bạn đúng ${esc(DATA.twin.distance)}. ${esc(DATA.twin.shared)}.</div>`,
  },
  { // 9 top artist trading card
    acc: ACC.lav, dur: 0,
    bg: () => topo(PAL.glow, corner.b, 31),
    html: () => `
      <div class="label acc r" style="text-align:center">Top Artist Trading Card</div>
      <div class="card-wrap pop int">
        <div class="tcard">
          <div class="foil"></div>
          <div class="top"><span>WRAPPED '26</span><span class="rank">#1 CỦA NĂM</span></div>
          <div class="photo">${img(DATA.avatar, '🎂')}</div>
          <div class="nm">${esc(DATA.name)}</div>
          <div class="stats">
            <div><small>Top Fan</small><b>${esc(DATA.card.topFan)}</b></div>
            <div><small>Giờ bên nhau</small><b>${esc(DATA.card.hours)}</b></div>
          </div>
          <div class="shine"></div>
        </div>
      </div>
      <div class="why r">${esc(DATA.card.why)}</div>
      <div class="hint r" style="text-align:center">Nghiêng / rê chuột lên thẻ ✨</div>`,
    onIn: el => holoCard(el.querySelector('.tcard')),
  },
  { // 10 time machine
    acc: ACC.lime, dur: 8000,
    bg: () => topo(PAL.lime, corner.tr, 37),
    html: () => `
      <div class="label acc r">Time Machine</div>
      <div class="disp d2 r" style="margin-top:8px">Nhìn lại hành trình của ${esc(DATA.shortName)}.</div>
      <div class="tm">
        ${DATA.timeMachine.map((t, i, a) => `
          <div class="yr ${i === a.length - 1 ? 'now' : ''}" style="animation-delay:${0.9 + i * 0.6}s">
            <div class="y">${t.year}</div><div class="w">${esc(t.word)}</div>
          </div>`).join('')}
      </div>`,
  },
  { // 11 wish
    acc: ACC.coral, dur: 15000,
    bg: () => topo(PAL.coral, corner.br, 41) + topo(PAL.glow, corner.tl, 43),
    html: () => `
      <div class="label acc r">Lời chúc 💌</div>
      <div class="sp"></div>
      <div class="letter r">${esc(DATA.wish)}</div>
      <div class="sign r">— ${esc(DATA.from)}</div>`,
    onIn: () => setTimeout(() => burst(160), 1200),
  },
  { // 12 listening receipt
    acc: ACC.lime, dur: 0,
    bg: () => topo(PAL.lime, corner.b, 47),
    html: () => {
      const d = new Date().toLocaleDateString('vi-VN');
      return `
      <div class="receipt-wrap pop">
        <div class="receipt">
          <h3>LISTENING RECEIPT</h3>
          <div class="c" style="margin-top:6px">${esc(DATA.name.toUpperCase())} · ${d}</div>
          <hr>
          <div class="ln"><span>Phút tỏa sáng</span><span>${fmt(DATA.minutes)}</span></div>
          <div class="ln"><span>Intro track</span><span>${esc(DATA.introTrack.emoji)}</span></div>
          <hr>
          ${DATA.topSongs.map((s, i) => `<div class="ln"><span>${i + 1}. ${esc(s.title)}</span><span>x${fmt(s.plays)}</span></div>`).join('')}
          <hr>
          <div class="ln"><span>Thể loại #1</span><span>${esc(DATA.genres[0])}</span></div>
          <div class="ln"><span>Sound status</span><span>${esc(DATA.soundStatus.me)}</span></div>
          <div class="ln"><span>Tuổi mới</span><span>${DATA.age ? DATA.age : '18 mãi mãi'}</span></div>
          <div class="ln"><span>Lời chúc kèm theo</span><span>∞</span></div>
          <hr>
          <div class="ln tot"><span>TỔNG CỘNG</span><span>VÔ GIÁ</span></div>
          <div class="barcode"></div>
          <div class="c">HAPPY BIRTHDAY 🎂 CẢM ƠN ĐÃ “NGHE”</div>
        </div>
      </div>
      <div class="row-btns r">
        <button class="cta" id="share">Chia sẻ</button>
        <button class="cta ghost" id="replay">Xem lại</button>
      </div>`;
    },
    onIn: () => setTimeout(() => burst(240), 500),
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
  app.classList.remove('paused');
  idx = Math.max(0, Math.min(SLIDES.length - 1, i));
  const s = SLIDES[idx];
  const el = document.createElement('section');
  el.className = 'slide ' + (s.cls || '');
  el.style.setProperty('--acc', s.acc);
  el.innerHTML = `<div class="bg">${s.bg ? s.bg() : ''}</div>` + s.html();
  el.querySelectorAll('.r').forEach((r, k) => r.style.animationDelay = (0.15 + k * 0.35) + 's');
  stage.innerHTML = '';
  stage.appendChild(el);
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
  s.onIn && s.onIn(el);
  bindButtons();
}

function schedule() { startedAt = Date.now(); timer = setTimeout(() => render(idx + 1), remain); }
function pause() { if (!SLIDES[idx].dur || app.classList.contains('paused')) return; clearTimeout(timer); remain -= Date.now() - startedAt; app.classList.add('paused'); }
function resume() { if (!app.classList.contains('paused')) return; app.classList.remove('paused'); schedule(); }

function bindButtons() {
  const start = document.getElementById('start');
  if (start) start.onclick = () => { Music.start(); render(1); };
  const replay = document.getElementById('replay');
  if (replay) replay.onclick = () => render(1);
  const share = document.getElementById('share');
  if (share) share.onclick = async () => {
    const data = { title: document.title, text: `Wrapped sinh nhật của ${DATA.name} 🎂`, url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); share.textContent = 'Đã copy link ✓'; }
    } catch (e) { /* cancelled */ }
  };
}

// tap left/right, hold to pause — ignores buttons & interactive bits
let holdT = null, held = false, downOK = false;
app.addEventListener('pointerdown', e => {
  downOK = !(idx === 0 || e.target.closest('button, .int, a'));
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
  if (idx === 0) return;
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

/* ---------- holographic trading card ---------- */
function holoCard(card) {
  if (!card) return;
  const set = (x, y) => { // x,y in 0..1
    card.style.setProperty('--ry', ((x - .5) * 28) + 'deg');
    card.style.setProperty('--rx', ((.5 - y) * 28) + 'deg');
    card.style.setProperty('--mx', (x * 100) + '%');
    card.style.setProperty('--my', (y * 100) + '%');
    card.style.setProperty('--ang', (x * 360) + 'deg');
  };
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    set((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  });
  card.addEventListener('pointerleave', () => set(.5, .5));
  // idle wobble so it shimmers even without input
  let t = 0, active = true;
  const loop = () => { if (!card.isConnected) return; if (active) { t += .02; set(.5 + Math.sin(t) * .25, .5 + Math.cos(t * .8) * .15); } requestAnimationFrame(loop); };
  card.addEventListener('pointerenter', () => active = false);
  card.addEventListener('pointerleave', () => active = true);
  if (window.DeviceOrientationEvent) addEventListener('deviceorientation', e => {
    if (!card.isConnected || e.gamma == null) return;
    active = false; set(.5 + e.gamma / 60, .5 + (e.beta - 45) / 60);
  });
  loop();
}

/* ---------- confetti ---------- */
const cv = document.getElementById('confetti'), cx = cv.getContext('2d');
let parts = [], running = false;
function size() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
addEventListener('resize', size); size();
function burst(n) {
  const cols = ['#F4948C', '#CCEC74', '#A0A0F4', '#78D8F0', '#F2B54A', '#fff'];
  for (let i = 0; i < n; i++) parts.push({
    x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .45,
    vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 4,
    w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
    c: cols[i % cols.length], life: 0,
  });
  if (!running) { running = true; requestAnimationFrame(tick); }
}
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.y < innerHeight + 40 && p.life < 400);
  for (const p of parts) {
    p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
  }
  if (parts.length) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
}

/* ---------- music: Happy Birthday (public domain), visuals pulse to it ---------- */
const Music = (() => {
  let ac, master, on = true, duck;
  const mel = [[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],
               [67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],
               [67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],
               [77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3]];
  const bass = [48, 43, 43, 48, 48, 53, 48, 43, 48];
  const beat = .42;
  const f = m => 440 * Math.pow(2, (m - 69) / 12);
  const root = document.documentElement;
  function note(m, t, d, type, vol, out = master) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f(m);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + d * .95);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + d);
  }
  function pulseAt(t, amt) {
    const ms = (t - ac.currentTime) * 1000;
    setTimeout(() => { if (on) root.style.setProperty('--pulse', amt); setTimeout(() => root.style.setProperty('--pulse', 0), 140); }, ms);
  }
  function play() {
    const t0 = ac.currentTime + .1; let t = t0, total = 0;
    for (const [m, b] of mel) { note(m, t, b * beat, 'triangle', .22); note(m + 12, t, b * beat, 'sine', .05); pulseAt(t, b >= 1 ? 1 : .6); t += b * beat; total += b; }
    for (let i = 0; i < total / 3; i++) note(bass[i % bass.length], t0 + i * 3 * beat, 3 * beat, 'sine', .14);
    setTimeout(play, (total * beat + 1.2) * 1000);
  }
  // "signature sound" for each genre: a short distinct riff
  const SIG = [
    { w: 'sine', n: [72, 76, 79, 84], s: .12 },        // dễ thương: chuông lanh canh
    { w: 'square', n: [60, 67, 60, 72, 71], s: .1 },    // hài hước: bíp bíp
    { w: 'triangle', n: [55, 59, 62, 67, 71], s: .14 },  // ăn uống: no căng
    { w: 'sine', n: [67, 64, 60, 55], s: .3 },          // ngủ nướng: chậm dần
    { w: 'sawtooth', n: [64, 64, 71, 71, 76], s: .09 }, // selfie: tách tách
  ];
  return {
    start() {
      if (ac) return;
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = on ? .6 : 0; master.connect(ac.destination);
      play();
    },
    signature(i) {
      if (!ac) this.start();
      const sig = SIG[i % SIG.length];
      const out = ac.createGain(); out.gain.value = on ? .9 : 0; out.connect(ac.destination);
      master.gain.setTargetAtTime(on ? .12 : 0, ac.currentTime, .05);
      clearTimeout(duck); duck = setTimeout(() => master.gain.setTargetAtTime(on ? .6 : 0, ac.currentTime, .3), sig.n.length * sig.s * 1000 + 600);
      sig.n.forEach((m, k) => { const t = ac.currentTime + k * sig.s; note(m, t, sig.s * 2.2, sig.w, sig.w === 'sine' ? .3 : .12, out); pulseAt(t, 1); });
    },
    toggle() { on = !on; if (master) master.gain.setTargetAtTime(on ? .6 : 0, ac.currentTime, .05); return on; },
  };
})();
document.getElementById('mute').onclick = e => { e.stopPropagation(); e.currentTarget.textContent = Music.toggle() ? '🔊' : '🔇'; };

render(0);
