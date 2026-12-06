// Kamp, Nöbet Vardiyası & Dinlenme Yöneticisi (D&D 5e)
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sec = (a, rng) => a[Math.floor(rng() * a.length)];

export const KAMP_BOLGE = {
  han: { ad: 'Güvenli Han / Şehir', riskEsik: 19 },
  yol: { ad: 'Yol Kenarı / Kervan Kampı', riskEsik: 16 },
  yaban: { ad: 'Vahşi Doğa / Orman', riskEsik: 13 },
  zindan: { ad: 'Zindan İçi / Tehlikeli Bölge', riskEsik: 10 },
};

const SAKIN = [
  'Sakin nöbet; rüzgâr ağaçları hışırdatıyor, ateş düzenli yanıyor.',
  'Uzakta bir baykuş ötüyor; gece olaysız geçiyor.',
  'Hafif çiğ düşüyor, nöbetçi etrafı rahatça gözlüyor.',
  'Yıldızlar açık; vardiya sorunsuz devrediliyor.',
];

const TEHLIKELI = [
  'Çalıların arkasından iki çift göz parlıyor — aç bir avcı kamp kokusunu aldı (Algı ZD 13).',
  'Kampa yaklaşan ayak sesleri duyuluyor: gece devriyesi veya haydut gözcüsü (Algı ZD 14).',
  'Aniden bastıran sağanak ateşi söndürüyor; görüş 9 metreye düşüyor.',
  'Kamp kenarındaki erzak torbasından hışırtı geliyor — küçük bir yaratık veya hırsız dadandı.',
  'Uzakta garip bir meşale dizisi görünüp birkaç dakika sonra kayboluyor.',
];

const SAATLER = ['22:00 – 00:00', '00:00 – 02:00', '02:00 – 04:00', '04:00 – 06:00'];

export function kampPlanla({ oyuncular = ['Torin', 'Elara', 'Kaya', 'Defne'], bolge = 'yaban', rng = Math.random } = {}) {
  const temiz = oyuncular.map((x) => String(x).trim()).filter(Boolean);
  const liste = temiz.length ? temiz : ['Nöbetçi 1', 'Nöbetçi 2'];
  const b = KAMP_BOLGE[bolge] || KAMP_BOLGE.yaban;
  const vardiyalar = SAATLER.map((saat, i) => {
    const nobetci = liste[i % liste.length];
    const zar = 1 + Math.floor(rng() * 20);
    const olayli = zar >= b.riskEsik;
    return {
      no: i + 1,
      saat,
      nobetci,
      zar,
      olayli,
      olay: olayli ? sec(TEHLIKELI, rng) : sec(SAKIN, rng),
    };
  });
  return {
    bolgeAd: b.ad,
    riskEsik: b.riskEsik,
    kisiSayisi: liste.length,
    kumanya: liste.length,
    suLitre: liste.length * 4,
    vardiyalar,
  };
}

export function kampHtml(k) {
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">Gece Kamp &amp; Nöbet Planı</p>
  <p class="statblock__type">${esc(k.bolgeAd)} · Olay eşiği d20 ≥ ${k.riskEsik}</p>
  <dl class="statblock__core">
    <div><dt>Kişi</dt><dd>${k.kisiSayisi}</dd></div>
    <div><dt>Kumanya</dt><dd>${k.kumanya} paket</dd></div>
    <div><dt>Su İhtiyacı</dt><dd>${k.suLitre} L</dd></div>
  </dl>
  <h3>2'şer Saatlik Nöbet Vardiyaları (8 Saat Uzun Dinlenme)</h3>
  ${k.vardiyalar.map((v) => `<p><b>${v.no}. Vardiya (${esc(v.saat)}) — ${esc(v.nobetci)}</b> · d20: <b>${v.zar}</b> ${v.olayli ? '<b style="color:#f87171;">(Olay!)</b>' : '(Sakin)'}<br>${esc(v.olay)}</p>`).join('')}
</article>`;
}

export function kampMetin(k) {
  return [
    `# Gece Kamp Planı (${k.bolgeAd})`,
    `Tüketim: ${k.kumanya} kumanya · ${k.suLitre} L su`,
    '',
    ...k.vardiyalar.map((v) => `- ${v.saat} | ${v.nobetci} (d20=${v.zar}): ${v.olay}`),
  ].join('\n');
}
