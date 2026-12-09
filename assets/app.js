'use strict';
/* ============ helpers ============ */
const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = n => String(n).replace(/[0-9]/g, d => AR[+d]);
const pad3 = n => String(n).padStart(3, '0');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const LS = {
  get(k, d) { try { const v = localStorage.getItem('q2.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('q2.' + k, JSON.stringify(v)); } catch (e) {} }
};
function normAr(s) {
  return (s || '').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/^سوره\s+/, '').replace(/^ال/, '').trim();
}
function fmt(s) {
  if (!isFinite(s) || s < 0) s = 0;
  s = Math.floor(s);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return (h ? ar(h) + ':' + String(m).padStart(2, '0') : ar(m)) + ':' + ar(String(sec).padStart(2, '0'));
}
function clock(d) {
  let h = d.getHours(); const m = d.getMinutes();
  const ap = h < 12 ? 'ص' : 'م';
  h = h % 12 || 12;
  return ar(h) + ':' + ar(String(m).padStart(2, '0')) + ' ' + ap;
}
const IC = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2c0-.9 1-1.4 1.7-.9l9 6.4a1.1 1.1 0 0 1 0 1.8l-9 6.4c-.7.5-1.7 0-1.7-.9z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="3.6" height="14" rx="1.3"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.3"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 5v14"/><path d="M14.5 12 5.5 6.2v11.6z" fill="currentColor" stroke="none"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5v14"/><path d="M9.5 12 18.5 6.2v11.6z" fill="currentColor" stroke="none"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/></svg>',
  starOn: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6L3.2 9.6l6.1-.9z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M4.3 4.3l1.6 1.6M18.1 18.1l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.3 19.7l1.6-1.6M18.1 5.9l1.6-1.6"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 13.3A8.6 8.6 0 1 1 10.7 3.5a6.9 6.9 0 0 0 9.8 9.8z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3.2 2"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10.5 5 8.5 4.5 4 4.5v13c4.5 0 6.5.5 8 2 1.5-1.5 3.5-2 8-2v-13c-4.5 0-6.5.5-8 2z"/><path d="M12 6.5v13"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};

/* ============ state ============ */
const S = {
  surahs: [], reciters: [], cities: [],
  reciterId: LS.get('reciterId', 76),
  moshafId: LS.get('moshafId', null),
  favs: LS.get('favs', []),
  last: LS.get('last', null),
  speed: LS.get('speed', 1),
  cityIdx: LS.get('cityIdx', null),
  qfs: LS.get('qfs', 27),
  theme: LS.get('theme', null),
  view: 'home',
  curSurah: null,
  playing: false,
  quran: {},
  ayEls: null,
  scrollToAy: null,
  filter: 'all',
  rif: 'all',
  q: ''
};

const audio = $('#audio');
const host = $('#sheetHost');
const miniEl = $('#mini');

function curReciter() { return S.reciters.find(r => r.id === S.reciterId) || S.reciters[0]; }
function curMoshaf() {
  const r = curReciter();
  if (!r) return null;
  return r.m.find(m => m.id === S.moshafId) || r.m.find(m => m.s.length === 114) || r.m[0];
}
function ayahWord(n) { if (n === 1) return 'آية'; if (n === 2) return 'آيتان'; if (n >= 3 && n <= 10) return 'آيات'; return 'آية'; }
function surahName(n) { return S.surahs[n - 1] ? S.surahs[n - 1].name : ''; }
function reciterName() { const r = curReciter(); return r ? r.name : ''; }

/* ============ theme ============ */
function applyTheme(t) {
  S.theme = t;
  document.documentElement.setAttribute('data-theme', t);
  const mt = $('#metaTheme');
  if (mt) mt.setAttribute('content', t === 'dark' ? '#080e0c' : '#f4f1e9');
  LS.set('theme', t);
}
function initTheme() {
  const stored = S.theme;
  const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(stored || (dark ? 'dark' : 'light'));
}

/* ============ toast ============ */
let toastT = null;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ============ data ============ */
async function getJSON(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(url + ' ' + r.status);
  return r.json();
}
async function getQuran(n) {
  if (S.quran[n]) return S.quran[n];
  const ay = await getJSON('data/quran/' + pad3(n) + '.json');
  S.quran[n] = ay;
  return ay;
}

/* ============ audio ============ */
function audioSrc(n) { const m = curMoshaf(); return m.server + pad3(n) + '.mp3'; }

function playSurah(n, keepOpen) {
  const m = curMoshaf();
  if (!m || !m.s.includes(n)) { toast('هذه السورة غير متوفرة لهذا القارئ'); return; }
  S.curSurah = n;
  audio.src = audioSrc(n);
  audio.playbackRate = S.speed;
  audio.play().catch(() => {});
  updateMediaSession(n);
  renderMini();
  if (host.classList.contains('open')) renderPlayerPanel();
  $$('.row').forEach(r => r.classList.toggle('playing', +r.dataset.n === n));
}
function togglePlay() {
  if (S.curSurah === null) { playSurah(1); return; }
  if (audio.paused) audio.play().catch(() => {}); else audio.pause();
}
function stepSurah(dir) {
  if (S.curSurah === null) { playSurah(1); return; }
  const m = curMoshaf();
  let n = S.curSurah;
  for (let i = 0; i < 114; i++) {
    n = ((n - 1 + dir + 114) % 114) + 1;
    if (m.s.includes(n)) { playSurah(n); return; }
  }
}
function updateMediaSession(n) {
  if (!('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: 'سورة ' + surahName(n),
      artist: reciterName(),
      album: 'القرآن الكريم',
      artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }]
    });
    navigator.mediaSession.setActionHandler('play', () => audio.play());
    navigator.mediaSession.setActionHandler('pause', () => audio.pause());
    navigator.mediaSession.setActionHandler('nexttrack', () => stepSurah(1));
    navigator.mediaSession.setActionHandler('previoustrack', () => stepSurah(-1));
  } catch (e) {}
}

/* ============ mini player ============ */
function renderMini() {
  if (S.curSurah === null) { miniEl.innerHTML = ''; document.body.classList.remove('has-mini'); return; }
  document.body.classList.add('has-mini');
  miniEl.innerHTML = '<div class="mini" data-act="open-player">' +
    '<div class="mini-prog"><i id="miniBar" style="width:0%"></i></div>' +
    '<div class="mini-row">' +
    '<button class="mini-btn" data-act="toggle-play" aria-label="' + (audio.paused ? 'تشغيل' : 'إيقاف') + '">' + (audio.paused ? IC.play : IC.pause) + '</button>' +
    '<div class="mini-txt"><b>سورة ' + surahName(S.curSurah) + '</b><span>' + reciterName() + '</span></div>' +
    '<button class="mini-btn plain" data-act="open-player" aria-label="فتح المشغل">' + IC.up + '</button>' +
    '</div></div>';
}
function updateProgress() {
  const bar = $('#miniBar');
  const d = audio.duration;
  const pct = d ? (audio.currentTime / d) * 100 : 0;
  if (bar) bar.style.width = pct.toFixed(2) + '%';
  const sk = $('#seek'), tc = $('#tCur'), tt = $('#tTot');
  if (sk) {
    sk.style.setProperty('--p', pct.toFixed(1));
    if (d && !sk.dataset.drag) sk.value = String(Math.round(pct * 10));
  }
  if (tc) tc.textContent = fmt(audio.currentTime);
  if (tt) tt.textContent = d ? fmt(d) : '٠:٠٠';
}
audio.addEventListener('play', () => { S.playing = true; syncPlayIcons(); });
audio.addEventListener('pause', () => { S.playing = false; syncPlayIcons(); });
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', updateProgress);
audio.addEventListener('waiting', () => { const s = $('#ppStatus'); if (s) s.textContent = 'جارٍ التحميل...'; });
audio.addEventListener('playing', () => { const s = $('#ppStatus'); if (s) s.textContent = ''; });
audio.addEventListener('ended', () => stepSurah(1));
audio.addEventListener('error', () => {
  if (S.curSurah !== null) toast('تعذر تشغيل التلاوة، تحقق من الاتصال');
});
function syncPlayIcons() {
  const lbl = audio.paused ? 'تشغيل' : 'إيقاف';
  const mini = $('.mini-btn');
  if (mini) { mini.innerHTML = audio.paused ? IC.play : IC.pause; mini.setAttribute('aria-label', lbl); }
  const big = $('#ppPlay');
  if (big) { big.innerHTML = audio.paused ? IC.play : IC.pause; big.setAttribute('aria-label', lbl); }
  const s = $('#ppStatus');
  if (s && !audio.paused) s.textContent = '';
}

/* ============ panels ============ */
function openPanel(html) {
  host.innerHTML = '<div class="backdrop" data-act="close-panel"></div><div class="panel">' + html + '</div>';
  host.classList.add('open');
  document.body.classList.add('locked');
}
function closePanel() {
  host.classList.remove('open');
  document.body.classList.remove('locked');
  setTimeout(() => { if (!host.classList.contains('open')) host.innerHTML = ''; }, 320);
}

function renderPlayerPanel() {
  const n = S.curSurah || 1;
  const r = curReciter(), m = curMoshaf();
  const speeds = [1, 1.25, 1.5, 2];
  openPanel(
    '<div class="panel-grip"></div>' +
    '<div class="panel-head"><h3>المشغّل</h3><button class="icon-btn" data-act="close-panel" aria-label="إغلاق">' + IC.close + '</button></div>' +
    '<div class="panel-body">' +
    '<div class="pp-art">' + ar(n) + '</div>' +
    '<div class="pp-title">سورة ' + surahName(n) + '</div>' +
    '<div class="pp-sub" id="ppStatus">' + r.name + ' · ' + m.name + '</div>' +
    '<input class="seek" id="seek" type="range" min="0" max="1000" value="0" aria-label="موضع التشغيل">' +
    '<div class="times"><span id="tCur">' + fmt(audio.currentTime) + '</span><span id="tTot">' + (audio.duration ? fmt(audio.duration) : '٠:٠٠') + '</span></div>' +
    '<div class="pctrl">' +
    '<button data-act="prev" aria-label="السابقة">' + IC.prev + '</button>' +
    '<button class="big" id="ppPlay" data-act="toggle-play" aria-label="' + (audio.paused ? 'تشغيل' : 'إيقاف') + '">' + (audio.paused ? IC.play : IC.pause) + '</button>' +
    '<button data-act="next" aria-label="التالية">' + IC.next + '</button>' +
    '</div>' +
    '<div class="pp-foot">' +
    '<div class="speeds">' + speeds.map(s => '<button class="' + (s === S.speed ? 'on' : '') + '" data-act="speed" data-v="' + s + '">' + ar(String(s).replace('.', '٫')) + '×</button>').join('') + '</div>' +
    '<button class="pp-change" data-act="pick-reciter">' + IC.swap + ' تغيير القارئ</button>' +
    '</div>' +
    '</div>'
  );
  updateProgress();
}
function openPlayer() {
  if (S.curSurah === null) playSurah(1);
  renderPlayerPanel();
}

function chooseReciter(rid, mid) {
  const r = S.reciters.find(x => x.id === rid);
  if (!r) return;
  const wasPlaying = !audio.paused;
  S.reciterId = rid;
  S.moshafId = mid || (r.m.find(m => m.s.length === 114) || r.m[0]).id;
  LS.set('reciterId', S.reciterId); LS.set('moshafId', S.moshafId);
  const m = curMoshaf();
  if (S.curSurah !== null) {
    if (!m.s.includes(S.curSurah)) S.curSurah = m.s[0];
    if (wasPlaying) playSurah(S.curSurah);
    else audio.src = audioSrc(S.curSurah);
  }
  renderMini();
  toast('القارئ: ' + r.name);
  closePanel();
  if (S.view === 'home' || S.view === 'reciters' || S.view === 'favs') route();
}

function openReciterPicker(openId) {
  if (openId === undefined) {
    const cr = curReciter();
    openId = cr && cr.m.length > 1 ? cr.id : null;
  }
  const rows = S.reciters.map(r => {
    const sel = r.id === S.reciterId;
    const multi = r.m.length > 1;
    const cov = r.m.find(m => m.s.length === 114) || r.m[0];
    return '<div class="rc-wrap" data-rid="' + r.id + '">' +
      '<button class="rc-item ' + (sel ? 'sel' : '') + '" data-act="pick-rid" data-id="' + r.id + '">' +
      '<span class="rc-av">' + (r.letter || r.name.charAt(0)) + '</span>' +
      '<span class="rc-col"><span class="rc-nm">' + r.name + '</span>' +
      '<span class="rc-meta">' + cov.name.replace(/^حفص عن عاصم\s*-\s*/, '') + ' · ' + (multi ? ar(r.m.length) + ' روايات' : (cov.s.length === 114 ? '١١٤ سورة' : ar(cov.s.length) + ' سورة')) + '</span></span>' +

      '</button>' +
      (multi && openId === r.id ? '<div class="variants">' + r.m.map(mm =>
        '<button class="vchip ' + (sel && mm.id === S.moshafId ? 'on' : '') + '" data-act="pick-mid" data-id="' + r.id + '" data-mid="' + mm.id + '">' +
        mm.name.replace(/^حفص عن عاصم\s*-\s*/, '') + '<i>' + (mm.s.length === 114 ? '١١٤ سورة' : ar(mm.s.length) + ' سورة') + '</i></button>').join('') + '</div>' : '') +
      '</div>';
  }).join('');
  openPanel(
    '<div class="panel-grip"></div>' +
    '<div class="panel-head"><h3>اختر القارئ</h3><button class="icon-btn" data-act="close-panel" aria-label="إغلاق">' + IC.close + '</button></div>' +
    '<div class="panel-body">' +
    '<div class="search">' + IC.search + '<input id="rcSearch" type="search" placeholder="ابحث عن قارئ" autocomplete="off"></div>' +
    '<div id="rcList">' + rows + '</div>' +
    '</div>'
  );
  const inp = $('#rcSearch');
  inp.addEventListener('input', () => {
    const q = normAr(inp.value);
    $$('#rcList .rc-wrap').forEach(w => {
      const nm = normAr(w.querySelector('.rc-nm').textContent);
      const hit = !q || nm.includes(q);
      w.style.display = hit ? '' : 'none';
      if (!hit) { const v = w.querySelector('.variants'); if (v) v.remove(); }
    });
  });
}

/* ============ views ============ */
function topbar(title, opts) {
  opts = opts || {};
  const left = opts.back
    ? '<button class="icon-btn" data-act="back" aria-label="رجوع">' + IC.back + '</button>'
    : '<div class="brand"><span class="brand-mark">۞</span><span>' + (title || 'القرآن الكريم') + '</span></div>';
  const right = (opts.right || '') +
    '<button class="icon-btn" data-act="theme" aria-label="المظهر">' + (S.theme === 'dark' ? IC.sun : IC.moon) + '</button>';
  return '<header class="topbar" id="topbar">' + left +
    (opts.back ? '<div class="topbar-title">' + title + '</div>' : '') + right + '</header>';
}

function prayerData() {
  if (!window.adhan || !S.cities.length) return null;
  let city = S.cityIdx !== null ? S.cities[S.cityIdx] : null;
  if (!city) {
    const i = S.cities.findIndex(c => c.n.indexOf('طنطا') === 0);
    city = S.cities[i >= 0 ? i : 0];
  }
  try {
    const coords = new adhan.Coordinates(city.la, city.lo);
    const params = adhan.CalculationMethod[city.m] ? adhan.CalculationMethod[city.m]() : adhan.CalculationMethod.MuslimWorldLeague();
    const t = new adhan.PrayerTimes(coords, new Date(), params);
    return { city: city, t: t, next: t.nextPrayer(), at: t.nextPrayer() === 'none' ? null : t.timeForPrayer(t.nextPrayer()), qibla: adhan.Qibla(coords) };
  } catch (e) { return null; }
}
const P_NAMES = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
function countdownText(at) {
  if (!at) return '--:--';
  let d = Math.max(0, Math.floor((at - new Date()) / 1000));
  const h = Math.floor(d / 3600), m = Math.floor((d % 3600) / 60), s = d % 60;
  return (h ? ar(h) + ':' : '') + ar(String(m).padStart(2, '0')) + ':' + ar(String(s).padStart(2, '0'));
}
let pTimer = null;
function startPTimer() {
  clearInterval(pTimer);
  pTimer = setInterval(() => {
    const el = $('#pcount');
    if (!el) return;
    const pd = prayerData();
    if (pd) el.textContent = countdownText(pd.at);
  }, 1000);
}

function renderHome() {
  document.title = 'القرآن الكريم — قراءة واستماع';
  const pd = prayerData();
  const last = S.last;
  const lastSurah = last && S.surahs[last.n - 1];
  const featured = S.reciters.filter(r => r.featured);
  const rows = S.surahs.slice(0, 10).map(s => surahRow(s)).join('');
  const heroHtml = lastSurah
    ? '<section class="hero">' +
      '<div class="hero-eyebrow">' + IC.clock + ' أكمل من حيث توقفت</div>' +
      '<div class="hero-title">سورة ' + lastSurah.name + '</div>' +
      '<div class="hero-sub">' + (last.ay ? 'عند الآية ' + ar(last.ay) : 'من بداية السورة') + ' · ' + lastSurah.type + '</div>' +
      '<button class="hero-btn" data-act="continue">' + IC.book + ' متابعة القراءة</button>' +
      '</section>'
    : '<section class="hero">' +
      '<div class="hero-eyebrow">' + IC.book + ' ابدأ رحلتك</div>' +
      '<div class="hero-title">القرآن الكريم</div>' +
      '<div class="hero-sub">١١٤ سورة بالرسم العثماني، و' + ar(S.reciters.length) + ' قارئًا للاستماع</div>' +
      '<button class="hero-btn" data-act="open-surah" data-n="1">' + IC.book + ' ابدأ بسورة الفاتحة</button>' +
      '</section>';

  const prayerHtml = pd ? '<button class="prayer-card" data-act="tab" data-tab="prayer">' +
    '<span class="pc-ic">' + IC.clock + '</span>' +
    '<span class="pc-body"><span class="pc-label">الصلاة القادمة · ' + pd.city.n + '</span>' +
    '<span class="pc-name">' + P_NAMES[pd.next] + ' <span>' + (pd.at ? clock(pd.at) : '') + '</span></span></span>' +
    '<span class="pc-count" id="pcount">' + countdownText(pd.at) + '</span>' +
    '</button>' : '';

  $('#app').innerHTML = topbar() + '<main class="wrap appear">' + heroHtml + prayerHtml +
    '<section class="sec"><div class="sec-head"><h2>استمع إلى</h2><button data-act="tab" data-tab="reciters">كل القرّاء</button></div>' +
    '<div class="rscroll">' + featured.map(r =>
      '<button class="ritem ' + (r.id === S.reciterId ? 'sel' : '') + '" data-act="pick-rid" data-id="' + r.id + '">' +
      '<span class="rart">' + (r.letter || r.name.charAt(0)) + '</span><span class="rname">' + r.name + '</span></button>').join('') +
    '</div></section>' +
    '<section class="sec"><div class="sec-head"><h2>السور</h2><button data-act="tab" data-tab="surahs">١١٤ سورة</button></div>' +
    '<div class="list">' + rows + '</div></section>' +
    '<div class="foot">التلاوات من mp3quran.net · النص القرآني بالرسم العثماني</div>' +
    '</main>';
  startPTimer();
}

function surahRow(s) {
  const playing = S.curSurah === s.n;
  return '<div class="row ' + (playing ? 'playing' : '') + '" role="button" tabindex="0" data-act="open-surah" data-n="' + s.n + '">' +
    '<span class="medal"><span>' + ar(s.n) + '</span></span>' +
    '<span class="row-body"><span class="row-title">سورة ' + s.name + '</span>' +
    '<span class="row-sub">' + s.type + ' · ' + ar(s.ayahs) + ' ' + ayahWord(s.ayahs) + '</span></span>' +
    '<button class="row-act" data-act="play" data-n="' + s.n + '" aria-label="استمع">' + (playing && S.playing ? IC.pause : IC.play) + '</button>' +
    '</div>';
}

function renderSurahs() {
  document.title = 'السور — القرآن الكريم';
  const q = normAr(S.q);
  const list = S.surahs.filter(s => {
    if (S.filter === 'مكية' && s.type !== 'مكية') return false;
    if (S.filter === 'مدنية' && s.type !== 'مدنية') return false;
    if (!q) return true;
    return normAr(s.name).includes(q) || String(s.n) === q || ar(s.n) === q;
  });
  $('#app').innerHTML = topbar('السور') + '<main class="wrap appear">' +
    '<div class="search">' + IC.search + '<input id="sq" type="search" placeholder="ابحث عن سورة" value="' + S.q.replace(/"/g, '') + '" autocomplete="off"></div>' +
    '<div class="chips">' + ['all', 'مكية', 'مدنية'].map(f =>
      '<button class="chip ' + (S.filter === f ? 'on' : '') + '" data-act="filter" data-f="' + f + '">' + (f === 'all' ? 'كل السور' : f) + '</button>').join('') +
    '</div>' +
    '<div class="list" id="slist">' + (list.length ? list.map(surahRow).join('') : '<div class="empty"><p>لا توجد سورة بهذا الاسم</p></div>') + '</div>' +
    '</main>';
  const inp = $('#sq');
  inp.addEventListener('input', () => {
    S.q = inp.value;
    const qq = normAr(inp.value);
    let shown = 0;
    $$('#slist .row').forEach(r => {
      const n = +r.dataset.n, s = S.surahs[n - 1];
      const hit = !qq || normAr(s.name).includes(qq) || String(n) === qq || ar(n) === qq;
      r.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    const empty = $('#slist .empty');
    if (empty) empty.style.display = shown ? 'none' : 'block';
  });
}

function riwayaFamily(name) {
  if (/حفص/.test(name)) return 'حفص';
  if (/ورش/.test(name)) return 'ورش';
  if (/قالون/.test(name)) return 'قالون';
  if (/الدوري/.test(name)) return 'الدوري';
  if (/شعبة/.test(name)) return 'شعبة';
  return 'أخرى';
}
function reciterFamilies(r) {
  const set = [];
  r.m.forEach(m => { const f = riwayaFamily(m.name); if (set.indexOf(f) < 0) set.push(f); });
  return set;
}
function riwayaLabel(name) { return name.replace(/\s*-.*$/, '').replace(/\s+/g, ' ').trim(); }

function reciterSub(r) {
  const labs = [];
  r.m.forEach(m => { const l = riwayaLabel(m.name); if (labs.indexOf(l) < 0) labs.push(l); });
  const bits = [labs.slice(0, 2).join('، ') + (labs.length > 2 ? ' …' : '')];
  if (r.m.length > 1) bits.push(ar(r.m.length) + ' نسخة');
  const cov = r.m.find(m => m.s.length === 114) || r.m[0];
  bits.push(cov.s.length === 114 ? '١١٤ سورة' : ar(cov.s.length) + ' سورة');
  return bits.join(' · ');
}

function filterReciterRows() {
  const inp = $('#rq');
  const q = inp ? normAr(inp.value) : '';
  let shown = 0;
  $$('#rlist .row').forEach(r => {
    const okName = !q || normAr(r.dataset.name || '').includes(q);
    const okFam = !S.rif || S.rif === 'all' || (r.dataset.fams || '').split(' ').indexOf(S.rif) >= 0;
    const on = okName && okFam;
    r.style.display = on ? '' : 'none';
    if (on) shown++;
  });
  const empty = $('#rEmpty');
  if (empty) empty.style.display = shown ? 'none' : 'block';
}

function renderReciters() {
  document.title = 'القرّاء — القرآن الكريم';
  const fams = ['all', 'حفص', 'ورش', 'قالون', 'الدوري', 'شعبة', 'أخرى'];
  const count = f => S.reciters.filter(r => f === 'all' || reciterFamilies(r).indexOf(f) >= 0).length;
  $('#app').innerHTML = topbar('القرّاء') + '<main class="wrap appear">' +
    '<div class="search">' + IC.search + '<input id="rq" type="search" placeholder="ابحث عن قارئ" value="' + S.q.replace(/"/g, '') + '" autocomplete="off"></div>' +
    '<div class="chips">' + fams.map(f =>
      '<button class="chip ' + (S.rif === f ? 'on' : '') + '" data-act="rifilter" data-f="' + f + '">' +
      (f === 'all' ? 'كل القرّاء' : f) + ' <i>' + ar(count(f)) + '</i></button>').join('') +
    '</div>' +
    '<div class="list" id="rlist">' + S.reciters.map(r =>
      '<div class="row ' + (r.id === S.reciterId ? 'playing' : '') + '" role="button" tabindex="0" data-act="pick-rid" data-id="' + r.id +
        '" data-name="' + r.name.replace(/"/g, '') + '" data-fams="' + reciterFamilies(r).join(' ') + '">' +
      '<span class="medal"><span>' + (r.letter || r.name.charAt(0)) + '</span></span>' +
      '<span class="row-body"><span class="row-title">' + r.name + '</span>' +
      '<span class="row-sub">' + reciterSub(r) + '</span></span>' +
      '<span class="row-act">' + IC.chev + '</span></div>').join('') +
    '<div class="empty" id="rEmpty" style="display:none"><p>لا يوجد قارئ بهذا الاسم</p></div>' +
    '</div></main>';
  const inp = $('#rq');
  if (inp) {
    inp.addEventListener('input', () => { S.q = inp.value; filterReciterRows(); });
  }
  filterReciterRows();
}

function renderFavs() {
  document.title = 'المفضلة — القرآن الكريم';
  const favs = S.favs.map(n => S.surahs[n - 1]).filter(Boolean);
  $('#app').innerHTML = topbar('المفضلة') + '<main class="wrap appear">' +
    (favs.length
      ? '<div class="list">' + favs.map(surahRow).join('') + '</div>'
      : '<div class="empty">' + IC.star + '<p>لا توجد سور في المفضلة بعد.<br>افتح أي سورة واضغط النجمة لحفظها هنا.</p></div>') +
    '</main>';
}

let renderToken = 0;
async function renderSurah(n) {
  const token = ++renderToken;
  const s = S.surahs[n - 1];
  if (!s) { location.hash = '#/surahs'; return; }
  document.title = 'سورة ' + s.name;
  S.view = 'surah';
  S.curSurahView = n;
  const fav = S.favs.includes(n);
  $('#app').innerHTML = topbar('سورة ' + s.name, {
    back: true,
    right: '<button class="icon-btn ' + (fav ? 'on' : '') + '" data-act="fav" data-n="' + n + '" aria-label="المفضلة">' + (fav ? IC.starOn : IC.star) + '</button>'
  }) +
    '<main class="wrap reader appear">' +
    '<div class="surah-head"><div class="sh-orn">۞</div><h1 class="sh-name">' + s.name + '</h1>' +
    '<div class="sh-meta">' + s.type + ' · ' + ar(s.ayahs) + ' ' + ayahWord(s.ayahs) + '</div>' +
    '<div class="sh-actions">' +
    '<button class="btn-primary" data-act="play" data-n="' + n + '">' + IC.play + ' استمع للسورة</button>' +
    '<button class="btn-ghost" data-act="font" data-d="1" aria-label="تكبير الخط">أ+</button>' +
    '<button class="btn-ghost" data-act="font" data-d="-1" aria-label="تصغير الخط">أ−</button>' +
    '</div></div>' +
    (n === 1 || n === 9 ? '' : '<div class="bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>') +
    '<article class="quran-text" id="qtext"><div class="skel" style="height:180px;border-radius:14px"></div></article>' +
    '<nav class="surah-nav">' +
    '<button ' + (n <= 1 ? 'disabled' : '') + ' data-act="open-surah" data-n="' + (n - 1) + '">' + IC.back + '<span>السابقة<b>' + (n > 1 ? surahName(n - 1) : '—') + '</b></span></button>' +
    '<button ' + (n >= 114 ? 'disabled' : '') + ' data-act="open-surah" data-n="' + (n + 1) + '"><span>التالية<b>' + (n < 114 ? surahName(n + 1) : '—') + '</b></span><span style="transform:rotate(180deg)">' + IC.back + '</span></button>' +
    '</nav></main>';
  document.documentElement.style.setProperty('--qfs', S.qfs + 'px');

  try {
    const ayahs = await getQuran(n);
    if (token !== renderToken) return;
    const el = $('#qtext');
    if (!el) return;
    el.innerHTML = ayahs.map((t, i) =>
      '<span class="ay" id="ay-' + (i + 1) + '">' + t + ' <span class="ay-n">۝' + ar(i + 1) + '</span></span> ').join('');
    S.ayEls = $$('.ay', el);
    if (S.scrollToAy) {
      const target = $('#ay-' + S.scrollToAy);
      S.scrollToAy = null;
      if (target) setTimeout(() => target.scrollIntoView({ block: 'center' }), 60);
    }
  } catch (e) {
    const el = $('#qtext');
    if (el) el.innerHTML = '<div class="empty"><p>تعذر تحميل نص السورة. تحقق من الاتصال ثم أعد المحاولة.</p></div>';
  }
  S.last = { n: n, ay: 1, ts: Date.now() };
  LS.set('last', S.last);
}

function renderPrayer() {
  document.title = 'المواقيت — القرآن الكريم';
  const pd = prayerData();
  if (!pd) { $('#app').innerHTML = topbar('المواقيت', { back: true }) + '<main class="wrap"></main>'; return; }
  const order = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const city = pd.city;
  $('#app').innerHTML = topbar('المواقيت', { back: true }) + '<main class="wrap appear">' +
    '<div class="phero"><div class="ph-label">الصلاة القادمة</div>' +
    '<div class="ph-name">' + P_NAMES[pd.next] + '</div>' +
    '<div class="ph-time">' + (pd.at ? clock(pd.at) : '') + ' · ' + city.n + '</div>' +
    '<div class="ph-count" id="pcount">' + countdownText(pd.at) + '</div></div>' +
    '<div class="plist">' + order.map(k =>
      '<div class="prow ' + (k === pd.next ? 'next' : '') + '"><span class="pr-n">' + P_NAMES[k] + '</span><span class="pr-t">' + clock(pd.t[k]) + '</span></div>').join('') +
    '<div class="prow"><span class="pr-n">اتجاه القبلة</span><span class="pr-t">' + ar(Math.round(pd.qibla)) + '° من الشمال</span></div>' +
    '</div>' +
    '<div class="sec" style="margin-top:22px"><div class="sec-head"><h2>المدينة</h2></div>' +
    '<select class="city-select" id="citySel">' + S.cities.map((c, i) =>
      '<option value="' + i + '" ' + (c.n === city.n ? 'selected' : '') + '>' + c.n + '</option>').join('') + '</select>' +
    '<div class="foot">تُحسب المواقيت محليًا على جهازك دون إرسال موقعك</div></div>' +
    '</main>';
  $('#citySel').addEventListener('change', e => {
    S.cityIdx = +e.target.value; LS.set('cityIdx', S.cityIdx);
    renderPrayer(); startPTimer();
  });
  startPTimer();
}

/* ============ router ============ */
function parseHash() {
  const h = location.hash.replace(/^#\/?/, '');
  if (!h) return { v: 'home' };
  const p = h.split('/');
  if (p[0] === 'surah' && p[1]) return { v: 'surah', n: +p[1] };
  if (['surahs', 'reciters', 'favs', 'prayer'].includes(p[0])) return { v: p[0] };
  return { v: 'home' };
}
function setTab(v) {
  const map = { home: 'home', surah: 'surahs', surahs: 'surahs', reciters: 'reciters', favs: 'favs', prayer: 'home' };
  $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === map[v]));
}
async function route() {
  const r = parseHash();
  S.view = r.v;
  setTab(r.v);
  if (r.v === 'home') renderHome();
  else if (r.v === 'surahs') renderSurahs();
  else if (r.v === 'reciters') renderReciters();
  else if (r.v === 'favs') renderFavs();
  else if (r.v === 'prayer') renderPrayer();
  else if (r.v === 'surah') await renderSurah(r.n);
  if (r.v !== 'surah' || !S.scrollToAy) window.scrollTo(0, 0);
  $$('.row').forEach(row => row.classList.toggle('playing', +row.dataset.n === S.curSurah));
}
window.addEventListener('hashchange', route);

/* ============ scroll tracking ============ */
let scrollT = null;
window.addEventListener('scroll', () => {
  if (S.view !== 'surah' || !S.ayEls) return;
  clearTimeout(scrollT);
  scrollT = setTimeout(() => {
    const top = 130;
    let idx = 1;
    for (let i = 0; i < S.ayEls.length; i++) {
      const b = S.ayEls[i].getBoundingClientRect();
      if (b.bottom > top) { idx = i + 1; break; }
    }
    if (!S.last || S.last.n !== S.curSurahView || S.last.ay !== idx) {
      S.last = { n: S.curSurahView, ay: idx, ts: Date.now() };
      LS.set('last', S.last);
    }
  }, 350);
}, { passive: true });

/* ============ events ============ */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const a = t.dataset.act;
  if (a === 'tab') { location.hash = t.dataset.tab === 'home' ? '#/' : '#/' + t.dataset.tab; }
  else if (a === 'theme') { applyTheme(S.theme === 'dark' ? 'light' : 'dark'); route(); }
  else if (a === 'back') { if (history.length > 1) history.back(); else location.hash = '#/'; }
  else if (a === 'open-surah') { location.hash = '#/surah/' + t.dataset.n; }
  else if (a === 'play') { e.stopPropagation(); playSurah(+t.dataset.n); }
  else if (a === 'continue') {
    if (!S.last) return;
    S.scrollToAy = S.last.ay || null;
    location.hash = '#/surah/' + S.last.n;
    if (parseHash().v === 'surah' && parseHash().n === S.last.n) route();
  }
  else if (a === 'fav') {
    const n = +t.dataset.n;
    const i = S.favs.indexOf(n);
    if (i >= 0) { S.favs.splice(i, 1); toast('أُزيلت من المفضلة'); }
    else { S.favs.push(n); toast('أُضيفت إلى المفضلة'); }
    LS.set('favs', S.favs);
    t.classList.toggle('on', S.favs.includes(n));
    t.innerHTML = S.favs.includes(n) ? IC.starOn : IC.star;
  }
  else if (a === 'font') {
    S.qfs = Math.min(40, Math.max(20, S.qfs + (+t.dataset.d) * 2));
    LS.set('qfs', S.qfs);
    document.documentElement.style.setProperty('--qfs', S.qfs + 'px');
    toast('حجم الخط: ' + ar(S.qfs));
  }
  else if (a === 'filter') { S.filter = t.dataset.f; renderSurahs(); }
  else if (a === 'rifilter') { S.rif = t.dataset.f; renderReciters(); }
  else if (a === 'pick-rid') {
    const id = +t.dataset.id;
    const r = S.reciters.find(x => x.id === id);
    if (!r) return;
    if (r.m.length > 1) { openReciterPicker(id); return; }
    chooseReciter(id, r.m[0].id);
  }
  else if (a === 'pick-mid') {
    e.stopPropagation();
    chooseReciter(+t.dataset.id, +t.dataset.mid);
  }
  else if (a === 'toggle-play') { e.stopPropagation(); togglePlay(); }
  else if (a === 'next') { e.stopPropagation(); stepSurah(1); }
  else if (a === 'prev') { e.stopPropagation(); stepSurah(-1); }
  else if (a === 'open-player') { e.stopPropagation(); openPlayer(); }
  else if (a === 'close-panel') { closePanel(); }
  else if (a === 'pick-reciter') { openReciterPicker(); }
  else if (a === 'speed') {
    S.speed = +t.dataset.v; LS.set('speed', S.speed);
    audio.playbackRate = S.speed;
    $$('.speeds button').forEach(b => b.classList.toggle('on', +b.dataset.v === S.speed));
  }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const t = e.target.closest('[data-act][role="button"]');
  if (t) { e.preventDefault(); t.click(); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'seek') {
    const d = audio.duration;
    if (!d) return;
    e.target.dataset.drag = '1';
    const tc = $('#tCur');
    if (tc) tc.textContent = fmt(+e.target.value / 1000 * d);
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'seek') {
    const d = audio.duration;
    if (d) audio.currentTime = +e.target.value / 1000 * d;
    delete e.target.dataset.drag;
  }
});
window.addEventListener('scroll', () => {
  const tb = $('#topbar');
  if (tb) tb.classList.toggle('stuck', window.scrollY > 4);
}, { passive: true });

/* ============ boot ============ */
async function boot() {
  initTheme();
  document.documentElement.style.setProperty('--qfs', S.qfs + 'px');
  try {
    const [surahs, reciters, cities] = await Promise.all([
      getJSON('data/surahs.json'), getJSON('data/reciters.json'), getJSON('data/cities.json')
    ]);
    S.surahs = surahs; S.reciters = reciters; S.cities = cities;
  } catch (e) {
    $('#app').innerHTML = '<div class="empty" style="padding-top:80px"><p>تعذر تحميل البيانات.<br>تحقق من الاتصال ثم أعد تحميل الصفحة.</p></div>';
    return;
  }
  if (!S.reciters.find(r => r.id === S.reciterId)) S.reciterId = 76;
  await route();
  renderMini();
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
boot();
