/* ═══════════════════════════════════════════════════════════════
   🧮 More maths: clock, shapes, patterns, shop & money,
   number line, bigger/smaller, taking away.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  maths:    ['بیرکاری زیاتر', 'رياضيات أكثر', 'More maths'],
  clock:    ['کاتژمێر', 'الساعة', 'Clock'],
  shapes:   ['شێوەکان', 'الأشكال', 'Shapes'],
  patterns: ['نەخشە', 'الأنماط', 'Patterns'],
  shop:     ['دوکان', 'الدكان', 'Shop'],
  numline:  ['ژمارەی ون', 'الرقم الناقص', 'Missing number'],
  bigsmall: ['گەورە و بچووک', 'أكبر وأصغر', 'Bigger or smaller'],
  takeaway: ['لێدەرکردن', 'الطرح', 'Take away'],
  whatTime: ['کاتژمێر چەندە؟', 'كم الساعة؟', 'What time is it?'],
  whatNext: ['دواتر چی دێت؟', 'ماذا يأتي بعد ذلك؟', 'What comes next?'],
  payCoins: ['پارە بدە:', 'ادفعي:', 'Pay:'],
  coinsLeft:['چەند پارە دەمێنێتەوە؟', 'كم يبقى من النقود؟', 'How many coins are left?'],
  bigger:   ['کامیان گەورەترە؟', 'أيهما أكبر؟', 'Which is bigger?'],
  smaller:  ['کامیان بچووکترە؟', 'أيهما أصغر؟', 'Which is smaller?']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  .clock svg{width:210px;height:210px}
  .shape svg{width:130px;height:130px}
  .pattern{display:flex;gap:6px;font-size:40px;flex-wrap:wrap;justify-content:center;direction:ltr}
  .pattern span{width:56px;height:56px;display:grid;place-items:center;background:var(--card);border-radius:14px;box-shadow:0 3px 0 var(--line)}
  .pattern span.q{background:var(--me-soft);box-shadow:inset 0 0 0 3px var(--me);color:var(--me);font-weight:900}
  .purse{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:360px}
  .coin{width:56px;height:56px;border-radius:50%;font-size:22px;font-weight:900;color:#7a5200;
    background:radial-gradient(circle at 35% 30%,#fff6c8,#ffd23f 45%,#e0a800);box-shadow:0 4px 0 #b88600}
  .coin.used{opacity:.25;pointer-events:none}
  .paid{font-size:24px;font-weight:900;direction:ltr}
  .item{font-size:80px;line-height:1}
  .price{display:inline-flex;align-items:center;gap:6px;font-size:28px;font-weight:900;background:#fff6c8;border-radius:16px;padding:4px 14px;color:#7a5200}
  .twobig{display:flex;gap:16px;justify-content:center}
  .twobig .opt{min-width:130px;height:130px;font-size:56px}
  .crossed{opacity:.35;position:relative}
  .crossed::after{content:'';position:absolute;left:-2px;right:-2px;top:50%;height:4px;background:var(--bad);transform:rotate(-30deg);border-radius:2px}
</style>`);

const mathsGames = [
  ['clock', '🕐', mClock], ['shapes', '🔷', mShapes], ['patterns', '🔴🔵', mPattern], ['shop', '🛒', mShop],
  ['numline', '1_3', mNumLine], ['bigsmall', '⚖️', mBigSmall], ['takeaway', '➖', mTakeAway]
];
function startMaths() {
  const st = screen(`🧮 ${t('maths')}`);
  const g = el('div', 'grid'); g.style.width = '100%';
  mathsGames.forEach(([k, ic, fn]) => {
    const b = el('button', 'tile', `<i style="direction:ltr">${ic}</i>${t(k)}`); b.style.background = '#e3f4ff';
    b.onclick = () => { pop(); streak = 0; fn(); };
    g.appendChild(b);
  });
  st.appendChild(g);
}
const mAgain = fn => () => { fn(); };
const mBack = () => backTo(startMaths);

// 🕐 Clock: o'clock and half past
function clockSVG(h, m) {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${100 + 72 * Math.sin(a)}" y="${100 - 72 * Math.cos(a) + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#3a2a4a">${i + 1}</text>`; }).join('');
  return `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="95" fill="#fff" stroke="var(--me)" stroke-width="8"/>${nums}
    <line x1="100" y1="100" x2="${100 + 45 * Math.sin(ha * Math.PI / 180)}" y2="${100 - 45 * Math.cos(ha * Math.PI / 180)}" stroke="#3a2a4a" stroke-width="9" stroke-linecap="round"/>
    <line x1="100" y1="100" x2="${100 + 70 * Math.sin(ma * Math.PI / 180)}" y2="${100 - 70 * Math.cos(ma * Math.PI / 180)}" stroke="var(--me)" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="100" r="7" fill="#3a2a4a"/></svg>`;
}
function mClock() {
  const st = screen(`🕐 ${t('clock')}`);
  const timeTxt = (h, m) => m ? `half past ${NUMW[h]}` : `${NUMW[h]} o'clock`;
  const h = 1 + rnd(12), m = Math.random() < 0.5 ? 0 : 30;
  const opts = new Set([`${h}:${m}`]);
  while (opts.size < 3) { const hh = 1 + rnd(12), mm = Math.random() < 0.5 ? 0 : 30; opts.add(`${hh}:${mm}`); }
  st.appendChild(el('div', 'clock', clockSVG(h, m)));
  st.appendChild(el('div', 'engq', 'What time is it?'));
  const list = shuffle([...opts]).map(s => s.split(':').map(Number));
  const ans = list.find(([a, b]) => a === h && b === m);
  st.appendChild(mc(list, ans, ([a, b]) => `${timeTxt(a, b)} <small style="display:inline;color:var(--muted)">${a}:${b ? '30' : '00'}</small>`, () => { sayEn(`It's ${timeTxt(h, m)}.`); setTimeout(mClock, 900); }, 'col'));
  sayEn('What time is it?');
  mBack();
}

// 🔷 Shapes: picture → name, or name → picture
const SHAPES = [
  ['circle', '<circle cx="50" cy="50" r="42"/>', 'بازنە', 'دائرة'],
  ['square', '<rect x="12" y="12" width="76" height="76" rx="4"/>', 'چوارگۆشە', 'مربّع'],
  ['triangle', '<polygon points="50,8 94,90 6,90"/>', 'سێگۆشە', 'مثلّث'],
  ['rectangle', '<rect x="4" y="25" width="92" height="50" rx="4"/>', 'لاکێشە', 'مستطيل'],
  ['star', '<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>', 'ئەستێرە', 'نجمة'],
  ['heart', '<path d="M50 90 C10 62 2 40 14 24 C26 9 44 14 50 28 C56 14 74 9 86 24 C98 40 90 62 50 90Z"/>', 'دڵ', 'قلب'],
  ['oval', '<ellipse cx="50" cy="50" rx="44" ry="30"/>', 'هێلکەیی', 'بيضاوي'],
  ['diamond', '<polygon points="50,5 92,50 50,95 8,50"/>', 'ئەڵماس', 'معيّن']
];
const SHAPE_COLS = ['#ff4d4d', '#3d8bff', '#35c46a', '#ffb000', '#a05cff', '#ff7aa8'];
const shapeSVG = (s, c) => `<svg viewBox="0 0 100 100"><g fill="${c}">${s[1]}</g></svg>`;
function mShapes() {
  const st = screen(`🔷 ${t('shapes')}`);
  const s = pick(SHAPES), opts = shuffle([s, ...others(SHAPES, s, 2)]);
  const tr = x => L === 0 ? x[2] : L === 1 ? x[3] : '';
  if (Math.random() < 0.5) {
    st.appendChild(el('div', 'shape', shapeSVG(s, pick(SHAPE_COLS))));
    st.appendChild(mc(opts, s, x => `${x[0]}${tr(x) ? ` <small style="display:inline;color:var(--muted)">${tr(x)}</small>` : ''}`, () => { sayEn(`It's a ${s[0]}.`); setTimeout(mShapes, 800); }, 'col'));
    sayEn('What shape is it?');
  } else {
    st.appendChild(el('div', 'eng', s[0])); if (tr(s)) st.appendChild(el('div', 'note', tr(s)));
    st.appendChild(mc(opts, s, x => `<span class="shape" style="display:block;width:70px;height:70px">${shapeSVG(x, pick(SHAPE_COLS)).replace('<svg', '<svg width="70" height="70"')}</span>`, () => setTimeout(mShapes, 400)));
    sayEn(`Find the ${s[0]}.`);
  }
  mBack();
}

// 🔴🔵 Patterns: what comes next?
const PAT_SETS = [['🔴', '🔵', '🟡'], ['🍎', '🍌', '🍇'], ['🐱', '🐶', '🐰'], ['⭐', '🌙', '☀️'], ['🟥', '🟩', '🟦'], ['🌸', '🍀', '🌻']];
function mPattern() {
  const st = screen(`🔴 ${t('patterns')}`);
  const set = shuffle(pick(PAT_SETS)), unit = pick([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]).map(i => set[i]);
  const shown = 6 + rnd(2), seq = Array.from({ length: shown + 1 }, (_, i) => unit[i % unit.length]);
  const ans = seq[shown];
  st.appendChild(el('div', 'prompt', t('whatNext')));
  st.appendChild(el('div', 'pattern', seq.slice(0, shown).map(x => `<span>${x}</span>`).join('') + '<span class="q">?</span>'));
  st.appendChild(mc(shuffle(set), ans, x => `<span style="font-size:44px">${x}</span>`, () => setTimeout(mPattern, 300)));
  mBack();
}

// 🛒 Shop: pay with coins, or how many are left
const SHOP = [['🍎', 'apple'], ['🍌', 'banana'], ['🍭', 'lollipop'], ['🧸', 'teddy'], ['⚽', 'ball'], ['🪁', 'kite'], ['🍦', 'ice cream'], ['📘', 'book'], ['🖍️', 'crayon'], ['🎈', 'balloon']];
function mShop() {
  const st = screen(`🛒 ${t('shop')}`);
  const [e, name] = pick(SHOP), price = 1 + rnd(9);
  st.appendChild(el('div', 'item', e));
  st.appendChild(el('div', 'price', `🪙 ${price}`));
  if (Math.random() < 0.55) {
    st.appendChild(el('div', 'prompt', `${t('payCoins')} <span style="direction:ltr">${price}</span>`));
    let paid = 0; const shown = el('div', 'paid', `0 / ${price}`); st.appendChild(shown);
    const purse = el('div', 'purse');
    for (let i = 0; i < 10; i++) {
      const c = el('button', 'coin', '1');
      c.onclick = () => {
        c.classList.add('used'); paid++; tone([900 + paid * 40], 0.07, 'triangle'); shown.textContent = `${paid} / ${price}`;
        if (paid === price) { streak++; addStars(1); celebrate(e, t('great')); sayEn(`${price} coins. Here is your ${name}!`); setTimeout(mShop, 1800); }
        else if (paid > price) { streak = 0; wrong(); setTimeout(mShop, 900); }
      };
      purse.appendChild(c);
    }
    st.appendChild(purse);
    sayEn(`The ${name} costs ${NUMW[price]}. Pay ${NUMW[price]} coins.`);
  } else {
    const have = Math.max(price + 1, 5 + rnd(6)), left = have - price;
    st.appendChild(el('div', 'prompt', `🪙 ${num(have)} − ${num(price)} = ?`));
    st.appendChild(el('div', 'note', t('coinsLeft')));
    st.appendChild(mc(numberChoices(left, 10, 0), left, x => num(x), () => { sayEn(`${NUMW[left]} coins are left.`); setTimeout(mShop, 1000); }));
    sayEn(`You have ${NUMW[have]} coins. The ${name} costs ${NUMW[price]}. How many coins are left?`);
  }
  mBack();
}

// 1_3 Missing number on a number line
function mNumLine() {
  const st = screen(`🔢 ${t('numline')}`);
  const start = rnd(16), gap = 1 + rnd(3), seq = [0, 1, 2, 3, 4].map(i => start + i), ans = seq[gap];
  st.appendChild(el('div', 'gap', seq.map((n, i) => `<span class="${i === gap ? 'q' : ''}" style="min-width:56px">${i === gap ? '?' : n}</span>`).join('')));
  st.appendChild(mc(numberChoices(ans, 20, 0), ans, x => String(x), () => { sayEn(NUMW[ans]); setTimeout(mNumLine, 800); }));
  mBack();
}

// ⚖️ Bigger or smaller
function mBigSmall() {
  const st = screen(`⚖️ ${t('bigsmall')}`);
  let a = rnd(21), b = rnd(21); while (b === a) b = rnd(21);
  const big = Math.random() < 0.5, ans = big ? Math.max(a, b) : Math.min(a, b);
  st.appendChild(el('div', 'prompt', t(big ? 'bigger' : 'smaller')));
  const box = mc([a, b], ans, x => String(x), () => { sayEn(`${NUMW[ans]} is ${big ? 'bigger' : 'smaller'}.`); setTimeout(mBigSmall, 1000); });
  box.classList.add('twobig');
  st.appendChild(box);
  sayEn(big ? 'Which is bigger?' : 'Which is smaller?');
  mBack();
}

// ➖ Take away with pictures
function mTakeAway() {
  const st = screen(`➖ ${t('takeaway')}`);
  const a = 2 + rnd(9), b = 1 + rnd(a - 1), ans = a - b, e = pick(['🍎', '🍪', '🎈', '🐟', '⭐']);
  st.appendChild(el('div', 'many', Array.from({ length: a }, (_, i) => `<span class="${i >= a - b ? 'crossed' : ''}">${e}</span>`).join('')));
  st.appendChild(el('div', 'big', `<span style="direction:ltr;font-weight:900">${num(a)} − ${num(b)} = ?</span>`));
  st.appendChild(mc(numberChoices(ans, 10, 0), ans, x => num(x), () => { sayEn(`${NUMW[a]} take away ${NUMW[b]} is ${NUMW[ans]}.`); setTimeout(mTakeAway, 1200); }));
  mBack();
}

GAMES.push({ id: 'maths', icon: '🧮', bg: '#e3f4ff', run: () => startMaths() });
