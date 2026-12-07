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

// ---- 4 Sisteme Özel Dallanan Senaryolar (Pathfinder 2e, Fate, Kozmik Korku d100, Vampire d10)
export const EK_SENARYOLAR = {
  'pf2e-kopru': {
    id: 'pf2e-kopru',
    sistem: 'pf2e',
    ad: 'Demir Köprü Pususu (Pathfinder 2e)',
    adimlar: ['0. Rol', '1. Geçit', '2. Kanat/Kemer', '3. Çatışma', '4. Kule', 'Son'],
    baslangicItibar: { kervan: 0, taktik: 0 },
    yenilgiSahnesi: 'son_yenilgi',
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sahne/pf2e-kopru.jpg', gorselAlt: 'Sisli kanyonda demir köprü geçidi',
        baslik: '1. Sahne — Demir Köprü\'de Pusu (PF2e)',
        metin: 'Kanyonun üstündeki demir köprü sisle örtülü; askı halatları rüzgârda inliyor. Köprünün ortasında üç zırhlı gözcü, devrilmiş bir odun arabasının arkasına siper alıp kervanın yolunu kesmiş. PF2e\'de her tur 3 eylemin var; ZD\'yi 10+ aşmak Kritik Başarı, 10+ altında kalmak Kritik Başarısızlık getirir.',
        gmGiris: 'İlk turda hangi kanattan yaklaşacağın bir sonraki sahneyi ve taktik avantajını değiştirir.',
        secenekler: [
          {
            id: 'pf-gozlem', etiket: '[1 Eylem] Gözcülerin düzenini ve köprü zincirlerini incele (Bilgelik · ZD 12)',
            yetenek: 'bil', zd: 12,
            bayrakBasari: 'zincirZayif',
            esyaEkleBasari: { id: 'kopru-krokisi', ad: 'Köprü Zayıf Nokta Notu', tip: 'anahtar', aciklama: 'Zincir/pim hamlesinde +2 avantaj verir.' },
            itibarBasari: { taktik: 1 },
            basari: 'Sağdaki okçunun yayı çatlak; liderin durduğu kalasın altındaki demir pim paslanmış. Siper hattına inmek için net bir planın var.',
            basarisiz: 'Sis görüşünü daraltıyor; yalnız üç kişinin yerini kestirip siper hattına ilerliyorsun.',
            gmDers: 'Bilgi Toplama (Recall Knowledge / Seek) 1 eylemle savaşın kilidini açar.',
            sonraki: 'siper',
          },
          {
            id: 'pf-gizlen', etiket: '[2 Eylem] Köprü altındaki taş kemerden düşmanın arkasına süzül (Çeviklik · ZD 12)',
            yetenek: 'cev', zd: 12,
            bayrakBasari: 'arkaKanat',
            itibarBasari: { taktik: 2 },
            hasarBasarisiz: 1,
            basari: 'Taş kemerden ses çıkarmadan geçip gözcülerin sırtına çıkıyorsun — düşman gafil (Off-Guard) yakalanacak.',
            basarisiz: 'Paslı halka şıngırdıyor, bir ok taş kenarından sekip kolunu çiziyor (-1 CP) ama kemer altına tutunuyorsun.',
            gmDers: 'Kanat sızması (Flanking) farklı bir konum sahnesi açar.',
            sonraki: 'kemer_alti',
          },
        ],
      },
      siper: {
        id: 'siper', adimNo: 2, atmosfer: 'sis',
        gorsel: '../../img/sahne/pf2e-kopru.jpg', gorselAlt: 'Köprü üstünde odun arabası siperi',
        baslik: '2. Sahne — Köprü Üstü Taktik Kurulum',
        metin: 'Pusu lideri ağır kalkanını kalasa vuruyor: "Geçiş vergisi kervanın yarısı!" Okçular kiriş gererken çatışma öncesi tek bir hazırlık hamlen var.',
        gmGiris: 'Siper bozmak mı, yoksa yaralı kervan öncüsünü ayağa kaldırıp takım desteği mi almak?',
        secenekler: [
          {
            id: 'pf-okcu-boz', etiket: '[2 Eylem] Okçunun siper aldığı odun arabasını devir (Güç · ZD 12)',
            yetenek: 'guc', zd: 12,
            bayrakBasari: 'okcuBozuldu',
            hasarBasarisiz: 2,
            basari: 'Odunlar gürültüyle dağılıyor; okçu siperini kaybedip geri çekiliyor.',
            basarisiz: 'Araba ağır; bir ok omzunu sıyırıyor (-2 CP) ama nişan açısını bozuyorsun.',
            gmDers: 'Çevreyi bozmak düşmanın eylemlerini hareket etmeye harcatır.',
            sonraki: 'catisma',
          },
          {
            id: 'pf-destek', etiket: '[2 Eylem] Yaralı kervan öncüsüne sargı yap ve arbalet desteği kur (Bilgelik · ZD 11)',
            yetenek: 'bil', zd: 11,
            bayrakBasari: 'oncuDestek',
            itibarBasari: { kervan: 2 },
            basari: 'Öncü toparlanıp arbaletini kuruyor; liderle çarpışırken arkandan nişan desteği verecek.',
            basarisiz: 'Sargı aceleye geliyor ama öncü en azından güvenli taş oyuğuna çekiliyor.',
            gmDers: 'PF2e takım oyunudur; müttefik desteği (Aid) kritik şansını katlar.',
            sonraki: 'catisma',
          },
        ],
      },
      kemer_alti: {
        id: 'kemer_alti', adimNo: 2, atmosfer: 'sis',
        gorsel: '../../img/sahne/pf2e-kopru.jpg', gorselAlt: 'Köprü altındaki taş kemer ve makara',
        baslik: '2. Sahne — Köprü Altı Kemeri ve Askı Zinciri',
        metin: 'Tam başının üstünde pusu liderinin bot sesleri yankılanıyor. Kemer ayağında kervan vincine bağlı paslı bir zincir ve gevşemiş bir kilit pimi var.',
        gmGiris: 'Pimi söküp lideri yere mi düşüreceksin, yoksa gözcüleri arkadan mı şaşırtacaksın?',
        secenekler: [
          {
            id: 'pf-pim-sok', etiket: '[2 Eylem] Kalasın altındaki paslı bağlantı pimini sök (Zekâ · ZD 11)',
            yetenek: 'zek', zd: 11,
            esyaEkleBasari: { id: 'demir-pim', ad: 'Paslı Köprü Pimi', tip: 'anahtar', aciklama: 'Kalas tuzağını tetiklemeye hazır (+2).' },
            bayrakBasari: 'kalasHazir',
            basari: 'Pimi sessizce çekiyorsun; üstteki kalas artık tek bir darbede çökmeye hazır.',
            basarisiz: 'Pim sıkışmış, elin sıyrılıyor (-1 CP) ama üstteki çatlağı belirliyorsun.',
            hasarBasarisiz: 1,
            gmDers: 'Tuzak hazırlığı bir sonraki turda temiz bir taktik zafer açar.',
            sonraki: 'catisma',
          },
          {
            id: 'pf-gozdagi', etiket: '[1 Eylem] Arkadan çıkıp gözcülere sert gözdağı ver (Karizma · ZD 12)',
            yetenek: 'kar', zd: 12,
            bayrakBasari: 'gozcuKorktu',
            itibarBasari: { taktik: 1 },
            basari: 'Beklenmedik sesin kanyonda yankılanıyor; iki gözcü korkuyla (-1 Frightened) kalkanını indiriyor.',
            basarisiz: 'Gözcüler hızla dönüp mızraklarını doğrultuyor.',
            gmDers: 'Demoralize 1 eylemle düşmanın savunmasını düşürür.',
            sonraki: 'catisma',
          },
        ],
      },
      catisma: {
        id: 'catisma', adimNo: 3, atmosfer: 'mesale',
        gorsel: '../../img/foto/tema-fantezi-k.jpg', gorselAlt: 'Dağ geçidinde köprü çatışması',
        baslik: '3. Sahne — 3 Eylemle Taktik Karşılaşma',
        metin: 'Pusu lideri ağır kalkanıyla üzerine yürüyor. Üç eylemini akıllıca birleştir: aynı turda üst üste saldırmak ağır ceza (-5 / -10) getirir.',
        gmGiris: 'Önceki hazırlıkların (öncü desteği, paslı pim, gözdağı) burada doğrudan +2 avantaj sağlar.',
        secenekler: [
          {
            id: 'pf-komb', etiket: '[3 Eylem] Gözdağı Ver + Saldır + Kalkan Kaldır (Güç · ZD 13)',
            yetenek: 'guc', zd: 13,
            avantajBayrak: 'oncuDestek',
            bayrakBasari: 'liderTeslim',
            hasarBasarisiz: 3,
            basari: 'Lider sarsılıyor, darben savunmasını yarıyor ve kalkanın karşı hamleyi boşa çıkarıyor. Lider silahını indiriyor.',
            basarisiz: 'Kalkan çarpışmasında sert darbe alıyorsun (-3 CP) ama lideri kule kapısına doğru geri itiyorsun.',
            gmDers: 'Üçüncü eylemde Kalkan Kaldırmak PF2e\'nin en güvenli savunma düzenidir.',
            sonraki: 'kule',
          },
          {
            id: 'pf-zincir', etiket: '[2 Eylem] Paslı köprü zincirini kırıp lideri dengeden düşür (Zekâ · ZD 12)',
            yetenek: 'zek', zd: 12,
            avantajEsya: 'kopru-krokisi',
            avantajBayrak: 'kalasHazir',
            bayrakBasari: 'liderTeslim',
            hasarBasarisiz: 2,
            basari: 'Zincir kopunca kalas çöküyor; ağır zırhlı lider diz üstü düşüp teslim oluyor.',
            basarisiz: 'Zincir yarıda kalıyor, bir ok omzunu sıyırıyor (-2 CP) ama pusu dağılıyor.',
            gmDers: '±10 kritik sistemi çevre hamlelerini olağanüstü ödüllendirir.',
            sonraki: 'kule',
          },
        ],
      },
      kule: {
        id: 'kule', adimNo: 4, atmosfer: 'safak',
        gorsel: '../../img/foto/sumela-k.jpg', gorselAlt: 'Sarp kayalık geçit ve kule kapısı',
        baslik: '4. Sahne — Kule Kapısı ve Pusu Liderinin Kaderi',
        metin: 'Kervan geçide yaklaşıyor ama kule kapısının demir kolu sıkışmış. Teslim olan gözcülerden biri kapının gizli mandalını biliyor.',
        gmGiris: 'Kuvvetle mi açacaksın, yoksa teslim olan liderle pazarlık edip kanyon yolunu kalıcı mı açacaksın?',
        secenekler: [
          {
            id: 'pf-kaldir', etiket: 'Demir kolu zorla çevirip kapıyı aç (Güç · ZD 12)',
            yetenek: 'guc', zd: 12,
            hasarBasarisiz: 2,
            basari: 'Ağır kol gıcırdayarak dönüyor; kervan tek kayıp vermeden geçiyor.',
            basarisiz: 'Kol elini sıyırıyor (-2 CP); kapı yarı açık kalınca son araba kıl payı sığıyor.',
            gmDers: 'Doğrudan güç testi: temiz başarı veya dar kaçış.',
            sonrakiBasari: 'son',
            sonrakiBasarisiz: 'son_dar',
          },
          {
            id: 'pf-ikna', etiket: 'Teslim olan liderle kanyon güvenliği için anlaş ve gizli mandalı açtır (Karizma · ZD 11)',
            yetenek: 'kar', zd: 11,
            avantajBayrak: 'liderTeslim',
            itibarBasari: { kervan: 2, taktik: 2 },
            basari: 'Lider mandalı gösteriyor ve adamlarıyla birlikte dağ yolundan çekileceğine söz veriyor.',
            basarisiz: 'Lider oyalamaya çalışıyor ama mandalı kendin bulup kapıyı geç de olsa açıyorsun.',
            gmDers: 'Savaş sonrası diplomasi bölgeyi kalıcı olarak değiştirir.',
            sonrakiBasari: 'son_baris',
            sonrakiBasarisiz: 'son_dar',
          },
        ],
      },
      son: {
        id: 'son', adimNo: 5, bitis: true,
        sonTip: 'Altın Son · Geçit Açıldı', sonUnvan: 'Köprü Taktisyeni',
        atmosfer: 'safak', gorsel: '../../img/foto/tema-fantezi-k.jpg', gorselAlt: 'Şafak vakti açık geçit',
        baslik: 'Demir Köprü Açıldı',
        metin: 'Kervan alkışlarla kanyonu aşıyor. Üç eylem ekonomisi ve konum üstünlüğüyle pusuyu en az kayıpla kırdın.',
        gmGiris: 'PF2e\'de taktik kurulum ve takım yardımı her zaman kaba güçten öndedir.',
        secenekler: [],
      },
      son_baris: {
        id: 'son_baris', adimNo: 5, bitis: true,
        sonTip: 'Üstün Son · Kanyon Barışı', sonUnvan: 'Geçit Komutanı',
        atmosfer: 'safak', gorsel: '../../img/foto/sumela-k.jpg', gorselAlt: 'Sakinleşen dağ geçidi',
        baslik: 'Pusu Dağıldı — Yol Artık Güvenli',
        metin: 'Teslim olan gözcüler silahlarını bırakıp kanyondan çekildi. Kervan loncası köprü geçişini artık senin adınla anıyor.',
        gmGiris: 'Taktik üstünlüğü diplomasiyle birleştiren en yüksek son.',
        secenekler: [],
      },
      son_dar: {
        id: 'son_dar', adimNo: 5, bitis: true,
        sonTip: 'Bedelli Son · Dar Kaçış', sonUnvan: 'Yaralı Öncü',
        atmosfer: 'sis', gorsel: '../../img/sahne/pf2e-kopru.jpg', gorselAlt: 'Sisli demir köprü',
        baslik: 'Kervan Geçti — Ama Kanyon Hâlâ Tehlikeli',
        metin: 'Son araba kapıdan kıl payı geçti ama dağılan gözcüler yüksek kayalıklara çekildi. Bir sonraki kervan için yeni bir muhafız gerekecek.',
        gmGiris: 'Geri Al ile kemer altı rotasını deneyebilirsin.',
        secenekler: [],
      },
      son_yenilgi: {
        id: 'son_yenilgi', adimNo: 5, bitis: true,
        sonTip: 'Yenilgi · Kırılan Kalkan', sonUnvan: 'Köprüde Kalan',
        atmosfer: 'sis', gorsel: '../../img/sahne/pf2e-kopru.jpg', gorselAlt: 'Sisli kanyon',
        baslik: 'Düştün — Pusu Geçidi Tuttu',
        metin: 'Yaraların ağırlaştı; kervancılar seni geri çekip kanyon girişine sığındı. Köprü bu gece haydutların elinde kaldı.',
        gmGiris: 'Geri Al ile dönüp şifa eşyanı veya farklı bir taktiği deneyebilirsin.',
        secenekler: [],
      },
    },
  },
  'fate-galata': {
    id: 'fate-galata',
    sistem: 'fate',
    ad: 'Galata\'nın Kayıp Saati (Fate 4dF)',
    adimlar: ['0. Rol', '1. Saatçi', '2. Pasaj/Tersane', '3. Çatı', '4. Balkon', 'Son'],
    baslangicItibar: { vicdan: 0, lonca: 0 },
    yenilgiSahnesi: 'son_yenilgi',
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sahne/fate-galata.jpg', gorselAlt: 'Sisli Galata sokakları ve saat kulesi',
        baslik: '1. Sahne — Galata\'nın Kayıp Saati (Fate)',
        metin: 'Haliç\'ten yükselen sis Arnavut kaldırımlarını ıslatmış. Eski saatçi Usta Levon kırık vitrinin önünde duruyor: "Yüz yıllık astronomik cep saati gitti. Ama alan sıradan hırsız değil; tezgâhta tek bir gümüş düğme bırakmış." Sahne Yönü: [Sisli Arnavut Kaldırımı].',
        gmGiris: 'İzi sürüp pasaja mı dalacaksın, yoksa gümüş düğmenin sırrını çözüp tersane arşivine mi uğrayacaksın?',
        secenekler: [
          {
            id: 'ft-avantaj', etiket: '[Avantaj Yarat] Islak kaldırımdaki saat yağı izini Kemankeş Pasajı\'na sür (Bilgelik · Hedef 2)',
            yetenek: 'bil', zd: 2,
            bayrakBasari: 'yagIzi',
            basari: 'Yeni Yön: [Taze Saat Yağı İzi]. İz doğrudan Kemankeş Pasajı\'nın arka kapısına giriyor.',
            basarisiz: 'İz siste dağılıyor ama pasaj kapısındaki pirinç çan hafifçe tıngırdıyor.',
            gmDers: 'Avantaj Yaratmak sonraki sahnede ücretsiz +2 sağlar.',
            sonraki: 'pasaj',
          },
          {
            id: 'ft-dugme', etiket: '[Avantaj Yarat] Gümüş düğmedeki eski tersane armasını çöz (Zekâ · Hedef 2)',
            yetenek: 'zek', zd: 2,
            esyaEkleBasari: { id: 'tersane-senet', ad: 'Eski Tersane Senedi', tip: 'anahtar', aciklama: 'Saatin gerçek sahibini kanıtlar; özel final açar.' },
            bayrakBasari: 'gercekSahip',
            itibarBasari: { vicdan: 1 },
            basari: 'Arma eski Kasımpaşa tersane ustalarına ait! Yan sokaktaki eski defterhaneden saatin 30 yıl önce rehin bırakıldığını doğrulayan senedi buluyorsun.',
            basarisiz: 'Armayı tam çözemiyorsun ama hırsızın bunu para için değil, bir aile meselesi için aldığını seziyorsun.',
            gmDers: 'Soruşturma yönü hikâyenin ahlaki eksenini tamamen değiştirir.',
            sonraki: 'tersane_gecit',
          },
        ],
      },
      pasaj: {
        id: 'pasaj', adimNo: 2, atmosfer: 'sehir',
        gorsel: '../../img/sahne/fate-galata.jpg', gorselAlt: 'Loş Galata pasajı ve gaz lambaları',
        baslik: '2. Sahne — Gaz Lambalı Kemankeş Pasajı',
        metin: 'Taş kemerler altında tek bir gaz lambası titriyor. Dar merdivenin başında siyah pelerinli figür durup sana dönüyor: "Peşimden gelme! Bu saat Levon\'un değil, dedemin elinden borç diye alınmış!" Sahne Yönü: [Titreyen Gaz Lambası].',
        gmGiris: 'Dinleyip güven mi kuracaksın, yoksa lambayı kullanıp kaçışını mı keseceksin?',
        secenekler: [
          {
            id: 'ft-dinle', etiket: '[Üstesinden Gel] Elini indirip hikâyesini dinlemek istediğini söyle (Karizma · Hedef 2)',
            yetenek: 'kar', zd: 2,
            bayrakBasari: 'kirilganGuven',
            itibarBasari: { vicdan: 2 },
            hasarBasarisiz: 1,
            basari: 'Gözlerindeki öfke yumuşuyor; çatıya çıksa da seninle konuşmaya açık.',
            basarisiz: 'Sana güvenmiyor, gaz lambasını devirip (-1 Stres) çatı merdivenine fırlıyor.',
            gmDers: 'Empati yeni bir sahne yönü ([Kırılgan Güven]) açar.',
            sonraki: 'cati',
          },
          {
            id: 'ft-kos', etiket: '[Üstesinden Gel] Sandıkları atlayıp çatı merdiveninde önünü kes (Çeviklik · Hedef 2)',
            yetenek: 'cev', zd: 2,
            avantajBayrak: 'yagIzi',
            hasarBasarisiz: 2,
            basari: 'Hızlı sıçrayışla çatı kapağına hemen arkasından çıkıyorsun.',
            basarisiz: 'Kırık sandığa takılıyorsun (-2 Stres) ama izini kaybetmiyorsun.',
            gmDers: 'Fiziksel takip gerilimi tırmandırır.',
            sonraki: 'cati',
          },
        ],
      },
      tersane_gecit: {
        id: 'tersane_gecit', adimNo: 2, atmosfer: 'sehir',
        gorsel: '../../img/foto/galata-cati.jpg', gorselAlt: 'Galata ara geçidi ve kule merdiveni',
        baslik: '2. Sahne — Eski Defterhane Geçidi',
        metin: 'Defterhaneden çıkarken çatı hizasında siyah pelerinli bir gölgenin Galata Kulesi yönüne koştuğunu görüyorsun. Elindeki bilgi her şeyi değiştirebilir.',
        gmGiris: 'Kestirme çatı merdiveninden mi çıkacaksın, yoksa kule kapısında mı bekleyeceksin?',
        secenekler: [
          {
            id: 'ft-kestirme', etiket: 'Eski çatı merdiveninden hızla kiremitlere çık (Çeviklik · Hedef 2)',
            yetenek: 'cev', zd: 2,
            bayrakBasari: 'yuksekKonum',
            hasarBasarisiz: 1,
            basari: 'Hırsızın bir çatı önünde, tam kule balkonuna inen noktada konum alıyorsun.',
            basarisiz: 'Islak basamakta kayıyorsun (-1 Stres) ama çatıya yetişiyorsun.',
            gmDers: 'Kestirme yol seni doğrudan çatı takibine sokar.',
            sonraki: 'cati',
          },
          {
            id: 'ft-kule-bekle', etiket: 'Kule balkonunun alt kapısında soğukkanlılıkla bekle (Zekâ · Hedef 1)',
            yetenek: 'zek', zd: 1,
            bayrakBasari: 'yuksekKonum',
            basari: 'Tam tahmin ettiğin gibi balkona iniyor ve seni karşısında görünce şaşırıyor.',
            basarisiz: 'Bir dakika geç kalıyorsun ama balkonda yetişiyorsun.',
            gmDers: 'Zekice öngörü çatı kovalamacasını atlayıp doğrudan yüzleşmeye çıkarır.',
            sonraki: 'yuzlesme',
          },
        ],
      },
      cati: {
        id: 'cati', adimNo: 3, atmosfer: 'sehir',
        gorsel: '../../img/foto/galata-cati.jpg', gorselAlt: 'Ay ışığında Haliç ve kiremit çatılar',
        baslik: '3. Sahne — Kiremit Çatılarda Takip',
        metin: 'Ay ışığında Haliç parlıyor; pelerinli figür elinde pirinç saatle kaygan kiremitler üstünde koşuyor. Sahne Yönü: [Kaygan Kiremitler].',
        gmGiris: 'Sinematik aksiyon mu, yoksa kaçış açısını okuyup yolu kesmek mi?',
        secenekler: [
          {
            id: 'ft-atla', etiket: 'Çamaşır ipine tutunup karşı çatıya sıçra (Çeviklik · Hedef 2)',
            yetenek: 'cev', zd: 2,
            avantajBayrak: 'yuksekKonum',
            hasarBasarisiz: 2,
            basari: 'Temiz bir sıçrayışla tam kule balkonunun önünde yolunu kesiyorsun.',
            basarisiz: 'Kiremit kayıyor (-2 Stres) ama balkona tutunup onu durduruyorsun.',
            gmDers: 'Fate sinematik hamleleri ödüllendirir.',
            sonraki: 'yuzlesme',
          },
          {
            id: 'ft-tuzak', etiket: 'Kule balkonuna giden dar köprüde önünü kapat (Zekâ · Hedef 2)',
            yetenek: 'zek', zd: 2,
            hasarBasarisiz: 1,
            basari: 'Kaçacak yeri kalmıyor; kule balkonunda yüz yüze geliyorsunuz.',
            basarisiz: 'Bir an geç kalıyorsun (-1 Stres) ama merdiven ağzında yetişiyorsun.',
            gmDers: 'Her karakter kendi güçlü yeteneğiyle aynı sahneyi çevirebilir.',
            sonraki: 'yuzlesme',
          },
        ],
      },
      yuzlesme: {
        id: 'yuzlesme', adimNo: 4, atmosfer: 'safak',
        gorsel: '../../img/foto/il-34-k.jpg', gorselAlt: 'Galata Kulesi balkonunda şafak',
        baslik: '4. Sahne — Kule Balkonunda Son Karar',
        metin: 'Rüzgâr pelerinini savuruyor. Genç adam cep saatini göğsüne bastırmış: "Bu saat dedemin emeğiydi, borcu yıllar önce ödendi ama Levon geri vermedi!" Son kararın iki kişinin de hayatını değiştirecek.',
        gmGiris: 'Fate\'te karakterin değerleri finali belirler: adalet mi, görev mi, yoksa uzlaşma mı?',
        secenekler: [
          {
            id: 'ft-senet-goster', etiket: 'Eski Tersane Senedini çıkarıp iki tarafı şafakta adil uzlaşmaya çağır (Zarsız · Belge)',
            zarYok: true,
            gerekliEsya: 'tersane-senet',
            gerekliEsyaAd: 'Eski Tersane Senedi',
            sonuc: 'Genç adam senedi görünce gözleri doluyor. Sabah Levon\'un dükkânında gerçek ortaya çıkıyor; saat hak sahibine dönüyor, Levon da itibarını kaybetmeden borcu kapatıyor.',
            gmDers: 'Araştırma eşyası en adil ve kalıcı sonu açtı.',
            sonraki: 'son_adalet',
          },
          {
            id: 'ft-ikna', etiket: 'Levon\'la yüzleşmesi için yanında duracağına söz verip saati emanet al (Karizma · Hedef 2)',
            yetenek: 'kar', zd: 2,
            avantajBayrak: 'kirilganGuven',
            basari: 'Sözüne güvenip saati avucuna bırakıyor; şafakta birlikte saatçiye yürüyorsunuz.',
            basarisiz: 'İkna olmuyor ama seni incitmeden saati korkuluğa bırakıp siste kayboluyor.',
            gmDers: 'Sosyal hamleler Fate\'te her zaman dramatik bir kapanış sunar.',
            sonrakiBasari: 'son_adalet',
            sonrakiBasarisiz: 'son',
          },
          {
            id: 'ft-kap', etiket: 'Sözleşmeye sadık kal: tek çevik hamleyle saati alıp Levon\'a götür (Çeviklik · Hedef 2)',
            yetenek: 'cev', zd: 2,
            hasarBasarisiz: 2,
            basari: 'Saat havada dönüp avucuna düşüyor. Görevini tamamladın; ama genç adamın bakışı aklında kalıyor.',
            basarisiz: 'Boğuşmada omzun çarpıyor (-2 Stres), saat yere düşüp camı çatlıyor; yine de Levon\'a teslim ediyorsun.',
            gmDers: 'Görev odaklı seçim farklı bir ahlaki son doğurur.',
            sonrakiBasari: 'son',
            sonrakiBasarisiz: 'son_catlak',
          },
        ],
      },
      son: {
        id: 'son', adimNo: 5, bitis: true,
        sonTip: 'Görev Sonu · Saat İade Edildi', sonUnvan: 'Galata Takipçisi',
        atmosfer: 'safak', gorsel: '../../img/foto/galata-cati.jpg', gorselAlt: 'Şafakta Haliç manzarası',
        baslik: 'Saat Vitrine Döndü',
        metin: 'Usta Levon keseyi uzatıp kapıyı kapatıyor. İşini bitirdin ama tersane ailesinin hikâyesi Haliç sisinin içinde yarım kaldı.',
        gmGiris: 'Gümüş düğmeyi inceleyerek Adalet Sonunu da açabilirsin.',
        secenekler: [],
      },
      son_adalet: {
        id: 'son_adalet', adimNo: 5, bitis: true,
        sonTip: 'Altın Son · Haliç\'te Adalet', sonUnvan: 'Şafak Arabulucusu',
        atmosfer: 'safak', gorsel: '../../img/foto/il-34-k.jpg', gorselAlt: 'İstanbul şafağı',
        baslik: 'Gerçek Ortaya Çıktı — İki Taraf da Kazandı',
        metin: 'Şafak sökerken eski hesap kapandı. Saat artık vitrinde kilitli değil, gerçek sahibinin cebinde yeniden işliyor; Galata\'da sözü geçen biri olarak anılıyorsun.',
        gmGiris: 'Fate\'te Yönler ve karakter değerleri birleştiğinde en güçlü hikâyeler çıkar.',
        secenekler: [],
      },
      son_catlak: {
        id: 'son_catlak', adimNo: 5, bitis: true,
        sonTip: 'Bedelli Son · Çatlak Kadran', sonUnvan: 'Sert El',
        atmosfer: 'sis', gorsel: '../../img/sahne/fate-galata.jpg', gorselAlt: 'Sisli Galata sokağı',
        baslik: 'Saat Kurtuldu — Ama Kadranı Çatladı',
        metin: 'Levon çatlak cama bakıp somurtuyor, yarım ücret ödüyor. Hırsız ise geceye karıştı; bu defter henüz kapanmadı.',
        gmGiris: 'Geri Al ile dönüp konuşmayı deneyebilirsin.',
        secenekler: [],
      },
      son_yenilgi: {
        id: 'son_yenilgi', adimNo: 5, bitis: true,
        sonTip: 'Yenilgi · Siste Kayıp', sonUnvan: 'Tükenen Takipçi',
        atmosfer: 'sis', gorsel: '../../img/sahne/fate-galata.jpg', gorselAlt: 'Karanlık Galata geçidi',
        baslik: 'Stresin Tükendi — İz Kayboldu',
        metin: 'Nefesin kesilip kiremitlerin üstünde kaldığında pelerinli gölge çoktan Haliç iskelesine inmişti.',
        gmGiris: 'Geri Al ile farklı bir rota seçebilirsin.',
        secenekler: [],
      },
    },
  },
  'cthulhu-fener': {
    id: 'cthulhu-fener',
    sistem: 'd100',
    ad: '1926: Sisli Fener (Kozmik Korku d100)',
    adimlar: ['0. Dedektif', '1. İskele', '2. Oda/Telsiz', '3. Mahzen', '4. Fener', 'Son'],
    baslangicItibar: { bilgi: 0, akil: 0 },
    yenilgiSahnesi: 'son_yenilgi',
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'sis',
        gorsel: '../../img/sanat/yusufacar-anomaly-house.jpg', gorselAlt: 'Fırtınalı Karadeniz kayalığında taş deniz feneri',
        baslik: '1. Sahne — 1926, Karadeniz\'de Sönen Fener (d100)',
        metin: '1926 sonbaharı, 23:15. Üç gündür ışık vermeyen taş deniz fenerine sandalla çıktın. Demir kapı rüzgârda ağır ağır çarpıyor; içeriden tuzlu yosun, pas ve ıslak kâğıt kokusu geliyor. d100\'de beceri değerinin ALTINDA atmalısın.',
        gmGiris: 'Önce bekçi odasına çıkıp ipucu mu toplayacaksın, yoksa aşağı mahzenden gelen ritmik vuruşa mı ineceksin?',
        secenekler: [
          {
            id: 'cc-incele', etiket: 'Eşikteki izleri incele ve üst kattaki bekçi odasına çık (Zekâ · d100)',
            yetenek: 'zek', zd: 60,
            esyaEkleBasari: { id: 'yesil-madalyon', ad: 'Sekiz Köşeli Madalyon', tip: 'anahtar', aciklama: 'Mahzen kapağındaki mühre tam oturur (+2).' },
            bayrakBasari: 'izlerTandi',
            basari: 'İzler insan çizmesine ait değil; uzun, çıplak parmaklar mahzene iniyor. Eşikte sekiz köşeli yeşil bir madalyon bulup bekçi odasına çıkıyorsun.',
            basarisiz: 'Deniz suyu izleri silmiş; merdivenden bekçi odasına yöneliyorsun.',
            gmDers: 'Kozmik korkuda önce yukarıyı araştırmak mahzende hayat kurtarır.',
            sonraki: 'oda',
          },
          {
            id: 'cc-mahzen-direkt', etiket: 'Vakit kaybetmeden taş merdivenden doğrudan su basmış mahzene in (Bilgelik · d100)',
            yetenek: 'bil', zd: 60,
            hasarBasarisiz: 2,
            basari: 'Soğukkanlılığını koruyup gaz lambasını kısarak mahzen basamaklarına iniyorsun.',
            basarisiz: 'Aşağıdan yükselen uğultu kulaklarında çınlıyor (-2 Akıl Sağlığı) ama inmeye devam ediyorsun.',
            gmDers: 'Hazırlıksız inmek daha tehlikelidir ama farklı bir akış açar.',
            sonraki: 'mahzen',
          },
        ],
      },
      oda: {
        id: 'oda', adimNo: 2, atmosfer: 'mesale',
        gorsel: '../../img/sanat/yusufacar-anomaly-house.jpg', gorselAlt: 'Fener bekçisinin masası ve seyir defteri',
        baslik: '2. Sahne — Bekçinin Seyir Defteri ve Telsiz',
        metin: 'Masada mürekkebi dağılmış bir seyir defteri, cızırtılı bir telsiz ve duvara tebeşirle çizilmiş sekiz köşeli bir mühür var. Aşağıdan su şıpırtısı yükseliyor.',
        gmGiris: 'Defteri okuyup mahzenin sırrını mı çözeceksin, yoksa telsizle kıyıdan süre mi öğreneceksin?',
        secenekler: [
          {
            id: 'cc-defter', etiket: 'Seyir defterinin son sayfalarını dikkatle oku (Zekâ · d100)',
            yetenek: 'zek', zd: 60,
            esyaEkleBasari: { id: 'muhur-cizimi', ad: 'Kilit Mühür Çizimi', tip: 'anahtar', aciklama: 'Mahzen kapağını mühürlemede +2 avantaj sağlar.' },
            bayrakBasari: 'defterOkundu',
            itibarBasari: { bilgi: 2 },
            basari: 'Son satırda titrek bir el yazısı: "Suyun altındaki çan gece yarısı çaldığında taş kapağı sekiz köşeli mühürle kilitle, yoksa içeriden açarlar!"',
            basarisiz: 'Mürekkep dağılmış ama mühür şemasını koparıp cebine atıyorsun.',
            gmDers: 'Yazılı ipuçları kozmik korkunun tek gerçek silahıdır.',
            sonraki: 'mahzen',
          },
          {
            id: 'cc-telsiz', etiket: 'Cızırtılı telsizi ayarlayıp kıyı istasyonuyla bağ kur (Bilgelik · d100)',
            yetenek: 'bil', zd: 60,
            bayrakBasari: 'vapurBilindi',
            hasarBasarisiz: 2,
            basari: 'Kıyı istasyonu kesik kesik bildiriyor: "Yolcu vapuru 15 dakikaya kayalıklarda, feneri yak!"',
            basarisiz: 'Telsizden insan gırtlağından çıkamayacak derin bir uğultu yayılıyor (-2 Akıl Sağlığı); fişi çekip aşağı iniyorsun.',
            gmDers: 'Bilinmeyenle temas Akıl Sağlığından yer.',
            sonraki: 'mahzen',
          },
        ],
      },
      mahzen: {
        id: 'mahzen', adimNo: 3, atmosfer: 'mesale',
        gorsel: '../../img/foto/sahne-kiler.jpg', gorselAlt: 'Sular altındaki taş mahzen',
        baslik: '3. Sahne — Sular Altındaki Mahzen',
        metin: 'Buz gibi deniz suyu diz boyu yükselmiş. Duvardaki insan eli değmemiş kabartmalar soluk yeşil parlıyor ve ortadaki ağır taş kapak içeriden vuruldukça sarsılıyor.',
        gmGiris: 'Kapağı mühürlemek mi, yoksa gözlerini kaçırıp fener odasına mı koşmak?',
        secenekler: [
          {
            id: 'cc-muhur', etiket: 'Mühür şeması ve madalyonla taş kapağı kilitle (Zekâ · d100)',
            yetenek: 'zek', zd: 60,
            avantajEsya: 'yesil-madalyon',
            avantajBayrak: 'defterOkundu',
            bayrakBasari: 'kapakMuhurlu',
            hasarBasarisiz: 3,
            basari: 'Taş kapak ağır bir tıkırtıyla kilitleniyor; derinlerden gelen çan sesi bir anda kesiliyor.',
            basarisiz: 'Taş soğuğu zihnini yakıyor (-3 Akıl Sağlığı) ama sürgüyü yarıda olsa kapatıp yukarı çıkıyorsun.',
            gmDers: 'Bilgi ve eşya birleştiğinde kozmik tehdit susturulur.',
            sonraki: 'fener',
          },
          {
            id: 'cc-kac', etiket: 'Kabartmalara bakmadan fenerin tepesine koş (Çeviklik · d100)',
            yetenek: 'cev', zd: 60,
            bayrakBasarisiz: 'golgeSerbest',
            hasarBasarisiz: 2,
            basari: 'Gözlerini kaçırıp zihnini koruyarak fener odasına ulaşıyorsun.',
            basarisiz: 'Sudan yükselen silueti göz ucuyla görüyorsun (-2 Akıl Sağlığı); kapak arkandan aralanıyor.',
            gmDers: 'Kozmik korkuda kaçmak bazen akıl sağlığını korur ama tehdidi açık bırakır.',
            sonraki: 'fener',
          },
        ],
      },
      fener: {
        id: 'fener', adimNo: 4, atmosfer: 'sis',
        gorsel: '../../img/foto/kizkalesi-k.jpg', gorselAlt: 'Fırtınada deniz feneri tepesi',
        baslik: '4. Sahne — Feneri Yeniden Yak',
        metin: 'Ufukta yolcu vapurunun silueti kayalıklara yaklaşıyor! Büyük aynayı döndürüp lambayı yakmak için son şansın.',
        gmGiris: 'Mahzeni mühürlediysen bu geceyi tamamen kapatabilirsin.',
        secenekler: [
          {
            id: 'cc-yak', etiket: 'Gaz mekanizmasını onarıp dev aynayı yak (Zekâ · d100)',
            yetenek: 'zek', zd: 60,
            avantajBayrak: 'kapakMuhurlu',
            hasarBasarisiz: 2,
            basari: 'Güçlü ışık huzmesi Karadeniz sisini yarıyor; vapur düdük çalıp rotasını çeviriyor.',
            basarisiz: 'Ellerin titriyor (-2 Akıl Sağlığı) ama son saniyede alev harlanıyor; vapur sıyırarak kurtuluyor.',
            gmDers: 'Soğukkanlı onarım vapuru ve feneri kurtarır.',
            sonrakiBasari: 'son',
            sonrakiBasarisiz: 'son_fisilti',
          },
          {
            id: 'cc-isaret', etiket: 'Çatı balkonundan el feneriyle mors işareti ver (Bilgelik · d100)',
            yetenek: 'bil', zd: 60,
            avantajBayrak: 'vapurBilindi',
            hasarBasarisiz: 2,
            basari: 'Kaptan sinyali okuyor; vapur kayalıklardan açığa dönüyor.',
            basarisiz: 'Fırtına feneri elinden savuruyor (-2 Akıl Sağlığı) ama kaptan ışığı son anda görüyor.',
            gmDers: 'Alternatif planlar kilitlenen sistemlerde hayat kurtarır.',
            sonrakiBasari: 'son_fisilti',
            sonrakiBasarisiz: 'son_fisilti',
          },
        ],
      },
      son: {
        id: 'son', adimNo: 5, bitis: true,
        sonTip: 'Altın Son · Sessiz Şafak', sonUnvan: 'Karanlık Araştırmacı',
        atmosfer: 'safak', gorsel: '../../img/foto/kizkalesi-fener.jpg', gorselAlt: 'Şafakta sakinleşen Karadeniz',
        baslik: 'Şafak Söktü — Mahzen Mühürlü',
        metin: 'Vapur kurtuldu, deniz yeniden duruldu. Defterdeki satırları çantana koyup sandala iniyorsun; bu gece aşağıda ne varsa en azından bir yüzyıl daha uyuyacak.',
        gmGiris: 'Kozmik korkuda hem hayatta kalmak hem zihnini korumak nadir bir zaferdir.',
        secenekler: [],
      },
      son_fisilti: {
        id: 'son_fisilti', adimNo: 5, bitis: true,
        sonTip: 'Kozmik Son · Açık Kapak', sonUnvan: 'Çanı Duyan',
        atmosfer: 'sis', gorsel: '../../img/sanat/yusufacar-anomaly-house.jpg', gorselAlt: 'Sisli deniz feneri',
        baslik: 'Vapur Kurtuldu — Ama Çan Hâlâ Çalıyor',
        metin: 'Yolcular sağ salim limana vardı. Fakat fenerden ayrılırken rüzgârın arasında hâlâ su altından gelen o ritmik vuruşu duyuyorsun — ve artık uyuyunca da duyacaksın.',
        gmGiris: 'Klasik Lovecraftvari açık son: kurtuldun ama bildiğini unutamıyorsun.',
        secenekler: [],
      },
      son_yenilgi: {
        id: 'son_yenilgi', adimNo: 5, bitis: true,
        sonTip: 'Yenilgi · Kırılan Zihin', sonUnvan: 'Fenerde Kalan',
        atmosfer: 'sis', gorsel: '../../img/foto/sahne-kiler.jpg', gorselAlt: 'Karanlık taş mahzen',
        baslik: 'Akıl Sağlığın Tükendi',
        metin: 'Sekiz köşeli geometriler gözlerinin önünde dönmeye başladı. Sabah gelen sahil teknesi seni fener basamaklarında tek bir cümleyi fısıldarken buldu.',
        gmGiris: 'Geri Al ile bekçi odasına dönüp defteri okumayı deneyebilirsin.',
        secenekler: [],
      },
    },
  },
  'vampire-beyoglu': {
    id: 'vampire-beyoglu',
    sistem: 'vampire',
    ad: 'Beyoğlu\'nun Sisi (Vampire d10)',
    adimlar: ['0. Klan', '1. Kulüp', '2. Gazeteci', '3. Taksim', '4. Şafak', 'Son'],
    baslangicItibar: { insanlik: 2, saray: 0 },
    yenilgiSahnesi: 'son_yenilgi',
    sahneler: {
      giris: {
        id: 'giris', adimNo: 1, atmosfer: 'yagmur',
        gorsel: '../../img/sanat/yusufacar-vampir-kalesi.jpg', gorselAlt: 'Yağmurlu gece Beyoğlu ara sokağı',
        baslik: '1. Sahne — Beyoğlu, 02:30 (Vampire d10)',
        metin: 'Yağmur asfaltı parlatıyor. Telefonun titreşiyor: bir ölümlü gazeteci eski bir Beyoğlu kulübünde Maskeli Balo\'yu (Masquerade) bozacak fotoğrafı çekmiş. d10 havuzunda 6+ başarıdır; kırmızı Açlık Zarları içindeki Canavarı dürter.',
        gmGiris: 'Kulübe nasıl girdiğin içerideki karşılaşmanın tonunu belirler.',
        secenekler: [
          {
            id: 'vt-iz', etiket: 'Arka servisten kameraların kör noktasından VIP kata süzül (Çeviklik · 2 Başarı)',
            yetenek: 'cev', zd: 2,
            bayrakBasari: 'gorunmezGiris',
            basari: 'Kimseye görünmeden VIP koridoruna çıkıp gazetecinin kapısını buluyorsun.',
            basarisiz: 'Güvenlik görevlisi seni fark ediyor; soğuk bakışınla onu ürkütüp geçsen de iz bıraktın.',
            gmDers: 'Sessiz giriş sonraki sahnede sürpriz avantajı verir.',
            sonraki: 'ikilem',
          },
          {
            id: 'vt-karizma', etiket: 'Kapıdaki korumayı nüfuzunla etkileyip ön kapıdan VIP salona gir (Karizma · 2 Başarı)',
            yetenek: 'kar', zd: 2,
            itibarBasari: { saray: 1 },
            bayrakBasari: 'vipGiris',
            basari: 'Koruma kadife halatı açıyor; VIP salonda rakip klanın bir muhbirini fark ediyorsun.',
            basarisiz: 'Koruma şüpheleniyor, eline yüklü bahşiş sıkıştırıp VIP salona geçiyorsun.',
            gmDers: 'Vampire\'da sosyal nüfuz seni doğrudan salon siyasetine sokar.',
            sonraki: 'vip_salon',
          },
        ],
      },
      vip_salon: {
        id: 'vip_salon', adimNo: 2, atmosfer: 'mesale',
        gorsel: '../../img/portre/vamp-toreador.jpg', gorselAlt: 'Loş ışıklı VIP salonu',
        baslik: '2. Sahne — VIP Salon ve Klan Fısıltısı',
        metin: 'Kırmızı kadife koltukların arkasında rakip klandan bir aracı kadehini kaldırıp sana bakıyor: "Fotoğrafçı arka odada, ama yedeği çoktan Taksim\'e yolladı." İki yolun var: doğrudan gazetecinin odasına mı gireceksin, yoksa aracıyı atlayıp doğruca Taksim\'deki karanlık odaya mı koşacaksın?',
        gmGiris: 'Salon bilgisi sana arka odayı atlayıp doğrudan yedeğin peşine düşme seçeneği açar.',
        secenekler: [
          {
            id: 'vt-vip-arka', etiket: 'Aracının sözüne kanma: gazetecinin arka odasına gir (Bilgelik · 2 Başarı)',
            yetenek: 'bil', zd: 2,
            esyaEkleBasari: { id: 'bos-kart', ad: 'Boş Hafıza Kartı', tip: 'anahtar', aciklama: 'Finalde rakip elçiyi kandırmak için kullanılır.' },
            basari: 'Aracının blöfünü okuyorsun; arka odada gazeteciyi yakalayıp boş kartı hazırlıyorsun.',
            basarisiz: 'Birkaç dakika kaybediyorsun ama arka odaya ulaşıyorsun.',
            gmDers: 'Saray siyasetinde her bilgiyi doğrulamak gerekir.',
            sonraki: 'ikilem',
          },
          {
            id: 'vt-vip-taksim', etiket: 'Aracıyı susturup doğrudan Taksim karanlık odasına in (Çeviklik · 2 Başarı)',
            yetenek: 'cev', zd: 2,
            bayrakBasari: 'erkenTaksim',
            itibarBasari: { saray: 1 },
            basari: 'Arka çıkıştan fırlayıp yağmurun altında herkesten önce Taksim\'e varıyorsun.',
            basarisiz: 'Sokak lambası altında takip edildiğini seziyorsun (-1 CP) ama karanlık odaya ulaşıyorsun.',
            hasarBasarisiz: 1,
            gmDers: 'Hızlı rota arka odayı atlar ama gazetecinin kartı hâlâ ortada kalır.',
            sonraki: 'sokak',
          },
        ],
      },
      ikilem: {
        id: 'ikilem', adimNo: 2, atmosfer: 'mesale',
        gorsel: '../../img/portre/npc-gazeteci.jpg', gorselAlt: 'Loş arka odada fotoğraf makinesiyle gazeteci',
        baslik: '2. Sahne — Açlık ve İnsanlık',
        metin: 'Gazeteci arka odada makinesini çantasına saklıyor. Nabzının sesi kulaklarında güm güm atıyor — Açlık Zarları kan istiyor.',
        gmGiris: 'İnsanlığını koruyup anlaşma mı yapacaksın, sessizce takas mı edeceksin, yoksa zor mu kullanacaksın?',
        secenekler: [
          {
            id: 'vt-pazarlik', etiket: 'Açlığını bastırıp gazeteciyle soğukkanlı bir anlaşma kur (Karizma · 2 Başarı)',
            yetenek: 'kar', zd: 2,
            bayrakBasari: 'insanlikKorundu',
            esyaEkleBasari: { id: 'bos-kart', ad: 'Boş Hafıza Kartı', tip: 'anahtar', aciklama: 'Finalde rakip elçiyi kandırmak için kullanılır.' },
            itibarBasari: { insanlik: 2 },
            hasarBasarisiz: 1,
            basari: 'Kimseye zarar vermeden hafıza kartını alıyor, gazeteciye başka bir haber verip onu uzaklaştırıyorsun.',
            basarisiz: 'Sesin korkutucu derecede soğuyor (-1 İnsanlık) ama gazeteci kartı bırakıp kaçıyor.',
            gmDers: 'İnsanlık, canavara dönüşmemenin tek sınırıdır.',
            sonraki: 'sokak',
          },
          {
            id: 'vt-cal', etiket: 'Dikkatini dağıtıp hafıza kartını boş kartla değiştir (Zekâ · 2 Başarı)',
            yetenek: 'zek', zd: 2,
            avantajBayrak: 'gorunmezGiris',
            bayrakBasari: 'sessizCaldi',
            esyaEkleBasari: { id: 'bos-kart', ad: 'Boş Hafıza Kartı', tip: 'anahtar', aciklama: 'Finalde rakip elçiyi kandırmak için kullanılır.' },
            itibarBasari: { saray: 1 },
            hasarBasarisiz: 1,
            basari: 'Gazeteci fark etmeden kartı değiştiriyorsun — sıfır panik, temiz Maskeli Balo.',
            basarisiz: 'Fark ediyor (-1 İnsanlık) ama kapıdan çıkmadan kartı almayı başarıyorsun.',
            gmDers: 'Sessiz çözüm Prens\'in gözünde en temiz operasyondur.',
            sonraki: 'sokak',
          },
        ],
      },
      sokak: {
        id: 'sokak', adimNo: 3, atmosfer: 'yagmur',
        gorsel: '../../img/foto/gece-sokak-k.jpg', gorselAlt: 'Yağmurlu Beyoğlu çıkmaz sokağı',
        baslik: '3. Sahne — Taksim Karanlık Odası',
        metin: 'Yağmur hızlanmış. Kartın yedeği gazetecinin Taksim\'deki karanlık odasında olabilir. Geceyi kime borçlanarak bitireceksin?',
        gmGiris: 'Buradaki seçim şafak öncesi hangi sonun açılacağını belirler.',
        secenekler: [
          {
            id: 'vt-yedek-yak', etiket: 'Karanlık odaya sızıp tüm yedek negatifleri iz bırakmadan yak (Çeviklik · 2 Başarı)',
            yetenek: 'cev', zd: 2,
            bayrakBasari: 'izSilindi',
            itibarBasari: { saray: 2 },
            hasarBasarisiz: 2,
            basari: 'Kameralara yakalanmadan tüm yedekleri kül ediyorsun; kimseye borcun kalmadı.',
            basarisiz: 'Alarm çalıyor (-2 İnsanlık/CP), sirenler yaklaşırken çatıdan kaçıyorsun.',
            gmDers: 'Kendi işini sessizce bitirmek bağımsızlığını korur.',
            sonraki: 'balo',
          },
          {
            id: 'vt-prens-ara', etiket: 'Şehrin Prensi\'ne haber verip sokağı temizlet (Karizma · 2 Başarı)',
            yetenek: 'kar', zd: 2,
            bayrak: 'prensBorcu',
            itibarBasari: { saray: 2 },
            basari: 'Prens\'in adamları sokağı üç dakikada kapatıyor. Sorun bitti — ama artık ona bir kan borcun var.',
            basarisiz: 'Prens\'in elçisi soğukça "Kendi izini kendin sil" deyip hattı kapatıyor.',
            gmDers: 'Vampire siyasetinde hiçbir yardım bedava değildir.',
            sonraki: 'balo',
          },
          {
            id: 'vt-avlan', etiket: 'Açlığını bastırmak için karanlık geçitte bir ölümlüden beslen (Güç · 2 Başarı)',
            yetenek: 'guc', zd: 2,
            sifaBasari: 3,
            bayrak: 'kanDoktu',
            itibar: { insanlik: -2 },
            hasarBasarisiz: 2,
            basari: 'Taze kan damarlarını ısıtıyor (+3 CP) ama Canavar uyanıyor; ölümlü yüzünü bulanık da olsa hatırlayabilir.',
            basarisiz: 'Kontrolü neredeyse kaybediyorsun (-2 İnsanlık); gece karanlığa bürünüyor.',
            gmDers: 'Güç uğruna İnsanlıktan vazgeçmek karanlık sonun kapısını açar.',
            sonraki: 'balo',
          },
        ],
      },
      balo: {
        id: 'balo', adimNo: 4, atmosfer: 'sehir',
        gorsel: '../../img/foto/il-34-k.jpg', gorselAlt: 'Şafak öncesi İstanbul kemeri',
        baslik: '4. Sahne — Şafak Öncesi Rakip Elçi',
        metin: 'Doğu ufkunda soluk bir mavilik beliriyor. İstiklal\'e çıkan taş kemerde rakip klandan siyah şemsiyeli bir elçi yolunu kesiyor: "Kartı bana ver, Prens\'e ben sunayım — senin adın geçmesin."',
        gmGiris: 'Şafak sökmeden son siyasi hamleni yap.',
        secenekler: [
          {
            id: 'vt-sahte-kart', etiket: 'Cebindeki boş hafıza kartını uzatıp elçiyi tuzağa düşür (Zekâ · 2 Başarı)',
            yetenek: 'zek', zd: 2,
            gerekliEsya: 'bos-kart',
            gerekliEsyaAd: 'Boş Hafıza Kartı',
            basari: 'Elçi gülümseyerek boş kartı alıyor; Prens\'in huzurunda elinde hiçbir şey olmadan kalacak.',
            basarisiz: 'Hileyi fark ediyor (-2 CP) ama sisin içinde çatılara sıçrayıp kurtuluyorsun.',
            hasarBasarisiz: 2,
            gmDers: 'Önceki sahneden saklanan eşya rakibi tek darbede alt etti.',
            sonrakiBasari: 'son',
            sonrakiBasarisiz: 'son_golge',
          },
          {
            id: 'vt-blof', etiket: 'Prens\'in zaten her şeyden haberi olduğunu söyleyip blöf yap (Karizma · 2 Başarı)',
            yetenek: 'kar', zd: 2,
            avantajBayrak: 'prensBorcu',
            hasarBasarisiz: 2,
            basari: 'Elçi bir saniye gözlerine bakıp şemsiyesini indiriyor ve geri çekiliyor.',
            basarisiz: 'Elçi gülerek adamlarına işaret ediyor (-2 CP); ara sokaktan güçlükle sıyrılıyorsun.',
            gmDers: 'Prens\'e borçluysan bu son farklı bir siyasi tablo çizer.',
            sonrakiBasari: 'son_saray',
            sonrakiBasarisiz: 'son_golge',
          },
          {
            id: 'vt-kacis', etiket: 'Çatılardan süzülüp ilk ışıktan önce sığınağa kapan (Çeviklik · 2 Başarı)',
            yetenek: 'cev', zd: 2,
            hasarBasarisiz: 2,
            basari: 'Güneş ufku yarmadan sığınağına ulaşıyorsun; kart sende.',
            basarisiz: 'Kısa kovalamacada hırpalanıyorsun (-2 CP) ama şafaktan önce içeri atlıyorsun.',
            gmDers: 'Güneş ışığı her vampirin kesin sınırıdır.',
            sonrakiBasari: 'son',
            sonrakiBasarisiz: 'son_golge',
          },
        ],
      },
      son: {
        id: 'son', adimNo: 5, bitis: true,
        sonTip: 'Altın Son · İz Bırakmadan', sonUnvan: 'Gecenin Efendisi',
        atmosfer: 'yagmur', gorsel: '../../img/foto/gece-sokak-k.jpg', gorselAlt: 'Sessiz Beyoğlu şafağı',
        baslik: 'Maskeli Balo Korundu — Gece Senin',
        metin: 'Ne gereksiz kan, ne açık bir iz. Kart güvende, rakip elçi eli boş kaldı ve Beyoğlu gecesi şafağa kadar senin kontrolündeydi.',
        gmGiris: 'Vampire\'da en yüksek zafer, kimse varlığını bilmeden krizi kapatmaktır.',
        secenekler: [],
      },
      son_saray: {
        id: 'son_saray', adimNo: 5, bitis: true,
        sonTip: 'Siyasi Son · Prens\'in Borçlusu', sonUnvan: 'Saray Piyonu',
        atmosfer: 'sehir', gorsel: '../../img/foto/il-34-k.jpg', gorselAlt: 'Şafakta İstanbul silueti',
        baslik: 'Kriz Kapandı — Ama Kan Borcun Başladı',
        metin: 'Elçi çekildi, şafak güvenle geldi. Fakat Prens\'in masasında artık senin adın yazılı; bir sonraki çağrıda hayır diyemeyeceksin.',
        gmGiris: 'Siyasi borçlar bir sonraki kronik oturumunun merkezini kurar.',
        secenekler: [],
      },
      son_golge: {
        id: 'son_golge', adimNo: 5, bitis: true,
        sonTip: 'Karanlık Son · Canavar Uyandı', sonUnvan: 'Kanlı Şafak',
        atmosfer: 'yagmur', gorsel: '../../img/sanat/yusufacar-vampir-kalesi.jpg', gorselAlt: 'Karanlık gece silueti',
        baslik: 'Kıl Payı Kurtuluş — Canavar Fısıldıyor',
        metin: 'Sığınağa vardın ama bu gece izini bıraktı. Açlık artık fısıldamıyor; yarın gece şehirde adını duyanlar sokağını değiştirecek.',
        gmGiris: 'İnsanlık ve Açlık dengesi her gecenin gerçek sınavıdır.',
        secenekler: [],
      },
      son_yenilgi: {
        id: 'son_yenilgi', adimNo: 5, bitis: true,
        sonTip: 'Yenilgi · Şafak Yaktı', sonUnvan: 'Küle Dönen',
        atmosfer: 'yagmur', gorsel: '../../img/sanat/yusufacar-vampir-kalesi.jpg', gorselAlt: 'Karanlık gece',
        baslik: 'Kontrolü Kaybettin — Gece Kapandı',
        metin: 'İnsanlığın ve direncin tükendi; şafak çizgisi belirirken rakip elçinin adamları kartı alıp seni karanlık bir bodruma kilitledi.',
        gmGiris: 'Geri Al ile dönüp daha temkinli bir hamle seçebilirsin.',
        secenekler: [],
      },
    },
  },
};
