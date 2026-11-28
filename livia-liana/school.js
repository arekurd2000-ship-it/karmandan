/* ═══════════════════════════════════════════════════════════════
   🏫 Linked to school
   • 📒 Homework: a parent picks tonight's practice (book unit + tasks).
     The girls see a checklist; finishing it gives a teacher stamp and a 🎁 chest.
   • ✏️ Spelling words: the week's words from school — look, say, cover, write
     practice and a spelling test with a score.
   • 🗺️ Adventure map: the book units as islands on a path.
   • 📄 Report for the teacher (in the parents area).
   Uses helpers from index.html, english.js, skills.js, extras.js and rewards.js.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  homework:  ['ئەرکی ماڵەوە', 'الواجب', 'Homework'],
  hwNone:    ['ئەمڕۆ ئەرکی ماڵەوە نییە 🎈', 'لا يوجد واجب اليوم 🎈', 'No homework today 🎈'],
  hwAsk:     ['دایک یان باوک دەتوانن لە «دایک و باوک» ئەرک دابنێن', 'يمكن للوالدين تحديد الواجب من «الوالدان»', 'A grown-up can set homework in 👪 Parents'],
  hwDone:    ['ئەرکی ماڵەوە تەواو بوو!', 'انتهى الواجب!', 'Homework done!'],
  hwShow:    ['ئەمە نیشانی مامۆستاکەت بدە!', 'أريه لمعلّمتك!', 'Show this to your teacher!'],
  hwLeft:    ['ماوە', 'متبقٍّ', 'to go'],
  fromBook:  ['لە کتێبەکە:', 'من الكتاب:', 'From the book:'],
  stamps:    ['مۆرەکانی مامۆستا', 'أختام المعلّمة', 'Teacher stamps'],
  spelling:  ['ڕێنووسی هەفتە', 'كلمات الإملاء', 'Spelling words'],
  spellNone: ['هێشتا وشە نییە. دایک یان باوک دەتوانن وشەکانی قوتابخانە زیاد بکەن.', 'لا توجد كلمات بعد. يمكن للوالدين إضافة كلمات المدرسة.', 'No words yet. A grown-up can add this week\'s words from school in 👪 Parents.'],
  practise:  ['ڕاهێنان', 'تدريب', 'Practise'],
  practSub:  ['سەیر بکە، بڵێ، داپۆشە، بنووسە', 'انظري، قولي، غطّي، اكتبي', 'Look, say, cover, write'],
  spellTest: ['تاقیکردنەوەی ڕێنووس', 'اختبار الإملاء', 'Spelling test'],
  cover:     ['داپۆشە و بنووسە', 'غطّي واكتبي', 'Cover & write'],
  wordOf:    ['وشەی', 'الكلمة', 'Word'],
  lastTest:  ['دوایین تاقیکردنەوە', 'آخر اختبار', 'Last test'],
  allWords:  ['هەموو وشەکانت نووسی!', 'كتبتِ كل الكلمات!', 'You wrote all your words!'],
  map:       ['گەشتی دوورگەکان', 'خريطة المغامرة', 'Adventure'],
  locked:    ['سەرەتا دوورگەی پێشوو تەواو بکە 🔒', 'أكملي الجزيرة السابقة أولاً 🔒', 'Finish the island before first 🔒'],
  island:    ['دوورگە تەواو بوو!', 'اكتملت الجزيرة!', 'Island complete!'],
  castle:    ['قەڵای کۆتایی', 'القلعة الأخيرة', 'The last castle'],
  setHw:     ['دانانی ئەرکی ماڵەوە', 'تحديد الواجب', 'Set homework'],
  setSpell:  ['وشەکانی ڕێنووس', 'كلمات الإملاء', 'Spelling words'],
  spellHelp: ['وشەکان بە ئینگلیزی بنووسە، بە بۆشایی یان فاریزە جیایان بکەرەوە.', 'اكتب الكلمات بالإنجليزية، وافصل بينها بمسافة أو فاصلة.', 'Type the words in English, separated by spaces or commas.'],
  report:    ['ڕاپۆرت بۆ مامۆستا', 'تقرير للمعلّمة', 'Report for the teacher'],
  everyDay:  ['هەموو ڕۆژێک دووبارە بێتەوە', 'تكرار كل يوم', 'Repeat every day'],
  save:      ['پاشەکەوت', 'حفظ', 'Save'],
  clear:     ['سڕینەوە', 'مسح', 'Clear'],
  saved:     ['پاشەکەوت کرا', 'تم الحفظ', 'Saved'],
  both:      ['هەردووکیان', 'كلتاهما', 'Both'],
  share:     ['ناردن', 'مشاركة', 'Share'],
  print:     ['چاپکردن', 'طباعة', 'Print'],
  copied:    ['کۆپی کرا', 'تم النسخ', 'Copied'],
  tasksT:    ['چی بکەن؟', 'ماذا تفعلان؟', 'What to practise'],
  needSpell: ['سەرەتا وشەکانی ڕێنووس زیاد بکە', 'أضف كلمات الإملاء أولاً', 'Add spelling words first'],
  schoolAt:  ['یەکەی قوتابخانە (دوورگەکان تا ئێرە دەکرێنەوە)', 'وحدة المدرسة (تُفتح الجزر حتى هنا)', 'School unit (map islands open up to here)']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  .hwpill{display:inline-block;font-size:14px;font-weight:900;background:var(--me);color:#fff;border-radius:12px;padding:2px 8px;vertical-align:middle}
  .hwlist{display:grid;gap:10px;width:100%;max-width:480px}
  .hwtask{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:22px;background:var(--card);box-shadow:0 5px 0 var(--line);font-weight:800;font-size:19px;text-align:start}
  .hwtask i{font-style:normal;font-size:34px;flex:none}
  .hwtask span{flex:1}
  .hwtask small{display:block;font-size:13px;color:var(--muted)}
  .hwtask b{font-size:16px;color:var(--me);direction:ltr}
  .hwtask.done{background:#e6f8ec}
  .hwtask.done b{color:var(--ok)}
  .hwbar{width:100%;max-width:480px;height:14px;border-radius:7px;background:var(--line);overflow:hidden}
  .hwbar div{height:100%;background:var(--ok);border-radius:7px;transition:width .4s}
  .stamprow{font-size:28px;letter-spacing:2px;text-align:center;word-break:break-all}
  .stampOv{position:fixed;inset:0;z-index:50;background:rgba(40,25,55,.6);display:grid;place-items:center;padding:16px}
  .stampOv .paper{background:#fffdf5;border-radius:20px;padding:22px 18px;width:min(100%,360px);text-align:center;display:grid;gap:10px;box-shadow:0 20px 60px rgba(0,0,0,.35)}
  .stamp{width:170px;height:170px;margin:6px auto;border-radius:50%;border:7px double #e5484d;color:#e5484d;display:grid;place-items:center;
    font-weight:900;font-size:22px;line-height:1.15;transform:rotate(-14deg);animation:stampIn .45s cubic-bezier(.2,1.6,.4,1)}
  .stamp big{font-size:52px;display:block}
  @keyframes stampIn{from{transform:scale(2.4) rotate(-14deg);opacity:0}to{transform:scale(1) rotate(-14deg);opacity:1}}
  .wordchips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:ltr;max-width:480px}
  .wordchips button{padding:8px 14px;border-radius:16px;background:var(--card);box-shadow:0 3px 0 var(--line);font-size:20px;font-weight:800}
  .bigword{font-size:54px;font-weight:900;direction:ltr;letter-spacing:3px;color:var(--ink)}
  .typedw{min-height:64px;min-width:200px;padding:6px 16px;border-bottom:5px solid var(--me);font-size:42px;font-weight:900;direction:ltr;letter-spacing:4px;text-align:center;color:var(--me)}
  .typedw.ok{color:var(--ok);border-color:var(--ok)} .typedw.bad{color:var(--bad);border-color:var(--bad)}
  .kb .go{grid-column:1 / -1;background:var(--ok);color:#fff;font-size:26px}
  .answer{font-size:26px;font-weight:900;direction:ltr;color:var(--ok)}
  .mapwrap{position:relative;width:100%;max-width:460px;margin:0 auto;flex:none}
  .mapwrap svg{position:absolute;inset:0;width:100%;height:100%}
  .isle{position:absolute;transform:translate(-50%,-50%);display:grid;justify-items:center;gap:2px;width:120px}
  .isle .land{width:86px;height:86px;border-radius:50%;display:grid;place-items:center;font-size:44px;background:#bfe6a8;
    box-shadow:0 6px 0 #8cc46e,0 10px 18px rgba(0,0,0,.12);position:relative}
  .isle.done .land{background:#ffe08a;box-shadow:0 6px 0 #e6b84a,0 10px 18px rgba(0,0,0,.12)}
  .isle.locked .land{background:#dcd6e2;box-shadow:0 6px 0 #bfb6c8;filter:grayscale(.8);opacity:.75}
  .isle.now .land{animation:glow 1.6s ease-in-out infinite}
  @keyframes glow{50%{box-shadow:0 6px 0 #8cc46e,0 0 0 10px rgba(255,201,60,.45)}}
  .isle .lbl{font-size:13px;font-weight:900;background:var(--card);border-radius:10px;padding:1px 8px;box-shadow:0 2px 0 var(--line);white-space:nowrap}
  .isle .prog{width:70px;height:7px;border-radius:4px;background:rgba(0,0,0,.08);overflow:hidden}
  .isle .prog div{height:100%;background:var(--ok)}
  .isle .flag{position:absolute;top:-10px;right:-8px;font-size:26px}
  .isle .me{position:absolute;top:-44px;left:50%;transform:translateX(-50%);width:46px;height:46px;border-radius:50%;overflow:hidden;
    background:var(--me-soft);box-shadow:0 0 0 3px #fff,0 0 0 6px var(--me);display:grid;place-items:center;font-size:28px;animation:bob 1.2s ease-in-out infinite}
  .isle .me img{width:100%;height:100%;object-fit:cover}
  .isle .hwmark{position:absolute;bottom:-6px;left:-10px;font-size:24px}
  @keyframes bob{50%{transform:translateX(-50%) translateY(-6px)}}
  .modal textarea{width:100%;min-height:120px;border-radius:14px;border:2px solid var(--line);padding:10px;font:inherit;font-size:18px;direction:ltr;
    -webkit-user-select:text;user-select:text;background:#fff;color:var(--ink)}
  .taskrow{display:flex;align-items:center;gap:8px;background:var(--card);border-radius:14px;padding:6px 8px;box-shadow:0 2px 0 var(--line)}
  .taskrow .tog{flex:1;text-align:start;font-weight:800;font-size:16px;padding:6px;border-radius:10px}
  .taskrow.on .tog{color:var(--ok)}
  .taskrow.off{opacity:.55}
  .taskrow .step{display:flex;align-items:center;gap:6px;direction:ltr}
  .taskrow .step button{width:34px;height:34px;border-radius:50%;background:var(--bg);box-shadow:inset 0 0 0 2px var(--line);font-weight:900}
  .reportTxt{white-space:pre-wrap;text-align:start;font-size:15px;line-height:1.55;direction:ltr;background:#fff;border-radius:14px;padding:12px;-webkit-user-select:text;user-select:text}
  @media print{
    body.printing{overflow:visible;background:#fff}
    body.printing > *:not(.modal){display:none!important}
    body.printing .modal{position:static;background:none;padding:0}
    body.printing .modal .box{box-shadow:none;max-height:none;width:100%}
    body.printing .modal button,body.printing .modal .chipsT{display:none!important}
  }
</style>`);

/* ──── Small helpers */
const kidById = id => KIDS.find(k => k.id === id);
const resetBack = () => { const b = document.querySelector('#game [data-go]'); b.onclick = () => { pop(); show('menu'); }; };
function toast(text, ms = 1600) {
  const e = $('toast'); e.innerHTML = `<span style="display:block;font-size:19px;line-height:1.35;max-width:240px">${text}</span>`; e.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('show'), ms);
}
function whoChips(box, sel, onChange) {   // Livia · Liana · Both
  const c = el('div', 'chipsT');
  [[KIDS[0].id, KIDS[0].name], [KIDS[1].id, KIDS[1].name], ['both', t('both')]].forEach(([v, label]) => {
    const b = el('button', v === sel ? 'on' : '', label);
    b.onclick = () => { c.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); pop(); onChange(v); };
    c.appendChild(b);
  });
  box.appendChild(c);
}
const whoIds = v => v === 'both' ? KIDS.map(k => k.id) : [v];
const fmtDay = s => { const [y, m, d] = s.split('-').map(Number); return `${d} ${MONTHS[m - 1].slice(0, 3)}`; };

/* ═════════ ✏️ SPELLING WORDS ═════════ */
const spellWords = (id = kid.id) => store.get('spell_' + id, { words: [] }).words;
const spellTests = (id = kid.id) => store.get('spellTests_' + id, []);
const picOf = w => (ALL_WORDS.find(o => o.w === w) || {}).pic || '';

function startSpelling() {
  const st = screen(`✏️ ${t('spelling')}`); st.style.justifyContent = 'flex-start';
  const words = spellWords();
  if (!words.length) { st.append(el('div', 'pic', '✏️'), el('div', 'prompt', t('spellNone'))); resetBack(); return; }
  st.appendChild(el('div', 'note', '🔊'));
  const chips = el('div', 'wordchips');
  words.forEach(w => { const b = el('button', '', `${picOf(w)} ${w}`); b.onclick = () => sayEn(w); chips.appendChild(b); });
  st.appendChild(chips);
  const g = el('div', 'grid'); g.style.width = '100%'; g.style.maxWidth = '480px';
  const p = el('button', 'tile', `<i>👀✍️</i>${t('practise')}<small>${t('practSub')}</small>`); p.style.background = '#fff3d6';
  p.onclick = () => { pop(); streak = 0; spellPractice(0); };
  const tt = el('button', 'tile', `<i>📝</i>${t('spellTest')}`); tt.style.background = '#e3f4ff';
  tt.onclick = () => { pop(); spellTest(0, shuffle(words), []); };
  g.append(p, tt); st.appendChild(g);
  const last = spellTests().slice(-1)[0];
  if (last) st.appendChild(el('div', 'note', `${t('lastTest')}: ⭐ ${last.right} / ${last.total} · ${fmtDay(last.date)}`));
  resetBack();
}

// 👀 Look → 🙈 cover → ✍️ write (the classic school method)
function spellPractice(i, order) {
  const words = spellWords();
  order = order || shuffle(words.map((_, j) => j));
  const st = screen(`✏️ ${t('practise')}`);
  if (i >= words.length) {
    st.appendChild(el('div', 'result', `<div class="big">🏆✏️</div><b>${t('allWords')}</b>`));
    const b = el('button', 'opt txt', `🔁 ${t('again')}`); b.onclick = () => { pop(); spellPractice(0); }; st.appendChild(b);
    celebrate('✏️', t('great')); backTo(startSpelling); return;
  }
  const w = words[order[i]];
  st.appendChild(el('div', 'dots', words.map((_, k) => `<span class="${k < i ? 'done' : k === i ? 'now' : ''}"></span>`).join('')));
  if (picOf(w)) st.appendChild(el('div', 'pic', picOf(w)));
  const look = () => {
    area.innerHTML = '';
    const row = el('div', 'row'); row.append(el('div', 'bigword', w), speakBtn(w)); area.appendChild(row);
    const c = el('button', 'opt txt', `🙈 ${t('cover')}`); c.onclick = () => { pop(); write(); }; area.appendChild(c);
    sayEn(w);
  };
  const write = () => {
    area.innerHTML = '';
    const row = el('div', 'row'); row.appendChild(speakBtn(w));
    const peek = el('button', 'peek', '👀'); peek.onclick = () => { pop(); look(); }; row.appendChild(peek);
    area.appendChild(row);
    const [slots, kb] = keyboard(w, () => {
      noteHit(w); streak++; addStars(1); celebrate('✏️', t('great'));
      setTimeout(() => sayEn(w), 900); setTimeout(() => spellPractice(i + 1, order), 1800);
    });
    area.append(slots, kb);
  };
  const area = el('div', 'result'); area.style.width = '100%'; area.style.justifyItems = 'center';
  st.appendChild(area); look();
  backTo(startSpelling);
}

// 📝 Spelling test: hear the word, type it, then check. No hints.
function spellTest(i, order, res) {
  const st = screen(`📝 ${t('spellTest')}`);
  if (i >= order.length) {
    const right = res.filter(r => r.ok).length, total = order.length;
    const all = spellTests(); all.push({ date: today(), right, total, wrong: res.filter(r => !r.ok).map(r => r.w) });
    store.set('spellTests_' + kid.id, all.slice(-30));
    st.appendChild(el('div', 'result', `<div class="big">${right === total ? '🏆' : right >= total * 0.7 ? '🌟' : '💪'}</div><b>⭐ ${num(right)} / ${num(total)}</b>`));
    const wrongs = res.filter(r => !r.ok);
    if (wrongs.length) st.appendChild(el('div', 'wordchips', wrongs.map(r => `<button type="button" style="color:var(--ok)">${r.w}</button>`).join('')));
    st.querySelectorAll('.wordchips button').forEach(b => b.onclick = () => sayEn(b.textContent));
    const b = el('button', 'opt txt', `✏️ ${t('spelling')}`); b.onclick = () => { pop(); startSpelling(); }; st.appendChild(b);
    celebrate(right === total ? '🏆' : '⭐', t('great'), 1500);
    if (total >= 3 && right / total >= 0.8) setTimeout(() => openChest(), 1700);
    backTo(startSpelling); return;
  }
  const w = order[i];
  st.appendChild(el('div', 'note', `${t('wordOf')} ${num(i + 1)} / ${num(order.length)}`));
  const big = el('button', 'speak', '🔊'); big.style.width = big.style.height = '96px'; big.style.fontSize = '48px';
  big.onclick = () => sayEn(w); st.appendChild(big);
  if (!voiceOK()) st.appendChild(el('div', 'note', t('noVoice')));
  const out = el('div', 'typedw'); st.appendChild(out);
  const ans = el('div', 'answer'); st.appendChild(ans);
  const kb = el('div', 'kb'); let typed = '', locked = false;
  LETTERS.forEach(ch => { const b = el('button', '', ch); b.onclick = () => { if (locked || typed.length >= 14) return; typed += ch; out.textContent = typed; pop(); }; kb.appendChild(b); });
  const del = el('button', 'del', '⌫'); del.onclick = () => { if (locked) return; typed = typed.slice(0, -1); out.textContent = typed; pop(); };
  const go = el('button', 'go', '✓');
  go.onclick = () => {
    if (locked || !typed) return;
    locked = true;
    const ok = typed === w;
    res.push({ w, ok });
    if (ok) { out.classList.add('ok'); noteHit(w); addStars(1); yay(); }
    else { out.classList.add('bad'); noteMiss(w); wrong(); ans.textContent = '✓ ' + w; }
    setTimeout(() => sayEn(w), 400);
    setTimeout(() => spellTest(i + 1, order, res), ok ? 1300 : 2400);
  };
  kb.append(del, go); st.appendChild(kb);
  setTimeout(() => sayEn(w), 300);
  backTo(startSpelling);
}

/* ═════════ 📒 HOMEWORK ═════════ */
const HW_TASKS = {
  read:      { icon: '📖', n: 5, name: ['وشە بخوێنەوە', 'اقرئي الكلمة', 'Read words'],      fn: () => rWordPic() },
  find:      { icon: '🖼️', n: 5, name: ['وشەکە بدۆزەرەوە', 'اختاري الكلمة', 'Find the word'], fn: () => rPicWord() },
  listen:    { icon: '👂', n: 5, name: ['گوێ بگرە و وێنە', 'استمعي واختاري', 'Listen & pick'], fn: () => lWord() },
  spell:     { icon: '🧩', n: 3, name: ['ڕێنووس', 'التهجئة', 'Spell words'],                 fn: () => wSpell() },
  type:      { icon: '⌨️', n: 3, name: ['وشە بنووسە', 'اكتبي الكلمة', 'Type words'],          fn: () => wKeyboard() },
  hearspell: { icon: '🎧', n: 3, name: ['گوێ بگرە و بنووسە', 'استمعي واكتبي', 'Listen & spell'], fn: () => lSpell() },
  sounds:    { icon: '🔤', n: 5, name: ['یەکەم دەنگ', 'الصوت الأول', 'First sounds'],         fn: () => lFirst() },
  words:     { icon: '✏️', n: 0, name: ['ڕێنووسی هەفتە', 'كلمات الإملاء', 'Spelling words'],  fn: () => spellPractice(0) },
  story:     { icon: '📚', n: 1, name: ['چیرۆکی یەکە', 'قصة الوحدة', 'Unit story'],            fn: () => hwStory() },
  maths:     { icon: '🧮', n: 5, name: ['بیرکاری', 'الرياضيات', 'Maths'],                     fn: () => pick([mNumLine, mBigSmall, mTakeAway])() }
};
const HW_DEFAULT = { read: 5, listen: 5, spell: 3 };
let HWRUN = null;   // the homework task being played: { k, need, got, unit, done }

const hwOf = (id = kid.id) => store.get('hw_' + id, null);
const hwLog = (id = kid.id) => store.get('hwlog_' + id, []);
function hwFresh(id = kid.id) {   // "every day" homework starts again each morning
  const h = hwOf(id);
  if (h && h.daily && h.day !== today()) { h.day = today(); h.done = {}; h.finishedOn = null; store.set('hw_' + id, h); }
  return h;
}
const hwKeys = (h, id = kid.id) => Object.keys(h.tasks).filter(k => HW_TASKS[k] && (k !== 'words' || spellWords(id).length));
const hwNeed = (h, k, id = kid.id) => k === 'words' ? Math.max(1, spellWords(id).length) : h.tasks[k];
const hwComplete = (h, id = kid.id) => hwKeys(h, id).length > 0 && hwKeys(h, id).every(k => (h.done[k] || 0) >= hwNeed(h, k, id));
const unitName = n => n ? `${UNITS[n - 1].icon} ${t('unit')} ${num(n)} · ${UNITS[n - 1].name[L]}` : '';

function hwStory() {
  const h = hwOf(), s = STORIES.find(x => x.u === h.unit) || STORIES.find(x => !storyRead(x.u)) || STORIES[0];
  readStory(s, 0);
}

function startHomework() {
  HWRUN = null;
  const st = screen(`📒 ${t('homework')}`); st.style.justifyContent = 'flex-start';
  resetBack();
  const h = hwFresh();
  if (!h || !hwKeys(h).length) {
    st.append(el('div', 'pic', '🎈'), el('div', 'prompt', t('hwNone')), el('div', 'note', t('hwAsk')));
    stampRow(st); return;
  }
  if (h.unit) st.appendChild(el('div', 'prompt', unitName(h.unit)));
  const keys = hwKeys(h), doneN = keys.filter(k => (h.done[k] || 0) >= hwNeed(h, k)).length;
  const bar = el('div', 'hwbar', `<div style="width:${doneN / keys.length * 100}%"></div>`); st.appendChild(bar);
  const list = el('div', 'hwlist');
  keys.forEach(k => {
    const tk = HW_TASKS[k], need = hwNeed(h, k), got = Math.min(h.done[k] || 0, need), ok = got >= need;
    const b = el('button', 'hwtask' + (ok ? ' done' : ''), `<i>${tk.icon}</i><span>${tk.name[L]}<small>${ok ? '✅' : `${num(need - got)} ${t('hwLeft')}`}</small></span><b>${ok ? '✅' : `${num(got)} / ${num(need)}`}</b>`);
    b.onclick = () => { pop(); runTask(k); };
    list.appendChild(b);
  });
  st.appendChild(list);
  if (hwComplete(h)) st.appendChild(el('div', 'prompt', `✅ ${t('hwDone')}`));
  stampRow(st);
  if (store.get('hwParty_' + kid.id, false)) { store.set('hwParty_' + kid.id, false); setTimeout(stampParty, 300); }
}
function stampRow(st) {
  const log = hwLog().filter(d => d.slice(0, 7) === today().slice(0, 7));
  if (!log.length) return;
  st.appendChild(el('div', 'sec', `🏅 ${t('stamps')}`));
  st.appendChild(el('div', 'stamprow', '✅'.repeat(log.length)));
}
function runTask(k) {
  const h = hwFresh(), need = hwNeed(h, k), got = h.done[k] || 0;
  HWRUN = { k, need, got: got >= need ? need : got, unit: h.unit, done: got >= need };   // already done → play for fun
  streak = 0;
  HW_TASKS[k].fn();
  backTo(startHomework);
}
// Called after every star while a homework task is running
function hwStar() {
  if (!HWRUN || HWRUN.done || HWRUN.k === 'story') return;
  HWRUN.got++;
  const h = hwOf(); if (!h) return;
  h.done[HWRUN.k] = Math.max(h.done[HWRUN.k] || 0, HWRUN.got); store.set('hw_' + kid.id, h);
  const pill = document.querySelector('.hwpill'); if (pill) pill.textContent = `📒 ${num(Math.min(HWRUN.got, HWRUN.need))}/${num(HWRUN.need)}`;
  if (HWRUN.got >= HWRUN.need) taskFinished();
}
function taskFinished() {
  HWRUN.done = true;
  const h = hwOf();
  if (h && hwComplete(h) && h.finishedOn !== today()) {
    h.finishedOn = today(); store.set('hw_' + kid.id, h);
    const log = hwLog(); if (!log.includes(today())) { log.push(today()); store.set('hwlog_' + kid.id, log.slice(-120)); }
    store.set('hwParty_' + kid.id, true);
    feedTreat(3);
  }
  // stop the game's own "next question" and go back to the checklist
  _setTimeout(() => { NAV_EPOCH++; setTimeout(startHomework, 1700); }, 0);
}
// 🏅 Teacher stamp, then a 🎁 chest
function stampParty() {
  const ov = el('div', 'stampOv', `<div class="paper">
    <div style="font-size:20px;font-weight:900">${kid.name}</div>
    <div class="stamp"><div><big>✅</big>WELL<br>DONE!</div></div>
    <div style="font-weight:900;font-size:22px">${t('hwDone')}</div>
    <div class="note">${fmtDay(today())} · ${t('hwShow')}</div>
    <button class="opt txt" type="button" style="margin:auto">🎁</button></div>`);
  ov.querySelector('button').onclick = () => { ov.remove(); openChest(); };
  document.body.appendChild(ov);
  confetti(); tone([392, 523, 659, 784], 0.12, 'square'); say(t('hwDone'));
}

// While homework runs: words come from the homework unit, Back returns to the checklist,
// and the title shows how many are left.
const _wordPoolS = wordPool;
wordPool = function (maxLen = 8) {
  if (!HWRUN || !HWRUN.unit) return _wordPoolS(maxLen);
  const all = ALL_WORDS.filter(o => o.w.length <= maxLen), p = all.filter(o => o.unit === HWRUN.unit);
  return p.length >= 4 ? p : all;
};
const _backToS = backTo;
backTo = function (fn) { _backToS(HWRUN ? startHomework : fn); };
const _screenS = screen;
screen = function (title) {
  const st = _screenS(title);
  if (HWRUN) $('gTitle').insertAdjacentHTML('beforeend', ` <span class="hwpill">📒 ${HWRUN.done ? '✅' : `${num(HWRUN.got)}/${num(HWRUN.need)}`}</span>`);
  return st;
};
const _addStarsS = addStars;
addStars = function (n) { _addStarsS(n); hwStar(); };
const _storyQuizS = storyQuiz;
storyQuiz = function (s, i, right) {
  _storyQuizS(s, i, right);
  if (HWRUN && HWRUN.k === 'story' && !HWRUN.done && i >= s.qs.length) {
    HWRUN.got = 1; const h = hwOf(); h.done.story = 1; store.set('hw_' + kid.id, h); taskFinished();
  }
};

/* ═════════ 🗺️ ADVENTURE MAP ═════════ */
const ISLANDS = [{ n: 0, icon: '🔤', name: ['ئەلفوبێ', 'الحروف', 'Alphabet'] }, ...UNITS.map(u => ({ n: u.n, icon: u.icon, name: u.name }))];
const ISLAND_GOAL = 15;
function islandScore(n, id = kid.id) {
  const us = store.get(`u${n}_${id}`, 0);
  if (n === 0) return us + Math.floor(store.get('abc_' + id, []).length / 2);
  const learned = new Set(store.get('learned_' + id, []));
  return us + UNITS[n - 1].words.filter(w => learned.has(w[0])).length + (store.get(`story${n}_${id}`, false) ? 4 : 0);
}
const islandDone = (n, id) => islandScore(n, id) >= ISLAND_GOAL;
function mapState(id = kid.id) {
  const done = ISLANDS.map(is => islandDone(is.n, id));
  let cur = done.indexOf(false); if (cur < 0) cur = ISLANDS.length;
  const open = Math.max(cur, store.get('mapOpen_' + id, 0));   // the school unit set with homework opens islands too
  return { done, cur, open };
}

function startMap() {
  HWRUN = null;
  const st = screen(`🗺️ ${t('map')}`); st.style.justifyContent = 'flex-start';
  resetBack();
  const { done, cur, open } = mapState(), h = hwOf();
  const STEP = 132, rows = ISLANDS.length + 1, H = rows * STEP + 40;
  const pos = i => ({ x: i % 2 ? 72 : 28, y: 70 + i * STEP });
  const wrap = el('div', 'mapwrap'); wrap.style.height = H + 'px';
  let d = '';
  for (let i = 0; i < rows; i++) {
    const p = pos(i);
    if (!i) d = `M ${p.x} ${p.y}`;
    else { const q = pos(i - 1), my = (q.y + p.y) / 2; d += ` C ${q.x} ${my}, ${p.x} ${my}, ${p.x} ${p.y}`; }
  }
  wrap.innerHTML = `<svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#e6c9a8" stroke-width="10" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
  ISLANDS.forEach((is, i) => {
    const p = pos(i), locked = i > open, sc = Math.min(ISLAND_GOAL, islandScore(is.n));
    const cls = 'isle' + (done[i] ? ' done' : '') + (locked ? ' locked' : '') + (i === cur ? ' now' : '');
    const b = el('button', cls, `<div class="land">${locked ? '🔒' : is.icon}${done[i] ? '<span class="flag">⭐</span>' : ''}${h && h.unit === is.n && is.n ? '<span class="hwmark">📒</span>' : ''}${i === Math.min(cur, ISLANDS.length - 1) ? `<span class="me">${faceHTML(kid)}</span>` : ''}</div>
      <span class="lbl">${is.n ? `${t('unit')} ${num(is.n)}` : is.name[L]}</span><span class="prog"><div style="width:${sc / ISLAND_GOAL * 100}%"></div></span>`);
    b.style.left = p.x + '%'; b.style.top = p.y + 'px';
    b.onclick = () => {
      if (locked) { oops(); toast(t('locked')); return; }
      pop();
      if (is.n === 0) startAbc(true); else unitMenu(UNITS[is.n - 1]);
      backTo(startMap);
    };
    wrap.appendChild(b);
  });
  const end = pos(ISLANDS.length), all = cur >= ISLANDS.length;
  const c = el('div', 'isle' + (all ? ' done' : ' locked'), `<div class="land">🏰</div><span class="lbl">${t('castle')}</span>`);
  c.style.left = end.x + '%'; c.style.top = end.y + 'px'; wrap.appendChild(c);
  st.appendChild(wrap);
  // scroll to the island the girl is on
  setTimeout(() => { const s = $('game'); s.scrollTop = Math.max(0, pos(Math.min(cur, ISLANDS.length)).y - s.clientHeight / 2 + 60); }, 30);
  // a newly finished island → celebration + chest
  const seen = store.get('mapSeen_' + kid.id, []), fresh = ISLANDS.filter((is, i) => done[i] && !seen.includes(is.n));
  if (fresh.length) {
    store.set('mapSeen_' + kid.id, [...seen, ...fresh.map(is => is.n)]);
    setTimeout(() => { celebrate(fresh[0].icon, t('island'), 1600); setTimeout(openChest, 1700); }, 500);
  }
}

/* ═════════ 👪 PARENTS: set homework · spelling words · report ═════════ */
function parentModal(title) {
  const m = el('div', 'modal'), box = el('div', 'box'); m.appendChild(box);
  box.appendChild(el('h2', '', title));
  m.onclick = e => { if (e.target === m) m.remove(); };
  document.body.appendChild(m);
  return [m, box];
}

function showSetHomework() {
  const [m, box] = parentModal(`📒 ${t('setHw')}`);
  let who = 'both', unit = 0, tasks = {}, daily = false;
  const load = () => {
    const h = hwOf(whoIds(who)[0]);
    unit = h ? h.unit : 0; tasks = h ? { ...h.tasks } : { ...HW_DEFAULT }; daily = h ? !!h.daily : false;
  };
  load();
  whoChips(box, who, v => { who = v; load(); draw(); });
  const body = el('div', 'plist'); box.appendChild(body);
  const draw = () => {
    body.innerHTML = '';
    body.appendChild(el('div', 'note', `📚 ${t('schoolAt')}`));
    const uc = el('div', 'chipsT');
    [0, ...UNITS.map(u => u.n)].forEach(n => {
      const b = el('button', n === unit ? 'on' : '', n ? `${UNITS[n - 1].icon} ${n}` : t('all'));
      b.onclick = () => { unit = n; pop(); draw(); };
      uc.appendChild(b);
    });
    body.appendChild(uc);
    if (unit) body.appendChild(el('div', 'note', unitName(unit)));
    body.appendChild(el('div', 'note', `✅ ${t('tasksT')}`));
    const hasSpell = whoIds(who).some(id => spellWords(id).length);
    Object.entries(HW_TASKS).forEach(([k, tk]) => {
      const on = tasks[k] !== undefined, row = el('div', 'taskrow ' + (on ? 'on' : 'off'));
      const tog = el('button', 'tog', `${on ? '☑️' : '⬜'} ${tk.icon} ${tk.name[L]}`);
      tog.onclick = () => { if (on) delete tasks[k]; else tasks[k] = tk.n; pop(); draw(); };
      row.appendChild(tog);
      if (k === 'words') row.appendChild(el('span', 'note', hasSpell ? '' : t('needSpell')));
      else if (on && tk.n > 1) {
        const stp = el('div', 'step');
        const minus = el('button', '', '−'), plus = el('button', '', '+'), n = el('b', '', String(tasks[k]));
        minus.onclick = () => { tasks[k] = Math.max(1, tasks[k] - 1); n.textContent = tasks[k]; pop(); };
        plus.onclick = () => { tasks[k] = Math.min(20, tasks[k] + 1); n.textContent = tasks[k]; pop(); };
        stp.append(minus, n, plus); row.appendChild(stp);
      }
      body.appendChild(row);
    });
    const dl = el('button', 'taskrow ' + (daily ? 'on' : 'off'), `<span class="tog">${daily ? '☑️' : '⬜'} 🔁 ${t('everyDay')}</span>`);
    dl.onclick = () => { daily = !daily; pop(); draw(); };
    body.appendChild(dl);
  };
  draw();
  const save = el('button', 'opt txt', `💾 ${t('save')}`);
  save.onclick = () => {
    whoIds(who).forEach(id => {
      store.set('hw_' + id, { unit, tasks: { ...tasks }, daily, day: today(), set: today(), done: {}, finishedOn: null });
      if (unit) store.set('mapOpen_' + id, Math.max(store.get('mapOpen_' + id, 0), unit));
    });
    yay(); m.remove(); toast(`📒 ${t('saved')} ✅`);
  };
  const clr = el('button', 'opt txt', `🗑️ ${t('clear')}`); clr.style.boxShadow = 'none';
  clr.onclick = () => { whoIds(who).forEach(id => store.set('hw_' + id, null)); oops(); m.remove(); };
  const close = el('button', 'opt txt', t('close')); close.style.boxShadow = 'none'; close.onclick = () => m.remove();
  box.append(save, clr, close);
}

function showSetSpelling() {
  const [m, box] = parentModal(`✏️ ${t('setSpell')}`);
  let who = 'both';
  const ta = el('textarea'); ta.setAttribute('autocapitalize', 'none'); ta.setAttribute('autocorrect', 'off'); ta.spellcheck = false;
  const load = () => { ta.value = spellWords(whoIds(who)[0]).join(', '); };
  whoChips(box, who, v => { who = v; load(); });
  box.appendChild(el('div', 'note', t('spellHelp')));
  box.appendChild(ta); load();
  const ideas = el('div', 'note', `💡 ${t('units')}:`); box.appendChild(ideas);
  const uc = el('div', 'chipsT');
  UNITS.forEach(u => {
    const b = el('button', '', `${u.icon} ${u.n}`);
    b.onclick = () => { ta.value = ALL_WORDS.filter(o => o.unit === u.n).slice(0, 10).map(o => o.w).join(', '); pop(); };
    uc.appendChild(b);
  });
  box.appendChild(uc);
  const save = el('button', 'opt txt', `💾 ${t('save')}`);
  save.onclick = () => {
    const words = [...new Set(ta.value.toLowerCase().split(/[\s,;.،/]+/).map(w => w.replace(/[^a-z]/g, '')).filter(w => w.length >= 1 && w.length <= 14))].slice(0, 20);
    whoIds(who).forEach(id => store.set('spell_' + id, { words, set: today() }));
    yay(); m.remove(); toast(`✏️ ${t('saved')} ✅ (${words.length})`);
  };
  const close = el('button', 'opt txt', t('close')); close.style.boxShadow = 'none'; close.onclick = () => m.remove();
  box.append(save, close);
}

// 📄 A short, plain report a parent can show, send or print for the teacher
function reportText(k) {
  const id = k.id, days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(dayStr(d)); }
  const secs = days.map(d => store.get(`time_${id}_${d}`, 0)), practised = secs.filter(s => s >= 60).length;
  const mins = Math.round(secs.reduce((a, b) => a + b, 0) / 60);
  const log = hwLog(id), hwWeek = log.filter(d => days.includes(d)).length;
  const words = spellWords(id), tests = spellTests(id), last = tests.slice(-1)[0];
  const learned = store.get('learned_' + id, []).length;
  const missed = Object.entries(store.get('missed_' + id, {})).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x[0]);
  const stories = STORIES.filter(s => store.get(`story${s.u}_${id}`, false)).length;
  const isl = ISLANDS.filter(is => is.n).map(is => ({ n: is.n, sc: islandScore(is.n, id) }));
  const doneU = isl.filter(x => x.sc >= ISLAND_GOAL).map(x => x.n), startedU = isl.filter(x => x.sc > 0 && x.sc < ISLAND_GOAL).map(x => x.n);
  const daily = store.get('daily_' + id, { streak: 0 });
  const lines = [
    `${k.name} — learning report`,
    `Week: ${fmtDay(days[0])} – ${fmtDay(days[6])} ${days[6].slice(0, 4)}`,
    '',
    `• Practised on ${practised} of the last 7 days (${mins} minute${mins === 1 ? '' : 's'})`,
    `• Homework done: ${hwWeek} time${hwWeek === 1 ? '' : 's'} this week (${log.length} in total)`
  ];
  if (words.length) lines.push(`• Spelling words: ${words.join(', ')}`);
  if (last) lines.push(`• Last spelling test: ${last.right} / ${last.total} (${fmtDay(last.date)})${last.wrong.length ? ' — to practise: ' + last.wrong.join(', ') : ''}`);
  lines.push(`• English words learned: ${learned} of ${ALL_WORDS.length}`);
  if (missed.length) lines.push(`• Tricky words: ${missed.join(', ')}`);
  lines.push(`• Stories read: ${stories} of ${STORIES.length}`);
  lines.push(`• Book units finished: ${doneU.length ? doneU.join(', ') : 'none yet'}${startedU.length ? ` · working on: ${startedU.join(', ')}` : ''}`);
  if (daily.streak) lines.push(`• Daily challenge: ${daily.streak} days in a row`);
  lines.push('', 'From the Livia & Liana learning app');
  return lines.join('\n');
}
function showReport(sel = KIDS[0].id) {
  const [m, box] = parentModal(`📄 ${t('report')}`);
  const c = el('div', 'chipsT');
  KIDS.forEach(k => { const b = el('button', k.id === sel ? 'on' : '', k.name); b.onclick = () => { m.remove(); showReport(k.id); }; c.appendChild(b); });
  box.appendChild(c);
  const text = reportText(kidById(sel));
  box.appendChild(el('div', 'reportTxt', text.replace(/&/g, '&amp;').replace(/</g, '&lt;')));
  const share = el('button', 'opt txt', `📤 ${t('share')}`);
  share.onclick = async () => {
    try { if (navigator.share) { await navigator.share({ title: text.split('\n')[0], text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast(`📋 ${t('copied')}`); } catch (e) { toast('⚠️'); }
  };
  const print = el('button', 'opt txt', `🖨️ ${t('print')}`);
  print.onclick = () => { document.body.classList.add('printing'); setTimeout(() => { window.print(); document.body.classList.remove('printing'); }, 50); };
  const close = el('button', 'opt txt', t('close')); close.style.boxShadow = 'none'; close.onclick = () => m.remove();
  box.append(share, print, close);
}

/* ──── Menu: 📒 Homework and ✏️ Spelling tiles at the top, 🗺️ map after the daily challenge */
GAMES.splice(1, 0, { id: 'map', icon: '🗺️', bg: '#dff3ff', run: () => startMap() });
const _renderMenuS = renderMenu;
renderMenu = function () {
  HWRUN = null;
  _renderMenuS();
  const tiles = $('tiles');
  if (spellWords().length) {
    const s = el('button', 'tile', `<i>✏️</i>${t('spelling')}<span class="badge">${num(spellWords().length)} 🔤</span>`); s.style.background = '#fff3d6';
    s.onclick = () => { pop(); startSpelling(); }; tiles.prepend(s);
  }
  const h = hwFresh();
  if (h && hwKeys(h).length) {
    const keys = hwKeys(h), doneN = keys.filter(k => (h.done[k] || 0) >= hwNeed(h, k)).length, ok = doneN === keys.length;
    const b = el('button', 'tile', `<i>📒</i>${t('homework')}<span class="badge">${ok ? '✅' : `${num(doneN)} / ${num(keys.length)}`}</span>`);
    b.style.background = ok ? '#e6f8ec' : '#ffe08a'; b.style.boxShadow = ok ? '' : '0 0 0 4px var(--me), 0 6px 0 var(--line)';
    b.onclick = () => { pop(); startHomework(); }; tiles.prepend(b);
  }
};
