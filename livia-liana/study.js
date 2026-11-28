/* ═══════════════════════════════════════════════════════════════
   ✅ Did they study? — a simple daily check for parents.
   Every right and wrong answer is counted per girl per day (on this device only),
   with the games played and the words practised. In 👪 Parents › Did they study?
   a parent sees today at a glance, the last 14 days, and can tap any day.
   The home screen also shows a small 📒 / ✅ under each girl.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  studyCheck: ['ئایا خوێندیان؟', 'هل درستا؟', 'Did they study?'],
  studiedYes: ['ئەمڕۆ خوێندی ✅', 'درست اليوم ✅', 'Studied today ✅'],
  studiedBit: ['کەمێک خوێندی 🙂', 'درست قليلاً 🙂', 'Studied a little 🙂'],
  studiedNo:  ['هێشتا نەیخوێندووە ⏳', 'لم تدرس بعد ⏳', 'Not yet ⏳'],
  dayNone:    ['ئەو ڕۆژە هیچ نەخوێندرا', 'لم تدرس ذلك اليوم', 'No study that day'],
  rightT:     ['ڕاست', 'صحيح', 'right'],
  wrongT:     ['هەڵە', 'خطأ', 'wrong'],
  gamesT:     ['یارییەکان', 'الألعاب', 'Games played'],
  wordsPr:    ['وشەی ڕاهێنراو', 'كلمات تدربت عليها', 'Words practised'],
  days14:     ['١٤ ڕۆژی ڕابردوو', 'آخر ١٤ يوماً', 'Last 14 days'],
  ofDays:     ['ڕۆژ لە ٧ ڕۆژی ڕابردوو', 'أيام من آخر ٧', 'of the last 7 days'],
  hwNotSet:   ['ئەرک دانەنراوە', 'لا واجب', 'no homework set'],
  hwWait:     ['ئەرک تەواو نەبووە', 'الواجب لم ينتهِ', 'homework not finished']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  .kidhw{display:block;font-size:13px;font-weight:900;margin-top:2px}
  .stcard{background:var(--card);border-radius:20px;padding:12px 14px;display:grid;gap:8px;box-shadow:0 3px 0 var(--line)}
  .stcard h3{margin:0;display:flex;align-items:center;gap:8px;font-size:20px}
  .stcard h3 img{width:40px;height:40px;border-radius:50%;object-fit:cover}
  .stbig{font-size:20px;font-weight:900;text-align:center;padding:8px;border-radius:14px}
  .stbig.yes{background:#e6f8ec;color:#1f8a52} .stbig.bit{background:#fff4d6;color:#a87400} .stbig.no{background:#ffeaea;color:#c43c3c}
  .stnums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}
  .stnums div{background:var(--bg);border-radius:12px;padding:6px 2px;font-size:12px;font-weight:800;color:var(--muted)}
  .stnums b{display:block;font-size:20px;color:var(--ink)}
  .days{display:grid;grid-template-columns:repeat(14,1fr);gap:3px;direction:ltr}
  .days button{display:grid;justify-items:center;gap:2px;font-size:10px;font-weight:800;color:var(--muted);padding:2px 0;border-radius:8px}
  .days button.sel{background:var(--bg);box-shadow:inset 0 0 0 2px var(--ink)}
  .days i{width:16px;height:16px;border-radius:50%;background:#e4dde9;display:block}
  .days i.bit{background:#ffd36b} .days i.yes{background:#3cc47c} .days i.hw{box-shadow:0 0 0 2px #fff,0 0 0 4px #3cc47c}
  .stline{font-size:14px;font-weight:700;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
  .stline span{background:var(--bg);border-radius:10px;padding:2px 8px;direction:ltr}
</style>`);

/* ──── Counting what happens each day */
const actKey = (id, d = today()) => `act_${id}_${d}`;
const actOf = (id, d = today()) => store.get(actKey(id, d), { r: 0, w: 0, s: 0, g: {}, words: [] });
const gameName = () => (($('gTitle') && $('gTitle').textContent) || '').replace(/📒.*$/, '').trim() || '—';
function noteAct(id, fn) { const a = actOf(id); fn(a); store.set(actKey(id), a); }
const _addStarsA = addStars;
addStars = function (n) {
  _addStarsA(n);
  if (kid && n > 0) noteAct(kid.id, a => { a.r++; a.s += n; const g = gameName(); a.g[g] = (a.g[g] || 0) + 1; });
};
const _loseStarA = loseStar;
loseStar = function (n = 1, id = kid && kid.id) {
  if (id) noteAct(id, a => { a.w++; });
  return _loseStarA(n, id);
};
const _noteHitA = window.noteHit;
window.noteHit = c => { _noteHitA(c); const w = wordOf(c); if (kid && w && w.length > 1) noteAct(kid.id, a => { if (!a.words.includes(w)) a.words.push(w); a.words = a.words.slice(-60); }); };

// how much a day counts: yes = real study, bit = a little, '' = nothing
function dayLevel(id, d) {
  const a = actOf(id, d), mins = store.get(`time_${id}_${d}`, 0) / 60, hw = hwLog(id).includes(d);
  if (hw || a.r >= 10 || mins >= 10) return 'yes';
  if (a.r > 0 || mins >= 2) return 'bit';
  return '';
}

/* ──── 👪 Parents › Did they study? */
function showStudy(selDay = today()) {
  const [m, box] = parentModal(`✅ ${t('studyCheck')}`);
  const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({ s: dayStr(d), wd: 'SMTWTFS'[d.getDay()] }); }
  KIDS.forEach(k => {
    const a = actOf(k.id, selDay), mins = Math.round(store.get(`time_${k.id}_${selDay}`, 0) / 60), lvl = dayLevel(k.id, selDay);
    const isToday = selDay === today(), h = hwOf(k.id), hwDone = hwLog(k.id).includes(selDay);
    const hwTxt = hwDone ? `📒 ✅ ${t('hwDone')}` : (isToday && h ? `📒 ⏳ ${t('hwWait')}` : (isToday ? `📒 — ${t('hwNotSet')}` : ''));
    const test = spellTests(k.id).filter(x => x.date === selDay).slice(-1)[0];
    const week = days.slice(-7).filter(d => dayLevel(k.id, d.s) === 'yes').length;
    const games = Object.entries(a.g).sort((x, y) => y[1] - x[1]).slice(0, 8);
    const card = el('div', 'stcard');
    card.innerHTML = `<h3>${photoOf(k) ? `<img src="${photoOf(k)}" alt="">` : k.face} ${k.name}
        <small style="margin-inline-start:auto;font-size:13px;color:var(--muted)">${isToday ? t('today') : fmtDay(selDay)}</small></h3>
      <div class="stbig ${lvl || 'no'}">${lvl === 'yes' ? t('studiedYes') : lvl === 'bit' ? t('studiedBit') : isToday ? t('studiedNo') : t('dayNone')}</div>
      <div class="stnums"><div><b>${mins}</b>⏱️ ${t('minutes')}</div><div><b style="color:var(--ok)">${a.r}</b>✔️ ${t('rightT')}</div>
        <div><b style="color:var(--bad)">${a.w}</b>✖️ ${t('wrongT')}</div><div><b>${a.r + a.w ? Math.round(a.r / (a.r + a.w) * 100) : 0}%</b>🎯</div></div>
      ${hwTxt ? `<div class="stline">${hwTxt}</div>` : ''}
      ${test ? `<div class="stline">📝 ${t('spellTest')}: <b>${test.right}/${test.total}</b></div>` : ''}
      ${games.length ? `<div class="stline">🎮 ${t('gamesT')}: ${games.map(([g, n]) => `<span>${g} ×${n}</span>`).join('')}</div>` : ''}
      ${a.words.length ? `<div class="stline">🔤 ${t('wordsPr')}: ${a.words.slice(-20).map(w => `<span>${w}</span>`).join('')}</div>` : ''}
      <div class="note" style="text-align:start">📅 ${t('days14')} · ✅ ${week} ${t('ofDays')}</div>`;
    const strip = el('div', 'days');
    days.forEach(d => {
      const lv = dayLevel(k.id, d.s), b = el('button', d.s === selDay ? 'sel' : '', `<i class="${lv}${hwLog(k.id).includes(d.s) ? ' hw' : ''}"></i>${d.wd}`);
      b.title = fmtDay(d.s); b.onclick = () => { pop(); m.remove(); showStudy(d.s); };
      strip.appendChild(b);
    });
    card.appendChild(strip);
    box.appendChild(card);
  });
  box.appendChild(el('div', 'note', '🟢 = studied · 🟡 = a little · ⚪ = no · ◎ = homework done'));
  const c = el('button', 'opt txt', t('close')); c.style.boxShadow = 'none'; c.onclick = () => m.remove(); box.appendChild(c);
}

/* ──── Home screen: 📒 / ✅ under each girl, so a parent sees it at a glance */
const _renderHomeA = renderHome;
renderHome = function () {
  _renderHomeA();
  document.querySelectorAll('#kids .kid').forEach((b, i) => {
    const k = KIDS[i]; if (!k) return;
    const h = hwFresh(k.id), lv = dayLevel(k.id, today());
    let txt = '';
    if (h && Object.keys(h.tasks).length) txt = h.finishedOn === today() || hwLog(k.id).includes(today()) ? '📒 ✅' : '📒 ⏳';
    else if (lv) txt = lv === 'yes' ? '✅' : '🙂';
    if (txt) b.insertAdjacentHTML('beforeend', `<span class="kidhw">${txt}</span>`);
  });
};
renderHome();

/* ──── Teacher report: add right answers this week */
const _reportTextA = reportText;
reportText = function (k) {
  const lines = _reportTextA(k).split('\n');
  let r = 0, w = 0;
  for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); const a = actOf(k.id, dayStr(d)); r += a.r; w += a.w; }
  if (r + w) lines.splice(4, 0, `• Answers this week: ${r} right, ${w} wrong (${Math.round(r / (r + w) * 100)}% correct)`);
  return lines.join('\n');
};
