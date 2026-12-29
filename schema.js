// Bölüm tanımları: Android uygulamasındaki Room tablolarının (MaritimeEntities.kt) web karşılığı.
// Alan tipleri: text, date, select, number, textarea, check, email, tel, url
(function () {
  // CV'de belge numarası: açık = göster (1), kapalı = gizle (3). Eski "kısmen göster" (2) kayıtları gizli sayılır.
  const MASK = [
    { v: 1, t: 'Göster' },
    { v: 3, t: 'Gizle' }
  ];
  const cv = { k: 'isIncludedInCv', label: "CV'ye dahil et", type: 'check', def: true };
  const remind = { k: 'remindDays', label: 'Hatırlatma (gün önce)', type: 'number', defFromSettings: true };
  const mask = (k, label) => ({ k: k || 'maskStatus', label: label || "CV'de numarayı göster", type: 'check', mask: true, def: 3 });

  const CUR = ['USD', 'EUR', 'TRY', 'GBP'];

  window.GROUPS = {
    genel: { title: 'Genel', icon: 'user', desc: 'Kişisel bilgiler, iletişim, eğitim ve diller', sections: ['personal', 'contact', 'education', 'language'] },
    belgeler: { title: 'Belgeler', icon: 'doc', desc: 'Sertifika, yeterlik, cüzdan, pasaport, vize, sağlık ve aşı', sections: ['certificate', 'sufficiency', 'seamansBook', 'passport', 'visa', 'health', 'vaccine'] },
    sozlesme: { title: 'Sözleşmeler', icon: 'ship', desc: 'Deniz hizmeti, referanslar ve notlar', sections: ['contract', 'reference', 'note'] }
  };

  window.SECTIONS = {
    // Finans: yalnızca telefonda tutulur, buluta gönderilmez
    payment: {
      title: 'Yatan ödemeler', sortBy: 'date', sortDesc: true, dateKey: 'date',
      summary: r => r.amount != null ? `${r.amount} ${r.currency || ''}`.trim() : '',
      fields: [
        { k: 'contractId', label: 'Kontrat', type: 'contract', req: true },
        { k: 'date', label: 'Tarih', type: 'date', req: true },
        { k: 'amount', label: 'Tutar', type: 'number', req: true },
        { k: 'currency', label: 'Para birimi', type: 'select', opts: CUR, def: 'USD' },
        { k: 'note', label: 'Not', type: 'text' }
      ]
    },
    expense: {
      title: 'Harcamalar', sortBy: 'date', sortDesc: true, dateKey: 'date',
      summary: r => r.category || '', sub: r => r.amount != null ? `${r.amount} ${r.currency || ''}`.trim() : '',
      fields: [
        { k: 'category', label: 'Kalem', type: 'select', opts: ['Sertifika', 'Sağlık', 'Vize', 'Yol', 'Ajans', 'Diğer'], allowCustom: true, req: true },
        { k: 'date', label: 'Tarih', type: 'date', req: true },
        { k: 'amount', label: 'Tutar', type: 'number', req: true },
        { k: 'currency', label: 'Para birimi', type: 'select', opts: CUR, def: 'USD' },
        { k: 'note', label: 'Not', type: 'text' }
      ]
    },
    personal: {
      title: 'Kişisel bilgiler', single: true,
      summary: r => [r.name, r.surname].filter(Boolean).join(' '),
      fields: [
        { k: 'photo', label: 'Fotoğraf', type: 'photo' },
        { k: 'name', label: 'Ad', type: 'text', req: true },
        { k: 'surname', label: 'Soyad', type: 'text', req: true },
        { k: 'sex', label: 'Cinsiyet', type: 'select', opts: 'Sex' },
        { k: 'dateBirth', label: 'Doğum tarihi', type: 'date' },
        { k: 'nationality', label: 'Uyruk', type: 'select', opts: 'Nationality' },
        { k: 'countryOfBirth', label: 'Doğum ülkesi', type: 'select', opts: 'Country' },
        { k: 'placeOfBirth', label: 'Doğum yeri', type: 'text' },
        { k: 'nativeLanguage', label: 'Ana dil', type: 'select', opts: 'Language' },
        cv
      ]
    },
    contact: {
      title: 'İletişim', single: true,
      summary: r => [r.cityRes, r.countryRes].filter(Boolean).join(', '),
      fields: [
        { k: 'countryRes', label: 'Yaşadığın ülke', type: 'select', opts: 'Country' },
        { k: 'cityRes', label: 'Şehir', type: 'text' },
        { k: 'address', label: 'Adres', type: 'textarea' },
        { k: 'postalCode', label: 'Posta kodu', type: 'text' },
        { k: 'country', label: 'Telefon ülke kodu', type: 'select', opts: 'countryCodes' },
        { k: 'phoneNumber', label: 'Telefon', type: 'tel' },
        { k: 'email', label: 'E-posta', type: 'email' },
        { k: 'website', label: 'Web sitesi / LinkedIn', type: 'url' },
        cv
      ]
    },
    education: {
      title: 'Eğitim',
      summary: r => r.school,
      sub: r => [r.department, r.degree].filter(Boolean).join(' · '),
      sortBy: 'startDate',
      fields: [
        { k: 'school', label: 'Okul', type: 'text', req: true },
        { k: 'department', label: 'Bölüm', type: 'text' },
        { k: 'degree', label: 'Derece', type: 'text' },
        { k: 'startDate', label: 'Başlangıç', type: 'date' },
        { k: 'endDate', label: 'Bitiş', type: 'date' },
        cv
      ]
    },
    language: {
      title: 'Diller',
      summary: r => r.language,
      sub: r => `${t('Okuma')} ${short(r.reading)} · ${t('Yazma')} ${short(r.writing)} · ${t('Dinleme')} ${short(r.listening)} · ${t('Konuşma')} ${short(r.speaking)}`,
      fields: [
        { k: 'language', label: 'Dil', type: 'select', opts: 'Language', req: true },
        { k: 'reading', label: 'Okuma', type: 'select', opts: 'levelLang' },
        { k: 'writing', label: 'Yazma', type: 'select', opts: 'levelLang' },
        { k: 'listening', label: 'Dinleme', type: 'select', opts: 'levelLang' },
        { k: 'speaking', label: 'Konuşma', type: 'select', opts: 'levelLang' },
        cv
      ]
    },
    certificate: {
      title: 'Sertifikalar', expiry: 'endDate', nonExpiring: 'isNonExpiring',
      summary: r => r.certificate, sortBy: 'endDate',
      fields: [
        { k: 'certificate', label: 'Sertifika', type: 'select', opts: 'certificates', allowCustom: true, req: true },
        { k: 'startDate', label: 'Veriliş tarihi', type: 'date' },
        { k: 'endDate', label: 'Bitiş tarihi', type: 'date' },
        { k: 'isNonExpiring', label: 'Süresiz', type: 'check', def: false },
        cv, remind
      ]
    },
    sufficiency: {
      title: 'Yeterlikler', expiry: 'endDate', nonExpiring: 'isNonExpiring',
      summary: r => r.sufficiencyName, sortBy: 'endDate',
      fields: [
        { k: 'sufficiencyName', label: 'Yeterlik', type: 'select', opts: 'sufficiencies', allowCustom: true, req: true },
        { k: 'startDate', label: 'Veriliş tarihi', type: 'date' },
        { k: 'endDate', label: 'Bitiş tarihi', type: 'date' },
        { k: 'isNonExpiring', label: 'Süresiz', type: 'check', def: false },
        cv, remind
      ]
    },
    seamansBook: {
      title: 'Gemiadamı cüzdanı', expiry: 'endDate', masked: 'seamanBook',
      summary: r => t('Cüzdan') + ' ' + maskText(r.seamanBook, 2),
      sub: r => [r.portOfRegistry, r.placeOfIssue].filter(Boolean).join(' · '),
      fields: [
        { k: 'seamanBook', label: 'Cüzdan numarası', type: 'text', req: true },
        { k: 'portOfRegistry', label: 'Bağlama limanı', type: 'text' },
        { k: 'registrationNumber', label: 'Sicil numarası', type: 'text' },
        { k: 'placeOfIssue', label: 'Veriliş yeri', type: 'text' },
        { k: 'startDate', label: 'Veriliş tarihi', type: 'date' },
        { k: 'endDate', label: 'Bitiş tarihi', type: 'date' },
        mask(), cv, remind
      ]
    },
    passport: {
      title: 'Pasaport', expiry: 'endDate', masked: 'passport',
      summary: r => t('Pasaport') + ' ' + maskText(r.passport, 2),
      sub: r => [r.passportType, r.placeOfIssue].filter(Boolean).join(' · '),
      fields: [
        { k: 'passportType', label: 'Pasaport türü', type: 'select', opts: 'passportType' },
        { k: 'passport', label: 'Pasaport numarası', type: 'text', req: true },
        { k: 'placeOfIssue', label: 'Veriliş yeri', type: 'text' },
        { k: 'startDate', label: 'Veriliş tarihi', type: 'date' },
        { k: 'endDate', label: 'Bitiş tarihi', type: 'date' },
        mask(), cv, remind
      ]
    },
    visa: {
      title: 'Vizeler', expiry: 'validUntil', masked: 'visaNo',
      summary: r => r.visaType || t('Vize'), sub: r => r.issuePlace,
      sortBy: 'validUntil',
      fields: [
        { k: 'visaType', label: 'Vize türü', type: 'select', opts: 'visaType', req: true },
        { k: 'visaNo', label: 'Vize numarası', type: 'text' },
        { k: 'passportNo', label: 'Pasaport numarası', type: 'text' },
        { k: 'issuePlace', label: 'Veriliş yeri', type: 'text' },
        { k: 'validFrom', label: 'Geçerlilik başlangıcı', type: 'date' },
        { k: 'validUntil', label: 'Geçerlilik bitişi', type: 'date' },
        { k: 'durationOfStay', label: 'Kalış süresi', type: 'text' },
        { k: 'numberOfEntries', label: 'Giriş sayısı', type: 'select', opts: 'numberEntries' },
        mask('maskStatus', "CV'de vize numarasını göster"), mask('passportMaskStatus', "CV'de pasaport numarasını göster"), cv, remind
      ]
    },
    health: {
      title: 'Sağlık raporu', expiry: 'endDate', masked: 'docNumber',
      summary: r => t('Sağlık raporu'), sub: r => [r.institution, t('Belge') + ' ' + maskText(r.docNumber, 2)].filter(Boolean).join(' · '),
      fields: [
        { k: 'docNumber', label: 'Belge numarası', type: 'text', req: true },
        { k: 'institution', label: 'Kurum', type: 'text' },
        { k: 'startDate', label: 'Veriliş tarihi', type: 'date' },
        { k: 'endDate', label: 'Bitiş tarihi', type: 'date' },
        mask(), cv, remind
      ]
    },
    vaccine: {
      title: 'Aşı belgeleri', expiry: 'endDate', masked: 'docNumber',
      summary: r => t('Aşı belgesi'), sub: r => [r.institution, t('Belge') + ' ' + maskText(r.docNumber, 2)].filter(Boolean).join(' · '),
      fields: [
        { k: 'docNumber', label: 'Belge numarası', type: 'text', req: true },
        { k: 'institution', label: 'Kurum', type: 'text' },
        { k: 'startDate', label: 'Veriliş tarihi', type: 'date' },
        { k: 'endDate', label: 'Bitiş tarihi', type: 'date' },
        mask(), cv, remind
      ]
    },
    contract: {
      title: 'Deniz hizmeti (sözleşmeler)', expiry: 'endDate', expiryLabel: 'Sözleşme bitişi', futureOnly: true,
      summary: r => r.vesselName, sub: r => [r.rank, r.vesselType, r.flag].filter(Boolean).join(' · '),
      sortBy: 'startDate', sortDesc: true,
      fields: [
        { k: 'vesselName', label: 'Gemi adı', type: 'text', req: true },
        { k: 'imoNumber', label: 'IMO numarası', type: 'text', imo: true },
        { k: 'owner', label: 'Armatör / şirket', type: 'text' },
        { k: 'flag', label: 'Bayrak', type: 'select', opts: 'flags', allowCustom: true },
        { k: 'vesselType', label: 'Gemi tipi', type: 'select', opts: 'vesselTypes', allowCustom: true },
        { k: 'rank', label: 'Rütbe', type: 'select', opts: 'ranks', req: true },
        { k: 'sufficiency', label: 'Kullanılan yeterlik', type: 'select', opts: 'sufficiencies', allowCustom: true },
        { k: 'startDate', label: 'Katılış tarihi', type: 'date', req: true },
        { k: 'endDate', label: 'Ayrılış tarihi', type: 'date' },
        { k: 'dwt', label: 'DWT', type: 'text' },
        { k: 'kw', label: 'Makine gücü (kW)', type: 'text' },
        { k: 'mainEngine', label: 'Ana makine', type: 'text' },
        { k: 'yearBuild', label: 'İnşa yılı', type: 'text' },
        { k: 'placeBuild', label: 'İnşa yeri', type: 'text' },
        { k: 'netTonnage', label: 'Net tonaj', type: 'text' },
        { k: 'wage', label: 'Aylık ücret', type: 'number' },
        { k: 'wageCurrency', label: 'Para birimi', type: 'select', opts: CUR, def: 'USD' },
        cv,
        { k: 'remindDays', label: 'Hatırlatma (gün önce)', type: 'number', defFromSettings: true }
      ]
    },
    reference: {
      title: 'Referanslar',
      summary: r => [r.name, r.surname].filter(Boolean).join(' '), sub: r => [r.rank, r.company].filter(Boolean).join(' · '),
      fields: [
        { k: 'name', label: 'Ad', type: 'text', req: true },
        { k: 'surname', label: 'Soyad', type: 'text' },
        { k: 'company', label: 'Şirket', type: 'text' },
        { k: 'rank', label: 'Rütbe / unvan', type: 'select', opts: 'ranks', allowCustom: true },
        { k: 'countryCode', label: 'Ülke kodu', type: 'select', opts: 'countryCodes' },
        { k: 'phone', label: 'Telefon', type: 'tel' },
        { k: 'email', label: 'E-posta', type: 'email' },
        cv
      ]
    },
    note: {
      title: 'Notlar',
      summary: r => r.title, sub: r => r.vesselName,
      fields: [
        { k: 'vesselName', label: 'Gemi', type: 'vessel' },
        { k: 'title', label: 'Başlık', type: 'text', req: true },
        { k: 'content', label: 'Not', type: 'textarea' }
      ]
    }
  };

  // Başlık ve etiketleri seçili uygulama diline çevir
  Object.values(window.GROUPS).forEach(g => { g.title = t(g.title); g.desc = t(g.desc); });
  Object.values(window.SECTIONS).forEach(sec => {
    sec.title = t(sec.title); if (sec.expiryLabel) sec.expiryLabel = t(sec.expiryLabel);
    sec.fields.forEach(f => { if (!f._tr) { f.label = t(f.label); f._tr = true; } });
  });
  MASK.forEach(m => { m.t = t(m.t); });

  function short(v) { return v ? String(v).split('-')[0] : '-'; }
  function maskText(v, status) {
    if (!v) return '';
    if (status === 1) return v;
    if (status === 3) return '••••';
    const s = String(v);
    if (s.length <= 4) return s[0] + '•'.repeat(s.length - 1);
    return s.slice(0, 2) + '•'.repeat(s.length - 4) + s.slice(-2);
  }
  window.maskText = maskText;
  window.MASK_OPTS = MASK;
})();
