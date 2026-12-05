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
    kuralOzet: '20\'lik zar (d20) atıp yetenek bonusunu eklersin; toplam zorluk puanını tutturursa başarırsın. Zarda 20 kritik başarı, 1 kritik başarısızlıktır.',
  },
  pf2e: {
    id: 'pf2e',
    ad: 'Pathfinder 2e (ORC)',
    kisa: 'PF2e',
    zarEtiket: '1d20 · ±10 Kritik',
    renk: '#f97316',
    kaynakAd: 'Can Puanı (CP)',
    kuralOzet: 'Her tur 3 eylem hakkın var. Zarın hedefin 10 üstüne çıkarsa Kritik Başarı, 10 altında kalırsa Kritik Başarısızlık sayılır.',
  },
  fate: {
    id: 'fate',
    ad: 'Fate Condensed',
    kisa: 'Fate',
    zarEtiket: '4dF (+ / 0 / −)',
    renk: '#38bdf8',
    kaynakAd: 'Stres / Fate Puanı',
    kuralOzet: '4 özel Fate zarı (+, − veya 0 gelir) atılıp yeteneğine eklenir. Zorlandığında Fate Puanı harcayarak +2 bonus alabilirsin.',
  },
  d100: {
    id: 'd100',
    ad: 'Kozmik Korku (d100)',
    kisa: 'd100',
    zarEtiket: '1d100 (Altında Kal)',
    renk: '#14b8a6',
    kaynakAd: 'Akıl Sağlığı (SAN)',
    kuralOzet: '100\'lük zar atıp karakterinin beceri puanının altında kalmaya çalışırsın. Zar ne kadar düşük gelirse başarı o kadar güçlü olur.',
  },
  vampire: {
    id: 'vampire',
    ad: 'Vampire (d10 Havuzu)',
    kisa: 'Vampire',
    zarEtiket: 'd10 Havuzu + Açlık',
    renk: '#dc2626',
    kaynakAd: 'İnsanlık / Açlık',
    kuralOzet: 'Birden fazla 10\'luk zar atılır; 6 ve üzeri gelen her zar başarı sayılır. Kırmızı Açlık Zarında 10 veya 1 gelmesi vampir içgüdülerini tetikler.',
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
    adimlar: ['0. Rol Seç', '1. Geçit', '2. Konum', '3. 3-Eylem Savaşı', '4. Kule Kapısı', 'Final'],
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sahne/pf2e-kopru.jpg', gorselAlt: 'Demir Köprü taş kemer geçidi',
        baslik: '1. Sahne — Demir Köprü\'de Pusu (PF2e)',
        metin: 'Derin kanyonun üstündeki eski demir köprü sisle kaplı; halatlar rüzgârda gıcırdıyor. Köprünün ortasında üç zırhlı gözcü, devrilmiş bir odun arabasının arkasına siper alıp kervanın yolunu kesmiş. Pathfinder 2e\'de her turda 3 eylemin var: önce bilgi ve konum al, sonra saldır! ZD\'yi 10+ aşarsan Kritik Başarı kazanırsın.',
        gmGiris: 'Pathfinder 2e\'nin kalbi 3 Eylem Ekonomisi ve ±10 Kritik kuralıdır. İlk hamleni taktiksel seç.',
        secenekler: [
          { id: 'pf-gozlem', etiket: '[1 Eylem] Siper alıp gözcülerin zayıf noktasını incele (Bilgelik · ZD 12)', yetenek: 'bil', zd: 12, basari: 'Sağdaki okçunun yayı çatlak ve köprünün yan zinciri paslı — harika bir taktik avantaj kazandın!', basarisiz: 'Sis görüşünü kapatıyor ama gözcülerin sesinden sayısını ve yerini kestiriyorsun.', gmDers: 'Bilgi Toplama (Recall Knowledge / Seek) PF2e\'de 1 eylemle savaşın kaderini değiştirir.', sonraki: 'siper' },
          { id: 'pf-gizlen', etiket: '[2 Eylem] Köprü altındaki taş kemerden sessizce süzül (Çeviklik · ZD 12)', yetenek: 'cev', zd: 12, basari: 'Gözcülerin tam arkasına geçtin; ilk saldırında düşman gafil (Off-Guard) yakalanacak!', basarisiz: 'Demir zincir şıngırdıyor, gözcüler seni fark etti ama taş kemer seni oklardan koruyor.', gmDers: 'Konum almak (Flanking) düşmanın Zırh Sınıfını 2 düşürür — bu PF2e\'de kritik şansını katlar.', sonraki: 'siper' },
          { id: 'pf-uyari', etiket: '[1 Eylem] Kervancılara işaret verip gözcülere gözdağı bağır (Karizma · ZD 12)', yetenek: 'kar', zd: 12, basari: 'Sert sesin kanyonda yankılanıyor! Gözcülerden biri korkuya kapılıp (-1 Frightened) geri çekiliyor.', basarisiz: 'Gözcüler alayla gülüyor ama kervancılar arabaları tam zamanında taş siperin arkasına çekti.', gmDers: 'Demoralize (Gözdağı) PF2e\'de 1 eylemle düşmanın hem saldırısını hem savunmasını düşürür.', sonraki: 'siper' },
        ],
      },
      siper: {
        id: 'siper', adimNo: 2, atmosfer: 'sis',
        gorsel: '../../img/sahne/pf2e-kopru.jpg', gorselAlt: 'Köprü kemeri ve taktik konum',
        baslik: '2. Sahne — Köprü Kemerinde Taktik Kurulum',
        metin: 'İlk gözcüler oklarını gererken, pusu lideri ağır kalkanını yere vurup bağırıyor: "Geçiş vergisi kervanın yarısıdır!" Çatışma başlamadan hemen önce sahayı kendi lehine çevirecek bir hazırlık hamlen var.',
        gmGiris: 'PF2e\'de iyi bir hazırlık turu (mesafe, siper, zayıf nokta) dövüşü 2 tur kısaltır.',
        secenekler: [
          { id: 'pf-okcu-boz', etiket: '[2 Eylem] Okçunun siper aldığı odun arabasını devir (Güç · ZD 12)', yetenek: 'guc', zd: 12, basari: 'Odunlar gürültüyle dağılıyor! Okçu siperini kaybedip köprü kenarına savruluyor.', basarisiz: 'Araba ağır ama tekerleğini kırıp okçunun nişan açısını bozuyorsun.', gmDers: 'Çevreyi bozmak düşmanın eylemlerini hareket etmeye harcatır.', sonraki: 'catisma' },
          { id: 'pf-plan', etiket: '[1 Eylem] Köprünün paslı bağlantı pimini tespit et (Zekâ · ZD 11)', yetenek: 'zek', zd: 11, basari: 'Tek bir sert darbeyle liderin durduğu kalası sarsacak paslı pimi tam gözünle kilitliyorsun!', basarisiz: 'Kalaslar ıslak ve kaygan — bunu liderin ağır zırhına karşı kullanabileceğini fark ediyorsun.', gmDers: 'Zekâ / Taktik incelemesi sonraki turda yüksek kritik fırsatı açar.', sonraki: 'catisma' },
          { id: 'pf-destek', etiket: '[2 Eylem] Yaralanan kervan öncüsüne hızla sargı ve destek ver (Bilgelik · ZD 11)', yetenek: 'bil', zd: 11, basari: 'Öncü ayağa kalkıp eline arbaletini alıyor; çatışmada arkandan destek verecek!', basarisiz: 'Sargı aceleye geliyor ama öncü en azından güvenli taş oyuğuna çekiliyor.', gmDers: 'PF2e takım oyunudur; müttefiki oyunda tutmak ek eylem ekonomisi kazandırır.', sonraki: 'catisma' },
        ],
      },
      catisma: {
        id: 'catisma', adimNo: 3, atmosfer: 'mesale',
        gorsel: '../../img/foto/tema-fantezi-k.jpg', gorselAlt: 'Dağ geçidi ve kale',
        baslik: '3. Sahne — 3 Eylemle Taktik Karşılaşma',
        metin: 'Pusu lideri ağır kalkanıyla üzerine yürüyor! Üç eylemini nasıl birleştireceksin? Üçüncü eylemde saldırmak yerine Kalkan Kaldırmak veya Gözdağı vermek çoğu zaman daha kârlıdır.',
        gmGiris: 'PF2e\'de aynı turda 2. saldırı -5, 3. saldırı -10 ceza alır; akıllı kombinasyon kur.',
        secenekler: [
          { id: 'pf-komb', etiket: '[3 Eylem] Gözdağı Ver + Saldır + Kalkan Kaldır (Güç · ZD 13)', yetenek: 'guc', zd: 13, basari: 'Lider sarsılıyor, darben tam isabet ediyor ve kalkanın karşı saldırıyı savuşturuyor!', basarisiz: 'Darben kalkanından sekiyor (-2 CP) ama savunma duruşun ağır hasarı önlüyor.', hasarBasarisiz: 2, gmDers: 'Üçüncü eylemde savunma ya da destek yapmak PF2e\'nin altın kuralıdır.', sonraki: 'kule' },
          { id: 'pf-zincir', etiket: '[2 Eylem] Paslı köprü zincirini kırıp lideri dengeden düşür (Zekâ · ZD 12)', yetenek: 'zek', zd: 12, basari: 'Zincir kopuyor! Köprü sarsılınca pusu lideri diz üstü çöküyor ve silahını bırakıyor.', basarisiz: 'Zincir kısmen kopuyor, bir ok omzunu sıyırıyor (-2 CP) ama yol açılıyor.', hasarBasarisiz: 2, gmDers: 'Taktiksel çevre hamleleri PF2e\'de ±10 kritik eşiğiyle harika ödüller verir.', sonraki: 'kule' },
        ],
      },
      kule: {
        id: 'kule', adimNo: 4, atmosfer: 'safak',
        gorsel: '../../img/foto/sumela-k.jpg', gorselAlt: 'Sarp kayalık geçit',
        baslik: '4. Sahne — Kule Kapısını Aç',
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
    adimlar: ['0. Rol Seç', '1. Saatçi', '2. Pasaj', '3. Çatı Takibi', '4. Yüzleşme', 'Final'],
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sahne/fate-galata.jpg', gorselAlt: 'Ay ışığında saat kulesi',
        baslik: '1. Sahne — Galata\'nın Kayıp Saati (Fate)',
        metin: 'Haliç\'ten yükselen sis Arnavut kaldırımlarını ıslatmış; eski saatçi Usta Levon, kırık vitrinin önünde ellerini başına koymuş: "Yüz yıllık astronomik cep saati gitti! Ama alan sıradan hırsız değildi, tezgâhta tek bir gümüş düğme bıraktı." Fate Condensed\'da 4dF (+ / 0 / −) zarı atılır ve sahnedeki Yönler (Aspects) hikâyeyi çevirir. Sahne Yönü: [Sisli Arnavut Kaldırımı].',
        gmGiris: 'Fate\'te kural ezberi yoktur: 4 hamle (Üstesinden Gel, Avantaj Yarat, Saldır, Savun) yeter.',
        secenekler: [
          { id: 'ft-avantaj', etiket: '[Avantaj Yarat] Sisli sokakta ayak izi ve yağ damlası yönü oluştur (Bilgelik · Hedef 2)', yetenek: 'bil', zd: 2, basari: 'Yeni Yön kazandın: [Taze Saat Yağı İzi]! İzlerin Kemankeş Pasajı\'na doğru saptığını anında görüyorsun.', basarisiz: 'İz sisin içinde dağılıyor ama pasajın kapısındaki çan hafifçe tıngırdıyor.', gmDers: 'Avantaj Yaratmak (Create an Advantage) sonraki sahnede ücretsiz +2 sağlar.', sonraki: 'pasaj' },
          { id: 'ft-sohbet', etiket: '[Üstesinden Gel] Gece bekçisinden pasajın arka merdivenini öğren (Karizma · Hedef 2)', yetenek: 'kar', zd: 2, basari: 'Bekçi gülerek pasajın çatı merdiveni anahtarını veriyor — hırsızın bir adım önüne geçtin!', basarisiz: 'Bekçi şüpheleniyor ama az önce siyah pelerinli birinin pasaja daldığını söylüyor.', gmDers: 'Fate\'te başarısızlık bile "bedelli başarı" olarak hikâyeyi ileri taşır.', sonraki: 'pasaj' },
          { id: 'ft-dugme', etiket: '[Avantaj Yarat] Tezgâhtaki gümüş düğmenin üzerindeki armayı çöz (Zekâ · Hedef 2)', yetenek: 'zek', zd: 2, basari: 'Düğme eski bir tersane ailesine ait! Hırsızın bunu para için değil, kişisel bir mesele için aldığını anladın.', basarisiz: 'Armayı tam çıkaramıyorsun ama düğmenin çok eski ve el yapımı olduğunu fark ediyorsun.', gmDers: 'Hikâye ipuçları Fate\'te finaldeki sosyal sahneleri doğrudan değiştirir.', sonraki: 'pasaj' },
        ],
      },
      pasaj: {
        id: 'pasaj', adimNo: 2, atmosfer: 'sehir',
        gorsel: '../../img/sahne/fate-galata.jpg', gorselAlt: 'Loş Galata pasajı ve gaz lambaları',
        baslik: '2. Sahne — Gaz Lambalı Kemankeş Pasajı',
        metin: 'Eski pasajın taş kemerleri altında tek bir gaz lambası titriyor. Karşıdaki dar merdivenin başında siyah pelerinli figür duraksayıp sana dönüyor: "Peşimden gelme! Bu saat zaten Levon\'un değil, dedemin elinden zorla alındı!" Sahne Yönü: [Titreyen Gaz Lambası].',
        gmGiris: 'Fate\'te çatışmalar yalnızca yumrukla değil, duygular ve gerçeklerle de örülür.',
        secenekler: [
          { id: 'ft-dinle', etiket: '[Üstesinden Gel] Kısa bir an durup hikâyesini dinlemek istediğini söyle (Karizma · Hedef 2)', yetenek: 'kar', zd: 2, basari: 'Gözlerindeki öfke bir an yumuşuyor; kaçsa bile sana zarar vermeyeceğini biliyorsun ve yönünü net görüyorsun.', basarisiz: 'Sana güvenmiyor, gaz lambasını devirip (-1 Stres) çatı merdivenine fırlıyor.', hasarBasarisiz: 1, gmDers: 'Empati kurmak Fate\'te yeni bir sahne yönü ([Kırılgan Güven]) açabilir.', sonraki: 'cati' },
          { id: 'ft-lamba', etiket: '[Avantaj Yarat] Gaz lambasını kaldırıp gölgeleri dağıtarak kaçış yolunu kes (Bilgelik · Hedef 2)', yetenek: 'bil', zd: 2, basari: 'Işık pasajı dolduruyor; hırsızın yalnızca çatı penceresine kaçabileceğini görüp önünü okuyorsun!', basarisiz: 'Lamba sönüyor ama merdivenlerden gelen ayak seslerini karanlıkta takip ediyorsun.', gmDers: 'Işık ve mekânı Yön olarak kullanmak Fate\'in en keyifli yanıdır.', sonraki: 'cati' },
          { id: 'ft-kos', etiket: '[Üstesinden Gel] Masa ve sandıkları atlayıp merdiven boşluğuna hızla yetiş (Çeviklik · Hedef 2)', yetenek: 'cev', zd: 2, basari: 'Akrobatik bir hamleyle hemen arkasından çatı kapağına ulaşıyorsun!', basarisiz: 'Bir sandığa takılıyorsun (-1 Stres) ama çatıya çıkarken onu gözden kaybetmiyorsun.', hasarBasarisiz: 1, gmDers: 'Hızlı aksiyon seçimleri sahneye sinematik ritim kazandırır.', sonraki: 'cati' },
        ],
      },
      cati: {
        id: 'cati', adimNo: 3, atmosfer: 'sehir',
        gorsel: '../../img/foto/galata-cati.jpg', gorselAlt: 'İstanbul Haliç ve tarihi çatılar',
        baslik: '3. Sahne — Kiremit Çatılarda Takip',
        metin: 'Ay ışığında Haliç parlıyor; pelerinli hırsız elinde pirinç saatle çatılar arasında koşuyor! Sahne Yönü: [Kaygan Kiremitler].',
        gmGiris: 'Sinematik düşün! Film sahnesi gibi ne yapmak istiyorsan onu seç.',
        secenekler: [
          { id: 'ft-atla', etiket: 'Çamaşır ipine tutunup karşı çatıya sinematik atlayış yap (Çeviklik · Hedef 2)', yetenek: 'cev', zd: 2, basari: 'İnanılmaz bir sıçrayış! Hırsızın tam önüne inip yolunu kesiyorsun.', basarisiz: 'Kiremit kayıyor (-1 Stres) ama yine de balkona tutunup hırsızı yakalıyorsun.', hasarBasarisiz: 1, gmDers: 'Fate sinematik aksiyonu ödüllendirir; tarifin ne kadar havalıysa sahne o kadar parlar.', sonraki: 'yuzlesme' },
          { id: 'ft-tuzak', etiket: 'Hırsızın kaçış yönünü hesaplayıp kule kapısında bekle (Zekâ · Hedef 2)', yetenek: 'zek', zd: 2, basari: 'Tam tahmin ettiğin kapıdan çıkıyor ve şaşkınlıkla durakalıyor!', basarisiz: 'Bir an geç kalıyorsun (-1 Stres) ama merdivende yakalıyorsun.', hasarBasarisiz: 1, gmDers: 'Her karakter kendi güçlü yönüyle aynı engeli farklı aşabilir.', sonraki: 'yuzlesme' },
        ],
      },
      yuzlesme: {
        id: 'yuzlesme', adimNo: 4, atmosfer: 'safak',
        gorsel: '../../img/foto/il-34-k.jpg', gorselAlt: 'İstanbul şafağı',
        baslik: '4. Sahne — Kule Balkonunda Son Hamle',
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
    adimlar: ['0. Dedektif', '1. İskele', '2. Bekçi Odası', '3. Mahzen', '4. Fener', 'Final'],
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sanat/yusufacar-anomaly-house.jpg', gorselAlt: 'Fırtınalı gecede kızıl deniz feneri',
        baslik: '1. Sahne — 1926, Karadeniz\'de Sönen Fener (d100)',
        metin: '1926 sonbaharı, saat 23:15. Üç gündür gemilere ışık vermeyen sarp kayalıktaki taş deniz fenerine sandalla çıktın. Demir kapı aralık, rüzgârda ağır ağır çarpıyor; içeriden tuzlu yosun, pas ve ıslak kâğıt kokusu yükseliyor. d100 sisteminde beceri puanının ALTINDA atman gerekir!',
        gmGiris: 'Kozmik korkuda kahraman değil, kırılgan bir araştırmacısın. İpucu bulmak savaşmaktan değerlidir.',
        secenekler: [
          { id: 'cc-incele', etiket: 'Girişteki ıslak ayak izlerini ve kırık gaz lambasını incele (Zekâ · d100)', yetenek: 'zek', zd: 60, basari: 'İzler insan çizmesine ait değil — çıplak ama alışılmadık derecede uzun parmaklar mahzene doğru iniyor; bekçi ise yukarı odasına çekilmiş.', basarisiz: 'Deniz suyu izleri bozmuş ama eşikte yeşil taşlı tuhaf bir madalyon buluyorsun.', gmDers: 'd100\'de beceri değerinin altında kalmak başarıdır — 1–10 arası Aşırı Başarı!', sonraki: 'oda' },
          { id: 'cc-dinle', etiket: 'Taş merdiven boşluğundan gelen boğuk sesleri dinle (Bilgelik · d100)', yetenek: 'bil', zd: 60, basari: 'Ses rüzgâr değil; aşağı mahzende bir şey taşlara ritmik olarak vuruyor, yukarı odada ise cızırtılı bir telsiz açık kalmış.', basarisiz: 'Tüylerin ürperiyor (-1 Akıl Sağlığı) ama sesin iki farklı kattan geldiğini kestiriyorsun.', hasarBasarisiz: 1, gmDers: 'Kozmik korkuda Akıl Sağlığı (Sanity) kaybı hikâyeye gerilim katar.', sonraki: 'oda' },
          { id: 'cc-seslen', etiket: 'Fener bekçisine adıyla seslenip merdivenden yavaşça çık (Karizma · d100)', yetenek: 'kar', zd: 60, basari: 'Sesin yankılanıyor; cevap yok ama bekçi odasının kapısı rüzgârla aralanıp masadaki seyir defterini gösteriyor.', basarisiz: 'Aşağıdan gelen derin bir uğultu sesini yutuyor (-1 Akıl Sağlığı); hızla bekçi odasına giriyorsun.', hasarBasarisiz: 1, gmDers: 'Sessizliği bozmak korku oyunlarında her zaman atmosferi gerer.', sonraki: 'oda' },
        ],
      },
      oda: {
        id: 'oda', adimNo: 2, atmosfer: 'mesale',
        gorsel: '../../img/sanat/yusufacar-anomaly-house.jpg', gorselAlt: 'Fener bekçisinin çalışma masası ve seyir defteri',
        baslik: '2. Sahne — Bekçinin Günlüğü ve Cızırtılı Telsiz',
        metin: 'Küçük taş odada çay bardağı hâlâ yarı dolu; rüzgâr pencere pervazında ıslık çalıyor. Masada mürekkebi dağılmış bir seyir defteri, kırık bir telsiz ve duvara tebeşirle çizilmiş sekiz köşeli bir mühür var. Aşağıdaki mahzenden su şıpırtısı yükseliyor.',
        gmGiris: 'Kozmik korkuda asıl heyecan, mahzene inmeden önce bekçinin başına ne geldiğini parça parça çözmektir.',
        secenekler: [
          { id: 'cc-defter', etiket: 'Seyir defterinin son sayfalarını dikkatle oku (Zekâ · d100)', yetenek: 'zek', zd: 60, basari: 'Son satırda titrek bir yazıyla şu not var: "Suyun altındaki çan gece yarısı çaldığında ışığı söndür, yoksa mahzendeki taş kapağı içeriden açarlar!"', basarisiz: 'Mürekkep dağılmış ama mahzendeki kapağı kilitleyen sembolün çizimini koparıp cebine alıyorsun.', gmDers: 'Bulunan yazılı ipuçları, bir sonraki sahnede ölümcül tuzağı çözmeni sağlar.', sonraki: 'mahzen' },
          { id: 'cc-telsiz', etiket: 'Cızırtılı telsizi ayarlayıp kıyı istasyonundan yardım iste (Bilgelik · d100)', yetenek: 'bil', zd: 60, basari: 'Kıyı istasyonu cevap veriyor: "Yolcu vapuru 15 dakikaya kayalıklara girer, feneri ne pahasına olursa olsun yak!" Artık süreni net biliyorsun.', basarisiz: 'Telsizden insan sesine benzemeyen derin bir uğultu geliyor (-1 Akıl Sağlığı); fişini çekip mahzene yöneliyorsun.', hasarBasarisiz: 1, gmDers: 'Zaman sınırı ve gizemli sesler d100 korkusunun temel gerilim araçlarıdır.', sonraki: 'mahzen' },
        ],
      },
      mahzen: {
        id: 'mahzen', adimNo: 3, atmosfer: 'mesale',
        gorsel: '../../img/foto/sahne-kiler.jpg', gorselAlt: 'Karanlık taş harabeler',
        baslik: '3. Sahne — Sular Altındaki Mahzen',
        metin: 'Taş basamakların dibinde buz gibi deniz suyu diz boyu yükselmiş. Duvarda insan eliyle yapılmamış, geometrisi göz yoran kabartmalar soluk yeşil bir ışıkla parlıyor ve ortadaki ağır taş kapak sarsılıyor!',
        gmGiris: 'Gördüğün her şeyi anlamaya çalışmak Akıl Sağlığına mal olabilir — dikkatli seç.',
        secenekler: [
          { id: 'cc-muhur', etiket: 'Bekçinin notundaki sembolle taş kapağı kapat (Zekâ · d100)', yetenek: 'zek', zd: 60, basari: 'Kapak mühürleniyor, derinlerden gelen uğultu bir anda kesiliyor!', basarisiz: 'Taş soğuğu elini yakıyor (-2 Akıl Sağlığı) ama kapağı sürgülemeyi başarıyorsun.', hasarBasarisiz: 2, gmDers: 'Araştırma oyunlarında bilgi güçtür; önceki sahnedeki ipucu burada hayat kurtarır.', sonraki: 'fener' },
          { id: 'cc-kac', etiket: 'Kabartmaya bakmadan fenerin tepesine koş (Çeviklik · d100)', yetenek: 'cev', zd: 60, basari: 'Gözlerini kaçırarak zihnini korudun ve fener odasına ulaştın!', basarisiz: 'Sudan yükselen gölgeyi göz ucuyla görüyorsun (-2 Akıl Sağlığı) ama yukarı çıkıyorsun.', hasarBasarisiz: 2, gmDers: 'Kozmik korkuda bazen kaçmak en akıllıca hamledir!', sonraki: 'fener' },
        ],
      },
      fener: {
        id: 'fener', adimNo: 4, atmosfer: 'sis',
        gorsel: '../../img/foto/kizkalesi-k.jpg', gorselAlt: 'Sisli deniz ve kule',
        baslik: '4. Sahne — Feneri Yeniden Yak',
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
        gorsel: '../../img/sanat/yusufacar-vampir-kalesi.jpg', gorselAlt: 'Yağmurlu ay ışığında gece sokağı',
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
        baslik: '4. Sahne — Şafaktan Önce Sığınağa Dön',
        metin: 'Hafıza kartı cebinde, yağmur dinerken doğu ufkunda soluk bir mavilik beliriyor. Tam İstiklal\'e çıkan taş kemerin altında rakip klandan bir elçi, siyah şemsiyesinin altından gülümseyerek yolunu kesiyor: "Güzel geceydi. Kartı bana ver, Prens\'e ben sunayım — senin adın hiç geçmesin." Şafak sökmeden son hamleni yap!',
        gmGiris: 'Gece siyasetinde kime güveneceğin ve kime borçlanacağın her şeyi değiştirir.',
        secenekler: [
          { id: 'vt-blof', etiket: 'Prens\'in zaten haberinin olduğunu söyleyip soğukkanlı blöf yap (Karizma · 2 Başarı)', yetenek: 'kar', zd: 2, basari: 'Rakibin bir saniye gözlerine bakıp şemsiyesini indiriyor ve geri çekiliyor — bu gecenin kazananı sensin!', basarisiz: 'Rakibin gülmeye başlıyor (-1 CP) ama ara sokaktan izini kaybettiriyorsun.', hasarBasarisiz: 1, gmDers: 'Vampire masalarında bir gecelik siyasi zafer, koca bir kroniğin dengesini değiştirir.', sonraki: 'son' },
          { id: 'vt-kacis', etiket: 'Çatılardan süzülüp şafak sökmeden sığınağına ulaş (Çeviklik · 2 Başarı)', yetenek: 'cev', zd: 2, basari: 'Rüzgâr gibi çatılardan geçip ilk güneş ışığından önce sığınağa kapanıyorsun!', basarisiz: 'Kısa bir kovalamaca (-1 CP) ama kart hâlâ güvende.', hasarBasarisiz: 1, gmDers: 'Güneş ışığı her vampirin en kesin sınırıdır.', sonraki: 'son' },
          { id: 'vt-sahte-kart', etiket: 'Cebindeki boş hafıza kartını uzatıp gerçeği sakla (Zekâ · 2 Başarı)', yetenek: 'zek', zd: 2, basari: 'Rakibin memnuniyetle kartı alıp karanlığa karışıyor; Prens\'in huzurunda elinde boş kartla kalacak!', basarisiz: 'Hileyi fark edip öfkeyle hamle yapıyor (-1 CP) ama dumanın içinde kayboluyorsun.', hasarBasarisiz: 1, gmDers: 'Zekice bir kurnazlık, rakibini tek damla kan dökmeden alt eder.', sonraki: 'son' },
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
