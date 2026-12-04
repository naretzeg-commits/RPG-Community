// D&D 5e Sınıf + Alt Sınıf + Alignment Kişilik Testi (10 senaryo, çok eksenli puanlama, arkadaş uyumu).

export const ALIGNMENTLAR = {
  lg: { kod: 'lg', ad: 'Yasal İyi', en: 'Lawful Good', d: 1, e: 1, ozet: 'İlkeler, sözler ve adil sistemler üzerinden iyilik üretirsin. Güvenilirliğin en büyük gücün; kuralların ruhunu korumaya çalışırsın.' },
  ng: { kod: 'ng', ad: 'Nötr İyi', en: 'Neutral Good', d: 0, e: 1, ozet: 'Kurala da başkaldırıya da körü körüne bağlanmazsın; o an insanlara gerçekten ne fayda sağlıyorsa onu seçersin.' },
  cg: { kod: 'cg', ad: 'Kaotik İyi', en: 'Chaotic Good', d: -1, e: 1, ozet: 'Vicdanın her yönetmelikten önce gelir. Haksız bir düzeni esnetmekten veya bozmaktan çekinmez, özgürlük ve samimiyetle hareket edersin.' },
  ln: { kod: 'ln', ad: 'Yasal Nötr', en: 'Lawful Neutral', d: 1, e: 0, ozet: 'Tutarlılık, düzen ve öngörülebilirlik senin pusulan. Kişisel duygular yerine net standartlarla karar verirsin.' },
  tn: { kod: 'tn', ad: 'Gerçek Nötr', en: 'True Neutral', d: 0, e: 0, ozet: 'Aşırılıklardan uzak, gözlemci ve dengelisin. Taraf tutmadan önce büyük resmi ve uzun vadeli dengeyi görürsün.' },
  cn: { kod: 'cn', ad: 'Kaotik Nötr', en: 'Chaotic Neutral', d: -1, e: 0, ozet: 'Özerkliğin ve merakın her şeyin önünde. Kalıplara sıkışmayı sevmez, kendi yolunu deneyimleyerek çizersin.' },
  le: { kod: 'le', ad: 'Yasal Pragmatik', en: 'Lawful Evil', d: 1, e: -1, ozet: 'Sistemin kurallarını herkesten iyi okuyup kendi hedefine göre kaldıraç yaparsın. Disiplinli, stratejik ve sonuç odaklısın.' },
  ne: { kod: 'ne', ad: 'Nötr Pragmatik', en: 'Neutral Evil', d: 0, e: -1, ozet: 'Duygusal yük almadan en verimli sonuca gidersin. Bağımsız, hesaplı ve kendi çıkarını net biçimde koruyan bir yaklaşımın var.' },
  ce: { kod: 'ce', ad: 'Kaotik Pragmatik', en: 'Chaotic Evil', d: -1, e: -1, ozet: 'Sınırları ve yerleşik düzeni zorlamaktan haz alırsın. Kendi kurallarını koyar, riskli ve öngörülemez hamlelerle oyunu bozarsın.' },
};

export const ALIGNMENT_IZGARA = [
  ['lg', 'ng', 'cg'],
  ['ln', 'tn', 'cn'],
  ['le', 'ne', 'ce'],
];

export const SINIFLAR = {
  savasci: {
    id: 'savasci', ad: 'Savaşçı', en: 'Fighter', gorsel: 'savasci.jpg', karakterId: 'savasci', rol: 'on-saf',
    ozet: 'Baskı altında soğukkanlılığını koruyan, işi lafta bırakmayıp sahada çözen güvenilir bir uygulayıcısın.',
    guclu: ['Belirsizlikte paniklemez, somut ilk adımı hemen atarsın.', 'Pratik tekrar ve disiplinle ustalaşır, ekibin sırtını yasladığı kişi olursun.'],
    kor: ['Her sorunu doğrudan yüklenip çözmeye çalışırken tükenebilirsin.', 'Uzun teorik tartışmalar ve dolaylı iletişim seni çabuk sabırsızlandırır.'],
    masaRol: 'Kriz anında cepheyi tutan, planı gerçeğe dönüştüren omurga.',
    altSiniflar: [
      { ad: 'Savaş Ustası', en: 'Battle Master', ozet: 'Ham güçten çok zamanlama, pozisyon ve taktik üstünlükle kazanırsın.' },
      { ad: 'Şampiyon', en: 'Champion', ozet: 'Karmaşık oyunlar yerine temelini kusursuzlaştırıp istikrarla öne geçersin.' },
    ],
  },
  buyucu: {
    id: 'buyucu', ad: 'Büyücü', en: 'Wizard', gorsel: 'buyucu.jpg', karakterId: 'buyucu', rol: 'strateji',
    ozet: 'Dünyayı sistemler, neden-sonuç bağları ve hazırlık üzerinden okuyan analitik bir problem çözücüsün.',
    guclu: ['Karmaşık bir konuyu hızla parçalara ayırıp görünmeyen çözümü bulursun.', 'Önceden araştırıp hazırlandığın hiçbir ortamda hazırlıksız yakalanmazsın.'],
    kor: ['Kusursuz planı beklerken harekete geçmekte geç kalabilirsin (analiz felci).', 'Duygusal kararları küçümseme veya fazla mesafeli görünme eğilimin olabilir.'],
    masaRol: 'Büyük resmi kuran, kritik anda oyunun kuralını değiştiren stratejist.',
    altSiniflar: [
      { ad: 'Kehanet Okulu', en: 'School of Divination', ozet: 'Olasılıkları önceden hesaplar, sürprizleri başlamadan yönetirsin.' },
      { ad: 'Evokasyon Okulu', en: 'School of Evocation', ozet: 'Bilgiyi rafta tutmaz, doğru anda yüksek etkili somut sonuca çevirirsin.' },
    ],
  },
  ozan: {
    id: 'ozan', ad: 'Ozan', en: 'Bard', gorsel: 'ozan.jpg', karakterId: 'ozan', rol: 'sosyal',
    ozet: 'İnsanları, hikâyeleri ve ortamın nabzını herkesten önce okuyan; farklı dünyalar arasında köprü kuran bir iletişimcisin.',
    guclu: ['Gergin bir odayı tek cümleyle yumuşatır, insanları ortak hedefte buluşturursun.', 'Çok yönlüsün; farklı alanlardan topladığın fikirleri yaratıcı biçimde birleştirirsin.'],
    kor: ['Herkesi memnun etmeye çalışırken kendi sınırlarını erteleyebilirsin.', 'Aynı anda çok fazla şeye ilgi duyup tek bir alana derinleşmekte zorlanabilirsin.'],
    masaRol: 'Ekibi bir arada tutan, sosyal kilitleri açan ve moral veren katalizör.',
    altSiniflar: [
      { ad: 'Bilgi Koleji', en: 'College of Lore', ozet: 'Merak, kültür ve keskin gözlemle her sohbete derinlik katarsın.' },
      { ad: 'Cesaret Koleji', en: 'College of Valor', ozet: 'Sadece anlatmakla kalmaz, ilham verdiğin insanların yanında öne çıkarsın.' },
    ],
  },
  duzenbaz: {
    id: 'duzenbaz', ad: 'Düzenbaz', en: 'Rogue', gorsel: 'duzenbaz.jpg', karakterId: 'duzenbaz', rol: 'kesif',
    ozet: 'Kalabalığın görmediği açıkları, kestirmeleri ve gerçek niyetleri hızla fark eden bağımsız bir zekâsın.',
    guclu: ['Kalıpların dışından düşünür, kaynak kısıtlıyken bile pratik bir çıkış bulursun.', 'Gözlem yeteneğin yüksek; kimseye yaslanmadan kendi işini sessizce halledersin.'],
    kor: ['Kontrolü paylaşmakta zorlanır, başkalarına güvenmek için fazla kanıt beklersin.', 'Gereksiz risk alma veya resmi süreçleri erken kestirip atma eğilimin olabilir.'],
    masaRol: 'Kilitli kapıları açan, riski önceden koklayan ve temiz hamle yapan uzman.',
    altSiniflar: [
      { ad: 'Zihin Ustası', en: 'Mastermind', ozet: 'İnsan davranışlarını ve güç dengelerini satranç gibi okuyup yönlendirirsin.' },
      { ad: 'Hırsız', en: 'Thief', ozet: 'Çevik, doğaçlama ustası ve eldeki imkânı anında fırsata çeviren bir pratisyensin.' },
    ],
  },
  rahip: {
    id: 'rahip', ad: 'Rahip', en: 'Cleric', gorsel: 'rahip.jpg', karakterId: 'rahip', rol: 'destek',
    ozet: 'İnsanların yükünü hafifleten, değerlerine bağlı ve zor günde ilk aranan destekleyici bir dayanağsın.',
    guclu: ['Başkalarının ihtiyacını söylenmeden fark eder, krizi büyümeden onarırsın.', 'İnandığın bir amaç uğruna şaşırtıcı derecede dirençli ve kararlı olursun.'],
    kor: ['Başkalarını toparlarken kendi yorgunluğunu ve ihtiyaçlarını görmezden gelebilirsin.', 'Kendi değer sisteminle çelişen yaklaşımlara karşı içten içe yargılayıcı olabilirsin.'],
    masaRol: 'Grubu ayakta tutan, kritik hataları telafi eden güven direği.',
    altSiniflar: [
      { ad: 'Bilgi Alanı', en: 'Knowledge Domain', ozet: 'Rehberliğini sezgi kadar okuma, analiz ve soğukkanlı danışmanlıktan alırsın.' },
      { ad: 'Yaşam Alanı', en: 'Life Domain', ozet: 'İyileştirici, birleştirici ve çevresindekilere güven alanı açan bir varlıksın.' },
    ],
  },
  paladin: {
    id: 'paladin', ad: 'Paladin', en: 'Paladin', gorsel: 'paladin.jpg', karakterId: 'sovalye', rol: 'on-saf',
    ozet: 'Sözünün ağırlığı olan, adalet duygusu güçlü ve inandığı çizgi için bedel ödemekten çekinmeyen bir öncüsün.',
    guclu: ['Kararlı duruşun çevrendekilere cesaret ve netlik verir.', 'Zor olan doğruyu, kolay olan yanlışa tercih edebilecek iradeye sahipsin.'],
    kor: ['Siyah-beyaz düşünmeye kayabilir, gri alanlarda esnemekte zorlanabilirsin.', 'Kendine ve başkalarına koyduğun standartlar zaman zaman aşırı ağırlaşabilir.'],
    masaRol: 'Ahlaki pusulayı tutan, en zor anda öne adım atan lider.',
    altSiniflar: [
      { ad: 'Adanmışlık Yemini', en: 'Oath of Devotion', ozet: 'Dürüstlük, koruyuculuk ve örnek olarak liderlik etmek senin yolun.' },
      { ad: 'İntikam Yemini', en: 'Oath of Vengeance', ozet: 'Haksızlığa karşı sıfır toleranslı, hedefe kilitlenen keskin bir iraden var.' },
    ],
  },
  korucu: {
    id: 'korucu', ad: 'Korucu', en: 'Ranger', gorsel: 'korucu.jpg', karakterId: 'korucu', rol: 'kesif',
    ozet: 'Kendi ayakları üzerinde duran, ayrıntıları sessizce izleyen ve kalabalıktan çok gerçekliğe güvenen bir gözlemcisin.',
    guclu: ['Değişen koşullara hızla uyum sağlar, az kaynakla uzun yol yürürsün.', 'Gürültünün içinden önemli sinyali ayıklayan sakin bir odaklanman var.'],
    kor: ['Kendi kabuğuna çekilip yardım istemeyi son ana kadar erteleyebilirsin.', 'Gereksiz sosyal kalabalıklar enerjini hızla düşürebilir.'],
    masaRol: 'Yolu önceden tarayan, tehlikeyi uzaktan görüp ekibi yönlendiren izci.',
    altSiniflar: [
      { ad: 'Ufuk Gezgini', en: 'Horizon Walker', ozet: 'Sınırların ötesini merak eder, bilinmeyen alanlarda yol açmaktan keyif alırsın.' },
      { ad: 'Avcı', en: 'Hunter', ozet: 'Hedefe odaklı, somut verilerle çalışan ve işini temiz bitiren bir uzmansın.' },
    ],
  },
  druid: {
    id: 'druid', ad: 'Druid', en: 'Druid', gorsel: 'druid.jpg', karakterId: 'druid', rol: 'destek',
    ozet: 'Olaylara kısa vadeli hırslardan değil, döngüler ve büyük denge açısından bakan derin bir gözlemcisin.',
    guclu: ['Farklı bakış açılarına kolayca bürünür, gergin durumlara sakin bir perspektif getirirsin.', 'Sürdürülebilir çözümler üretir, yüzeysel gösterişten çok öze değer verirsin.'],
    kor: ['Günlük acil detaylardan veya bürokrasiden kopup kendi dünyana dalabilirsin.', 'Çatışmayı doğrudan çözmek yerine uzaklaşmayı tercih etme eğilimin olabilir.'],
    masaRol: 'Ortamı dönüştüren, dengeyi koruyan ve beklenmedik çözümler getiren bilge.',
    altSiniflar: [
      { ad: 'Toprak Çemberi', en: 'Circle of the Land', ozet: 'Köklerine, gözleme ve uzun vadeli birikime dayanan sakin bir gücün var.' },
      { ad: 'Ay Çemberi', en: 'Circle of the Moon', ozet: 'Gerektiğinde bambaşka bir role bürünüp en ön safta sorumluluk alırsın.' },
    ],
  },
  barbar: {
    id: 'barbar', ad: 'Barbar', en: 'Barbarian', gorsel: 'barbar.jpg', karakterId: 'barbar', rol: 'on-saf',
    ozet: 'Filtresiz, enerjik ve sezgisine güvenen bir doğan var; lafı dolandırmadan doğrudan meselenin kalbine yürürsün.',
    guclu: ['Tereddüt edilen yerde cesaretle buzları kırar, harekete geçirici güç olursun.', 'Samimisin; maske takmaz, sevdiğin insanları tüm gücünle korursun.'],
    kor: ['Öfke veya heyecan anında sonuçları tartmadan hızlı tepki verebilirsin.', 'Uzun, yavaş ve aşırı kurallı süreçlerde sabrın çabuk tükenir.'],
    masaRol: 'Tıkanan sahneyi tek hamlede açan, korkusuz ve yüksek enerjili öncü.',
    altSiniflar: [
      { ad: 'Totem Savaşçısı', en: 'Path of the Totem Warrior', ozet: 'İçgüdünü koruyucu bir bilgelik ve derin sadakatle dengelersin.' },
      { ad: 'Vahşi Hiddet', en: 'Path of the Berserker', ozet: 'Engel tanımayan saf kararlılık ve yüksek tempo senin imzan.' },
    ],
  },
  kesis: {
    id: 'kesis', ad: 'Keşiş', en: 'Monk', gorsel: 'kesis.jpg', karakterId: 'kesis', rol: 'kesif',
    ozet: 'Dış gürültüyü kısıp öz-disiplin, denge ve sadeleşme üzerinden güç kazanan odaklı bir zihnin var.',
    guclu: ['Kriz anında duygusal tepkiyi kontrol edip berrak kalabilirsin.', 'Az eşya, az gürültü ve yüksek ustalıkla kendi çizgini korursun.'],
    kor: ['Duygularını fazla bastırıp başkalarına ulaşılmaz görünebilirsin.', 'Kendine karşı aşırı katı olup ufak hataları büyütme riskin var.'],
    masaRol: 'Hızlı, dengeli ve en dar alandan bile zarafetle sıyrılan disiplin ustası.',
    altSiniflar: [
      { ad: 'Açık El Yolu', en: 'Way of the Open Hand', ozet: 'İç dengeyi ve sade ustalığı doğrudan, açık bir duruşla yansıtırsın.' },
      { ad: 'Gölge Yolu', en: 'Way of Shadow', ozet: 'Sessiz gözlem, zamanlama ve görünmeden etki bırakma konusunda ustasın.' },
    ],
  },
  sihirbaz: {
    id: 'sihirbaz', ad: 'Sihirbaz', en: 'Sorcerer', gorsel: 'efsuncu.jpg', karakterId: 'efsuncu', rol: 'sosyal',
    ozet: 'Kitaplardan çok doğal sezgi, yaratıcı kıvılcım ve karizmayla yol alan özgün bir enerjin var.',
    guclu: ['Başkalarının saatlerce formüle ettiği şeyi bir anda hissedip yaratıcı çözüm çıkarırsın.', 'Kendine has bir tarzın var; girdiğin ortamda kolayca fark edilirsin.'],
    kor: ['Rutin ve tekrar gerektiren işlerde motivasyonun hızla dalgalanabilir.', 'Doğal yeteneğine fazla güvenip sıkıcı ama gerekli hazırlığı atlayabilirsin.'],
    masaRol: 'Beklenmedik anda parlayan, kuralı büküp oyunu çeviren yaratıcı kıvılcım.',
    altSiniflar: [
      { ad: 'Vahşi Büyü', en: 'Wild Magic', ozet: 'Spontane, sürprizlere açık ve kaostan yaratıcılık çıkaran bir ruhun var.' },
      { ad: 'Ejderha Kanı', en: 'Draconic Bloodline', ozet: 'Güçlü özgüven, karizma ve doğal otoriteyle sahneyi doldurursun.' },
    ],
  },
  buyubagli: {
    id: 'buyubagli', ad: 'Büyübağlı', en: 'Warlock', gorsel: 'kara-buyucu.jpg', karakterId: 'antlasmaci', rol: 'strateji',
    ozet: 'Büyük bir hedefin veya tutkunun peşinden alışılmadık yollarla giden, bedel ödemekten korkmayan kararlı bir zihnin var.',
    guclu: ['Herkesin yürüdüğü güvenli yol yerine yüksek kaldıraçlı, cesur anlaşmalar yaparsın.', 'Az ama çok etkili araçlara odaklanıp hedefine saplantılı bir netlikle yürürsün.'],
    kor: ['Hedef uğruna kısa yollara veya ağır bedelli tercihlere fazla kolay evet diyebilirsin.', 'İç dünyanı ve gerçek motivasyonlarını çoğu kişiden gizli tutarsın.'],
    masaRol: 'Karanlık veya karmaşık pazarlıkları yöneten, keskin odaklı stratejist.',
    altSiniflar: [
      { ad: 'Büyük Kadim', en: 'The Great Old One', ozet: 'Derin, gizemli ve sıradışı fikirlere çekilen keskin bir sezgin var.' },
      { ad: 'Şeytani Pazarlık', en: 'The Fiend', ozet: 'Hırslı, sonuç odaklı ve oyunun kurallarını kendi lehine çeviren bir kararlılığın var.' },
    ],
  },
};

export const SORULAR = [
  {
    id: 'kriz',
    baslik: 'Kritik bir işin ortasında ekip ikiye bölündü ve zaman daralıyor. İlk refleksin ne olur?',
    secenekler: [
      { metin: 'Tartışmayı kesip iki fikrin verisini masaya yazarım; en mantıklı olanı seçtiririm.', sinif: { buyucu: 3, kesis: 2, savasci: 1 }, duzen: 2, etik: 0, alt: 0 },
      { metin: 'İki tarafı da dinleyip ortak bir zemin kurarım; ekip dağılırsa kararın anlamı kalmaz.', sinif: { ozan: 3, rahip: 2, druid: 1 }, duzen: 0, etik: 2, alt: 0 },
      { metin: 'Vakit kaybetmem, sorumluluğu üstlenip en net adımı atarım; yolda düzeltiriz.', sinif: { savasci: 3, barbar: 2, paladin: 2 }, duzen: 1, etik: 1, alt: 1 },
      { metin: 'Herkesin gözden kaçırdığı üçüncü bir kestirme bulur, sessizce onu uygularım.', sinif: { duzenbaz: 3, buyubagli: 2, korucu: 1 }, duzen: -2, etik: -1, alt: 1 },
    ],
  },
  {
    id: 'kural',
    baslik: 'İş yerinde veya grupta açıkça mantıksız ama herkesin uyduğu bir kural var. Ne yaparsın?',
    secenekler: [
      { metin: 'Kuralı değiştirmek için resmi yolu zorlarım; sistemin düzgün işlemesi önemli.', sinif: { paladin: 3, buyucu: 2, savasci: 1 }, duzen: 3, etik: 1, alt: 0 },
      { metin: 'Kimseye zarar vermeden etrafından dolaşırım; önemli olan işin doğru yürümesi.', sinif: { duzenbaz: 3, ozan: 2, sihirbaz: 1 }, duzen: -2, etik: 1, alt: 1 },
      { metin: 'Açıkça itiraz eder, uymayacağımı söylerim; saçma kurallara boyun eğmek insanı çürütür.', sinif: { barbar: 3, sihirbaz: 2, druid: 1 }, duzen: -3, etik: 0, alt: 1 },
      { metin: 'Kuralın neden orada olduğunu ve kimin işine yaradığını çözerim; ona göre konum alırım.', sinif: { buyubagli: 3, korucu: 2, kesis: 1 }, duzen: 1, etik: -2, alt: 0 },
    ],
  },
  {
    id: 'hazirlik',
    baslik: 'Hiç bilmediğin bir şehre veya tamamen yeni bir projeye başlıyorsun. İlk günün nasıl geçer?',
    secenekler: [
      { metin: 'Haritayı, kaynakları ve olası riskleri önceden çıkarıp planımı oturturum.', sinif: { buyucu: 3, korucu: 2, savasci: 1 }, duzen: 2, etik: 0, alt: 0 },
      { metin: 'İnsanlarla tanışır, yerel dinamikleri ve kimin kiminle konuştuğunu çözerim.', sinif: { ozan: 3, duzenbaz: 2, rahip: 1 }, duzen: -1, etik: 1, alt: 0 },
      { metin: 'Fazla plan yapmam; içine girip doğaçlama akışta en iyi yolumu bulurum.', sinif: { sihirbaz: 3, barbar: 2, druid: 1 }, duzen: -2, etik: 0, alt: 1 },
      { metin: 'Sessizce çevreyi gözlemler, rutinimi kurar ve kimseye yük olmadan yerleşirim.', sinif: { kesis: 3, korucu: 2, druid: 2 }, duzen: 1, etik: 0, alt: 0 },
    ],
  },
  {
    id: 'sir',
    baslik: 'Grupta önemli birinin gizlediği, ortaya çıkarsa dengeleri sarsacak bir hatasını öğrendin.',
    secenekler: [
      { metin: 'Önce kendisiyle yüzleşip düzeltmesi için şans veririm; adalet gizlenerek sağlanmaz.', sinif: { paladin: 3, rahip: 2, savasci: 1 }, duzen: 2, etik: 2, alt: 0 },
      { metin: 'Bilgiyi şimdilik saklarım; erken konuşmak yerine doğru zamanı ve büyük resmi beklerim.', sinif: { buyubagli: 3, duzenbaz: 2, buyucu: 1 }, duzen: 0, etik: -2, alt: 0 },
      { metin: 'Kimin zarar göreceğine bakarım; masum biri eziliyorsa sonucu ne olursa olsun açıklarım.', sinif: { druid: 2, ozan: 2, barbar: 2, rahip: 1 }, duzen: -1, etik: 2, alt: 1 },
      { metin: 'Beni doğrudan ilgilendirmiyorsa taraf olmam; herkes kendi seçiminin sonucunu yaşar.', sinif: { kesis: 2, korucu: 3, sihirbaz: 1 }, duzen: 0, etik: -1, alt: 1 },
    ],
  },
  {
    id: 'tuketir',
    baslik: 'Günlük hayatta enerjini en hızlı tüketen şey hangisi?',
    secenekler: [
      { metin: 'Plansızlık, dağınıklık ve aynı hataların tekrar tekrar yapılması.', sinif: { buyucu: 2, savasci: 2, paladin: 2, kesis: 1 }, duzen: 2, etik: 0, alt: 0 },
      { metin: 'Katı kalıplar, mikro-yönetim ve kendi yolumu seçememek.', sinif: { sihirbaz: 3, barbar: 2, duzenbaz: 2 }, duzen: -2, etik: 0, alt: 1 },
      { metin: 'İnsanlar arasındaki soğukluk, samimiyetsizlik veya anlamsız çatışmalar.', sinif: { rahip: 3, ozan: 2, druid: 2 }, duzen: 0, etik: 2, alt: 0 },
      { metin: 'Yüzeysel kalabalıklar, gereksiz gürültü ve kimsenin somut sonuç üretmemesi.', sinif: { korucu: 3, buyubagli: 2, kesis: 2 }, duzen: 1, etik: -1, alt: 1 },
    ],
  },
  {
    id: 'ikna',
    baslik: 'İnatçı birini senin fikrine ikna etmen gerekiyor. Hangi yolu seçersin?',
    secenekler: [
      { metin: 'Kanıt, örnek ve adım adım mantık kurarım; veriler kendi adına konuşur.', sinif: { buyucu: 3, korucu: 1, kesis: 1 }, duzen: 2, etik: 0, alt: 0 },
      { metin: 'Onun neye değer verdiğini yakalayıp fikrimi onun hikâyesinin parçası yaparım.', sinif: { ozan: 3, sihirbaz: 2, rahip: 1 }, duzen: -1, etik: 1, alt: 0 },
      { metin: 'Kazan-kazan bir pazarlık kurarım; karşılığında ne alacağını net gösterirsen herkes ikna olur.', sinif: { buyubagli: 3, duzenbaz: 2, savasci: 1 }, duzen: 1, etik: -2, alt: 1 },
      { metin: 'Uzun ikna turlarına girmem; kendi yapıp sonucu gösteririm, gören zaten gelir.', sinif: { savasci: 2, barbar: 2, paladin: 2, druid: 1 }, duzen: 0, etik: 1, alt: 1 },
    ],
  },
  {
    id: 'odul',
    baslik: 'Zorlu bir işi bitirdiniz ama ödül/takdir herkesi tatmin etmeye yetmiyor. Nasıl davranırsın?',
    secenekler: [
      { metin: 'En çok emeği verene ve en çok ihtiyacı olana öncelik veririm; gerekirse kendi payımdan kısarım.', sinif: { rahip: 3, paladin: 2, druid: 2 }, duzen: 1, etik: 3, alt: 0 },
      { metin: 'Baştan konulan anlaşma neyse harfiyen o uygulanır; kimseye ayrıcalık tanınmaz.', sinif: { savasci: 2, kesis: 2, buyucu: 2 }, duzen: 3, etik: 0, alt: 0 },
      { metin: 'Kendi payımı net alırım, gerisini ekibin geri kalanı aralarında çözsün.', sinif: { duzenbaz: 2, buyubagli: 3, barbar: 1 }, duzen: -1, etik: -2, alt: 1 },
      { metin: 'Ödülü bir sonraki daha büyük fırsata yatıracak yaratıcı bir paylaşım öneririm.', sinif: { ozan: 2, sihirbaz: 2, korucu: 2 }, duzen: -1, etik: 1, alt: 1 },
    ],
  },
  {
    id: 'hata',
    baslik: 'Önemli bir konuda fena halde yanıldın. Ertesi sabah ilk ne yaparsın?',
    secenekler: [
      { metin: 'Açıkça sorumluluğu alır, hasarı onarmak için somut telafi planı çıkarırım.', sinif: { paladin: 3, savasci: 2, rahip: 2 }, duzen: 2, etik: 2, alt: 0 },
      { metin: 'Neden yanıldığımı soğukkanlılıkla analiz edip sistemimi güncellerim; bir daha olmaz.', sinif: { buyucu: 2, kesis: 3, korucu: 2 }, duzen: 2, etik: 0, alt: 0 },
      { metin: 'Hemen yeni bir açı bulup durumu fırsata çevirmeye çalışırım; geçmişe takılmam.', sinif: { sihirbaz: 3, ozan: 2, duzenbaz: 2 }, duzen: -2, etik: 0, alt: 1 },
      { metin: 'Kimseye zayıflık göstermeden sessizce toparlar, kaybı başka yerden çıkarırım.', sinif: { buyubagli: 3, barbar: 2, duzenbaz: 1 }, duzen: -1, etik: -2, alt: 1 },
    ],
  },
  {
    id: 'grup',
    baslik: 'Yeni bir arkadaş grubuna veya masaya katıldığında 1 ay sonra seni nasıl tanımlarlar?',
    secenekler: [
      { metin: 'Ortamı canlandıran, herkesi konuşturan ve hiç beklenmedik fikirler getiren kişi.', sinif: { ozan: 3, sihirbaz: 3 }, duzen: -1, etik: 1, alt: 1 },
      { metin: 'Az konuşan ama konuştuğunda nokta atışı yapan, gözlemci ve sakin kişi.', sinif: { korucu: 2, kesis: 2, druid: 3, buyucu: 1 }, duzen: 1, etik: 0, alt: 0 },
      { metin: 'Zor an geldiğinde ilk aranan, güvenilir ve sırtını yaslayabileceğin kişi.', sinif: { rahip: 2, paladin: 2, savasci: 3 }, duzen: 2, etik: 2, alt: 0 },
      { metin: 'Kendi kurallarıyla yaşayan, kestirmesi zor ama çok etkili kişi.', sinif: { duzenbaz: 2, buyubagli: 2, barbar: 3 }, duzen: -2, etik: -1, alt: 1 },
    ],
  },
  {
    id: 'guc',
    baslik: 'Eline bir anda ciddi bir imkân veya yetki geçse ilk olarak neye harcarsın?',
    secenekler: [
      { metin: 'Sevdiklerimin ve topluluğumun uzun vadede güvende olacağı kalıcı bir yapı kurarım.', sinif: { paladin: 2, rahip: 3, druid: 2 }, duzen: 2, etik: 3, alt: 0 },
      { metin: 'Kimseye muhtaç olmadan istediğim gibi yaşayıp keşfedebileceğim mutlak özgürlük.', sinif: { korucu: 2, duzenbaz: 2, sihirbaz: 2, barbar: 2 }, duzen: -2, etik: 0, alt: 1 },
      { metin: 'Normalde ulaşamayacağım bilgiye, ustalığa ve daha büyük bir etki alanına erişirim.', sinif: { buyucu: 3, buyubagli: 3, kesis: 1 }, duzen: 1, etik: -1, alt: 0 },
      { metin: 'İnsanları bir araya getiren, iz bırakan unutulmaz bir proje veya eser çıkarırım.', sinif: { ozan: 3, savasci: 1, sihirbaz: 1 }, duzen: 0, etik: 1, alt: 1 },
    ],
  },
];

export function sonucHesapla(cevaplar) {
  const sinifPuan = Object.fromEntries(Object.keys(SINIFLAR).map((k) => [k, 0]));
  let duzen = 0;
  let etik = 0;
  let alt0 = 0;
  let alt1 = 0;

  SORULAR.forEach((soru, i) => {
    const idx = cevaplar[i];
    const sec = soru.secenekler[idx];
    if (!sec) return;
    for (const [k, v] of Object.entries(sec.sinif || {})) {
      if (k in sinifPuan) sinifPuan[k] += v;
    }
    duzen += sec.duzen || 0;
    etik += sec.etik || 0;
    if (sec.alt === 0) alt0++;
    else alt1++;
  });

  const sirali = Object.entries(sinifPuan).sort((a, b) => b[1] - a[1]);
  const sinif = SINIFLAR[sirali[0][0]];
  const ikinciSinif = SINIFLAR[sirali[1][0]];
  const altIdx = alt1 > alt0 ? 1 : 0;
  const altSinif = sinif.altSiniflar[altIdx];

  const dKod = duzen >= 4 ? 'l' : duzen <= -4 ? 'c' : 'n';
  const eKod = etik >= 4 ? 'g' : etik <= -3 ? 'e' : 'n';
  const aKod = dKod === 'n' && eKod === 'n' ? 'tn' : dKod + eKod;
  const alignment = ALIGNMENTLAR[aKod] || ALIGNMENTLAR.tn;

  return {
    sinif,
    ikinciSinif,
    altSinif,
    altIdx,
    alignment,
    duzenPuan: duzen,
    etikPuan: etik,
    kod: `${sinif.id}-${altIdx}-${alignment.kod}`,
  };
}

export function kodCoz(kod) {
  const m = String(kod || '').trim().toLowerCase().match(/^([a-z]+)-([01])-([a-z]{2})$/);
  if (!m) return null;
  const sinif = SINIFLAR[m[1]];
  const alignment = ALIGNMENTLAR[m[3]];
  if (!sinif || !alignment) return null;
  const altIdx = Number(m[2]);
  return { sinif, altSinif: sinif.altSiniflar[altIdx], altIdx, alignment, kod: m[0] };
}

export function uyumHesapla(ben, arkadas) {
  if (!ben || !arkadas) return null;
  const ayniSinif = ben.sinif.id === arkadas.sinif.id;
  const ayniRol = ben.sinif.rol === arkadas.sinif.rol;
  const dFark = Math.abs(ben.alignment.d - arkadas.alignment.d);
  const eFark = Math.abs(ben.alignment.e - arkadas.alignment.e);

  let etiket = 'Dengeli Parti İkilisi';
  if (ayniSinif && dFark === 0 && eFark === 0) etiket = 'Ayna İkizler';
  else if (!ayniRol && eFark <= 1) etiket = 'Tamamlayıcı Parti';
  else if (dFark === 2 && eFark <= 1) etiket = 'Düzen & Kaos Dinamiği';
  else if (eFark === 2) etiket = 'Keskin Gerilim İkilisi';
  else if (ayniRol) etiket = 'Aynı Cephenin Ortakları';

  const anlasma = ayniSinif
    ? `İkiniz de ${ben.sinif.ad} çizgisindesiniz; birbirinizin reflekslerini uzun uzun açıklamadan anlıyorsunuz.`
    : eFark === 0
      ? `Etik eksende (${ben.alignment.ad.split(' ')[1] || 'Dengeli'}) aynı taraftasınız; neyin önemli olduğu konusunda temelde aynı yere bakıyorsunuz.`
      : `Farklı bakış açılarına sahip olmanıza rağmen (${ben.sinif.ad} + ${arkadas.sinif.ad}) birbirinizin görmediği detayları yakalayabiliyorsunuz.`;

  const tamamlama = !ayniRol
    ? `${ben.sinif.ad} (${ben.altSinif.ad}) ile ${arkadas.sinif.ad} (${arkadas.altSinif.ad}) farklı roller üstleniyor: biri planı veya etkileşimi taşırken diğeri boşluğu kapatıyor.`
    : `İkiniz de benzer bir güç alanındasınız; iş bölümü yaptığınızda aynı hedefe çift hızla yüklenebilirsiniz.`;

  const surtusme = dFark === 2
    ? `Biri kurallı ve sistemli (${ben.alignment.d > arkadas.alignment.d ? ben.alignment.ad : arkadas.alignment.ad}), diğeri özgür ve doğaçlama (${ben.alignment.d < arkadas.alignment.d ? ben.alignment.ad : arkadas.alignment.ad}): karar alma hızında birbirinizi zorlayabilirsiniz.`
    : eFark === 2
      ? `Motivasyon farkı yüksek: biriniz önceliği ilke ve faydaya, diğeriniz pragmatik sonuca koyuyor; ortak projede sınırları baştan konuşmak iyi olur.`
      : ayniSinif
        ? `Aynı kör noktaları paylaşma riskiniz var; dışarıdan üçüncü bir bakış açısı ikinize de iyi gelir.`
        : `Zaman zaman yöntem farkı yaşasanız da kimin hangi adımı üstleneceği netleştiğinde çok verimli çalışırsınız.`;

  return { etiket, anlasma, tamamlama, surtusme };
}

export function paylasimMetni(sonuc, url) {
  return [
    `D&D Kişilik Testi sonucum: **${sonuc.alignment.ad} — ${sonuc.sinif.ad} (${sonuc.altSinif.ad})**`,
    `İkinci yatkınlık: ${sonuc.ikinciSinif.ad}`,
    `Senin sınıfın ne? Testi çöz, uyumumuzu karşılaştıralım: ${url}`,
  ].join('\n');
}

export function aiPromptUret(sonuc) {
  return [
    `Bir D&D 5e kişilik analizinde sonucum şu çıktı:`,
    `- Sınıf: ${sonuc.sinif.ad} (${sonuc.sinif.en})`,
    `- Alt Sınıf: ${sonuc.altSinif.ad} (${sonuc.altSinif.en})`,
    `- Alignment: ${sonuc.alignment.ad} (${sonuc.alignment.en})`,
    `- İkinci yatkınlık: ${sonuc.ikinciSinif.ad}`,
    ``,
    `Bu arketipi bir psikolojik/davranışsal çerçeve olarak kullan. Klişe övgü yapmadan:`,
    `1) Bu kombinasyonun gerçek hayatta en sık düştüğü 3 kör noktayı söyle,`,
    `2) Karar verirken ve stres altındayken nasıl davrandığımı analiz et,`,
    `3) Ardından bana şu an yaşadığım bir sorunu sormamı bekle ve bu karakter profiline özel pratik bir strateji öner.`,
  ].join('\n');
}
