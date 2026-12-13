// Dehlizler & Devler (Savaş Masası, CC BY 4.0 — 1981 B/X D&D Türkçe retro-klonu)
// 1. seviye hızlı karakter üretici.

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
    silahlar: ['Uzun Kılıç (1d8) ve Hançer (1d4)', 'Savaş Baltası (1d8) ve Kısa Yay (1d6)', 'Mızrak (1d6) ve Kısa Kılıç (1d6)'],
    zirh: 'Zincir Zırh ve Kalkan',
    zsInen: 4,
    zsCikan: 15,
    ozellik: 'Tüm silah ve zırhları kullanabilir; 9. seviyede kale kurup asker toplayabilir.',
    kurtarma: 'Ölüm/Zehir 12 · Asa 13 · Taşlaşma 14 · Ejderha Nefesi 15 · Büyü 16',
  },
  ruhban: {
    id: 'ruhban',
    ad: 'Ruhban',
    cz: 6,
    ana: 'BİL',
    silahlar: ['Demir Topuz (1d6) ve Sapan (1d4)', 'Savaş Çekici (1d6) ve Kutsal Sembol', 'Asa (1d4) ve Demir Topuz (1d6)'],
    zirh: 'Zincir Zırh ve Kalkan',
    zsInen: 4,
    zsCikan: 15,
    ozellik: 'Hortlakları ve yaşayan ölüleri kovabilir (2d6); 2. seviyeden itibaren ilahi büyü yapar.',
    kurtarma: 'Ölüm/Zehir 11 · Asa 12 · Taşlaşma 14 · Ejderha Nefesi 16 · Büyü 15',
  },
  buyucu: {
    id: 'buyucu',
    ad: 'Büyücü',
    cz: 4,
    ana: 'ZEK',
    silahlar: ['Hançer (1d4) ve Asa (1d4)'],
    zirh: 'Zırhsız',
    zsInen: 9,
    zsCikan: 10,
    ozellik: 'Günde 1 adet 1. seviye büyü ezberler (Büyü Kitabı: Uyku veya Büyü Okları).',
    kurtarma: 'Ölüm/Zehir 13 · Asa 14 · Taşlaşma 13 · Ejderha Nefesi 16 · Büyü 15',
  },
  hirsiz: {
    id: 'hirsiz',
    ad: 'Hırsız',
    cz: 4,
    ana: 'ÇEV',
    silahlar: ['Kısa Kılıç (1d6) ve 2 Hançer (1d4)', 'Kısa Yay (1d6) ve Hançer (1d4)'],
    zirh: 'Deri Zırh',
    zsInen: 7,
    zsCikan: 12,
    ozellik: 'Kilit açma, tuzak bulma/bozma, gizlenme ve arkadan saldırıda +4 isabet / x2 hasar.',
    kurtarma: 'Ölüm/Zehir 13 · Asa 14 · Taşlaşma 13 · Ejderha Nefesi 16 · Büyü 15',
  },
  elf: {
    id: 'elf',
    ad: 'Elf',
    cz: 6,
    ana: 'KUV / ZEK',
    silahlar: ['Uzun Kılıç (1d8) ve Uzun Yay (1d6)', 'Kısa Kılıç (1d6) ve Hançer (1d4)'],
    zirh: 'Zincir Zırh',
    zsInen: 5,
    zsCikan: 14,
    ozellik: 'Hem zırh/kılıç hem 1. seviye büyü kullanır; karanlıkta 18 m görür, gizli kapıları 2/6 şansla fark eder.',
    kurtarma: 'Ölüm/Zehir 12 · Asa 13 · Taşlaşma 13 · Ejderha Nefesi 15 · Büyü 15',
  },
  cuce: {
    id: 'cuce',
    ad: 'Cüce',
    cz: 8,
    ana: 'KUV',
    silahlar: ['Savaş Baltası (1d8) ve El Baltası (1d6)', 'Savaş Çekici (1d6) ve Kısa Kılıç (1d6)'],
    zirh: 'Zincir Zırh ve Kalkan',
    zsInen: 4,
    zsCikan: 15,
    ozellik: 'Karanlıkta 18 m görür; yeraltında tuzak, eğim ve yeni taş işçiliğini 2/6 şansla sezer.',
    kurtarma: 'Ölüm/Zehir 8 · Asa 9 · Taşlaşma 10 · Ejderha Nefesi 13 · Büyü 12',
  },
  bucukluk: {
    id: 'bucukluk',
    ad: 'Buçukluk',
    cz: 6,
    ana: 'ÇEV / KUV',
    silahlar: ['Sapan (1d4) ve Kısa Kılıç (1d6)', 'Kısa Yay (1d6) ve Hançer (1d4)'],
    zirh: 'Deri Zırh ve Kalkan',
    zsInen: 6,
    zsCikan: 13,
    ozellik: 'Menzilli saldırılarda +1 isabet, büyük yaratıklara karşı +2 ZS; ormanda neredeyse görünmez olur.',
    kurtarma: 'Ölüm/Zehir 8 · Asa 9 · Taşlaşma 10 · Ejderha Nefesi 13 · Büyü 12',
  },
};

const ADLAR = [
  'Alparslan', 'Ayla', 'Boran', 'Demir', 'Ece', 'Erkan', 'Gökçe', 'Hakan',
  'Ilgaz', 'Kaya', 'Lale', 'Murat', 'Nehir', 'Orhan', 'Selin', 'Turgut',
];
const EGILIMLER = ['Düzenli', 'Tarafsız', 'Kaotik'];
const ESYALAR = [
  'Sırt çantası ve 15 m kendir ip',
  '6 adet meşale ve çakmaktaşı',
  '7 günlük kuru kumanya ve su matarası',
  '12 adet demir çivi ve küçük çekiç',
  '3 m ahşap sırık (tuzak kontrolü için)',
  'Büyük çuval ve 2 küçük kese',
  'Tebeşir, küçük ayna ve 1 şişe kandil yağı',
];

const d = (n, rng) => Math.floor(rng() * n) + 1;
const roll3d6 = (rng) => d(6, rng) + d(6, rng) + d(6, rng);
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

function enUygunSinif(n) {
  if (n.ZEK >= 13 && n.KUV >= 12) return 'elf';
  if (n.DAY >= 13 && n.KUV >= 12) return 'cuce';
  if (n.ZEK >= 13) return 'buyucu';
  if (n.BİL >= 13) return 'ruhban';
  if (n.ÇEV >= 13 && n.DAY >= 11) return 'bucukluk';
  if (n.ÇEV >= 12) return 'hirsiz';
  return 'savasci';
}

export function dehlizlerUret(sinifSecim = 'oto', rng = Math.random) {
  const nitelikler = {
    KUV: roll3d6(rng),
    ÇEV: roll3d6(rng),
    DAY: roll3d6(rng),
    ZEK: roll3d6(rng),
    BİL: roll3d6(rng),
    KAR: roll3d6(rng),
  };
  const sinifId = sinifSecim && SINIFLAR[sinifSecim] ? sinifSecim : enUygunSinif(nitelikler);
  const sinif = SINIFLAR[sinifId];
  const dayMod = bxMod(nitelikler.DAY);
  const cevMod = bxMod(nitelikler.ÇEV);
  const cp = Math.max(1, d(sinif.cz, rng) + dayMod);
  const zsInen = sinif.zsInen - cevMod;
  const zsCikan = sinif.zsCikan + cevMod;
  const altin = roll3d6(rng) * 10;

  const havuz = [...ESYALAR];
  const esya = [0, 1, 2, 3].map(() => havuz.splice(Math.floor(rng() * havuz.length), 1)[0]);

  return {
    ad: pick(ADLAR, rng),
    sinif,
    egilim: pick(EGILIMLER, rng),
    nitelikler,
    cp,
    zsInen,
    zsCikan,
    altin,
    silah: pick(sinif.silahlar, rng),
    esya,
  };
}

export function dehlizlerMetin(c) {
  const nSatir = Object.entries(c.nitelikler)
    .map(([k, v]) => `${k} ${v} (${modYaz(bxMod(v))})`)
    .join(' | ');
  return [
    `${c.ad} — 1. Seviye ${c.sinif.ad} (${c.egilim}) · Dehlizler & Devler`,
    `Nitelikler: ${nSatir}`,
    `Can Puanı (CP): ${c.cp} (1d${c.sinif.cz}${modYaz(bxMod(c.nitelikler.DAY))}) | Zırh Sınıfı: ${c.zsInen} [yükselen ${c.zsCikan}] | Başlangıç Altını: ${c.altin} AP`,
    `Silah: ${c.silah} | Zırh: ${c.sinif.zirh}`,
    `Ekipman: ${c.esya.join(', ')}`,
    `Sınıf Özelliği: ${c.sinif.ozellik}`,
    `Kurtarma Atışları: ${c.sinif.kurtarma}`,
  ].join('\n');
}

export function dehlizlerHtml(c) {
  const nKart = Object.entries(c.nitelikler)
    .map(([k, v]) => `<span><b>${k}:</b> ${v} (${modYaz(bxMod(v))})</span>`)
    .join(' · ');
  return `<article class="rapor">
<h1>${esc(c.ad)} <small>(1. Seviye ${esc(c.sinif.ad)} · ${esc(c.egilim)})</small></h1>
<p>${nKart}</p>
<p><b>Can Puanı (CP):</b> ${c.cp} (1d${c.sinif.cz}) · <b>Zırh Sınıfı (ZS):</b> ${c.zsInen} <small>(yükselen ${c.zsCikan})</small> · <b>Altın:</b> ${c.altin} AP</p>
<h2>Ekipman &amp; Donanım</h2>
<ul>
  <li><b>Silah:</b> ${esc(c.silah)}</li>
  <li><b>Zırh:</b> ${esc(c.sinif.zirh)}</li>
  ${c.esya.map((e) => `<li>${esc(e)}</li>`).join('')}
</ul>
<h2>Sınıf Özelliği &amp; Kurtarma Atışları</h2>
<p>${esc(c.sinif.ozellik)}</p>
<p><small><b>Kurtarma:</b> ${esc(c.sinif.kurtarma)}</small></p>
<p><small>Dehlizler &amp; Devler (Savaş Masası, CC BY 4.0) 1981 B/X klasik kurallarına göre 3d6 sırayla üretilmiştir.</small></p>
</article>`;
}
