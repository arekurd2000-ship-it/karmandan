/* ═══════════════════════════════════════════════════════════════
   🎓 Exam practice — for the final English exam, which covers 3 books:
   • 🔤 Phonics book, Units 1–2: short a word families -ad -ag -am -an -ap -at
   • 🚌 Pupil's Book + Workbook, Unit 3 "Good morning!"
   • 👸 Pupil's Book + Workbook, Unit 4 "Bella and Biffo"
   Practice uses the same question formats as the books, with our own
   sentences (no book pages are copied). Also: ✍️ dictation, a ⏱️ timed
   mock exam with mistake review, 🔁 my mistakes, the books' words in the
   other games, and 🎓 exam readiness in 👪 Parents.
   Saved per girl on this device: exst_<id> (right/wrong per book),
   exmiss_<id> (questions to practise again), exmock_<id> (mock results).
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  exam:    ['تاقیکردنەوە', 'الامتحان', 'Exam practice'],
  exReady: ['ئامادەیی بۆ تاقیکردنەوە', 'الاستعداد للامتحان', 'Exam readiness']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  .exhead{width:100%;max-width:520px;display:grid;gap:8px}
  .exbanner{background:var(--card);border-radius:20px;padding:10px 14px;box-shadow:0 3px 0 var(--line);font-weight:800;text-align:center}
  .exbanner b{color:var(--me)}
  .exins{font-size:20px;font-weight:900;direction:ltr;max-width:520px;display:flex;align-items:center;gap:10px;justify-content:center;text-align:left}
  .exins .exsay{flex:none;width:48px;height:48px;font-size:24px}
  .exstim{direction:ltr;display:grid;justify-items:center;gap:10px;max-width:520px}
  .exprog{font-size:14px;font-weight:800;color:var(--muted);direction:ltr}
  .exprog .bar2{height:8px;border-radius:4px;background:var(--line);overflow:hidden;width:220px;margin:4px auto 0}
  .exprog .bar2 div{height:100%;background:var(--me)}
  .bubble{background:#fff;border-radius:22px;padding:12px 18px;font-size:24px;font-weight:800;box-shadow:0 4px 0 var(--line);position:relative;direction:ltr}
  .bubble:after{content:'';position:absolute;left:28px;bottom:-14px;border:8px solid transparent;border-top-color:#fff}
  .bubble u{text-decoration:none;color:var(--me);border-bottom:4px solid var(--me);padding:0 18px}
  .cp{position:relative;display:inline-block;color:transparent;text-shadow:0 0 0 var(--c);filter:drop-shadow(0 0 1.5px rgba(0,0,0,.45))}
  .cp:after{content:attr(data-e);position:absolute;left:0;top:0;color:#000;text-shadow:none;opacity:.28;filter:grayscale(1);mix-blend-mode:multiply}
  .opt .cp,.exstim .cp{font-size:64px}
  .opt.pic3{height:auto;min-height:92px;padding:8px 14px;font-size:56px}
  .opt.pic3 small{font-size:16px}
  .opt.sel{box-shadow:0 0 0 5px var(--me),0 6px 0 var(--line)}
  .strip{display:flex;gap:4px;direction:ltr}
  .strip span{width:40px;height:46px;border-radius:10px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);font-size:28px;font-weight:900;display:grid;place-items:center}
  .exscene{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;max-width:420px}
  .exscene div{background:#fff;border-radius:16px;box-shadow:0 3px 0 var(--line);font-size:44px;padding:6px 0;display:grid;justify-items:center}
  .exscene b{font-size:20px;color:var(--me)}
  .poem{background:#fff;border-radius:20px;padding:12px 18px;box-shadow:0 4px 0 var(--line);font-size:22px;font-weight:800;line-height:1.7;text-align:left}
  .poem u{text-decoration:none;color:var(--me);border-bottom:4px solid var(--me);padding:0 16px}
  .exline{min-height:58px;width:min(100%,460px);background:#fff;border-radius:16px;box-shadow:inset 0 0 0 3px var(--line);padding:10px 14px;font-size:24px;font-weight:800;direction:ltr;text-align:left}
  .exline.bad{box-shadow:inset 0 0 0 3px var(--bad);animation:shake .4s}
  .exline.ok{box-shadow:inset 0 0 0 3px var(--ok)}
  .slots.exsm{flex-wrap:wrap;justify-content:center;gap:5px;max-width:100%}
  .slots.exsm span{width:30px;height:46px;font-size:28px;border-bottom-width:4px}
  .exwd{display:flex;gap:inherit}
  .slots.exsm{row-gap:10px}
  .slots span.gap{width:14px!important;border:0}
  .slots span.pre{color:var(--muted);border-color:var(--line)}
  .exnext{padding:14px 30px;border-radius:22px;background:var(--me);color:#fff;font-size:22px;font-weight:900;box-shadow:0 5px 0 rgba(0,0,0,.15)}
  .exnext:disabled{opacity:.35}
  .extimer{font-weight:900;direction:ltr}
  .extimer.low{color:var(--bad)}
  .exres{font-size:64px;font-weight:900;color:var(--me);direction:ltr;line-height:1}
  .exsecs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:460px}
  .exsecs div{background:var(--card);border-radius:16px;padding:8px 4px;text-align:center;font-weight:800;font-size:13px;box-shadow:0 3px 0 var(--line)}
  .exsecs b{display:block;font-size:22px;direction:ltr}
  .exrev{display:grid;gap:10px;width:100%;max-width:520px}
  .exrev .exitem{background:var(--card);border-radius:18px;padding:10px 12px;box-shadow:0 3px 0 var(--line);display:grid;gap:6px;text-align:left;direction:ltr;font-size:16px;line-height:1.35}
  .exrev .exitem .exstim{justify-items:start;font-size:16px}
  .exrev .exitem .pic{font-size:54px;min-height:0}
  .exrev .exitem .eng,.exrev .exitem .snd{font-size:30px}
  .exrev .exitem .bubble,.exrev .exitem .poem{font-size:17px;padding:8px 12px}
  .exrev .exitem .exscene div{font-size:30px}
  .exrev .exitem .cp{font-size:40px}
  .exrev .exno{color:var(--bad);font-weight:800;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
  .exrev .exyes{color:#1f8a52;font-weight:900;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
  .exrev .exno .cp,.exrev .exyes .cp{font-size:36px}
  .exrev .speak{width:42px;height:42px;font-size:20px}
  .exlvl{font-size:18px;font-weight:900;text-align:center;padding:8px;border-radius:14px}
  .exlvl.g{background:#e6f8ec;color:#1f8a52} .exlvl.y{background:#fff4d6;color:#a87400} .exlvl.r{background:#ffeaea;color:#c43c3c} .exlvl.n{background:var(--bg);color:var(--muted)}
  .exdate{display:flex;gap:8px;align-items:center;justify-content:center;font-weight:800}
  .exdate input{font:inherit;padding:6px 10px;border-radius:12px;border:2px solid var(--line)}
</style>`);

/* ════════════ The books' content ════════════ */
const EXC = { red: '#ff4d4d', blue: '#3d8bff', yellow: '#ffd23f', green: '#35c46a', pink: '#ff8cc6', purple: '#a05cff',
  orange: '#ff9a2e', brown: '#8b5a2b', grey: '#9aa0a6', black: '#2b2b2b', white: '#ffffff' };
const EXCOL = Object.keys(EXC);
const cpic = (pic, c) => `<span class="cp" data-e="${pic}" style="--c:${EXC[c]}">${pic}</span>`;
const bigPic = p => `<div class="pic">${p}</div>`;
const cap1 = s => s[0].toUpperCase() + s.slice(1);

// 🔤 Phonics book: short a word families (words without a clear picture are used in word-only questions)
const FAMS = {
  ad: [['dad', '👨‍👦'], ['sad', '😢'], ['pad', '📝'], ['lad', ''], ['bad', '']],
  ag: [['bag', '👜'], ['tag', '🏷️'], ['wag', ''], ['rag', '']],
  am: [['jam', '🫙'], ['ram', '🐏'], ['yam', '🍠'], ['dam', '']],
  an: [['pan', '🍳'], ['man', '👨'], ['can', '🥫'], ['van', '🚐'], ['fan', '']],
  ap: [['cap', '🧢'], ['map', '🗺️'], ['tap', '🚰'], ['nap', '😴'], ['lap', '']],
  at: [['cat', '🐱'], ['bat', '🏏'], ['rat', '🐀'], ['mat', ''], ['sat', '']]
};
const PHW = Object.entries(FAMS).flatMap(([fam, ws]) => ws.map(([w, pic]) => ({ w, pic, fam })));
const PHP = PHW.filter(o => o.pic);
const SIGHT = [['The rat is ___ the bag.', 'in', ['is', 'the']], ['A man ___ sad.', 'is', ['on', 'the']],
  ['A cap ___ a tag.', 'with', ['the', 'a']], ['The cat is ___ the mat.', 'on', ['is', 'a']], ['Look ___ the van.', 'at', ['is', 'the']],
  ['___ bag is red.', 'The', ['Is', 'On']], ['Dad has ___ map.', 'a', ['is', 'on']], ['It ___ a fan.', 'is', ['the', 'on']]];
const FAMSENT = [['A sad lad with a bag.', 'bag', 'ag', ['sad', 'lad']], ['A ram with a yam and a cap.', 'cap', 'ap', ['ram', 'yam']],
  ['A man in a van with a cat.', 'cat', 'at', ['man', 'van']], ['Dad has a map and jam.', 'jam', 'am', ['Dad', 'map']],
  ['A cat and a bat nap on a mat.', 'nap', 'ap', ['cat', 'bat']], ['A sad man with a tag.', 'sad', 'ad', ['man', 'tag']],
  ['A rat sat in a pan.', 'pan', 'an', ['rat', 'sat']]];

// 🚌 Unit 3 "Good morning!"
const U3N = { taxi: '🚕', lorry: '🚚', bike: '🚲', umbrella: '☂️', ship: '🚢', plane: '✈️', motorbike: '🏍️', bus: '🚌', car: '🚗',
  train: '🚆', boat: '⛵', van: '🚐', apple: '🍎', egg: '🥚', orange: '🍊', insect: '🐞', doll: '🪆', book: '📘', rabbit: '🐰',
  chair: '🪑', cat: '🐱', bag: '🎒', ball: '⚽', teddy: '🧸', kitten: '🐈', Grandma: '👵', Grandpa: '👴' };
const VEH = ['taxi', 'lorry', 'bike', 'ship', 'plane', 'motorbike', 'bus', 'car', 'train', 'boat', 'van'];
const CNOUN = [...VEH, 'umbrella', 'bag', 'ball', 'kitten'];
const AAN = ['apple', 'egg', 'orange', 'umbrella', 'insect', 'train', 'doll', 'book', 'rabbit', 'lorry', 'chair', 'ship', 'plane', 'bike', 'taxi', 'bag'];
const SPEED = { plane: 'fast', motorbike: 'fast', train: 'fast', car: 'fast', ship: 'slow', bus: 'slow', boat: 'slow', lorry: 'slow' };
const SIZE = { plane: 'big', ship: 'big', bus: 'big', lorry: 'big', train: 'big', motorbike: 'small', car: 'small', boat: 'small' };
const GREET = [['Good morning.', 'Good morning.', 'Good afternoon.'], ['Good afternoon.', 'Good afternoon.', 'Good morning.'],
  ['How are you?', "I'm fine, thank you.", "I'm a girl."], ['How are you?', "I'm very well, thank you.", "It's a bike."],
  ['Hello!', 'Hello!', 'Goodbye!'], ['Goodbye!', 'Goodbye!', 'Good morning.'],
  ["I'm fine, thank you. And you?", "I'm very well, thank you.", 'Is it a taxi?']];
const CONVO = [['___ morning, Grandma.', 'Good'], ['How ___ you?', 'are'], ['___ are you?', 'How'], ["I'm ___, thank you.", 'fine'],
  ["I'm very ___, thank you.", 'well'], ["I'm ___ well, thank you.", 'very'], ['And ___?', 'you'], ["I'm fine, ___ you.", 'thank']];
const CONVO_BANK = CONVO.map(c => c[1]);
const SHORT = { i: [['bin', '🗑️'], ['pin', '📌'], ['tin', ''], ['fig', ''], ['wig', ''], ['pig', '🐷']],
  o: [['dog', '🐶'], ['fog', '🌫️'], ['log', '🪵'], ['box', '📦'], ['fox', '🦊']] };
const SAMEL = [['b', 'd', 'p', 'q'], ['m', 'n', 'w', 'v'], ['g', 'y', 'p', 'q'], ['h', 'n', 'k', 'b'], ['e', 'a', 'o', 'c'], ['l', 't', 'f', 'i'], ['u', 'n', 'v', 'w']];

// 👸 Unit 4 "Bella and Biffo"
const FEEL = { happy: '😀', sad: '😢' };
const PPL = [{ w: 'boy', pic: '👦', p: 'he' }, { w: 'girl', pic: '👧', p: 'she' }, { w: 'princess', pic: '👸', p: 'she' }, { w: 'clown', pic: '🤡', p: 'he' }];
const NAMES = [{ n: 'Bella', pic: '👸', p: 'she' }, { n: 'Biffo', pic: '🤡', p: 'he' }, { n: 'Mum', pic: '👩', p: 'she' },
  { n: 'Dad', pic: '👨', p: 'he' }, { n: 'Grandma', pic: '👵', p: 'she' }, { n: 'Grandpa', pic: '👴', p: 'he' }];
const TICK = [['princess', 'clown', '👸', 'She'], ['clown', 'boy', '🤡', 'He'], ['balloon', 'ball', '🎈', 'It'], ['kitten', 'rabbit', '🐈', 'It'],
  ['snake', 'fish', '🐍', 'It'], ['ball', 'balloon', '⚽', 'It']];
const SCENE = [{ pic: '👸', d: 'She is pretty. She is a princess.' }, { pic: '🤡', d: 'He is funny. He is a clown.' },
  { pic: '🐍', d: 'It is long. It is thin.' }, { pic: '🐘', d: 'It is big. It is grey.' }, { pic: '🐭', d: 'It is small. It is not big.' },
  { pic: '👴', d: 'He is old. He is not a boy.' }, { pic: '👧😢', d: 'She is sad. She is not happy.' }, { pic: '🎈', d: 'It is a balloon. It is red.' }];
// Our own little "I am …" poems in the style of the book (gap: [before, right, wrong, after])
const POEMS = [
  { pic: '🐍', lines: [["I'm long and ", 'thin', 'short', '.'], ['I am a ', 'snake', 'cat', '.'], ['My name is ', 'N', 'n', 'ed.']] },
  { pic: '🐈', lines: [['I am ', 'small', 'big', '.'], ['I am a ', 'kitten', 'fish', '.'], ['My name is ', 'P', 'p', 'at.']] },
  { pic: '🐟', lines: [["I'm blue and ", 'yellow', 'happy', '.'], ['I am a ', 'fish', 'snake', '.'], ['My name is ', 'T', 't', 'illy.']] },
  { pic: '🤡', lines: [['I am ', 'funny', 'thin', '.'], ['I am a ', 'clown', 'princess', '.'], ['My name is ', 'J', 'j', 'imbo.']] },
  { pic: '👸', lines: [['I am ', 'pretty', 'old', '.'], ['I am a ', 'princess', 'clown', '.'], ['My name is ', 'B', 'b', 'ella.']] },
  { pic: '🐶', lines: [['I am ', 'fast', 'long', '.'], ['I am a ', 'dog', 'cat', '.'], ['My name is ', 'M', 'm', 'ax.']] }];
const CAPN = ['Ned', 'Pat', 'Lily', 'Dan', 'Bella', 'Biffo'];
const CAPT = [n => `My name is ${n}.`, n => `${n} is happy.`, n => `Look at ${n}!`, n => `Hello, ${n}.`];

// ✍️ Dictation words per book
const DICT = {
  ph: PHW.map(o => o.w),
  u3: ['taxi', 'bus', 'car', 'van', 'bike', 'ship', 'boat', 'plane', 'train', 'lorry', 'bin', 'pin', 'tin', 'red', 'blue', 'pink', 'grey', 'brown', 'black', 'big', 'small', 'fast', 'slow', 'egg', 'apple'],
  u4: ['happy', 'sad', 'funny', 'pretty', 'old', 'new', 'long', 'thin', 'fat', 'short', 'clown', 'dog', 'fog', 'log', 'box', 'fox', 'snake', 'hat', 'boy', 'girl']
};

// 📝 Writing test: every word of the 3 books (lower case, no apostrophes), from 3 letters up to greetings
const WT_PHRASES = ['good morning', 'good afternoon', 'hello', 'goodbye', 'thank you', 'how are you', 'very well', 'good night'];
const WT_ALL = [...new Set([...DICT.ph, ...DICT.u3, ...DICT.u4,
  'pig', 'wig', 'fig', 'bin', 'pin', 'tin', 'doll', 'book', 'ball', 'kitten', 'rabbit', 'chair', 'orange', 'insect', 'umbrella',
  'motorbike', 'yellow', 'green', 'purple', 'white', 'princess', 'balloon', 'fish', 'snake', 'big', 'small', 'grey', 'man', 'mum',
  'dad', 'not', 'yes', 'no', 'he', 'she', 'it', 'is', 'am', 'and'])].filter(w => /^[a-z]+$/.test(w));
const WT_GROUPS = {
  w3: { icon: '🐣', name: 'Small words', sub: '2–3 letters', words: WT_ALL.filter(w => w.length <= 3) },
  w4: { icon: '🐥', name: 'Middle words', sub: '4–5 letters', words: WT_ALL.filter(w => w.length >= 4 && w.length <= 5) },
  w6: { icon: '🦅', name: 'Long words', sub: 'clown · princess · umbrella …', words: WT_ALL.filter(w => w.length >= 6).concat(['clown']) },
  wp: { icon: '👋', name: 'Greetings', sub: 'good morning · good afternoon …', words: WT_PHRASES }
};
WT_GROUPS.w4.words = WT_GROUPS.w4.words.filter(w => w !== 'clown');
const wtQ = w => ({ sec: 'dict', fmt: 'wtest', type: 'type', listen: true, say: w, ins: 'Listen and write.', ans: w, word: w });
// every word once: small words first, then longer ones, greetings last
const wtSet = keys => keys.flatMap(k => shuffle([...WT_GROUPS[k].words]).map(wtQ));

const EXSEC = {
  ph: { icon: '🔤', name: 'Phonics book', sub: '-ad -ag -am -an -ap -at', bg: '#fff3d6' },
  u3: { icon: '🚌', name: 'Unit 3 · Good morning!', sub: 'a/an · colours · fast/slow · greetings · short i', bg: '#e3f4ff' },
  u4: { icon: '👸', name: 'Unit 4 · Bella and Biffo', sub: 'He is/She is · Is he…? · I am · capitals · short o', bg: '#ffe3ee' },
  dict: { icon: '✍️', name: 'Dictation', sub: '', bg: '#e6f8ec' }
};

/* ════════════ Question makers ════════════
   A question is plain data (so mistakes can be saved and asked again):
   { sec, fmt, ins, html, type: 'mc'|'build'|'type', opts, ans, lab?, tiles?, join?, pre?, listen?, say?, after?, word? } */
const notSame = (a, f) => { let b; do b = f(); while (b === a); return b; };
const pickN = (list, n, not = []) => shuffle(list.filter(x => !not.includes(x))).slice(0, n);
const picLab = (keys, f) => Object.fromEntries(keys.map(k => [k, f(k)]));

const EXF = {
  ph: [
    { id: 'miss', icon: '✏️', name: 'Missing letters', gen: () => {
      const o = pick(PHP);
      return { type: 'type', ins: 'Say the name of the picture. Write the missing letters.', html: bigPic(o.pic), ans: o.w, pre: 1, word: o.w };
    } },
    { id: 'name2', icon: '⭕', name: 'Circle the name', gen: () => {
      const o = pick(PHP), alt = pick(PHW.filter(x => x.w !== o.w && (x.fam === o.fam || x.w[0] === o.w[0])));
      return { type: 'mc', ins: 'Look at the picture. Circle the correct name.', html: bigPic(o.pic), opts: shuffle([o.w, alt.w]), ans: o.w, word: o.w };
    } },
    { id: 'pic3', icon: '🖼️', name: 'Word → picture', gen: () => {
      const o = pick(PHP), d = pickN(PHP.filter(x => x.pic !== o.pic), 2), opts = shuffle([o, ...d]).map(x => x.w);
      return { type: 'mc', ins: 'Read the word. Circle the correct picture.', html: `<div class="eng">${o.w}</div>`, opts, ans: o.w,
        lab: picLab(opts, w => PHW.find(x => x.w === w).pic), word: o.w };
    } },
    { id: 'odd', icon: '❌', name: 'Odd one out', gen: () => {
      const [fa, fb] = shuffle(Object.keys(FAMS)), two = pickN(FAMS[fa], 2), one = pick(FAMS[fb]), opts = shuffle([...two, one]);
      return { type: 'mc', ins: 'Say the words. Cross the one that does not belong.', html: `<div class="note">Two words end in the same sound.</div>`,
        opts: opts.map(x => x[0]), ans: one[0], lab: picLab(opts.map(x => x[0]), w => { const p = PHW.find(x => x.w === w).pic; return p ? `${p}<small>${w}</small>` : w; }),
        after: `${one[0]}. The others end in ${fa}.` };
    } },
    { id: 'unscr', icon: '🔀', name: 'Unscramble', gen: () => {
      const o = pick(PHP); let tiles; do tiles = shuffle([...o.w]); while (tiles.join('') === o.w);
      return { type: 'build', ins: 'Unscramble the letters. Write the name of the picture.', html: bigPic(o.pic), tiles, join: '', ans: o.w, word: o.w };
    } },
    { id: 'rhyme', icon: '🧺', name: 'Same sound', gen: () => {
      const f = pick(Object.keys(FAMS)), [base, ans] = pickN(FAMS[f], 2), d = pickN(PHW.filter(x => x.fam !== f), 2).map(x => x.w);
      return { type: 'mc', ins: `Fill the basket. Which word sounds like “${base[0]}”?`, html: `<div class="pic">🧺</div><div class="eng">${base[0]}</div>`,
        opts: shuffle([ans[0], ...d]), ans: ans[0], after: `${base[0]}, ${ans[0]}` };
    } },
    { id: 'hidden', icon: '🔎', name: 'Find the word', gen: () => {
      const o = pick(PHP), filler = 'bdfhkpqrstvwxz', n = rnd(4), strip = [];
      for (let i = 0; i < n; i++) strip.push(pick([...filler]));
      strip.push(...o.w); while (strip.length < 7) strip.push(pick([...filler]));
      const d = pickN(PHW.filter(x => x.w !== o.w && (x.fam === o.fam || x.w[0] === o.w[0])), 2).map(x => x.w);
      return { type: 'mc', ins: 'Find the word in the box. Look at the picture.', html: `${bigPic(o.pic)}<div class="strip">${strip.map(c => `<span>${c}</span>`).join('')}</div>`,
        opts: shuffle([o.w, ...d]), ans: o.w, word: o.w };
    } },
    { id: 'onset', icon: '➕', name: 'Sound it out', gen: () => {
      const o = pick(PHW), d = pickN(PHW.filter(x => x.w !== o.w && (x.fam === o.fam || x.w[0] === o.w[0])), 2).map(x => x.w);
      return { type: 'mc', ins: 'Put the sounds together.', html: `<div class="eng">${o.w[0]} + ${o.fam} = ?</div>`, opts: shuffle([o.w, ...d]), ans: o.w, word: o.w, after: o.w };
    } },
    { id: 'sight', icon: '👀', name: 'Sight words', gen: () => {
      const s = pick(SIGHT);
      return { type: 'mc', ins: 'Read. Choose the missing word.', read: s[0], html: `<div class="bubble">${s[0].replace('___', '<u></u>')}</div>`,
        opts: shuffle([s[1], ...s[2]]), ans: s[1], after: s[0].replace('___', s[1]) };
    } },
    { id: 'famw', icon: '🔍', name: 'Spot the family', gen: () => {
      const s = pick(FAMSENT);
      return { type: 'mc', ins: `Read. Circle the -${s[2]} word.`, html: `<div class="bubble">${s[0]}</div>`, opts: shuffle([s[1], ...s[3]]), ans: s[1], after: s[1] };
    } },
    { id: 'listen', icon: '👂', name: 'Listen', gen: () => {
      const o = pick(PHP), same = PHP.filter(x => x.fam === o.fam && x !== o), d = (same.length >= 2 ? pickN(same, 2) : pickN(PHP.filter(x => x !== o), 2));
      const opts = shuffle([o, ...d]).map(x => x.w);
      return { type: 'mc', listen: true, say: o.w, ins: 'Listen. Circle the correct picture.', opts, ans: o.w, lab: picLab(opts, w => PHW.find(x => x.w === w).pic), word: o.w };
    } }
  ],
  u3: [
    { id: 'aan', icon: '🅰️', name: 'a or an', gen: () => {
      const w = pick(AAN);
      return { type: 'mc', ins: 'Write a or an.', read: `___ ${w}`, html: `${bigPic(U3N[w])}<div class="engq"><u style="text-decoration:none;border-bottom:4px solid var(--me);padding:0 18px"></u> ${w}</div>`,
        opts: ['a', 'an'], ans: an(w), after: `${an(w)} ${w}` };
    } },
    { id: 'jumble', icon: '🧱', name: 'Words in order', gen: () => {
      const n = pick(CNOUN), c = pick(EXCOL), words = ['It', 'is', an(c), c, n + '.']; let tiles; do tiles = shuffle(words); while (tiles.join(' ') === words.join(' '));
      return { type: 'build', ins: 'Put the words in order. Write the sentence.', html: `<div class="pic">${cpic(U3N[n], c)}</div>`, tiles, join: ' ', ans: words.join(' '), after: words.join(' ') };
    } },
    { id: 'reply', icon: '💬', name: 'Choose A or B', gen: () => {
      const g = pick(GREET), opts = shuffle([g[1], g[2]]);
      return { type: 'mc', ins: 'Read and choose A or B.', read: g[0], html: `<div class="pic" style="font-size:60px">🧒</div><div class="bubble">${g[0]}</div>`,
        opts, ans: g[1], lab: { [opts[0]]: `A&nbsp;&nbsp;${opts[0]}`, [opts[1]]: `B&nbsp;&nbsp;${opts[1]}` }, after: g[1] };
    } },
    { id: 'convo', icon: '🗨️', name: 'Complete the talk', gen: () => {
      const c = pick(CONVO);
      return { type: 'mc', ins: 'Complete the conversation.', read: c[0], html: `<div class="bubble">${c[0].replace('___', '<u></u>')}</div>`,
        opts: shuffle([c[1], ...pickN(CONVO_BANK, 2, [c[1]])]), ans: c[1], after: c[0].replace('___', c[1]) };
    } },
    { id: 'fast', icon: '🐆', name: 'Fast or slow', gen: () => {
      const v = pick(Object.keys(SPEED));
      return { type: 'mc', ins: 'Look. Is it fast or slow?', html: bigPic(U3N[v]), opts: ['It is fast.', 'It is slow.'], ans: `It is ${SPEED[v]}.`, after: `It is ${an(v)} ${v}. It is ${SPEED[v]}.` };
    } },
    { id: 'describe', icon: '🔎', name: 'Read and circle', gen: () => {
      const a = pick(Object.keys(SIZE)), b = pick(Object.keys(SIZE).filter(x => x !== a && (SIZE[x] !== SIZE[a] || SPEED[x] !== SPEED[a])));
      const opts = shuffle([a, b]), txt = `It is ${SIZE[a]}. It is ${SPEED[a]}.`;
      return { type: 'mc', ins: 'Read and circle the picture.', html: `<div class="bubble">${txt}</div>`, opts, ans: a,
        lab: { [opts[0]]: `${U3N[opts[0]]}<small>A</small>`, [opts[1]]: `${U3N[opts[1]]}<small>B</small>` }, after: `It is ${an(a)} ${a}. ${txt}` };
    } },
    { id: 'readpick', icon: '🎨', name: 'Read and colour', gen: () => {
      const n = pick(CNOUN), c = pick(EXCOL), c2 = notSame(c, () => pick(EXCOL)), n2 = notSame(n, () => pick(CNOUN));
      const opts = shuffle([`${n}|${c}`, `${n}|${c2}`, `${n2}|${c}`]);
      return { type: 'mc', ins: 'Read. Circle the right picture.', html: `<div class="bubble">The ${n} is ${c}.</div>`, opts, ans: `${n}|${c}`,
        lab: picLab(opts, k => cpic(U3N[k.split('|')[0]], k.split('|')[1])), after: `The ${n} is ${c}.` };
    } },
    { id: 'colour', icon: '🖍️', name: 'Colour words', gen: () => {
      const cols = EXCOL.filter(c => !/^[aeiou]/.test(c)), n = pick(VEH), c = pick(cols);
      return { type: 'mc', ins: 'Look and write the colour.', read: `It is a ___ ${n}.`, html: `<div class="pic">${cpic(U3N[n], c)}</div><div class="engq">It is a <u style="text-decoration:none;border-bottom:4px solid var(--me);padding:0 18px"></u> ${n}.</div>`,
        opts: shuffle([c, ...pickN(cols, 2, [c])]), ans: c, after: `It is a ${c} ${n}.`, word: c };
    } },
    { id: 'isit', icon: '❓', name: 'Is it a …?', gen: () => {
      const n = pick(VEH), yes = Math.random() < 0.5, shown = yes ? n : notSame(n, () => pick(VEH));
      return { type: 'mc', ins: 'Look. Read and answer.', read: `Is it ${an(n)} ${n}?`, html: `${bigPic(U3N[shown])}<div class="engq">Is it ${an(n)} ${n}?</div>`, opts: YES_IT, ans: YES_IT[yes ? 0 : 1],
        after: yes ? `Yes, it is. It's ${an(n)} ${n}.` : `No, it isn't. It's ${an(shown)} ${shown}.` };
    } },
    { id: 'what', icon: '🚕', name: 'What is it?', gen: () => {
      const n = pick(CNOUN), c = pick(EXCOL), c2 = notSame(c, () => pick(EXCOL)), n2 = notSame(n, () => pick(CNOUN));
      const s = (nn, cc) => `It's ${an(cc)} ${cc} ${nn}.`, ans = s(n, c);
      return { type: 'mc', ins: 'What is it?', html: `<div class="pic">${cpic(U3N[n], c)}</div>`, opts: shuffle([ans, s(n, c2), s(n2, c)]), ans, after: ans };
    } },
    { id: 'shorti', icon: '📌', name: 'Short i', gen: () => {
      if (Math.random() < 0.5) {
        const o = pick(SHORT.i.filter(x => x[1]));
        return { type: 'mc', ins: 'Say the word. Which word is it?', html: bigPic(o[1]), opts: shuffle([o[0], ...pickN(SHORT.i.map(x => x[0]), 2, [o[0]])]), ans: o[0], word: o[0] };
      }
      const o = pick(SHORT.i), rime = o[0].slice(1), d = pickN(SHORT.i.map(x => x[0]).filter(w => w.endsWith(rime)), 2, [o[0]]);
      while (d.length < 2) d.push(notSame(o[0], () => pick(SHORT.i)[0]));
      return { type: 'mc', ins: 'Put the sounds together.', html: `<div class="eng">${o[0][0]} + ${rime} = ?</div>`, opts: shuffle([o[0], ...new Set(d)]).slice(0, 3), ans: o[0], word: o[0], after: o[0] };
    } },
    { id: 'same', icon: '🔤', name: 'Same letter', gen: () => {
      const g = pick(SAMEL), tgt = pick(g);
      return { type: 'mc', ins: 'Find the same letter. Circle it.', read: tgt, html: `<div class="snd">${tgt}</div>`, opts: shuffle(g), ans: tgt };
    } },
    { id: 'listen', icon: '👂', name: 'Listen', gen: () => {
      const n = pick(CNOUN), c = pick(EXCOL), c2 = notSame(c, () => pick(EXCOL)), n2 = notSame(n, () => pick(CNOUN));
      const opts = shuffle([`${n}|${c}`, `${n}|${c2}`, `${n2}|${c}`]), txt = `It is ${an(c)} ${c} ${n}.`;
      return { type: 'mc', listen: true, say: txt, ins: 'Listen. Circle the right picture.', opts, ans: `${n}|${c}`, lab: picLab(opts, k => cpic(U3N[k.split('|')[0]], k.split('|')[1])) };
    } }
  ],
  u4: [
    { id: 'tick', icon: '✅', name: 'Read and tick', gen: () => {
      if (Math.random() < 0.5) {
        const p = pick(PPL.slice(0, 2)), f = pick(Object.keys(FEEL)), P = cap1(p.p);
        return { type: 'mc', ins: 'Read and tick the right sentence.', html: `<div class="pic"><span class="who">${p.pic}</span>${FEEL[f]}</div>`,
          opts: shuffle([`${P} is happy.`, `${P} is sad.`]), ans: `${P} is ${f}.`, word: f };
      }
      const r = pick(TICK);
      return { type: 'mc', ins: 'Read and tick the right sentence.', html: bigPic(r[2]), opts: shuffle([`${r[3]} is a ${r[0]}.`, `${r[3]} is a ${r[1]}.`]), ans: `${r[3]} is a ${r[0]}.`, word: r[0] };
    } },
    { id: 'heshe', icon: '🙋', name: 'He is / She is / I am', gen: () => {
      const p = pick(PPL), f = pick(Object.keys(FEEL)), me = Math.random() < 0.3;
      const ans = me ? 'I am' : `${cap1(p.p)} is`;
      const html = me ? `<div class="pic"><span class="who">${p.pic}</span>${FEEL[f]}</div><div class="bubble"><u></u> ${f}.</div>`
        : `<div class="pic"><span class="who">${p.pic}</span>${FEEL[f]}</div><div class="engq"><u style="text-decoration:none;border-bottom:4px solid var(--me);padding:0 18px"></u> ${f}.</div>`;
      return { type: 'mc', ins: me ? 'Write He is, She is or I am. (Who is talking?)' : 'Write He is, She is or I am.', read: `___ ${f}.`, html, opts: ['He is', 'She is', 'I am'], ans, after: `${ans} ${f}.` };
    } },
    { id: 'isshe', icon: '❔', name: 'Is he …? Is she …?', gen: () => {
      if (Math.random() < 0.5) {
        const n = pick(NAMES), yes = Math.random() < 0.5, asked = yes ? n.n : pick(NAMES.filter(x => x.p === n.p && x !== n)).n, o = [`Yes, ${n.p} is.`, `No, ${n.p} isn't.`];
        return { type: 'mc', ins: 'Look. Read and answer.', read: `Is ${n.p} ${asked}?`, html: `${bigPic(n.pic)}<div class="engq">Is ${n.p} ${asked}?</div>`, opts: o, ans: o[yes ? 0 : 1],
          after: yes ? `Yes, ${n.p} is. ${cap1(n.p)} is ${n.n}.` : `No, ${n.p} isn't. ${cap1(n.p)} is ${n.n}.` };
      }
      const p = pick(PPL), f = pick(Object.keys(FEEL)), yes = Math.random() < 0.5, asked = yes ? f : (f === 'happy' ? 'sad' : 'happy'), o = [`Yes, ${p.p} is.`, `No, ${p.p} isn't.`];
      return { type: 'mc', ins: 'Look. Read and answer.', read: `Is ${p.p} ${asked}?`, html: `<div class="pic"><span class="who">${p.pic}</span>${FEEL[f]}</div><div class="engq">Is ${p.p} ${asked}?</div>`,
        opts: o, ans: o[yes ? 0 : 1], after: yes ? `Yes, ${p.p} is.` : `No, ${p.p} isn't. ${cap1(p.p)} is ${f}.` };
    } },
    { id: 'ami', icon: '👑', name: 'Am I …?', gen: () => {
      const n = pick(NAMES), yes = Math.random() < 0.5, asked = yes ? n.n : notSame(n.n, () => pick(NAMES).n), o = ['Yes, you are.', "No, you aren't."];
      return { type: 'mc', ins: 'Look. Answer the question.', read: `Am I ${asked}?`, html: `${bigPic(n.pic)}<div class="bubble">Am I ${asked}?</div>`, opts: o, ans: o[yes ? 0 : 1],
        after: yes ? `Yes, you are. You are ${n.n}.` : `No, you aren't. You are ${n.n}.` };
    } },
    { id: 'capital', icon: '🔠', name: 'Capital letters', gen: () => {
      const n = pick(CAPN), s = pick(CAPT)(n), low = s.replace(n, n.toLowerCase()), first = s[0].toLowerCase() + s.slice(1);
      const opts = shuffle([...new Set([s, low, first === s ? low.toLowerCase() : first])]);
      return { type: 'mc', ins: 'Names start with a capital letter. Which one is right?', html: '<div class="pic">🔠</div>', opts, ans: s, after: s };
    } },
    { id: 'poem', icon: '📜', name: 'Poem: choose', gen: () => {
      const p = pick(POEMS), gi = rnd(p.lines.length), g = p.lines[gi];
      const txt = p.lines.map((l, i) => i === gi ? `${l[0]}<u></u>${l[3]}` : `${l[0]}${l[1]}${l[3]}`).join('<br>');
      return { type: 'mc', ins: 'Read the poem. Choose the right word or letter.', read: p.lines.map((l, i) => i === gi ? `${l[0]}___${l[3]}` : l[0] + l[1] + l[3]).join(' '), html: `${bigPic(p.pic)}<div class="poem">${txt}</div>`,
        opts: shuffle([g[1], g[2]]), ans: g[1], after: p.lines.map(l => l[0] + l[1] + l[3]).join(' ') };
    } },
    { id: 'letters', icon: '🔡', name: 'Write the letter', gen: () => {
      const four = pickN(SCENE, 4), tgt = pick(four), L4 = ['A', 'B', 'C', 'D'];
      return { type: 'mc', ins: 'Look at the pictures. Read. Write the letter.', html: `<div class="exscene">${four.map((s, i) => `<div>${s.pic}<b>${L4[i]}</b></div>`).join('')}</div><div class="bubble">${tgt.d}</div>`,
        opts: L4, ans: L4[four.indexOf(tgt)], after: tgt.d };
    } },
    { id: 'shorto', icon: '🐶', name: 'Short o', gen: () => {
      const o = pick(SHORT.o);
      if (Math.random() < 0.5) return { type: 'mc', ins: 'Say the word. Which word is it?', html: bigPic(o[1]), opts: shuffle([o[0], ...pickN(SHORT.o.map(x => x[0]), 2, [o[0]])]), ans: o[0], word: o[0] };
      return { type: 'type', ins: 'Say the name of the picture. Write the missing letters.', html: bigPic(o[1]), ans: o[0], pre: 1, word: o[0] };
    } },
    { id: 'right', icon: '☑️', name: 'Which is right?', gen: () => {
      const n = pick(NAMES), P = cap1(n.p), O = n.p === 'he' ? 'She' : 'He', ans = `${P} is ${n.n}.`;
      return { type: 'mc', ins: 'Look. Which sentence is right?', html: bigPic(n.pic), opts: shuffle([ans, `${P} is not ${n.n}.`, `${O} is ${n.n}.`]), ans, after: ans };
    } },
    { id: 'listen', icon: '👂', name: 'Listen', gen: () => {
      const [p, p2] = pickN(PPL.slice(0, 2), 2), f = pick(Object.keys(FEEL)), f2 = f === 'happy' ? 'sad' : 'happy';
      const opts = shuffle([`${p.w}|${f}`, `${p.w}|${f2}`, `${p2.w}|${f}`]), pic = k => { const [w, ff] = k.split('|'); return `<span class="who" style="font-size:.7em">${PPL.find(x => x.w === w).pic}</span>${FEEL[ff]}`; };
      return { type: 'mc', listen: true, say: `${cap1(p.p)} is ${f}.`, ins: 'Listen. Circle the right picture.', opts, ans: `${p.w}|${f}`, lab: picLab(opts, pic) };
    } }
  ]
};
const dictQ = sec => { const w = pick(DICT[sec === 'all' ? pick(['ph', 'u3', 'u4']) : sec]); return { sec: 'dict', fmt: 'dict', type: 'type', listen: true, say: w, ins: 'Listen and write the word.', ans: w, word: w }; };
function makeQ(sec, fmtId) {
  const f = fmtId ? EXF[sec].find(x => x.id === fmtId) : pick(EXF[sec]);
  return { sec, fmt: f.id, ...f.gen() };
}
const qKey = q => `${q.sec}|${q.fmt}|${q.ans}|${q.html || ''}|${q.say || ''}`;
function makeSet(fn, n) {
  const out = [], seen = new Set();
  for (let i = 0, tries = 0; out.length < n && tries < n * 6; tries++) { const q = fn(i); if (!seen.has(qKey(q))) { seen.add(qKey(q)); out.push(q); i++; } }
  return out;
}

/* ════════════ Saving results ════════════ */
const exStats = (id = kid.id) => store.get('exst_' + id, {});
const exMisses = (id = kid.id) => store.get('exmiss_' + id, []);
const exMocks = (id = kid.id) => store.get('exmock_' + id, []);
function exNote(q, ok, fromMistakes) {
  const s = exStats(), k = q.sec; s[k] = s[k] || { r: 0, w: 0 }; s[k][ok ? 'r' : 'w']++; store.set('exst_' + kid.id, s);
  let m = exMisses(); const key = qKey(q);
  if (!ok && !m.some(x => qKey(x) === key)) { m.push(q); m = m.slice(-40); }
  if (ok && fromMistakes) m = m.filter(x => qKey(x) !== key);
  store.set('exmiss_' + kid.id, m);
  if (q.word) (ok ? window.noteHit : window.noteMiss)?.(q.word);
}

/* Say several bits one after the other (instruction, then question, then the listening word).
   A newer call, or leaving the question screen, stops the rest. */
let exSayId = 0;
function exSaySeq(parts) {
  const list = parts.filter(Boolean).map(s => String(s).replace(/_{2,}/g, 'blank')), id = ++exSayId, stage = $('stage').firstChild;
  const next = i => {
    if (i >= list.length || id !== exSayId || $('stage').firstChild !== stage || $('game').classList.contains('hidden')) return;
    sayEn(list[i]);
    const u = lastUtterance;
    if (u && i + 1 < list.length) {
      let goneOn = false;
      // only go on if nothing else was said meanwhile (e.g. "Great job!" after a tap)
      const go = () => { if (!goneOn && lastUtterance === u) { goneOn = true; setTimeout(() => next(i + 1), 250); } };
      u.addEventListener('end', go);
      setTimeout(() => { if (!speechSynthesis.speaking && !speechSynthesis.pending) go(); }, 6000);   // in case 'end' never comes
    }
  };
  next(0);
}

/* ════════════ Showing one question ════════════
   mode 'practice': feedback, a wrong answer costs a star, try again until right.
   mode 'exam': one answer, no feedback, then Next.
   first(ok, given) is called once with the first answer; done() moves on. */
function exShow(st, q, mode, first, done) {
  // The instruction (and the question, when hearing it doesn't give the answer away) is read
  // aloud, because the girls can't read the instructions well yet. 🔊 says it again.
  const ins = el('div', 'exins');
  const insBtn = el('button', 'speak exsay', '🔊'); insBtn.setAttribute('aria-label', 'Read the question');
  insBtn.onclick = () => exSaySeq([q.ins, q.read]);
  ins.append(insBtn, el('span', '', q.ins));
  st.appendChild(ins);
  if (q.listen) {
    const big = el('button', 'speak', '👂'); big.style.width = big.style.height = '96px'; big.style.fontSize = '48px';
    big.setAttribute('aria-label', 'Listen'); big.onclick = () => exSaySeq([q.say]); st.appendChild(big);
    if (!voiceOK()) st.appendChild(el('div', 'note', t('noVoice')));
  }
  exSaySeq([q.ins, q.read, q.listen ? q.say : null]);
  if (q.html) st.appendChild(el('div', 'exstim', q.html));
  let answered = false;
  const next = el('button', 'exnext', 'Next ➡️'); next.disabled = true;
  next.onclick = () => { if (!next.disabled) { next.disabled = true; pop(); done(); } };
  // returns true when the question is finished
  const result = (ok, given) => {
    if (!answered) { answered = true; first(ok, given); }
    if (mode === 'exam') { next.disabled = false; return true; }
    if (ok) {
      streak++; addStars(streak % 5 === 0 ? 2 : 1);
      celebrate(streak % 5 === 0 ? '🔥' : '⭐', streak >= 3 ? `${t('great')} 🔥${num(streak)}` : t('great'));
      if (q.after) setTimeout(() => sayEn(q.after), 1000);
      setTimeout(done, q.after ? 2600 : 1500);
      return true;
    }
    streak = 0; wrong(); return false;
  };

  if (q.type === 'mc') {
    const plain = o => String(q.lab ? q.lab[o] : o).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
    const short = q.opts.every(o => !/\s/.test(plain(o)) && (q.lab || plain(o).length <= 4));   // pictures, letters, short words → big buttons in a row
    const box = el('div', 'opts' + (short ? '' : ' col'));
    let finished = false;
    q.opts.forEach(o => {
      const b = el('button', 'opt' + (short ? (q.lab ? ' pic3' : '') : ' txt'), q.lab ? q.lab[o] : o);
      b.onclick = () => {
        if (finished) return;
        if (mode === 'exam') {   // choose (and change) freely, then Next
          box.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); pop();
          q._given = o; if (!answered) result(o === q.ans, o); return;
        }
        if (result(o === q.ans, o)) { finished = true; b.classList.add('ok'); }
        else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 450); }
      };
      box.appendChild(b);
    });
    st.appendChild(box);
  } else if (q.type === 'build') {
    const line = el('div', 'exline'), tiles = el('div', 'wtiles'), btns = [];
    let picked = [];
    const val = () => picked.map(i => q.tiles[i]).join(q.join);
    const paint = () => { line.textContent = val(); };
    const reset = () => { picked = []; btns.forEach(b => b.style.visibility = ''); paint(); line.classList.remove('bad'); };
    q.tiles.forEach((tx, i) => {
      const b = el('button', '', tx); btns.push(b);
      b.onclick = () => {
        if (b.style.visibility === 'hidden' || line.classList.contains('ok')) return;
        pop(); picked.push(i); b.style.visibility = 'hidden'; paint();
        if (picked.length === q.tiles.length) {
          const ok = val() === q.ans;
          if (mode === 'exam') q._given = val();
          if (result(ok, val())) { if (mode !== 'exam') line.classList.add('ok'); }
          else { line.classList.add('bad'); setTimeout(reset, 900); }
        }
      };
      tiles.appendChild(b);
    });
    const undo = el('button', 'peek', '↩️'); undo.onclick = () => {
      if (!picked.length || line.classList.contains('ok')) return;
      btns[picked.pop()].style.visibility = ''; paint(); pop();
    };
    st.appendChild(line); st.appendChild(tiles); st.appendChild(undo);
  } else {   // 'type': keyboard; the first `pre` letters are already written
    const word = q.ans, pre = q.pre || 0;
    // one box per letter; the boxes of each word stay together so a phrase only wraps between words
    const slots = el('div', 'slots' + (word.length > 6 ? ' exsm' : '')), cells = [];
    let wd = null;
    [...word].forEach((c, i) => {
      const sp = el('span', c === ' ' ? 'gap' : i < pre ? 'pre' : '', i < pre ? c : ''); cells.push(sp);
      if (c === ' ') { slots.appendChild(sp); wd = null; return; }
      if (!wd) { wd = el('div', 'exwd'); slots.appendChild(wd); }
      wd.appendChild(sp);
    });
    let typed = word.slice(0, pre), locked = false;
    const fillSpaces = () => { while (word[typed.length] === ' ') typed += ' '; };
    const paint = () => cells.forEach((s, i) => { s.textContent = typed[i] || ''; s.classList.remove('wrong'); });
    const kb = el('div', 'kb');
    LETTERS.forEach(ch => {
      const b = el('button', '', ch);
      b.onclick = () => {
        if (locked || typed.length >= word.length) return;
        typed += ch; fillSpaces(); pop(); paint();
        if (typed.length === word.length) {
          const ok = typed === word;
          if (mode === 'exam') q._given = typed;   // they may still change it before Next
          if (result(ok, typed)) { if (mode !== 'exam') locked = true; }
          else {
            cells.forEach((s, i) => { if (typed[i] !== word[i]) s.classList.add('wrong'); });
            locked = true;
            setTimeout(() => { const k = [...typed].findIndex((c, i) => c !== word[i]); typed = typed.slice(0, Math.max(pre, k)); fillSpaces(); paint(); locked = false; }, 1000);
          }
        }
      };
      kb.appendChild(b);
    });
    const del = el('button', 'del', '⌫'); del.onclick = () => { if (locked || typed.length <= pre) return; typed = typed.replace(/ +$/, '').slice(0, -1); pop(); paint(); };
    kb.appendChild(del);
    st.appendChild(slots); st.appendChild(kb);
  }
  if (mode === 'exam') st.appendChild(next);
}

/* ════════════ Screens ════════════ */
const exTitle = s => `🎓 ${s}`;
function daysToExam() {
  const d = store.get('examDate', '');
  if (!d) return null;
  const [y, m, dd] = d.split('-').map(Number), n = Math.round((new Date(y, m - 1, dd) - new Date(new Date().toDateString())) / 864e5);
  return n;
}
function exLevel(id) {
  const mocks = store.get('exmock_' + id, []).slice(-2);
  let pct = null, from = '';
  if (mocks.length) { pct = Math.round(mocks.reduce((a, m) => a + m.s / m.n, 0) / mocks.length * 100); from = 'mock'; }
  else {
    const s = store.get('exst_' + id, {}), r = ['ph', 'u3', 'u4', 'dict'].reduce((a, k) => a + (s[k] ? s[k].r : 0), 0), w = ['ph', 'u3', 'u4', 'dict'].reduce((a, k) => a + (s[k] ? s[k].w : 0), 0);
    if (r + w >= 20) { pct = Math.round(r / (r + w) * 100); from = 'practice'; }
  }
  if (pct === null) return { c: 'n', txt: 'Not started yet', pct };
  if (pct >= 85) return { c: 'g', txt: `🟢 Ready (${pct}%)`, pct, from };
  if (pct >= 70) return { c: 'y', txt: `🟡 Nearly ready (${pct}%)`, pct, from };
  return { c: 'r', txt: `🔴 Needs practice (${pct}%)`, pct, from };
}

function startExam() {
  const st = screen(exTitle(t('exam')));
  st.style.justifyContent = 'flex-start';
  const head = el('div', 'exhead');
  const dn = daysToExam();
  if (dn !== null && dn >= 0) head.appendChild(el('div', 'exbanner', dn === 0 ? '📅 The exam is <b>today</b>! You can do it! 💪' : `📅 Exam in <b>${num(dn)}</b> ${dn === 1 ? 'day' : 'days'}`));
  const last = exMocks().slice(-1)[0];
  if (last) head.appendChild(el('div', 'exbanner', `⏱️ Last practice exam: <b>${num(last.s)}/${num(last.n)}</b>`));
  st.appendChild(head);
  const g = el('div', 'skills');
  const tile = (icon, name, sub, bg, fn) => { const b = el('button', 'skill', `<i>${icon}</i><span>${name}<small>${sub}</small></span>`); b.style.background = bg; b.onclick = () => { pop(); fn(); }; g.appendChild(b); };
  tile('⏱️', 'Practice exam', '20 questions · 20 minutes · all 3 books', '#ffe08a', mockIntro);
  ['ph', 'u3', 'u4'].forEach(k => tile(EXSEC[k].icon, EXSEC[k].name, EXSEC[k].sub, EXSEC[k].bg, () => exSection(k)));
  tile('✍️', 'Dictation', 'Listen and write the words', EXSEC.dict.bg, dictMenu);
  tile('📝', 'Writing test', `Every word: cat → clown → princess → good morning · ${num(WT_ALL.length + WT_PHRASES.length)} words`, '#fff', wtMenu);
  const nm = exMisses().length;
  tile('🔁', 'My mistakes', nm ? `${num(nm)} to practise again` : 'No mistakes saved yet 🎉', '#f3e8ff', () => nm ? exMistakes() : celebrate('🎉', 'No mistakes to practise!'));
  st.appendChild(g);
  backTo(() => show('menu'));
}

function exSection(sec) {
  const S = EXSEC[sec], st = screen(exTitle(`${S.icon} ${S.name}`));
  st.style.justifyContent = 'flex-start';
  const s = exStats()[sec];
  if (s && s.r + s.w) st.appendChild(el('div', 'exbanner', `🎯 Right first time: <b>${Math.round(s.r / (s.r + s.w) * 100)}%</b> (${num(s.r)} of ${num(s.r + s.w)})`));
  const g = el('div', 'grid'); g.style.width = '100%';
  const mix = el('button', 'tile', `<i>🎲</i>Mixed practice<small>8 questions</small>`); mix.style.background = S.bg;
  mix.onclick = () => { pop(); exPractice(`${S.icon} ${S.name}`, () => makeSet(() => makeQ(sec), 8), () => exSection(sec)); };
  g.appendChild(mix);
  EXF[sec].forEach(f => {
    const b = el('button', 'tile', `<i>${f.icon}</i>${f.name}`); b.style.background = 'var(--card)';
    b.onclick = () => { pop(); exPractice(`${f.icon} ${f.name}`, () => makeSet(() => makeQ(sec, f.id), 6), () => exSection(sec)); };
    g.appendChild(b);
  });
  st.appendChild(g);
  backTo(startExam);
}

function exProgress(i, n) {
  return el('div', 'exprog', `${num(i + 1)} / ${num(n)}<div class="bar2"><div style="width:${i / n * 100}%"></div></div>`);
}

// Practice round: feedback after each question, score at the end. makeQs() gives a fresh list each round.
function exPractice(title, makeQs, back, fromMistakes = false) {
  const qs = makeQs();
  if (!qs.length) { celebrate('🎉', 'No mistakes to practise!'); back(); return; }
  let score = 0;
  const step = i => {
    if (i >= qs.length) return exPracticeEnd(title, score, qs.length, back, () => exPractice(title, makeQs, back, fromMistakes));
    const st = screen(exTitle(title));
    st.appendChild(exProgress(i, qs.length));
    exShow(st, qs[i], 'practice', ok => { if (ok) score++; exNote(qs[i], ok, fromMistakes); }, () => step(i + 1));
    backTo(back);
  };
  step(0);
}
function exPracticeEnd(title, score, n, back, again) {
  const st = screen(exTitle(title)), pct = score / n;
  st.appendChild(el('div', 'pic', pct >= 0.8 ? '🏆' : pct >= 0.5 ? '🌟' : '💪'));
  st.appendChild(el('div', 'exres', `${num(score)}/${num(n)}`));
  st.appendChild(el('div', 'prompt', pct >= 0.8 ? 'Excellent!' : pct >= 0.5 ? 'Good work! Keep going!' : "Let's practise again!"));
  if (pct >= 0.8) { addStars(2); celebrate('🏆', t('great')); }
  const row = el('div', 'opts');
  const a = el('button', 'opt txt', '🔁 ' + t('again')); a.onclick = () => { pop(); again(); };
  const b = el('button', 'opt txt', '⬅️ Back'); b.onclick = () => { pop(); back(); };
  row.append(a, b); st.appendChild(row);
  backTo(back);
}
function exMistakes() {
  exPractice('🔁 My mistakes', () => exMisses().slice(-10).reverse().map(q => ({ ...q })), startExam, true);
}

/* ──── ✍️ Dictation */
function dictMenu() {
  const st = screen(exTitle('✍️ Dictation'));
  const s = exStats().dict;
  if (s && s.r + s.w) st.appendChild(el('div', 'exbanner', `🎯 Right first time: <b>${Math.round(s.r / (s.r + s.w) * 100)}%</b>`));
  st.appendChild(el('div', 'prompt', 'Listen to the word. Write it.'));
  const g = el('div', 'skills');
  [['ph', '🔤 Phonics words'], ['u3', '🚌 Unit 3 words'], ['u4', '👸 Unit 4 words'], ['all', '🎲 All the books']].forEach(([k, name]) => {
    const b = el('button', 'skill', `<i>${name.split(' ')[0]}</i><span>${name.slice(name.indexOf(' ') + 1)}<small>10 words</small></span>`);
    b.style.background = k === 'all' ? '#ffe08a' : EXSEC[k].bg;
    b.onclick = () => { pop(); exPractice('✍️ Dictation', () => makeSet(() => dictQ(k), 10), dictMenu); };
    g.appendChild(b);
  });
  st.appendChild(g);
  backTo(startExam);
}

/* ──── 📝 Writing test: every word of the 3 books */
function wtMenu() {
  const st = screen(exTitle('📝 Writing test'));
  st.style.justifyContent = 'flex-start';
  st.appendChild(el('div', 'prompt', 'Listen. Write every word.'));
  const g2 = el('div', 'skills');
  const wt = (icon, name, sub, bg, keys) => {
    const n = keys.reduce((a, k) => a + WT_GROUPS[k].words.length, 0);
    const b = el('button', 'skill', `<i>${icon}</i><span>${name}<small>${sub} · ${num(n)} words</small></span>`);
    b.style.background = bg;
    b.onclick = () => { pop(); exPractice(`📝 ${name}`, () => wtSet(keys), wtMenu); };
    g2.appendChild(b);
  };
  wt('📝', 'All the words', 'small → long → greetings', '#ffe08a', ['w3', 'w4', 'w6', 'wp']);
  Object.entries(WT_GROUPS).forEach(([k, G]) => wt(G.icon, G.name, G.sub, '#fff', [k]));
  st.appendChild(g2);
  backTo(startExam);
}

/* ──── ⏱️ Practice exam (mock): 20 questions, 20 minutes, no help, then a review of mistakes */
const MOCK_MIN = 20;
function mockSet() {
  const plan = [
    ['ph', ['miss', 'name2', 'pic3', 'odd', 'rhyme', 'onset', 'unscr', 'sight', 'famw', 'listen', 'hidden'], 6],
    ['u3', ['aan', 'jumble', 'reply', 'convo', 'fast', 'describe', 'readpick', 'colour', 'isit', 'what', 'shorti', 'listen'], 6],
    ['u4', ['tick', 'heshe', 'isshe', 'ami', 'capital', 'poem', 'letters', 'shorto', 'right', 'listen'], 6]];
  const qs = [];
  plan.forEach(([sec, fmts, n]) => {
    const chosen = shuffle(fmts).slice(0, n);
    if (!chosen.includes('listen')) chosen[n - 1] = 'listen';   // every book has one listening question
    chosen.forEach(f => qs.push(makeQ(sec, f)));
  });
  qs.push(...makeSet(() => dictQ('all'), 2));
  return qs;
}
function mockIntro() {
  const st = screen(exTitle('⏱️ Practice exam'));
  st.appendChild(el('div', 'pic', '📝'));
  st.appendChild(el('div', 'prompt', `${num(20)} questions · ${num(MOCK_MIN)} minutes`));
  st.appendChild(el('div', 'voicehelp', '• Like the real exam: no help, no stars lost.<br>• Choose your answer, then press <b>Next ➡️</b>.<br>• At the end you see your score and every mistake with the right answer.'));
  const go = el('button', 'exnext', '▶️ Start'); go.onclick = () => { pop(); runMock(); };
  st.appendChild(go);
  backTo(startExam);
}
function runMock() {
  const qs = mockSet(), answers = [], t0 = Date.now(), endAt = t0 + MOCK_MIN * 60 * 1000;
  let over = false, timer = null;
  const finish = () => { if (over) return; over = true; clearInterval(timer); mockEnd(qs, answers, Math.round((Date.now() - t0) / 1000)); };
  const step = i => {
    if (over) return;
    if (i >= qs.length) return finish();
    const st = screen(exTitle('⏱️ Practice exam'));
    const top = el('div', 'exprog'); top.appendChild(exProgress(i, qs.length));
    const tm = el('div', 'extimer'); top.appendChild(tm); st.appendChild(top);
    clearInterval(timer);
    const tick = () => {
      if (!document.body.contains(tm)) { clearInterval(timer); return; }
      const left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      tm.textContent = `⏱️ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; tm.classList.toggle('low', left < 120);
      if (!left) finish();
    };
    tick(); timer = setInterval(tick, 1000);
    answers[i] = { ok: false, given: '' };
    exShow(st, qs[i], 'exam', (ok, given) => { answers[i] = { ok, given }; }, () => {
      const q = qs[i];   // the answer can change until Next: use the latest choice
      if (q._given !== undefined) answers[i] = { ok: q._given === q.ans, given: q._given };
      step(i + 1);
    });
    backTo(() => { clearInterval(timer); over = true; startExam(); });
  };
  step(0);
}
const givenLabel = (q, g) => !g ? '—' : q.lab && q.lab[g] ? q.lab[g] : g;
function mockEnd(qs, answers, secs) {
  qs.forEach((q, i) => { const a = answers[i] || { ok: false }; delete q._given; exNote(q, a.ok, false); });
  const score = answers.filter(a => a && a.ok).length, n = qs.length, sec = {};
  qs.forEach((q, i) => { const k = q.sec; sec[k] = sec[k] || [0, 0]; sec[k][1]++; if (answers[i] && answers[i].ok) sec[k][0]++; });
  const mocks = exMocks(); mocks.push({ d: today(), s: score, n, sec, secs }); store.set('exmock_' + kid.id, mocks.slice(-30));
  const stars = Math.max(1, Math.round(score / 2)); addStars(stars);
  const st = screen(exTitle('⏱️ Practice exam'));
  st.style.justifyContent = 'flex-start';
  const pct = score / n;
  st.appendChild(el('div', 'pic', pct >= 0.85 ? '🏆' : pct >= 0.7 ? '🌟' : '💪'));
  st.appendChild(el('div', 'exres', `${num(score)}/${num(n)}`));
  st.appendChild(el('div', 'prompt', `${pct >= 0.85 ? 'Excellent! You are ready!' : pct >= 0.7 ? 'Very good! Nearly there!' : "Good try! Let's practise the mistakes."} +${num(stars)} ⭐`));
  st.appendChild(el('div', 'note', `⏱️ ${Math.floor(secs / 60)} min ${secs % 60} s`));
  const grid = el('div', 'exsecs');
  ['ph', 'u3', 'u4', 'dict'].forEach(k => { if (sec[k]) grid.appendChild(el('div', '', `${EXSEC[k].icon}<b>${num(sec[k][0])}/${num(sec[k][1])}</b>${EXSEC[k].name.split(' · ')[0]}`)); });
  st.appendChild(grid);
  celebrate(pct >= 0.7 ? '🏆' : '⭐', `${score} / ${n}`, 1800);
  const wrongs = qs.map((q, i) => ({ q, a: answers[i] })).filter(x => !(x.a && x.a.ok));
  if (wrongs.length) {
    st.appendChild(el('div', 'sec', `❌ Mistakes (${num(wrongs.length)}) — look at the right answers`));
    const rev = el('div', 'exrev');
    wrongs.forEach(({ q, a }) => {
      const it = el('div', 'exitem');
      it.appendChild(el('div', '', `<b>${EXSEC[q.sec].icon} ${q.ins}</b>`));
      if (q.html) it.appendChild(el('div', 'exstim', q.html));
      if (q.listen) it.appendChild(el('div', '', `🔊 “${q.say}”`));
      it.appendChild(el('div', 'exno', `✖ Your answer: ${givenLabel(q, a && a.given)}`));
      const r = el('div', 'exyes', `✔ Right answer: ${givenLabel(q, q.ans)}`);
      const sp = speakBtn(q.after || (q.lab ? (q.say || q.ans) : q.ans)); sp.style.marginInlineStart = '8px'; r.appendChild(sp);
      it.appendChild(r); rev.appendChild(it);
    });
    st.appendChild(rev);
  }
  const row = el('div', 'opts');
  if (wrongs.length) { const m = el('button', 'opt txt', '🔁 Practise my mistakes'); m.onclick = () => { pop(); exMistakes(); }; row.appendChild(m); }
  const b = el('button', 'opt txt', '⬅️ Back'); b.onclick = () => { pop(); startExam(); }; row.appendChild(b);
  st.appendChild(row);
  backTo(startExam);
}

/* ════════════ Menu tile ════════════ */
GAMES.splice(1, 0, { id: 'exam', icon: '🎓', bg: '#ffe08a', run: () => startExam() });   // after 📅 Today (extras.js badges the first tile)
const _renderMenuE = renderMenu;
renderMenu = function () {
  _renderMenuE();
  const b = document.querySelector('#tiles [data-g="exam"]'), dn = daysToExam();
  if (b && dn !== null && dn >= 0) b.insertAdjacentHTML('beforeend', `<span class="badge">📅 ${dn ? num(dn) : 'today'}</span>`);
};

/* ════════════ The books' words in the other games ════════════ */
(() => {
  const u = n => UNITS.find(x => x.n === n);
  const addTo = (list, rows) => rows.forEach(r => { if (!list.some(x => x[0] === r[0])) list.push(r); });
  addTo(u(1).phonics, [['jam', '🫙'], ['ram', '🐏'], ['cap', '🧢'], ['pan', '🍳'], ['dad', '👨‍👦'], ['rat', '🐀'], ['bat', '🏏'], ['tap', '🚰'], ['can', '🥫']]);
  addTo(u(3).words, [['ship', '🚢', 'کەشتی', 'سفينة'], ['motorbike', '🏍️', 'ماتۆڕسکیل', 'دراجة نارية'], ['insect', '🐞', 'مێروو', 'حشرة'], ['grey', '🩶', 'خۆڵەمێشی', 'رمادي']]);
  addTo(u(4).words, [['princess', '👸', 'شازادە', 'أميرة'], ['clown', '🤡', 'گاڵتەچی', 'مهرّج'], ['balloon', '🎈', 'بالۆن', 'بالون'],
    ['funny', '🤪', 'پێکەنیناوی', 'مضحك'], ['pretty', '🌷', 'جوان', 'جميل'], ['old', '👴', 'پیر', 'كبير السن'], ['long', '🐍', 'درێژ', 'طويل']]);
  addTo(u(4).phonics, [['fog', '🌫️']]);
  // ALL_WORDS was built before this file loaded: add the new words the same way
  const seen = new Set(ALL_WORDS.map(o => o.w));
  UNITS.forEach(un => [...un.words, ...un.phonics].forEach(w => {
    if (/^[a-z]{2,8}$/.test(w[0]) && !seen.has(w[0])) { seen.add(w[0]); ALL_WORDS.push({ w: w[0], pic: w[1], ckb: w[2], ar: w[3], unit: un.n }); }
  }));
})();

/* ════════════ 👪 Parents › 🎓 Exam readiness ════════════ */
function showExamReady() {
  const [m, box] = parentModal(`🎓 ${t('exReady')}`);
  const dRow = el('div', 'exdate', '📅 Exam date: ');
  const inp = el('input'); inp.type = 'date'; inp.value = store.get('examDate', '');
  inp.onchange = () => { store.set('examDate', inp.value); m.remove(); showExamReady(); };
  dRow.appendChild(inp); box.appendChild(dRow);
  const dn = daysToExam();
  if (dn !== null) box.appendChild(el('div', 'note', dn > 0 ? `${dn} ${dn === 1 ? 'day' : 'days'} to go` : dn === 0 ? 'The exam is today' : 'This date has passed'));
  KIDS.forEach(k => {
    const lv = exLevel(k.id), mocks = store.get('exmock_' + k.id, []), s = store.get('exst_' + k.id, {}), miss = store.get('exmiss_' + k.id, []);
    const best = mocks.reduce((b, x) => x.s / x.n > (b ? b.s / b.n : -1) ? x : b, null), last = mocks[mocks.length - 1];
    const pctOf = key => s[key] && s[key].r + s[key].w ? Math.round(s[key].r / (s[key].r + s[key].w) * 100) : null;
    const card = el('div', 'stcard');
    card.innerHTML = `<h3>${photoOf(k) ? `<img src="${photoOf(k)}" alt="">` : k.face} ${k.name}</h3><div class="exlvl ${lv.c}">${lv.txt}</div>`;
    const nums = el('div', 'stnums');
    nums.innerHTML = `<div><b>${mocks.length}</b>⏱️ tests</div><div><b>${last ? `${last.s}/${last.n}` : '—'}</b>last</div><div><b>${best ? `${best.s}/${best.n}` : '—'}</b>best</div><div><b>${miss.length}</b>🔁 to redo</div>`;
    card.appendChild(nums);
    const bars = el('div', 'stnums');
    bars.innerHTML = ['ph', 'u3', 'u4', 'dict'].map(key => { const p = pctOf(key); return `<div><b style="color:${p === null ? 'var(--muted)' : p >= 85 ? 'var(--ok)' : p >= 70 ? '#a87400' : 'var(--bad)'}">${p === null ? '—' : p + '%'}</b>${EXSEC[key].icon} ${EXSEC[key].name.split(' · ')[0]}</div>`; }).join('');
    card.appendChild(bars);
    const weak = ['ph', 'u3', 'u4', 'dict'].filter(key => s[key] && s[key].r + s[key].w >= 5).sort((a, b) => pctOf(a) - pctOf(b))[0];
    if (weak && pctOf(weak) < 85) card.appendChild(el('div', 'stline', `💡 Practise next: <b>${EXSEC[weak].icon} ${EXSEC[weak].name}</b> (${pctOf(weak)}% right first time)`));
    const words = [...new Set(miss.map(q => q.word).filter(Boolean))].slice(-12);
    if (words.length) card.appendChild(el('div', 'stline', `🔤 Tricky words: ${words.map(w => `<span>${w}</span>`).join('')}`));
    if (mocks.length) card.appendChild(el('div', 'stline', `📈 Tests: ${mocks.slice(-8).map(x => `<span>${fmtDay(x.d)} · ${x.s}/${x.n}</span>`).join('')}`));
    if (!mocks.length) card.appendChild(el('div', 'note', 'Tip: ask her to do 🎓 › ⏱️ Practice exam once, to see where she stands.'));
    box.appendChild(card);
  });
  box.appendChild(el('div', 'note', '🟢 85%+ ready · 🟡 70–84% nearly · 🔴 under 70% needs practice (average of the last 2 practice exams)'));
  const c = el('button', 'opt txt', t('close')); c.style.boxShadow = 'none'; c.onclick = () => m.remove(); box.appendChild(c);
}
// add "🎓 Exam readiness" at the top of the Parents list (the list is built after the adult check)
const _parentGateE = parentGate;
parentGate = function (onOk) {
  _parentGateE(() => {
    onOk();
    const list = [...document.querySelectorAll('.modal .plist')].pop();
    if (list && !list.querySelector('.exready')) {
      const b = el('button', 'exready', `🎓 ${t('exReady')}`);
      b.onclick = () => { list.closest('.modal').remove(); showExamReady(); };
      list.prepend(b);
    }
  });
};

/* ──── Teacher report: add the practice exam results */
const _reportTextE = reportText;
reportText = function (k) {
  const lines = _reportTextE(k).split('\n'), mocks = store.get('exmock_' + k.id, []);
  if (mocks.length) {
    const last = mocks[mocks.length - 1], best = mocks.reduce((b, x) => Math.max(b, x.s / x.n), 0);
    lines.splice(4, 0, `• English exam practice: ${mocks.length} practice test${mocks.length > 1 ? 's' : ''}, last ${last.s}/${last.n}, best ${Math.round(best * 100)}%`);
  }
  return lines.join('\n');
};
