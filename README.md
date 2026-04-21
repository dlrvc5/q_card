## QuickContact · Dijital Kartvizit (vCard + QR)

QuickContact, fiziksel kartvizit taşıma derdini ortadan kaldırmak için tasarlanmış, tek sayfalık mini bir web uygulamasıdır.  
Kayıt olmadan, yalnızca tarayıcı tarafında çalışarak **vCard (VCF) dosyası** ve **QR kod** üretir.

### Özellikler

- **Esnek veri girişi**: Hiçbir alan zorunlu değildir. İstersen sadece telefon, istersen tüm alanları doldurursun.
- **vCard 3.0 desteği**: Girilen bilgilerden standart `vCard 3.0` formatında VCF içeriği üretilir.
- **QR kod üretimi**: VCF içeriği QR koda gömülür. Telefonla okutulduğunda doğrudan "Kişi Ekle" ekranı açılır (cihaza göre değişebilir).
- **İndirme & paylaşım**:
  - `.vcf` dosyasını cihazına indirebilirsin.
  - QR kod görselini indirip galeri üzerinden paylaşabilirsin.
- **Tamamen istemci taraflı**: Hiçbir veri sunucuya gönderilmez; her şey lokal olarak tarayıcında üretilir.

### Kullanılan Teknolojiler

- **Frontend**: HTML5, Tailwind CSS (CDN), Vanilla JavaScript
- **QR Kütüphanesi**: [`qrcode.js`](https://github.com/davidshimjs/qrcodejs) (CDN üzerinden)
- **vCard Üretimi**: Plain JavaScript ile manuel `vCard 3.0` string oluşturma

### Projeyi Çalıştırma

#### 1. Dosyayı doğrudan açarak (en basit yöntem)

1. Depoyu veya klasörü yerel makinene indir.
2. `index.html` dosyasını çift tıklayarak tarayıcıda aç.

Bu yöntem, hızlı test için idealdir ve ek bağımlılık gerektirmez.

#### 2. Basit bir statik sunucu ile (önerilen)

Node.js yüklü ise, proje kök dizininde:

```bash
npm install -g serve
serve .
```

veya `package.json` içindeki script'i kullanarak:

```bash
npx serve .
```

Ardından tarayıcıda belirtilen adresi (genellikle `http://localhost:3000` veya `http://localhost:5000`) aç.

### Kullanım Akışı

1. Uygulama açıldığında basit bir form görürsün.
2. Ad, Soyad, Telefon, E-posta, Web Sitesi ve sosyal medya alanlarından istediğini doldur:
   - Instagram
   - LinkedIn
   - X (Twitter)
   - GitHub
   - Özel başlık + URL (Behance, Dribbble vb.)
3. **“Kartvizitimi Hazırla”** butonuna tıkla.
4. Sağ tarafta:
   - vCard içeriğinden üretilmiş bir **QR kod** görünür.
   - **“VCF Dosyasını İndir”** butonuyla `.vcf` dosyasını indirebilirsin.
   - **“QR Kodunu İndir”** butonuyla QR görselini `.png` formatında indirebilirsin.

### Güvenlik / Gizlilik

- Tüm vCard üretimi ve QR kod işlemleri **yalnızca tarayıcıda** gerçekleşir.
- Sunucuya hiçbir kişisel veri gönderilmez.
- Sayfayı yenilediğinde tüm bilgiler temizlenir.

### Dağıtım (Vercel / Netlify)

Uygulama saf statik dosyalardan oluştuğu için doğrudan deploy edilebilir:

- **Vercel**:
  - Yeni bir proje oluştur.
  - Root olarak bu klasörü seç.
  - Build komutu ve output klasörü gerekmiyor; sadece `index.html` ve statik dosyalar yeterli.
- **Netlify**:
  - “Deploy site” → “Drag and drop” ile klasörü yükleyebilirsin.
  - Alternatif olarak Git repo bağlayarak otomatik deploy kurabilirsin.

### Gelecek Geliştirmeler (V2 Fikirleri)

- Profil fotoğrafı ekleme
- QR kodun renk ve stilini özelleştirme
- Şifreli VCF dosyaları
- Geçici URL ile bulutta saklanan kartvizitler (link ile paylaşım)

