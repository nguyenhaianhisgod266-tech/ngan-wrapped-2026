/* =========================================================
   SỬA NỘI DUNG Ở ĐÂY 👇  (mọi thứ khác tự chạy)
   ========================================================= */
const DATA = {
  name: 'Ngân Millo',
  age: null,              // ví dụ: 20  → để null nếu không muốn lộ tuổi 😉
  avatar: '',             // ví dụ: 'ngan.jpg' (bỏ ảnh vào cùng thư mục) — để trống sẽ hiện 🎂
  from: 'Hải Anh',        // người gửi lời chúc
  minutes: 525600,        // số phút trong 1 năm 😆
  topMoments: [
    { emoji: '🌅', title: 'Những buổi sáng ngủ nướng', sub: 'Phát lại 365 lần' },
    { emoji: '🧋', title: 'Trà sữa full topping', sub: 'Feat. Chiếc ví mỏng dần' },
    { emoji: '📸', title: 'Selfie góc nghiêng thần thánh', sub: 'Remix 2026' },
    { emoji: '😂', title: 'Tiếng cười giòn tan', sub: 'Single · Viral toàn cõi mạng' },
    { emoji: '💖', title: 'Làm mọi người vui lây', sub: 'Album · Không bao giờ hết hot' },
  ],
  genres: [
    { name: 'Dễ thương', pct: 42, color: '#ffd23f' },
    { name: 'Hài hước', pct: 27, color: '#ff4fa3' },
    { name: 'Ăn uống', pct: 19, color: '#3ee6c1' },
    { name: 'Ngủ nướng', pct: 12, color: '#7aa2ff' },
  ],
  personality: { code: 'MILO', title: 'Nắng Mai Di Động', desc: 'Đi tới đâu là sáng bừng tới đó. Thích những điều nhỏ xinh, cười nhiều hơn nói, và luôn có sẵn một câu đùa cho mọi tình huống.' },
  wish: `Chúc Ngân tuổi mới
luôn xinh đẹp, rạng rỡ và thật nhiều sức khỏe,
học gì cũng giỏi, làm gì cũng suôn,
gặp toàn người tốt, ăn gì cũng ngon mà không lo tăng cân 😆

Mong năm nay của bạn
toàn những bài hát vui, không có bài nào buồn.

Happy Birthday! 🎂💖`,
};

/* ========================================================= */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const avatarHTML = () => DATA.avatar ? `<img src="${esc(DATA.avatar)}" alt="">` : '🎂';

const SLIDES = [
  { // 0 intro
    bg: '#1a1a2e', dur: 0,
    deco: `<div class="ring" style="width:340px;height:340px;border-color:#ff4fa3;top:-90px;right:-120px"></div>
           <div class="blob" style="width:220px;height:220px;background:#ffd23f;bottom:-60px;left:-70px"></div>
           <div class="sq" style="width:90px;height:90px;background:#3ee6c1;bottom:150px;right:30px;border-radius:18px"></div>`,
    html: () => `
      <div class="kicker r">WRAPPED · 2026</div>
      <div class="big r" style="margin-top:12px">${esc(DATA.name)} ơi,<br>năm 2026 của bạn<br>đã được gói lại 🎁</div>
      <div class="small r" style="margin-top:14px">Bật âm thanh lên để trọn vẹn nhé 🔊</div>
      <button class="cta r" id="start">Mở quà thôi</button>`,
  },
  { // 1 hook
    bg: '#ff4fa3', dur: 5000,
    deco: `<div class="blob" style="width:300px;height:300px;background:#ffd23f;top:-80px;left:-100px"></div>
           <div class="ring" style="width:260px;height:260px;border-color:#1a1a2e;bottom:-60px;right:-80px"></div>`,
    html: () => `
      <div class="big r">Năm nay có một người làm thế giới vui hơn rất nhiều.</div>
      <div class="gap"></div>
      <div class="mid r">Đoán xem là ai? 👀</div>`,
  },
  { // 2 minutes
    bg: '#3ee6c1', color: '#111', dur: 7000,
    deco: `<div class="sq" style="width:200px;height:200px;background:#1a1a2e;top:-50px;right:-60px;border-radius:30px"></div>
           <div class="blob" style="width:180px;height:180px;background:#ff4fa3;bottom:-40px;left:-40px"></div>`,
    html: () => `
      <div class="kicker r">Năm 2026, bạn đã tỏa sáng</div>
      <div class="huge count r" data-count="${DATA.minutes}">0</div>
      <div class="mid r">phút</div>
      <div class="small r" style="margin-top:14px">Tức là… không nghỉ phút nào luôn đó. Ấn tượng thật sự. ✨</div>`,
    onIn: el => countUp(el.querySelector('.count'), DATA.minutes, 2200),
  },
  { // 3 top moments
    bg: '#1a1a2e', dur: 9000,
    deco: `<div class="ring" style="width:300px;height:300px;border-color:#7aa2ff;bottom:-120px;right:-120px"></div>`,
    html: () => `
      <div class="kicker r">Top “bài hát” của ${esc(DATA.name)}</div>
      <div class="mid r">5 thứ bạn phát đi phát lại nhiều nhất năm nay</div>
      <ul class="list">
        ${DATA.topMoments.map((m, i) => `
          <li style="animation-delay:${0.9 + i * 0.35}s">
            <span class="n">${i + 1}</span>
            <span class="cover" style="background:${['#ff4fa3', '#ffd23f', '#3ee6c1', '#7aa2ff', '#ff8a3d'][i % 5]}">${m.emoji}</span>
            <span><div class="t">${esc(m.title)}</div><div class="s">${esc(m.sub)}</div></span>
          </li>`).join('')}
      </ul>`,
  },
  { // 4 genres
    bg: '#ff8a3d', color: '#111', dur: 7000,
    deco: `<div class="blob" style="width:260px;height:260px;background:#ffd23f;top:-90px;right:-90px"></div>`,
    html: () => `
      <div class="kicker r">Thể loại đỉnh nhất của bạn</div>
      <div class="big r">${esc(DATA.genres[0].name)}</div>
      <div class="genres r">
        ${DATA.genres.map(g => `
          <div class="genre">
            <div class="lbl"><span>${esc(g.name)}</span><span>${g.pct}%</span></div>
            <div class="track"><i style="background:${g.color}" data-w="${g.pct}"></i></div>
          </div>`).join('')}
      </div>`,
    onIn: el => setTimeout(() => el.querySelectorAll('.track i').forEach(i => i.style.width = (i.dataset.w * 2.2) + '%'), 900),
  },
  { // 5 top fan
    bg: '#7aa2ff', color: '#111', dur: 6000,
    deco: `<div class="ring" style="width:380px;height:380px;border-color:#ff4fa3;top:-140px;left:-140px"></div>`,
    html: () => `
      <div class="kicker r">Một sự thật thú vị</div>
      <div class="big r">Bạn nằm trong top</div>
      <div class="huge pop" style="margin:10px 0">0,001%</div>
      <div class="mid r">những người đáng yêu nhất hành tinh 🌍</div>`,
  },
  { // 6 personality
    bg: '#ffd23f', color: '#111', dur: 8000,
    deco: `<div class="sq" style="width:160px;height:160px;background:#ff4fa3;bottom:-40px;right:-40px;border-radius:24px"></div>`,
    html: () => `
      <div class="kicker r">Kiểu người của bạn năm nay là</div>
      <div class="ptype r">
        <div class="code">${esc(DATA.personality.code)}</div>
        <div class="mid">${esc(DATA.personality.title)}</div>
        <div class="small" style="margin-top:10px">${esc(DATA.personality.desc)}</div>
      </div>`,
  },
  { // 7 age / birthday reveal
    bg: '#1a1a2e', dur: 6500,
    deco: `<div class="blob" style="width:240px;height:240px;background:#ff4fa3;top:-60px;left:-60px"></div>
           <div class="blob" style="width:200px;height:200px;background:#3ee6c1;bottom:-50px;right:-50px;animation-delay:-3s"></div>`,
    html: () => `
      <div class="kicker r">Và hôm nay…</div>
      <div class="big r">${esc(DATA.name)} chính thức lên</div>
      <div class="huge pop" style="margin:12px 0">${DATA.age ? DATA.age : '🎂'}</div>
      <div class="mid r">${DATA.age ? 'tuổi! 🎉' : 'một tuổi mới! 🎉'}</div>`,
    onIn: () => setTimeout(() => burst(180), 900),
  },
  { // 8 wish
    bg: '#ff4fa3', dur: 14000,
    deco: `<div class="ring" style="width:300px;height:300px;border-color:#ffd23f;bottom:-130px;left:-110px"></div>`,
    html: () => `
      <div class="kicker r">Lời chúc dành cho bạn 💌</div>
      <div class="gap"></div>
      <div class="letter r">${esc(DATA.wish)}</div>
      <div class="small r" style="margin-top:16px;font-weight:800">— ${esc(DATA.from)}</div>`,
  },
  { // 9 summary card
    bg: '#121212', dur: 0,
    html: () => `
      <div class="card pop">
        <div class="head">
          <div class="avatar">${avatarHTML()}</div>
          <div><div class="kicker">Happy Birthday</div><div class="mid">${esc(DATA.name)}</div></div>
        </div>
        <div class="cols">
          <div><h4>Top khoảnh khắc</h4><ol>${DATA.topMoments.slice(0, 5).map((m, i) => `<li>${i + 1} ${esc(m.title)}</li>`).join('')}</ol></div>
          <div><h4>Thể loại</h4><ol>${DATA.genres.map((g, i) => `<li>${i + 1} ${esc(g.name)}</li>`).join('')}</ol></div>
          <div><h4>Phút tỏa sáng</h4><div class="stat">${DATA.minutes.toLocaleString('vi-VN')}</div></div>
          <div><h4>Kiểu người</h4><div class="stat">${esc(DATA.personality.code)}</div></div>
        </div>
        <div class="foot">WRAPPED · SINH NHẬT 2026 🎂</div>
      </div>
      <div class="row-btns r">
        <button class="cta" id="share">Chia sẻ</button>
        <button class="cta ghost" id="replay">Xem lại</button>
      </div>`,
    onIn: () => setTimeout(() => burst(250), 400),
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
  idx = Math.max(0, Math.min(SLIDES.length - 1, i));
  const s = SLIDES[idx];
  const el = document.createElement('section');
  el.className = 'slide';
  el.style.background = s.bg;
  el.style.color = s.color || '#fff';
  el.innerHTML = `<div class="deco">${s.deco || ''}</div>` + s.html();
  el.querySelectorAll('.r').forEach((r, k) => r.style.animationDelay = (k * 0.4) + 's');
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
  } else if (idx === SLIDES.length - 1) {
    bars[idx].classList.add('done');
  }
  // tap zones are disabled on intro & last slide so buttons can be clicked
  const blockTaps = idx === 0 || idx === SLIDES.length - 1;
  document.querySelectorAll('.tap').forEach(t => t.style.display = blockTaps ? 'none' : '');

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
    } catch (e) { /* user cancelled */ }
  };
}

// tap / hold controls
let holdT = null, held = false;
function bindTap(el, dir) {
  el.addEventListener('pointerdown', () => { held = false; holdT = setTimeout(() => { held = true; pause(); }, 220); });
  el.addEventListener('pointerup', () => { clearTimeout(holdT); if (held) resume(); else { app.classList.remove('paused'); render(idx + dir); } });
  el.addEventListener('pointerleave', () => { clearTimeout(holdT); if (held) { held = false; resume(); } });
}
bindTap(document.getElementById('tapLeft'), -1);
bindTap(document.getElementById('tapRight'), 1);
document.addEventListener('keydown', e => {
  if (idx === 0) return;
  if (e.key === 'ArrowRight' || e.key === ' ') render(idx + 1);
  if (e.key === 'ArrowLeft') render(idx - 1);
});

function countUp(el, to, ms) {
  const t0 = performance.now() + 500;
  const step = t => {
    const p = Math.max(0, Math.min(1, (t - t0) / ms));
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString('vi-VN');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- confetti ---------- */
const cv = document.getElementById('confetti'), cx = cv.getContext('2d');
let parts = [], running = false;
function size() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
addEventListener('resize', size); size();
function burst(n) {
  const cols = ['#ff4fa3', '#ffd23f', '#3ee6c1', '#7aa2ff', '#ff8a3d', '#fff'];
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

/* ---------- music: Happy Birthday (public domain) via Web Audio ---------- */
const Music = (() => {
  let ac, master, on = true, loopT;
  // [note, beats]  C4=60
  const mel = [[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],
               [67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],
               [67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],
               [77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3]];
  const bass = [48, 43, 43, 48, 48, 53, 48, 43, 48];
  const beat = .42;
  const f = m => 440 * Math.pow(2, (m - 69) / 12);
  function note(m, t, d, type, vol) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f(m);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + d * .95);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d);
  }
  function play() {
    let t = ac.currentTime + .1, total = 0;
    for (const [m, b] of mel) { note(m, t, b * beat, 'triangle', .22); note(m + 12, t, b * beat, 'sine', .05); t += b * beat; total += b; }
    const bars = total / 3;
    for (let i = 0; i < bars; i++) note(bass[i % bass.length], ac.currentTime + .1 + i * 3 * beat, 3 * beat, 'sine', .14);
    loopT = setTimeout(play, (total * beat + 1.2) * 1000);
  }
  return {
    start() {
      if (ac) return;
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = on ? .6 : 0; master.connect(ac.destination);
      play();
    },
    toggle() { on = !on; if (master) master.gain.setTargetAtTime(on ? .6 : 0, ac.currentTime, .05); return on; },
  };
})();
document.getElementById('mute').onclick = e => { e.stopPropagation(); e.currentTarget.textContent = Music.toggle() ? '🔊' : '🔇'; };

render(0);
