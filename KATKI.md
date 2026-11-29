# RPG Community — Katkı Rehberi

Bu proje tamamen açık kaynaklı ve topluluk odaklıdır. Yeni bir kulüp kaydı, özgün mitoloji varlığı ya da araç önerisi eklemek için aşağıdaki kuralları takip edebilirsin.

## 1. Temel Kurallar
- **Sanal masa / canlı oyun yok:** Site hazırlık, rehberlik ve topluluk içindir.
- **Yalnızca açık lisans (SRD / ORC / CC):** Tasha, Xanathar veya telifli kitaplardan içerik kopyalanmaz.
- **Uydurma veri yok:** Kulüpler yalnızca herkese açık resmî bağlantı (Discord, Instagram, web sitesi) ile eklenir; kişisel telefon veya ev adresi yazılmaz.
- **Derleme ve test kapısı:** Her değişiklikten sonra `node tools/hepsi.mjs` 0 hata ile geçmelidir.

## 2. Yeni Kulüp Ekleme Şablonu (`data/kulupler.json`)
```json
{
  "id": "ornek-kulup-34",
  "ad": "Örnek Üniversite FRP Kulübü",
  "il": 34,
  "ilce": "Kadıköy",
  "tur": "Üniversite kulübü",
  "oyunlar": ["D&D 5e", "Pathfinder 2e"],
  "bulusma": "Cumartesi 14:00",
  "yeniOyuncu": true,
  "iletisim": "https://instagram.com/...",
  "kaynak": "https://instagram.com/...",
  "aciklama": "Kısa, doğrulanmış açıklama."
}
```

## 3. Yeni Mitoloji Varlığı Şablonu (`data/varliklar.json`)
- Metinler tamamen özgün yazılır; gerçek mitoloji/folklor kaynağı `kaynak` alanında belirtilir.
- `mitoloji` ve `cevre` (`Dağ`, `Deniz ve Su`, `Bozkır`, `Orman`, `Yeraltı ve Harabe`, `Yerleşim ve Gece`) alanları doldurulur.
- İstatistikler SRD uyumlu homebrew olup `node tools/test-bestiyer.mjs` doğrulamasından geçer.
