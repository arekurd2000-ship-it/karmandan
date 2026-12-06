/* ═══════════════════════════════════════════════════════════════
   🎁 Rewards
   • 🐣 My pet: every star a girl wins puts 🍎 food in her pet's bowl.
     Feeding it makes it hatch and grow (egg → baby → big → star → crown).
     Finishing homework gives a 🍰 treat.
   • 🎁 Treasure chest: after homework, a good spelling test or a finished
     map island. Inside: bonus stars, pet food or a rare sticker.
   Uses helpers from index.html and english.js.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  myPet:     ['ئاژەڵەکەم', 'حيواني', 'My pet'],
  choosePet: ['هێلکەیەک هەڵبژێرە! چی تێدایە؟', 'اختاري بيضة! ماذا بداخلها؟', 'Pick an egg! What is inside?'],
  feed:      ['خواردن بدە', 'أطعميه', 'Feed'],
  hungry:    ['برسیمە! یاری بکە بۆ بەدەستهێنانی 🍎', 'أنا جائع! العبي لتربحي 🍎', 'I\'m hungry! Play and learn to win 🍎'],
  petHappy:  ['زۆر دڵخۆشم! سوپاس 💕', 'أنا سعيد جداً! شكراً 💕', 'I\'m so happy! Thank you 💕'],
  noFood:    ['خواردن نەماوە — یاری بکە بۆ 🍎ی زیاتر', 'نفد الطعام — العبي لتربحي المزيد 🍎', 'No food left — play a game to win more 🍎'],
  hatched:   ['هێلکەکە شکا!', 'فقست البيضة!', 'The egg hatched!'],
  petGrew:   ['ئاژەڵەکەت گەورە بوو!', 'كبر حيوانك!', 'Your pet grew!'],
  nextGrow:  ['جار خواردن بۆ گەورەبوون', 'وجبات حتى يكبر', 'meals until it grows'],
  chest:     ['سندووقی گەنجینە!', 'صندوق الكنز!', 'Treasure chest!'],
  tapOpen:   ['دەستی لێ بدە بۆ کردنەوە', 'اضغطي لفتحه', 'Tap to open'],
  gotStars:  ['ئەستێرەی زیادە!', 'نجوم إضافية!', 'Bonus stars!'],
  gotFood:   ['خواردن بۆ ئاژەڵەکەت!', 'طعام لحيوانك!', 'Food for your pet!'],
  gotSticker:['ستیکەری دەگمەن!', 'ملصق نادر!', 'Rare sticker!'],
  yay:       ['ئای!', 'رائع!', 'Yay!']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  .eggs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;width:100%;max-width:420px}
  .eggs button{aspect-ratio:1;border-radius:26px;background:var(--card);box-shadow:0 6px 0 var(--line);font-size:56px;display:grid;place-items:center}
  .eggs button:nth-child(odd){animation:wob 2.4s ease-in-out infinite}
  .eggs button:nth-child(even){animation:wob 2.4s ease-in-out infinite .6s}
  @keyframes wob{0%,80%,100%{transform:rotate(0)}85%{transform:rotate(-8deg)}90%{transform:rotate(8deg)}95%{transform:rotate(-4deg)}}
  .buddy{position:relative;display:grid;place-items:center;width:240px;height:240px;margin:6px auto 0;border-radius:50%;
    background:radial-gradient(circle at 50% 70%,#d8f5c8 0 55%,transparent 56%)}
  .buddy .b{line-height:1;transition:font-size .4s;filter:drop-shadow(0 8px 6px rgba(0,0,0,.15))}
  .buddy .b.egg{animation:wob 2s ease-in-out infinite}
  .buddy .b.jump{animation:jump .5s ease}
  @keyframes jump{30%{transform:translateY(-34px) scale(1.08)}60%{transform:translateY(0) scale(.96,1.04)}}
  .buddy .acc{position:absolute;font-size:44px}
  .buddy .acc.top{top:2px;left:50%;transform:translateX(-50%)}
  .buddy .acc.side{right:14px;top:40px}
  .buddy .heart{position:absolute;font-size:30px;animation:float 1.2s ease-out forwards;pointer-events:none}
  @keyframes float{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-90px)}}
  .flyfood{position:fixed;z-index:30;font-size:44px;pointer-events:none;transition:transform .55s cubic-bezier(.3,.1,.3,1.4),opacity .55s}
  .bowl{font-size:22px;font-weight:900;background:var(--card);border-radius:20px;padding:6px 16px;box-shadow:0 3px 0 var(--line)}
  .moodtxt{font-size:19px;font-weight:800;text-align:center;max-width:340px}
  .growbar{width:min(100%,300px);height:14px;border-radius:7px;background:var(--line);overflow:hidden}
  .growbar div{height:100%;background:var(--sun);transition:width .4s}
  .chestOv{position:fixed;inset:0;z-index:55;background:rgba(40,25,55,.65);display:grid;place-items:center;padding:16px;text-align:center;color:#fff}
  .chestOv .gift{font-size:130px;line-height:1;animation:wob 1.4s ease-in-out infinite;filter:drop-shadow(0 12px 18px rgba(0,0,0,.35))}
  .chestOv .gift.shake{animation:shake .5s linear infinite}
  @keyframes shake{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
  .chestOv .prize{font-size:min(110px,26vw);line-height:1.1;animation:stampIn .5s cubic-bezier(.2,1.6,.4,1)}
  .chestOv h2{margin:6px 0;font-size:28px}
  .chestOv button{margin-top:10px;padding:12px 26px;border-radius:18px;background:#fff;color:var(--ink);font-weight:900;font-size:20px;box-shadow:0 4px 0 rgba(0,0,0,.15)}
</style>`);

/* ═════════ 🐣 MY PET ═════════ */
const BUDDIES = [['kitten', '🐱'], ['puppy', '🐶'], ['bunny', '🐰'], ['dragon', '🐲'], ['panda', '🐼'], ['fox', '🦊']];
const EGGS = ['🥚', '🪺', '🥚', '🪺', '🥚', '🪺'];
// stage: meals needed, size, accessories
const STAGES = [{ at: 0, size: 90 }, { at: 5, size: 90 }, { at: 20, size: 120, top: '🎀' }, { at: 50, size: 140, top: '🎀', side: '⭐' }, { at: 100, size: 150, top: '👑', side: '🌟' }];
const FOOD_MAX = 60;
const buddyOf = (id = kid.id) => store.get('buddy_' + id, { type: null, fed: 0, food: 3, day: null, fedToday: 0 });
const saveBuddy = (b, id = kid.id) => store.set('buddy_' + id, b);
const stageOf = fed => STAGES.reduce((s, x, i) => fed >= x.at ? i : s, 0);
const buddyPic = b => !b.type ? '🥚' : stageOf(b.fed) === 0 ? '🥚' : (BUDDIES.find(x => x[0] === b.type) || BUDDIES[0])[1];
function feedTreat(n) { const b = buddyOf(); b.food = Math.min(FOOD_MAX, b.food + n); saveBuddy(b); }

// every star won → 1 🍎 in the bowl
const _addStarsR = addStars;
addStars = function (n) { _addStarsR(n); if (kid && n > 0) feedTreat(n); };

function startPet() {
  const st = screen(`🐣 ${t('myPet')}`); st.style.justifyContent = 'flex-start';
  resetBack();
  const b = buddyOf();
  if (!b.type) {
    st.appendChild(el('div', 'prompt', t('choosePet')));
    const g = el('div', 'eggs');
    BUDDIES.forEach(([type], i) => {
      const e = el('button', '', EGGS[i]);
      e.onclick = () => { b.type = type; saveBuddy(b); yay(); startPet(); };
      g.appendChild(e);
    });
    st.appendChild(g);
    return;
  }
  if (b.day !== today()) { b.day = today(); b.fedToday = 0; saveBuddy(b); }
  const stg = stageOf(b.fed), S = STAGES[stg], next = STAGES[stg + 1];
  const pen = el('div', 'buddy');
  const pet = el('div', 'b' + (stg === 0 ? ' egg' : ''), buddyPic(b)); pet.style.fontSize = S.size + 'px';
  pen.appendChild(pet);
  if (S.top) pen.appendChild(el('span', 'acc top', S.top));
  if (S.side) pen.appendChild(el('span', 'acc side', S.side));
  st.appendChild(pen);
  const mood = el('div', 'moodtxt', b.fedToday >= 3 ? t('petHappy') : t('hungry'));
  st.appendChild(mood);
  if (next) {
    const gb = el('div', 'growbar', `<div style="width:${(b.fed - S.at) / (next.at - S.at) * 100}%"></div>`);
    st.appendChild(gb);
    st.appendChild(el('div', 'note', `${num(next.at - b.fed)} ${t('nextGrow')}`));
  }
  const row = el('div', 'row');
  const bowl = el('div', 'bowl', `🍎 × ${num(b.food)}`);
  const feed = el('button', 'opt txt', `🍎 ${t('feed')}`); feed.style.width = 'auto';
  feed.onclick = () => {
    const cur = buddyOf();
    if (cur.food <= 0) { oops(); mood.textContent = t('noFood'); return; }
    const before = stageOf(cur.fed);
    cur.food--; cur.fed++; cur.fedToday++; saveBuddy(cur);
    bowl.textContent = `🍎 × ${num(cur.food)}`;
    // the apple flies into the pet's mouth
    const r1 = feed.getBoundingClientRect(), r2 = pet.getBoundingClientRect();
    const f = el('div', 'flyfood', '🍎'); f.style.left = r1.left + r1.width / 2 - 22 + 'px'; f.style.top = r1.top - 10 + 'px';
    document.body.appendChild(f);
    requestAnimationFrame(() => { f.style.transform = `translate(${r2.left + r2.width / 2 - r1.left - r1.width / 2}px,${r2.top + r2.height / 2 - r1.top + 10}px) scale(.4)`; f.style.opacity = '0.2'; });
    setTimeout(() => {
      f.remove(); tone([500, 640], 0.07, 'triangle');
      pet.classList.remove('jump'); void pet.offsetWidth; pet.classList.add('jump');
      const h = el('span', 'heart', cur.fedToday >= 3 ? '💕' : '😋'); h.style.left = 40 + rnd(140) + 'px'; h.style.top = '60px'; pen.appendChild(h); setTimeout(() => h.remove(), 1200);
      mood.textContent = cur.fedToday >= 3 ? t('petHappy') : t('yay') + ' 😋';
      if (stageOf(cur.fed) > before) { celebrate(buddyPic(cur), before === 0 ? t('hatched') : t('petGrew'), 1600); setTimeout(startPet, 1700); }
      else if (STAGES[stageOf(cur.fed) + 1]) {
        const s2 = STAGES[stageOf(cur.fed)], n2 = STAGES[stageOf(cur.fed) + 1];
        const gbar = st.querySelector('.growbar div'); if (gbar) gbar.style.width = (cur.fed - s2.at) / (n2.at - s2.at) * 100 + '%';
        const nt = st.querySelector('.growbar + .note'); if (nt) nt.textContent = `${num(n2.at - cur.fed)} ${t('nextGrow')}`;
      }
    }, 560);
  };
  row.append(bowl, feed);
  st.appendChild(row);
}

/* ═════════ 🎁 TREASURE CHEST ═════════ */
const CHEST_STICKERS = ['🐉', '🧜‍♀️', '🪐', '🏰', '🦚', '🎡', '🐳', '🦖', '🧚', '🛸', '🌋', '🎪', '🦩', '🪼', '🍄', '🌙'];
const chestStickers = (id = kid.id) => store.get('chestSt_' + id, []);
function openChest() {
  if (!kid || document.querySelector('.chestOv')) return;
  const ov = el('div', 'chestOv', `<div><div class="gift">🎁</div><h2>${t('chest')}</h2><div>${t('tapOpen')}</div></div>`);
  let opened = false;
  ov.onclick = () => {
    if (opened) return; opened = true;
    const g = ov.querySelector('.gift'); g.classList.add('shake'); tone([400, 450, 500, 550], 0.08, 'square');
    setTimeout(() => {
      const owned = chestStickers(), missing = CHEST_STICKERS.filter(s => !owned.includes(s)), r = Math.random();
      let icon, title;
      if (missing.length && r < 0.45) {
        icon = pick(missing); store.set('chestSt_' + kid.id, [...owned, icon]); title = t('gotSticker');
      } else if (r < 0.75 || !buddyOf().type) {
        const n = 3 + rnd(3); _addStarsR(n); icon = '🌟'; title = `${t('gotStars')} +${num(n)}`;
        document.querySelectorAll('.starN').forEach(e => e.textContent = num(stars()));
      } else {
        feedTreat(5); icon = '🍎🍰'; title = `${t('gotFood')} +${num(5)}`;
      }
      ov.innerHTML = `<div><div class="prize">${icon}</div><h2>${title}</h2><button type="button">👍</button></div>`;
      ov.querySelector('button').onclick = e => { e.stopPropagation(); ov.remove(); if (!$('menu').classList.contains('hidden')) renderMenu(); };
      confetti(); yay(); say(title);
    }, 1000);
  };
  document.body.appendChild(ov);
}

/* ──── Menu: pet tile shows the pet and its food; rare stickers join the sticker row */
GAMES.push({ id: 'myPet', icon: '🐣', bg: '#e8f8d8', run: () => startPet() });
const _renderMenuR = renderMenu;
renderMenu = function () {
  _renderMenuR();
  const tile = $('tiles').querySelector('[data-g="myPet"]'), b = buddyOf();
  if (tile) { tile.querySelector('i').textContent = buddyPic(b); tile.insertAdjacentHTML('beforeend', `<span class="badge">🍎 ${num(b.food)}</span>`); }
  const extra = chestStickers();
  if (extra.length) {
    const row = $('stRow');
    if (Math.floor(bestStars() / PER_STICKER) === 0) row.textContent = '';
    row.textContent += extra.join('');
  }
};
