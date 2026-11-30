// 5 Sistemli Web RPG Motoru (D&D 5e, Pathfinder 2e, Fate Condensed, Kozmik Korku d100, Vampire d10)
// ve Tam Hafızalı BYOK AI Roleplay (Gemini 1M, OpenAI, Groq, OpenRouter) yardımcı modülü.

export const SISTEMLER = {
  '5e': {
    id: '5e',
    ad: 'D&D 5e (SRD)',
    kisa: '5e',
    zarEtiket: '1d20 + Bonus',
    renk: '#e4002b',
    kaynakAd: 'Can Puanı (CP)',
    kuralOzet: 'd20 + bonus >= ZD başarıdır. 20 doğal kritik, 1 doğal felakettir.',
  },
  pf2e: {
    id: 'pf2e',
    ad: 'Pathfinder 2e (ORC)',
    kisa: 'PF2e',
    zarEtiket: '1d20 · ±10 Kritik',
    renk: '#f97316',
    kaynakAd: 'Can Puanı (CP)',
    kuralOzet: 'Her tur 3 eylem hakkın var. ZD\'yi 10+ aşarsan Kritik Başarı, 10 altında kalırsan Kritik Başarısızlık olur.',
  },
  fate: {
    id: 'fate',
    ad: 'Fate Condensed',
    kisa: 'Fate',
    zarEtiket: '4dF (+ / 0 / −)',
    renk: '#38bdf8',
    kaynakAd: 'Stres / Fate Puanı',
    kuralOzet: '4 Fudge zarı (−4 ile +4 arası) + yetenek atılır. Fate Puanı harcayarak Yön (Aspect) tetikleyip +2 alabilirsin.',
  },
  d100: {
    id: 'd100',
    ad: 'Kozmik Korku (d100)',
    kisa: 'd100',
    zarEtiket: '1d100 (Altında Kal)',
    renk: '#14b8a6',
    kaynakAd: 'Akıl Sağlığı (SAN)',
    kuralOzet: '1d100 atıp beceri değerinin altında kalmaya çalışırsın. Beşte birinin altı Aşırı Başarıdır.',
  },
  vampire: {
    id: 'vampire',
    ad: 'Vampire (d10 Havuzu)',
    kisa: 'Vampire',
    zarEtiket: 'd10 Havuzu + Açlık',
    renk: '#dc2626',
    kaynakAd: 'İnsanlık / Açlık',
    kuralOzet: 'd10 havuzunda 6+ başarı sayılır, çift 10 kritiktir. Kırmızı Açlık Zarında 10 gelirse Vahşi Kritik, 1 gelirse Canavar Başarısızlığı olur.',
  },
};

const rnd = (max) => Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) * max) + 1;

export function sistemZarAt(sistemId, havuz = 5, aclik = 2) {
  if (sistemId === 'fate') {
    const zarlar = Array.from({ length: 4 }, () => rnd(3) - 2); // -1, 0, +1
    const toplam = zarlar.reduce((a, b) => a + b, 0);
    return { sistem: 'fate', zarlar, toplam, etiket: zarlar.map((v) => (v > 0 ? '+' : v < 0 ? '−' : '0')).join(' ') };
  }
  if (sistemId === 'd100') {
    const deger = rnd(100);
    return { sistem: 'd100', deger, etiket: `d100 → ${deger}` };
  }
  if (sistemId === 'vampire') {
    const normalSay = Math.max(1, havuz - aclik);
    const aclikSay = Math.max(0, Math.min(aclik, havuz));
    const normaller = Array.from({ length: normalSay }, () => rnd(10));
    const acliklar = Array.from({ length: aclikSay }, () => rnd(10));
    const tum = [...normaller, ...acliklar];
    const basariHam = tum.filter((n) => n >= 6).length;
    const onluklar = tum.filter((n) => n === 10).length;
    const kritikCift = Math.floor(onluklar / 2);
    const basari = basariHam + kritikCift * 2;
    const vahsiKritik = kritikCift > 0 && acliklar.includes(10);
    const canavarHata = basari === 0 && acliklar.includes(1);
    return {
      sistem: 'vampire',
      normaller,
      acliklar,
      basari,
      vahsiKritik,
      canavarHata,
      etiket: `${basari} Başarı` + (vahsiKritik ? ' (Vahşi Kritik!)' : canavarHata ? ' (Canavar Başarısızlığı!)' : ''),
    };
  }
  const deger = rnd(20);
  return { sistem: sistemId || '5e', deger, etiket: `d20 → ${deger}` };
}

export function sistemZarCoz(sistemId, rol, secim, atis) {
  const bonus = rol?.bonus?.[secim.yetenek] ?? 0;
  if (sistemId === 'pf2e') {
    const d20 = typeof atis === 'number' ? atis : atis.deger;
    const toplam = d20 + bonus;
    const kritik = (toplam >= secim.zd + 10) || (d20 === 20 && toplam >= secim.zd);
    const felaket = (toplam <= secim.zd - 10) || (d20 === 1 && toplam < secim.zd);
    const basarili = kritik || (!felaket && toplam >= secim.zd);
    const hasar = basarili ? 0 : (secim.hasarBasarisiz || 0) + (felaket ? 1 : 0);
    return {
      sistem: 'pf2e', d20, bonus, toplam, zd: secim.zd, basarili, kritik, felaket, hasar,
      ozet: `d20 (${d20}) ${bonus >= 0 ? '+' + bonus : bonus} = ${toplam} (ZD ${secim.zd})` + (kritik ? ' · ±10 KRİTİK BAŞARI!' : felaket ? ' · ±10 KRİTİK BAŞARISIZLIK!' : ''),
      sonucMetin: basarili ? secim.basari : secim.basarisiz, gmDers: secim.gmDers, sonraki: secim.sonraki, bayrak: secim.bayrak || null, etki: secim.etki || null,
    };
  }
  if (sistemId === 'fate') {
    const zarlar = Array.isArray(atis?.zarlar) ? atis.zarlar : [0, 1, 0, -1];
    const zarToplam = zarlar.reduce((a, b) => a + b, 0);
    const toplam = zarToplam + bonus;
    const kritik = toplam >= secim.zd + 3;
    const felaket = toplam <= secim.zd - 3;
    const basarili = toplam >= secim.zd;
    const hasar = basarili ? 0 : (secim.hasarBasarisiz || 0);
    const sembol = zarlar.map((v) => (v > 0 ? '+' : v < 0 ? '−' : '0')).join(' ');
    return {
      sistem: 'fate', zarlar, bonus, toplam, zd: secim.zd, basarili, kritik, felaket, hasar,
      ozet: `4dF [${sembol}] (${zarToplam >= 0 ? '+' + zarToplam : zarToplam}) + ${bonus} = ${toplam} (Hedef ${secim.zd})`,
      sonucMetin: basarili ? secim.basari : secim.basarisiz, gmDers: secim.gmDers, sonraki: secim.sonraki, bayrak: secim.bayrak || null, etki: secim.etki || null,
    };
  }
  if (sistemId === 'd100') {
    const deger = typeof atis === 'number' ? atis : atis.deger;
    const hedef = Math.min(85, Math.max(35, 50 + bonus * 10));
    const kritik = deger <= Math.floor(hedef / 5);
    const felaket = deger >= 96;
    const basarili = !felaket && deger <= hedef;
    const hasar = basarili ? 0 : (secim.hasarBasarisiz || 1);
    return {
      sistem: 'd100', d20: deger, bonus: hedef, toplam: deger, zd: hedef, basarili, kritik, felaket, hasar,
      ozet: `d100 → ${deger} / Hedef ≤ ${hedef}` + (kritik ? ' · AŞIRI BAŞARI!' : felaket ? ' · FELAKET!' : ''),
      sonucMetin: basarili ? secim.basari : secim.basarisiz, gmDers: secim.gmDers, sonraki: secim.sonraki, bayrak: secim.bayrak || null, etki: secim.etki || null,
    };
  }
  if (sistemId === 'vampire') {
    const havuz = Math.max(3, 4 + Math.max(0, bonus));
    const veri = atis?.normaller ? atis : sistemZarAt('vampire', havuz, 2);
    const hedef = secim.zd || 2;
    const basarili = veri.basari >= hedef;
    const kritik = veri.vahsiKritik || veri.basari >= hedef + 2;
    const felaket = veri.canavarHata;
    const hasar = basarili ? 0 : (secim.hasarBasarisiz || 1);
    return {
      sistem: 'vampire', normaller: veri.normaller, acliklar: veri.acliklar,
      toplam: veri.basari, zd: hedef, basarili, kritik, felaket, hasar,
      ozet: `${veri.basari} Başarı (Gereken ${hedef})` + (veri.vahsiKritik ? ' · VAHŞİ KRİTİK!' : veri.canavarHata ? ' · CANAVAR BAŞARISIZLIĞI!' : ''),
      sonucMetin: basarili ? secim.basari : secim.basarisiz, gmDers: secim.gmDers, sonraki: secim.sonraki, bayrak: secim.bayrak || null, etki: secim.etki || null,
    };
  }
  const d20 = typeof atis === 'number' ? atis : atis.deger;
  const toplam = d20 + bonus;
  const kritik = d20 === 20;
  const felaket = d20 === 1;
  const basarili = kritik || (!felaket && toplam >= secim.zd);
  const hasar = basarili ? 0 : (secim.hasarBasarisiz || 0);
  return {
    sistem: '5e', d20, bonus, toplam, zd: secim.zd, basarili, kritik, felaket, hasar,
    ozet: `d20 (${d20}) ${bonus >= 0 ? '+' + bonus : bonus} = ${toplam} (ZD ${secim.zd})`,
    sonucMetin: basarili ? secim.basari : secim.basarisiz, gmDers: secim.gmDers, sonraki: secim.sonraki, bayrak: secim.bayrak || null, etki: secim.etki || null,
  };
}

// ---- 4 Yeni Sisteme Özel Özgün Senaryo (Pathfinder 2e, Fate, Kozmik Korku d100, Vampire d10)
export const EK_SENARYOLAR = {
  'pf2e-kopru': {
    id: 'pf2e-kopru',
    sistem: 'pf2e',
    ad: 'Demir Köprü Pususu (Pathfinder 2e)',
    adimlar: ['0. Rol Seç', '1. Geçit', '2. 3-Eylem Savaşı', '3. Kule Kapısı', 'Final'],
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sahne/pf2e-kopru.jpg', gorselAlt: 'Demir Köprü taş kemer geçidi',
        baslik: '1. Sahne — Demir Köprü\'de Pusu (PF2e)',
        metin: 'Kervan geçidindeki eski demir köprüde üç gözcü yolu kesmiş. Pathfinder 2e\'de her turda 3 eylemin var: önce konum al, sonra hamle yap! ZD\'yi 10+ aşarsan Kritik Başarı kazanırsın.',
        gmGiris: 'Pathfinder 2e\'nin kalbi 3 Eylem Ekonomisi ve ±10 Kritik kuralıdır. İlk hamleni taktiksel seç.',
        secenekler: [
          { id: 'pf-gozlem', etiket: '[1 Eylem] Siper alıp gözcülerin zayıf noktasını incele (Bilgelik · ZD 12)', yetenek: 'bil', zd: 12, basari: 'Sağdaki okçunun yayı çatlak ve köprü zinciri paslı — harika bir taktik avantaj kazandın!', basarisiz: 'Sis görüşünü kapatıyor ama gözcülerin yerini kestiriyorsun.', gmDers: 'Bilgi Toplama (Recall Knowledge / Seek) PF2e\'de 1 eylemle savaşın kaderini değiştirir.', sonraki: 'catisma' },
          { id: 'pf-gizlen', etiket: '[2 Eylem] Köprü altındaki kemerden sessizce süzül (Çeviklik · ZD 12)', yetenek: 'cev', zd: 12, basari: 'Gözcülerin tam arkasına geçtin; ilk saldırında düşman gafil avlanacak!', basarisiz: 'Demir zincir şıngırdıyor, gözcüler seni fark etti ama hâlâ siperdesin.', gmDers: 'Konum almak (Flanking) düşmanın Zırh Sınıfını 2 düşürür — bu PF2e\'de kritik şansını katlar.', sonraki: 'catisma' },
        ],
      },
      catisma: {
        id: 'catisma', adimNo: 2, atmosfer: 'mesale',
        gorsel: '../../img/foto/tema-fantezi-k.jpg', gorselAlt: 'Dağ geçidi ve kale',
        baslik: '2. Sahne — 3 Eylemle Taktik Karşılaşma',
        metin: 'Pusu lideri ağır kalkanıyla üzerine yürüyor! Üç eylemini nasıl birleştireceksin? Üçüncü eylemde saldırmak yerine Kalkan Kaldırmak veya Gözdağı vermek çoğu zaman daha kârlıdır.',
        gmGiris: 'PF2e\'de aynı turda 2. saldırı -5, 3. saldırı -10 ceza alır; akıllı kombinasyon kur.',
        secenekler: [
          { id: 'pf-komb', etiket: '[3 Eylem] Gözdağı Ver + Saldır + Kalkan Kaldır (Güç · ZD 13)', yetenek: 'guc', zd: 13, basari: 'Lider sarsılıyor, darben tam isabet ediyor ve kalkanın karşı saldırıyı savuşturuyor!', basarisiz: 'Darben kalkanından sekiyor (-2 CP) ama savunma duruşun ağır hasarı önlüyor.', hasarBasarisiz: 2, gmDers: 'Üçüncü eylemde savunma ya da destek yapmak PF2e\'nin altın kuralıdır.', sonraki: 'kule' },
          { id: 'pf-zincir', etiket: '[2 Eylem] Paslı köprü zincirini kırıp lideri dengeden düşür (Zekâ · ZD 12)', yetenek: 'zek', zd: 12, basari: 'Zincir kopuyor! Köprü sarsılınca pusu lideri diz üstü çöküyor ve silahını bırakıyor.', basarisiz: 'Zincir kısmen kopuyor, bir ok omzunu sıyırıyor (-2 CP) ama yol açılıyor.', hasarBasarisiz: 2, gmDers: 'Taktiksel çevre hamleleri PF2e\'de ±10 kritik eşiğiyle harika ödüller verir.', sonraki: 'kule' },
        ],
      },
      kule: {
        id: 'kule', adimNo: 3, atmosfer: 'safak',
        gorsel: '../../img/foto/sumela-k.jpg', gorselAlt: 'Sarp kayalık geçit',
        baslik: '3. Sahne — Kule Kapısını Aç',
        metin: 'Kervan güvenle yaklaşırken geçit kapısının demir kolu sıkışmış. Son 3 eyleminle geçidi aç!',
        gmGiris: 'Final hamlesi! ±10 kuralıyla büyük bir kritik yakalayabilirsin.',
        secenekler: [
          { id: 'pf-kaldir', etiket: 'Demir kolu zorla çevirip kapıyı aç (Güç · ZD 12)', yetenek: 'guc', zd: 12, basari: 'Ağır kapı gıcırdayarak açılıyor, kervan alkışlarla geçiyor!', basarisiz: 'Kol elini sıyırıyor (-1 CP) ama kervancılar yetişip birlikte açıyorsunuz.', hasarBasarisiz: 1, gmDers: 'Pathfinder 2e\'de takım yardımı (Aid) her zaman +1/+2 kritik farkı yaratır.', sonraki: 'son' },
          { id: 'pf-ikna', etiket: 'Teslim olan gözcüyü mekanizmayı açmaya ikna et (Karizma · ZD 12)', yetenek: 'kar', zd: 12, basari: 'Gözcü gizli mandalı gösteriyor, kapı tek hamlede açılıyor!', basarisiz: 'Gözcü tereddüt ediyor ama zamanında mandalı buluyorsun.', gmDers: 'Diplomasi ve Gözdağı PF2e\'de savaş içi eylem olarak da çalışır.', sonraki: 'son' },
        ],
      },
      son: {
        id: 'son', adimNo: 4, atmosfer: 'safak',
        gorsel: '../../img/foto/tema-fantezi-k.jpg', gorselAlt: 'Şafak vakti kale manzarası',
        baslik: 'Demir Köprü Açıldı — PF2e Tamamlandı!',
        metin: '3 Eylem Ekonomisi ve ±10 Kritik sistemini bizzat yaşayarak Demir Köprü\'yü kurtardın!',
        gmGiris: 'Pathfinder 2e\'yi sevdiysen sitedeki PF2e Türkçe Rehberine göz atabilirsin.',
        secenekler: [],
      },
    },
  },
  'fate-galata': {
    id: 'fate-galata',
    sistem: 'fate',
    ad: 'Galata\'nın Kayıp Saati (Fate 4dF)',
    adimlar: ['0. Rol Seç', '1. Saat Kulesi', '2. Yön Tetikle', '3. Çatı Kovalamacası', 'Final'],
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sahne/fate-galata.jpg', gorselAlt: 'Ay ışığında saat kulesi',
        baslik: '1. Sahne — Galata\'nın Kayıp Saati (Fate)',
        metin: 'Sisli bir akşamda antik saatçinin dükkânı soyuldu! Fate Condensed\'da 4dF (+ / 0 / −) zarı atılır ve sahnedeki "Yönler" (Aspects) hikâyeyi çevirir. Sahne Yönü: [Sisli Arnavut Kaldırımı].',
        gmGiris: 'Fate\'te kural ezberi yoktur: 4 hamle (Üstesinden Gel, Avantaj Yarat, Saldır, Savun) yeter.',
        secenekler: [
          { id: 'ft-avantaj', etiket: '[Avantaj Yarat] Sisli sokakta ayak izi yönü oluştur (Bilgelik · Hedef 2)', yetenek: 'bil', zd: 2, basari: 'Yeni Yön kazandın: [Taze Yağ Lekesi]! Hırsızın çatıya çıktığını anında görüyorsun.', basarisiz: 'İz sisin içinde kayboluyor ama çatıdan bir kiremit sesi geliyor.', gmDers: 'Avantaj Yaratmak (Create an Advantage) sonraki sahnede ücretsiz +2 sağlar.', sonraki: 'cati' },
          { id: 'ft-sohbet', etiket: '[Üstesinden Gel] Gece bekçisinden kısa yoldan bilgi al (Karizma · Hedef 2)', yetenek: 'kar', zd: 2, basari: 'Bekçi gülerek arka merdivenin anahtarını veriyor — hırsızın önüne geçtin!', basarisiz: 'Bekçi şüpheleniyor ama yine de hırsızın kuleye doğru gittiğini söylüyor.', gmDers: 'Fate\'te başarısızlık bile "bedelli başarı" olarak hikâyeyi ileri taşır.', sonraki: 'cati' },
        ],
      },
      cati: {
        id: 'cati', adimNo: 2, atmosfer: 'sehir',
        gorsel: '../../img/foto/galata-cati.jpg', gorselAlt: 'İstanbul Haliç ve tarihi çatılar',
        baslik: '2. Sahne — Kiremit Çatılarda Takip',
        metin: 'Pelerinli hırsız elinde parlayan pirinç saatle çatılar arasında koşuyor! Sahne Yönü: [Kaygan Kiremitler].',
        gmGiris: 'Sinematik düşün! Film sahnesi gibi ne yapmak istiyorsan onu seç.',
        secenekler: [
          { id: 'ft-atla', etiket: 'Çamaşır ipine tutunup karşı çatıya sinematik atlayış yap (Çeviklik · Hedef 2)', yetenek: 'cev', zd: 2, basari: 'İnanılmaz bir sıçrayış! Hırsızın tam önüne inip yolunu kesiyorsun.', basarisiz: 'Kiremit kayıyor (-1 Stres) ama yine de balkona tutunup hırsızı yakalıyorsun.', hasarBasarisiz: 1, gmDers: 'Fate sinematik aksiyonu ödüllendirir; tarifin ne kadar havalıysa sahne o kadar parlar.', sonraki: 'yuzlesme' },
          { id: 'ft-tuzak', etiket: 'Hırsızın kaçış yönünü hesaplayıp kule kapısında bekle (Zekâ · Hedef 2)', yetenek: 'zek', zd: 2, basari: 'Tam tahmin ettiğin kapıdan çıkıyor ve şaşkınlıkla durakalıyor!', basarisiz: 'Bir an geç kalıyorsun (-1 Stres) ama merdivende yakalıyorsun.', hasarBasarisiz: 1, gmDers: 'Her karakter kendi güçlü yönüyle aynı engeli farklı aşabilir.', sonraki: 'yuzlesme' },
        ],
      },
      yuzlesme: {
        id: 'yuzlesme', adimNo: 3, atmosfer: 'safak',
        gorsel: '../../img/foto/il-34-k.jpg', gorselAlt: 'İstanbul şafağı',
        baslik: '3. Sahne — Kule Balkonunda Son Hamle',
        metin: 'Hırsız saati bırakmak istemiyor: "Bu saat benim ailemin mirası!" Son kararın sahneyi kapatacak.',
        gmGiris: 'Fate\'te karakterin değerleri ve Yönleri finali belirler.',
        secenekler: [
          { id: 'ft-ikna', etiket: 'Gerçeği dinleyip saatçiyle adil bir anlaşma kur (Karizma · Hedef 2)', yetenek: 'kar', zd: 2, basari: 'Hırsız saati indiriyor; iki taraf da şafakta barışla el sıkışıyor!', basarisiz: 'Gergin bir pazarlık oluyor ama saat zarar görmeden kurtuluyor.', gmDers: 'Harika! Fate\'te dramatik çatışmalar konuşarak da epik biter.', sonraki: 'son' },
          { id: 'ft-kap', etiket: 'Tek çevik hamleyle saati elinden kap (Çeviklik · Hedef 2)', yetenek: 'cev', zd: 2, basari: 'Saat havada dönüp avucuna düşüyor — kusursuz final!', basarisiz: 'Saati yakalarken omzun sıyrılıyor (-1 Stres) ama görev tamam.', hasarBasarisiz: 1, gmDers: 'Stres puanları sahne sonunda yenilenir; risk almaktan korkma.', sonraki: 'son' },
        ],
      },
      son: {
        id: 'son', adimNo: 4, atmosfer: 'safak',
        gorsel: '../../img/foto/galata-cati.jpg', gorselAlt: 'İstanbul Haliç günbatımı',
        baslik: 'Kayıp Saat Kurtarıldı — Fate Tamamlandı!',
        metin: '4dF Fudge zarları ve Yönler (Aspects) ile sinematik bir Fate Condensed hikâyesini bitirdin!',
        gmGiris: 'Kendi Fate karakterini oluşturmak için Araçlar → Fate Condensed sayfasını açabilirsin.',
        secenekler: [],
      },
    },
  },
  'cthulhu-fener': {
    id: 'cthulhu-fener',
    sistem: 'd100',
    ad: '1926: Sisli Fener (Kozmik Korku d100)',
    adimlar: ['0. Dedektif', '1. Fener İskelesi', '2. Kayıp Defter', '3. Denizden Gelen', 'Final'],
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sahne/cthulhu-fener.jpg', gorselAlt: 'Fırtınalı gecede kızıl deniz feneri',
        baslik: '1. Sahne — 1926, Karadeniz\'de Sönen Fener (d100)',
        metin: '1926 sonbaharı. Üç gündür gemilere ışık vermeyen taş deniz fenerine çıktın. Kapı aralık, içeriden tuzlu yosun ve eski kâğıt kokusu geliyor. d100 sisteminde beceri puanının ALTINDA atman gerekir!',
        gmGiris: 'Kozmik korkuda kahraman değil, kırılgan bir araştırmacısın. İpucu bulmak savaşmaktan değerlidir.',
        secenekler: [
          { id: 'cc-incele', etiket: 'Fener bekçisinin masasını ve haritaları incele (Zekâ · d100)', yetenek: 'zek', zd: 60, basari: 'Defterde aynı cümle tekrarlanmış: "Suyun altındaki çan gece yarısı çaldığında ışığı söndür."', basarisiz: 'Sayfalar ıslanmış ama masanın altında garip, yeşil taşlı bir madalyon buluyorsun.', gmDers: 'd100\'de beceri değerinin altında kalmak başarıdır — 1–10 arası Aşırı Başarı!', sonraki: 'mahzen' },
          { id: 'cc-dinle', etiket: 'Merdiven boşluğundaki fısıltıyı dinle (Bilgelik · d100)', yetenek: 'bil', zd: 60, basari: 'Ses rüzgâr değil; aşağı mahzende bir şey taşlara ritmik olarak vuruyor — hazırlıklı ineceksin.', basarisiz: 'Tüylerin ürperiyor (-1 Akıl Sağlığı) ama sesin kaynağını kestiriyorsun.', hasarBasarisiz: 1, gmDers: 'Kozmik korkuda Akıl Sağlığı (Sanity) kaybı hikâyeye gerilim katar.', sonraki: 'mahzen' },
        ],
      },
      mahzen: {
        id: 'mahzen', adimNo: 2, atmosfer: 'mesale',
        gorsel: '../../img/foto/sahne-kiler.jpg', gorselAlt: 'Karanlık taş harabeler',
        baslik: '2. Sahne — Sular Altındaki Mahzen',
        metin: 'Taş basamakların dibinde deniz suyu diz boyu yükselmiş. Duvarda insan eliyle yapılmamış, geometrisi göz yoran kabartmalar parlıyor!',
        gmGiris: 'Gördüğün her şeyi anlamaya çalışmak Akıl Sağlığına mal olabilir — dikkatli seç.',
        secenekler: [
          { id: 'cc-muhur', etiket: 'Bekçinin notundaki sembolle taş kapağı kapat (Zekâ · d100)', yetenek: 'zek', zd: 60, basari: 'Kapak mühürleniyor, derinlerden gelen uğultu bir anda kesiliyor!', basarisiz: 'Taş soğuğu elini yakıyor (-2 Akıl Sağlığı) ama kapağı sürgülemeyi başarıyorsun.', hasarBasarisiz: 2, gmDers: 'Araştırma oyunlarında bilgi güçtür; önceki sahnedeki ipucu burada hayat kurtarır.', sonraki: 'fener' },
          { id: 'cc-kac', etiket: 'Kabartmaya bakmadan fenerin tepesine koş (Çeviklik · d100)', yetenek: 'cev', zd: 60, basari: 'Gözlerini kaçırarak zihnini korudun ve fener odasına ulaştın!', basarisiz: 'Sudan yükselen gölgeyi göz ucuyla görüyorsun (-2 Akıl Sağlığı) ama yukarı çıkıyorsun.', hasarBasarisiz: 2, gmDers: 'Kozmik korkuda bazen kaçmak en akıllıca hamledir!', sonraki: 'fener' },
        ],
      },
      fener: {
        id: 'fener', adimNo: 3, atmosfer: 'sis',
        gorsel: '../../img/foto/kizkalesi-k.jpg', gorselAlt: 'Sisli deniz ve kule',
        baslik: '3. Sahne — Feneri Yeniden Yak',
        metin: 'Ufukta bir yolcu vapuru kayalıklara yaklaşıyor! Fenerin büyük aynasını yakıp gemiyi kurtarmalısın.',
        gmGiris: 'Son d100 testi — soğukkanlılığını koru.',
        secenekler: [
          { id: 'cc-yak', etiket: 'Gaz lambasını tamir edip aynayı döndür (Zekâ · d100)', yetenek: 'zek', zd: 60, basari: 'Güçlü ışık huzmesi sisi yarıyor! Vapur düdük çalıp rotasını çeviriyor.', basarisiz: 'Ellerin titriyor (-1 Akıl Sağlığı) ama son saniyede alev harlanıyor!', hasarBasarisiz: 1, gmDers: 'Gerilimin doruğunda gelen başarı unutulmaz bir masa anısıdır.', sonraki: 'son' },
          { id: 'cc-isaret', etiket: 'Çatıdan el feneriyle mors işareti ver (Bilgelik · d100)', yetenek: 'bil', zd: 60, basari: 'Kaptan sinyalini alıyor ve gemi güvenle açığa çıkıyor!', basarisiz: 'Rüzgâr seni sarsıyor (-1 Akıl Sağlığı) ama gemi kayalıklardan dönüyor.', hasarBasarisiz: 1, gmDers: 'Yaratıcı çözümler her sistemde çalışır.', sonraki: 'son' },
        ],
      },
      son: {
        id: 'son', adimNo: 4, atmosfer: 'safak',
        gorsel: '../../img/foto/kizkalesi-fener.jpg', gorselAlt: 'Sisli denizde şafak vakti',
        baslik: 'Şafak Söktü — 1926: Sisli Fener Tamamlandı!',
        metin: 'Vapur kurtuldu, deniz yeniden sessiz. Ama defterdeki son satır hâlâ aklında... d100 kozmik korku deneyimini tamamladın!',
        gmGiris: 'Kendi dedektif hikâyeni AI Roleplay sekmesinde d100 sistemiyle sürdürebilirsin.',
        secenekler: [],
      },
    },
  },
  'vampire-beyoglu': {
    id: 'vampire-beyoglu',
    sistem: 'vampire',
    ad: 'Beyoğlu\'nun Sisi (Vampire d10)',
    adimlar: ['0. Gece Rolü', '1. Kulüp', '2. Açlık', '3. Ara Sokak', '4. Rakip', 'Final'],
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'yagmur',
        gorsel: '../../img/sahne/vampire-beyoglu.jpg', gorselAlt: 'Yağmurlu ay ışığında gece sokağı',
        baslik: '1. Sahne — Beyoğlu\'nda Gece Yarısı (Vampire d10)',
        metin: 'Saat 02:30. Yağmurlu bir Beyoğlu ara sokağında telefonun çalıyor: bir ölümlü gazeteci, eski bir gece kulübünde Maskeli Balo\'yu (Masquerade) bozacak bir fotoğraf çekmiş. d10 havuzunda 6+ başarıdır — ama kırmızı Açlık Zarlarına dikkat et!',
        gmGiris: 'Vampire: The Masquerade\'de asıl düşman canavarlar değil, içindeki Açlık ve şehrin siyasetidir.',
        secenekler: [
          { id: 'vt-iz', etiket: 'Gece kulübünün arka kapısından gölgeler içinde süzül (Çeviklik · 2 Başarı)', yetenek: 'cev', zd: 2, basari: 'Kameraların kör noktasından kimseye görünmeden VIP katına çıktın!', basarisiz: 'Güvenlik görevlisi seni fark etti ama bakışınla onu tereddütte bırakıp geçtin.', gmDers: 'd10 zar havuzunda her 6+ bir başarı, çift 10 ise Kritik Başarı (+2 ekstra) verir!', sonraki: 'ikilem' },
          { id: 'vt-karizma', etiket: 'Kapıdaki korumayı büyüleyici bir sohbetle ikna et (Karizma · 2 Başarı)', yetenek: 'kar', zd: 2, basari: 'Koruma "Buyurun efendim" deyip kadife halatı açıyor — zahmetsiz giriş!', basarisiz: 'Koruma şüpheleniyor ama ufak bir rüşvetle içeri giriyorsun.', gmDers: 'Vampire\'da sosyal hamleler ve nüfuz, kaba kuvvetten çok daha güvenlidir.', sonraki: 'ikilem' },
        ],
      },
      ikilem: {
        id: 'ikilem', adimNo: 2, atmosfer: 'mesale',
        gorsel: '../../img/portre/npc-gazeteci.jpg', gorselAlt: 'Karanlık sisli gece',
        baslik: '2. Sahne — Açlık ve İnsanlık',
        metin: 'Gazeteci arka odada fotoğraf makinesini saklıyor. Kalp atışının sesi kulaklarında yankılanıyor — Açlık Zarların (kırmızı zarlar) seni kontrolü kaybetmeye zorluyor!',
        gmGiris: 'Kırmızı Açlık Zarında 10 gelirse Vahşi Kritik (hedefe ulaşır ama iz bırakırsın), 1 gelirse Canavar Başarısızlığı olur.',
        secenekler: [
          { bayrak: 'insanlikKorundu', etki: 'Gazeteci İkna Edildi', id: 'vt-pazarlik', etiket: 'Açlığını bastırıp gazeteciyle soğukkanlı bir anlaşma yap (Karizma · 2 Başarı)', yetenek: 'kar', zd: 2, basari: 'Gazeteciyi kimseye zarar vermeden ikna edip hafıza kartını alıyorsun — İnsanlığın korundu!', basarisiz: 'Sesin bir an soğuklaşıyor (-1 İnsanlık/CP) ama gazeteci korkup kartı bırakıyor.', hasarBasarisiz: 1, gmDers: 'İnsanlığını korumak, ölümsüzlük boyunca canavara dönüşmemenin tek yoludur.', sonraki: 'sokak' },
          { bayrak: 'sessizCaldi', etki: 'Sessiz Takas', id: 'vt-cal', etiket: 'Dikkatini dağıtıp makineyi sessizce değiştir (Zekâ · 2 Başarı)', yetenek: 'zek', zd: 2, basari: 'Gazeteci ne olduğunu bile anlamadan boş kartla çıkıp gidiyor — kusursuz Maskeli Balo!', basarisiz: 'Fark ediyor (-1 CP) ama kapıdan çıkmadan kartı almayı başarıyorsun.', hasarBasarisiz: 1, gmDers: 'Maskeli Balo\'yu sessizce korumak Prens\'in gözünde büyük itibar kazandırır.', sonraki: 'sokak' },
        ],
      },
      sokak: {
        id: 'sokak', adimNo: 3, atmosfer: 'yagmur',
        gorsel: '../../img/foto/gece-sokak-k.jpg', gorselAlt: 'Yağmurlu Beyoğlu ara sokağı',
        baslik: '3. Sahne — Çıkmaz Sokakta İz Sürme',
        metin: "Kulüpten çıktığında yağmur hızlanmış. Hafıza kartının bir yedeği gazetecinin Taksim'deki karanlık odasında olabilir! Yağmurun altında üç yolun var.",
        gmGiris: 'Buradaki kararın gecenin hangi sonla biteceğini belirleyecek.',
        secenekler: [
          { id: 'vt-yedek-yak', etiket: 'Karanlık odaya sızıp tüm yedek negatifleri sessizce yok et (Çeviklik · 2 Başarı)', yetenek: 'cev', zd: 2, bayrak: 'izSilindi', etki: 'Tüm Kanıtlar Yok Edildi', basari: 'Hiçbir kamera seni görmeden tüm yedekler küle dönüyor — kusursuz bir gölge operasyonu.', basarisiz: 'Alarm çalıyor (-1 İnsanlık/CP), polis sirenleri duyulmadan çatıya kaçıyorsun.', hasarBasarisiz: 1, gmDers: "İz bırakmamak Maskeli Balo'nun birinci yasasıdır.", sonraki: 'balo' },
          { id: 'vt-prens-ara', etiket: "Şehrin Prensi'ne doğrudan haber verip destek iste (Karizma · 2 Başarı)", yetenek: 'kar', zd: 2, bayrak: 'prensBorcu', etki: "Prens'e Kan Borcu", basari: "Prens'in adamları sokağı 3 dakikada kapatıyor — sorun çözüldü ama artık ona büyük bir iyilik borçlusun.", basarisiz: "Prens'in temsilcisi soğukça 'Kendi pisliğini kendin temizle' deyip telefonu kapatıyor.", gmDers: 'Vampire siyasetinde hiçbir yardım bedava değildir.', sonraki: 'balo' },
          { id: 'vt-avlan', etiket: 'Açlığını bastırmak için karanlık geçitte bir ölümlüden beslen (Güç · 2 Başarı)', yetenek: 'guc', zd: 2, bayrak: 'kanDoktu', etki: 'Açlık Bastırıldı (Karanlık Yol)', basari: 'Taze kan damarlarını yakıyor; tüm gücün yerine geldi ama ölümlü seni bulanık da olsa hatırlayabilir.', basarisiz: 'Kontrolü neredeyse kaybediyorsun (-2 İnsanlık/CP), içindeki Canavar fısıldıyor!', hasarBasarisiz: 2, gmDers: 'Güç uğruna İnsanlıktan vazgeçmek karanlık bir sonun kapısını aralar.', sonraki: 'balo' },
        ],
      },
      balo: {
        id: 'balo', adimNo: 4, atmosfer: 'sehir',
        gorsel: '../../img/foto/il-34-k.jpg', gorselAlt: 'Gece İstanbul manzarası',
        baslik: '3. Sahne — Şafaktan Önce Sığınağa Dön',
        metin: 'Hafıza kartı cebinde ama şehrin diğer klanından bir rakip sokak başında yolunu kesmiş: "Kartı bana ver, Prens\'e ben götüreyim." Doğu ufkunda şafak yaklaşırken son hamleni yap!',
        gmGiris: 'Gece siyasetinde kime güveneceğin her şeyi değiştirir.',
        secenekler: [
          { id: 'vt-blof', etiket: 'Prens\'in zaten haberinin olduğunu söyleyip blöf yap (Karizma · 2 Başarı)', yetenek: 'kar', zd: 2, basari: 'Rakibin geri adım atıyor; bu gecenin kazananı sensin!', basarisiz: 'Rakibin gülmeye başlıyor (-1 CP) ama ara sokaktan izini kaybettiriyorsun.', hasarBasarisiz: 1, gmDers: 'Vampire masalarında bir gecelik siyasi zafer, koca bir kroniğin dengesini değiştirir.', sonraki: 'son' },
          { id: 'vt-kacis', etiket: 'Çatılardan süzülüp şafak sökmeden sığınağına ulaş (Çeviklik · 2 Başarı)', yetenek: 'cev', zd: 2, basari: 'Rüzgâr gibi çatılardan geçip ilk güneş ışığından önce sığınağa kapanıyorsun!', basarisiz: 'Kısa bir kovalamaca (-1 CP) ama kart hâlâ güvende.', hasarBasarisiz: 1, gmDers: 'Güneş ışığı her vampirin en kesin sınırıdır.', sonraki: 'son' },
        ],
      },
      son: {
        id: 'son', adimNo: 5, atmosfer: 'yagmur',
        gorsel: '../../img/foto/gece-sokak-k.jpg', gorselAlt: 'Gece İstanbul sokağı',
        baslik: 'Maskeli Balo Korundu — Gece Senin!',
        metin: 'd10 zar havuzu ve kırmızı Açlık Zarlarıyla Beyoğlu gecesinde hayatta kaldın. Şimdi aynı atmosferi Tam Hafızalı AI Roleplay sekmesinde sınırsız sürdürebilirsin!',
        gmGiris: 'Vampire: The Masquerade (V5) külliyat sayfasına da göz atabilirsin.',
        secenekler: [],
      },
    },
  },
};
