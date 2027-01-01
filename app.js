// Maritime Career web prototipi: tek sayfa, vanilla JavaScript, veriler tarayıcıda (localStorage).
(function () {
  'use strict';
  const STORE_KEY = 'maritimeCareer.v1';
  const $app = document.getElementById('app');
  const $title = document.getElementById('page-title');
  const $back = document.getElementById('back-btn');
  const $badge = document.getElementById('notif-badge');
  const $tabbar = document.getElementById('tabbar');

  // ---------- İkonlar (çizgi SVG) ----------
  const ICON_PATHS = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    ship: '<path d="M3 17l2 4h14l2-4M5 17V9h14v8M9 9V5h6v4"/>',
    helmet: '<path d="M2.5 17.5h19v2h-19z"/><path d="M4.5 17.5C4.5 11.5 7.8 7 12 7s7.5 4.5 7.5 10.5"/><path d="M10.5 7.2V5h3v2.2M12 7v5"/>',
    wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><path d="M16 14.5h.01"/>',
    chart: '<path d="M21 12a9 9 0 1 1-9-9v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    fwd: '<path d="M9 18l6-6-6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    cv: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M9 8h3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    anchor: '<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M5 13a7 7 0 0 0 14 0M8 11h8"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    share: '<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
    dl: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/>',
    propeller: '<circle cx="12" cy="13" r="3"/><path d="M14.17 10.5c.72-1.54 1.16-3.04 1.3-4.51.22-1.63-.76-2.99-3.47-2.99s-3.69 1.36-3.47 2.99c.15 1.47.58 2.97 1.3 4.51"/><path d="M13.17 16.75c.97 1.4 2.06 2.52 3.26 3.39 1.3 1 2.97.83 4.32-1.51 1.35-2.35.67-3.88-.85-4.5-1.35-.61-2.87-.99-4.56-1.13"/><path d="M8.66 13c-1.69.14-3.21.52-4.56 1.13-1.52.62-2.2 2.15-.85 4.5 1.35 2.34 3.02 2.51 4.32 1.51 1.2-.86 2.29-1.99 3.26-3.39"/>',
    ripple: '<path d="M3 7c3-2 6-2 9 0s6 2 9 0"/><path d="M3 12c3-2 6-2 9 0s6 2 9 0"/><path d="M3 17c3-2 6-2 9 0s6 2 9 0"/>',
    wind: '<path d="M5 8h8.5a2.5 2.5 0 1 0-2.34-3.24"/><path d="M3 12h15.5a2.5 2.5 0 1 1-2.34 3.24"/><path d="M4 16h5.5a2.5 2.5 0 1 1-2.34 3.24"/>',
    temp: '<path d="M10 13.5a4 4 0 1 0 4 0V5a2 2 0 0 0-4 0v8.5"/><path d="M10 9h4"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'
  };
  const icon = (n, extra) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${extra || ''}>${ICON_PATHS[n] || ''}</svg>`;
  document.getElementById('back-btn').innerHTML = icon('back');
  document.getElementById('back-btn').setAttribute('aria-label', t('Geri'));
  document.getElementById('bell').setAttribute('aria-label', t('Hatırlatmalar'));
  document.getElementById('tabbar').setAttribute('aria-label', t('Ana menü'));
  document.getElementById('bell').insertAdjacentHTML('afterbegin', icon('bell'));

  // ---------- Veri katmanı ----------
  function emptyDb() {
    const s = {};
    Object.keys(SECTIONS).forEach(k => { s[k] = []; });
    return { version: 1, sections: s, coverLetters: [], settings: { remindDays: 60 } };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return emptyDb();
      const db = JSON.parse(raw);
      const base = emptyDb();
      db.sections = Object.assign(base.sections, db.sections || {});
      Object.keys(db.sections).forEach(k => { if (!SECTIONS[k]) delete db.sections[k]; });
      db.settings = Object.assign(base.settings, db.settings || {});
      db.coverLetters = db.coverLetters || [];
      return db;
    } catch (e) {
      console.error(e);
      return emptyDb();
    }
  }
  let db = load();
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(db)); updateBadge(); window.dispatchEvent(new Event('mc-saved')); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  // ---------- Yardımcılar ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DAY = 86400000;
  function parseDate(s) { if (!s) return null; const d = new Date(s + 'T00:00:00'); return isNaN(d) ? null : d; }
  function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function fmt(s) { const d = parseDate(s); if (!d) return ''; return String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear(); }
  function daysBetween(a, b) { return Math.round((b - a) / DAY); }
  // Süre: tek sözleşmede takvim ayları (ayların gerçek gün sayısı); toplamlarda artan günler ortalama ay uzunluğuyla (365,2425 / 12) aya çevrilir.
  const AVG_MONTH = 365.2425 / 12;
  function calSpan(s, e) {   // s ve e dahil
    if (!s || !e || e < s) return { mo: 0, d: 0, days: 0 };
    const end = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 1);
    const at = n => { const y = s.getFullYear(), m = s.getMonth() + n, last = new Date(y, m + 1, 0).getDate(); return new Date(y, m, Math.min(s.getDate(), last)); };
    let mo = (end.getFullYear() - s.getFullYear()) * 12 + end.getMonth() - s.getMonth();
    while (mo > 0 && at(mo) > end) mo--;
    return { mo, d: daysBetween(at(mo), end), days: daysBetween(s, end) };
  }
  function addSpan(a, b) { return { mo: a.mo + b.mo, d: a.d + b.d, days: a.days + b.days }; }
  function normSpan(x) {
    if (typeof x === 'number') x = { mo: 0, d: Math.max(0, x), days: Math.max(0, x) };
    const extra = Math.floor(x.d / AVG_MONTH);
    return { mo: x.mo + extra, d: x.d - Math.round(extra * AVG_MONTH), days: x.days };
  }
  function daysText(x, lang) { const n = typeof x === 'number' ? x : x.days; return n + ' ' + ((lang || LANG) === 'en' ? (n === 1 ? 'day' : 'days') : 'gün'); }
  function durationText(x, lang) {
    const sp = normSpan(x);
    const y = Math.floor(sp.mo / 12), m = sp.mo % 12, d = sp.d;
    const en = (lang || LANG) === 'en';
    const u = (n, tr, one, many) => n + ' ' + (en ? (n === 1 ? one : many) : tr);
    const parts = [];
    if (y) parts.push(u(y, 'yıl', 'year', 'years'));
    if (m) parts.push(u(m, 'ay', 'month', 'months'));
    if (d || !parts.length) parts.push(u(d, 'gün', 'day', 'days'));
    return parts.join(' ');
  }
  function optsOf(f) { return typeof f.opts === 'string' ? (MD[f.opts] || []) : (f.opts || []); }

  // Bitiş durumu: süresi geçti / yaklaşıyor / geçerli
  function expiryState(sec, rec) {
    if (!sec.expiry) return null;
    if (sec.nonExpiring && rec[sec.nonExpiring]) return { cls: 'ok', text: t('Süresiz') };
    const end = parseDate(rec[sec.expiry]);
    if (!end) return null;
    const left = daysBetween(today(), end);
    // Biten sözleşme bir uyarı değil, tamamlanmış hizmettir
    if (sec.futureOnly && left < 0) return { cls: 'ok', text: t('Tamamlandı'), left };
    const remind = Number(rec.remindDays || db.settings.remindDays || 60);
    if (left < 0) return { cls: 'bad', text: t('{n} gün önce bitti', { n: Math.abs(left) }), left };
    if (left <= remind) return { cls: 'warn', text: left === 0 ? t('Bugün bitiyor') : t('{n} gün kaldı', { n: left }), left };
    return { cls: 'ok', text: t('{d} tarihine kadar', { d: fmt(rec[sec.expiry]) }), left };
  }
  function alerts() {
    const out = [];
    Object.entries(SECTIONS).forEach(([key, sec]) => {
      if (!sec.expiry) return;
      db.sections[key].forEach(rec => {
        // Halen devam eden sözleşmede bitiş boşsa uyarı yok
        const st = expiryState(sec, rec);
        if (st && (st.cls === 'warn' || st.cls === 'bad')) out.push({ key, sec, rec, st });
      });
    });
    return out.sort((a, b) => a.st.left - b.st.left);
  }
  // Maaş günü: her ayın seçilen günü geldiyse ve o ay kontrata gelir girilmediyse uyarı
  function payAlerts() {
    const now = today(), ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return (db.sections.contract || []).filter(c => {
      if (!c.payDay) return false;
      const st = parseDate(c.startDate), en = parseDate(c.endDate);
      if (!st || st > now || (en && en < now)) return false;
      if (now.getDate() < Math.min(Number(c.payDay), dim)) return false;
      return !(db.sections.payment || []).some(p => p.contractId === c.id && String(p.date || '').slice(0, 7) === ym);
    });
  }
  const isoD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // Ayın belli günü (ay kısaysa son güne çekilir)
  const dayOf = (y, m, d) => new Date(y, m, Math.min(Number(d), new Date(y, m + 1, 0).getDate()));
  // Hesap bakiyesi (tüm kontratlar), istenirse belli bir tarihe kadar
  function accBal(id, upTo) {
    const ok = r => !upTo || (r.date || '') <= upTo;
    const fs = (db.fin || {});
    let b = 0;
    (db.sections.payment || []).forEach(r => { if (r.accountId === id && ok(r)) b += r.amount || 0; });
    (db.sections.expense || []).forEach(r => { if (r.accountId === id && ok(r)) b -= r.amount || 0; });
    (fs.transfers || []).forEach(r => { if (!ok(r)) return; if (r.from === id) b -= r.amount || 0; if (r.to === id) b += r.toAmount || 0; });
    return b;
  }
  // Kredi kartı: son kesimdeki borç, kesimden sonra yapılan ödemeler düşülür
  function cardInfo(a) {
    if (!a || a.type !== 'card' || !a.cutDay) return null;
    const now = today();
    let cut = dayOf(now.getFullYear(), now.getMonth(), a.cutDay);
    if (cut > now) cut = dayOf(now.getFullYear(), now.getMonth() - 1, a.cutDay);
    const cutS = isoD(cut);
    const debt = Math.max(0, -accBal(a.id, cutS));
    const paid = ((db.fin || {}).transfers || []).filter(r => r.to === a.id && (r.date || '') > cutS).reduce((x, r) => x + (r.toAmount || 0), 0)
      + (db.sections.payment || []).filter(r => r.accountId === a.id && (r.date || '') > cutS).reduce((x, r) => x + (r.amount || 0), 0);
    const due = Math.max(0, debt - paid);
    const dd = a.dueDay ? (Number(a.dueDay) > Number(a.cutDay) ? dayOf(cut.getFullYear(), cut.getMonth(), a.dueDay) : dayOf(cut.getFullYear(), cut.getMonth() + 1, a.dueDay)) : null;
    return { due, dueDate: dd ? isoD(dd) : '', cut: cutS };
  }
  function cardAlerts() {
    const now = isoD(today());
    return (((db.fin || {}).accounts) || []).map(a => ({ a, i: cardInfo(a) })).filter(x => x.i && x.i.due > 0 && x.i.dueDate && now >= x.i.dueDate);
  }
  // Tekrarlayan giderler: her ay aynı gün bekleyen kayıt olarak düşer
  // Günü gelmiş tekrarlayan giderler; key verilirse o dönemin ileri tarihli olanları da eklenir
  function recurPending(key, cut) {
    const now = isoD(today()), out = [];
    (((db.fin || {}).recurring) || []).forEach(r => {
      const st = parseDate(r.start); if (!st) return;
      for (let k = 1; k < 600; k++) {
        if (r.count && k >= r.count) break;
        const d = isoD(dayOf(st.getFullYear(), st.getMonth() + k, r.day || st.getDate()));
        const fut = d > now;
        if (fut && (!key || pkey(d, cut) > key)) break;
        if ((!fut || pkey(d, cut) === key) && !(r.handled || []).includes(d)) out.push({ r, date: d });
      }
    });
    return out.sort((a, b) => a.date.localeCompare(b.date));
  }
  function payNotify() {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const now = today(), ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    db.settings = db.settings || {}; db.settings.payNotified = db.settings.payNotified || {};
    payAlerts().forEach(c => {
      if (db.settings.payNotified[c.id] === ym) return;
      db.settings.payNotified[c.id] = ym;
      localStorage.setItem(STORE_KEY, JSON.stringify(db));
      const body = `${c.vesselName || ''} · ${t('Bu ay gelir girilmedi')}`;
      navigator.serviceWorker && navigator.serviceWorker.ready ? navigator.serviceWorker.ready.then(r => r.showNotification('Maritime Career', { body, icon: 'icons/icon-192.png', tag: 'pay-' + c.id })).catch(() => {}) : new Notification('Maritime Career', { body });
    });
    cardAlerts().forEach(({ a, i }) => {
      const k = 'card-' + a.id;
      if (db.settings.payNotified[k] === i.dueDate) return;
      db.settings.payNotified[k] = i.dueDate;
      localStorage.setItem(STORE_KEY, JSON.stringify(db));
      const body = `${a.name} · ${t('Kart ekstresi')} ${money2(i.due, a.cur)}`;
      navigator.serviceWorker && navigator.serviceWorker.ready ? navigator.serviceWorker.ready.then(r => r.showNotification('Maritime Career', { body, icon: 'icons/icon-192.png', tag: k })).catch(() => {}) : new Notification('Maritime Career', { body });
    });
  }
  const finAlertCount = () => payAlerts().length + cardAlerts().length + recurPending().length;
  function updateBadge() {
    const n = alerts().length + finAlertCount();
    $badge.hidden = n === 0;
    document.getElementById('bell').setAttribute('aria-label', n ? t('Hatırlatmalar, {n} uyarı', { n }) : t('Hatırlatmalar'));
  }

  // ---------- Yönlendirme ----------
  const routes = [
    [/^$/, home],
    [/^g\/(\w+)$/, groupPage],
    [/^s\/(\w+)$/, sectionPage],
    [/^s\/(\w+)\/(new|[\w-]+)$/, formPage],
    [/^analiz$/, analysisPage],
    [/^hareketler$/, movesPage],
    [/^finans$/, financePage],
    [/^cv$/, cvPage],
    [/^onyazi$/, coverPage],
    [/^bildirimler$/, alertsPage],
    [/^ayarlar$/, settingsPage],
    [/^giris$/, loginPage]
  ];
  // ---------- Oturum (Firebase ile giriş ya da misafir) ----------
  const GUEST_KEY = 'mc.guest';
  const auth = () => window.MCAuth || { ready: false, configured: false, user: null };
  let authTimedOut = false;
  setTimeout(() => { authTimedOut = true; if (!auth().ready) render(); }, 5000);
  localStorage.removeItem(GUEST_KEY); // misafir modu kaldırıldı
  window.addEventListener('mc-auth', () => render());
  // İnternet yoksa yalnızca logo görünür; bağlantı gelince kaldığı yerden devam eder
  window.addEventListener('offline', () => render());
  window.addEventListener('online', () => {
    const A = auth();
    if (A.loadFailed || (!A.ready && !A.configured)) location.reload();
    else render();
  });
  const authReady = () => auth().ready || authTimedOut;
  const hasSession = () => !!auth().user;
  function splash() {
    setHeader('Maritime Career', false);
    document.body.classList.add('is-auth');
    $tabbar.hidden = true;
    $app.innerHTML = `<div class="splash" role="img" aria-label="Maritime Career"><span class="mark logo">${icon('anchor')}</span></div>`;
  }
  function go(path) { location.hash = '#/' + path; }
  function render() {
    closePicker(true);
    const path = location.hash.replace(/^#\/?/, '');
    if (!navigator.onLine) return splash();
    if (path !== 'giris' && !hasSession()) {
      if (!authReady()) return splash();
      return go('giris');
    }
    if (path === 'giris' && auth().user) return go('');
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) { window.scrollTo(0, 0); document.body.classList.remove('sheet-open', 'sheet-up', 'peek-open'); fn(...m.slice(1)); return; }
    }
    go('');
  }
  window.addEventListener('hashchange', render);
  $back.addEventListener('click', () => document.getElementById('picker') ? closePicker() : document.getElementById('sheet') ? closeSheet() : (history.length > 1 ? history.back() : go('')));
  const TABS = [
    { href: '', icon: 'home', label: t('Ana sayfa'), match: p => p === '' },

  ];
  function setHeader(title, showBack) {
    const path = location.hash.replace(/^#\/?/, '');
    $title.textContent = title; $back.hidden = !showBack;
    document.title = (path === '' ? '' : title + ' · ') + 'Maritime Career';
    document.body.classList.toggle('is-home', path === '');
    document.body.classList.toggle('is-auth', path === 'giris');
    const tabPath = path.replace(/^(s\/\w+)\/[\w-]+$/, '$1'); // ekleme/düzenleme sayfası, bağlı olduğu listenin sekmesini gösterir
    $tabbar.hidden = path === 'giris';
    $tabbar.innerHTML = TABS.map(t => { const on = t.match(tabPath); return `<a href="#/${t.href}" class="tab-home${on ? ' on' : ''}"${on ? ' aria-current="page"' : ''} aria-label="${t.label}">${icon(t.icon)}</a>`; }).join('');
  }

  // ---------- Ekranlar ----------
  // Ana sayfada adın altında gösterilen en son yeterlik (veriliş tarihi en yeni olan; tarih yoksa en son eklenen).
  function latestSufficiency() {
    const list = (db.sections.sufficiency || []).filter(r => r.sufficiencyName);
    if (!list.length) return '';
    let best = null, bestI = -1;
    list.forEach((r, i) => {
      const d = r.startDate || '';
      if (!best || d > (best.startDate || '') || (d === (best.startDate || '') && i > bestI)) { best = r; bestI = i; }
    });
    return best.sufficiencyName;
  }
  function durationParts(days) {
    const t = durationText(days).split(' ');
    if (t.length <= 2) return [t.join(' '), ''];
    return [t.slice(0, t.length - 2).join(' '), t.slice(-2).join(' ')];
  }

  function home() {
    setHeader('Maritime Career', false);
    const p = db.sections.personal[0];
    const a = alerts(), nAl = a.length + finAlertCount();
    setTimeout(payNotify, 0);
    const seaDays = totalSeaSpan();
    const contracts = sorted('contract');
    const u = auth().user;
    const displayName = p ? p.name + ' ' + p.surname : (u && u.name) || '';
    const initials = displayName ? displayName.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() : '';
    const [big, rest] = durationParts(seaDays);
    const docCount = GROUPS.belgeler.sections.reduce((t, k) => t + db.sections[k].length, 0);
    const docWarn = a.filter(x => GROUPS.belgeler.sections.includes(x.key)).length;
    const genelCount = GROUPS.genel.sections.reduce((t, k) => t + db.sections[k].length, 0);
    const last = contracts[0];
    const suff = latestSufficiency();
    $app.innerHTML = `
      <div class="home-fix">
      <section class="hero">
        <div class="hero-top">
          <a href="#/g/genel" class="who" aria-label="${t('Profil')}">
            ${u && u.photo ? `<img class="mark photo" src="${esc(u.photo)}" alt="" referrerpolicy="no-referrer">` : `<span class="mark">${initials ? esc(initials) : icon('anchor')}</span>`}
            <span class="who-t"><b>${displayName ? esc(displayName) : 'Maritime Career'}</b>${suff ? `<small>${esc(suff)}</small>` : ''}</span>
          </a>
          <span class="hero-acts"><a href="#/ayarlar" class="icon-btn dark" aria-label="${t('Ayarlar')}">${icon('gear')}</a><a href="#/bildirimler" class="icon-btn dark" aria-label="${nAl ? t('Hatırlatmalar, {n} uyarı', { n: nAl }) : t('Hatırlatmalar')}">${icon('bell')}${nAl ? `<span class="count">${nAl}</span>` : ''}</a></span>
        </div>
        ${contracts.length ? `<p class="sea" id="seaLine">${esc(big)}${rest ? ` <span>${esc(rest)}</span>` : ''}</p><p class="sea-days">${esc(daysText(seaDays))}</p>
        <p class="hero-sub">${t('{n} sözleşme', { n: contracts.length })}<span id="heroPlaces"></span></p>` : ''}
      </section>
      <section class="float-card">
        ${a.length ? `<div class="fc-head"><a href="#/bildirimler">${t('Tümü')}</a></div>` : ''}
        ${a.length ? a.slice(0, 3).map(x => `
          <a class="alert-row" href="#/s/${x.key}/${x.rec.id}">
            <span class="flag ${x.st.cls}"></span>
            <span class="ar-t"><b>${esc(x.sec.summary(x.rec))}</b><small>${fmt(x.rec[x.sec.expiry])}${x.st.cls === 'bad' ? t(' · süresi doldu') : ''}</small></span>
            <span class="pill ${x.st.cls}">${x.st.cls === 'bad' ? t('{n} gün geçti', { n: Math.abs(x.st.left) }) : t('{n} gün', { n: x.st.left })}</span>
          </a>`).join('') : `<p class="muted small" style="margin:0">${docCount ? t('Tüm belgelerin geçerli.') : t('Henüz belge yok.')}</p>`}
      </section>
      </div>
      <div class="tiles">
        ${tile('#/g/genel', 'user', t('Profil'), genelCount ? t('Kişisel, eğitim, dil') : t('Henüz eklenmedi'))}
        ${tile('#/g/belgeler', 'doc', t('Belgeler'), docCount ? t('{n} belge', { n: docCount }) + (docWarn ? t(' · {n} uyarı', { n: docWarn }) : '') : t('Henüz belge yok'))}
        ${tile('#/g/sozlesme', 'helmet', t('Deniz hizmeti'), last ? t('Son: {v}', { v: last.vesselName }) : t('Henüz sözleşme yok'))}
        ${tile('#/finans', 'wallet', t('Finans'), t('Maaş, harcama'))}
        ${tile('#/analiz', 'chart', t('Analiz'), t('Rütbe, gemi tipi'))}
        ${tile('#/hareketler', 'globe', t('Koleksiyon'), t('Ülke, liman'))}
      </div>
    `;
    fitLine(document.getElementById('seaLine'));
    homePlaces(document.getElementById('heroPlaces'));
  }
  // Toplam deniz hizmeti tek satıra sığana kadar yazı küçülür
  function fitLine(el) {
    if (!el) return;
    let size = 24;
    el.style.fontSize = size + 'px';
    while (el.scrollWidth > el.clientWidth && size > 14) el.style.fontSize = (--size) + 'px';
  }
  // Ana sayfa: tüm kontratlardaki ülke ve liman adedi (Koleksiyon'daki Tümü ile aynı sayım, tam veri)
  async function homePlaces(el) {
    if (!el) return;
    const cc = new Set(), ports = new Set();
    await Promise.all(movesContracts().map(async c => {
      const imo = String(c.imoNumber || '').replace(/\D/g, '');
      if (imo.length !== 7) return;
      try {
        const r = await fetch('moves/' + imo + '.json', { cache: 'no-cache' });
        if (!r.ok) return;
        const m = movesFor(c, await r.json(), true);
        if (m) { m.ccList.forEach(([k]) => cc.add(k)); m.portList.forEach(([k]) => ports.add(k)); }
      } catch (e) { /* veri yoksa sayılmaz */ }
    }));
    if (el.isConnected) el.textContent = ' · ' + t('{c} ülke · {p} liman', { c: cc.size, p: ports.size });
  }
  function tile(href, ic, title, meta) {
    return `<a class="tile" href="${href}">${icon(ic)}<span><b>${esc(title)}</b><small>${esc(meta)}</small></span></a>`;
  }
  function card(href, ic, title, desc, meta) {
    return `<a class="card" href="${href}"><span class="card-icon">${icon(ic)}</span><span class="card-body"><b>${esc(title)}</b><small>${esc(desc)}</small>${meta ? `<em>${esc(meta)}</em>` : ''}</span></a>`;
  }
  function countGroup(k) { const n = GROUPS[k].sections.reduce((s, x) => s + db.sections[x].length, 0); return n ? t('{n} kayıt', { n }) : t('Henüz kayıt yok'); }
  function isEmpty() { return Object.values(db.sections).every(a => a.length === 0); }

  function groupPage(gk) {
    const g = GROUPS[gk]; if (!g) return go('');
    setHeader(g.title, true);
    $app.innerHTML = `<div class="list">${g.sections.map(sk => {
      const sec = SECTIONS[sk], items = db.sections[sk];
      const warn = sec.expiry ? items.filter(r => { const s = expiryState(sec, r); return s && s.cls !== 'ok'; }).length : 0;
      const href = sec.single ? (items[0] ? `#/s/${sk}/${items[0].id}` : `#/s/${sk}/new`) : `#/s/${sk}`;
      const meta = sec.single ? (items[0] ? esc(sec.summary(items[0])) || t('Kayıtlı') : t('Eklenmedi')) : (items.length ? t('{n} kayıt', { n: items.length }) : t('Henüz kayıt yok'));
      return `<a class="row" href="${href}"><span><b>${esc(sec.title)}</b><small>${meta}</small></span>${warn ? `<span class="pill warn">${t('{n} uyarı', { n: warn })}</span>` : ''}<span class="chev">›</span></a>`;
    }).join('')}</div>${gk === 'sozlesme' ? `<button type="button" class="btn wide cv-open" id="cvOpen">CV</button>` : ''}`;
    const cb = document.getElementById('cvOpen'); if (cb) cb.onclick = cvSheet;
  }
  // Ücretli geçmiş veri (önizleme): biten kontratlar için veri var/yok ve tahmini fiyat; gerçek veri çekme yok
  const HIST_FROM = '2021-08-10';          // veri kaynağının geçmişi bu tarihe kadar gidiyor
  const HIST_CREDIT_EUR = 199 / 20000;     // Datalastic Starter: €199 / 20.000 kredi
  const HIST_CREDITS_PER_DAY = 2;
  const HIST_MARGIN = 2;                   // kâr çarpanı (yer tutucu)
  function historyRows() {
    const now = today(), from = parseDate(HIST_FROM);
    return sorted('contract').filter(c => { const e = parseDate(c.endDate); return e && e < now; }).map(c => {
      const s = parseDate(c.startDate), e = parseDate(c.endDate);
      const imo = String(c.imoNumber || '').replace(/\D/g, '').length === 7;
      let days = 0, why = '', part = false;
      if (!imo) why = t('IMO eksik');
      else if (!s) why = t('Tarih eksik');
      else if (e < from) why = t('{d} öncesi', { d: fmt(HIST_FROM) });
      else { const a = s < from ? from : s; part = s < from; days = daysBetween(a, e) + 1; }
      return { c, days, why, part };
    });
  }
  const euro = v => (LANG === 'en' ? '€' + v.toFixed(2) : '€' + v.toFixed(2).replace('.', ','));
  function historySheet() {
    const rows = historyRows();
    const total = () => rows.reduce((a, r) => a + (r.days && r.on !== false ? r.days : 0), 0) * HIST_CREDITS_PER_DAY * HIST_CREDIT_EUR * HIST_MARGIN;
    const any = rows.some(r => r.days);
    const list = rows.length ? `<ul class="hist-list">${rows.map((r, i) => `<li><span><b>${esc(r.c.vesselName || '–')}</b><small>${fmt(r.c.startDate)} – ${fmt(r.c.endDate)}</small></span>`
      + (r.days ? `<span class="pill ok">${t('Veri var')}</span><label class="hist-sw"><input type="checkbox" role="switch" data-i="${i}" checked aria-label="${esc(r.c.vesselName || '')}"><i aria-hidden="true"></i></label>${r.part ? `<small class="hist-why">${t('{d} sonrası', { d: fmt(HIST_FROM) })}</small>` : ''}`
        : `<span class="pill">${t('Veri yok')}</span><span></span><small class="hist-why">${esc(r.why)}</small>`) + `</li>`).join('')}</ul>` : `<p class="empty">${t('Biten kontrat yok.')}</p>`;
    showSheet(t('Geçmiş veriler'), `<p class="hist-note">${t('Tüm kontratlarını eksiksiz gir, fiyat buna göre hesaplanır.')}</p>${list}
      ${any ? `<div class="hist-total"><span>${t('Toplam')}</span><b id="histSum">${euro(total())}</b></div><div class="actions"><button type="button" class="btn wide" id="histGo">${t('Kabul et')}</button></div>` : ''}`, sheet => {
      const go = sheet.querySelector('#histGo');
      sheet.querySelectorAll('[data-i]').forEach(x => x.onchange = () => {
        rows[x.dataset.i].on = x.checked;
        const v = total(); sheet.querySelector('#histSum').textContent = euro(v); go.disabled = !v;
      });
      if (go) go.onclick = () => hideSheet(() => toast(t('Önizleme: veriler henüz getirilmiyor')));
    }, true);
  }


  function sorted(sk) {
    const sec = SECTIONS[sk];
    const items = db.sections[sk].slice();
    if (sec.sortBy) items.sort((a, b) => String(a[sec.sortBy] || '').localeCompare(String(b[sec.sortBy] || '')) * (sec.sortDesc ? -1 : 1));
    return items;
  }

  function sectionPage(sk) {
    const sec = SECTIONS[sk]; if (!sec) return go('');
    if (sec.single) { const r = db.sections[sk][0]; return go(`s/${sk}/${r ? r.id : 'new'}`); }
    setHeader(sec.title, true);
    const items = sorted(sk);
    $app.innerHTML = `
      <div class="list">
        ${items.length ? items.map(r => {
          const st = expiryState(sec, r);
          const dateInfo = sk === 'contract' ? `${fmt(r.startDate)} – ${r.endDate ? fmt(r.endDate) : 'devam ediyor'} · ${durationText(contractSpan(r))}` : (sec.dateKey ? fmt(r[sec.dateKey]) : '');
          const dayLine = sk === 'contract' ? `<small class="dd">${esc(daysText(contractSpan(r)))}</small>` : '';
          const sub = [sec.sub ? sec.sub(r) : '', dateInfo].filter(Boolean).join(' · ');
          // Başlık tam genişlikte; durum etiketleri altında, küçük ve sola dayalı
          const pills = (st && sk !== 'contract' ? `<span class="pill ${st.cls}">${esc(st.text)}</span>` : '') + (r.isIncludedInCv === false ? `<span class="pill">${t('CV dışı')}</span>` : '');
          return `<a class="row" href="#/s/${sk}/${r.id}"><span><b>${esc(sec.summary(r) || t('(adsız)'))}</b>${sub ? `<small>${esc(sub)}</small>` : ''}${dayLine}${pills ? `<span class="pills">${pills}</span>` : ''}</span><span class="chev">›</span></a>`;
        }).join('') : `<p class="empty">${t('Henüz kayıt yok.')}</p>`}
      </div>
      <a class="fab" href="#/s/${sk}/new" aria-label="${t('Yeni kayıt')}">${icon('plus')}</a>`;
  }

  function contractOpts() {
    return sorted('contract').map(c => ({ v: c.id, t: `${c.vesselName || '–'} · ${fmt(c.startDate)}` }));
  }
  function vesselNames() {
    return [...new Set(db.sections.contract.map(c => c.vesselName).filter(Boolean))];
  }

  const PICKS = {};
  function setPick(frm, k, v) {
    const el = frm.elements[k]; if (!el) return;
    el.value = v;
    const b = document.getElementById('f_' + k + '_btn'); if (!b) return;
    const p = PICKS[k], o = p && p.opts.find(x => x.v === String(v));
    b.querySelector('span').textContent = o ? o.t : (v || t('Seçiniz'));
    b.classList.toggle('empty', !v);
  }
  function closePicker(instant) {
    const pk = document.getElementById('picker'); if (!pk) return;
    const done = () => document.querySelectorAll('#picker, #pick-bg').forEach(n => n.remove());
    if (instant) return done();
    pk.classList.remove('up'); document.getElementById('pick-bg').classList.remove('up');
    setTimeout(done, 240);
  }
  function openPicker(frm, k) {
    const p = PICKS[k]; if (!p) return;
    closePicker(true);
    const cur = frm.elements[k].value;
    const searchable = p.custom || p.opts.length > 8;
    document.body.insertAdjacentHTML('beforeend', `<div class="pick-bg" id="pick-bg"></div><section class="picker" id="picker" role="dialog" aria-label="${esc(p.label)}">
      <header class="picker-head"><h2>${esc(p.label)}</h2><button type="button" class="icon-btn picker-x" aria-label="${t('Kapat')}">${icon('x')}</button></header>
      ${searchable ? `<input class="picker-search" type="search" placeholder="${p.custom ? t('Ara ya da yaz') : t('Ara')}" autocomplete="off">` : ''}
      <div class="choice picker-list"></div></section>`);
    const pk = document.getElementById('picker'), list = pk.querySelector('.picker-list'), q = pk.querySelector('.picker-search');
    const top = document.querySelector('.topbar'), r = top ? top.getBoundingClientRect() : null;
    pk.style.top = (r && r.height ? r.bottom : 0) + 'px';
    const row = (v, label, on) => `<button type="button" class="choice-row${on ? ' on' : ''}" data-v="${esc(v)}"><span>${esc(label)}</span>${on ? icon('check') : ''}</button>`;
    const render = () => {
      const term = q ? q.value.trim() : '';
      const low = term.toLocaleLowerCase('tr');
      const hits = p.opts.filter(o => !low || o.t.toLocaleLowerCase('tr').includes(low));
      let html = '';
      if (p.custom && term && !p.opts.some(o => o.t.toLocaleLowerCase('tr') === low)) html += row(term, t('"{v}" kullan', { v: term }), false);
      if (!p.req && !term && cur) html += row('', t('Boş bırak'), false);
      html += hits.map(o => row(o.v, o.t, o.v === cur)).join('');
      list.innerHTML = html || `<p class="muted picker-none">${t('Sonuç yok')}</p>`;
      list.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { setPick(frm, k, b.dataset.v); closePicker(); });
    };
    render();
    if (q) { q.oninput = render; q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const first = list.querySelector('[data-v]'); if (first) first.click(); } }; }
    pk.querySelector('.picker-x').onclick = () => closePicker();
    document.getElementById('pick-bg').onclick = () => closePicker();
    const on = list.querySelector('.on'); if (on) on.scrollIntoView({ block: 'center' });
    requestAnimationFrame(() => requestAnimationFrame(() => { pk.classList.add('up'); document.getElementById('pick-bg').classList.add('up'); }));
  }
  function fieldHtml(f, val) {
    const id = 'f_' + f.k;
    const req = f.req ? ' required' : '';
    const label = `<label for="${id}">${esc(f.label)}${f.req ? ' *' : ''}</label>`;
    const hint = f.hint ? `<small class="hint">${esc(f.hint)}</small>` : '';
    if (f.type === 'check') return `<label class="field toggle" for="${id}"><span>${esc(f.label)}</span><input type="checkbox" role="switch" id="${id}" name="${f.k}" ${(f.mask ? Number(val) === 1 : val) ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
    if (f.type === 'photo') return `<div class="field photo-field"><span class="photo-prev" id="${id}_prev">${val ? `<img src="${esc(val)}" alt="">` : icon('user')}</span><input type="hidden" id="${id}" name="${f.k}" value="${esc(val)}"><label class="btn ghost photo-pick">${t('Fotoğraf seç')}<input type="file" accept="image/*" data-photo="${id}" hidden></label>${val ? `<button type="button" class="photo-del" data-photo-del="${id}">${t('Kaldır')}</button>` : ''}</div>`;
    if (f.type === 'textarea') return `<div class="field">${label}<textarea id="${id}" name="${f.k}" rows="5"${req}>${esc(val)}</textarea>${hint}</div>`;
    if (f.type === 'select' || f.type === 'vessel' || f.type === 'contract') {
      // Tarayıcının açılır listesi yerine alttan açılan seçim sayfası (Android hissi)
      const raw = f.type === 'vessel' ? vesselNames() : f.type === 'contract' ? contractOpts() : optsOf(f);
      const opts = raw.map(x => typeof x === 'object' ? { v: String(x.v), t: x.t } : { v: x, t: x });
      PICKS[f.k] = { label: f.label, opts, custom: !!(f.allowCustom || f.type === 'vessel'), req: !!f.req };
      const cur = opts.find(o => o.v === String(val ?? ''));
      const shown = cur ? cur.t : (val ? String(val) : '');
      return `<div class="field">${label}<button type="button" class="pick${shown ? '' : ' empty'}" id="${id}_btn" data-k="${f.k}" aria-haspopup="dialog"><span>${esc(shown || t('Seçiniz'))}</span>${icon('down')}</button><input type="hidden" id="${id}" name="${f.k}" value="${esc(val ?? '')}">${hint}</div>`;
    }
    const type = { date: 'date', number: 'number', email: 'email', tel: 'tel', url: 'url' }[f.type] || 'text';
    const imoBtn = '';
    return `<div class="field">${label}<input type="${type}" id="${id}" name="${f.k}" value="${esc(val)}"${type === 'number' ? ' min="0"' : ''}${req}>${imoBtn}${hint}</div>`;
  }

  function formPage(sk, id) {
    const sec = SECTIONS[sk]; if (!sec) return go('');
    const isNew = id === 'new';
    const rec = isNew ? null : db.sections[sk].find(r => r.id === id);
    if (!isNew && !rec) return go('s/' + sk);
    // Arkada bağlı olduğu sayfa durur; form alttaki menünün arkasından üst çubuğun alt çizgisine kadar kayarak açılır.
    const gk = Object.keys(GROUPS).find(g => GROUPS[g].sections.includes(sk));
    if (sec.single && gk) groupPage(gk); else sectionPage(sk);
    setHeader(isNew ? t('Yeni: {t}', { t: sec.title }) : sec.title, true);
    const u = auth().user;
    const nameParts = u && u.name ? u.name.trim().split(/\s+/) : [];
    const fromAccount = isNew && u ? ({
      personal: { name: nameParts.slice(0, -1).join(' ') || nameParts[0] || '', surname: nameParts.length > 1 ? nameParts[nameParts.length - 1] : '' },
      contact: { email: u.email }
    }[sk] || {}) : {};
    const val = f => {
      if (rec && rec[f.k] !== undefined) return rec[f.k];
      if (fromAccount[f.k]) return fromAccount[f.k];
      if (f.defFromSettings) return db.settings.remindDays;
      return f.def !== undefined ? f.def : '';
    };
    const st = rec ? expiryState(sec, rec) : null;
    $app.insertAdjacentHTML('beforeend', `<div class="sheet-bg"></div><section class="sheet" id="sheet" role="dialog" aria-label="${esc(sec.title)}"><div class="sheet-in">
      ${st ? `<p class="pill big ${st.cls}">${esc(st.text)}</p>` : ''}
      ${sk === 'contract' && rec ? `<p class="muted">${t('Hizmet süresi:')} <b>${durationText(contractSpan(rec))}</b><small class="dd">${esc(daysText(contractSpan(rec)))}</small></p>` : ''}
      ${sk === 'reference' && canPickContact() ? `<button type="button" class="btn ghost pick-contact" id="pickc">${icon('user')}${t('Rehberden seç')}</button>` : ''}
      <form id="frm" class="form" novalidate>
        ${sec.fields.map(f => fieldHtml(f, val(f))).join('')}
        <div class="actions">
          <button class="btn" type="submit">${t('Kaydet')}</button>
          ${rec ? `<button class="btn danger ghost" type="button" id="del">${t('Sil')}</button>` : ''}
        </div>
      </form></div></section>`);
    openSheet();
    const frm = document.getElementById('frm');
    const pickc = document.getElementById('pickc');
    if (pickc) pickc.onclick = () => pickContact(frm);
    frm.querySelectorAll('.pick').forEach(b => b.onclick = () => openPicker(frm, b.dataset.k));
    // CV fotoğrafı: telefonda küçültülüp (en fazla 480 px, JPEG) kayda yazılır
    frm.querySelectorAll('[data-photo]').forEach(inp => inp.onchange = () => {
      const file = inp.files && inp.files[0];
      if (!file) return;
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, 480 / Math.max(img.width, img.height));
        const cv = document.createElement('canvas');
        cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        const data = cv.toDataURL('image/jpeg', 0.85);
        document.getElementById(inp.dataset.photo).value = data;
        document.getElementById(inp.dataset.photo + '_prev').innerHTML = `<img src="${data}" alt="">`;
      };
      img.onerror = () => { URL.revokeObjectURL(url); toast(t('Fotoğraf açılamadı')); };
      img.src = url;
    });
    frm.querySelectorAll('[data-photo-del]').forEach(b => b.onclick = () => {
      document.getElementById(b.dataset.photoDel).value = '';
      document.getElementById(b.dataset.photoDel + '_prev').innerHTML = icon('user');
      b.remove();
    });
    frm.onsubmit = e => {
      e.preventDefault();
      const missing = sec.fields.filter(f => f.req && !String(frm.elements[f.k].value || '').trim());
      if (missing.length) { toast(t('Doldurulması gereken alan: {f}', { f: missing.map(f => f.label).join(', ') })); (document.getElementById('f_' + missing[0].k + '_btn') || frm.elements[missing[0].k]).focus(); return; }
      const out = rec ? Object.assign({}, rec) : { id: uid(), createdAt: Date.now() };
      sec.fields.forEach(f => {
        const el = frm.elements[f.k];
        if (f.type === 'check') out[f.k] = f.mask ? (el.checked ? 1 : 3) : el.checked;
        else if (f.type === 'number' || (f.type === 'select' && f.opts === MASK_OPTS)) out[f.k] = el.value === '' ? null : Number(el.value);
        else out[f.k] = el.value.trim();
      });
      if (sec.nonExpiring && out[sec.nonExpiring]) out[sec.expiry] = '';
      const s = parseDate(out.startDate || out.validFrom), en = parseDate(out.endDate || out.validUntil);
      if (s && en && en < s) { toast(t('Bitiş tarihi başlangıçtan önce olamaz.')); return; }
      if (sk === 'contract' && s) {
        // Aktif (bitmemiş) bir kontratla tarihleri çakışan yeni kontrat kabul edilmez
        const today = parseDate(new Date().toISOString().slice(0, 10));
        const end = en || new Date(8.64e15);
        const act = db.sections.contract.find(c => {
          if (rec && c.id === rec.id) return false;
          const cs = parseDate(c.startDate), ce = c.endDate ? parseDate(c.endDate) : null;
          if (!cs || (ce && ce < today)) return false;
          return s <= (ce || new Date(8.64e15)) && cs <= end;
        });
        if (act) { toast(t('Aktif kontratın var ({v}). Önce onu sonlandır.', { v: act.vesselName || '' })); return; }
      }
      out.updatedAt = Date.now();
      if (rec) db.sections[sk][db.sections[sk].indexOf(rec)] = out; else db.sections[sk].push(out);
      save(); toast(t('Kaydedildi'));
      closeSheet();
    };
    const del = document.getElementById('del');
    if (del) del.onclick = () => {
      if (!confirm(t('Bu kaydı silmek istediğine emin misin?'))) return;
      db.sections[sk] = db.sections[sk].filter(r => r !== rec);
      save(); toast(t('Silindi')); closeSheet();
    };
  }
  // Geminin hareketleri: moves/<IMO>.json dosyasından, kontrat tarihleri içindeki liman uğrakları
  function hoursText(ms) {
    // Gün, saat ve dakika; sıfır olan parça yazılmaz (ör. "3 gün 11 sa 52 dk")
    const mins = Math.max(0, Math.round(ms / 60000)), d = Math.floor(mins / 1440), h = Math.floor(mins % 1440 / 60), mi = mins % 60, en = LANG === 'en';
    const parts = [];
    if (d) parts.push(d + ' ' + (en ? (d === 1 ? 'day' : 'days') : 'gün'));
    if (h) parts.push(h + ' ' + (en ? 'h' : 'sa'));
    if (mi || !parts.length) parts.push(mi + ' ' + (en ? 'min' : 'dk'));
    return parts.join(' ');
  }
  const isAnchor = c => c.kind === 'anchor' || /\banch|anchorage/i.test(c.port || '');
  const FREE_DAYS = 7;
  const isPremium = () => !!(db.settings && db.settings.premium);
  function movesFor(rec, data, full) {
    const day = 86400000, now = Date.now();
    const cs = parseDate(rec.startDate), ce = rec.endDate ? parseDate(rec.endDate) : null;
    if (!cs) return null;
    const from0 = Math.max(cs.getTime(), Date.parse(data.from) || 0);
    const to = Math.min(ce ? ce.getTime() + day : now, Date.parse(data.to) || now, now);
    // Ücretsiz kullanıcı yalnızca son 7 günü görür
    const from = full ? from0 : Math.max(from0, to - FREE_DAYS * day);
    if (to <= from) return null;
    const calls = (data.calls || []).map(c => ({ port: c.port, near: c.near, kind: c.kind, cc: c.cc || (c.unloco ? String(c.unloco).slice(0, 2) : ''), lng: typeof c.lng === 'number' ? c.lng : null, a: Date.parse(c.arr) || from, d: c.dep ? Date.parse(c.dep) : null }))
      .filter(c => c.a < to && (c.d === null || c.d > from))
      .map(c => Object.assign(c, { s: Math.max(c.a, from), e: Math.min(c.d === null ? to : c.d, to) }))
      .sort((x, y) => x.a - y.a)
      .filter((c, i, arr) => i === arr.findIndex(o => o.port === c.port && o.near === c.near && o.a === c.a && o.d === c.d));
    if (!calls.length) return null;
    // Konumu gelmeyen kayıt (liman kayıtlarında koordinat yok): saat dilimi için önce aynı yerin, sonra aynı ülkenin bilinen boylamı, en son ülke tablosu
    const ccLng = c => { const k = String(c || '').toUpperCase(); const o = (data.calls || []).find(x => typeof x.lng === 'number' && (x.cc || (x.unloco ? String(x.unloco).slice(0, 2) : '')).toUpperCase() === k); return o ? o.lng : (CC_LNG[k] ?? null); };
    calls.forEach(c => {
      if (c.lng != null) return;
      const same = (data.calls || []).find(x => typeof x.lng === 'number' && ((c.port && (x.port === c.port || x.near === c.port)) || (c.near && (x.near === c.near || x.port === c.near))));
      c.lng = same ? same.lng : ccLng(c.cc);
    });
    let port = 0, anch = 0, unk = 0;
    calls.forEach(c => { if (isAnchor(c)) anch += c.e - c.s; else port += c.e - c.s; });
    (data.gaps || []).forEach(g => { const a = Math.max(Date.parse(g.from) || 0, from), b = Math.min(Date.parse(g.to) || 0, to); if (b > a) unk += b - a; });
    // Ülke sayısı: yalnızca limana girilen ülkeler (sadece demirde kalınan ülke sayılmaz)
    const cc = new Set(calls.filter(c => !isAnchor(c)).map(c => c.cc).filter(Boolean));
    // Liman sayısı: demir yerleri hariç, farklı liman adları
    const ports = new Set(calls.filter(c => !isAnchor(c) && c.port).map(c => c.port + '|' + c.cc));
    // Deniz süresi ilk kayıtlı olaydan başlar; ondan önceki kayıtsız günler hiçbir yere sayılmaz
    const start = Math.min(...calls.map(c => c.s));
    // Son olay kalkışsa ve sözleşme sürüyorsa sıradaki varış (ETA); varınca gerçek varış satırı onun yerini alır
    const last = calls[calls.length - 1];
    const n = data.next, eta = n ? Date.parse(n.eta) : NaN;
    const next = n && n.place && !isNaN(eta) && last.d !== null && last.d <= to && eta > last.d && (!ce || eta <= ce.getTime() + 30 * day)
      ? { place: n.place, cc: n.unloco ? String(n.unloco).slice(0, 2) : '', t: eta, lng: (calls.find(c => (c.port === n.place || c.near === n.place) && c.lng != null) || {}).lng ?? (n.unloco ? ccLng(String(n.unloco).slice(0, 2)) : null) ?? (typeof n.lng === 'number' ? n.lng : null) }
      : null;
    // Ülke ve liman listesi: yalnızca limana girişler; her biri bir kez, yanında kaç kez gidildiği (art arda aynı yer tek gidiş sayılır)
    const visits = keyOf => { const out = new Map(); let prev = null; calls.filter(c => !isAnchor(c)).forEach(c => { const k = keyOf(c); if (!k) { prev = null; return; } if (k !== prev) out.set(k, (out.get(k) || 0) + 1); prev = k; }); return [...out]; };
    const ccList = visits(c => c.cc || null), portList = visits(c => c.port ? c.port + '|' + c.cc : null);
    return { calls, from, to, port, anch, sea: Math.max(0, to - start - port - anch), cut: from > from0, countries: cc.size, ports: ports.size, ccList, portList, next };
  }
  // Haritada aranacak metin: yer adı ve ülke (örn. "Degrad Des Cannes, French Guiana"); "anchorage" gibi ekler başka yerlere götürebiliyor
  const titleCase = v => String(v).toLowerCase().replace(/(^|[\s-])(\S)/g, (m, a, b) => a + b.toUpperCase());
  function mapQuery(place, cc) {
    let country = '';
    try { if (cc) country = new Intl.DisplayNames(['en'], { type: 'region' }).of(String(cc).toUpperCase()) || ''; } catch (e) { country = ''; }
    return titleCase(place) + (country && country !== cc ? ', ' + country : '');
  }
  // Ülkenin denizcilik saat dilimi için yaklaşık boylamı (konumu gelmeyen liman kaydı için yedek)
  const CC_LNG = { MQ: -61, GP: -61.5, BQ: -63, CW: -69, AW: -70, BB: -59.6, TT: -61.5, LC: -61, VC: -61.2, GD: -61.7, DM: -61.4, AG: -61.8, KN: -62.7, VG: -64.6, VI: -64.9, PR: -66, DO: -70, HT: -72.3, JM: -76.8, CU: -82, BS: -77.4, BZ: -88.2, GT: -90, HN: -87, NI: -86, CR: -84, PA: -79.5, CO: -75, VE: -67, GY: -58, SR: -55, GF: -52.3, BR: -43, UY: -56, AR: -58, CL: -71, PE: -77, EC: -80, MX: -97, US: -80, CA: -63, GL: -45, IS: -22, IE: -8, GB: -1, PT: -9, ES: -3, FR: 2, BE: 4, NL: 4.5, DE: 9, DK: 10, NO: 8, SE: 15, FI: 25, EE: 25, LV: 24, LT: 21, PL: 18.6, RU: 30, IT: 12, MT: 14.5, SI: 13.7, HR: 16, ME: 19, AL: 19.5, GR: 23.6, TR: 29, CY: 33, BG: 27.9, RO: 28.6, UA: 30.7, GE: 41.6, EG: 32.3, IL: 35, LB: 35.5, SY: 35.8, LY: 13, TN: 10, DZ: 3, MA: -7, MR: -16, SN: -17.4, CV: -23.5, GM: -16.6, GN: -13.7, SL: -13.2, LR: -10.8, CI: -4, GH: -0.2, TG: 1.2, BJ: 2.4, NG: 3.4, CM: 9.7, GA: 9.4, CG: 11.9, AO: 13.2, NA: 14.5, ZA: 18.4, MZ: 32.6, TZ: 39.3, KE: 39.7, SO: 45.3, DJ: 43.1, ER: 39.5, SD: 37.2, SA: 39.2, YE: 45, OM: 58.5, AE: 55.3, QA: 51.5, BH: 50.6, KW: 48, IQ: 47.8, IR: 56.3, PK: 67, IN: 73, LK: 79.9, BD: 91.8, MM: 96.2, TH: 100.9, MY: 101.4, SG: 103.8, ID: 106.8, VN: 106.7, KH: 103.5, PH: 121, CN: 121.5, HK: 114.2, TW: 120.3, KR: 129, JP: 139.7, AU: 151, NZ: 174.8, FJ: 178.4, PG: 147.2, MU: 57.5, MG: 47.5, RE: 55.5, SC: 55.5 };
  function movesHtml(rec, m) {
    const p2 = n => String(n).padStart(2, '0');
    // Saat, yerin denizcilik saat dilimine göre (boylam / 15); konum yoksa telefonun saati
    const dt = (ms, lng) => {
      const off = lng == null ? null : Math.round(lng / 15);
      const d = new Date(off == null ? ms : ms + off * 3600000);
      const g = off == null ? ['getDate', 'getMonth', 'getFullYear', 'getHours', 'getMinutes'] : ['getUTCDate', 'getUTCMonth', 'getUTCFullYear', 'getUTCHours', 'getUTCMinutes'];
      const txt = p2(d[g[0]]()) + '.' + p2(d[g[1]]() + 1) + '.' + d[g[2]]() + ' ' + p2(d[g[3]]()) + ':' + p2(d[g[4]]());
      return off == null ? txt : `${txt} <span class="tz">UTC${off < 0 ? '−' : '+'}${Math.abs(off)}</span>`;
    };
    // Analiz: ikon ve değer; üst sıra süreler, alt sıra görünen aralıktaki en yüksek dalga, sıcaklık, rüzgâr
    const cell = (ic, v, l, head, html) => `<span aria-label="${l}: ${v}"><small>${head}</small>${icon(ic)}<b>${html || v}</b></span>`;
    // Süre iki satır: gün üstte, saat altta (gün yoksa yalnızca saat)
    const dur = ms => { const txt = hoursText(ms), i = txt.indexOf(' ', txt.indexOf(' ') + 1); return i > 0 ? txt.slice(0, i) + '<br>' + txt.slice(i + 1) : txt; };
    // Görünen aralıktaki en düşük ve en yüksek dalga, sıcaklık, rüzgâr
    const mn = { wh: null, t: null, ws: null }, mx = { wh: null, t: null, ws: null };
    Object.entries(m.wx || {}).forEach(([k, w]) => {
      const h = Date.parse(k);
      if (h < m.from || h > m.to) return;
      ['wh', 't', 'ws'].forEach(f => {
        if (w[f] == null) return;
        if (mx[f] == null || w[f] > mx[f]) mx[f] = w[f];
        if (mn[f] == null || w[f] < mn[f]) mn[f] = w[f];
      });
    });
    const neg = v => String(v).replace('-', '−');
    const fmtWh = v => Number(v).toLocaleString(LANG === 'en' ? 'en' : 'tr', { maximumFractionDigits: 1 });
    const range = (f, fmt, unit) => mx[f] == null ? (m.blank ? `0 / 0${unit}` : '–') : `${fmt(mn[f])} / ${fmt(mx[f])}${unit}`;
    // Dalga ve rüzgârda yalnızca en yüksek değer
    const top = (f, fmt, unit) => mx[f] == null ? (m.blank ? `0${unit}` : '–') : `${fmt(mx[f])}${unit}`;
    // Ülke ve Liman kartına dokununca liste açılır
    const regionName = cc => { try { return new Intl.DisplayNames([LANG === 'en' ? 'en' : 'tr'], { type: 'region' }).of(String(cc).toUpperCase()) || cc; } catch (e) { return cc; } };
    const listOf = (rows, name) => encodeURIComponent(JSON.stringify(rows.map(([k, n]) => [name(k), n]).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]))));
    const ccRows = listOf(m.ccList || [], regionName), portRows = listOf(m.portList || [], k => titleCase(k.split('|')[0]));
    const tiles = `<div class="sum-row sum-wide">${cell('globe', String(m.countries), t('Ülke'), t('Ülke')).replace('<span ', `<span role="button" tabindex="0" data-list="${ccRows}" data-title="${t('Ülke')}" `)}${cell('pin', String(m.ports), t('Liman'), t('Liman')).replace('<span ', `<span role="button" tabindex="0" data-list="${portRows}" data-title="${t('Liman')}" `)}</div>`
      + `<div class="sum-row">${cell('flag', hoursText(m.port), t('Karada'), t('Karada'), dur(m.port))}${cell('anchor', hoursText(m.anch), t('Demirde'), t('Demir'), dur(m.anch))}${cell('propeller', hoursText(m.sea), t('Denizde'), t('Seyir'), dur(m.sea))}</div>`
      + (m.blank || mx.wh != null || mx.t != null || mx.ws != null
        ? `<div class="sum-row">${cell('ripple', top('wh', fmtWh, ' m'), t('Dalga'), 'Max')}${cell('temp', range('t', v => neg(Math.round(v)), '°C'), t('Sıcaklık'), 'Min / Max')}${cell('wind', top('ws', v => Math.round(v), ' kn'), t('Rüzgâr'), 'Max')}</div>`
        : '');
    // Her uğrak bir satır: ortada yer adı ve altında ikonu, altında solda varış, sağda kalkış, ortada kalış süresi; en yenisi üstte
    const ev = [];
    m.calls.forEach(c => {
      if (isNaN(c.a)) return;
      const anc = isAnchor(c);
      const name = esc(c.port || c.near || '');
      const place = name || t('Demir yeri');
      // Demir yeri çapa, liman bayrak ikonuyla; yazı yok
      const tag = `<span class="kind" title="${anc ? t('Demir') : t('Liman')}">${icon(anc ? 'anchor' : 'flag')}</span>`;
      // Haritada yerin adı aratılır; AIS konumu gösterilmez
      const q = name ? mapQuery(c.port || c.near, c.cc) : '';
      const left = c.d != null && !isNaN(c.d);
      const inner = `<b class="call-name">${place}</b><span class="call-ico">${tag}</span><div class="call-row">`
        + `<span class="call-side"><small class="ev-k">${t('Varış')}</small><small>${dt(c.a, c.lng)}</small></span>`
        + `<span class="call-stay">${left ? hoursText(c.d - c.a) : ''}</span>`
        + `<span class="call-side">${left ? `<small class="ev-k">${t('Kalkış')}</small><small>${dt(c.d, c.lng)}</small>` : ''}</span></div>`;
      const html = q
        ? `<a class="move call" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}" target="_blank" rel="noopener">${inner}</a>`
        : `<div class="move call">${inner}</div>`;
      ev.push({ t: c.a, end: left ? c.d : c.a, html, k: c.k || 0 });
    });
    // Aynı uğrak iki kez gelirse bir kez göster
    const seen = new Set();
    const uniq = ev.filter(e => !seen.has(e.html) && seen.add(e.html));
    ev.length = 0; ev.push(...uniq);
    ev.sort((x, y) => y.t - x.t);
    if (m.next) {
      const n = m.next, q = mapQuery(n.place, n.cc), place = esc(n.place);
      ev.unshift({ t: n.t, end: n.t, k: n.k || 0, html: `<a class="move call move-eta" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}" target="_blank" rel="noopener"><b class="call-name">${place}</b><span class="call-ico"><span class="kind" title="ETA">${icon('pin')}</span></span><div class="call-row">`
        + `<span class="call-side"><small class="ev-k">ETA</small><small>${dt(n.t, n.lng)}</small></span><span class="call-stay"></span><span class="call-side"></span></div></a>` });
    }
    // İki olay arası: süre etiketi; saatlik hava durumu varsa etikete dokununca açılır
    const num = v => Number(v).toLocaleString(LANG === 'en' ? 'en' : 'tr', { maximumFractionDigits: 1 });
    // İki nokta arası: o aralığın en düşük ve en yüksek dalga, sıcaklık, rüzgâr değerleri, ayrı kartlarda
    function gapHtml(newer, older) {
      // Satırlar arası yalnızca seyir: önceki yerden kalkış → sonraki yere varış
      const label = hoursText(newer.t - older.end), wx = m.wx || {}, v = { wh: [], ws: [], t: [] };
      for (let h = Math.floor((newer.t - 1) / 3600000) * 3600000; h > older.end; h -= 3600000) {
        const w = wx[new Date(h).toISOString().slice(0, 13) + ':00Z'];
        if (!w) continue;
        ['wh', 'ws', 't'].forEach(k => { if (w[k] != null) v[k].push(w[k]); });
      }
      if (!v.wh.length && !v.ws.length && !v.t.length) return `<div class="move-gap"><span>${label}</span></div>`;
      const rng = (k, fn, unit) => v[k].length ? `${fn(Math.min(...v[k]))} / ${fn(Math.max(...v[k]))}${unit}` : '–';
      const hi = (k, fn, unit) => v[k].length ? `${fn(Math.max(...v[k]))}${unit}` : '–';
      // Her değer kendi kartında: en düşük ve en yüksek değerler farklı saatlerde olmuş olabilir
      return `<div class="move-gap"><button type="button" data-wx aria-expanded="false">${label}</button></div><div class="move-wx"><div class="sum-row">${cell('ripple', hi('wh', num, ' m'), t('Dalga'), 'Max')}${cell('temp', rng('t', x => neg(Math.round(x)), '°C'), t('Sıcaklık'), 'Min / Max')}${cell('wind', hi('ws', x => Math.round(x), ' kn'), t('Rüzgâr'), 'Max')}</div></div>`;
    }
    return `<section class="moves">
      ${movesHead(rec, !m.cut && !m.blank && !m.names && isPremium() ? `<button type="button" class="moves-share" data-share="${esc(rec.id)}" aria-label="${t('Paylaş')}">${icon('share')}</button>` : '')}
      <h3>${t('Analiz')}${m.cut ? ` <small>${t('Son 7 gün')}</small>` : ''}</h3><div class="moves-sum">${tiles}</div>
      ${m.blank ? `<div class="moves-acts"><button type="button" class="moves-btn" data-hist><span>${t('Geçmiş veriyi çek')}</span></button></div>`
        : `<h3>${t('Detay')}</h3><div class="moves-list">${ev.map((e, i) => m.names
          // Tümü: her kontratın başında gemi adı; kontratlar arasında süre gösterilmez
          ? ((!i || ev[i - 1].k !== e.k) ? `<div class="moves-sep">${esc(m.names[e.k] || '')}</div>` : gapHtml(ev[i - 1], e)) + e.html
          : (i ? gapHtml(ev[i - 1], e) : '') + e.html).join('')}</div>`}
      ${m.cut ? `<div class="moves-acts"><button type="button" class="moves-btn" data-premium><span>${t('Daha fazla gör')}</span></button></div>` : ''}</section>`;
  }
  let movesRun = 0;
  // Başlıktaki gemi adı seçilebilir: dokununca aktif ve geçmiş kontratlar listelenir
  function movesHead(rec, extra) {
    return `<div class="moves-head"><h2 class="moves-ship"><button type="button" class="moves-pick" data-pick>${esc(rec.vesselName || '–')}<span class="moves-caret" aria-hidden="true">▾</span></button><small>${fmt(rec.startDate)} – ${rec.endDate ? fmt(rec.endDate) : t('devam ediyor')}</small></h2>${extra || ''}</div>`;
  }
  // Ana sayfada seçilen kontrat; Finans da bu kontratla çalışır
  const getSel = () => (db.settings && db.settings.selContract) || null;
  function selContract() { const id = getSel(); return (id && id !== 'all' && db.sections.contract.find(c => c.id === id)) || db.sections.contract.find(c => c.id === finFreeId()) || null; }
  function movesContracts() {
    const now = today();
    return db.sections.contract.filter(c => { const s = parseDate(c.startDate); return s && s <= now; })
      .sort((x, y) => String(y.startDate || '').localeCompare(String(x.startDate || '')));
  }
  // Bir kontratın hareketleri ve hava durumu (veri yoksa null)
  async function movesOf(c) {
    const imo = String(c.imoNumber || '').replace(/\D/g, '');
    if (imo.length !== 7) return null;
    try {
      const r = await fetch('moves/' + imo + '.json', { cache: 'no-cache' });
      if (!r.ok) return null;
      const m = movesFor(c, await r.json(), isPremium());
      // Saatlik hava durumu (varsa); yoksa liste eskisi gibi
      if (m) m.wx = await fetch('moves/' + imo + '.weather.json', { cache: 'no-cache' }).then(x => x.ok ? x.json() : null).then(j => j && j.hours).catch(() => null);
      return m;
    } catch (e) { return null; }
  }
  // Tümü: verisi olan kontratların toplamı; ülke/liman listeleri birleşir, hava durumu her kontratın kendi aralığından
  function combineMoves(parts) {
    const add = (lists) => { const out = new Map(); lists.forEach(l => l.forEach(([k, n]) => out.set(k, (out.get(k) || 0) + n))); return [...out]; };
    const wx = {};
    parts.forEach(({ m }) => Object.entries(m.wx || {}).forEach(([k, w]) => { const h = Date.parse(k); if (h >= m.from && h <= m.to) wx[k] = w; }));
    const ccList = add(parts.map(p => p.m.ccList || [])), portList = add(parts.map(p => p.m.portList || []));
    const first = parts[0].m;
    return {
      calls: parts.flatMap(({ m }, k) => m.calls.map(c => Object.assign({}, c, { k }))),
      from: -Infinity, to: Infinity, wx,
      port: parts.reduce((a, p) => a + p.m.port, 0), anch: parts.reduce((a, p) => a + p.m.anch, 0), sea: parts.reduce((a, p) => a + p.m.sea, 0),
      countries: ccList.length, ports: portList.length, ccList, portList,
      cut: parts.some(p => p.m.cut), next: first.next ? Object.assign({}, first.next, { k: 0 }) : null,
      names: parts.map(p => p.rec.vesselName || '–')
    };
  }
  async function renderMoves(box) {
    if (!box) return;
    const run = ++movesRun;
    const cs = movesContracts(), now = today();
    const active = cs.find(c => { const e = parseDate(c.endDate); return !e || e >= now; });
    const all = getSel() === 'all' && cs.length > 0;
    const c = all ? null : (cs.find(x => x.id === getSel()) || active || cs[0]);
    if (!all && !c) { box.innerHTML = `<p class="empty">${t('Henüz hareket verisi yok.')}</p>`; return; }
    let html = '';
    if (all) {
      const ms = await Promise.all(cs.map(movesOf));
      const parts = cs.map((rec, i) => ({ rec, m: ms[i] })).filter(p => p.m);
      const last = cs[0], firstC = cs[cs.length - 1];
      const rec = { vesselName: t('Tümü'), startDate: firstC.startDate, endDate: last.endDate };
      html = parts.length ? movesHtml(rec, combineMoves(parts))
        : movesHtml(rec, { blank: true, calls: [], countries: 0, ports: 0, port: 0, anch: 0, sea: 0, ccList: [], portList: [], wx: null, cut: false });
    } else {
      const m = await movesOf(c);
      // Paylaşım yalnızca premium'da; kart eldeki tüm kontrat verisini özetler
      if (m && isPremium()) shareData[c.id] = { rec: c, m };
      if (m) html = movesHtml(c, m);
    }
    // Verisi olmayan kontrat: geçmiş kontratsa ücretli geçmiş veri sayfasına giden buton
    // Kartlar 0 değerle görünür, en altta geçmiş veri butonu (veri çekilince ne görüleceği belli olsun)
    if (!html) html = c === active ? `<section class="moves">${movesHead(c)}<p class="empty">${t('Henüz hareket verisi yok.')}</p></section>`
      : movesHtml(c, { blank: true, calls: [], countries: 0, ports: 0, port: 0, anch: 0, sea: 0, ccList: [], portList: [], wx: null, cut: false });
    if (!box.isConnected || run !== movesRun) return;
    box.innerHTML = html;
    box.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => showSheet(t('Kontratlar'), `<ul class="pick-list"><li><button type="button" data-id="all" class="${all ? 'on' : ''}"><b>${t('Tümü')}</b></button></li>${cs.map(x => `<li><button type="button" data-id="${esc(x.id)}" class="${x === c ? 'on' : ''}"><b>${esc(x.vesselName || '–')}</b><small>${fmt(x.startDate)} – ${x.endDate ? fmt(x.endDate) : t('devam ediyor')}</small></button></li>`).join('')}</ul>`,
      sheet => sheet.querySelectorAll('[data-id]').forEach(o => o.onclick = () => { db.settings.selContract = o.dataset.id; save(); hideSheet(() => renderMoves(box)); }), true));
    box.querySelectorAll('[data-hist]').forEach(b => b.onclick = historySheet);
    box.querySelectorAll('[data-premium]').forEach(b => b.onclick = () => premiumSheet(() => renderMoves(box)));
    box.querySelectorAll('[data-share]').forEach(b => b.onclick = () => shareCard(shareData[b.dataset.share]));
    box.querySelectorAll('[data-list]').forEach(b => b.onclick = () => {
      const rows = JSON.parse(decodeURIComponent(b.dataset.list));
      showSheet(b.dataset.title, rows.length ? `<ul class="visit-list">${rows.map(([n, c]) => `<li><span>${esc(n)}</span><b>${c}</b></li>`).join('')}</ul>` : `<p class="empty">–</p>`, null, true);
    });
    box.querySelectorAll('[data-wx]').forEach(b => b.onclick = () => {
      const open = b.closest('.move-gap').nextElementSibling.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    });
  }
  const shareData = {};
  // Hiçbiri kendiliğinden yenilenmez (ön ödemeli). Seçili gelen: aktif kontratın kalan süresine, yoksa ortalama kontrat süresine en yakın paket
  const PLANS = [{ id: 'monthly', label: 'Aylık', price: '€2,99', days: 30 }, { id: 'm4', label: '4 aylık', price: '€9,99', days: 120 },
    { id: 'm6', label: '6 aylık', price: '€13,99', days: 180 }, { id: 'yearly', label: 'Yıllık', price: '€19,99', days: 365 }];
  function suggestedPlan() {
    const cs = db.sections.contract, now = today();
    const act = cs.find(c => { const s = parseDate(c.startDate), e = parseDate(c.endDate); return s && s <= now && e && e >= now; });
    let need = act ? daysBetween(now, parseDate(act.endDate)) + 1 : 0;
    if (!need) { const done = cs.map(contractDays).filter(d => d > 0); need = done.length ? done.reduce((a, b) => a + b, 0) / done.length : 0; }
    if (!need) return 'yearly';
    return PLANS.reduce((b, p) => Math.abs(p.days - need) < Math.abs(b.days - need) ? p : b).id;
  }
  // Premium tanıtımı: yalnızca prototipte gerçekten olanlar; ödeme yok, test anahtarını açar
  function premiumSheet(after) {
    const items = [['anchor', t('Kontratın tamamı boyunca hareketler')], ['chart', t('Tüm kontratın analizi')], ['ban', t('Reklamsız')]];
    let plan = suggestedPlan();
    showSheet(t('Premium'), `<ul class="prem-list">${items.map(([i, l]) => `<li>${icon(i)}<span>${l}</span></li>`).join('')}</ul>
      <div class="prem-plans" role="radiogroup">${PLANS.map(p => `<button type="button" class="prem-plan${p.id === plan ? ' on' : ''}" role="radio" aria-checked="${p.id === plan}" data-plan="${p.id}"><span>${t(p.label)}</span><b>${LANG === 'en' ? p.price.replace(',', '.') : p.price}</b></button>`).join('')}</div>
      <p class="prem-note">${t('Takip, aktif kontratının başladığı günden itibaren yapılır. Satın almadan önce kontratını eklediğinden emin ol.')}</p>
      <div class="actions"><button type="button" class="btn prem-go" id="premGo">${t('Premium ol')}</button></div>
      <button type="button" class="btn ghost wide hist-btn" id="histBtn">${t('Geçmiş kontratlarımın verilerini getir')}</button>`, sheet => {
      sheet.querySelector('#histBtn').onclick = historySheet;
      sheet.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => {
        plan = b.dataset.plan;
        sheet.querySelectorAll('[data-plan]').forEach(o => { const on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-checked', on); });
      });
      sheet.querySelector('#premGo').onclick = () => { db.settings.premium = true; db.settings.premiumPlan = plan; save(); hideSheet(after); };
    }, true);
  }
  // Noktalı dünya haritası: 120×48 ızgara (3°), Natural Earth kara verisinden (kamu malı), yalnızca süs
  // Paylaşım kartının görselleri: arka plan img/share-bg.png (yoksa .jpg; ikisi de yoksa lacivert zemin) ve üstteki img/sign-off.png damgası
  // Görseller her paylaşımda yeniden sorulur (önbellekteki eski dosya kullanılmasın diye); arka plan için sırayla .png ve .jpg denenir
  const freshImg = src => fetch(src, { cache: 'no-cache' }).then(r => r.ok ? r.blob() : null).catch(() => null)
    .then(b => b ? new Promise(res => { const u = URL.createObjectURL(b), im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; }) : null);
  const loadShareBg = () => freshImg('img/share-bg.png').then(im => im || freshImg('img/share-bg.jpg'));
  // Instagram hikâyesi boyutunda kontrat özeti: fotoğraf üstünde arkası şeffaf kartlar (rota, konum, isim, gemi adı ve tarih yok)
  async function cardCanvas(rec, m) {
    const W = 1080, H = 1920, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    let g = cv.getContext('2d'); const g0 = g, F = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    const [img, stamp] = await Promise.all([loadShareBg(), freshImg('img/sign-off.png')]);
    if (img) {
      const k = Math.max(W / img.width, H / img.height), w = img.width * k, h = img.height * k;
      g.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
    } else {
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0b1f3a'); bg.addColorStop(1, '#12294a');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
    }
    // Fotoğraf üstünde kartların okunması için hafif koyulaştırma
    if (img) { g.fillStyle = 'rgba(6,16,32,0.25)'; g.fillRect(0, 0, W, H); }
    const font = (w, size) => { g.font = `${w} ${size}px ${F}`; };
    const spacing = v => { if ('letterSpacing' in g) g.letterSpacing = v + 'px'; };
    // Görünen aralıktaki en düşük ve en yüksek değerler
    const mn = {}, mx = {};
    Object.entries(m.wx || {}).forEach(([key, w]) => {
      const hh = Date.parse(key); if (hh < m.from || hh > m.to) return;
      ['wh', 't', 'ws'].forEach(f => { if (w[f] == null) return; if (mx[f] == null || w[f] > mx[f]) mx[f] = w[f]; if (mn[f] == null || w[f] < mn[f]) mn[f] = w[f]; });
    });
    const nf = v => Number(v).toLocaleString(LANG === 'en' ? 'en' : 'tr', { maximumFractionDigits: 1 });
    const rng = (f, fn, u) => mx[f] == null ? '–' : `${fn(mn[f])} / ${fn(mx[f])}${u}`;
    const dur = ms => { const txt = hoursText(ms), i = txt.indexOf(' ', txt.indexOf(' ') + 1); return i > 0 ? [txt.slice(0, i), txt.slice(i + 1)] : [txt]; };
    // IMO güvenlik işareti tarzı kutu: krem dış kenar, koyu yeşil zemin, ince krem iç çerçeve, büyük piktogram, kalın büyük harf yazı
    const CREAM = '#f3f1d6', GREEN = '#24493a';
    const up = s => String(s).toLocaleUpperCase(LANG === 'tr' ? 'tr' : 'en');
    const fit = (txt, weight, size, maxW) => { font(weight, size); while (g.measureText(txt).width > maxW && size > 18) { size -= 2; font(weight, size); } return size; };
    const box = (x, y, w, h, ic, title, lines, keepCase) => {
      g.fillStyle = CREAM; g.fillRect(x, y, w, h);
      const p = 8; g.fillStyle = GREEN; g.fillRect(x + p, y + p, w - 2 * p, h - 2 * p);
      g.strokeStyle = CREAM; g.lineWidth = 3; g.strokeRect(x + p + 9, y + p + 9, w - 2 * p - 18, h - 2 * p - 18);
      const cx = x + w / 2; g.textAlign = 'center';
      // Piktogram
      const S = 3.4, isz = 24 * S;
      g.save(); g.translate(cx - isz / 2, y + 34); g.scale(S, S); g.strokeStyle = CREAM; g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round';
      const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); tmp.innerHTML = ICON_PATHS[ic] || '';
      tmp.querySelectorAll('path').forEach(pa => g.stroke(new Path2D(pa.getAttribute('d'))));
      tmp.querySelectorAll('circle').forEach(c => { g.beginPath(); g.arc(+c.getAttribute('cx'), +c.getAttribute('cy'), +c.getAttribute('r'), 0, 7); g.stroke(); });
      tmp.querySelectorAll('rect').forEach(rc => g.strokeRect(+rc.getAttribute('x'), +rc.getAttribute('y'), +rc.getAttribute('width'), +rc.getAttribute('height')));
      g.restore();
      // Değer (kalın, büyük harf) ve etiket
      g.fillStyle = CREAM;
      const maxW = w - 2 * p - 40, vy = y + 34 + isz + 14;
      const val = l => keepCase ? l : up(l);
      const vs = Math.min(...lines.map(l => fit(val(l), 800, lines.length > 1 ? 40 : 54, maxW)));
      font(800, vs); lines.forEach((l, i) => g.fillText(val(l), cx, vy + vs + i * (vs + 6)));
      fit(up(title), 700, 26, maxW - 24); spacing(1);
      g.fillText(up(title), cx, y + h - p - 30); spacing(0);
    };
    // İşaretler ayrı bir katmana çizilir, sonra saca yapıştırılır
    const layer = document.createElement('canvas'); layer.width = W; layer.height = H;
    g = layer.getContext('2d');
    const X = 60, G = 24, IW = W - 2 * X, H1 = 270, H2 = 320, H3 = 300, H4 = 260;
    const hasWx = mx.wh != null || mx.t != null || mx.ws != null;
    // Yalnızca uçak figürü olan işaret (yazısız): krem kenar, koyu yeşil zemin, ince iç çerçeve
    const planeSign = (x, y, w, h) => {
      g.fillStyle = CREAM; g.fillRect(x, y, w, h);
      const p = 8; g.fillStyle = GREEN; g.fillRect(x + p, y + p, w - 2 * p, h - 2 * p);
      g.strokeStyle = CREAM; g.lineWidth = 3; g.strokeRect(x + p + 9, y + p + 9, w - 2 * p - 18, h - 2 * p - 18);
      const S = Math.min(w, h) * 0.62 / 24;
      g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(Math.PI / 4); g.scale(S, S); g.translate(-12, -12);
      g.fillStyle = CREAM;
      g.fill(new Path2D('M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z'));
      g.restore();
    };
    const drawStamp = top => { if (stamp) { const SW = 760, SH = Math.round(SW * stamp.height / stamp.width); g0.globalAlpha = 0.82; g0.drawImage(stamp, (W - SW) / 2, Math.max(60, top - SH - 120), SW, SH); g0.globalAlpha = 1; } };
    // Şimdilik kartta yalnızca uçak işareti var; istatistik işaretlerine dönmek için false yapılır
    const ONLY_PLANE = true;
    if (ONLY_PLANE) {
      const S = 640, top = Math.round((H - S) / 2) + 60;
      drawStamp(top);
      planeSign((W - S) / 2, top, S, S);
    } else {
      // Kartlar dikeyde ortada; SIGN OFF damgası onların epey üstünde
      let y = Math.round((H - (H1 + H2 + G + (hasWx ? H3 + G : 0) + H4 + G)) / 2);
      drawStamp(y);
      const w2 = (IW - G) / 2, w3 = (IW - 2 * G) / 3;
      box(X, y, w2, H1, 'globe', t('Ülke'), [String(m.countries)]);
      box(X + w2 + G, y, w2, H1, 'pin', t('Liman'), [String(m.ports || 0)]);
      y += H1 + G;
      box(X, y, w3, H2, 'flag', t('Karada'), dur(m.port));
      box(X + w3 + G, y, w3, H2, 'anchor', t('Demir'), dur(m.anch));
      box(X + 2 * (w3 + G), y, w3, H2, 'propeller', t('Seyir'), dur(m.sea));
      y += H2 + G;
      if (hasWx) {
        box(X, y, w3, H3, 'ripple', up(t('Dalga')) + ' MIN/MAX', [rng('wh', nf, ' m')], true);
        box(X + w3 + G, y, w3, H3, 'temp', up(t('Sıcaklık')) + ' MIN/MAX', [rng('t', v => String(Math.round(v)).replace('-', '−'), '°C')], true);
        box(X + 2 * (w3 + G), y, w3, H3, 'wind', up(t('Rüzgâr')) + ' MIN/MAX', [rng('ws', v => Math.round(v), ' kn')], true);
        y += H3 + G;
      }
      planeSign(X, y, IW, H4);
    }
    // Etiketler sacın üstünde çok hafif gölge bırakır
    g = g0; g.save(); g.shadowColor = 'rgba(0,0,0,0.3)'; g.shadowBlur = 5; g.shadowOffsetY = 2; g.drawImage(layer, 0, 0); g.restore();
    // Uygulama adı, sağ altta küçük
    g.textAlign = 'right'; font(600, 28); g.fillStyle = 'rgba(255,255,255,0.8)'; spacing(3);
    g.fillText('MARITIME CAREER', W - 64, H - 72); spacing(0);
    return cv;
  }
  async function shareCard(d) {
    if (!d) return;
    const card = await cardCanvas(d.rec, d.m);
    const blob = await new Promise(r => card.toBlob(r, 'image/png'));
    if (!blob) return toast(t('Görsel hazırlanamadı'));
    const name = 'maritime-career-' + String(d.rec.vesselName || 'kontrat').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png';
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); } catch (e) { if (e && e.name !== 'AbortError') toast(t('Paylaşılamadı')); }
      return;
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function movesPage() {
    setHeader(t('Koleksiyon'), true);
    $app.innerHTML = '<div id="mv"></div>';
    renderMoves(document.getElementById('mv'));
  }
  // Telefon rehberinden kişi seçme (Android'de Chrome; desteklemeyen tarayıcıda düğme görünmez)
  const canPickContact = () => !!(navigator.contacts && navigator.contacts.select && window.ContactsManager);
  function splitPhone(raw) {
    let t = String(raw || '').replace(/[^\d+]/g, '');
    if (t.startsWith('00')) t = '+' + t.slice(2);
    if (!t.startsWith('+')) return { code: '', phone: t };
    const digits = t.slice(1);
    let best = '', bestLen = 0;
    (MD.countryCodes || []).forEach(o => {
      const m = o.match(/\+([\d-]+)$/); if (!m) return;
      const cd = m[1].replace(/-/g, '');
      if (digits.startsWith(cd) && cd.length > bestLen) { best = o; bestLen = cd.length; }
    });
    return best ? { code: best, phone: digits.slice(bestLen) } : { code: '', phone: t };
  }
  async function pickContact(frm) {
    try {
      const [c] = await navigator.contacts.select(['name', 'tel', 'email'], { multiple: false });
      if (!c) return;
      const full = (c.name && c.name[0] || '').trim();
      const parts = full.split(/\s+/).filter(Boolean);
      const set = (k, v) => { if (frm.elements[k] && v) { if (PICKS[k]) setPick(frm, k, v); else frm.elements[k].value = v; } };
      if (parts.length) { set('name', parts.length > 1 ? parts.slice(0, -1).join(' ') : parts[0]); set('surname', parts.length > 1 ? parts[parts.length - 1] : ''); }
      const tel = splitPhone(c.tel && c.tel[0]);
      if (tel.code) set('countryCode', tel.code);
      set('phone', tel.phone);
      set('email', c.email && c.email[0]);
    } catch (e) {
      if (e && e.name !== 'AbortError') toast(t('Rehber açılamadı'));
    }
  }

  // Rotası olmayan, alttan açılan seçim sayfası (örneğin CV dili)
  function showSheet(title, body, wire, withX) {
    hideSheet(null, true);
    const head = withX ? `<header class="sheet-head"><h2 class="sheet-title">${esc(title)}</h2><button type="button" class="icon-btn picker-x" id="sheetX" aria-label="${t('Kapat')}">${icon('x')}</button></header>` : `<h2 class="sheet-title">${esc(title)}</h2>`;
    $app.insertAdjacentHTML('beforeend', `<div class="sheet-bg" id="sheet-bg"></div><section class="sheet sheet-pick" id="sheet" data-local="1" role="dialog" aria-label="${esc(title)}"><div class="sheet-in">${head}${body}</div></section>`);
    const sheet = document.getElementById('sheet');
    document.getElementById('sheet-bg').onclick = () => hideSheet();
    const sx = document.getElementById('sheetX'); if (sx) sx.onclick = () => hideSheet();
    if (wire) wire(sheet);
    openSheet();
  }
  function hideSheet(after, instant) {
    const sheet = document.getElementById('sheet');
    const done = () => { document.querySelectorAll('#sheet, #sheet-bg').forEach(n => n.remove()); document.body.classList.remove('sheet-open', 'sheet-up'); if (after) after(); };
    if (!sheet) { if (after) after(); return; }
    if (instant) return done();
    document.body.classList.remove('sheet-up');
    setTimeout(done, 260);
  }
  function openSheet() {
    const sheet = document.getElementById('sheet'); if (!sheet) return;
    const top = document.querySelector('.topbar');
    const r = top ? top.getBoundingClientRect() : null;
    sheet.style.top = (r && r.height ? r.bottom : 0) + 'px';
    sheet.style.bottom = ($tabbar.hidden ? 0 : $tabbar.offsetHeight) + 'px';
    document.body.classList.add('sheet-open');
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('sheet-up')));
  }
  function closeSheet() {
    const sheet = document.getElementById('sheet');
    if (sheet && sheet.dataset.local) return hideSheet();
    if (!sheet || !document.body.classList.contains('sheet-up')) return history.length > 1 ? history.back() : go('');
    document.body.classList.remove('sheet-up');
    setTimeout(() => history.length > 1 ? history.back() : go(''), 260);
  }

  // ---------- Finans (yalnızca telefonda) ----------
  const LOC = () => (LANG === 'en' ? 'en-US' : 'tr-TR');
  const money = (n, cur) => `${Math.round(n).toLocaleString(LOC())} ${cur}`;
  const CUR_SYM = { USD: '$', EUR: '€', TRY: '₺', GBP: '£' };
  const sym = c => CUR_SYM[c] || c || '';
  const money2 = (n, cur) => { n = n || 0; const v = Math.abs(n).toLocaleString(LOC(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }); return `${n < 0 ? '-' : ''}${sym(cur)}${v}`; };
  // Ücretsiz: tek kontrat (aktif olan, yoksa en yenisi). Diğer kontratlar aylık küçük bir ücretle açılır.
  const finPlus = () => !!(db.settings && db.settings.finPlus);
  // Ücretsiz kontrat: Finans ilk açıldığında seçili olan kontrat; bir kez sabitlenir, sonraki kontratlar ücretli
  function finFreeId() {
    const f = db.settings && db.settings.finFree;
    if (f && db.sections.contract.some(c => c.id === f)) return f;
    const cs = sorted('contract'); const a = cs.find(c => !c.endDate || parseDate(c.endDate) >= today()) || cs[0]; return a ? a.id : '';
  }
  function finFixFree() {
    db.settings = db.settings || {};
    const f = db.settings.finFree;
    if (f && db.sections.contract.some(c => c.id === f)) return;
    const id = finFreeId(); if (id) { db.settings.finFree = id; save(); }
  }
  // Finans: ilk ay ücretsiz, sonra aylık 0,99 € abonelik; kontrat kilidi yok
  function finStartDate() {
    db.settings = db.settings || {};
    if (!db.settings.finStart) { db.settings.finStart = isoD(today()); save(); }
    return db.settings.finStart;
  }
  function finTrialEnd() { const d = parseDate(finStartDate()); d.setMonth(d.getMonth() + 1); return isoD(d); }
  const finActive = () => finPlus() || isoD(today()) <= finTrialEnd();
  function finSubSheet(after) {
    showSheet(t('Finans'), `<p class="fp-price">${LANG === 'en' ? '€0.99' : '0,99 €'} <small>${t('aylık')}</small></p>
      <div class="actions"><button type="button" class="btn wide" id="fpGo">${t('Abone ol')}</button></div>`, sheet => {
      sheet.querySelector('#fpGo').onclick = () => { db.settings.finPlus = true; save(); hideSheet(after); };
    }, true);
  }
  // Hesaplar (dolar, lira, euro...) ve hesaplar arası transferler; kullanıcı hesabı kendisi açar
  function finStore() {
    db.fin = db.fin || {};
    if (!db.fin.accounts || !db.fin.accounts.length) db.fin.accounts = [{ id: 'a-usd', name: 'USD', cur: 'USD' }];
    db.fin.transfers = db.fin.transfers || [];
    db.fin.recurring = db.fin.recurring || [];
    return db.fin;
  }
  const accOf = id => finStore().accounts.find(a => a.id === id);
  // Gider kategorileri ve alt kategorileri; kullanıcı istediği kadar ekler
  function finCats(kind) {
    if (kind === 'in') {
      if (!db.settings.finInCats) db.settings.finInCats = [['Maaş', []], ['Havale', []], ['Tahsilat', []], ['Diğer', []]].map(([name, subs]) => ({ name, subs }));
      return db.settings.finInCats;
    }
    if (!db.settings.finCats) {
      db.settings.finCats = [['Ulaşım', []], ['Mutfak', []], ['Eğlence', ['Kafe', 'Restoran', 'Konser']], ['Sertifika', []], ['Sağlık', []], ['Vize', []], ['Ajans', []], ['Diğer', []]].map(([name, subs]) => ({ name, subs }));
      db.sections.expense.forEach(x => { if (x.category === 'Yol') x.category = 'Ulaşım'; });
    }
    return db.settings.finCats;
  }
  const PIE = ['#0b1f3a', '#c9a24a', '#2f6fd6', '#d64545', '#1f8a70', '#8e5bd1', '#e08a2e', '#5b6676', '#a9b6c8', '#7a4b2a'];
  function pieSvg(parts) {
    const tot = parts.reduce((a, p) => a + p.v, 0) || 1; let a0 = -Math.PI / 2;
    const arcs = parts.map((p, i) => {
      const f = p.v / tot, a1 = a0 + f * 2 * Math.PI, big = f > .5 ? 1 : 0;
      const pt = a => `${(60 + 56 * Math.cos(a)).toFixed(2)} ${(60 + 56 * Math.sin(a)).toFixed(2)}`;
      const d = f >= .9999 ? `<circle cx="60" cy="60" r="56" fill="${PIE[i % PIE.length]}"/>` : `<path d="M60 60 L${pt(a0)} A56 56 0 ${big} 1 ${pt(a1)}Z" fill="${PIE[i % PIE.length]}"/>`;
      a0 = a1; return d;
    }).join('');
    return `<svg class="fin-pie" viewBox="0 0 120 120" aria-hidden="true">${arcs}<circle cx="60" cy="60" r="38" fill="#fff"/></svg>`;
  }
  // Analiz üstü çubuk grafik: her dönemin (gemi / Free) toplam geliri ve gideri, soldan sağa eskiden yeniye
  function finBars(per, ca) {
    const vs = per.map(p => { const v = accSum(p.its.filter(cnt), ca.id); return { name: p.name, free: p.free, in: v.in, out: v.out }; }).filter(x => x.in || x.out);
    if (!vs.length) return '';
    const max = Math.max(...vs.map(x => Math.max(x.in, x.out))) || 1, H = 120, top = 18, gw = 72, bw = 22, W = Math.max(vs.length * gw, 300);
    const short = n => n.length > 9 ? n.slice(0, 8) + '…' : n;
    const d1 = x => (Math.round(x * 10) / 10).toString().replace('.', ','), kfmt = v => v >= 1e6 ? d1(v / 1e6) + 'M' : v >= 1e4 ? Math.round(v / 1e3) + 'k' : v >= 1e3 ? d1(v / 1e3) + 'k' : String(Math.round(v));
    const bar = (cx, v, col) => { const h = v / max * H; return `<rect x="${cx - bw / 2}" y="${top + H - h}" width="${bw}" height="${h}" rx="3" fill="${col}"/>` + (v ? `<text x="${cx}" y="${top + H - h - 4}" class="fb-v">${kfmt(v)}</text>` : ''); };
    const g = vs.map((x, i) => {
      const c = i * gw + gw / 2;
      return bar(c - bw / 2 - 2, x.in, '#2f6fd6') + bar(c + bw / 2 + 2, x.out, '#d64545') + `<text x="${c}" y="${top + H + 16}" class="fb-n${x.free ? ' free' : ''}">${esc(short(x.name))}</text>`;
    }).join('');
    return `<div class="fin-bars"><svg viewBox="0 0 ${W} ${top + H + 24}" width="${W}" height="${top + H + 24}" aria-hidden="true"><line x1="0" x2="${W}" y1="${top + H}" y2="${top + H}" stroke="#e5e1d6"/>${g}</svg></div>`;
  }
  // Analiz pasta grafikleri: öndeki hesabın geliri ve gideri kategoriye göre, kaydırmalı iki kart (havale, kredi ve açılış bakiyesi girmez)
  function finPieCat(items, ca) {
    const one = (k, n) => {
      const g = {};
      items.filter(i => cnt(i) && i.kind === k && accIdOf(i) === ca.id).forEach(i => { g[i.title] = (g[i.title] || 0) + (i.amount || 0); });
      const parts = Object.entries(g).map(([x, v]) => ({ k: x, v })).filter(p => p.v > 0).sort((a, b) => b.v - a.v);
      const tot = parts.reduce((a, p) => a + p.v, 0);
      const dots = `<div class="fin-dots"><i class="${n === 0 ? 'on' : ''}"></i><i class="${n === 1 ? 'on' : ''}"></i></div>`;
      const body = parts.length ? `<div class="fin-chart"><div class="fin-pie-w">${pieSvg(parts)}<b class="fin-pie-tot ${k}">${money2(tot, ca.cur)}</b></div></div>
        <div class="fin-legend">${parts.map((p, i) => `<div class="fl-r fl-ro"><i style="background:${PIE[i % PIE.length]}"></i><span>${esc(p.k)}</span><small>${pct(Math.round(p.v / tot * 100))}</small><b>${money2(p.v, ca.cur)}</b></div>`).join('')}</div>` : `<p class="fin-empty">${t('Veri yok.')}</p>`;
      return `<div class="fin-card fin-pc"><b class="fc-name">${t(k === 'in' ? 'Gelir' : 'Gider')}</b>${body}${dots}</div>`;
    };
    if (!items.some(i => cnt(i) && accIdOf(i) === ca.id)) return '';
    return `<div class="fin-cards fin-pies" id="finPies">${one('in', 0)}${one('out', 1)}</div>`;
  }
  // Analiz: bir kontratın kendi dönemindeki gelir ya da gider dağılımı, öndeki hesaba göre; transferler "Transfer" dilimi
  function finChart(items, ca, cid) {
    const k = fin.pkind || 'out', pcat = fin.pcc === cid ? fin.pcat : '';
    const trs = items.filter(i => i.kind === 'tr' && (k === 'out' ? i.rec.from === ca.id : i.rec.to === ca.id)).map(i => {
      const other = accOf(k === 'out' ? i.rec.to : i.rec.from);
      return { title: t('Transfer'), rec: { subcategory: other ? other.name : '' }, amount: k === 'out' ? i.amount : (i.toAmt != null && i.toAmt !== '' ? +i.toAmt : i.amount) };
    });
    const xs = items.filter(i => i.kind === k && accIdOf(i) === ca.id).concat(trs).filter(i => !pcat || i.title === pcat);
    const g = {}; xs.forEach(i => { const n = pcat ? (i.rec.subcategory || t('Diğer')) : i.title; g[n] = (g[n] || 0) + i.amount; });
    const parts = Object.entries(g).map(([n, v]) => ({ k: n, v })).sort((a, b) => b.v - a.v);
    if (!parts.length) return '';
    const tot = parts.reduce((a, p) => a + p.v, 0);
    return `<div class="fin-chart">${pcat ? `<button type="button" class="fin-back" data-pcat="" data-pcc="${esc(cid)}">${icon('back')}${esc(pcat)}</button>` : ''}<div class="fin-pie-w">${pieSvg(parts)}<b class="fin-pie-tot ${k}">${money2(tot, ca.cur)}</b></div></div>
      <div class="fin-legend">${parts.map((p, i) => `<button type="button" class="fl-r"${pcat ? '' : ` data-pcat="${esc(p.k)}" data-pcc="${esc(cid)}"`}><i style="background:${PIE[i % PIE.length]}"></i><span>${esc(p.k)}</span><small>${pct(Math.round(p.v / tot * 100))}</small><b>${money2(p.v, ca.cur)}</b></button>`).join('')}</div>`;
  }
  const fin = { tab: 'gun', y: new Date().getFullYear(), m: new Date().getMonth() };
  // Geminin hesap kesim günü varsa ay, kesimden kesime sayılır (kesimden sonraki gün yeni döneme girer)
  function pkey(d, cut) {
    if (!cut || !d) return (d || '').slice(0, 7);
    const y = +d.slice(0, 4), m = +d.slice(5, 7) - 1, day = +d.slice(8, 10);
    const c = Math.min(Number(cut), new Date(y, m + 1, 0).getDate());
    const n = day > c ? new Date(y, m + 1, 1) : new Date(y, m, 1);
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}`;
  }
  function pRange(y, m, cut) {
    const end = dayOf(y, m, cut), st = dayOf(y, m - 1, cut); st.setDate(st.getDate() + 1);
    const f = d => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
    return `${f(st)} – ${f(end)}`;
  }
  const contractFor = d => db.sections.contract.find(c => (c.startDate || '') <= d && (!c.endDate || c.endDate >= d));
  // Bekleyen kayıtlar: maaş günü gelmiş ama gelir girilmemiş maaş ve tekrarlayan giderler
  function finPending(sc, key) {
    const out = [];
    if (sc && sc.wage && payAlerts().some(c => c.id === sc.id)) {
      const n = today();
      out.push({ kind: 'in', date: isoD(dayOf(n.getFullYear(), n.getMonth(), sc.payDay)), title: t('Maaş'), amount: Number(sc.wage), cur: sc.wageCurrency || 'USD', c: sc });
    }
    recurPending(key, sc && sc.cutDay).forEach(p => {
      const c = contractFor(p.date);
      if (sc && c && c.id !== sc.id) return;
      out.push({ kind: 'out', date: p.date, title: p.r.category || t('Diğer'), amount: p.r.amount, cur: p.r.currency, r: p.r });
    });
    return out;
  }
  function pendPre(p) {
    if (p.kind === 'in') {
      const fs = finStore(), acc = (fs.accounts.find(a => a.cur === p.cur && a.type !== 'card') || fs.accounts[0]).id;
      return { date: p.date, amount: p.amount, category: 'Maaş', acc, contractId: p.c.id };
    }
    const r = p.r;
    return { date: p.date, amount: r.paidAmount || r.amount, pcur: r.paidCur || '', rate: r.rate || '', category: r.category, sub: r.subcategory || '', acc: r.accountId, note: r.note || '', recurId: r.id, contractId: (contractFor(p.date) || selContract() || {}).id || '', onSave: () => { r.handled = r.handled || []; r.handled.push(p.date); } };
  }
  function pendConfirm(p) {
    const pre = pendPre(p), fa = accOf(pre.acc);
    if (p.kind === 'in') db.sections.payment.push({ id: uid(), createdAt: Date.now(), date: pre.date, amount: pre.amount, note: '', contractId: pre.contractId, accountId: pre.acc, currency: fa ? fa.cur : p.cur, category: 'Maaş', subcategory: '' });
    else {
      const r = p.r, x = { id: uid(), createdAt: Date.now(), date: pre.date, amount: r.amount, note: r.note || '', contractId: pre.contractId, accountId: r.accountId, currency: r.currency, category: r.category, subcategory: r.subcategory || '', recurId: r.id };
      if (r.paidCur) Object.assign(x, { paidAmount: r.paidAmount, paidCur: r.paidCur, rate: r.rate });
      db.sections.expense.push(x); pre.onSave();
    }
    save(); financePage();
  }
  // Gelir = yatan ödemeler, gider = harcamalar; para birimine göre ayrı toplanır
  // Seçili kontratın kayıtları; kontratı olmayan eski harcamalar tarihine göre kontrata düşer
  // byDate: kontrat bağından bağımsız, yalnız tarihe göre (Analiz'deki kontrat ve Free dönemleri)
  function finItems(c, byDate) {
    const s = c.startDate || '', e = c.endDate || '9999', inR = x => (x.date || '') >= s && (x.date || '') <= e;
    const mine = byDate ? inR : x => x.contractId ? x.contractId === c.id : inR(x);
    const own = byDate ? inR : x => x.contractId === c.id;
    // Analiz dönemleri: kontrat bittikten sonra yatan maaş o kontratın döneminde sayılır
    const ownP = byDate !== 'per' ? own : x => { const sc = salC(x); return sc ? sc.id === c.id : inR(x); };
    return [
      ...db.sections.payment.filter(ownP).map(p => ({ kind: 'in', rec: p, date: p.date || '', amount: p.amount || 0, cur: p.currency || 'USD', title: p.category || t('Maaş'), sub: [p.subcategory, p.note].filter(Boolean).join(' · ') })),
      ...db.sections.expense.filter(mine).map(x => ({ kind: 'out', rec: x, date: x.date || '', amount: x.amount || 0, cur: x.currency || 'USD', title: x.category || t('Diğer'), sub: [x.subcategory, x.note, x.inst && `${t('Taksit')} ${x.inst.k}/${x.inst.n}`].filter(Boolean).join(' · '), paid: x.paidCur ? money2(x.paidAmount, x.paidCur) : '' })),
      ...finStore().transfers.filter(own).map(r => { const fa = accOf(r.from), ta = accOf(r.to); return { kind: 'tr', rec: r, date: r.date || '', amount: r.amount || 0, cur: fa ? fa.cur : '', title: t('Havale'), sub: [`${fa ? fa.name : '–'} → ${ta ? ta.name : '–'}`, r.note].filter(Boolean).join(' · '), toAmt: r.toAmount, toCur: ta ? ta.cur : '' }; })
    ];
  }
  // Kontrat bittikten sonraki 45 gün içinde, başka kontrata denk gelmeden yatan maaşın kontratı
  function salC(x) {
    const d = x.date || '';
    if (x.category !== 'Maaş' || !d || contractFor(d)) return null;
    return db.sections.contract.filter(c => c.endDate && c.endDate < d && d <= isoD(new Date(parseDate(c.endDate).getTime() + 45 * 864e5))).sort((a, b) => b.endDate.localeCompare(a.endDate))[0] || null;
  }
  // Analiz toplamlarına girmeyenler: kendi hesaplar arası transferler ve "toplamlara girmesin" işaretli kayıtlar (açılış bakiyesi, kredi kullanımı, fon alım satımı...)
  const cnt = i => i.kind !== 'tr' && !i.rec.noTotal;
  // Bütün kayıtlar tarihe göre
  function finAllItems() { return finItems({ startDate: '0000', endDate: '9999' }, true); }
  // Ayın hesap kesim günü: o aya denk gelen kontratınki, yoksa seçili kontratınki
  function cutFor(y, m, sc) { const c = contractFor(isoD(new Date(y, m, 15))); return c ? c.cutDay : (sc && sc.cutDay); }
  function sumBy(items) {
    // Transfer: gönderen hesabın para biriminde gider, alan hesabın para biriminde gelir sayılır
    // Kredi kartı hareketleri nakitten ayrı, kartın kendi satırında toplanır
    const s = {}, add = (cur, k, v) => { if (!cur) return; s[cur] = s[cur] || { in: 0, out: 0 }; s[cur][k] += v || 0; };
    const kOf = (id, cur) => { const a = id && accOf(id); return a && a.type === 'card' ? 'card:' + a.id : cur; };
    items.forEach(i => { if (i.kind === 'tr') { add(kOf(i.rec.from, i.cur), 'out', i.amount); add(kOf(i.rec.to, i.toCur || i.cur), 'in', i.toAmt != null && i.toAmt !== '' ? +i.toAmt : i.amount); } else add(kOf(i.rec.accountId, i.cur), i.kind, i.amount); });
    const o = {}; Object.keys(s).sort((a, b) => a.startsWith('card:') - b.startsWith('card:')).forEach(k => o[k] = s[k]);
    return o;
  }
  // Toplam satırındaki tutar: kart satırları kart ikonuyla gösterilir
  const mk = (v, k) => { if (!k.startsWith('card:')) return money2(v, k); const a = accOf(k.slice(5)); return `<span class="fin-ck">${icon('card')}</span>${money2(v, a ? a.cur : 'USD')}`; };
  const curLines = (s, f, cls) => { const k = Object.keys(s); return k.length ? k.map(c => `<b class="${cls}">${mk(f(s[c], c), c)}</b>`).join('') : `<b class="${cls}">${money2(0)}</b>`; };
  // Hesabın açıldığı gün: kayıtlı değilse kimliğindeki zamandan bulunur
  function accOpened(a) {
    if (a.opened) return a.opened;
    const ms = parseInt(String(a.id || '').slice(0, 8), 36);
    return ms > 1.5e12 && ms < 4.1e12 ? isoD(new Date(ms)) : '';
  }
  function totRow(s, labels, upTo) {
    labels = labels || [t('Gelir'), t('Gider'), t('Toplam')];
    // Kart satırı: Gelir yerine limit, Toplam yerine kullanılabilir limit (limit − kart borcu)
    s = Object.assign({}, s);
    finStore().accounts.filter(a => a.type === 'card' && a.limit && (!upTo || !accOpened(a) || accOpened(a) <= upTo)).forEach(a => { if (!s['card:' + a.id]) s['card:' + a.id] = { in: 0, out: 0 }; });
    const lim = k => { const a = k.startsWith('card:') && accOf(k.slice(5)); return a && a.limit ? a : null; };
    return `<div class="fin-tot"><div><small>${labels[0]}</small>${curLines(s, (v, k) => lim(k) ? Number(lim(k).limit) : v.in, 'in')}</div><div><small>${labels[1]}</small>${curLines(s, v => v.out, 'out')}</div><div><small>${labels[2]}</small>${curLines(s, (v, k) => lim(k) ? Number(lim(k).limit) + accBal(lim(k).id) : v.in - v.out, '')}</div></div>`;
  }
  // Hesap kartları: her hesap ayrı kart, sağa sola kaydırılır; öndeki kartın hareketleri listelenir
  function accIdOf(i) { return i.rec.accountId || (finStore().accounts.find(a => a.cur === i.cur && a.type !== 'card') || {}).id; }
  function touches(i, id) { return i.kind === 'tr' ? i.rec.from === id || i.rec.to === id : accIdOf(i) === id; }
  function accSum(items, id) {
    const o = { in: 0, out: 0 };
    items.forEach(i => {
      if (i.kind === 'tr') { if (i.rec.from === id) o.out += i.amount || 0; if (i.rec.to === id) o.in += i.toAmt != null && i.toAmt !== '' ? +i.toAmt : i.amount || 0; }
      else if (accIdOf(i) === id) o[i.kind] += i.amount || 0;
    });
    return o;
  }
  // items verilirse: seçili kontratta hareketi olan hesaplar ve hiç hareketi olmayan (yeni) hesaplar; yalnız başka kontratlarda kullanılan hesaplar gizlenir
  function finAccs(upTo, items) {
    let accs = finStore().accounts.filter(a => a.type !== 'card' || !upTo || !accOpened(a) || accOpened(a) <= upTo);
    if (items) {
      const fs = finStore(), used = new Set();
      [...db.sections.payment, ...db.sections.expense].forEach(r => r.accountId && used.add(r.accountId));
      fs.transfers.forEach(r => { used.add(r.from); used.add(r.to); });
      const here = accs.filter(a => !used.has(a.id) || items.some(i => touches(i, a.id)));
      if (here.length) accs = here;
    }
    return accs;
  }
  function finCur(accs) { const a = accs.find(x => x.id === fin.acc) || accs[0]; fin.acc = a ? a.id : ''; return a; }
  // trOf verilirse (Analiz): alt alta satırlar; Havale = kendi hesaplar arası net (gelen +, giden −), Kredi = kredi kullanımı (varsa), Toplam = gelir − gider + havale + kredi
  function accCards(accs, sumOf, trOf) {
    const dots = id => accs.length > 1 ? `<div class="fin-dots">${accs.map(x => `<i class="${x.id === id ? 'on' : ''}"></i>`).join('')}</div>` : '';
    const cards = accs.map(a => {
      const v = sumOf(a), lim = a.type === 'card' && a.limit ? Number(a.limit) : null, o = trOf ? trOf(a) : { hv: 0, kr: 0 }, tr = o.hv + o.kr;
      const ic = a.type === 'card' ? `<span class="fin-ck">${icon('card')}</span>` : '';
      const sg = x => `${x > 0 ? '+' : ''}${money2(x, a.cur)}`;
      const trCol = trOf ? `<div><small>${t('Havale')}</small><b>${sg(o.hv)}</b></div>` + (o.kr ? `<div><small>${t('Kredi')}</small><b>${sg(o.kr)}</b></div>` : '') : '';
      return `<div class="fin-card" data-cacc="${esc(a.id)}"><b class="fc-name">${ic}${esc(a.name)}</b><div class="fin-tot${trOf ? ' f4' : ''}"><div><small>${t('Gelir')}</small><b class="in">${money2(lim != null ? lim : v.in, a.cur)}</b></div><div><small>${t('Gider')}</small><b class="out">${money2(v.out, a.cur)}</b></div>${trCol}<div><small>${t('Toplam')}</small><b>${money2(lim != null ? lim + accBal(a.id) : v.in - v.out + tr, a.cur)}</b></div></div>${dots(a.id)}</div>`;
    }).join('');
    return `<div class="fin-cards" id="finCards">${cards}</div>`;
  }
  function financePage() {
    setHeader(t('Finans'), true);
    finCats();
    finFixFree();
    setTimeout(payNotify, 0);
    const months = LANG === 'en' ? ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] : ['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
    const days = LANG === 'en' ? ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] : ['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
    const sc = selContract();
    if (sc && fin.cid !== sc.id) {
      fin.cid = sc.id;
      const e = parseDate(sc.endDate), n = today(), d = e && e < n ? e : n, k = pkey(isoD(d), sc.cutDay);
      fin.y = +k.slice(0, 4); fin.m = +k.slice(5, 7) - 1;
    }
    const all = sc ? finItems(sc) : [];
    const locked = !finActive();
    if (fin.tab === 'grafik') fin.tab = 'kontrat';
    const tabs = [['gun', t('Gün')], ['ay', t('Ay')], ['hesap', t('Hesap')], ['kontrat', t('Analiz')]];
    let nav = '', body = '';
    if (locked || (fin.tab !== 'kontrat' && !sc)) {
      body = locked ? `<div class="fin-lock">${icon('lock')}<b>${t('Finans')}</b><button type="button" class="btn" data-lock="1">${LANG === 'en' ? '€0.99' : '0,99 €'} <small>${t('aylık')}</small></button></div>`
        : `<p class="fin-empty">${t('Veri yok.')}</p>`;
    } else if (fin.tab === 'gun') {
      // Gün ve Ay tarihe göre: gidilen ayın bütün kayıtları, seçili kontrattan bağımsız
      const dall = finAllItems(), key = `${fin.y}-${String(fin.m + 1).padStart(2, '0')}`, cut = cutFor(fin.y, fin.m, sc);
      const upTo = isoD(cut ? dayOf(fin.y, fin.m, cut) : new Date(fin.y, fin.m + 1, 0));
      const perItems = dall.filter(i => pkey(i.date, cut) === key), prevItems = dall.filter(i => pkey(i.date, cut) < key);
      // Kartlar: bu dönemde hareketi olan ya da önceki dönemden bakiye devreden hesaplar
      const carry = id => { const v = accSum(prevItems, id); return Math.abs(v.in - v.out) > 0.005; };
      const shown = new Set(finAccs(upTo, perItems).map(a => a.id));
      finStore().accounts.forEach(a => { if (a.type !== 'card' && carry(a.id)) shown.add(a.id); });
      const accs = finAccs(upTo).filter(a => shown.has(a.id)), ca = finCur(accs), on = i => !ca || touches(i, ca.id);
      const items = perItems.filter(on).sort((a, b) => b.date.localeCompare(a.date));
      nav = `${months[fin.m]} ${fin.y}${cut ? `<small class="fin-per">${pRange(fin.y, fin.m, cut)}</small>` : ''}`;
      const nowKey = pkey(isoD(today()), cut), pend = finPending(sc, key).filter(p => (p.kind !== 'in' || key === nowKey) && (!ca || pendPre(p).acc === ca.id));
      const pendHtml = pend.length ? `<section class="fd fd-pend"><div class="fd-h"><b class="fd-pt">${t('Bekleyen')}</b></div>` + pend.map((p, i) => `<div class="fd-r pend" data-pi="${i}"><span class="fd-c">${esc(t(p.title))}</span><span class="fd-n">${fmt(p.date)}</span><b class="${p.kind}">${money2(p.amount, p.cur)}</b><button type="button" class="icon-btn pend-ok" data-pok="${i}" aria-label="${t('Onayla')}">${icon('check')}</button></div>`).join('') + `</section>` : '';
      fin.pend = pend;
      const byDay = {}; items.forEach(i => (byDay[i.date] = byDay[i.date] || []).push(i));
      // Devir: önceki dönemlerden kalan nakit bakiye bu döneme taşınır (artıysa gelire, eksiyse gidere)
      const daySum = a => { const v = accSum(perItems, a.id); if (a.type !== 'card') { const p = accSum(prevItems, a.id), net = p.in - p.out; if (net > 0) v.in += net; else v.out -= net; } return v; };
      const head = ca ? accCards(accs, daySum) : totRow(sumBy(items), null, upTo);
      const dayList = Object.keys(byDay).map(d => {
        const dd = parseDate(d), s = ca ? accSum(byDay[d], ca.id) : null;
        const inS = s && s.in ? money2(s.in, ca.cur) : '';
        const outS = s && s.out ? money2(s.out, ca.cur) : '';
        return `<section class="fd"><div class="fd-h"><b>${String(dd.getDate()).padStart(2, '0')}</b><i>${days[dd.getDay()]}</i><small>${String(dd.getMonth() + 1).padStart(2, '0')}.${dd.getFullYear()}</small><span class="in">${inS}</span><span class="out">${outS}</span></div>`
          + byDay[d].map(i => `<a class="fd-r" href="#/finans" data-k="${i.kind}" data-id="${esc(i.rec.id)}"><span class="fd-c">${esc(i.title)}</span><span class="fd-n">${esc(i.sub)}</span><b class="${i.kind}">${i.kind === 'tr' ? `${money2(i.amount, i.cur)}<small>${money2(i.toAmt, i.toCur)}</small>` : i.paid ? `${money2(i.amount, i.cur)}<small>${i.paid}</small>` : money2(i.amount, i.cur)}</b></a>`).join('') + `</section>`;
      }).join('');
      // PDF: bu ayın (öndeki hesabın) kayıtları, hesap kartının altındaki indirme ikonuyla
      const pdfBtn = dayList ? `<div class="fin-rngw"><button type="button" class="fin-pdf" data-fpdf="1" aria-label="PDF">${icon('dl')}</button></div>` : '';
      fin.pdf = { head: `<h2>${t('Finans')} · ${months[fin.m]} ${fin.y}</h2><p>${ca ? esc(ca.name) : ''}${cut ? `${ca ? ' · ' : ''}${pRange(fin.y, fin.m, cut)}` : ''}</p>`, bars: '', list: dayList, name: `Finans_${key}${ca ? '_' + ca.name.replace(/[^\wğüşöçıİĞÜŞÖÇ]+/g, '_') : ''}.pdf` };
      body = head + pdfBtn + pendHtml + (dayList || `<p class="fin-empty">${t('Veri yok.')}</p>`);
    } else if (fin.tab === 'hesap') {
      // Seçili kontrattaki hareketlere göre hesap bakiyeleri
      const bal = {}; finStore().accounts.forEach(a => bal[a.id] = 0);
      all.forEach(i => {
        const r = i.rec;
        if (i.kind === 'tr') { if (r.from in bal) bal[r.from] -= r.amount || 0; if (r.to in bal) bal[r.to] += r.toAmount || 0; }
        else { const id = r.accountId || (finStore().accounts.find(x => x.cur === i.cur) || {}).id; if (id in bal) bal[id] += i.kind === 'in' ? i.amount : -i.amount; }
      });
      body = finStore().accounts.map(a => { const ci = cardInfo(a); return `<a class="fk-r" href="#/finans" data-acc="${esc(a.id)}"><span><b>${esc(a.name)}</b><small>${a.type === 'card' ? `${t('Kredi kartı')} · ` : ''}${sym(a.cur)}${a.limit ? ` · ${t('Limit')} ${money2(a.limit, a.cur)}` : ''}</small>${ci && ci.due ? `<small>${t('Ekstre')} ${money2(ci.due, a.cur)}${ci.dueDate ? ` · ${t('Son ödeme')} ${fmt(ci.dueDate)}` : ''}</small>` : ''}</span><span class="fin-r"><b class="${bal[a.id] < 0 ? 'out' : 'in'}">${money2(bal[a.id], a.cur)}</b></span></a>`; }).join('')
        + `<button type="button" class="btn ghost wide fin-addacc" id="accAdd">${t('Hesap ekle')}</button>`;
    } else if (fin.tab === 'ay') {
      nav = String(fin.y);
      const dall = finAllItems(), cutOf = m => cutFor(fin.y, m, sc);
      const yearItems = dall.filter(i => { for (let m = 0; m < 12; m++) if (pkey(i.date, cutOf(m)) === `${fin.y}-${String(m + 1).padStart(2, '0')}`) return true; return false; });
      const accs = finAccs(`${fin.y}-12-31`, yearItems), ca = finCur(accs);
      const rows = [];
      for (let m = 11; m >= 0; m--) {
        const key = `${fin.y}-${String(m + 1).padStart(2, '0')}`;
        const it = yearItems.filter(i => pkey(i.date, cutOf(m)) === key && (!ca || touches(i, ca.id))); if (!it.length) continue;
        if (ca) { const v = accSum(it, ca.id); rows.push(`<a class="fm-r" href="#/finans" data-mon="${m}"><b>${months[m]}</b><span class="in">${money2(v.in, ca.cur)}</span><span class="out">${money2(v.out, ca.cur)}</span><span>${money2(v.in - v.out, ca.cur)}</span></a>`); continue; }
        const s = sumBy(it), cs = Object.keys(s);
        rows.push(`<a class="fm-r" href="#/finans" data-mon="${m}"><b>${months[m]}</b><span class="in">${cs.map(c => mk(s[c].in, c)).join('<br>')}</span><span class="out">${cs.map(c => mk(s[c].out, c)).join('<br>')}</span><span>${cs.map(c => mk(s[c].in - s[c].out, c)).join('<br>')}</span></a>`);
      }
      body = (ca ? accCards(accs, a => accSum(yearItems, a.id)) : totRow(sumBy(yearItems), null, `${fin.y}-12-31`)) + (rows.join('') || `<p class="fin-empty">${t('Veri yok.')}</p>`);
    } else {
      // Analiz: her kontrat kendi tarihleri içinde; kontrat dışına düşen kayıtlar aralardaki Free kartlarında
      const openItems = [];
      fin.pkind = fin.pkind || 'out';
      const accs = finAccs(), ca = finCur(accs);
      const io = its => {
        const v = ca ? accSum(its, ca.id) : null;
        if (v) return `<span><small>${t('Gelir')}</small><b class="in">${money2(v.in, ca.cur)}</b></span><span><small>${t('Gider')}</small><b class="out">${money2(v.out, ca.cur)}</b></span><span><small>${t('Toplam')}</small><b>${money2(v.in - v.out, ca.cur)}</b></span>`;
        const sm = sumBy(its), cs = Object.keys(sm).length ? Object.keys(sm) : ['USD'];
        const col = (k, cls) => cs.map(x => `<b class="${cls}">${mk(sm[x] ? sm[x][k] : 0, x)}</b>`).join('');
        return `<span><small>${t('Gelir')}</small>${col('in', 'in')}</span><span><small>${t('Gider')}</small>${col('out', 'out')}</span><span><small>${t('Toplam')}</small>${cs.map(x => `<b>${mk(sm[x] ? sm[x].in - sm[x].out : 0, x)}</b>`).join('')}</span>`;
      };
      const shift = (d, n) => { const x = parseDate(d); x.setDate(x.getDate() + n); return isoD(x); };
      const per = [];
      // Tarih aralığı: ilk açılışta ilk ve son kayıt arası; takvimden bu aralık içinde değiştirilebilir
      const ds = finAllItems().map(i => i.date).filter(Boolean).sort(), first = ds[0] || '', last = ds[ds.length - 1] || '';
      const clampD = (d, dflt) => !d || d < first || d > last ? dflt : d;
      const rs = clampD(fin.rs, first), re = clampD(fin.re, last) < rs ? last : clampD(fin.re, last);
      fin.rng = { first, last, rs, re };
      const inR = i => !first || (i.date >= rs && i.date <= re);
      const free = (st, en) => {
        if (first) { st = st < rs ? rs : st; en = en > re ? re : en; }
        if (st > en) return '';
        const its = finItems({ startDate: st, endDate: en }, 'per').filter(inR); if (!its.length) return '';
        openItems.push(...its); per.push({ name: t('Off'), its, free: true });
        const dates = `<small>${st > '0000' ? fmt(st) : ''} – ${en < '9999' ? fmt(en) : ''}</small>`;
        return `<div class="fk-c fk-free"><b>${t('Free')}</b>${dates}<span class="fk-io">${io(its)}</span></div>` + (ca ? finChart(its, ca, 'free-' + st) : '');
      };
      const cs = db.sections.contract.slice().sort((a, b) => (b.startDate || '').localeCompare(a.startDate || ''));
      const rows = [];
      if (cs[0] && cs[0].endDate && cs[0].endDate < isoD(today())) rows.push(free(shift(cs[0].endDate, 1), isoD(today())));
      cs.forEach((c, k) => {
        const dates = `<small>${fmt(c.startDate)} – ${c.endDate ? fmt(c.endDate) : t('devam ediyor')}</small>`;
        const older = cs[k + 1], gap = () => { if (c.startDate) rows.push(free(older ? (older.endDate ? shift(older.endDate, 1) : '9999') : '0000', shift(c.startDate, -1))); };
        if (first && ((c.startDate || '') > re || (c.endDate && c.endDate < rs))) return gap();
        const its = finItems(c, 'per').filter(inR); openItems.push(...its); if (its.length) per.push({ name: c.vesselName || '–', its });
        rows.push(`<div class="fk-c"><b>${esc(c.vesselName || '–')}</b>${dates}<span class="fk-io">${io(its)}</span></div>` + (ca ? finChart(its, ca, c.id) : ''));
        gap();
      });
      // Pasta grafikler ve dönem kartları yerine: tarihe göre işlemler (yalnız görmek için); altta gemi adı ya da Off
      // Filtre: en soldaki başlıklar (Maaş, Transfer...), veriden, tekrarsız
      const mine = openItems.filter(i => !ca || touches(i, ca.id));
      const titles = [...new Set(mine.map(i => i.title).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'tr'));
      if (fin.ft && !titles.includes(fin.ft)) fin.ft = '';
      const ft = fin.ft || '', okT = i => !ft || i.title === ft;
      fin.titles = titles;
      const lst = mine.filter(okT).sort((a, b) => b.date.localeCompare(a.date));
      const byDay = {}; lst.forEach(i => (byDay[i.date] = byDay[i.date] || []).push(i));
      const where = i => { const c = contractFor(i.date) || (i.kind === 'in' && salC(i.rec)); return c ? (c.vesselName || '–') : t('Off'); };
      const list = Object.keys(byDay).map(d => {
        const dd = parseDate(d), sm = ca ? accSum(byDay[d].filter(cnt), ca.id) : null;
        return `<section class="fd"><div class="fd-h"><b>${String(dd.getDate()).padStart(2, '0')}</b><i>${days[dd.getDay()]}</i><small>${String(dd.getMonth() + 1).padStart(2, '0')}.${dd.getFullYear()}</small><span class="in">${sm && sm.in ? money2(sm.in, ca.cur) : ''}</span><span class="out">${sm && sm.out ? money2(sm.out, ca.cur) : ''}</span></div>`
          + byDay[d].map(i => `<div class="fd-r fd-ro"><span class="fd-c">${esc(i.title)}<small>${esc(where(i))}</small></span><span class="fd-n">${esc(i.sub)}</span><b class="${i.kind}">${i.kind === 'tr' ? `${money2(i.amount, i.cur)}<small>${money2(i.toAmt, i.toCur)}</small>` : i.paid ? `${money2(i.amount, i.cur)}<small>${i.paid}</small>` : money2(i.amount, i.cur)}</b></div>`).join('') + '</section>';
      }).join('');
      // Analiz toplamları: transferler ve işaretli kayıtlar gelir/gider sayılmaz, listede görünür
      // Havale satırı: kendi hesaplar arası transferler ve fon alım satımı; Kredi satırı: kredi kullanımı, takibe devir; açılış bakiyesi hiçbirine girmez
      const shown = openItems.filter(okT), noTr = shown.filter(cnt);
      const isKr = i => i.kind !== 'tr' && i.rec.noTotal && i.rec.category === 'Kredi', isOpen = i => i.kind !== 'tr' && i.rec.noTotal && i.rec.subcategory === 'Açılış bakiyesi';
      const net = (xs, id) => { const v = accSum(xs, id); return v.in - v.out; };
      const trNet = a => ({ hv: net(shown.filter(i => !cnt(i) && !isKr(i) && !isOpen(i)), a.id), kr: net(shown.filter(isKr), a.id) });
      body = (ca ? accCards(accs, a => accSum(noTr, a.id), trNet) : totRow(sumBy(noTr)))
        + (first ? `<div class="fin-rngw"><button type="button" class="fin-rng" data-rng="1">${fmt(rs)} – ${fmt(re)}${ft ? ` · ${esc(ft)}` : ''}${icon('cal')}</button></div>` : '')
        + (ca ? finPieCat(shown, ca) : '')
        + (list ? "" : `<p class="fin-empty">${t("Veri yok.")}</p>`);
      fin.pdf = null;
    }
    $app.innerHTML = `<div class="fin-top">${nav ? `<div class="fin-nav"><button type="button" class="fin-arr" data-step="-1" aria-label="‹">${icon('back')}</button><b>${nav}</b><button type="button" class="fin-arr" data-step="1" aria-label="›">${icon('fwd')}</button></div>` : ''}
      <div class="fin-tabs">${tabs.map(([k, l]) => `<button type="button" data-tab="${k}" class="${fin.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      ${body}${!['kontrat', 'hesap'].includes(fin.tab) && sc && !locked ? `<button type="button" class="fab" id="finAdd" aria-label="${t('Yeni kayıt')}">${icon('plus')}</button>` : ''}`;

    $app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { fin.tab = b.dataset.tab; fin.pcat = ''; financePage(); });
    $app.querySelectorAll('[data-pcat]').forEach(b => b.onclick = () => { fin.pcat = b.dataset.pcat; fin.pcc = b.dataset.pcc || ''; const y = window.scrollY; financePage(); window.scrollTo(0, y); });
    $app.querySelectorAll('[data-pkind]').forEach(b => b.onclick = () => { fin.pkind = b.dataset.pkind; fin.pcat = ''; const y = window.scrollY; financePage(); window.scrollTo(0, y); });
    const rb = $app.querySelector('[data-rng]');
    if (rb) rb.onclick = () => {
      const r = fin.rng;
      showSheet(t('Tarih'), `<div class="fin-rng-f"><input type="date" id="rgS" value="${r.rs}" min="${r.first}" max="${r.last}"><span>–</span><input type="date" id="rgE" value="${r.re}" min="${r.first}" max="${r.last}"></div>
        <div class="actions"><button type="button" class="btn wide" id="rgOk">${t('Kaydet')}</button></div>
        <div class="fin-flt">${[['', t('Tümü')], ...(fin.titles || []).map(x => [x, x])].map(([v, l]) => `<button type="button" data-ft="${esc(v)}" class="${(fin.ft || '') === v ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>`, sheet => {
        const apply = () => {
          let a = sheet.querySelector('#rgS').value || r.first, b = sheet.querySelector('#rgE').value || r.last;
          if (a > b) [a, b] = [b, a];
          fin.rs = a; fin.re = b;
        };
        sheet.querySelector('#rgOk').onclick = () => { apply(); hideSheet(() => financePage()); };
        sheet.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { apply(); fin.ft = b.dataset.ft; hideSheet(() => financePage()); });
      }, true);
    };
    const pb = $app.querySelector('[data-fpdf]');
    if (pb) pb.onclick = () => finPdf();
    $app.querySelectorAll('[data-pcur]').forEach(b => b.onclick = () => { fin.pcur = b.dataset.pcur; financePage(); });
    $app.querySelectorAll('[data-step]').forEach(b => b.onclick = () => {
      const st = +b.dataset.step;
      if (fin.tab === 'ay') fin.y += st; else { fin.m += st; if (fin.m < 0) { fin.m = 11; fin.y--; } if (fin.m > 11) { fin.m = 0; fin.y++; } }
      financePage();
    });
    $app.querySelectorAll('[data-mon]').forEach(a => a.onclick = e => { e.preventDefault(); fin.m = +a.dataset.mon; fin.tab = 'gun'; financePage(); });
    $app.querySelectorAll('[data-lock]').forEach(a => a.onclick = e => { e.preventDefault(); finSubSheet(() => financePage()); });
    $app.querySelectorAll('[data-pi]').forEach(a => a.onclick = e => {
      const ok = e.target.closest('[data-pok]'), p = fin.pend[+a.dataset.pi];
      if (ok) pendConfirm(p); else finSheet(p.kind, null, pendPre(p));
    });
    $app.querySelectorAll('.fd-r:not(.pend):not(.fd-ro)').forEach(a => a.onclick = e => { e.preventDefault(); const k = a.dataset.k, list = k === 'tr' ? finStore().transfers : db.sections[k === 'in' ? 'payment' : 'expense']; finSheet(k, list.find(r => r.id === a.dataset.id)); });
    $app.querySelectorAll('[data-acc]').forEach(a => a.onclick = e => { e.preventDefault(); accSheet(() => financePage(), accOf(a.dataset.acc)); });
    const aa = document.getElementById('accAdd'); if (aa) aa.onclick = () => accSheet(() => financePage());
    const fa = document.getElementById('finAdd'); if (fa) fa.onclick = () => finSheet('out', null, fin.acc && accOf(fin.acc) ? { acc: fin.acc, lock: true } : null);
    // Pasta kartları: kaydırılan kart (gelir / gider) yeniden çizimde korunur
    const fp = document.getElementById('finPies');
    if (fp) {
      const w = () => fp.children[1] ? fp.children[1].offsetLeft - fp.children[0].offsetLeft : fp.clientWidth;
      const fit = () => { const c = fp.children[fin.pie || 0]; if (c) fp.style.height = c.offsetHeight + 'px'; };
      fp.scrollLeft = (fin.pie || 0) * w(); fit();
      fp.addEventListener('scroll', () => { fin.pie = Math.round(fp.scrollLeft / w()); fit(); }, { passive: true });
    }
    const fc = document.getElementById('finCards');
    if (fc) {
      const cards = [...fc.children], idx = Math.max(0, cards.findIndex(c => c.dataset.cacc === fin.acc));
      const step = () => cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : fc.clientWidth;
      fc.scrollLeft = idx * step();
      let tm;
      fc.addEventListener('scroll', () => {
        clearTimeout(tm);
        tm = setTimeout(() => {
          const c = cards[Math.round(fc.scrollLeft / step())];
          if (c && c.dataset.cacc !== fin.acc) { fin.acc = c.dataset.cacc; const y = window.scrollY; financePage(); window.scrollTo(0, y); }
        }, 140);
      }, { passive: true });
    }
  }
  // Gelir / gider / transfer: etiket solda, değer sağda; hesap, kategori ve alt kategori düğmeyle seçilir, yenisi + ile eklenir
  // Kontrat: maaş miktarı, maaş günü ve geminin hesap kesim günü
  function payDaySheet(c) {
    if (!c) return;
    let cur = c.wageCurrency || 'USD';
    const opts = v => `<option value="">–</option>` + Array.from({ length: 31 }, (_, i) => i + 1).map(d => `<option value="${d}"${Number(v) === d ? ' selected' : ''}>${d}</option>`).join('');
    const segs = () => ['USD', 'EUR', 'TRY', 'GBP'].map(x => `<button type="button" class="chip${x === cur ? ' on' : ''}" data-wcur="${x}">${sym(x)}</button>`).join('');
    showSheet(c.vesselName || t('Kontrat'), `<label class="fl"><span>${t('Maaş')}</span><input type="number" id="pdWage" min="0" step="0.01" inputmode="decimal" value="${c.wage ?? ''}"></label>
      <div class="fl"><span>${t('Para birimi')}</span><div class="chips" id="pdCur">${segs()}</div></div>
      <label class="fl"><span>${t('Maaş günü')}</span><select id="pdSel">${opts(c.payDay)}</select></label>
      <label class="fl"><span>${t('Hesap kesim günü')}</span><select id="pdCut">${opts(c.cutDay)}</select></label>
      <div class="actions"><button type="button" class="btn wide" id="pdOk">${t('Kaydet')}</button></div>`, sheet => {
      const box = sheet.querySelector('#pdCur');
      box.onclick = e => { const b = e.target.closest('[data-wcur]'); if (!b) return; cur = b.dataset.wcur; box.innerHTML = segs(); };
      sheet.querySelector('#pdOk').onclick = () => {
        const v = sheet.querySelector('#pdSel').value, cut = sheet.querySelector('#pdCut').value, w = sheet.querySelector('#pdWage').value;
        c.payDay = v ? Number(v) : null; c.cutDay = cut ? Number(cut) : null; c.wage = w === '' ? null : Number(w); c.wageCurrency = cur; save();
        if (v && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
        hideSheet(() => financePage());
      };
    }, true);
  }
  function finSheet(kind, rec, pre) {
    const sc = selContract(), fs = finStore();
    pre = pre || {};
    const defAcc = pre.acc || (rec && (rec.accountId || rec.from)) || (fin.acc && accOf(fin.acc) ? fin.acc : '') || (fs.accounts.find(a => a.cur === (sc && sc.wageCurrency)) || fs.accounts[0]).id;
    const rc = rec && rec.recurId ? fs.recurring.find(r => r.id === rec.recurId) : null;
    const st = {
      kind, date: pre.date || (rec ? rec.date : isoD(today())), amount: pre.amount ?? (rec ? (rec.paidCur ? rec.paidAmount : rec.amount) : ''), note: pre.note ?? (rec ? rec.note || '' : ''),
      contractId: pre.contractId || (rec && rec.contractId) || (sc && sc.id) || '', acc: defAcc, to: rec && rec.to || '', rate: pre.rate || (rec && rec.rate) || '',
      category: pre.category || (rec ? rec.category || (kind === 'in' ? 'Maaş' : '') : (kind === 'in' ? 'Maaş' : '')), sub: pre.sub ?? (rec && rec.subcategory || ''), adding: '', newText: '',
      pcur: pre.pcur || (rec && rec.paidCur) || '', rep: !!rc, repCount: rc && rc.count ? String(rc.count) : '', inst: 1
    };
    const chips = (list, val, attr) => list.map(([v, l]) => `<button type="button" class="chip${v === val ? ' on' : ''}" data-${attr}="${esc(v)}">${esc(l)}</button>`).join('');
    // Öndeki hesap kartından açıldıysa hesap o karta kilitli; transferde alıcı listesinde gönderen hesap yok
    const lock = pre.lock && !rec ? pre.acc : '';
    const accChips = (val, attr) => chips(fs.accounts.filter(a => attr === 'acc' && lock ? a.id === lock : !(attr === 'to' && lock && a.id === lock)).map(a => [a.id, a.name === a.cur ? sym(a.cur) : `${a.name} · ${sym(a.cur)}`]), val, attr);
    const addBox = w => st.adding === w ? `<span class="chip-add"><input type="text" id="fNew" placeholder="${w === 'cat' ? t('Kategori') : t('Alt kategori')}"><button type="button" class="chip on" id="fNewOk">${t('Ekle')}</button></span>` : `<button type="button" class="chip plus" data-add="${w}">+</button>`;
    const render = sheet => {
      const fa = accOf(st.acc), ta = accOf(st.to), diff = fa && ta && fa.cur !== ta.cur;
      let mid;
      if (st.kind === 'tr') {
        const res = diff ? Number(st.amount) * Number(st.rate) : Number(st.amount);
        mid = `<div class="fl"><span>${t('Kimden')}</span><div class="chips">${accChips(st.acc, 'acc')}</div></div>
          <div class="fl"><span>${t('Kime')}</span><div class="chips">${accChips(st.to, 'to')}<button type="button" class="chip plus" data-newacc="1">+</button></div></div>
          <label class="fl"><span>${t('Tutar')}${fa ? ` <small>${sym(fa.cur)}</small>` : ''}</span><input type="number" id="fAmt" min="0" step="0.01" inputmode="decimal" value="${st.amount ?? ''}"></label>
          ${diff ? `<label class="fl"><span>${t('Kur')} <small>1 ${sym(fa.cur)} =</small></span><input type="number" id="fRate" min="0" step="0.0001" inputmode="decimal" value="${st.rate ?? ''}"></label>` : ''}
          ${ta ? `<p class="fin-res">${res ? money2(res, ta.cur) : ''}</p>` : ''}`;
      } else {
        const cats = finCats(st.kind), cat = cats.find(c => c.name === st.category);
        mid = `<div class="fl"><span>${t('Hesap')}</span><div class="chips">${accChips(st.acc, 'acc')}${lock ? '' : '<button type="button" class="chip plus" data-newacc="1">+</button>'}</div></div>
          <div class="fl"><span>${t('Kategori')}</span><div class="chips">${chips(cats.map(c => [c.name, t(c.name)]), st.category, 'cat')}${addBox('cat')}<button type="button" class="chip plus" data-catedit="1" aria-label="${t('Düzenle')}">${icon('edit')}</button></div></div>
          ${cat ? `<div class="fl"><span>${t('Alt kategori')}</span><div class="chips">${chips(cat.subs.map(x => [x, x]), st.sub, 'sub')}${addBox('sub')}</div></div>` : ''}`;
        if (st.kind === 'out') {
          const pc = st.pcur || (fa ? fa.cur : 'USD'), other = fa && pc !== fa.cur, res = Number(st.amount) * Number(st.rate);
          mid += `<div class="fl"><span>${t('Para birimi')}</span><div class="chips">${['USD', 'EUR', 'TRY', 'GBP'].map(x => `<button type="button" class="chip${x === pc ? ' on' : ''}" data-pcur2="${x}">${sym(x)}</button>`).join('')}</div></div>
            <label class="fl"><span>${t('Tutar')} <small>${sym(pc)}</small></span><input type="number" id="fAmt" min="0" step="0.01" inputmode="decimal" value="${st.amount ?? ''}"></label>
            ${other ? `<label class="fl"><span>${t('Kur')} <small>1 ${sym(pc)} =</small></span><input type="number" id="fRate" min="0" step="0.0001" inputmode="decimal" value="${st.rate ?? ''}"></label><p class="fin-res">${res ? money2(res, fa.cur) : ''}</p>` : ''}
            ${!rec && !pre.recurId && fa && fa.type === 'card' ? `<label class="fl"><span>${t('Taksit')}</span><select id="fInst"><option value="1">${t('Tek çekim')}</option>${Array.from({ length: 35 }, (_, i) => i + 2).map(n => `<option value="${n}"${n === st.inst ? ' selected' : ''}>${n}</option>`).join('')}</select></label>${st.inst > 1 ? `<p class="fin-res fin-inst">${(other ? res : Number(st.amount)) ? `${st.inst} × ${money2((other ? res : Number(st.amount)) / st.inst, other ? fa.cur : pc)}` : ''}</p>` : ''}` : ''}
            ${pre.recurId || st.inst > 1 || (rec && rec.inst) ? '' : `<div class="fl"><span>${t('Tekrarla')}</span><div class="chips"><button type="button" class="chip${st.rep ? ' on' : ''}" data-rep="1">${t('Her ay')}</button></div></div>
            ${st.rep ? `<label class="fl"><span>${t('Ay sayısı')}</span><input type="number" id="fRepN" min="2" step="1" inputmode="numeric" placeholder="∞" value="${esc(st.repCount)}"></label>` : ''}`}`;
        } else mid += `<label class="fl"><span>${t('Tutar')}${fa ? ` <small>${sym(fa.cur)}</small>` : ''}</span><input type="number" id="fAmt" min="0" step="0.01" inputmode="decimal" value="${st.amount ?? ''}"></label>`;
      }
      sheet.querySelector('#finForm').innerHTML = `
        <div class="fk-seg">${rec ? '' : [['in', t('Gelir')], ['out', t('Gider')], ['tr', t('Transfer')]].map(([k, l]) => `<button type="button" data-kind="${k}" class="${st.kind === k ? 'on ' + k : ''}">${l}</button>`).join('')}</div>
        <label class="fl"><span>${t('Tarih')}</span><input type="date" id="fDate" value="${esc(st.date)}"></label>
        ${mid}
        <label class="fl"><span>${t('Not')}</span><input type="text" id="fNote" value="${esc(st.note)}"></label>
        <div class="actions"><button type="button" class="btn wide" id="fOk">${t('Kaydet')}</button>${rec ? `<button type="button" class="btn ghost wide" id="fDel">${t('Sil')}</button>` : ''}</div>`;
    };
    const keep = sheet => {
      const v = id => { const el = sheet.querySelector(id); return el ? el.value : null; };
      if (v('#fNew') !== null) st.newText = v('#fNew');
      st.date = v('#fDate'); st.note = v('#fNote');
      if (v('#fAmt') !== null) st.amount = v('#fAmt');
      if (v('#fRate') !== null) st.rate = v('#fRate');
      if (v('#fRepN') !== null) st.repCount = v('#fRepN');
    };
    const title = rec ? { in: t('Gelir'), out: t('Gider'), tr: t('Transfer') }[kind] : t('Yeni kayıt');
    showSheet(title, `<div id="finForm"></div>`, sheet => {
      render(sheet);
      sheet.addEventListener('change', e => { if (e.target.id === 'fInst') { keep(sheet); st.inst = Number(e.target.value) || 1; if (st.inst > 1) st.rep = false; render(sheet); } });
      sheet.addEventListener('input', e => {
        if (st.kind === 'out' && (e.target.id === 'fAmt' || e.target.id === 'fRate')) {
          keep(sheet); const fa = accOf(st.acc), pc = st.pcur || (fa ? fa.cur : 'USD'), other = fa && pc !== fa.cur, res = Number(st.amount) * Number(st.rate);
          const p = sheet.querySelector('.fin-res:not(.fin-inst)'); if (p && fa) p.textContent = res ? money2(res, fa.cur) : '';
          if (st.inst > 1) { const v = other ? res : Number(st.amount); const q = sheet.querySelector('.fin-inst'); if (q) q.textContent = v ? `${st.inst} × ${money2(v / st.inst, other ? fa.cur : pc)}` : ''; }
          return;
        }
        if (st.kind === 'tr' && (e.target.id === 'fAmt' || e.target.id === 'fRate')) { keep(sheet); const p = sheet.querySelector('.fin-res'); const fa = accOf(st.acc), ta = accOf(st.to); if (ta) { const res = fa && fa.cur !== ta.cur ? Number(st.amount) * Number(st.rate) : Number(st.amount); if (p) p.textContent = res ? money2(res, ta.cur) : ''; } }
      });
      sheet.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.kind) { keep(sheet); if (st.kind !== b.dataset.kind) { st.category = b.dataset.kind === 'in' ? 'Maaş' : ''; st.sub = ''; } st.kind = b.dataset.kind; st.adding = ''; render(sheet); }
        else if (b.dataset.acc) { keep(sheet); st.acc = b.dataset.acc; if ((accOf(st.acc) || {}).type !== 'card') st.inst = 1; if (st.to === st.acc) st.to = ''; render(sheet); }
        else if (b.dataset.pcur2) { keep(sheet); st.pcur = b.dataset.pcur2; render(sheet); }
        else if (b.dataset.rep) { keep(sheet); st.rep = !st.rep; render(sheet); }
        else if (b.dataset.to) { keep(sheet); if (b.dataset.to !== st.acc) st.to = b.dataset.to; render(sheet); }
        else if (b.dataset.catedit) { catSheet(st.kind, () => finSheet(st.kind, rec)); }
        else if (b.dataset.newacc) { accSheet(() => finSheet(st.kind, rec)); }
        else if (b.dataset.cat) { keep(sheet); if (st.category !== b.dataset.cat) st.sub = ''; st.category = b.dataset.cat; st.adding = ''; render(sheet); }
        else if (b.dataset.sub) { keep(sheet); st.sub = st.sub === b.dataset.sub ? '' : b.dataset.sub; st.adding = ''; render(sheet); }
        else if (b.dataset.add) { keep(sheet); st.adding = b.dataset.add; render(sheet); const nw = sheet.querySelector('#fNew'); if (nw) nw.focus(); }
        else if (b.id === 'fNewOk') {
          keep(sheet); const v = (st.newText || '').trim(), cats = finCats(st.kind);
          if (v) {
            if (st.adding === 'cat') { if (!cats.some(c => c.name === v)) cats.push({ name: v, subs: [] }); st.category = v; st.sub = ''; }
            else { const c = cats.find(x => x.name === st.category); if (c && !c.subs.includes(v)) c.subs.push(v); st.sub = v; }
            save();
          }
          st.adding = ''; st.newText = ''; render(sheet);
        } else if (b.id === 'fDel') {
          if (kind === 'tr') fs.transfers = fs.transfers.filter(r => r.id !== rec.id);
          else { const sk = kind === 'in' ? 'payment' : 'expense'; db.sections[sk] = db.sections[sk].filter(r => r.id !== rec.id && !(rec.inst && r.inst && r.inst.id === rec.inst.id)); }
          save(); hideSheet(() => financePage());
        } else if (b.id === 'fOk') {
          keep(sheet);
          const amt = Number(st.amount), fa = accOf(st.acc), ta = accOf(st.to), diff = fa && ta && fa.cur !== ta.cur;
          const miss = st.kind === 'tr'
            ? [!st.date && t('Tarih'), !st.to && t('Kime'), !amt && t('Tutar'), diff && !Number(st.rate) && t('Kur')]
            : [!st.date && t('Tarih'), !st.category && t('Kategori'), !amt && t('Tutar'), st.kind === 'out' && fa && st.pcur && st.pcur !== fa.cur && !Number(st.rate) && t('Kur')];
          if (miss.filter(Boolean).length) { toast(t('Doldurulması gereken alan: {f}', { f: miss.filter(Boolean).join(', ') })); return; }
          const out = rec ? rec : { id: uid(), createdAt: Date.now() };
          Object.assign(out, { date: st.date, amount: amt, note: st.note, contractId: st.contractId });
          if (st.kind === 'tr') {
            Object.assign(out, { from: st.acc, to: st.to, rate: diff ? Number(st.rate) : 1, toAmount: diff ? amt * Number(st.rate) : amt });
            if (!rec) fs.transfers.push(out);
          } else {
            Object.assign(out, { accountId: st.acc, currency: fa ? fa.cur : 'USD', category: st.category, subcategory: st.sub || '' });
            delete out.paidAmount; delete out.paidCur; if (st.kind !== 'tr') delete out.rate;
            if (st.kind === 'out' && fa && st.pcur && st.pcur !== fa.cur) Object.assign(out, { amount: amt * Number(st.rate), paidAmount: amt, paidCur: st.pcur, rate: Number(st.rate) });
            if (pre.recurId) out.recurId = pre.recurId;
            const n = st.kind === 'out' && !rec && fa && fa.type === 'card' && st.inst > 1 ? st.inst : 1;
            if (n > 1) {
              // Kart taksiti: ana tutar aylara bölünür, her taksit alışveriş gününde sonraki aylara düşer
              // Kartın kesim günü varsa ilk taksit alışverişten sonraki ilk ekstreye, sonrakiler her ayın kesim gününe düşer
              const gid = uid(), per = v => Math.floor(v / n * 100) / 100;
              let d0 = parseDate(st.date);
              if (fa.cutDay) { const c = dayOf(d0.getFullYear(), d0.getMonth(), fa.cutDay); d0 = d0 > c ? dayOf(d0.getFullYear(), d0.getMonth() + 1, fa.cutDay) : c; }
              const day = fa.cutDay ? Number(fa.cutDay) : d0.getDate();
              for (let k = 0; k < n; k++) {
                const last = k === n - 1, part = v => last ? Math.round((v - per(v) * (n - 1)) * 100) / 100 : per(v);
                const ds = isoD(dayOf(d0.getFullYear(), d0.getMonth() + k, day));
                const x = Object.assign({}, out, { id: k ? uid() : out.id, date: ds, amount: part(out.amount), contractId: (contractFor(ds) || {}).id || st.contractId, inst: { id: gid, k: k + 1, n, total: out.paidCur ? out.paidAmount : out.amount, buy: st.date } });
                if (out.paidCur) x.paidAmount = part(out.paidAmount);
                db.sections.expense.push(x);
              }
            } else if (!rec) db.sections[st.kind === 'in' ? 'payment' : 'expense'].push(out);
            if (pre.onSave) pre.onSave(out);
            // Tekrarlayan gider: kayıt şablon olur, sonraki aylar aynı gün bekleyen olarak düşer
            if (st.kind === 'out' && !pre.recurId && n === 1) {
              const cnt = Number(st.repCount) > 1 ? Math.floor(Number(st.repCount)) : null;
              const tpl = { amount: out.amount, currency: out.currency, paidAmount: out.paidAmount, paidCur: out.paidCur, rate: out.rate, accountId: out.accountId, category: out.category, subcategory: out.subcategory, note: out.note };
              const ex = out.recurId ? fs.recurring.find(r => r.id === out.recurId) : null;
              if (st.rep && ex) { ex.count = cnt; if (ex.srcId === out.id) Object.assign(ex, tpl, { start: out.date, day: +out.date.slice(8, 10) }); }
              else if (st.rep) { const r = Object.assign({ id: uid(), srcId: out.id, start: out.date, day: +out.date.slice(8, 10), count: cnt, handled: [] }, tpl); fs.recurring.push(r); out.recurId = r.id; }
              else if (ex) { fs.recurring = fs.recurring.filter(r => r.id !== ex.id); delete out.recurId; }
            }
          }
          const k = pkey(st.date, (db.sections.contract.find(c => c.id === st.contractId) || {}).cutDay); fin.y = +k.slice(0, 4); fin.m = +k.slice(5, 7) - 1; if (fin.tab === 'kontrat' || fin.tab === 'hesap') fin.tab = 'gun';
          save(); hideSheet(() => financePage());
        }
      };
    }, true);
  }
  // Hesap ekle / düzenle; kaydı olan hesap silinmez (bakiye bozulmasın)
  function accSheet(after, acc) {
    let cur = acc ? acc.cur : 'USD', typ = acc && acc.type === 'card' ? 'card' : 'bank';
    const fs = finStore();
    const used = acc && (db.sections.payment.some(r => r.accountId === acc.id) || db.sections.expense.some(r => r.accountId === acc.id) || fs.transfers.some(r => r.from === acc.id || r.to === acc.id));
    const segs = () => ['USD', 'EUR', 'TRY', 'GBP'].map(x => `<button type="button" class="chip${x === cur ? ' on' : ''}" data-acur="${x}">${sym(x)}</button>`).join('');
    const dsel = (id, v) => `<select id="${id}"><option value="">–</option>${Array.from({ length: 31 }, (_, i) => i + 1).map(d => `<option value="${d}"${Number(v) === d ? ' selected' : ''}>${d}</option>`).join('')}</select>`;
    const types = () => [['bank', t('Hesap')], ['card', t('Kredi kartı')]].map(([k, l]) => `<button type="button" class="chip${k === typ ? ' on' : ''}" data-atyp="${k}">${l}</button>`).join('');
    const cardF = () => typ === 'card' ? `<label class="fl"><span>${t('Limit')}</span><input type="number" id="accLim" min="0" step="0.01" inputmode="decimal" value="${acc && acc.limit ? acc.limit : ''}"></label>
      <label class="fl"><span>${t('Hesap kesim günü')}</span>${dsel('accCut', acc && acc.cutDay)}</label>
      <label class="fl"><span>${t('Son ödeme günü')}</span>${dsel('accDue', acc && acc.dueDay)}</label>` : '';
    showSheet(acc ? t('Hesabı düzenle') : t('Hesap ekle'), `<div class="fl"><span>${t('Tür')}</span><div class="chips" id="accTyp">${types()}</div></div>
      <label class="fl"><span>${t('Ad')}</span><input type="text" id="accName" value="${acc ? esc(acc.name) : ''}"></label>
      <div class="fl"><span>${t('Para birimi')}</span><div class="chips" id="accCur">${segs()}</div></div>
      <div id="accCard">${cardF()}</div>
      <div class="actions"><button type="button" class="btn wide" id="accOk">${t('Kaydet')}</button>${acc ? `<button type="button" class="btn ghost wide" id="accDel">${t('Sil')}</button>` : ''}</div>`, sheet => {
      const box = sheet.querySelector('#accCur');
      const tb = sheet.querySelector('#accTyp');
      tb.onclick = e => { const b = e.target.closest('[data-atyp]'); if (!b) return; typ = b.dataset.atyp; tb.innerHTML = types(); sheet.querySelector('#accCard').innerHTML = cardF(); };
      box.onclick = e => { const b = e.target.closest('[data-acur]'); if (!b) return; if (used && b.dataset.acur !== acc.cur) { toast(t('Bu hesapta kayıt var, para birimi değişmez.')); return; } cur = b.dataset.acur; box.innerHTML = segs(); };
      sheet.querySelector('#accOk').onclick = () => {
        const name = sheet.querySelector('#accName').value.trim();
        if (!name) { toast(t('Doldurulması gereken alan: {f}', { f: t('Ad') })); return; }
        const v = id => { const el = sheet.querySelector(id); return el ? el.value : ''; };
        const extra = typ === 'card' ? { type: 'card', limit: v('#accLim') ? Number(v('#accLim')) : null, cutDay: v('#accCut') ? Number(v('#accCut')) : null, dueDay: v('#accDue') ? Number(v('#accDue')) : null } : { type: 'bank', limit: null, cutDay: null, dueDay: null };
        if (acc) Object.assign(acc, { name, cur }, extra); else fs.accounts.push(Object.assign({ id: uid(), name, cur, opened: isoD(today()) }, extra));
        save(); hideSheet(after);
      };
      const del = sheet.querySelector('#accDel');
      if (del) del.onclick = () => {
        if (used) { toast(t('Bu hesapta kayıt var, önce kayıtları sil.')); return; }
        fs.accounts = fs.accounts.filter(a => a.id !== acc.id); save(); hideSheet(after);
      };
    }, true);
  }
  // Kategorileri ve alt kategorileri düzenle: ad değişirse eski kayıtlar da yeni adı alır
  function catSheet(kind, after) {
    const cats = finCats(kind), sk = kind === 'in' ? 'payment' : 'expense';
    const draft = cats.map(c => ({ old: c.name, name: c.name, subs: c.subs.map(s => ({ old: s, name: s })) }));
    const render = sheet => {
      sheet.querySelector('#catBox').innerHTML = draft.map((c, i) => `<div class="cat-ed">
        <div class="cat-row"><input type="text" data-ci="${i}" value="${esc(c.name)}"><button type="button" class="icon-btn picker-x" data-cdel="${i}" aria-label="${t('Sil')}">${icon('x')}</button></div>
        ${c.subs.map((s, j) => `<div class="cat-row sub"><input type="text" data-ci="${i}" data-si="${j}" value="${esc(s.name)}"><button type="button" class="icon-btn picker-x" data-cdel="${i}" data-sdel="${j}" aria-label="${t('Sil')}">${icon('x')}</button></div>`).join('')}
      </div>`).join('');
    };
    const keep = sheet => sheet.querySelectorAll('[data-ci]').forEach(inp => { const c = draft[+inp.dataset.ci]; if (inp.dataset.si != null) c.subs[+inp.dataset.si].name = inp.value; else c.name = inp.value; });
    showSheet(t('Kategoriler'), `<div id="catBox"></div><div class="actions"><button type="button" class="btn wide" id="catOk">${t('Kaydet')}</button></div>`, sheet => {
      render(sheet);
      sheet.onclick = e => {
        const b = e.target.closest('[data-cdel]');
        if (b) { keep(sheet); const i = +b.dataset.cdel; if (b.dataset.sdel != null) draft[i].subs.splice(+b.dataset.sdel, 1); else draft.splice(i, 1); render(sheet); return; }
        if (e.target.closest('#catOk')) {
          keep(sheet);
          const out = draft.filter(c => c.name.trim()).map(c => {
            const n = c.name.trim();
            db.sections[sk].forEach(r => {
              if (r.category !== c.old) return;
              r.category = n;
              const s = c.subs.find(x => x.old === r.subcategory); if (s && s.name.trim()) r.subcategory = s.name.trim();
            });
            return { name: n, subs: c.subs.map(s => s.name.trim()).filter(Boolean) };
          });
          cats.splice(0, cats.length, ...out); save(); hideSheet(after);
        }
      };
    }, true);
  }

  // ---------- Analiz ----------
  function contractDays(c) {
    const s = parseDate(c.startDate); if (!s) return 0;
    const e = parseDate(c.endDate) || today();
    return Math.max(0, daysBetween(s, e) + 1);
  }
  function contractSpan(c) { return calSpan(parseDate(c.startDate), parseDate(c.endDate) || today()); }
  function servedSpan(c) {
    const s = parseDate(c.startDate), now = today(); if (!s || s > now) return calSpan(null);
    const e = parseDate(c.endDate); return calSpan(s, !e || e > now ? now : e);
  }
  function spanSum(list) { return list.reduce((a, c) => addSpan(a, servedSpan(c)), calSpan(null)); }
  // Toplam deniz hizmeti: devam eden sözleşmede yalnızca bugüne kadar geçen günler sayılır, ileriki günler sayılmaz.
  function servedDays(c) {
    const s = parseDate(c.startDate), now = today(); if (!s || s > now) return 0;
    const e = parseDate(c.endDate); const end = !e || e > now ? now : e;
    return Math.max(0, daysBetween(s, end) + 1);
  }
  function totalSeaDays() { return db.sections.contract.reduce((t, c) => t + servedDays(c), 0); }
  function totalSeaSpan() { return spanSum(db.sections.contract); }
  function groupDays(key) {
    const m = {};
    db.sections.contract.forEach(c => { const k = c[key] || t('Belirtilmemiş'); m[k] = addSpan(m[k] || calSpan(null), servedSpan(c)); });
    return Object.entries(m).map(([k, sp]) => [k, sp.days, sp]).sort((a, b) => b[1] - a[1]);
  }
  // Süreyi sayılar büyük, birimler küçük olacak şekilde yazar
  function durHtml(days) {
    const w = durationText(days).split(' '); let h = '';
    for (let i = 0; i < w.length; i += 2) h += `<span class="du"><b>${w[i]}</b> ${esc(w[i + 1])}</span> `;
    return h.trim();
  }
  function pct(n) { return LANG === 'tr' ? '%' + n : n + '%'; }
  function chartBlock(title, entries) {
    if (!entries.length) return '';
    const total = entries.reduce((s, e) => s + e[1], 0) || 1;
    return `<div class="panel an-group"><h3>${esc(title)}</h3>${entries.map(e => {
      const p = Math.round(e[1] / total * 100);
      return `<div class="an-row"><span class="an-name">${esc(e[0])}</span><b>${pct(p)}</b><small>${durationText(e[2] || e[1])}</small><i><u style="width:${Math.max(p, 2)}%"></u></i></div>`;
    }).join('')}</div>`;
  }
  function analysisPage() {
    setHeader(t('Analiz'), true);
    const cs = db.sections.contract;
    if (!cs.length) { $app.innerHTML = `<p class="empty">${t('Analiz için önce deniz hizmeti (sözleşme) eklemen gerekiyor.')}</p><a class="btn" href="#/s/contract/new">${t('Sözleşme ekle')}</a>`; return; }
    const totalSp = totalSeaSpan(), total = totalSp.days;
    const vessels = new Set(cs.map(c => c.vesselName)).size;
    const longest = cs.reduce((m, c) => contractDays(c) > contractDays(m) ? c : m, cs[0]);
    $app.innerHTML = `
      <div class="an-hero">
        <small>${t('Toplam deniz hizmeti')}</small>
        <div class="an-total">${durHtml(totalSp)}</div><small class="dd">${esc(daysText(total))}</small>
        <div class="an-mini">
          <div><b>${cs.length}</b><small>${t('Sözleşme')}</small></div>
          <div><b>${vessels}</b><small>${t('Farklı gemi')}</small></div>
          <div><span>${durHtml(Math.round(total / cs.length))}</span><small>${t('Ortalama sözleşme')}</small></div>
        </div>
      </div>
      <div class="panel an-long"><small>${t('En uzun sözleşme')}</small><b>${esc(longest.vesselName || '')}</b><span>${durationText(contractSpan(longest))}</span><small class="dd">${esc(daysText(contractSpan(longest)))}</small></div>
      ${chartBlock(t('Gemi tipine göre'), groupDays('vesselType'))}
      ${chartBlock(t('Rütbeye göre'), groupDays('rank'))}
      ${chartBlock(t('Yeterliğe göre'), groupDays('sufficiency'))}
      ${chartBlock(t('Bayrağa göre'), groupDays('flag'))}
      ${chartBlock(t('Şirkete göre'), groupDays('owner'))}`;
  }

  // ---------- Bildirimler ----------
  function alertsPage() {
    setHeader(t('Hatırlatmalar'), true);
    const a = alerts(), pa = payAlerts(), ca = cardAlerts(), rp = recurPending();
    const fr = (b, sm) => `<a class="row" href="#/finans"><span><b>${b}</b><small>${sm}</small></span><span class="chev">›</span></a>`;
    const payRows = pa.map(c => fr(t('Bu ay gelir girilmedi'), esc(c.vesselName || '–'))).join('')
      + ca.map(({ a: x, i }) => fr(`${t('Kart ekstresi')} ${money2(i.due, x.cur)}`, `${esc(x.name)} · ${t('Son ödeme')} ${fmt(i.dueDate)}`)).join('')
      + rp.map(p => fr(`${t('Bekleyen')}: ${esc(p.r.category || '')}`, `${money2(p.r.amount, p.r.currency)} · ${fmt(p.date)}`)).join('');
    $app.innerHTML = a.length || payRows ? `<div class="list">${payRows}${a.map(x => `<a class="row" href="#/s/${x.key}/${x.rec.id}"><span><b>${esc(x.sec.summary(x.rec))}</b><small>${esc(x.sec.title)} · ${esc(x.sec.expiryLabel || t('Bitiş'))}: ${fmt(x.rec[x.sec.expiry])}</small><span class="pills"><span class="pill ${x.st.cls}">${esc(x.st.text)}</span></span></span><span class="chev">›</span></a>`).join('')}</div>`
      : `<p class="empty">${t('Yaklaşan ya da süresi geçmiş belge yok.')}</p>`;
  }

  // ---------- CV ----------
  const CVL = {
    en: { summary: 'Summary', byRank: 'By rank', byType: 'By vessel type', byCompany: 'By company', contracts: 'Contracts', personal: 'Personal Details', contact: 'Contact', sea: 'Sea Service', certs: 'Certificates', suff: 'Certificates of Competency', docs: 'Travel Documents', health: 'Medical', edu: 'Education', lang: 'Languages', ref: 'References', dob: 'Date of birth', nat: 'Nationality', pob: 'Place of birth', native: 'Native language', vessel: 'Vessel', type: 'Type', flag: 'Flag', rank: 'Rank', from: 'From', to: 'To', dur: 'Duration', company: 'Company', issued: 'Issued', expiry: 'Expiry', unlimited: 'Unlimited', present: 'Present', period: 'Period', total: 'Total sea service', no: 'No', passport: 'Passport', book: "Seaman's Book", visa: 'Visa', med: 'Medical certificate', vac: 'Vaccination', phone: 'Phone', email: 'E-mail', web: 'Web', addr: 'Address', r: 'Reading', w: 'Writing', l: 'Listening', s: 'Speaking', hidden: 'Available on request' },
    tr: { summary: 'Özet', byRank: 'Rütbeye göre', byType: 'Gemi tipine göre', byCompany: 'Şirkete göre', contracts: 'Sözleşme', personal: 'Kişisel Bilgiler', contact: 'İletişim', sea: 'Deniz Hizmeti', certs: 'Sertifikalar', suff: 'Yeterlikler', docs: 'Seyahat Belgeleri', health: 'Sağlık', edu: 'Eğitim', lang: 'Diller', ref: 'Referanslar', dob: 'Doğum tarihi', nat: 'Uyruk', pob: 'Doğum yeri', native: 'Ana dil', vessel: 'Gemi', type: 'Tip', flag: 'Bayrak', rank: 'Rütbe', from: 'Katılış', to: 'Ayrılış', dur: 'Süre', company: 'Şirket', issued: 'Veriliş', expiry: 'Bitiş', unlimited: 'Süresiz', present: 'Devam ediyor', period: 'Dönem', total: 'Toplam deniz hizmeti', no: 'No', passport: 'Pasaport', book: 'Gemiadamı cüzdanı', visa: 'Vize', med: 'Sağlık raporu', vac: 'Aşı', phone: 'Telefon', email: 'E-posta', web: 'Web', addr: 'Adres', r: 'Okuma', w: 'Yazma', l: 'Dinleme', s: 'Konuşma', hidden: 'İstenirse paylaşılır' }
  };
  function cvMask(v, st, L) { if (!v) return ''; return Number(st) === 1 ? v : L.hidden; }
  function inc(sk) { return sorted(sk).filter(r => r.isIncludedInCv !== false); }
  // Deniz hizmeti: başlıklar solda tek sütun, her gemi karşısında bir sütun; sığmayan gemiler alt blokta devam eder.
  function shipBlocks(contracts, L, lang, per) {
    const rows = [
      [L.vessel, x => x.vesselName, 'vn'], [L.type, x => x.vesselType], [L.flag, x => x.flag], ['IMO', x => x.imoNumber],
      ['DWT', x => x.dwt], ['kW', x => x.kw], [L.rank, x => x.rank], [L.company, x => x.owner],
      [L.from, x => fmt(x.startDate)], [L.to, x => x.endDate ? fmt(x.endDate) : L.present], [L.dur, x => ({ html: `${esc(durationText(contractSpan(x), lang))}<small class="dd">${esc(daysText(contractSpan(x), lang))}</small>` })]
    ].filter(r => contracts.some(x => r[1](x)));
    const out = [];
    for (let i = 0; i < contracts.length; i += per) {
      const group = contracts.slice(i, i + per);
      const pad = Array(per - group.length).fill(null);
      out.push(`<table class="cv-ships"><colgroup><col class="lab">${Array(per).fill('<col>').join('')}</colgroup><tbody>${rows.map(([label, get, cls]) =>
        `<tr${cls ? ` class="${cls}"` : ''}><th scope="row">${esc(label)}</th>${group.map(x => { const v = get(x); return `<td>${v && v.html ? v.html : esc(v || '')}</td>`; }).join('')}${pad.map(() => '<td></td>').join('')}</tr>`).join('')}</tbody></table>`);
    }
    return out.join('');
  }
  // Belge tabloları: aynı sütun genişlikleri, böylece farklı bölümlerde de tarih sütunları alt alta hizalanır.
  function cvDocTable(head, rows) {
    if (!rows.length) return '';
    return cvTable(head, rows).replace('<table>', '<table class="cv-docs"><colgroup><col><col class="c-mid"><col class="c-date"><col class="c-date"></colgroup>');
  }
  function cvTable(head, rows) { return rows.length ? `<table><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => c && typeof c === 'object' ? `<td${c.cls ? ` class="${c.cls}"` : ''}>${c.html}</td>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''; }
  // CV başındaki özet: rütbe, gemi tipi ve şirkete göre deniz hizmeti (yalnızca yazı).
  function cvSummary(contracts, durDays, L, lang) {
    if (!contracts.length) return '';
    const group = get => {
      const m = new Map();
      contracts.forEach(x => { const k = (get(x) || '').trim(); if (!k) return; const g = m.get(k) || { n: 0, d: calSpan(null) }; g.n++; g.d = addSpan(g.d, servedSpan(x)); m.set(k, g); });
      return [...m.entries()].sort((a, b) => b[1].d.days - a[1].d.days);
    };
    const cols = [[L.byRank, group(x => x.rank)], [L.byType, group(x => x.vesselType)], [L.byCompany, group(x => x.owner)]].filter(c => c[1].length);
    const rows = Math.max(0, ...cols.map(c => c[1].length));
    const cell = e => e ? `<td><b>${esc(e[0])}</b> (${e[1].n})<small>${esc(durationText(e[1].d, lang))}</small></td>` : '<td></td>';
    const table = cols.length ? `<table class="cv-sum"><thead><tr>${cols.map(c => `<th>${esc(c[0])}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: rows }, (_, i) => `<tr>${cols.map(c => cell(c[1][i])).join('')}</tr>`).join('')}</tbody></table>` : '';
    return `<section class="cv-summary"><h3>${esc(L.summary)}</h3><p><b>${esc(L.total)}:</b> ${esc(durationText(durDays, lang))} · <b>${esc(L.contracts)}:</b> ${contracts.length}</p>${table}</section>`;
  }
  function cvPage() {
    setHeader('CV', true);
    cvView($app);
  }
  // CV önizlemesi alttan açılan sayfada (Deniz hizmeti sayfasındaki CV düğmesi)
  function cvSheet() {
    showSheet('CV', '<div id="cvBox"></div>', sheet => cvView(sheet.querySelector('#cvBox')), true);
  }
  function cvView(box) {
    const again = box === $app ? cvPage : cvSheet;
    const lang = localStorage.getItem('mc.cvLang') || 'en';
    const L = CVL[lang];
    const p = inc('personal')[0], c = inc('contact')[0];
    const contracts = inc('contract');
    const durDays = spanSum(contracts);
    const sec = (t, body) => body ? `<section><h3>${esc(t)}</h3>${body}</section>` : '';
    const docsRows = [];
    inc('passport').forEach(x => docsRows.push([L.passport + (x.passportType ? ' (' + x.passportType + ')' : ''), cvMask(x.passport, x.maskStatus, L), fmt(x.startDate), fmt(x.endDate)]));
    inc('seamansBook').forEach(x => docsRows.push([L.book, cvMask(x.seamanBook, x.maskStatus, L), fmt(x.startDate), fmt(x.endDate)]));
    inc('visa').forEach(x => docsRows.push([L.visa + (x.visaType ? ' – ' + x.visaType : ''), cvMask(x.visaNo, x.maskStatus, L), fmt(x.validFrom), fmt(x.validUntil)]));
    const medRows = [];
    inc('health').forEach(x => medRows.push([L.med, cvMask(x.docNumber, x.maskStatus, L), fmt(x.startDate), fmt(x.endDate)]));
    inc('vaccine').forEach(x => medRows.push([L.vac, cvMask(x.docNumber, x.maskStatus, L), fmt(x.startDate), fmt(x.endDate)]));
    const exp = (x, k) => x.isNonExpiring ? L.unlimited : fmt(x[k]);
    box.innerHTML = `
      <button type="button" class="lang-btn no-print" id="cvlang" aria-haspopup="dialog"><span>${t('CV dili')}</span><b>${CV_LANGS[lang]}</b>${icon('back')}</button>
      <div class="paper-wrap" id="paper-wrap"><div class="paper" id="paper"><article class="cv cv-pdf" id="cv" lang="${lang}">
        <header class="cv-head">${cvPhoto(p) ? `<img class="cv-photo" src="${esc(cvPhoto(p))}" alt="" crossorigin="anonymous" referrerpolicy="no-referrer">` : ''}<div>
          <h1>${esc(p ? p.name + ' ' + p.surname : t('Ad Soyad'))}</h1>
          <p>${esc(contracts[0] ? contracts[0].rank : '')}</p>
          <p class="cv-contact">${[c && c.phoneNumber ? (c.country ? c.country.split(' ').pop() + ' ' : '') + c.phoneNumber : '', c && c.email, c && c.website, c && [c.cityRes, c.countryRes].filter(Boolean).join(', ')].filter(Boolean).map(esc).join(' · ')}</p>
        </div></header>
        ${cvSummary(contracts, durDays, L, lang)}
        ${p ? sec(L.personal, `<dl>${[[L.dob, fmt(p.dateBirth)], [L.nat, p.nationality], [L.pob, [p.placeOfBirth, p.countryOfBirth].filter(Boolean).join(', ')], [L.native, p.nativeLanguage]].filter(x => x[1]).map(x => `<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl>`) : ''}
        ${sec(L.suff, cvDocTable(['', '', L.issued, L.expiry], inc('sufficiency').map(x => [x.sufficiencyName, '', fmt(x.startDate), exp(x, 'endDate')])))}
        ${sec(L.certs, cvDocTable(['', '', L.issued, L.expiry], inc('certificate').map(x => [x.certificate, '', fmt(x.startDate), exp(x, 'endDate')])))}
        ${sec(L.docs, cvDocTable(['', L.no, L.issued, L.expiry], docsRows))}
        ${sec(L.health, cvDocTable(['', L.no, L.issued, L.expiry], medRows))}
        ${sec(L.edu, cvDocTable(['', '', L.from, L.to], inc('education').map(x => [x.school, [x.department, x.degree].filter(Boolean).join(', '), fmt(x.startDate), fmt(x.endDate)])))}
        ${contracts.length ? `<section class="pg-break"><h3>${esc(L.sea)}</h3>${shipBlocks(contracts, L, lang, 3)}</section>` : ''}
        ${sec(L.lang, cvTable(['', L.r, L.w, L.l, L.s], inc('language').map(x => [x.language, x.reading, x.writing, x.listening, x.speaking])))}
        ${sec(L.ref, cvTable(['', L.company, L.contact], inc('reference').map(x => [
          [x.name, x.surname].filter(Boolean).join(' '),
          { html: `${esc(x.company || '')}${x.rank ? `<small>${esc(x.rank)}</small>` : ''}` },
          { html: [[x.countryCode ? x.countryCode.split(' ').pop() : '', x.phone].join(' ').trim(), x.email].filter(Boolean).map(esc).join('<br>') }])))}
      </article></div></div>
      <div class="cv-actions no-print">
        <button type="button" class="btn" id="cvshare">${t('PDF olarak paylaş')}</button>
        <button type="button" class="btn ghost" id="cvsave">${t('PDF olarak kaydet')}</button>
      </div>`;
    document.getElementById('cvlang').onclick = () => showSheet(t('CV dili'), `<div class="choice">${Object.entries(CV_LANGS).map(([k, v]) =>
      `<button type="button" class="choice-row${k === lang ? ' on' : ''}" data-lang="${k}" aria-pressed="${k === lang}"><span>${v}</span>${k === lang ? icon('check') : ''}</button>`).join('')}</div>`, sheet => {
      sheet.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
        localStorage.setItem('mc.cvLang', b.dataset.lang);
        hideSheet(again);
      });
    });
    fitPaper();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (document.getElementById('paper')) fitPaper(); });
    const fileName = 'CV_' + (p ? [p.name, p.surname].join('_') : 'Maritime').replace(/\s+/g, '_') + '.pdf';
    document.getElementById('cvsave').onclick = () => cvPdf(fileName, false);
    document.getElementById('cvshare').onclick = () => cvPdf(fileName, true);
  }
  // Önizleme: CV, PDF'teki A4 sayfanın aynısı (210 mm genişlik, PDF_MARGIN kenarları); ekrana sığacak kadar küçültülür.
  function fitPaper() {
    const wrap = document.getElementById('paper-wrap'), paper = document.getElementById('paper');
    if (!wrap || !paper) return;
    const k = Math.min(1, wrap.clientWidth / paper.offsetWidth || 1);
    paginate();
    paper.style.transform = `scale(${k})`;
    wrap.style.height = Math.ceil(paper.offsetHeight * k) + 'px';
  }
  // A4 sayfa sonları: PDF'teki yazı alanı 265 mm (1001 px). Sayfa sınırından taşacak blok, satır ya da başlık
  // bir sonraki sayfaya itilir; önizlemede sınırlar kesik çizgiyle gösterilir. PDF aynı yerleşimi kullanır.
  // Kenar boşlukları (mm): üst, sağ, alt, sol. Yazı alanı 210-20 = 190 mm genişlik, 297-18-14 = 265 mm yükseklik.
  const PDF_MARGIN = [18, 10, 14, 10];
  const MM = 96 / 25.4;
  const PAGE_H = Math.floor((297 - PDF_MARGIN[0] - PDF_MARGIN[2]) * MM);
  const PAGE_GAP = 14; // önizlemede iki sayfa arasındaki gri şerit
  function paginate(forPdf) {
    const cv = document.getElementById('cv'), paper = document.getElementById('paper');
    if (!cv || !paper) return;
    cv.querySelectorAll('.pg-sp, .pg-gap').forEach(n => n.remove());
    const topOf = el => { let y = 0; for (let n = el; n && n !== paper; n = n.offsetParent) y += n.offsetTop; return y - cv.offsetTop; };
    const items = [...cv.querySelectorAll('section.pg-break, header, h3, dl, p, .cv-ships, table:not(.cv-ships) tr')];
    for (const el of items) {
      if (el.closest('.cv-ships') && el !== el.closest('.cv-ships')) continue;
      const top = topOf(el), h = el.offsetHeight;
      // deniz hizmeti her zaman yeni bir sayfadan başlar
      if (el.classList.contains('pg-break')) {
        if (top % PAGE_H !== 0 && top > 0) { const d = document.createElement('div'); d.className = 'pg-sp'; d.style.height = (Math.ceil(top / PAGE_H) * PAGE_H - top) + 'px'; el.parentNode.insertBefore(d, el); }
        continue;
      }
      // başlık sayfanın dibinde yalnız kalmasın
      const need = el.tagName === 'H3' ? h + 60 : h;
      if (need >= PAGE_H) continue;
      const pageEnd = (Math.floor(top / PAGE_H) + 1) * PAGE_H;
      if (top + need <= pageEnd || top % PAGE_H === 0) continue;
      const gap = pageEnd - top;
      if (el.tagName === 'TR') {
        const tr = document.createElement('tr'); tr.className = 'pg-sp';
        tr.innerHTML = `<td colspan="${el.children.length}" style="height:${gap}px;padding:0;border:0"></td>`;
        el.parentNode.insertBefore(tr, el);
      } else {
        const d = document.createElement('div'); d.className = 'pg-sp'; d.style.height = gap + 'px';
        el.parentNode.insertBefore(d, el);
      }
    }
    const pages = Math.max(1, Math.ceil(cv.offsetHeight / PAGE_H));
    paper.style.minHeight = Math.ceil(pages * PAGE_H + (PDF_MARGIN[0] + PDF_MARGIN[2]) * MM) + 'px';
    if (forPdf) return;
    // Önizlemede sayfalar arası: önceki sayfanın alt boşluğu + ayırıcı + yeni sayfanın üst boşluğu (PDF'e girmez).
    const marginPx = Math.round((PDF_MARGIN[0] + PDF_MARGIN[2]) * MM);
    const targets = [];
    for (let i = 1; i < pages; i++) {
      const b = i * PAGE_H;
      const el = items.find(x => x.isConnected && !(x.closest('.cv-ships') && x !== x.closest('.cv-ships')) && topOf(x) >= b - 1);
      if (el) targets.push([el, i + 1]);
    }
    targets.forEach(([el, n]) => {
      let g;
      if (el.tagName === 'TR') { g = document.createElement('tr'); g.innerHTML = `<td colspan="${el.children.length}"><span>${n}</span></td>`; }
      else { g = document.createElement('div'); g.innerHTML = `<span>${n}</span>`; }
      g.className = 'pg-gap no-print';
      el.parentNode.insertBefore(g, el);
    });
    paper.style.minHeight = Math.ceil(pages * PAGE_H + marginPx + (pages - 1) * (PAGE_GAP + marginPx)) + 'px';
  }
  window.addEventListener('resize', () => { if (document.getElementById('paper')) fitPaper(); });
  const CV_LANGS = { en: 'English', tr: 'Türkçe' };

  // PDF, sayfadaki CV'den telefonda oluşturulur (lib/html2pdf, ilk kullanımda yüklenir; sunucuya bir şey gönderilmez).
  let pdfLib;
  function loadPdfLib() {
    if (window.html2pdf) return Promise.resolve(window.html2pdf);
    if (!pdfLib) pdfLib = new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = 'lib/html2pdf.bundle.min.js'; s.onload = () => window.html2pdf ? ok(window.html2pdf) : fail(new Error('yok'));
      s.onerror = () => { pdfLib = null; fail(new Error('yüklenemedi')); };
      document.head.appendChild(s);
    });
    return pdfLib;
  }
  // Finans Analiz PDF: tarih aralığı, filtre, çubuk grafik ve işlem listesi; telefonda oluşturulup indirilir
  async function finPdf() {
    const d = fin.pdf; if (!d || pdfBusy) return;
    pdfBusy = true; toast(t('PDF hazırlanıyor…'));
    // Kutu ekran dışındaki bir sarmalayıcıda durur; html2pdf kutunun kopyasını kendi alanında çizer (kopya konumlanmadığı için boş çıkmaz)
    const wrap = document.createElement('div'), box = document.createElement('div');
    wrap.style.cssText = 'position:fixed;left:-10000px;top:0;';
    box.className = 'fin-pdfbox';
    box.innerHTML = d.head + d.bars + (d.list || `<p class="fin-empty">${t('Veri yok.')}</p>`);
    wrap.appendChild(box); document.body.appendChild(wrap);
    try {
      const h2p = await loadPdfLib();
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const y = window.scrollY; window.scrollTo(0, 0);
      await h2p().set({
        margin: 10, filename: d.name, image: { type: 'jpeg', quality: 0.95 },
        html2canvas: { scale: 2, backgroundColor: '#ffffff', windowWidth: 718, scrollX: 0, scrollY: 0 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css'] } // satırlar sayfa sonunda bölünmesin
      }).from(box).save();
      window.scrollTo(0, y);
      toast(t('PDF indirildi'));
    } catch (e) {
      toast(t('PDF oluşturulamadı'));
    } finally {
      wrap.remove(); pdfBusy = false;
    }
  }
  let pdfBusy = false;
  // PDF arka planda hazırlanır; ücretsiz kullanıcı bu sırada ödüllü reklamı izler
  // CV fotoğrafı: kullanıcının yüklediği, yoksa Google hesabının fotoğrafı (büyük boyutu)
  function cvPhoto(p) {
    if (p && p.photo) return p.photo;
    const g = window.MCAuth && MCAuth.user && MCAuth.user.photo;
    return g ? String(g).replace(/=s\d+-c$/, '=s400-c') : '';
  }
  async function buildCvPdf(fileName) {
    const el = document.getElementById('cv');
    let scrollBack = 0;
    try {
      const h2p = await loadPdfLib();
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      paginate(true); // sayfa sonları yeniden hesaplanır; önizlemedeki sayfa arası boşluklar PDF'e girmez
      scrollBack = window.scrollY; window.scrollTo(0, 0); // kaydırılmış sayfada çıktı kaymasın
      const worker = h2p().set({
        margin: PDF_MARGIN, filename: fileName,
        image: { type: 'jpeg', quality: 0.95 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', windowWidth: 718, scrollX: 0, scrollY: 0, ignoreElements: n => n.classList && (n.classList.contains('topbar') || n.classList.contains('tabbar') || n.id === 'toast' || n.id === 'adLayer') },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['legacy'] } // sayfa sonları önizlemede paginate() ile ayarlandı
      }).from(el);
      return await worker.outputPdf('blob');
    } finally {
      fitPaper();
      if (scrollBack) window.scrollTo(0, scrollBack);
    }
  }
  // Ödüllü reklam: prototipte yer tutucu. Geri sayımdan sonra çarpıyla kapanır; kapatma dokunuşu paylaşım menüsünü açabilmek için gerekir.
  // Reklam gösterilemezse hiç beklemeden devam edilir.
  function rewardedAd() {
    if (isPremium()) return Promise.resolve();
    return new Promise(done => {
      try {
        const lay = document.createElement('div');
        lay.id = 'adLayer'; lay.className = 'ad-layer'; lay.setAttribute('role', 'dialog'); lay.setAttribute('aria-label', t('Reklam'));
        lay.innerHTML = `<div class="ad-top"><small>${t('Reklam')}</small><span class="ad-count" id="adCount">5</span></div><div class="ad-body">${t('Reklam')}</div>`;
        document.body.appendChild(lay);
        let n = 5;
        const tick = setInterval(() => {
          n--;
          const c = document.getElementById('adCount');
          if (!c) { clearInterval(tick); return done(); }
          if (n > 0) { c.textContent = n; return; }
          clearInterval(tick);
          c.outerHTML = `<button type="button" class="ad-x" id="adX" aria-label="${t('Kapat')}">${icon('x')}</button>`;
          document.getElementById('adX').onclick = () => { lay.remove(); done(); };
        }, 1000);
      } catch (e) { done(); }
    });
  }
  async function cvPdf(fileName, share) {
    if (pdfBusy) return; pdfBusy = true;
    if (isPremium()) toast(t('PDF hazırlanıyor…'));
    const job = buildCvPdf(fileName).then(b => ({ b }), e => ({ e }));
    try {
      await rewardedAd();
      const r = await job;
      if (r.e) throw r.e;
      const blob = r.b, file = new File([blob], fileName, { type: 'application/pdf' });
      const download = msg => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = fileName;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
        toast(msg);
      };
      if (share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: fileName.replace(/\.pdf$/, '') }); }
        catch (e) {
          // Paylaşım izni düştüyse (örneğin PDF geç hazırlandıysa) dosya indirilir
          if (e && e.name === 'NotAllowedError') download(t('PDF indirildi'));
          else if (e && e.name !== 'AbortError') throw e;
        }
      } else download(share ? t('Bu tarayıcı paylaşmayı desteklemiyor, PDF indirildi') : t('PDF indirildi'));
    } catch (e) {
      toast(t('PDF oluşturulamadı, yazdırma ekranı açılıyor'));
      window.print();
    } finally {
      pdfBusy = false;
    }
  }

  // ---------- Ön yazı ----------
  function coverTemplate(o) {
    const p = db.sections.personal[0] || {}, c = db.sections.contact[0] || {};
    const cs = sorted('contract');
    const last = cs[0];
    const types = [...new Set(cs.map(x => x.vesselType).filter(Boolean))].slice(0, 3).join(', ');
    const name = [p.name, p.surname].filter(Boolean).join(' ') || '[Your name]';
    const pos = o.position || (last && last.rank) || '[position]';
    const company = o.company || '[Company]';
    const lines = [
      `Dear ${o.contact || 'Crewing Manager'},`,
      '',
      `I am writing to apply for the ${pos} position at ${company}.` + (cs.length ? ` I have ${durationText(totalSeaSpan(), 'en')} of sea service` + (types ? ` on ${types} vessels` : '') + '.' : ''),
      last ? `My most recent contract was as ${last.rank} on board ${last.vesselName}${last.vesselType ? ' (' + last.vesselType + ')' : ''}${last.owner ? ' with ' + last.owner : ''}.` : '',
      o.note ? o.note : '',
      '',
      'All my certificates and travel documents are valid, and my detailed CV is attached. I would welcome the opportunity to discuss how I can contribute to your fleet.',
      '',
      'Yours sincerely,',
      name,
      [c.phoneNumber, c.email].filter(Boolean).join(' · ')
    ];
    return lines.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n').replace(/\n{3,}/g, '\n\n');
  }
  function coverPage() {
    setHeader(t('Ön yazı'), true);
    $app.innerHTML = `
      <div class="panel">
        <form id="cf" class="form">
          <div class="field"><label for="c_company">${t('Şirket')}</label><input id="c_company" name="company" placeholder="${t('Örn. ABC Shipmanagement')}"></div>
          <div class="field"><label for="c_position">${t('Başvurulan pozisyon')}</label><input id="c_position" name="position" list="dl_rank" placeholder="${t('Örn. Electro-Technical Officer (ETO)')}"><datalist id="dl_rank">${MD.ranks.map(r => `<option value="${esc(r)}">`).join('')}</datalist></div>
          <div class="field"><label for="c_contact">${t('Hitap')}</label><input id="c_contact" name="contact" placeholder="Crewing Manager"></div>
          <div class="field"><label for="c_note">${t('Ek not')}</label><textarea id="c_note" name="note" rows="2"></textarea></div>
          <div class="actions"><button class="btn" type="submit">${t('Taslak oluştur')}</button></div>
        </form>
      </div>
      <div class="panel" id="draft" hidden>
        <h3>${t('Taslak')}</h3>
        <textarea id="draft-text" rows="14"></textarea>
        <div class="actions"><button class="btn" id="save-cl">${t('Kaydet')}</button><button class="btn ghost" id="copy-cl">${t('Kopyala')}</button></div>
      </div>
      <h3 class="section-h">${t('Kayıtlı ön yazılar')}</h3>
      <div class="list">${db.coverLetters.length ? db.coverLetters.slice().reverse().map(cl => `<div class="row col"><span><b>${esc(cl.title || t('Ön yazı'))}</b><small>${fmt(cl.date)}</small></span><pre>${esc(cl.content)}</pre><div class="actions"><button class="btn small ghost" data-copy="${cl.id}">${t('Kopyala')}</button><button class="btn small danger ghost" data-del="${cl.id}">${t('Sil')}</button></div></div>`).join('') : `<p class="empty">${t('Henüz kayıtlı ön yazı yok.')}</p>`}</div>`;
    const cf = document.getElementById('cf');
    let meta = {};
    cf.onsubmit = e => {
      e.preventDefault();
      meta = Object.fromEntries(new FormData(cf).entries());
      document.getElementById('draft').hidden = false;
      document.getElementById('draft-text').value = coverTemplate(meta);
      const dr = document.getElementById('draft'); if (dr.scrollIntoView) dr.scrollIntoView({ behavior: 'smooth' });
    };
    document.getElementById('save-cl').onclick = () => {
      const content = document.getElementById('draft-text').value.trim(); if (!content) return;
      const d = new Date();
      db.coverLetters.push({ id: uid(), title: [meta.company, meta.position].filter(Boolean).join(' – '), content, date: d.toISOString().slice(0, 10) });
      save(); toast(t('Ön yazı kaydedildi')); coverPage();
    };
    document.getElementById('copy-cl').onclick = () => copy(document.getElementById('draft-text').value);
    $app.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copy(db.coverLetters.find(x => x.id === b.dataset.copy).content));
    $app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { if (confirm(t('Bu ön yazıyı silmek istediğine emin misin?'))) { db.coverLetters = db.coverLetters.filter(x => x.id !== b.dataset.del); save(); coverPage(); } });
  }
  function copy(t) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(t('Kopyalandı')), () => toast(t('Kopyalanamadı, metni elle seçebilirsin'))); }

  // ---------- Giriş ----------
  const GOOGLE_LOGO = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.8 6C12.3 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.3 5.7c4.3-3.9 7-9.8 7-17.1z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.3-5.7c-2 1.4-4.7 2.3-8.6 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>';
  const MS_LOGO = '<svg viewBox="0 0 21 21" width="18" height="18" aria-hidden="true"><rect x="1" y="1" width="9" height="9" fill="#F25022"/><rect x="11" y="1" width="9" height="9" fill="#7FBA00"/><rect x="1" y="11" width="9" height="9" fill="#00A4EF"/><rect x="11" y="11" width="9" height="9" fill="#FFB900"/></svg>';
  let loginMode = 'in';
  function loginPage() {
    setHeader(t('Giriş'), false);
    const A = auth();
    const off = !A.configured;
    const up = loginMode === 'up';
    $app.innerHTML = `
      <section class="login">
        <div class="login-brand">
          <span class="mark sm">${icon('anchor')}</span>
          <span>Maritime Career</span>
        </div>
        <h1 class="login-title">${up ? t('Hesap oluştur') : t('Tekrar hoş geldin')}</h1>
        <div class="seg" role="tablist" aria-label="${t('Giriş ya da kayıt')}">
          <button role="tab" aria-selected="${!up}" class="${up ? '' : 'on'}" id="tab-in">${t('Giriş yap')}</button>
          <button role="tab" aria-selected="${up}" class="${up ? 'on' : ''}" id="tab-up">${t('Kayıt ol')}</button>
        </div>
        <form id="lf" class="login-form" novalidate>
          ${up ? `<div class="lfield"><label for="l_name">${t('Ad soyad')}</label><input id="l_name" name="name" autocomplete="name" placeholder="${t('Adın ve soyadın')}"></div>` : ''}
          <div class="lfield"><label for="l_email">${t('E-posta')}</label><input id="l_email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="${t('ornek@gmail.com')}" required></div>
          <div class="lfield"><label for="l_pass">${t('Şifre')}</label>
            <div class="pass"><input id="l_pass" name="pass" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" placeholder="${up ? t('En az 6 karakter') : t('Şifren')}" required><button type="button" class="eye" id="eye" aria-label="${t('Şifreyi göster')}">${icon('eye')}</button></div>
          </div>
          ${up ? '' : `<button type="button" class="text-link" id="forgot">${t('Şifremi unuttum')}</button>`}
          <p class="login-err" id="login-err" role="alert">${A.error ? esc(A.error) : (off ? (A.loadFailed ? t('Giriş servisine şu an ulaşılamıyor. Biraz sonra tekrar deneyebilirsin.') : t('Giriş için Firebase ayarı bulunamadı.')) : '')}</p>
          <p class="login-ok" id="login-ok" role="status"></p>
          <button class="btn wide" type="submit" id="l_submit" ${off ? 'disabled' : ''}>${up ? t('Kayıt ol') : t('Giriş yap')}</button>
        </form>
        <div class="or"><span>${t('ya da şununla devam et')}</span></div>
        <div class="sso-row">
          <button class="sso-icon" id="g-btn" aria-label="${t('Google ile devam et')}" title="Google" ${off ? 'disabled' : ''}>${GOOGLE_LOGO}</button>
          <button class="sso-icon" id="m-btn" aria-label="${t('Microsoft (Hotmail, Outlook) ile devam et')}" title="Microsoft" ${off ? 'disabled' : ''}>${MS_LOGO}</button>
        </div>
      </section>`;
    const err = document.getElementById('login-err'), ok = document.getElementById('login-ok');
    const lf = document.getElementById('lf');
    const say = (e, m) => { err.textContent = e || ''; ok.textContent = m || ''; };
    document.getElementById('tab-in').onclick = () => { loginMode = 'in'; loginPage(); };
    document.getElementById('tab-up').onclick = () => { loginMode = 'up'; loginPage(); };
    document.getElementById('eye').onclick = () => {
      const p = lf.elements.pass; const show = p.type === 'password';
      p.type = show ? 'text' : 'password';
      document.getElementById('eye').setAttribute('aria-label', show ? t('Şifreyi gizle') : t('Şifreyi göster'));
    };
    lf.onsubmit = async e => {
      e.preventDefault(); say();
      if (off) return;
      const email = lf.elements.email.value.trim(), pass = lf.elements.pass.value;
      if (!email || !pass) { say(t('E-posta ve şifreyi yazman gerekiyor.')); return; }
      const b = document.getElementById('l_submit'); b.disabled = true;
      try {
        if (up) await auth().emailSignUp(email, pass, (lf.elements.name.value || '').trim());
        else await auth().emailSignIn(email, pass);
      } catch (x) { say(auth().message(x)); }
      finally { b.disabled = false; }
    };
    const fg = document.getElementById('forgot');
    if (fg) fg.onclick = async () => {
      say();
      const email = lf.elements.email.value.trim();
      if (!email) { say(t('Şifre sıfırlama bağlantısı için önce e-posta adresini yazabilirsin.')); lf.elements.email.focus(); return; }
      try { await auth().resetPassword(email); say('', t('Şifre sıfırlama bağlantısı e-posta adresine gönderildi.')); }
      catch (x) { say(auth().message(x)); }
    };
    const sso = kind => async () => {
      say();
      const b = document.getElementById(kind === 'google' ? 'g-btn' : 'm-btn'); b.disabled = true;
      try { await auth().signIn(kind); } catch (x) { say(auth().message(x)); } finally { b.disabled = false; }
    };
    if (!off) { document.getElementById('g-btn').onclick = sso('google'); document.getElementById('m-btn').onclick = sso('microsoft'); }
  }

  // ---------- Ayarlar ----------
  function accountPanel() {
    const u = auth().user;
    if (u) {
      const prov = u.provider === 'google.com' ? 'Google' : u.provider === 'microsoft.com' ? 'Microsoft' : t('E-posta');
      return `<div class="panel"><h3>${t('Hesap')}</h3>
        <div class="acct">${u.photo ? `<img src="${esc(u.photo)}" alt="" referrerpolicy="no-referrer">` : `<span class="mark">${icon('user')}</span>`}<span><b>${esc(u.name || u.email)}</b><small>${esc(u.email)} · ${t('{p} ile giriş', { p: prov })}</small></span></div>
        <div class="actions"><button class="btn ghost" id="signout">${t('Çıkış yap')}</button></div></div>`;
    }
    return `<div class="panel"><h3>${t('Hesap')}</h3><p class="muted small">${t('Giriş yapılmamış.')}</p>
      <div class="actions"><button class="btn" id="signin">${t('Giriş yap')}</button></div></div>`;
  }
  function settingsPage() {
    setHeader(t('Ayarlar'), true);
    const installPanel = isStandalone() ? '' : `<div class="panel"><h3>${t('Telefona kur')}</h3>
        ${installEvt ? `<div class="actions"><button class="btn" id="install">${t('Ana ekrana ekle')}</button></div>` : `<p class="muted small">${t('Tarayıcı menüsünden <b>Ana ekrana ekle</b>.')}</p>`}
      </div>`;
    $app.innerHTML = `
      ${accountPanel()}
      <button type="button" class="lang-btn" id="applang" aria-haspopup="dialog"><span>${t('Uygulama dili')}</span><b>${CV_LANGS[LANG]}</b>${icon('back')}</button>
      ${installPanel}
      <div class="panel"><label class="field toggle" for="s_pr"><span>${t('Premium (test)')}</span><input type="checkbox" role="switch" id="s_pr" ${isPremium() ? 'checked' : ''}><i aria-hidden="true"></i></label><label class="field toggle" for="s_fp"><span>${t('Finans aboneliği (test)')}</span><input type="checkbox" role="switch" id="s_fp" ${finPlus() ? 'checked' : ''}><i aria-hidden="true"></i></label></div>
      <div class="panel">
        <h3>${t('Hatırlatma')}</h3>
        <form id="sf" class="form">
          <div class="field"><label for="s_rd">${t('Varsayılan hatırlatma (gün)')}</label><input type="number" min="1" id="s_rd" value="${db.settings.remindDays}"></div>
          <div class="actions"><button class="btn" type="submit">${t('Kaydet')}</button></div>
        </form>
      </div>
      <div class="panel">
        <h3>${t('Yedek')}</h3>
        <div class="actions"><button class="btn" id="exp">${t('Yedeği indir (JSON)')}</button><label class="btn ghost file">${t('Yedekten geri yükle')}<input type="file" id="imp" accept="application/json,.json" hidden></label><label class="btn ghost file">${t('Finans dosyası yükle')}<input type="file" id="fimp" accept="application/json,.json" hidden></label></div>
      </div>
      <div class="panel">
        <h3>${t('Veri')}</h3>
        <div class="actions"><button class="btn danger ghost" id="wipe">${t('Tüm verileri sil')}</button></div>
      </div>`;
    document.getElementById('applang').onclick = () => showSheet(t('Uygulama dili'), `<div class="choice">${Object.entries(CV_LANGS).map(([k, v]) =>
      `<button type="button" class="choice-row${k === LANG ? ' on' : ''}" data-lang="${k}" aria-pressed="${k === LANG}"><span>${v}</span>${k === LANG ? icon('check') : ''}</button>`).join('')}</div>`, sheet => {
      sheet.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
        if (b.dataset.lang === LANG) return hideSheet();
        hideSheet(() => setLang(b.dataset.lang));
      });
    });
    const so = document.getElementById('signout');
    if (so) so.onclick = async () => { await auth().signOut(); toast(t('Çıkış yapıldı')); go('giris'); };
    const ib = document.getElementById('install');
    if (ib) ib.onclick = async () => { const ev = installEvt; installEvt = null; ev.prompt(); await ev.userChoice; settingsPage(); };
    const si = document.getElementById('signin');
    if (si) si.onclick = () => go('giris');
    document.getElementById('s_pr').onchange = e => { db.settings.premium = e.target.checked; save(); };
    document.getElementById('s_fp').onchange = e => { db.settings.finPlus = e.target.checked; save(); };
    document.getElementById('sf').onsubmit = e => { e.preventDefault(); const v = Number(document.getElementById('s_rd').value); if (v > 0) { db.settings.remindDays = v; save(); toast(t('Kaydedildi')); } };
    document.getElementById('exp').onclick = () => {
      const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'maritime-career-yedek-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById('imp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const d = JSON.parse(rd.result);
          if (!d || typeof d !== 'object' || !d.sections) throw new Error('format');
          if (!confirm(t('Mevcut verilerin yerine bu yedek yüklensin mi?'))) return;
          localStorage.setItem(STORE_KEY, JSON.stringify(d)); db = load(); save(); toast(t('Yedek yüklendi')); go('');
        } catch (err) { toast(t('Bu dosya geçerli bir yedek gibi görünmüyor.')); }
      };
      rd.readAsText(f);
    };
    // Finans dosyası: yalnızca Finans kayıtlarını değiştirir; CV, kontratlar ve diğer veriler olduğu gibi kalır
    document.getElementById('fimp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        let d;
        try { d = JSON.parse(rd.result); if (!d || d.type !== 'maritimeCareer.finans' || !Array.isArray(d.accounts)) throw new Error('format'); }
        catch (err) { toast(t('Bu dosya geçerli bir Finans dosyası gibi görünmüyor.')); return; }
        if (!confirm(t('Mevcut Finans kayıtları silinip yerine bu dosyadakiler konsun mu?'))) return;
        finImport(d); save(); toast(t('Finans kayıtları yüklendi')); go('finans');
      };
      rd.readAsText(f);
    };
    document.getElementById('wipe').onclick = () => { if (confirm(t('Tüm kayıtlar bu tarayıcıdan silinecek. Emin misin?'))) { db = emptyDb(); save(); toast(t('Tüm veriler silindi')); go(''); } };
  }

  // Kayıtlar tarihine göre kontrata bağlanır; iki kontrat arasındaki kayıt bir önceki kontrata düşer
  function finImport(d) {
    const cs = db.sections.contract.slice().sort((a, b) => (a.startDate || '').localeCompare(b.startDate || ''));
    const cid = date => { const c = contractFor(date) || cs.filter(c => (c.startDate || '') <= date).pop() || cs[0]; return c ? c.id : ''; };
    const now = Date.now(), fix = r => Object.assign({}, r, { createdAt: now, contractId: cid(r.date || '') });
    db.sections.payment = (d.payment || []).map(fix);
    db.sections.expense = (d.expense || []).map(fix);
    db.fin = { accounts: d.accounts.map(a => Object.assign({}, a)), transfers: (d.transfers || []).map(fix), recurring: [] };
    const merge = (cur, add) => (add || []).forEach(a => {
      const c = cur.find(x => x.name === a.name);
      if (c) (a.subs || []).forEach(s => { if (!c.subs.includes(s)) c.subs.push(s); }); else cur.push({ name: a.name, subs: (a.subs || []).slice() });
    });
    merge(finCats('out'), d.outCats); merge(finCats('in'), d.inCats);
    fin.acc = '';
  }

  // ---------- Eski örnek verinin temizlenmesi (bir kerelik) ----------
  // Önceki sürümdeki "Örnek veriyi yükle" ile eklenen kayıtlar tanınıp silinir; kullanıcının kendi kayıtları kalır.
  function removeDemoData() {
    if (localStorage.getItem('mc.demoRemoved') === '1') return;
    const has = (v, t) => String(v || '').includes(t);
    const isDemo = {
      personal: r => r.name === 'Deniz' && r.surname === 'Yılmaz',
      contact: r => r.email === 'ornek@example.com',
      education: r => has(r.school, 'Örnek Denizcilik'),
      language: r => r.language === 'English' && r.reading === 'B2-Upper Intermediate' && r.speaking === 'B1-Intermediate' && !r.updatedAt,
      sufficiency: r => r.startDate === '2021-03-01' && !r.updatedAt,
      certificate: r => (r.startDate === '2022-01-10' || r.startDate === '2015-05-10') && !r.updatedAt,
      passport: r => r.passport === 'U12345678',
      seamansBook: r => r.seamanBook === 'IST-123456',
      health: r => r.docNumber === 'SR-2024-001',
      contract: r => has(r.vesselName, 'Örnek') || has(r.owner, 'Örnek'),
      reference: r => r.email === 'referans@example.com',
      note: r => has(r.vesselName, 'Örnek')
    };
    let n = 0;
    Object.entries(isDemo).forEach(([k, test]) => {
      const before = db.sections[k].length;
      db.sections[k] = db.sections[k].filter(r => !test(r));
      n += before - db.sections[k].length;
    });
    localStorage.setItem('mc.demoRemoved', '1');
    if (n) save();
  }
  removeDemoData();

  // ---------- Toast ----------
  let tt;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ---------- Telefona kurulum (ana ekrana ekleme) ----------
  let installEvt = null;
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (location.hash === '#/ayarlar') settingsPage(); });
  window.addEventListener('appinstalled', () => { installEvt = null; toast(t('Maritime Career ana ekrana eklendi')); });
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

  updateBadge();
  render();
})();
