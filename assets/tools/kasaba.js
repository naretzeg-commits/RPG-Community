// Sıfırdan Kasaba ve Yerleşim Üretici — Ölçek Tutarlı Demografi, Muhafız, Ekonomi ve Yapı Motoru.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const YERLESIM_OLCEKLERI = [
  'Köy (80–250 kişi)',
  'Kasaba (500–2.000 kişi)',
  'Sınır Kalesi (300–900 kişi)',
  'Liman Kenti (3.000–8.000 kişi)',
];

const OLCEK_PROFIL = {
  'Köy (80–250 kişi)': {
    minNufus: 80, maxNufus: 250, muhafizOran: 0.03, refah: 42, guvenlik: 38, ticaret: 30,
    yonetim: ['İhtiyar heyeti ve seçilmiş muhtar', 'Yerel toprak beyi temsilcisi ve köy kâhyası'],
    ekonomi: ['Tahıl, hayvancılık ve yün dokuma', 'Ormancılık, arıcılık ve şifalı ot toplayıcılığı'],
    yapilar: ['Köy Çeşmesi ve Eski Değirmen', 'Küçük Demirci Ocağı ve Nalbant', 'Tek Odalı Yolcu Hanı', 'Muhtarlık Avlusu ve Tahıl Ambarı', 'Şifacı Kulübesi ve Kurutma Sundurması'],
    gerilim: ['Son haftada iki çoban ve bir ulak gece yarısı köy sınırında kayboldu.', 'Eski su arkı kurudu; yukarı tarlalar ile aşağı tarlalar kavgalı.'],
    kancalar: ['Muhtar, eski taş ocağından gelen gece seslerini araştıracak güvenilir yabancılar arıyor.', 'Köy şifacısı, salgın belirtilerini durdurmak için dağ geçidindeki nadir ottan istiyor.'],
  },
  'Kasaba (500–2.000 kişi)': {
    minNufus: 500, maxNufus: 2000, muhafizOran: 0.05, refah: 64, guvenlik: 60, ticaret: 68,
    yonetim: ['Kervan loncası meclisi', 'Üç büyük zanaatkâr ailesinin ortak kurulu'],
    ekonomi: ['Tuz çıkarımı ve kervan konaklaması', 'Demir madenciliği ve silah işçiliği', 'Tahıl, yün ve boyacılık'],
    yapilar: ['Eski Taş Kervansaray (yolcuların ve söylentilerin merkezi)', 'Usta Demirci Ocağı ve Nalbant Meydanı', 'Şifalı Su Çeşmesi ve Eski Hamam', 'Lonca Deposu ve Tartı Evi', 'Taş Kemer Köprü ve Gümrük Kapısı'],
    gerilim: ['Kervan vergisi bu ay iki katına çıktı; tüccarlar boykota hazırlanıyor.', 'Eski su kemeri çatladı; yukarı mahalle ile aşağı mahalle su paylaşımında kavgalı.'],
    kancalar: ['Bir zanaatkârın çıraklarından biri, yasaklı harabeden getirdiği gümüş mührü satmaya çalışıyor.', 'Lonca kâtibi, son üç kervanın aynı geçitte eksik mal teslim ettiğini gizlice bildiriyor.'],
  },
  'Sınır Kalesi (300–900 kişi)': {
    minNufus: 300, maxNufus: 900, muhafizOran: 0.22, refah: 52, guvenlik: 88, ticaret: 44,
    yonetim: ['Sınır beyi ve muhafız yüzbaşısı', 'Garnizon komutanı ve istihkâm ustası'],
    ekonomi: ['Askerî ikmal, silah onarımı ve geçit vergisi', 'At yetiştiriciliği ve sınır ticareti'],
    yapilar: ['Yüksek Saatli / Çanlı Gözetleme Kulesi', 'Çift Surlu Geçit Kapısı ve Gümrük', 'Garnizon Silahhanesi ve Kışla', 'Taş Kervansaray ve Haberci Ahırı', 'Yeraltı Sarnıcı ve Erzak Mahzeni'],
    gerilim: ['Yabancı bir paralı asker bölüğü hana yerleşti ama kimin için geldikleri belirsiz.', 'Sınır devriyelerinden ikisi üç gündür kuleye rapor vermedi.'],
    kancalar: ['Yüzbaşı, geçidin öte yakasındaki eski işaret kulesini yeniden yakacak gönüllüler arıyor.', 'Silahhane defterinde yirmi kalkan ve iki sandık okun kayıp olduğu fark edildi.'],
  },
  'Liman Kenti (3.000–8.000 kişi)': {
    minNufus: 3000, maxNufus: 8000, muhafizOran: 0.06, refah: 82, guvenlik: 64, ticaret: 94,
    yonetim: ['Deniz tüccarları meclisi ve liman kaptanı', 'Üç büyük armatör hanesinin ortak divanı'],
    ekonomi: ['Balıkçılık, gemi onarımı ve deniz ticareti', 'Baharat, ipek ve gümrük transit ticareti'],
    yapilar: ['Kıyı Feneri ve Tersane İskelesi', 'Lonca Deposu ve Tartı Evi', 'Yabancı Kaptanlar Hanı ve Çarşı', 'Gümrük Kulesi ve Karantina İskelesi', 'Eski Hamam ve Denizciler Pazarı'],
    gerilim: ['Kervan ve liman vergisi iki katına çıktı; kaptanlar yük boşaltmayı durdurdu.', 'Gece sisinde rıhtıma yanaşan işaretsiz tekneler muhafızları alarma geçirdi.'],
    kancalar: ['Limana yanaşan geminin kaptanı, kargodaki bir sandığın kendiliğinden açıldığını mırıldanıyor.', 'Tersane ustası, batık bir kadırgadan çıkarılan mühürlü pusulayı inceleyecek uzman arıyor.'],
  },
};

const ADLAR = ['Aksu', 'Bozkaya', 'Demirköprü', 'Karapınar', 'Kızılgeçit', 'Söğütlü', 'Taşhan', 'Yelkenli', 'Gümüşdere', 'Çınaraltı'];
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function kasabaUret({ olcek = YERLESIM_OLCEKLERI[1], rng = Math.random } = {}) {
  const secOlcek = OLCEK_PROFIL[olcek] ? olcek : YERLESIM_OLCEKLERI[1];
  const p = OLCEK_PROFIL[secOlcek];
  const nufus = Math.round(p.minNufus + rng() * (p.maxNufus - p.minNufus));
  const muhafiz = Math.max(4, Math.round(nufus * p.muhafizOran));
  const yHavuz = [...p.yapilar];
  const yapilar = [0, 1, 2].map(() => yHavuz.splice(Math.floor(rng() * yHavuz.length), 1)[0]);
  return {
    olcek: secOlcek,
    ad: pick(ADLAR, rng),
    nufus,
    muhafiz,
    refah: p.refah,
    guvenlik: p.guvenlik,
    ticaret: p.ticaret,
    yonetim: pick(p.yonetim, rng),
    ekonomi: pick(p.ekonomi, rng),
    yapilar,
    gerilim: pick(p.gerilim, rng),
    kancalar: [...p.kancalar],
  };
}

export function kasabaMetin(k) {
  return [
    `${k.ad} — ${k.olcek}`,
    `Nüfus: ~${(k.nufus || 800).toLocaleString('tr-TR')} · Muhafız: ${k.muhafiz || 40} · Refah %${k.refah || 60} · Güvenlik %${k.guvenlik || 60} · Ticaret %${k.ticaret || 60}`,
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
<p><b>Nüfus:</b> ~${(k.nufus || 800).toLocaleString('tr-TR')} · <b>Muhafız:</b> ${k.muhafiz || 40} · <b>Yönetim:</b> ${esc(k.yonetim)}</p>
<p><b>Ekonomi:</b> ${esc(k.ekonomi)}</p>
<svg viewBox="0 0 360 56" role="img" aria-label="Yerleşim refah, güvenlik ve ticaret göstergesi" style="width:100%;height:auto;display:block;margin:8px 0 12px;">
  ${[
    ['REFAH', k.refah || 60, '#22c55e', 0],
    ['GÜVENLİK', k.guvenlik || 60, '#38bdf8', 18],
    ['TİCARET', k.ticaret || 60, '#f59e0b', 36],
  ].map(([ad, val, renk, y]) => `<text x="0" y="${y + 10}" fill="currentColor" font-size="9" font-weight="700">${ad}</text>
  <rect x="74" y="${y + 2}" width="244" height="9" rx="4.5" fill="currentColor" opacity=".12"/>
  <rect x="74" y="${y + 2}" width="${(val * 2.44).toFixed(1)}" height="9" rx="4.5" fill="${renk}"/>
  <text x="358" y="${y + 10}" text-anchor="end" fill="currentColor" font-size="9" font-weight="700">%${val}</text>`).join('')}
</svg>
<h2>Öne çıkan 3 yapı</h2>
<ul>${k.yapilar.map((y) => `<li>${esc(y)}</li>`).join('')}</ul>
<h2>Yerel gerilim</h2>
<p>${esc(k.gerilim)}</p>
<h2>Hazır 2 macera kancası</h2>
<ul>${k.kancalar.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
</article>`;
}
