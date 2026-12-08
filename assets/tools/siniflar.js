// D&D 5e SRD 5.1 (CC BY 4.0) 12 temel sınıf Türkçe başvuru verisi ve detay bilgileri.

export const ROLLER = ['Tümü', 'Ön saf', 'Destek', 'Büyücü', 'Keşif ve gizlilik'];

export const SINIFLAR = [
  {
    slug: 'barbar', karakterId: 'barbar', en: 'Barbarian', tr: 'Barbar', rol: 'Ön saf', canZari: 'd12', ana: 'Güç', kurtarma: 'GÜÇ, DAY', zirh: 'Hafif, orta zırh, kalkan', gorsel: 'barbar.jpg',
    ozet: 'Öfke (Rage) ile fiziksel hasara direnç kazanır, en yüksek can puanına sahip ön saf savaşçısıdır.',
    kime: 'Doğrudan öne atılıp yüksek hasar almak ve vermek isteyenlere.',
    ozellikler: ['1. Seviye — Öfke (Rage): Bonus eylemle başlar; kesici, delici, ezici hasara direnç ve yakın dövüş hasar bonusu.', '1. Seviye — Zırhsız Savunma: Zırh giymiyorken ZS = 10 + ÇEV + DAY.', '2. Seviye — Pervasız Saldırı & Tehlike Hissi: Saldırılarda avantaj alma seçeneği ve tuzak/alan etkilerinde ÇEV kurtarma avantajı.'],
    ipuclari: ['Öfke sürerken her tur ya saldır ya da hasar al; aksi halde öfke söner.', 'En yüksek puanlarını Güç ve Dayanıklılığa ver; kalkanla zırhsız savunmanı daha da yükseltebilirsin.'],
    ozgunAltSinif: {
      id: 'alperen', ad: 'Alperen / Deli Yolu', seviye: 3,
      ozet: 'Savaş meydanında zırhsız ve korkusuzca öne atılan, narasıyla safları yaran bozkır ve sınır akıncısı.',
      ozellikler: [
        [3, 'Akın Narası: Öfke başlattığında 9 m içindeki seçtiğin düşmanlar BİL kurtarma (ZD = 8 + Uzmanlık + DAY) atar; başarısız olanlar ilk turda sana karşı dezavantajlı saldırır.'],
        [6, 'Demir Yürek: Öfke sürerken korkma ve büyülenmeye bağışıksın; savaşın ilk turunda hızın +3 m artar.'],
        [10, 'Sancak Taşıyan: Bonus eylemle 9 m içindeki müttefiklerine 1d6 + DAY geçici CP verirsin (kısa dinlenmede 1 kez).'],
        [14, 'Son Nefeste Hücum: 0 CP\'ye düştüğünde tepkiyle 1 yakın dövüş saldırısı yapar ve 1 CP ile ayakta kalırsın (uzun dinlenmede 1 kez).'],
      ],
    },
  },
  {
    slug: 'ozan', karakterId: 'ozan', en: 'Bard', tr: 'Ozan', rol: 'Destek', canZari: 'd8', ana: 'Karizma', kurtarma: 'ÇEV, KAR', zirh: 'Hafif zırh', gorsel: 'ozan.jpg',
    ozet: 'Ozan İlhamı ile müttefiklere zar bonusu verir; çok yönlü büyüler ve yüksek sosyal beceriler taşır.',
    kime: 'Konuşmayı, iknayı ve takım arkadaşlarını güçlendirmeyi sevenlere.',
    ozellikler: ['1. Seviye — Ozan İlhamı (d6): Bonus eylemle bir müttefikin saldırı, beceri veya kurtarma zarına ekleyebileceği ilham zarı.', '1. Seviye — Büyü Yapma (KAR): İyileştirme, kontrol ve yanılsama büyüleri.', '2. Seviye — Her İşin Ustası & Dinlenme Ezgisi: Uzman olmadığın becerilere yarım yeterlilik bonusu.'],
    ipuclari: ['Ozan İlhamı\'nı saklama; zorlu bir kurtarma veya saldırı öncesi takım arkadaşlarına ver.', 'İyileştirici Söz (Healing Word) büyüsü düşmüş bir müttefiki uzaktan bonus eylemle ayağa kaldırır.'],
    ozgunAltSinif: {
      id: 'meddah', ad: 'Meddah & Âşık Koleji', seviye: 3,
      ozet: 'Hanlarda ve meydanlarda hikâyesiyle moral verip düşmanı şaşırtan gezgin anlatıcı.',
      ozellikler: [
        [3, 'Canlı Tasvir: Tepkiyle Ozan İlhamı harcayarak 18 m içindeki bir düşmanın saldırı veya kurtarma zarından ilham zarın kadar düşebilirsin.'],
        [3, 'Meydan Sesi: Performans veya Aldatma becerisinde (zaten uzmansan başka bir sosyal beceride) uzmanlık kazanırsın.'],
        [6, 'Destan Nefesi: Kısa dinlenmede Dinlenme Ezgisi çaldığında müttefiklerin 1 saat boyunca korkmaya karşı avantaj kazanır.'],
        [14, 'Efsane Anlatıcısı: Bir müttefik Ozan İlhamı zarını harcayıp yine başarısız olursa zarı geri kazanır (kısa dinlenmede 1 kez).'],
      ],
    },
  },
  {
    slug: 'rahip', karakterId: 'rahip', en: 'Cleric', tr: 'Rahip', rol: 'Destek', canZari: 'd8', ana: 'Bilgelik', kurtarma: 'BİL, KAR', zirh: 'Hafif, orta zırh, kalkan', gorsel: 'rahip.jpg',
    ozet: 'İyileştirme, koruma ve ilahi büyülerle grubu ayakta tutar; zırhlı olduğu için ön safta da durabilir.',
    kime: 'Hem büyü yapıp hem grubu koruyup iyileştirmek isteyenlere.',
    ozellikler: ['1. Seviye — İlahi Alan (SRD: Yaşam Alanı): Ağır zırh yeterliliği ve iyileştirme büyülerinde ek can bonusu.', '1. Seviye — Büyü Yapma (BİL): Her uzun dinlenmede tüm rahip listesinden yeni büyüler hazırlayabilirsin.', '2. Seviye — İlahi Güç Aktarımı: Ölümsüzleri Kovma veya Yaşamı Koruma ile toplu şifa.'],
    ipuclari: ['Sadece iyileştirici değilsin; Kutsama (Bless) ve Kılavuz Işın (Guiding Bolt) savaşın kaderini çevirir.', 'Her sabah (uzun dinlenme sonrası) maceraya göre büyü listeni değiştirebilirsin.'],
  },
  {
    slug: 'druid', karakterId: 'druid', en: 'Druid', tr: 'Druid', rol: 'Destek', canZari: 'd8', ana: 'Bilgelik', kurtarma: 'ZEK, BİL', zirh: 'Hafif, orta zırh, kalkan (metal dışı)', gorsel: 'druid.jpg',
    ozet: 'Doğa büyüleri ve Vahşi Biçim (hayvana dönüşme) ile keşif, alan kontrolü ve iyileştirme yapar.',
    kime: 'Doğa teması ve hayvana dönüşerek farklı roller üstlenmek isteyenlere.',
    ozellikler: ['1. Seviye — Druidce & Büyü Yapma (BİL): Doğa, alan kontrolü ve iyileştirme büyüleri.', '2. Seviye — Vahşi Biçim (Wild Shape): Gördüğün hayvanlara dönüşerek keşif veya dövüş yapma.', '2. Seviye — Druid Çemberi (SRD: Toprak Çemberi): Kısa dinlenmede büyü yuvası yenileme.'],
    ipuclari: ['Vahşi Biçim sadece savaş için değildir; küçük bir kedi veya fare olup gözcülük yapabilirsin.', 'Dolaştırma (Entangle) gibi alan kontrolü büyüleri grubuna büyük avantaj sağlar.'],
    ozgunAltSinif: {
      id: 'baksi', ad: 'Baksı / Kam Çemberi', seviye: 2,
      ozet: 'Davul ve kopuz eşliğinde ataların ruhunu ve bozkırın nefesini çağıran şifacı ve yol gösterici.',
      ozellikler: [
        [2, 'Kam Davulu: Vahşi Biçim hakkını harcayarak 1 dakika boyunca 9 m içindeki müttefiklere tur başında 1d4 + BİL geçici CP verirsin.'],
        [6, 'Ata İzi: 18 m karanlık görüş kazanırsın ve büyüsel olmayan zorlu arazide hızın düşmez.'],
        [10, 'Ruh Kalkanı: Tepkiyle 9 m içindeki bir müttefike gelen nekrotik, zehir veya psişik hasarı yarıya indirirsin (uzun dinlenmede BİL modu kadar).'],
        [14, 'Gök ve Yer Mührü: İyileştirme büyüsü yaptığında aynı anda hedefteki 1 zehir, körlük veya korku durumunu kaldırırsın.'],
      ],
    },
  },
  {
    slug: 'savasci', karakterId: 'savasci', en: 'Fighter', tr: 'Savaşçı', rol: 'Ön saf', canZari: 'd10', ana: 'Güç veya Çeviklik', kurtarma: 'GÜÇ, DAY', zirh: 'Tüm zırhlar ve kalkanlar', gorsel: 'savasci.jpg',
    ozet: 'Dövüş Stili, İkinci Nefes ve Eylem Patlaması ile her silah türünde güvenilir, öğrenmesi en kolay sınıf.',
    kime: 'İlk kez oynayanlara ve saf dövüş ustalığı arayanlara.',
    ozellikler: ['1. Seviye — Dövüş Stili: Savunma, Düello, Okçuluk veya Çift Silah uzmanlığı.', '1. Seviye — İkinci Nefes (Second Wind): Bonus eylemle 1d10 + seviye can yenileme (kısa dinlenmede yenilenir).', '2. Seviye — Eylem Patlaması (Action Surge): Turunda fazladan bir tam eylem hakkı!'],
    ipuclari: ['FRP\'ye ilk kez başlıyorsan en rahat öğrenilen ve her masada parlayan sınıftır.', 'Hem yakın dövüş hem okçuluk için harika çalışır; kısa dinlenmelerde tüm güçlerin yenilenir.'],
  },
  {
    slug: 'kesis', karakterId: 'kesis', en: 'Monk', tr: 'Keşiş', rol: 'Keşif ve gizlilik', canZari: 'd8', ana: 'Çeviklik ve Bilgelik', kurtarma: 'GÜÇ, ÇEV', zirh: 'Zırhsız Savunma', gorsel: 'kesis.jpg',
    ozet: 'Zırhsız yüksek hareket hızı, çıplak elle ardışık saldırılar ve Ki puanlarıyla çevik dövüşür.',
    kime: 'Savaş alanında hızla yer değiştirip dövüş sanatları oynamak isteyenlere.',
    ozellikler: ['1. Seviye — Zırhsız Savunma: ZS = 10 + ÇEV + BİL.', '1. Seviye — Dövüş Sanatları: Çeviklik ile silahsız saldırı ve bonus eylemle ek yumruk.', '2. Seviye — Ki Puanları & Zırhsız Hareket: Darbe Yağmuru, Sabırlı Savunma ve +3 m hız.'],
    ipuclari: ['Düşmanların ortasında sabit tanklık yapmak yerine yüksek hızınla vur-kaç oyna.', 'Ki puanların kısa dinlenmede tamamen yenilenir; harcamaktan çekinme.'],
  },
  {
    slug: 'paladin', karakterId: 'sovalye', en: 'Paladin', tr: 'Paladin', rol: 'Ön saf', canZari: 'd10', ana: 'Güç ve Karizma', kurtarma: 'BİL, KAR', zirh: 'Tüm zırhlar ve kalkanlar', gorsel: 'paladin.jpg',
    ozet: 'Ağır zırh, El Koyma ile iyileştirme ve İlahi Darbe (Divine Smite) ile patlayıcı yakın dövüş hasarı.',
    kime: 'Hem tanklık yapıp hem iyileştirme ve güçlü tek darbe isteyenlere.',
    ozellikler: ['1. Seviye — İlahi His & Şifa Eli (Lay on Hands): Seviye × 5 puanlık esnek iyileştirme havuzu.', '2. Seviye — Dövüş Stili & İlahi Darbe (Divine Smite): İsabet eden saldırıya büyü yuvası harcayıp +2d8 ışınım hasarı ekleme.', '3. Seviye — Kutsal Yemin (SRD: Adanmışlık Yemini).'],
    ipuclari: ['İlahi Darbe\'yi saldırı isabet ettikten sonra (özellikle kritik 20 attığında!) kullanırsan büyü yuvan asla boşa gitmez.', 'Şifa Eli\'nden 1 puan bile harcasan bilinci kapalı bir arkadaşını hemen ayağa kaldırabilirsin.'],
  },
  {
    slug: 'korucu', karakterId: 'korucu', en: 'Ranger', tr: 'Korucu', rol: 'Keşif ve gizlilik', canZari: 'd10', ana: 'Çeviklik ve Bilgelik', kurtarma: 'GÜÇ, ÇEV', zirh: 'Hafif, orta zırh, kalkan', gorsel: 'korucu.jpg',
    ozet: 'İz sürme, menzilli okçuluk, doğa büyüleri ve yaban ortamında hayatta kalma uzmanı.',
    kime: 'Okçu, izci ve doğa rehberi karakter kurmak isteyenlere.',
    ozellikler: ['1. Seviye — Gözde Düşman & Doğa Kâşifi: Belirli arazi ve yaratık türlerinde iz sürme ve rehberlik avantajı.', '2. Seviye — Dövüş Stili (Okçuluk +2 isabet) & Doğa Büyüleri (Avcı İşareti vb.).', '3. Seviye — Korucu Arketipi (SRD: Avcı).'],
    ipuclari: ['Avcı İşareti (Hunter\'s Mark) büyüsü her isabetli okuna +1d6 hasar ekler.', 'Yolculuk ve keşif sahnelerinde grubun en değerli rehberisin; GM\'e çevre ipuçları sormayı unutma.'],
    ozgunAltSinif: {
      id: 'akinci', ad: 'Bozkır Akıncısı', seviye: 3,
      ozet: 'Geniş bozkırlarda hızla yer değiştiren, ilk oku herkesten önce atan çevik izci ve süvari.',
      ozellikler: [
        [3, 'İlk Ok: İnisiyatif zarına BİL modunu eklersin; ilk turda henüz oynamamış hedefe yaptığın ilk saldırı +1d8 ek hasar verir.'],
        [7, 'Rüzgâr Adımı: Bonus eylemle Geri Çekil veya Depar yapabilirsin; fırsat saldırıları sana dezavantajlı olur.'],
        [11, 'Yağmur Oku: Eylemle 3 m yarıçaplı alandaki tüm düşmanlara ok yağdırırsın (ÇEV kurtarma, başarısızda silah hasarı + 2d6 delici; kısa dinlenmede 1 kez).'],
        [15, 'Bozkır Gölgesi: Saldırı hedefi olduğunda tepkiyle 3 m yana sıçrayıp gelen saldırıya dezavantaj verebilirsin.'],
      ],
    },
  },
  {
    slug: 'duzenbaz', karakterId: 'duzenbaz', en: 'Rogue', tr: 'Düzenbaz', rol: 'Keşif ve gizlilik', canZari: 'd8', ana: 'Çeviklik', kurtarma: 'ÇEV, ZEK', zirh: 'Hafif zırh', gorsel: 'duzenbaz.jpg',
    ozet: 'Sinsi Saldırı ile yüksek tek hedef hasarı; tuzak, kilit açma ve gizlilikte grubun gözü kulağıdır.',
    kime: 'Kurnazlık, gizlilik ve beceri testlerinde parlamak isteyenlere.',
    ozellikler: ['1. Seviye — Uzmanlık (Expertise): Seçtiğin 2 beceride çifte yeterlilik bonusu.', '1. Seviye — Sinsi Saldırı (Sneak Attack): Avantajın varsa veya hedefin yanında müttefikin duruyorsa +1d6 ek hasar.', '2. Seviye — Kurnaz Eylem (Cunning Action): Bonus eylemle Depar, Geri Çekilme veya Saklanma.'],
    ipuclari: ['Sinsi Saldırı için mutlaka saklanman gerekmez; ön saf arkadaşının yanındaki düşmana vurman da yeterlidir!', 'Kurnaz Eylem sayesinde vurup hemen siperin arkasına çekilebilirsin.'],
    ozgunAltSinif: {
      id: 'kervansaray', ad: 'Kervansaray Gölgesi', seviye: 3,
      ozet: 'İpek Yolu hanlarında ve saray koridorlarında fısıltı toplayıp iz bırakmadan kaybolan casus.',
      ozellikler: [
        [3, 'Çarşı Kulağı: 10 dakika sohbetle bir kasaba veya handaki güç dengesini sezersin; İç Görü ve Kılık Değiştirme setinde uzmanlık kazanırsın.'],
        [3, 'Hızlı El: Kurnaz Eylem ile nesne kullanabilir, kilit açabilir veya silahına zehir sürebilirsin.'],
        [9, 'Kalabalıkta Kaybol: En az iki canlı varlığın yakınındayken siper olmadan Saklan (Hide) deneyebilirsin.'],
        [13, 'Şaşırtıcı Hamle: Sinsi Saldırı isabet ettiğinde hedef bir sonraki turuna kadar tepki kullanamaz.'],
      ],
    },
  },
  {
    slug: 'sihirbaz', karakterId: 'efsuncu', en: 'Sorcerer', tr: 'Sihirbaz', rol: 'Büyücü', canZari: 'd6', ana: 'Karizma', kurtarma: 'DAY, KAR', zirh: 'Yok', gorsel: 'efsuncu.jpg',
    ozet: 'Doğuştan gelen büyü gücü ve Metabüyü ile büyülerini hızlandırır, uzatır veya ikizler.',
    kime: 'Az ama güçlü büyüleri esnek biçimde büküp patlatmak isteyenlere.',
    ozellikler: ['1. Seviye — Büyücülük Kökeni (SRD: Ejder Soyu): Zırhsız ZS = 13 + ÇEV ve her seviyede +1 CP.', '2. Seviye — Büyü Kaynağı (Sorcery Points): Puanları büyü yuvasına çevirme.', '3. Seviye — Metabüyü: Hızlandırılmış, İkizlenmiş veya Gizli Büyü ile kuralları esnetme.'],
    ipuclari: ['Bildiğin büyü sayısı sınırlıdır; hem saldırı hem savunma (Kalkan) hem sosyal bir büyü seçerek dengeli bir liste kur.', 'Dayanıklılık kurtarma yeterliliğin sayesinde odaklanma (Concentration) büyülerini kolay kolay kaybetmezsin.'],
  },
  {
    slug: 'buyubagli', karakterId: 'antlasmaci', en: 'Warlock', tr: 'Büyübağlı', rol: 'Büyücü', canZari: 'd8', ana: 'Karizma', kurtarma: 'BİL, KAR', zirh: 'Hafif zırh', gorsel: 'kara-buyucu.jpg',
    ozet: 'Kısa dinlenmede yenilenen büyü yuvaları, Esrarengiz Işın ve eski bir varlıkla yapılan anlaşma.',
    kime: 'Karanlık/gizemli hikâye ve kısa dinlenmede yenilenen büyü isteyenlere.',
    ozellikler: ['1. Seviye — Öte Dünya Hamisi (SRD: İblis) & Antlaşma Büyüsü: Büyü yuvaların kısa dinlenmede yenilenir.', '1. Seviye — Esrarengiz Işın (Eldritch Blast): Güçlü ve güvenilir temel büyü saldırısı.', '2. Seviye — Esrarengiz Çağrılar (Invocations): Büyülerini kalıcı pasif güçlerle özelleştirme.'],
    ipuclari: ['Az büyü yuvan var diye çekinme; kısa dinlenme aldığında hepsi en yüksek seviyeden geri gelir.', 'Haminle yaptığın anlaşma GM için harika bir rol yapma ve hikâye kancasıdır.'],
  },
  {
    slug: 'buyucu', karakterId: 'buyucu', en: 'Wizard', tr: 'Büyücü', rol: 'Büyücü', canZari: 'd6', ana: 'Zekâ', kurtarma: 'ZEK, BİL', zirh: 'Yok', gorsel: 'buyucu.jpg',
    ozet: 'En geniş büyü listesine ve ritüel esnekliğine sahip bilgin; her duruma uygun bir büyüsü vardır.',
    kime: 'Plan yapmayı, büyü kitabı toplamayı ve alan kontrolünü sevenlere.',
    ozellikler: ['1. Seviye — Büyü Kitabı & Ritüel Büyü: Kitabındaki ritüel büyüleri yuva harcamadan (10 dk sürede) yapabilirsin.', '1. Seviye — Gizemli Yenilenme (Arcane Recovery): Günde bir kez kısa dinlenmede büyü yuvası geri kazanma.', '2. Seviye — Gizemli Gelenek (SRD: Çağrışım / Evocation Okulu).'],
    ipuclari: ['Can puanın düşüktür; Büyücü Zırhı (Mage Armor) ve Kalkan (Shield) büyüleri hayatta kalmanın anahtarıdır.', 'Macerada bulduğun büyü parşömenlerini kitabına geçirerek repertuvarını sınırsız büyütebilirsin.'],
    ozgunAltSinif: {
      id: 'muneccim', ad: 'Müneccim Geleneği', seviye: 2,
      ozet: 'Yıldız haritaları, usturlap ve kadim mühürlerle kader zarını okuyan Anadolu gökbilimci büyücüsü.',
      ozellikler: [
        [2, 'Yıldız Falı: Her uzun dinlenme sonunda 2d20 atıp sakla; 18 m içinde gördüğün herhangi bir d20 zarını tepkiyle bunlardan biriyle değiştirebilirsin.'],
        [6, 'Tılsımlı Mühür: 10 dakikalık ritüelle bir müttefikin zırhına mühür çizersin; o gün 1 kurtarma zarına +1d4 ekler.'],
        [10, 'Gök Haritası: Kehanet büyülerini ritüel olarak yarı sürede yaparsın ve savaş başında şaşırtılamazsın.'],
        [14, 'Büyük Kavuşum: Uzun dinlenme sonunda 2 yerine 3d20 yıldız falı zarı saklarsın.'],
      ],
    },
  },
];

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function sinifSuz(rol = 'Tümü') {
  return !rol || rol === 'Tümü' ? SINIFLAR : SINIFLAR.filter((s) => s.rol === rol);
}

export function sinifKartHtml(s) {
  return `<div class="span-6"><div class="ui ui-panel statblock">
<a href="${esc(s.slug)}/" aria-label="${esc(s.tr)} detay sayfası"><img class="sinif-gorsel" src="../../img/pd/${esc(s.gorsel)}" alt="${esc(s.tr)} (${esc(s.en)}) klasik kamu malı illüstrasyonu" width="520" height="320" loading="lazy"></a>
<p class="statblock__name"><a href="${esc(s.slug)}/" style="color:inherit;text-decoration:none;">${esc(s.tr)} <span class="muted">(${esc(s.en)})</span></a></p>
<p class="statblock__type">${esc(s.rol)} · Can zarı: ${esc(s.canZari)}</p>
<dl class="statblock__core">
  <div><dt>Birincil</dt><dd>${esc(s.ana)}</dd></div>
  <div><dt>Kurtarma</dt><dd>${esc(s.kurtarma)}</dd></div>
  <div><dt>Zırh</dt><dd>${esc(s.zirh)}</dd></div>
</dl>
<p>${esc(s.ozet)}</p>
${s.ozgunAltSinif ? `<p class="t-small" style="color:#d4a34b;font-weight:600;">★ Özgün Alt-Sınıf (Homebrew): ${esc(s.ozgunAltSinif.ad)}</p>` : ''}
<p class="t-small muted"><b>Kime uygun?</b> ${esc(s.kime)}</p>
<div class="btn-row" style="margin-top:var(--s-2);">
  <a class="btn btn--primary" href="${esc(s.slug)}/">${esc(s.tr)} detayları</a>
  <a class="btn btn--secondary" href="../karakter/?sinif=${esc(s.karakterId)}">Karakter oluştur</a>
</div>
</div></div>`;
}
