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
    const auth = A.getAuth(initializeApp(cfg));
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
    });
  } catch (e) {
    console.error(e);
    MCAuth.configured = false;
    MCAuth.loadFailed = true;
    MCAuth.ready = true;
    emit();
  }
}
init();
