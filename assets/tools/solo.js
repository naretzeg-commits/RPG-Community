// Ironsworn (CC BY 4.0, Shawn Tomkin) Solo FRP Rehberi, Hareket Zarı, Kâhin, Demir Yemin Defteri ve Oynanabilir Solo Giriş Macerası.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const DERECE_ADIM = {
  'Zahmetli': 12,   // 3 kutu (12 tik)
  'Tehlikeli': 8,   // 2 kutu (8 tik)
  'Zorlu': 4,       // 1 kutu (4 tik)
  'Aşırı': 2,       // yarım kutu (2 tik)
  'Destansı': 1,    // çeyrek kutu (1 tik)
};

export const DERECELER = Object.keys(DERECE_ADIM);

export const OLASILIKLAR = [
  { id: 'kesin-gibi', ad: 'Kesin Gibi (≤ 90)', esik: 90 },
  { id: 'olasi', ad: 'Olası (≤ 75)', esik: 75 },
  { id: 'elli', ad: '50 / 50 (≤ 50)', esik: 50 },
  { id: 'dusuk', ad: 'Düşük (≤ 25)', esik: 25 },
  { id: 'zor', ad: 'Neredeyse İmkânsız (≤ 10)', esik: 10 },
];

export const KAHIN_EYLEMLER = [
  'Koru', 'İz Sür', 'Boz', 'Pazarlık Et', 'Sakla', 'Sorgula',
  'Mühürle', 'Kaç', 'Kurtar', 'İhbar Et', 'Yüzleş', 'Araştır',
  'Onar', 'Terk Et', 'Söz Ver', 'Böl', 'Uyar', 'Takas Et',
  'Sız', 'Kuşat', 'Hatırla', 'Devir', 'Çöz', 'Aydınlat',
];

export const KAHIN_TEMALAR = [
  'Eski Yemin', 'Kayıp Kervan', 'Sınır Taşı', 'Borç', 'Kış Sisi', 'Mühür',
  'Harabe', 'Sığınak', 'İhanet', 'Emanet', 'Geçit', 'Kül',
  'Sır', 'Kıtlık', 'Gemi Enkazı', 'Klan', 'Bozkır', 'Nöbet',
  'Kuyudaki Ses', 'Yadigâr', 'Fırtına', 'Tanık', 'Vergi', 'Şafak',
];

const rnd = (max) => Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) * max) + 1;

export function yeminEkle(liste, { baslik, derece = 'Tehlikeli', not = '' }) {
  const b = String(baslik || '').trim();
  if (!b) return liste;
  return [...liste, {
    id: `y-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    baslik: b,
    derece: DERECE_ADIM[derece] ? derece : 'Tehlikeli',
    tik: 0, // 0..40 (10 kutu x 4 tik)
    not: String(not || '').trim(),
  }];
}

export function yeminIlerlet(liste, id, yon = 1) {
  return liste.map((y) => {
    if (y.id !== id) return y;
    const adim = DERECE_ADIM[y.derece] || 4;
    const yeni = Math.max(0, Math.min(40, y.tik + yon * adim));
    return { ...y, tik: yeni };
  });
}

export function yeminSil(liste, id) {
  return liste.filter((y) => y.id !== id);
}

export function kutuCubugu(tik) {
  const dolu = Math.floor(tik / 4);
  const kalan = tik % 4;
  return `${dolu}/10 kutu${kalan ? ` (+${kalan}/4)` : ''}`;
}

export function yeminListeHtml(liste) {
  if (!liste.length) {
    return '<li><span class="rows__name">Henüz yemin yok</span><p>Soldaki formdan ilk Demir Yeminini ekle.</p><span class="rows__value">0/10</span></li>';
  }
  return liste.map((y) => `<li>
    <span class="rows__name">${esc(y.baslik)} <span class="muted">(${esc(y.derece)})</span></span>
    <p>${y.not ? esc(y.not) + ' · ' : ''}<b>İlerleme:</b> ${kutuCubugu(y.tik)}</p>
    <span class="rows__value">
      <button class="btn btn--secondary" type="button" data-ileri="${esc(y.id)}">+İlerle</button>
      <button class="btn btn--secondary" type="button" data-geri="${esc(y.id)}">-Geri</button>
      <button class="btn btn--secondary" type="button" data-tamamla="${esc(y.id)}">Sına</button>
      <button class="btn btn--secondary" type="button" data-sil="${esc(y.id)}">Sil</button>
    </span>
  </li>`).join('');
}

// Ironsworn Hareket Zarı: 1d6 + yetenek + ek (maks 10) vs 2d10 Meydan Okuma Zarı
export function hareketZariAt({ yetenek = 2, ek = 0, disZar = null } = {}) {
  const eylem = disZar?.eylem ?? rnd(6);
  const m1 = disZar?.m1 ?? rnd(10);
  const m2 = disZar?.m2 ?? rnd(10);
  const skor = Math.min(10, Math.max(1, eylem + Number(yetenek || 0) + Number(ek || 0)));
  const gecilen = (skor > m1 ? 1 : 0) + (skor > m2 ? 1 : 0);
  const cift = m1 === m2;
  const sonuc = gecilen === 2 ? 'guclu' : gecilen === 1 ? 'zayif' : 'basarisiz';
  const etiket = sonuc === 'guclu'
    ? (cift ? 'Güçlü Başarı + Çift Zar (Beklenmedik Fırsat!)' : 'Güçlü Başarı')
    : sonuc === 'zayif'
      ? 'Zayıf Başarı (Bedelli)'
      : (cift ? 'Başarısızlık + Çift Zar (Sert Dönemeç!)' : 'Başarısızlık');
  return { eylem, yetenek, ek, skor, m1, m2, gecilen, cift, sonuc, etiket };
}

// Yemin Tamamlama Zarı: dolu kutu sayısı (0..10) vs 2d10
export function yeminTamamlaZari(tik, disZar = null) {
  const ilerleme = Math.floor(Math.max(0, Math.min(40, tik)) / 4);
  const m1 = disZar?.m1 ?? rnd(10);
  const m2 = disZar?.m2 ?? rnd(10);
  const gecilen = (ilerleme > m1 ? 1 : 0) + (ilerleme > m2 ? 1 : 0);
  const cift = m1 === m2;
  const sonuc = gecilen === 2 ? 'guclu' : gecilen === 1 ? 'zayif' : 'basarisiz';
  const aciklama = sonuc === 'guclu'
    ? 'Yemin tam olarak yerine getirildi.'
    : sonuc === 'zayif'
      ? 'Yemin tamamlandı ama ardında beklenmedik bir bedel veya yeni bir sorun kaldı.'
      : 'Yemin bozuldu ya da hedef sandığından çok daha derine uzanıyor.';
  return { ilerleme, m1, m2, gecilen, cift, sonuc, aciklama };
}

// Kâhin (Evet/Hayır) + Eylem/Tema
export function kahinSor(olasilikId = 'elli', disD100 = null) {
  const opt = OLASILIKLAR.find((o) => o.id === olasilikId) || OLASILIKLAR[2];
  const zar = disD100 ?? rnd(100);
  const evet = zar <= opt.esik;
  const cift = zar % 11 === 0 || zar === 100;
  const yanit = evet
    ? (cift ? 'Kesinlikle Evet (Aşırı Dönemeç)' : 'Evet')
    : (cift ? 'Kesinlikle Hayır (Aşırı Dönemeç)' : 'Hayır');
  return { olasilik: opt.ad, esik: opt.esik, zar, evet, cift, yanit };
}

export function eylemTemaCek(dis = null) {
  const eIdx = dis?.e ?? (rnd(KAHIN_EYLEMLER.length) - 1);
  const tIdx = dis?.t ?? (rnd(KAHIN_TEMALAR.length) - 1);
  return {
    eylem: KAHIN_EYLEMLER[eIdx % KAHIN_EYLEMLER.length],
    tema: KAHIN_TEMALAR[tIdx % KAHIN_TEMALAR.length],
  };
}

// ---- Oynanabilir Solo Başlangıç Macerası ("Demir Kıyı'da Yemin") — senaryo-motoru.js ile uyumlu
export const SOLO_ROL = {
  id: 'yeminli',
  ad: 'Demir Yeminli Gezgin',
  cp: 10,
  bonus: { guc: 2, cev: 2, zek: 1, bil: 2, kar: 1 },
  baslangicEsya: [
    { id: 'yolluk', ad: 'Kuru Yolluk (+3 CP)', tip: 'sifa', deger: 3, aciklama: 'Yolda dinlenip güç toplamanı sağlar.' },
  ],
};

export const SOLO_MACERA = {
  id: 'demir-kiyi-yemini',
  sistem: '5e',
  ad: 'Demir Kıyı\'da Yemin (Oynanabilir Solo Giriş)',
  baslangicItibar: { koy: 0, yemin: 1 },
  yenilgiSahnesi: 'son_yenilgi',
  sahneler: {
    giris: {
      id: 'giris',
      adimNo: 1,
      atmosfer: 'sis',
      baslik: '1. Sahne — Kırık İşaret Ateşi',
      metin: 'Kuzey kıyısında tuzlu rüzgâr taş evlerin damlarını yalıyor. Üç gündür dağ geçidindeki işaret kulesinden duman yükselmedi. Köyün demircisi avucuna soğuk bir demir çivi koyuyor: "Oğlum nöbetteydi. Çiviyi tut ve söz ver — ya onu getirirsin, ya ne olduğunu öğrenmeden dönmezsin." Demir Yeminini edip sise açılıyorsun.',
      gmGiris: 'Solo FRP bir yeminle başlar. İlk kararın hangi izden yürüyeceğini belirler.',
      secenekler: [
        {
          id: 'sol-kayi',
          etiket: 'Kıyıdaki balıkçı patikasından kuleye tırman (Çeviklik · ZD 11)',
          yetenek: 'cev',
          zd: 11,
          esyaEkleBasari: { id: 'isaret-feneri', ad: 'Yağlı İşaret Feneri', tip: 'anahtar', aciklama: 'Kulede ve mağarada +2 avantaj sağlar.' },
          bayrakBasari: 'kiyiIzi',
          hasarBasarisiz: 2,
          basari: 'Kayalıkların arasında devrilmiş bir fener ve taze çizme izleri buluyorsun. Fenerin yağ haznesi hâlâ dolu.',
          basarisiz: 'Islak taşta ayağın kayıyor (-2 CP); yine de kule eteğine ulaşıyorsun.',
          sonrakiBasari: 'kule_etegi',
          sonrakiBasarisiz: 'kule_etegi',
          sonrakiKritik: 'kule_etegi',
          sonrakiFelaket: 'iskeleye_in',
        },
        {
          id: 'sol-orman',
          etiket: 'Çam ormanındaki eski kömürcü yolundan dolaş (Bilgelik · ZD 11)',
          yetenek: 'bil',
          zd: 11,
          bayrakBasari: 'kurtSurusuGordu',
          itibarBasari: { yemin: 1 },
          hasarBasarisiz: 1,
          basari: 'Çamların arasında kule nöbetçisinin yırttığı yün atkıyı ve kuzeye giden bir sığınak izini seçiyorsun.',
          basarisiz: 'Soğuk sis yönünü şaşırtıyor (-1 CP); geç de olsa eski sığınak patikasına çıkıyorsun.',
          sonraki: 'siginak_patika',
        },
        {
          id: 'sol-iskele',
          etiket: 'Önce sisli koya inip kıyıdaki yabancı tekne izlerini kontrol et (Zekâ · ZD 11)',
          yetenek: 'zek',
          zd: 11,
          esyaEkleBasari: { id: 'vergi-muhru', ad: 'Kırık Gümrük Mührü', tip: 'anahtar', aciklama: 'İskeledeki kaçakçılarla pazarlıkta +2 sağlar.' },
          bayrakBasari: 'tekneIzi',
          hasarBasarisiz: 1,
          basari: 'Kumdaki ağır omurga izinin yanında kırık bir gümrük mührü buluyorsun; bu kule kendiliğinden sönmemiş.',
          basarisiz: 'Soğuk dalga çizmelerini dolduruyor (-1 CP) ama koyun ucundaki fener ışığını seçiyorsun.',
          sonraki: 'iskeleye_in',
        },
      ],
    },
    kule_etegi: {
      id: 'kule_etegi',
      adimNo: 2,
      atmosfer: 'kar',
      baslik: '2. Sahne — Sönmüş İşaret Kulesi',
      metin: 'Kule kapısı içeriden sürgülenmiş değil, menteşesinden sökülmüş. İçerideki ocak buz gibi ama duvar dibinde bir kömür parçasıyla çizilmiş ok işareti kuzeydeki kaya sığınağını gösteriyor. Aşağıdaki koyda ise bir gemi feneri üç kez yanıp sönüyor.',
      gmGiris: 'Kulede ateş yakmak, sığınak izine koşmak ya da koyda sinyal veren gemiye inmek arasında karar ver.',
      secenekler: [
        {
          id: 'sol-ates-yak',
          etiket: 'Önce işaret ateşini yakıp köye haber ver, sonra sığınağa in (Zekâ · ZD 11)',
          yetenek: 'zek',
          zd: 11,
          avantajEsya: 'isaret-feneri',
          bayrakBasari: 'atesYandi',
          itibarBasari: { koy: 2 },
          basari: 'Alev göğe yükseliyor; köy artık geçidin tehlikede olduğunu biliyor. Hızla kaya sığınağına iniyorsun.',
          basarisiz: 'Islak odun yalnız kalın bir duman çıkarıyor; vakit kaybetmeden sığınağa yöneliyorsun.',
          sonraki: 'magara',
        },
        {
          id: 'sol-hemen-in',
          etiket: 'Vakit kaybetme: sığınak izini koşarak takip et (Güç · ZD 11)',
          yetenek: 'guc',
          zd: 11,
          bayrakBasari: 'erkenUlasti',
          hasarBasarisiz: 2,
          basari: 'Sisin içinden hızla süzülüp sığınağın ağzına karanlık çökmeden varıyorsun.',
          basarisiz: 'Dikenli çalılardan geçerken kolun çiziliyor (-2 CP) ama mağara ağzına ulaşıyorsun.',
          sonraki: 'magara',
        },
        {
          id: 'sol-koy-sinyal',
          etiket: 'Kuledeki fenerle koyda bekleyen gemiye karşı sinyal verip iskeleye in (Karizma · ZD 12)',
          yetenek: 'kar',
          zd: 12,
          avantajEsya: 'isaret-feneri',
          bayrakBasari: 'sinyalVerildi',
          hasarBasarisiz: 1,
          basari: 'Koydan onay ışığı yanıyor; seni kendi adamları sanıp sandal gönderiyorlar. İskele hattına iniyorsun.',
          basarisiz: 'Sinyalin yanlış çakıyor (-1 CP) ama koyda olup biteni görmek için dik patikadan aşağı iniyorsun.',
          sonraki: 'kacakci_iskelesi',
        },
      ],
    },
    siginak_patika: {
      id: 'siginak_patika',
      adimNo: 2,
      atmosfer: 'sis',
      baslik: '2. Sahne — Kömürcü Ocağı ve Yaralı Kurt',
      metin: 'Eski kömürcü ocağının altında iki gri kurt nöbetçinin heybesini didikliyor. Heybenin yanında demir uçlu bir mızrak, nöbetçinin mühürlü notu ve koy yoluna bakan bir uçurum patikası duruyor.',
      gmGiris: 'Solo oyunda her karşılaşma yeni bir kâhin sorusudur: kurtları kovmak, yukarıdan dolaşmak ya da koy yoluna inmek.',
      secenekler: [
        {
          id: 'sol-kurt-kov',
          etiket: 'Ateş kıvılcımı çakıp kurtları ürkütmeden uzaklaştır (Bilgelik · ZD 11)',
          yetenek: 'bil',
          zd: 11,
          esyaEkleBasari: { id: 'nobetci-notu', ad: 'Nöbetçinin Mühürlü Notu', tip: 'anahtar', aciklama: 'Mağaradaki yabancıyla pazarlıkta +2 sağlar.' },
          itibarBasari: { yemin: 1 },
          hasarBasarisiz: 2,
          basari: 'Kurtlar sisin içine çekiliyor; heybeden nöbetçinin notunu alıyorsun: "Geçitteki yabancı düşman değil, kaçak bir haritacı."',
          basarisiz: 'İri kurt bileğini kapıyor (-2 CP), mızrakla savuşturup mağara yoluna çıkıyorsun.',
          sonraki: 'magara',
        },
        {
          id: 'sol-sessiz-gec',
          etiket: 'Kurtlara bulaşmadan sığınağın üst kayalıklarından dolaş (Çeviklik · ZD 11)',
          yetenek: 'cev',
          zd: 11,
          bayrakBasari: 'ustKonum',
          basari: 'Sessizce kayalıkların üstünden geçip mağaranın girişini tepeden görüyorsun.',
          basarisiz: 'Taş yuvarlanıyor ama kurtlar arkandan gelmiyor; mağara ağzına iniyorsun.',
          sonraki: 'magara',
        },
        {
          id: 'sol-koya-sap',
          etiket: 'Mızrağı kapıp kurtların geldiği koy patikasından aşağı sark (Güç · ZD 12)',
          yetenek: 'guc',
          zd: 12,
          bayrakBasari: 'mizrakAldi',
          hasarBasarisiz: 2,
          basari: 'Demir uçlu mızrağı çekip dik patikadan aşağı iniyorsun; koyda halat bağlayan yabancı denizcilerle karşılaşıyorsun.',
          basarisiz: 'Kayalıkta omzun çarpıyor (-2 CP) ama sisli iskeleye ulaşmayı başarıyorsun.',
          sonraki: 'kacakci_iskelesi',
        },
      ],
    },
    iskeleye_in: {
      id: 'iskeleye_in',
      adimNo: 2,
      atmosfer: 'sis',
      baslik: '2. Sahne — Sisli Koy ve Demir Zincirler',
      metin: 'Eski tuz iskelesinin ucunda koyu yelkenli bir tekne demir atmış. İki denizci fener ışığında sandık taşıyor; aralarında demircinin oğlunun yün pelerini bir kasanın üstünde duruyor. Yukarıdaki mağara patikasına da dar bir merdiven çıkıyor.',
      gmGiris: 'Koyda kalan ipuçlarını çözüp iskelede yüzleşebilir ya da yukarıdaki kaya sığınağına çıkabilirsin.',
      secenekler: [
        {
          id: 'sol-sandik-bak',
          etiket: 'Gölgede süzülüp pelerinin yanındaki seyir defterini aşır (Çeviklik · ZD 11)',
          yetenek: 'cev',
          zd: 11,
          esyaEkleBasari: { id: 'seyir-defteri', ad: 'Kaçakçının Seyir Defteri', tip: 'anahtar', aciklama: 'İskele yüzleşmesinde +2 avantaj sağlar.' },
          bayrakBasari: 'defterAlindi',
          hasarBasarisiz: 2,
          basari: 'Defterde vergi gemisinin haritacıyı aradığı ve nöbetçinin onu sakladığı yazılı. İskele kaptanının karşısına çıkıyorsun.',
          basarisiz: 'Halat ayağına dolanıyor (-2 CP); gürültü üzerine iskele kaptanı feneri yüzüne çeviriyor.',
          sonraki: 'kacakci_iskelesi',
        },
        {
          id: 'sol-kaptan-konus',
          etiket: 'Açıkça öne çıkıp demir çiviyi göstererek kaptanla yüzleş (Karizma · ZD 12)',
          yetenek: 'kar',
          zd: 12,
          avantajEsya: 'vergi-muhru',
          itibarBasari: { yemin: 1 },
          hasarBasarisiz: 1,
          basari: 'Kaptan demir yemini tanıyıp adamlarını durduruyor ve seni güverte ucuna çağırıyor.',
          basarisiz: 'Denizciler sopalarını kaldırıyor (-1 CP) ama kaptan el işaretiyle konuşmana izin veriyor.',
          sonraki: 'kacakci_iskelesi',
        },
        {
          id: 'sol-yukari-cik',
          etiket: 'Pelerini alıp denizcilere görünmeden kaya sığınağına tırman (Bilgelik · ZD 11)',
          yetenek: 'bil',
          zd: 11,
          bayrakBasari: 'ustKonum',
          basari: 'Gencin burada değil yukarıdaki sığınakta tutulduğunu anlayıp sessizce mağaraya çıkıyorsun.',
          basarisiz: 'Kaygan basamaklarda soluğun kesiliyor ama mağara ağzına yetişiyorsun.',
          sonraki: 'magara',
        },
      ],
    },
    magara: {
      id: 'magara',
      adimNo: 3,
      atmosfer: 'mesale',
      baslik: '3. Sahne (Final Hattı A) — Kaya Sığınağındaki Yüzleşme',
      metin: 'Sığınağın içinde cılız bir ateş yanıyor. Demircinin oğlu bileğinden burkulmuş, karşısında ise eski denizci paltolu yabancı bir haritacı silahını tetikte tutuyor: "Kuleyi ben söndürdüm, çünkü kıyıdaki vergi gemisi peşimde! Sabah olmadan geçitten çıkmam lazım."',
      gmGiris: 'Yemininin ilk final hattı: pazarlık, zorla kurtarma ya da haritacıyla ortak bir yemin.',
      secenekler: [
        {
          id: 'sol-anlasma',
          etiket: 'Nöbetçinin notunu ve demir yemini gösterip güvenli takas öner (Karizma · ZD 11)',
          yetenek: 'kar',
          zd: 11,
          avantajEsya: 'nobetci-notu',
          itibarBasari: { koy: 2, yemin: 2 },
          hasarBasarisiz: 2,
          basari: 'Haritacı silahını indiriyor: "Sözün demirdense geçelim." Genci sırtlayıp köye indiriyor, haritacıya da kuzey patikasını gösteriyorsun.',
          basarisiz: 'Haritacı şüphelenip seni itiyor (-2 CP) ama genci bırakıp siste kayboluyor.',
          sonrakiKritik: 'son_ortak_harita',
          sonrakiBasari: 'son_yemin',
          sonrakiBasarisiz: 'son_bedel',
          sonrakiFelaket: 'son_yenilgi',
        },
        {
          id: 'sol-zorla',
          etiket: 'Işığı parlatıp haritacıyı etkisiz hâle getir ve genci al (Güç · ZD 12)',
          yetenek: 'guc',
          zd: 12,
          avantajEsya: 'isaret-feneri',
          avantajBayrak: 'ustKonum',
          hasarBasarisiz: 3,
          basari: 'Kısa bir arbedede haritacının silahını düşürüp genci güvenle çıkarıyorsun.',
          basarisiz: 'Sert bir darbe alıyorsun (-3 CP); haritacı kaçarken genci güçlükle köye taşıyorsun.',
          sonrakiBasari: 'son_koy',
          sonrakiBasarisiz: 'son_bedel',
          sonrakiFelaket: 'son_yenilgi',
        },
        {
          id: 'sol-harita-ortak',
          etiket: 'Kuleyi yeniden yakma şartıyla haritacının vergi gemisinden kaçışına rehberlik et (Bilgelik · ZD 12)',
          yetenek: 'bil',
          zd: 12,
          avantajBayrak: 'atesYandi',
          itibarBasari: { yemin: 2, koy: 1 },
          hasarBasarisiz: 2,
          basari: 'Haritacı gizli deniz rotasını seninle paylaşıyor; genci güvenle köye bırakıp yeni bir keşif yemini ediyorsun.',
          basarisiz: 'Geçitte taş kayıyor (-2 CP); genci kurtarıyorsun ama haritacı haritayı yakıp kaçıyor.',
          sonrakiBasari: 'son_ortak_harita',
          sonrakiBasarisiz: 'son_bedel',
        },
      ],
    },
    kacakci_iskelesi: {
      id: 'kacakci_iskelesi',
      adimNo: 3,
      atmosfer: 'mesale',
      baslik: '3. Sahne (Final Hattı B) — Sisli Koyda Hesaplaşma',
      metin: 'Kaptan elinde fenerle güverte ucunda duruyor; demircinin oğlu halatla direğe bağlı ama yaralı değil. "Vergi gemisi bu koyu basmadan haritacıyı almam gerek," diyor kaptan. "Çocuğu salarım ama karşılığında kule bu gece sönük kalacak."',
      gmGiris: 'Yemininin ikinci final hattı: köyün güvenliği ile gencin canı arasında sert bir kıyı pazarlığı.',
      secenekler: [
        {
          id: 'sol-isk-pazarlik',
          etiket: 'Seyir defterini veya gümrük mührünü öne sürüp genci kan dökmeden serbest bıraktır (Karizma · ZD 11)',
          yetenek: 'kar',
          zd: 11,
          avantajEsya: 'seyir-defteri',
          itibarBasari: { koy: 1, yemin: 2 },
          hasarBasarisiz: 2,
          basari: 'Kaptan açık verildiğini anlayıp halatı kesiyor; genci kıyıya alırken tekne sisin içine açılıyor.',
          basarisiz: 'Kaptan sözünden dönüp denizcileri üzerine sürüyor (-2 CP); kargaşada genci çekip kaçıyorsun.',
          sonrakiKritik: 'son_yemin',
          sonrakiBasari: 'son_kacakci_anlasma',
          sonrakiBasarisiz: 'son_bedel',
        },
        {
          id: 'sol-isk-halat',
          etiket: 'Feneri denize savurup karanlıkta direğin halatını kes ve genci sırtla (Çeviklik · ZD 12)',
          yetenek: 'cev',
          zd: 12,
          avantajBayrak: 'mizrakAldi',
          hasarBasarisiz: 3,
          basari: 'Karanlıkta iskele kalaslarından sıyrılıp genci kayalıklara çıkarıyorsun; köy nöbetçileri işareti görüp yetişiyor.',
          basarisiz: 'Kaçarken kürek darbesi yiyorsun (-3 CP) ama genci sahile ulaştırıyorsun.',
          sonrakiBasari: 'son_koy',
          sonrakiBasarisiz: 'son_bedel',
          sonrakiFelaket: 'son_yenilgi',
        },
        {
          id: 'sol-isk-yangin',
          etiket: 'İskeledeki yağ fıçısını devirip kıyıya hem uyarı ateşi hem barikat kur (Zekâ · ZD 12)',
          yetenek: 'zek',
          zd: 12,
          avantajEsya: 'vergi-muhru',
          hasarBasarisiz: 2,
          basari: 'Alevler koyu aydınlatınca vergi gemisi boru çalıyor; kaçakçılar genci bırakıp panikle demir alıyor.',
          basarisiz: 'Duman seni de boğuyor (-2 CP); tekne uzaklaşırken genci güçlükle kıyıya çekiyorsun.',
          sonrakiBasari: 'son_koy',
          sonrakiBasarisiz: 'son_bedel',
        },
      ],
    },
    son_yemin: {
      id: 'son_yemin',
      adimNo: 4,
      bitis: true,
      sonTip: 'Güçlü Başarı · Demir Yemin Tutuldu',
      sonUnvan: 'Sözünün Eri',
      atmosfer: 'safak',
      baslik: 'Yemin Yerine Geldi — Kan Dökülmedi',
      metin: 'Demirci oğluna sarılırken cebindeki soğuk çiviyi masaya bırakıyorsun. Haritacı kuzey dağlarına doğru kaybolurken sana eski bir kıyı haritası bıraktı — yeni bir yeminin başlangıcı.',
      gmGiris: 'Şimdi aşağıdaki Solo Masa araçlarıyla (Kâhin, Hareket Zarı, Yemin Defteri) kendi maceranı sınırsız sürdürebilirsin.',
      secenekler: [],
    },
    son_ortak_harita: {
      id: 'son_ortak_harita',
      adimNo: 4,
      bitis: true,
      sonTip: 'Kritik Zafer · Kuzey İttifakı',
      sonUnvan: 'Kıyı Kılavuzu',
      atmosfer: 'safak',
      baslik: 'İki Yemin Birleşti — Haritacının Pusulası',
      metin: 'Demircinin oğlu güvenle ocağa dönüyor, kulede ateş gürül gürül yanıyor. Haritacı ise sana yalnızca kaçakçıların bildiği gizli fiyort haritasını emanet ediyor; kuzeyde yeni bir sefer seni bekliyor.',
      gmGiris: 'Elde ettiğin gizli haritayı aşağıdaki Yemin Defteri\'ne yeni bir destansı yemin olarak ekleyebilirsin.',
      secenekler: [],
    },
    son_koy: {
      id: 'son_koy',
      adimNo: 4,
      bitis: true,
      sonTip: 'Tamamlandı · Kıyı Korundu',
      sonUnvan: 'Kule Muhafızı',
      atmosfer: 'safak',
      baslik: 'Genç Kurtuldu — İşaret Ateşi Yanıyor',
      metin: 'Demircinin oğlu güvende, işaret kulesinin dumanı şafakla birlikte yeniden yükseliyor. Kıyı halkı geçidin güvenliğini yeniden sağladı; köy sana minnettar.',
      gmGiris: 'Farklı bir final hattı için Geri Al ile koy iskelesini veya orman patikasını deneyebilirsin.',
      secenekler: [],
    },
    son_kacakci_anlasma: {
      id: 'son_kacakci_anlasma',
      adimNo: 4,
      bitis: true,
      sonTip: 'Gri Başarı · Kıyı Pazarlığı',
      sonUnvan: 'Sis Diplomatı',
      atmosfer: 'sis',
      baslik: 'Genç Serbest — Ama Yelkenler Uzaklaştı',
      metin: 'Demircinin oğlunu sağ salim köy meydanına getiriyorsun. Kaçakçı teknesi sisin ardında gözden kayboldu; kaptan giderken koyda bir gün alacağı bir iyilik sözü bıraktı.',
      gmGiris: 'Bu gri anlaşma solo kampanyan için mükemmel bir yeni gerilim noktasıdır.',
      secenekler: [],
    },
    son_bedel: {
      id: 'son_bedel',
      adimNo: 4,
      bitis: true,
      sonTip: 'Zayıf Başarı · Bedelli Dönüş',
      sonUnvan: 'Yaralı Yeminli',
      atmosfer: 'sis',
      baslik: 'Döndün — Ama Sis Kapanmadı',
      metin: 'Genci köye ulaştırdın, yeminin tutuldu. Fakat yaraların ağır ve kaçanlar işaret kulesinin yedek mührünü yanında götürdü.',
      gmGiris: 'Ironsworn\'da Zayıf Başarı yeni bir yemin tohumudur — bunu hemen yemin defterine ekleyebilirsin.',
      secenekler: [],
    },
    son_yenilgi: {
      id: 'son_yenilgi',
      adimNo: 4,
      bitis: true,
      sonTip: 'Başarısızlık · Yarım Kalan Yemin',
      sonUnvan: 'Siste Düşen',
      atmosfer: 'kar',
      baslik: 'Düştün — Yemin Bekliyor',
      metin: 'Gücün tükendi; köyün arama ekibi seni şafakta patika kenarında buldu. Demir çivi hâlâ cebinde — yeminin henüz bitmedi.',
      gmGiris: 'Geri Al ile dönüp çantandaki Kuru Yolluğu kullanmayı deneyebilirsin.',
      secenekler: [],
    },
  },
};
