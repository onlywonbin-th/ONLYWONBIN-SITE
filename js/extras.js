const REPORT_API = SHEET_API;

const CARDS = [
  {
    img: 'cards/01.jpg', pos: '40% 35%', name: 'SLEEPY GLASSES', a: '#8b5cf6', b: '#e9d5ff',
    type: 'COZY · DREAMY TYPE', rarity: '★★★ HOLO RARE', hp: '2K',
    moves: [[1, 'ซุกหมอน', 'นอนเฉย ๆ ก็ทำใจละลายได้', '200'], [2, 'GLASSES ON', 'ใส่แว่นแล้วความน่ารัก x2', '2K'], [3, 'LAZY SUNDAY', 'ทุกคนในระยะ 1 กม. ง่วงตาม', 'MAX']],
    msg: 'จะคอยปกป้องคุณเสมอ เพราะคุณคือ only won ของผม'
  },
  {
    img: 'cards/02.jpg', pos: '45% 35%', name: 'GOLDEN HOUR', a: '#f59e0b', b: '#fde68a',
    type: 'WARM · VISUAL TYPE', rarity: '★★ RARE', hp: '1.8K',
    moves: [[1, 'SIDE PROFILE', 'มุมข้างคมจนแสงอายแพ้', '180'], [2, 'HAIR FLIP', 'ปัดผมทีเดียว ใจกระเด็น', '900'], [3, 'GOLDEN GLOW', 'แสงอุ่นทั้งห้อง heal ทุกคน', 'MAX']],
    msg: 'ผมจะคอยอยู่ข้าง ๆ และเป็นกำลังใจให้ทุกคน ขอให้ทุกคนทำตามเป้าหมายที่ตั้งใจไว้ได้สำเร็จนะครับ'
  },
  {
    img: 'cards/03.jpg', pos: '55% 40%', name: 'SPOON PEEKABOO', a: '#0ea5e9', b: '#bae6fd',
    type: 'PLAYFUL · CHAOS TYPE', rarity: '★★★ HOLO RARE', hp: '2.2K',
    moves: [[1, 'จ๊ะเอ๋ช้อน', 'ปิดตาข้างเดียวก็ยังหล่อ', '220'], [2, 'ONE EYE STARE', 'จ้องตาเดียว ศัตรูยอมแพ้', '1.5K'], [3, 'MEAL TIME', 'อย่าลืมกินข้าวนะทุกคน', 'MAX']],
    msg: 'บรีซจึเป็นเหมือนกับแสงที่ปลายอุโมงค์ ที่พวกเราจะวิ่งต่อไปจนกว่าจะถึงเป้าหมายนั้น เพราะฉะนั้นบรีซจึช่วยมองดูพวกเราไว้ให้ดี ๆ นะครับ'
  },
  {
    img: 'cards/04.jpg', pos: '45% 30%', name: 'LEATHER MOOD', a: '#e11d48', b: '#fecdd3',
    type: 'CHIC · CHARISMA TYPE', rarity: '★★★★ SECRET RARE', hp: '3K',
    moves: [[1, 'THINKING POSE', 'แตะคางทีเดียว คิดอะไรอยู่', '300'], [2, 'EARRING FLEX', 'ต่างหูวิ้งค์ จนตาพร่า', '2K'], [3, 'LEATHER SEASON', 'ฟีเวอร์ทั้งไทม์ไลน์', 'MAX']],
    msg: 'เวลาที่เหนื่อยใจมาก ๆ อะเหรอ? มองผมสิ.. มองมาที่ผมสิครับ'
  },
  {
    img: 'cards/05.jpg', pos: '40% 35%', name: 'MIDNIGHT CAFE', a: '#4f46e5', b: '#c7d2fe',
    type: 'NIGHT · MYSTIC TYPE', rarity: '★★ RARE', hp: '1.9K',
    moves: [[1, 'LATE TALK', 'คุยยาวถึงตีสองก็ไม่เบื่อ', '190'], [2, 'SOFT LOOK', 'มองกล้องแบบนี้ใครไหว', '1.2K'], [3, 'NIGHT OWL', 'ไม่นอนกันทั้งด้อม', 'MAX']],
    msg: 'เหมือนจะไม่ได้พูดคำนี้มานานเลยเนอะ...? อยู่ด้วยกันไปนาน ๆ เลยนะ'
  },
  {
    img: 'cards/06.jpg', pos: '40% 30%', name: 'BLONDE SUNSHINE', a: '#eab308', b: '#fef08a',
    type: 'BRIGHT · SPARKLE TYPE', rarity: '★★★★ SECRET RARE', hp: '3K',
    moves: [[1, 'PEACE ✌︎', 'วีสองนิ้ว ความสดใสพุ่ง', '250'], [2, 'BLONDE ERA', 'ผมทองทีเดียว ไทม์ไลน์แตก', '2.5K'], [3, 'SUNSHINE SMILE', 'ยิ้มทีเดียวฟ้าใส', 'MAX']],
    msg: 'ขอให้คืนนี้ของทุกคนนอนหลับฝันดี ไม่มีอะไรมารบกวนจิตใจนะครับ ฝันดีค้าบ~ ♡'
  },
  {
    img: 'cards/07.jpg', pos: '45% 50%', name: 'HOODIE POUT', a: '#10b981', b: '#a7f3d0',
    type: 'CUTE · STREET TYPE', rarity: '★ COMMON', hp: '1.5K',
    moves: [[1, 'ปากเป็ด', 'ทำปากจู๋ ความน่ารักล้น', '150'], [2, 'CAP & HOOD', 'แฟชั่นสายลับ แต่ทุกคนรู้', '800'], [3, 'UNDERCOVER', 'ปลอมตัวแล้วแต่ยังหล่อ', 'MAX']],
    msg: 'บรีซจึ! เข้ามาใกล้ ๆ ผมหน่อยนะ ตั้งใจฟังให้ดี… เธอคือคนเดียวของผม'
  },
  {
    img: 'cards/08.jpg', pos: '45% 35%', name: 'DENIM PEACE', a: '#ec4899', b: '#fbcfe8',
    type: 'SOFT · HEART TYPE', rarity: '★★★ HOLO RARE', hp: '2.4K',
    moves: [[1, 'WINK WINK', 'ส่งสายตาตรงกล้อง', '240'], [2, 'V FOR BRIIZE', 'วีให้แฟน ๆ ทุกคน', '2K'], [3, 'FOREVER RIIZE', 'เราจะ RIIZE ไปด้วยกัน', 'MAX']],
    msg: 'การที่ได้มาเจอบรีซจึ คือความโชคดีที่สุดในชีวิตของผมเลย ! ต่อจากนี้ไปผมก็จะตั้งใจทำให้เต็มที่ที่สุดนะ ! ♥️'
  }
];


const CARD_DECO = [
  { mascot: 'cat-lie',  big: 'heart-purple' },
  { mascot: 'cat-v',    big: 'heart-red' },
  { mascot: 'cat-peek', big: 'jelly' },
  { mascot: 'cat-sit',  big: 'star-pink' },
  { mascot: 'cat-lie',  big: 'note' },
  { mascot: 'cat-v',    big: 'flower' },
  { mascot: 'cat-peek', big: 'cat-glasses' },
  { mascot: 'cat-sit',  big: 'bunny' }
];

const SMALL_STICKERS = ['star-pink', 'heart-pink', 'star-blue', 'heart-red', 'star-purple', 'star-green', 'heart-purple', 'flower', 'note'];


(() => {
  const reduce =
    matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) return;

  const GLYPHS = ['✦', '★', '✧', '⋆'];
  const COLORS = ['#fff', '#fff3a0', '#9fd8ff', '#3fa9ee'];

  addEventListener('pointerdown', e => {
    if (e.target.closest?.('input,textarea,select')) return;

    const n = 7;

    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      const a = (Math.PI * 2 * i) / n + Math.random() * .6;
      const d = 28 + Math.random() * 34;

      s.className = 'spark';
      s.textContent = GLYPHS[i % GLYPHS.length];
      s.style.left = e.clientX + 'px';
      s.style.top = e.clientY + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px');
      s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      s.style.setProperty('--r', (Math.random() * 180 - 90) + 'deg');
      s.style.color = COLORS[i % COLORS.length];
      s.style.fontSize = (9 + Math.random() * 9) + 'px';

      document.body.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }
  }, { passive: true });
})();


const CARD_KEY = 'owb-daily-card';
const todayTH = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' });

const cardState = () => {
  try {
    return JSON.parse(localStorage.getItem(CARD_KEY)) || {};
  } catch {
    return {};
  }
};

const saveCardState = s =>
  localStorage.setItem(CARD_KEY, JSON.stringify(s));

const INK = '#3b2a5a';
const SHAPES = {
  star:  'M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z',
  heart: 'M12 20.5s-8-4.9-8-10.6A4.5 4.5 0 0 1 12 7.3a4.5 4.5 0 0 1 8 2.6c0 5.7-8 10.6-8 10.6z',
  spark: 'M12 1.5c.9 5.6 4.9 9.6 10.5 10.5-5.6.9-9.6 4.9-10.5 10.5C11.1 16.9 7.1 12.9 1.5 12 7.1 11.1 11.1 7.1 12 1.5z'
};
const sticker = (shape, fill, cls, stroke = true) =>
  `<svg class="tc-deco ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${SHAPES[shape]}" fill="${fill}" ${stroke ? `stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"` : ''}/></svg>`;

const deco = i => CARD_DECO[i % CARD_DECO.length];

const smallStickers = i => {
  const pick = k => SMALL_STICKERS[(i * 3 + k) % SMALL_STICKERS.length];
  const img = (name, cls) => `<img class="tc-deco ${cls}" src="stickers/${name}.png" alt="">`;
  return [
    img(pick(0), 's1'),
    img(pick(1), 's2'),
    img(pick(2), 's3'),
    img('spark-a', 's4'),
    img(pick(3), 's5'),
    img('spark-b', 's6'),
    img('spark-a', 's7'),
    img(pick(4), 's8')
  ].join('');
};

const cardFace = (c, i) => `
  <div class="dc-face dc-front tc" style="--a:${c.a};--b:${c.b}">

    <div class="tc-head">
      <b>${esc(c.name)}</b>
      <span class="tc-hp"><i>HP</i>${esc(c.hp)}</span>
    </div>

    <div class="tc-photo">
      <div class="tc-pic">
        <img src="${esc(c.img)}" alt="WONBIN ${esc(c.name)}" style="object-position:${c.pos || 'center'}">
        <span class="tc-holo"></span>
      </div>
      <span class="tc-tape l"></span>
      <span class="tc-tape r"></span>
      <span class="tc-rar">${sticker('star', '#ffd84d', 'ic')}${esc(c.rarity.replace(/^★+\s*/, ''))}</span>
      <img class="tc-mascot m-${deco(i).mascot}" src="stickers/${deco(i).mascot}.png" alt="">
      <img class="tc-big b-${deco(i).big}" src="stickers/${deco(i).big}.png" alt="">
    </div>

    <div class="tc-type"><span>${esc(c.type)}</span></div>

    <ul class="tc-moves">
      ${c.moves.map(([n, name, d, v]) => `
        <li>
          <i>${sticker('spark', 'var(--a)', 'dot', false).repeat(n)}</i>
          <div><b>${esc(name)}</b><small>${esc(d)}</small></div>
          <em>${esc(v)}</em>
        </li>`).join('')}
    </ul>

    <p class="tc-msg">${esc(c.msg)}</p>

    <div class="tc-foot">
      <span>${'★'.repeat((c.rarity.match(/★/g) || []).length)} ${String(i + 1).padStart(3, '0')}/${String(CARDS.length).padStart(3, '0')}</span>
      <span>ONLYWONBIN TH</span>
    </div>

    ${smallStickers(i)}

    <span class="tc-sheen"></span>
  </div>
`;

V.card = () => {
  const s = cardState();
  const drawn = s.date === todayTH() && CARDS[s.idx];
  const got = new Set(s.got || []);
  const c = drawn ? CARDS[s.idx] : CARDS[0];

  return `
    <div class="dc">
      <p class="dc-hint" id="dcHint">
        ${drawn ? 'การ์ดของวันนี้ ✨ พรุ่งนี้มาสุ่มใหม่นะ' : 'แตะการ์ดเพื่อเปิดการ์ดประจำวัน (วันละ 1 ใบ)'}
      </p>

      <button type="button" class="dc-card ${drawn ? 'flip' : ''}" id="dcCard"
        aria-label="เปิดการ์ดประจำวัน" ${drawn ? 'disabled' : ''}>
        <div class="dc-inner">
          <div class="dc-face dc-back">
            <span>🎴</span>
            <b>ONLYWONBIN</b>
            <small>TAP TO OPEN</small>
          </div>
          <div id="dcFront">${cardFace(c, drawn ? s.idx : 0)}</div>
        </div>
      </button>

      <div class="dc-actions" id="dcActions" ${drawn ? '' : 'hidden'}>
        <div class="dc-btns">
          <button type="button" class="btn dc-save" id="dcSave">บันทึกการ์ด ⬇</button>
          <a class="btn" id="dcShare" target="_blank" rel="noopener" href="${drawn ? shareURL(c) : '#'}">แชร์ลง X ↗</a>
        </div>
        <p class="dc-note">📌 บันทึกรูปก่อนกดโพสต์ X นะ</p>
      </div>

      <div class="dc-col">
        <small>สะสมแล้ว <b id="dcCount">${got.size}</b> / ${CARDS.length}</small>
        <div class="dc-slots" id="dcSlots">
          ${CARDS.map((x, i) => `<i class="${got.has(i) ? 'on' : ''}" style="--a:${x.a};${got.has(i) ? `background-image:url('${esc(x.img)}')` : ''}" title="${got.has(i) ? esc(x.name) : '???'}"></i>`).join('')}
        </div>
      </div>
    </div>
  `;
};

function shareURL(c) {
  const text = `วันนี้ได้การ์ด "${c.name}" 🎴\n${c.msg}\n\n #ONLYWONBINxDAILY`;
  return 'https://twitter.com/intent/tweet?text=' +
    encodeURIComponent(text) + '&url=' + encodeURIComponent(location.origin);
}

$('#bd').addEventListener('click', e => {
  const btn = e.target.closest('#dcCard');
  if (!btn || btn.disabled) return;

  const s = cardState();
  if (s.date === todayTH()) return;

  let idx;
  do {
    idx = Math.floor(Math.random() * CARDS.length);
  } while (CARDS.length > 1 && idx === s.idx);

  const got = new Set(s.got || []);
  got.add(idx);
  saveCardState({ date: todayTH(), idx, got: [...got] });

  const c = CARDS[idx];
  $('#dcFront').innerHTML = cardFace(c, idx);
  btn.disabled = true;
  btn.classList.add('flip');

  setTimeout(() => {
    $('#dcHint').textContent = `ได้การ์ด "${c.name}" 🎉 พรุ่งนี้มาสุ่มใหม่นะ`;
    $('#dcShare').href = shareURL(c);
    $('#dcActions').hidden = false;
    $('#dcCount').textContent = got.size;
    const slot = $('#dcSlots').children[idx];
    slot.classList.add('on');
    slot.style.backgroundImage = `url('${c.img}')`;
    slot.title = c.name;
  }, 300);
});


$('#bd').addEventListener('pointermove', e => {
  const card = e.target.closest('#dcCard.flip');
  if (!card) return;

  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;

  card.classList.add('tilting');
  card.style.setProperty('--mx', (100 - x * 100) + '%');
  card.style.setProperty('--my', (y * 100) + '%');
});

$('#bd').addEventListener('pointerout', e => {
  const card = e.target.closest('#dcCard');
  if (!card || card.contains(e.relatedTarget)) return;

  card.classList.remove('tilting');
});


async function saveCard(btn) {
  const node = $('#dcFront .tc');
  if (!node || btn.disabled) return;
  const s = cardState();
  const c = CARDS[s.idx] || CARDS[0];
  const name = `wonbin-card-${c.name.toLowerCase().replace(/\s+/g, '-')}.png`;
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'กำลังสร้างรูป...';
  try {
    if (!window.htmlToImage) throw new Error('no lib');
    const card = $('#dcCard');
    card.classList.remove('tilting');
    const r = node.getBoundingClientRect();
    const opts = { pixelRatio: Math.max(3, Math.ceil(900 / r.width)), cacheBust: false, skipFonts: true };
    await htmlToImage.toBlob(node, opts);
    const blob = await htmlToImage.toBlob(node, opts);
    const file = new File([blob], name, { type: 'image/png' });
    const touch = matchMedia('(pointer:coarse)').matches;
    if (touch && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
      } catch (err) {
        if (err.name !== 'AbortError') throw err;
      }
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
    btn.textContent = 'บันทึกแล้ว ✓';
    setTimeout(() => { btn.textContent = label; }, 2000);
  } catch (err) {
    console.error(err);
    btn.textContent = 'บันทึกไม่สำเร็จ ลองแคปหน้าจอแทนนะ';
    setTimeout(() => { btn.textContent = label; }, 3000);
  } finally {
    btn.disabled = false;
  }
}

$('#bd').addEventListener('click', e => {
  const btn = e.target.closest('#dcSave');
  if (btn) saveCard(btn);
});

const REPORT_COOLDOWN_MS = 60 * 1000;
const REPORT_LAST_KEY = 'owb-report-last';

V.report = () => `
  <form class="rp" id="rpForm" novalidate>
    <div class="rp-head">
      <b>🚩 แจ้งรีพอร์ต</b>
      <p>เจอโพสต์หรือแอคเคาท์ที่ไม่เหมาะสมกับวอนบิน แจ้งแอดมินได้ที่นี่ แอดมินจะตรวจสอบและรับเรื่องต่อให้นะคะ</p>
    </div>

    <label>
      <span>ลิงก์ที่ต้องการรีพอร์ต <em>*</em></span>
      <input name="link" type="url" inputmode="url" placeholder="https://x.com/..." required maxlength="500">
    </label>

    <div class="rp-row">
      <label>
        <span>แพลตฟอร์ม <em>*</em></span>
        <select name="platform" required>
          <option value="">เลือก…</option>
          <option>X (Twitter)</option>
          <option>TikTok</option>
          <option>Instagram</option>
          <option>Facebook</option>
          <option>YouTube</option>
          <option>อื่น ๆ</option>
        </select>
      </label>

      <label>
        <span>ชื่อแอคเคาท์ <em>*</em></span>
        <input name="account" type="text" placeholder="@username" required maxlength="100">
      </label>
    </div>

    <label>
      <span>เหตุผลที่รีพอร์ต <em>*</em></span>
      <select name="reason" required>
        <option value="">เลือก…</option>
        <option>ใส่ร้าย / โจมตีศิลปิน</option>
        <option>ข่าวปลอม / ข้อมูลบิดเบือน</option>
        <option>ภาพตัดต่อ / ไม่เหมาะสม</option>
        <option>คุกคาม / ละเมิดความเป็นส่วนตัว</option>
        <option>ขายของปลอม / มิจฉาชีพ</option>
        <option>Hate speech</option>
        <option>Spam</option>
        <option>อื่น ๆ</option>
      </select>
    </label>

    <label>
      <span>รายละเอียดเพิ่มเติม <small>(จำเป็นถ้าเลือก "อื่น ๆ")</small></span>
      <textarea name="details" rows="3" maxlength="1000" placeholder="อธิบายสั้น ๆ ว่าโพสต์นี้มีปัญหาอย่างไร"></textarea>
    </label>

    <label>
      <span>ช่องทางติดต่อกลับ <small>(ไม่บังคับ)</small></span>
      <input name="contact" type="text" placeholder="@ของคุณ หรืออีเมล" maxlength="150">
    </label>

    <input class="rp-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">

    <p class="rp-msg" id="rpMsg" role="status"></p>

    <button class="btn rp-submit" type="submit" id="rpBtn">ส่งรีพอร์ต</button>
  </form>
`;

$('#bd').addEventListener('submit', async e => {
  const f = e.target.closest('#rpForm');
  if (!f) return;
  e.preventDefault();

  const msg = $('#rpMsg');
  const btn = $('#rpBtn');
  const data = Object.fromEntries(new FormData(f));
  const say = (t, ok) => {
    msg.textContent = t;
    msg.className = 'rp-msg ' + (ok ? 'ok' : 'err');
  };

  if (data.website) return;

  for (const k of ['link', 'platform', 'account', 'reason']) {
    data[k] = (data[k] || '').trim();
  }
  data.details = (data.details || '').trim();

  if (!data.link || !data.platform || !data.account || !data.reason) {
    return say('กรุณากรอกช่องที่มี * ให้ครบนะคะ');
  }
  if (!/^https?:\/\/\S+\.\S+/.test(data.link)) {
    return say('ลิงก์ไม่ถูกต้อง ต้องขึ้นต้นด้วย https://');
  }
  if (data.reason === 'อื่น ๆ' && !data.details) {
    return say('เลือก "อื่น ๆ" แล้ว กรุณาใส่รายละเอียดด้วยนะคะ');
  }

  const last = +localStorage.getItem(REPORT_LAST_KEY) || 0;
  if (Date.now() - last < REPORT_COOLDOWN_MS) {
    return say('ส่งรีพอร์ตถี่เกินไป รอสักครู่แล้วลองใหม่นะคะ');
  }

  if (!REPORT_API) {
    return say('ระบบรีพอร์ตยังไม่เปิดใช้งาน กรุณาติดต่อแอดมินทาง X แทนนะคะ');
  }

  btn.disabled = true;
  btn.textContent = 'กำลังส่ง…';

  try {
    await fetch(REPORT_API, {
      method: 'POST',
      mode: 'no-cors',
      body: new URLSearchParams({
        link: data.link,
        platform: data.platform,
        account: data.account,
        reason: data.reason,
        details: data.details,
        contact: (data.contact || '').trim(),
        page: location.href
      })
    });

    localStorage.setItem(REPORT_LAST_KEY, Date.now());
    f.reset();
    say('ส่งรีพอร์ตเรียบร้อย ขอบคุณมากนะคะ แอดมินจะรับเรื่องต่อให้ 💙', true);
  } catch {
    say('ส่งไม่สำเร็จ ลองเช็กอินเทอร์เน็ตแล้วส่งใหม่อีกครั้งนะคะ');
  } finally {
    btn.disabled = false;
    btn.textContent = 'ส่งรีพอร์ต';
  }
});
