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

// Kültür bazlı fonotaktik hece sentezleyici (binlerce özgün, telaffuz edilebilir isim)
const HECE = {
  gokturk: {
    kalin: [['Al', 'Ay', 'Bo', 'Bu', 'Ka', 'Ku', 'Sa', 'Ta', 'To', 'Tu', 'Ya'], ['par', 'ba', 'ga', 'la', 'ra', 'tu', 'ya'], ['han', 'kan', 'luk', 'rak', 'şad', 'tay', 'tun', 'ya', 'gu']],
    ince: [['Bil', 'Çi', 'De', 'Er', 'Gök', 'İl', 'Kür', 'Se', 'Ti', 'Ül'], ['ge', 'ke', 'le', 'mi', 'ri', 'te'], ['gin', 'kin', 'mir', 'riş', 'sel', 'tekin', 'yüz']],
  },
  anadolu: {
    kalin: [['Ba', 'Ca', 'Da', 'Do', 'Ka', 'Ma', 'Or', 'Sa', 'Ta', 'Ya'], ['ba', 'ha', 'ra', 'su', 'va'], ['han', 'kan', 'lar', 'man', 'ran', 'sun', 'tar']],
    ince: [['Be', 'Ce', 'De', 'E', 'Fe', 'Ge', 'Ke', 'Me', 'Ne', 'Se'], ['de', 'le', 'mi', 'ne', 're', 've'], ['cen', 'den', 'fen', 'ker', 'ler', 'men', 'ren', 'ver']],
  },
  fantezi: {
    bas: ['Al', 'Bel', 'Ca', 'Dar', 'El', 'Fa', 'Gar', 'Hal', 'Ir', 'Jor', 'Ka', 'Lor', 'Mar', 'Nor', 'Or', 'Ren', 'Ser', 'Tor', 'Val', 'Zan'],
    orta: ['a', 'e', 'i', 'o', 'an', 'el', 'ir', 'or', 'en', 'ar'],
    son: ['den', 'ric', 'len', 'mir', 'orn', 'ras', 'sel', 'ten', 'ven', 'win', 'ya', 'ra', 'is', 'on'],
  },
  elf: {
    bas: ['Ae', 'Cae', 'Elo', 'Fae', 'Gal', 'Ili', 'Lae', 'Lir', 'Nae', 'Sae', 'Syl', 'Thae', 'Vae', 'Zeph'],
    orta: ['la', 'li', 'lo', 'ra', 'ri', 'na', 'ni', 'va', 'we'],
    son: ['el', 'en', 'iel', 'ion', 'is', 'las', 'len', 'mir', 'or', 'riel', 'thas', 'wen'],
  },
  cuce: {
    bas: ['Bal', 'Bor', 'Bryn', 'Dain', 'Dor', 'Dur', 'Far', 'Gim', 'Grim', 'Hel', 'Kaz', 'Kil', 'Nor', 'Or', 'Rur', 'Sig', 'Thra', 'Tor', 'Von'],
    orta: ['a', 'i', 'o', 'u', 'ag', 'ar', 'in', 'or', 'ul'],
    son: ['in', 'ir', 'ak', 'ar', 'ek', 'ik', 'im', 'ok', 'or', 'un', 'ur', 'ga', 'rid', 'dal'],
  },
  ork: {
    bas: ['Az', 'Brug', 'Drog', 'Ghor', 'Grish', 'Grom', 'Karg', 'Krag', 'Lur', 'Maz', 'Morg', 'Ruk', 'Shau', 'Thok', 'Ug', 'Vol', 'Zug'],
    orta: ['a', 'o', 'u', 'ag', 'og', 'ug', 'ar', 'or'],
    son: ['g', 'k', 'ak', 'ok', 'uk', 'ash', 'osh', 'ush', 'gor', 'mak', 'nak', 'ruk', 'tha', 'zug'],
  },
  gotik: {
    bas: ['Ala', 'Car', 'Cor', 'Dra', 'Eve', 'Iso', 'Kas', 'Len', 'Mal', 'Mor', 'Or', 'Ser', 'Val', 'Vik', 'Vla', 'Yel'],
    orta: ['a', 'e', 'i', 'o', 'an', 'er', 'il', 'or', 'ov'],
    son: ['ric', 'vus', 'ven', 'par', 'ore', 'kor', 'lov', 'ina', 'tor', 'ena', 'mir', 'drin', 'seth'],
  },
  uzay: {
    bas: ['Ar', 'Bo', 'Ce', 'De', 'E', 'Fı', 'Gü', 'Ha', 'Ka', 'Li', 'Ma', 'Ne', 'O', 'Se', 'Tu', 'U', 'Ve', 'Za'],
    orta: ['da', 'ra', 're', 'ni', 'ri', 'la', 'na', 'sa', 'va', 'ze'],
    son: ['n', 'r', 's', 'x', 'an', 'en', 'in', 'or', 'is', 'ya', 'na', 'ra'],
  },
};

function sentezAd(evren, rnd) {
  const h = HECE[evren] || HECE.fantezi;
  if (h.kalin) {
    const [b, o, s] = rnd() < 0.5 ? h.kalin : h.ince;
    const ortaVar = rnd() < 0.35 ? sec(o, rnd) : '';
    return sec(b, rnd) + ortaVar + sec(s, rnd);
  }
  const ortaVar = rnd() < 0.45 ? sec(h.orta, rnd) : '';
  return sec(h.bas, rnd) + ortaVar + sec(h.son, rnd);
}

export function uret({ evren = 'anadolu', tur = 'karakter', adet = 6, rnd = Math.random } = {}) {
  const h = HAVUZ[evren] || HAVUZ.anadolu;
  const n = Math.min(15, Math.max(1, Number(adet) || 6));
  const sonuclar = [];
  const gorulen = new Set();

  for (let i = 0; i < n * 6 && sonuclar.length < n; i++) {
    let ad = '';
    let not = '';
    if (tur === 'karakter') {
      const isim = rnd() < 0.42 ? sec(h.ad, rnd) : sentezAd(evren, rnd);
      ad = `${isim} (${sec(h.lakap, rnd)})`;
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
      ad = rnd() < 0.55 ? sec(h.yer, rnd) : `${sec(h.mekanOn, rnd)}${sec(['hisar', 'kale', 'pınar', 'vadi', 'köprü', 'liman', 'geçit', 'tepe'], rnd)}`;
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
