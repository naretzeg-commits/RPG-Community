// 10 dakikalık interaktif İlk FRP Deneyimi simülasyonu (D&D 5e SRD mantığını oynayarak öğretir).

export const ROLLER_DEMO = [
  {
    id: 'savasci',
    ad: 'Savaşçı',
    unvan: 'Ön saf · Kılıç ve kalkan',
    cp: 12,
    ozet: 'Zorlu kapıları kırar, tehlikeye göğüs gerer. Güç (+3) ve Dayanıklılık (+2) testlerinde güçlüdür.',
    bonus: { guc: 3, cev: 2, zek: 0, bil: 1, kar: 1 },
  },
  {
    id: 'duzenbaz',
    ad: 'Düzenbaz',
    unvan: 'Keşif · Gizlilik ve kurnazlık',
    cp: 10,
    ozet: 'Sessizce sızar, kilit açar ve pazarlıkta parlar. Çeviklik (+3) ve Karizma (+2) testlerinde güçlüdür.',
    bonus: { guc: 0, cev: 3, zek: 1, bil: 1, kar: 2 },
  },
  {
    id: 'buyucu',
    ad: 'Büyücü',
    unvan: 'Bilgin · Gizem ve ateş büyüsü',
    cp: 8,
    ozet: 'Eski mühürleri çözer, ateş ışığıyla karanlığı yarar. Zekâ (+3) ve Bilgelik (+2) testlerinde güçlüdür.',
    bonus: { guc: -1, cev: 2, zek: 3, bil: 2, kar: 0 },
  },
  {
    id: 'rahip',
    ad: 'Rahip',
    unvan: 'Destek · Şifa ve koruma',
    cp: 11,
    ozet: 'İnsanları sakinleştirir, karanlık ruhları uzaklaştırır. Bilgelik (+3) ve Karizma (+2) testlerinde güçlüdür.',
    bonus: { guc: 2, cev: 0, zek: 0, bil: 3, kar: 2 },
  },
];

export const YETENEK_AD = {
  guc: 'Güç',
  cev: 'Çeviklik',
  zek: 'Zekâ',
  bil: 'Bilgelik',
  kar: 'Karizma',
};

export const SAHNELER = {
  giris: {
    id: 'giris',
    baslik: '1. Sahne — Tipi Altındaki Yol Hanı',
    metin: 'Kar fırtınasında sığındığın küçük yol hanında şömine çıtırdıyor. Birden hancı telaşla yanına koşuyor: "Çırağım odunluktan dönmedi! Kapının eşiğinde soğuk, kül rengi ayak izleri var." Masadaki diğer yolcular susup sana bakıyor.',
    gmGiris: 'FRP böyle başlar: Oyun Yöneticisi (GM) sana sahneyi anlatır ve "Ne yapıyorsun?" diye sorar. Doğru ya da yanlış tek bir cevap yoktur.',
    secenekler: [
      {
        id: 'iz-sur',
        etiket: 'Eşikteki kül izlerini dikkatle incele (Zekâ · ZD 11)',
        yetenek: 'zek',
        zd: 11,
        basari: 'İzlerin kiler kapısına gittiğini ve üzerinde kurumuş dere yosunu olduğunu fark ediyorsun — bu sıradan bir kurt değil, bir Umacı!',
        basarisiz: 'Kar izleri kısmen örtmüş ama kapı mandalında donmuş bir el izi görüyorsun; sesler kesinlikle kilerden geliyor.',
        gmDers: 'İşte ilk zarın! d20 + yetenek bonusun Zorluk Derecesine (ZD 11) eşit veya büyükse başarılı olursun. Düşük gelse bile hikâye tıkanmaz, sadece daha az ipucuyla ilerlersin.',
        sonraki: 'kiler',
      },
      {
        id: 'hanci-ikna',
        etiket: 'Hancıyı sakinleştirip eski bir söylenti olup olmadığını sor (Karizma · ZD 11)',
        yetenek: 'kar',
        zd: 11,
        basari: 'Hancı derin bir nefes alıp fısıldıyor: "Kış geceleri kilerde ateş sönünce Umacı gelirmiş; parlak ateşten ve demirden korkar!"',
        basarisiz: 'Hancı çok panik halinde ama eline yanan bir çıra tutuşturup "Lütfen kilere in!" diyor.',
        gmDers: 'FRP sadece savaş değildir! Karizma testleriyle NPC\'lerden (oyuncu olmayan karakterlerden) hayat kurtaran ipuçları alabilirsin.',
        sonraki: 'kiler',
      },
      {
        id: 'sessiz-in',
        etiket: 'Hiç vakit kaybetmeden sessizce kiler merdiveninden süzül (Çeviklik · ZD 11)',
        yetenek: 'cev',
        zd: 11,
        basari: 'Tek bir tahta bile gıcırdamadan kilere iniyorsun; karanlık köşedeki gölge seni henüz fark etmedi!',
        basarisiz: 'Üçüncü basamak gıcırdıyor! Aşağıdaki fısıltı bir an duruyor ve iki soluk göz sana dönüyor.',
        gmDers: 'Gizlilik (Çeviklik) atışı sahnenin başlangıç avantajını belirler. Başarılıysan ilk hamle senin olur; yakalansan bile hâlâ seçme şansın var.',
        sonraki: 'kiler',
      },
    ],
  },
  kiler: {
    id: 'kiler',
    baslik: '2. Sahne — Karanlık Kiler ve Umacı',
    metin: 'Kilerin dibinde çırak fıçıların arkasına sinmiş. Karşısında kül rengi, duman gibi dalgalanan bir Umacı var. Sıcak ocağın ışığı buraya ulaşmıyor. Çırağı kurtarmak için nasıl bir yol seçeceksin?',
    gmGiris: 'Bir karşılaşmada (encounter) illa kılıç çekmen gerekmez. Işık, zekâ, korkutma ya da doğrudan hamle — hepsi geçerli FRP çözümleridir.',
    secenekler: [
      {
        id: 'ates-korkut',
        etiket: 'Meşaleyi/büyüyü parlatıp Umacı\'yı geri püskürt (Bilgelik · ZD 12)',
        yetenek: 'bil',
        zd: 12,
        basari: 'Parlak alevler kileri dolduruyor! Umacı tıslayarak havalandırma deliğinden dışarı kaçıyor; çırak yara almadan kurtuluyor.',
        basarisiz: 'Işık onu bir an sendeletiyor ama soğuk bir pençe omzunu sıyırıyor (-2 CP). Yine de çırak fıçıların arasından koşup merdivene çıkıyor!',
        hasarBasarisiz: 2,
        gmDers: 'Başarısız bir zar bile çoğu zaman "bedelli başarı" (biraz can kaybı ama hedefe ulaşma) olarak çözülür; iyi bir GM macerayı tek zarda bitirmez.',
        sonraki: 'kopru',
      },
      {
        id: 'kilic-hamle',
        etiket: 'Öne atılıp çırağı koruyarak doğrudan saldır (Güç · ZD 12)',
        yetenek: 'guc',
        zd: 12,
        basari: 'Sert darben Umacı\'nın gölge bedenini dağıtıyor! Yaratık karanlık bir duman bulutu gibi dağılıp kaçıyor.',
        basarisiz: 'Hamlen fıçıya çarpıyor ve soğuk bir dalga seni geriye itiyor (-3 CP), ama yarattığın kargaşada çırağı kolundan çekip dışarı çıkarıyorsun.',
        hasarBasarisiz: 3,
        gmDers: 'Savaşta saldırı zarın da aynı kuraldır: d20 + bonus, yaratığın Zırh Sınıfına (ZS) eşit veya büyükse isabet edersin!',
        sonraki: 'kopru',
      },
      {
        id: 'fici-tuzak',
        etiket: 'Üst raftaki tuz çuvalını Umacı\'nın üstüne devir (Çeviklik · ZD 11)',
        yetenek: 'cev',
        zd: 11,
        basari: 'Çuval tam üstüne patlıyor! Tuz bulutu içinde körleşen Umacı pencereden kaçarken çırağı güvenle yukarı çıkarıyorsun.',
        basarisiz: 'Tuzun yarısı yere dökülüyor, yaratık seni hafifçe sıyırıyor (-2 CP) ama çırağı alıp kapıyı üstüne kilitlemeyi başarıyorsun.',
        hasarBasarisiz: 2,
        gmDers: 'Çevreyi kullanmak (fıçı, avize, tuz çuvalı) masaüstü FRP\'yi bilgisayar oyunlarından ayıran en eğlenceli şeydir — aklına geleni GM\'e sorabilirsin!',
        sonraki: 'kopru',
      },
    ],
  },
  kopru: {
    id: 'kopru',
    baslik: '3. Sahne — Köprü Başındaki Karakoncolos',
    metin: 'Çırak nefes nefese anlatıyor: "Köprüdeki eski değirmende bir ses beni adımla çağırdı!" Dışarı çıktığında taş köprünün ortasında kürklü, kurnaz bakışlı bir Karakoncolos yolu kesmiş duruyor. "Geçmek isteyen önce benimle bir oyuna girer!" diye gülüyor.',
    gmGiris: 'Final sahnesi! FRP\'de boss karşılaşmaları bile bazen zekâ, bilmece veya diplomasiyle çözülebilir. Karar senin.',
    secenekler: [
      {
        id: 'bilmece',
        etiket: 'Karakoncolos\'un bilmecesini kabul edip gün ışığına kadar oyala (Zekâ · ZD 12)',
        yetenek: 'zek',
        zd: 12,
        basari: 'Üç bilmeceye de kıvrak cevaplar veriyorsun! Doğu ufkunda şafak sökerken Karakoncolos "Bu sefer kazandın yolcu!" deyip dereye atlıyor.',
        basarisiz: 'Son bilmecede takılıyorsun ama tam o sırada hanın horozu ötüyor; Karakoncolos homurdanarak sislerin içinde kayboluyor.',
        gmDers: 'Türk mitolojisindeki Karakoncolos gibi yaratıklar rol yapma (roleplay) için birebirdir; kural kitabı sadece rehberdir, hikâye sizin masanızda yazılır.',
        sonraki: 'son',
      },
      {
        id: 'pazarlik',
        etiket: 'Ona sıcak bir ekmek ve yolun güvenliği için anlaşma teklif et (Karizma · ZD 12)',
        yetenek: 'kar',
        zd: 12,
        basari: 'Karakoncolos kahkaha atıp ekmeği kapıyor: "Kış boyu bu köprüden geçen dostlarına dokunmam!"',
        basarisiz: 'Ekmeği beğenmiyor ama elindeki demir tılsımı görünce suratını asıp köprünün kenarından çekiliyor.',
        gmDers: 'İkna ve pazarlık bir kampanyada kalıcı dostluklar veya ilginç anlaşmalar yaratır — masadaki her karar dünyayı değiştirir.',
        sonraki: 'son',
      },
      {
        id: 'son-hamle',
        etiket: 'Geri adım atma: tüm gücünle köprüyü zorla aç (Güç · ZD 13)',
        yetenek: 'guc',
        zd: 13,
        basari: 'Kararlı duruşun ve sert darben karşısında Karakoncolos köprü korkuluğundan atlayıp karanlığa kaçıyor! Yol açıldı.',
        basarisiz: 'Sert bir boğuşmada biraz hırpalanıyorsun (-2 CP) ama kararlılığın onu şaşırtıyor; şafak ışığıyla birlikte geri çekiliyor.',
        hasarBasarisiz: 2,
        gmDers: 'Tebrikler! Az önce gerçek bir FRP oturumunun 3 temel direğini (Keşif, Sosyal Etkileşim ve Çatışma) bizzat oynadın.',
        sonraki: 'son',
      },
    ],
  },
  son: {
    id: 'son',
    baslik: 'Macera Tamamlandı — Şafak Söktü!',
    metin: 'Tipi dindi, köprü yolu açıldı ve hancı sana minnetle sıcak bir çorba ikram ediyor. İlk 10 dakikalık FRP maceranı tamamladın: artık sahne anlatımı, d20 + bonus, Zorluk Derecesi (ZD) ve yaratıcı çözüm mantığını biliyorsun!',
    gmGiris: 'Gerçek bir masada tek fark, yanında 3–4 arkadaşın ve canlı bir GM olması. Şimdi kendi karakterini kurabilir veya Discord sunucumuzdaki yeni başlayan masalarına oturabilirsin!',
    secenekler: [],
  },
};

export function zarCoz(rol, secim, d20) {
  const bonus = rol?.bonus?.[secim.yetenek] ?? 0;
  const toplam = d20 + bonus;
  const kritik = d20 === 20;
  const felaket = d20 === 1;
  const basarili = kritik || (!felaket && toplam >= secim.zd);
  const hasar = basarili ? 0 : (secim.hasarBasarisiz || 0);
  return {
    d20,
    bonus,
    toplam,
    zd: secim.zd,
    yetenekAd: YETENEK_AD[secim.yetenek] || secim.yetenek,
    basarili,
    kritik,
    felaket,
    hasar,
    sonucMetin: basarili ? secim.basari : secim.basarisiz,
    gmDers: secim.gmDers,
    sonraki: secim.sonraki,
  };
}
