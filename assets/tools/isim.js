// Türkçe isim, han/mekân ve yerleşim üretici (GM ve yazılı RP hazırlığı için).

export const EVRENLER = {
  gokturk: 'Göktürk / Eski Türkçe',
  anadolu: 'Anadolu / Orta Çağ',
  fantezi: 'Klasik Fantezi',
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

const sec = (dizi, rnd) => dizi[Math.floor(rnd() * dizi.length)];

export function uret({ evren = 'anadolu', tur = 'karakter', adet = 6, rnd = Math.random } = {}) {
  const h = HAVUZ[evren] || HAVUZ.anadolu;
  const n = Math.min(12, Math.max(1, Number(adet) || 6));
  const sonuclar = [];
  const gorulen = new Set();

  for (let i = 0; i < n * 4 && sonuclar.length < n; i++) {
    let ad = '';
    let not = '';
    if (tur === 'karakter') {
      ad = `${sec(h.ad, rnd)} (${sec(h.lakap, rnd)})`;
    } else if (tur === 'mekan') {
      ad = `${sec(h.mekanOn, rnd)} ${sec(h.mekanAd, rnd)}`;
      not = sec(ATMOSFER, rnd);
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
