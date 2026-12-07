// İngilizce ↔ Türkçe D&D 5e (SRD) terimler sözlüğü. Karşılıklar terimler.js ve bestiyerle uyumludur.

export const KATEGORILER = [
  'Tümü',
  'Temel',
  'Yetenekler',
  'Beceriler',
  'Savaş ve Durumlar',
  'Büyü ve Dinlenme',
  'Masa Jargonu',
  'Yazılı RP ve Sistemler',
];

export const SOZLUK = [
  // Temel
  { en: 'Armor Class (AC)', tr: 'Zırh Sınıfı (ZS)', kat: 'Temel', aciklama: 'Bir saldırının hedefe isabet etmesi için ulaşması gereken sayı.' },
  { en: 'Hit Points (HP)', tr: 'Can Puanı (CP)', kat: 'Temel', aciklama: 'Karakterin veya varlığın dayanıklılığı; sıfıra inince bilinç kaybı başlar.' },
  { en: 'Difficulty Class (DC)', tr: 'Zorluk Derecesi (ZD)', kat: 'Temel', aciklama: 'Bir yetenek testinde veya kurtarma atışında başarı için gereken eşik.' },
  { en: 'Proficiency Bonus', tr: 'Uzmanlık Bonusu', kat: 'Temel', aciklama: 'Seviyeye göre artan ve uzman olunan testlere eklenen sabit bonus (+2 ile başlar).' },
  { en: 'Challenge Rating (CR)', tr: 'Zorluk', kat: 'Temel', aciklama: 'Bir varlığın dört kişilik gruba karşı göreli tehlike ölçüsü.' },
  { en: 'Advantage / Disadvantage', tr: 'Avantaj / Dezavantaj', kat: 'Temel', aciklama: 'İki d20 atılır: avantajda büyük, dezavantajda küçük sonuç alınır.' },
  { en: 'Ability Check', tr: 'Yetenek Testi', kat: 'Temel', aciklama: 'Belirsiz bir eylemin başarısını ölçmek için atılan 1d20 + düzenleyici zarı.' },
  { en: 'Saving Throw', tr: 'Kurtarma Atışı', kat: 'Temel', aciklama: 'Büyü, zehir veya tuzak gibi tehlikelerden kaçınmak için atılan tepki zarı.' },
  { en: 'Passive Perception', tr: 'Pasif Algı', kat: 'Temel', aciklama: 'Zar atmadan çevreyi fark etme eşiği: 10 + Algı bonusu.' },
  { en: 'Darkvision', tr: 'Karanlık Görüş', kat: 'Temel', aciklama: 'Zifiri karanlıkta belirli mesafeye kadar gri tonlarda görebilme özelliği.' },
  { en: '5 feet (5 ft)', tr: '1,5 metre (1 kare)', kat: 'Temel', aciklama: 'Savaş haritasındaki tek kare; 30 ft = 9 m, 60 ft = 18 m.' },
  { en: 'Alignment', tr: 'Yönelim', kat: 'Temel', aciklama: 'Karakterin ahlaki ve düzen tutumu (ör. Kuralcı İyi, Kaotik Nötr).' },

  // Yetenekler
  { en: 'Strength (STR)', tr: 'Güç (GÜÇ)', kat: 'Yetenekler', aciklama: 'Kas kuvveti, yakın dövüş saldırıları ve yük taşıma.' },
  { en: 'Dexterity (DEX)', tr: 'Çeviklik (ÇEV)', kat: 'Yetenekler', aciklama: 'Refleks, denge, menzilli saldırılar, inisiyatif ve hafif zırh ZS.' },
  { en: 'Constitution (CON)', tr: 'Dayanıklılık (DAY)', kat: 'Yetenekler', aciklama: 'Sağlık, can puanı artışı ve büyü odaklanmasını koruma.' },
  { en: 'Intelligence (INT)', tr: 'Zekâ (ZEK)', kat: 'Yetenekler', aciklama: 'Bellek, mantık, araştırma ve büyücünün büyü yeteneği.' },
  { en: 'Wisdom (WIS)', tr: 'Bilgelik (BİL)', kat: 'Yetenekler', aciklama: 'Farkındalık, sezgi, hayatta kalma ve rahibin büyü yeteneği.' },
  { en: 'Charisma (CHA)', tr: 'Karizma (KAR)', kat: 'Yetenekler', aciklama: 'İkna gücü, sahne duruşu ve ozan/sihirbaz büyü yeteneği.' },

  // Beceriler (18 SRD becerisi)
  { en: 'Acrobatics', tr: 'Akrobasi', kat: 'Beceriler', aciklama: 'ÇEV — Denge kurma, takla, dar yüzeyde yürüme.' },
  { en: 'Animal Handling', tr: 'Hayvan İdaresi', kat: 'Beceriler', aciklama: 'BİL — Binek veya evcil hayvanı sakinleştirme ve yönlendirme.' },
  { en: 'Arcana', tr: 'Büyü İlmi', kat: 'Beceriler', aciklama: 'ZEK — Büyüler, büyülü eşyalar ve kadim simgeler hakkında bilgi.' },
  { en: 'Athletics', tr: 'Atletizm', kat: 'Beceriler', aciklama: 'GÜÇ — Tırmanma, yüzme, zıplama ve kavrama.' },
  { en: 'Deception', tr: 'Aldatma', kat: 'Beceriler', aciklama: 'KAR — Yalan söyleme, kılık değiştirme veya gerçeği gizleme.' },
  { en: 'History', tr: 'Tarih', kat: 'Beceriler', aciklama: 'ZEK — Eski krallıklar, savaşlar ve efsaneleri hatırlama.' },
  { en: 'Insight', tr: 'Sezgi', kat: 'Beceriler', aciklama: 'BİL — Birinin niyetini anlama, yalanı veya gizli duyguyu sezme.' },
  { en: 'Intimidation', tr: 'Gözdağı', kat: 'Beceriler', aciklama: 'KAR — Tehdit veya kararlı duruşla karşı tarafı etkileme.' },
  { en: 'Investigation', tr: 'Araştırma', kat: 'Beceriler', aciklama: 'ZEK — İpuçlarını inceleme, gizli kapı veya tuzak mekanizması bulma.' },
  { en: 'Medicine', tr: 'Tıp', kat: 'Beceriler', aciklama: 'BİL — Yaralıyı dengeleme, hastalık veya ölüm nedenini anlama.' },
  { en: 'Nature', tr: 'Doğa', kat: 'Beceriler', aciklama: 'ZEK — Bitkiler, hayvanlar, hava durumu ve doğal arazi bilgisi.' },
  { en: 'Perception', tr: 'Algı', kat: 'Beceriler', aciklama: 'BİL — Çevredeki sesleri, hareketleri ve gizlenenleri fark etme.' },
  { en: 'Performance', tr: 'Sahne', kat: 'Beceriler', aciklama: 'KAR — Müzik, dans, hikâye anlatımı veya oyunculukla izleyici etkileme.' },
  { en: 'Persuasion', tr: 'İkna', kat: 'Beceriler', aciklama: 'KAR — İyi niyetle pazarlık yapma, diplomasi ve rica.' },
  { en: 'Religion', tr: 'Din', kat: 'Beceriler', aciklama: 'ZEK — İnançlar, ayinler, kutsal simgeler ve tarikatlar bilgisi.' },
  { en: 'Sleight of Hand', tr: 'El Çabukluğu', kat: 'Beceriler', aciklama: 'ÇEV — İnce el hareketleri, nesne saklama veya yankesicilik.' },
  { en: 'Stealth', tr: 'Gizlilik', kat: 'Beceriler', aciklama: 'ÇEV — Sessizce hareket etme ve görünmeden saklanma.' },
  { en: 'Survival', tr: 'Hayatta Kalma', kat: 'Beceriler', aciklama: 'BİL — İz sürme, yön bulma, yaban ortamında barınma.' },

  // Savaş ve Durumlar
  { en: 'Initiative', tr: 'İnisiyatif', kat: 'Savaş ve Durumlar', aciklama: 'Savaş başında tur sırasını belirleyen ÇEV testi.' },
  { en: 'Action / Bonus Action / Reaction', tr: 'Eylem / Ek Eylem / Tepki', kat: 'Savaş ve Durumlar', aciklama: 'Bir turda kullanılabilen temel hamle türleri.' },
  { en: 'Opportunity Attack', tr: 'Fırsat Saldırısı', kat: 'Savaş ve Durumlar', aciklama: 'Düşman yakın dövüş menzilinden ayrılırken tepkiyle yapılan saldırı.' },
  { en: 'Critical Hit', tr: 'Kritik İsabet', kat: 'Savaş ve Durumlar', aciklama: 'Saldırı zarında doğal 20 gelince tüm hasar zarları iki kez atılır.' },
  { en: 'Resistance / Immunity', tr: 'Direnç / Bağışıklık', kat: 'Savaş ve Durumlar', aciklama: 'Direnç ilgili hasarı yarıya indirir; bağışıklık hasarı sıfırlar.' },
  { en: 'Prone', tr: 'Yere Serilmiş', kat: 'Savaş ve Durumlar', aciklama: 'Yerde yatma durumu; kalkmak hareketin yarısını harcar.' },
  { en: 'Grappled', tr: 'Kavranmış', kat: 'Savaş ve Durumlar', aciklama: 'Hareket hızı sıfıra iner; tutan kişiden kurtulana kadar sürer.' },
  { en: 'Restrained', tr: 'Kısıtlanmış', kat: 'Savaş ve Durumlar', aciklama: 'Hız sıfırlanır; saldırıların dezavantajlı, sana yapılanlar avantajlı olur.' },
  { en: 'Stunned', tr: 'Sersemlemiş', kat: 'Savaş ve Durumlar', aciklama: 'Eylem ve tepki alınamaz, hareket edilemez, GÜÇ/ÇEV kurtarmaları başarısız olur.' },
  { en: 'Charmed', tr: 'Büyülenmiş', kat: 'Savaş ve Durumlar', aciklama: 'Büyüleyen kişiye saldırılamaz; onun sosyal testleri avantajlıdır.' },
  { en: 'Frightened', tr: 'Korkmuş', kat: 'Savaş ve Durumlar', aciklama: 'Korku kaynağı görüşteyken testler ve saldırılar dezavantajlıdır, yaklaşamazsın.' },
  { en: 'Poisoned', tr: 'Zehirlenmiş', kat: 'Savaş ve Durumlar', aciklama: 'Saldırı ve yetenek testleri dezavantajlı olur.' },
  { en: 'Blinded / Deafened', tr: 'Kör / Sağır', kat: 'Savaş ve Durumlar', aciklama: 'Görme veya işitme gerektiren testler otomatik başarısız olur.' },
  { en: 'Paralyzed', tr: 'Felç Olmuş', kat: 'Savaş ve Durumlar', aciklama: 'Eylem alamaz, hareket edemez ve konuşamaz. GÜÇ/ÇEV kurtarmaları otomatik başarısız olur; 1,5 m içindeki isabetli saldırılar kritik sayılır.' },
  { en: 'Petrified', tr: 'Taşlaşmış', kat: 'Savaş ve Durumlar', aciklama: 'Yaratık cansız taş/katı maddeye dönüşür, ağırlığı 10 kat artar, tüm hasarlara direnç kazanır ve zehir/hastalığa bağışık olur.' },
  { en: 'Incapacitated', tr: 'Aciz / Etkisiz', kat: 'Savaş ve Durumlar', aciklama: 'Eylem ve tepki (Reaction) alamaz; odaklanma gerektiren büyüler hemen bozulur.' },
  { en: 'Exhaustion', tr: 'Yorgunluk', kat: 'Savaş ve Durumlar', aciklama: '1\'den 6\'ya kadar biriken bitkinlik kademeleri; yetenek testlerinde dezavantajdan hız düşüşüne ve 6. seviyede ölüme gider.' },
  { en: 'Invisible', tr: 'Görünmez', kat: 'Savaş ve Durumlar', aciklama: 'Büyü veya özel duyu olmadan görülemez; saldırıları avantajlı, kendisine yapılan saldırılar dezavantajlı olur.' },
  { en: 'Expertise', tr: 'Uzmanlık (Çift Ustalık)', kat: 'Temel', aciklama: 'Seçili beceri veya araç testlerinde uzmanlık bonusunu iki katına (2×) ekleme özelliği (özellikle Düzenbaz ve Ozan).' },
  { en: 'Multiclassing', tr: 'Çoklu Sınıf', kat: 'Temel', aciklama: 'Seviye atlarken önkoşul yetenek puanlarını karşılayarak ikinci bir sınıftan seviye alma kuralı.' },
  { en: 'Unconscious', tr: 'Bilinçsiz', kat: 'Savaş ve Durumlar', aciklama: 'Eylem alınamaz, yere düşülür; yakın saldırılar kritik isabet sayılır.' },

  // Büyü ve Dinlenme
  { en: 'Cantrip', tr: 'Küçük Büyü', kat: 'Büyü ve Dinlenme', aciklama: 'Büyü yuvası harcamadan sınırsız kez yapılabilen 0. seviye büyü.' },
  { en: 'Spell Slot', tr: 'Büyü Yuvası', kat: 'Büyü ve Dinlenme', aciklama: '1. seviye ve üstü büyüleri yapmak için harcanan kaynak.' },
  { en: 'Spell Save DC', tr: 'Büyü Kurtarma ZD', kat: 'Büyü ve Dinlenme', aciklama: 'Hedefin büyüden etkilenmemek için geçmesi gereken zorluk: 8 + uzmanlık + büyü düzenleyicisi.' },
  { en: 'Concentration', tr: 'Odaklanma', kat: 'Büyü ve Dinlenme', aciklama: 'Aynı anda tek odaklanma büyüsü sürer; hasar alınca DAY kurtarması atılır.' },
  { en: 'Ritual', tr: 'Ritüel', kat: 'Büyü ve Dinlenme', aciklama: '10 dakika fazla harcayarak büyü yuvası kullanmadan yapılabilen büyü.' },
  { en: 'Short Rest', tr: 'Kısa Dinlenme', kat: 'Büyü ve Dinlenme', aciklama: 'En az 1 saatlik mola; can zarı harcayarak iyileşme sağlar.' },
  { en: 'Long Rest', tr: 'Uzun Dinlenme', kat: 'Büyü ve Dinlenme', aciklama: 'En az 8 saatlik dinlenme; can puanları ve büyü yuvaları yenilenir.' },
  { en: 'Hit Dice', tr: 'Can Zarı', kat: 'Büyü ve Dinlenme', aciklama: 'Kısa dinlenmede iyileşmek için atılan, sınıfa bağlı zar (ör. d8, d10).' },

  // Masa Jargonu
  { en: 'Session 0', tr: '0. Oturum', kat: 'Masa Jargonu', aciklama: 'Oyun başlamadan önce beklenti, ton, güvenlik araçları ve karakterlerin konuşulduğu hazırlık buluşması.' },
  { en: 'One-shot', tr: 'Tek Oturumluk Macera', kat: 'Masa Jargonu', aciklama: 'Tek bir buluşmada (genellikle 2–4 saat) başlayıp biten kısa hikâye.' },
  { en: 'Campaign', tr: 'Uzun Soluklu Oyun', kat: 'Masa Jargonu', aciklama: 'Haftalar veya aylar boyunca süren, birbiriyle bağlantılı çok oturumlu hikâye.' },
  { en: 'GM / DM (Game Master)', tr: 'Oyun Yöneticisi', kat: 'Masa Jargonu', aciklama: 'Dünyayı, NPC\'leri ve kuralları yöneten; oyuncuların kararlarına göre hikâyeyi şekillendiren kişi.' },
  { en: 'NPC (Non-Player Character)', tr: 'Oyuncu Dışı Karakter', kat: 'Masa Jargonu', aciklama: 'Oyun yöneticisinin canlandırdığı hancı, muhafız, düşman veya müttefik karakterler.' },
  { en: 'PC (Player Character)', tr: 'Oyuncu Karakteri', kat: 'Masa Jargonu', aciklama: 'Masadaki oyuncuların her birinin canlandırdığı ana karakter.' },
  { en: 'IC / OOC', tr: 'Karakter İçi / Karakter Dışı', kat: 'Masa Jargonu', aciklama: 'IC karakterin ağzından söylenen sözler; OOC oyuncunun masa başında kendi adına konuşması.' },
  { en: 'Metagaming', tr: 'Oyun Dışı Bilgi Kullanımı', kat: 'Masa Jargonu', aciklama: 'Oyuncunun bildiği ama karakterinin bilemeyeceği bir bilgiyi oyun içi kararlarda kullanması.' },
  { en: 'Railroading', tr: 'Rayda Tutma', kat: 'Masa Jargonu', aciklama: 'Oyun yöneticisinin oyuncu kararlarını yok sayarak hikâyeyi tek bir önceden belirlenmiş yola zorlaması.' },
  { en: 'Sandbox', tr: 'Açık Dünya', kat: 'Masa Jargonu', aciklama: 'Oyuncuların nereye gideceğine ve hangi görevi alacağına özgürce karar verdiği oyun yapısı.' },
  { en: 'Homebrew', tr: 'Ev Yapımı Kural / İçerik', kat: 'Masa Jargonu', aciklama: 'Resmî kural kitaplarında olmayan, oyun yöneticisinin veya topluluğun kendi yazdığı kural, varlık ya da dünya.' },
  { en: 'TPK (Total Party Kill)', tr: 'Tüm Grubun Ölmesi', kat: 'Masa Jargonu', aciklama: 'Bir karşılaşmada gruptaki bütün oyuncu karakterlerinin aynı anda ölmesi.' },
  { en: 'Retcon', tr: 'Geriye Dönük Düzeltme', kat: 'Masa Jargonu', aciklama: 'Daha önce yaşanmış bir olayın veya kural hatasının masa anlaşmasıyla sonradan değiştirilmesi.' },
  { en: 'Min-Max / Powergaming', tr: 'Sayısal Optimizasyon', kat: 'Masa Jargonu', aciklama: 'Karakteri rol yapma derinliğinden çok mekanik olarak en yüksek güce ulaşacak şekilde kurma yaklaşımı.' },

  // Yazılı RP ve Diğer Sistemler (48 terim -> toplam 120)
  { en: 'Text RP (Play-by-Post)', tr: 'Yazılı RP', kat: 'Yazılı RP ve Sistemler', aciklama: 'Discord, Telegram, Facebook veya forum üzerinden metin yazarak oynanan eşzamansız rol yapma oyunu.' },
  { en: 'Nation RP', tr: 'Ülke RP / Devlet Yönetimi', kat: 'Yazılı RP ve Sistemler', aciklama: 'Oyuncuların tek bir karakter yerine bir devlet, beylik veya hanedanı yönettiği stratejik yazılı RP türü.' },
  { en: 'Literate RP', tr: 'Edebi RP', kat: 'Yazılı RP ve Sistemler', aciklama: 'Uzun, betimlemeli ve öykü diliyle yazılan karakter odaklı yazılı rol yapma tarzı.' },
  { en: 'Turn / Tur', tr: 'Hamle Turu', kat: 'Yazılı RP ve Sistemler', aciklama: 'Ülke RP\'lerinde belirli bir zaman dilimini (ör. 1 mevsim veya 1 yıl) kapsayan eylem döngüsü.' },
  { en: 'Timeskip', tr: 'Zaman Atlaması', kat: 'Yazılı RP ve Sistemler', aciklama: 'Hikâyede olaysız geçen gün, ay veya yılları özetleyerek sonraki önemli ana geçmek.' },
  { en: 'Godmodding', tr: 'Tanrıcılık Oynama', kat: 'Yazılı RP ve Sistemler', aciklama: 'Başka bir oyuncunun karakterinin eylemine veya sonucuna onun izni olmadan karar verme kural ihlali.' },
  { en: 'Powerplaying', tr: 'Aşırı Güç Dayatma', kat: 'Yazılı RP ve Sistemler', aciklama: 'Karakterin veya ülkenin sınırlarını yok sayarak yenilmez ya da kusursuz gibi davranma.' },
  { en: 'Lore', tr: 'Evren Tarihi / Arka Plan', kat: 'Yazılı RP ve Sistemler', aciklama: 'Oyun dünyasının geçmişi, mitolojisi, ülkeleri ve kültürlerini oluşturan anlatı bütünü.' },
  { en: 'Canon', tr: 'Resmî Evren Gerçeği', kat: 'Yazılı RP ve Sistemler', aciklama: 'Oyun evreninde gerçekten yaşanmış ve herkesçe kabul edilmiş olaylar bütünü.' },
  { en: 'Fanon / Headcanon', tr: 'Kişisel Yorum', kat: 'Yazılı RP ve Sistemler', aciklama: 'Oyuncunun kendi karakteri veya dünya hakkında kurguladığı, henüz resmîleşmemiş ayrıntı.' },
  { en: 'OSR (Old School Renaissance)', tr: 'Eski Okul FRP', kat: 'Yazılı RP ve Sistemler', aciklama: 'Az kural, yüksek ölümcüllük ve karakter kâğıdı yerine oyuncu zekâsını öne çıkaran (ör. Cairn) tasarım anlayışı.' },
  { en: 'PbtA (Powered by the Apocalypse)', tr: 'Kıyamet Motoru Sistemleri', kat: 'Yazılı RP ve Sistemler', aciklama: '2d6 zar ve "hamle" (move) yapısıyla kısmi başarı (7–9) üzerine kurulu anlatı odaklı sistem ailesi.' },
  { en: 'FitD (Forged in the Dark)', tr: 'Karanlıkta Dövülmüş Sistemler', kat: 'Yazılı RP ve Sistemler', aciklama: 'Blades in the Dark tabanlı; soygun, geri dönüş (flashback) ve ilerleme saatleriyle çalışan sistem ailesi.' },
  { en: 'Progress Clock', tr: 'İlerleme / Tehdit Saati', kat: 'Yazılı RP ve Sistemler', aciklama: '4, 6 veya 8 dilime bölünmüş daire; dilimler dolduğunda büyük bir olay veya tehdit gerçekleşir.' },
  { en: 'Aspect (Fate)', tr: 'Yön (Fate)', kat: 'Yazılı RP ve Sistemler', aciklama: 'Karakteri veya sahneyi tanımlayan kısa ifade; +2 bonus için çağrılabilir veya drama için zorlanabilir.' },
  { en: 'Fate Point', tr: 'Kader Puanı', kat: 'Yazılı RP ve Sistemler', aciklama: 'Fate sisteminde yönleri etkinleştirmek veya hikâye ayrıntısı eklemek için harcanan puan.' },
  { en: 'Compel', tr: 'Zorlama (Fate)', kat: 'Yazılı RP ve Sistemler', aciklama: 'Karakterin bir yönünün ona sorun çıkarmasını kabul ederek karşılığında 1 Kader Puanı kazanma.' },
  { en: 'Stunt', tr: 'Numara (Fate)', kat: 'Yazılı RP ve Sistemler', aciklama: 'Karaktere belirli bir durumda özel kural avantajı veya +2 bonus veren yetenek.' },
  { en: 'Iron Vow', tr: 'Demir Yemin (Ironsworn)', kat: 'Yazılı RP ve Sistemler', aciklama: 'Solo FRP\'de karakterin peşinden gittiği, 10 kutuluk ilerleme çubuğuyla takip edilen ana görev.' },
  { en: 'Oracle Table', tr: 'Kâhin Tablosu', kat: 'Yazılı RP ve Sistemler', aciklama: 'Solo FRP\'de GM olmadan evet/hayır sorularına veya rastgele sahne fikirlerine yanıt veren tablo.' },
  { en: 'Solo RPG', tr: 'Tek Kişilik FRP', kat: 'Yazılı RP ve Sistemler', aciklama: 'Grup veya GM olmadan, kâhin tabloları ve günlük tutarak tek başına oynanan rol yapma oyunu.' },
  { en: 'Dungeon Crawl', tr: 'Zindan Keşfi', kat: 'Yazılı RP ve Sistemler', aciklama: 'Oda oda harabe, mağara veya labirent keşfi, tuzak çözme ve kaynak yönetimi odaklı oyun tarzı.' },
  { en: 'Hex Crawl', tr: 'Altıgen Harita Keşfi', kat: 'Yazılı RP ve Sistemler', aciklama: 'Büyük bir kıtanın veya bozkırın altıgen bölgeler halinde gün gün keşfedildiği açık dünya akışı.' },
  { en: 'West Marches', tr: 'Açık Kadrolu Kampanya', kat: 'Yazılı RP ve Sistemler', aciklama: 'Sabit grup yerine her oturumda müsait oyuncuların birleşip güvenli üsten keşfe çıktığı kalabalık kampanya biçimi.' },
  { en: 'Theater of the Mind', tr: 'Zihin Tiyatrosu', kat: 'Yazılı RP ve Sistemler', aciklama: 'Izgaralı harita veya minyatür kullanmadan tüm sahne ve konumların sözlü tasvirle oynanması.' },
  { en: 'Battlemap', tr: 'Savaş Haritası', kat: 'Yazılı RP ve Sistemler', aciklama: 'Mesafe, siper ve konumları netleştirmek için kullanılan kare veya altıgen ızgaralı üstten görünüm harita.' },
  { en: 'Handout', tr: 'Oyuncu Belgesi', kat: 'Yazılı RP ve Sistemler', aciklama: 'GM\'in oyunculara elden verdiği mektup, harita, ilan panosu veya gazete kupürü gibi fiziksel/dijital belge.' },
  { en: 'Plot Hook', tr: 'Macera Kancası', kat: 'Yazılı RP ve Sistemler', aciklama: 'Karakterleri yeni bir göreve, gizeme veya çatışmaya çeken ilk olay ya da söylenti.' },
  { en: 'Cliffhanger', tr: 'Merak Uyandıran Kapanış', kat: 'Yazılı RP ve Sistemler', aciklama: 'Oturumu tam kritik bir karar veya sürpriz anında bitirerek bir sonraki buluşmaya heyecan bırakma.' },
  { en: 'Spotlight', tr: 'Sahne Işığı', kat: 'Yazılı RP ve Sistemler', aciklama: 'Her oyuncunun karakterine oturum boyunca eşit biçimde parlayacağı anlar ve söz hakkı tanınması.' },
  { en: 'Bleed', tr: 'Duygu Geçişi', kat: 'Yazılı RP ve Sistemler', aciklama: 'Karakterin oyun içinde yaşadığı güçlü duyguların oyuncunun gerçek ruh haline yansıması.' },
  { en: 'Lines and Veils', tr: 'Çizgiler ve Perdeler', kat: 'Yazılı RP ve Sistemler', aciklama: 'Çizgi: oyunda hiç yer almayan konu; Perde: ayrıntıya girilmeden perde arkasında geçilen konu.' },
  { en: 'X-Card', tr: 'X-Kartı', kat: 'Yazılı RP ve Sistemler', aciklama: 'Rahatsız edici bir sahneyi açıklama yapmak zorunda kalmadan anında durdurma veya değiştirme aracı.' },
  { en: 'Stars and Wishes', tr: 'Yıldızlar ve Dilekler', kat: 'Yazılı RP ve Sistemler', aciklama: 'Oturum sonunda herkesin beğendiği bir anı (Yıldız) ve gelecekte görmek istediğini (Dilek) paylaşması.' },
  { en: 'Action Economy', tr: 'Eylem Ekonomisi', kat: 'Yazılı RP ve Sistemler', aciklama: 'Savaşta tarafların tur başına alabildiği toplam eylem sayısının karşılaşma dengesine etkisi.' },
  { en: 'Cover', tr: 'Siper', kat: 'Yazılı RP ve Sistemler', aciklama: 'Duvar veya engel arkasında durarak Zırh Sınıfına ve ÇEV kurtarmalarına +2 (yarım) veya +5 (üç çeyrek) bonus alma.' },
  { en: 'Attunement', tr: 'Büyülü Eşya Uyumu', kat: 'Yazılı RP ve Sistemler', aciklama: 'Güçlü büyülü eşyaları kullanabilmek için kısa dinlenmede bağ kurma; bir karakter en fazla 3 eşyaya uyumlanabilir.' },
  { en: 'Milestone Leveling', tr: 'Dönüm Noktası Seviyesi', kat: 'Yazılı RP ve Sistemler', aciklama: 'Tecrübe puanı (TP) saymak yerine hikâyedeki büyük hedefler tamamlandığında tüm grubun seviye atlaması.' },
  { en: 'Gritty Realism', tr: 'Sert Gerçekçilik', kat: 'Yazılı RP ve Sistemler', aciklama: 'Kısa dinlenmenin 8 saat, uzun dinlenmenin 7 gün sürdüğü, kaynak baskısını artıran opsiyonel kural.' },
  { en: 'Five-Room Dungeon', tr: '5 Odalı Zindan', kat: 'Yazılı RP ve Sistemler', aciklama: 'Giriş-muhafız, bulmaca, dönüm noktası, zirve çatışması ve ödül adımlarıyla hızlı macera tasarlama yöntemi.' },
  { en: 'Critical Hit / Fumble', tr: 'Kritik İsabet / Kritik Hata', kat: 'Yazılı RP ve Sistemler', aciklama: 'Saldırıda doğal 20 ile hasar zarlarının ikiye katlanması; doğal 1 ile saldırının kesin ıskalaması.' },
  { en: 'Death Saving Throw', tr: 'Ölüm Kurtarma Atışı', kat: 'Yazılı RP ve Sistemler', aciklama: '0 can puanında her tur atılan d20: 10+ başarı, 3 başarı dengeleme, 3 başarısızlık ölüm demektir.' },
  { en: 'Rule of Cool', tr: 'Havalı Olan Kazanır Kuralı', kat: 'Yazılı RP ve Sistemler', aciklama: 'Kural kitabında tam karşılığı olmayan yaratıcı bir oyuncu fikrine eğlence adına şans tanıma yaklaşımı.' },
  { en: 'Flavor / Reskin', tr: 'Görünüm Uyarlaması', kat: 'Yazılı RP ve Sistemler', aciklama: 'Mekanik kuralları değiştirmeden bir büyünün veya yaratığın hikâyesel görünümünü evrene göre uyarlama.' },
  { en: 'Downtime', tr: 'Macera Arası Zaman', kat: 'Yazılı RP ve Sistemler', aciklama: 'İki büyük görev arasında karakterlerin zanaat, araştırma, eğitim veya dinlenme için harcadığı günler.' },
  { en: 'Encumbrance', tr: 'Yük Sınırı', kat: 'Yazılı RP ve Sistemler', aciklama: 'Karakterin Güç puanına göre taşıyabileceği azami ağırlık ve aşırı yükün hıza etkisi.' },
  { en: 'Three-Clue Rule', tr: 'Üç İpucu Kuralı', kat: 'Yazılı RP ve Sistemler', aciklama: 'Gizem maceralarında oyuncuların takılmaması için her kritik sonuca götüren en az üç farklı ipucu yerleştirme.' },
  { en: 'Lazy GM Prep', tr: 'Yalın GM Hazırlığı', kat: 'Yazılı RP ve Sistemler', aciklama: 'Gereksiz sayfa yazmadan yalnızca güçlü başlangıç, sahneler, sırlar ve kilit NPC\'lerle hızlı oturum hazırlama.' },
];

const KATLA = { ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' };
export const duzelt = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => KATLA[c]).toLowerCase().trim();

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function ara(sorgu = '', kategori = 'Tümü') {
  const q = duzelt(sorgu);
  return SOZLUK.filter((x) => {
    if (kategori && kategori !== 'Tümü' && x.kat !== kategori) return false;
    if (!q) return true;
    return duzelt(`${x.en} ${x.tr} ${x.aciklama}`).includes(q);
  });
}

export function satirHtml(x) {
  return `<li><span class="rows__name">${esc(x.tr)} <span class="muted">(${esc(x.en)})</span></span><p>${esc(x.aciklama)}</p><span class="rows__value">${esc(x.kat)}</span></li>`;
}
