// ========== 1. بيانات الأحكام (مبنية على جدول الأحكام المقترح) ==========
const GROUPS = {
  m6:'🔴 مد 6 حركات لزوماً', mj:'🟠 مد 2 أو 4 أو 6 جوازاً', mw:'🟤 مد واجب 4 أو 5 حركات', m2:'🟡 مد حركتان',
  gh:'🟢 إخفاء ومواقع الغنة', id:'⚫ إدغام وإظهار وما لا يُلفظ', tf:'🔵 تفخيم', tq:'🟣 ترقيق', ql:'🩵 قلقلة', hm:'🌸 همس'
};
// key | group | باب | المحرّك | الشرط | كيفية النطق
const RULE_TABLE = `
madd_lazim_kalimi_muthaqqal|m6|المد|حرف مد (ا و ي) + حرف مشدد|الحرف المشدد في نفس الكلمة|مد الصوت في جوف الفم ثم الانتقال لمخرج الحرف المشدد بقوة
madd_lazim_kalimi_mukhaffaf|m6|المد|حرف مد (ا و ي) + حرف ساكن|الحرف الساكن في نفس الكلمة|مد الصوت في جوف الفم ثم النطق بالساكن
madd_lazim_harfi_muthaqqal|m6|المد|حرف مقطّع في فواتح السور|حرف ممدود يليه حرف مدغم|مد الصوت في الحرف المقطع ثم إدغام الحرف التالي
madd_lazim_harfi_mukhaffaf|m6|المد|حرف مقطّع في فواتح السور|حرف ممدود يليه حرف غير مدغم|مد الصوت في الحرف المقطع دون إدغام
madd_lazim|m6|المد|حرف مد + سكون لازم|سكون أصلي بعد حرف المد|مد 6 حركات
madd_munfasil|mj|المد|حرف مد + همزة|حرف المد في آخر كلمة والهمزة في أول التالية|مد الصوت قبل الهمزة (2 أو 4 أو 5 حسب الرواية)
madd_silah_kubra|mj|المد|هاء الضمير المتحركة + همزة|الهاء بين متحركين والذي بعدها همزة|تُوصل الهاء بمد قبل الهمزة
madd_leen|mj|المد|واو أو ياء ساكنة وما قبلها مفتوح|يليها حرف متحرك في آخر الكلمة يُسكَّن للوقف|يمتد صوت الواو/الياء بلين عند الوقف
madd_ared|mj|المد|حرف مد أصلي|يليه حرف متحرك في آخر الكلمة يُسكَّن للوقف|المد 2 أو 4 أو 6 عند الوقف
madd_muttasil|mw|المد|حرف مد + همزة|الهمزة في نفس الكلمة|مد قوي قبل قطع الهمزة (4 أو 5)
madd_tabiee|m2|المد|حرف مد (ألف بعد فتحة، ياء بعد كسرة، واو بعد ضمة)|لا يليه همز ولا سكون|مد الصوت حركتين في جوف الفم
madd_silah_sughra|m2|المد|هاء الضمير المتحركة|الهاء بين متحركين والذي بعدها ليس همزة|تُوصل بياء (مكسورة) أو واو (مضمومة) حركتين
madd_badal|m2|المد|همزة قبل حرف مد|تتقدم الهمزة على حرف المد|مد حركتين
madd_iwad|m2|المد|تنوين منصوب|عند الوقف على التنوين المنصوب|يُبدل التنوين ألفاً ممدودة حركتين
ikhfa|gh|النون الساكنة والتنوين|نون ساكنة أو تنوين|يليها أحد الحروف الـ15: ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك|لا تُنطق النون ويبقى صوت الغنة من الخيشوم مع تهيئة الفم لمخرج الحرف التالي
iqlab|gh|النون الساكنة والتنوين|نون ساكنة أو تنوين|يليها حرف الباء|تتحول النون إلى ميم مخفاة بغنة ثم تُنطق الباء
idgham_ghunnah|gh|النون الساكنة والتنوين|نون ساكنة أو تنوين|يليها أحد حروف (ي م و ن) بين كلمتين|يسقط صوت النون وتبقى الغنة ثم ينتقل للحرف التالي
ikhfa_shafawi|gh|الميم الساكنة|ميم ساكنة|يليها حرف الباء|تنطبق الشفتان انطباقاً خفيفاً مع غنة ثم تُنطق الباء
idgham_shafawi|gh|الميم الساكنة|ميم ساكنة|يليها ميم|تُدغم في الميم الثانية مع غنة
ghunnah|gh|الغنة|نون أو ميم عليها شدة|دائماً|صوت الغنة من الخيشوم حركتين
idgham_no_ghunnah|id|النون الساكنة والتنوين|نون ساكنة أو تنوين|يليها لام أو راء بين كلمتين|لا تُنطق النون ولا غنة، وينتقل مباشرة للحرف التالي
idhar_halqi|id|النون الساكنة والتنوين|نون ساكنة أو تنوين|يليها أحد حروف الحلق: ء ه ع ح غ خ|تخرج النون واضحة من مخرجها بلا غنة
idhar_shafawi|id|الميم الساكنة|ميم ساكنة أصلية|يليها أي حرف عدا الميم والباء|إطباق الشفتين بوضوح ثم فتحهما، مع الحذر من إخفائها عند الواو والفاء
idgham_other|id|أحكام أخرى|حرفان متماثلان أو متجانسان أو متقاربان|الأول ساكن والثاني متحرك|دمج الحرف الأول في الثاني ليصيرا حرفاً واحداً مشدداً
silent|id|أحكام أخرى|حروف زائدة في الرسم العثماني أو لام شمسية مدغمة|تُكتب ولا تُلفظ|تُتجاوز تماماً أثناء القراءة
tafkheem_general|tf|التفخيم والترقيق|حروف الاستعلاء السبعة: خ ص ض غ ط ق ظ|دائماً|يرتفع أقصى اللسان نحو الحنك فيخرج الصوت ممتلئاً
tafkheem_lam|tf|التفخيم والترقيق|لام لفظ الجلالة "الله"|بعد فتحة أو ضمة|صوت ممتلئ مفخم
tafkheem_ra|tf|التفخيم والترقيق|راء مفتوحة أو مضمومة، أو ساكنة|المفتوحة والمضمومة دائماً؛ والساكنة إذا سبقها فتح أو ضم|صوت مفخم ممتلئ مع تكرار خفيف
tarqeeq_lam|tq|التفخيم والترقيق|لام لفظ الجلالة "الله"|بعد كسرة|صوت رفيع خفيف يتجه للأمام
tarqeeq_ra|tq|التفخيم والترقيق|راء مكسورة أو ساكنة|المكسورة دائماً؛ والساكنة إذا سبقها كسر|صوت رفيع خفيف
tarqeeq_general|tq|التفخيم والترقيق|الحروف غير المستعلية|غير الراء واللام|تنحيف الحرف عند النطق به
qalqalah_sughra|ql|القلقلة|حرف من (ق ط ب ج د)|ساكن في وسط الكلمة|نبضة صوتية خفيفة تمنع موت الحرف
qalqalah_wusta|ql|القلقلة|حرف من (ق ط ب ج د)|ساكن في آخر الكلمة عند الوقف|نبضة صوتية واضحة عند الوقف
qalqalah_kubra|ql|القلقلة|حرف من (ق ط ب ج د)|مشدد في آخر الكلمة عند الوقف|نبضة قوية تمنع موت الحرف المشدد
qalqalah|ql|القلقلة|حرف من (ق ط ب ج د)|ساكن|نبضة صوتية تمنع موت الحرف
hamas|hm|الصفات|أحد حروف: فحثه شخص سكت|حرف ساكن أو متحرك|يجري معه نَفَس الهواء لضعف الاعتماد على المخرج`;
const TITLES = { madd_lazim_kalimi_muthaqqal:'المد اللازم الكلمي المثقل', madd_lazim_kalimi_mukhaffaf:'المد اللازم الكلمي المخفف', madd_lazim_harfi_muthaqqal:'المد اللازم الحرفي المثقل', madd_lazim_harfi_mukhaffaf:'المد اللازم الحرفي المخفف', madd_lazim:'المد اللازم', madd_munfasil:'المد المنفصل', madd_silah_kubra:'مد الصلة الكبرى', madd_leen:'مد اللين', madd_ared:'المد العارض للسكون', madd_muttasil:'المد المتصل', madd_tabiee:'المد الطبيعي', madd_silah_sughra:'مد الصلة الصغرى', madd_badal:'مد البدل', madd_iwad:'مد العوض', ikhfa:'الإخفاء الحقيقي', iqlab:'الإقلاب', idgham_ghunnah:'الإدغام بغنة', ikhfa_shafawi:'الإخفاء الشفوي', idgham_shafawi:'الإدغام الشفوي', ghunnah:'غنة النون والميم المشددة', idgham_no_ghunnah:'الإدغام بغير غنة', idhar_halqi:'الإظهار الحلقي', idhar_shafawi:'الإظهار الشفوي', idgham_other:'إدغام المثلين/المتجانسين/المتقاربين', silent:'تكتب ولا تُلفظ', tafkheem_general:'تفخيم الحروف المستعلية', tafkheem_lam:'تفخيم اللام', tafkheem_ra:'تفخيم الراء', tarqeeq_lam:'ترقيق اللام', tarqeeq_ra:'ترقيق الراء', tarqeeq_general:'ترقيق الحروف', qalqalah_sughra:'القلقلة الصغرى', qalqalah_wusta:'القلقلة الوسطى', qalqalah_kubra:'القلقلة الكبرى', qalqalah:'القلقلة', hamas:'الهمس' };
const RULES = {};
RULE_TABLE.trim().split('\n').forEach(l => { const [k,g,bab,eng,cond,pron] = l.split('|'); RULES[k] = { k, g, bab, eng, cond, pron, title: TITLES[k] }; });
// توحيد مسميات القاعدة القديمة (مفتوحة المصدر) مع القاموس الموحد. null = تجاهل
const ALIAS = { idghaam_ghunnah:'idgham_ghunnah', idgham_bighunnah:'idgham_ghunnah', idghaam_no_ghunnah:'idgham_no_ghunnah', idgham_bila_ghunnah:'idgham_no_ghunnah', idghaam_shafawi:'idgham_shafawi', ikhfaa:'ikhfa', ikhfaa_shafawi:'ikhfa_shafawi', lam_shamsiya:'silent', lam_qamariya:null, tafkheem:'tafkheem_general', tarqeeq:'tarqeeq_general', idghaam_mutajanisayn:'idgham_other', idghaam_mutaqaribayn:'idgham_other', idgham_mutamathil:'idgham_other' };
const NAMES = 'الفاتحة،البقرة،آل عمران،النساء،المائدة،الأنعام،الأعراف،الأنفال،التوبة،يونس،هود،يوسف،الرعد،إبراهيم،الحجر،النحل،الإسراء،الكهف،مريم،طه،الأنبياء،الحج،المؤمنون،النور،الفرقان،الشعراء،النمل،القصص،العنكبوت،الروم،لقمان،السجدة،الأحزاب،سبأ،فاطر،يس،الصافات،ص،الزمر،غافر،فصلت،الشورى،الزخرف،الدخان،الجاثية،الأحقاف،محمد،الفتح،الحجرات،ق،الذاريات،الطور،النجم،القمر،الرحمن،الواقعة،الحديد،المجادلة،الحشر،الممتحنة،الصف،الجمعة،المنافقون،التغابن،الطلاق،التحريم،الملك،القلم،الحاقة،المعارج،نوح،الجن،المزمل،المدثر،القيامة،الإنسان،المرسلات،النبأ،النازعات،عبس،التكوير،الانفطار،المطففين،الانشقاق،البروج،الطارق،الأعلى،الغاشية،الفجر،البلد،الشمس،الليل،الضحى،الشرح،التين،العلق،القدر،البينة،الزلزلة،العاديات،القارعة،التكاثر،العصر،الهمزة،الفيل،قريش،الماعون،الكوثر،الكافرون،النصر،المسد،الإخلاص،الفلق،الناس'.split('،');

// ألوان الحروف تُولَّد من مجموعات الأحكام (تدعم الوضع الليلي عبر متغيرات CSS)
document.head.appendChild(Object.assign(document.createElement('style'), {
  textContent: Object.values(RULES).map(r => `.t-${r.k}{color:var(--g-${r.g})}`).join('')
}));
const col = k => `var(--g-${RULES[k].g})`;

// ========== 2. حالة التطبيق ==========
const $ = id => document.getElementById(id);
let uiMode = 'tajweed', surah = 1, mode = 'deg', sel = new Set(), tajweed = {}, quranLines = null, WR = {}, counts = {};

function normalize(list) {
  const m = {};
  list.forEach(r => {
    const t = r.type in ALIAS ? ALIAS[r.type] : r.type;
    if (!t || !RULES[t]) return;
    (m[t] ||= new Set()); r.chars.forEach(c => m[t].add(c));
  });
  return Object.entries(m).map(([type, s]) => ({ type, chars: [...s] }));
}
const MARK = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/;
function letterAt(word, i) {   // الحرف مع تشكيله
  const c = Array.from(word); while (i > 0 && MARK.test(c[i])) i--;
  let s = c[i], j = i + 1; while (j < c.length && MARK.test(c[j])) s += c[j++];
  return s;
}
function wordHTML(text, rules) {
  const ch = Array.from(text), per = ch.map(() => []);
  rules.forEach(r => r.chars.forEach(i => i < ch.length && per[i].push(r.type)));
  let out = '', i = 0;
  while (i < ch.length) {
    const key = per[i].join(' '); let j = i, s = '';
    while (j < ch.length && per[j].join(' ') === key) s += ch[j++];
    out += key ? `<span class="tc t-${per[i][0]}" data-k="${key}">${s}</span>` : s; i = j;
  }
  return out;
}

// ========== 3. تحميل السورة (بيانات كاملة، رسم صفحة بصفحة) ==========
let ayahs = [], pages = [], shown = 0, loadTok = 0;
const PAGE_WORDS = 110;   // صفحة افتراضية ≈ 110 كلمة (تنتهي عند نهاية آية)
async function loadSurah(id) {
  const tok = ++loadTok; stopAudio();
  surah = id; $('surahSel').value = id; location.hash = id;
  $('surahTitle').textContent = 'سُورَةُ ' + NAMES[id - 1];
  $('basmala').hidden = id === 1 || id === 9; $('moreBtn').hidden = true;
  $('quran').innerHTML = '<p class="muted" style="text-align:center">جاري التحميل…</p>';
  try { tajweed = await (await fetch(`./data/tajweed_db/surah_${id}.json`)).json(); } catch { tajweed = {}; }
  if (!quranLines) quranLines = (await (await fetch('./data/quran-uthmani-min.txt')).text()).split('\n');
  if (tok !== loadTok) return;
  WR = {}; counts = {}; ayahs = []; pages = [];
  quranLines.filter(l => l.startsWith(id + '|')).forEach(l => {
    const [, ay, txt] = l.split('|'); let words = txt.trim().split(' ').filter(Boolean);
    // البسملة (4 كلمات) تُعرض تحت اسم السورة فقط، ولا تُحتسب في ترقيم الكلمات ولا الأحكام (عدا الفاتحة)
    if (ay == 1 && id !== 1 && id !== 9) words = words.slice(4);
    ayahs.push({ ay: +ay, keys: words.map((w, n) => {
      const key = `${id}:${ay}:${n + 1}`, rules = normalize(tajweed[key] || []);
      WR[key] = { w, rules }; rules.forEach(r => counts[r.type] = (counts[r.type] || 0) + 1); return key; }) });
  });
  let cur = [], c = 0;
  ayahs.forEach(a => { cur.push(a); c += a.keys.length; if (c >= PAGE_WORDS) { pages.push(cur); cur = []; c = 0; } });
  if (cur.length) pages.push(cur);
  await loadTadabbur(id, tok); if (tok !== loadTok) return;
  $('quran').innerHTML = ''; shown = 0;
  hideTip(); showDetail(null); showStage(null); renderFilters(); renderMore(); initAudio(tok);
}
function renderMore() {
  if (shown >= pages.length) return;
  const box = document.createDocumentFragment();
  if (pages.length > 1) { const d = document.createElement('div'); d.className = 'pg'; d.textContent = `صفحة ${shown + 1} من ${pages.length}`; box.appendChild(d); }
  pages[shown++].forEach(a => {
    const mi = TD ? ayMap[a.ay] : undefined;
    if (mi !== undefined && unitAt(mi).from === a.ay) box.appendChild(unitBar(mi));
    a.keys.forEach(key => {
      const s = document.createElement('span'); s.className = 'w'; s.dataset.key = key; s.innerHTML = wordHTML(WR[key].w, WR[key].rules);
      box.appendChild(s); box.appendChild(document.createTextNode(' '));
    });
    const n = document.createElement('span'); n.className = 'ayah'; n.textContent = '﴿' + a.ay.toLocaleString('ar-EG') + '﴾'; if (mi !== undefined) n.style.color = pcol(flat[mi].p); box.appendChild(n);
  });
  $('quran').appendChild(box); applyFilter(); if (hl) applyHL();
  const m = $('moreBtn'); m.hidden = shown >= pages.length; m.textContent = `عرض الصفحة التالية (${shown + 1} / ${pages.length})`;
}
function ensureKey(key) { while (shown < pages.length && !q.querySelector(`.w[data-key="${key}"]`)) renderMore(); }
$('moreBtn').onclick = renderMore;

// ========== 4. النافذة السريعة عند المرور + تفاصيل الكلمة ==========
function rowsHTML(wr, withBtn) {
  if (!wr.rules.length) return '<div class="none muted">لا توجد أحكام مسجلة لهذه الكلمة</div>';
  return wr.rules.flatMap(r => r.chars.map(i => ({ r, i }))).sort((a, b) => a.i - b.i).map(({ r, i }) =>
    `<div class="row" style="--c:${col(r.type)}"><span class="lt">${letterAt(wr.w, i)}</span><span class="ar">←</span><b>${RULES[r.type].title}</b>${withBtn ? `<button data-rule="${r.type}">اشرح</button>` : ''}</div>${withBtn ? `<div class="why muted"><b>السبب:</b> ${RULES[r.type].eng}<br><b>الشرط:</b> ${RULES[r.type].cond}</div>` : ''}`).join('');
}
const tip = $('tip');
function showTip(el) {
  const wr = WR[el.dataset.key]; if (!wr) return;
  tip.innerHTML = `<div class="word">${wordHTML(wr.w, wr.rules)}</div>${rowsHTML(wr, false)}`; tip.hidden = false;
  const b = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
  let x = b.left + b.width / 2 - t.width / 2, y = b.top - t.height - 8;
  if (y < 56) y = b.bottom + 8;
  tip.style.left = Math.max(6, Math.min(x, innerWidth - t.width - 6)) + 'px'; tip.style.top = y + 'px';
}
function hideTip() { tip.hidden = true; }
function showDetail(key) {
  document.querySelectorAll('.w.sel').forEach(e => e.classList.remove('sel'));
  const d = $('detail');
  if (!key) { d.innerHTML = '<p class="muted">مرّر على أي كلمة (أو المسها) لترى أحكامها، واضغط عليها لتثبيت التفاصيل هنا.</p>'; return; }
  document.querySelector(`.w[data-key="${key}"]`)?.classList.add('sel');
  d.innerHTML = `<div class="word">${wordHTML(WR[key].w, WR[key].rules)}</div>${rowsHTML(WR[key], true)}${tdAyahHTML(+key.split(':')[1])}`;
}
const q = $('quran'), canHover = matchMedia('(hover:hover)').matches;
q.addEventListener('mouseover', e => { if (!canHover || uiMode !== 'tajweed') return; const w = e.target.closest('.w'); w ? showTip(w) : hideTip(); });
q.addEventListener('mouseleave', hideTip);
q.addEventListener('click', e => { const w = e.target.closest('.w'); if (!w) return; if (uiMode === 'tajweed') showTip(w); showDetail(w.dataset.key); showStage(w.dataset.key); seekToKey(w.dataset.key); whereAyah(+w.dataset.key.split(':')[1]); });
document.addEventListener('click', e => { if (!e.target.closest('.w')) hideTip(); });
$('detail').addEventListener('click', e => { const b = e.target.closest('[data-rule]'); if (b) { setSel([b.dataset.rule]); openPanel(true); } });

// ========== 5. الفلاتر: طريقتان (بحسب الدرجة / بحسب الباب) ==========
function renderFilters() {
  const bucket = {}; Object.values(RULES).forEach(r => (bucket[mode === 'deg' ? GROUPS[r.g] : r.bab] ||= []).push(r));
  $('filters').innerHTML = Object.entries(bucket).map(([name, list]) => `
    <details open><summary>${name}<span class="all" data-all="${list.map(r => r.k).join(',')}">الكل</span></summary>
    <div class="chips">${list.map(r => `<button class="chip ${counts[r.k] ? '' : 'zero'} ${sel.has(r.k) ? 'on' : ''}" data-k="${r.k}" style="--c:${col(r.k)}"><i style="background:${col(r.k)}"></i>${r.title}<small>${counts[r.k] || 0}</small></button>`).join('')}</div></details>`).join('');
}
$('filters').addEventListener('click', e => {
  const a = e.target.closest('[data-all]'); if (a) { e.preventDefault(); return setSel(a.dataset.all.split(',')); }
  const c = e.target.closest('.chip'); if (c) setSel(sel.size === 1 && sel.has(c.dataset.k) ? [] : [c.dataset.k]);
});
document.querySelectorAll('.seg button').forEach(b => b.onclick = () => {
  mode = b.dataset.mode; document.querySelectorAll('.seg button').forEach(x => x.classList.toggle('on', x === b)); renderFilters();
});
$('clearBtn').onclick = () => setSel([]);
function setSel(keys) { sel = new Set(keys); renderFilters(); applyFilter(); }
function applyFilter() {
  const on = sel.size > 0; q.classList.toggle('filtering', on); $('clearBtn').hidden = !on;
  q.querySelectorAll('.tc').forEach(s => s.classList.toggle('on', on && s.dataset.k.split(' ').some(k => sel.has(k))));
  q.querySelectorAll('.w').forEach(w => w.classList.toggle('dim', on && !w.querySelector('.tc.on')));
  const info = $('ruleInfo'); info.hidden = !on; if (!on) return; info.scrollTop = 0;
  if (sel.size === 1) {
    const r = RULES[[...sel][0]];
    info.innerHTML = `<h3 style="color:${col(r.k)}">${r.title}</h3><dl>
      <dt>الباب</dt><dd>${r.bab} — ${GROUPS[r.g]}</dd>
      <dt>المحرّك (سبب الحكم)</dt><dd>${r.eng}</dd>
      <dt>شروط التطبيق</dt><dd>${r.cond}</dd>
      <dt>كيفية النطق</dt><dd>${r.pron}</dd>
      <dt>عدد المواضع في هذه السورة</dt><dd>${counts[r.k] || 0} كلمة</dd></dl>`;
  } else info.innerHTML = `<h3>أحكام المجموعة</h3><p class="muted">${[...sel].map(k => RULES[k].title).join(' · ')}<br>اختر حكماً واحداً لعرض شرحه المفصل.</p>`;
}

// ========== 6. الواجهة: السورة، الوضع الليلي، لوحة الموبايل ==========
$('surahSel').innerHTML = NAMES.map((n, i) => `<option value="${i + 1}">${i + 1}. ${n}</option>`).join('');
$('surahSel').onchange = e => loadSurah(+e.target.value);
$('themeBtn').onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; $('themeBtn').textContent = t === 'dark' ? '☀️' : '🌙';
  try { localStorage.setItem('theme', t); } catch {}
};
$('themeBtn').textContent = document.documentElement.dataset.theme === 'dark' ? '☀️' : '🌙';
function openPanel(o) { $('panel').classList.toggle('open', o && innerWidth <= 900); $('scrim').hidden = !(o && innerWidth <= 900); }
$('panelBtn').onclick = () => openPanel(true); $('closePanel').onclick = () => openPanel(false); $('scrim').onclick = () => { openPanel(false); openTopics(false); };

// ========== 7. الشاشة السوداء: الكلمة الجارية + أسهم الأحكام ==========
function splitUnits(word) {   // وحدة = حرف + حركاته (بدون كسر الاتصال بين الحروف)
  const c = Array.from(word), u = [], map = [];
  c.forEach((ch, i) => { if (u.length && MARK.test(ch)) u[u.length - 1] += ch; else u.push(ch); map[i] = u.length - 1; });
  return { u, map };
}
function showStage(key) {
  const box = $('stageWord');
  if (!key || !WR[key]) { box.innerHTML = '<span class="muted">اضغط ▶ لبدء التلاوة، أو المس أي كلمة لعرض أحكامها هنا</span>'; return; }
  const { u, map } = splitUnits(WR[key].w), per = u.map(() => []);
  WR[key].rules.forEach(r => r.chars.forEach(i => map[i] !== undefined && !per[map[i]].includes(r.type) && per[map[i]].push(r.type)));
  const labels = per.map((p, n) => !p.length ? '' : p.length > 1
    ? `<div class="sw-label multi" data-n="${n}" style="--c:${col(p[0])}"><div class="sw-letter">${u[n]}</div>${p.map(k => `<div class="sw-rule" style="--c:${col(k)}">${RULES[k].title}</div>`).join('')}</div>`
    : `<div class="sw-label" data-n="${n}" style="--c:${col(p[0])}"><div class="sw-rule">${RULES[p[0]].title}</div></div>`).join('');
  box.innerHTML = `<div class="sw-word">${u.map((t, n) => per[n].length ? `<span class="r" data-n="${n}" style="--c:${col(per[n][0])}">${t}</span>` : t).join('')}</div><div class="sw-labels">${labels}</div><svg class="sw-svg"></svg>`;
  requestAnimationFrame(() => layoutStage(box));
}
// أسهم مستقيمة طويلة من كل حرف إلى صندوق أحكامه، والصناديق موزّعة بعيداً عن بعضها بترتيب الحروف
function layoutStage(box) {
  const svg = box.querySelector('.sw-svg'); if (!svg) return;
  const b = box.getBoundingClientRect(), W = b.width, GAP = 10, LINE = innerWidth <= 900 ? 40 : 52;
  const top = box.querySelector('.sw-word').getBoundingClientRect().bottom - b.top - 4 + LINE;
  const items = [...box.querySelectorAll('.sw-label')].map(el => {
    const l = box.querySelector(`.r[data-n="${el.dataset.n}"]`).getBoundingClientRect();
    return { el, x: l.left + l.width / 2 - b.left, y1: l.bottom - b.top - 4 };
  }).sort((a, c) => a.x - c.x);
  const n = items.length; if (!n) { svg.innerHTML = ''; return; }
  const bw = Math.max(70, Math.min(150, (W - GAP * (n - 1)) / n));
  items.forEach(it => { it.el.style.width = bw + 'px'; it.c = it.x; });
  for (let i = 1; i < n; i++) items[i].c = Math.max(items[i].c, items[i - 1].c + bw + GAP);
  const over = items[n - 1].c + bw / 2 - W; if (over > 0) items.forEach(it => it.c -= over);
  for (let i = n - 2; i >= 0; i--) items[i].c = Math.min(items[i].c, items[i + 1].c - bw - GAP);
  items.forEach(it => it.c = Math.max(bw / 2, it.c));
  let h = '';
  items.forEach(it => {
    it.el.style.left = (it.c - bw / 2) + 'px'; it.el.style.top = top + 'px';
    const c = it.el.style.getPropertyValue('--c'), x1 = it.x, y1 = it.y1, x2 = it.c, y2 = top - 2;
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, ax = x2 - ux * 10, ay = y2 - uy * 10;
    h += `<line x1="${x1}" y1="${y1}" x2="${ax}" y2="${ay}" style="stroke:${c}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x2} ${y2} L${ax - uy * 5} ${ay + ux * 5} L${ax + uy * 5} ${ay - ux * 5}Z" style="fill:${c}"/>`;
  });
  svg.innerHTML = h;
}
const tw = document.querySelector('.topwrap');
new ResizeObserver(() => document.documentElement.style.setProperty('--tw', tw.offsetHeight + 'px')).observe(tw);

// ========== 8. التلاوة: الحصري آية بآية (everyayah) + توقيت الكلمات (quran-align) ==========
const RECITER = { name: 'محمود خليل الحصري (مرتّل)', base: 'https://everyayah.com/data/Husary_64kbps/' };
let audio = null, nxt = null, ai = 0, T = {}, cum = [], curKey = '', raf = 0;
const p3 = n => String(n).padStart(3, '0'), clock = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
const ayahURL = i => `${RECITER.base}${p3(surah)}${p3(ayahs[i].ay)}.mp3`;
async function initAudio(tok) {
  stopAudio(); audio = nxt = null; ai = 0; curKey = ''; T = {};
  const play = $('playBtn'), info = $('reciter'); play.disabled = $('seek').disabled = true; $('seek').value = 0; $('clock').textContent = '';
  info.textContent = RECITER.name + ' — جاري تحميل توقيت الكلمات…';
  try { T = await (await fetch(`./data/husary_timing/surah_${surah}.json`)).json(); } catch { T = {}; }
  if (tok !== loadTok) return;
  play.disabled = $('seek').disabled = false; info.textContent = RECITER.name + (Object.keys(T).length ? ' — تزامن كلمة بكلمة' : ' — تزامن تقريبي');
}
// نهايات الكلمات كنسبة من زمن الآية (من التوقيت الدقيق، أو توزيع حسب طول الكلمات إن لم يتوفر)
function weights(i, dur) {
  const A = ayahs[i], t = T[A.ay];
  if (t && dur) return t.map(w => w[1] / 1000 / dur);
  const w = A.keys.map(k => Array.from(WR[k].w).filter(c => !MARK.test(c)).length || 1), sum = w.reduce((a, b) => a + b, 0); let c = 0;
  return w.map(x => (c += x) / sum);
}
function playAyah(i, frac = 0, go = true) {
  if (audio) { audio.onended = audio.onpause = audio.onplay = audio.ontimeupdate = null; audio.pause(); }
  cancelAnimationFrame(raf); ai = i; curKey = '';
  audio = nxt && nxt.dataset.i == i ? nxt : Object.assign(new Audio(), { preload: 'auto', src: ayahURL(i) }); audio.dataset.i = i; nxt = null;
  audio.playbackRate = +$('speed').value; cum = [];
  const setT = () => { if (frac && audio.duration) { audio.currentTime = frac * audio.duration; frac = 0; } };
  audio.onloadedmetadata = setT; setT();
  audio.onplay = () => { $('playBtn').textContent = '⏸'; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
  audio.onpause = () => { $('playBtn').textContent = '▶'; cancelAnimationFrame(raf); };
  audio.ontimeupdate = () => audio.paused && tick();
  audio.onended = () => { if (i + 1 < ayahs.length) playAyah(i + 1); else { $('playBtn').textContent = '▶'; ai = 0; } };
  audio.onerror = () => { $('reciter').textContent = 'تعذر تحميل صوت الآية — تحقق من الاتصال'; };
  if (go) audio.play().catch(() => {});
  if (i + 1 < ayahs.length) { nxt = Object.assign(new Audio(), { preload: 'auto', src: ayahURL(i + 1) }); nxt.dataset.i = i + 1; }   // تحميل مسبق للآية التالية
}
function tick() {
  if (!audio) return; const d = audio.duration || 0, f = d ? audio.currentTime / d : 0;
  if (!cum.length && d) cum = weights(ai, d);
  $('seek').value = (ai + f) / ayahs.length * 1000;
  $('clock').textContent = `آية ${ayahs[ai].ay} من ${ayahs[ayahs.length - 1].ay} · ${clock(audio.currentTime)}`;
  if (cum.length) { let k = cum.findIndex(x => f <= x); if (k < 0) k = cum.length - 1; const key = ayahs[ai].keys[k]; if (key !== curKey) { curKey = key; markWord(key); } }
  if (!audio.paused) raf = requestAnimationFrame(tick);
}
function markWord(key) {
  q.querySelector('.w.playing')?.classList.remove('playing'); ensureKey(key);
  const el = q.querySelector(`.w[data-key="${key}"]`); if (!el) return;
  el.classList.add('playing'); showStage(key); whereAyah(+key.split(':')[1]);
  const r = el.getBoundingClientRect();
  if (r.top < $('stage').getBoundingClientRect().bottom + 10 || r.bottom > innerHeight - 20) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
}
function seekToKey(key) {   // الضغط على كلمة: ننتقل إليها (ونكمل التشغيل إن كان شغالاً)
  if (!ayahs.length) return; const [, ay, w] = key.split(':').map(Number), i = ayahs.findIndex(a => a.ay === ay); if (i < 0) return;
  const t = T[ay] && T[ay][w - 1], was = audio && !audio.paused;
  if (t) { if (i !== ai || !audio) playAyah(i, 0, was); audio.currentTime = t[0] / 1000; }
  else playAyah(i, (w - 1) / ayahs[i].keys.length, was);
}
function stopAudio() { if (audio) { audio.onended = audio.onpause = audio.onplay = audio.ontimeupdate = null; audio.pause(); } cancelAnimationFrame(raf); $('playBtn').textContent = '▶'; q.querySelector('.w.playing')?.classList.remove('playing'); }
$('playBtn').onclick = () => { if (!audio) playAyah(ai); else if (audio.paused) audio.play().catch(() => {}); else audio.pause(); };
$('seek').onchange = e => { const v = e.target.value / 1000 * ayahs.length, i = Math.min(ayahs.length - 1, Math.floor(v)); playAyah(i, v - i, !audio || !audio.paused); };
$('speed').onchange = e => { if (audio) audio.playbackRate = +e.target.value; };


// ========== 9. وضع التدبّر: ترابط آيات السورة (data/tadabbur/surah_N.json) ==========
let TD = null, ayMap = {}, flat = [], hl = null, tdTab = 'seq', curUnit = -1, zoom = 0.9;
const txt = s => Object.assign(document.createElement('div'), { textContent: String(s ?? '') }).innerHTML;   // تهريب HTML
const pcol = i => `hsl(${(i * 47 + 20) % 360} 62% var(--pl))`;   // لون ثابت لكل ركيزة/خيط (يتكيّف مع الوضع الليلي)
const rngTxt = (a, b) => a === b ? `${a}` : `${a}–${b}`;
const inRanges = (rs, ay) => rs.some(([a, b]) => ay >= a && ay <= b);
const unitAt = i => TD.pillars[flat[i].p].units[flat[i].u];
async function loadTadabbur(id, tok) {
  TD = null; ayMap = {}; flat = []; hl = null; curUnit = -1;
  try { const r = await fetch(`./data/tadabbur/surah_${id}.json`); if (r.ok) { const d = await r.json(); if (tok !== loadTok) return; TD = d; } } catch {}
  if (TD) TD.pillars.forEach((p, i) => p.units.forEach((u, j) => { flat.push({ p: i, u: j }); for (let a = u.from; a <= u.to; a++) ayMap[a] = flat.length - 1; }));
  $('where').hidden = !TD; $('hlClear').hidden = true; renderTD();
}
function unitBar(i) {   // عنوان الوحدة داخل المصحف
  const f = flat[i], P = TD.pillars[f.p], U = unitAt(i), d = document.createElement('div');
  d.className = 'ubar'; d.style.setProperty('--c', pcol(f.p));
  d.innerHTML = (U.from === P.from ? `<b>${txt(P.title)}</b> › ` : '') + txt(U.title || P.title) + ` <small>(${rngTxt(U.from, U.to)})</small>`; return d;
}
function ensureAyah(ay) { const p = pages.findIndex(pg => pg.some(a => a.ay === ay)); while (p >= 0 && shown <= p) renderMore(); }
function goTo(ay) { ensureAyah(ay); q.querySelector(`.w[data-key^="${surah}:${ay}:"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); whereAyah(ay); }
function setHL(ranges, color) { hl = ranges; q.style.setProperty('--tc', color); $('hlClear').hidden = false; applyHL(); }
function applyHL() { q.querySelectorAll('.w').forEach(w => w.classList.toggle('tsel', !!hl && inRanges(hl, +w.dataset.key.split(':')[1]))); }
$('hlClear').onclick = () => { hl = null; applyHL(); $('hlClear').hidden = true; };
$('ubarToggle').onchange = e => q.classList.toggle('hide-ubar', !e.target.checked);

// --- شريط «أنا فين؟» ---
function whereAyah(ay) {
  if (!TD) return; const i = ayMap[ay]; if (i === undefined || i === curUnit) return; curUnit = i;
  const f = flat[i], P = TD.pillars[f.p], U = unitAt(i);
  $('wText').innerHTML = `<span class="wax">🎯 ${txt(TD.axis)}</span><span style="color:${pcol(f.p)}"> › ${txt(P.title)}</span> › <b>${txt(U.title || P.title)}</b> <small>· آيات ${rngTxt(U.from, U.to)} · ${i + 1}/${flat.length}</small>`;
  $('wPrev').disabled = i === 0; $('wNext').disabled = i === flat.length - 1;
}
$('wPrev').onclick = () => curUnit > 0 && goTo(unitAt(curUnit - 1).from);
$('wNext').onclick = () => curUnit >= 0 && curUnit < flat.length - 1 && goTo(unitAt(curUnit + 1).from);
$('wMap').onclick = () => openMap();
let scT = 0;
addEventListener('scroll', () => {   // يتتبّع الآية الظاهرة أثناء التمرير
  if (!TD || scT) return;
  scT = setTimeout(() => { scT = 0; const y = $('where').getBoundingClientRect().bottom + 24;
    for (const f of [.5, .35, .65, .8]) { const w = document.elementFromPoint(innerWidth * f, y)?.closest('.w'); if (w) return whereAyah(+w.dataset.key.split(':')[1]); } }, 150);
}, { passive: true });

// --- العمود الأيسر ---
function renderTD() {
  const pane = $('tdPane');
  if (!TD) { pane.innerHTML = '<p class="muted">لا توجد بيانات تدبّر لهذه السورة بعد. (جرّب سورة النساء)</p>'; return; }
  pane.innerHTML = { seq: paneSeq, thr: paneThr, inf: paneInf }[tdTab]();
}
function paneSeq() {
  return `<div class="card axis">🎯 <b>محور السورة:</b> ${txt(TD.axis)}</div><button class="mapbtn" id="openMap">🗺 افتح الخريطة الذهنية</button>` +
    TD.pillars.map((p, i) => `<details class="pl" style="--c:${pcol(i)}"${i === 0 ? ' open' : ''}><summary><i></i><span>${txt(p.title)}</span><small>${rngTxt(p.from, p.to)}</small><button class="chip all" data-pa="${i}">لوّن</button></summary>${p.units.map((u, j) => `<div class="un" data-p="${i}" data-u="${j}"><span>${txt(u.title || p.title)}</span><small>${rngTxt(u.from, u.to)}</small></div>`).join('')}</details>`).join('');
}
function paneThr() {
  const b = TD.bookends, ch = a => `<button class="ch" data-go="${a}">${a}</button>`; let h = '';
  if (b) h += `<div class="card"><b>🔗 الابتداء والختام</b>
    <div class="be-row"><span>بدأت بـ</span> <b>${txt(b.start.label)}</b> ${b.start.ayahs.map(ch).join('')}</div>
    <div class="be-row"><span>وختمت بـ</span> <b>${txt(b.end.label)}</b> ${b.end.ayahs.map(ch).join('')}</div>
    ${b.link ? `<p><b>الربط:</b> ${txt(b.link)}</p>` : ''}${b.note ? `<p class="muted">${txt(b.note)}</p>` : ''}
    <button class="mapbtn" data-be="1">لوّن الابتداء والختام</button></div>`;
  return h + '<p class="muted">الخيوط الموضوعية: اضغط خيطاً لتلوين آياته عبر السورة.</p>' +
    (TD.threads || []).map((t, i) => `<div class="th" data-t="${i}" style="--c:${pcol(i + 3)}"><span>${txt(t.title)}</span><small>آيات ${t.ranges.map(r => rngTxt(r[0], r[1])).join('، ')}</small></div>`).join('');
}
function paneInf() {
  const I = TD.info || {}, row = (k, v) => v ? `<dt>${k}</dt><dd>${txt(v)}</dd>` : '', list = (t, a) => a && a.length ? `<div class="card"><b>${t}</b><ul>${a.map(x => `<li>${txt(x)}</li>`).join('')}</ul></div>` : '';
  return `<div class="card"><dl>${row('النوع', I.type)}${row('عدد الآيات', I.ayahs)}${row('الأسماء', (I.names || []).join('، '))}${(I.naming || []).map(n => row('مناسبة تسمية «' + n.name + '»', n.reason)).join('')}${row('فضل السورة', I.virtue)}${row('المحور', TD.axis)}</dl></div>` +
    list('مواضيع السورة', I.themes) + list('فوائد ولطائف', TD.lessons) + (TD.sources && TD.sources.length ? `<p class="src">المصادر: ${TD.sources.map(txt).join(' — ')}</p>` : '');
}
$('tdTabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; tdTab = b.dataset.t; $('tdTabs').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); renderTD(); };
$('tdPane').addEventListener('click', e => {
  const t = e.target, done = () => openTopics(false);
  if (t.closest('#openMap')) return openMap();
  const pa = t.closest('[data-pa]'); if (pa) { e.preventDefault(); const i = +pa.dataset.pa, P = TD.pillars[i]; setHL([[P.from, P.to]], pcol(i)); goTo(P.from); return done(); }
  const un = t.closest('.un'); if (un) { const i = +un.dataset.p, U = TD.pillars[i].units[+un.dataset.u]; setHL([[U.from, U.to]], pcol(i)); goTo(U.from); return done(); }
  const th = t.closest('.th'); if (th) { const T = TD.threads[+th.dataset.t]; setHL(T.ranges, pcol(+th.dataset.t + 3)); goTo(T.ranges[0][0]); return done(); }
  const go = t.closest('[data-go]'); if (go) { goTo(+go.dataset.go); return done(); }
  if (t.closest('[data-be]')) { const b = TD.bookends; setHL([...b.start.ayahs, ...b.end.ayahs].map(a => [a, a]), 'hsl(45 90% 50%)'); goTo(b.start.ayahs[0]); done(); }
});
function tdAyahHTML(ay) {   // معلومات الآية في لوحة الكلمة: موضعها وخيوطها
  if (!TD || ayMap[ay] === undefined) return ''; const f = flat[ayMap[ay]], P = TD.pillars[f.p], U = unitAt(ayMap[ay]);
  const ts = (TD.threads || []).map((t, k) => ({ t, k })).filter(x => inRanges(x.t.ranges, ay));
  return `<div class="tdA">🧭 آية ${ay}: <b style="color:${pcol(f.p)}">${txt(P.title)}</b> › ${txt(U.title || P.title)}${ts.length ? `<div>يخدم أيضاً: ${ts.map(x => `<button class="ch" data-th="${x.k}" style="--c:${pcol(x.k + 3)}">${txt(x.t.title.length > 42 ? x.t.title.slice(0, 40) + '…' : x.t.title)}</button>`).join('')}</div>` : ''}</div>`;
}
$('detail').addEventListener('click', e => { const b = e.target.closest('[data-th]'); if (b && TD) { const i = +b.dataset.th; setHL(TD.threads[i].ranges, pcol(i + 3)); } });
function openTopics(o) { $('tpanel').classList.toggle('open', o && innerWidth <= 1250); $('scrim').hidden = !(o && innerWidth <= 1250); }
$('topicBtn').onclick = () => openTopics(true); $('closeTopics').onclick = () => openTopics(false);

// --- الخريطة الذهنية (SVG مولَّد من البيانات) ---
function wrap(s, n) { const out = []; let l = ''; String(s).split(' ').forEach(x => { if (l && (l + ' ' + x).length > n) { out.push(l); l = x; } else l = (l + ' ' + x).trim(); }); if (l) out.push(l); return out; }
function mapSVG() {
  const W = 1700, cx = W / 2, P = TD.pillars, half = Math.ceil(P.length / 2), LH = 20, GAP = 30;
  const place = (idxs, sign) => { let y = 30; return idxs.map(i => {
    const p = P[i], leaves = p.units.map(u => { const lines = wrap(`${u.title || p.title} (${rngTxt(u.from, u.to)})`, 34), h = lines.length * LH + 14, L = { lines, y: y + h / 2 }; y += h; return L; });
    const pl = { i, p, leaves, sign, y: (leaves[0].y + leaves[leaves.length - 1].y) / 2, bottom: y }; y += GAP; return pl; }); };
  const R = place([...Array(half).keys()], 1), Lf = place([...Array(P.length - half).keys()].map(k => k + half), -1);
  const H = Math.max(300, ...[...R, ...Lf].map(x => x.bottom + 30)), cy = H / 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif">`;
  [...R, ...Lf].forEach(pl => {
    const c = pcol(pl.i), px = cx + pl.sign * 340, lx = cx + pl.sign * 540;
    s += `<path d="M${cx} ${cy} C${cx + pl.sign * 150} ${cy},${px - pl.sign * 150} ${pl.y},${px} ${pl.y}" style="stroke:${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    pl.leaves.forEach((L, j) => {
      const w = Math.max(...L.lines.map(t => t.length)) * 8.4, tx = lx + pl.sign * (12 + w / 2), top = L.y - L.lines.length * LH / 2;
      s += `<path d="M${px} ${pl.y} C${px + pl.sign * 90} ${pl.y},${lx - pl.sign * 70} ${L.y},${lx} ${L.y}" style="stroke:${c}" stroke-width="2.5" fill="none"/><g class="mu" data-p="${pl.i}" data-u="${j}" style="cursor:pointer"><rect x="${tx - w / 2 - 6}" y="${top - 4}" width="${w + 12}" height="${L.lines.length * LH + 8}" fill="transparent"/>` +
        L.lines.map((t, k) => `<text x="${tx}" y="${top + k * LH + 15}" text-anchor="middle" direction="rtl" font-size="15" style="fill:var(--ink)">${txt(t)}</text>`).join('') + '</g>';
    });
    const tl = wrap(pl.p.title, 20), tw = Math.max(...tl.map(t => t.length)) * 10 + 24, th = tl.length * 22 + 14;
    s += `<g class="mp" data-p="${pl.i}" style="cursor:pointer"><rect x="${px - tw / 2}" y="${pl.y - th / 2}" width="${tw}" height="${th}" rx="12" style="fill:${c}"/>` +
      tl.map((t, k) => `<text x="${px}" y="${pl.y - th / 2 + 7 + k * 22 + 16}" text-anchor="middle" direction="rtl" font-size="16" font-weight="700" style="fill:var(--onp)">${txt(t)}</text>`).join('') +
      `<text x="${px}" y="${pl.y + th / 2 + 16}" text-anchor="middle" font-size="13" style="fill:var(--muted)">${rngTxt(pl.p.from, pl.p.to)}</text></g>`;
  });
  const cl = [`سورة ${TD.name}`, ...wrap(TD.axis, 24)];
  s += `<ellipse cx="${cx}" cy="${cy}" rx="150" ry="${34 + cl.length * 14}" style="fill:var(--surface);stroke:var(--gold)" stroke-width="3"/>` +
    cl.map((t, k) => `<text x="${cx}" y="${cy - (cl.length - 1) * 13 + k * 26 + 5}" text-anchor="middle" direction="rtl" font-size="${k ? 16 : 20}" font-weight="700" style="fill:${k ? 'var(--ink)' : 'var(--gold)'}">${txt(t)}</text>`).join('');
  return s + '</svg>';
}
function setZoom(z) { zoom = Math.max(0.3, Math.min(1.6, z)); const s = $('mapBox').firstElementChild; if (s) s.style.width = 1700 * zoom + 'px'; }
function openMap() { if (!TD) return; $('mapTitle').textContent = `الخريطة الذهنية — سورة ${TD.name}`; $('mapBox').innerHTML = mapSVG(); setZoom(Math.min(0.9, Math.max(0.35, (innerWidth - 40) / 1700 * 1.6))); $('mapModal').hidden = false; }
const closeMap = () => { $('mapModal').hidden = true; };
$('mapClose').onclick = closeMap; $('zIn').onclick = () => setZoom(zoom + 0.15); $('zOut').onclick = () => setZoom(zoom - 0.15);
$('mapModal').addEventListener('click', e => { if (e.target === $('mapModal')) closeMap(); });
$('mapBox').addEventListener('click', e => {
  const u = e.target.closest('.mu'), p = e.target.closest('.mp'); if (!u && !p || !TD) return;
  const i = +(u || p).dataset.p, P = TD.pillars[i], r = u ? TD.pillars[i].units[+u.dataset.u] : P;
  setHL([[r.from, r.to]], pcol(i)); closeMap(); goTo(r.from);
});


// ========== 11. الأوضاع: قراءة / تجويد / تدبّر ==========
function setMode(m) {
  uiMode = m; document.body.dataset.mode = m; try { localStorage.setItem('mode', m); } catch {}
  $('modes').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  q.classList.toggle('nocolor', m !== 'tajweed'); hideTip(); openPanel(false); openTopics(false);
  if (m !== 'tajweed') setSel([]); else showStage(curKey);   // إعادة رسم الشاشة السوداء بعد ظهورها
  if (m === 'tadabbur') curUnit = -1;
}
$('modes').onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };
{ let m = 'tajweed'; try { m = localStorage.getItem('mode') || m; } catch {} setMode(['read', 'tajweed', 'tadabbur'].includes(m) ? m : 'tajweed'); }

loadSurah(Math.min(114, Math.max(1, parseInt(location.hash.slice(1)) || 1)));
