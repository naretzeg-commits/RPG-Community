// Sıfırdan Kasaba ve Yerleşim Üretici (Eigengrau's Generator + Kassoon ilhamlı).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const YERLESIM_OLCEKLERI = ['Köy (80–250 kişi)', 'Kasaba (500–2.000 kişi)', 'Sınır Kalesi (300–900 kişi)', 'Liman Kenti (3.000–8.000 kişi)'];

const ADLAR = ['Aksu', 'Bozkaya', 'Demirköprü', 'Karapınar', 'Kızılgeçit', 'Söğütlü', 'Taşhan', 'Yelkenli', 'Gümüşdere', 'Çınaraltı'];
const YONETIM = ['İhtiyar heyeti ve seçilmiş muhtar', 'Kervan loncası meclisi', 'Sınır beyi ve muhafız yüzbaşısı', 'Üç büyük zanaatkâr ailesinin ortak kurulu'];
const EKONOMI = ['Tuz çıkarımı ve kervan konaklaması', 'Demir madenciliği ve silah işçiliği', 'Tahıl, yün ve boyacılık', 'Balıkçılık, gemi onarımı ve deniz ticareti'];
const YAPILAR = [
  'Eski Taş Kervansaray (yolcuların ve söylentilerin merkezi)',
  'Yüksek Saatli / Çanlı Gözetleme Kulesi',
  'Usta Demirci Ocağı ve Nalbant Meydanı',
  'Şifalı Su Çeşmesi ve Eski Hamam',
  'Lonca Deposu ve Tartı Evi',
  'Kıyı Feneri ve Tersane İskelesi',
  'Taş Kemer Köprü ve Gümrük Kapısı',
];
const GERILIM = [
  'Kervan vergisi bu ay iki katına çıktı; tüccarlar boykota hazırlanıyor.',
  'Son haftada iki çoban ve bir ulak gece yarısı kasaba sınırında kayboldu.',
  'Eski su kemeri çatladı; yukarı mahalle ile aşağı mahalle su paylaşımında kavgalı.',
  'Yabancı bir paralı asker bölüğü hana yerleşti ama kimin için geldikleri belirsiz.',
];
const KANCALAR = [
  'Muhtar, eski taş ocağından gelen gece seslerini araştıracak güvenilir yabancılar arıyor.',
  'Bir zanaatkârın çıraklarından biri, yasaklı harabeden getirdiği gümüş mührü satmaya çalışıyor.',
  'Limana yanaşan geminin kaptanı, kargodaki bir sandığın kendiliğinden açıldığını fısıldıyor.',
  'Kasaba şifacısı, salgın belirtilerini durdurmak için dağ geçidindeki nadir ottan istiyor.',
];

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function kasabaUret({ olcek = YERLESIM_OLCEKLERI[1], rng = Math.random } = {}) {
  const yHavuz = [...YAPILAR];
  const yapilar = [0, 1, 2].map(() => yHavuz.splice(Math.floor(rng() * yHavuz.length), 1)[0]);
  const kHavuz = [...KANCALAR];
  const kancalar = [0, 1].map(() => kHavuz.splice(Math.floor(rng() * kHavuz.length), 1)[0]);
  return {
    olcek,
    ad: pick(ADLAR, rng),
    yonetim: pick(YONETIM, rng),
    ekonomi: pick(EKONOMI, rng),
    yapilar,
    gerilim: pick(GERILIM, rng),
    kancalar,
  };
}

export function kasabaMetin(k) {
  return [
    `${k.ad} — ${k.olcek}`,
    `Yönetim: ${k.yonetim}`,
    `Ekonomi: ${k.ekonomi}`,
    '',
    'Öne çıkan 3 yapı:',
    ...k.yapilar.map((y) => `- ${y}`),
    '',
    `Yerel gerilim: ${k.gerilim}`,
    'Oyun kancaları:',
    ...k.kancalar.map((c) => `- ${c}`),
  ].join('\n');
}

export function kasabaHtml(k) {
  return `<article class="rapor">
<h1>${esc(k.ad)} <small>(${esc(k.olcek)})</small></h1>
<p><b>Yönetim:</b> ${esc(k.yonetim)} · <b>Ekonomi:</b> ${esc(k.ekonomi)}</p>
<h2>Öne çıkan 3 yapı</h2>
<ul>${k.yapilar.map((y) => `<li>${esc(y)}</li>`).join('')}</ul>
<h2>Yerel gerilim</h2>
<p>${esc(k.gerilim)}</p>
<h2>Hazır 2 macera kancası</h2>
<ul>${k.kancalar.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
</article>`;
}
