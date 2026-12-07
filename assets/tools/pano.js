// Han İlan Panosu ve Söylenti Üretici — Ortama Filtreli İlanlar, Aciliyet ve GM Gerçek Notu.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const PANO_ORTAMLARI = ['Kasaba Meydanı', 'Sınır Hanı', 'Liman İskelesi'];

const ILANLAR = [
  { tur: 'İş İlanı', ortamlar: ['Kasaba Meydanı', 'Sınır Hanı'], aciliyet: 'Yüksek', baslik: 'Kervan Muhafızı Aranıyor', metin: 'Tuz Geçidi\'ne gidecek 6 katırlık kervan için 3 günlüğüne silahlı refakatçi. Ücret: 45 altın + yemek.', gmNotu: 'Kervanda gizli bir sandık var; ikinci gece pusu bekleniyor.' },
  { tur: 'Kayıp', ortamlar: ['Kasaba Meydanı'], aciliyet: 'Acil', baslik: 'Kayıp Çırak — Ödüllü', metin: 'Demirci ocağından Yunus iki gündür dönmedi; en son eski değirmen yolunda görüldü. Bulanlara 30 altın.', gmNotu: 'Çırak değirmendeki gizli mahzende kilitli kalmış; hâlâ hayatta.' },
  { tur: 'Ödül', ortamlar: ['Sınır Hanı', 'Kasaba Meydanı'], aciliyet: 'Yüksek', baslik: 'Gece Kurdu İzleri', metin: 'Ağıllara dadanan iri kara kurdu uzaklaştırana muhtarlıktan 60 altın ve ücretsiz ahır hakkı.', gmNotu: 'Kurt aslında yaralı bir yavrusunu korumaya çalışıyor; öldürmeden çözülebilir.' },
  { tur: 'Tıbbi', ortamlar: ['Kasaba Meydanı', 'Sınır Hanı'], aciliyet: 'Normal', baslik: 'Nadir Yayla Otu', metin: 'Şifacı Meryem, yüksek kayalıklarda açan 3 demet ayçiçeği kökü getirene 2 İyileştirme İksiri verecek.', gmNotu: 'Kayalıkta bir kaya sürüngeni yuvası var.' },
  { tur: 'Duyuru', ortamlar: ['Kasaba Meydanı', 'Liman İskelesi'], aciliyet: 'Resmî', baslik: 'Eski Sarnıca Giriş Yasaktır', metin: 'Meclis kararıyla batı sarnıcının kapısı mühürlenmiştir. İzinsiz girenler hakkında işlem yapılır.', gmNotu: 'Sarnıçtan kaçak mal geçirildiği için bir meclis üyesi mührü bilerek koydurdu.' },
  { tur: 'Aranıyor', ortamlar: ['Kasaba Meydanı', 'Liman İskelesi'], aciliyet: 'Acil', baslik: 'Çalıntı Gümüş Mühür', metin: 'Lonca deposundan kaybolan kartal armalı gümüş mührü getirene soru sorulmadan 80 altın ödenecek.', gmNotu: 'Mührü çalan kişi limandaki akşam teknesine binmeye hazırlanıyor.' },
  { tur: 'Söylenti', ortamlar: ['Kasaba Meydanı', 'Sınır Hanı'], aciliyet: 'Söylenti', baslik: 'Kulaktan Kulağa', metin: 'Hancı mırıldanıyor: "Üç gecedir saat kulesinin tepesinde fener ışığı yanıp sönüyor ama kapısı kilitli."', gmNotu: 'Kule tepesinde gizli mesajlaşma yapan iki casus var.' },
  { tur: 'Söylenti', ortamlar: ['Liman İskelesi'], aciliyet: 'Söylenti', baslik: 'Balıkçıların İddiası', metin: 'Sabah ağ çekenler, sisin içinden eski bir taş geminin geçtiğini ama hiç dalga bırakmadığını söylüyor.', gmNotu: 'Batık bir hayalet kadırga sisli gecelerde kıyıya yaklaşıyor.' },
  { tur: 'İş İlanı', ortamlar: ['Liman İskelesi'], aciliyet: 'Yüksek', baslik: 'Dalgıç ve Enkaz Kurtarma', metin: 'Fırtınada batan baharat teknesinden mühürlü kaptan sandığını çıkarana 70 altın ödül.', gmNotu: 'Enkazın etrafında dev bir ahtapot yuva yapmış.' },
  { tur: 'Söylenti', ortamlar: ['Sınır Hanı', 'Liman İskelesi'], aciliyet: 'Söylenti', baslik: 'Yabancı Kâtip', metin: 'Köşe masadaki pelerinli yolcu, eski kurganların haritasını çizen herkese kese dolusu gümüş ödüyor.', gmNotu: 'Kâtip aslında yasak bir harabeyi arayan akademi temsilcisi.' },
];

export function panoUret({ ortam = PANO_ORTAMLARI[0], adet = 5, rng = Math.random } = {}) {
  const secOrtam = PANO_ORTAMLARI.includes(ortam) ? ortam : PANO_ORTAMLARI[0];
  const uygun = ILANLAR.filter((x) => x.ortamlar.includes(secOrtam));
  const diger = ILANLAR.filter((x) => !x.ortamlar.includes(secOrtam));
  const havuz = [...uygun, ...diger];
  const n = Math.max(3, Math.min(havuz.length, Number(adet) || 5));
  const secilen = [];
  const kopyaUygun = [...uygun];
  while (secilen.length < n && kopyaUygun.length) {
    secilen.push(kopyaUygun.splice(Math.floor(rng() * kopyaUygun.length), 1)[0]);
  }
  const kopyaDiger = [...diger];
  while (secilen.length < n && kopyaDiger.length) {
    secilen.push(kopyaDiger.splice(Math.floor(rng() * kopyaDiger.length), 1)[0]);
  }
  return { ortam: secOrtam, ilanlar: secilen };
}

export function panoMetin(p) {
  return [
    `${p.ortam} — İlan Panosu ve Söylentiler`,
    '',
    ...p.ilanlar.map((x) => `[${x.tur} · ${x.aciliyet || 'Normal'}] ${x.baslik}\n${x.metin}${x.gmNotu ? `\n(GM Notu: ${x.gmNotu})` : ''}\n`),
  ].join('\n');
}

export function panoHtml(p) {
  return `<article class="rapor">
<h1>${esc(p.ortam)} — İlan Panosu</h1>
<p><small>Oyunculara elden verebileceğin veya sohbete atabileceğin, ortama uyarlı güncel duyurular.</small></p>
${p.ilanlar.map((x) => `<div style="margin:10px 0;padding:10px 12px;border-radius:8px;border:1px solid rgba(148,163,184,.25);">
  <h2 style="margin:0 0 4px;font-size:1rem;">[${esc(x.tur)}] ${esc(x.baslik)} <small style="opacity:.75;">(${esc(x.aciliyet || 'Normal')})</small></h2>
  <p style="margin:0 0 4px;">${esc(x.metin)}</p>
  ${x.gmNotu ? `<p class="t-small muted" style="margin:0;"><b>GM Gerçeği:</b> ${esc(x.gmNotu)}</p>` : ''}
</div>`).join('')}
</article>`;
}
