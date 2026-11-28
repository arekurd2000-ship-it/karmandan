/* ═══════════════════════════════════════════════════════════════
   🎉 Fun: sticker album · dress-up · colouring pages · piano & songs
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  fun:       ['یاری و خۆشی', 'مرح', 'Fun'],
  album:     ['ئەلبومی ستیکەر', 'ألبوم الملصقات', 'Sticker album'],
  albumHint: ['ستیکەرێک دابگرە، پاشان ڕایبکێشە بۆ شوێنی خۆی. بیبە دەرەوە بۆ لابردن.', 'اضغطي على ملصق ثم اسحبيه إلى مكانه. اسحبيه للخارج لإزالته.', 'Tap a sticker, then drag it into place. Drag it out to remove it.'],
  noStickers:['بە کۆکردنەوەی ١٠ ئەستێرە یەکەم ستیکەرت وەردەگریت ⭐', 'اجمعي ١٠ نجوم لتحصلي على أول ملصق ⭐', 'Collect 10 stars to get your first sticker ⭐'],
  dressup:   ['جل گۆڕین', 'تلبيس', 'Dress up'],
  hats:      ['کڵاو', 'قبعات', 'Hats'],
  glasses:   ['چاویلکە', 'نظارات', 'Glasses'],
  pets:      ['ئاژەڵی ماڵی', 'حيوانات أليفة', 'Pets'],
  frames:    ['چوارچێوە', 'إطارات', 'Frames'],
  colouring: ['ڕەنگکردن', 'التلوين', 'Colouring'],
  music:     ['مۆسیقا', 'موسيقى', 'Music'],
  freePlay:  ['ئازادانە بژەنە', 'عزف حر', 'Free play'],
  listenSong:['گوێ بگرە', 'استمعي', 'Listen'],
  playSong:  ['خۆت بیژەنە', 'اعزفي بنفسك', 'Play it']
});

document.head.insertAdjacentHTML('beforeend', `<style>
  .scenebar{display:flex;gap:8px;justify-content:center}
  .scenebar button{font-size:28px;width:56px;height:56px;border-radius:16px;background:var(--card);box-shadow:0 3px 0 var(--line)}
  .scenebar button.on{box-shadow:inset 0 0 0 3px var(--me)}
  .scene2{position:relative;width:100%;max-width:520px;aspect-ratio:4/3;border-radius:24px;overflow:hidden;touch-action:none;box-shadow:0 5px 0 var(--line)}
  .scene2.garden{background:linear-gradient(#bfe6ff 0 55%,#8fd67a 55%)}
  .scene2.sea{background:linear-gradient(#bfe6ff 0 25%,#4aa8e8 25%,#1f6fb8)}
  .scene2.space{background:radial-gradient(circle at 70% 30%,#5b3aa0,#1b1240 70%)}
  .scene2 .deco{position:absolute;font-size:44px;pointer-events:none;opacity:.9}
  .scene2 .st{position:absolute;font-size:48px;transform:translate(-50%,-50%);cursor:grab;touch-action:none;user-select:none;line-height:1}
  .tray{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:520px}
  .tray button{font-size:36px;width:56px;height:56px;border-radius:14px;background:var(--card);box-shadow:0 3px 0 var(--line)}
  .avatar{position:relative;width:170px;height:170px;margin:20px auto 6px}
  .avatar .face{width:100%;height:100%;border-radius:50%;overflow:hidden;display:grid;place-items:center;font-size:96px;background:var(--me-soft)}
  .avatar .face img{width:100%;height:100%;object-fit:cover}
  .avatar .hat{position:absolute;left:50%;top:-34%;transform:translateX(-50%);font-size:88px;line-height:1}
  .avatar .gl{position:absolute;left:50%;top:30%;transform:translateX(-50%);font-size:70px;line-height:1}
  .avatar .pet{position:absolute;right:-26%;bottom:-8%;font-size:64px;line-height:1}
  .shelf{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
  .shelf button{position:relative;font-size:34px;width:60px;height:60px;border-radius:16px;background:var(--card);box-shadow:0 3px 0 var(--line)}
  .shelf button.on{box-shadow:inset 0 0 0 3px var(--me)}
  .shelf button.lock{filter:grayscale(1);opacity:.45}
  .shelf button small{position:absolute;bottom:-2px;left:0;right:0;font-size:10px;font-weight:900;color:var(--ink)}
  .hellopic.av{position:relative;overflow:visible}
  .hellopic.av .hat{position:absolute;left:50%;top:-38%;transform:translateX(-50%);font-size:48px}
  .hellopic.av .gl{position:absolute;left:50%;top:28%;transform:translateX(-50%);font-size:40px}
  .hellopic.av .pet{position:absolute;right:-30%;bottom:-10%;font-size:36px}
  .hellopic.av .in{width:100%;height:100%;border-radius:50%;overflow:hidden;display:grid;place-items:center}
  .colour svg{width:min(92vw,360px);height:auto;background:#fff;border-radius:22px;box-shadow:0 5px 0 var(--line);touch-action:manipulation}
  .colour svg [data-r]{cursor:pointer}
  .palette{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:420px}
  .palette button{width:40px;height:40px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(0,0,0,.12)}
  .palette button.on{outline:4px solid var(--ink);outline-offset:2px}
  .pages{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .pages button{font-size:30px;width:54px;height:54px;border-radius:14px;background:var(--card);box-shadow:0 3px 0 var(--line)}
  .pages button.on{box-shadow:inset 0 0 0 3px var(--me)}
  .piano{display:flex;gap:4px;width:100%;max-width:520px;height:190px;direction:ltr}
  .piano button{flex:1;border-radius:0 0 14px 14px;box-shadow:0 5px 0 rgba(0,0,0,.15);font-size:18px;font-weight:900;color:#fff;display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px;transition:transform .08s,filter .08s}
  .piano button.down{transform:translateY(4px);filter:brightness(1.25)}
  .piano button.next{animation:glow .8s ease-in-out infinite}
  @keyframes glow{50%{filter:brightness(1.4);box-shadow:0 0 0 5px #fff,0 0 18px 6px var(--sun)}}
  .lyrics{font-size:22px;font-weight:800;direction:ltr;display:flex;flex-wrap:wrap;gap:2px 6px;justify-content:center;max-width:520px;line-height:1.6}
  .lyrics span.done{color:var(--me)} .lyrics span.now{background:var(--sun);border-radius:6px;padding:0 3px}
  .songs{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
  .songs button{padding:8px 12px;border-radius:14px;background:var(--card);box-shadow:0 3px 0 var(--line);font-weight:800;font-size:15px;direction:ltr}
  .songs button.on{background:var(--me);color:#fff}
</style>`);

function startFun() {
  const st = screen(`🎉 ${t('fun')}`);
  const g = el('div', 'grid'); g.style.width = '100%';
  [['album', '🖼️', startAlbum, '#e3f4ff'], ['dressup', '👑', startDress, '#ffe3ee'], ['colouring', '🖍️', () => startColouring(0), '#fff3d6'], ['music', '🎹', () => startMusic(null), '#e6f8ec']].forEach(([k, ic, fn, bg]) => {
    const b = el('button', 'tile', `<i>${ic}</i>${t(k)}`); b.style.background = bg; b.onclick = () => { pop(); fn(); };
    g.appendChild(b);
  });
  st.appendChild(g);
}
const funBack = () => backTo(startFun);
const ownedStickers = () => [...STICKERS.slice(0, Math.min(STICKERS.length, Math.floor(bestStars() / PER_STICKER))), ...chestStickers()];

/* ──── 🖼️ Sticker album: place earned stickers on a scene */
const SCENES = { garden: { icon: '🌳', deco: [['🌳', 6, 38], ['🌷', 80, 70], ['☀️', 84, 6], ['☁️', 30, 8]] },
  sea: { icon: '🌊', deco: [['🐚', 10, 84], ['🪸', 78, 80], ['☀️', 84, 2], ['⛵', 40, 12]] },
  space: { icon: '🚀', deco: [['🪐', 76, 14], ['⭐', 12, 12], ['🌍', 10, 70], ['✨', 60, 60]] } };
function startAlbum(sceneKey) {
  sceneKey = sceneKey || store.get('albumScene_' + kid.id, 'garden'); store.set('albumScene_' + kid.id, sceneKey);
  const st = screen(`🖼️ ${t('album')}`);
  const bar = el('div', 'scenebar');
  Object.entries(SCENES).forEach(([k, s]) => { const b = el('button', k === sceneKey ? 'on' : '', s.icon); b.onclick = () => { pop(); startAlbum(k); }; bar.appendChild(b); });
  st.appendChild(bar);
  const key = `album_${kid.id}_${sceneKey}`, placed = store.get(key, []);
  const area = el('div', 'scene2 ' + sceneKey);
  SCENES[sceneKey].deco.forEach(([e, x, y]) => { const d = el('span', 'deco', e); d.style.left = x + '%'; d.style.top = y + '%'; area.appendChild(d); });
  const save = () => store.set(key, placed);
  const addEl = (p) => {
    const s = el('span', 'st', p.s); s.style.left = p.x + '%'; s.style.top = p.y + '%';
    s.onpointerdown = e => {
      s.setPointerCapture(e.pointerId); s.style.cursor = 'grabbing';
      const move = ev => { const r = area.getBoundingClientRect(); p.x = (ev.clientX - r.left) / r.width * 100; p.y = (ev.clientY - r.top) / r.height * 100; s.style.left = p.x + '%'; s.style.top = p.y + '%'; };
      const up = () => {
        s.removeEventListener('pointermove', move); s.removeEventListener('pointerup', up);
        if (p.x < -5 || p.x > 105 || p.y < -5 || p.y > 105) { placed.splice(placed.indexOf(p), 1); s.remove(); oops(); } else pop();
        save();
      };
      s.addEventListener('pointermove', move); s.addEventListener('pointerup', up);
    };
    area.appendChild(s);
  };
  placed.forEach(addEl);
  st.appendChild(area);
  const own = ownedStickers();
  if (!own.length) st.appendChild(el('div', 'note', t('noStickers')));
  else {
    st.appendChild(el('div', 'note', t('albumHint')));
    const tray = el('div', 'tray');
    own.forEach(s => { const b = el('button', '', s); b.onclick = () => { const p = { s, x: 30 + rnd(40), y: 30 + rnd(40) }; placed.push(p); addEl(p); save(); yay(); }; tray.appendChild(b); });
    st.appendChild(tray);
  }
  funBack();
}

/* ──── 👑 Dress up: unlock items with stars (stars are never spent) */
const WARDROBE = {
  hats:    [['', 0], ['🎀', 0], ['👒', 10], ['🧢', 20], ['👑', 40], ['🎩', 60], ['🎓', 80]],
  glasses: [['', 0], ['👓', 15], ['🕶️', 30], ['🥽', 50]],
  pets:    [['', 0], ['🐱', 5], ['🐶', 25], ['🐰', 35], ['🦄', 70], ['🐉', 100]],
  frames:  [['#ff7aa8', 0], ['#8f7bff', 0], ['#3cc47c', 20], ['#ffc93c', 45], ['conic-gradient(red,orange,yellow,green,blue,violet,red)', 90]]
};
const avatarOf = k => store.get('avatar_' + k.id, { hats: '', glasses: '', pets: '', frames: '' });
function startDress() {
  const st = screen(`👑 ${t('dressup')}`); st.style.justifyContent = 'flex-start';
  const av = avatarOf(kid), have = bestStars();
  const draw = () => {
    const frame = av.frames || (kid.id === 'liana' ? '#8f7bff' : '#ff7aa8');
    box.innerHTML = `<div class="avatar"><div class="face" style="box-shadow:0 0 0 6px #fff;border:7px solid transparent;background:${frame.includes('gradient') ? frame : frame} border-box">${photoOf(kid) ? `<img src="${photoOf(kid)}" alt="">` : kid.face}</div>
      ${av.hats ? `<span class="hat">${av.hats}</span>` : ''}${av.glasses ? `<span class="gl">${av.glasses}</span>` : ''}${av.pets ? `<span class="pet">${av.pets}</span>` : ''}</div>`;
  };
  const box = el('div'); st.appendChild(box); draw();
  Object.entries(WARDROBE).forEach(([cat, items]) => {
    st.appendChild(el('div', 'sec', t(cat)));
    const shelf = el('div', 'shelf');
    items.forEach(([it, need]) => {
      const locked = have < need, isFrame = cat === 'frames';
      const b = el('button', (locked ? 'lock' : '') + ((av[cat] || '') === it ? ' on' : ''), isFrame ? `<span style="display:block;width:34px;height:34px;margin:auto;border-radius:50%;background:${it}"></span>` : (it || '🚫'));
      if (locked) b.insertAdjacentHTML('beforeend', `<small>🔒⭐${need}</small>`);
      b.onclick = () => {
        if (locked) { oops(); return; }
        av[cat] = it; store.set('avatar_' + kid.id, av); pop(); draw();
        shelf.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
      };
      shelf.appendChild(b);
    });
    st.appendChild(shelf);
  });
  funBack();
}
// Show the dressed-up avatar on the menu greeting
const _renderMenu3 = renderMenu;
renderMenu = function () {
  _renderMenu3();
  const hp = document.querySelector('#menu .hellopic'), av = avatarOf(kid);
  if (!hp || (!av.hats && !av.glasses && !av.pets)) return;
  hp.classList.add('av');
  hp.innerHTML = `<div class="in">${hp.innerHTML}</div>${av.hats ? `<span class="hat">${av.hats}</span>` : ''}${av.glasses ? `<span class="gl">${av.glasses}</span>` : ''}${av.pets ? `<span class="pet">${av.pets}</span>` : ''}`;
};

/* ──── 🖍️ Colouring pages (tap a colour, tap a part) */
const STROKE = 'stroke="#3a2a4a" stroke-width="3" stroke-linejoin="round"';
const PAGES = [
  { icon: '🏠', svg: `<rect data-r="0" x="0" y="0" width="300" height="270"/><circle data-r="1" cx="252" cy="48" r="26"/><rect data-r="2" x="196" y="64" width="22" height="50"/>
    <rect data-r="3" x="60" y="130" width="180" height="140"/><polygon data-r="4" points="40,135 150,52 260,135"/><rect data-r="5" x="130" y="200" width="40" height="70"/>
    <rect data-r="6" x="80" y="160" width="36" height="36"/><rect data-r="7" x="184" y="160" width="36" height="36"/><rect data-r="8" x="0" y="270" width="300" height="30"/>` },
  { icon: '🐟', svg: `<rect data-r="0" x="0" y="0" width="300" height="300"/><polygon data-r="1" points="222,150 286,96 286,204"/><polygon data-r="2" points="120,98 160,52 184,104"/>
    <ellipse data-r="3" cx="140" cy="150" rx="92" ry="60"/><ellipse data-r="4" cx="160" cy="150" rx="16" ry="56"/><ellipse data-r="5" cx="122" cy="150" rx="12" ry="50"/>
    <circle data-r="6" cx="88" cy="134" r="12"/><circle data-r="7" cx="44" cy="70" r="11"/><circle data-r="8" cx="64" cy="38" r="7"/>` },
  { icon: '🌸', svg: `<rect data-r="0" x="0" y="0" width="300" height="300"/><rect data-r="1" x="145" y="160" width="10" height="100"/><ellipse data-r="2" cx="190" cy="215" rx="34" ry="14" transform="rotate(-30 190 215)"/>
    ${[0, 60, 120, 180, 240, 300].map((a, i) => `<circle data-r="${3 + i}" cx="${150 + 46 * Math.cos(a * Math.PI / 180)}" cy="${115 + 46 * Math.sin(a * Math.PI / 180)}" r="30"/>`).join('')}
    <circle data-r="9" cx="150" cy="115" r="28"/><polygon data-r="10" points="105,250 195,250 182,296 118,296"/>` },
  { icon: '🦋', svg: `<rect data-r="0" x="0" y="0" width="300" height="300"/><ellipse data-r="1" cx="98" cy="112" rx="56" ry="44"/><ellipse data-r="2" cx="202" cy="112" rx="56" ry="44"/>
    <ellipse data-r="3" cx="108" cy="198" rx="40" ry="34"/><ellipse data-r="4" cx="192" cy="198" rx="40" ry="34"/><circle data-r="5" cx="98" cy="112" r="16"/><circle data-r="6" cx="202" cy="112" r="16"/>
    <ellipse data-r="7" cx="150" cy="155" rx="11" ry="72"/><path d="M146 86 Q130 50 112 44 M154 86 Q170 50 188 44" fill="none" ${STROKE}/>` },
  { icon: '🚗', svg: `<rect data-r="0" x="0" y="0" width="300" height="300"/><rect data-r="1" x="0" y="238" width="300" height="62"/><path data-r="2" d="M40 200 L60 150 L110 150 L130 115 L200 115 L230 150 L265 160 L265 210 L40 210 Z"/>
    <polygon data-r="3" points="138,124 196,124 218,150 126,150"/><circle data-r="4" cx="90" cy="214" r="26"/><circle data-r="5" cx="216" cy="214" r="26"/><circle data-r="6" cx="90" cy="214" r="10"/><circle data-r="7" cx="216" cy="214" r="10"/><circle data-r="8" cx="258" cy="176" r="7"/>` }
];
const PALETTE = ['#ff4d4d', '#ff9a2e', '#ffd23f', '#35c46a', '#3d8bff', '#a05cff', '#ff8cc6', '#8b5a2b', '#222222', '#ffffff', '#bfe6ff', '#8fd67a'];
let paint = '#ff4d4d';
function startColouring(pi) {
  const st = screen(`🖍️ ${t('colouring')}`);
  const pages = el('div', 'pages');
  PAGES.forEach((p, i) => { const b = el('button', i === pi ? 'on' : '', p.icon); b.onclick = () => { pop(); startColouring(i); }; pages.appendChild(b); });
  st.appendChild(pages);
  const key = `colour_${kid.id}_${pi}`, fills = store.get(key, {});
  const wrap = el('div', 'colour', `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><g ${STROKE} fill="#fff">${PAGES[pi].svg}</g></svg>`);
  const regions = [...wrap.querySelectorAll('[data-r]')];
  regions.forEach(r => {
    if (fills[r.dataset.r]) r.setAttribute('fill', fills[r.dataset.r]);
    r.addEventListener('click', () => {
      r.setAttribute('fill', paint); fills[r.dataset.r] = paint; store.set(key, fills); pop();
      if (Object.keys(fills).length === regions.length && !store.get(key + '_done', false)) { store.set(key + '_done', true); addStars(2); celebrate(PAGES[pi].icon, t('great')); }
    });
  });
  st.appendChild(wrap);
  const pal = el('div', 'palette');
  PALETTE.forEach(c => { const b = el('button', c === paint ? 'on' : '', ''); b.style.background = c; b.onclick = () => { paint = c; pop(); pal.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); }; pal.appendChild(b); });
  st.appendChild(pal);
  const tools = el('div', 'row');
  const clear = el('button', 'round', '🗑️'); clear.onclick = () => { store.set(key, {}); oops(); startColouring(pi); };
  const savePng = el('button', 'round', '💾');
  savePng.onclick = () => {
    const svg = wrap.querySelector('svg').outerHTML, img = new Image();
    img.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 900; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 900, 900); g.drawImage(img, 0, 0, 900, 900);
      const a = document.createElement('a'); a.download = `${kid.name}-colouring.png`; a.href = c.toDataURL('image/png'); a.click(); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  tools.append(clear, savePng);
  st.appendChild(tools);
  funBack();
}

/* ──── 🎹 Piano & songs (traditional children's tunes) */
const KEYS = [['C', 261.63, '#ff4d4d'], ['D', 293.66, '#ff9a2e'], ['E', 329.63, '#ffc93c'], ['F', 349.23, '#35c46a'], ['G', 392.0, '#3d8bff'], ['A', 440.0, '#5b5bd6'], ['B', 493.88, '#a05cff'], ['C', 523.25, '#ff7aa8']];
const SONGS = [
  { name: 'Twinkle, Twinkle, Little Star', notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0, 4, 4, 3, 3, 2, 2, 1, 4, 4, 3, 3, 2, 2, 1, 0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0],
    words: 'Twin kle twin kle lit tle star, how I won der what you are! Up a bove the world so high, like a dia mond in the sky. Twin kle twin kle lit tle star, how I won der what you are!' },
  { name: 'Mary Had a Little Lamb', notes: [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4, 2, 1, 0, 1, 2, 2, 2, 2, 1, 1, 2, 1, 0],
    words: 'Ma ry had a lit tle lamb, lit tle lamb, lit tle lamb, Ma ry had a lit tle lamb, its fleece was white as snow.' },
  { name: 'Row, Row, Row Your Boat', notes: [0, 0, 0, 1, 2, 2, 1, 2, 3, 4, 7, 7, 7, 4, 4, 4, 2, 2, 2, 0, 0, 0, 4, 3, 2, 1, 0],
    words: 'Row, row, row your boat, gent ly down the stream. Mer ri ly, mer ri ly, mer ri ly, mer ri ly, life is but a dream.' }
];
function keyTone(f, len = 0.5) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime;
    o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + len + 0.05);
  } catch (e) {}
}
let songTimer = null;
function startMusic(songIdx) {
  clearInterval(songTimer);
  const st = screen(`🎹 ${t('music')}`);
  const songs = el('div', 'songs');
  const free = el('button', songIdx === null ? 'on' : '', `🎹 ${t('freePlay')}`); free.onclick = () => { pop(); startMusic(null); }; songs.appendChild(free);
  SONGS.forEach((s, i) => { const b = el('button', i === songIdx ? 'on' : '', `🎵 ${s.name}`); b.onclick = () => { pop(); startMusic(i); }; songs.appendChild(b); });
  st.appendChild(songs);
  const song = songIdx === null ? null : SONGS[songIdx];
  const syl = song ? song.words.split(' ') : [];
  const lyr = el('div', 'lyrics', syl.map(w => `<span>${w}</span>`).join(''));
  if (song) st.appendChild(lyr);
  const piano = el('div', 'piano');
  let pos = 0;
  const mark = () => {
    if (!song) return;
    [...lyr.children].forEach((s, i) => { s.className = i < pos ? 'done' : i === pos ? 'now' : ''; });
    [...piano.children].forEach((k, i) => k.classList.toggle('next', pos < song.notes.length && i === song.notes[pos]));
  };
  KEYS.forEach(([n, f, c], i) => {
    const k = el('button', '', n); k.style.background = c;
    k.onpointerdown = () => {
      keyTone(f); k.classList.add('down'); setTimeout(() => k.classList.remove('down'), 160);
      if (song && pos < song.notes.length && i === song.notes[pos]) {
        pos++; mark();
        if (pos === song.notes.length) { addStars(3); setTimeout(() => celebrate('🎵', t('great'), 1500), 300); }
      }
    };
    piano.appendChild(k);
  });
  st.appendChild(piano);
  if (song) {
    const row = el('div', 'row');
    const listen = el('button', 'opt txt', `👂 ${t('listenSong')}`);
    listen.onclick = () => {
      clearInterval(songTimer); let j = 0; pos = 0; mark();
      songTimer = setInterval(() => {
        if (j >= song.notes.length) { clearInterval(songTimer); pos = 0; mark(); return; }
        const i = song.notes[j], k = piano.children[i]; keyTone(KEYS[i][1], 0.4); k.classList.add('down'); setTimeout(() => k.classList.remove('down'), 200);
        [...lyr.children].forEach((s, x) => s.className = x < j ? 'done' : x === j ? 'now' : ''); j++;
      }, 430);
    };
    const play = el('button', 'opt txt', `🎹 ${t('playSong')}`); play.onclick = () => { clearInterval(songTimer); pos = 0; mark(); pop(); };
    row.append(listen, play); st.appendChild(row);
    mark();
  }
  backTo(() => { clearInterval(songTimer); startFun(); });
}

GAMES.push({ id: 'fun', icon: '🎉', bg: '#f3e8ff', run: () => startFun() });
