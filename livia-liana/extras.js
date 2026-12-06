/* ═══════════════════════════════════════════════════════════════
   Extras
   • ⚡ Twin race — Livia vs Liana on one tablet (split screen)
   • 📅 Daily challenge — 5 questions a day, with a days-in-a-row streak
   • 📖 Little stories — one short story per book unit, read aloud with
     the words lighting up, then 3 questions
   Uses helpers from index.html, english.js, skills.js and family.js.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  race:      ['⚡ لیڤیا دژی لیانا', '⚡ ليفيا ضد ليانا', '⚡ Livia vs Liana'],
  raceWin:   ['بردیەوە!', 'فازت!', 'wins!'],
  wellDone:  ['👏 زۆر باش بوو!', '👏 أحسنتِ!', '👏 Well done!'],
  again:     ['دووبارە', 'مرة أخرى', 'Play again'],
  home:      ['سەرەکی', 'الرئيسية', 'Home'],
  firstTo:   ['یەکەم کەس بە ٥ خاڵ دەباتەوە', 'أول من يصل إلى ٥ نقاط يفوز', 'First to 5 points wins'],
  daily:     ['ئەمڕۆ', 'تحدي اليوم', 'Today'],
  dailyT:    ['تەحەدای ئەمڕۆ', 'تحدي اليوم', "Today's challenge"],
  dailyDone: ['تەحەدای ئەمڕۆ تەواو بوو!', 'أنهيتِ تحدي اليوم!', "Today's challenge is done!"],
  daysRow:   ['ڕۆژ لە دوای یەک', 'أيام متتالية', 'days in a row'],
  firstTry:  ['لە یەکەم هەوڵدا', 'من أول محاولة', 'first try'],
  weekPrize: ['🏆 حەوت ڕۆژ! +١٠ ئەستێرە', '🏆 سبعة أيام! +١٠ نجوم', '🏆 7 days! +10 stars'],
  comeBack:  ['سبەی وەرەوە بۆ تەحەدایەکی نوێ!', 'عودي غداً لتحدٍّ جديد!', 'Come back tomorrow for a new one!'],
  stories:   ['چیرۆکەکان', 'القصص', 'Stories'],
  storySub:  ['گوێ بگرە و بخوێنەوە', 'استمعي واقرئي', 'Listen and read'],
  questions: ['پرسیار', 'أسئلة', 'Questions'],
  theEnd:    ['کۆتایی!', 'النهاية!', 'The end!']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  /* race */
  #race{position:fixed;inset:0;z-index:25;background:var(--bg);display:flex;flex-direction:column;user-select:none}
  #race .half{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px 12px;position:relative;overflow:hidden;min-height:0}
  #race .half.top{transform:rotate(180deg)}
  #race .half.livia{background:var(--livia-soft);--me:var(--livia)} #race .half.liana{background:var(--liana-soft);--me:var(--liana)}
  #race .who{display:flex;align-items:center;gap:8px;font-weight:900;font-size:18px}
  #race .who img,#race .who span.f{width:40px;height:40px;border-radius:50%;object-fit:cover;display:grid;place-items:center;font-size:26px;background:#fff}
  #race .pts{letter-spacing:2px;font-size:16px}
  #race .x{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;width:46px;height:46px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.2);font-size:20px}
  #race .mid{height:6px;background:#fff;flex:none}
  #race .half.win{box-shadow:inset 0 0 0 6px var(--ok)}
  #race .half.locked .opt{opacity:.45}
  #race .flash{position:absolute;inset:0;display:grid;place-items:center;font-size:64px;pointer-events:none;animation:popin .4s}
  #race .end{display:grid;gap:10px;justify-items:center;text-align:center;font-size:26px;font-weight:900}
  #race .end button{padding:10px 22px;border-radius:16px;background:var(--me);color:#fff;font-weight:900;font-size:18px}
  #race .end button.ghost{background:#fff;color:var(--ink)}
  @media (orientation:landscape){#race{flex-direction:row} #race .half.top{transform:none} #race .mid{width:6px;height:auto}}
  .qpic{font-size:64px;line-height:1.1;display:flex;align-items:center;justify-content:center;min-height:70px}
  .qtext{font-size:36px;font-weight:900;color:var(--me);direction:ltr}
  .q .opts{gap:10px}
  .q .opt{min-width:72px;height:72px;font-size:30px}
  .q .opt.txt{height:auto;min-height:56px;font-size:20px;width:auto;min-width:110px}
  .q{display:flex;flex-direction:column;align-items:center;gap:10px}
  /* daily */
  .dots{display:flex;gap:8px;justify-content:center}
  .dots span{width:16px;height:16px;border-radius:50%;background:var(--line)}
  .dots span.done{background:var(--ok)} .dots span.now{background:var(--me)}
  .result{display:grid;gap:10px;justify-items:center;text-align:center}
  .result .big{font-size:60px}
  .result b{font-size:26px}
  .tile .badge{font-size:13px;font-weight:900;color:var(--me)}
  .racebtn{width:min(100%,320px);padding:14px 18px;border-radius:24px;font-size:20px;font-weight:900;color:#fff;
    background:linear-gradient(90deg,var(--livia),var(--liana));box-shadow:0 6px 0 rgba(0,0,0,.12)}
  /* stories */
  .stories{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;width:100%}
  .story-card{background:var(--card);border-radius:22px;padding:14px 8px;box-shadow:0 5px 0 var(--line);display:grid;justify-items:center;gap:4px;font-weight:800;direction:ltr}
  .story-card i{font-style:normal;font-size:44px}
  .story-card small{color:var(--muted);font-weight:700}
  .page{display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;width:100%;max-width:520px}
  .scene{font-size:84px;line-height:1.1;background:var(--card);border-radius:30px;padding:18px 24px;box-shadow:0 6px 0 var(--line);min-width:220px}
  .line{font-size:28px;font-weight:800;line-height:1.5;direction:ltr;display:flex;flex-wrap:wrap;justify-content:center;gap:4px 8px}
  .line span{padding:0 4px;border-radius:8px;cursor:pointer;transition:background .15s,color .15s}
  .line span.lit{background:var(--me);color:#fff}
  .pager{display:flex;gap:12px;align-items:center;direction:ltr}
  .pager .n{font-weight:800;color:var(--muted)}
</style>`);

/* ──── Question generator shared by the race and the daily challenge */
const COUNT_EMOJI = ['🍎', '⭐', '🐟', '🌸', '🎈', '🐞', '🍪', '🐥'];
function genQ(kinds) {
  const kind = pick(kinds), pool = ALL_WORDS.filter(o => o.w.length <= 7);
  const pics = (w, n) => shuffle([w, ...distractors(pool, w, n)]).map(o => ({ key: o.w, html: `<span class="op-pic">${o.pic}</span>` }));
  const w = pick(pool);
  switch (kind) {
    case 'picWord': return { pic: w.pic, opts: shuffle([w, ...distractors(pool, w, 2)]).map(o => ({ key: o.w, html: o.w })), ans: w.w, wide: true, after: w.w };
    case 'wordPic': return { text: w.w, opts: pics(w, 2), ans: w.w, after: w.w };
    case 'hear':    return { hear: w.w, opts: pics(w, 2), ans: w.w };
    case 'upLow': {
      const l = pick(LETTERS), up = Math.random() < 0.5;
      return { text: up ? l.toUpperCase() : l, opts: shuffle([l, ...others(LETTERS, l, 2)]).map(x => ({ key: x, html: up ? x : x.toUpperCase() })), ans: l };
    }
    case 'count': {
      const n = 1 + rnd(10), e = pick(COUNT_EMOJI);
      return { pic: `<div class="many" style="font-size:30px;max-width:260px">${Array(n).fill(`<span>${e}</span>`).join('')}</div>`,
        opts: numberChoices(n, 10, 1).map(x => ({ key: String(x), html: String(x) })), ans: String(n), after: NUMW[n] };
    }
    case 'gap': {
      const g = pick(pool.filter(o => o.w.length <= 5 && /[aeiou]/.test(o.w))), idx = [...g.w].map((c, i) => 'aeiou'.includes(c) ? i : -1).filter(i => i >= 0);
      const gi = pick(idx), ans = g.w[gi];
      return { pic: g.pic, text: [...g.w].map((c, i) => i === gi ? '_' : c).join(''), opts: shuffle([ans, ...others('aeiou'.split(''), ans, 2)]).map(x => ({ key: x, html: x })), ans, after: g.w };
    }
    case 'sentence': {
      const r = pick(UNITS).quiz();
      return { pic: r.pic, text: `<span style="font-size:24px;color:var(--ink)">${r.q}</span>`, hearText: r.q, opts: r.opts.map(o => ({ key: o, html: o })), ans: r.ans, wide: true, col: true, after: r.after || r.ans };
    }
  }
}
// Build the question; onPick(correct, button) is called on each tap
function renderQ(q, onPick) {
  const box = el('div', 'q');
  if (q.pic) box.appendChild(el('div', 'qpic', q.pic));
  if (q.text) box.appendChild(el('div', 'qtext', q.text));
  if (q.hear || q.hearText) { const b = el('button', 'speak', '🔊'); b.style.width = b.style.height = q.hear ? '76px' : '56px'; b.style.fontSize = q.hear ? '38px' : '26px'; b.onclick = () => sayEn(q.hear || q.hearText); box.appendChild(b); }
  const opts = el('div', 'opts' + (q.col ? ' col' : ''));
  q.opts.forEach(o => {
    const b = el('button', 'opt' + (q.wide ? ' txt' : ''), o.html); b.style.direction = 'ltr';
    b.onclick = () => onPick(o.key === q.ans, b);
    opts.appendChild(b);
  });
  box.appendChild(opts);
  return box;
}

/* ═════════ ⚡ TWIN RACE ═════════ */
const RACE_KINDS = ['picWord', 'wordPic', 'hear', 'upLow', 'count', 'gap'];
const RACE_TO = 5;
function startRace() {
  document.getElementById('race')?.remove();
  const ov = el('div'); ov.id = 'race';
  const faceOf = k => photoOf(k) ? `<img src="${photoOf(k)}" alt="">` : `<span class="f">${k.face}</span>`;
  const players = KIDS.map((k, i) => ({ k, score: 0, el: el('div', `half ${k.id}${i === 0 ? ' top' : ''}`) }));
  const close = el('button', 'x', '✖'); close.onclick = () => { speechSynthesis?.cancel?.(); ov.remove(); renderHome(); };
  ov.appendChild(players[0].el); ov.appendChild(el('div', 'mid')); ov.appendChild(players[1].el); ov.appendChild(close);
  document.body.appendChild(ov);
  let over = false, q = null, lockT = [];
  const header = p => `<div class="who">${faceOf(p.k)} ${p.k.name} <span class="pts">${'⭐'.repeat(p.score)}${'▫️'.repeat(RACE_TO - p.score)}</span></div>`;
  function round() {
    over = false; q = genQ(RACE_KINDS);
    players.forEach((p, i) => {
      p.el.classList.remove('win', 'locked'); p.el.innerHTML = header(p);
      p.el.appendChild(renderQ(q, (ok, b) => pickAns(i, ok, b)));
    });
    if (q.hear) setTimeout(() => sayEn(q.hear), 300);
  }
  function pickAns(i, ok, b) {
    const p = players[i];
    if (over || p.el.classList.contains('locked')) return;
    if (!ok) {   // wrong: this player waits a moment
      b.classList.add('bad'); oops(); loseStar(1, p.k.id); p.el.classList.add('locked');
      clearTimeout(lockT[i]); lockT[i] = setTimeout(() => p.el.classList.remove('locked'), 1200);
      return;
    }
    over = true; p.score++; b.classList.add('ok'); p.el.classList.add('win'); yay();
    p.el.appendChild(el('div', 'flash', '⭐'));
    if (q.after) setTimeout(() => sayEn(q.after), 300);
    if (p.score >= RACE_TO) setTimeout(() => finish(p), 900);
    else setTimeout(round, 1600);
  }
  function finish(winner) {
    winner.el.classList.add('win'); confetti(); tone([523, 659, 784, 1047, 784, 1047], 0.14, 'triangle');
    players.forEach(p => {
      const won = p === winner, add = won ? 3 : 1;
      giveStars(p.k.id, add);
      p.el.innerHTML = `<div class="end"><div style="font-size:70px">${won ? '🏆' : '🎖️'}</div>
        <div>${won ? `${p.k.name} ${t('raceWin')}` : t('wellDone')}</div><div style="font-size:18px">⭐ +${num(add)}</div>
        <div class="row"><button type="button" class="again">🔁 ${t('again')}</button><button type="button" class="ghost home">🏠 ${t('home')}</button></div></div>`;
      p.el.querySelector('.again').onclick = startRace;
      p.el.querySelector('.home').onclick = () => { ov.remove(); renderHome(); };
    });
    say(`${winner.k.name} wins!`, 2);
  }
  // start screen: both tap "ready"
  players.forEach(p => {
    p.el.innerHTML = `${header(p)}<div class="end"><div style="font-size:16px">${t('firstTo')}</div><button type="button" class="go">▶️ ${p.k.name}</button></div>`;
  });
  let ready = 0;
  players.forEach(p => {
    const b = p.el.querySelector('.go');
    b.onclick = () => { if (b.disabled) return; b.disabled = true; b.textContent = '✅'; pop(); if (++ready === 2) setTimeout(round, 500); };
  });
}

/* ═════════ 📅 DAILY CHALLENGE ═════════ */
const DAILY_KINDS = ['picWord', 'wordPic', 'hear', 'upLow', 'count', 'gap', 'sentence'];
const dayStr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dayStr(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
const dailyInfo = () => store.get('daily_' + kid.id, { last: null, streak: 0, best: 0 });
const dailyStreak = () => { const d = dailyInfo(); return (d.last === today() || d.last === yesterday()) ? d.streak : 0; };

function startDaily() {
  let i = 0, first = 0, tries = 0;
  const N = 5;
  const next = () => {
    const st = screen(`📅 ${t('dailyT')}`);
    st.appendChild(el('div', 'dots', Array.from({ length: N }, (_, k) => `<span class="${k < i ? 'done' : k === i ? 'now' : ''}"></span>`).join('')));
    const q = genQ(DAILY_KINDS); tries = 0;
    let done = false;
    st.appendChild(renderQ(q, (ok, b) => {
      if (done) return;
      if (!ok) { tries++; b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); return; }
      done = true; if (tries === 0) first++; b.classList.add('ok'); addStars(1); celebrate('⭐', t('great'));
      if (q.after) setTimeout(() => sayEn(q.after), 700);
      setTimeout(() => { i++; i < N ? next() : finish(); }, q.after && q.wide ? 2200 : 1500);
    }));
    if (q.hear || q.hearText) setTimeout(() => sayEn(q.hear || q.hearText), 300);
  };
  const finish = () => {
    const d = dailyInfo(), t0 = today(), firstToday = d.last !== t0;
    let prize = '';
    if (firstToday) {
      d.streak = d.last === yesterday() ? d.streak + 1 : 1; d.best = Math.max(d.best || 0, d.streak); d.last = t0;
      store.set('daily_' + kid.id, d);
      addStars(3);
      if (d.streak % 7 === 0) { addStars(10); prize = `<div style="font-size:20px;font-weight:900">${t('weekPrize')}</div>`; }
    }
    const st = screen(`📅 ${t('dailyT')}`);
    st.appendChild(el('div', 'result', `<div class="big">${first === N ? '🏆' : first >= 3 ? '🌟' : '👏'}</div>
      <b>${t('dailyDone')}</b><div style="font-size:22px;font-weight:800">⭐ ${num(first)} / ${num(N)} · ${t('firstTry')}</div>
      <div style="font-size:26px;font-weight:900;color:var(--me)">🔥 ${num(d.streak)} ${L === 2 && d.streak === 1 ? 'day in a row' : t('daysRow')}</div>${prize}
      <div class="note">${t('comeBack')}</div>`));
    confetti(); yay(); say(t('dailyDone'));
  };
  next();
}
// Daily challenge goes first on the menu, with the streak and a ✓ when done today
GAMES.unshift({ id: 'daily', icon: '📅', bg: '#fff0c2', run: () => startDaily() });
const _renderMenu = renderMenu;
renderMenu = function () {
  _renderMenu();
  const tile = $('tiles').querySelector('.tile');
  if (tile) tile.insertAdjacentHTML('beforeend', `<span class="badge">${dailyInfo().last === today() ? '✅ ' : ''}🔥 ${num(dailyStreak())}</span>`);
};

/* ──── Home screen: race button */
const _renderHome2 = renderHome;
renderHome = function () {
  _renderHome2();
  if (!$('raceBtn')) {
    const b = el('button', 'racebtn', ''); b.id = 'raceBtn'; b.type = 'button'; b.onclick = () => { pop(); startRace(); };
    $('kids').insertAdjacentElement('afterend', b);
  }
  $('raceBtn').textContent = t('race');
};
renderHome();

/* ═════════ 📖 LITTLE STORIES (one per unit, using its words and sentences) ═════════
   Each page: [picture, sentence]. {me} and {sis} become the girls' names. */
const STORIES = [
  { u: 1, title: "Toby's Toys", icon: '🧸', pages: [
    ['🧸', 'This is Toby. Toby is a teddy.'], ['⚽🔴', 'Look! It is a ball. It is red.'], ['🪁🔵', 'Is it a kite? Yes, it is. It is blue.'],
    ['🚗🟡', 'Is it a train? No. It is a car. It is yellow.'], ['🧸😀', 'Toby is happy. Toby likes his toys!']],
    qs: [{ q: 'Is the ball red?', opts: ['Yes, it is.', "No, it isn't."], ans: 'Yes, it is.' },
         { q: 'Is the car blue?', opts: ['Yes, it is.', "No, it isn't."], ans: "No, it isn't." },
         { q: 'Who is Toby?', opts: ['🧸', '🐶', '🐱'], ans: '🧸', pics: true }] },
  { u: 2, title: 'My School Bag', icon: '🎒', pages: [
    ['🎒', 'This is my bag. It is pink.'], ['📘', 'What is it? It is a book.'], ['✏️', 'It is a pencil. It is small.'],
    ['📏', 'Is it a pen? No, it isn\'t. It is a ruler.'], ['🪑🎒', 'Look! My bag is on the chair.']],
    qs: [{ q: 'Is the bag pink?', opts: ['Yes, it is.', "No, it isn't."], ans: 'Yes, it is.' },
         { q: 'Is the pencil big?', opts: ['Yes, it is.', "No, it isn't."], ans: "No, it isn't." },
         { q: 'Where is the bag?', opts: ['On the chair.', 'In the box.', 'Under the desk.'], ans: 'On the chair.' }] },
  { u: 3, title: 'Fast and Slow', icon: '🚲', pages: [
    ['🚲', 'Look! A red bike. It is fast.'], ['🚌', 'This is a big bus. It is yellow.'], ['⛵', 'It isn\'t a car. It is a boat.'],
    ['✈️', 'A plane can fly. It is very fast!'], ['🌧️☂️', 'Oh no, rain! Here is my umbrella.']],
    qs: [{ q: 'Is the bus yellow?', opts: ['Yes, it is.', "No, it isn't."], ans: 'Yes, it is.' },
         { q: 'What is it?', pic: '⛵', opts: ["It's a boat.", "It's a car.", "It's a bus."], ans: "It's a boat." },
         { q: 'What is very fast?', opts: ['✈️', '🐢', '🐌'], ans: '✈️', pics: true }] },
  { u: 4, title: 'Rex is Sad', icon: '🐶', pages: [
    ['🐶😢', 'This is Rex. He is sad.'], ['🐱', 'Is she Mum? No, she isn\'t. She is Kitty.'], ['🐱⚽', 'Kitty has got a ball.'],
    ['🐶⚽🐱', 'Rex and Kitty play.'], ['🐶😀', 'Now Rex is happy!']],
    qs: [{ q: 'Is Rex sad at the end?', opts: ['Yes, he is.', "No, he isn't."], ans: "No, he isn't." },
         { q: 'Is Kitty Mum?', opts: ['Yes, she is.', "No, she isn't."], ans: "No, she isn't." },
         { q: 'Who has got a ball?', opts: ['🐱', '🐶', '🐸'], ans: '🐱', pics: true }] },
  { u: 5, title: 'At the Shop', icon: '🍭', pages: [
    ['🏪', "Let's go to the shop!"], ['🍎🍎🍎', 'How many apples? There are three apples.'], ['🍰🍰', 'There are two cakes.'],
    ['🍭', 'There is one lollipop. It is for me!'], ['🍬🍬🍬🍬🍬', 'Five sweets. Yum, yum!']],
    qs: [{ q: 'How many apples?', opts: ['two', 'three', 'five'], ans: 'three' },
         { q: 'How many cakes?', opts: ['one', 'two', 'four'], ans: 'two' },
         { q: 'Is there one lollipop?', opts: ['Yes, there is.', "No, there isn't."], ans: 'Yes, there is.' }] },
  { u: 6, title: 'In the Garden', icon: '🌳', pages: [
    ['🌳🌳', 'This is the garden. Look at the trees.'], ['🐸🐸', 'What are they? They\'re frogs.'], ['🌸🌸🌸', 'They\'re flowers. They are pink.'],
    ['🐝🌸', 'Look! A bee on a flower.'], ['🎂👧👧', 'How old are you? We\'re six!']],
    qs: [{ q: 'What are they?', pic: '🐸🐸', opts: ["They're frogs.", "They're birds.", "They're trees."], ans: "They're frogs." },
         { q: 'Are the flowers pink?', opts: ['Yes, they are.', "No, they aren't."], ans: 'Yes, they are.' },
         { q: 'What is on the flower?', opts: ['🐝', '🐸', '🐟'], ans: '🐝', pics: true }] },
  { u: 7, title: 'Where is the Cat?', icon: '🐱', pages: [
    ['🏠', 'This is my house.'], ['🛏️🐱', 'Where is the cat? It is on the bed.'], ['📦🐱', 'Now the cat is in the box.'],
    ['🪑🐱', 'Now it is under the chair!'], ['🛁🐱', 'Where is the cat now? It is in the bathroom!']],
    qs: [{ q: 'Where is the cat first?', opts: ['On the bed.', 'In the box.', 'Under the chair.'], ans: 'On the bed.' },
         { q: 'Is the cat in the box?', opts: ['Yes, it is.', "No, it isn't."], ans: 'Yes, it is.' },
         { q: 'Where is the cat at the end?', opts: ['🛁', '🛏️', '🪑'], ans: '🛁', pics: true }] },
  { u: 8, title: 'This is My Family', icon: '👨‍👩‍👧‍👧', pages: [
    ['👨‍👩‍👧‍👧', 'This is my family. My name is {me}.'], ['👩', 'This is my mum.'], ['👨', 'This is my dad.'],
    ['👧👧', 'I\'ve got a sister. Her name is {sis}. We are twins!'], ['👵👴', 'This is my grandma and this is my grandpa.']],
    qs: [{ q: 'Have you got a sister?', opts: ['Yes, I have.', "No, I haven't."], ans: 'Yes, I have.' },
         { q: "What's your sister's name?", opts: ['Her name is {sis}.', 'Her name is Lucy.', 'Her name is May.'], ans: 'Her name is {sis}.' },
         { q: 'Who is this?', pic: '👵', opts: ['This is my grandma.', 'This is my mum.', 'This is my sister.'], ans: 'This is my grandma.' }] },
  { u: 9, title: 'Lily Has Got a Plane', icon: '✈️', pages: [
    ['👧', 'This is Lily. She is my friend.'], ['👧✈️', 'Has she got a plane? Yes, she has. It is small.'], ['🍇', 'She\'s got grapes. I like grapes!'],
    ['⭐⭐⭐', 'We count the stars: eleven, twelve, thirteen!'], ['🚗❌', 'Has she got a car? No, she hasn\'t.']],
    qs: [{ q: 'Has Lily got a plane?', opts: ['Yes, she has.', "No, she hasn't."], ans: 'Yes, she has.' },
         { q: 'Has Lily got a car?', opts: ['Yes, she has.', "No, she hasn't."], ans: "No, she hasn't." },
         { q: 'What has she got?', opts: ['🍇', '🍕', '🍌'], ans: '🍇', pics: true }] },
  { u: 10, title: 'The Rocket', icon: '🚀', pages: [
    ['🚀', 'This is a rocket. It can fly!'], ['🐟', 'A fish can swim. Can it fly? No, it can\'t.'], ['🐸', 'A frog can jump.'],
    ['🐒', 'A monkey can climb.'], ['🚀🌙', 'Stop! Look! Listen! The rocket can fly to the moon!']],
    qs: [{ q: 'Can a fish fly?', opts: ['Yes, it can.', "No, it can't."], ans: "No, it can't." },
         { q: 'Can a frog jump?', opts: ['Yes, it can.', "No, it can't."], ans: 'Yes, it can.' },
         { q: 'What can climb?', opts: ['🐒', '🐟', '🐌'], ans: '🐒', pics: true }] },
  { u: 11, title: "What's the Weather?", icon: '🌦️', pages: [
    ['☀️', "What's the weather like? It's sunny."], ['☁️', "Now it's cloudy."], ['🌧️🥶', "Oh! It's rainy. Is it cold? Yes, it is."],
    ['💨🪁', "It's windy. I'm flying my kite!"], ['🌈', 'Look! A rainbow!']],
    qs: [{ q: 'Is it sunny at the start?', opts: ['Yes, it is.', "No, it isn't."], ans: 'Yes, it is.' },
         { q: 'Is it cold when it is rainy?', opts: ['Yes, it is.', "No, it isn't."], ans: 'Yes, it is.' },
         { q: 'What is at the end?', opts: ['🌈', '❄️', '☁️'], ans: '🌈', pics: true }] },
  { u: 12, title: 'Welcome Home!', icon: '🏠', pages: [
    ['🏠', 'Welcome home!'], ['👨📖', 'Dad is reading.'], ['👴😴', 'Grandpa is sleeping.'],
    ['👧🎤👧', '{me} and {sis} are singing!'], ['🐶🦘', 'The dog is jumping. Woof, woof!']],
    qs: [{ q: 'Is Dad reading?', opts: ['Yes, he is.', "No, he isn't."], ans: 'Yes, he is.' },
         { q: 'Is Grandpa running?', opts: ['Yes, he is.', "No, he isn't."], ans: "No, he isn't." },
         { q: 'What is the dog doing?', opts: ["It's jumping.", "It's sleeping.", "It's eating."], ans: "It's jumping." }] }
];
const fill = s => s.replace(/\{me\}/g, kid.name).replace(/\{sis\}/g, (KIDS.find(k => k !== kid) || kid).name);
const storyRead = n => store.get(`story${n}_${kid.id}`, false);

function startStories() {
  const st = screen(`📖 ${t('stories')}`); st.style.justifyContent = 'flex-start';
  const grid = el('div', 'stories');
  STORIES.forEach(s => {
    const b = el('button', 'story-card', `<i>${s.icon}</i>${s.title}<small>${t('unit')} ${num(s.u)} ${storyRead(s.u) ? '✅' : ''}</small>`);
    b.onclick = () => { pop(); readStory(s, 0); };
    grid.appendChild(b);
  });
  st.appendChild(grid);
  backTo(startEnglish);
}

// Read a sentence aloud and light up each word (uses word boundaries when the device reports them)
let readTimer = null;
function readLine(text, spans) {
  clearInterval(readTimer); spans.forEach(s => s.classList.remove('lit'));
  try {
    if (!('speechSynthesis' in window)) return;
    // same rule as say(): on iPhone/iPad use the device's own voice unless a parent picked one
    const best = voiceFor('en'), v = best && (!IOS || store.get('voice_en', null) === best.name) ? best : null, u = new SpeechSynthesisUtterance(text);
    if (v) u.voice = v; u.lang = v ? v.lang : 'en-US'; u.rate = 0.8;
    u.onerror = e => { if (v && e && !['interrupted', 'canceled', 'not-allowed'].includes(e.error)) store.set('badVoices', [...new Set([...badVoices(), v.name])]); };
    const starts = []; let pos = 0; spans.forEach(s => { const i = text.indexOf(s.textContent, pos); starts.push(i); pos = i + s.textContent.length; });
    let gotBoundary = false;
    const light = k => spans.forEach((s, j) => s.classList.toggle('lit', j === k));
    u.onboundary = e => {
      if (e.name && e.name !== 'word') return;
      gotBoundary = true; clearInterval(readTimer);
      let k = 0; while (k + 1 < starts.length && starts[k + 1] <= e.charIndex) k++; light(k);
    };
    u.onstart = () => {   // fallback timing if no boundary events arrive
      let k = 0; light(0);
      readTimer = setInterval(() => { if (gotBoundary) return clearInterval(readTimer); k++; if (k >= spans.length) { clearInterval(readTimer); return; } light(k); }, 430);
    };
    u.onend = () => { clearInterval(readTimer); setTimeout(() => spans.forEach(s => s.classList.remove('lit')), 300); };
    lastUtterance = u;
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(() => { speechSynthesis.resume(); speechSynthesis.speak(u); }, 60); }
    else { speechSynthesis.resume(); speechSynthesis.speak(u); }   // at once, still inside the tap (iPhone/iPad)
  } catch (e) {}
}

function readStory(s, p) {
  const st = screen(`📖 ${s.title}`);
  const [pic, raw] = s.pages[p], text = fill(raw);
  const page = el('div', 'page');
  page.appendChild(el('div', 'scene', pic));
  const line = el('div', 'line');
  const spans = text.split(' ').map(w => {
    const sp = el('span', '', w);
    sp.onclick = () => { clearInterval(readTimer); spans.forEach(x => x.classList.remove('lit')); sp.classList.add('lit'); sayEn(w.replace(/[^A-Za-z']/g, '')); };
    line.appendChild(sp); return sp;
  });
  page.appendChild(line);
  const pager = el('div', 'pager');
  const prev = el('button', 'round', '⬅️'); prev.style.visibility = p ? 'visible' : 'hidden'; prev.onclick = () => { pop(); readStory(s, p - 1); };
  const again = el('button', 'speak', '🔊'); again.onclick = () => readLine(text, spans);
  const last = p === s.pages.length - 1;
  const next = el('button', 'round', last ? '❓' : '➡️'); next.onclick = () => { pop(); last ? storyQuiz(s, 0, 0) : readStory(s, p + 1); };
  pager.append(prev, el('span', 'n', `${p + 1} / ${s.pages.length}`), again, next);
  page.appendChild(pager);
  st.appendChild(page);
  setTimeout(() => readLine(text, spans), 350);
  backTo(startStories);
}

function storyQuiz(s, i, right) {
  const st = screen(`📖 ${s.title} · ${t('questions')}`);
  if (i >= s.qs.length) {
    store.set(`story${s.u}_${kid.id}`, true); addStars(2);
    st.appendChild(el('div', 'result', `<div class="big">${s.icon}🏆</div><b>${t('theEnd')}</b><div style="font-size:22px;font-weight:800">⭐ ${num(right)} / ${num(s.qs.length)}</div>`));
    const b = el('button', 'opt txt', `📖 ${t('stories')}`); b.onclick = () => { pop(); startStories(); }; st.appendChild(b);
    celebrate('📖', t('great')); backTo(startStories);
    return;
  }
  const q = s.qs[i], qText = fill(q.q);
  st.appendChild(el('div', 'dots', s.qs.map((_, k) => `<span class="${k < i ? 'done' : k === i ? 'now' : ''}"></span>`).join('')));
  if (q.pic) st.appendChild(el('div', 'pic', q.pic));
  const qe = el('div', 'engq', qText); qe.appendChild(speakBtn(qText)); st.appendChild(qe);
  let tries = 0, done = false;
  const box = el('div', 'opts' + (q.pics ? '' : ' col'));
  q.opts.map(fill).forEach(o => {
    const b = el('button', 'opt' + (q.pics ? '' : ' txt'), q.pics ? `<span class="op-pic">${o}</span>` : o);
    b.onclick = () => {
      if (done) return;
      if (o === fill(q.ans)) { done = true; b.classList.add('ok'); addStars(1); celebrate('⭐', t('great')); if (!q.pics) setTimeout(() => sayEn(o), 600); setTimeout(() => storyQuiz(s, i + 1, right + (tries ? 0 : 1)), 1700); }
      else { tries++; b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); }
    };
    box.appendChild(b);
  });
  st.appendChild(box);
  sayEn(qText);
  backTo(startStories);
}
