/* ═══════════════════════════════════════════════════════════════
   Family features
   • 🎂 Birthday surprise — the birthday is typed in on the tablet and
     saved ONLY on that device (it is not part of the public app).
   • 🙋 About me — English questions about the girls themselves
     (name, age, twin sister, birthday month), like Units 6 and 8.
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  bdayBtn:   ['ڕۆژی لەدایکبوون', 'عيد الميلاد', 'Birthday'],
  bdayLabel: ['ڕۆژی لەدایکبوونی کچەکان (تەنها لەم ئامێرەدا پاشەکەوت دەکرێت):', 'تاريخ ميلاد البنات (يُحفظ على هذا الجهاز فقط):', "The girls' birthday (saved on this tablet only):"],
  save:      ['پاشەکەوت', 'حفظ', 'Save'],
  saved:     ['✅ پاشەکەوت کرا', '✅ تم الحفظ', '✅ Saved'],
  tryParty:  ['🎉 تاقیکردنەوە', '🎉 تجربة', '🎉 Preview'],
  aboutMe:   ['دەربارەی من', 'عنّي', 'About me'],
  aboutSub:  ['ناو · تەمەن · خوشک', 'الاسم · العمر · الأخت', 'Name · age · sister'],
  setBday:   ['بۆ پرسیارەکانی تەمەن، ڕۆژی لەدایکبوون لە پەڕەی سەرەکی دابنێ 🎂', 'لأسئلة العمر، أضيفي تاريخ الميلاد في الصفحة الرئيسية 🎂', 'For age questions, set the birthday on the home screen 🎂']
});

/* ──── Birthday (device only) */
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const birthday = () => store.get('birthday', null);           // "YYYY-MM-DD"
function ageNow() {
  const b = birthday(); if (!b) return null;
  const [y, m, d] = b.split('-').map(Number), now = new Date();
  return now.getFullYear() - y - ((now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) ? 1 : 0);
}
const isBirthdayToday = () => { const b = birthday(); if (!b) return false; const n = new Date(); const [, m, d] = b.split('-').map(Number); return n.getMonth() + 1 === m && n.getDate() === d; };

document.head.insertAdjacentHTML('beforeend', `<style>
  .homebtns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
  .bdaybox{display:grid;gap:8px}
  .bdaybox input{font:inherit;font-size:17px;padding:8px 10px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
  .bdaybox .row{direction:inherit;justify-content:flex-start}
  .bdaybox button{padding:8px 14px;border-radius:12px;background:var(--ink);color:#fff;font-weight:800;font-size:15px}
  .bdaybox button.ghost{background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 2px var(--line)}
  #party2{position:fixed;inset:0;z-index:30;display:grid;place-items:center;background:rgba(255,240,248,.92);overflow:hidden}
  #party2 .card{position:relative;z-index:2;text-align:center;background:#fff;border-radius:32px;padding:22px 26px;box-shadow:0 20px 60px -10px rgba(0,0,0,.25);max-width:340px;animation:popin .5s cubic-bezier(.3,1.6,.6,1)}
  #party2 h1{margin:6px 0;font-size:30px;line-height:1.2;direction:ltr}
  #party2 p{margin:4px 0;font-size:20px;font-weight:800;color:var(--muted)}
  #party2 .faces{display:flex;gap:10px;justify-content:center;font-size:60px}
  #party2 .faces img,#party2 .faces span{width:96px;height:96px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 5px #fff,0 0 0 9px var(--livia);display:grid;place-items:center;background:var(--livia-soft)}
  #party2 .faces > :nth-child(2){box-shadow:0 0 0 5px #fff,0 0 0 9px var(--liana);background:var(--liana-soft)}
  #party2 .cake{font-size:64px}
  #party2 button{margin-top:10px;padding:12px 26px;border-radius:18px;background:var(--livia);color:#fff;font-weight:900;font-size:20px}
  .balloon{position:absolute;bottom:-90px;font-size:56px;animation:rise linear forwards;z-index:1}
  @keyframes rise{to{transform:translateY(calc(-100vh - 140px)) rotate(var(--r))}}
  @keyframes popin{from{transform:scale(.5);opacity:0}}
  .pic img.me{width:120px;height:120px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 5px var(--card),0 0 0 9px var(--me)}
</style>`);

// Happy Birthday tune (traditional melody) played with simple tones
function playBirthdaySong() {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const G4 = 392, A4 = 440, B4 = 494, C5 = 523, D5 = 587, E5 = 659, F5 = 698, G5 = 784, q = 0.36;
    const song = [[G4, .75], [G4, .25], [A4, 1], [G4, 1], [C5, 1], [B4, 2], [G4, .75], [G4, .25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
      [G4, .75], [G4, .25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 2], [F5, .75], [F5, .25], [E5, 1], [C5, 1], [D5, 1], [C5, 2]];
    let t0 = ac.currentTime + 0.1;
    song.forEach(([f, d]) => {
      const o = ac.createOscillator(), g = ac.createGain(), len = d * q;
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + len * 0.95);
      o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + len);
      t0 += len;
    });
  } catch (e) {}
}

function birthdayParty() {
  if ($('party2')) return;
  const age = ageNow(), faces = KIDS.map(k => photoOf(k) ? `<img src="${photoOf(k)}" alt="">` : `<span>${k.face}</span>`).join('');
  const ov = el('div', '', `<div class="card"><div class="faces">${faces}</div><div class="cake">🎂</div>
    <h1>Happy Birthday<br>${KIDS.map(k => k.name).join(' & ')}!</h1>${age ? `<p>${age} 🎈 ${NUMW[age] ? `You are ${NUMW[age]}!` : ''}</p>` : ''}
    <button type="button">🎁 ⭐ +${num(5)}</button></div>`);
  ov.id = 'party2';
  for (let i = 0; i < 18; i++) {
    const b = el('span', 'balloon', pick(['🎈', '🎈', '🎈', '🎉', '⭐', '🎁']));
    b.style.left = rnd(92) + '%'; b.style.animationDuration = (5 + Math.random() * 5) + 's'; b.style.animationDelay = (Math.random() * 4) + 's';
    b.style.setProperty('--r', (rnd(60) - 30) + 'deg');
    ov.appendChild(b);
  }
  ov.querySelector('button').onclick = () => {
    // birthday present: 5 stars each, once per birthday
    const year = new Date().getFullYear();
    if (isBirthdayToday() && store.get('bdayGift', 0) !== year) {
      KIDS.forEach(k => store.set('stars_' + k.id, store.get('stars_' + k.id, 0) + 5));
      store.set('bdayGift', year);
    }
    ov.remove(); confetti(); yay(); renderHome();
  };
  document.body.appendChild(ov);
  confetti(); playBirthdaySong();
  setTimeout(() => say(`Happy birthday ${KIDS.map(k => k.name).join(' and ')}!`, 2), 400);
}

/* ──── Home screen: birthday button + settings panel, and the surprise on the day */
function addBirthdayUI() {
  if ($('bdayBtn')) { $('bdayBtn').textContent = '🎂 ' + t('bdayBtn'); return; }
  const row = el('div', 'homebtns'); const vt = $('voiceTest');
  vt.parentNode.insertBefore(row, vt); row.appendChild(vt);
  const b = el('button', 'voicetest', '🎂 ' + t('bdayBtn')); b.id = 'bdayBtn'; b.type = 'button';
  row.appendChild(b);
  b.onclick = () => {
    const help = $('voiceHelp');
    help.innerHTML = `<div class="bdaybox"><b>${t('bdayLabel')}</b><input type="date" id="bdayIn" value="${birthday() || ''}" max="${new Date().toISOString().slice(0, 10)}">
      <div class="row"><button type="button" id="bdaySave">${t('save')}</button><button type="button" class="ghost" id="bdayTry">${t('tryParty')}</button></div><span id="bdayMsg"></span></div>`;
    help.classList.remove('hidden');
    $('bdaySave').onclick = () => { const v = $('bdayIn').value; store.set('birthday', v || null); $('bdayMsg').textContent = t('saved'); pop(); };
    $('bdayTry').onclick = () => birthdayParty();
  };
}
const _renderHome = renderHome;
renderHome = function () { _renderHome(); addBirthdayUI(); };
addBirthdayUI();
if (isBirthdayToday()) setTimeout(birthdayParty, 600);

/* ──── 🙋 About me: questions about the child herself */
function aboutQuestions() {
  const me = kid, sis = KIDS.find(k => k !== kid), age = ageNow(), b = birthday();
  const myPic = photoOf(me) ? `<img class="me" src="${photoOf(me)}" alt="">` : me.face;
  const sisPic = photoOf(sis) ? `<img class="me" src="${photoOf(sis)}" alt="">` : sis.face;
  const names = n => shuffle([n, ...others(['Sam', 'Lucy', 'Dan', 'Bella', 'Tom', 'May', sis.name === n ? me.name : sis.name].filter(x => x !== n), n, 2)]);
  const qs = [
    () => ({ pic: myPic, q: "What's your name?", opts: names(me.name).map(n => `My name is ${n}.`), ans: `My name is ${me.name}.` }),
    () => ({ pic: myPic, q: 'Are you a girl?', opts: ['Yes, I am.', "No, I'm not."], ans: 'Yes, I am.' }),
    () => ({ pic: sisPic, q: 'Have you got a sister?', opts: ['Yes, I have.', "No, I haven't."], ans: 'Yes, I have.', after: `Yes, I have. My sister is ${sis.name}.` }),
    () => ({ pic: sisPic, q: 'Who is this?', opts: shuffle(['This is my sister.', 'This is my brother.', 'This is my mum.']), ans: 'This is my sister.', after: `This is my sister. Her name is ${sis.name}.` }),
    () => ({ pic: sisPic, q: "What's your sister's name?", opts: names(sis.name).map(n => `Her name is ${n}.`), ans: `Her name is ${sis.name}.` }),
    () => ({ pic: `${myPic}${sisPic}`, q: 'Are you twins?', opts: ['Yes, we are.', "No, we aren't."], ans: 'Yes, we are.', after: `Yes, we are. ${me.name} and ${sis.name} are twins.` })
  ];
  if (age) {
    const ages = n => shuffle([n, n - 1, n + 1]);
    qs.push(() => ({ pic: myPic, q: 'How old are you?', opts: ages(age).map(n => `I'm ${NUMW[n]}.`), ans: `I'm ${NUMW[age]}.` }));
    qs.push(() => ({ pic: sisPic, q: `How old is ${sis.name}?`, opts: ages(age).map(n => `She's ${NUMW[n]}.`), ans: `She's ${NUMW[age]}.`, after: `She's ${NUMW[age]}. We are twins!` }));
    qs.push(() => ({ pic: `${myPic}${sisPic}`, q: 'How old are you?', opts: ages(age).map(n => `We're ${NUMW[n]}.`), ans: `We're ${NUMW[age]}.` }));
  }
  if (b) {
    const m = MONTHS[Number(b.split('-')[1]) - 1];
    qs.push(() => ({ pic: '🎂', q: 'When is your birthday?', opts: shuffle([m, ...others(MONTHS, m, 2)]).map(x => `It's in ${x}.`), ans: `It's in ${m}.` }));
  }
  return qs;
}
let aboutLast = -1;
function aboutMe() {
  const st = screen(`🙋 ${t('aboutMe')}`);
  const qs = aboutQuestions();
  let i; do { i = rnd(qs.length); } while (i === aboutLast && qs.length > 1); aboutLast = i;
  const r = qs[i]();
  st.appendChild(el('div', 'pic', r.pic));
  const q = el('div', 'engq', r.q); q.appendChild(speakBtn(r.q)); st.appendChild(q);
  st.appendChild(mc(r.opts, r.ans, o => o, () => {
    if (r.after) q.insertAdjacentHTML('afterend', `<div class="prompt" style="direction:ltr;color:var(--me)">${r.after}</div>`);
    sayEn(r.after || r.ans);
    setTimeout(() => { aboutMe(); }, r.after ? 2400 : 1200);
  }, 'col'));
  if (!birthday()) st.appendChild(el('div', 'note', t('setBday')));
  sayEn(r.q);
  backTo(startEnglish);
}
