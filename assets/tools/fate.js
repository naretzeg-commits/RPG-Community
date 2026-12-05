// Fate Condensed (CC BY 3.0) Yön (Aspect) ve Karakter Hazırlayıcı.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const FATE_BECERILER = [
  'Atletizm', 'Bilgi', 'Çatışma', 'Dikkat', 'Empati', 'Gizlilik',
  'Hırsızlık', 'İletişim', 'İrade', 'Kaynaklar', 'Kışkırtma', 'Mühendislik',
  'Nişancılık', 'Sürüş', 'Temaslar', 'Vücut', 'Zanaat', 'Araştırma',
];

const ANA_KAVRAMLAR = [
  'Sürgündeki Sınır Gözcüsü', 'Borçlu Kervan Kâşifi', 'Yasaklı Kitapların Çevirmeni',
  'Gemi Enkazından Kurtulan Kaptan', 'Eski Lonca Müfettişi', 'Gezgin Şifacı ve Simyacı',
];

const SORUNLAR = [
  'Eski dostuma asla sırt çeviremem', 'Şehir muhafızları hâlâ peşimde',
  'Merakım hep başımı belaya sokar', 'Kırık bir yeminin bedelini ödüyorum',
  'Güçlü bir lonca bana düşman', 'Kimseye kolay güvenemem',
];

const BAGLAR = [
  'Gruptan biriyle aynı fırtınadan sağ çıktım', 'Müttefikimin sırrını ben saklıyorum',
  'Eski ustamın haritasını birlikte arıyoruz', 'Aynı tüccara borcumuz var',
];

const NUMARALAR = [
  'Sokak Bilgisi: Şehirde bilgi toplarken İletişim yerine Temaslar ile +2 bonus alırsın.',
  'Hızlı Tepki: Çatışma başında inisiyatif belirlenirken Dikkat yerine Atletizm kullanabilirsin.',
  'Soğukkanlı: Korku veya baskı altında İrade savunmasına +2 bonus.',
  'Keskin Göz: Tuzak ve gizli kapı ararken Araştırma testlerine +2 bonus.',
];

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function fateTaslakUret(rng = Math.random) {
  const havuz = [...FATE_BECERILER];
  const sec = () => havuz.splice(Math.floor(rng() * havuz.length), 1)[0];
  return {
    ad: 'Yeni Karakter',
    anaKavram: pick(ANA_KAVRAMLAR, rng),
    sorun: pick(SORUNLAR, rng),
    bag: pick(BAGLAR, rng),
    piramit: {
      arti4: [sec()],
      arti3: [sec(), sec()],
      arti2: [sec(), sec(), sec()],
      arti1: [sec(), sec(), sec(), sec()],
    },
    numara: pick(NUMARALAR, rng),
    yenileme: 3,
  };
}

export function fateMetin(k) {
  return [
    `Fate Condensed Karakteri — ${k.ad}`,
    `Yenileme (Refresh): ${k.yenileme} · Fiziksel Stres: [1][1][1] · Zihinsel Stres: [1][1][1]`,
    '',
    'Yönler (Aspects):',
    `- Ana Kavram: ${k.anaKavram}`,
    `- Sorun: ${k.sorun}`,
    `- İlişki / Bağ: ${k.bag}`,
    '',
    'Beceri Piramidi:',
    `+4: ${k.piramit.arti4.join(', ')}`,
    `+3: ${k.piramit.arti3.join(', ')}`,
    `+2: ${k.piramit.arti2.join(', ')}`,
    `+1: ${k.piramit.arti1.join(', ')}`,
    '',
    `Numara (Stunt): ${k.numara}`,
  ].join('\n');
}

export function fateHtml(k) {
  return `<article class="rapor">
<h1>${esc(k.ad)} <small>(Fate Condensed)</small></h1>
<p><b>Yenileme:</b> ${k.yenileme} · <b>Fiziksel Stres:</b> <span class="ft-stres">1</span><span class="ft-stres">1</span><span class="ft-stres">1</span> · <b>Zihinsel Stres:</b> <span class="ft-stres">1</span><span class="ft-stres">1</span><span class="ft-stres">1</span></p>
<h2>Yönler (Aspects)</h2>
<ul>
  <li><b>Ana Kavram:</b> ${esc(k.anaKavram)}</li>
  <li><b>Sorun:</b> ${esc(k.sorun)}</li>
  <li><b>İlişki / Bağ:</b> ${esc(k.bag)}</li>
</ul>
<h2>Beceri piramidi</h2>
<ul>
  <li><b>+4 Harika:</b> ${esc(k.piramit.arti4.join(', '))}</li>
  <li><b>+3 İyi:</b> ${esc(k.piramit.arti3.join(', '))}</li>
  <li><b>+2 Orta:</b> ${esc(k.piramit.arti2.join(', '))}</li>
  <li><b>+1 Ortalama:</b> ${esc(k.piramit.arti1.join(', '))}</li>
</ul>
<h2>Numara (Stunt)</h2>
<p>${esc(k.numara)}</p>
<p><small>Fate Condensed, Evil Hat Productions (CC BY 3.0) açık kurallarına dayanır.</small></p>
</article>`;
}
