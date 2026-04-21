# 📱 QuickContact: Mini VCF & QR Web App
### Ürün Gereksinim Belgesi (PRD)

Bu belge, kullanıcıların kişisel bilgilerini ve sosyal medya profillerini içeren dijital kartvizitler (vCard) oluşturmasını ve bu kartvizitleri QR kod aracılığıyla paylaşmasını sağlayan web uygulamasının detaylarını içerir.

---

## 1. Ürün Vizyonu
Kullanıcıların fiziksel kartvizit taşıma zorunluluğunu ortadan kaldıran, hızlı, kayıt gerektirmeyen ve tamamen kişiselleştirilebilir bir dijital rehber ekleme aracı oluşturmak.

---

## 2. Temel Özellikler (MVP)

### 🛠 vCard (VCF) Oluşturma
- **Esnek Veri Girişi:** Hiçbir alan zorunlu değildir. Kullanıcı sadece istediği bilgileri doldurur.
- **Desteklenen Alanlar:**
    - Ad, Soyad
    - Telefon Numarası
    - E-posta Adresi
    - Web Sitesi
    - Sosyal Medya Profilleri (Instagram, LinkedIn, X, GitHub vb.)
- **Format:** Veriler standart `vCard 3.0` formatında paketlenir.

### 🖼 QR Kod Üretimi
- Form doldurulduğu anda veya "Oluştur" butonuna basıldığında dinamik olarak QR kod üretilir.
- QR kod okutulduğunda doğrudan telefonun "Kişi Ekle" ekranı tetiklenir (veya VCF dosyası indirilir).

### ⬇️ İndirme ve Paylaşım
- Kullanıcının kendi cihazına saklaması için bir `.vcf` dosyası indirme butonu.
- QR kodun ekran görüntüsünü alabilme veya paylaşabilme imkanı.

---

## 3. Kullanıcı Akışı (User Journey)

1. **Adım:** Kullanıcı temiz bir form arayüzüyle karşılaşır.
2. **Adım:** Bilgilerini girer (İster sadece telefon, ister 10 farklı sosyal medya linki).
3. **Adım:** "Kartvizitimi Hazırla" butonuna tıklar.
4. **Adım:** Oluşan QR kodu karşısındaki kişiye gösterir veya dosyayı indirir.

---

## 4. Teknik Mimari (Önerilen)

| Katman | Teknoloji Seçimi | Açıklama |
| :--- | :--- | :--- |
| **Frontend** | HTML5, Tailwind CSS, JavaScript | Hızlı ve responsive bir arayüz için. |
| **VCF Library** | `vcard-js` veya Plain JS | Veriyi vCard formatına dizmek için. |
| **QR Library** | `qrcode.js` | JavaScript tarafında QR render etmek için. |
| **Hosting** | Vercel / Netlify | Statik dosyaları ücretsiz host etmek için. |

---

## 5. Tasarım Gereksinimleri
- **Mobil Öncelikli (Mobile-First):** Uygulama en çok telefonlarda kullanılacağı için arayüz dikey ekranlara tam uyumlu olmalıdır.
- **Minimalizm:** Karmaşık menüler yerine doğrudan sonuca odaklanan tek sayfa (Landing Page) yapısı.
- **İkon Desteği:** Sosyal medya alanlarının yanında ilgili uygulamanın logoları yer almalıdır.

---

## 6. Gelecek Planlanan Özellikler (V2)
- [ ] Profil fotoğrafı ekleme desteği.
- [ ] QR kodun rengini ve stilini değiştirme.
- [ ] Şifreli VCF dosyaları.
- [ ] Geçici URL ile bulut üzerinde saklanan dijital kartvizitler.

---

**Hazırlayan:** Senior Full Stack Developer (AI Mentor)  
**Durum:** Taslak / Geliştirmeye Hazır