
const GAME_SECONDS = 60;
const SHARE_TAG = '#ONLYWONBINxDAILY';

const TIERS = [
  { pts: 1,   w: 18, keys: ['gummy-bear', 'jelly-beans', 'gumballs'] },
  { pts: 2,   w: 16, keys: ['candy-blue', 'candy-yellow', 'candy-green', 'candy-stripe', 'candy-long'] },
  { pts: 3,   w: 14, keys: ['lollipop', 'swirl-pop', 'lollipop-pink', 'swirl-purple', 'gummy-worms'] },
  { pts: 4,   w: 12, keys: ['cookie', 'cotton-candy', 'macaron', 'icecream'] },
  { pts: 5,   w: 9,  keys: ['cupcake', 'chocolate', 'popsicle', 'cinnamon-roll'] },
  { pts: 7,   w: 6,  keys: ['donut', 'donut-pink', 'cake'] },
  { pts: 10,  w: 3,  keys: ['gummy-bag'] },
  { pts: 15,  w: 1.5, keys: ['gumball-machine'], s: 1.25 },
  { pts: -5,  w: 10, keys: ['broccoli'], bad: true, ext: 'svg' },
  { pts: -10, w: 6,  keys: ['bomb'], bad: true, stun: true, ext: 'svg' }
];
const BIG = { 'lollipop-pink': 1.3, 'swirl-pop': 1.15, popsicle: 1.15, 'candy-long': 1.15, 'gummy-worms': 1.1, gumballs: 1.1 };
const ITEMS = TIERS.flatMap(t => t.keys.map(k => ({
  k, img: `img/${k}.${t.ext || 'png'}`, pts: t.pts, bad: t.bad, stun: t.stun,
  s: (t.s || 1) * (BIG[k] || 1), tier: t
})));

const POWERS = [
  { k: 'star',   img: 'img/star.svg',   w: 4, desc: 'Fever! ขนมตกถี่ คะแนน ×2 (6 วิ)' },
  { k: 'clock',  img: 'img/clock.svg',  w: 3, desc: 'เวลาเพิ่ม 5 วินาที' },
  { k: 'magnet', img: 'img/magnet.svg', w: 3, desc: 'ดูดขนมเข้าหาแมว (6 วิ)' }
].map(p => ({ ...p, power: true, pts: 0, s: .95 }));
const POWER_CHANCE = .05, BUFF_SECONDS = 6;

const PHOTOS = Array.from({ length: 16 }, (_, i) => [String(i + 1).padStart(2, '0'), .5, [4, 6, 15].includes(i + 1) ? .28 : .35]);
const PC_POINTS = 20, PC_CHANCE = .03;
const PCS = PHOTOS.map((p, i) => ({ k: 'pc' + i, pc: true, pts: PC_POINTS, s: 1.3, photo: p }));

function makePhotocard(photo, [, fx, fy]) {
  const w = 300, h = 420, b = 14, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  const rr = (x, y, ww, hh, rad) => { g.beginPath(); g.roundRect(x, y, ww, hh, rad); };
  rr(0, 0, w, h, 26); g.fillStyle = '#fff'; g.fill();
  g.save(); rr(b, b, w - b * 2, h - b * 2, 16); g.clip();
  const iw = w - b * 2, ih = h - b * 2, sc = Math.max(iw / photo.naturalWidth, ih / photo.naturalHeight);
  const dw = photo.naturalWidth * sc, dh = photo.naturalHeight * sc;
  g.drawImage(photo, b - (dw - iw) * fx, b - (dh - ih) * fy, dw, dh);
  const holo = g.createLinearGradient(0, 0, w, h);
  holo.addColorStop(0, 'rgba(255,143,179,.28)'); holo.addColorStop(.35, 'rgba(255,255,255,0)');
  holo.addColorStop(.5, 'rgba(143,211,255,.3)'); holo.addColorStop(.65, 'rgba(255,255,255,0)'); holo.addColorStop(1, 'rgba(255,216,77,.3)');
  g.fillStyle = holo; g.fillRect(0, 0, w, h);
  const fade = g.createLinearGradient(0, h * .7, 0, h);
  fade.addColorStop(0, 'rgba(255,111,156,0)'); fade.addColorStop(1, 'rgba(255,111,156,.55)');
  g.fillStyle = fade; g.fillRect(0, 0, w, h);
  g.restore();
  g.font = '400 40px Galindo, sans-serif'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  g.lineWidth = 8; g.strokeStyle = '#ff6f9c'; g.strokeText('WONBIN', b + 14, h - b - 16);
  g.fillStyle = '#fff'; g.fillText('WONBIN', b + 14, h - b - 16);
  g.save(); g.translate(w - 46, 50); g.rotate(.25); g.scale(1.5, 1.5); g.fillStyle = '#ff6f9c';
  g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-26, -6, -12, -26, 0, -12); g.bezierCurveTo(12, -26, 26, -6, 0, 10); g.fill();
  g.restore();
  rr(1, 1, w - 2, h - 2, 26); g.lineWidth = 2; g.strokeStyle = '#ffd3e2'; g.stroke();
  return c;
}

const RANKS = [
  [800, 'ตำนานแมวตะกละ 🌟'], [500, 'ราชาขนมหวาน 👑'], [300, 'เชฟขนมตัวจิ๋ว 🧑‍🍳'],
  [150, 'แมวนักชิมขนม 🧁'], [50, 'แมวสายหวาน 🍬'], [0, 'แมวน้อยหัดชิม 🍼']
];
const rankOf = s => RANKS.find(([min]) => s >= min)[1];

const $ = s => document.querySelector(s);
const stage = $('#stage'), cv = $('#cv'), cx = cv.getContext('2d');
const scoreEl = $('#score'), timeEl = $('#time');

const load = src => new Promise(res => {
  const i = new Image();
  i.onload = () => res(i);
  i.onerror = () => res(null);
  i.src = src;
});

const pics = {};
const catOpen = load('img/cat-open.png'), catBlink = load('img/cat-blink.png');
Promise.all([...ITEMS, ...POWERS].map(async it => { pics[it.k] = await load(it.img); }));
document.fonts.load('400 40px Galindo').catch(() => {}).then(() => PCS.forEach(async pc => {
  const photo = await load(`img/pc/${pc.photo[0]}.jpg`);
  if (photo) pics[pc.k] = makePhotocard(photo, pc.photo);
}));

$('#legend').innerHTML = TIERS.map(t =>
  `<li class="${t.bad ? 'bad' : 'good'}"><span class="pics">${t.keys.map(k => `<img src="img/${k}.${t.ext || 'png'}" alt="">`).join('')}</span><b>${t.pts > 0 ? '+' : ''}${t.pts}</b></li>`
).join('');
$('#powerLegend').innerHTML = `<li class="pc-row"><span class="pc-mini"><img src="img/pc/16.jpg" alt=""></span><span>โฟโต้การ์ดวอนบิน <b>+${PC_POINTS}</b> หายากสุด ๆ!</span></li>` +
  POWERS.map(p => `<li><img src="${p.img}" alt=""><span>${p.desc}</span></li>`).join('');

let muted = localStorage.getItem('sc-muted') === '1', actx;
const soundBtn = $('#sound');
const paintSound = () => {
  soundBtn.classList.toggle('off', muted);
  soundBtn.setAttribute('aria-label', muted ? 'เปิดเสียง' : 'ปิดเสียง');
};
paintSound();
soundBtn.onclick = () => { muted = !muted; localStorage.setItem('sc-muted', muted ? '1' : '0'); paintSound(); };
function beep(freq, dur = .09, type = 'sine', slide = 0) {
  if (muted) return;
  try {
    actx ||= new AudioContext();
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur);
  } catch { }
}

let W = 0, H = 0, DPR = 1, floorY = 0, unit = 1;
function resize() {
  const r = stage.getBoundingClientRect();
  DPR = Math.min(2, devicePixelRatio || 1);
  W = r.width; H = r.height;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  floorY = H * .955;
  unit = Math.min(W, H * .62) / 380;
  cat.w = Math.max(90, Math.min(150, 122 * unit));
  cat.h = cat.w * 480 / 301;
  cat.x = Math.min(Math.max(cat.x || W / 2, cat.w / 2), W - cat.w / 2);
  if (state !== 'play') draw();
}

let state = 'idle', score = 0, timeLeft = GAME_SECONDS, spawnT = 0, last = 0, elapsed = 0;
let items = [], pops = [], sparks = [], banner = null;
let combo = 0, maxCombo = 0, fever = 0, magnet = 0, caught = {}, powersGot = 0, badHits = 0, pcGot = 0, reveal = null;
const mult = () => (combo >= 12 ? 3 : combo >= 5 ? 2 : 1) * (fever > 0 ? 2 : 1);
const cat = { x: 0, w: 100, h: 160, target: null, dir: 0, blinkT: 2, blinking: 0, stun: 0, bounce: 0, face: 1 };
const keys = new Set();
let player = localStorage.getItem('sc-name') || '';
$('#name').value = player;

function pick() {
  const total = TIERS.reduce((a, t) => a + t.w, 0);
  let r = Math.random() * total, tier = TIERS[0];
  for (const t of TIERS) { if ((r -= t.w) < 0) { tier = t; break; } }
  const k = tier.keys[Math.floor(Math.random() * tier.keys.length)];
  return ITEMS.find(it => it.k === k);
}

function pickPower() {
  const total = POWERS.reduce((a, p) => a + p.w, 0);
  let r = Math.random() * total;
  for (const p of POWERS) { if ((r -= p.w) < 0) return p; }
  return POWERS[0];
}

function spawn() {
  const pcReady = elapsed > 6 && !items.some(o => o.it.pc) && Math.random() < PC_CHANCE;
  const pcItem = pcReady ? PCS[Math.floor(Math.random() * PCS.length)] : null;
  const it = pcItem && pics[pcItem.k] ? pcItem : elapsed > 4 && Math.random() < POWER_CHANCE ? pickPower() : pick(), img = pics[it.k];
  const size = 78 * unit * it.s;
  const ar = img ? (img.naturalWidth || img.width) / (img.naturalHeight || img.height) : 1;
  const w = ar >= 1 ? size : size * ar, h = ar >= 1 ? size / ar : size;
  const p = elapsed / GAME_SECONDS;
  items.push({
    it, w, h,
    x: w / 2 + Math.random() * (W - w),
    y: -h,
    vy: (170 + 210 * p) * (.85 + Math.random() * .35) * (H / 700) * (it.pc ? .75 : 1),
    rot: (Math.random() - .5) * .6,
    vr: (Math.random() - .5) * 1.6,
    sway: Math.random() * 6.28
  });
}

function start() {
  state = 'play'; score = 0; timeLeft = GAME_SECONDS; elapsed = 0; spawnT = 0;
  items = []; pops = []; sparks = []; banner = null;
  combo = 0; maxCombo = 0; fever = 0; magnet = 0; caught = {}; powersGot = 0; badHits = 0; pcGot = 0; reveal = null;
  paintBuffs();
  cat.x = W / 2; cat.target = null; cat.stun = 0;
  scoreEl.textContent = '0'; timeEl.textContent = GAME_SECONDS;
  $('.pill.time').classList.remove('low');
  $('#startCard').hidden = true; $('#endCard').hidden = true;
  countdown();
}

let countTimer = 0;
function countdown() {
  state = 'ready';
  const box = $('#count'), b = box.firstElementChild;
  const steps = ['3', '2', '1', 'ไปเลย!'];
  let i = 0;
  clearTimeout(countTimer);
  box.hidden = false;
  const show = () => {
    if (i === steps.length) { box.hidden = true; state = 'play'; last = performance.now(); requestAnimationFrame(loop); return; }
    b.textContent = steps[i];
    b.className = i === 3 ? 'go' : '';
    b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
    beep(i === 3 ? 880 : 520, i === 3 ? .2 : .1, 'triangle');
    i++;
    countTimer = setTimeout(show, i === 4 ? 550 : 650);
  };
  show();
  let prev = performance.now();
  const idle = now => {
    if (state !== 'ready') return;
    const dt = Math.min(.05, (now - prev) / 1000); prev = now;
    cat.blinkT -= dt;
    if (cat.blinkT <= 0) { cat.blinking = .14; cat.blinkT = 2 + Math.random() * 2.5; }
    cat.blinking = Math.max(0, cat.blinking - dt);
    if (cat.target != null) cat.x += (cat.target - cat.x) * Math.min(1, dt * 14);
    cat.x = Math.min(Math.max(cat.x, cat.w * .42), W - cat.w * .42);
    draw();
    requestAnimationFrame(idle);
  };
  requestAnimationFrame(idle);
}

function loop(now) {
  if (state !== 'play') return;
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw();
  if (state === 'play') requestAnimationFrame(loop);
}

function update(dt) {
  elapsed += dt;
  timeLeft = Math.max(0, GAME_SECONDS - elapsed);
  const shown = Math.ceil(timeLeft);
  if (+timeEl.textContent !== shown) {
    timeEl.textContent = shown;
    $('.pill.time').classList.toggle('low', shown <= 10);
    if (shown <= 5 && shown > 0) beep(880, .06, 'square');
  }
  if (timeLeft <= 0) return end();

  spawnT -= dt;
  if (spawnT <= 0) {
    spawn();
    spawnT = (.75 - .37 * Math.min(1, elapsed / GAME_SECONDS)) * Math.max(.5, Math.min(1, 520 / W)) * (fever > 0 ? .45 : 1);
  }

  cat.stun = Math.max(0, cat.stun - dt);
  const before = cat.x;
  if (!cat.stun) {
    const k = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
    if (k) { cat.target = null; cat.x += k * W * 1.1 * dt; }
    else if (cat.target != null) cat.x += (cat.target - cat.x) * Math.min(1, dt * 14);
  }
  cat.x = Math.min(Math.max(cat.x, cat.w * .42), W - cat.w * .42);
  if (Math.abs(cat.x - before) > .3) cat.face = cat.x > before ? -1 : 1;

  cat.blinkT -= dt;
  if (cat.blinkT <= 0) { cat.blinking = .14; cat.blinkT = 2 + Math.random() * 2.5; }
  cat.blinking = Math.max(0, cat.blinking - dt);
  cat.bounce = Math.max(0, cat.bounce - dt * 4);

  if (fever > 0 && (fever -= dt) <= 0) { fever = 0; stage.classList.remove('fever'); }
  if (magnet > 0 && (magnet -= dt) <= 0) magnet = 0;
  paintBuffs();
  if (banner && (banner.t -= dt) <= 0) banner = null;
  if (reveal && (reveal.t -= dt) <= 0) reveal = null;

  const catTop = floorY - cat.h;
  for (let i = items.length - 1; i >= 0; i--) {
    const o = items[i];
    o.y += o.vy * dt;
    o.rot += o.vr * dt;
    o.sway += dt * 2;
    if (magnet > 0 && !o.it.bad && o.y > H * .2) o.x += (cat.x - o.x) * Math.min(1, dt * 4);
    const ox = o.x + Math.sin(o.sway) * 6 * unit;
    const bottom = o.y + o.h / 2;
    if (bottom > catTop + cat.h * .18 && o.y < catTop + cat.h * .62 &&
        Math.abs(ox - cat.x) < cat.w * .4 + o.w * .3) {
      items.splice(i, 1);
      catch_(o, ox);
    } else if (o.y - o.h / 2 > H) {
      items.splice(i, 1);
    }
  }

  for (const p of pops) { p.y -= 60 * dt; p.t -= dt; }
  pops = pops.filter(p => p.t > 0);
  for (const s of sparks) { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 400 * dt; s.t -= dt; }
  sparks = sparks.filter(s => s.t > 0);
}

function catch_(o, x) {
  const it = o.it, y = floorY - cat.h * .9;
  if (it.power) return powerUp(it, x, y);
  if (it.pc) return gotPhotocard(it, x, y);
  if (it.bad) {
    score = Math.max(0, score + it.pts);
    badHits++;
    if (combo >= 5) showBanner('คอมโบหลุด 💔', '#9a8a9a');
    combo = 0;
    pops.push({ x, y, t: .9, text: String(it.pts), bad: true });
    beep(it.stun ? 140 : 220, .25, 'sawtooth', .5);
    cat.blinking = it.stun ? .9 : .35;
    if (it.stun) { cat.stun = .9; if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(120); }
  } else {
    combo++;
    maxCombo = Math.max(maxCombo, combo);
    if (combo === 5) showBanner('Combo ×2!', '#ff6f9c');
    if (combo === 12) showBanner('Combo ×3!!', '#ff4f86');
    const m = mult(), got = it.pts * m;
    score += got;
    caught[it.tier.pts] = (caught[it.tier.pts] || 0) + 1;
    pops.push({ x, y, t: .9, text: '+' + got + (m > 1 ? ` (×${m})` : '') });
    beep(520 + it.pts * 60 + Math.min(combo, 20) * 12, .1, 'triangle', 1.6);
    cat.bounce = 1;
    burst(x, 8);
  }
  scoreEl.textContent = score;
  const pill = scoreEl.closest('.pill');
  pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
}

function powerUp(it, x, y) {
  powersGot++;
  if (it.k === 'star') { fever = BUFF_SECONDS; stage.classList.add('fever'); showBanner('Fever Time! ⭐', '#ffb800'); }
  if (it.k === 'clock') { elapsed = Math.max(0, elapsed - 5); showBanner('+5 วินาที ⏰', '#3aa883'); }
  if (it.k === 'magnet') { magnet = BUFF_SECONDS; showBanner('แม่เหล็กดูดขนม! 🧲', '#ff6f9c'); }
  [660, 880, 1100].forEach((f, i) => setTimeout(() => beep(f, .12, 'triangle', 1.3), i * 90));
  cat.bounce = 1;
  burst(x, 14);
  paintBuffs();
}

function gotPhotocard(it, x, y) {
  pcGot++;
  combo++;
  maxCombo = Math.max(maxCombo, combo);
  const m = mult(), got = it.pts * m;
  score += got;
  pops.push({ x, y, t: 1.1, text: '+' + got + (m > 1 ? ` (×${m})` : '') });
  showBanner('ได้การ์ดวอนบิน! 💖', '#ff4f86');
  reveal = { img: pics[it.k], t: 1.6 };
  [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => beep(f, .16, 'triangle', 1.2), i * 110));
  cat.bounce = 1;
  burst(x, 20);
  scoreEl.textContent = score;
  const pill = scoreEl.closest('.pill');
  pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
}

function burst(x, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI - Math.PI;
    sparks.push({ x, y: floorY - cat.h * .8, vx: Math.cos(a) * 170, vy: Math.sin(a) * 220, t: .7, ch: i % 2 ? '♥' : '✦', rot: Math.random() * 6,
      c: ['#ff6f9c', '#ffc93c', '#ff8fb3', '#5fc9a3'][i % 4] });
  }
}

function showBanner(text, color) { banner = { text, color, t: 1.3 }; }

const buffsEl = $('#buffs');
let buffsKey = '';
function paintBuffs() {
  const m = combo >= 12 ? 3 : combo >= 5 ? 2 : 1;
  const key = [m, fever > 0, magnet > 0].join();
  if (key !== buffsKey) {
    buffsKey = key;
    buffsEl.innerHTML =
      (m > 1 ? `<span class="buff combo">🔥 Combo ×${m}</span>` : '') +
      (fever > 0 ? '<span class="buff fev"><img src="img/star.svg" alt="">×2<i></i></span>' : '') +
      (magnet > 0 ? '<span class="buff mag"><img src="img/magnet.svg" alt=""><i></i></span>' : '');
  }
  const f = buffsEl.querySelector('.fev i'), g = buffsEl.querySelector('.mag i');
  if (f) f.style.width = (fever / BUFF_SECONDS * 100) + '%';
  if (g) g.style.width = (magnet / BUFF_SECONDS * 100) + '%';
}

function draw() {
  cx.clearRect(0, 0, W, H);
  for (const o of items) {
    const img = pics[o.it.k];
    if (!img) continue;
    cx.save();
    cx.translate(o.x + Math.sin(o.sway) * 6 * unit, o.y);
    cx.rotate(o.rot);
    if (o.it.pc) {
      const t = performance.now() / 200;
      cx.rotate(Math.sin(t) * .12);
      cx.shadowColor = `hsl(${(t * 40) % 360},100%,75%)`;
      cx.shadowBlur = 22 * unit;
    } else {
      cx.shadowColor = o.it.bad ? 'rgba(255,60,90,.9)' : 'rgba(255,255,255,.95)';
      cx.shadowBlur = 10 * unit;
    }
    cx.drawImage(img, -o.w / 2, -o.h / 2, o.w, o.h);
    cx.restore();
  }
  const img = cat.blinking > 0 ? catBlinkImg : catOpenImg;
  if (img) {
    const shake = cat.stun ? Math.sin(performance.now() / 30) * 4 : 0;
    const hop = Math.sin(cat.bounce * Math.PI) * 10 * unit;
    cx.save();
    cx.translate(cat.x + shake, floorY - hop);
    cx.fillStyle = 'rgba(154,90,74,.18)';
    cx.beginPath(); cx.ellipse(0, hop + 3, cat.w * .56, cat.w * .15, 0, 0, 7); cx.fill();
    cx.fillStyle = '#9fe3c9';
    cx.beginPath(); cx.ellipse(0, hop - 1, cat.w * .54, cat.w * .14, 0, 0, 7); cx.fill();
    cx.strokeStyle = '#fff'; cx.lineWidth = 2.5 * unit; cx.setLineDash([5 * unit, 4 * unit]);
    cx.beginPath(); cx.ellipse(0, hop - 1, cat.w * .45, cat.w * .1, 0, 0, 7); cx.stroke();
    cx.setLineDash([]);
    if (magnet > 0) {
      cx.strokeStyle = `rgba(255,111,156,${.35 + .25 * Math.sin(performance.now() / 120)})`;
      cx.lineWidth = 4 * unit;
      cx.beginPath(); cx.arc(0, -cat.h * .55, cat.w * .75, 0, 7); cx.stroke();
    }
    cx.scale(cat.face, 1);
    cx.drawImage(img, -cat.w / 2, -cat.h, cat.w, cat.h);
    cx.restore();
    if (cat.stun) {
      cx.font = `${22 * unit}px Galindo, sans-serif`;
      cx.textAlign = 'center';
      cx.fillText('💫', cat.x, floorY - cat.h - 4);
    }
  }
  if (combo >= 3 && state === 'play') {
    cx.textAlign = 'center';
    cx.font = `${Math.round(17 * unit)}px Galindo, sans-serif`;
    cx.lineJoin = 'round'; cx.lineWidth = 5 * unit; cx.strokeStyle = '#fff';
    const t = combo + ' Combo', ty = floorY - cat.h - 8 * unit;
    cx.strokeText(t, cat.x, ty);
    cx.fillStyle = combo >= 12 ? '#ff4f86' : combo >= 5 ? '#ff6f9c' : '#c08a9a';
    cx.fillText(t, cat.x, ty);
  }
  for (const s of sparks) {
    cx.globalAlpha = Math.min(1, s.t * 2);
    cx.fillStyle = s.c;
    cx.save(); cx.translate(s.x, s.y); cx.rotate(s.rot + (0.7 - s.t) * 4);
    cx.font = `${Math.round(16 * unit)}px sans-serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillText(s.ch || '♥', 0, 0); cx.restore();
  }
  cx.globalAlpha = 1;
  cx.textAlign = 'center';
  cx.font = `${Math.round(26 * unit)}px Galindo, sans-serif`;
  cx.lineJoin = 'round';
  for (const p of pops) {
    cx.globalAlpha = Math.min(1, p.t * 2);
    cx.lineWidth = 6 * unit;
    cx.strokeStyle = '#fff';
    cx.strokeText(p.text, p.x, p.y);
    cx.fillStyle = p.bad ? '#e0244f' : '#ff4f86';
    cx.fillText(p.text, p.x, p.y);
  }
  cx.globalAlpha = 1;
  if (reveal && reveal.img) {
    const k = 1.6 - reveal.t, sc = k < .25 ? .3 + k / .25 * .8 : k < .4 ? 1.1 - (k - .25) / .15 * .1 : 1;
    const ph = Math.min(H * .42, 300), pw = ph * 300 / 420;
    cx.save();
    cx.globalAlpha = Math.min(1, reveal.t * 2.5);
    cx.translate(W / 2, H * .52); cx.rotate(Math.sin(k * 6) * .06); cx.scale(sc, sc);
    cx.shadowColor = 'rgba(255,111,156,.8)'; cx.shadowBlur = 40;
    cx.drawImage(reveal.img, -pw / 2, -ph / 2, pw, ph);
    cx.restore();
  }
  if (banner) {
    const k = 1.3 - banner.t, sc = k < .15 ? .5 + k / .15 * .6 : k < .3 ? 1.1 - (k - .15) / .15 * .1 : 1;
    cx.save();
    cx.globalAlpha = Math.min(1, banner.t * 3);
    cx.translate(W / 2, reveal ? H * .5 - Math.min(H * .42, 300) / 2 - 34 : H * .4); cx.scale(sc, sc);
    cx.font = `${Math.round(Math.min(44, W / 9))}px Galindo, Mitr, sans-serif`;
    cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round';
    cx.lineWidth = 10; cx.strokeStyle = '#fff'; cx.strokeText(banner.text, 0, 0);
    cx.fillStyle = banner.color; cx.fillText(banner.text, 0, 0);
    cx.restore();
  }
}
let catOpenImg = null, catBlinkImg = null;
catOpen.then(i => { catOpenImg = i; if (state !== 'play') draw(); });
catBlink.then(i => { catBlinkImg = i; });

function end() {
  state = 'over';
  items = []; pops = []; sparks = []; banner = null; reveal = null;
  fever = 0; magnet = 0; stage.classList.remove('fever'); combo = 0; paintBuffs();
  cat.blinking = 0; cat.stun = 0;
  draw();
  beep(660, .15, 'triangle', 1.5); setTimeout(() => beep(990, .25, 'triangle', 1.3), 150);

  const best = Math.max(score, +localStorage.getItem('sc-best') || 0);
  localStorage.setItem('sc-best', best);
  $('#endName').textContent = player;
  $('#endScore').textContent = score;
  const rank = rankOf(score);
  $('#rankTitle').textContent = rank;
  const good = TIERS.filter(t => !t.bad && caught[t.pts]);
  $('#summary').innerHTML =
    (good.length ? `<ul class="got">${good.map(t => `<li><img src="img/${t.keys[0]}.png" alt=""><b>×${caught[t.pts]}</b></li>`).join('')}</ul>` : '<p class="none">รอบนี้ยังไม่ได้ขนมเลย ลองใหม่นะ!</p>') +
    `<div class="stats"><span>🔥 คอมโบสูงสุด <b>${maxCombo}</b></span>${pcGot ? `<span>🃏 การ์ดวอนบิน <b>${pcGot}</b></span>` : ''}<span>⭐ ไอเทม <b>${powersGot}</b></span><span>💥 โดนของเสีย <b>${badHits}</b></span></div>`;
  $('#best').textContent = score >= best && score > 0 ? '🎉 สถิติใหม่ของคุณ!' : `สถิติสูงสุดของคุณ: ${best} คะแนน`;
  const link = location.origin + location.pathname;
  shareText = [
    '🍭 Sweet Catch 🐈‍⬛',
    `รับขนมให้แมวน้อยได้ ${score} คะแนน!`,
    '',
    `🏅 ฉายา : ${rank}`,
    `🔥 คอมโบสูงสุด : ${maxCombo}`,
    ...(pcGot ? [`🃏 ได้การ์ดวอนบิน : ${pcGot} ใบ`] : []),
    '',
    'มาแข่งกันได้ที่นี่ 👇',
    link,
    '',
    SHARE_TAG
  ].join('\n');
  $('#share').href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText);
  $('#cardMsg').textContent = '';
  $('#endCard').hidden = false;
  $('#again').focus({ preventScroll: true });
}

let shareText = '';
const isPhone = matchMedia('(pointer: coarse)').matches;
$('#saveCard').innerHTML = isPhone ? '📸 แชร์การ์ด' : '📸 บันทึกการ์ด';

async function makeCard() {
  await Promise.all(['400 60px Galindo', '500 40px Mitr', '400 40px Mitr'].map(f => document.fonts.load(f).catch(() => {})));
  const S = 1080, HH = 1350, CX = S / 2, c = document.createElement('canvas');
  c.width = S; c.height = HH;
  const g = c.getContext('2d');
  const rr = (x, y, w, h, rad) => { g.beginPath(); g.roundRect(x, y, w, h, rad); };
  const dot = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
  const outline = (text, x, y, fill, stroke, lw) => {
    g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = stroke; g.strokeText(text, x, y);
    g.fillStyle = fill; g.fillText(text, x, y);
  };
  const pic = (k, x, y, size, rot = 0, alpha = 1) => {
    const im = pics[k]; if (!im) return;
    const sc = size / Math.max(im.naturalWidth, im.naturalHeight);
    g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(rot);
    g.drawImage(im, -im.naturalWidth * sc / 2, -im.naturalHeight * sc / 2, im.naturalWidth * sc, im.naturalHeight * sc);
    g.restore();
  };
  const heart = (x, y, size, color, rot = 0) => {
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(size / 30, size / 30); g.fillStyle = color;
    g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-26, -6, -12, -26, 0, -12); g.bezierCurveTo(12, -26, 26, -6, 0, 10); g.fill();
    g.restore();
  };
  const star = (x, y, r, color) => {
    g.fillStyle = color; g.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rad = i % 2 ? r * .38 : r; g.lineTo(x + Math.sin(a) * rad, y - Math.cos(a) * rad); }
    g.fill();
  };

  const bg = g.createLinearGradient(0, 0, 0, HH);
  bg.addColorStop(0, '#ffc7dc'); bg.addColorStop(.55, '#ffe0ec'); bg.addColorStop(1, '#ffd0e2');
  g.fillStyle = bg; g.fillRect(0, 0, S, HH);
  g.fillStyle = 'rgba(255,255,255,.55)';
  for (let y = 20, row = 0; y < HH; y += 54, row++)
    for (let x = row % 2 ? 27 : 0; x < S + 30; x += 54) dot(x, y, 7);

  for (let x = 0, i = 0; x < S; x += 72, i++) {
    g.fillStyle = i % 2 ? '#ffd6e4' : '#ff86ad';
    g.fillRect(x, 0, 72, 70); dot(x + 36, 70, 36);
  }
  g.fillStyle = '#a8644f'; g.fillRect(0, 0, S, 12);

  [['lollipop-pink', 70, 300, 120, -.35], ['donut-pink', 1005, 330, 110, .3], ['candy-stripe', 60, 760, 100, .5],
   ['cupcake', 1012, 800, 112, -.2], ['swirl-purple', 82, 1180, 96, .2], ['macaron', 1000, 1190, 104, -.25],
   ['candy-yellow', 960, 560, 84, .4], ['gumballs', 110, 560, 80, -.2]].forEach(([k, x, y, sz, r]) => pic(k, x, y, sz, r, .95));
  heart(150, 170, 40, '#ff6f9c', -.3); heart(950, 175, 30, '#fff', .3); star(70, 1000, 20, '#ffd84d'); star(1020, 1010, 16, '#fff');

  const px = 150, py = 150, pw = S - 300, ph = 1060, pr = 60;
  g.fillStyle = '#fff';
  for (let x = px + pr; x <= px + pw - pr; x += 38) { dot(x, py, 18); dot(x, py + ph, 18); }
  for (let y = py + pr; y <= py + ph - pr; y += 38) { dot(px, y, 18); dot(px + pw, y, 18); }
  g.save(); g.shadowColor = 'rgba(214,90,140,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 12;
  rr(px, py, pw, ph, pr); g.fillStyle = '#fffaf2'; g.fill(); g.restore();
  g.lineWidth = 6; g.strokeStyle = '#ffc2d6'; rr(px + 16, py + 16, pw - 32, ph - 32, pr - 14);
  g.setLineDash([16, 12]); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#ffeef4';
  for (let y = py + 60, row = 0; y < py + ph - 40; y += 46, row++)
    for (let x = px + (row % 2 ? 60 : 37); x < px + pw - 30; x += 46) dot(x, y, 4);

  const ry = 130, rw = 660;
  g.fillStyle = '#e5528a';
  [[-1], [1]].forEach(([d]) => {
    const x0 = CX + d * (rw / 2 - 30), x1 = CX + d * (rw / 2 + 70);
    g.beginPath(); g.moveTo(x0, ry + 30); g.lineTo(x1, ry + 30); g.lineTo(x1 - d * 34, ry + 72); g.lineTo(x1, ry + 114); g.lineTo(x0, ry + 114); g.fill();
  });
  g.fillStyle = '#b83f6d';
  g.beginPath(); g.moveTo(CX - rw / 2, ry + 100); g.lineTo(CX - rw / 2 + 32, ry + 114); g.lineTo(CX - rw / 2 + 32, ry + 100); g.fill();
  g.beginPath(); g.moveTo(CX + rw / 2, ry + 100); g.lineTo(CX + rw / 2 - 32, ry + 114); g.lineTo(CX + rw / 2 - 32, ry + 100); g.fill();
  rr(CX - rw / 2, ry, rw, 100, 22); g.fillStyle = '#ff6f9c'; g.fill();
  g.fillStyle = 'rgba(255,255,255,.28)'; rr(CX - rw / 2 + 14, ry + 10, rw - 28, 30, 14); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '400 66px Galindo, sans-serif';
  g.save(); g.shadowColor = '#b83f6d'; g.shadowOffsetY = 5; g.fillStyle = '#fff'; g.fillText('Sweet Catch', CX, ry + 54); g.restore();
  heart(CX - rw / 2 + 36, ry + 52, 26, '#fff', -.2); heart(CX + rw / 2 - 36, ry + 52, 26, '#fff', .2);

  const catH = 320, catW = catH * 301 / 480, catY = 270;
  g.fillStyle = 'rgba(168,100,79,.15)'; g.beginPath(); g.ellipse(CX - 40, catY + catH + 8, 150, 34, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#9fe3c9'; g.beginPath(); g.ellipse(CX - 40, catY + catH, 150, 34, 0, 0, Math.PI * 2); g.fill();
  g.setLineDash([14, 10]); g.lineWidth = 5; g.strokeStyle = '#fff';
  g.beginPath(); g.ellipse(CX - 40, catY + catH, 124, 24, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
  if (catOpenImg) g.drawImage(catOpenImg, CX - 40 - catW / 2, catY + 8, catW, catH);
  heart(CX - 190, catY + 70, 34, '#ff8fb3', -.4); heart(CX - 215, catY + 130, 20, '#ffc2d6', .3);
  star(CX - 175, catY + 230, 16, '#ffd84d');
  const bx = CX + 110, by = catY + 40, bw = 230, bh = 96;
  g.fillStyle = '#fff'; g.strokeStyle = '#ffadc8'; g.lineWidth = 5;
  rr(bx, by, bw, bh, 40); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(bx + 30, by + bh - 8); g.lineTo(bx - 22, by + bh + 34); g.lineTo(bx + 70, by + bh - 4); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(bx + 30, by + bh - 2); g.lineTo(bx - 22, by + bh + 34); g.lineTo(bx + 70, by + bh + 2); g.stroke();
  g.fillStyle = '#fff'; g.fillRect(bx + 28, by + bh - 9, 44, 10);
  const say = score >= 300 ? 'อิ่มแปล้เลย~' : score >= 100 ? 'อร่อยจัง~' : 'ขอเพิ่มอีกน้า~';
  g.font = '500 36px Mitr, sans-serif'; g.fillStyle = '#e5528a'; g.fillText(say, bx + bw / 2, by + bh / 2 - 2);
  star(bx + bw - 8, by + 6, 18, '#ffd84d');
  const comboText = `🔥 คอมโบ ${maxCombo}`;
  g.font = '500 32px Mitr, sans-serif';
  const cw = g.measureText(comboText).width + 44, cxp = bx + 40, cyp = by + bh + 70;
  g.save(); g.shadowColor = '#3a9c78'; g.shadowOffsetY = 5;
  rr(cxp, cyp, cw, 60, 30); g.fillStyle = '#7fd8b6'; g.fill(); g.restore();
  g.lineWidth = 4; g.strokeStyle = '#fff'; rr(cxp, cyp, cw, 60, 30); g.stroke();
  g.fillStyle = '#fff'; g.fillText(comboText, cxp + cw / 2, cyp + 31);
  if (pcGot) {
    const pcText = `🃏 การ์ดวอนบิน ×${pcGot}`;
    const pw2 = g.measureText(pcText).width + 44, py2 = cyp + 76;
    g.save(); g.shadowColor = '#c94a76'; g.shadowOffsetY = 5;
    rr(cxp, py2, pw2, 60, 30); g.fillStyle = '#ff8fb3'; g.fill(); g.restore();
    g.lineWidth = 4; g.strokeStyle = '#fff'; rr(cxp, py2, pw2, 60, 30); g.stroke();
    g.fillStyle = '#fff'; g.fillText(pcText, cxp + pw2 / 2, py2 + 31);
  }

  const name = `${player} ได้`;
  g.font = '500 42px Mitr, sans-serif';
  const nw = Math.min(600, g.measureText(name).width + 70);
  rr(CX - nw / 2, 650, nw, 64, 32); g.fillStyle = '#ffe3ec'; g.fill();
  g.fillStyle = '#a8644f'; g.fillText(name, CX, 682, 560);

  const sy = 840, R = 122;
  g.fillStyle = '#ffb3cc';
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; dot(CX + Math.cos(a) * R, sy + Math.sin(a) * R, 22); }
  g.fillStyle = '#ff6f9c'; dot(CX, sy, R);
  g.fillStyle = '#ff86ad'; dot(CX, sy, R - 16);
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(CX - 50, sy - 70, 44, 20, -.5, 0, Math.PI * 2); g.fill();
  const scoreText = String(score);
  g.font = `400 ${scoreText.length > 3 ? 104 : 132}px Galindo, sans-serif`;
  g.save(); g.shadowColor = '#b83f6d'; g.shadowOffsetY = 6; outline(scoreText, CX, sy - 6, '#fff', '#e5528a', 10); g.restore();
  g.font = '500 30px Mitr, sans-serif'; g.fillStyle = '#fff'; g.fillText('คะแนน', CX, sy + 72);
  star(CX - R - 50, sy - 70, 22, '#ffd84d'); star(CX + R + 48, sy + 60, 18, '#ffd84d'); heart(CX + R + 40, sy - 80, 30, '#ff8fb3', .3);

  const rank = rankOf(score);
  g.font = '500 42px Mitr, sans-serif';
  const rkw = g.measureText(rank).width + 90;
  g.save(); g.shadowColor = '#e0b040'; g.shadowOffsetY = 6;
  rr(CX - rkw / 2, 990, rkw, 76, 38); g.fillStyle = '#ffe58a'; g.fill(); g.restore();
  g.lineWidth = 5; g.strokeStyle = '#fff'; rr(CX - rkw / 2, 990, rkw, 76, 38); g.stroke();
  g.fillStyle = '#8a4a1a'; g.fillText(rank, CX, 1028);

  const good = TIERS.filter(t => !t.bad && caught[t.pts]).slice(-6);
  const step = 118, x0 = CX - (good.length - 1) * step / 2, cy = 1122;
  good.forEach((t, i) => {
    const x = x0 + i * step;
    g.fillStyle = '#fff'; dot(x, cy, 44);
    g.lineWidth = 4; g.strokeStyle = '#ffd3e2'; g.beginPath(); g.arc(x, cy, 44, 0, Math.PI * 2); g.stroke();
    pic(t.keys[0], x, cy, 60);
    const label = '×' + caught[t.pts];
    g.font = '400 24px Galindo, sans-serif';
    const lw = g.measureText(label).width + 18;
    rr(x + 14, cy + 18, lw, 34, 17); g.fillStyle = '#5fc9a3'; g.fill();
    g.fillStyle = '#fff'; g.fillText(label, x + 14 + lw / 2, cy + 36);
  });
  if (!good.length) { g.font = '500 32px Mitr, sans-serif'; g.fillStyle = '#c08a9a'; g.fillText('รอบหน้าเอาใหม่นะ~', CX, cy); }

  g.font = '400 50px Galindo, sans-serif';
  const tw = g.measureText(SHARE_TAG).width + 80;
  g.save(); g.shadowColor = '#b83f6d'; g.shadowOffsetY = 6;
  rr(CX - tw / 2, 1246, tw, 74, 37); g.fillStyle = '#ff6f9c'; g.fill(); g.restore();
  g.fillStyle = '#fff'; g.fillText(SHARE_TAG, CX, 1285);
  return new Promise(res => c.toBlob(res, 'image/png'));
}

$('#saveCard').onclick = async () => {
  const btn = $('#saveCard'), msg = $('#cardMsg');
  btn.disabled = true;
  try {
    const blob = await makeCard();
    const file = new File([blob], `sweet-catch-${score}.png`, { type: 'image/png' });
    if (isPhone && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], text: shareText }); msg.textContent = ''; return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = file.name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    msg.textContent = 'บันทึกรูปแล้ว ✓ แนบรูปตอนกดแชร์ลง X ได้เลย';
  } catch {
    msg.textContent = 'สร้างรูปไม่สำเร็จ ลองอีกครั้งนะ';
  } finally { btn.disabled = false; }
};

$('#startForm').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#name').value.replace(/\s+/g, ' ').trim().slice(0, 20);
  if (!n) { $('#name').focus(); return; }
  player = n;
  localStorage.setItem('sc-name', n);
  actx?.resume?.();
  start();
});
$('#again').onclick = start;

const keyName = k => ({ ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' }[k]);
addEventListener('keydown', e => {
  const k = keyName(e.key);
  if (k && (state === 'play' || state === 'ready')) { keys.add(k); e.preventDefault(); }
});
addEventListener('keyup', e => { const k = keyName(e.key); if (k) keys.delete(k); });
addEventListener('blur', () => keys.clear());

const toX = e => e.clientX - stage.getBoundingClientRect().left;
stage.addEventListener('pointerdown', e => {
  if (state !== 'play' && state !== 'ready') return;
  cat.target = toX(e);
  stage.setPointerCapture?.(e.pointerId);
});
stage.addEventListener('pointermove', e => {
  if (state !== 'play' && state !== 'ready') return;
  if (e.pointerType === 'mouse' || e.buttons) cat.target = toX(e);
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && state === 'play') last = performance.now();
});

new ResizeObserver(resize).observe(stage);
resize();
