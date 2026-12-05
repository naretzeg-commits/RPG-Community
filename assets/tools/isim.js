// Türkçe isim, han/mekân ve yerleşim üretici (GM ve yazılı RP hazırlığı için).

export const EVRENLER = {
  gokturk: 'Göktürk / Eski Türkçe',
  anadolu: 'Anadolu / Orta Çağ',
  fantezi: 'Klasik Fantezi (İnsan)',
  elf: 'Elf / Orman Diyarı',
  cuce: 'Cüce / Dağ Ocakları',
  ork: 'Ork / Yaban Klanı',
  gotik: 'Gotik / Karanlık',
  uzay: 'Bilimkurgu / Koloni',
};

const HAVUZ = {
  gokturk: {
    ad: ['Alparslan', 'Aybüke', 'Bumin', 'Çiçek', 'Demir', 'Erkin', 'Gökçe', 'İlteriş', 'Kaya', 'Kürşad', 'Kutluk', 'Sırma', 'Tigin', 'Tomris', 'Tunga', 'Umay', 'Yabgu', 'Yıldız'],
    lakap: ['Bozkurt', 'Demirbilek', 'Karahan', 'Kızılok', 'Akdoğan', 'Yelkanat', 'Gök gözlü', 'Taşyürek', 'Kırık Yay', 'Bozkır Kurdu'],
    mekanOn: ['Boz', 'Ak', 'Kara', 'Kızıl', 'Gök', 'Demir', 'Altın', 'Söğüt'],
    mekanAd: ['Otağ', 'Kervan Durağı', 'Geçit Hanı', 'Pınar Başı', 'Kartal Yuvası', 'Tuz Hanı', 'Bozkır Çadırı', 'Demirci Ocağı'],
    yer: ['Ötüken Kıyısı', 'Orhun Geçidi', 'Aksu Yaylası', 'Kızılkaya Obası', 'Boztepe Yurdu', 'Söğütlü Vadi', 'Taşköprü', 'Karagöl'],
  },
  anadolu: {
    ad: ['Ahi', 'Aslı', 'Baybars', 'Defne', 'Doğan', 'Ece', 'Eren', 'Gülbahar', 'Hamza', 'İpek', 'Kılıç', 'Lale', 'Mert', 'Nilüfer', 'Orhan', 'Selçuk', 'Tuğba', 'Yusuf'],
    lakap: ['Bakırcı', 'Değirmenci', 'Kervancı', 'Nalbant', 'Taş ustası', 'Kâtip', 'Saka', 'Hancı', 'Okçu', 'Süvari'],
    mekanOn: ['Kırk', 'Eski', 'Yüksek', 'Taş', 'Bakır', 'Gümüş', 'Çınar', 'Kervan'],
    mekanAd: ['Kervansaray', 'Han', 'Bedesten', 'Kahvehane', 'Değirmen', 'Sarnıç', 'Köprübaşı', 'Lonca Konağı'],
    yer: ['Kızılhisar', 'Akpınar', 'Taşköprü', 'Sarıova', 'Gümüşdere', 'Çınarlı', 'Karahanlı', 'Yelkenli Liman'],
  },
  fantezi: {
    ad: ['Alden', 'Bram', 'Cael', 'Daria', 'Elara', 'Fenn', 'Garrick', 'Hilda', 'Ivor', 'Jora', 'Kael', 'Lyra', 'Mira', 'Nolan', 'Orin', 'Sera', 'Toren', 'Vex'],
    lakap: ['Külkanat', 'Gümüşdiş', 'Kuzgun', 'Meşale', 'Demirayak', 'Kızılpelerin', 'Fırtına', 'Gölge', 'Yıldızbakan', 'Kırık Kılıç'],
    mekanOn: ['Kızıl', 'Paslı', 'Gümüş', 'Kör', 'Uykulu', 'Kırık', 'Altın', 'Sisli'],
    mekanAd: ['Fener Hanı', 'Ejderha Kadehi', 'Çapa Meyhanesi', 'Kuzgun Yuvası', 'Kalkanlı Han', 'Kuyu Başı', 'Mühürlü Kapı', 'Sarkaç'],
    yer: ['Sisliman', 'Kuzguntepe', 'Demirgeçit', 'Söğütçay', 'Karanlıkdere', 'Gümüşkale', 'Taşkemer', 'Yelköy'],
  },
  elf: {
    ad: ['Aelar', 'Caelia', 'Elowen', 'Faelar', 'Galin', 'Lia', 'Lirael', 'Naeris', 'Sariel', 'Sylvar', 'Theren', 'Vaela', 'Yelena', 'Zephira'],
    lakap: ['Aydalı', 'Yıldızizi', 'Yaprakfısıltı', 'Gümüşyay', 'Şafakgöz', 'Söğütgölge', 'Rüzgârşarkı', 'Berraksu'],
    mekanOn: ['Ayışığı', 'Gümüş', 'Söğüt', 'Zümrüt', 'Yıldız', 'Kristal', 'Fısıltı', 'Çiy'],
    mekanAd: ['Kemerli Köşk', 'Yaprak Salonu', 'Pınar Bahçesi', 'Kule', 'Gölge Kıyısı', 'Şarkı Avlusu'],
    yer: ['Elenor Korusu', 'Ayvadisi', 'Söğütlü Doruk', 'Gümüşpınar', 'Yıldızsınırı', 'Zümrüt Kıyı'],
  },
  cuce: {
    ad: ['Balin', 'Brynja', 'Dain', 'Duerin', 'Fargrim', 'Helga', 'Kildrak', 'Nori', 'Orsik', 'Rurik', 'Sigrid', 'Thrain', 'Torbera', 'Vondal'],
    lakap: ['Demirsakal', 'Örsdöven', 'Taşyumruk', 'Közgöz', 'Madenkıran', 'Altınçekiç', 'Kayaomuz', 'Tunçkalkan'],
    mekanOn: ['Kızgın', 'Derin', 'Tunç', 'Örs', 'Kömür', 'Altın', 'Granit', 'Dumanlı'],
    mekanAd: ['Örs Meyhanesi', 'Maden Salonu', 'Közlü Ocak', 'Çekiç Hanı', 'Tünel Durağı', 'Kaya Mahzeni'],
    yer: ['Demirgeçit', 'Kazma Kalesi', 'Kızılocak', 'Derinkaya', 'Altındamar', 'Örsvadi'],
  },
  ork: {
    ad: ['Brug', 'Drog', 'Ghorza', 'Grish', 'Karg', 'Lurtz', 'Mazoga', 'Morg', 'Ruk', 'Shautha', 'Thokk', 'Ugluk', 'Vola', 'Zug'],
    lakap: ['Kemikkıran', 'Kızıldiş', 'Demirçene', 'Külavuç', 'Fırtınayara', 'Taşbalta', 'Savaşçığlığı', 'Kargagöz'],
    mekanOn: ['Kırık', 'Kızıl', 'Kül', 'Demir', 'Kemik', 'Sert', 'Kara', 'Vahşi'],
    mekanAd: ['Diş Kampı', 'Ateş Çukuru', 'Balta Durağı', 'Savaş Çadırı', 'Kaya Sığınağı', 'Kül Meydanı'],
    yer: ['Kızıl Bozkır', 'Kırıkdiş Geçidi', 'Külovası', 'Kara Yamaç', 'Demir Uçurum', 'Yaban Vadi'],
  },
  gotik: {
    ad: ['Alaric', 'Carmilla', 'Corvus', 'Draven', 'Evelyn', 'Isolde', 'Kaspar', 'Lenore', 'Malakor', 'Morgana', 'Orlov', 'Seraphina', 'Viktor', 'Yelena'],
    lakap: ['Sisli', 'Kuzgun', 'Kül', 'Gölge', 'Solgun', 'Gecebekçisi', 'Kırık Çan', 'Suskun'],
    mekanOn: ['Solgun', 'Kırık', 'Suskun', 'Kara', 'Sisli', 'Paslı', 'Gece', 'Kül'],
    mekanAd: ['Fener Hanı', 'Çan Kulesi', 'Kuzgun Konağı', 'Mahzen', 'Köprübaşı', 'Mum Odası'],
    yer: ['Sislihisar', 'Kuzgunovası', 'Solgun Liman', 'Kırıkçan Köyü', 'Gecevadisi', 'Kültepe'],
  },
  uzay: {
    ad: ['Arda', 'Bora', 'Ceren', 'Deniz', 'Ege', 'Fırat', 'Güneş', 'Hazar', 'Işık', 'Kaan', 'Lina', 'Maya', 'Nehir', 'Ozan', 'Seda', 'Tuna', 'Uras', 'Zeynep'],
    lakap: ['Sektör-4', 'Valkür', 'Kaptan', 'Kılavuz', 'Teknisyen', 'Gözcü', 'Kaçakçı', 'Arşivci', 'Pilot', 'Mühendis'],
    mekanOn: ['Yörünge', 'Kızıl', 'Sıfır-G', 'Kuzey', 'Derin', 'Buzul', 'Solar', 'Paslı'],
    mekanAd: ['İstasyonu', 'Rıhtımı', 'Kapsül Barı', 'Maden Üssü', 'Aktarma Kapısı', 'Gözlem Kulesi', 'Tersanesi', 'Kargo Hangarı'],
    yer: ['Kepler-9 Kolonisi', 'Vega Rıhtımı', 'Buzul Kemeri', 'Ceres-4 Madeni', 'Kızıl Sınır', 'Tuna Yörüngesi', 'Aydınlık İstasyonu', 'Gölge Sektörü'],
  },
};

const ATMOSFER = [
  'Ocakta sürekli ıslak odun tütüyor; içeride konuşulanlar kapı dışından duyulmuyor.',
  'Duvarlarda eski haritalar ve yarım kalmış borç çeteleleri asılı.',
  'Köşedeki masada iki yabancı harita açmış, kapı her açıldığında susuyor.',
  'İçerisi kalabalık ama herkes tek bir masadan uzak duruyor.',
  'İşletmeci çok soru sormuyor; peşin ödeyene sıcak yemek ve sessiz bir köşe veriyor.',
  'Çatıda rüzgâr uğulduyor; fenerler her esintide gölgeleri uzatıyor.',
];

const SOYLENTI = [
  'Üç gecedir dışarıdaki eski köprüden garip sesler geliyor.',
  'Son kervan vaktinde ulaşmadı; bekçiler aramaya çıkmaya çekiniyor.',
  'Yerel yönetici kayıp bir mühür için sessizce ödül teklif ediyor.',
  'Eski kuyu/depo son yağmurdan sonra çöktü; altından kapalı bir geçit çıktı.',
  'Şehre gelen yeni tüccar normalden çok ucuza nadir eşyalar satıyor.',
  'Halkın bir kısmı yaklaşan şenliği iptal etmek istiyor ama nedenini açıkça söylemiyor.',
];

const LONCA_ON = ['Kızıl', 'Demir', 'Gümüş', 'Suskun', 'Kuzgun', 'Altın', 'Kırık', 'Gölge', 'Şafak', 'Boz'];
const LONCA_AD = ['Fener Loncası', 'Tüccarlar Birliği', 'Kılıç Kardeşliği', 'Arşivciler Cemiyeti', 'Mühür Muhafızları', 'Kervan Yoldaşlığı', 'Yıldız Tarikatı', 'Çekiç Ocağı'];
const LONCA_NOT = [
  'Üyeler birbirini sol bilekteki bakır yüzükten tanır.',
  'Borcunu ödemeyenlere ikinci uyarı yapılmaz.',
  'Şehir meclisinde gizli bir oy hakları olduğu söylenir.',
  'Yalnızca üç kefille yeni üye kabul ederler.',
];
const ESER_ON = ['Şafak', 'Kül', 'Fırtına', 'Ay', 'Demir', 'Kuzgun', 'Bozkır', 'Yıldız', 'Kızıl', 'Suskun'];
const ESER_AD = ['Kılıcı', 'Mızrağı', 'Kalkanı', 'Yüzüğü', 'Feneri', 'Pelerini', 'Kadehi', 'Baltası', 'Yayı', 'Mührü'];
const ESER_NOT = [
  'Karanlıkta kabzası hafifçe ısınır ve tehlikeyi haber verir.',
  'Üzerinde okunamayan eski bir yemin kazılıdır.',
  'İlk sahibinin adını bilmeden tam gücü açılmaz.',
  'Su altında veya yağmurda pas tutmaz, ıslanmaz.',
];

const sec = (dizi, rnd) => dizi[Math.floor(rnd() * dizi.length)];

export function uret({ evren = 'anadolu', tur = 'karakter', adet = 6, rnd = Math.random } = {}) {
  const h = HAVUZ[evren] || HAVUZ.anadolu;
  const n = Math.min(15, Math.max(1, Number(adet) || 6));
  const sonuclar = [];
  const gorulen = new Set();

  for (let i = 0; i < n * 5 && sonuclar.length < n; i++) {
    let ad = '';
    let not = '';
    if (tur === 'karakter') {
      ad = `${sec(h.ad, rnd)} (${sec(h.lakap, rnd)})`;
    } else if (tur === 'mekan') {
      ad = `${sec(h.mekanOn, rnd)} ${sec(h.mekanAd, rnd)}`;
      not = sec(ATMOSFER, rnd);
    } else if (tur === 'lonca') {
      ad = `${sec(LONCA_ON, rnd)} ${sec(LONCA_AD, rnd)}`;
      not = sec(LONCA_NOT, rnd);
    } else if (tur === 'eser') {
      ad = `${sec(ESER_ON, rnd)} ${sec(ESER_AD, rnd)}`;
      not = sec(ESER_NOT, rnd);
    } else {
      ad = sec(h.yer, rnd);
      not = sec(SOYLENTI, rnd);
    }
    if (gorulen.has(ad)) continue;
    gorulen.add(ad);
    sonuclar.push({ ad, not });
  }
  return sonuclar;
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function listeMetin(sonuclar) {
  return sonuclar.map((x) => (x.not ? `- ${x.ad}: ${x.not}` : `- ${x.ad}`)).join('\n');
}
