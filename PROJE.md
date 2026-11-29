# RPG Community sitesi: proje devir notu

Bu dosya, projeye başka bir yapay zekâ asistanı ya da geliştirici girdiğinde **önce okunacak** dosyadır. Her şey Türkçe, kod yorumları dahil.

## 1. Proje ne?

**RPG Community**: Türkçe FRP ve RPG topluluğu, 2.400 üyeli bir Discord sunucusu (davet: `https://discord.gg/W9HGQgy`). Sitenin amacı **FRP'nin Türkiye'de yaygınlaşması ve oyuncuların/kulüplerin örgütlenmesi**:

1. **Kulüp haritası:** Türkiye haritasında il il FRP kulüpleri, il sayfaları, kulüp başvuru/düzeltme formu.
2. **Kulüpler için araçlar:** etkinlik duyurusu ve afiş üretici, etkinlik defteri ve faaliyet raporu taslağı (SKS, dernek işlerini kolaylaştırmak için).
3. **D&D araçları:** NPC, hazine, harita üretici (Türkçe, SRD içerikli).
4. **Türk mitolojisi bestiyeri:** 21 varlık, hikâye, macera kancası, D&D 5e istatistiği.

Kullanıcı Polat; ortak geliştirici Tuna (ayrı bir sanal masa projesi var, bkz. 6). Kullanıcı ADHD'li: kısa, net, numaralı adımlarla yaz; en başa yapılacak şeyi koy.

## 2. Teknik özet

- **Tamamen statik site**: HTML/CSS/JS, sunucu ve veritabanı **yok**. Üreticiler ve defter tarayıcıda çalışır, veri `localStorage`'da kalır.
- **Derleme betikleri** Node.js ile (en az v22.13 beklenir, geliştirmede v26 kullanıldı). Paket yöneticisi/`package.json` yok, bağımlılık yok.
- **Tasarım kiti** `assets/` klasöründe (başka bir projeden, Sever Ticaret sitesinden kopyalandı): `system.css`, `system.js`, `motion/`, `layout/`, `ui/` vb. **Kit dosyalarını düzenleme.** Projeye özel CSS `page.css` dosyasında, projeye özel JS `assets/tools/` altında.
- Tema: koyu (`#101010` zemin, `#e4002b` vurgu), yazı tipi Archivo + Martian Mono (Google Fonts). Mor/lavanta kullanma.

## 3. Klasör yapısı

```
index.html                 Ana sayfa (elle yazıldı; kendi menüsü ve alt bilgisi var)
page.css                   Projeye özel stiller (kitten sonra yüklenir)
serve.mjs                  Yerel sunucu: node serve.mjs → http://localhost:8080
build-bestiyer.mjs         data/varliklar.json → bestiyer/** (21 sayfa + dizin)
build-araclar.mjs          araclar/** (dizin, hazine, harita, duyuru, defter) üretir
build-kulupler.mjs         data/kulupler.json → kulupler/index.html + il sayfaları
build-tools.mjs            tools/src/*.ts → assets/tools/*.js (türleri siler)
data/
  varliklar.json           Bestiyer içeriği (hikâye, kanca, istatistik, kaynak)
  kulupler.json            Haritadaki kulüpler (yalnızca DOĞRULANMIŞ kayıtlar)
  turkiye-iller.json       81 il SVG yolu (tools/harita-uret.mjs üretir)
assets/tools/              Projeye özel tarayıcı modülleri
  npc.js loot.js map.js    Üreticiler (tools/src/*.ts'den derlenir, ELLE DÜZENLEME)
  terimler.js              İngilizce→Türkçe kural sözlüğü (elle yazıldı)
  duyuru.js defter.js      Afiş/metin/takvim ve defter/rapor mantığı (elle yazıldı)
tools/
  src/*.ts                 Üretici kaynakları (düzenlenecek yer burası)
  sayfa/duyuru.* defter.*  İki aracın sayfa gövdesi (HTML) ve betiği (JS)
  harita-uret.mjs          Natural Earth GeoJSON → turkiye-iller.json
  test-*.mjs               Testler; baglanti-kontrol.mjs bağlantı denetçisi
araclar/ bestiyer/ kulupler/   ÜRETİLEN sayfalar: elle düzenleme, betikleri düzenle
img/ logo/ share.jpg       Görseller; logo/ ham dosyalar, shots/ test ekran görüntüleri
.claude/ .taste-skill/     Claude Code'a özel (aşağıya bak), yok say
```

## 4. Derleme ve çalıştırma

```bash
node serve.mjs                      # siteyi aç (file:// ile ÇALIŞMAZ: sayfalar <script type="module"> kullanır)
node tools/hepsi.mjs                # tüm derlemeler + tüm testler + bağlantı denetçisi (tek komut)
node build-tools.mjs                # tools/src/*.ts değişince
node build-bestiyer.mjs             # data/varliklar.json ya da bestiyer şablonu değişince
node build-araclar.mjs              # araç sayfaları, tools/sayfa/*, dizin değişince
node build-kulupler.mjs             # data/kulupler.json değişince
```

**Dikkat, sık yapılan hata:** `araclar/npc/index.html` hem bir sayfa **hem de** `build-araclar.mjs` ile `build-kulupler.mjs`'in okuduğu **kabuk şablonudur** (head, menü, alt bilgi oradan alınır). Menüye ya da alt bilgiye bir şey ekleyeceksen: bu dosyayı düzenle, sonra `build-araclar.mjs` ve `build-kulupler.mjs` çalıştır. Bestiyer sayfalarının kabuğu `build-bestiyer.mjs` içindeki `sayfa()` fonksiyonunda, ana sayfanınki `index.html`'in kendisinde. Üç yerde menü ve alt bilgi var, birini değiştirince diğerlerini de değiştir.

Discord davet bağlantısı birçok dosyada **düz metin** olarak geçiyor; değişirse bütün projede ara-değiştir.

## 5. Kurallar ve kararlar (bunlara uy)

**İçerik ve hukuk**
- **Oyun oynatma (sanal masa) siteye girmeyecek**: Roll20 ile yarışılmaz, altyapı kaldırmaz.
- **Herkese açık içerik yalnızca SRD (CC-BY) olmalı.** Tasha, Xanathar gibi SRD dışı kaynaklardan içerik alma. `tools/src/npc.ts` bu yüzden temizlendi (Artificer rolü, TCoE özellikleri çıkarıldı).
- **Başkasının emeğini kopyalama, bağlantı ver.** (5eTürkçe: Kanguen; Fate Türkçesi: Can Sungur.) Sormak istemiyorsa kullanıcı "şimdi sormayalım" dedi, izin gerektirenleri sonraya bırak.
- **Uydurma bilgi yok.** Kulüp, rakam, kaynak, yorum uydurma. `data/kulupler.json` içine yalnızca resmî sayfa ya da kulübün kendi hesabıyla doğrulanmış kayıt gir; her kayıtta `kaynak` ya da `iletisim` bağlantısı olsun. Doğrulanamayanı ekleme.
- **Kişisel veri toplama.** Üye adı yok, sadece katılımcı sayısı. Kulüp bilgisi herkese açık olduğu için ev adresi yazdırma, il ve ilçe yeter.
- Hesap/giriş sistemi ileride gelebilir (Discord girişi birincil, Türkiye'de VPN yaygın; Google sonra). Gelirse **KVKK aydınlatma metni**, silme hakkı ve **5651 yer sağlayıcı** konumu için avukat görüşü şart. Şimdilik hesap yok.

**Metin ve tasarım**
- Türkçe, cümle başı büyük harf, "Learn more" tarzı boş butonlar yok; buton "fiil + nesne" ("Discord'a katıl", "Harita üret").
- Resim altyazısı yok. Her bölümde bir görsel ya da örnek çıktı olsun. Sahte yorum, rakam, müşteri yok.
- Sayfa elemanlarında emoji yok (duyuru aracının ürettiği sosyal medya metni hariç, orada seçmeli).
- Kullanıcıya girdi alan her alanın görünür `<label>`'ı olsun, hata mesajı alanın altında. Kullanıcı metni HTML'e **kaçışlanarak** yazılır (`esc()`), bağlantılar yalnızca `http/https`.
- `form` sınıfı kitin form betiğini tetikler; özel formlarda gönderim işleyicisinde `e.stopImmediatePropagation()` kullan (bkz. araç sayfaları).

## 6. Köken ve izinler

- Üreticiler (`npc`, `loot`, `map`) **Tuna ve arkadaşının sanal masa projesinden** (`DND-Projem.rar`, yalnızca kullanıcının Downloads klasöründe, repoda yok) alındı: yalnızca bağımsız çalışan üç dosya. **Sahiplerinden açık izin ve ad hakkı henüz alınmadı: yayından önce şart.** O projede ayrıca bir güvenlik açığı görülmüştü (giriş yapmadan oda oluşturma/silme); o kod siteye alınmadı.
- **RP Masası (Yazılı / Text RP aracı):** Abdullah Zubeyr Akyüz (Tullag) tarafından geliştirildi; açık izniyle `araclar/rp-masasi/` altına eklendi (`tools/sayfa/rp-masasi-uygulama.html` üzerinden güvenli hesaplayıcıyla derlenir).
- İl haritası Natural Earth (kamu malı) verisinden üretildi.
- Mitoloji metinleri **özgündür** (kaynaklardan öğrenilen bilgiyle yazıldı, kopya değil); istatistikler SRD uyumlu, oyun testinden geçmemiş **"homebrew, dengelenmedi"**. Bay Terek bir uyarlamadır (sayfasında yazıyor).

## 7. Durum

**Tamamlanan:** ana sayfa (güncel 4 istatistik ve vitrin kapıları); bestiyer (100 varlık: 50 Türk ve Anadolu + 50 Dünya Mitolojisi; 11 mitoloji kategorisi ve 11 özel `bestiyer/mitoloji/<slug>/` kategori sayfası + mitolojiye göre gruplu dizin + arama/mitoloji/çevre/zorluk filtresi + A4 baskı, Obsidian `.md` ve PNG kart indir + oturuma aktarım + karşılaşma kısayolu); **RPG Külliyatı (`kulliyat/`)** (4 dalda 60 kült masaüstü FRP, CRPG/ARPG/JRPG, yazılı RP ve solo/LARP yapımı + 4 özel dal alt sayfası + 4 soruluk "Bana RPG Öner" seçicisi + 2 RPG yan yana kıyaslama tablosu + "CRPG'den masaüstüne geçiş" rehberi + araçlara çapraz köprüler); 50 araç/rehber (rol bazlı 4 başlangıç rotası + anlık araç süzgeci + son kullanılanlar şeridi; Masa Hazırlığı [NPC, hazine, harita (`?tema=`), karşılaşma + rastgele önerici + URL-hash paylaşım, oturum hazırlık kâğıdı + `.md` + aktarım, tek oturumluk macera iskeleti, 5 odalı zindan tasarımcısı, özel homebrew statblock oluşturucu, han ilan panosu & söylenti, kampanya SVG tehdit saatleri, dükkân/han/tüccar, kasaba/yerleşim, Anadolu/bozkır yolculuk olayları, SRD 120 büyü (0–9. sv), 50 ekipman, 36 büyülü eşya, 14 durum + 6 yorgunluk, 3 panelli yatay A4 GM ekranı, tek tıkla 4 sayfalık A4 İlk Oyun GM Çantası, İlk Kez GM Rehberi, isim/han/mekân], Oyuncu & Açık Sistemler [FRP nedir & SSS, başlangıç kiti + 5 one-shot (Sv 1–4), SRD 12 sınıf, SRD seviye atlama & çoklu sınıf rehberi, karakter geçmişi 10 soruluk röportaj, oyuncu notu & ganimet bölüştürücü, oyuncu rol yapma ipuçları, 120 terimli çoklu-sistem/yazılı-RP sözlüğü, açık sistemler, PF2e rehber + 30 terim, Fate Condensed, Cairn, Solo FRP & Ironsworn yemin defteri, site geneli 592 kayıtlı arama + masaüstü/mobil `Ctrl+K` hızlı arama + büyük yazı okuma modu], Yazılı RP [RP Masası 8 dönem paketi + 3 senaryo + tarihli JSON yedek, 5 şablonlu biçimlendirici, evren/kural kitapçığı, bölge defteri, ilişki matrisi + dinamik SVG/PNG diyagramı, ülke RP kriz üretici, 3 kuşaklık hanedan soy ağacı SVG/PNG, kurgusal takvim/kronoloji, Discord FRP/Yazılı RP sunucu şablonu], Kulüp Yönetimi & Yedekleme [duyuru/afiş, etkinlik defteri, masa dağılım planlayıcı, A4 masa materyalleri, üniversite standı broşür, merkezi JSON yedekleme]); kulüp haritası (13 doğrulanmış kulüp + komşu/en yakın il önerisi + panoya başvuru kopyalama + iller arası bağlantılar); gizlilik/lisans (tüm SRD/ORC/CC atıfları), 404, otomatik sürümlü PWA (`manifest.webmanifest` + `sw.js`), 5 özel `img/og/*.svg` paylaşım kartı, `robots.txt`, tarihli `<lastmod>` `sitemap.xml`, `canonical` + JSON-LD SEO, `.github/workflows/denetle.yml` CI, `tools/dis-baglanti-kontrol.mjs`, `KATKI.md` ve `YAYIN.md`.

**Doğrulama:** 40 birim testi, bağlantı denetçisi (0 kırık), kalite/SEO/çapa denetçisi (`tools/denetle.mjs`), erişilebilirlik denetçisi (`tools/denetle-a11y.mjs`) ve dosya boyut bütçesi denetçisi (`tools/boyut-kontrol.mjs`) `node tools/hepsi.mjs` ile tek komutta geçiyor. Tüm sayfalar 390×844 mobil ve 1440×900 masaüstü görünümünde doğrulandı (0 konsol hatası, 0 yatay taşma, dokunma hedefleri ≥ 44px). Araç ve içerik sayfaları kitin pazarlama sayfası kurallarına (ilk ekranı dolduran hero, tam ekran bölümler) uymuyor, bilinçli.

**Açık işler (öncelik sırasıyla):**
1. `build-kulupler.mjs` içindeki **başvuru e-postası yer tutucu** (`kulupler@rpgcommunity.example`). Gerçek adres ya da başka bir alım yolu lazım; form şu an `mailto:` ile çalışıyor.
2. **Kulüplere haber ver** (haritadalar, düzeltme isteyebilirler, itiraz ederlerse sil). Daha fazla şehir için Discord topluluğundan kulüp topla; doğrulama kuralına uy.
3. **Gerçek kulüp yöneticilerine** duyuru ve defter araçlarını göster, kendi SKS formlarını iste (üniversiteden üniversiteye değişiyor, taslak "resmî form" değildir).
4. **Yayın**: statik barındırma yeter (Cloudflare Pages ya da GitHub Pages). Alan adı, canonical, sitemap, gizlilik/KVKK sayfası, Tuna'nın izni, hukuk görüşü. Daha yayında değil.
5. Telefon görünümü ve erişilebilirlik taraması, Word/yazdırma çıktısının gerçek denemesi.
6. İsteğe bağlı: ilk oyun başlangıç kiti (SRD'li one-shot, hazır karakterler, güvenlik araçları Türkçe), Discord duyurularının siteye akması (ileride sunucu gerektirir).
7. Mitoloji metinlerini Türk kültürünü bilen birine okut.

## 8. Claude Code'a özel kalıntılar (yok say ya da sil)

- `.claude/launch.json` önizleme ayarı, `.taste-skill/` Claude'un "taste-skill" tasarım denetçisinin durum dosyaları. `gate.mjs` gibi araçlar **Claude'un becerisidir**, bu repoda yok ve gerekli değil. Gemini ya da başkası kullanıyorsa bunları dikkate alma.
- `shots/` ve `logo/` klasörleri çalışma artıklarıdır; yayına girmemeli.

## 9. Yeni içerik eklerken

- **Yeni mitoloji varlığı:** `data/varliklar.json`'a aynı alanlarla kayıt ekle (alanlar için mevcut kayıtlara bak: `slug, ad, ozet, hikaye[], kancalar[], kaynak, kaynakUrl, istatistik{...}`), `node build-bestiyer.mjs`; ana sayfadaki liste ve sayaç (21) elle güncellenir.
- **Yeni kulüp:** `data/kulupler.json`'a ekle (`id, ad, il (plaka), ilce, tur, iletisim, kaynak, aciklama, oyunlar[], bulusma, yeniOyuncu`), `node build-kulupler.mjs`. Betik geçersiz kaydı hata vererek reddeder.
- **Yeni araç:** mantığı `assets/tools/<ad>.js`'e, gövdeyi `tools/sayfa/<ad>.html` ve `.js`'ye koy, `build-araclar.mjs`'e `duyuru`/`defter` örneğindeki gibi blok ekle, Araçlar dizinine bağla; mantık için `tools/test-<ad>.mjs` yaz.
