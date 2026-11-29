// Han İlan Panosu ve Söylenti Üretici (oyunculara verilecek A4 / PNG handout).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const PANO_ORTAMLARI = ['Kasaba Meydanı', 'Sınır Hanı', 'Liman İskelesi'];

const ILANLAR = [
  { tur: 'İş İlanı', baslik: 'Kervan Muhafızı Aranıyor', metin: 'Tuz Geçidi\'ne gidecek 6 katırlık kervan için 3 günlüğüne silahlı refakatçi. Ücret: 45 altın + yemek.' },
  { tur: 'Kayıp', baslik: 'Kayıp Çırak — Ödüllü', metin: 'Demirci ocağından Yunus iki gündür dönmedi; en son eski değirmen yolunda görüldü. Bulanlara 30 altın.' },
  { tur: 'Ödül', baslik: 'Gece Kurdu İzleri', metin: 'Ağıllara dadanan iri kara kurdu uzaklaştırana muhtarlıktan 60 altın ve ücretsiz ahır hakkı.' },
  { tur: 'Tıbbi', baslik: 'Nadir Yayla Otu', metin: 'Şifacı Meryem, yüksek kayalıklarda açan 3 demet ayçiçeği kökü getirene 2 İyileştirme İksiri verecek.' },
  { tur: 'Duyuru', baslik: 'Eski Sarnıca Giriş Yasaktır', metin: 'Meclis kararıyla batı sarnıcının kapısı mühürlenmiştir. İzinsiz girenler hakkında işlem yapılır.' },
  { tur: 'Aranıyor', baslik: 'Çalıntı Gümüş Mühür', metin: 'Lonca deposundan kaybolan kartal armalı gümüş mührü getirene soru sorulmadan 80 altın ödenecek.' },
  { tur: 'Söylenti', baslik: 'Kulaktan Kulağa', metin: 'Hancı fısıldıyor: "Üç gecedir saat kulesinin tepesinde fener ışığı yanıp sönüyor ama kapısı kilitli."' },
  { tur: 'Söylenti', baslik: 'Balıkçıların İddiası', metin: 'Sabah ağ çekenler, sisin içinden eski bir taş geminin geçtiğini ama hiç dalga bırakmadığını söylüyor.' },
  { tur: 'Söylenti', baslik: 'Yabancı Kâtip', metin: 'Köşe masadaki pelerinli yolcu, eski kurganların haritasını çizen herkese kese dolusu gümüş ödüyor.' },
];

export function panoUret({ ortam = PANO_ORTAMLARI[0], adet = 5, rng = Math.random } = {}) {
  const havuz = [...ILANLAR];
  const n = Math.max(3, Math.min(havuz.length, Number(adet) || 5));
  const secilen = [];
  for (let i = 0; i < n; i++) {
    secilen.push(havuz.splice(Math.floor(rng() * havuz.length), 1)[0]);
  }
  return { ortam, ilanlar: secilen };
}

export function panoMetin(p) {
  return [
    `${p.ortam} — İlan Panosu ve Söylentiler`,
    '',
    ...p.ilanlar.map((x) => `[${x.tur}] ${x.baslik}\n${x.metin}\n`),
  ].join('\n');
}

export function panoHtml(p) {
  return `<article class="rapor">
<h1>${esc(p.ortam)} — İlan Panosu</h1>
<p><small>Oyunculara elden verebileceğin veya sohbete atabileceğin güncel duyurular.</small></p>
${p.ilanlar.map((x) => `<h2>[${esc(x.tur)}] ${esc(x.baslik)}</h2><p>${esc(x.metin)}</p>`).join('')}
</article>`;
}
