// Tek Oturumluk Macera İskeleti (One-Shot) Üretici — Bestiyer varlıklarına bağlı.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const TONLAR = ['Gizem ve Araştırma', 'Karanlık Folklor', 'Keşif ve Zindan', 'Kasaba ve Diplomasi'];

const KANCALAR = [
  'Kasabanın eski saat kulesi gece yarısı yerine gün ortasında çalar ve gölgesi ters yöne düşer.',
  'Kervandan tek sağ dönen katırcı, elinde kırık bir bakır mühürle han kapısına yığılır.',
  'Köyün tek kuyusundan üç gündür tuzlu su gelir; suya bakanlar kendi yüzleri yerine başka bir odayı görür.',
  'Yerel beyin kızı veya oğlu, yasaklı eski harabeye bir rehberle gider ve iki gündür haber alınamaz.',
  'Bir tüccar, mühürlü bir sandığı gün batımından önce nehir ötesindeki manastıra ulaştırmak için yüksek ücret önerir.',
  'Fırtına sonrası yıkılan yaşlı çınarın kökleri arasında, unutulmuş bir yeraltı kapısı ortaya çıkar.',
];

const MEKANLAR = [
  'Sisle kaplı eski kervansaray ve altındaki sarnıç',
  'Terk edilmiş dağ madeni ve taş köprü',
  'Bataklık kenarındaki yıkık gözetleme kulesi',
  'Kıyıdaki gelgit mağarası ve batık gemi iskelesi',
  'Bozkır ortasındaki mühürlü kurgan',
  'Eski su kemerinin altındaki yeraltı mahzeni',
];

const TEHDITLER = [
  { ad: 'Karakoncolos', slug: 'karakoncolos', cr: '2' },
  { ad: 'Umacı', slug: 'umaci', cr: '1' },
  { ad: 'İtbarak', slug: 'itbarak', cr: '2' },
  { ad: 'Körmös', slug: 'kormos', cr: '4' },
  { ad: 'Su İyesi', slug: 'su-iyesi', cr: '5' },
  { ad: 'Alkarısı', slug: 'alkarisi', cr: '3' },
  { ad: 'Tepegöz', slug: 'tepegoz', cr: '6' },
  { ad: 'Kitsune', slug: 'kitsune', cr: '4' },
  { ad: 'Draugr', slug: 'draugr', cr: '3' },
  { ad: 'Leshy', slug: 'leshy', cr: '5' },
];

const DONUM = [
  'Asıl suçlu yaratık değil, onun bölgesindeki eski mührü bozan açgözlü bir kasaba yetkilisidir.',
  'Görevi veren kişi, aranan nesnenin gerçek amacını gruptan saklamıştır.',
  'Yaratık konuşmaya ve pazarlığa açıktır; şiddet dışı bir çözüm grubu daha büyük bir sırra götürür.',
  'Harabe gün doğumunda sular altında kalacak ya da mühür tekrar kapanacaktır (zaman baskısı).',
];

const ODULLER = [
  'Kasaba meclisinden serbest geçiş belgesi ve 150 altın değerinde gümüş külçe',
  'Eski zanaatkârın elinden çıkma +1 nitelikli bir silah veya koruyucu tılsım',
  'Bölgenin gizli geçitlerini gösteren deri harita ve bir sonraki macera için ipucu',
  'İki adet İyileştirme İksiri, yerel tüccarlarda indirim ve güçlü bir müttefik',
];

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function kancaUret({ ton = TONLAR[0], rng = Math.random } = {}) {
  return {
    ton,
    kanca: pick(KANCALAR, rng),
    mekan: pick(MEKANLAR, rng),
    tehdit: pick(TEHDITLER, rng),
    donum: pick(DONUM, rng),
    odul: pick(ODULLER, rng),
  };
}

export function kancaMetin(k) {
  return [
    `Tek Oturumluk Macera İskeleti (${k.ton})`,
    '',
    `1. Başlangıç kancası: ${k.kanca}`,
    `2. Ana mekân: ${k.mekan}`,
    `3. Merkez varlık: ${k.tehdit.ad} (Zorluk ${k.tehdit.cr})`,
    `4. Dönüm noktası: ${k.donum}`,
    `5. Ödül ve sonuç: ${k.odul}`,
  ].join('\n');
}

export function kancaHtml(k) {
  return `<article class="rapor">
<h1>Tek Oturumluk Macera İskeleti</h1>
<p><b>Ton:</b> ${esc(k.ton)}</p>
<h2>1. Başlangıç kancası (30 dk)</h2>
<p>${esc(k.kanca)}</p>
<h2>2. Ana mekân ve keşif (60 dk)</h2>
<p>${esc(k.mekan)}</p>
<h2>3. Merkez varlık (Bestiyer)</h2>
<p><a class="link" href="../../bestiyer/${esc(k.tehdit.slug)}/">${esc(k.tehdit.ad)}</a> (Zorluk ${esc(k.tehdit.cr)}) — <a class="link" href="../karsilasma/?ekle=${esc(k.tehdit.slug)}">Karşılaşma hesaplayıcıda aç</a></p>
<h2>4. Dönüm noktası (60 dk)</h2>
<p>${esc(k.donum)}</p>
<h2>5. Ödül ve kapanış (30 dk)</h2>
<p>${esc(k.odul)}</p>
</article>`;
}
