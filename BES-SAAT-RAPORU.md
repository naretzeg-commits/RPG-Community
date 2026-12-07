# 5 Saatlik Derin Ürün Yükseltmesi Raporu — RPG Community

**Tarih:** 2026-12-07  
**Canlı:** https://rpgcommunity.live  
**Mod:** Tek ajan, 6 sıralı faz, doğrudan `main` üzerinde tam doğrulamalı teslimat.

---

## 1. Yenilenen Görseller (Faz 1 — Gözle Onaylı)
Tüm `img/arac/` (70), `img/kulliyat/` (62), `img/bestiyer/` (59), `img/varlik/` (178) ve `img/foto/mit-*.jpg` (26) görselleri Python/Pillow kontakt-sheet'leriyle tek tek gözle incelendi; konuyla alakasız, modern fotoğraf, teknik çizim, beyaz belge veya kırpma bozukluğu olan **53 görsel** yüksek kaliteli açık lisanslı (Public Domain / CC0 / CC BY / CC BY-SA) müze eserleri ve klasik ustaların (Friedrich, Bruegel, Piranesi, Doré, Leighton, Waterhouse, Kittelsen, Vermeer, Rembrandt, Cole, Rackham, Uccello, Goya, Holbein) eserleriyle yenilendi ve ikinci kontakt-sheet turunda gözle onaylandı:

- **Araçlar (`img/arac/`, 25 görsel — 800×420):** `ambiyans`, `ara`, `cairn`, `canta`, `defter`, `duyuru`, `ekipman`, `esyalar`, `gm-cantasi`, `hosgeldin`, `iliski`, `isim`, `kampanya`, `kasaba`, `kriz`, `masa-gunlugu`, `oturum`, `oyuncu-notu`, `paket`, `pano`, `pf2e`, `soyagaci`, `sunucu-rp`, `tuzak`, `yazdir`.
- **Külliyat (`img/kulliyat/`, 9 görsel — 800×420):** `forum-rp`, `ironsworn`, `nordic-larp`, `salon-larp`, `sunucu-rp` yenilendi; `edebi-rp`, `tyov`, `pbp-discord`, `ulke-rp` bulanık koyu zemin üzerinde kesilmeden 800×420 formatlandı.
- **Bestiyer & Varlıklar (17 görsel):** `bestiyer/` (`vetala`, `long`, `redcap`, `cabracan`, `dokkaebi`), `varlik/` (`balam`, `banshee`, `bay-terek`, `cipactli`, `iskelet`, `karakurt`, `kayisbacak`, `kongur`, `kuyu-iyesi`, `ork`, `sureli`, `yutpa`).
- **Mitoloji Kapakları (2 kapak / 3 dosya):** `mit-klasik-fantastik.jpg`, `mit-kelt.jpg`, `mit-kelt-k.jpg`.
- **Atıflar:** `data/foto-atiflar.json` 49 kayıtla güncellendi (`kaynak` alanı doğrulandı).

---

## 2. Bestiyer 237 Varlık Derinleştirmesi (Faz 2)
- **Anti-Slop & İngilizce Temizliği:** 77 varlıktaki 123 AI-slop geçişi (`kadim`, `fısıltı/fısıldıyor`, `yankılanıyor`, kopyala-yapıştır `"Bölge dilleri ve kadim fısıltılar"`) ve 2 İngilizce terim (`truesight` -> `gerçek görüş`, `blindsight` -> `kör görüş`) sıfırlandı.
- **Yönelim Standardizasyonu:** 141 varlıkta `yasal`/`tarafsız` -> `kuralcı`/`nötr`/`tam nötr` standardına çekildi.
- **Statblock Matematiği:** 237/237 varlıkta SRD 5.2 CR/TP ve CP zar ortalaması 0 hata ile doğrulandı.
- **İçerik Genişletme:** 18 kısa hikâyeli varlığa folklorik kaynaklara dayalı ek paragraf, 35 iki-kancalı varlığa 3. oynanabilir masaüstü kancası eklendi.
- **Yeniden Üretim:** `build-bestiyer.mjs` (237 sayfa + 17 mitoloji), `tools/build-arama.mjs` (862 kayıt), `tools/build-seo.mjs --only=bestiyer/`.

---

## 3. Senaryolar, 4 Cairn Çevirisi, Solo & Kişilik Testi (Faz 3)
- **Cairn 1–4 (`senaryo-cas1..4.js`) & `kisilik-testi.js`:** Yapay çeviri ve AI-slop ifadeleri (`Kadim Eşya` -> `Yadigâr`, `fısıldaşıyor`, `yankılanan` vb.) Yochai Gal mekanikleri bozulmadan temizlendi.
- **Solo (`assets/tools/solo.js` — *Demir Kıyı'da Yemin*):** 2 ayrı final hattı (`magara` + `kacakci_iskelesi`), 6 farklı son, her karar sahnesinde 3 seçenek, kritik/felaket/başarı dallanmaları ve sıfır AI-slop ile yükseltildi.
- **4 Oynanabilir İnteraktif Macera (`assets/tools/senaryolar-interaktif.js`):** *Kızıl Ölümün Maskesi*, *Tepegöz'ün Mağarası*, *Kara Batığın Kıyısında* ve *Tuz Kuyusunun Bekçisi* tamamı 2 final hattı, 6 farklı son, her sahnede 3 seçenek, kritik/felaket dallanmaları, sıfır AI-slop ve PD kapaklarla yeniden yazıldı.
- **Regresyon Testleri:** `tools/test-senaryolar.mjs` ve `tools/test-solo.mjs` içine sıkı graf/son/seçenek/slop doğrulamaları işlendi.

---

## 4. Külliyat (61 Yapım) & Kulüpler Ürün Yükseltmesi (Faz 4)
- **`data/kulliyat.json`:** 61 yapımın tamamına özel, sıfır-slop `kimlerIcin`, `ilkOturum` ve `ucretsizBaslangic` rehber alanları eklendi (`Symbaroum` içindeki `Kadim` temizlendi).
- **Bana RPG Öner & Kıyaslama (`assets/tools/kulliyat.js`, `build-kulliyat.mjs`):** Ağırlıklı 100 puanlık skorlama, yüzde uyum ve gerekçe rozeti (`_uyum`, `_gerekce`) eklendi; kıyaslama tablosu 375px mobilde taşmayacak biçimde kaydırılabilir sarıldı.
- **Kulüpler (`build-kulupler.mjs`):** Harita kutusu 375px mobilde `position: static` yapılarak filtrelerin ezilmesi giderildi; il/ilçe/kulüp/sistem için anlık `#harita-ara` arama kutusu eklendi.

---

## 5. Tüm Araçların Anti-Slop, Temizlik & Print Cilası (Faz 5)
- **210 Araç Dosyası Tarandı:** 24 araç/kaynak dosyasında (`baslangic`, `bes-oda`, `bulut-hesap`, `cairn`, `han`, `hizli-zar`, `isim`, `kasaba`, `kritik`, `loot`, `map`, `npc`, `pano`, `siniflar`, `sozluk`, `tasvir`, `tuzak`, `yolculuk`, `ilk-oyun`, `rp-masasi-uygulama`, `tools/src/*.ts`) tüm AI-slop kalıntıları temizlendi.
- **Kalan Yusuf Açar Kalıntıları:** `bulut-hesap.js`, `ilk-oyun.js`, `kisilik-testi.js`, `sistem-motoru.js`, `tools/sayfa/ilk-oyun.js`, `tools/sayfa/senaryolar.js` ve `build-araclar.mjs` içindeki son görsel/atıf referansları tamamen PD/müze arşivlerine taşındı.
- **A4 `@media print`:** `assets/system.css` sonuna tüm araçlar, statblock'lar, tablolar ve senaryo kitapçıkları için yüksek kontrastlı A4 baskı kuralları eklendi.

---

## 6. Site Geneli SEO, Cache & Tam QA Sonuçları (Faz 6)
- **`tools/build-seo.mjs --check`:** `kulupler/` il sayfalarındaki kasıtlı `ItemList` JSON-LD blokları tanınacak biçimde güncellendi -> **446/446 sayfa, 0 hata**.
- **`sw.js`:** Önbellek sürümü `rpg-community-20261207-2` olarak artırıldı.
- **Tam-Site QA Sonuçları:**
  - `tools/test-*.mjs`: **61/61 geçti (0 hata)**
  - `tools/test-terimler.mjs`: **17/17 geçti**
  - `tools/denetle.mjs`: **443 sayfa, 0 hata**
  - `tools/denetle-guvenlik.mjs`: **1.285 dosya, 0 sorun**
  - `tools/baglanti-kontrol.mjs`: **433 sayfa, 22.885 bağlantı, 0 kırık**
  - `tools/denetle-a11y.mjs`: **442 sayfa, 0 sorun**
  - **Canlı Edge CDP (12 ana şablon × 1440px koyu + 375px açık + print = 36 tarama):** **0 kırık görsel, 0 taşma, 0 sayfa hatası**; 24 ekran görüntüsü kontakt-sheet ile gözle onaylandı.

---

## Commit Listesi
- `935e2cc3` — `feat(gorsel): Faz 1 gozle onayli gorsel denetimi (25 arac, 9 kulliyat, 17 bestiyer/varlik, 2 mitoloji kapagi)`
- `6fd8cf94` — `feat(bestiyer): Faz 2 237 varlik anti-slop temizligi, yoneliim standardizasyonu, 18 folklorik hikaye ve 35 masaustu kancasi`
- `9eb8c93a` — `feat(senaryo): Faz 3 Cairn 1-4 cevirileri, Solo ve 4 interaktif macera 2-finalli 6-sonlu sifir-slop yukseltmesi`
- `88359bcb` / `6ab53ac0` — `feat(kulliyat,kulupler): Faz 4 61 yapim derinlestirme, agirlikli RPG onerici, mobil tablo ve kulupler hizli arama`
- `a2eda63a` — `feat(araclar): Faz 5 tum araclarda anti-slop temizligi, kalan Yusuf Acar kalintilarinin kaldirilmasi ve A4 print cilasi`
- Faz 6 final commit (SEO `--check`, `foto-atiflar.json` kaynak düzeltmesi, `sw.js` cache bump, `BES-SAAT-RAPORU.md`).
