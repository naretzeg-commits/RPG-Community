// Yazılı RP (Ülke RP) Turluk Kriz ve Olay Üretici — A/B/C seçenekli GM karar kartları.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const KRIZ_TURLERI = ['Ekonomi ve Kıtlık', 'Diplomasi ve Sınır', 'Saray ve Hanedan', 'Doğa ve Salgın'];

const KRIZLER = {
  'Ekonomi ve Kıtlık': [
    { baslik: 'Tuz ve Tahıl Darboğazı', ozet: 'Kış erken bastırdı; sınır depolarındaki tahıl iki ay içinde tükenmek üzere ve ekmek fiyatları ikiye katlandı.', secenekler: ['A) Hazine açılıp dışarıdan tahıl alınır (-%20 hazine, istikrar korunur).', 'B) Loncalara tavan fiyat zorunluluğu getirilir (halk memnun, tüccarlar gergin).', 'C) Piyasa serbest bırakılır (hazine korunur, başkentte huzursuzluk riski).'] },
    { baslik: 'Gümüş Madeninde Grev', ozet: 'Ülkenin ana gümüş ocağında çalışma koşulları nedeniyle üretim tamamen durdu.', secenekler: ['A) Ücretler artırılır ve güvenlik önlemi alınır (gelir -%10, 2 tur sonra +%15 verim).', 'B) Muhafız gönderilip ocak zorla açılır (üretim hemen başlar, isyan riski artar).', 'C) Ocak işletmesi özel bir loncaya kiralanır (hızlı nakit, lonca nüfuzu büyür).'] },
    { baslik: 'Sahte Sikke Dalgası', ozet: 'Liman kentlerinde ayarı düşürülmüş sikkeler dolaşıma girdi; yabancı tüccarlar ödemeleri durdurdu.', secenekler: ['A) Eski sikkeler toplatılıp yeni basım yapılır (1 tur ticaret yavaşlar, güven tazelenir).', 'B) Gizli soruşturma açılıp kalpazan ağı çökertilir (casusluk/diplomasi testi).', 'C) Yalnızca vergide yeni sikke şartı konur (hızlı çözüm, yerel esnaf zarar görür).'] },
  ],
  'Diplomasi ve Sınır': [
    { baslik: 'Sınır Devriyesi Çatışması', ozet: 'Komşu devletin öncü birliği sisli gecede sınır taşını geçti; iki muhafız yaralandı.', secenekler: ['A) Acil elçi gönderip özür ve tazminat talep et (barışçıl ama kararlı).', 'B) Sınır garnizonunu takviye et ve karşılık ver (caydırıcı, savaş riski yüksek).', 'C) Tarafsız bir üçüncü ülkeyi arabulucu çağır (zaman kazandırır).'] },
    { baslik: 'Kervan Vergisi Ambargosu', ozet: 'Ana ticaret ortağınız, geçitlerden geçen tüccarlarınıza tek taraflı %25 ek vergi koydu.', secenekler: ['A) Misilleme vergisi uygula (ticaret hacmi düşer, prestij korunur).', 'B) Alternatif deniz veya dağ rotasına yatırım yap (uzun vadeli çözüm).', 'C) Gizli görüşmeyle karşılıklı ayrıcalık antlaşması öner (diplomatik hamle).'] },
    { baslik: 'Sığınmacı Akını', ozet: 'Komşu bölgedeki iç karışıklık yüzünden binlerce sivil sınır kapısına dayandı.', secenekler: ['A) Sınırı aç ve geçici yerleşim kur (insan gücü artar, ilk tur erzak gideri).', 'B) Yalnızca zanaatkâr ve tüccarları seçerek kabul et (dengeli ama tepki çekebilir).', 'C) Sınırı kapat ve sınır dışına yardım gönder (istikrar korunur, itibar düşer).'] },
  ],
  'Saray ve Hanedan': [
    { baslik: 'Valinin Özerklik Talebi', ozet: 'Uzak bir eyaletin valisi, merkeze ödediği vergiyi yarıya indirmeyi ve kendi muhafızını tutmayı istiyor.', secenekler: ['A) Talebi kısmen kabul et, karşılığında askeri destek sözü al (barışçıl uzlaşma).', 'B) Valiyi görevden al ve merkeze çağır (otorite korunur, ayaklanma riski).', 'C) Eyalet içindeki rakip aileye destek vererek valiyi dengele (entrika hamlesi).'] },
    { baslik: 'Sarayda Gizli Mektup', ozet: 'Başdanışmanın odasında yabancı bir elçiye yazılmış şifreli bir mektup ele geçirildi.', secenekler: ['A) Hemen tutuklayıp açık yargılama yap (ibret olur, sarayda kutuplaşma).', 'B) Şifreyi çözüp yanlış bilgi sızdırarak çift taraflı kullan (yüksek risk/ödül).', 'C) Sessizce görevden alıp uzak bir kaleye sür (skandal önlenir).'] },
    { baslik: 'Veraset Tartışması', ozet: 'İki güçlü hanedan kolu, veliahtın eğitimi ve gelecekteki unvanı üzerinde açıkça karşı karşıya geldi.', secenekler: ['A) Ortak meclis kurup iki tarafa da söz hakkı tanı (denge politikası).', 'B) Tek bir kolu kesin biçimde destekle (hızlı karar, diğer taraf muhalefete geçer).', 'C) Veliahtı tarafsız bir akademiye/sınır görevine gönder (tansiyonu düşürür).'] },
  ],
  'Doğa ve Salgın': [
    { baslik: 'Liman Ateşi Salgını', ozet: 'Yabancı bir ticaret gemisinden liman mahallesine hızla yayılan ateşli bir hastalık bulaştı.', secenekler: ['A) Limanı 1 tur tam karantinaya al (ticaret durur, yayılım kesilir).', 'B) Şifahaneler aç ve şifacı loncasına bütçe ver (hazine gideri, halk morali yüksek).', 'C) Yalnızca gemi mürettebatını izole et (ticaret sürer, yayılma riski yüksek).'] },
    { baslik: 'Büyük Nehir Taşkını', ozet: 'Bahar yağmurları ana nehri taşırdı; iki taş köprü yıkıldı ve tarlalar su altında kaldı.', secenekler: ['A) Orduyu kurtarma ve set onarımına seferber et (hızlı toparlanma, askeri hazırlık düşer).', 'B) Hasar gören bölgeden bu tur vergi alma (halk desteği, gelir kaybı).', 'C) Yeni taş kemer köprü projesi başlat (2 tur sürer, kalıcı ticaret bonusu).'] },
    { baslik: 'Kurak Yaz ve Kuyuların Çekilmesi', ozet: 'Üç aydır tek damla yağmur düşmedi; iç bölgelerde kuyular kurudu ve otlaklar sarardı.', secenekler: ['A) Eski su kemerlerini onar ve su dağıtımını karneye bağla (düzenli ama yavaş).', 'B) Komşu nehir eyaletinden su geçiş hakkı satın al (diplomatik çözüm).', 'C) Sürüleri yüksek yaylalara taşı ve kışlık yem stokla (kırsal ekonomiyi kurtarır).'] },
  ],
};

export function krizUret({ tur = KRIZ_TURLERI[0], ulke = 'Devlet', rng = Math.random } = {}) {
  const havuz = KRIZLER[tur] || KRIZLER[KRIZ_TURLERI[0]];
  const k = havuz[Math.floor(rng() * havuz.length)];
  return { tur, ulke: String(ulke || 'Devlet').trim(), ...k };
}

export function krizMarkdown(k) {
  return [
    `**[TUR OLAYI · ${k.tur.toLocaleUpperCase('tr')}] ${k.baslik}**`,
    `Hedef: ${k.ulke}`,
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
  return `<article class="rapor">
<h1>${esc(k.baslik)} <small>(${esc(k.tur)})</small></h1>
<p><b>Etkilenen taraf:</b> ${esc(k.ulke)}</p>
<p>${esc(k.ozet)}</p>
<h2>Oyuncu seçenekleri</h2>
<ul>${k.secenekler.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
</article>`;
}
