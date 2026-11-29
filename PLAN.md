# RPG Community sitesi: geliştirme planı

Durum (Kasım 2026): site yayında değil, yerelde çalışıyor. 253 sayfa, 57 araç, 100 bestiyer varlığı, 61 külliyat girişi, 16 kulüp (4 il), 14 efsane (13 il). Otomatik denetimlerin hepsi geçiyor (bağlantı, erişilebilirlik, boyut, 44 birim testi). Gerçek kullanıcıyla hiç denenmedi.

Kural: içerik uydurulmaz, yapay zekâ metni "özgün senaryo" diye sunulmaz, her kayıt kaynaklıdır, kişisel veri tutulmaz.

## Neden bu sıra
Teknik olarak site hazır. Eksik olan üç şey var: (1) güven (kimin sitesi, içeriği kim yazdı), (2) gerçek kullanıcı geri bildirimi, (3) içerik hacmi ve kalitesi, özellikle insan elinden çıkan içerik. Plan bunları sırayla kapatır.

## Faz 0: Güven temeli (1 hafta)
| İş | Kim | Biti kriteri |
|---|---|---|
| Hakkında sayfasına yönetici, kuruluş yılı, bir cümle | Sen | Sayfada gerçek bilgi var |
| İçerik şeffaflığı: bestiyer ve ilk 8 senaryonun nasıl üretildiği açıkça yazılsın, "gözden geçirilmedi" rozeti | Ben | Her varlık ve senaryo sayfasında durum rozeti |
| Folklor okuması: Türk ve Anadolu bestiyeri 50 varlık ve 14 efsane bir okuyucuya gider | Sen | Okuyucudan düzeltme listesi |
| Dinî hassasiyet taşıyan kayıtlar (Balıklıgöl) okuyucuya gösterilir | Sen | Onay ya da çıkarma kararı |

## Faz 1: Kullanıcı kolaylığı (2 hafta)
| İş | Kim | Biti kriteri |
|---|---|---|
| Üç kişiyle deneme: FRP bilmeyen, GM, kulüp başkanı. Telefondan, sesli düşünerek | Sen | 3 kısa not: nerede takıldı |
| Notlara göre ilk ekran ve menü düzeltmesi | Ben | Takılma noktaları kapalı |
| "Yenilikler" bölümü (karakter, zar, efsane haritası) ana sayfada | Ben | Bölüm var, 1 satır açıklamalı |
| Ziyaretçiye göre ilk adım: "FRP'ye yeni başlıyorum" yolunu 3 adıma indir (okuma, karakter, masa bulma) | Ben | Yolun sonunda bir Discord masa ilanı var |
| Arama: yazım hatası toleransı, "ne aradın?" önerileri | Ben | 10 örnek aramanın 9'u doğru sayfayı getirir |
| Yazdırma ve çevrimdışı: karakter, GM çantası, senaryo için bir yazdırma testi (gerçek yazıcı) | Sen | 3 çıktı okunaklı |
| Gerçek cihaz ve ekran okuyucu denemesi (iPhone, Android, NVDA) | Sen | Engel listesi |

## Faz 2: İçerik (sürekli, 4 hafta ilk tur)
Öncelik: insan yazımı ve kaynaklı içerik.
| İş | Kim | Biti kriteri |
|---|---|---|
| Discord'da duyuru: "şehrinde kulüp var mı?" | Sen | Duyuru atıldı |
| Gelen kulüpleri kaynakla doğrula ve ekle | Ben | Hedef: 10 il |
| İlk 3 topluluk senaryosu ve 3 masa günlüğü (gerçek GM'lerden) | Sen ve topluluk | Raflar boş değil |
| İlk 8 senaryo: gerçek bir masada oynat, notla düzelt ya da çıkar | Sen | Oynanma sayısı kayıtlı |
| Efsane haritası: 14'ten 30'a, yalnızca kaynaklı | Ben | 30 kayıt, hepsi Kültür Portalı ya da benzeri |
| SRD büyü rehberi 3. seviyeye kadar tamamlansın (dnd5eapi ile doğrulanarak) | Ben | Karakter oluşturucu 3. seviye büyülere hazır |
| Kulüp yöneticileri için gerçek SKS ve dilekçe örnekleri, şablon uyarlaması | Sen ve ben | 2 gerçek üniversitenin formuna uygun şablon |

## Faz 3: Tasarım ve tutarlılık (2 hafta, Faz 1 ile paralel)
| İş | Kim | Biti kriteri |
|---|---|---|
| Tüm ana sayfalarda aynı karo ve başlık dili (şu an Gemini, ben ve eski kit karışık) | Ben | Bir tasarım notu (renk, boşluk, başlık) ve uygulama |
| Fotoğraf politikası: yalnızca serbest lisans, atıf kayıtlı. Topluluğun kendi fotoğrafları öncelikli | Sen ve ben | Politika sayfada, 5 topluluk fotoğrafı |
| Türk motifleri: tutarlı kullanım (ayraç, köşe, desen) ve ikinci set (ebru, çini) | Ben | Motif rehberi 1 sayfa |
| Taste-skill kapısı: yalnızca ana sayfa ve Hakkında için. Liste ve araç sayfaları için uygun kapı tanımı | Ben | Karar notu |

## Faz 4: Yayına hazırlık (Faz 0-2 bittikten sonra)
| İş | Kim | Biti kriteri |
|---|---|---|
| Alan adı ve barındırma kararı | Sen | Karar verildi |
| KVKK ve gizlilik metni hukukçuya | Sen | Onay |
| Ortak kod için Tuna'nın yazılı izni ve kredi | Sen | Yazılı izin |
| Discord ilan akışı (otomatik çekme) ve yedekleme | Ben | Akış canlıda çalışıyor |
| Gerçek başvuru e-postası ve spam planı | Sen ve ben | Form denemesi yapıldı |
| Yayın sonrası: haftalık bakım listesi | Ben | `PROJE.md` içinde |

## Ölçüt: iyi gidiyor mu?
Ölçüm aracı kurmuyoruz (gizlilik). Bunun yerine: Discord'da "siteyi kim kullandı" sorusu, kulüp başvuru sayısı, topluluk senaryosu ve günlük sayısı, gelen hata bildirimi.

## Riskler
- İçeriği ben ürettikçe "yapay zekâ içeriği" sorunu büyür. Çözüm: topluluktan gelen içerik ve doğrulanabilir kaynak önceliği.
- Tek kişi bakımı. Çözüm: `PROJE.md` ve tek komutlu `node tools/hepsi.mjs`, ikinci bir gönüllü geliştirici.
- Dinî ve kültürel hassasiyet. Çözüm: okuyucu onayı, saygı notları, tartışmalı kayıtların çıkarılması.
- Telif. Çözüm: yalnızca açık lisans, atıf kaydı, ortak kod için yazılı izin.
