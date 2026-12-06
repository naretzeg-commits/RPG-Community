// Han Menüsü, Oda & Müdavim Üretici (D&D 5e / FRP)
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sec = (a, rng) => a[Math.floor(rng() * a.length)];

export const HAN_KALITE = {
  ucuz: { ad: 'Kıyı / Ucuz Han', yatak: '7 bp (ortak koğuş)', oda: '2 gp (dar oda)', carpan: 0.6 },
  orta: { ad: 'Kervan Hanı (Orta)', yatak: '3 gp (temiz yatak)', oda: '8 gp (özel oda)', carpan: 1 },
  luks: { ad: 'Soylular Konağı (Lüks)', yatak: '2 ap (geniş süit)', oda: '4 ap (şömineli süit)', carpan: 2.5 },
};

export const HAN_BOLGE = {
  anadolu: {
    ad: 'Anadolu / Bozkır',
    on: ['Taş', 'Kervan', 'Kızıl', 'Söğüt', 'Bakır', 'Eski'],
    son: ['Hanı', 'Konağı', 'Durağı', 'Ocağı', 'Avlusu'],
    yemek: [['Kuzu tandır ve yufka', 8], ['Mercimek çorbası ve sıcak somun', 3], ['Közde patlıcan ve peynir', 5], ['Kavurma ve bulgur', 9], ['Pişi ve bal', 4], ['Fırında alabalık', 7]],
    icecek: [['Nane şerbeti', 2], ['Yayık ayranı', 1], ['Baharatlı elma şarabı', 6], ['Demli çay (semaverden)', 2]],
  },
  liman: {
    ad: 'Liman Kenti',
    on: ['Paslı', 'Tuzlu', 'Kırık', 'Sisli', 'Yelken', 'Fener'],
    son: ['Çapa', 'Rıhtım Hanı', 'Kadeh', 'Feneri', 'İskele'],
    yemek: [['Izgara levrek ve limon', 8], ['Midye yahni ve peksimet', 5], ['Tuzlanmış ringa tabağı', 4], ['Baharatlı kalamar tava', 9], ['Balık çorbası', 4]],
    icecek: [['Koyu rom (liman işi)', 6], ['Ekşi limonata', 2], ['Fıçı birası', 3], ['Karanfilli sıcak şarap', 7]],
  },
  kuzey: {
    ad: 'Kuzey Dağları',
    on: ['Köz', 'Buzul', 'Çam', 'Demir', 'Kurt', 'Geyik'],
    son: ['Ocağı', 'Sığınağı', 'Salonu', 'Hanı', 'Durağı'],
    yemek: [['Geyik yahnisi ve arpa ekmeği', 9], ['Közlenmiş kök sebze ve tereyağı', 4], ['İsli sosis ve lahana', 6], ['Sıcak kemik suyu çorbası', 3], ['Ballı yulaf lapası', 3]],
    icecek: [['Bal şarabı (Mead)', 7], ['Sert arpa birası', 4], ['Çam iğnesi çayı', 2], ['Tarçınlı sıcak elma', 5]],
  },
  fantezi: {
    ad: 'Klasik Fantezi',
    on: ['Altın', 'Kuzgun', 'Uykulu', 'Kalkanlı', 'Gümüş', 'Meşale'],
    son: ['Ejder Hanı', 'Fıçı', 'Kadeh', 'Kule Hanı', 'Yuva'],
    yemek: [['Biberli av eti güveci', 8], ['Mantarlı peynirli turta', 6], ['Kızarmış tavuk ve patates', 7], ['Sarımsaklı ekmek ve çorba', 3], ['Fırında elmalı çörek', 4]],
    icecek: [['Cüce siyah birası', 5], ['Elf çiçek şarabı', 12], ['Köy elma şırası', 3], ['Zencefilli gazoz', 3]],
  },
};

const HANCILAR = [
  'Hancı Orhan — eski kervancı, tek gözü kısık, peşin ödeyene güler yüzlü.',
  'Hancı Defne — sesi gür, masada kavgaya izin vermez, şehir dedikodularını bilir.',
  'Hancı Bram — her müşterinin adını unutmaz, tezgâh altında kısa bir sopa tutar.',
  'Hancı Sırma — yemekleri kendi pişirir, sessiz yolculara sıcak çorba ikram eder.',
  'Hancı Kadir — borç defteri kalın, doğru fiyata arka kapıdan çıkış gösterir.',
];

const MUDAVIMLER = [
  ['Yorgun Kervancı', 'Çizmeleri çamurlu, haritasına gizlice not alıyor.', 'Kuzey geçidinde son iki gündür garip ateşler görüldüğünü fısıldıyor.'],
  ['Emekli Muhafız', 'Köşe masada tek başına oturuyor, kapıya sırtını dönmüyor.', 'Şehir bekçilerinin gece devriyesini yarıya indirdiğini söylüyor.'],
  ['Gezgin Ozan', 'Sazının teli kopuk, içki karşılığı eski türküler söylüyor.', 'Yakındaki eski değirmende geceleri ışık yandığını iddia ediyor.'],
  ['Ketum Tüccar', 'Mühürlü bir deri çantayı kucağından ayırmıyor.', 'Güvenilir iki eskort arıyor ama rotayı henüz açıklamıyor.'],
  ['Genç Çırak', 'Ellerinde mürekkep lekeleri var, sürekli saate bakıyor.', 'Ustasının iki gündür atölyeye dönmediğini endişeyle anlatıyor.'],
  ['Avcı Kadın', 'Omzunda yıpranmış yay, masasında kuru et paketi.', 'Orman kenarındaki kurtların alışılmadık biçimde güneye indiğini söylüyor.'],
];

const OLAYLAR = [
  'İki müşteri zar oyununda hile tartışmasına tutuştu; hancı sopasına uzandı.',
  'Yağmurdan sırılsıklam bir ulak kapıdan dalıp "Kuzey köprüsü çöktü!" diye bağırdı.',
  'Köşedeki masadan bir kese altın yere düştü ama kimse sahibi olduğunu söylemedi.',
  'Şehir muhafızları kapıda belirip aranan bir yabancının tarifini sordu.',
  'Ocaktaki kazan taştı; duman dağılırken pencere kenarındaki yabancı ortadan kaybolmuştu.',
];

function fiyatFmt(bp, carpan) {
  const deger = Math.max(1, Math.round(bp * carpan));
  if (deger >= 10) {
    const gp = Math.floor(deger / 10);
    const k = deger % 10;
    return k ? `${gp} gp ${k} bp` : `${gp} gp`;
  }
  return `${deger} bp`;
}

export function hanUret({ kalite = 'orta', bolge = 'anadolu', rng = Math.random } = {}) {
  const k = HAN_KALITE[kalite] || HAN_KALITE.orta;
  const b = HAN_BOLGE[bolge] || HAN_BOLGE.anadolu;
  const ad = `${sec(b.on, rng)} ${sec(b.son, rng)}`;
  const yemekler = [...b.yemek].sort(() => rng() - 0.5).slice(0, 3).map(([y, f]) => ({ ad: y, fiyat: fiyatFmt(f, k.carpan) }));
  const icecekler = [...b.icecek].sort(() => rng() - 0.5).slice(0, 2).map(([y, f]) => ({ ad: y, fiyat: fiyatFmt(f, k.carpan) }));
  const mudavimler = [...MUDAVIMLER].sort(() => rng() - 0.5).slice(0, 3).map(([isim, gorunus, soylenti]) => ({ isim, gorunus, soylenti }));
  return {
    ad,
    kaliteAd: k.ad,
    bolgeAd: b.ad,
    hanci: sec(HANCILAR, rng),
    yatak: k.yatak,
    oda: k.oda,
    yemekler,
    icecekler,
    mudavimler,
    olay: sec(OLAYLAR, rng),
  };
}

export function hanHtml(h) {
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">${esc(h.ad)}</p>
  <p class="statblock__type">${esc(h.bolgeAd)} · ${esc(h.kaliteAd)}</p>
  <p><b>Hancı.</b> ${esc(h.hanci)}</p>
  <p><b>Konaklama.</b> Koğuş/yatak: ${esc(h.yatak)} · Özel oda: ${esc(h.oda)}</p>
  <h3>Günün Menüsü</h3>
  <ul style="margin:6px 0 10px;padding-left:1.2rem;">
    ${h.yemekler.map((x) => `<li><b>${esc(x.ad)}</b> — ${esc(x.fiyat)}</li>`).join('')}
    ${h.icecekler.map((x) => `<li><b>${esc(x.ad)}</b> — ${esc(x.fiyat)}</li>`).join('')}
  </ul>
  <h3>İçerideki 3 Müdavim</h3>
  ${h.mudavimler.map((m) => `<p><b>${esc(m.isim)}.</b> ${esc(m.gorunus)} <i>Söylenti:</i> ${esc(m.soylenti)}</p>`).join('')}
  <p><b>O an yaşanan olay.</b> ${esc(h.olay)}</p>
</article>`;
}

export function hanMetin(h) {
  return [
    `# ${h.ad} (${h.bolgeAd} · ${h.kaliteAd})`,
    `Hancı: ${h.hanci}`,
    `Konaklama: ${h.yatak} | Özel oda: ${h.oda}`,
    '',
    'Menü:',
    ...h.yemekler.map((x) => `- ${x.ad}: ${x.fiyat}`),
    ...h.icecekler.map((x) => `- ${x.ad}: ${x.fiyat}`),
    '',
    'Müdavimler:',
    ...h.mudavimler.map((m) => `- ${m.isim}: ${m.gorunus} (${m.soylenti})`),
    '',
    `Olay: ${h.olay}`,
  ].join('\n');
}
