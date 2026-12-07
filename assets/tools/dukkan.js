// Dükkân, Han ve Tüccar Üretici — Piyasa Arz/Kıtlık Çarpanı, Stok Adedi ve Pazarlık Kural Motoru.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const DUKKAN_TURLERI = ['Demirci ve Zırhçı', 'Simyacı ve Şifacı', 'Han ve Kervansaray', 'Genel Kervan Dükkânı'];

export const PIYASA_DURUMLARI = [
  { id: 'bolluk', ad: 'Bolluk (×0.85)', carpan: 0.85, not: 'Kervan yeni geldi; stoklar bol ve fiyatlar %15 düşük.' },
  { id: 'normal', ad: 'Normal Piyasa (×1.0)', carpan: 1.0, not: 'Standart SRD fiyatları geçerlidir.' },
  { id: 'kitlik', ad: 'Kıtlık (×1.25)', carpan: 1.25, not: 'Yol kesintisi yüzünden fiyatlar %25 yüksek, stok sınırlı.' },
  { id: 'abluka', ad: 'Savaş / Abluka (×1.5)', carpan: 1.5, not: 'Acil talep nedeniyle fiyatlar %50 artmış, pazarlık +2 ZD zor.' },
];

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

// [Eşya adı, baz değer (gp cinsinden bakır/gümüş/altın: 'ap'|'gp'|'bp'), baz miktar, maks stok]
const STOKLAR = {
  'Demirci ve Zırhçı': [
    ['Hançer (1d4 delici)', 2, 'ap', 6], ['Kısa Kılıç (1d6 delici)', 10, 'ap', 4], ['Uzun Kılıç (1d8 kesici)', 15, 'ap', 3],
    ['Savaş Baltası (1d8 kesici)', 10, 'ap', 3], ['Kalkan (+2 ZS)', 10, 'ap', 4], ['Zincir Gömlek (ZS 13+ÇEV)', 50, 'ap', 2],
    ['20 Ok / Arbalet Oku', 1, 'ap', 8], ['Silah bileme ve bakım', 5, 'gp', 9],
  ],
  'Simyacı ve Şifacı': [
    ['İyileştirme İksiri (2d4+2 CP)', 50, 'ap', 4], ['Panzehir Şişesi (zehre karşı avantaj)', 50, 'ap', 3],
    ['Şifacı Çantası (10 kullanım)', 5, 'ap', 5], ['Simyacı Ateşi (şişe)', 50, 'ap', 2],
    ['Asit Şişesi', 25, 'ap', 3], ['Kuru şifalı ot demeti', 2, 'ap', 6],
    ['Tırmanma İksiri (1 saat)', 75, 'ap', 1],
  ],
  'Han ve Kervansaray': [
    ['Sıcak mercimek çorbası ve ekmek', 3, 'bp', 9], ['Kuzu yahni ve ayran', 5, 'gp', 9],
    ['Ortak salonda yatak (1 gece)', 1, 'gp', 8], ['Özel oda (1 gece, mütevazı)', 5, 'gp', 4],
    ['Rahat oda ve sıcak su (1 gece)', 2, 'ap', 2], ['At ahır ve yem (1 gün)', 5, 'gp', 6],
    ['Yol için 3 günlük kuru kumanya', 15, 'gp', 6],
  ],
  'Genel Kervan Dükkânı': [
    ['Kenevir Halat (15 m)', 1, 'ap', 6], ['Kapaklı Fener', 5, 'ap', 4], ['Yağ Şişesi (3 adet)', 3, 'gp', 8],
    ['Meşale (5 adet)', 5, 'bp', 9], ['Sırt Çantası', 2, 'ap', 5], ['İki Kişilik Çadır', 2, 'ap', 3],
    ['Tırmanma Kancası', 2, 'ap', 4], ['Kav Kutusu', 5, 'gp', 7], ['Levye', 2, 'ap', 4],
  ],
};

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function dukkanUret({ tur = DUKKAN_TURLERI[0], piyasa = 'normal', rng = Math.random } = {}) {
  const secTur = STOKLAR[tur] ? tur : DUKKAN_TURLERI[0];
  const p = PIYASA_DURUMLARI.find((x) => x.id === piyasa) || PIYASA_DURUMLARI[1];
  const havuz = [...STOKLAR[secTur]];
  const stok = [];
  const adet = Math.min(6, havuz.length);
  for (let i = 0; i < adet; i++) {
    const [esya, baz, birim, maks] = havuz.splice(Math.floor(rng() * havuz.length), 1)[0];
    const fiyat = `${Math.max(1, Math.round(baz * p.carpan))} ${birim}`;
    const stokAdet = Math.max(1, Math.min(maks, Math.ceil(rng() * maks * (p.carpan > 1.1 ? 0.6 : 1))));
    stok.push([esya, fiyat, stokAdet]);
  }
  const tuccar = { ...pick(TUCCARLAR, rng) };
  if (p.id === 'abluka') tuccar.zd += 2;
  return {
    tur: secTur,
    ad: pick(ADLAR[secTur], rng),
    piyasa: p,
    tuccar,
    stok,
  };
}

export function dukkanMetin(d) {
  return [
    `${d.ad} (${d.tur}) — ${d.piyasa?.ad || 'Normal Piyasa'}`,
    `İşletmeci: ${d.tuccar.ad} — ${d.tuccar.kisilik}`,
    `Pazarlık / İkna ZD: ${d.tuccar.zd} (Başarı %10 indirim · +5 fark %15 indirim · -5 fark +%10 zam)`,
    `GM Sırrı: ${d.tuccar.sir}`,
    '',
    'Tezgâh / Menü (SRD fiyatları):',
    ...d.stok.map(([esya, fiyat, adet]) => `- ${esya}: ${fiyat}${adet ? ` (Stok: ${adet})` : ''}`),
  ].join('\n');
}

export function dukkanHtml(d) {
  return `<article class="rapor">
<h1>${esc(d.ad)} <small>(${esc(d.tur)})</small></h1>
<p><b>Piyasa:</b> ${esc(d.piyasa?.ad || 'Normal Piyasa')} · <b>İşletmeci:</b> ${esc(d.tuccar.ad)} · <b>Pazarlık İkna ZD:</b> ${d.tuccar.zd}</p>
<p class="t-small muted">${esc(d.piyasa?.not || '')} Başarıda %10, ZD+5 farkla %15 indirim; ZD−5 başarısızlıkta +%10 zam.</p>
<p><b>Tavır:</b> ${esc(d.tuccar.kisilik)}</p>
<p><b>GM sırrı / kanca:</b> ${esc(d.tuccar.sir)}</p>
<h2>Tezgâh ve fiyatlar (SRD)</h2>
<table style="width:100%;border-collapse:collapse;font-size:.9rem;margin-top:6px;">
  <thead><tr><th style="text-align:left;padding:5px 6px;border-bottom:1px solid rgba(148,163,184,.3);">Eşya / Hizmet</th><th style="text-align:right;padding:5px 6px;border-bottom:1px solid rgba(148,163,184,.3);">Fiyat</th><th style="text-align:right;padding:5px 6px;border-bottom:1px solid rgba(148,163,184,.3);">Stok</th></tr></thead>
  <tbody>${d.stok.map(([esya, fiyat, adet]) => `<tr><td style="padding:5px 6px;border-bottom:1px solid rgba(148,163,184,.15);"><b>${esc(esya)}</b></td><td style="text-align:right;padding:5px 6px;border-bottom:1px solid rgba(148,163,184,.15);">${esc(fiyat)}</td><td style="text-align:right;padding:5px 6px;border-bottom:1px solid rgba(148,163,184,.15);">${adet || '—'}</td></tr>`).join('')}</tbody>
</table>
</article>`;
}
