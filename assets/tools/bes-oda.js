// 5 Odalı Zindan ve Harabe Tasarımcısı — Düğüm Grafı, Kilit/Anahtar Döngüsü ve SVG Harita Motoru.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ZINDAN_TEMALARI = [
  'Mühürlü Kurgan',
  'Batık Sarnıç',
  'Eski Dağ Madeni',
  'Terk Edilmiş Kale',
  'Gömülü Rasathane',
  'Tuzlu Yeraltı Limanı',
];

export const TOPOLOJILER = {
  dongu: {
    id: 'dongu',
    ad: 'Döngülü Kısayol (Jaquaysed)',
    aciklama: 'Ana rota üzerinde ilerlerken 5. odadan 1. odaya gizli çıkış ve 2→4 arası kilitli yan kapı açılır.',
    dugumKonum: [
      { id: 1, x: 75, y: 120, kisa: '1. Giriş' },
      { id: 2, x: 215, y: 60, kisa: '2. Bulmaca' },
      { id: 3, x: 355, y: 60, kisa: '3. Dönüm' },
      { id: 4, x: 485, y: 130, kisa: '4. Zirve' },
      { id: 5, x: 280, y: 205, kisa: '5. Ödül' },
    ],
    baglantilar: [
      { kimden: 1, kime: 2, tur: 'ana', etiket: 'Ana koridor' },
      { kimden: 2, kime: 3, tur: 'ana', etiket: 'İç geçit' },
      { kimden: 3, kime: 4, tur: 'kilitli', etiket: 'Mühürlü kapı' },
      { kimden: 4, kime: 5, tur: 'ana', etiket: 'Hazine kapısı' },
      { kimden: 5, kime: 1, tur: 'gizli', etiket: 'Gizli kaçış tüneli' },
      { kimden: 2, kime: 4, tur: 'kisayol', etiket: 'Yan mazgal / pusu hattı' },
    ],
    anahtarOda: 2,
    kilitOda: 4,
  },
  catalli: {
    id: 'catalli',
    ad: 'Çatallı Keşif',
    aciklama: 'Girişten iki ayrı kol ayrılır; biri anahtarı/ipucunu taşır, diğeri sürpriz tehlikeyi ve gizli geçidi saklar.',
    dugumKonum: [
      { id: 1, x: 75, y: 130, kisa: '1. Giriş' },
      { id: 2, x: 225, y: 55, kisa: '2. Bulmaca' },
      { id: 3, x: 225, y: 205, kisa: '3. Dönüm' },
      { id: 4, x: 390, y: 130, kisa: '4. Zirve' },
      { id: 5, x: 525, y: 130, kisa: '5. Ödül' },
    ],
    baglantilar: [
      { kimden: 1, kime: 2, tur: 'ana', etiket: 'Kuzey kolu' },
      { kimden: 1, kime: 3, tur: 'ana', etiket: 'Güney kolu' },
      { kimden: 2, kime: 4, tur: 'kilitli', etiket: 'Kilitli geçit' },
      { kimden: 3, kime: 4, tur: 'ana', etiket: 'Çökmüş kemer' },
      { kimden: 4, kime: 5, tur: 'ana', etiket: 'İç mahzen' },
      { kimden: 3, kime: 5, tur: 'gizli', etiket: 'Gizli havalandırma' },
    ],
    anahtarOda: 2,
    kilitOda: 4,
  },
  merkez: {
    id: 'merkez',
    ad: 'Merkezî Avlu (Hub)',
    aciklama: '2. oda tüm kanatlara açılan merkez salonudur; grup hangi odaya önce gireceğini kendisi seçer.',
    dugumKonum: [
      { id: 1, x: 75, y: 130, kisa: '1. Giriş' },
      { id: 2, x: 250, y: 130, kisa: '2. Merkez' },
      { id: 3, x: 250, y: 40, kisa: '3. Dönüm' },
      { id: 4, x: 430, y: 130, kisa: '4. Zirve' },
      { id: 5, x: 430, y: 215, kisa: '5. Ödül' },
    ],
    baglantilar: [
      { kimden: 1, kime: 2, tur: 'ana', etiket: 'Giriş kapısı' },
      { kimden: 2, kime: 3, tur: 'ana', etiket: 'Yan galeri' },
      { kimden: 2, kime: 4, tur: 'kilitli', etiket: 'Mühürlü salon' },
      { kimden: 4, kime: 5, tur: 'ana', etiket: 'Kasa odası' },
      { kimden: 3, kime: 4, tur: 'kisayol', etiket: 'Üst balkon geçidi' },
      { kimden: 2, kime: 5, tur: 'gizli', etiket: 'Gizli duvar kapağı' },
    ],
    anahtarOda: 3,
    kilitOda: 4,
  },
  dikey: {
    id: 'dikey',
    ad: 'Dikey Katmanlı Derinlik',
    aciklama: 'Üst kattan alt mahzenlere inen kademeli yapı; dikey kuyu ile 2. odadan 4. odaya riskli iniş yapılabilir.',
    dugumKonum: [
      { id: 1, x: 95, y: 45, kisa: '1. Üst Giriş' },
      { id: 2, x: 265, y: 45, kisa: '2. Orta Kat' },
      { id: 3, x: 455, y: 95, kisa: '3. Ara Geçit' },
      { id: 4, x: 265, y: 185, kisa: '4. Dip Salon' },
      { id: 5, x: 475, y: 205, kisa: '5. Derin Kasa' },
    ],
    baglantilar: [
      { kimden: 1, kime: 2, tur: 'ana', etiket: 'Taş merdiven' },
      { kimden: 2, kime: 3, tur: 'ana', etiket: 'Spiral iniş' },
      { kimden: 3, kime: 4, tur: 'kilitli', etiket: 'Demir ızgara' },
      { kimden: 4, kime: 5, tur: 'ana', etiket: 'Dip kemer' },
      { kimden: 2, kime: 4, tur: 'kisayol', etiket: 'Halatla kuyu inişi' },
      { kimden: 5, kime: 1, tur: 'gizli', etiket: 'Eski su gideri' },
    ],
    anahtarOda: 3,
    kilitOda: 4,
  },
};

export const KADEMELER = {
  1: { ad: '1–4. Seviye (Yerel Tehdit)', zd: 12, cr: '1–3', altin: 180 },
  2: { ad: '5–10. Seviye (Bölgesel Tehlike)', zd: 15, cr: '4–7', altin: 650 },
  3: { ad: '11–16. Seviye (Destansı Derinlik)', zd: 18, cr: '8–12', altin: 2200 },
};

const TEMA_HAVUZ = {
  'Mühürlü Kurgan': {
    anahtarlar: [
      { anahtar: 'Tunç Rüzgâr Mührü', kilit: 'Dört yönlü taş sürgü kapısı', cozum: 'Mühür kapıdaki oyuğa oturunca taş ağırlıklar iner ve zehirli gaz kanalı kapanır.' },
      { anahtar: 'Kemik Kaval', kilit: 'Yankılı mezar kapısı', cozum: 'Doğru perde çalındığında lahit muhafızının uyanışı bir tur gecikir.' },
    ],
    oda1: [
      'Çökmüş taş kapının ardında iki İtbarak nöbettedir; yan havalandırma yarığından gizlice (ZD {zd} Gizlilik) sızılabilir.',
      'Yosun tutmuş giriş merdiveninde kırık sancaklar ve nöbet tutan üç iskelet okçu vardır; rüzgâr yönü sesleri bastırır.',
    ],
    oda2: [
      'Dört rüzgâr yönünü gösteren dönen taş sütunlar; doğru sıralama (ZD {zd} Tarih/Doğa) gizli nişi açar, yanlış deneme soğuk hava akımı tetikler.',
      'Duvar freskleri eski bir beyin yeminini anlatır; eksik üç harfi tamamlamak (ZD {zd} Araştırma) anahtar bölmesini serbest bırakır.',
    ],
    oda3: [
      'İç koridor daha önce giren mezar hırsızlarının kurduğu alarm teliyle doludur; hırsızlardan biri yaralı halde saklanıp bilgi karşılığı çıkış ister.',
      'Zemin çöküntüsünün altında sahte bir lahit bulunur; gerçek mezar odasına giden geçit duvar halısının arkasına gizlenmiştir.',
    ],
    oda4: [
      'Merkez lahitte uyanmış bir Körmös (Zorluk {cr}), çalınan demir kemeri geri ister (savaş veya kemeri iade ederek ZD {zd2} İkna).',
      'Karanlık kubbe altında iki kemik muhafızla birlikte yükselen Kurgan Beyi (Zorluk {cr}), meşale ışığında zayıflar.',
    ],
    oda5: [
      '+1 Gümüş Hançer, {altin} altın değerinde eski sikkeler ve bölgedeki ikinci kurganı gösteren kazınmış bronz harita.',
      'Rüzgâr Mühürlü Yüzük, {altin} altın ve yerel beyin soyunu sarsacak eski bir antlaşma tableti.',
    ],
  },
  'Batık Sarnıç': {
    anahtarlar: [
      { anahtar: 'Üç Dişli Bronz Vana Kolu', kilit: 'Su basıncıyla kilitli kemer kapısı', cozum: 'Vana kolu su seviyesini bel hizasına indirir; batık geçit yürünür hale gelir.' },
      { anahtar: 'Mühürlü Balıkçı Feneri', kilit: 'Yosunlu demir ızgara', cozum: 'Fenerin mavi alevi sudaki görünmez sülük sürüsünü dağıtır ve mandalı gösterir.' },
    ],
    oda1: [
      'Kaygan taş merdivenlerin dibinde su seviyesini tutan eski kapak ve pusuda bir Ahuizotl; meşale ışığı suda parlar.',
      'Çatlamış kemerden sızan dere suyu sesi konuşmaları örter; sütun dibinde iki bataklık kurbağası pusudadır.',
    ],
    oda2: [
      'Üç bronz vana su seviyesini ayarlar; doğru iki vana açılırsa batık geçit yürünür hale gelir (ZD {zd} Araştırma).',
      'Su üstünde yüzen kilitli taş sal; halat makaralarını dengelemek (ZD {zd} Atletizm/El Çabukluğu) karşı kıyıya ulaşmayı sağlar.',
    ],
    oda3: [
      'Sular çekilince duvarlardaki eski yazıtlardan sarnıcın aslında kasaba altındaki gizli bir kaçış tüneli olduğu anlaşılır.',
      'Kuru bir kemer altında kaçakçıların bıraktığı su geçirmez sandık ve taze ayak izleri bulunur; biri sizden önce inmiş.',
    ],
    oda4: [
      'Ana kemerde bölgenin koruyucusu bir Su İyesi (Zorluk {cr}) veya iki dev su yaratığı yolu keser; su akıntısı her tur karakterleri iter.',
      'Sütunlu havuzun ortasında yuva yapmış bir Batık Golem (Zorluk {cr}), sadece yıldırım veya ezici darbelere tam yanıt verir.',
    ],
    oda5: [
      'Suda Nefes İksiri, {altin} altın ve kasaba meclisinde gizli bir rüşveti kanıtlayan mühürlü kutu.',
      'Su Geçirmez Pelerin, {altin} altın değerinde inci ve şehrin eski su kanallarının eksiksiz planı.',
    ],
  },
  'Eski Dağ Madeni': {
    anahtarlar: [
      { anahtar: 'Demir Ray Makası Kolu', kilit: 'Kilitli vagon barikatı', cozum: 'Makas kolu vagonu yan hatta çevirerek ana damar kapısını açar.' },
      { anahtar: 'Ustabaşı Pirinç Anahtarı', kilit: 'Barut deposu ve derin galeri kapısı', cozum: 'Kapı zorlanmadan açılır; aksi halde tavan döküntüsü tetiklenir.' },
    ],
    oda1: [
      'Raylı vagon girişinde taş döküntüsü ve karanlıkta bekleyen bir Umacı ile iki mağara kurdu; vagon freni bozuk.',
      'Çürük destek kirişleri altında eski maden ocağı bekçisinin not defteri ve tetikte iki kaya sürüngeni vardır.',
    ],
    oda2: [
      'Çürük ahşap köprü ve eski makara sistemi; ağır zırhlı karakterler için halat/ağırlık dengelemesi gerekir (ZD {zd} Atletizm).',
      'Zehirli gaz sızan havalandırma bacaları; üç kapağı doğru sırayla kapatmak (ZD {zd} Doğa/Araştırma) havayı temizler.',
    ],
    oda3: [
      'Maden galerisi aniden doğal bir kristal mağaraya açılır; yankı yüzünden yüksek ses tavandan taş düşürür (ZD {zd} ÇEV kurtarması).',
      'Eski madencilerin kilitlediği yemekhanede hâlâ çalışan bir yağ lambası ve duvara kazınmış "Aşağıdaki ışığa bakma" uyarısı vardır.',
    ],
    oda4: [
      'Derin damarda bir Camazotz (Zorluk {cr}) meşaleleri söndürerek karanlıkta saldırır; kristal sütunlar siper sağlar.',
      'Eritme fırınının önünde uyanmış bir Cevher Elementali (Zorluk {cr}), sıcak cüruf havuzundan güç alır.',
    ],
    oda5: [
      '{altin} altın değerinde ham gümüş cevheri, Kapaklı Fener ve antik bir maden ruhsatı.',
      '+1 Madenci Kazması, {altin} altın değerinde kesilmemiş yakut ve dağın öte yüzüne açılan gizli geçit haritası.',
    ],
  },
  'Terk Edilmiş Kale': {
    anahtarlar: [
      { anahtar: 'Üçlü Hanedan Mührü', kilit: 'Kule mahzeni demir kapısı', cozum: 'Kalkan armaları doğru kronolojiyle dizilince gizli sürgü geri çekilir.' },
      { anahtar: 'Nöbetçi Kulesi Zincir Anahtarı', kilit: 'Asma köprü ve iç avlu kapısı', cozum: 'Zincir dişlisi serbest kalır; savunma mazgalları devre dışı bırakılır.' },
    ],
    oda1: [
      'Paslı asma köprü ve kule mazgalından gözetleyen iki haydut gözcüsü; fırtına görüş mesafesini 18 metreye düşürür.',
      'Yıkık dış sur kapısında devrilmiş mancınık ve pusuya yatmış üç paralı asker bekler.',
    ],
    oda2: [
      'Avludaki güneş saati ve üç arma kalkanı; eski hanedan sırasına göre dizilince mahzen kapağı açılır (ZD {zd} Tarih).',
      'Eski şövalye salonunda sesli yankı veren taş karolar; doğru taşlara basmak (ZD {zd} Algı/Akrobasi) ok tuzağını susturur.',
    ],
    oda3: [
      'Haydutların rehin tuttuğu kervan kâtibi, kalede geceleri gerçek bir ruhun dolaştığını ve haydutların da korktuğunu mırıldanır.',
      'Silah deposu sandıklarının altında kalenin eski sahibine ait gizli bir günlük ve kuleye çıkan dar merdiven keşfedilir.',
    ],
    oda4: [
      'Kule tepesinde bir Dullahan (Zorluk {cr}) veya Karakoncolos fırtına altında grubu sınar; rüzgâr menzilli atışları zorlaştırır.',
      'Büyük kabul salonunda kırık tahtın önünde nöbet tutan Zırhlı Hortlak (Zorluk {cr}) ve iki gölge tazısı saldırır.',
    ],
    oda5: [
      'Koruma Pelerini (+1 ZS/kurtarma), {altin} altın ve komşu beyliğin gizli antlaşma belgesi.',
      '+1 Kalkan, {altin} altın ve bölgedeki kayıp mirasçının gerçek kimliğini gösteren mühürlü ferman.',
    ],
  },
  'Gömülü Rasathane': {
    anahtarlar: [
      { anahtar: 'Pirinç Usturlap Diski', kilit: 'Yıldız kilitli kubbe kapısı', cozum: 'Disk mercek yuvasına yerleşince ay ışığı doğru aynaya düşer ve kapı açılır.' },
    ],
    oda1: [
      'Kumla yarı örtülü pirinç kapı ve güneş ışığını yansıtan aynalar; girişte iki taş otomaton nöbettedir.',
    ],
    oda2: [
      'Üç dönen gök küresi; mevsim takım yıldızlarını hizalamak (ZD {zd} Arkana/Doğa) usturlap diskini serbest bırakır.',
    ],
    oda3: [
      'Kütüphane rafının ardında zamanın yavaş aktığı bir cep oda bulunur; içerideki eski gözlemci hâlâ aynı geceyi yaşadığını sanır.',
    ],
    oda4: [
      'Kırık kubbe altında yıldız tozuyla beslenen bir Göksel Nöbetçi (Zorluk {cr}) her iki turda ışık patlaması yayar.',
    ],
    oda5: [
      'Yıldız Haritası Parşömeni (2. seviye büyü), {altin} altın değerinde göktaşı demiri ve yaklaşan tutulmanın gerçek anlamı.',
    ],
  },
  'Tuzlu Yeraltı Limanı': {
    anahtarlar: [
      { anahtar: 'Kaptan İskelesi Pirinç Düdüğü', kilit: 'Zincirli liman bariyeri', cozum: 'Üç kısa üfleme makarayı yöneten kör fenerciye işaret verir ve zincir iner.' },
    ],
    oda1: [
      'Gelgit mağarasının ağzında çürümüş iskele ve iki korsan gözcüsü; sular iki saat içinde yükselecektir.',
    ],
    oda2: [
      'Kör fenercinin kulübesi; onunla pazarlık (ZD {zd} İkna/Aldatma) veya gizli defterini okuma liman bariyerinin şifresini verir.',
    ],
    oda3: [
      'Demirli kadırganın ambarında ganimet değil, kaçırılmış bir tüccar ailesi ve su alan gizli bir delik vardır.',
    ],
    oda4: [
      'Ana rıhtımda Korsan Kaptanı ve Deniz İblisi müttefiki (Zorluk {cr}) halatlarla donatılmış platformlarda savaşır.',
    ],
    oda5: [
      'Pusula Tılsımı (yön bulmada avantaj), {altin} altın değerinde baharat/sikke ve sahil garnizonundaki hainin adı.',
    ],
  },
};

function sec(dizi, tohum) {
  return dizi[Math.abs(tohum) % dizi.length];
}

function sablonDoldur(metin, k) {
  return metin
    .replaceAll('{zd}', String(k.zd))
    .replaceAll('{zd2}', String(k.zd + 2))
    .replaceAll('{cr}', k.cr)
    .replaceAll('{altin}', String(k.altin));
}

// Kilit/Anahtar çözülebilirlik doğrulaması (BFS): 1. odadan kilitli kenarı geçmeden anahtar odasına ulaşılabilmeli.
export function kilitDogrula(baglantilar, anahtarOda, kilitOda) {
  const gez = (kilitAcik) => {
    const gorulen = new Set([1]);
    const kuyruk = [1];
    while (kuyruk.length) {
      const u = kuyruk.shift();
      for (const b of baglantilar) {
        if (!kilitAcik && b.tur === 'kilitli') continue;
        const v = b.kimden === u ? b.kime : (b.kime === u ? b.kimden : null);
        if (v && !gorulen.has(v)) {
          gorulen.add(v);
          kuyruk.push(v);
        }
      }
    }
    return gorulen;
  };
  const kilitsiz = gez(false);
  const kilitliAcik = gez(true);
  return {
    anahtarErisilebilir: kilitsiz.has(anahtarOda),
    kilitSonrasiTam: kilitliAcik.has(kilitOda) && kilitliAcik.has(5),
    cozulebilir: kilitsiz.has(anahtarOda) && kilitliAcik.has(kilitOda) && kilitliAcik.has(5),
  };
}

export function besOdaUret(tema = ZINDAN_TEMALARI[0], { topoloji = 'dongu', kademe = 1, tohum = 0 } = {}) {
  const seciliTema = TEMA_HAVUZ[tema] ? tema : ZINDAN_TEMALARI[0];
  const havuz = TEMA_HAVUZ[seciliTema];
  const topo = TOPOLOJILER[topoloji] || TOPOLOJILER.dongu;
  const kad = KADEMELER[kademe] || KADEMELER[1];
  const t = Math.abs(Math.floor(Number(tohum) || 0));
  const kilitBilgi = sec(havuz.anahtarlar, t);

  const oda1 = sablonDoldur(sec(havuz.oda1, t), kad);
  const oda2 = sablonDoldur(sec(havuz.oda2, t + 1), kad);
  const oda3 = sablonDoldur(sec(havuz.oda3, t + 2), kad);
  const oda4 = sablonDoldur(sec(havuz.oda4, t + 3), kad);
  const oda5 = sablonDoldur(sec(havuz.oda5, t + 4), kad);

  const dugumler = topo.dugumKonum.map((d) => ({
    ...d,
    anahtarVar: d.id === topo.anahtarOda,
    kilitliHedef: d.id === topo.kilitOda,
  }));
  const dogrulama = kilitDogrula(topo.baglantilar, topo.anahtarOda, topo.kilitOda);

  return {
    ad: seciliTema,
    tema: seciliTema,
    topoloji: topo.id,
    topolojiAd: topo.ad,
    topolojiAciklama: topo.aciklama,
    kademe: Number(kademe) || 1,
    kademeAd: kad.ad,
    zd: kad.zd,
    cr: kad.cr,
    oda1,
    oda2,
    oda3,
    oda4,
    oda5,
    dugumler,
    baglantilar: topo.baglantilar,
    kilitDongusu: {
      anahtar: kilitBilgi.anahtar,
      anahtarOda: topo.anahtarOda,
      kilit: kilitBilgi.kilit,
      kilitOda: topo.kilitOda,
      cozum: kilitBilgi.cozum,
      cozulebilir: dogrulama.cozulebilir,
    },
  };
}

export function besOdaHaritaSvg(z) {
  const dugumler = z.dugumler || TOPOLOJILER.dongu.dugumKonum.map((d) => ({ ...d, anahtarVar: d.id === 2, kilitliHedef: d.id === 4 }));
  const baglantilar = z.baglantilar || TOPOLOJILER.dongu.baglantilar;
  const harita = new Map(dugumler.map((d) => [d.id, d]));

  const kenarlar = baglantilar.map((b) => {
    const a = harita.get(b.kimden);
    const c = harita.get(b.kime);
    if (!a || !c) return '';
    const mx = (a.x + c.x) / 2;
    const my = (a.y + c.y) / 2;
    const renk = b.tur === 'kilitli' ? '#f59e0b' : b.tur === 'gizli' ? '#14b8a6' : b.tur === 'kisayol' ? '#a855f7' : '#e4002b';
    const dash = b.tur === 'gizli' ? '6 4' : b.tur === 'kisayol' ? '3 3' : '';
    const rozet = b.tur === 'kilitli' ? '🔒' : b.tur === 'gizli' ? '?' : b.tur === 'kisayol' ? '⚡' : '';
    return `<g>
      <line x1="${a.x}" y1="${a.y}" x2="${c.x}" y2="${c.y}" stroke="${renk}" stroke-width="${b.tur === 'ana' ? 3 : 2.2}" ${dash ? `stroke-dasharray="${dash}"` : ''} opacity=".9"/>
      ${rozet ? `<circle cx="${mx}" cy="${my}" r="10" fill="#18181b" stroke="${renk}" stroke-width="1.5"/><text x="${mx}" y="${my + 3.5}" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">${rozet}</text>` : ''}
    </g>`;
  }).join('');

  const odalar = dugumler.map((d) => {
    const zirve = d.id === 4;
    const dolgu = zirve ? 'rgba(228,0,43,.22)' : d.anahtarVar ? 'rgba(245,158,11,.16)' : 'rgba(148,163,184,.14)';
    const kenar = zirve ? '#e4002b' : d.anahtarVar ? '#f59e0b' : 'rgba(148,163,184,.65)';
    const etiket = d.anahtarVar ? '🗝 Anahtar' : zirve ? '⚔ Zirve' : d.id === 1 ? '▶ Giriş' : d.id === 5 ? '★ Ödül' : '◆ Sahne';
    return `<g>
      <rect x="${d.x - 52}" y="${d.y - 24}" width="104" height="48" rx="9" fill="${dolgu}" stroke="${kenar}" stroke-width="${zirve ? 2 : 1.5}"/>
      <text x="${d.x}" y="${d.y - 4}" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">${esc(d.kisa)}</text>
      <text x="${d.x}" y="${d.y + 13}" text-anchor="middle" fill="currentColor" opacity=".78" font-size="9.5">${etiket}</text>
    </g>`;
  }).join('');

  return `<svg class="bo-harita" viewBox="0 0 600 265" role="img" aria-label="${esc(z.ad)} düğüm grafı ve kilit-anahtar haritası">
  <defs>
    <pattern id="bo-grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" stroke-width=".4" opacity=".12"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="600" height="240" rx="12" fill="url(#bo-grid)" stroke="currentColor" stroke-opacity=".18"/>
  <g transform="translate(566,26)" opacity=".7">
    <circle cx="0" cy="0" r="14" fill="none" stroke="currentColor" stroke-width="1"/>
    <path d="M0,-11 L3,0 L0,-2 L-3,0 Z" fill="#e4002b"/>
    <text x="0" y="-15" text-anchor="middle" fill="currentColor" font-size="8" font-weight="700">K</text>
  </g>
  ${kenarlar}
  ${odalar}
  <g transform="translate(8,256)" font-size="10" fill="currentColor" opacity=".82">
    <line x1="0" y1="-3" x2="18" y2="-3" stroke="#e4002b" stroke-width="3"/><text x="23" y="0">Ana rota</text>
    <line x1="88" y1="-3" x2="106" y2="-3" stroke="#f59e0b" stroke-width="2.4"/><text x="111" y="0">Kilitli (🔒)</text>
    <line x1="184" y1="-3" x2="202" y2="-3" stroke="#14b8a6" stroke-width="2.2" stroke-dasharray="5 3"/><text x="207" y="0">Gizli geçit (?)</text>
    <line x1="296" y1="-3" x2="314" y2="-3" stroke="#a855f7" stroke-width="2.2" stroke-dasharray="3 3"/><text x="319" y="0">Kısayol (⚡)</text>
  </g>
</svg>`;
}

export function besOdaMetin(z) {
  const k = z.kilitDongusu;
  const satirlar = [
    `# 5 Odalı Zindan — ${z.ad}`,
    z.topolojiAd ? `Topoloji: ${z.topolojiAd} · Kademe: ${z.kademeAd || '1–4. Seviye'}` : '',
    '',
    `## 1. Giriş ve Muhafız\n${z.oda1}`,
    `## 2. Bulmaca veya Rol Yapma\n${z.oda2}`,
    `## 3. Dönüm Noktası / Yanılsama\n${z.oda3}`,
    `## 4. Zirve Çatışması\n${z.oda4}`,
    `## 5. Ödül ve Yeni Sır\n${z.oda5}`,
  ].filter((x) => x !== '');
  if (k) {
    satirlar.push(
      '',
      `## Kilit & Anahtar Döngüsü\n- Anahtar: **${k.anahtar}** (${k.anahtarOda}. odada)\n- Kilit: **${k.kilit}** (${k.kilitOda}. oda girişinde)\n- Etki: ${k.cozum}`,
    );
  }
  return satirlar.join('\n\n');
}

export function besOdaHtml(z) {
  const k = z.kilitDongusu;
  const kilitHtml = k ? `<div class="bo-kilit-kutu">
    <h3>Kilit &amp; Anahtar Döngüsü ${k.cozulebilir ? '<span class="bo-ok">✓ Çözülebilir Graf</span>' : ''}</h3>
    <p><b>Anahtar (${k.anahtarOda}. Oda):</b> ${esc(k.anahtar)} · <b>Kilit (${k.kilitOda}. Oda):</b> ${esc(k.kilit)}</p>
    <p class="t-small muted" style="margin:4px 0 0;">${esc(k.cozum)}</p>
  </div>` : '';
  return `<article class="rapor bo-rapor">
<h1>${esc(z.ad)} <small>(5 Odalı Zindan)</small></h1>
${z.topolojiAd ? `<p class="t-small muted" style="margin:-6px 0 12px;"><b>Topoloji:</b> ${esc(z.topolojiAd)} · <b>Kademe:</b> ${esc(z.kademeAd || '1–4. Seviye')}</p>` : ''}
${besOdaHaritaSvg(z)}
${kilitHtml}
<h2>1. Giriş ve Muhafız</h2><p>${esc(z.oda1)}</p>
<h2>2. Bulmaca veya Rol Yapma</h2><p>${esc(z.oda2)}</p>
<h2>3. Dönüm Noktası / Yanılsama</h2><p>${esc(z.oda3)}</p>
<h2>4. Zirve Çatışması</h2><p>${esc(z.oda4)}</p>
<h2>5. Ödül ve Yeni Sır</h2><p>${esc(z.oda5)}</p>
</article>`;
}
