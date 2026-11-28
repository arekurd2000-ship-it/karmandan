/* ═══════════════════════════════════════════════════════════════
   More English: revision quizzes (like the book's Revision 1–4),
   🎤 Say it (speech recognition), sentence builder, blend it,
   📒 My words (picture dictionary of learned words).
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  revision:  ['پێداچوونەوە', 'المراجعة', 'Revision'],
  revSub:    ['وەک لاپەڕەکانی Revision ی کتێب', 'مثل صفحات المراجعة في الكتاب', "Like the book's Revision pages"],
  sayIt:     ['بیڵێ', 'قوليها', 'Say it'],
  sayItSub:  ['🎤 بە دەنگی بەرز بیڵێ', '🎤 قوليها بصوت عالٍ', '🎤 Say the word out loud'],
  tapMic:    ['🎤 دابگرە و بیڵێ', '🎤 اضغطي وقولي', '🎤 Tap and say it'],
  listeningNow: ['👂 گوێ دەگرم…', '👂 أستمع…', '👂 Listening…'],
  heard:     ['بیستم:', 'سمعت:', 'I heard:'],
  noMic:     ['ئەم ئامێرە ناتوانێت گوێ بگرێت. Chrome لە Android یان Safari لە iPhone تاقی بکەرەوە، و ڕێگە بە مایکرۆفۆن بدە.', 'لا يستطيع هذا الجهاز الاستماع. جربي Chrome على Android أو Safari على iPhone واسمحي بالميكروفون.', "This device can't listen. Try Chrome on Android or Safari on iPhone, and allow the microphone."],
  sentence:  ['ڕستە دروست بکە', 'رتّبي الجملة', 'Build the sentence'],
  blend:     ['پیتەکان بەیەکەوە بلکێنە', 'ادمجي الحروف', 'Blend it'],
  myWords:   ['وشەکانم', 'كلماتي', 'My words'],
  myWordsSub:['فەرهەنگی وێنەدار', 'قاموس مصوّر', 'Picture dictionary'],
  learned:   ['فێربوویت', 'تعلّمتِ', 'learned'],
  best:      ['باشترین', 'الأفضل', 'best']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  .mic{width:120px;height:120px;border-radius:50%;font-size:56px;background:var(--me);color:#fff;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .mic.on{animation:pulse 1s ease-in-out infinite}
  @keyframes pulse{50%{transform:scale(1.08);box-shadow:0 0 0 14px var(--me-soft)}}
  .builder{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:58px;width:100%;max-width:520px;padding:8px;border-radius:18px;background:var(--card);box-shadow:inset 0 0 0 3px var(--line);direction:ltr}
  .builder span{padding:8px 12px;border-radius:12px;background:var(--me);color:#fff;font-size:22px;font-weight:800}
  .wtiles{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:ltr}
  .wtiles button{padding:10px 14px;border-radius:14px;background:var(--card);box-shadow:0 4px 0 var(--line);font-size:22px;font-weight:800}
  .blendbox{display:flex;gap:4px;direction:ltr;font-size:54px;font-weight:900;color:var(--me)}
  .blendbox span{display:inline-block;transition:margin .6s ease;margin:0 26px}
  .blendbox.join span{margin:0 1px}
  .dict h3{margin:14px 0 6px;font-size:20px;color:var(--me);direction:ltr;text-align:left}
  .dict .words{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))}
  .word.locked{opacity:.35;filter:grayscale(1)}
</style>`);

/* ──── Learned / missed words (used by My words and the parent progress page) */
const wordOf = c => typeof c === 'string' ? c : c && c.w ? c.w : Array.isArray(c) && typeof c[0] === 'string' ? c[0] : null;
window.noteHit = c => { const w = wordOf(c); if (!w || !kid || w.length < 2) return; const s = new Set(store.get('learned_' + kid.id, [])); if (!s.has(w)) { s.add(w); store.set('learned_' + kid.id, [...s]); } };
window.noteMiss = c => { const w = wordOf(c); if (!w || !kid || w.length < 2) return; const m = store.get('missed_' + kid.id, {}); m[w] = (m[w] || 0) + 1; store.set('missed_' + kid.id, m); };

/* ──── 📝 Revision quizzes */
const REVISIONS = [{ n: 1, units: [1, 2, 3], icon: '🧸🎒🚌' }, { n: 2, units: [4, 5, 6], icon: '😀🍭🌳' }, { n: 3, units: [7, 8, 9], icon: '🏠👨‍👩‍👧🍇' }, { n: 4, units: [10, 11, 12], icon: '🚀🌦️🎉' }];
function startRevision() {
  const st = screen(`📝 ${t('revision')}`);
  const g = el('div', 'grid'); g.style.width = '100%';
  REVISIONS.forEach(r => {
    const best = store.get(`rev${r.n}_${kid.id}`, null);
    const b = el('button', 'tile', `<i>${r.icon}</i>${t('revision')} ${num(r.n)}<small>${t('unit')} ${r.units.map(num).join(' · ')}</small>${best !== null ? `<small>🏆 ${t('best')} ${num(best)}/${num(8)}</small>` : ''}`);
    b.style.background = 'var(--card)'; b.onclick = () => { pop(); runRevision(r, 0, 0); };
    g.appendChild(b);
  });
  st.appendChild(g);
  backTo(startEnglish);
}
function runRevision(r, i, score) {
  const N = 8, st = screen(`📝 ${t('revision')} ${num(r.n)}`);
  if (i >= N) {
    const best = Math.max(score, store.get(`rev${r.n}_${kid.id}`, 0)); store.set(`rev${r.n}_${kid.id}`, best); addStars(5);
    st.appendChild(el('div', 'result', `<div class="big">${score >= 7 ? '🏆' : score >= 5 ? '🌟' : '👏'}</div><b>${num(score)} / ${num(N)}</b><div class="note">⭐ +${num(5)}</div>`));
    celebrate('🏆', t('great')); backTo(startRevision); return;
  }
  st.appendChild(el('div', 'dots', Array.from({ length: N }, (_, k) => `<span class="${k < i ? 'done' : k === i ? 'now' : ''}"></span>`).join('')));
  const u = UNITS[pick(r.units) - 1];
  let q;
  if (i % 2 === 0) { const x = u.quiz(); q = { pic: x.pic, hearText: x.q, text: `<span style="font-size:24px;color:var(--ink)">${x.q}</span>`, opts: x.opts.map(o => ({ key: o, html: o })), ans: x.ans, wide: true, col: true, after: x.after || x.ans }; }
  else {
    const pool = ALL_WORDS.filter(o => r.units.includes(o.unit)), w = pick(pool);
    q = { hear: w.w, opts: shuffle([w, ...distractors(pool, w, 2)]).map(o => ({ key: o.w, html: `<span class="op-pic">${o.pic}</span>` })), ans: w.w };
  }
  let tries = 0, done = false;
  st.appendChild(renderQ(q, (ok, b) => {
    if (done) return;
    if (!ok) { tries++; b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); return; }
    done = true; b.classList.add('ok'); yay();
    if (q.after) sayEn(q.after);
    setTimeout(() => runRevision(r, i + 1, score + (tries ? 0 : 1)), q.after ? 2000 : 900);
  }));
  setTimeout(() => sayEn(q.hear || q.hearText), 300);
  backTo(startRevision);
}

/* ──── 🎤 Say it */
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
function startSayIt() {
  const st = screen(`🎤 ${t('sayIt')}`);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const w = pick(wordPool(8));
  st.appendChild(el('div', 'pic', w.pic));
  const row = el('div', 'row', `<span class="eng">${w.w}</span>`); row.appendChild(speakBtn(w.w)); st.appendChild(row);
  if (!SR) { st.appendChild(el('div', 'note', t('noMic'))); backTo(startEnglish); return; }
  const mic = el('button', 'mic', '🎤'), msg = el('div', 'prompt', t('tapMic')), skip = el('button', 'round', '➡️');
  st.appendChild(mic); st.appendChild(msg); st.appendChild(skip);
  skip.onclick = () => { pop(); startSayIt(); };
  mic.onclick = () => {
    try { speechSynthesis.cancel(); } catch (e) {}
    const rec = new SR(); rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 5;
    mic.classList.add('on'); msg.textContent = t('listeningNow');
    rec.onresult = e => {
      const alts = [...e.results[0]].map(a => a.transcript.toLowerCase().trim());
      const ok = alts.some(a => a.split(/\s+/).some(tok => { tok = tok.replace(/[^a-z]/g, ''); return tok === w.w || lev(tok, w.w) <= (w.w.length > 4 ? 2 : 1); }));
      mic.classList.remove('on');
      if (ok) { noteHit(w); streak++; addStars(1); celebrate('🎤', t('great')); setTimeout(startSayIt, 1600); }
      else { noteMiss(w); oops(); msg.innerHTML = `${t('heard')} <b style="direction:ltr">"${alts[0] || '…'}"</b><br>${t('tryAgain')} 🙂`; setTimeout(() => sayEn(w.w), 500); }
    };
    rec.onerror = () => { mic.classList.remove('on'); msg.innerHTML = t('noMic'); };
    rec.onend = () => mic.classList.remove('on');
    try { rec.start(); } catch (e) { mic.classList.remove('on'); msg.textContent = t('noMic'); }
  };
  sayEn(w.w);
  backTo(startEnglish);
}

/* ──── 🧱 Sentence builder (Writing · Words) */
function sentencePool() {
  const fromStories = STORIES.flatMap(s => s.pages.map(([p, txt]) => [p, fill(txt)])).filter(([, s]) => { const n = s.split(' ').length; return n >= 3 && n <= 7 && !/[!?].+/.test(s.slice(0, -1)); });
  return fromStories.filter(([, s]) => (s.match(/\./g) || []).length <= 1);
}
function wSentence() {
  const st = screen(`✏️ ${t('sentence')}`);
  const [pic, sent] = pick(sentencePool()), words = sent.split(' ');
  st.appendChild(el('div', 'pic', pic));
  const target = el('div', 'builder'); st.appendChild(target);
  const tiles = el('div', 'wtiles'); let pos = 0;
  shuffle(words.map((w, i) => ({ w, i }))).forEach(o => {
    const b = el('button', '', o.w);
    b.onclick = () => {
      if (o.w === words[pos]) {
        target.appendChild(el('span', '', o.w)); b.remove(); pos++; pop();
        if (pos === words.length) { streak++; addStars(1); celebrate('🧱', t('great')); setTimeout(() => sayEn(sent), 800); setTimeout(again(wSentence, 'writing'), 2600); }
      } else { streak = 0; b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); }
    };
    tiles.appendChild(b);
  });
  st.appendChild(tiles);
  const hint = speakBtn(sent); st.appendChild(hint);
}

/* ──── 🔤 Blend it (Reading · Words): letters slide together, read the word */
function rBlend() {
  const st = screen(`📖 ${t('blend')}`);
  const pool = UNITS.flatMap(u => u.phonics.map(p => ({ w: p[0], pic: p[1] }))).filter(o => /^[a-z]{3,4}$/.test(o.w));
  const w = pick(pool), opts = shuffle([w, ...shuffle(pool.filter(o => o.pic !== w.pic)).slice(0, 2)]);
  const box = el('div', 'blendbox', [...w.w].map(c => `<span>${c}</span>`).join(''));
  st.appendChild(box);
  [...box.children].forEach((s, i) => setTimeout(() => { s.style.color = 'var(--ink)'; pop(); setTimeout(() => s.style.color = '', 350); }, 400 + i * 550));
  setTimeout(() => box.classList.add('join'), 500 + w.w.length * 550);
  st.appendChild(mc(opts, w, o => `<span class="op-pic">${o.pic}</span>`, () => { sayEn(w.w); again(rBlend, 'reading')(); }));
}

SKILLS.reading.words.push(['blend', 'c·a·t', rBlend]);
SKILLS.writing.words.push(['sentence', '🧱', wSentence]);

/* ──── 📒 My words: picture dictionary */
function startDictionary() {
  const st = screen(`📒 ${t('myWords')}`); st.style.justifyContent = 'flex-start';
  const learned = new Set(store.get('learned_' + kid.id, []));
  const all = [...ALL_WORDS].sort((a, b) => a.w.localeCompare(b.w));
  st.appendChild(el('div', 'prompt', `⭐ ${num(all.filter(o => learned.has(o.w)).length)} / ${num(all.length)} ${t('learned')}`));
  const dict = el('div', 'dict'); dict.style.width = '100%';
  let cur = '', grid;
  all.forEach(o => {
    if (o.w[0] !== cur) { cur = o.w[0]; dict.appendChild(el('h3', '', cur.toUpperCase() + cur)); grid = el('div', 'words'); dict.appendChild(grid); }
    const has = learned.has(o.w);
    const b = el('button', 'word' + (has ? '' : ' locked'), `<i>${o.pic}</i><b>${has ? o.w : '?'}</b>`);
    b.onclick = () => { pop(); sayEn(o.w); if (!has) { b.querySelector('b').textContent = o.w; } };
    grid.appendChild(b);
  });
  st.appendChild(dict);
  backTo(startEnglish);
}

/* ──── Add the new tiles to the English home */
const _startEnglish2 = startEnglish;
startEnglish = function () {
  _startEnglish2();
  const box = document.querySelector('#stage .skills'); if (!box) return;
  [['revision', 'revSub', '📝', '#e6f8ec', startRevision], ['sayIt', 'sayItSub', '🎤', '#ffe3ee', startSayIt], ['myWords', 'myWordsSub', '📒', '#fff3d6', startDictionary]].forEach(([k, sub, ic, bg, fn]) => {
    const b = el('button', 'skill', `<i>${ic}</i><span>${t(k)}<small>${t(sub)}</small></span>`); b.style.background = bg;
    b.onclick = () => { pop(); streak = 0; fn(); };
    box.appendChild(b);
  });
};
