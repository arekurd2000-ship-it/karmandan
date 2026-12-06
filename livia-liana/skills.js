/* ═══════════════════════════════════════════════════════════════
   English by skill: 📖 Reading · ✏️ Writing · 👂 Listening
   Each skill has games for LETTERS and for WORDS.
   Words come from the book units (all units, or one chosen unit).
   Uses helpers from index.html and english.js.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  reading:    ['خوێندنەوە', 'القراءة', 'Reading'],
  writing:    ['نووسین', 'الكتابة', 'Writing'],
  listening:  ['گوێگرتن', 'الاستماع', 'Listening'],
  letters:    ['پیتەکان', 'الحروف', 'Letters'],
  wordsT:     ['وشەکان', 'الكلمات', 'Words'],
  units:      ['یەکەکانی کتێب', 'وحدات الكتاب', 'Book units'],
  all:        ['هەموو', 'الكل', 'All'],
  fromUnit:   ['وشەکان لە یەکەی:', 'كلمات من الوحدة:', 'Words from unit:'],
  bubbles:    ['تەقاندنی پیت', 'فقاعات الحروف', 'Letter bubbles'],
  popAll:     ['هەموو ئەم پیتە بتەقێنە:', 'افقعي كل حرف:', 'Pop every'],
  letterPic:  ['پیت و وێنە', 'الحرف والصورة', 'Letter & picture'],
  wordPic:    ['وشە بخوێنەوە', 'اقرئي الكلمة', 'Read the word'],
  picWord:    ['وشەکە بدۆزەرەوە', 'اختاري الكلمة', 'Find the word'],
  yesno:      ['بەڵێ یان نەخێر', 'نعم أو لا', 'Yes or no'],
  trace:      ['نووسینی پیت', 'كتابة الحرف', 'Trace letters'],
  missAbc:    ['پیتی ون', 'الحرف الناقص', 'Missing letter'],
  keyFirst:   ['یەکەم پیت بنووسە', 'اكتبي الحرف الأول', 'First letter'],
  missWord:   ['بۆشایی پڕبکەرەوە', 'املئي الفراغ', 'Fill the gap'],
  keyboard:   ['وشە بنووسە', 'اكتبي الكلمة', 'Type the word'],
  hearLetter: ['گوێ لە پیت بگرە', 'استمعي للحرف', 'Hear the letter'],
  hearFirst:  ['یەکەم دەنگ', 'الصوت الأول', 'First sound'],
  hearWord:   ['گوێ بگرە و وێنە', 'استمعي واختاري', 'Hear & pick'],
  hearSpell:  ['گوێ بگرە و بنووسە', 'استمعي واكتبي', 'Listen & spell'],
  hearQ:      ['گوێ لە پرسیار بگرە', 'استمعي للسؤال', 'Hear the question'],
  noVoice:    ['ئەم ئامێرە دەنگی ئینگلیزی نییە — 👀 دابگرە بۆ بینین', 'لا يوجد صوت إنجليزي — اضغطي 👀 للرؤية', 'No English voice on this device — tap 👀 to see it']
});

/* ──── Word pool from the book units (unique words, simple spelling) */
const ALL_WORDS = (() => {
  const seen = new Set(), out = [];
  UNITS.forEach(u => [...u.words, ...u.phonics].forEach(w => {
    if (/^[a-z]{2,8}$/.test(w[0]) && !seen.has(w[0])) { seen.add(w[0]); out.push({ w: w[0], pic: w[1], ckb: w[2], ar: w[3], unit: u.n }); }
  }));
  return out;
})();
const trW = o => L === 0 ? o.ckb : L === 1 ? o.ar : '';
const wordUnit = () => store.get('wordUnit_' + kid.id, 0);
function wordPool(maxLen = 8) {
  const u = wordUnit(), all = ALL_WORDS.filter(o => o.w.length <= maxLen);
  const p = u ? all.filter(o => o.unit === u) : all;
  return p.length >= 4 ? p : all;
}
// n other words whose pictures differ from the target and from each other
function distractors(pool, target, n) {
  const out = [], pics = new Set([target.pic]);
  for (const o of shuffle(pool)) { if (out.length >= n) break; if (o !== target && !pics.has(o.pic)) { pics.add(o.pic); out.push(o); } }
  return out;
}
const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');
const voiceOK = () => hasVoice('en') || !VOICES.length; // empty list = not loaded yet, don't warn

/* ──── Styles */
document.head.insertAdjacentHTML('beforeend', `<style>
  .skills{display:grid;gap:14px;width:100%;max-width:520px}
  .skill{display:flex;align-items:center;gap:16px;padding:18px 20px;border-radius:28px;font-size:24px;font-weight:900;box-shadow:0 6px 0 rgba(0,0,0,.08);text-align:start}
  .skill i{font-style:normal;font-size:54px}
  .skill small{display:block;font-size:14px;font-weight:700;opacity:.75}
  .skill:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.08)}
  .sec{width:100%;font-size:19px;font-weight:900;margin:8px 0 2px;display:flex;align-items:center;gap:8px}
  .chips{display:flex;gap:6px;overflow-x:auto;width:100%;padding:4px 2px 8px;direction:ltr}
  .chips button{flex:none;min-width:42px;height:42px;padding:0 10px;border-radius:21px;background:var(--card);box-shadow:0 3px 0 var(--line);font-weight:800;font-size:15px}
  .chips button.on{background:var(--me);color:#fff;box-shadow:none}
  .bubbles{position:relative;width:100%;max-width:420px;height:330px}
  .bub{position:absolute;width:74px;height:74px;border-radius:50%;font-size:38px;font-weight:900;color:var(--ink);direction:ltr;
    background:radial-gradient(circle at 30% 28%,#fff 0 12%,rgba(255,255,255,.6) 13%,var(--me-soft) 45%,var(--me) 100%);
    box-shadow:0 6px 14px -6px rgba(0,0,0,.3), inset 0 0 0 2px rgba(255,255,255,.6);animation:bob 3s ease-in-out infinite;transition:transform .25s,opacity .25s}
  .bub.popped{transform:scale(1.7);opacity:0;pointer-events:none;animation:none}
  .bub.bad{animation:shake .4s}
  @keyframes bob{50%{translate:0 -12px}}
  .hidden-text{filter:blur(9px);transition:filter .3s}
  .peek{font-size:22px;width:48px;height:48px;border-radius:50%;background:var(--card);box-shadow:0 3px 0 var(--line)}
  .gap{display:flex;gap:6px;direction:ltr;font-size:44px;font-weight:900}
  .gap span{min-width:46px;height:60px;border-radius:14px;background:var(--card);box-shadow:0 4px 0 var(--line);display:grid;place-items:center}
  .gap span.q{color:var(--me);background:var(--me-soft);box-shadow:inset 0 0 0 3px var(--me)}
  .kb{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;width:100%;max-width:440px;direction:ltr}
  .kb button{height:48px;border-radius:12px;background:var(--card);box-shadow:0 3px 0 var(--line);font-size:22px;font-weight:800}
  .kb button:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line)}
  .kb .del{grid-column:span 2;background:var(--me-soft)}
  .slots span.wrong{color:var(--bad);border-color:var(--bad)}
  .op-pic{font-size:52px}
  .note{font-size:13px;color:var(--muted);font-weight:700;text-align:center}
</style>`);

/* ──── Multiple choice with a streak 🔥 (bonus star every 5 in a row) */
let streak = 0;
function mc(options, correct, label, next, cls = '') {
  const box = el('div', 'opts' + (cls ? ' ' + cls : ''));
  let done = false;
  options.forEach(o => {
    const b = el('button', 'opt' + (cls.includes('col') ? ' txt' : ''), label(o));
    b.onclick = () => {
      if (done) return;
      if (o === correct) {
        done = true; b.classList.add('ok'); streak++; addStars(streak % 5 === 0 ? 2 : 1); window.noteHit?.(correct);
        celebrate(streak % 5 === 0 ? '🔥' : '⭐', streak >= 3 ? `${t('great')} 🔥${num(streak)}` : t('great'));
        setTimeout(next, 1400);
      } else { streak = 0; window.noteMiss?.(correct); b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); }
    };
    box.appendChild(b);
  });
  return box;
}
// Text hidden behind a blur for listening games (tap 👀 to peek)
function hiddenText(html) {
  const wrap = el('div', 'row');
  const txt = el('div', 'eng hidden-text', html);
  const peek = el('button', 'peek', '👀'); peek.onclick = () => txt.classList.toggle('hidden-text');
  wrap.appendChild(txt); wrap.appendChild(peek);
  return wrap;
}
function listenHeader(st, text) {
  const big = el('button', 'speak', '🔊'); big.style.width = big.style.height = '96px'; big.style.fontSize = '48px';
  big.onclick = () => sayEn(text);
  st.appendChild(big);
  st.appendChild(hiddenText(text));
  if (!voiceOK()) st.appendChild(el('div', 'note', t('noVoice')));
  setTimeout(() => sayEn(text), 300);
}

/* ──── English home: the three skills + book units */
const SKILLS = {
  reading: { icon: '📖', bg: '#e3f4ff',
    letters: [['bubbles', '🫧', rBubbles], ['letterPic', '🔤', rLetterPic], ['match', 'Aa', rMatch]],
    words:   [['wordPic', '📝', rWordPic], ['picWord', '🖼️', rPicWord], ['yesno', '✅', rYesNo]] },
  writing: { icon: '✏️', bg: '#fff3d6',
    letters: [['trace', '✍️', wTrace], ['missAbc', 'a_c', wMissAbc], ['keyFirst', '⌨️', wKeyFirst]],
    words:   [['spell', '🧩', wSpell], ['missWord', 'c_t', wMissWord], ['keyboard', '⌨️', wKeyboard]] },
  listening: { icon: '👂', bg: '#e6f8ec',
    letters: [['hearLetter', '🔊', lLetter], ['hearFirst', '🎧', lFirst]],
    words:   [['hearWord', '🖼️', lWord], ['hearSpell', '🧩', lSpell], ['hearQ', '💬', lQuestion]] }
};

function startEnglish() {
  const st = screen('📚 ' + t('english'));
  const box = el('div', 'skills');
  Object.entries(SKILLS).forEach(([k, s]) => {
    const b = el('button', 'skill', `<i>${s.icon}</i><span>${t(k)}<small>${t('letters')} · ${t('wordsT')}</small></span>`);
    b.style.background = s.bg; b.onclick = () => { pop(); skillMenu(k); };
    box.appendChild(b);
  });
  const me = el('button', 'skill', `<i>🙋</i><span>${t('aboutMe')}<small>${t('aboutSub')}</small></span>`);
  me.style.background = '#ffe9dc'; me.onclick = () => { pop(); streak = 0; aboutMe(); };
  box.appendChild(me);
  const sto = el('button', 'skill', `<i>📖</i><span>${t('stories')}<small>${t('storySub')}</small></span>`);
  sto.style.background = '#f3e8ff'; sto.onclick = () => { pop(); startStories(); };
  box.appendChild(sto);
  const u = el('button', 'skill', `<i>📚</i><span>${t('units')}<small>${t('unit')} ${num(1)}–${num(12)} · a–z</small></span>`);
  u.style.background = 'var(--me-soft)'; u.onclick = () => { pop(); startUnits(); };
  box.appendChild(u);
  st.appendChild(box);
}

function skillMenu(k) {
  const s = SKILLS[k], st = screen(`${s.icon} ${t(k)}`);
  st.style.justifyContent = 'flex-start';
  const tiles = list => {
    const g = el('div', 'grid'); g.style.width = '100%';
    list.forEach(([key, ic, fn]) => {
      const b = el('button', 'tile', `<i style="direction:ltr">${ic}</i>${t(key)}`); b.style.background = s.bg;
      b.onclick = () => { pop(); streak = 0; fn(); backTo(() => skillMenu(k)); };
      g.appendChild(b);
    });
    return g;
  };
  st.appendChild(el('div', 'sec', `🔤 ${t('letters')}`));
  st.appendChild(tiles(s.letters));
  st.appendChild(el('div', 'sec', `📝 ${t('wordsT')}`));
  st.appendChild(el('div', 'note', t('fromUnit')));
  const chips = el('div', 'chips');
  [0, ...UNITS.map(u => u.n)].forEach(n => {
    const c = el('button', n === wordUnit() ? 'on' : '', n ? `${UNITS[n - 1].icon} ${n}` : t('all'));
    c.onclick = () => { store.set('wordUnit_' + kid.id, n); pop(); chips.querySelectorAll('button').forEach(x => x.classList.remove('on')); c.classList.add('on'); };
    chips.appendChild(c);
  });
  st.appendChild(chips);
  st.appendChild(tiles(s.words));
  backTo(startEnglish);
}
// each game re-arms the back button to its skill menu
const again = (fn, k) => () => { fn(); backTo(() => skillMenu(k)); };

/* ═════════ 📖 READING ═════════ */
// Letter bubbles: pop every bubble with the target letter
function rBubbles() {
  const st = screen(`📖 ${t('bubbles')}`);
  const target = pick(LETTERS);
  st.appendChild(el('div', 'prompt', `${t('popAll')} <span class="eng" style="font-size:44px">${target}</span>`));
  const area = el('div', 'bubbles');
  const nT = 3, letters = shuffle([...Array(nT).fill(target), ...others(LETTERS, target, 6)]);
  const cells = shuffle([...Array(12).keys()]).slice(0, letters.length);
  let left = nT;
  letters.forEach((ch, i) => {
    const b = el('button', 'bub', ch), c = cells[i];
    b.style.left = `calc(${(c % 4) * 25}% + ${4 + rnd(10)}px)`; b.style.top = `${Math.floor(c / 4) * 105 + rnd(22)}px`;
    b.style.animationDelay = `-${Math.random() * 3}s`;
    b.onclick = () => {
      if (ch === target) {
        b.classList.add('popped'); tone([700 + rnd(300)], 0.07, 'square');
        if (--left === 0) { streak++; addStars(1); celebrate('🫧', t('great')); setTimeout(again(rBubbles, 'reading'), 1400); }
      } else { streak = 0; b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); }
    };
    area.appendChild(b);
  });
  st.appendChild(area);
}
// See a letter, pick the picture that starts with it
function rLetterPic() {
  const st = screen(`📖 ${t('letterPic')}`);
  const list = ALPHA.filter(a => a[0] !== 'x'), item = pick(list);
  st.appendChild(el('div', 'snd', `<span style="color:var(--me)">${item[0]}</span>`));
  st.appendChild(mc(shuffle([item, ...others(list, item, 2)]), item, a => `<span class="op-pic">${a[2]}</span>`, again(rLetterPic, 'reading')));
}
// Capital ↔ small letter
function rMatch() {
  const st = screen(`📖 ${t('match')}`);
  const l = pick(LETTERS), up = Math.random() < 0.5;
  st.appendChild(el('div', 'snd', `<span style="color:var(--me)">${up ? l.toUpperCase() : l}</span>`));
  st.appendChild(mc(shuffle([l, ...others(LETTERS, l, 2)]), l, x => `<span style="direction:ltr">${up ? x : x.toUpperCase()}</span>`, again(rMatch, 'reading')));
}
// Read a word (no sound), pick its picture
function rWordPic() {
  const st = screen(`📖 ${t('wordPic')}`);
  const pool = wordPool(), w = pick(pool);
  st.appendChild(el('div', 'eng', w.w));
  st.appendChild(mc(shuffle([w, ...distractors(pool, w, 3)]), w, o => `<span class="op-pic">${o.pic}</span>`, () => { sayEn(w.w); again(rWordPic, 'reading')(); }));
}
// See a picture, pick the right word
function rPicWord() {
  const st = screen(`📖 ${t('picWord')}`);
  const pool = wordPool(), w = pick(pool);
  st.appendChild(el('div', 'pic', w.pic));
  st.appendChild(mc(shuffle([w, ...distractors(pool, w, 2)]), w, o => o.w, again(rPicWord, 'reading'), 'col'));
}
// "Is it a …?" — read and answer yes or no (like the book's reading comprehension)
function rYesNo() {
  const st = screen(`📖 ${t('yesno')}`);
  const pool = wordPool(), w = pick(pool), yes = Math.random() < 0.5, shown = yes ? w : distractors(pool, w, 1)[0];
  st.appendChild(el('div', 'pic', shown.pic));
  st.appendChild(el('div', 'engq', `Is it ${an(w.w)} ${w.w}?`));
  st.appendChild(mc(['yes', 'no'], yes ? 'yes' : 'no', x => x, again(rYesNo, 'reading')));
}

/* ═════════ ✏️ WRITING ═════════ */
function wTrace() { traceBack = () => skillMenu('writing'); abcTrace(); }
// a b _ d — which letter is missing?
function wMissAbc() {
  const st = screen(`✏️ ${t('missAbc')}`);
  const s = rnd(23), seq = LETTERS.slice(s, s + 4), gap = 1 + rnd(3), ans = seq[gap];
  st.appendChild(el('div', 'gap', seq.map((c, i) => `<span class="${i === gap ? 'q' : ''}">${i === gap ? '?' : c}</span>`).join('')));
  st.appendChild(mc(shuffle([ans, ...others(LETTERS, ans, 2)]), ans, x => `<span style="direction:ltr">${x}</span>`, again(wMissAbc, 'writing')));
}
// On-screen keyboard (a–z in order) with answer slots
function keyboard(word, onDone) {
  const slots = el('div', 'slots'); [...word].forEach(() => slots.appendChild(el('span')));
  const kb = el('div', 'kb');
  let typed = '';
  const paint = () => [...slots.children].forEach((s, i) => { s.textContent = typed[i] || ''; s.classList.remove('wrong'); });
  LETTERS.forEach(ch => {
    const b = el('button', '', ch);
    b.onclick = () => {
      if (typed.length >= word.length) return;
      typed += ch; pop(); paint();
      if (typed.length === word.length) {
        if (typed === word) onDone();
        else {
          streak = 0; wrong();
          [...slots.children].forEach((s, i) => { if (typed[i] !== word[i]) s.classList.add('wrong'); });
          setTimeout(() => { typed = typed.slice(0, [...typed].findIndex((c, i) => c !== word[i])); paint(); }, 900);
        }
      }
    };
    kb.appendChild(b);
  });
  const del = el('button', 'del', '⌫'); del.onclick = () => { typed = typed.slice(0, -1); pop(); paint(); };
  kb.appendChild(del);
  return [slots, kb];
}
const win = (icon, word, nextFn, k) => { window.noteHit?.(word); streak++; addStars(1); celebrate(icon, t('great')); setTimeout(() => sayEn(word), 900); setTimeout(again(nextFn, k), 1800); };
// Picture → type its first letter
function wKeyFirst() {
  const st = screen(`✏️ ${t('keyFirst')}`);
  const item = pick(ALPHA.filter(a => a[0] !== 'x'));
  st.appendChild(el('div', 'pic', item[2]));
  st.appendChild(el('div', 'engq', `<span class="hlw">?</span>${item[1].slice(1)}`));
  const [slots, kb] = keyboard(item[0], () => win(item[2], item[1], wKeyFirst, 'writing'));
  st.appendChild(slots); st.appendChild(kb);
}
// Letter tiles: put the word in order
function spellTiles(st, word, onDone) {
  let pos = 0;
  const slots = el('div', 'slots'); [...word].forEach(() => slots.appendChild(el('span')));
  st.appendChild(slots);
  const tiles = el('div', 'opts'); tiles.style.direction = 'ltr';
  shuffle([...word]).forEach(ch => {
    const b = el('button', 'opt', ch); b.style.minWidth = b.style.height = '58px'; b.style.fontSize = '30px';
    b.onclick = () => {
      if (b.disabled) return;
      if (ch === word[pos]) { slots.children[pos].textContent = ch; pos++; b.disabled = true; b.style.visibility = 'hidden'; pop(); if (pos === word.length) onDone(); }
      else { streak = 0; b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); }
    };
    tiles.appendChild(b);
  });
  st.appendChild(tiles);
}
function wSpell() {
  const st = screen(`✏️ ${t('spell')}`);
  const w = pick(wordPool(7));
  st.appendChild(el('div', 'pic', w.pic));
  if (trW(w)) st.appendChild(el('div', 'note', trW(w)));
  spellTiles(st, w.w, () => win(w.pic, w.w, wSpell, 'writing'));
}
// c _ t — choose the missing letter (usually the vowel)
function wMissWord() {
  const st = screen(`✏️ ${t('missWord')}`);
  const w = pick(wordPool(6)), vowels = [...w.w].map((c, i) => 'aeiou'.includes(c) ? i : -1).filter(i => i >= 0);
  const gap = vowels.length ? pick(vowels) : rnd(w.w.length), ans = w.w[gap];
  st.appendChild(el('div', 'pic', w.pic));
  st.appendChild(el('div', 'gap', [...w.w].map((c, i) => `<span class="${i === gap ? 'q' : ''}">${i === gap ? '?' : c}</span>`).join('')));
  const pool = 'aeiou'.includes(ans) ? 'aeiou'.split('') : LETTERS;
  st.appendChild(mc(shuffle([ans, ...others(pool, ans, 2)]), ans, x => `<span style="direction:ltr">${x}</span>`, () => { sayEn(w.w); again(wMissWord, 'writing')(); }));
}
// Picture → type the whole word on the keyboard
function wKeyboard() {
  const st = screen(`✏️ ${t('keyboard')}`);
  const w = pick(wordPool(6));
  const top = el('div', 'row', `<div class="pic" style="min-height:0">${w.pic}</div>`); top.appendChild(speakBtn(w.w));
  st.appendChild(top);
  if (trW(w)) st.appendChild(el('div', 'note', trW(w)));
  const [slots, kb] = keyboard(w.w, () => win(w.pic, w.w, wKeyboard, 'writing'));
  st.appendChild(slots); st.appendChild(kb);
}

/* ═════════ 👂 LISTENING ═════════ */
// Hear a letter name → tap it
function lLetter() {
  const st = screen(`👂 ${t('hearLetter')}`);
  const l = pick(LETTERS);
  listenHeader(st, l);
  st.appendChild(mc(shuffle([l, ...others(LETTERS, l, 3)]), l, x => `<span style="direction:ltr">${x}</span>`, again(lLetter, 'listening')));
}
// Hear a word → which letter does it start with?
function lFirst() {
  const st = screen(`👂 ${t('hearFirst')}`);
  const list = ALPHA.filter(a => a[0] !== 'x'), item = pick(list);
  listenHeader(st, item[1]);
  st.appendChild(mc(shuffle([item, ...others(list, item, 2)]), item, a => `<span style="direction:ltr">${a[0]}</span>`, again(lFirst, 'listening')));
}
// Hear a word → pick the picture
function lWord() {
  const st = screen(`👂 ${t('hearWord')}`);
  const pool = wordPool(), w = pick(pool);
  listenHeader(st, w.w);
  st.appendChild(mc(shuffle([w, ...distractors(pool, w, 3)]), w, o => `<span class="op-pic">${o.pic}</span>`, again(lWord, 'listening')));
}
// Hear a word (no picture) → spell it with tiles
function lSpell() {
  const st = screen(`👂 ${t('hearSpell')}`);
  const w = pick(wordPool(6));
  listenHeader(st, w.w);
  spellTiles(st, w.w, () => { st.insertAdjacentHTML('beforeend', `<div class="pic">${w.pic}</div>`); win(w.pic, w.w, lSpell, 'listening'); });
}
// Hear a question from a book unit → choose the answer
function lQuestion() {
  const st = screen(`👂 ${t('hearQ')}`);
  const u = wordUnit() ? UNITS[wordUnit() - 1] : pick(UNITS), r = u.quiz();
  st.appendChild(el('div', 'pic', r.pic));
  listenHeader(st, r.q);
  st.appendChild(mc(r.opts, r.ans, o => o, () => { sayEn(r.after || r.ans); setTimeout(again(lQuestion, 'listening'), r.after ? 1600 : 400); }, 'col'));
}
