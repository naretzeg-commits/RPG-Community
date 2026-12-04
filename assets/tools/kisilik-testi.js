// D&D 5e Sınıf + Alt Sınıf + Alignment Kişilik Testi (10 senaryo, çok eksenli puanlama, arkadaş uyumu).

export const ALIGNMENTLAR = {
  lg: { kod: 'lg', ad: 'Yasal İyi', en: 'Lawful Good', d: 1, e: 1, ozet: 'İlkeler, sözler ve adil sistemler üzerinden iyilik üretirsin. Güvenilirliğin en büyük gücün; kuralların ruhunu korumaya çalışırsın.' },
  ng: { kod: 'ng', ad: 'Nötr İyi', en: 'Neutral Good', d: 0, e: 1, ozet: 'Kurala da başkaldırıya da körü körüne bağlanmazsın; o an insanlara gerçekten ne fayda sağlıyorsa onu seçersin.' },
  cg: { kod: 'cg', ad: 'Kaotik İyi', en: 'Chaotic Good', d: -1, e: 1, ozet: 'Vicdanın her yönetmelikten önce gelir. Haksız bir düzeni esnetmekten veya bozmaktan çekinmez, özgürlük ve samimiyetle hareket edersin.' },
  ln: { kod: 'ln', ad: 'Yasal Nötr', en: 'Lawful Neutral', d: 1, e: 0, ozet: 'Tutarlılık, düzen ve pragmatik standartlar senin pusulan. Kişisel duygular yerine net kurallarla karar verirsin.' },
  tn: { kod: 'tn', ad: 'Gerçek Nötr', en: 'True Neutral', d: 0, e: 0, ozet: 'Pragmatik, gözlemci ve dengelisin. Aşırılıklardan uzak durur, taraf tutmadan önce büyük resmi ve faydayı tartarsın.' },
  cn: { kod: 'cn', ad: 'Kaotik Nötr', en: 'Chaotic Neutral', d: -1, e: 0, ozet: 'Özerkliğin ve merakın her şeyin önünde. Kalıplara sıkışmayı sevmez, pratik ve özgür bir çizgide kendi yolunu çizersin.' },
  le: { kod: 'le', ad: 'Yasal Kötü', en: 'Lawful Evil', d: 1, e: -1, ozet: 'Sistemin kurallarını ve hiyerarşiyi acımasızca kendi gücüne kaldıraç yaparsın. Disiplinli, hesaplı ve kontrol odaklısın.' },
  ne: { kod: 'ne', ad: 'Nötr Kötü', en: 'Neutral Evil', d: 0, e: -1, ozet: 'Kendi çıkarın ve hedefin her şeyden önce gelir. Kurala da kaosa da bağlı kalmadan, başkasının zararını umursamadan en kestirme kazanca gidersin.' },
  ce: { kod: 'ce', ad: 'Kaotik Kötü', en: 'Chaotic Evil', d: -1, e: -1, ozet: 'Düzeni yıkmaktan, sınırları zorlamaktan ve öngörülemez yıkıcı hamlelerle üstünlük kurmaktan çekinmezsin.' },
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
    id: 'han',
    sahne: 'Sahne 1 · Kış Hanı',
    gorsel: '../../img/sahne/kis-hani.jpg',
    baslik: 'Fırtınalı bir gecede handasın. Yan masada bir muhafız, yorgun bir kuryenin mühürlü çantasını zorla almaya çalışıyor.',
    secenekler: [
      { metin: 'Araya girip muhafızın yetki belgesini sorarım; kurallar herkes için geçerlidir.', tepki: 'Muhafız soğukkanlı tonun karşısında irkildi ve geri adım attı. Han sessizleşti.', sinif: { paladin: 3, buyucu: 2, savasci: 1 }, duzen: 3, etik: 2, alt: 0 },
      { metin: 'Gürültü çıkarmadan sandalyemi kaydırır, muhafızın dengesini bozup kuryeye kapıyı açarım.', tepki: 'Bir kargaşa, bir kayboluş. Kurye karanlığa karıştı, kimse senin yaptığını kanıtlayamadı.', sinif: { duzenbaz: 3, ozan: 2, sihirbaz: 1 }, duzen: -2, etik: 1, alt: 1 },
      { metin: 'Yüksek sesle herkesin duyacağı bir şaka patlatıp dikkatleri dağıtır, ortamı yumuşatırım.', tepki: 'Bütün salon güldü; muhafız rezil olmamak için masadan kalkıp uzaklaştı.', sinif: { ozan: 3, rahip: 2, sihirbaz: 1 }, duzen: -1, etik: 2, alt: 0 },
      { metin: 'Karışmam; çantanın içinde ne olduğunu ve kimin kime borçlu olduğunu sessizce izlerim.', tepki: 'Kurye yakalandı ama muhafızın düşürdüğü gizli mührü sadece sen fark ettin.', sinif: { buyubagli: 3, korucu: 2, kesis: 1 }, duzen: 1, etik: -2, alt: 0 },
    ],
  },
  {
    id: 'kopru',
    sahne: 'Sahne 2 · Sisli Köprü',
    gorsel: '../../img/sahne/pf2e-kopru.jpg',
    baslik: 'Kervan dar bir taş köprüde tıkandı. Önde iki grup birbirine bağırıyor, arkadan fırtına yaklaşıyor.',
    secenekler: [
      { metin: 'Öne yürüyüp kimin önce geçeceğini net bir sıraya bağlarım; tartışma bitmeden yol açılmaz.', tepki: 'Sert ama adil tonunla iki taraf da sıraya girdi; kervan fırtınadan önce geçti.', sinif: { savasci: 3, paladin: 2, buyucu: 1 }, duzen: 2, etik: 1, alt: 0 },
      { metin: 'Köprünün altındaki eski taş geçidi kontrol ederim; herkes bağırırken yan yolu bulurum.', tepki: 'Kimsenin bilmediği geçitten kuru ve sessizce karşıya geçtin.', sinif: { korucu: 3, duzenbaz: 2, druid: 2 }, duzen: -1, etik: 0, alt: 1 },
      { metin: 'Atımı öne sürüp gürültüyü yararım; biri cesaret etmezse sabaha kadar beklerler.', tepki: 'Kalabalık refleksle ikiye ayrıldı. Bazen tek hamle on tartışmadan etkilidir.', sinif: { barbar: 3, savasci: 2, sihirbaz: 1 }, duzen: -2, etik: 0, alt: 1 },
      { metin: 'Kriz anını fırsata çeviririm: acelesi olan tüccara geçiş önceliği karşılığında anlaşma teklif ederim.', tepki: 'Tüccar el sıkıştı; köprüden hem ilk geçen hem de kazançlı çıkan sen oldun.', sinif: { buyubagli: 3, duzenbaz: 2, ozan: 1 }, duzen: 0, etik: -2, alt: 1 },
    ],
  },
  {
    id: 'muhur',
    sahne: 'Sahne 3 · Kayıp Mühür',
    gorsel: '../../img/sahne/kayip-muhur.jpg',
    baslik: 'Eski bir kütüphanede yasaklanmış bir harita buldun. İçinde hem büyük bir hazine hem de şehrin kirli bir sırrı var.',
    secenekler: [
      { metin: 'Haritayı tek tek inceler, notlar alır ve her riski hesaplamadan kimseye göstermem.', tepki: 'Gece boyunca satır aralarındaki şifreyi çözdün; artık herkesten üç adım öndesin.', sinif: { buyucu: 3, kesis: 2, korucu: 1 }, duzen: 2, etik: 0, alt: 0 },
      { metin: 'Sırrı doğrudan hak sahiplerine ve halka duyururum; karanlıkta kalan gerçek büyür.', tepki: 'Şehir çalkalandı, birkaç güçlü düşman kazandın ama vicdanın tertemiz.', sinif: { paladin: 3, ozan: 2, rahip: 2 }, duzen: 1, etik: 3, alt: 0 },
      { metin: 'Haritayı saklarım; doğru güce sahip olanla masaya oturmak için bundan iyi koz olmaz.', tepki: 'Mühür cebinde. Artık kuralları başkası değil, senin pazarlığın belirleyecek.', sinif: { buyubagli: 3, duzenbaz: 3 }, duzen: 1, etik: -2, alt: 1 },
      { metin: 'Ayrıntılara boğulmam; haritayı katlayıp hemen yola çıkarım, gerisini sahada görürüm.', tepki: 'Şafak sökmeden yola koyuldun. En iyi hikâyeler plansız başlar.', sinif: { sihirbaz: 3, barbar: 2, korucu: 1 }, duzen: -3, etik: 0, alt: 1 },
    ],
  },
  {
    id: 'fener',
    sahne: 'Sahne 4 · Gece Nöbeti',
    gorsel: '../../img/sahne/cthulhu-fener.jpg',
    baslik: 'Gece nöbetinde kampın dışında yaralı, yabancı bir izci gördün. Ekibin uyuyor; yabancı elinde bir bıçak tutuyor ama titriyor.',
    secenekler: [
      { metin: 'Silahını indirmesini isteyip yarasını sararım; korkmuş birine saldırmak çözüm değil.', tepki: 'Yabancı bıçağı bıraktı ve sana bölgedeki pusuyu anlattı. Güven güven doğurdu.', sinif: { rahip: 3, druid: 2, paladin: 1 }, duzen: 1, etik: 3, alt: 0 },
      { metin: 'Mesafemi koruyup nefesini, bakışını ve izlerini okurum; tek yanlış hamlede hazırım.', tepki: 'Soğukkanlı duruşun onu sakinleştirdi. Ne saldırdın ne de açığını verdin.', sinif: { kesis: 3, korucu: 3, savasci: 1 }, duzen: 1, etik: 0, alt: 0 },
      { metin: 'Ekibi uyandırır, yabancıyı kontrol altına almadan tek kelimeye inanmam.', tepki: 'Kamp güvende kaldı. Tedbir bazen sert görünür ama ekibi hayatta tutar.', sinif: { savasci: 3, paladin: 2, buyucu: 1 }, duzen: 3, etik: 0, alt: 0 },
      { metin: 'Karanlıktan arkasına dolanır, bıçağını düşürdükten sonra kim olduğunu sorarım.', tepki: 'Ne olduğunu anlamadan silahsız kaldı. Kontrol tamamen sende.', sinif: { duzenbaz: 3, barbar: 2, buyubagli: 1 }, duzen: -2, etik: -1, alt: 1 },
    ],
  },
  {
    id: 'galata',
    sahne: 'Sahne 5 · Lonca Pazarlığı',
    gorsel: '../../img/sahne/fate-galata.jpg',
    baslik: 'Şehir loncası, grubunun geçmesi için haksız derecede yüksek bir geçiş vergisi istiyor. İnatçı başkan masada oturuyor.',
    secenekler: [
      { metin: 'Lonca tüzüğündeki eski bir maddeyi çıkarıp masaya koyarım; kendi kurallarıyla yenerim.', tepki: 'Başkanın yüzü düştü; tüzüğe itiraz edemedi ve vergiyi yarıya indirdi.', sinif: { buyucu: 3, paladin: 2, kesis: 1 }, duzen: 3, etik: 0, alt: 0 },
      { metin: 'Başkanın kibirini okşar, ona şehirde ün kazandıracak bir hikâye ve ittifak sunarım.', tepki: 'On dakika sonra başkan kadeh kaldırıyor, geçiş iznini kendi eliyle imzalıyordu.', sinif: { ozan: 3, sihirbaz: 3 }, duzen: -1, etik: 1, alt: 0 },
      { metin: 'Vergiyi hiç ödemem; gece liman duvarından sessizce geçip loncayı boşa düşürürüm.', tepki: 'Sabah lonca boş rıhtıma baktı. Sen çoktan açık denizdeydin.', sinif: { duzenbaz: 3, korucu: 2, barbar: 1 }, duzen: -3, etik: 0, alt: 1 },
      { metin: 'Başkanla kapalı kapı ardında özel bir anlaşma yaparım; küçük bir iyilik karşılığı tam yetki.', tepki: 'Herkes vergi öderken sana özel mühür verildi. Güç, doğru kapıyı çalana açılır.', sinif: { buyubagli: 3, duzenbaz: 1, savasci: 1 }, duzen: 1, etik: -2, alt: 1 },
    ],
  },
  {
    id: 'bozkir',
    sahne: 'Sahne 6 · Antik Sütunlar',
    gorsel: '../../img/sanat/yusufacar-yaratilis-sutunlari.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Erzak azaldı. Önünde iki yol var: uzun ama güvenli kervan yolu, ya da kısa ama kimsenin girmediği antik vadi.',
    secenekler: [
      { metin: 'Güvenli kervan yolunu seçerim; ekibin canını bir kısayol uğruna kumara atmam.', tepki: 'Yol uzadı ama kimsenin burnu kanamadı. İstikrar her zaman kazandırır.', sinif: { rahip: 2, paladin: 2, savasci: 2, kesis: 1 }, duzen: 2, etik: 2, alt: 0 },
      { metin: 'Vadideki izleri, rüzgârı ve kuşların yönünü okuyup tehlikeyi tartarak kısa yola girerim.', tepki: 'Doğayı doğru okudun; iki gün kazandınız ve gizli bir su kaynağı buldunuz.', sinif: { druid: 3, korucu: 3 }, duzen: 0, etik: 1, alt: 0 },
      { metin: 'Antik vadiye girerim! Bilinmeyenin içinde ne olduğunu görmeden içim rahat etmez.', tepki: 'Vadi tuhaf fısıltılarla doluydu ama hiç kimsenin görmediği bir kalıntı keşfettin.', sinif: { sihirbaz: 3, barbar: 2, ozan: 2 }, duzen: -3, etik: 0, alt: 1 },
      { metin: 'Hangi yolun sonunda daha büyük ödül ve kaldıraç varsa riski göze alıp oraya yürürüm.', tepki: 'Zorlu bir tırmanıştı ama vadinin kalbindeki nadir parçayı sen aldın.', sinif: { buyubagli: 3, buyucu: 2, duzenbaz: 1 }, duzen: 0, etik: -1, alt: 1 },
    ],
  },
  {
    id: 'zindan',
    sahne: 'Sahne 7 · Şeytan Geçidi',
    gorsel: '../../img/sanat/yusufacar-devil-passage.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Yeraltı odasında ağır bir kapı kapandı ve içerideki hava azalıyor. Duvarda karmaşık rünler, ortada ise çatlak bir sütun var.',
    secenekler: [
      { metin: 'Paniklemeden rünlerin mantığını çözer, kilidi doğru sırayla açarım.', tepki: 'Üçüncü ründe mekanizma tıkırdadı ve kapı tek çizik olmadan açıldı.', sinif: { buyucu: 3, kesis: 2, rahip: 1 }, duzen: 2, etik: 0, alt: 0 },
      { metin: 'Zaman yok — çatlak sütuna tüm gücümle yüklenip çıkış yolunu kendim açarım!', tepki: 'Taşlar gürültüyle yarıldı, temiz hava içeri doldu. Ham cesaret işi bitirdi.', sinif: { barbar: 3, savasci: 3 }, duzen: -2, etik: 1, alt: 1 },
      { metin: 'Kilidin mekanik menteşesini inceleyip bıçağımla pimi yerinden sökerim.', tepki: 'Büyülü rünleri hiç tetiklemeden kapıyı sessizce araladın.', sinif: { duzenbaz: 3, korucu: 2 }, duzen: -1, etik: 0, alt: 1 },
      { metin: 'Odadaki enerjiyi hissedip içgüdüsel bir kıvılcımla rünleri kendi lehime çeviririm.', tepki: 'Rünler parladı ve kapı senin ritmine uyarak ardına kadar açıldı.', sinif: { sihirbaz: 3, druid: 2, buyubagli: 2 }, duzen: -1, etik: 0, alt: 0 },
    ],
  },
  {
    id: 'kizkalesi',
    sahne: 'Sahne 8 · İhanet',
    gorsel: '../../img/sahne/kizkalesi.jpg',
    baslik: 'Günlerdir güvendiğin rehberin, rakip gruba bilgi sattığını yakaladın. Şimdi karşında diz çökmüş, ailesini kurtarmak için yaptığını söylüyor.',
    secenekler: [
      { metin: 'Onu affeder, ailesini kurtarmak için birlikte bir plan kurarım; kin yeni ihanet doğurur.', tepki: 'Rehber gözyaşları içinde taraf değiştirdi ve sana rakibin tüm planını verdi.', sinif: { rahip: 3, ozan: 2, druid: 2 }, duzen: 0, etik: 3, alt: 0 },
      { metin: 'Sebebini anlarım ama güven kırıldı; adil bir bedel ödeyip yoldan ayrılması gerekir.', tepki: 'Ne acımasız ne de saf davrandın. Sınırların netliği herkese güven verdi.', sinif: { paladin: 3, kesis: 2, savasci: 2 }, duzen: 3, etik: 1, alt: 0 },
      { metin: 'Onu serbest bırakmam — aksine rakibe yanlış bilgi göndermesi için kendi kozum yaparım.', tepki: 'İhaneti kendi stratejine çevirdin. Rakip hiç beklemediği bir tuzağa yürüdü.', sinif: { buyubagli: 3, duzenbaz: 3, buyucu: 1 }, duzen: 1, etik: -2, alt: 1 },
      { metin: 'Öfkemi saklamam; bir kez ihanet edene ikinci şans verilmez, anında kovarım.', tepki: 'Kısa ve net. Kimse bir daha senin arkandan iş çevirmeye cesaret edemeyecek.', sinif: { barbar: 3, korucu: 2, paladin: 1 }, duzen: -1, etik: -1, alt: 1 },
    ],
  },
  {
    id: 'hazine',
    sahne: 'Sahne 9 · Ganimet Masası',
    gorsel: '../../img/hazine-sandik.jpg',
    baslik: 'Macera bitti, sandık açıldı. İçinde çok güçlü tek bir tılsım ve herkese yetecek kadar altın var. Tılsımı kimin alacağı belirsiz.',
    secenekler: [
      { metin: 'Tılsımı en çok fayda üretecek kişiye veririm; ekip güçlenirse hepimiz kazanırız.', tepki: 'Fedakârlığın masadaki tüm gerginliği bitirdi; ekip sana sonsuz güvendi.', sinif: { rahip: 3, paladin: 2, druid: 2 }, duzen: 1, etik: 3, alt: 0 },
      { metin: 'Baştan konuştuğumuz kural neyse o: adil bir kura veya açık oylama yapılır.', tepki: 'Kimsenin itiraz edemediği şeffaf bir paylaşım oldu.', sinif: { savasci: 2, kesis: 3, buyucu: 2 }, duzen: 3, etik: 0, alt: 0 },
      { metin: 'Tılsımın gizli etkilerini herkesten iyi ben yönetirim; sorumluluğu üstlenip kendime isterim.', tepki: 'İkna edici duruşunla tılsım sende kaldı; güç doğru elde işe yarar.', sinif: { buyubagli: 3, sihirbaz: 2, buyucu: 2 }, duzen: 0, etik: -2, alt: 1 },
      { metin: 'Tılsımı satıp parasıyla hepimize özel ekipman ve yeni bir üs kurmayı öneririm.', tepki: 'Herkesin gözü parladı; tek bir eşya yerine bütün ekibi büyüten bir hamle oldu.', sinif: { ozan: 3, duzenbaz: 2, korucu: 2 }, duzen: -1, etik: 1, alt: 1 },
    ],
  },
  {
    id: 'beyoglu',
    sahne: 'Sahne 10 · Kuzey Kalesi',
    gorsel: '../../img/sanat/yusufacar-vampir-kalesi.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Şehir seni kahraman ilan etti ve mecliste kalıcı bir koltuk teklif etti. Yarın sabah nasıl uyanmak istersin?',
    secenekler: [
      { metin: 'Koltuğu kabul ederim; adil ve kalıcı bir düzen kurmak için içeriden çalışmak gerekir.', tepki: 'Şehrin yeni omurgası sensin. Sözün artık yasaya dönüşüyor.', sinif: { paladin: 3, rahip: 2, savasci: 2 }, duzen: 3, etik: 2, alt: 0 },
      { metin: 'Teşekkür edip reddederim; yeni ufuklar, özgürlük ve keşif beni bekliyor.', tepki: 'Sabah sisinde sırt çantanla yola çıktın. Hiçbir koltuk özgürlüğün yerini tutmaz.', sinif: { korucu: 3, druid: 3, barbar: 2, duzenbaz: 1 }, duzen: -3, etik: 1, alt: 1 },
      { metin: 'Koltuğu değil, şehrin gizli arşivlerine ve yüksek konseyine erişim hakkını isterim.', tepki: 'Sahne ışığı başkalarının olsun; asıl güç ve bilgi artık senin elinde.', sinif: { buyucu: 3, buyubagli: 3, kesis: 2 }, duzen: 1, etik: -1, alt: 0 },
      { metin: 'Meclisi kutlamaya çeviririm; insanları bir araya getiren yeni bir lonca ve hikâye başlatırım.', tepki: 'Adın yıllarca şarkılarda ve masalarda dolaşacak.', sinif: { ozan: 3, sihirbaz: 3 }, duzen: -1, etik: 1, alt: 1 },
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
