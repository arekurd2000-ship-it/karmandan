/* ═══════════════════════════════════════════════════════════════
   English — follows the Grade 1 English textbook plan (Welcome unit a–z
   and Units 1–12): the same topic words, phonics sounds and question
   patterns, with our own pictures and sentences.
   Uses the helpers from index.html (t, L, say, pop, addStars, ...).
   Each word: [english, picture, Kurdish, Arabic]
   ═══════════════════════════════════════════════════════════════ */

Object.assign(T, {
  unit:      ['یەکەی', 'الوحدة', 'Unit'],
  welcome:   ['ئەلفوبێ a–z', 'الحروف a–z', 'Alphabet a–z'],
  sounds:    ['دەنگەکان', 'الأصوات', 'Sounds'],
  questions: ['پرسیار', 'أسئلة', 'Questions'],
  which:     ['کام پیت؟', 'أي حرف؟', 'Which letter?'],
  match:     ['Aa جووتکردن', 'مطابقة Aa', 'Match Aa'],
  trace:     ['نووسین', 'الكتابة', 'Write'],
  traceHint: ['بە پەنجەت بەسەر پیتەکەدا بنووسە', 'اكتبي فوق الحرف بإصبعك', 'Trace the letter with your finger'],
  spell:     ['ڕێنووس', 'التهجئة', 'Spell it']
});

const SVG_RUBBER = '<svg viewBox="0 0 60 30" width="1.25em" height="0.65em" aria-hidden="true"><rect x="2" y="4" width="56" height="22" rx="10" fill="#e8737a"/><path d="M36 4h12a10 10 0 0 1 0 22H36z" fill="#4a5a8a"/></svg>';
const SVG_DESK = '<svg viewBox="0 0 60 50" width="1.1em" height="0.95em" aria-hidden="true"><rect x="3" y="10" width="54" height="8" rx="2" fill="#f2b84b"/><rect x="3" y="17" width="54" height="3" fill="#c98a2a"/><rect x="8" y="20" width="4" height="27" fill="#9a9a9a"/><rect x="48" y="20" width="4" height="27" fill="#9a9a9a"/></svg>';
const numPic = n => `<b class="numpic">${n}</b>`;
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

/* ──── Welcome unit: the alphabet, one word per letter (as in the book) */
const ALPHA = [
  ['a','apple','🍏','سێو','تفاحة'], ['b','bag','🎒','جانتا','حقيبة'], ['c','cat','🐱','پشیلە','قطة'],
  ['d','dog','🐶','سەگ','كلب'], ['e','egg','🥚','هێلکە','بيضة'], ['f','fish','🐟','ماسی','سمكة'],
  ['g','girl','👧','کچ','بنت'], ['h','hat','👒','کڵاو','قبعة'], ['i','insect','🐜','مێروو','حشرة'],
  ['j','jug','🏺','گۆزە','إبريق'], ['k','kitten','🐈','بێچووە پشیلە','قطيطة'], ['l','lemon','🍋','لیمۆ','ليمونة'],
  ['m','man','👨','پیاو','رجل'], ['n','nut','🌰','گوێز','جوزة'], ['o','orange','🍊','پرتەقاڵ','برتقالة'],
  ['p','pen','🖊️','پێنووس','قلم'], ['q','queen','👸','شاژن','ملكة'], ['r','red','🔴','سوور','أحمر'],
  ['s','sun','☀️','خۆر','شمس'], ['t','taxi','🚕','تەکسی','تاكسي'], ['u','umbrella','☂️','چەتر','مظلة'],
  ['v','van','🚐','ڤان','شاحنة صغيرة'], ['w','window','🪟','پەنجەرە','نافذة'], ['x','box','📦','سندووق','صندوق'],
  ['y','yellow','🟡','زەرد','أصفر'], ['z','zebra','🦓','گۆڕەخەر','حمار وحشي']
];

/* ──── Quiz helpers */
const pick = a => a[rnd(a.length)];
const others = (a, x, n) => shuffle(a.filter(y => y !== x)).slice(0, n);
const an = w => /^[aeiou]/.test(w) ? 'an' : 'a';
const person = () => Math.random() < 0.5 ? { p: 'he', P: 'He', pic: '👦' } : { p: 'she', P: 'She', pic: '👧' };
const YES_IT = ['Yes, it is.', "No, it isn't."];
const NUMW = ['zero','one','two','three','four','five','six','seven','eight','nine','ten',
  'eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];

// "Is it a …?"  → Yes, it is. / No, it isn't. It's a …
function qIsIt(list) {
  const w = pick(list), yes = Math.random() < 0.5, shown = yes ? w : pick(list.filter(x => x !== w));
  return { pic: shown[1], q: `Is it ${an(w[0])} ${w[0]}?`, opts: YES_IT, ans: YES_IT[yes ? 0 : 1],
    after: yes ? `Yes, it is. It's ${an(w[0])} ${w[0]}.` : `No, it isn't. It isn't ${an(w[0])} ${w[0]}. It's ${an(shown[0])} ${shown[0]}.` };
}
// "What is it?" → It's a …
function qWhat(list) {
  const w = pick(list), opts = shuffle([w, ...others(list, w, 2)]).map(x => `It's ${an(x[0])} ${x[0]}.`);
  return { pic: w[1], q: 'What is it?', opts, ans: `It's ${an(w[0])} ${w[0]}.` };
}
// "How many …?" → number words
function qHowMany(min, max, things) {
  const n = min + rnd(max - min + 1), th = pick(things);
  const nums = new Set([n]); while (nums.size < 3) { const c = n + rnd(5) - 2; if (c >= min && c <= max) nums.add(c); }
  return { pic: `<div class="many">${Array(n).fill(`<span>${th[2]}</span>`).join('')}</div>`, q: `How many ${th[1]} are there?`,
    opts: shuffle([...nums]).map(x => NUMW[x]), ans: NUMW[n],
    after: n === 1 ? `There is one ${th[0]}.` : `There are ${NUMW[n]} ${th[1]}.` };
}

/* ──── Units 1–12 (topics, words, phonics and question patterns from the book's plan) */
const COLOURS = [['red','🔴','سوور','أحمر'],['blue','🔵','شین','أزرق'],['green','🟢','سەوز','أخضر'],['yellow','🟡','زەرد','أصفر'],
  ['pink','🩷','پەمەیی','وردي'],['orange','🟠','پرتەقاڵی','برتقالي'],['purple','🟣','مۆر','بنفسجي'],['brown','🟤','قاوەیی','بني']];
const TOYS = [['ball','⚽','تۆپ','كرة'],['doll','🪆','بووکەڵە','دمية'],['car','🚗','ئۆتۆمبێل','سيارة'],['kite','🪁','فڕفڕۆکە','طائرة ورقية'],
  ['teddy','🧸','ورچە بووکەڵە','دبدوب'],['train','🚂','شەمەندەفەر','قطار'],['robot','🤖','ڕۆبۆت','روبوت']];
const SCHOOL = [['rubber',SVG_RUBBER,'سڕەرەوە','ممحاة'],['ruler','📏','ڕاستەکەر','مسطرة'],['pen','🖊️','پێنووس','قلم'],
  ['pencil','✏️','قەڵەم','قلم رصاص'],['crayon','🖍️','مۆمی ڕەنگ','قلم تلوين'],['desk',SVG_DESK,'مێز','طاولة'],
  ['chair','🪑','کورسی','كرسي'],['bag','🎒','جانتا','حقيبة'],['book','📘','کتێب','كتاب'],['box','📦','سندووق','صندوق']];
const TRANSPORT = [['car','🚗','ئۆتۆمبێل','سيارة'],['bus','🚌','پاس','حافلة'],['bike','🚲','پاسکیل','درّاجة'],['boat','⛵','بەلەم','قارب'],
  ['plane','✈️','فڕۆکە','طائرة'],['train','🚂','شەمەندەفەر','قطار'],['van','🚐','ڤان','شاحنة صغيرة'],['taxi','🚕','تەکسی','تاكسي'],
  ['lorry','🚚','بارهەڵگر','شاحنة'],['helicopter','🚁','هەلیکۆپتەر','مروحية'],['umbrella','☂️','چەتر','مظلة']];
const ADJ = [['happy','😀','دڵخۆش','سعيد'],['sad','😢','خەمبار','حزين'],['hot','🥵','گەرم','حار'],['cold','🥶','سارد','بارد'],
  ['angry','😠','تووڕە','غاضب'],['big','🐘','گەورە','كبير'],['small','🐭','بچووک','صغير'],['fast','🐆','خێرا','سريع'],['slow','🐢','هێواش','بطيء']];
const FOOD5 = [['cake','cakes','🍰','کێک','كعكة'],['sweet','sweets','🍬','شیرینی','حلوى'],['lollipop','lollipops','🍭','ئابنبات','مصاصة'],
  ['apple','apples','🍎','سێو','تفاحة'],['banana','bananas','🍌','مۆز','موزة'],['egg','eggs','🥚','هێلکە','بيضة'],['biscuit','biscuits','🍪','بسکیت','بسكويت']];
const NATURE = [['frog','frogs','🐸','بۆق','ضفدع'],['bird','birds','🐦','باڵندە','عصفور'],['tree','trees','🌳','دار','شجرة'],['flower','flowers','🌸','گوڵ','زهرة'],
  ['bee','bees','🐝','هەنگ','نحلة'],['snail','snails','🐌','قاوقاوک','حلزون'],['butterfly','butterflies','🦋','پەپوولە','فراشة'],['fish','fish','🐟','ماسی','سمكة']];
const FAMILY = [['mum','👩','دایک','أمّ'],['dad','👨','باوک','أب'],['sister','👧','خوشک','أخت'],['brother','👦','برا','أخ'],
  ['baby','👶','کۆرپە','رضيع'],['grandma','👵','داپیر','جدّة'],['grandpa','👴','باپیر','جدّ']];
const GOT = [['plane','✈️'],['car','🚗'],['kite','🪁'],['ball','⚽'],['teddy','🧸'],['bike','🚲'],['doll','🪆'],['book','📘']];
const ANIMALS_CAN = [ // name, picture, can, can't
  ['fish','🐟',['swim'],['fly','walk','climb','run']], ['bird','🐦',['fly','sing','walk'],['swim','climb']],
  ['frog','🐸',['jump','swim'],['fly','climb','sing']], ['dog','🐶',['run','swim','jump'],['fly','climb']],
  ['monkey','🐒',['climb','jump','run'],['fly']], ['snail','🐌',['climb'],['run','fly','jump']],
  ['kangaroo','🦘',['jump','run'],['fly','climb']], ['duck','🦆',['swim','fly','walk'],['climb']]];
const WEATHER = [['sunny','☀️','خۆرەتاو','مشمس'],['rainy','🌧️','باراناوی','ممطر'],['cloudy','☁️','هەوری','غائم'],['windy','💨','بادار','عاصف'],
  ['snowy','❄️','بەفراوی','مثلج'],['hot','🥵','گەرم','حار'],['cold','🥶','سارد','بارد'],['rainbow','🌈','پەلکەزێڕینە','قوس قزح']];
const DOING = [['eating','🍔','خواردن','يأكل'],['drinking','🥤','خواردنەوە','يشرب'],['reading','📖','خوێندنەوە','يقرأ'],
  ['sleeping','😴','نووستن','ينام'],['running','🏃','ڕاکردن','يركض'],['swimming','🏊','مەلەکردن','يسبح'],
  ['singing','🎤','گۆرانی گوتن','يغني'],['dancing','💃','سەماکردن','يرقص'],['jumping','🦘','بازدان','يقفز']];
const nat = x => [x[0], x[2], x[3], x[4]];   // nature/food rows → word rows

const UNITS = [
  { n: 1, icon: '🧸', name: ['ڕەنگ و یاری', 'الألوان والألعاب', 'Colours and toys'], words: [...COLOURS.slice(0, 5), ...TOYS],
    sound: 'a', phonics: [['cat','🐱'],['hat','👒'],['bag','🎒'],['man','👨'],['van','🚐'],['map','🗺️']],
    quiz: () => Math.random() < 0.5 ? qIsIt(TOYS) : qIsIt(COLOURS.slice(0, 5)) },
  { n: 2, icon: '🎒', name: ['کەرەستەی قوتابخانە', 'أدوات المدرسة', 'School things'], words: SCHOOL,
    sound: 'e', phonics: [['pen','🖊️'],['hen','🐔'],['ten','🔟'],['bed','🛏️'],['red','🔴'],['leg','🦵'],['net','🥅']],
    quiz: () => Math.random() < 0.7 ? qIsIt(SCHOOL) : qWhat(SCHOOL) },
  { n: 3, icon: '🚌', name: ['گواستنەوە', 'المواصلات', 'Transport'], words: TRANSPORT,
    sound: 'i', phonics: [['pig','🐷'],['six','6️⃣'],['pin','📌'],['bin','🗑️'],['lip','👄'],['milk','🥛']],
    quiz: () => Math.random() < 0.5 ? qIsIt(TRANSPORT) : qWhat(TRANSPORT) },
  { n: 4, icon: '😀', name: ['وەسفکردن', 'الصفات', 'Describing words'], words: ADJ,
    sound: 'o', phonics: [['dog','🐶'],['box','📦'],['fox','🦊'],['log','🪵'],['pot','🪴'],['hot','🔥']],
    quiz: () => {
      const s = person(), list = ADJ.slice(0, 5), w = pick(list), yes = Math.random() < 0.5, shown = yes ? w : pick(list.filter(x => x !== w));
      const o = [`Yes, ${s.p} is.`, `No, ${s.p} isn't.`];
      return { pic: `<span class="who">${s.pic}</span>${shown[1]}`, q: `Is ${s.p} ${w[0]}?`, opts: o, ans: o[yes ? 0 : 1],
        after: yes ? `Yes, ${s.p} is. ${s.P} is ${w[0]}.` : `No, ${s.p} isn't. ${s.P} is ${shown[0]}.` };
    } },
  { n: 5, icon: '🍭', name: ['ژمارە ١–١٠ و خواردن', 'الأرقام ١–١٠ والطعام', 'Numbers 1–10 and food'],
    words: [...[1,2,3,4,5,6,7,8,9,10].map(i => [NUMW[i], ['','1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣','🔟'][i], ar(i), ar(i)]), ...FOOD5.map(nat)],
    sound: 'u', phonics: [['sun','☀️'],['bus','🚌'],['cup','☕'],['bug','🐛'],['nut','🌰'],['hut','🛖']],
    quiz: () => qHowMany(1, 10, FOOD5) },
  { n: 6, icon: '🌳', name: ['سروشت', 'الطبيعة', 'Nature'], words: NATURE.map(nat),
    sound: 'sh', phonics: [['fish','🐟'],['ship','🚢'],['shell','🐚'],['sheep','🐑'],['shoe','👟']],
    quiz: () => {
      const w = pick(NATURE), n = 2 + rnd(3);
      const opts = shuffle([w, ...others(NATURE, w, 2)]).map(x => `They're ${x[1]}.`);
      return { pic: `<div class="many">${Array(n).fill(`<span>${w[2]}</span>`).join('')}</div>`, q: 'What are they?', opts, ans: `They're ${w[1]}.` };
    } },
  { n: 7, icon: '🏠', name: ['ماڵ', 'البيت', 'My house'],
    words: [['house','🏠','ماڵ','بيت'],['kitchen','🍳','چێشتخانە','مطبخ'],['bathroom','🛁','حەمام','حمّام'],['bedroom','🛏️','ژووری نووستن','غرفة النوم'],
      ['garden','🏡','باخچە','حديقة'],['sofa','🛋️','قەنەفە','أريكة'],['lamp','💡','چرا','مصباح'],['door','🚪','دەرگا','باب'],['window','🪟','پەنجەرە','نافذة']],
    sound: 'ch', phonics: [['chair','🪑'],['cheese','🧀'],['chick','🐤'],['chips','🍟'],['cherry','🍒']],
    quiz: () => {
      const it = pick([['cat','🐱'],['ball','⚽'],['teddy','🧸'],['dog','🐶']]), place = pick(['in', 'on', 'under']);
      const opts = ['in', 'on', 'under'].map(p => `It's ${p} the box.`);
      return { pic: `<div class="prep ${place}"><span class="it">${it[1]}</span><span class="bx">📦</span></div>`,
        q: `Where is the ${it[0]}?`, opts, ans: `It's ${place} the box.`, after: `The ${it[0]} is ${place} the box.` };
    } },
  { n: 8, icon: '👨‍👩‍👧', name: ['خێزان', 'العائلة', 'My family'], words: FAMILY,
    sound: 'th', phonics: [['mother','👩'],['father','👨'],['brother','👦'],['feather','🪶'],['this','👇'],['that','👉']],
    quiz: () => {
      const w = pick(FAMILY), opts = shuffle([w, ...others(FAMILY, w, 2)]).map(x => `This is my ${x[0]}.`);
      return { pic: w[1], q: 'Who is this?', opts, ans: `This is my ${w[0]}.` };
    } },
  { n: 9, icon: '🍇', name: ['ژمارە ١١–٢٠', 'الأرقام ١١–٢٠', 'Numbers 11–20'],
    words: [...[11,12,13,14,15,16,17,18,19,20].map(i => [NUMW[i], numPic(i), ar(i), ar(i)]),
      ['grapes','🍇','ترێ','عنب'],['cheese','🧀','پەنیر','جبن'],['carrot','🥕','گێزەر','جزر'],['juice','🧃','شەربەت','عصير']],
    sound: 'th', phonics: [['three','3️⃣'],['thumb','👍'],['bath','🛁'],['teeth','🦷'],['thirty','<b class="numpic">30</b>']],
    quiz: () => {
      if (Math.random() < 0.5) return qHowMany(11, 20, [['star','stars','⭐'],['grape','grapes','🍇'],['flower','flowers','🌸']]);
      const s = person(), w = pick(GOT), yes = Math.random() < 0.5, shown = yes ? w : pick(GOT.filter(x => x !== w));
      const o = [`Yes, ${s.p} has.`, `No, ${s.p} hasn't.`];
      return { pic: `${s.pic}${shown[1]}`, q: `Has ${s.p} got ${an(w[0])} ${w[0]}?`, opts: o, ans: o[yes ? 0 : 1],
        after: yes ? `Yes, ${s.p} has. ${s.P}'s got ${an(w[0])} ${w[0]}.` : `No, ${s.p} hasn't. ${s.P}'s got ${an(shown[0])} ${shown[0]}.` };
    } },
  { n: 10, icon: '🚀', name: ['کردارەکان', 'الأفعال', 'Action words'],
    words: [['run','🏃','ڕاکردن','يركض'],['jump','🦘','بازدان','يقفز'],['swim','🏊','مەلەکردن','يسبح'],['fly','🕊️','فڕین','يطير'],
      ['climb','🧗','سەرکەوتن','يتسلق'],['sing','🎤','گۆرانی گوتن','يغني'],['dance','💃','سەماکردن','يرقص'],['walk','🚶','ڕۆیشتن','يمشي']],
    sound: 'ng', phonics: [['sing','🎤'],['ring','💍'],['king','🤴'],['wing','🪽'],['swing','🛝']],
    quiz: () => {
      const a = pick(ANIMALS_CAN), yes = Math.random() < 0.5, verb = pick(yes ? a[2] : a[3]);
      const o = ['Yes, it can.', "No, it can't."];
      return { pic: a[1], q: `Can ${an(a[0])} ${a[0]} ${verb}?`, opts: o, ans: o[yes ? 0 : 1],
        after: yes ? `Yes, it can. ${an(a[0]) === 'an' ? 'An' : 'A'} ${a[0]} can ${verb}.` : `No, it can't. ${an(a[0]) === 'an' ? 'An' : 'A'} ${a[0]} can't ${verb}.` };
    } },
  { n: 11, icon: '🌦️', name: ['کەش و هەوا', 'الطقس', 'Weather'], words: WEATHER,
    sound: 'll', phonics: [['ball','⚽'],['bell','🔔'],['doll','🪆'],['shell','🐚'],['hill','⛰️'],['wall','🧱']],
    quiz: () => {
      const list = WEATHER.slice(0, 5), w = pick(list), opts = shuffle([w, ...others(list, w, 2)]).map(x => `It's ${x[0]}.`);
      return { pic: w[1], q: "What's the weather like?", opts, ans: `It's ${w[0]}.` };
    } },
  { n: 12, icon: '🎉', name: ['ئێستا چی دەکات؟', 'ماذا يفعل الآن؟', 'What are you doing?'], words: DOING,
    sound: 'ck', phonics: [['duck','🦆'],['sock','🧦'],['clock','🕐'],['rock','🪨'],['chick','🐤'],['lock','🔒']],
    quiz: () => {
      const s = person(), w = pick(DOING), opts = shuffle([w, ...others(DOING, w, 2)]).map(x => `${s.P}'s ${x[0]}.`);
      return { pic: `<span class="who">${s.pic}</span>${w[1]}`, q: `What is ${s.p} doing?`, opts, ans: `${s.P}'s ${w[0]}.` };
    } }
];

/* ──── Styles for the English screens */
document.head.insertAdjacentHTML('beforeend', `<style>
  .words{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px;width:100%}
  .word{background:var(--card);border-radius:22px;padding:12px 6px;box-shadow:0 5px 0 var(--line);display:grid;justify-items:center;gap:2px}
  .word i{font-style:normal;font-size:52px;line-height:1.1;min-height:58px;display:grid;place-items:center}
  .word b{font-size:22px;color:var(--me);direction:ltr}
  .word small{font-size:15px;color:var(--muted);font-weight:700}
  .word.bounce{animation:bounce .4s}
  @keyframes bounce{40%{transform:scale(1.12)}}
  .numpic{display:inline-grid;place-items:center;min-width:1.4em;height:1.2em;padding:0 .15em;border-radius:.25em;background:var(--me);color:#fff;font-size:.8em;font-style:normal}
  .eng{font-size:42px;font-weight:900;color:var(--me);direction:ltr}
  .engq{font-size:28px;font-weight:900;direction:ltr;display:flex;align-items:center;gap:10px;justify-content:center;flex-wrap:wrap}
  .opt.txt{height:auto;min-height:64px;padding:12px 20px;font-size:22px;font-weight:800;direction:ltr;width:min(100%,340px)}
  .opts.col{flex-direction:column;align-items:center}
  .pic{font-size:96px;line-height:1.1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:110px}
  .pic .who{font-size:.7em}
  .many{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;font-size:40px;max-width:330px}
  .prep{position:relative;width:170px;height:200px;font-size:0}
  .prep span{position:absolute;left:50%;transform:translateX(-50%);line-height:1}
  .prep .bx{font-size:110px;z-index:2}
  .prep .it{font-size:64px;z-index:1}
  .prep.on .bx{top:80px} .prep.on .it{top:22px}
  .prep.under .bx{top:0} .prep.under .it{top:128px}
  .prep.in .bx{top:70px} .prep.in .it{top:52px;font-size:54px}
  .slots{display:flex;gap:8px;direction:ltr}
  .slots span{width:48px;height:58px;border-bottom:5px solid var(--me);font-size:38px;font-weight:900;display:grid;place-items:center;color:var(--me)}
  .tile small{font-size:13px;font-weight:700;color:var(--muted)}
  .tile .u{font-size:13px;font-weight:900;color:var(--me);text-transform:uppercase;letter-spacing:.5px}
  .snd{font-size:84px;font-weight:900;color:#e5484d;line-height:1;direction:ltr}
  .boxes{display:flex;gap:4px;direction:ltr}
  .boxes span{min-width:30px;height:36px;padding:0 4px;border-radius:9px;background:#fff;box-shadow:0 2px 0 var(--line), inset 0 0 0 2px var(--line);font-size:22px;font-weight:800;display:grid;place-items:center;color:var(--ink)}
  .boxes span.hl{color:#e5484d}
  .hlw{color:#e5484d}
  .trace{background:#fff;border-radius:24px;box-shadow:0 5px 0 var(--line);touch-action:none}
  .row{direction:ltr;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}
</style>`);

/* ──── Navigation helpers */
const word2 = w => L === 0 ? w[2] : L === 1 ? w[3] : '';
const sayEn = w => say(w, 2);
// Make the top-left back button go to a sub-screen once, instead of the menu
function backTo(fn) {
  const btn = document.querySelector('#game [data-go]');
  btn.onclick = () => { pop(); btn.onclick = () => { pop(); show('menu'); }; fn(); };
}
function screen(title) { const st = openGame('english'); $('gTitle').innerHTML = title; st.innerHTML = ''; return st; }
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
function speakBtn(text) { const b = el('button', 'speak', '🔊'); b.onclick = () => sayEn(text); return b; }
const unitStars = n => store.get(`u${n}_${kid.id}`, 0);
function unitStar(n) { store.set(`u${n}_${kid.id}`, unitStars(n) + 1); addStars(1); }

/* ──── English home: Welcome unit + Units 1–12 */
function startUnits() {
  const st = screen('📚 ' + t('units'));
  const grid = el('div', 'grid'); grid.style.width = '100%';
  const w = el('button', 'tile', `<i>🔤</i><span class="u">Welcome</span>${t('welcome')}<small>⭐ ${num(unitStars(0))}</small>`);
  w.style.background = 'var(--me-soft)'; w.onclick = () => { pop(); startAbc(true); };
  grid.appendChild(w);
  UNITS.forEach(u => {
    const b = el('button', 'tile', `<i>${u.icon}</i><span class="u">${t('unit')} ${num(u.n)}</span>${u.name[L]}${L === 2 ? '' : `<small style="direction:ltr">${u.name[2]}</small>`}<small>⭐ ${num(unitStars(u.n))}</small>`);
    b.style.background = 'var(--card)'; b.onclick = () => { pop(); unitMenu(u); };
    grid.appendChild(b);
  });
  st.appendChild(grid);
  backTo(startEnglish);
}

function unitMenu(u) {
  const st = screen(`${u.icon} ${t('unit')} ${num(u.n)}`);
  st.appendChild(el('div', 'prompt', u.name[L]));
  const grid = el('div', 'grid'); grid.style.width = '100%';
  [['learn', '👀', () => unitLearn(u)], ['listen', '👂', () => unitListen(u)], ['sounds', `<span class="hlw" style="font-weight:900">${u.sound}</span>`, () => unitSounds(u)],
   ['spell', '✍️', () => unitSpell(u)], ['questions', '💬', () => unitQuiz(u)]].forEach(([k, ic, fn]) => {
    const b = el('button', 'tile', `<i>${ic}</i>${t(k)}`); b.style.background = 'var(--card)'; b.onclick = () => { pop(); fn(); };
    grid.appendChild(b);
  });
  st.appendChild(grid);
  backTo(startUnits);
}

// 👀 Learn: tap a picture to see and hear the word
function unitLearn(u) {
  const st = screen(`${u.icon} ${t('learn')}`); st.style.justifyContent = 'flex-start';
  const grid = el('div', 'words');
  u.words.forEach(w => {
    const b = el('button', 'word', `<i>${w[1]}</i><b>${w[0]}</b>${word2(w) ? `<small>${word2(w)}</small>` : ''}`);
    b.onclick = () => { pop(); sayEn(w[0]); b.classList.remove('bounce'); void b.offsetWidth; b.classList.add('bounce'); };
    grid.appendChild(b);
  });
  st.appendChild(grid);
  backTo(() => unitMenu(u));
}

// 👂 Listen & find: hear (and read) the word, tap the right picture
function unitListen(u) {
  const st = screen(`${u.icon} ${t('listen')}`);
  const opts = shuffle(u.words).slice(0, 4), target = pick(opts);
  st.appendChild(el('div', 'prompt', t('find')));
  st.appendChild(el('div', 'eng', target[0]));
  st.appendChild(speakBtn(target[0]));
  st.appendChild(answerButtons(opts, target, w => `<span style="font-size:52px">${w[1]}</span>`, () => { store.set(`u${u.n}_${kid.id}`, unitStars(u.n) + 1); unitListen(u); }));
  sayEn(target[0]);
  backTo(() => unitMenu(u));
}

// 🔤 Sounds (phonics): the unit's sound, words in letter boxes with the sound in red
function unitSounds(u) {
  const st = screen(`${u.icon} ${t('sounds')}`); st.style.justifyContent = 'flex-start';
  st.appendChild(el('div', 'snd', u.sound));
  const grid = el('div', 'words');
  u.phonics.forEach(([w, p]) => {
    const i = w.indexOf(u.sound), parts = [];
    for (let k = 0; k < w.length; k++) {
      if (k === i) { parts.push(`<span class="hl">${u.sound}</span>`); k += u.sound.length - 1; }
      else parts.push(`<span>${w[k]}</span>`);
    }
    const b = el('button', 'word', `<i>${p}</i><div class="boxes">${parts.join('')}</div><b>${w}</b>`);
    b.onclick = () => { pop(); sayEn(w); b.classList.remove('bounce'); void b.offsetWidth; b.classList.add('bounce'); };
    grid.appendChild(b);
  });
  st.appendChild(grid);
  backTo(() => unitMenu(u));
}

// ✍️ Spell: tap the letters in the right order
function unitSpell(u) {
  const st = screen(`${u.icon} ${t('spell')}`);
  const pool = [...u.words, ...u.phonics].filter(w => /^[a-z]{2,7}$/.test(w[0]));
  const w = pick(pool), word = w[0];
  let pos = 0;
  st.appendChild(el('div', 'pic', w[1]));
  if (word2(w)) st.appendChild(el('div', 'prompt', `<span style="font-size:18px;color:var(--muted)">${word2(w)}</span>`));
  const slots = el('div', 'slots'); [...word].forEach(() => slots.appendChild(el('span')));
  st.appendChild(slots);
  st.appendChild(speakBtn(word));
  const tiles = el('div', 'opts'); tiles.style.direction = 'ltr';
  shuffle([...word]).forEach(ch => {
    const b = el('button', 'opt', ch); b.style.minWidth = b.style.height = '60px'; b.style.fontSize = '30px';
    b.onclick = () => {
      if (b.disabled) return;
      if (ch === word[pos]) {
        slots.children[pos].textContent = ch; pos++; b.disabled = true; b.style.visibility = 'hidden'; pop();
        if (pos === word.length) { unitStar(u.n); celebrate(w[1], t('great')); setTimeout(() => sayEn(word), 900); setTimeout(() => unitSpell(u), 1700); }
      } else { b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); }
    };
    tiles.appendChild(b);
  });
  st.appendChild(tiles);
  backTo(() => unitMenu(u));
}

// 💬 Questions: the unit's sentence pattern (Is it a …? / Where is …? / Can it …? …)
function unitQuiz(u) {
  const st = screen(`${u.icon} ${t('questions')}`);
  const r = u.quiz();
  st.appendChild(el('div', 'pic', r.pic));
  const q = el('div', 'engq', r.q); q.appendChild(speakBtn(r.q)); st.appendChild(q);
  const box = el('div', 'opts col');
  let done = false;
  r.opts.forEach(o => {
    const b = el('button', 'opt txt', o);
    b.onclick = () => {
      if (done) return;
      if (o === r.ans) {
        done = true; b.classList.add('ok'); unitStar(u.n); celebrate('⭐', t('great'));
        setTimeout(() => sayEn(r.after || r.ans), 700);
        if (r.after) setTimeout(() => q.insertAdjacentHTML('afterend', `<div class="prompt" style="direction:ltr;color:var(--me)">${r.after}</div>`), 300);
        setTimeout(() => unitQuiz(u), r.after ? 3000 : 1800);
      } else { b.classList.add('bad'); wrong(); setTimeout(() => b.classList.remove('bad'), 450); }
    };
    box.appendChild(b);
  });
  st.appendChild(box);
  sayEn(r.q);
  backTo(() => unitMenu(u));
}

/* ──── Welcome unit: alphabet (also opened from the ABC tile on the menu) */
function startAbc(fromEnglish) {
  const st = screen(`🔤 ${t('welcome')}`);
  st.appendChild(el('div', 'big', '<span style="direction:ltr;font-weight:900;color:var(--me)">a b c</span>'));
  const grid = el('div', 'grid'); grid.style.width = '100%';
  [['learn', '👀', abcLearn], ['which', '🔍', abcWhich], ['match', '<b style="font-style:normal;color:var(--me)">Aa</b>', abcMatch], ['trace', '✏️', () => { traceBack = null; abcTrace(); }]].forEach(([k, ic, fn]) => {
    const b = el('button', 'tile', `<i>${ic}</i>${t(k)}`); b.style.background = 'var(--card)'; b.onclick = () => { pop(); fn(); };
    grid.appendChild(b);
  });
  st.appendChild(grid);
  if (fromEnglish === true) backTo(startUnits);
}
const hlFirst = (word, l) => { const i = word.indexOf(l); return word.slice(0, i) + `<span class="hlw">${l}</span>` + word.slice(i + 1); };

function abcLearn(sel) {
  const st = screen(`🔤 ${t('learn')}`); st.style.justifyContent = 'flex-start';
  if (sel) {
    const [l, w, p] = sel;
    const card = el('button', 'letter', `<div class="L">${l.toUpperCase()}${l}</div><div class="E">${p}</div><div class="W">${hlFirst(w, l)}</div>${word2([0, 0, sel[3], sel[4]]) ? `<small style="color:var(--muted);font-weight:700">${L === 0 ? sel[3] : sel[4]}</small>` : ''}`);
    card.onclick = () => sayEn(`${l}. ${w}`);
    st.appendChild(card);
    sayEn(`${l}. ${w}`);
  } else st.appendChild(el('div', 'prompt', t('tapLetter')));
  const grid = el('div', 'abc'); grid.style.direction = 'ltr';
  ALPHA.forEach(item => {
    const b = el('button', '', item[0]);
    b.onclick = () => {
      pop(); abcLearn(item);
      const seen = new Set(store.get('abc_' + kid.id, []));
      if (!seen.has(item[0])) { seen.add(item[0]); store.set('abc_' + kid.id, [...seen]); if (seen.size % 5 === 0) unitStar(0); }
    };
    grid.appendChild(b);
  });
  st.appendChild(grid);
  backTo(() => startAbc());
}

// 🔍 Which letter does the word start with?
function abcWhich() {
  const st = screen(`🔤 ${t('which')}`);
  const list = ALPHA.filter(a => a[0] !== 'x'), item = pick(list);
  st.appendChild(el('div', 'pic', item[2]));
  const q = el('div', 'engq', `<span>${item[1]}</span>`); q.appendChild(speakBtn(item[1])); st.appendChild(q);
  const opts = shuffle([item, ...others(list, item, 2)]);
  st.appendChild(answerButtons(opts, item, a => `<span style="direction:ltr">${a[0]}</span>`, () => { store.set(`u0_${kid.id}`, unitStars(0) + 1); abcWhich(); }));
  sayEn(item[1]);
  backTo(() => startAbc());
}

// Aa: match capital and small letters
function abcMatch() {
  const st = screen(`🔤 ${t('match')}`);
  const item = pick(ALPHA), up = Math.random() < 0.5;
  st.appendChild(el('div', 'snd', `<span style="color:var(--me)">${up ? item[0].toUpperCase() : item[0]}</span>`));
  const opts = shuffle([item, ...others(ALPHA, item, 2)]);
  st.appendChild(answerButtons(opts, item, a => `<span style="direction:ltr">${up ? a[0] : a[0].toUpperCase()}</span>`, () => { store.set(`u0_${kid.id}`, unitStars(0) + 1); abcMatch(); }));
  sayEn(item[0]);
  backTo(() => startAbc());
}

let traceBack = null; // where Back goes from tracing (alphabet menu by default)
// ✏️ Trace a letter with the finger (like the book's "Write" exercises)
function abcTrace(i) {
  if (i === undefined) i = store.get('trace_' + kid.id, 0) % 26;
  const upper = store.get('traceUpper_' + kid.id, false);
  const [l, w, p] = ALPHA[i], ch = upper ? l.toUpperCase() : l;
  const st = screen(`🔤 ${t('trace')}`);
  st.appendChild(el('div', 'engq', `<span style="font-size:40px">${p}</span> <span>${hlFirst(w, l)}</span>`));
  const S = Math.min(st.clientWidth || 340, 340), dpr = window.devicePixelRatio || 1;
  const c = el('canvas', 'trace'); c.width = c.height = Math.round(S * dpr); c.style.width = c.style.height = S + 'px';
  st.appendChild(c);
  st.appendChild(el('div', 'prompt', `<span style="font-size:15px;color:var(--muted)">${t('traceHint')}</span>`));
  const tools = el('div', 'row');
  const mk = (txt, fn) => { const b = el('button', 'round', txt); b.onclick = fn; tools.appendChild(b); return b; };
  mk('⬅️', () => { pop(); abcTrace((i + 25) % 26); });
  mk('🔄', () => { pop(); abcTrace(i); });
  mk('🔊', () => sayEn(`${l}. ${w}`));
  mk(upper ? 'a' : 'A', () => { store.set('traceUpper_' + kid.id, !upper); pop(); abcTrace(i); });
  mk('➡️', () => { pop(); abcTrace((i + 1) % 26); });
  st.appendChild(tools);

  const x = c.getContext('2d'), font = `bold ${Math.round(S * 0.78 * dpr)}px "Comic Sans MS","Chalkboard SE","Comic Neue","Nunito",sans-serif`;
  const place = ctx => {
    ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const m = ctx.measureText(ch), h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    return c.height / 2 + h / 2 - m.actualBoundingBoxDescent;
  };
  // guide lines like a handwriting book
  x.strokeStyle = '#eadff0'; x.lineWidth = 2 * dpr;
  [0.2, 0.5, 0.8].forEach(f => { x.beginPath(); x.moveTo(10 * dpr, c.height * f); x.lineTo(c.width - 10 * dpr, c.height * f); x.stroke(); });
  const y = place(x);
  x.fillStyle = '#f1e8f6'; x.fillText(ch, c.width / 2, y);
  x.setLineDash([5 * dpr, 6 * dpr]); x.strokeStyle = '#b9a3c9'; x.lineWidth = 2 * dpr; x.strokeText(ch, c.width / 2, y); x.setLineDash([]);
  // hidden mask of the letter, and a hidden layer of the child's ink
  const mask = document.createElement('canvas'); mask.width = mask.height = c.width;
  const mx = mask.getContext('2d'); place(mx); mx.fillStyle = '#000'; mx.fillText(ch, c.width / 2, y);
  const md = mx.getImageData(0, 0, c.width, c.height).data, step = Math.max(2, Math.round(5 * dpr)), pts = [];
  for (let yy = 0; yy < c.height; yy += step) for (let xx = 0; xx < c.width; xx += step) if (md[(yy * c.width + xx) * 4 + 3] > 128) pts.push(yy * c.width + xx);
  const ink = document.createElement('canvas'); ink.width = ink.height = c.width; const ix = ink.getContext('2d');
  const colour = getComputedStyle(document.body).getPropertyValue('--me').trim() || '#ff7aa8';
  [x, ix].forEach(g => { g.lineCap = g.lineJoin = 'round'; g.lineWidth = S * 0.085 * dpr; g.strokeStyle = colour; });
  let down = false, last = null, done = false;
  const at = e => { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; };
  c.onpointerdown = e => { down = true; last = at(e); c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => {
    if (!down || done) return;
    const q = at(e);
    [x, ix].forEach(g => { g.beginPath(); g.moveTo(last.x, last.y); g.lineTo(q.x, q.y); g.stroke(); });
    last = q;
  };
  c.onpointerup = c.onpointercancel = () => {
    if (!down || done) return; down = false;
    const id = ix.getImageData(0, 0, c.width, c.height).data;
    const covered = pts.filter(k => id[k * 4 + 3] > 0).length / pts.length;
    // how much of the ink is off the letter (so scribbling everywhere doesn't count)
    let inkN = 0, offN = 0;
    for (let yy = 0; yy < c.height; yy += step) for (let xx = 0; xx < c.width; xx += step) {
      const k = (yy * c.width + xx) * 4 + 3;
      if (id[k] > 0) { inkN++; if (md[k] <= 128) offN++; }
    }
    if (covered >= 0.72 && offN / inkN < 0.62) {
      done = true; unitStar(0); celebrate(p, t('great')); setTimeout(() => sayEn(`${l}. ${w}`), 900);
      store.set('trace_' + kid.id, i + 1);
      setTimeout(() => abcTrace((i + 1) % 26), 1900);
    }
  };
  sayEn(l);
  backTo(traceBack || (() => startAbc()));
}
