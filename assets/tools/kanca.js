// Tek Oturumluk Macera İskeleti (One-Shot) Üretici — Tona Duyarlı Sinerji ve Bestiyer Motoru.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const TONLAR = ['Gizem ve Araştırma', 'Karanlık Folklor', 'Keşif ve Zindan', 'Kasaba ve Diplomasi'];

const TON_HAVUZ = {
  'Gizem ve Araştırma': {
    kancalar: [
      'Kasabanın eski saat kulesi gece yarısı yerine gün ortasında çalar ve gölgesi ters yöne düşer.',
      'Köyün tek kuyusundan üç gündür tuzlu su gelir; suya bakanlar kendi yüzleri yerine başka bir odayı görür.',
    ],
    mekanlar: ['Sisle kaplı eski kervansaray ve altındaki sarnıç', 'Eski su kemerinin altındaki yeraltı mahzeni'],
    tehditler: [{ ad: 'Kitsune', slug: 'kitsune', cr: '4' }, { ad: 'Umacı', slug: 'umaci', cr: '1' }, { ad: 'Alkarısı', slug: 'alkarisi', cr: '3' }],
    donum: ['Görevi veren kişi, aranan nesnenin gerçek amacını gruptan saklamıştır.', 'Asıl suçlu yaratık değil, onun bölgesindeki eski mührü bozan açgözlü bir kasaba yetkilisidir.'],
  },
  'Karanlık Folklor': {
    kancalar: [
      'Kervandan tek sağ dönen katırcı, elinde kırık bir bakır mühürle han kapısına yığılır.',
      'Fırtına sonrası yıkılan yaşlı çınarın kökleri arasında, unutulmuş bir yeraltı kapısı ortaya çıkar.',
    ],
    mekanlar: ['Bozkır ortasındaki mühürlü kurgan', 'Bataklık kenarındaki yıkık gözetleme kulesi'],
    tehditler: [{ ad: 'Karakoncolos', slug: 'karakoncolos', cr: '2' }, { ad: 'Körmös', slug: 'kormos', cr: '4' }, { ad: 'Su İyesi', slug: 'su-iyesi', cr: '5' }, { ad: 'Leshy', slug: 'leshy', cr: '5' }],
    donum: ['Yaratık konuşmaya ve pazarlığa açıktır; şiddet dışı bir çözüm grubu daha büyük bir sırra götürür.', 'Harabe gün doğumunda sular altında kalacak ya da mühür tekrar kapanacaktır (zaman baskısı).'],
  },
  'Keşif ve Zindan': {
    kancalar: [
      'Yerel beyin kızı veya oğlu, yasaklı eski harabeye bir rehberle gider ve iki gündür haber alınamaz.',
      'Fırtına sonrası yıkılan yaşlı çınarın kökleri arasında, unutulmuş bir yeraltı kapısı ortaya çıkar.',
    ],
    mekanlar: ['Terk edilmiş dağ madeni ve taş köprü', 'Kıyıdaki gelgit mağarası ve batık gemi iskelesi'],
    tehditler: [{ ad: 'İtbarak', slug: 'itbarak', cr: '2' }, { ad: 'Draugr', slug: 'draugr', cr: '3' }, { ad: 'Tepegöz', slug: 'tepegoz', cr: '6' }],
    donum: ['Harabe gün doğumunda sular altında kalacak ya da mühür tekrar kapanacaktır (zaman baskısı).', 'İçeride sizden önce gelmiş rakip bir keşif ekibi yanlış mührü kırmak üzeredir.'],
  },
  'Kasaba ve Diplomasi': {
    kancalar: [
      'Bir tüccar, mühürlü bir sandığı gün batımından önce nehir ötesindeki manastıra ulaştırmak için yüksek ücret önerir.',
      'İki rakip lonca arasındaki gizli ateşkes görüşmesi öncesi baş elçi ortadan kaybolur.',
    ],
    mekanlar: ['Sisle kaplı eski kervansaray ve altındaki sarnıç', 'Eski su kemerinin altındaki yeraltı mahzeni'],
    tehditler: [{ ad: 'Kitsune', slug: 'kitsune', cr: '4' }, { ad: 'İtbarak', slug: 'itbarak', cr: '2' }],
    donum: ['Asıl suçlu yaratık değil, onun bölgesindeki eski mührü bozan açgözlü bir kasaba yetkilisidir.', 'Görevi veren kişi, aranan nesnenin gerçek amacını gruptan saklamıştır.'],
  },
};

const ODULLER = [
  'Kasaba meclisinden serbest geçiş belgesi ve 150 altın değerinde gümüş külçe',
  'Eski zanaatkârın elinden çıkma +1 nitelikli bir silah veya koruyucu tılsım',
  'Bölgenin gizli geçitlerini gösteren deri harita ve bir sonraki macera için ipucu',
  'İki adet İyileştirme İksiri, yerel tüccarlarda indirim ve güçlü bir müttefik',
];

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function kancaUret({ ton = TONLAR[0], rng = Math.random } = {}) {
  const secTon = TON_HAVUZ[ton] ? ton : TONLAR[0];
  const h = TON_HAVUZ[secTon];
  return {
    ton: secTon,
    kanca: pick(h.kancalar, rng),
    mekan: pick(h.mekanlar, rng),
    tehdit: pick(h.tehditler, rng),
    donum: pick(h.donum, rng),
    odul: pick(ODULLER, rng),
    sureDakika: 180,
  };
}

export function kancaMetin(k) {
  return [
    `Tek Oturumluk Macera İskeleti (${k.ton} · ~3 Saat)`,
    '',
    `1. Başlangıç kancası (30 dk): ${k.kanca}`,
    `2. Ana mekân (60 dk): ${k.mekan}`,
    `3. Merkez varlık: ${k.tehdit.ad} (Zorluk ${k.tehdit.cr})`,
    `4. Dönüm noktası (60 dk): ${k.donum}`,
    `5. Ödül ve sonuç (30 dk): ${k.odul}`,
  ].join('\n');
}

export function kancaHtml(k) {
  const bar = `<svg viewBox="0 0 360 36" role="img" aria-label="180 dakikalık oturum tempo çubuğu" style="width:100%;height:auto;display:block;margin:8px 0 12px;">
    <rect x="0" y="6" width="58" height="16" rx="4" fill="#38bdf8"/><text x="29" y="17" text-anchor="middle" fill="#101010" font-size="8.5" font-weight="700">Kanca 30'</text>
    <rect x="61" y="6" width="118" height="16" rx="4" fill="#f59e0b"/><text x="120" y="17" text-anchor="middle" fill="#101010" font-size="8.5" font-weight="700">Keşif &amp; İpucu 60'</text>
    <rect x="182" y="6" width="118" height="16" rx="4" fill="#e4002b"/><text x="241" y="17" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Dönüm &amp; Zirve 60'</text>
    <rect x="303" y="6" width="57" height="16" rx="4" fill="#22c55e"/><text x="331" y="17" text-anchor="middle" fill="#101010" font-size="8.5" font-weight="700">Final 30'</text>
  </svg>`;
  return `<article class="rapor">
<h1>Tek Oturumluk Macera İskeleti</h1>
<p><b>Ton:</b> ${esc(k.ton)} · <b>Tahmini Süre:</b> 3 saat (180 dk)</p>
${bar}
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
