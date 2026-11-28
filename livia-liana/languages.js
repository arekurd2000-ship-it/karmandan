/* ═══════════════════════════════════════════════════════════════
   🔤 Kurdish (Sorani) alphabet and Arabic letters
   Learn · Find the letter · Listen · Trace
   • Arabic uses the device's Arabic voice (if it has one).
   • Kurdish has no device voice, so a parent can record each letter in
     their own voice (Parents › 🎙️). Recordings stay on this device.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  langs:     ['کوردی · عەرەبی', 'كردي · عربي', 'Kurdish · Arabic'],
  kurdish:   ['ئەلفوبێی کوردی', 'الأبجدية الكردية', 'Kurdish alphabet'],
  arabic:    ['پیتەکانی عەرەبی', 'الحروف العربية', 'Arabic letters'],
  findL:     ['پیتی یەکەم بدۆزەرەوە', 'اختاري الحرف الأول', 'Find the first letter'],
  hearL:     ['گوێ بگرە و بیدۆزەرەوە', 'استمعي واختاري', 'Listen and find'],
  record:    ['تۆمارکردن', 'تسجيل', 'Record'],
  recHint:   ['🎙️ دابگرە و پیت و وشەکە بڵێ (وەک: «ب — بەفر»)، پاشان دووبارە دابگرە بۆ ڕاگرتن.', '🎙️ اضغطي وقولي الحرف والكلمة، ثم اضغطي مرة أخرى للإيقاف.', '🎙️ Tap, say the letter and word (e.g. "ب — بەفر"), tap again to stop.'],
  needRec:   ['بۆ ئەم یارییە، دایک یان باوک پێویستە لە بەشی دایک و باوک پیتەکان تۆمار بکات 🎙️', 'لهذه اللعبة، يجب على أحد الوالدين تسجيل الحروف من قسم الوالدين 🎙️', 'For this game a parent needs to record the letters (Parents › 🎙️)']
});

// Sorani letters with a picture word (the letter is in the word; highlighted)
const KU = [
  ['ئ', 'ئەسپ', '🐴'], ['ا', 'ئاو', '💧'], ['ب', 'بەفر', '❄️'], ['پ', 'پشیلە', '🐱'], ['ت', 'تۆپ', '⚽'], ['ج', 'جوجکە', '🐥'],
  ['چ', 'چاو', '👁️'], ['ح', 'حەوت', '7️⃣'], ['خ', 'خانوو', '🏠'], ['د', 'دار', '🌳'], ['ر', 'باران', '🌧️'], ['ڕ', 'ڕێوی', '🦊'],
  ['ز', 'زەرافە', '🦒'], ['ژ', 'ژمارە', '🔢'], ['س', 'سێو', '🍎'], ['ش', 'شێر', '🦁'], ['ع', 'عەرەبانە', '🛒'], ['غ', 'باغ', '🏡'],
  ['ف', 'فڕۆکە', '✈️'], ['ڤ', 'ڤان', '🚐'], ['ق', 'قەڵەم', '✏️'], ['ک', 'کتێب', '📘'], ['گ', 'گوڵ', '🌸'], ['ل', 'لیمۆ', '🍋'],
  ['ڵ', 'باڵندە', '🐦'], ['م', 'مانگ', '🌙'], ['ن', 'نان', '🍞'], ['و', 'وشتر', '🐪'], ['ۆ', 'کۆتر', '🕊️'], ['وو', 'ڕووبار', '🏞️'],
  ['ه', 'هەنگ', '🐝'], ['ە', 'هێلکە', '🥚'], ['ی', 'یەک', '1️⃣'], ['ێ', 'مێروو', '🐜']
];
const AR = [
  ['ا', 'أرنب', '🐰'], ['ب', 'بطة', '🦆'], ['ت', 'تفاحة', '🍎'], ['ث', 'ثعلب', '🦊'], ['ج', 'جمل', '🐪'], ['ح', 'حصان', '🐴'], ['خ', 'خروف', '🐑'],
  ['د', 'دب', '🐻'], ['ذ', 'ذرة', '🌽'], ['ر', 'ريشة', '🪶'], ['ز', 'زرافة', '🦒'], ['س', 'سمكة', '🐟'], ['ش', 'شمس', '☀️'], ['ص', 'صاروخ', '🚀'],
  ['ض', 'ضفدع', '🐸'], ['ط', 'طائرة', '✈️'], ['ظ', 'ظرف', '✉️'], ['ع', 'عين', '👁️'], ['غ', 'غيمة', '☁️'], ['ف', 'فيل', '🐘'], ['ق', 'قمر', '🌙'],
  ['ك', 'كتاب', '📘'], ['ل', 'ليمون', '🍋'], ['م', 'موز', '🍌'], ['ن', 'نحلة', '🐝'], ['ه', 'هدية', '🎁'], ['و', 'وردة', '🌹'], ['ي', 'يد', '✋']
];
const LANGSETS = {
  ku: { list: KU, key: 'kurdish', icon: '☀️', bg: '#fff3d6' },
  ar: { list: AR, key: 'arabic', icon: '🌙', bg: '#e6f8ec' }
};

document.head.insertAdjacentHTML('beforeend', `<style>
  .rtlgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:10px;width:100%;max-width:560px;direction:rtl}
  .rtlgrid button{aspect-ratio:1;border-radius:18px;background:var(--card);box-shadow:0 4px 0 var(--line);font-size:32px;font-weight:900;color:var(--me);position:relative;font-family:"Noto Naskh Arabic","Noto Sans Arabic","Geeza Pro",serif}
  .rtlgrid button .has{position:absolute;top:2px;left:4px;font-size:11px}
  .lcard{background:var(--card);border-radius:28px;padding:16px 30px;box-shadow:0 6px 0 var(--line);text-align:center;direction:rtl}
  .lcard .L{font-size:96px;font-weight:900;color:var(--me);line-height:1.1;font-family:"Noto Naskh Arabic","Noto Sans Arabic","Geeza Pro",serif}
  .lcard .E{font-size:64px}
  .lcard .W{font-size:34px;font-weight:800}
  .recbtn{padding:10px 16px;border-radius:16px;background:#ffe3ee;font-weight:800;font-size:16px}
  .recbtn.on{background:var(--bad);color:#fff;animation:pulse 1s infinite}
  .arL{font-family:"Noto Naskh Arabic","Noto Sans Arabic","Geeza Pro",serif}
</style>`);

const recKey = (lang, i) => `rec_${lang}_${i}`;
const recOf = (lang, i) => store.get(recKey(lang, i), null);
function playLetter(lang, i) {
  const set = LANGSETS[lang].list[i];
  if (lang === 'ar') { say(`${set[0]}. ${set[1]}`, 1); return true; }
  const r = recOf(lang, i); if (r) { try { new Audio(r).play(); } catch (e) {} return true; }
  return false;
}
const hasAudio = lang => lang === 'ar' ? (hasVoice('ar') || !VOICES.length) : LANGSETS[lang].list.some((_, i) => recOf(lang, i));
const hl = (word, l) => { const i = word.indexOf(l); return i < 0 ? word : `${word.slice(0, i)}<span style="color:var(--me)">${l}</span>${word.slice(i + l.length)}`; };

function startLangs() {
  const st = screen(`🔤 ${t('langs')}`);
  const box = el('div', 'skills');
  Object.entries(LANGSETS).forEach(([k, s]) => {
    const b = el('button', 'skill', `<i>${s.icon}</i><span>${t(s.key)}<small class="arL" style="font-size:20px;opacity:1">${s.list.slice(0, 5).map(x => x[0]).join(' ')}</small></span>`);
    b.style.background = s.bg; b.onclick = () => { pop(); langMenu(k); };
    box.appendChild(b);
  });
  st.appendChild(box);
}
function langMenu(lang) {
  const s = LANGSETS[lang], st = screen(`${s.icon} ${t(s.key)}`);
  const g = el('div', 'grid'); g.style.width = '100%';
  [['learn', '👀', () => langLearn(lang)], ['findL', '🔍', () => langFind(lang)], ['hearL', '👂', () => langHear(lang)], ['trace', '✍️', () => langTrace(lang, 0)]].forEach(([k, ic, fn]) => {
    const b = el('button', 'tile', `<i>${ic}</i>${t(k)}`); b.style.background = s.bg; b.onclick = () => { pop(); streak = 0; fn(); };
    g.appendChild(b);
  });
  st.appendChild(g);
  backTo(startLangs);
}

// 👀 Learn (and 🎙️ record, for parents)
function langLearn(lang, sel, recording) {
  const s = LANGSETS[lang], st = screen(`${s.icon} ${t('learn')}`); st.style.justifyContent = 'flex-start';
  if (sel !== undefined) {
    const [l, w, p] = s.list[sel];
    const card = el('button', 'lcard', `<div class="L">${l}</div><div class="E">${p}</div><div class="W arL">${hl(w, l)}</div>`);
    card.onclick = () => playLetter(lang, sel);
    st.appendChild(card);
    playLetter(lang, sel);
    if (recording && lang === 'ku') st.appendChild(recorder(lang, sel, () => langLearn(lang, sel, true)));
  } else if (recording) st.appendChild(el('div', 'note', t('recHint')));
  const grid = el('div', 'rtlgrid');
  s.list.forEach((x, i) => {
    const b = el('button', '', `${x[0]}${recording && recOf(lang, i) ? '<span class="has">✅</span>' : ''}`);
    b.onclick = () => { pop(); langLearn(lang, i, recording); };
    grid.appendChild(b);
  });
  st.appendChild(grid);
  backTo(recording ? () => show('home') : () => langMenu(lang));
}
// MediaRecorder: record a short clip and keep it (as data) on this device
function recorder(lang, i, after) {
  const row = el('div', 'row');
  const b = el('button', 'recbtn', `🎙️ ${t('record')}`); row.appendChild(b);
  if (recOf(lang, i)) { const del = el('button', 'recbtn', '🗑️'); del.onclick = () => { store.set(recKey(lang, i), null); after(); }; row.appendChild(del); }
  let mr = null, chunks = [];
  b.onclick = async () => {
    if (mr && mr.state === 'recording') { mr.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mr = new MediaRecorder(stream); chunks = [];
      mr.ondataavailable = e => chunks.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach(tr => tr.stop());
        const fr = new FileReader();
        fr.onload = () => { store.set(recKey(lang, i), fr.result); yay(); after(); };
        fr.readAsDataURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }));
      };
      mr.start(); b.classList.add('on'); b.textContent = '⏹️';
      setTimeout(() => { if (mr.state === 'recording') mr.stop(); }, 4000);   // max 4 seconds
    } catch (e) { b.textContent = '🚫 🎙️'; }
  };
  return row;
}

// 🔍 Picture → which letter does the word start with / contain?
function langFind(lang) {
  const s = LANGSETS[lang], st = screen(`${s.icon} ${t('findL')}`);
  const i = rnd(s.list.length), [l, w, p] = s.list[i];
  st.appendChild(el('div', 'pic', p));
  st.appendChild(el('div', 'eng arL', w));
  const opts = shuffle([s.list[i], ...others(s.list, s.list[i], 2)]);
  st.appendChild(mc(opts, s.list[i], x => `<span class="arL">${x[0]}</span>`, () => { playLetter(lang, i); setTimeout(() => langFind(lang), 900); }));
  backTo(() => langMenu(lang));
}

// 👂 Hear a letter/word → tap the letter
function langHear(lang) {
  const s = LANGSETS[lang], st = screen(`${s.icon} ${t('hearL')}`);
  const can = s.list.map((_, i) => i).filter(i => lang === 'ar' || recOf(lang, i));
  if (!can.length || !hasAudio(lang)) { st.appendChild(el('div', 'note', lang === 'ku' ? t('needRec') : t('noVoice'))); backTo(() => langMenu(lang)); return; }
  const i = pick(can);
  const big = el('button', 'speak', '🔊'); big.style.width = big.style.height = '96px'; big.style.fontSize = '48px'; big.onclick = () => playLetter(lang, i);
  st.appendChild(big);
  st.appendChild(mc(shuffle([s.list[i], ...others(s.list, s.list[i], 3)]), s.list[i], x => `<span class="arL">${x[0]}</span>`, () => setTimeout(() => langHear(lang), 400)));
  setTimeout(() => playLetter(lang, i), 300);
  backTo(() => langMenu(lang));
}

// ✍️ Trace a letter (same checking as the English tracing)
function traceGlyph(st, ch, fontCss, onDone) {
  const S = Math.min(st.clientWidth || 340, 340), dpr = window.devicePixelRatio || 1;
  const c = el('canvas', 'trace'); c.width = c.height = Math.round(S * dpr); c.style.width = c.style.height = S + 'px';
  st.appendChild(c);
  const x = c.getContext('2d'), font = `bold ${Math.round(S * 0.62 * dpr)}px ${fontCss}`;
  const place = ctx => { ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.direction = 'rtl';
    const m = ctx.measureText(ch), h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; return c.height / 2 + h / 2 - m.actualBoundingBoxDescent; };
  const y = place(x);
  x.fillStyle = '#f1e8f6'; x.fillText(ch, c.width / 2, y);
  x.setLineDash([5 * dpr, 6 * dpr]); x.strokeStyle = '#b9a3c9'; x.lineWidth = 2 * dpr; x.strokeText(ch, c.width / 2, y); x.setLineDash([]);
  const mask = document.createElement('canvas'); mask.width = mask.height = c.width;
  const mx = mask.getContext('2d'); place(mx); mx.fillStyle = '#000'; mx.fillText(ch, c.width / 2, y);
  const md = mx.getImageData(0, 0, c.width, c.height).data, step = Math.max(2, Math.round(5 * dpr)), pts = [];
  for (let yy = 0; yy < c.height; yy += step) for (let xx = 0; xx < c.width; xx += step) if (md[(yy * c.width + xx) * 4 + 3] > 128) pts.push(yy * c.width + xx);
  const ink = document.createElement('canvas'); ink.width = ink.height = c.width; const ix = ink.getContext('2d');
  const colour = getComputedStyle(document.body).getPropertyValue('--me').trim() || '#ff7aa8';
  [x, ix].forEach(g => { g.lineCap = g.lineJoin = 'round'; g.lineWidth = S * 0.075 * dpr; g.strokeStyle = colour; });
  let down = false, last = null, done = false;
  const at = e => { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; };
  c.onpointerdown = e => { down = true; last = at(e); c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (!down || done) return; const q = at(e); [x, ix].forEach(g => { g.beginPath(); g.moveTo(last.x, last.y); g.lineTo(q.x, q.y); g.stroke(); }); last = q; };
  c.onpointerup = c.onpointercancel = () => {
    if (!down || done) return; down = false;
    const id = ix.getImageData(0, 0, c.width, c.height).data;
    const covered = pts.filter(k => id[k * 4 + 3] > 0).length / pts.length;
    let inkN = 0, offN = 0;
    for (let yy = 0; yy < c.height; yy += step) for (let xx = 0; xx < c.width; xx += step) { const k = (yy * c.width + xx) * 4 + 3; if (id[k] > 0) { inkN++; if (md[k] <= 128) offN++; } }
    if (covered >= 0.7 && offN / inkN < 0.65) { done = true; onDone(); }
  };
}
function langTrace(lang, i) {
  const s = LANGSETS[lang], [l, w, p] = s.list[i], st = screen(`${s.icon} ${t('trace')}`);
  st.appendChild(el('div', 'engq arL', `<span style="font-size:40px">${p}</span> <span>${hl(w, l)}</span>`));
  traceGlyph(st, l, '"Noto Naskh Arabic","Noto Sans Arabic","Geeza Pro","Arial",serif', () => {
    streak++; addStars(1); celebrate(p, t('great')); playLetter(lang, i);
    setTimeout(() => langTrace(lang, (i + 1) % s.list.length), 1800);
  });
  st.appendChild(el('div', 'note', t('traceHint')));
  const tools = el('div', 'row');
  [['➡️', () => langTrace(lang, (i - 1 + s.list.length) % s.list.length)], ['🔄', () => langTrace(lang, i)], ['🔊', () => playLetter(lang, i)], ['⬅️', () => langTrace(lang, (i + 1) % s.list.length)]].forEach(([tx, fn]) => {
    const b = el('button', 'round', tx); b.onclick = () => { pop(); fn(); }; tools.appendChild(b);
  });
  st.appendChild(tools);
  playLetter(lang, i);
  backTo(() => langMenu(lang));
}

GAMES.push({ id: 'langs', icon: '🔤', bg: '#fff0e0', run: () => startLangs() });
