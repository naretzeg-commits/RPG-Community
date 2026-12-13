// Dehlizler & Devler (Savaş Masası, sürüm 1.0.0, CC BY 4.0 — 1981 B/X D&D Türkçe retro-klonu)
// Kitabın kendi terminolojisine (Özellikler, 3z6, BÜN, Örgü zırh, Taraf, Kamuca, Kurtulma zarı, as) birebir uyumlu 1. seviye karakter üretici.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function bxMod(puan) {
  if (puan <= 3) return -3;
  if (puan <= 5) return -2;
  if (puan <= 8) return -1;
  if (puan <= 12) return 0;
  if (puan <= 15) return 1;
  if (puan <= 17) return 2;
  return 3;
}

export const modYaz = (m) => (m > 0 ? `+${m}` : `${m}`);

export const SINIFLAR = {
  savasci: {
    id: 'savasci',
    ad: 'Savaşçı',
    cz: 8,
    ana: 'KUV',
    silahlar: ['Kılıç (10 as) ve Hançer (3 as)', 'Savaş baltası (7 as) ve Yay (25 as)', 'Kargı (5 as) ve Kısa kılıç (7 as)', 'Kocakılıç (15 as) ve Hançer (3 as)'],
    zirh: 'Örgü (ZS 5) ve Kalkan (-1)',
    zsInen: 4,
    zsCikan: 15,
    ozellik: 'Tüm silah ve zırhları kullanabilir; 9. Nam Seviyesinde üs kurup beylik yönetebilir.',
    kurtulma: 'Ölüm/Zehir 12 · Asa 13 · Taşlaşma 14 · Ejderha Nefesi 15 · Büyü 16',
    ekstraEsya: [],
  },
  ruhban: {
    id: 'ruhban',
    ad: 'Ruhban',
    cz: 6,
    ana: 'BİL',
    silahlar: ['Topuz (5 as) ve Sapan (2 as)', 'Gürz (7 as) ve Değnek (2 as)', 'Külünk / savaş çekici (5 as) ve Sapan (2 as)'],
    zirh: 'Örgü (ZS 5) ve Kalkan (-1)',
    zsInen: 4,
    zsCikan: 15,
    ozellik: 'Yalnızca ezici silahlar kullanır; hortlakları kovabilir, 2. seviyeden itibaren İlahi Büyüler yapar.',
    kurtulma: 'Ölüm/Zehir 11 · Asa 12 · Taşlaşma 14 · Ejderha Nefesi 16 · Büyü 15',
    ekstraEsya: ['Kutsal simge (25 as)'],
  },
  buyucu: {
    id: 'buyucu',
    ad: 'Büyücü',
    cz: 4,
    ana: 'ZEK',
    silahlar: ['Hançer (3 as) ve Değnek (2 as)'],
    zirh: 'Zırhsız (ZS 9)',
    zsInen: 9,
    zsCikan: 10,
    ozellik: 'Büyü Defteri taşır; 1. seviyede günde 1 Kadim Büyü ezberleyip yapabilir (Hakem ile belirlenir).',
    kurtulma: 'Ölüm/Zehir 13 · Asa 14 · Taşlaşma 13 · Ejderha Nefesi 16 · Büyü 15',
    ekstraEsya: ['Büyü Defteri'],
  },
  hirsiz: {
    id: 'hirsiz',
    ad: 'Hırsız',
    cz: 4,
    ana: 'ÇEV',
    silahlar: ['Kısa kılıç (7 as) ve 2 Hançer (6 as)', 'Yay (25 as) ve Hançer (3 as)'],
    zirh: 'Deri (ZS 7)',
    zsInen: 7,
    zsCikan: 12,
    ozellik: 'Kilit açma, tuzak bulma/bozma, gölgede saklanma, sessiz hareket ve arkadan saldırıda +4 isabet / x2 hasar.',
    kurtulma: 'Ölüm/Zehir 13 · Asa 14 · Taşlaşma 13 · Ejderha Nefesi 16 · Büyü 15',
    ekstraEsya: ['Maymuncuk takımı (25 as)'],
  },
  cuce: {
    id: 'cuce',
    ad: 'Cüce',
    cz: 8,
    ana: 'KUV',
    silahlar: ['Savaş baltası (7 as) ve El baltası (4 as)', 'Külünk / savaş çekici (5 as) ve Kısa kılıç (7 as)'],
    zirh: 'Örgü (ZS 5) ve Kalkan (-1)',
    zsInen: 4,
    zsCikan: 15,
    ozellik: 'Karanlıkta görür; yeraltında tuzak, eğim ve yeni taş işçiliğini 2/6 şansla fark eder.',
    kurtulma: 'Ölüm/Zehir 8 · Asa 9 · Taşlaşma 10 · Ejderha Nefesi 13 · Büyü 12',
    ekstraEsya: [],
  },
  elf: {
    id: 'elf',
    ad: 'Elf',
    cz: 6,
    ana: 'KUV / ZEK',
    silahlar: ['Kılıç (10 as) ve Uzun yay (40 as)', 'Kısa kılıç (7 as) ve Yay (25 as)'],
    zirh: 'Örgü (ZS 5)',
    zsInen: 5,
    zsCikan: 14,
    ozellik: 'Hem zırh ve kılıç hem 1. seviye Kadim Büyü kullanır; karanlıkta görür, gizli kapıları 2/6 şansla fark eder.',
    kurtulma: 'Ölüm/Zehir 12 · Asa 13 · Taşlaşma 13 · Ejderha Nefesi 15 · Büyü 15',
    ekstraEsya: ['Büyü Defteri'],
  },
  bucukluk: {
    id: 'bucukluk',
    ad: 'Buçukluk',
    cz: 6,
    ana: 'ÇEV / KUV',
    silahlar: ['Sapan (2 as) ve Kısa kılıç (7 as)', 'Yay (25 as) ve Hançer (3 as)'],
    zirh: 'Deri (ZS 7) ve Kalkan (-1)',
    zsInen: 6,
    zsCikan: 13,
    ozellik: 'Atış (menzilli) saldırılarda +1 isabet, büyük yaratıklara karşı zırh avantajı; yabanlıkta ustaca gizlenir.',
    kurtulma: 'Ölüm/Zehir 8 · Asa 9 · Taşlaşma 10 · Ejderha Nefesi 13 · Büyü 12',
    ekstraEsya: [],
  },
};

const ADLAR = [
  'Alparslan', 'Ayla', 'Boran', 'Demir', 'Ece', 'Erkan', 'Gökçe', 'Hakan',
  'Ilgaz', 'Kaya', 'Lale', 'Murat', 'Nehir', 'Orhan', 'Selin', 'Turgut',
];
const TARAFLAR = ['Düzen', 'Tarafsızlık', 'Kaos'];
const ESYALAR = [
  'Sırt çantası (5 as) ve İp, 10m (1 as)',
  'Meşale, 6 adet (1 as) ve Kav kutusu (3 as)',
  'Azık, kuru 1 haftalık (15 as) ve Kırba (1 as)',
  'Demir kazık, 12 adet (1 as) ve Çekiç (2 as)',
  'Sırık, ahşap 2m (1 as) ve Çuval, büyük (2 as)',
  'Fener (10 as) ve Gazyağı, şişe (2 as)',
  'Ayna, küçük çelik (5 as) ve Levye (10 as)',
];

const d = (n, rng) => Math.floor(rng() * n) + 1;
const roll3z6 = (rng) => d(6, rng) + d(6, rng) + d(6, rng);
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

function enUygunSinif(o) {
  if (o.ZEK >= 13 && o.KUV >= 12) return 'elf';
  if (o.BÜN >= 13 && o.KUV >= 12) return 'cuce';
  if (o.ZEK >= 13) return 'buyucu';
  if (o.BİL >= 13) return 'ruhban';
  if (o.ÇEV >= 13 && o.BÜN >= 11) return 'bucukluk';
  if (o.ÇEV >= 12) return 'hirsiz';
  return 'savasci';
}

export function dehlizlerUret(sinifSecim = 'oto', rng = Math.random) {
  // Kitap s. 13 sırası: KUV, ZEK, BİL, ÇEV, BÜN, KAR
  const ozellikler = {
    KUV: roll3z6(rng),
    ZEK: roll3z6(rng),
    BİL: roll3z6(rng),
    ÇEV: roll3z6(rng),
    BÜN: roll3z6(rng),
    KAR: roll3z6(rng),
  };
  const sinifId = sinifSecim && SINIFLAR[sinifSecim] ? sinifSecim : enUygunSinif(ozellikler);
  const sinif = SINIFLAR[sinifId];
  const bunMod = bxMod(ozellikler.BÜN);
  const cevMod = bxMod(ozellikler.ÇEV);
  const cp = Math.max(1, d(sinif.cz, rng) + bunMod);
  const zsInen = sinif.zsInen - cevMod;
  const zsCikan = sinif.zsCikan + cevMod;
  const servet = roll3z6(rng) * 10;
  const ekDil = Math.max(0, bxMod(ozellikler.ZEK));
  const diller = ekDil > 0 ? `Kamuca + ${ekDil} ek dil` : 'Kamuca';

  const havuz = [...ESYALAR];
  const secilenler = [0, 1, 2].map(() => havuz.splice(Math.floor(rng() * havuz.length), 1)[0]);
  const esya = [...sinif.ekstraEsya, ...secilenler];

  return {
    ad: pick(ADLAR, rng),
    sinif,
    taraf: pick(TARAFLAR, rng),
    ozellikler,
    cp,
    zsInen,
    zsCikan,
    servet,
    diller,
    silah: pick(sinif.silahlar, rng),
    esya,
  };
}

export function dehlizlerMetin(c) {
  const oSatir = Object.entries(c.ozellikler)
    .map(([k, v]) => `${k} ${v} (${modYaz(bxMod(v))})`)
    .join(' | ');
  return [
    `${c.ad} — 1. Seviye ${c.sinif.ad} (0 DP · Taraf: ${c.taraf}) · Dehlizler & Devler`,
    `Özellikler: ${oSatir}`,
    `Can Puanı (CP): ${c.cp} (1z${c.sinif.cz}${modYaz(bxMod(c.ozellikler.BÜN))}) | Zırh Sınıfı: ${c.zsInen} [yükselen ${c.zsCikan}] | Başlangıç Serveti: ${c.servet} as`,
    `Diller: ${c.diller}`,
    `Silah: ${c.silah} | Zırh: ${c.sinif.zirh}`,
    `Teçhizat: ${c.esya.join(', ')}`,
    `Sınıf Yeteneği: ${c.sinif.ozellik}`,
    `Kurtulma Zarları: ${c.sinif.kurtulma}`,
  ].join('\n');
}

export function dehlizlerHtml(c) {
  const oKart = Object.entries(c.ozellikler)
    .map(([k, v]) => `<span><b>${k}:</b> ${v} (${modYaz(bxMod(v))})</span>`)
    .join(' · ');
  return `<article class="rapor">
<h1>${esc(c.ad)} <small>(1. Seviye ${esc(c.sinif.ad)} · ${esc(c.taraf)} · 0 DP)</small></h1>
<p>${oKart}</p>
<p><b>Can Puanı (CP):</b> ${c.cp} (1z${c.sinif.cz}) · <b>Zırh Sınıfı (ZS):</b> ${c.zsInen} <small>(yükselen ${c.zsCikan})</small> · <b>Başlangıç Serveti:</b> ${c.servet} as · <b>Dil:</b> ${esc(c.diller)}</p>
<h2>Servet ve Teçhizat</h2>
<ul>
  <li><b>Silah:</b> ${esc(c.silah)}</li>
  <li><b>Zırh:</b> ${esc(c.sinif.zirh)}</li>
  ${c.esya.map((e) => `<li>${esc(e)}</li>`).join('')}
</ul>
<h2>Sınıf Yetenekleri &amp; Kurtulma Zarları</h2>
<p>${esc(c.sinif.ozellik)}</p>
<p><small><b>Kurtulma Zarları:</b> ${esc(c.sinif.kurtulma)}</small></p>
<p><small>Dehlizler &amp; Devler 1.0.0 (Savaş Masası, CC BY 4.0) 1. Bölüm kurallarına göre 3z6 sırayla (KUV, ZEK, BİL, ÇEV, BÜN, KAR) üretilmiştir.</small></p>
</article>`;
}
