/* ═══════════════════════════════════════════════════════════════
   🗺️ Adventure map — the book units as islands in a sunny sea.
   • Each island fills 3 stars from: unit games, word games and the story
     (alphabet island: learning the letters and letter games).
   • Islands ahead hide under clouds; a full island opens the next one.
   • The girl's photo walks along the golden path; her sister is on the map too.
   • Tap an island → a card shows exactly what to do there.
   • At the end: the princess castle 🏰👑.
   Uses helpers from index.html, english.js, skills.js, extras.js, school.js, rewards.js.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  advOf:     ['گەشتی', 'مغامرة', 'Adventure of'],
  islandsT:  ['دوورگە', 'جزر', 'islands'],
  unitGames: ['یارییەکانی یەکە', 'ألعاب الوحدة', 'Unit games'],
  wordGames: ['یاری وشەکان', 'ألعاب الكلمات', 'Word games'],
  readStory: ['چیرۆکەکە بخوێنەوە', 'اقرئي القصة', 'Read the story'],
  learnAbc:  ['فێربوونی پیتەکان', 'تعلّم الحروف', 'Learn the letters'],
  abcGames:  ['یاری پیتەکان', 'ألعاب الحروف', 'Letter games'],
  goGo:      ['بڕۆ!', 'هيا!', 'Go!'],
  fillStars: ['٣ ئەستێرە پڕبکەرەوە بۆ کردنەوەی دوورگەی داهاتوو', 'املئي ٣ نجوم لفتح الجزيرة التالية', 'Fill 3 stars to open the next island'],
  islandFull:['ئەم دوورگەیە تەواوە! 🌈', 'اكتملت هذه الجزيرة! 🌈', 'This island is complete! 🌈'],
  castleWin: ['گەیشتیتە قەڵاکە! تۆ شاژنی ئینگلیزیت! 👑', 'وصلتِ إلى القلعة! أنتِ أميرة الإنجليزية! 👑', 'You reached the castle! You are an English princess! 👑'],
  castleWay: ['هەموو دوورگەکان تەواو بکە بۆ گەیشتن بە قەڵاکە', 'أكملي كل الجزر للوصول إلى القلعة', 'Finish all the islands to reach the castle'],
  walking:   ['بۆ دوورگەی نوێ!', 'إلى جزيرة جديدة!', 'To a new island!']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  #game.mapmode{background:linear-gradient(#c9f0ff,#9fdcf7)}
  #game.mapmode .bar h2{color:#1d4f73}
  .advhead{width:100%;max-width:460px;margin:0 auto 10px;display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.8);
    border-radius:20px;padding:8px 12px;box-shadow:0 4px 0 rgba(29,79,115,.15);flex:none}
  .advhead .ph{width:44px;height:44px;border-radius:50%;overflow:hidden;flex:none;display:grid;place-items:center;font-size:26px;background:var(--me-soft);box-shadow:0 0 0 3px var(--me)}
  .advhead .ph img{width:100%;height:100%;object-fit:cover}
  .advhead b{flex:1;font-size:18px;line-height:1.2}
  .advhead small{display:block;font-size:13px;color:var(--muted)}
  .advhead .cnt{font-size:17px;font-weight:900;color:#e0a100;white-space:nowrap}
  .sea{position:relative;width:100%;max-width:460px;margin:0 auto;flex:none;border-radius:30px;overflow:hidden;
    background:linear-gradient(180deg,#8fdcff 0%,#5ec4f0 45%,#3fa9e0 100%);box-shadow:inset 0 0 0 4px rgba(255,255,255,.5)}
  .sea::before{content:"";position:absolute;inset:0;opacity:.55;
    background-image:radial-gradient(circle at 50% 100%,transparent 8px,rgba(255,255,255,.7) 9px,transparent 11px);
    background-size:44px 26px;animation:waves 7s linear infinite}
  @keyframes waves{to{background-position:44px 0}}
  .sea svg.path{position:absolute;inset:0;width:100%;height:100%}
  .deco{position:absolute;font-size:30px;transform:translate(-50%,-50%);animation:drift 4s ease-in-out infinite;pointer-events:none}
  .deco.far{font-size:22px;opacity:.85}
  @keyframes drift{50%{transform:translate(-50%,calc(-50% - 8px)) rotate(-6deg)}}
  .isl{position:absolute;transform:translate(-50%,-50%);display:grid;justify-items:center;gap:3px;width:130px;z-index:2}
  .isl .land{position:relative;width:104px;height:92px;display:grid;place-items:center;font-size:46px;
    box-shadow:0 9px 0 rgba(0,60,100,.22),0 0 0 6px rgba(255,255,255,.35);transition:transform .15s}
  .isl:active .land{transform:scale(.94)}
  .isl .tree{position:absolute;font-size:24px;top:-12px;left:2px}
  .isl .flower{position:absolute;font-size:18px;bottom:2px;right:8px}
  .isl .flag{position:absolute;top:-22px;right:-4px;font-size:30px;animation:wave 1.4s ease-in-out infinite;transform-origin:bottom left}
  @keyframes wave{50%{transform:rotate(-12deg)}}
  .isl .hw{position:absolute;bottom:-8px;left:-6px;font-size:26px}
  .isl .stars3{font-size:19px;letter-spacing:1px;line-height:1;filter:drop-shadow(0 1px 0 rgba(0,0,0,.25))}
  .isl .stars3 .off{filter:grayscale(1) brightness(1.6);opacity:.65}
  .isl .lbl{font-size:13px;font-weight:900;background:#fff;border-radius:12px;padding:2px 9px;box-shadow:0 2px 0 rgba(0,60,100,.2);white-space:nowrap;color:var(--ink)}
  .isl.locked .land{filter:grayscale(.85) brightness(1.08);opacity:.6}
  .isl .cloud{position:absolute;inset:-18px -14px;display:grid;place-items:center;font-size:96px;line-height:1;z-index:3;animation:cloudy 5s ease-in-out infinite;
    filter:drop-shadow(0 6px 6px rgba(0,60,100,.18))}
  @keyframes cloudy{50%{transform:translate(4px,-6px)}}
  .isl .cloud small{position:absolute;font-size:22px;bottom:30%}
  .isl.now .land{animation:pulse 1.8s ease-in-out infinite}
  @keyframes pulse{50%{box-shadow:0 9px 0 rgba(0,60,100,.22),0 0 0 12px rgba(255,214,90,.75)}}
  .isl.done .land::after{content:"✨";position:absolute;top:8px;left:12px;font-size:20px;animation:twinkle 1.6s ease-in-out infinite}
  @keyframes twinkle{50%{opacity:.2;transform:scale(.6)}}
  .walker{position:absolute;z-index:5;width:54px;height:54px;transform:translate(-50%,-100%);transition:left 1.6s ease-in-out,top 1.6s ease-in-out;pointer-events:none}
  .walker .ph{width:54px;height:54px;border-radius:50%;overflow:hidden;background:var(--me-soft);box-shadow:0 0 0 3px #fff,0 0 0 7px var(--me),0 8px 14px rgba(0,0,0,.25);
    display:grid;place-items:center;font-size:32px;animation:hop .9s ease-in-out infinite}
  .walker .ph img{width:100%;height:100%;object-fit:cover}
  .walker .crown{position:absolute;top:-26px;left:50%;transform:translateX(-50%);font-size:28px}
  .walker.moving .ph{animation:hop .3s ease-in-out infinite}
  @keyframes hop{50%{transform:translateY(-7px)}}
  .sis{position:absolute;z-index:4;width:34px;height:34px;border-radius:50%;overflow:hidden;transform:translate(-50%,-50%);
    box-shadow:0 0 0 2px #fff,0 0 0 4px var(--sis);display:grid;place-items:center;font-size:20px;background:#fff;pointer-events:none}
  .sis img{width:100%;height:100%;object-fit:cover}
  .castle{position:absolute;transform:translate(-50%,-50%);display:grid;justify-items:center;gap:2px;z-index:2;width:160px}
  .castle .c{font-size:86px;line-height:1;filter:drop-shadow(0 8px 0 rgba(0,60,100,.2))}
  .castle .rb{position:absolute;top:-30px;font-size:64px;opacity:.9}
  .castle.locked .c{filter:grayscale(.7) drop-shadow(0 8px 0 rgba(0,60,100,.2));opacity:.75}
  .sheetOv{position:fixed;inset:0;z-index:42;background:rgba(20,50,80,.45);display:flex;align-items:flex-end;justify-content:center}
  .sheet{width:min(100%,480px);background:var(--bg);border-radius:30px 30px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));
    display:grid;gap:10px;animation:sheetUp .28s ease-out;max-height:86vh;overflow:auto}
  @keyframes sheetUp{from{transform:translateY(100%)}}
  .sheet .top{display:flex;align-items:center;gap:12px}
  .sheet .top .land{width:76px;height:68px;display:grid;place-items:center;font-size:38px;flex:none;box-shadow:0 6px 0 rgba(0,60,100,.18)}
  .sheet .top b{font-size:21px;display:block;line-height:1.2}
  .sheet .top small{font-size:14px;color:var(--muted);font-weight:800}
  .sheet .s3{font-size:30px;letter-spacing:3px;text-align:center}
  .sheet .s3 .off{filter:grayscale(1) brightness(1.6);opacity:.6}
  .sheet .todo{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:var(--card);box-shadow:0 4px 0 var(--line);font-weight:800;font-size:18px;text-align:start}
  .sheet .todo i{font-style:normal;font-size:30px}
  .sheet .todo span{flex:1}
  .sheet .todo .pb{display:block;height:8px;border-radius:4px;background:var(--line);margin-top:5px;overflow:hidden}
  .sheet .todo .pb u{display:block;height:100%;background:var(--ok);text-decoration:none}
  .sheet .todo em{font-style:normal;font-size:15px;color:var(--me);direction:ltr}
  .sheet .todo.ok{background:#e6f8ec} .sheet .todo.ok em{color:var(--ok)}
  .sheet .x{justify-self:center;padding:10px 26px;border-radius:18px;font-weight:900;background:var(--card);box-shadow:0 3px 0 var(--line)}
</style>`);

/* ──── Islands and how they fill */
const ISLANDS = [{ n: 0, icon: '🔤', name: ['ئەلفوبێ', 'الحروف', 'Alphabet a–z'] }, ...UNITS.map(u => ({ n: u.n, icon: u.icon, name: u.name }))];
const ISLAND_GOAL = 15;
const ISLE_COLORS = ['#ffd1e6', '#dcd0ff', '#c8f3d6', '#ffdcc0', '#c6e8ff', '#fff2ad', '#ffcfcf', '#d8f6bc', '#f5d0ff', '#bdf2ea', '#ffe4ad', '#d2dbff', '#ffd6ec'];
const ISLE_SHAPES = ['58% 42% 55% 45% / 50% 55% 45% 50%', '45% 55% 40% 60% / 55% 45% 55% 45%', '62% 38% 50% 50% / 48% 60% 40% 52%',
  '50% 50% 62% 38% / 42% 52% 48% 58%', '40% 60% 55% 45% / 60% 40% 60% 40%', '55% 45% 45% 55% / 45% 55% 50% 50%'];
const ISLE_TREES = ['🌴', '🌳', '🍄', '🌴', '🌻', '🌴', '🌲', '🌴', '🌵', '🌴', '🎄', '🌴', '🌺'];
const ISLE_FLOWERS = ['🌸', '🌼', '🐚', '🌷', '🦋', '🐞', '🌸', '🐚', '🌼', '🦀', '🌷', '🐌', '🌸'];
const SEA_DECO = ['🐠', '⛵', '🐬', '🐳', '🦀', '🐙', '🪼', '🐢', '🦭', '🐟', '🦩', '🐡', '🛶', '🐋'];
const landStyle = i => `background:radial-gradient(ellipse at 50% 42%,${ISLE_COLORS[i % ISLE_COLORS.length]} 0 56%,#ffe9b8 58% 100%);border-radius:${ISLE_SHAPES[i % ISLE_SHAPES.length]}`;

function islandParts(n, id = kid.id) {
  if (n === 0) {
    const seen = store.get('abc_' + id, []).length;
    return [
      { icon: '🔤', name: t('learnAbc'), got: Math.min(7, Math.floor(seen * 7 / 26)), need: 7, go: () => abcLearn() },
      { icon: '✍️', name: t('abcGames'), got: Math.min(8, store.get('u0_' + id, 0)), need: 8, go: () => startAbc(true) }
    ];
  }
  const u = UNITS[n - 1], learned = new Set(store.get('learned_' + id, []));
  const unitWords = [...new Set([...u.words, ...u.phonics].map(w => w[0]))], wNeed = Math.max(1, Math.min(5, unitWords.length));
  const story = STORIES.find(s => s.u === n);
  return [
    { icon: '🎮', name: t('unitGames'), got: Math.min(6, store.get(`u${n}_${id}`, 0)), need: 6, go: () => unitMenu(u) },
    { icon: '🔤', name: t('wordGames'), got: Math.min(wNeed, unitWords.filter(w => learned.has(w)).length), need: wNeed, w: 5,
      go: () => { store.set('wordUnit_' + id, n); streak = 0; pick([rWordPic, rPicWord, lWord])(); } },
    { icon: '📖', name: t('readStory'), got: store.get(`story${n}_${id}`, false) ? 1 : 0, need: 1, w: 4, go: () => readStory(story, 0) }
  ];
}
function islandScore(n, id = kid.id) {
  return islandParts(n, id).reduce((a, p) => a + Math.round(p.got / p.need * (p.w || p.need)), 0);
}
const islandDone = (n, id) => islandScore(n, id) >= ISLAND_GOAL;
const starsOf = (n, id) => Math.min(3, Math.floor(islandScore(n, id) / ISLAND_GOAL * 3 + 1e-9));
const starsHTML = (k, cls = '') => `<span class="${cls}">${[0, 1, 2].map(i => `<span class="${i < k ? '' : 'off'}">⭐</span>`).join('')}</span>`;
function mapState(id = kid.id) {
  const done = ISLANDS.map(is => islandDone(is.n, id));
  let cur = done.indexOf(false); if (cur < 0) cur = ISLANDS.length;
  const open = Math.max(cur, store.get('mapOpen_' + id, 0));   // the school unit set with homework opens islands too
  return { done, cur, open };
}

/* ──── The map screen */
function startMap() {
  HWRUN = null; MAPRUN = false;
  const st = screen(`🗺️ ${t('map')}`); st.style.justifyContent = 'flex-start';
  $('game').classList.add('mapmode');
  resetBack();
  const { done, cur, open } = mapState(), h = hwOf(), sis = KIDS.find(k => k !== kid);
  const nDone = done.filter(Boolean).length;
  st.appendChild(el('div', 'advhead', `<span class="ph">${faceHTML(kid)}</span><b>${t('advOf')} ${kid.name}<small>${t('fillStars')}</small></b><span class="cnt">⭐ ${num(nDone)}/${num(ISLANDS.length)}</span>`));

  const STEP = 150, rows = ISLANDS.length + 1, H = rows * STEP + 70;
  const pos = i => ({ x: [26, 70, 34, 74, 28, 66][i % 6], y: 90 + i * STEP });
  const sea = el('div', 'sea'); sea.style.height = H + 'px';
  const seg = (from, to) => { let d = ''; for (let i = from; i <= to; i++) { const p = pos(i); if (i === from) d = `M ${p.x} ${p.y}`; else { const q = pos(i - 1), my = (q.y + p.y) / 2; d += ` C ${q.x} ${my}, ${p.x} ${my}, ${p.x} ${p.y}`; } } return d; };
  const all = seg(0, rows - 1), gold = cur > 0 ? seg(0, Math.min(cur, rows - 1)) : '';
  sea.innerHTML = `<svg class="path" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${all}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="12" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    <path d="${all}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    ${gold ? `<path d="${gold}" fill="none" stroke="#ffcf3f" stroke-width="12" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    <path d="${gold}" fill="none" stroke="#fff6c9" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` : ''}</svg>`;
  // sea creatures and boats on the open side of each island
  for (let i = 0; i < rows; i++) {
    const p = pos(i), x = p.x < 50 ? 78 + (i % 3) * 6 : 14 + (i % 3) * 5;
    const d = el('span', 'deco' + (i % 2 ? ' far' : ''), SEA_DECO[i % SEA_DECO.length]);
    d.style.left = x + '%'; d.style.top = (p.y + (i % 2 ? 40 : -20)) + 'px'; d.style.animationDelay = (i * 0.37) + 's';
    sea.appendChild(d);
  }
  ISLANDS.forEach((is, i) => {
    const p = pos(i), locked = i > open, k = starsOf(is.n);
    const b = el('button', 'isl' + (done[i] ? ' done' : '') + (locked ? ' locked' : '') + (i === cur ? ' now' : ''),
      `<div class="land" style="${landStyle(i)}">${is.icon}<span class="tree">${ISLE_TREES[i]}</span><span class="flower">${ISLE_FLOWERS[i]}</span>
        ${done[i] ? '<span class="flag">🚩</span>' : ''}${h && h.unit === is.n && is.n && !locked ? '<span class="hw">📒</span>' : ''}</div>
       ${locked ? '' : starsHTML(k, 'stars3')}
       <span class="lbl">${is.n ? `${t('unit')} ${num(is.n)}` : 'a–z'}</span>
       ${locked ? '<span class="cloud">☁️<small>🔒</small></span>' : ''}`);
    b.style.left = p.x + '%'; b.style.top = p.y + 'px';
    b.onclick = () => {
      if (locked) { oops(); b.querySelector('.cloud').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], 300); toast(t('locked')); return; }
      pop(); islandCard(i);
    };
    sea.appendChild(b);
  });
  // the castle at the end of the path
  const end = pos(ISLANDS.length), win = cur >= ISLANDS.length;
  const c = el('button', 'castle' + (win ? ' done' : ' locked'), `${win ? '<span class="rb">🌈</span>' : ''}<span class="c">🏰</span><span class="lbl" style="font-size:14px;font-weight:900;background:#fff;border-radius:12px;padding:2px 10px">👑 ${t('castle')}</span>`);
  c.style.left = end.x + '%'; c.style.top = end.y + 'px';
  c.onclick = () => { if (win) { celebrate('👑', t('castleWin'), 2200); } else { pop(); toast(t('castleWay')); } };
  sea.appendChild(c);
  // sister's place (small)
  if (sis) {
    const sc = Math.min(mapState(sis.id).cur, ISLANDS.length), sp = pos(sc), s = el('span', 'sis', faceHTML(sis));
    s.style.setProperty('--sis', sis.id === 'liana' ? 'var(--liana)' : 'var(--livia)');
    s.style.left = `calc(${sp.x}% + ${sp.x < 50 ? 58 : -58}px)`; s.style.top = (sp.y - 34) + 'px';
    sea.appendChild(s);
  }
  // the girl walks from her old island to the new one
  const last = Math.min(store.get('mapPos_' + kid.id, cur), cur), from = pos(Math.min(last, rows - 1)), to = pos(Math.min(cur, rows - 1));
  const w = el('div', 'walker', `<div class="ph">${faceHTML(kid)}</div>${win ? '<span class="crown">👑</span>' : ''}`);
  w.style.left = from.x + '%'; w.style.top = (from.y - 40) + 'px';
  sea.appendChild(w);
  st.appendChild(sea);
  store.set('mapPos_' + kid.id, cur);
  const scrollTo = y => { const s = $('game'); s.scrollTo({ top: Math.max(0, y - s.clientHeight / 2 + 120), behavior: 'smooth' }); };
  setTimeout(() => scrollTo(from.y), 30);
  if (last < cur) {
    setTimeout(() => {
      w.classList.add('moving'); w.style.left = to.x + '%'; w.style.top = (to.y - 40) + 'px';
      scrollTo(to.y); say(t('walking')); tone([523, 587, 659, 698, 784], 0.12, 'triangle');
      setTimeout(() => w.classList.remove('moving'), 1650);
    }, 900);
  }
  // a newly finished island → celebration + chest
  const seen = store.get('mapSeen_' + kid.id, []), fresh = ISLANDS.filter((is, i) => done[i] && !seen.includes(is.n));
  if (fresh.length) {
    store.set('mapSeen_' + kid.id, [...seen, ...fresh.map(is => is.n)]);
    setTimeout(() => { celebrate(fresh[0].icon, t('island'), 1600); setTimeout(openChest, 1700); }, last < cur ? 2700 : 600);
  }
}

/* ──── Tap an island: a card with its stars and what to do there */
function islandCard(i) {
  const is = ISLANDS[i], parts = islandParts(is.n), k = starsOf(is.n), full = islandDone(is.n);
  const ov = el('div', 'sheetOv'), sh = el('div', 'sheet'); ov.appendChild(sh);
  sh.appendChild(el('div', 'top', `<div class="land" style="${landStyle(i)}">${is.icon}</div><div><b>${is.n ? `${t('unit')} ${num(is.n)}` : ''} ${is.name[L]}</b><small>${full ? t('islandFull') : t('fillStars')}</small></div>`));
  sh.appendChild(el('div', 's3', starsHTML(k)));
  parts.forEach(p => {
    const ok = p.got >= p.need;
    const b = el('button', 'todo' + (ok ? ' ok' : ''), `<i>${p.icon}</i><span>${p.name}<span class="pb"><u style="width:${p.got / p.need * 100}%"></u></span></span><em>${ok ? '✅' : `${num(p.got)}/${num(p.need)}`}</em>`);
    b.onclick = () => { pop(); ov.remove(); MAPRUN = true; p.go(); backTo(startMap); };
    sh.appendChild(b);
  });
  const x = el('button', 'x', '✖'); x.onclick = () => { pop(); ov.remove(); }; sh.appendChild(x);
  ov.onclick = e => { if (e.target === ov) ov.remove(); };
  document.body.appendChild(ov);
  say(is.n ? `Unit ${is.n}. ${is.name[2]}` : 'The alphabet', 2);
}
