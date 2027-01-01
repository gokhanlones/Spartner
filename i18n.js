// Uygulama dili: ilk açılışta telefonun dilinden (Türkçe ise Türkçe, değilse English), Ayarlar'dan değiştirilebilir.
// Metinler Türkçe yazılır; t() İngilizce seçiliyse aşağıdaki karşılığını döndürür.
(function () {
  const saved = localStorage.getItem('mc.lang');
  const sys = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase();
  const LANG = saved === 'tr' || saved === 'en' ? saved : (sys.startsWith('tr') ? 'tr' : 'en');
  document.documentElement.lang = LANG;
  const EN = {
    // Genel
    'Kaydet': 'Save', 'Sil': 'Delete', 'Kaydedildi': 'Saved', 'Silindi': 'Deleted', 'Aç': 'Open', 'Geri': 'Back', 'Tümü': 'All',
    'Seçiniz': 'Select', 'Kapat': 'Close', 'Ara': 'Search', 'Ara ya da yaz': 'Search or type', '"{v}" kullan': 'Use "{v}"', 'Boş bırak': 'Leave empty', 'Sonuç yok': 'No results', 'Kopyala': 'Copy', 'Kopyalandı': 'Copied', 'Kopyalanamadı, metni elle seçebilirsin': 'Could not copy; you can select the text by hand',
    'Ana menü': 'Main menu', 'Bu uygulama için JavaScript gerekiyor.': 'This app needs JavaScript.',
    // Sekmeler ve başlıklar
    'Ana sayfa': 'Home', 'Belgeler': 'Documents', 'Hizmet': 'Service', 'Ayarlar': 'Settings', 'Analiz': 'Analysis',
    'Hatırlatmalar': 'Reminders', 'Ön yazı': 'Cover letter', 'Giriş': 'Sign in', 'Profil': 'Profile', 'Deniz hizmeti': 'Sea service',
    'Hatırlatmalar, {n} uyarı': 'Reminders, {n} alerts',
    // Süreler ve durumlar
    'yıl': 'years', 'ay': 'months', 'gün': 'days',
    'Süresiz': 'No expiry', 'Tamamlandı': 'Completed', '{n} gün önce bitti': 'Expired {n} days ago', 'Bugün bitiyor': 'Expires today',
    '{n} gün kaldı': '{n} days left', '{d} tarihine kadar': 'Valid until {d}', '{n} gün geçti': '{n} days overdue', '{n} gün': '{n} days',
    ' · süresi doldu': ' · expired', 'Bitiş': 'Expiry',
    // Ana sayfa
    '{c} sözleşme · {v} gemi': '{c} contracts · {v} vessels', 'Dikkat isteyen belgeler': 'Documents needing attention', 'Belge durumu': 'Document status',
    'Tüm belgelerin geçerli.': 'All your documents are valid.', 'Henüz belge yok.': 'No documents yet.', 'Henüz belge yok': 'No documents yet',
    'Kişisel, eğitim, dil': 'Personal, education, languages', 'Henüz eklenmedi': 'Not added yet', '{n} belge': '{n} documents', ' · {n} uyarı': ' · {n} alerts',
    'Son: {v}': 'Last: {v}', 'Henüz sözleşme yok': 'No contracts yet', 'Gemi tipi, rütbe': 'Vessel type, rank',
    'CV’n hazır': 'Your CV is ready', 'CV oluştur': 'Create your CV', 'PDF olarak kaydet': 'Save as PDF', 'Ön yazı hazırla': 'Write a cover letter',
    // Listeler ve formlar
    '{n} kayıt': '{n} records', 'Henüz kayıt yok': 'No records yet', 'Henüz kayıt yok.': 'No records yet.', 'Kayıtlı': 'Saved', 'Eklenmedi': 'Not added',
    '{n} uyarı': '{n} alerts', '(adsız)': '(untitled)', 'Yeni kayıt': 'New record', 'CV dışı': 'Not in CV', 'devam ediyor': 'ongoing',
    'Yeni: {t}': 'New: {t}', 'Hizmet süresi:': 'Service time:', 'Geminin hareketleri': 'Vessel movements', 'Limanda': 'In port', 'Demirde': 'At anchor', 'Denizde': 'At sea', 'demir': 'anchorage', 'Demir yeri': 'Anchorage', 'Hareketler': 'Movements', 'Koleksiyon': 'Collection', 'Son 7 gün': 'Last 7 days', 'Daha fazla gör': 'See more', 'Kontratın tamamı boyunca hareketler': 'Movements for the whole contract', 'Tüm kontratın analizi': 'Analysis of the whole contract', 'Reklamsız': 'No ads', 'Reklam': 'Ad', 'Yıllık': 'Yearly', 'Geçmiş kontratlarımın verilerini getir': 'Get data for my past contracts', 'Geçmiş veriler': 'Past data', 'Tüm kontratlarını eksiksiz gir, fiyat buna göre hesaplanır.': 'Enter all your contracts; the price is calculated from them.', 'Veri var': 'Data available', 'Veri yok': 'No data', 'IMO eksik': 'IMO missing', 'Tarih eksik': 'Date missing', '{d} öncesi': 'Before {d}', '{d} sonrası': 'From {d}', 'Biten kontrat yok.': 'No finished contracts.', 'Toplam': 'Total', 'Kabul et': 'Accept', 'Önizleme: veriler henüz getirilmiyor': 'Preview: data is not fetched yet', 'Takip, aktif kontratının başladığı günden itibaren yapılır. Satın almadan önce kontratını eklediğinden emin ol.': 'Tracking starts from the first day of your active contract. Make sure you have added your contract before buying.', 'Finans': 'Finance', 'Bu hesapta kayıt var, para birimi değişmez.': 'This account has records; its currency cannot change.', 'Bu hesapta kayıt var, önce kayıtları sil.': 'This account has records; delete them first.', 'Düzenle': 'Edit', 'Kategoriler': 'Categories', 'Hesabı düzenle': 'Edit account', 'Kur': 'Rate', 'Kime': 'To', 'Kimden': 'From', 'Hesap ekle': 'Add account', 'Transfer': 'Transfer', 'Tahsilat': 'Collection', 'Havale': 'Transfer', 'Kredi': 'Loan', 'Eğlence': 'Entertainment', 'Mutfak': 'Groceries', 'Ulaşım': 'Transport', 'Ekle': 'Add', 'Alt kategori': 'Subcategory', 'Kategori': 'Category', 'Grafik': 'Chart', 'Birden fazla kontrat': 'More than one contract', 'Finans aboneliği (test)': 'Finance subscription (test)', 'Off': 'Off', 'PDF oluşturulamadı': 'Could not create PDF', 'aylık': 'monthly', 'Abone ol': 'Subscribe', 'Abone ol': 'Subscribe', 'tek seferlik': 'one-time', 'Maaş günü': 'Pay day', 'Hesap kesim günü': 'Statement day', 'Hesap kesim': 'Statement', 'Son ödeme günü': 'Payment due day', 'Son ödeme': 'Due', 'Kredi kartı': 'Credit card', 'Tür': 'Type', 'Limit': 'Limit', 'Ekstre': 'Statement', 'Kart ekstresi': 'Card statement', 'Tekrarla': 'Repeat', 'Her ay': 'Monthly', 'Taksit': 'Instalment', 'Rütbe, gemi tipi': 'Rank, ship type', 'Ülke, liman': 'Countries, ports', 'Tek çekim': 'Single payment', 'Ay sayısı': 'Months', 'Bekleyen': 'Pending', 'Onayla': 'Confirm', 'Her ayın': 'Day of month', 'her ayın {d}. günü': 'day {d} of each month', 'Bu ay gelir girilmedi': 'No income entered this month', 'Satın al': 'Buy', 'Gelir': 'Income', 'Gider': 'Expense', 'Gün': 'Day', 'Ay': 'Month', 'Maaş': 'Salary', 'Veri yok.': 'No data.', 'Maaş, harcama': 'Salary, expenses', 'Hak ediş': 'Earned', 'Yatan': 'Paid', 'Kalan': 'Due', 'Yatan ödemeler': 'Payments received', 'Harcamalar': 'Expenses', 'Ücret girilmedi': 'No wage entered', 'Aylık ücret': 'Monthly wage', 'Para birimi': 'Currency', 'Kontrat': 'Contract', 'Tutar': 'Amount', 'Kalem': 'Item', 'Sağlık': 'Medical', 'Yol': 'Travel', 'Ajans': 'Agency', 'Diğer': 'Other', 'Geçmiş veriyi çek': 'Get past data', 'Kontratlar': 'Contracts', '{n} sözleşme': '{n} contracts', '{c} ülke · {p} liman': '{c} countries · {p} ports', 'Aylık': 'Monthly', '4 aylık': '4 months', '6 aylık': '6 months', 'Premium ol': 'Go Premium', 'Premium (test)': 'Premium (test)', 'Paylaş': 'Share', 'Görsel hazırlanamadı': 'Could not create the image', 'Paylaşılamadı': 'Could not share', 'Aktif kontratın var ({v}). Önce onu sonlandır.': 'You have an active contract ({v}). End it first.', 'Detay': 'Details', 'Seyir': 'At sea', 'Varış': 'Arrival', 'Kalkış': 'Departure', 'En yüksek dalga': 'Highest wave', 'En yüksek sıcaklık': 'Highest temperature', 'En kuvvetli rüzgâr': 'Strongest wind', 'Liman': 'Port', 'Karada': 'Ashore', 'Ülke': 'Country', 'Fotoğraf': 'Photo', 'Fotoğraf seç': 'Choose photo', 'Fotoğraf açılamadı': 'Could not open the photo', 'Kaldır': 'Remove', 'Dalga': 'Wave', 'Sıcaklık': 'Temperature', 'Rüzgâr': 'Wind', 'Demir': 'Anchor', 'demirde': 'at anchor', 'Henüz hareket verisi yok.': 'No movement data yet.', 'limanda': 'in port', 'Rehberden seç': 'Pick from contacts', 'Rehber açılamadı': 'Could not open contacts',
    'Doldurulması gereken alan: {f}': 'Required field: {f}', 'Bitiş tarihi başlangıçtan önce olamaz.': 'The end date can’t be before the start date.',
    'Bu kaydı silmek istediğine emin misin?': 'Delete this record?',
    // Analiz
    'Belirtilmemiş': 'Not specified', 'Analiz için önce deniz hizmeti (sözleşme) eklemen gerekiyor.': 'Add sea service (a contract) first to see the analysis.',
    'Sözleşme ekle': 'Add contract', 'Toplam deniz hizmeti': 'Total sea service', 'Sözleşme': 'Contracts', 'Farklı gemi': 'Vessels',
    'Ortalama sözleşme': 'Average contract', 'En uzun sözleşme:': 'Longest contract:', 'En uzun sözleşme': 'Longest contract', 'Gemi tipine göre': 'By vessel type', 'Rütbeye göre': 'By rank', 'Yeterliğe göre': 'By certificate of competency',
    'Bayrağa göre': 'By flag', 'Şirkete göre': 'By company',
    'Yaklaşan ya da süresi geçmiş belge yok.': 'No documents expiring soon or expired.',
    // CV
    'CV dili': 'CV language', 'Ad Soyad': 'Full name', 'PDF olarak paylaş': 'Share as PDF', 'PDF hazırlanıyor…': 'Preparing PDF…',
    'Bu tarayıcı paylaşmayı desteklemiyor, PDF indirildi': 'This browser can’t share, so the PDF was downloaded', 'PDF indirildi': 'PDF downloaded',
    'PDF oluşturulamadı, yazdırma ekranı açılıyor': 'Could not create the PDF; opening the print screen',
    // Ön yazı
    'Şirket': 'Company', 'Örn. ABC Shipmanagement': 'e.g. ABC Shipmanagement', 'Başvurulan pozisyon': 'Position applied for',
    'Örn. Electro-Technical Officer (ETO)': 'e.g. Electro-Technical Officer (ETO)', 'Hitap': 'Salutation', 'Ek not': 'Extra note',
    'Taslak oluştur': 'Create draft', 'Taslak': 'Draft', 'Kayıtlı ön yazılar': 'Saved cover letters', 'Henüz kayıtlı ön yazı yok.': 'No saved cover letters yet.',
    'Ön yazı kaydedildi': 'Cover letter saved', 'Bu ön yazıyı silmek istediğine emin misin?': 'Delete this cover letter?',
    // Giriş
    'Hesap oluştur': 'Create account', 'Tekrar hoş geldin': 'Welcome back', 'Giriş ya da kayıt': 'Sign in or sign up', 'Giriş yap': 'Sign in', 'Kayıt ol': 'Sign up',
    'Ad soyad': 'Full name', 'Adın ve soyadın': 'Your first and last name', 'E-posta': 'Email', 'ornek@gmail.com': 'name@example.com', 'Şifre': 'Password', 'En az 6 karakter': 'At least 6 characters',
    'Şifren': 'Your password', 'Şifremi unuttum': 'Forgot password', 'Şifreyi göster': 'Show password', 'Şifreyi gizle': 'Hide password',
    'Giriş servisine şu an ulaşılamıyor. Biraz sonra tekrar deneyebilirsin.': 'The sign-in service can’t be reached right now. You can try again in a moment.',
    'Giriş için Firebase ayarı bulunamadı.': 'Sign-in settings were not found.', 'ya da şununla devam et': 'or continue with',
    'Google ile devam et': 'Continue with Google', 'Microsoft (Hotmail, Outlook) ile devam et': 'Continue with Microsoft (Hotmail, Outlook)',
    'E-posta ve şifreyi yazman gerekiyor.': 'Please enter your email and password.',
    'Şifre sıfırlama bağlantısı için önce e-posta adresini yazabilirsin.': 'Enter your email address first to get a password reset link.',
    'Şifre sıfırlama bağlantısı e-posta adresine gönderildi.': 'A password reset link was sent to your email.',
    // Ayarlar
    'Hesap': 'Account', '{p} ile giriş': 'Signed in with {p}', 'Çıkış yap': 'Sign out', 'Giriş yapılmamış.': 'Not signed in.', 'Çıkış yapıldı': 'Signed out',
    'Telefona kur': 'Install on phone', 'Ana ekrana ekle': 'Add to home screen', 'Tarayıcı menüsünden <b>Ana ekrana ekle</b>.': 'Use <b>Add to home screen</b> in the browser menu.',
    'Hatırlatma': 'Reminders', 'Varsayılan hatırlatma (gün)': 'Default reminder (days)', 'Yedek': 'Backup', 'Yedeği indir (JSON)': 'Download backup (JSON)',
    'Yedekten geri yükle': 'Restore from backup', 'Finans dosyası yükle': 'Load finance file', 'Bu dosya geçerli bir Finans dosyası gibi görünmüyor.': 'This does not look like a valid finance file.', 'Mevcut Finans kayıtları silinip yerine bu dosyadakiler konsun mu?': 'Replace current finance records with the ones in this file?', 'Finans kayıtları yüklendi': 'Finance records loaded', 'Veri': 'Data', 'Tüm verileri sil': 'Delete all data',
    'Mevcut verilerin yerine bu yedek yüklensin mi?': 'Replace your current data with this backup?', 'Yedek yüklendi': 'Backup restored',
    'Bu dosya geçerli bir yedek gibi görünmüyor.': 'This file doesn’t look like a valid backup.',
    'Tüm kayıtlar bu tarayıcıdan silinecek. Emin misin?': 'All records will be deleted from this browser. Are you sure?', 'Tüm veriler silindi': 'All data deleted',
    'Maritime Career ana ekrana eklendi': 'Maritime Career was added to the home screen', 'Uygulama dili': 'App language',
    // Bölümler (schema.js)
    'Genel': 'General', 'Kişisel bilgiler, iletişim, eğitim ve diller': 'Personal details, contact, education and languages',
    'Sertifika, yeterlik, cüzdan, pasaport, vize, sağlık ve aşı': 'Certificates, competencies, seaman’s book, passport, visa, medical and vaccines',
    'Sözleşmeler': 'Contracts', 'Deniz hizmeti, referanslar ve notlar': 'Sea service, references and notes',
    'Göster': 'Show', 'Kısmen göster': 'Show partly', 'Gizle': 'Hide', "CV'ye dahil et": 'Include in CV', 'Hatırlatma (gün önce)': 'Reminder (days before)',
    "CV'de numarayı göster": 'Show number in CV', "CV'de vize numarasını göster": 'Show visa number in CV', "CV'de pasaport numarasını göster": 'Show passport number in CV',
    'Kişisel bilgiler': 'Personal details', 'Ad': 'First name', 'Soyad': 'Last name', 'Cinsiyet': 'Sex', 'Doğum tarihi': 'Date of birth', 'Uyruk': 'Nationality',
    'Doğum ülkesi': 'Country of birth', 'Doğum yeri': 'Place of birth', 'Ana dil': 'Native language',
    'İletişim': 'Contact', 'Yaşadığın ülke': 'Country of residence', 'Şehir': 'City', 'Adres': 'Address', 'Posta kodu': 'Postal code',
    'Telefon ülke kodu': 'Phone country code', 'Telefon': 'Phone', 'Web sitesi / LinkedIn': 'Website / LinkedIn',
    'Eğitim': 'Education', 'Okul': 'School', 'Bölüm': 'Department', 'Derece': 'Degree', 'Başlangıç': 'Start', 'Diller': 'Languages', 'Dil': 'Language',
    'Okuma': 'Reading', 'Yazma': 'Writing', 'Dinleme': 'Listening', 'Konuşma': 'Speaking',
    'Sertifikalar': 'Certificates', 'Sertifika': 'Certificate', 'Veriliş tarihi': 'Issue date', 'Bitiş tarihi': 'Expiry date',
    'Yeterlikler': 'Competencies', 'Yeterlik': 'Competency', 'Gemiadamı cüzdanı': 'Seaman’s book', 'Cüzdan': 'Book', 'Cüzdan numarası': 'Seaman’s book number',
    'Bağlama limanı': 'Port of registry', 'Sicil numarası': 'Registration number', 'Veriliş yeri': 'Place of issue',
    'Pasaport': 'Passport', 'Pasaport türü': 'Passport type', 'Pasaport numarası': 'Passport number', 'Vizeler': 'Visas', 'Vize': 'Visa',
    'Vize türü': 'Visa type', 'Vize numarası': 'Visa number', 'Geçerlilik başlangıcı': 'Valid from', 'Geçerlilik bitişi': 'Valid until',
    'Kalış süresi': 'Duration of stay', 'Giriş sayısı': 'Number of entries', 'Sağlık raporu': 'Medical certificate', 'Belge numarası': 'Document number',
    'Kurum': 'Institution', 'Belge': 'Doc.', 'Aşı belgeleri': 'Vaccination certificates', 'Aşı belgesi': 'Vaccination certificate',
    'Deniz hizmeti (sözleşmeler)': 'Sea service (contracts)', 'Sözleşme bitişi': 'Contract end', 'Gemi adı': 'Vessel name', 'IMO numarası': 'IMO number',
    'Armatör / şirket': 'Owner / company', 'Bayrak': 'Flag', 'Gemi tipi': 'Vessel type', 'Rütbe': 'Rank', 'Kullanılan yeterlik': 'Competency used',
    'Katılış tarihi': 'Sign-on date', 'Ayrılış tarihi': 'Sign-off date', 'Makine gücü (kW)': 'Engine power (kW)', 'Ana makine': 'Main engine',
    'İnşa yılı': 'Year built', 'İnşa yeri': 'Place built', 'Net tonaj': 'Net tonnage',
    'Referanslar': 'References', 'Rütbe / unvan': 'Rank / title', 'Ülke kodu': 'Country code', 'Gemi': 'Vessel',
    'Tarih': 'Date', 'Notlar': 'Notes', 'Başlık': 'Title', 'Not': 'Note',
    // Giriş hataları (auth.js)
    'Bu giriş yöntemi Firebase’de henüz açılmamış.': 'This sign-in method isn’t turned on yet.',
    'Bu alan adı Firebase’de yetkili alanlar listesinde değil.': 'This domain isn’t authorized for sign-in yet.',
    'Bu e-posta başka bir giriş yöntemiyle kayıtlı. O yöntemle giriş yapmayı deneyebilirsin.': 'This email is registered with another sign-in method. You can try signing in that way.',
    'Giriş penceresi kapatıldı.': 'The sign-in window was closed.', 'İnternet bağlantısı kurulamadı.': 'No internet connection.',
    'E-posta ya da şifre hatalı.': 'Wrong email or password.', 'Bu e-postayla kayıtlı bir hesap bulunamadı.': 'No account was found for this email.',
    'E-posta adresi geçerli görünmüyor.': 'This email address doesn’t look valid.', 'Şifreni yazman gerekiyor.': 'Please enter your password.',
    'Şifre en az 6 karakter olmalı.': 'The password needs at least 6 characters.',
    'Bu e-postayla zaten bir hesap var. Giriş yapmayı deneyebilirsin.': 'An account already exists for this email. You can try signing in.',
    'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyebilirsin.': 'Too many attempts. You can try again in a moment.',
    'E-posta adresini yazman gerekiyor.': 'Please enter your email address.', 'Giriş yapılamadı. Biraz sonra tekrar deneyebilirsin.': 'Could not sign in. You can try again in a moment.'
  };
  window.LANG = LANG;
  window.t = (s, vars) => {
    let r = LANG === 'en' && Object.prototype.hasOwnProperty.call(EN, s) ? EN[s] : s;
    if (vars) r = r.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    // İngilizcede 1 için tekil: "1 records" yerine "1 record"
    if (LANG === 'en') r = r.replace(/(^|[^\d.])1 (records|contracts|vessels|documents|alerts|days)\b/g, (m, a, w) => a + '1 ' + w.slice(0, -1));
    return r;
  };
  window.setLang = l => { localStorage.setItem('mc.lang', l); location.reload(); };
  window.I18N_KEYS = EN;
})();
