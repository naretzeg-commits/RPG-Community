// Anadolu ve Bozkır Yolculuk Olayları Üretici (4 arazi x 4 mevsim).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ARAZILER = ['Bozkır ve Yayla', 'Dağ Geçidi', 'Orman ve Vadi', 'Kıyı ve Deniz'];
export const MEVSIMLER = ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'];

const OLAYLAR = {
  'Bozkır ve Yayla': [
    { baslik: 'Terk edilmiş kervansaray', sahne: 'Yol kenarında kapısı aralık eski bir taş han. Avluda hâlâ ılık bir ocak külleri ve unutulmuş bir demir çan var.', secenek: 'İz sür (ZD 12 Hayatta Kalma) ya da geceyi içeride geçir.' },
    { baslik: 'Yörük obasının uyarısı', sahne: 'Üç çoban, koyunların iki gecedir eski kurgan yönüne gitmeyi reddettiğini anlatır. Karşılığında taze ayran ve yol tarifi verirler.', secenek: 'Kurgandan dolaş (+1 gün) veya meraktan yaklaş.' },
    { baslik: 'Tuz kervanı mola yeri', sahne: 'On katırlı tuz kervanı kırık tekerlek yüzünden durmuş. Kervanbaşı yardım edene bir sonraki kasabada bedava konaklama sözü verir.', secenek: 'Tamire yardım et (ZD 11 Zanaat/Güç) ya da ticaret yap.' },
    { baslik: 'Rüzgârın getirdiği ıslık', sahne: 'Ufukta toz hortumu belirir; rüzgâr eski bir taş anıtın deliklerinden geçerek insan sesini andıran bir uğultu çıkarır.', secenek: 'Sığınak bul (ZD 12 Hayatta Kalma) veya anıtı incele.' },
  ],
  'Dağ Geçidi': [
    { baslik: 'Çökmüş taş köprü', sahne: 'Kanyonu aşan kemer köprünün orta taşı kaymış; altından hızlı bir dağ çayı akıyor.', secenek: 'Halatla geçiş kur (ZD 12 Atletizm) veya yarım günlük yan patikayı dene.' },
    { baslik: 'Sınır gözcüsü kulesi', sahne: 'Terk edilmiş sanılan taş kuleden ince bir duman yükseliyor. Yaşlı bir keşiş ya da eski bir bekçi geçitten geçenlerden haber topluyor.', secenek: 'Bilgi takası yap (ZD 11 İkna) veya gizlice geç.' },
    { baslik: 'Taş yığını işareti', sahne: 'Patikanın iki yanına yeni dizilmiş yedi küçük taş yığını. Bölgede bu, "ileride tehlike var" anlamına gelir.', secenek: 'Pusu izi ara (ZD 13 Algı) ya da temkinli ilerle.' },
    { baslik: 'Mağara ağzında soğuk rüzgâr', sahne: 'Kayalık yamaçta rüzgârı içeri çeken dar bir yarık. Girişte paslı bir fener asılı.', secenek: 'Gece fırtınasından korunmak için gir veya işaretle ve geç.' },
  ],
  'Orman ve Vadi': [
    { baslik: 'Ağaç kovuğunda adak', sahne: 'Yaşlı bir meşenin kovuğuna temiz bezler bağlanmış ve küçük bir bakır tas bırakılmış.', secenek: 'Saygı gösterip geç ya da Doğa/Din (ZD 12) ile anlamını çöz.' },
    { baslik: 'Oduncu kampı', sahne: 'Üç oduncu baltalarını bırakıp sessizce dinleniyor; dere kenarında insan boyunda tuhaf ayak izleri gördüklerini söylüyorlar.', secenek: 'İzleri incele (ZD 12 Doğa) veya kampı paylaş.' },
    { baslik: 'Sisli dere geçidi', sahne: 'Vadinin tabanını kaplayan yoğun sis yüzünden görüş 6 metreye düşer. Karşı kıyıdan hafif bir çıngırak sesi gelir.', secenek: 'Sese doğru seslen veya sessizce sığ geçit ara.' },
    { baslik: 'Yıkık değirmen', sahne: 'Çarkı hâlâ dönen ama sahibi ortada olmayan bir su değirmeni. Un çuvallarının arasında mühürlü bir mektup durur.', secenek: 'Mektubu al ya da sahibini bekle.' },
  ],
  'Kıyı ve Deniz': [
    { baslik: 'Karaya vurmuş sandık', sahne: 'Sabah gelgiti yosunlu bir sedir sandığı kumsala atmış. Kilidi paslı ama kapağında bilinmeyen bir liman mührü var.', secenek: 'Kilidi aç (ZD 12 El Çabukluğu) veya yakın limana bildir.' },
    { baslik: 'Fener bekçisinin işareti', sahne: 'Kayalık burundaki fener gündüz vakti iki kez yanıp söner: denizciler arasında bu, yardım veya uyarı çağrısıdır.', secenek: 'Kayalıklara tırman ya da tekneyle yanaş.' },
    { baslik: 'Balıkçıların fısıltısı', sahne: 'Ağlarını onaran balıkçılar, son üç gecedir açıkta fener gibi parlayan bir gölge gördüklerini ve o koya girmediklerini anlatır.', secenek: 'Koya yönel veya haritada işaretle.' },
    { baslik: 'Tuzlu mağara', sahne: 'Sular çekilince ortaya çıkan kıyı mağarasında eski bir gemi enkazının kaburgaları görünür.', secenek: 'Sular yükselmeden (1 saat) hızla ara.' },
  ],
};

const MEVSIM_ETKISI = {
  'İlkbahar': 'Eriyen karlar ve bahar yağmuru yüzünden zemin çamurlu; dereler normalden hızlı akar.',
  'Yaz': 'Öğle sıcağı su tüketimini artırır; gölge ve kuyu bulmak yolculuğun ritmini belirler.',
  'Sonbahar': 'Erken çöken sis ve sert rüzgâr görüşü azaltır; yapraklar izleri örter.',
  'Kış': 'Dondurucu ayaz ve erken karanlık ateş yakmayı zorunlu kılar; açıkta konaklamak Dayanıklılık testi (ZD 12) gerektirebilir.',
};

const HAVA = ['Açık ve durgun', 'Parçalı bulutlu, serin rüzgâr', 'İnce yağmur / çisenti', 'Yoğun sis', 'Sert rüzgâr ve toz', 'Yaklaşan fırtına belirtisi'];

export function yolculukUret({ arazi = ARAZILER[0], mevsim = MEVSIMLER[0], rng = Math.random } = {}) {
  const havuz = OLAYLAR[arazi] || OLAYLAR[ARAZILER[0]];
  const olay = havuz[Math.floor(rng() * havuz.length)];
  const hava = HAVA[Math.floor(rng() * HAVA.length)];
  return {
    arazi,
    mevsim,
    hava,
    mevsimNotu: MEVSIM_ETKISI[mevsim] || MEVSIM_ETKISI['İlkbahar'],
    ...olay,
  };
}

export function yolculukMetin(y) {
  return [
    `Yolculuk Olayı — ${y.arazi} (${y.mevsim})`,
    `Hava: ${y.hava}`,
    `Mevsim koşulu: ${y.mevsimNotu}`,
    '',
    `Olay: ${y.baslik}`,
    y.sahne,
    `Seçenek / Test: ${y.secenek}`,
  ].join('\n');
}

export function yolculukHtml(y) {
  return `<article class="rapor">
<h1>${esc(y.baslik)}</h1>
<p><b>Arazi:</b> ${esc(y.arazi)} · <b>Mevsim:</b> ${esc(y.mevsim)} · <b>Hava:</b> ${esc(y.hava)}</p>
<h2>Sahne</h2>
<p>${esc(y.sahne)}</p>
<h2>Mevsim etkisi</h2>
<p>${esc(y.mevsimNotu)}</p>
<h2>Oyuncu seçenekleri</h2>
<p>${esc(y.secenek)}</p>
</article>`;
}
