// Gece Kapısı — saf d100 beceri motoru, geçmişler, bağımsız RNG akışları ve P1 sahne verisi.
// DOM kullanmaz; hem tarayıcıda hem Node testlerinde doğrudan çalışır.

export const BECERI_ADLARI = {
  izSurme: 'İz sürme',
  dinleme: 'Dinleme',
  insanOkuma: 'İnsan okuma',
  ikna: 'İkna',
  belge: 'Belge',
  halkInanislari: 'Halk inanışları',
  metanet: 'Metanet',
};

export const KANAL_BECERI = {
  goz: 'insanOkuma',
  el: 'izSurme',
  nefes: 'dinleme',
  golge: 'izSurme',
  belge: 'belge',
  capraz: 'ikna',
  alamet: 'halkInanislari',
};

export const ZORLUK_ADLARI = {
  normal: 'Normal',
  zor: 'Zor',
  ekstrem: 'Ekstrem',
};

export const GECMISLER = [
  {
    id: 'muhafiz',
    ad: 'Eski Geçit Bekçisi',
    soz: '“Bu geçitte eşiği tutan adamın dört ölçüsü vardır: bakır, saat, ağıt ve gölge.”',
    ozet: 'Bakır tas, cep saati, ağıt yankısı ve kandil gölgesini okur.',
    hanciYorum: 'Hancı ocağın küllerini karıştırıp başını salladı: “Yol izini ve sesi bilen adam bu kapıda kolay aldanmaz.”',
    guclu: ['izSurme', 'dinleme'],
    beceriler: {
      izSurme: 70,
      dinleme: 65,
      insanOkuma: 45,
      ikna: 40,
      belge: 35,
      halkInanislari: 25,
      metanet: 65,
    },
  },
  {
    id: 'medrese',
    ad: 'Medrese talebesi',
    soz: '“Mühür doğru. Beni korkutan alttaki tarih.”',
    ozet: 'Belgeleri ve yerel inanışları yorumlar.',
    hanciYorum: 'Hancı defteri masaya itti: “Kâğıdı ve eski alameti okuyan elin burada işine çok yarar.”',
    guclu: ['belge', 'halkInanislari'],
    beceriler: {
      izSurme: 45,
      dinleme: 40,
      insanOkuma: 60,
      ikna: 55,
      belge: 75,
      halkInanislari: 65,
      metanet: 60,
    },
  },
  {
    id: 'emektar',
    ad: 'Han emektarı',
    soz: '“Yalan söyleyen aç da olabilir, katil de.”',
    ozet: 'İnsanları ve tanıkların çekincelerini tanır.',
    hanciYorum: 'Hancı demir sürgüyü yokladı: “İnsanın gözünden korkusunu okuyan biri, kapıda kimi tutacağını bilir.”',
    guclu: ['insanOkuma', 'ikna'],
    beceriler: {
      izSurme: 55,
      dinleme: 60,
      insanOkuma: 75,
      ikna: 70,
      belge: 40,
      halkInanislari: 30,
      metanet: 60,
    },
  },
];

export function gecmisBul(id) {
  return GECMISLER.find((g) => g.id === id) || GECMISLER[0];
}

// Deterministik Mulberry32 PRNG — ziyaretçi, zar ve kozmetik akışlarını ayırır.
export function tohumluRng(tohum = 1) {
  let a = (Number(tohum) >>> 0) || 1;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function akislariOlustur(anaTohum = Date.now()) {
  const baz = (Number(anaTohum) >>> 0) || 1;
  return {
    tohum: baz,
    ziyaretci: tohumluRng(baz ^ 0xA5A5A5A5),
    zar: tohumluRng(baz ^ 0x3C6EF372),
    kozmetik: tohumluRng(baz ^ 0x9E3779B9),
  };
}

// İki d10 basamağını birleştirir: onlar (0,10..90), birler (0..9). 00 + 0 = 100.
export function basamaklariBirlestir(onlar, birler) {
  const o = ((Math.trunc(onlar) % 100) + 100) % 100;
  const oTemiz = Math.floor(o / 10) * 10;
  const b = ((Math.trunc(birler) % 10) + 10) % 10;
  const toplam = oTemiz + b;
  return toplam === 0 ? 100 : toplam;
}

export function esikleriHesapla(beceri) {
  const b = Math.max(1, Math.min(99, Math.trunc(Number(beceri) || 1)));
  return {
    normal: b,
    zor: Math.floor(b / 2),
    ekstrem: Math.floor(b / 5),
    agirEsik: b < 50 ? 96 : 100,
  };
}

export function hedefEsik(beceri, zorluk = 'normal') {
  const e = esikleriHesapla(beceri);
  if (zorluk === 'ekstrem') return e.ekstrem;
  if (zorluk === 'zor') return e.zor;
  return e.normal;
}

// Önce özel sonuçları sınıflandırır, sonra istenen zorluğu geçip geçmediğini ayrı hesaplar.
export function sonucSiniflandir(sonuc, beceri, zorluk = 'normal') {
  const s = Math.max(1, Math.min(100, Math.trunc(Number(sonuc) || 100)));
  const e = esikleriHesapla(beceri);
  const istenen = zorluk === 'ekstrem' ? e.ekstrem : zorluk === 'zor' ? e.zor : e.normal;

  let seviye;
  if (s === 1) seviye = 'kritik';
  else if (s >= e.agirEsik) seviye = 'agir_basarisiz';
  else if (s <= e.ekstrem) seviye = 'ekstrem';
  else if (s <= e.zor) seviye = 'zor';
  else if (s <= e.normal) seviye = 'normal';
  else seviye = 'basarisiz';

  const basarili = seviye === 'kritik'
    ? true
    : seviye === 'agir_basarisiz'
      ? false
      : s <= istenen;

  return {
    sonuc: s,
    beceri: e.normal,
    zorluk,
    hedef: istenen,
    esikler: e,
    seviye,
    basarili,
  };
}

export function netZarHesapla(bonus = 0, ceza = 0) {
  const fark = Math.trunc(Number(bonus) || 0) - Math.trunc(Number(ceza) || 0);
  return Math.max(-1, Math.min(1, fark));
}

// Etkin başarı olasılığını tüm eş olasılıklı kombinasyonları sayarak hesaplar (100 veya 1.000).
export function etkinOlasilik(beceri, zorluk = 'normal', netZar = 0) {
  const mod = Math.max(-1, Math.min(1, Math.trunc(Number(netZar) || 0)));
  if (mod === 0) {
    let basari = 0;
    for (let o = 0; o < 10; o++) {
      for (let b = 0; b < 10; b++) {
        const v = basamaklariBirlestir(o * 10, b);
        if (sonucSiniflandir(v, beceri, zorluk).basarili) basari += 1;
      }
    }
    return { basari, toplam: 100, oran: basari / 100, yuzde: basari };
  }

  let basari = 0;
  for (let o1 = 0; o1 < 10; o1++) {
    for (let o2 = 0; o2 < 10; o2++) {
      for (let b = 0; b < 10; b++) {
        const v1 = basamaklariBirlestir(o1 * 10, b);
        const v2 = basamaklariBirlestir(o2 * 10, b);
        const secilen = mod > 0 ? Math.min(v1, v2) : Math.max(v1, v2);
        if (sonucSiniflandir(secilen, beceri, zorluk).basarili) basari += 1;
      }
    }
  }
  return { basari, toplam: 1000, oran: basari / 1000, yuzde: Math.round((basari / 1000) * 100) };
}

export function d100At({ beceri, zorluk = 'normal', bonus = 0, ceza = 0, rng = Math.random } = {}) {
  const netZar = netZarHesapla(bonus, ceza);
  const d10 = () => Math.min(9, Math.max(0, Math.floor(rng() * 10)));
  const birler = d10();
  const onlar1 = d10() * 10;
  const onlar2 = netZar !== 0 ? d10() * 10 : null;

  let sonuc;
  let secilenOnlar = onlar1;
  let adaylar = [basamaklariBirlestir(onlar1, birler)];
  if (netZar !== 0 && onlar2 !== null) {
    const v1 = adaylar[0];
    const v2 = basamaklariBirlestir(onlar2, birler);
    adaylar = [v1, v2];
    if (netZar > 0) {
      sonuc = Math.min(v1, v2);
      secilenOnlar = v2 < v1 ? onlar2 : onlar1;
    } else {
      sonuc = Math.max(v1, v2);
      secilenOnlar = v2 > v1 ? onlar2 : onlar1;
    }
  } else {
    sonuc = adaylar[0];
  }

  const sinif = sonucSiniflandir(sonuc, beceri, zorluk);
  const olasilik = etkinOlasilik(beceri, zorluk, netZar);
  return {
    ...sinif,
    netZar,
    onlar1,
    onlar2,
    secilenOnlar,
    birler,
    adaylar,
    olasilikYuzde: olasilik.yuzde,
    olasilikKesin: olasilik.oran,
  };
}

export function seviyeEtiketi(seviye, basarili) {
  if (seviye === 'kritik') return 'Kritik başarı';
  if (seviye === 'agir_basarisiz') return 'Ağır başarısızlık';
  if (!basarili) return 'Başarısız';
  if (seviye === 'ekstrem') return 'Ekstrem başarı';
  if (seviye === 'zor') return 'Zor başarı';
  return 'Başarı';
}

export function islemIdUret({ nobetId, vakit, karakter, eylem, deneme = 1 }) {
  return `${nobetId}:${vakit}:${karakter}:${eylem}:${deneme}`;
}

export function kayitliIslemCoz(defter, params) {
  const id = islemIdUret(params);
  if (defter.has(id)) {
    return { tekrar: true, kayit: defter.get(id) };
  }
  const dikkatOnce = Number(params.dikkat ?? 0);
  const maliyet = Number(params.maliyet ?? 0);
  if (maliyet > 0 && dikkatOnce < maliyet) {
    return { tekrar: false, yetersizDikkat: true, kayit: null };
  }
  const zar = d100At({
    beceri: params.beceri,
    zorluk: params.zorluk || 'normal',
    bonus: params.bonus || 0,
    ceza: params.ceza || 0,
    rng: params.rng,
  });
  const kayit = {
    id,
    nobetId: params.nobetId,
    vakit: params.vakit,
    karakter: params.karakter,
    eylem: params.eylem,
    beceriId: params.beceriId,
    deneme: params.deneme || 1,
    dikkatOnce,
    dikkatSonra: Math.max(0, dikkatOnce - maliyet),
    maliyet,
    zar,
    bulguId: `${params.karakter}:${params.eylem}:${zar.basarili ? zar.seviye : (zar.seviye === 'agir_basarisiz' ? 'agir' : 'fail')}`,
  };
  defter.set(id, kayit);
  return { tekrar: false, yetersizDikkat: false, kayit };
}

// P1: Birinci ziyaret (Selim) için iki kimlikli özgün d100 sahne verisi.
// Mevcut Ink/belge verilerini ezmez; 1. vakit etkileşiminde zar katmanını besler.
export const SELIM_P1_SAHNE = {
  karakter: 'selim',
  girisAnlati: 'Kapıya üç kez vuruldu. İkisi peş peşe. Üçüncüsü biraz geç kaldı. Aralıkta solgun, genç bir adam duruyor, eli kapı tahtasında.',
  girisSoz: '“Aç kurban olayım, kervandan ayrı düştüm. Kayalıkta defterimi suya düşürdüm, elim ayağım tutmuyor artık.”',
  ucretsizAyrinti: 'Başparmağının kenarında koyu bir leke var.',
  iddia: '“Kayalıkta defterimi suya düşürdüm, mührü hâlâ ıslak.”',
  sabahAciklama: {
    insan: 'Yalanın nedeni borç. Kervancının ifadesi bunu doğruluyor.',
    taklit: 'Kaynar bakır tasta tutunan kırağı ve ıslak mührün altındaki kuru toz birlikte taklidi ele veriyor.',
  },
  kacirilanIpucu: {
    insan: 'Kaynar bakır tastaki sıcak irkilmesi ve suyun dağıttığı hesaplar, sakladığı şeyin borç olduğunu gösteriyordu.',
    taklit: 'Kaynar bakır tastaki kırağı ile ıslak mührün altındaki kuru toz birbirini yalanlıyordu.',
  },
  kanallar: {
    el: {
      beceriId: 'izSurme',
      zorluk: 'normal',
      insan: {
        normal: 'Tırnağının altında kurumuş mürekkep görüyorsun. Parmakları soğuktan morarmış.',
        zor: 'Tırnağının altında kurumuş mürekkep var; başparmağındaki koyu leke çatlamış deriye sinmiş, tırnak dipleri ayazdan kırık.',
        ekstrem: 'Tırnağının altında kurumuş mürekkep ve taze kırmızı mühür mumu görüyorsun. Defterin bir sayfasını aceleyle mühürlemiş; soğuktan morarmış elleri sahici titriyor.',
        kritik: 'Başparmağındaki leke kurumuş mürekkep ve taze balmumu; avucu soğuktan şişmiş. Hırsız telaşı var ama derisi soğuğa gerçek tepki veriyor.',
        basarisiz: 'Aralık dar, elini hızla paltosunun içine çekti. Başparmağındaki lekenin ne olduğunu seçemedin.',
        agir_basarisiz: 'Kandili fazla yaklaştırınca elini sertçe geri çekti. “Yakacaksın!” diye homurdandı; artık ellerini kapı aralığından uzak tutuyor.',
        defter: 'Eller: Tırnak altında kurumuş mürekkep, soğuktan morarmış parmaklar.',
      },
      taklit: {
        normal: 'Leke eldivenin üstünde. Eldiveni çıkardığında altında da aynı biçimde duruyor.',
        zor: 'Leke eldivenin üstünde ve altında birebir aynı çizgide. Eldivensiz parmaklarında ayazdan tek bir kızarıklık yok.',
        ekstrem: 'Aynı koyu leke hem deri eldivende hem altındaki soluk tende milimi milimine tekrarlanıyor; parmak boğumları soğukta hiç büzüşmemiş.',
        kritik: 'Eldiveni çıkardığında koyu lekenin aynı kıvrımla teninde de durduğunu görüyorsun — sanki ikisi tek yüzeyden dökülmüş.',
        basarisiz: 'Aralık karanlık, elini çabuk geri çekti. Lekenin eldivende mi tende mi kaldığını seçemedin.',
        agir_basarisiz: 'Kandili uzattığında bileğini pervazdan hışımla çekti; gölgeye çekilip uzun süre sustu.',
        defter: 'Eller: Aynı koyu leke hem eldivenin üstünde hem altında birebir duruyor.',
      },
    },
    goz: {
      beceriId: 'insanOkuma',
      zorluk: 'normal',
      insan: {
        normal: 'Göz bebekleri kandil alevinde hızla küçüldü. Göz akları rüzgârdan kızarmış, bakışları kaçamak.',
        zor: 'Işığa tepki veren gözleri sürekli lonca kesesine kayıyor; korkusunun yanında yakalanma telaşı var.',
        ekstrem: 'Göz bebekleri alevde daraldı, kirpiklerinde eriyen kırağı var. Sana değil, geçitten gelebilecek birine bakarak telaşlanıyor.',
        kritik: 'Gözleri ışığa anında tepki veriyor; bakışındaki kaçamaklık bir yaratık soğukluğu değil, suçlu bir adamın kaygısı.',
        basarisiz: 'Tipi yüzüne vurduğu için gözlerini kıstı; bakışından kesin bir anlam çıkaramadın.',
        agir_basarisiz: 'Kandili yüzüne fazla dayadın; gözlerini kapatıp başını çevirdi, sorulara karşı iyice kapandı.',
        defter: 'Gözler: Işığa tepki veriyor, bakışları telaşlı ve kaçamak.',
      },
      taklit: {
        normal: 'Göz bebekleri kandil alevinde hiç küçülmedi. Yüzü yalvarır gibi ama göz kapakları hareketsiz.',
        zor: 'Alevi sağa sola gezdirdin; göz bebekleri sabit kaldı, dudakları titrerken göz çevresi hiç kımıldamıyor.',
        ekstrem: 'Göz bebekleri ışığı yutuyor, bir kez bile kırpmadı; yüzündeki korku ifadesi gözlerine ulaşmıyor.',
        kritik: 'İki siyah cam bilye gibi sabit bakışlar; alevin yansıması göz akında dağılmadan donuk duruyor.',
        basarisiz: 'Kırağı kaplı kaşları gölge düşürdü; göz bebeklerini net seçemedin.',
        agir_basarisiz: 'Bakışlarını fazla uzun tuttun; başını eğip şapkasını indirdi, yüzünü aralıktan sakladı.',
        defter: 'Gözler: Kandil ışığına tepkisiz, göz çevresi hareketsiz.',
      },
    },
    nefes: {
      beceriId: 'dinleme',
      zorluk: 'normal',
      insan: {
        normal: 'Her sözünde ağzından yoğun beyaz buğu çıkıyor; dişleri istemsizce birbirine vuruyor.',
        zor: 'Kesik kesik soluyor, ciğerinden ıslak bir hırıltı geliyor; nefesinin ritmi telaşıyla birlikte hızlanıyor.',
        ekstrem: 'Sıcak buğu aralığa vuruyor, üşümeden gelen titreme konuşmasının arasına düzensiz giriyor.',
        kritik: 'Ağır, buğulu soluklar ve soğuktan çatlayan ses — nefesi koşup donmuş bir yolcunun nefesi.',
        basarisiz: 'Rüzgâr kapı aralığında uğuldadı; soluğunu rüzgârdan ayırt edemedin.',
        agir_basarisiz: 'Aralığa fazla yaklaştın, keskin tipi yüzüne vurdu ve seni öksürttü; sesi rüzgârda kayboldu.',
        defter: 'Nefes: Yoğun beyaz buğu, dişleri soğuktan birbirine vuruyor.',
      },
      taklit: {
        normal: 'Hızlı hızlı konuşuyor ama ayazda dudaklarından beyaz buğu yükselmiyor.',
        zor: 'Omuzları titrer gibi inip kalkıyor ama nefes alış sesiyle konuşma ritmi birbirini tutmuyor.',
        ekstrem: 'Sözleri kesintisiz akıyor; göğsü neredeyse hiç şişmiyor ve aralığa sıcak hava vurmuyor.',
        kritik: 'Sesi bir an iki ayrı perdede çatallandı; soğuk havada ne buğu ne de ciğer hışırtısı var.',
        basarisiz: 'Tipinin uğultusu aralığı bastırdı; nefesini seçemedin.',
        agir_basarisiz: 'Kulağını tahtaya bastırdığında dışarıdan gelen ani rüzgâr gürültüsü kulaklarını çınlattı.',
        defter: 'Nefes: Hızlı konuşuyor ama ayazda buğu ve soluk ritmi uyuşmuyor.',
      },
    },
    golge: {
      beceriId: 'izSurme',
      zorluk: 'normal',
      insan: {
        normal: 'Tek bir gölge, kandil aleviyle aynı yöne düşüyor. Çizmelerinin kenarında eriyen ıslak kar birikmiş.',
        zor: 'Karda düzensiz, aceleyle kaymış çizme izleri kapıya kadar uzanıyor; gölgesi alevle birebir oynuyor.',
        ekstrem: 'Çizmeleri sırılsıklam ve topuklarında kayalık çamuru var; eşikteki gölge bedeniyle tam örtüşüyor.',
        kritik: 'Islak çizme izleri, kayalık çamuru ve alevle eşzamanlı titreyen tek gölge.',
        basarisiz: 'Kandil alevi rüzgârda titredi; eşikteki gölgeyi ve izleri net okuyamadın.',
        agir_basarisiz: 'Kandili aşağı eğdiğinde alev neredeyse sönüyordu; eşiği aydınlatamadan geri çektin.',
        defter: 'Gölge: Alevle uyumlu tek gölge, çizmelerde eriyen kar ve çamur.',
      },
      taklit: {
        normal: 'Kandili kaydırdığında eşikteki gölgesi bir an geç tepki verdi; omuz hizası kendisinden uzun düştü.',
        zor: 'Gölgesi geç tepki veriyor ve çizmelerinin kenarında eriyen kar suyu birikmemiş.',
        ekstrem: 'Gölgesi pervaza doğru hafifçe uzuyor, arkasındaki karda gelen birine ait derin çizme izi görünmüyor.',
        kritik: 'Kandili hareket ettirdiğinde gölgesi geriden geldi; kuru çizmelerinin etrafında tek damla erimiş kar yok.',
        basarisiz: 'Tipi eşiğe kar savurdu; izleri ve gölgenin kenarını seçemedin.',
        agir_basarisiz: 'Kandili eğdiğinde rüzgâr kıvılcım savurdu; gözlerini kaçırdın ve eşik yeniden karardı.',
        defter: 'Gölge: Kandile geç tepki verdi, omuz gölgesi kendisinden uzun.',
      },
    },
    belge: {
      beceriId: 'belge',
      zorluk: 'normal',
      insan: {
        normal: 'Su, kenardaki hesapları dağıtmış. Mühür kırık ama üstüne aceleyle yeni balmumu damlatılmış.',
        zor: 'Kenardaki hesap kalemleri suyla akmış; koparılan sayfanın dibinde Selim’in kendi borç kaydı seçiliyor.',
        ekstrem: 'Mühür kırık, kâğıt gerçekten ıslak. Dağılan mürekkebin altında kervancıya yazılmış bir borç senedi var.',
        kritik: 'Kâğıt soğuk suyla ıslanmış, mürekkep liflere yayılmış; sakladığı şey doğaüstü değil, silinmiş bir borç hesabı.',
        basarisiz: 'Islak kâğıt parmaklarının arasında yapıştı; satırlardaki dağılmanın nedenini tam okuyamadın.',
        agir_basarisiz: 'Islak köşe parmağının altında yırtıldı; Selim kâğıdı panikle geri çekti.',
        defter: 'Belge: Su kenardaki hesapları dağıtmış, kırık mührün üstüne taze balmumu damlatılmış.',
      },
      taklit: {
        normal: 'Mühür ıslak. Hemen altındaki ince toz tabakasında tek damla izi yok.',
        zor: 'Mühür yüzeyi ıslak parlıyor ama altındaki ince toz kupkuru; karakol damgası sonradan silinmemiş.',
        ekstrem: 'Mührün üstü ıslatılmış ama altındaki toz tabakası tek damla yememiş; kâğıt suya hiç düşmemiş.',
        kritik: 'Islaklık yalnız mühürde; altındaki kuru toz ve kâğıdın buz gibi kuru lifleri, suya düşme hikâyesini çürütüyor.',
        basarisiz: 'Kâğıt loş ışıkta parladı; mührün altındaki ayrıntıyı seçemedin.',
        agir_basarisiz: 'Kâğıdı ışığa tutarken Selim defteri aralıktan hızla çekti; elinde yalnız soğuk bir toz kaldı.',
        defter: 'Belge: Mühür ıslak ama hemen altındaki ince toz tabakası kupkuru.',
      },
    },
    capraz: {
      beceriId: 'ikna',
      zorluk: 'normal',
      soru: 'Sorgula: “Defter gerçekten suya düştüyse bu koparılmış sayfalar ve mührün altındaki toz nedir?”',
      insan: {
        normal: '“O sayfaları ben kopardım. Borcumu kervancıdan saklıyorum.”',
        zor: '“O sayfaları ben kopardım. Borcumu kervancıdan saklıyorum — loncaya varırsam hesabım kesilir, o yüzden geçitte kaldım.”',
        ekstrem: '“O sayfaları ben kopardım, defteri de bilerek suya tuttum! Borcumu kervancıdan saklıyorum ama yemin ederim canımdan başka bir derdim yok.”',
        kritik: 'Omuzları çöktü: “O sayfaları ben kopardım. Borcumu kervancıdan saklıyorum. Kervancı yarın sabah bunu doğrulayacak zaten — ama bu ayazda ölmek istemiyorum.”',
        basarisiz: '“Şimdi bunların sırası mı? Donuyorum diyorum!” dedi, soruyu geçiştirdi.',
        agir_basarisiz: '“Beni sorgulayacağına sürgüyü aç!” diye bağırıp sustu; bir daha bu konuda ağzını açmıyor.',
        defter: 'Çapraz soru: “O sayfaları ben kopardım. Borcumu kervancıdan saklıyorum.”',
      },
      taklit: {
        normal: '“Önce defteri kuruttum.” Neyi sakladığını sorunca aynı cümleyi tekrarlıyor.',
        zor: '“Önce defteri kuruttum.” İkinci kez sıkıştırdığında tonu hiç değişmeden kelimesi kelimesine aynı cümleyi kurdu.',
        ekstrem: '“Önce defteri kuruttum.” Suya düşürdüğü defteri ayazda nasıl kuruttuğunu sorduğunda bakışları boşaldı, aynı cümleyi yineledi.',
        kritik: '“Önce defteri kuruttum.” Farklı iki soruya da aynı hece ritmiyle aynı yanıtı verdi; ezberlenmiş bir kalıp gibi.',
        basarisiz: '“Kervandan ayrı düştüm, hepsi bu.” Sesi soğuk ama açık bir çelişki yakalayamadın.',
        agir_basarisiz: 'Soruna yanıt vermedi; kapının arkasında uzun, rahatsız edici bir sessizlik oldu.',
        defter: 'Çapraz soru: “Önce defteri kuruttum.” — sıkıştırınca aynı cümleyi tekrarladı.',
      },
    },
    alamet: {
      beceriId: 'halkInanislari',
      zorluk: 'normal',
      etiket: 'Üçüncü vuruşu eski inanışlara göre tart',
      insan: {
        normal: 'Geçit rüzgârı ahşap kapıda yankı yapar; telaşlı bir yolcunun son vuruşu rüzgârla boğulabilir. Tek başına uğursuzluk sayılmaz.',
        zor: 'Eski hancılar üçüncü vuruşun gecikmesini değil, kapı eşiğinde sesin kesilmesini alamet sayar. Bu vuruşta fırtına yankısı var.',
        ekstrem: 'Kış geçidinde eşik rüzgârı son darbeyi geriden getirir; eski inanışa göre bunu kanıt saymak yerine bedendeki soğuğa ve izlere bakılır.',
        kritik: 'Ahşap geçit kapısının rüzgâr yankısını tanıdın: son vuruşun geriden gelmesi tipinin işi. Eski kitaplar bu yanılmayı özellikle yazar.',
        basarisiz: 'Eski anlatılar kafanda birbirine karıştı; üçüncü vuruşun yankı mı alamet mi olduğuna karar veremedin.',
        agir_basarisiz: 'Zihnin eski korku hikâyelerine kaydı; kapının gerisindeki her gıcırtı şimdi tehdit gibi geliyor.',
        defter: 'Halk inanışları: Üçüncü vuruştaki yankı geçit rüzgârından olabilir; başka kanıtla doğrula.',
      },
      taklit: {
        normal: 'Eski geçit anlatıları “kapıyı çalanla sesin durduğu yer tutmazsa eşiği açma” der. Son vuruş gerçekten geriden geldi.',
        zor: 'Kış masallarında suret çalanlar kapıya elini koyar ama yankısı arkadan gelir; üçüncü vuruş bu tarife uyuyor.',
        ekstrem: 'Eski inanışa göre suret giyen şey kapıyı taklit ederken ritmi şaşırır; iki hızlı vuruşun ardından geriden gelen darbe belirgin bir alamet.',
        kritik: 'Anadolu geçit söylencelerindeki “geriden gelen üçüncü vuruş” tarifini tam hatırladın: bunu elindeki veya belgedeki fiziksel bir tutarsızlıkla birleştir.',
        basarisiz: 'Eski anlatıları tam çıkaramadın; üçüncü vuruşun tuhaflığı aklında kaldı ama anlamını çözemedin.',
        agir_basarisiz: 'Kafanda eski uğursuzluk hikâyeleri büyüdü ama somut bir sonuca varamadın.',
        defter: 'Halk inanışları: Geriden gelen üçüncü vuruş eski geçit anlatılarındaki suret alametine benziyor.',
      },
    },
  },
};

export function genelBasarisizMetni(kanal, agir = false) {
  const normal = {
    goz: 'Saatin kadranı kandil ışığında parladı; sayarken ritmin şaşıp şaşmadığını kaçırdın.',
    el: 'Kaynar buhar bir an gözünü perdeledi; bakır tası nasıl tuttuğunu net seçemedin.',
    nefes: 'Tipinin uğultusu kapı aralığını bastırdı; ağıt yankısını ayırt edemedin.',
    golge: 'Rüzgâr kandili savurdu; eşikteki gölgenin yönünü okuyamadın.',
    belge: 'Loş ışıkta belgenin ince ayrıntısını seçemedin.',
    capraz: 'Sözü geçiştirdi; açık bir tutarsızlık yakalayamadın.',
    alamet: 'Eski anlatıları bu izle net biçimde eşleştiremedin.',
  };
  const agirMetin = {
    goz: 'Cep saatini fazla uzatınca yüzünü gölgeye çekti; bir süre sınamaya yanaşmıyor.',
    el: 'Kaynar tasın buharı yüzüne vurunca geri sıçradı; tası bir daha tutmak istemiyor.',
    nefes: 'Aralığa fazla yaklaştın, buz gibi tipi yüzüne vurup sesi boğdu.',
    golge: 'Kandili eğdiğinde alev neredeyse sönüyordu; eşik yeniden karardı.',
    belge: 'Kâğıt elinden kaydı; karşındaki belgeyi hızla geri çekti.',
    capraz: 'Sorun karşındakini iyice kapattı; artık bu konuda konuşmuyor.',
    alamet: 'Kafandaki eski korku anlatıları birbirine karıştı; net bir yorum çıkaramadın.',
  };
  return agir ? (agirMetin[kanal] || agirMetin.goz) : (normal[kanal] || normal.goz);
}

// P2: Riskli tekrar (zorlanmış atış) — yalnız olağan başarısızlıktan sonra, ziyaretçi başına en fazla 1 kez, ek dikkat istemez.
export const RISKLI_TEKRAR_TANIM = {
  nefes: {
    teklif: 'Ağıdı daha yüksek sesle baştan al. Şüphelenirse susup kapanacak.',
    bedelTipi: 'sustur',
    bedelMetni: 'Sınamayı fark etti. Bir anda sustu ve bir daha soruya yanıt vermiyor.',
  },
  goz: {
    teklif: 'Cep saatini eşiğe dayayıp baştan saydır. Ürkütürsen yüzünü gölgeye saklayacak.',
    bedelTipi: 'sustur',
    bedelMetni: 'Saat tıkırtısı sinirini bozdu; geri çekilip sustu, artık konuşmaya yanaşmıyor.',
  },
  el: {
    teklif: 'Kaynar bakır tası bir kez daha uzat. Şüphelenirse geri çekilip kapanacak.',
    bedelTipi: 'sustur',
    bedelMetni: 'Şüpheyle elini geri çekti ve ağzını sıkıca kapattı; bir daha konuşmuyor.',
  },
  golge: {
    teklif: 'Kandili eşik dibine kadar indir. Rüzgâr alevi savurursa gözlerin kamaşacak.',
    bedelTipi: 'metanet_sarsinti',
    bedelMetni: 'Rüzgâr alevi yüzüne savurdu; eşik bir anlığına zifiri karanlığa gömüldü.',
  },
  belge: {
    teklif: 'Kâğıdı kandil alevine yaklaştır. Yanarsa belgeyi elinden çekecek.',
    bedelTipi: 'belge_cek',
    bedelMetni: 'Kâğıdın kenarı karardı; karşındaki belgeyi hışımla aralığından geri çekti.',
  },
  capraz: {
    teklif: 'Aynı soruyu sertçe üst üste sor. Kapanırsa bir daha konuşmayacak.',
    bedelTipi: 'sustur',
    bedelMetni: 'Öfkeyle başını çevirdi; artık tek kelime etmiyor.',
  },
  alamet: {
    teklif: 'Eski duayı fısıldayarak tepkisini yokla. Duyarsa konuşmayı kesecek.',
    bedelTipi: 'sustur',
    bedelMetni: 'Fısıltını duyunca irkildi ve suskunluğa büründü.',
  },
};

export function riskliTekrarUygunMu({ kayit, tekrarKullanildi = false, konusmaKesildi = false, belgeCekildi = false } = {}) {
  if (!kayit?.zar) return null;
  // Yalnız olağan başarısızlıkta; ağır başarısızlık, başarı, metanet veya ikinci deneme için yok.
  if (kayit.zar.basarili || kayit.zar.seviye !== 'basarisiz') return null;
  if ((kayit.deneme || 1) > 1 || tekrarKullanildi) return null;
  const tanim = RISKLI_TEKRAR_TANIM[kayit.eylem];
  if (!tanim) return null;
  // Mümkün olmayan riskleri teklif etme (ör. zaten susan tanık tekrar susamaz).
  if (tanim.bedelTipi === 'sustur' && konusmaKesildi) return null;
  if (tanim.bedelTipi === 'belge_cek' && belgeCekildi) return null;
  return {
    eylem: kayit.eylem,
    beceriId: kayit.beceriId,
    teklif: tanim.teklif,
    bedelTipi: tanim.bedelTipi,
    bedelMetni: tanim.bedelMetni,
  };
}

// P2: Metanet tetikleyicileri ve kontrolü (dar kapsamlı özgün kaynak; 0'ın altına inmez).
export const METANET_TETIKLEYICILER = {
  oda_ses: {
    id: 'oda_ses',
    ad: 'Kilitli odadan kendi sesini duymak',
    basariKayip: () => 0,
    basarisizKayip: () => 1,
    metin: 'Kilitli odanın arkasından tam olarak kendi sesinle fısıldanan bir cümle duydun.',
  },
  ayri_golge: {
    id: 'ayri_golge',
    ad: 'Gölgenin sahibinden ayrı yürüdüğünü görmek',
    basariKayip: () => 0,
    basarisizKayip: (rng) => 1 + Math.min(2, Math.floor(rng() * 3)), // 1d3
    metin: 'Kandili sabit tuttuğun halde eşikteki gölge sahibinden yarım adım ayrı hareket etti.',
  },
  kayip_yuz: {
    id: 'kayip_yuz',
    ad: 'İçerideki kayıp ziyaretçinin yüzüyle karşılaşmak',
    basariKayip: () => 1,
    basarisizKayip: (rng) => 1 + Math.min(3, Math.floor(rng() * 4)), // 1d4
    metin: 'Ocağın karanlık köşesinde, az önce kaybolan yolcunun hareketsiz yüzüyle göz göze geldin.',
  },
};

export function metanetKontrolu({ olayId, tetikId, mevcutMetanet, islenmisOlaylar, rng = Math.random } = {}) {
  const tetik = METANET_TETIKLEYICILER[tetikId];
  const onceki = Math.max(0, Math.trunc(Number(mevcutMetanet) || 0));
  if (!tetik || !olayId) {
    return { tetiklendi: false, mevcutMetanet: onceki, kayip: 0 };
  }
  if (islenmisOlaylar?.has(olayId)) {
    return { tetiklendi: false, tekrar: true, mevcutMetanet: onceki, kayip: 0 };
  }
  const zar = d100At({ beceri: Math.max(1, onceki), zorluk: 'normal', rng });
  const kayip = zar.basarili ? tetik.basariKayip(rng) : tetik.basarisizKayip(rng);
  const yeniMetanet = Math.max(0, onceki - kayip);
  islenmisOlaylar?.add(olayId);
  return {
    tetiklendi: true,
    tekrar: false,
    olayId,
    tetik,
    zar,
    oncekiMetanet: onceki,
    kayip,
    yeniMetanet,
    tukendi: yeniMetanet === 0,
  };
}

// P4: Merkezi gerilim olay listesi ve 45 sn / ziyaret başı 1 olay koordinatörü.
// Atmosfer efektleri tek başına kimliği açığa çıkarmaz ve kanıt defterine yazılmaz.
export const GERILIM_ARALIK_MS = 45000;

export const GERILIM_OLAYLARI = [
  {
    id: 'kandil_sondu',
    minVakit: 3,
    gecikmeMs: 6200,
    tekrarAraligiMs: 45000,
    sesOnceligi: 3,
    metin: 'Bacadan sert bir rüzgâr girdi — kandil aniden söndü.',
  },
  {
    id: 'uzak_tikirti',
    minVakit: 2,
    gecikmeMs: 11000,
    tekrarAraligiMs: 45000,
    sesOnceligi: 1,
    metin: 'Tavan kirişlerinden ağır, yavaş bir gıcırtı geçti; sanki çatı katında biri adım attı.',
  },
  {
    id: 'kapi_nefes',
    minVakit: 2,
    gecikmeMs: 14500,
    tekrarAraligiMs: 45000,
    sesOnceligi: 2,
    metin: 'Kapı aralığından buz gibi bir cereyan esti; alev bir anlığına maviye döndü.',
  },
  {
    id: 'pencere_siluet',
    minVakit: 2,
    gecikmeMs: 9500,
    tekrarAraligiMs: 45000,
    sesOnceligi: 2,
    metin: 'Pencerenin dışından omuz hizası çatıyı aşan uzun bir gölge geçti; camda bir an donuk bir el izi belirdi.',
  },
];

export function gerilimOlayiUygunMu({
  vakit = 1,
  ilkIncelemeYapildi = false,
  vakitOlaySayisi = 0,
  sonOlayMs = 0,
  simdiMs = 0,
  kandilOldu = false,
  rng = Math.random,
} = {}) {
  // İlk yöntem öğretimi sırasında (1. vaktin ilk incelemesi bitmeden) korku olayı tetikleme.
  if (vakit <= 1 && !ilkIncelemeYapildi) return null;
  if (vakitOlaySayisi >= 1) return null;
  if (sonOlayMs > 0 && (simdiMs - sonOlayMs) < GERILIM_ARALIK_MS) return null;

  const adaylar = GERILIM_OLAYLARI.filter((o) => {
    if (vakit < o.minVakit) return false;
    if (o.id === 'kandil_sondu' && kandilOldu) return false;
    return true;
  });
  if (!adaylar.length) return null;
  // Vakit 3+ ve kandil henüz sönmediyse kandil olayına öncelik ver; aksi halde deterministik kozmetik RNG seçer.
  const kandil = adaylar.find((o) => o.id === 'kandil_sondu');
  if (kandil && vakit >= 3 && rng() < 0.65) return kandil;
  return adaylar[Math.min(adaylar.length - 1, Math.floor(rng() * adaylar.length))];
}

// P4: Öğrenen taklitçiler (Bitmeyen Tipi) — son 6 ziyaretin ≥4'ünde aynı ilk inceleme kullanıldıysa
// sonraki ziyarette o belirtiyi taklit eden varyantı kilitle (koşu/gece başına en fazla 1 uyarlama).
const KANAL_AD_UYARLAMA = {
  goz: 'Kurmalı Cep Saati',
  el: 'Kaynar Bakır Tas',
  nefes: 'Yarım Ağıt & Yankı',
  golge: 'Kandil & Ters Gölge',
};

export function ogrenenTaklitciKontrol({ sonIlkIncelemeler = [], uyarlamaSayisi = 0 } = {}) {
  if (uyarlamaSayisi >= 1) return null;
  const pencere = sonIlkIncelemeler.slice(-6);
  if (pencere.length < 4) return null;
  const sayac = new Map();
  for (const k of pencere) {
    if (!k) continue;
    sayac.set(k, (sayac.get(k) || 0) + 1);
  }
  for (const [kanal, adet] of sayac.entries()) {
    if (adet >= 4 && KANAL_AD_UYARLAMA[kanal]) {
      return {
        kanal,
        onIsaret: `Ön işaret: Dışarıdakiler son vakitlerde senin hep önce ${KANAL_AD_UYARLAMA[kanal]} sınamasını yaptığını öğrenmiş gibi — bu ziyarette o sınama tek başına güvenilir olmayabilir.`,
      };
    }
  }
  return null;
}

// P4: Geceler arası 2 doğrulanabilir bağ + önceki hancının 3 farklı kaynaktan açılan sırrı.
export const GECELER_ARASI_BAGLAR = {
  kurtarilan_selim_belge: {
    id: 'kurtarilan_selim_belge',
    tetikleyici: '1. gecede gerçek Kâtip Selim’i kurtarıp 2. geceye geçmek',
    metin: 'Önceki geceden sağ çıkan Kâtip Selim’in masaya bıraktığı mühür şerhi gözüne çarptı: “Kuzey geçidindeki sahte damgalar daima kuru kâğıda basılır.”',
  },
  kapida_kalan_esya: {
    id: 'kapida_kalan_esya',
    tetikleyici: 'Önceki gecede masum bir yolcuyu kapıda bırakmak',
    metin: 'Kapıdaki yolcunun paltosunun eteğine takılmış tanıdık bir eşya fark ettin — geçen gece ayazda bıraktığın masum yolcunun eşyası.',
  },
};

export const HANCI_SIRRI_KAYNAKLAR = [
  {
    id: 'hanci_sir_1',
    ad: 'Eşikteki üçüncü vuruş kaydı',
    metin: 'Önceki hancı defterin ilk sayfasına yazmış: “Suret çalanlar kapıyı üçüncü kez hep geriden vurur.”',
  },
  {
    id: 'hanci_sir_2',
    ad: 'Ocak başı tanıklık notu',
    metin: 'Hancının kiler kilidinde iki ayrı çizik var — akşamüstü odunluğa yalnız inmediği anlaşılıyor.',
  },
  {
    id: 'hanci_sir_3',
    ad: 'Kayıp hancı tapu/mandal izi',
    metin: 'Hancı gitmeden önce parolayı tapunun arkasına kazımış: “Dönersem üç kısa, bir uzun vuracağım.”',
  },
];

export function gecelerArasiBagKontrol({ geceHafiza, ikinciGece = false, vakit = 1, uygulananBaglar = new Set() } = {}) {
  if (!geceHafiza) return [];
  const acilanlar = [];
  if (
    ikinciGece &&
    vakit === 2 &&
    geceHafiza.kurtarilanlar?.includes('selim') &&
    !uygulananBaglar.has('kurtarilan_selim_belge')
  ) {
    acilanlar.push(GECELER_ARASI_BAGLAR.kurtarilan_selim_belge);
  }
  if (
    vakit === 2 &&
    geceHafiza.kapidaKalanMasum &&
    !uygulananBaglar.has('kapida_kalan_esya')
  ) {
    acilanlar.push({
      ...GECELER_ARASI_BAGLAR.kapida_kalan_esya,
      metin: `Kapıdaki yolcunun eteğine takılmış bir eşya gözüne çarptı — geçen gece ayazda bıraktığın yolcudan (${geceHafiza.kapidaKalanMasum}) kalma.`,
    });
  }
  return acilanlar;
}


