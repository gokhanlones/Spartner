// Firebase Authentication: Google ve Microsoft (Hotmail/Outlook) ile giriş.
// Sonuç window.MCAuth üzerinden app.js'e verilir ve "mc-auth" olayı tetiklenir.
const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
const emit = () => window.dispatchEvent(new CustomEvent('mc-auth'));

const MCAuth = window.MCAuth = { configured: false, ready: false, user: null, error: null };

const ERRORS = {
  'auth/operation-not-allowed': 'Bu giriş yöntemi Firebase’de henüz açılmamış.',
  'auth/unauthorized-domain': 'Bu alan adı Firebase’de yetkili alanlar listesinde değil.',
  'auth/account-exists-with-different-credential': 'Bu e-posta başka bir giriş yöntemiyle kayıtlı. O yöntemle giriş yapmayı deneyebilirsin.',
  'auth/popup-closed-by-user': 'Giriş penceresi kapatıldı.',
  'auth/cancelled-popup-request': 'Giriş penceresi kapatıldı.',
  'auth/network-request-failed': 'İnternet bağlantısı kurulamadı.',
  'auth/invalid-credential': 'E-posta ya da şifre hatalı.',
  'auth/wrong-password': 'E-posta ya da şifre hatalı.',
  'auth/user-not-found': 'Bu e-postayla kayıtlı bir hesap bulunamadı.',
  'auth/invalid-email': 'E-posta adresi geçerli görünmüyor.',
  'auth/missing-password': 'Şifreni yazman gerekiyor.',
  'auth/weak-password': 'Şifre en az 6 karakter olmalı.',
  'auth/email-already-in-use': 'Bu e-postayla zaten bir hesap var. Giriş yapmayı deneyebilirsin.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyebilirsin.',
  'auth/missing-email': 'E-posta adresini yazman gerekiyor.'
};
const tr = x => (window.t ? window.t(x) : x);
MCAuth.message = e => tr((e && ERRORS[e.code]) || 'Giriş yapılamadı. Biraz sonra tekrar deneyebilirsin.');

async function init() {
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.apiKey) { MCAuth.ready = true; emit(); return; }
  try {
    const { initializeApp } = await import(SDK + 'firebase-app.js');
    const A = await import(SDK + 'firebase-auth.js');
    const app = initializeApp(cfg);
    const auth = A.getAuth(app);
    auth.languageCode = window.LANG || 'tr';
    MCAuth.configured = true;

    const provider = kind => {
      if (kind === 'google') { const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); return p; }
      const p = new A.OAuthProvider('microsoft.com');
      p.setCustomParameters({ prompt: 'select_account' });
      return p;
    };
    MCAuth.signIn = async kind => {
      try {
        await A.signInWithPopup(auth, provider(kind));
      } catch (e) {
        // Telefonda açılır pencere engellenirse yönlendirmeyle dene
        if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
          await A.signInWithRedirect(auth, provider(kind));
          return;
        }
        throw e;
      }
    };
    MCAuth.signOut = () => A.signOut(auth);
    MCAuth.emailSignIn = (email, pass) => A.signInWithEmailAndPassword(auth, email, pass);
    MCAuth.emailSignUp = async (email, pass, name) => {
      const cred = await A.createUserWithEmailAndPassword(auth, email, pass);
      if (name) {
        await A.updateProfile(cred.user, { displayName: name });
        MCAuth.user = Object.assign({}, MCAuth.user || {}, { name });
        emit();
      }
      return cred;
    };
    MCAuth.resetPassword = email => A.sendPasswordResetEmail(auth, email);

    A.getRedirectResult(auth).catch(e => { MCAuth.error = MCAuth.message(e); emit(); });
    A.onAuthStateChanged(auth, u => {
      MCAuth.user = u ? { uid: u.uid, name: u.displayName || '', email: u.email || '', photo: u.photoURL || '', provider: (u.providerData[0] || {}).providerId || '' } : null;
      MCAuth.ready = true;
      emit();
      if (u) syncContracts();
    });
    cloud(app);
  } catch (e) {
    console.error(e);
    MCAuth.configured = false;
    MCAuth.loadFailed = true;
    MCAuth.ready = true;
    emit();
  }
}
// Kontratların yalnızca IMO, başlangıç, bitiş ve aktif/bitti bilgisi Firestore'a yazılır;
// CV, belgeler ve diğer kişisel bilgiler telefonda kalır.
// users/{uid}/contracts/{kontratId} ve users/{uid}/contractHistory/{otomatik} (ekleme, değişiklik, silme geçmişi)
let F = null, fdb = null, syncTimer = null, syncing = false;
async function cloud(app) {
  try {
    F = await import(SDK + 'firebase-firestore.js');
    fdb = F.getFirestore(app);
    window.addEventListener('mc-saved', () => { clearTimeout(syncTimer); syncTimer = setTimeout(syncContracts, 1500); });
    if (MCAuth.user) syncContracts();
  } catch (e) { console.warn('Firestore yüklenemedi', e); }
}
const day = d => String(d || '').slice(0, 10);
function contractRows() {
  let db = {};
  try { db = JSON.parse(localStorage.getItem('maritimeCareer.v1') || '{}'); } catch (e) { db = {}; }
  const today = new Date().toISOString().slice(0, 10), out = {};
  ((db.sections || {}).contract || []).forEach(c => {
    if (!c || !c.id) return;
    const start = day(c.startDate), end = day(c.endDate);
    out[c.id] = { imo: String(c.imoNumber || '').replace(/\D/g, ''), startDate: start, endDate: end, active: !!start && start <= today && (!end || end >= today) };
  });
  return out;
}
async function syncContracts() {
  const u = MCAuth.user;
  if (!fdb || !u || !u.uid || syncing) return;
  syncing = true;
  const key = 'mc.cloudContracts.' + u.uid;
  try {
    let last = null;
    try { last = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { last = null; }
    const first = !last, prev = last || {}, now = contractRows();
    const ops = [];
    Object.keys(now).forEach(id => {
      const a = prev[id], b = now[id];
      if (!a) ops.push({ id, action: first ? 'initial' : 'add', after: b });
      else {
        const changes = {};
        Object.keys(b).forEach(k => { if (a[k] !== b[k]) changes[k] = [a[k], b[k]]; });
        if (Object.keys(changes).length) ops.push({ id, action: 'edit', after: b, changes });
      }
    });
    Object.keys(prev).forEach(id => { if (!now[id]) ops.push({ id, action: 'delete', before: prev[id] }); });
    if (!ops.length) { if (first) localStorage.setItem(key, JSON.stringify(now)); return; }
    const batch = F.writeBatch(fdb), at = F.serverTimestamp();
    ops.forEach(o => {
      const ref = F.doc(fdb, 'users', u.uid, 'contracts', o.id);
      if (o.action === 'delete') batch.delete(ref);
      else batch.set(ref, Object.assign({}, o.after, { updatedAt: at }));
      const h = { contractId: o.id, action: o.action, at };
      if (o.after) h.after = o.after;
      if (o.before) h.before = o.before;
      if (o.changes) h.changes = Object.fromEntries(Object.entries(o.changes).map(([k, v]) => [k, { from: v[0], to: v[1] }]));
      batch.set(F.doc(F.collection(fdb, 'users', u.uid, 'contractHistory')), h);
    });
    await batch.commit();
    localStorage.setItem(key, JSON.stringify(now));
  } catch (e) {
    // Firestore kapalıysa ya da çevrimdışıysa sessizce geç; bir sonraki kayıtta yeniden denenir
    console.warn('Kontratlar Firestore\'a yazılamadı', e && e.code);
  } finally { syncing = false; }
}
init();
