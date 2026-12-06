/* ═══════════════════════════════════════════════════════════════
   👪 Parents: a simple adult check (multiplication) protects the
   settings — voice, birthday, photos, Kurdish recordings — plus a
   📊 progress page for each girl and a ⏱️ daily time limit.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  parents:   ['دایک و باوک', 'الوالدان', 'Parents'],
  gateQ:     ['تەنها بۆ گەورەکان: وەڵامەکە بنووسە', 'للكبار فقط: اكتب الجواب', 'Grown-ups only: type the answer'],
  progress:  ['پێشکەوتن', 'التقدّم', 'Progress'],
  timeLimit: ['کاتی ڕۆژانە', 'الوقت اليومي', 'Daily time'],
  off:       ['بێ سنوور', 'بلا حد', 'No limit'],
  minutes:   ['خولەک', 'دقيقة', 'min'],
  today:     ['ئەمڕۆ', 'اليوم', 'today'],
  recordKu:  ['تۆمارکردنی پیتە کوردییەکان', 'تسجيل الحروف الكردية', 'Record Kurdish letters'],
  photoOf:   ['وێنەی', 'صورة', 'Photo:'],
  breakT:    ['کاتی پشوودانە', 'وقت الاستراحة', 'Time for a break'],
  breakSub:  ['بڕۆ یاری بکە، خواردنەوە بخۆرەوە، یان بخوێنەوە 🌳 سبەی دەگەڕێینەوە!', 'اذهبي والعبي أو اشربي ماء 🌳 نلتقي لاحقاً!', 'Go and play, have a drink, or read a book 🌳 See you later!'],
  more10:    ['👪 +١٠ خولەک', '👪 +١٠ دقائق', '👪 +10 minutes'],
  hardWords: ['وشە قورسەکان', 'كلمات صعبة', 'Tricky words'],
  wordsL:    ['وشەی فێربوو', 'كلمات متعلَّمة', 'Words learned'],
  storiesR:  ['چیرۆکی خوێندراو', 'قصص مقروءة', 'Stories read'],
  close:     ['داخستن', 'إغلاق', 'Close']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  .cam,#voiceTest,#bdayBtn{display:none!important}
  .parentbtn{padding:10px 18px;border-radius:20px;background:var(--card);box-shadow:0 3px 0 var(--line);font-weight:800;font-size:16px}
  .modal{position:fixed;inset:0;z-index:40;background:rgba(40,25,55,.55);display:grid;place-items:center;padding:16px}
  .modal .box{background:var(--bg);border-radius:26px;padding:18px;width:min(100%,460px);max-height:88vh;overflow:auto;display:grid;gap:10px;box-shadow:0 20px 60px rgba(0,0,0,.3)}
  .modal h2{margin:0;font-size:22px;text-align:center}
  .modal .q{font-size:34px;font-weight:900;text-align:center;direction:ltr}
  .keypad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr}
  .keypad button{height:54px;border-radius:14px;background:var(--card);box-shadow:0 3px 0 var(--line);font-size:24px;font-weight:800}
  .typed{font-size:30px;font-weight:900;text-align:center;min-height:40px;direction:ltr;letter-spacing:4px}
  .plist{display:grid;gap:8px}
  .plist button{padding:12px 14px;border-radius:16px;background:var(--card);box-shadow:0 3px 0 var(--line);font-size:17px;font-weight:800;text-align:start}
  .chipsT{display:flex;flex-wrap:wrap;gap:6px}
  .chipsT button{padding:8px 12px;border-radius:14px;background:var(--card);box-shadow:0 2px 0 var(--line);font-weight:800}
  .chipsT button.on{background:var(--ink);color:#fff}
  .pcard{background:var(--card);border-radius:18px;padding:12px 14px;display:grid;gap:6px;box-shadow:0 3px 0 var(--line)}
  .pcard h3{margin:0;display:flex;align-items:center;gap:8px;font-size:20px}
  .pcard h3 img{width:40px;height:40px;border-radius:50%;object-fit:cover}
  .stat{display:flex;justify-content:space-between;gap:8px;font-size:15px}
  .stat b{direction:ltr}
  .bars{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;align-items:end;height:60px;direction:ltr}
  .bars div{background:var(--me);border-radius:4px 4px 0 0;min-height:3px;position:relative}
  .bars span{position:absolute;bottom:-16px;left:0;right:0;text-align:center;font-size:10px;color:var(--muted)}
  .tags{display:flex;flex-wrap:wrap;gap:4px;direction:ltr}
  .tags span{background:#ffe3e3;border-radius:10px;padding:2px 8px;font-size:14px;font-weight:700}
  #breakOv{position:fixed;inset:0;z-index:45;background:linear-gradient(#bfe6ff,#8fd67a);display:grid;place-items:center;text-align:center;padding:20px}
  #breakOv .big{font-size:90px} #breakOv h1{margin:6px 0;font-size:30px} #breakOv p{font-size:18px;font-weight:700;max-width:340px;margin:0 auto 14px}
  #breakOv button{margin:6px;padding:12px 20px;border-radius:18px;font-weight:900;font-size:18px;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.12)}
</style>`);

/* ──── The adult check */
let parentUntil = 0;
function parentGate(onOk) {
  if (Date.now() < parentUntil) { onOk(); return; }
  const a = 3 + rnd(7), b = 3 + rnd(7), ans = String(a * b);
  const m = el('div', 'modal', `<div class="box"><h2>👪 ${t('gateQ')}</h2><div class="q">${a} × ${b} = ?</div><div class="typed"></div><div class="keypad"></div></div>`);
  const typed = m.querySelector('.typed'), kp = m.querySelector('.keypad');
  let v = '';
  [1, 2, 3, 4, 5, 6, 7, 8, 9, '✖', 0, '⌫'].forEach(k => {
    const btn = el('button', '', String(k));
    btn.onclick = () => {
      if (k === '✖') { m.remove(); return; }
      if (k === '⌫') v = v.slice(0, -1); else v += k;
      typed.textContent = v;
      if (v.length >= ans.length) {
        if (v === ans) { parentUntil = Date.now() + 5 * 60 * 1000; m.remove(); onOk(); }
        else { oops(); typed.textContent = '✖'; v = ''; setTimeout(() => typed.textContent = '', 600); }
      }
    };
    kp.appendChild(btn);
  });
  m.onclick = e => { if (e.target === m) m.remove(); };
  document.body.appendChild(m);
}

/* ──── Parents panel */
function openParents() {
  parentGate(() => {
    const m = el('div', 'modal'), box = el('div', 'box'); m.appendChild(box);
    box.appendChild(el('h2', '', `👪 ${t('parents')}`));
    const list = el('div', 'plist');
    const item = (txt, fn) => { const b = el('button', '', txt); b.onclick = () => { m.remove(); fn(); }; list.appendChild(b); };
    item(`✅ ${t('studyCheck')}`, () => showStudy());
    item(`📒 ${t('setHw')}`, showSetHomework);
    item(`✏️ ${t('setSpell')}`, showSetSpelling);
    item(`📄 ${t('report')}`, () => showReport());
    item(`📊 ${t('progress')}`, showProgress);
    item(`⏱️ ${t('timeLimit')}`, showTimeLimit);
    item(`🔊 ${t('voiceTest')}`, () => $('voiceTest').onclick());
    KIDS.forEach(k => item(`📷 ${t('photoOf')} ${k.name}`, () => choosePhoto(k)));
    item(`🎙️ ${t('recordKu')}`, () => { document.body.className = 'livia'; langLearn('ku', undefined, true); });
    box.appendChild(list);
    const c = el('button', 'opt txt', t('close')); c.onclick = () => m.remove(); box.appendChild(c);
    m.onclick = e => { if (e.target === m) m.remove(); };
    document.body.appendChild(m);
  });
}

/* ──── 📊 Progress for both girls */
function showProgress() {
  const m = el('div', 'modal'), box = el('div', 'box'); m.appendChild(box);
  box.appendChild(el('h2', '', `📊 ${t('progress')}`));
  KIDS.forEach(k => {
    const g = (key, d) => store.get(`${key}_${k.id}`, d);
    const st = store.get('stars_' + k.id, 0), daily = g('daily', { streak: 0, best: 0 });
    const learned = g('learned', []).length, missed = Object.entries(g('missed', {})).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const storiesRead = STORIES.filter(s => store.get(`story${s.u}_${k.id}`, false)).length;
    const unitVals = UNITS.map(u => store.get(`u${u.n}_${k.id}`, 0)), maxU = Math.max(1, ...unitVals);
    const mins = Math.round(store.get(`time_${k.id}_${today()}`, 0) / 60);
    const revs = REVISIONS.map(r => store.get(`rev${r.n}_${k.id}`, null)).map((v, i) => v === null ? '–' : `${v}/8`).join(' · ');
    const card = el('div', 'pcard ' + k.id, `<h3>${photoOf(k) ? `<img src="${photoOf(k)}" alt="">` : k.face} ${k.name}</h3>
      <div class="stat"><span>⭐ ${t('stars')}</span><b>${st} · ${Math.floor(bestStars(k.id) / PER_STICKER)} 🖼️</b></div>
      <div class="stat"><span>📅 🔥 ${t('daysRow')}</span><b>${daily.streak || 0} (${t('best')} ${daily.best || 0})</b></div>
      <div class="stat"><span>📒 ${t('wordsL')}</span><b>${learned} / ${ALL_WORDS.length}</b></div>
      <div class="stat"><span>📖 ${t('storiesR')}</span><b>${storiesRead} / ${STORIES.length}</b></div>
      <div class="stat"><span>📝 ${t('revision')}</span><b>${revs}</b></div>
      <div class="stat"><span>⏱️ ${t('today')}</span><b>${mins} ${t('minutes')}</b></div>
      <div class="note" style="text-align:start">📚 ${t('units')} 1–12</div>
      <div class="bars" style="--me:${k.id === 'liana' ? 'var(--liana)' : 'var(--livia)'};margin-bottom:16px">${unitVals.map((v, i) => `<div style="height:${Math.round(v / maxU * 100)}%"><span>${i + 1}</span></div>`).join('')}</div>
      ${missed.length ? `<div class="note" style="text-align:start">🤔 ${t('hardWords')}</div><div class="tags">${missed.map(([w, n]) => `<span>${w} ×${n}</span>`).join('')}</div>` : ''}`);
    box.appendChild(card);
  });
  const c = el('button', 'opt txt', t('close')); c.onclick = () => m.remove(); box.appendChild(c);
  m.onclick = e => { if (e.target === m) m.remove(); };
  document.body.appendChild(m);
}

/* ──── ⏱️ Daily time limit */
const timeLimit = () => store.get('timeLimit', 0);            // minutes per girl per day, 0 = off
const usedSec = k => store.get(`time_${k.id}_${today()}`, 0);
const extraMin = k => store.get(`extra_${k.id}_${today()}`, 0);
function showTimeLimit() {
  const m = el('div', 'modal'), box = el('div', 'box'); m.appendChild(box);
  box.appendChild(el('h2', '', `⏱️ ${t('timeLimit')}`));
  const chips = el('div', 'chipsT');
  [0, 15, 20, 30, 45, 60].forEach(v => {
    const b = el('button', v === timeLimit() ? 'on' : '', v ? `${v} ${t('minutes')}` : t('off'));
    b.onclick = () => { store.set('timeLimit', v); chips.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); pop(); };
    chips.appendChild(b);
  });
  box.appendChild(chips);
  KIDS.forEach(k => box.appendChild(el('div', 'stat', `<span>${k.name} · ${t('today')}</span><b>${Math.round(usedSec(k) / 60)} ${t('minutes')}</b>`)));
  const c = el('button', 'opt txt', t('close')); c.onclick = () => m.remove(); box.appendChild(c);
  document.body.appendChild(m);
}
function breakTime() {
  if ($('breakOv')) return;
  const ov = el('div', '', `<div><div class="big">🌳🧃📚</div><h1>${t('breakT')}, ${kid.name}!</h1><p>${t('breakSub')}</p>
    <button type="button" class="home">🏠 ${t('home')}</button><button type="button" class="more">${t('more10')}</button></div>`);
  ov.id = 'breakOv';
  ov.querySelector('.home').onclick = () => { ov.remove(); show('home'); };
  ov.querySelector('.more').onclick = () => parentGate(() => { store.set(`extra_${kid.id}_${today()}`, extraMin(kid) + 10); ov.remove(); });
  document.body.appendChild(ov);
  say(`Time for a break, ${kid.name}!`, 2);
}
// count playing time every 15 s while a girl is playing (not on the home screen)
setInterval(() => {
  if (!kid || document.visibilityState !== 'visible' || !$('home').classList.contains('hidden') || $('breakOv')) return;
  store.set(`time_${kid.id}_${today()}`, usedSec(kid) + 15);
  const lim = timeLimit();
  if (lim && usedSec(kid) >= (lim + extraMin(kid)) * 60) breakTime();
}, 15000);

/* ──── Home screen: Parents button (photos, voice and birthday moved inside) */
const _renderHome3 = renderHome;
renderHome = function () {
  _renderHome3();
  if (!$('parentBtn')) {
    const b = el('button', 'parentbtn', ''); b.id = 'parentBtn'; b.type = 'button'; b.onclick = openParents;
    (document.querySelector('.homebtns') || $('home')).appendChild(b);
  }
  $('parentBtn').textContent = `👪 ${t('parents')}`;
};
renderHome();
