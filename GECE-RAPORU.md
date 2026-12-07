# RPG Community — Ürün Yükseltme Raporu (`GECE-RAPORU.md`)

**Tarih:** 2026-12-07  
**Proje:** `C:\Users\polat\rpg-community` (Canlı: https://rpgcommunity.live)  
**Mimari:** 6 uzman ajan izole git worktree'lerde fazlı geliştirme + her fazda 0-hata doğrulama + `main` merge/push + canlı Edge CDP QA.

---

## 1. Yenilenen ve Eşleştirilen Açık Lisanslı Görseller (`gorsel` + `mitoloji`)

Toplam **272** benzersiz açık lisanslı görsel eklendi/yenilendi (**213** mevcut sayfa yenileme/eşleştirme + **59** yeni bestiyer varlığı görseli). Sitede **0 DeviantArt**, **0 ArtStation**, **0 NC/ND telifli görsel** ve **0 kırık görsel (`naturalWidth === 0`)** kalmadı.

| Bölüm | İşlem | Adet | Kaynak & Lisans Kapsamı |
|---|---|---:|---|
| Bestiyer (mevcut) | 91 DeviantArt + 1 ArtStation + kopya `vampir.jpg` yenilendi; 4 tekrarlı mitoloji kapağı (`anadolu`, `kenan`, `maya`, `klasik-fantastik`) ayrıştırıldı | 97 | Wikimedia Commons, Met Museum, Louvre, British Museum, Topkapı Sarayı (PD / CC0 / CC BY / CC BY-SA) |
| Bestiyer (yeni varlıklar) | 59 yeni mitoloji varlığı için `img/bestiyer/<slug>.jpg` + `data/pd-atiflar.json` | 59 | Wikimedia Commons & Müze Açık Arşivleri (Public Domain / CC0 / CC BY / CC BY-SA) |
| Anadolu Efsaneleri | 16 eksik yer fotoğrafı + `-k.jpg` (640px) üretildi → **19/19** fotoğraflı | 16 | Wikimedia Commons (CC BY / CC BY-SA / CC0 / PD) |
| RPG Külliyatı | 30 paylaşımlı/jenerik veya BY-NC yapım kapağı `img/kulliyat/<id>.jpg` ile birebir özelleştirildi | 30 | Wikimedia Commons & Müze Arşivleri (PD / CC0 / CC BY / CC BY-SA) |
| Araçlar & Sahneler | 17 görsellik rastgele `SAYFA_DA_HAVUZ` kaldırıldı → 68 araca konusuna özel benzersiz `img/arac/<slug>.jpg` + 2 DeviantArt sahne (`kayip-muhur.jpg`, `fate-galata.jpg`) yenilendi | 70 | Wikimedia Commons & Müze Arşivleri (PD / CC0 / CC BY / CC BY-SA / No restrictions) |
| **TOPLAM** | `data/foto-atiflar.json` (435 kayıt) + `data/pd-atiflar.json` güncel, Türkçe `Sanatçı (Lisans) · Kaynak` künyesi | **272** | **%100 Açık Lisanslı** |

---

## 2. Mitoloji & Bestiyer Ansiklopedisi (`mitoloji`)

Bestiyer **178 → 237 varlığa (+59)**, mitoloji gelenekleri **15 → 17 kategoriye (+2 yeni büyük gelenek: Hint ve Çin ve Doğu Asya)** çıkarıldı. Tüm 17 kategoride en az **10** özgün, kaynakçalı, SRD 5.2 dengeli statblock'lu ve karşılaşma kancalı varlık bulunuyor. `data/arama-indeks.json` (**862 kayıt**) ve `sitemap.xml` (**+61 URL**) yeniden üretildi.

| Kategori (`slug`) | Başlangıç | Eklenen | Final | Eklenen Varlıklar |
|---|---:|---:|---:|---|
| Türk (`turk`) | 50 | 0 | 50 | — |
| Mısır (`misir`) | 32 | 0 | 32 | — |
| Mezopotamya (`mezopotamya`) | 13 | 0 | 13 | — |
| Klasik Fantastik (`klasik-fantastik`) | 12 | 0 | 12 | — |
| Japon / Yokai (`japon-yokai`) | 10 | 0 | 10 | — |
| Afrika (`afrika`) | 10 | 0 | 10 | — |
| Anadolu (`anadolu`) | 8 | +2 | 10 | Şeri ve Hurri, Agdistis |
| Kenan (`kenan`) | 8 | +2 | 10 | Reşef, Kothar-wa-Khasis |
| Yunan (`yunan`) | 5 | +5 | 10 | Kerberos, Pegasos, Harpya, Kiklop, Skylla |
| İskandinav (`iskandinav`) | 5 | +5 | 10 | Fenrir Soylu Ulukurt, Kraken, Níðhögg, Fossegrim, Mara |
| Slav (`slav`) | 5 | +5 | 10 | Koşçey Ölümsüz, Vodyanoy, Kikimora, Liho, Alkonost |
| Kelt (`kelt`) | 5 | +5 | 10 | Nuckelavee, Cù-Sìth, Redcap, Fomorian, Leprikon |
| Pers (`pers`) | 5 | +5 | 10 | Zahhak, Pairika, Karkadann, Ruh Kuşu (Rukh), Şahbaz |
| Maya (`maya`) | 5 | +5 | 10 | Kukulkan, Ah Puch, Chaac, Wayob, Cabracán |
| Aztek (`aztek`) | 5 | +5 | 10 | Xolotl, Nagual, Tlaltecuhtli, Cihuateteo, Xiuhcoatl |
| **Hint (`hint`) — YENİ** | 0 | +10 | 10 | Naga, Rakşasa, Garuda, Yakşa, Asura, Vetala, Makara, Apsara, Pişaça, Airavata |
| **Çin ve Doğu Asya (`cin-ve-dogu-asya`) — YENİ** | 0 | +10 | 10 | Qilin, Jiangshi, Huli Jing, Long (Doğu Ejderhası), Bai Ze, Taotie, Pixiu, Fenghuang, Nian, Dokkaebi |
| **TOPLAM** | **178** | **+59** | **237** | **Tüm 17 kategori ≥ 10 varlık** |

---

## 3. Algoritması Yükseltilen Araçlar (`araclar`) & Kişilik Testi (`kisilik`)

### Yükseltilen 19 Üretici Araç (SVG Diyagram + Kural Motoru + A4 `@media print`)
1. **`karsilasma`**: 5e DMG grup büyüklüğü çarpanı, günlük TP bütçesi %, aksiyon ekonomisi oranı, 6 ortam sinerjisi (+%0..+%30), SVG bütçe/ekonomi grafiği.
2. **`bes-oda`**: 6 tema × 4 düğüm grafı topolojisi (Jaquaysed/Döngülü, Çatallı, Merkezî Avlu, Dikey), BFS doğrulamalı kilit/anahtar döngüsü, dinamik SVG zindan haritası.
3. **`npc`**: Gerçek 5e beceri/zırh/pasif algı/küçük ırk d6 hesabı, rol–yönelim–motivasyon–bağ–kusur–sır–kanca tutarlılık motoru, SVG yetenek profili.
4. **`yolculuk`**: 4 biyom kuralı, mevsim×biyom ağırlıklı hava geçiş zinciri, çok günlük erzak/su/mesafe simülasyonu, SVG günlük çizelge.
5. **`hazine`**: 5e kademe ağırlıklı nadirlik dağılımı, renkli nadirlik rozetleri, sikke ağırlığı (kg), SVG değer dağılımı grafiği (`tools/test-hazine.mjs`).
6. **`karakter`**: 27 puan satın alma hesabı, tam/yarım/antlaşma çok seviyeli büyü yuvası motoru (çoklu sınıf dahil), taşıma kapasitesi, pasifler, SVG yetenek profili.
7. **Kalan 13 üretici**: `tuzak` (DMG hasar/TP + Pasif Algı + SVG tehlike ölçeği), `han` (bölge×kalite doluluk/söylenti güvenilirlik + SVG), `kasaba` (ölçek-tutarlı nüfus/muhafız + SVG Refah/Güvenlik/Ticaret), `dukkan` (arz/kıtlık/abluka çarpanı + stok + pazarlık), `gizem` (3 bağımsız ipucu + mazeret çelişkisi + SVG ipucu ağı), `kanca` (tona duyarlı sinerji + 180 dk SVG tempo), `kriz` (4 eksenli devlet baskı rozetleri), `kritik` (ağırlıklı şiddet tablosu), `yaratik-yap` (5e DMG Savunma/Saldırı ZD otomatik tahmin + SVG), `kamp` (bölge tehlike havuzu + 8 saatlik SVG vardiya şeridi), `tasvir` (5 duyu kırılımı + ışık/mekanik etiket), `pano` (ortama filtreli ilan + GM gerçek notu), `paket` (birleşik oturum özet rozetleri).

### D&D Kişilik Testi — Psikometrik Motor & 10.000 Monte Carlo Dağılımı
- 10 sorudan **18 sıfır-slop masaüstü ikilemine** çıkarıldı (`assets/tools/kisilik-testi.js`, `tools/sayfa/kisilik-testi.*`).
- 6 davranış ekseni (`Cephe`, `Analiz`, `Sızma`, `Söz`, `Koruma`, `Sezgi`) üzerinde merkezlenmiş 6D kosinüs benzerliği (%48) + sınıf ağırlığı (%42) + 5 parti rolü (%10) + güven yüzdesi (%45–98), 6 eksenli SVG radar, 2D Yönelim Haritası, 3 metrikli arkadaş uyumu ve A4 print eklendi.
- **`tools/monte-carlo-kisilik.mjs` + `tools/test-kisilik-testi.mjs` (10.000 rastgele + tüm arketipler):**
  - **12 Sınıf (12/12 arketip OK, aralık %6.83–%10.78):** Barbar `%10.78`, Büyücü `%9.91`, Sihirbaz `%8.92`, Rahip `%8.64`, Büyübağlı `%8.63`, Savaşçı `%8.22`, Paladin `%8.13`, Düzenbaz `%7.74`, Druid `%7.61`, Ozan `%7.53`, Keşiş `%7.06`, Korucu `%6.83`.
  - **9 Yönelim (9/9 arketip OK, aralık %9.34–%12.24):** `lg` `%12.24`, `ln` `%12.11`, `ce` `%12.02`, `ne` `%11.44`, `cn` `%11.34`, `tn` `%10.87`, `le` `%10.58`, `ng` `%10.06`, `cg` `%9.34`.
  - **Alt Sınıf Dengesi:** `%56.4 / %43.6`.

---

## 4. İnteraktif Senaryolar & Açık Lisanslı Oynanabilir Maceralar (`senaryo`)

- **Durum Makinesi Motoru (`assets/tools/senaryo-motoru.js`)**: Gerçek başarı/başarısızlık/kritik/felaket dallanması, CP/SAN/Stres kaynakları ve yenilgi sahnesi, envanter (`sifa`, `bonus`, `anahtar`), koşullu kilitli seçenekler, itibar, geri alma (`geriAl`), `localStorage` otomatik kayıt/devam ve statik graf doğrulayıcı (`grafDogrula`).
- **`araclar/ilk-oyun/`**: Mevcut **8 senaryonun tamamı** (`kis-hani`, `kayip-muhur`, `kizkalesi`, `bozkir`, `pf2e-kopru`, `fate-galata`, `cthulhu-fener`, `vampire-beyoglu`) darboğazsız, çok kollu yapıya yeniden yazıldı: her senaryoda **7 oynanabilir sahne (2 ayrı final yüzleşme hattı)**, **6 farklı son** (toplam 56 sahne, 48 son), her sahnede **≥ 3 seçenek** + rol/eşya/bayrak/itibar kilitli 4. özel seçenekler, **11–13 zar-sonucu dallanması**, `sonrakiKritik`/`sonrakiFelaket` yolları ve **%100 sıfır AI-slop** Türkçe.
- **`araclar/solo/`**: Ironsworn (CC BY 4.0) Can/Ruh/Erzak/İvme takipçisi, 1d6+yetenek vs 2d10 Hareket Zarı + Çift Zar, Yemin Sınama, Evet/Hayır Kâhini, 24×24 Eylem/Tema çekici, `.md` dışa aktarım ve oynanabilir solo macera **Demir Kıyı'da Yemin** (4 son).
- **`araclar/senaryolar/`**: Mevcut 4 Cairn GM kitapçığı (`CAS1–CAS4`) korunarak tarayıcıda doğrudan oynanabilen **4 yeni dallanan macera** eklendi:
  1. **Kızıl Ölümün Maskesi** (`d100`) — Edgar Allan Poe (1842, Public Domain / Uyarlama: CC BY 4.0)
  2. **Tepegöz'ün Mağarası** (`5e`) — Kitâb-ı Dedem Korkud (Anonim, Public Domain / Uyarlama: CC BY 4.0)
  3. **Suların Altından Yükselen Ada** (`d100`) — H. P. Lovecraft, *Dagon* (1917, Public Domain / Uyarlama: CC BY 4.0)
  4. **Tuz Kuyusunun Bekçisi** (`5e`) — RPG Community Özgün Senaryo (CC BY 4.0)

---

## 5. Animasyon, UI Cilası, SEO & Tam-Site QA (`ui-qa` + Koordinatör)

- **SEO Kök Neden Düzeltmesi**: `tools/build-seo.mjs` içindeki kopya `canonical`/`og:url`/`araclar/npc/` sızıntısı ve CRLF boş satır birikimi düzeltildi, `--check` ve `--only` modları ile `tools/test-seo.mjs` (6/6) eklendi; 446 sayfanın tamamı yeniden üretildi.
- **60fps GPU Animasyon Dili (`assets/motion/`, `assets/system.js`, `page.css`)**: Yalnızca `transform`/`opacity` kullanan kart giriş koreografisi (34ms stagger), zar kritik/felaket mikro-animasyonları, 3D kart çevirme (`.m-flip`), `<details>` açılma (`mUnfurl`), pürüzsüz tab/filtre geçişleri, hover derinliği ve tam `prefers-reduced-motion` + `html.az-hareket` uyumu.
- **UI Cilası & Service Worker**: Açık/koyu tema yüksek kontrast düzeltmeleri (`profil`, ana sayfa slider, bülten 375px taşma koruması), temiz `@media print` kuralları ve `sw.js` cache sürümü `rpg-community-20261207-1`.
- **Son Tam-Site Doğrulaması (`main`)**:
  - `node tools/test-terimler.mjs`: **17/17 geçti**
  - `node tools/denetle.mjs`: **443 sayfa, 0 hata**
  - `node tools/denetle-guvenlik.mjs`: **1284 dosya, 650 HTML, 219 JS, 0 sorun**
  - `node tools/baglanti-kontrol.mjs`: **433 sayfa, 22.963 bağlantı, 0 kırık**
  - `node tools/denetle-a11y.mjs`: **442 sayfa, 0 sorun**
  - Tüm `tools/test-*.mjs` paketi: **61/61 geçti, 0 hata**
  - Canlı Edge CDP QA (`main` üzerinde 15 kilit sayfa × 1440px koyu + 375px açık = **30 görünüm**): **0 kırık görsel, 0 yatay taşma, 0 sayfa hatası**.

### Bu Çalışmadaki Commit Listesi (`main`)
- `ab62b0b0` fix(seo): build-seo CRLF/idempotency + --check/--only + profil canonical/JSON-LD + test-seo
- `f62cdc55` feat(ui-qa): 60fps GPU motion language, micro-animations, dark/light contrast, print polish & sw cache bump
- `c0dac38f` Faz 2: Bestiyer (93 varlık + 4 mitoloji kapağı) ve Efsaneler (16 yer fotoğrafı) açık lisanslı görsellerle yenilendi (`5a874cdf` merge)
- `420eb8b9` Faz 1: karsilasma, bes-oda ve npc motor & gorsel yukseltmesi (`73de3d76` merge)
- `1dffcc47` Bestiyer Faz 2: 24 yeni mitoloji varlığı (Yunan, İskandinav, Slav, Kelt, Anadolu, Kenan) + açık lisanslı görseller (`3c04a3c4` merge)
- `ebf3b266` Faz 3: Kulliyat (30 kapak), Araclar (68 banner) ve 2 sahne gorseli acik lisansli benzersiz gorsellerle yenilendi (`65e11c14` merge)
- `050172a6` kisilik-testi: 18 soruluk cok eksenli motor, 10k Monte Carlo dengeleme, SVG radar & 2D yonelim haritasi (`91f4e1f8` merge)
- `1465f29d` Faz 2: yolculuk, hazine ve karakter motor & gorsel yukseltmesi (`82f33083` merge)
- `63e2bf4a` Bestiyer Faz 3: Pers/Maya/Aztek +15, yeni Hint (+10) ve Çin ve Doğu Asya (+10) kategorileri, arama indeksi ve sitemap (`fb38f9d6` merge)
- `690fcdf4` feat(senaryo): dallanan durum makinesi, ilk-oyun/solo yukseltme ve acik lisansli oynanabilir maceralar (`75f51331` merge)
- `903d0bc8` Faz 3: 13 uretici arac kural/sinerji/agirlikli tablo ve print yukseltmesi (`68dd3c1a` merge)
