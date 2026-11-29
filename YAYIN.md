# RPG Community — Yayın ve Bakım Rehberi

Bu site tamamen statik HTML/CSS/JS dosyalarından oluşur; sunucu veya veritabanı gerekmez. Aşağıdaki adımlar siteyi yayına almaya karar verdiğinde 5 dakikada yayınlamanı sağlar.

## 1. Yayın Öncesi Son Kontrol Listesi

1. **Alan adı güncellemesi:** `tools/site-config.mjs` içindeki `SITE_URL` değerini gerçek alan adınla değiştir (ör. `https://rpgcommunity.org`).
2. **Kulüp başvuru e-postası:** `build-kulupler.mjs` satır 6'daki `EPOSTA` yer tutucusunu gerçek başvuru e-postasıyla değiştir.
3. **Derleme ve tam kalite kapısı:**
   ```bash
   node tools/hepsi.mjs
   ```
   Tüm testlerin (25+ birim testi), kırık bağlantı kontrolünün, HTML/SRD denetiminin, A11y denetiminin ve boyut bütçesinin 0 hatayla geçtiğini doğrula.
4. **KVKK ve gizlilik notu:** `gizlilik/index.html` metnini son kez gözden geçir (site çerez veya sunucu kaydı tutmaz; tüm araç verileri kullanıcının kendi tarayıcısındaki `localStorage` içindedir).

## 2. Cloudflare Pages ile 5 Dakikada Yayın (Önerilen)

1. Depoyu GitHub'a gönder.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Depoyu seç, **Build command** alanına `node tools/hepsi.mjs`, **Build output directory** alanına `.` yaz (veya önceden derlenmiş dosyaları doğrudan yayınla).
4. **Custom domains** sekmesinden alan adını bağla (HTTPS otomatik açılır).

## 3. GitHub Pages Alternatifi

1. Depo ayarlarında **Settings → Pages → Source: Deploy from a branch (`main` / root)**.
2. Kök dizine alan adın için `CNAME` dosyası ekle.
3. `.github/workflows/denetle.yml` her PR ve push'ta kalite kapısını otomatik çalıştırır.

## 4. Yayın Sonrası SEO ve Doğrulama

1. **Google Search Console:** Alan adını doğrula ve `/sitemap.xml` adresini gönder.
2. **Rich Results Test:** `kulupler/`, `araclar/frp-nedir/` ve örnek bir bestiyer sayfasında `Organization`, `HowTo`, `FAQPage`, `ItemList` ve `Article` JSON-LD şemalarını kontrol et.
3. **PWA & Çevrimdışı:** HTTPS altında `manifest.webmanifest` ve `sw.js` servis çalışanının kayıt olduğunu doğrula.
