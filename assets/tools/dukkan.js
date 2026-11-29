// Dükkân, Han ve Tüccar Üretici (Donjon + Saga20 ilhamlı, SRD uyumlu stok ve fiyatlar).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const DUKKAN_TURLERI = ['Demirci ve Zırhçı', 'Simyacı ve Şifacı', 'Han ve Kervansaray', 'Genel Kervan Dükkânı'];

const ADLAR = {
  'Demirci ve Zırhçı': ['Kızıl Örs', 'Çelik Ocak', 'Demirci Karahan\'ın Atölyesi', 'Üç Çekiç Dökümhanesi'],
  'Simyacı ve Şifacı': ['Bakır İmbik', 'Kekik ve Kül Eczanesi', 'Mavi Şişe Şifahanesi', 'Ayışığı Aktarı'],
  'Han ve Kervansaray': ['Taş Köprü Hanı', 'Üç Fener Kervansarayı', 'Bozkır Durağı', 'Kuzey Kapısı Konak Evi'],
  'Genel Kervan Dükkânı': ['Halat ve Fener', 'Tuz Yolu Pazarı', 'Kervanbaşı Deposu', 'İpek ve Demir Çarşısı'],
};

const TUCCARLAR = [
  { ad: 'Usta Davut', kisilik: 'Az konuşur, kaliteli işçiliğe saygı duyar; acele edeni sevmez.', sir: 'Eski bir lonca borcu yüzünden geceleri gizli sipariş işler.', zd: 13 },
  { ad: 'Meryem Hatun', kisilik: 'Güler yüzlü, pazarlıkta çetin ama düzenli müşteriye cömerttir.', sir: 'Kervan yolundaki eşkıya hareketlerini herkesten önce öğrenir.', zd: 14 },
  { ad: 'Kalfa Yunus', kisilik: 'Meraklı ve heyecanlıdır; uzak diyarlardan gelen eşyaları inceler.', sir: 'Arka odada sahibini arayan mühürlü bir sandık saklar.', zd: 12 },
  { ad: 'İhtiyar Rıza', kisilik: 'Şüpheci görünür ama iyi bir hikâye karşılığında indirim yapar.', sir: 'Gençliğinde eski sınır kulesinde nöbet tutmuş, gizli geçitleri bilir.', zd: 15 },
];

const STOKLAR = {
  'Demirci ve Zırhçı': [
    ['Hançer (1d4 delici)', '2 ap'], ['Kısa Kılıç (1d6 delici)', '10 ap'], ['Uzun Kılıç (1d8 kesici)', '15 ap'],
    ['Savaş Baltası (1d8 kesici)', '10 ap'], ['Kalkan (+2 ZS)', '10 ap'], ['Zincir Gömlek (ZS 13+ÇEV)', '50 ap'],
    ['20 Ok / Arbalet Oku', '1 ap'], ['Silah bileme ve bakım', '5 gp'],
  ],
  'Simyacı ve Şifacı': [
    ['İyileştirme İksiri (2d4+2 CP)', '50 ap'], ['Panzehir Şişesi (zehre karşı avantaj)', '50 ap'],
    ['Şifacı Çantası (10 kullanım)', '5 ap'], ['Simyacı Ateşi (şişe)', '50 ap'],
    ['Asit Şişesi', '25 ap'], ['Kuru şifalı ot demeti', '2 ap'],
    ['Tırmanma İksiri (1 saat)', '75 ap'],
  ],
  'Han ve Kervansaray': [
    ['Sıcak mercimek çorbası ve ekmek', '3 bp'], ['Kuzu yahni ve ayran', '5 gp'],
    ['Ortak salonda yatak (1 gece)', '1 gp'], ['Özel oda (1 gece, mütevazı)', '5 gp'],
    ['Rahat oda ve sıcak su (1 gece)', '2 ap'], ['At ahır ve yem (1 gün)', '5 gp'],
    ['Yol için 3 günlük kuru kumanya', '15 gp'],
  ],
  'Genel Kervan Dükkânı': [
    ['Kenevir Halat (15 m)', '1 ap'], ['Kapaklı Fener', '5 ap'], ['Yağ Şişesi (3 adet)', '3 gp'],
    ['Meşale (5 adet)', '5 bp'], ['Sırt Çantası', '2 ap'], ['İki Kişilik Çadır', '2 ap'],
    ['Tırmanma Kancası', '2 ap'], ['Kav Kutusu', '5 gp'], ['Levye', '2 ap'],
  ],
};

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function dukkanUret({ tur = DUKKAN_TURLERI[0], rng = Math.random } = {}) {
  const havuz = [...(STOKLAR[tur] || STOKLAR[DUKKAN_TURLERI[0]])];
  const stok = [];
  const adet = Math.min(6, havuz.length);
  for (let i = 0; i < adet; i++) {
    stok.push(havuz.splice(Math.floor(rng() * havuz.length), 1)[0]);
  }
  return {
    tur,
    ad: pick(ADLAR[tur] || ADLAR[DUKKAN_TURLERI[0]], rng),
    tuccar: pick(TUCCARLAR, rng),
    stok,
  };
}

export function dukkanMetin(d) {
  return [
    `${d.ad} (${d.tur})`,
    `İşletmeci: ${d.tuccar.ad} — ${d.tuccar.kisilik}`,
    `Pazarlık / İkna ZD: ${d.tuccar.zd} (%10 indirim için)`,
    `GM Sırrı: ${d.tuccar.sir}`,
    '',
    'Tezgâh / Menü (SRD fiyatları):',
    ...d.stok.map(([esya, fiyat]) => `- ${esya}: ${fiyat}`),
  ].join('\n');
}

export function dukkanHtml(d) {
  return `<article class="rapor">
<h1>${esc(d.ad)} <small>(${esc(d.tur)})</small></h1>
<p><b>İşletmeci:</b> ${esc(d.tuccar.ad)} · <b>Pazarlık İkna ZD:</b> ${d.tuccar.zd}</p>
<p><b>Tavır:</b> ${esc(d.tuccar.kisilik)}</p>
<p><b>GM sırrı / kanca:</b> ${esc(d.tuccar.sir)}</p>
<h2>Tezgâh ve fiyatlar (SRD)</h2>
<ul>${d.stok.map(([esya, fiyat]) => `<li><b>${esc(esya)}</b> — ${esc(fiyat)}</li>`).join('')}</ul>
</article>`;
}
