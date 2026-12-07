// Anadolu ve Bozkır Yolculuk Motoru — Biyom, Hava, Erzak ve Tehlike Zinciri (Hexcrawl).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ARAZILER = ['Bozkır ve Yayla', 'Dağ Geçidi', 'Orman ve Vadi', 'Kıyı ve Deniz'];
export const MEVSIMLER = ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'];

export const BIYOM_KURALLARI = {
  'Bozkır ve Yayla': { hizCarpan: 1.0, yonZD: 11, yemZD: 14, suKatsayi: 1.2, tehlikeBaz: 25, not: 'Açık görüş mesafesi; gölge ve su kaynağı seyrektir.' },
  'Dağ Geçidi': { hizCarpan: 0.7, yonZD: 14, yemZD: 16, suKatsayi: 1.0, tehlikeBaz: 45, not: 'Dik tırmanış ve dar geçitler günlük mesafeyi %30 azaltır.' },
  'Orman ve Vadi': { hizCarpan: 0.85, yonZD: 13, yemZD: 10, suKatsayi: 0.9, tehlikeBaz: 35, not: 'Av ve su boldur ama sık ağaçlık yön bulmayı zorlaştırır.' },
  'Kıyı ve Deniz': { hizCarpan: 0.95, yonZD: 12, yemZD: 11, suKatsayi: 1.1, tehlikeBaz: 30, not: 'Gelgit ve sert rüzgâr kıyı rotasını aniden kapatabilir.' },
};

const HAVA_DURUMLARI = {
  acik: { ad: 'Açık ve durgun', renk: '#22c55e', hiz: 1.0, su: 1.0, yonArtis: 0, tehlikeArtis: 0, etki: 'Seyir için elverişli; ek ceza yok.' },
  serin: { ad: 'Parçalı bulutlu, serin rüzgâr', renk: '#38bdf8', hiz: 1.0, su: 0.95, yonArtis: 0, tehlikeArtis: 5, etki: 'Uzun yürüyüş için ideal; gece ateşi gerekir.' },
  sicak: { ad: 'Kavurucu güneş ve kuru rüzgâr', renk: '#f97316', hiz: 0.9, su: 1.5, yonArtis: 1, tehlikeArtis: 15, etki: 'Su tüketimi %50 artar; öğle yürüyüşü ZD 12 DAY (Yorgunluk) ister.' },
  yagmur: { ad: 'Sağanak yağmur ve çamur', renk: '#60a5fa', hiz: 0.8, su: 0.8, yonArtis: 2, tehlikeArtis: 15, etki: 'Zemin ağırlaşır; açık ateş yakmak zorlaşır (ZD 13 Hayatta Kalma).' },
  sis: { ad: 'Yoğun sis ve düşük görüş', renk: '#94a3b8', hiz: 0.85, su: 1.0, yonArtis: 3, tehlikeArtis: 20, etki: 'Görüş 9 m ile sınırlı; pusu ve kaybolma riski yükselir.' },
  firtina: { ad: 'Sert fırtına / tipi', renk: '#e4002b', hiz: 0.6, su: 1.1, yonArtis: 4, tehlikeArtis: 30, etki: 'Menzilli atışlar dezavantajlı; sığınaksız konaklama 1 seviye Yorgunluk verir.' },
};

const HAVA_AGIRLIK = {
  İlkbahar: { acik: 25, serin: 30, yagmur: 28, sis: 12, firtina: 5, sicak: 0 },
  Yaz: { acik: 32, serin: 14, sicak: 36, yagmur: 6, sis: 4, firtina: 8 },
  Sonbahar: { acik: 16, serin: 28, yagmur: 24, sis: 22, firtina: 10, sicak: 0 },
  Kış: { acik: 10, serin: 18, yagmur: 10, sis: 22, firtina: 40, sicak: 0 },
};

const OLAYLAR = {
  'Bozkır ve Yayla': [
    { baslik: 'Terk edilmiş kervansaray', sahne: 'Yol kenarında kapısı aralık eski bir taş han. Avluda hâlâ ılık bir ocak külleri ve unutulmuş bir demir çan var.', secenek: 'İz sür (ZD 12 Hayatta Kalma) ya da geceyi içeride geçir.', tehlike: 'Orta' },
    { baslik: 'Yörük obasının uyarısı', sahne: 'Üç çoban, koyunların iki gecedir eski kurgan yönüne gitmeyi reddettiğini anlatır. Karşılığında taze ayran ve yol tarifi verirler.', secenek: 'Kurgandan dolaş (+1 gün) veya meraktan yaklaş.', tehlike: 'Düşük' },
    { baslik: 'Tuz kervanı mola yeri', sahne: 'On katırlı tuz kervanı kırık tekerlek yüzünden durmuş. Kervanbaşı yardım edene bir sonraki kasabada bedava konaklama sözü verir.', secenek: 'Tamire yardım et (ZD 11 Zanaat/Güç) ya da ticaret yap.', tehlike: 'Düşük' },
    { baslik: 'Rüzgârın getirdiği ıslık', sahne: 'Ufukta toz hortumu belirir; rüzgâr eski bir taş anıtın deliklerinden geçerek insan sesini andıran bir uğultu çıkarır.', secenek: 'Sığınak bul (ZD 12 Hayatta Kalma) veya anıtı incele.', tehlike: 'Yüksek' },
  ],
  'Dağ Geçidi': [
    { baslik: 'Çökmüş taş köprü', sahne: 'Kanyonu aşan kemer köprünün orta taşı kaymış; altından hızlı bir dağ çayı akıyor.', secenek: 'Halatla geçiş kur (ZD 12 Atletizm) veya yarım günlük yan patikayı dene.', tehlike: 'Yüksek' },
    { baslik: 'Sınır gözcüsü kulesi', sahne: 'Terk edilmiş sanılan taş kuleden ince bir duman yükseliyor. Yaşlı bir keşiş ya da eski bir bekçi geçitten geçenlerden haber topluyor.', secenek: 'Bilgi takası yap (ZD 11 İkna) veya gizlice geç.', tehlike: 'Düşük' },
    { baslik: 'Taş yığını işareti', sahne: 'Patikanın iki yanına yeni dizilmiş yedi küçük taş yığını. Bölgede bu, "ileride tehlike var" anlamına gelir.', secenek: 'Pusu izi ara (ZD 13 Algı) ya da temkinli ilerle.', tehlike: 'Yüksek' },
    { baslik: 'Mağara ağzında soğuk rüzgâr', sahne: 'Kayalık yamaçta rüzgârı içeri çeken dar bir yarık. Girişte paslı bir fener asılı.', secenek: 'Gece fırtınasından korunmak için gir veya işaretle ve geç.', tehlike: 'Orta' },
  ],
  'Orman ve Vadi': [
    { baslik: 'Ağaç kovuğunda adak', sahne: 'Yaşlı bir meşenin kovuğuna temiz bezler bağlanmış ve küçük bir bakır tas bırakılmış.', secenek: 'Saygı gösterip geç ya da Doğa/Din (ZD 12) ile anlamını çöz.', tehlike: 'Düşük' },
    { baslik: 'Oduncu kampı', sahne: 'Üç oduncu baltalarını bırakıp sessizce dinleniyor; dere kenarında insan boyunda tuhaf ayak izleri gördüklerini söylüyorlar.', secenek: 'İzleri incele (ZD 12 Doğa) veya kampı paylaş.', tehlike: 'Orta' },
    { baslik: 'Sisli dere geçidi', sahne: 'Vadinin tabanını kaplayan yoğun sis yüzünden görüş 6 metreye düşer. Karşı kıyıdan hafif bir çıngırak sesi gelir.', secenek: 'Sese doğru seslen veya sessizce sığ geçit ara.', tehlike: 'Yüksek' },
    { baslik: 'Yıkık değirmen', sahne: 'Çarkı hâlâ dönen ama sahibi ortada olmayan bir su değirmeni. Un çuvallarının arasında mühürlü bir mektup durur.', secenek: 'Mektubu al ya da sahibini bekle.', tehlike: 'Orta' },
  ],
  'Kıyı ve Deniz': [
    { baslik: 'Karaya vurmuş sandık', sahne: 'Sabah gelgiti yosunlu bir sedir sandığı kumsala atmış. Kilidi paslı ama kapağında bilinmeyen bir liman mührü var.', secenek: 'Kilidi aç (ZD 12 El Çabukluğu) veya yakın limana bildir.', tehlike: 'Orta' },
    { baslik: 'Fener bekçisinin işareti', sahne: 'Kayalık burundaki fener gündüz vakti iki kez yanıp söner: denizciler arasında bu, yardım veya uyarı çağrısıdır.', secenek: 'Kayalıklara tırman ya da tekneyle yanaş.', tehlike: 'Orta' },
    { baslik: 'Balıkçıların fısıltısı', sahne: 'Ağlarını onaran balıkçılar, son üç gecedir açıkta fener gibi parlayan bir gölge gördüklerini ve o koya girmediklerini anlatır.', secenek: 'Koya yönel veya haritada işaretle.', tehlike: 'Yüksek' },
    { baslik: 'Tuzlu mağara', sahne: 'Sular çekilince ortaya çıkan kıyı mağarasında eski bir gemi enkazının kaburgaları görünür.', secenek: 'Sular yükselmeden (1 saat) hızla ara.', tehlike: 'Yüksek' },
  ],
};

const MEVSIM_ETKISI = {
  'İlkbahar': 'Eriyen karlar ve bahar yağmuru yüzünden zemin çamurlu; dereler normalden hızlı akar.',
  'Yaz': 'Öğle sıcağı su tüketimini artırır; gölge ve kuyu bulmak yolculuğun ritmini belirler.',
  'Sonbahar': 'Erken çöken sis ve sert rüzgâr görüşü azaltır; yapraklar izleri örter.',
  'Kış': 'Dondurucu ayaz ve erken karanlık ateş yakmayı zorunlu kılar; açıkta konaklamak Dayanıklılık testi (ZD 12) gerektirebilir.',
};

function agirlikliHavaSec(mevsim, arazi, rng) {
  const baz = { ...(HAVA_AGIRLIK[mevsim] || HAVA_AGIRLIK['İlkbahar']) };
  if (arazi === 'Dağ Geçidi') { baz.firtina += 12; baz.sis += 10; }
  if (arazi === 'Bozkır ve Yayla' && mevsim === 'Yaz') { baz.sicak += 15; }
  if (arazi === 'Kıyı ve Deniz') { baz.sis += 8; baz.yagmur += 6; }
  const toplam = Object.values(baz).reduce((a, b) => a + b, 0);
  let r = rng() * toplam;
  for (const [k, w] of Object.entries(baz)) {
    r -= w;
    if (r <= 0) return k;
  }
  return 'acik';
}

export function yolculukUret({ arazi = ARAZILER[0], mevsim = MEVSIMLER[0], km = 120, kisi = 4, tempo = 36, binek = 1, rng = Math.random } = {}) {
  const secArazi = BIYOM_KURALLARI[arazi] ? arazi : ARAZILER[0];
  const secMevsim = MEVSIM_ETKISI[mevsim] ? mevsim : MEVSIMLER[0];
  const biyom = BIYOM_KURALLARI[secArazi];
  const havuz = OLAYLAR[secArazi];
  const havaKod = agirlikliHavaSec(secMevsim, secArazi, rng);
  const havaObj = HAVA_DURUMLARI[havaKod];
  const olay = havuz[Math.floor(rng() * havuz.length)];

  const yonZD = biyom.yonZD + havaObj.yonArtis + (tempo === 48 ? 2 : tempo === 27 ? -1 : 0);
  const yemZD = biyom.yemZD + (secMevsim === 'Kış' ? 4 : 0);
  const tehlikeSkor = Math.min(95, biyom.tehlikeBaz + havaObj.tehlikeArtis + (tempo === 48 ? 10 : 0));

  // Çok günlük biyom-hava-erzak-tehlike zinciri simülasyonu (maks 10 gün önizleme)
  const mesafe = Math.max(1, Number(km) || 120);
  const grup = Math.max(1, Number(kisi) || 4);
  const bazHiz = (Number(tempo) || 36) * (Number(binek) || 1) * biyom.hizCarpan;
  const gunler = [];
  let kalanKm = mesafe;
  let toplamKumanya = 0;
  let toplamSu = 0;
  let oncekiHava = havaKod;

  for (let g = 1; g <= 14 && kalanKm > 0; g++) {
    const gunHavaKod = g === 1 ? havaKod : (rng() < 0.45 ? oncekiHava : agirlikliHavaSec(secMevsim, secArazi, rng));
    oncekiHava = gunHavaKod;
    const gh = HAVA_DURUMLARI[gunHavaKod];
    const gunKm = Math.max(8, Math.round(bazHiz * gh.hiz));
    const alinan = Math.min(kalanKm, gunKm);
    kalanKm -= alinan;
    const gunKumanya = grup;
    const gunSu = Math.round(grup * 4 * biyom.suKatsayi * gh.su);
    toplamKumanya += gunKumanya;
    toplamSu += gunSu;
    const gunOlay = g === 1 ? olay : (rng() < (biyom.tehlikeBaz + gh.tehlikeArtis) / 110 ? havuz[(g + Math.floor(rng() * havuz.length)) % havuz.length] : null);
    gunler.push({
      gun: g,
      hava: gh.ad,
      renk: gh.renk,
      km: alinan,
      su: gunSu,
      kumanya: gunKumanya,
      yonZD: biyom.yonZD + gh.yonArtis,
      olay: gunOlay ? gunOlay.baslik : 'Sorunsuz seyir',
      tehlikeli: Boolean(gunOlay && gunOlay.tehlike === 'Yüksek'),
    });
  }

  return {
    arazi: secArazi,
    mevsim: secMevsim,
    hava: havaObj.ad,
    havaRenk: havaObj.renk,
    havaEtki: havaObj.etki,
    mevsimNotu: MEVSIM_ETKISI[secMevsim],
    biyomNotu: biyom.not,
    yonZD,
    yemZD,
    tehlikeSkor,
    toplamGun: gunler.length,
    toplamKumanya,
    toplamSu,
    gunler,
    ...olay,
  };
}

export function yolculukSvg(y) {
  const gunler = (y.gunler || []).slice(0, 8);
  if (!gunler.length) return '';
  const w = 560;
  const step = w / gunler.length;
  return `<svg class="yol-svg" viewBox="0 0 560 94" role="img" aria-label="Günlük hava ve rota zinciri grafiği">
  <text x="0" y="13" fill="currentColor" font-size="10.5" font-weight="700">GÜNLÜK ROTA &amp; HAVA ZİNCİRİ (${y.toplamGun} GÜN · ${y.toplamKumanya} KUMANYA · ${y.toplamSu} L SU)</text>
  <line x1="16" y1="42" x2="${w - 16}" y2="42" stroke="currentColor" stroke-width="2" opacity=".2"/>
  ${gunler.map((g, i) => {
    const cx = Math.round(step * i + step / 2);
    return `<g>
      <circle cx="${cx}" cy="42" r="${g.tehlikeli ? 11 : 9}" fill="${g.renk}" opacity=".9" stroke="currentColor" stroke-width="1"/>
      <text x="${cx}" y="45.5" text-anchor="middle" fill="#101010" font-size="9.5" font-weight="700">${g.gun}</text>
      <text x="${cx}" y="68" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">${g.km} km</text>
      <text x="${cx}" y="81" text-anchor="middle" fill="currentColor" opacity=".72" font-size="8.5">ZD ${g.yonZD} · ${g.su}L</text>
    </g>`;
  }).join('')}
</svg>`;
}

export function yolculukMetin(y) {
  const satirlar = [
    `# Yolculuk Zinciri — ${y.arazi} (${y.mevsim})`,
    `Hava: ${y.hava} (${y.havaEtki})`,
    `Yön Bulma ZD ${y.yonZD} · Yem/Su Bulma ZD ${y.yemZD} · Tehlike Yoğunluğu %${y.tehlikeSkor}`,
    `Toplam: ${y.toplamGun} gün · ${y.toplamKumanya} kumanya · ${y.toplamSu} L su`,
    '',
    `## Öne Çıkan Olay: ${y.baslik}`,
    y.sahne,
    `Seçenek / Test: ${y.secenek}`,
  ];
  if (y.gunler?.length) {
    satirlar.push('', '## Günlük Seyir Defteri', ...y.gunler.map((g) => `- Gün ${g.gun}: ${g.km} km · ${g.hava} · Yön ZD ${g.yonZD} · ${g.su} L su · ${g.olay}`));
  }
  return satirlar.join('\n');
}

export function yolculukHtml(y) {
  const tablo = y.gunler?.length
    ? `<h2>Günlük Seyir &amp; Erzak Zinciri</h2>
    <table class="yol-tablo"><thead><tr><th>Gün</th><th>Mesafe</th><th>Hava</th><th>Yön ZD</th><th>Su</th><th>Olay</th></tr></thead>
    <tbody>${y.gunler.map((g) => `<tr><td><b>${g.gun}</b></td><td>${g.km} km</td><td><span class="yol-nokta" style="background:${g.renk};"></span>${esc(g.hava)}</td><td>ZD ${g.yonZD}</td><td>${g.su} L</td><td>${esc(g.olay)}</td></tr>`).join('')}</tbody></table>`
    : '';
  return `<article class="rapor">
<h1>${esc(y.baslik)}</h1>
<div class="yol-rozetler">
  <span class="yol-rozet">${esc(y.arazi)} · ${esc(y.mevsim)}</span>
  <span class="yol-rozet">Yön Bulma ZD ${y.yonZD}</span>
  <span class="yol-rozet">Yem Bulma ZD ${y.yemZD}</span>
  <span class="yol-rozet">Tehlike %${y.tehlikeSkor}</span>
</div>
${yolculukSvg(y)}
<h2>Sahne</h2>
<p>${esc(y.sahne)}</p>
<h2>Hava &amp; Biyom Etkisi</h2>
<p><b>${esc(y.hava)}:</b> ${esc(y.havaEtki)} ${esc(y.biyomNotu)}</p>
<p class="t-small muted">${esc(y.mevsimNotu)}</p>
<h2>Oyuncu seçenekleri</h2>
<p>${esc(y.secenek)}</p>
${tablo}
</article>`;
}
