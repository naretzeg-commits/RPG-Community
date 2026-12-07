// Yazılı RP (Ülke RP) Turluk Kriz ve Olay Üretici — 4 Eksenli Devlet Etkisi (Hazine/İstikrar/Ordu/İtibar).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const KRIZ_TURLERI = ['Ekonomi ve Kıtlık', 'Diplomasi ve Sınır', 'Saray ve Hanedan', 'Doğa ve Salgın'];

const KRIZLER = {
  'Ekonomi ve Kıtlık': [
    { baslik: 'Tuz ve Tahıl Darboğazı', siddet: 'Yüksek', sure: '2 tur', etki: { hazine: -2, istikrar: -2, ordu: 0, itibar: -1 }, ozet: 'Kış erken bastırdı; sınır depolarındaki tahıl iki ay içinde tükenmek üzere ve ekmek fiyatları ikiye katlandı.', secenekler: ['A) Hazine açılıp dışarıdan tahıl alınır (-%20 hazine, istikrar korunur).', 'B) Loncalara tavan fiyat zorunluluğu getirilir (halk memnun, tüccarlar gergin).', 'C) Piyasa serbest bırakılır (hazine korunur, başkentte huzursuzluk riski).'] },
    { baslik: 'Gümüş Madeninde Grev', siddet: 'Orta', sure: '2 tur', etki: { hazine: -3, istikrar: -1, ordu: 0, itibar: 0 }, ozet: 'Ülkenin ana gümüş ocağında çalışma koşulları nedeniyle üretim tamamen durdu.', secenekler: ['A) Ücretler artırılır ve güvenlik önlemi alınır (gelir -%10, 2 tur sonra +%15 verim).', 'B) Muhafız gönderilip ocak zorla açılır (üretim hemen başlar, isyan riski artar).', 'C) Ocak işletmesi özel bir loncaya kiralanır (hızlı nakit, lonca nüfuzu büyür).'] },
    { baslik: 'Sahte Sikke Dalgası', siddet: 'Yüksek', sure: '1 tur', etki: { hazine: -2, istikrar: -1, ordu: 0, itibar: -2 }, ozet: 'Liman kentlerinde ayarı düşürülmüş sikkeler dolaşıma girdi; yabancı tüccarlar ödemeleri durdurdu.', secenekler: ['A) Eski sikkeler toplatılıp yeni basım yapılır (1 tur ticaret yavaşlar, güven tazelenir).', 'B) Gizli soruşturma açılıp kalpazan ağı çökertilir (casusluk/diplomasi testi).', 'C) Yalnızca vergide yeni sikke şartı konur (hızlı çözüm, yerel esnaf zarar görür).'] },
  ],
  'Diplomasi ve Sınır': [
    { baslik: 'Sınır Devriyesi Çatışması', siddet: 'Kritik', sure: '1 tur', etki: { hazine: 0, istikrar: -1, ordu: -2, itibar: -2 }, ozet: 'Komşu devletin öncü birliği sisli gecede sınır taşını geçti; iki muhafız yaralandı.', secenekler: ['A) Acil elçi gönderip özür ve tazminat talep et (barışçıl ama kararlı).', 'B) Sınır garnizonunu takviye et ve karşılık ver (caydırıcı, savaş riski yüksek).', 'C) Tarafsız bir üçüncü ülkeyi arabulucu çağır (zaman kazandırır).'] },
    { baslik: 'Kervan Vergisi Ambargosu', siddet: 'Orta', sure: '2 tur', etki: { hazine: -2, istikrar: 0, ordu: 0, itibar: -2 }, ozet: 'Ana ticaret ortağınız, geçitlerden geçen tüccarlarınıza tek taraflı %25 ek vergi koydu.', secenekler: ['A) Misilleme vergisi uygula (ticaret hacmi düşer, prestij korunur).', 'B) Alternatif deniz veya dağ rotasına yatırım yap (uzun vadeli çözüm).', 'C) Gizli görüşmeyle karşılıklı ayrıcalık antlaşması öner (diplomatik hamle).'] },
    { baslik: 'Sığınmacı Akını', siddet: 'Yüksek', sure: '2 tur', etki: { hazine: -1, istikrar: -2, ordu: 0, itibar: 1 }, ozet: 'Komşu bölgedeki iç karışıklık yüzünden binlerce sivil sınır kapısına dayandı.', secenekler: ['A) Sınırı aç ve geçici yerleşim kur (insan gücü artar, ilk tur erzak gideri).', 'B) Yalnızca zanaatkâr ve tüccarları seçerek kabul et (dengeli ama tepki çekebilir).', 'C) Sınırı kapat ve sınır dışına yardım gönder (istikrar korunur, itibar düşer).'] },
  ],
  'Saray ve Hanedan': [
    { baslik: 'Valinin Özerklik Talebi', siddet: 'Yüksek', sure: '2 tur', etki: { hazine: -1, istikrar: -3, ordu: -1, itibar: -1 }, ozet: 'Uzak bir eyaletin valisi, merkeze ödediği vergiyi yarıya indirmeyi ve kendi muhafızını tutmayı istiyor.', secenekler: ['A) Talebi kısmen kabul et, karşılığında askeri destek sözü al (barışçıl uzlaşma).', 'B) Valiyi görevden al ve merkeze çağır (otorite korunur, ayaklanma riski).', 'C) Eyalet içindeki rakip aileye destek vererek valiyi dengele (entrika hamlesi).'] },
    { baslik: 'Sarayda Gizli Mektup', siddet: 'Kritik', sure: '1 tur', etki: { hazine: 0, istikrar: -2, ordu: 0, itibar: -3 }, ozet: 'Başdanışmanın odasında yabancı bir elçiye yazılmış şifreli bir mektup ele geçirildi.', secenekler: ['A) Hemen tutuklayıp açık yargılama yap (ibret olur, sarayda kutuplaşma).', 'B) Şifreyi çözüp yanlış bilgi sızdırarak çift taraflı kullan (yüksek risk/ödül).', 'C) Sessizce görevden alıp uzak bir kaleye sür (skandal önlenir).'] },
    { baslik: 'Veraset Tartışması', siddet: 'Yüksek', sure: '3 tur', etki: { hazine: 0, istikrar: -3, ordu: -1, itibar: -1 }, ozet: 'İki güçlü hanedan kolu, veliahtın eğitimi ve gelecekteki unvanı üzerinde açıkça karşı karşıya geldi.', secenekler: ['A) Ortak meclis kurup iki tarafa da söz hakkı tanı (denge politikası).', 'B) Tek bir kolu kesin biçimde destekle (hızlı karar, diğer taraf muhalefete geçer).', 'C) Veliahtı tarafsız bir akademiye/sınır görevine gönder (tansiyonu düşürür).'] },
  ],
  'Doğa ve Salgın': [
    { baslik: 'Liman Ateşi Salgını', siddet: 'Kritik', sure: '2 tur', etki: { hazine: -2, istikrar: -3, ordu: -1, itibar: 0 }, ozet: 'Yabancı bir ticaret gemisinden liman mahallesine hızla yayılan ateşli bir hastalık bulaştı.', secenekler: ['A) Limanı 1 tur tam karantinaya al (ticaret durur, yayılım kesilir).', 'B) Şifahaneler aç ve şifacı loncasına bütçe ver (hazine gideri, halk morali yüksek).', 'C) Yalnızca gemi mürettebatını izole et (ticaret sürer, yayılma riski yüksek).'] },
    { baslik: 'Büyük Nehir Taşkını', siddet: 'Yüksek', sure: '2 tur', etki: { hazine: -2, istikrar: -2, ordu: -1, itibar: 0 }, ozet: 'Bahar yağmurları ana nehri taşırdı; iki taş köprü yıkıldı ve tarlalar su altında kaldı.', secenekler: ['A) Orduyu kurtarma ve set onarımına seferber et (hızlı toparlanma, askeri hazırlık düşer).', 'B) Hasar gören bölgeden bu tur vergi alma (halk desteği, gelir kaybı).', 'C) Yeni taş kemer köprü projesi başlat (2 tur sürer, kalıcı ticaret bonusu).'] },
    { baslik: 'Kurak Yaz ve Kuyuların Çekilmesi', siddet: 'Orta', sure: '3 tur', etki: { hazine: -1, istikrar: -2, ordu: 0, itibar: 0 }, ozet: 'Üç aydır tek damla yağmur düşmedi; iç bölgelerde kuyular kurudu ve otlaklar sarardı.', secenekler: ['A) Eski su kemerlerini onar ve su dağıtımını karneye bağla (düzenli ama yavaş).', 'B) Komşu nehir eyaletinden su geçiş hakkı satın al (diplomatik çözüm).', 'C) Sürüleri yüksek yaylalara taşı ve kışlık yem stokla (kırsal ekonomiyi kurtarır).'] },
  ],
};

export function krizUret({ tur = KRIZ_TURLERI[0], ulke = 'Devlet', rng = Math.random } = {}) {
  const havuz = KRIZLER[tur] || KRIZLER[KRIZ_TURLERI[0]];
  const k = havuz[Math.floor(rng() * havuz.length)];
  return { tur, ulke: String(ulke || 'Devlet').trim(), ...k };
}

export function krizMarkdown(k) {
  const e = k.etki || { hazine: 0, istikrar: 0, ordu: 0, itibar: 0 };
  return [
    `**[TUR OLAYI · ${k.tur.toLocaleUpperCase('tr')}] ${k.baslik}**`,
    `Hedef: ${k.ulke} · Şiddet: ${k.siddet || 'Yüksek'} · Müdahale Süresi: ${k.sure || '1 tur'}`,
    `Müdahale Edilmezse Baskı: Hazine ${e.hazine} | İstikrar ${e.istikrar} | Ordu ${e.ordu} | İtibar ${e.itibar}`,
    '',
    k.ozet,
    '',
    '**Karar Seçenekleri:**',
    ...k.secenekler.map((s) => `• ${s}`),
    '',
    '_Not: Oyuncu tur hamlesinde A, B veya C seçeneğini ya da kendi özgün çözümünü belirtebilir._',
  ].join('\n');
}

export function krizHtml(k) {
  const e = k.etki || { hazine: 0, istikrar: 0, ordu: 0, itibar: 0 };
  const rozet = (ad, v) => `<span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:.78rem;font-weight:700;border:1px solid ${v < 0 ? '#e4002b' : v > 0 ? '#22c55e' : 'rgba(148,163,184,.5)'};color:${v < 0 ? '#f87171' : v > 0 ? '#4ade80' : 'inherit'};">${ad}: ${v > 0 ? '+' + v : v}</span>`;
  return `<article class="rapor">
<h1>${esc(k.baslik)} <small>(${esc(k.tur)})</small></h1>
<p><b>Etkilenen taraf:</b> ${esc(k.ulke)} · <b>Şiddet:</b> ${esc(k.siddet || 'Yüksek')} · <b>Süre:</b> ${esc(k.sure || '1 tur')}</p>
<div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 12px;">
  ${rozet('Hazine', e.hazine)}${rozet('İstikrar', e.istikrar)}${rozet('Ordu', e.ordu)}${rozet('İtibar', e.itibar)}
</div>
<p>${esc(k.ozet)}</p>
<h2>Oyuncu seçenekleri</h2>
<ul>${k.secenekler.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
</article>`;
}
