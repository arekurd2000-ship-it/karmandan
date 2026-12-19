/* ═══════════════════════════════════════════════════════════════
   🔤 Words only — the owner asked to keep just word learning and word
   writing tests. This file (loaded last) replaces the menu with word
   activities. The other games' code is still in the app, only hidden
   from the menu, so they can come back by deleting this file.
   Words: every word of the 3 exam books (WT_ALL + WT_PHRASES in exam.js),
   grouped small / middle / long / greetings (WT_GROUPS).
   Results use the exam saving: right/wrong per word (noteHit/noteMiss),
   wrong answers go into exmiss_<id> for 🔁 My mistakes.
   ═══════════════════════════════════════════════════════════════ */

document.head.insertAdjacentHTML('beforeend', `<style>
  .wgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:520px}
  .wgrid .tile{min-height:120px}
  .wgrid .tile small{display:block;font-size:13px;font-weight:700;color:var(--muted);margin-top:2px}
  .wgrid .wide{grid-column:1/-1;min-height:84px}
  .wcard{background:#fff;border-radius:28px;box-shadow:0 6px 0 var(--line);padding:18px 24px;display:grid;justify-items:center;gap:6px;width:min(100%,360px)}
  .wcard .pic{font-size:110px;min-height:0;line-height:1.1}
  .wcard .ww{font-size:46px;font-weight:900;color:var(--me);direction:ltr;letter-spacing:2px;text-align:center}
  .wcard .ww span{display:inline-block}
  .wcard .ww span.lit{transform:scale(1.3);color:var(--ok)}
  .wrow{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
  .wgap{display:inline-block;min-width:34px;border-bottom:5px solid var(--me);color:transparent}
  .whidden{font-size:40px;font-weight:900;color:var(--muted);letter-spacing:6px;direction:ltr}
  .home .racebtn,#raceBtn{display:none!important}
</style>`);

Object.assign(T, { words: ['وشەکان', 'الكلمات', 'My words'] });

/* ──── Every word with a picture */
const WPIC = (() => {
  const m = {};
  const put = (w, p) => { if (w && p && !m[w]) m[w] = p; };
  ALL_WORDS.forEach(o => put(o.w, o.pic));
  PHW.forEach(o => put(o.w, o.pic));
  Object.entries(U3N).forEach(([w, p]) => put(w, p));
  PPL.forEach(o => put(o.w, o.pic));
  Object.entries(FEEL).forEach(([w, p]) => put(w, p));
  [...SHORT.i, ...SHORT.o].forEach(([w, p]) => put(w, p));
  Object.entries({
    'good morning': '🌅', 'good afternoon': '🌞', 'good night': '🌙', hello: '👋', goodbye: '👋', 'thank you': '🙏', 'how are you': '🙂❓',
    'very well': '😀', red: '🟥', blue: '🟦', pink: '🩷', grey: '🩶', brown: '🟫', black: '⬛', green: '🟩', white: '⬜', yellow: '🟨',
    purple: '🟪', orange: '🍊', big: '🐘', small: '🐭', fast: '🏎️', slow: '🐢', new: '✨', old: '👴', long: '🐍', thin: '🥢', fat: '🐷',
    short: '📏', snake: '🐍', fish: '🐟', balloon: '🎈', kitten: '🐈', hat: '🎩', mum: '👩', dad: '👨', man: '👨', pretty: '🌷',
    funny: '🤪', happy: '😀', sad: '😢', yes: '👍', no: '👎', he: '👦', she: '👧', it: '📦', boy: '👦', girl: '👧', egg: '🥚',
    apple: '🍎', insect: '🐞', umbrella: '☂️', motorbike: '🏍️', princess: '👸', clown: '🤡', wig: '💇', fig: '🟣', tin: '🥫', bin: '🗑️'
  }).forEach(([w, p]) => put(w, p));
  return m;
})();
const WGROUPS = { all: { icon: '🎲', name: 'All the words', sub: 'small → long → greetings' }, ...WT_GROUPS };
const wList = g => g === 'all' ? [...WT_ALL, ...WT_PHRASES] : [...WT_GROUPS[g].words];
const wTitle = s => `🔤 ${s}`;
const spellOut = w => [...w].filter(c => c !== ' ').join(', ');

/* ──── Question makers: one per way of writing a word (plain data, like the exam questions) */
const LETTER_OPTS = 'abcdefghijklmnopqrstuvwxyz'.split('');
function misspell(w) {
  const V = 'aeiou', i = rnd(w.length), kind = rnd(3);
  if (w[i] === ' ') return misspell(w);
  if (kind === 0 && i < w.length - 1 && w[i + 1] !== ' ' && w[i] !== w[i + 1]) return w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2);
  if (kind === 1) return w.slice(0, i) + w[i] + w.slice(i);                       // a double letter
  const pool = V.includes(w[i]) ? V : 'bcdfghklmnprstvwz';
  return w.slice(0, i) + pick([...pool].filter(c => c !== w[i])) + w.slice(i + 1);   // a wrong letter
}
const WMODES = [
  { id: 'learn', icon: '📖', name: 'Learn the words', sub: 'Look · listen · spell', bg: '#e0f7f4' },
  { id: 'listen', icon: '👂', name: 'Listen and write', sub: 'Hear it, write it', bg: '#e6f8ec',
    q: w => ({ type: 'type', listen: true, say: w, ins: 'Listen and write.', ans: w }) },
  { id: 'pic', icon: '🖼️', name: 'Look and write', sub: 'Write the picture', bg: '#e3f4ff', needPic: true,
    q: w => ({ type: 'type', ins: 'Look at the picture. Write the word.', html: `<div class="pic">${WPIC[w]}</div>`, ans: w, after: w }) },
  { id: 'cover', icon: '🙈', name: 'Look, cover, write', sub: 'Remember it, write it', bg: '#fff3d6',
    q: w => ({ type: 'type', cover: true, ins: 'Write the word.', html: `<div class="whidden">${w.replace(/[a-z]/g, '?')}</div>`, ans: w, after: w }) },
  { id: 'gap', icon: '🔡', name: 'Missing letter', sub: 'Which letter is missing?', bg: '#ffe3ee',
    q: w => {
      const idx = [...w].map((c, i) => i).filter(i => w[i] !== ' '), vow = idx.filter(i => 'aeiou'.includes(w[i]));
      const i = vow.length && Math.random() < 0.6 ? pick(vow) : pick(idx), ans = w[i];
      const shown = [...w].map((c, k) => k === i ? '<span class="wgap">_</span>' : c === ' ' ? '&nbsp;' : c).join('');
      return { type: 'mc', listen: true, say: w, ins: 'Which letter is missing?', html: `${WPIC[w] ? `<div class="pic">${WPIC[w]}</div>` : ''}<div class="eng" style="direction:ltr">${shown}</div>`,
        opts: shuffle([ans, ...pickN(LETTER_OPTS.filter(c => c !== ans), 2)]), ans, after: w };
    } },
  { id: 'jumble', icon: '🧩', name: 'Mixed-up letters', sub: 'Put the letters in order', bg: '#ece8ff',
    q: w => {
      const letters = [...w.replace(/ /g, '')];
      let tiles; do tiles = shuffle([...letters]); while (letters.length > 1 && tiles.join('') === letters.join(''));
      return { type: 'build', listen: true, say: w, ins: 'Put the letters in order.', html: WPIC[w] ? `<div class="pic">${WPIC[w]}</div>` : '',
        tiles, join: '', ans: w.replace(/ /g, ''), after: w };
    } },
  { id: 'right', icon: '✅', name: 'Which is right?', sub: 'Find the right spelling', bg: '#fff0e0',
    q: w => {
      const wrongs = new Set(); for (let k = 0; wrongs.size < 2 && k < 40; k++) { const m = misspell(w); if (m !== w) wrongs.add(m); }
      return { type: 'mc', listen: true, say: w, ins: 'Which word is spelled right?', html: WPIC[w] ? `<div class="pic">${WPIC[w]}</div>` : '',
        opts: shuffle([w, ...wrongs]), ans: w, after: w };
    } },
  { id: 'mix', icon: '🎯', name: 'Word test', sub: 'All kinds mixed · 10', bg: '#ffe08a' }
];
const WQ_MODES = WMODES.filter(m => m.q);
function wQ(modeId, w) {
  const m = WMODES.find(x => x.id === modeId);
  return { sec: 'dict', fmt: 'w_' + modeId, word: w, ...m.q(w) };
}
function wSet(modeId, g, n) {
  const m = WMODES.find(x => x.id === modeId);
  let words = shuffle(wList(g));
  if (m && m.needPic) words = words.filter(w => WPIC[w]);
  words = words.slice(0, n || words.length);
  return words.map(w => {
    if (modeId !== 'mix') return wQ(modeId, w);
    const ok = WQ_MODES.filter(x => !x.needPic || WPIC[w]);
    return wQ(pick(ok).id, w);
  });
}

/* ──── A practice round: like exam practice, plus "look, cover, write" shows the word first */
function wPractice(title, makeQs, back, fromMistakes = false) {
  const qs = makeQs();
  if (!qs.length) { celebrate('🎉', 'No mistakes to practise!'); back(); return; }
  let score = 0;
  const step = i => {
    if (i >= qs.length) return exPracticeEnd(title, score, qs.length, back, () => wPractice(title, makeQs, back, fromMistakes));
    const q = qs[i], ask = () => {
      const st = screen(wTitle(title));
      st.appendChild(exProgress(i, qs.length));
      exShow(st, q, 'practice', ok => { if (ok) score++; exNote(q, ok, fromMistakes); }, () => step(i + 1));
      backTo(back);
    };
    if (!q.cover) return ask();
    const st = screen(wTitle(title));
    st.appendChild(exProgress(i, qs.length));
    st.appendChild(el('div', 'prompt', '👀 Look at the word. Say it.'));
    const card = el('div', 'wcard', `${WPIC[q.ans] ? `<div class="pic">${WPIC[q.ans]}</div>` : ''}<div class="ww">${q.ans}</div>`);
    st.appendChild(card);
    const row = el('div', 'wrow'); row.appendChild(speakBtn(q.ans));
    const go = el('button', 'exnext', '🙈 Cover and write'); go.onclick = () => { pop(); ask(); };
    row.appendChild(go); st.appendChild(row);
    sayEn(q.ans);
    backTo(back);
  };
  step(0);
}

/* ──── 📖 Learn: word cards — picture, word, listen, spell it letter by letter */
function wLearn(g) {
  const list = shuffle(wList(g));
  let i = 0;
  const showCard = () => {
    const w = list[i], st = screen(wTitle(WGROUPS[g].name));
    st.appendChild(el('div', 'exprog', `${num(i + 1)} / ${num(list.length)}`));
    const word = el('div', 'ww'); [...w].forEach(c => word.appendChild(el('span', '', c === ' ' ? '&nbsp;' : c)));
    const card = el('div', 'wcard'); if (WPIC[w]) card.appendChild(el('div', 'pic', WPIC[w])); card.appendChild(word);
    st.appendChild(card);
    const row = el('div', 'wrow');
    row.appendChild(speakBtn(w));
    const sp = el('button', 'exnext', '🔤 Spell it');
    sp.onclick = () => {
      pop(); const spans = [...word.children]; let k = 0;
      const nextL = () => {
        spans.forEach(s => s.classList.remove('lit'));
        if (k >= w.length || !document.body.contains(word)) { if (document.body.contains(word)) setTimeout(() => sayEn(w), 300); return; }
        if (w[k] !== ' ') { spans[k].classList.add('lit'); sayEn(w[k]); }
        k++; setTimeout(nextL, 750);
      };
      nextL();
    };
    row.appendChild(sp); st.appendChild(row);
    const nav = el('div', 'wrow');
    const prev = el('button', 'opt txt', '⬅️'); prev.disabled = i === 0; prev.onclick = () => { pop(); i--; showCard(); };
    const next = el('button', 'opt txt', i === list.length - 1 ? '🏁 Done' : 'Next ➡️');
    next.onclick = () => {
      pop(); (window.noteHit || (() => {}))(w);
      if (i === list.length - 1) { addStars(2); celebrate('🏆', t('great')); wGroups('learn'); return; }
      i++; showCard();
    };
    nav.append(prev, next); st.appendChild(nav);
    sayEn(w);
    backTo(() => wGroups('learn'));
  };
  showCard();
}

/* ──── Screens */
function wGroups(modeId) {
  const m = WMODES.find(x => x.id === modeId), st = screen(wTitle(m.name));
  st.style.justifyContent = 'flex-start';
  st.appendChild(el('div', 'prompt', `${m.icon} ${m.sub}`));
  const g = el('div', 'skills');
  Object.entries(WGROUPS).forEach(([k, G]) => {
    let n = wList(k).length; if (m.needPic) n = wList(k).filter(w => WPIC[w]).length;
    if (!n) return;
    const per = modeId === 'learn' ? n : Math.min(10, n);
    const b = el('button', 'skill', `<i>${G.icon}</i><span>${G.name}<small>${G.sub} · ${num(per)} ${modeId === 'learn' ? 'words' : 'questions'}</small></span>`);
    b.style.background = k === 'all' ? m.bg : '#fff';
    b.onclick = () => { pop(); modeId === 'learn' ? wLearn(k) : wPractice(`${m.icon} ${m.name}`, () => wSet(modeId, k, 10), () => wGroups(modeId)); };
    g.appendChild(b);
  });
  st.appendChild(g);
  backTo(() => show('menu'));
}
function wMistakes() {
  const mine = () => exMisses().filter(q => q.word);
  wPractice('🔁 My mistakes', () => mine().slice(-10).reverse().map(q => ({ ...q })), () => show('menu'), true);
}

/* ──── The menu: only word activities */
const _renderMenuW = renderMenu;
renderMenu = function () {
  _renderMenuW();                       // greeting, stars, stickers
  const tiles = $('tiles'); tiles.innerHTML = ''; tiles.className = 'wgrid';
  const add = (icon, name, sub, bg, fn, wide) => {
    const b = el('button', 'tile' + (wide ? ' wide' : ''), `<i>${icon}</i>${name}<small>${sub}</small>`);
    b.style.background = bg; b.onclick = () => { pop(); fn(); }; tiles.appendChild(b);
  };
  WMODES.forEach(m => add(m.icon, m.name, m.sub, m.bg, () => wGroups(m.id), m.id === 'mix'));
  add('📝', 'Writing test', 'Every word once', '#fff', wtMenu);
  const nm = exMisses().filter(q => q.word).length;
  add('🔁', 'My mistakes', nm ? `${num(nm)} words to practise` : 'None yet 🎉', '#f3e8ff', () => nm ? wMistakes() : celebrate('🎉', 'No mistakes to practise!'));
  if (typeof spellWords === 'function' && spellWords().length) add('✏️', t('spelling'), `${num(spellWords().length)} words from school`, '#fff3d6', startSpelling);
};
// the writing test's Back goes to the menu now (there is no exam page)
const _wtMenu = wtMenu;
wtMenu = function () { _wtMenu(); backTo(() => show('menu')); };
