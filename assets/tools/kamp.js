// Kamp, Nöbet Vardiyası & Dinlenme Yöneticisi — Bölgeye Özgü Olay, Uzun Dinlenme Kuralı ve SVG Vardiya Şeridi.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sec = (a, rng) => a[Math.floor(rng() * a.length)];

export const KAMP_BOLGE = {
  han: { ad: 'Güvenli Han / Şehir', riskEsik: 19, konfor: 'Yüksek (tam dinlenme, ücretsiz ısınma)' },
  yol: { ad: 'Yol Kenarı / Kervan Kampı', riskEsik: 16, konfor: 'Orta (ateş serbest, devriye olasılığı)' },
  yaban: { ad: 'Vahşi Doğa / Orman', riskEsik: 13, konfor: 'Düşük (hayvan ve hava riski, Algı kritik)' },
  zindan: { ad: 'Zindan İçi / Tehlikeli Bölge', riskEsik: 10, konfor: 'Tehlikeli (kapı sürgüleme + sessizlik gerekir)' },
};

const SAKIN = [
  'Sakin nöbet; rüzgâr düzenli esiyor, ateş kontrollü yanıyor.',
  'Uzakta bir gece kuşu ötüyor; vardiya olaysız geçiyor.',
  'Hafif çiğ düşüyor, nöbetçi çevreyi rahatça gözlüyor.',
  'Gece sessiz; vardiya sorunsuz devrediliyor.',
];

const BOLGE_TEHLIKELI = {
  han: [
    'Koridorda ağır ayak sesleri durup kapı kolunu yokluyor (Algı ZD 13 — hırsız veya meraklı ajan).',
    'Alt kattaki salonda kavga çıkıyor; muhafız düdükleri geceyi bölüyor.',
  ],
  yol: [
    'Kampa yaklaşan nal sesleri duyuluyor: gece devriyesi veya haydut gözcüsü (Algı ZD 14).',
    'Kamp kenarındaki erzak torbasından hışırtı geliyor — sahipsiz bir sokak köpeği veya hırsız dadandı.',
  ],
  yaban: [
    'Çalıların arkasından iki çift göz parlıyor — aç bir avcı kamp kokusunu aldı (Algı ZD 13).',
    'Aniden bastıran sağanak ateşi söndürüyor; görüş 9 metreye düşüyor, çadır kazıkları gevşiyor.',
    'Uzakta garip bir meşale dizisi görünüp birkaç dakika sonra kayboluyor.',
  ],
  zindan: [
    'Koridorun ucundan taş sürtünmesi ve metal tıkırtısı geliyor — devriye yaklaşıyor (Gizlilik ZD 14).',
    'Tavandan nemli toz dökülüyor; sürgülediğiniz kapının ötesinden tırmalama sesi duyuluyor.',
  ],
};

const SAATLER = ['22:00 – 00:00', '00:00 – 02:00', '02:00 – 04:00', '04:00 – 06:00'];

export function kampPlanla({ oyuncular = ['Torin', 'Elara', 'Kaya', 'Defne'], bolge = 'yaban', rng = Math.random } = {}) {
  const temiz = oyuncular.map((x) => String(x).trim()).filter(Boolean);
  const liste = temiz.length ? temiz : ['Nöbetçi 1', 'Nöbetçi 2'];
  const secBolge = KAMP_BOLGE[bolge] ? bolge : 'yaban';
  const b = KAMP_BOLGE[secBolge];
  const tehlikeHavuz = BOLGE_TEHLIKELI[secBolge] || BOLGE_TEHLIKELI.yaban;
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
      olay: olayli ? sec(tehlikeHavuz, rng) : sec(SAKIN, rng),
    };
  });
  const olaySayisi = vardiyalar.filter((v) => v.olayli).length;
  const dinlenmeSonucu = olaySayisi === 0
    ? 'Kesintisiz Uzun Dinlenme: Tüm CP ve büyü yuvaları yenilenir, 1 Yorgunluk silinir.'
    : olaySayisi === 1
      ? 'Bölünmüş Gece: Çatışma 1 saati aşmazsa Uzun Dinlenme tamamlanır.'
      : 'Ağır Baskın Gecesi: Uzun Dinlenme kesintiye uğrayabilir (Kısa Dinlenme sayılır).';
  return {
    bolgeAd: b.ad,
    konfor: b.konfor,
    riskEsik: b.riskEsik,
    kisiSayisi: liste.length,
    kumanya: liste.length,
    suLitre: liste.length * 4,
    olaySayisi,
    dinlenmeSonucu,
    vardiyalar,
  };
}

export function kampHtml(k) {
  const svg = `<svg viewBox="0 0 360 44" role="img" aria-label="8 saatlik gece nöbet şeridi" style="width:100%;height:auto;display:block;margin:8px 0 10px;">
    ${k.vardiyalar.map((v, i) => {
      const x = i * 90;
      const renk = v.olayli ? '#e4002b' : '#22c55e';
      return `<rect x="${x + 2}" y="4" width="86" height="22" rx="5" fill="${renk}" opacity=".22" stroke="${renk}"/>
      <text x="${x + 45}" y="18" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">${esc(v.nobetci)} (d20:${v.zar})</text>
      <text x="${x + 45}" y="38" text-anchor="middle" fill="currentColor" opacity=".72" font-size="8.5">${esc(v.saat)}</text>`;
    }).join('')}
  </svg>`;
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">Gece Kamp &amp; Nöbet Planı</p>
  <p class="statblock__type">${esc(k.bolgeAd)} · Olay eşiği d20 ≥ ${k.riskEsik}</p>
  ${svg}
  <dl class="statblock__core">
    <div><dt>Kişi</dt><dd>${k.kisiSayisi}</dd></div>
    <div><dt>Kumanya</dt><dd>${k.kumanya} paket</dd></div>
    <div><dt>Su İhtiyacı</dt><dd>${k.suLitre} L</dd></div>
  </dl>
  ${k.dinlenmeSonucu ? `<p class="t-small"><b>Dinlenme Sonucu:</b> ${esc(k.dinlenmeSonucu)}</p>` : ''}
  <h3>2'şer Saatlik Nöbet Vardiyaları (8 Saat Uzun Dinlenme)</h3>
  ${k.vardiyalar.map((v) => `<p><b>${v.no}. Vardiya (${esc(v.saat)}) — ${esc(v.nobetci)}</b> · d20: <b>${v.zar}</b> ${v.olayli ? '<b style="color:#f87171;">(Olay!)</b>' : '(Sakin)'}<br>${esc(v.olay)}</p>`).join('')}
</article>`;
}

export function kampMetin(k) {
  return [
    `# Gece Kamp Planı (${k.bolgeAd})`,
    `Tüketim: ${k.kumanya} kumanya · ${k.suLitre} L su`,
    ...(k.dinlenmeSonucu ? [`Dinlenme: ${k.dinlenmeSonucu}`] : []),
    '',
    ...k.vardiyalar.map((v) => `- ${v.saat} | ${v.nobetci} (d20=${v.zar}): ${v.olay}`),
  ].join('\n');
}
