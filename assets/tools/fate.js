// Fate Condensed / Yazgı: Kısa Metraj (CC BY 3.0) Karakter Hazırlayıcı & 4dF Zar Motoru.
// Türkçe terimler ve 19 beceri listesi: Burak Yaman — Yoru Creative Studio, "Yazgı: Kısa Metraj" (V 1.0, CC BY 3.0, https://yazgisrd.com/)
// Özgün sistem: Evil Hat Productions, Fate Condensed SRD (CC BY 3.0).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const FATE_BECERILER = [
  'Akademik Bilgi', 'Aldatma', 'Araştırma', 'Atış', 'Atletizm',
  'Bağlantılar', 'Beden', 'Dövüş', 'Empati', 'Ezoterik Bilgi',
  'Fark Etme', 'Gizlenme', 'Hırsızlık', 'İrade', 'Kaynaklar',
  'Kışkırtma', 'Sürüş', 'Yakınlık', 'Zanaat',
];

export const SIFAT_MERDIVENI = {
  8: 'Efsanevi', 7: 'Destansı', 6: 'Muhteşem', 5: 'Üstün',
  4: 'Harika', 3: 'İyi', 2: 'Yeterli', 1: 'Ortalama',
  0: 'Vasat', '-1': 'Zayıf', '-2': 'Berbat', '-3': 'Feci', '-4': 'Korkunç',
};

export function sifatAdi(deger) {
  const n = Math.max(-4, Math.min(8, Number(deger) || 0));
  return SIFAT_MERDIVENI[n] || (n > 8 ? 'Efsanevi+' : 'Korkunç');
}

export function fateZarAt(bonus = 0, rng = Math.random) {
  const yuzler = [-1, 0, 1];
  const zarlar = Array.from({ length: 4 }, () => yuzler[Math.floor(rng() * 3)]);
  const zarToplam = zarlar.reduce((a, b) => a + b, 0);
  const toplam = zarToplam + (Number(bonus) || 0);
  const semboller = zarlar.map((z) => (z > 0 ? '[+]' : z < 0 ? '[−]' : '[ ]'));
  return { zarlar, semboller, zarToplam, bonus: Number(bonus) || 0, toplam, sifat: sifatAdi(toplam) };
}

export function stresKutusuSayisi(piramit, beceriAd) {
  const puan = piramit?.arti4?.includes(beceriAd) ? 4
    : piramit?.arti3?.includes(beceriAd) ? 3
    : piramit?.arti2?.includes(beceriAd) ? 2
    : piramit?.arti1?.includes(beceriAd) ? 1 : 0;
  return puan >= 3 ? 6 : puan >= 1 ? 4 : 3;
}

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
  'Sokak Ağı: Şehirde bilgi toplarken Yakınlık yerine Bağlantılar ile +2 bonus alırsın.',
  'Hızlı Tepki: Çatışma başında sıra belirlenirken Fark Etme yerine Atletizm kullanabilirsin.',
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
    serbest1: '',
    serbest2: '',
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
  const fiz = stresKutusuSayisi(k.piramit, 'Beden');
  const zih = stresKutusuSayisi(k.piramit, 'İrade');
  return [
    `Yazgı: Kısa Metraj (Fate Condensed) — ${k.ad}`,
    `Yenilenme (Refresh): ${k.yenileme} · Fiziksel Stres: ${'[1]'.repeat(fiz)} · Zihinsel Stres: ${'[1]'.repeat(zih)}`,
    '',
    'Nitelikler (Aspects):',
    `- Baş Nitelik (Ana Kavram): ${k.anaKavram}`,
    `- Dert (Sorun): ${k.sorun}`,
    `- İlişki: ${k.bag}`,
    k.serbest1 ? `- Serbest Nitelik 1: ${k.serbest1}` : '',
    k.serbest2 ? `- Serbest Nitelik 2: ${k.serbest2}` : '',
    '',
    'Beceri Piramidi:',
    `+4 Harika: ${k.piramit.arti4.join(', ')}`,
    `+3 İyi: ${k.piramit.arti3.join(', ')}`,
    `+2 Yeterli: ${k.piramit.arti2.join(', ')}`,
    `+1 Ortalama: ${k.piramit.arti1.join(', ')}`,
    '',
    `Hünerler (Stunts): ${k.numara}`,
  ].filter((x) => x !== '').join('\n');
}

export function fateHtml(k) {
  const fiz = stresKutusuSayisi(k.piramit, 'Beden');
  const zih = stresKutusuSayisi(k.piramit, 'İrade');
  const kutular = (n, tur) => Array.from({ length: n }, (_, i) => `<button type="button" class="ft-stres" data-stres="${tur}-${i}" aria-pressed="false">1</button>`).join('');
  return `<article class="rapor">
<h1>${esc(k.ad)} <small>(Yazgı: Kısa Metraj · Fate Condensed)</small></h1>
<p><b>Yenilenme:</b> ${k.yenileme} · <b>Fiziksel Stres:</b> ${kutular(fiz, 'fiz')} · <b>Zihinsel Stres:</b> ${kutular(zih, 'zih')}</p>
<h2>Nitelikler (Aspects)</h2>
<ul>
  <li><b>Baş Nitelik:</b> ${esc(k.anaKavram)}</li>
  <li><b>Dert:</b> ${esc(k.sorun)}</li>
  <li><b>İlişki:</b> ${esc(k.bag)}</li>
  ${k.serbest1 ? `<li><b>Serbest Nitelik:</b> ${esc(k.serbest1)}</li>` : ''}
  ${k.serbest2 ? `<li><b>Serbest Nitelik:</b> ${esc(k.serbest2)}</li>` : ''}
</ul>
<h2>Beceri Piramidi</h2>
<ul>
  <li><b>+4 Harika:</b> ${esc(k.piramit.arti4.join(', '))}</li>
  <li><b>+3 İyi:</b> ${esc(k.piramit.arti3.join(', '))}</li>
  <li><b>+2 Yeterli:</b> ${esc(k.piramit.arti2.join(', '))}</li>
  <li><b>+1 Ortalama:</b> ${esc(k.piramit.arti1.join(', '))}</li>
</ul>
<h2>Hünerler (Stunts)</h2>
<p>${esc(k.numara).replace(/\n/g, '<br>')}</p>
<h2>Sonuçlar (Consequences)</h2>
<p><b>Hafif (2):</b> ___________ · <b>Orta (4):</b> ___________ · <b>Ağır (6):</b> ___________</p>
<p><small>Fate Condensed (Evil Hat Productions, CC BY 3.0) · Türkçe yerelleştirme: Burak Yaman / Yoru Creative Studio — <a href="https://yazgisrd.com/" target="_blank" rel="noopener">Yazgı: Kısa Metraj</a> (CC BY 3.0).</small></p>
</article>`;
}
