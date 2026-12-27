# Maritime Career · web prototipi

Denizcilerin belgelerini, sözleşmelerini ve deniz hizmetini tek yerde tutup bunlardan CV ve ön yazı hazırlayan **Maritime Career** Android uygulamasının web prototipi.

## Neler var

- **Genel:** kişisel bilgiler, iletişim, eğitim, diller
- **Belgeler:** sertifikalar, yeterlikler, gemiadamı cüzdanı, pasaport, vize, sağlık raporu, aşı (bitiş tarihi ve hatırlatma ile)
- **Sözleşmeler:** deniz hizmeti kayıtları, referanslar, denetimler, tatbikatlar, notlar
- **Analiz:** toplam deniz hizmeti; gemi tipi, rütbe, bayrak ve şirkete göre dağılım
- **CV:** İngilizce/Türkçe önizleme, tarayıcının yazdır ekranından PDF olarak kaydetme, numara maskeleme, “CV’ye dahil et” seçimi
- **Ön yazı:** profil ve sözleşme bilgilerinden İngilizce şablon taslak, kaydetme ve kopyalama
- **Hatırlatmalar:** süresi geçen ya da yaklaşan belgeler (gün cinsinden)
- **Giriş:** e-posta ve şifreyle giriş/kayıt, Google ve Microsoft ile giriş (Firebase Authentication)
- **Ayarlar:** hesap, telefona kurma, varsayılan hatırlatma süresi, JSON yedek indirme/geri yükleme, tüm veriyi silme

Açılır listeler (bayrak, gemi tipi, rütbe, STCW yeterlik ve sertifikaları, ülke, dil, vize, survey, tatbikat) Android uygulamasındaki `MaritimeData.kt` dosyasından `data.js`’e aktarıldı.

## Yapı

Telefona uygulama gibi kurulabilir (manifest + servis çalışanı). Derleme adımı olmayan düz HTML + CSS + vanilla JavaScript; GitHub Pages’te doğrudan çalışır.

Görünüm: “Lacivert ve altın” tema. Fontlar Google Fonts’tan (Inter), ikonlar satır içi SVG; ücretli bir kaynak kullanılmıyor.

| Dosya | İçerik |
| --- | --- |
| `index.html` | Sayfa iskeleti |
| `i18n.js` | Uygulama dili (Türkçe / English): telefonun dilinden başlar, Ayarlar’dan değişir |
| `style.css` | Görünüm (mobil öncelikli, yazdırma stili dahil) |
| `data.js` | Sabit listeler (MaritimeData.kt’den) |
| `schema.js` | Bölümler ve alanlar (Room tablolarının karşılığı) |
| `app.js` | Yönlendirme, ekranlar, kayıt, analiz, CV, ön yazı |
| `lib/html2pdf.bundle.min.js` | CV’den PDF oluşturma (html2pdf.js 0.10.1, MIT) |

Veriler yalnızca tarayıcıda (`localStorage`) tutulur; sunucuya hiçbir şey gönderilmez. Tarihler `yyyy-aa-gg` biçiminde saklanır, ekranda `gg.aa.yyyy` gösterilir.

## Bu prototipte bilerek kapalı olanlar

- Bulut eşitleme yok; veriler tarayıcıda
- IMO ile gemi bilgisi getirme (VesselAPI) kapalı
- Fotoğraftan sözleşme okuma (OCR + Gemini) yok
- Yapay zekâ ile ön yazı (Gemini) kapalı, yerine şablon var
- Telefona bildirim gönderme yok; hatırlatmalar uygulama açılınca hesaplanır

API anahtarı gerektiren hiçbir şey koda konmadı. Bu özellikler, anahtarlar sunucu tarafına (ör. Cloud Functions) taşındığında eklenebilir.

## Yerelde açmak

`index.html` dosyasını tarayıcıda açmak yeterli. GitHub Pages için depo ayarlarında **Pages → Branch: main / root** seçilebilir.

Tasarım ya da kod değiştiğinde `index.html` içindeki `?v=13` sürüm etiketini bir artırmak, telefondaki tarayıcının eski dosyaları önbellekten göstermesini önler.
