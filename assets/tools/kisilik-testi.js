// D&D 5e Sınıf, Alt Sınıf, Parti Rolü ve Yönelim Kişilik Testi
// 18 somut masaüstü ikilemi, 6 eksenli vektör kosinüs benzerliği + ağırlıklı sınıf puanı,
// 2D Düzen–Kaos & İyilik–Bencillik yönelim modeli ve arkadaş uyumu.

export const EKSENLER = [
  { id: 'cephe', ad: 'Cephe', kisa: 'Cephe', aciklama: 'Baskıyı doğrudan göğüsleme, ön safta çatışmayı karşılama.' },
  { id: 'taktik', ad: 'Analiz', kisa: 'Analiz', aciklama: 'Önceden plan kurma, kural ve sistem açıklarını hesaplama.' },
  { id: 'gizlilik', ad: 'Sızma', kisa: 'Sızma', aciklama: 'Gözlem, görünmeden manevra yapma ve yan yoldan bitirme.' },
  { id: 'etki', ad: 'Söz', kisa: 'Söz', aciklama: 'Pazarlık, ikna, masa nabzını ve karşındakinin niyetini yönetme.' },
  { id: 'destek', ad: 'Koruma', kisa: 'Koruma', aciklama: 'Partiyi ayakta tutma, iyileştirme ve hasarı başkasına gelmeden kesme.' },
  { id: 'dogaclama', ad: 'Sezgi', kisa: 'Sezgi', aciklama: 'İçgüdü, doğa/akış okuma ve plan bozulduğunda anlık yaratıcı hamle.' },
];

export const ROLLER = {
  'on-saf': { id: 'on-saf', ad: 'Ön Saf', aciklama: 'Teması keser, alanı tutar, ekibin arkasında rahat nefes almasını sağlar.' },
  strateji: { id: 'strateji', ad: 'Strateji & Kontrol', aciklama: 'Sahayı okur, kaynakları yönetir ve tek hamleyle çatışmanın şartlarını değiştirir.' },
  destek: { id: 'destek', ad: 'Destek & Dayanıklılık', aciklama: 'Hataları telafi eder, ekibi oyunda tutar, uzun yürüyüşün omurgasını kurar.' },
  kesif: { id: 'kesif', ad: 'Keşif & İnce İş', aciklama: 'Tehlikeyi önceden görür, kilitleri ve açıkları çözer, temiz çıkış bulur.' },
  sosyal: { id: 'sosyal', ad: 'Sosyal & Katalizör', aciklama: 'Kilitli kapıları kılıç yerine sözle açar, masanın temposunu ve moralini belirler.' },
};

export const YONELIMLER = {
  lg: {
    kod: 'lg', ad: 'Kuralcı İyi', en: 'Lawful Good', d: 1, e: 1,
    ozet: 'Verdiğin sözü ve adil prosedürü koruyarak iyilik üretirsin. Kuralları körü körüne değil, savunmasızı koruduğu sürece savunursun.',
  },
  ng: {
    kod: 'ng', ad: 'Nötr İyi', en: 'Neutral Good', d: 0, e: 1,
    ozet: 'Yöntem takıntın yok; o an kimin canı yanıyorsa önce onu kurtarırsın. Kural işe yarıyorsa uyarsın, engelliyorsa yanından geçersin.',
  },
  cg: {
    kod: 'cg', ad: 'Kaotik İyi', en: 'Chaotic Good', d: -1, e: 1,
    ozet: 'Yetki belgesinden çok kendi vicdanına güvenirsin. Haksız bir düzeni esnetmek ya da devirmek pahasına doğru bildiğini yaparsın.',
  },
  ln: {
    kod: 'ln', ad: 'Kuralcı Nötr', en: 'Lawful Neutral', d: 1, e: 0,
    ozet: 'Tutarlılık, sözleşme ve net sınırlar senin pusulan. Kişisel sempati yerine herkes için aynı çalışan standardı uygularsın.',
  },
  tn: {
    kod: 'tn', ad: 'Tam Nötr', en: 'True Neutral', d: 0, e: 0,
    ozet: 'Taraf tutmadan önce bedeli ve dengeyi tartarsın. Ne kutsal bir davaya ne de keyfi kaosa sürüklenir; gerçekçi olanı seçersin.',
  },
  cn: {
    kod: 'cn', ad: 'Kaotik Nötr', en: 'Chaotic Neutral', d: -1, e: 0,
    ozet: 'Bağımsızlığın pazarlık konusu değildir. Emir almayı sevmez, anın sunduğu açıklığı görür ve kendi hesabına göre hareket edersin.',
  },
  le: {
    kod: 'le', ad: 'Kuralcı Kötü', en: 'Lawful Evil', d: 1, e: -1,
    ozet: 'Kuralları yıkmazsın; lehine çalışacak şekilde kullanırsın. Disiplinli, hesaplı ve uzun vadeli güç kurmaya odaklısın.',
  },
  ne: {
    kod: 'ne', ad: 'Nötr Kötü', en: 'Neutral Evil', d: 0, e: -1,
    ozet: 'Önceliğin kendi çıkarın ve hayatta kalmandır. Kural da kaos da işine yaradığı kadar araçtır; başkasının faturası seni durdurmaz.',
  },
  ce: {
    kod: 'ce', ad: 'Kaotik Kötü', en: 'Chaotic Evil', d: -1, e: -1,
    ozet: 'Sınırları ve ittifakları yalnızca güç yettiği sürece ciddiye alırsın. Baskı kurar, düzeni dağıtır ve en keskin kazanca gidersin.',
  },
};

export const ALIGNMENTLAR = YONELIMLER;

export const YONELIM_IZGARA = [
  ['lg', 'ng', 'cg'],
  ['ln', 'tn', 'cn'],
  ['le', 'ne', 'ce'],
];

export const ALIGNMENT_IZGARA = YONELIM_IZGARA;

export const SINIFLAR = {
  savasci: {
    id: 'savasci', ad: 'Savaşçı', en: 'Fighter', gorsel: 'savasci.jpg', karakterId: 'savasci', rol: 'on-saf',
    vektor: { cephe: 0.96, taktik: 0.65, gizlilik: -0.10, etki: -0.20, destek: 0.15, dogaclama: -0.25 },
    ozet: 'Masada kriz çıktığında tartışmayı kesip ilk somut hamleyi yapan kişisin. Gösterişli planlardan çok çalışan temellere ve soğukkanlı icraya güvenirsin.',
    guclu: [
      'Belirsizlikte paniklemezsin; önce alanı güvenli hâle getirir, sonra detaya inersin.',
      'Kaynak kısıtlıyken bile disiplinli tekrar ve pozisyon bilgisiyle tempoyu düşürmezsin.',
    ],
    kor: [
      'Parti oyalanırken bütün yükü tek başına sırtlanıp gereksiz hasar alma eğilimin var.',
      'Uzun siyasi pazarlıklar ve dolaylı imalar seni çabuk sabırsızlandırır.',
    ],
    masaRol: 'Dar geçidi tutan, düşmanın dikkatini üzerine çeken ve planı sahada bitiren omurga.',
    altSiniflar: [
      { ad: 'Savaş Ustası', en: 'Battle Master', ozet: 'Ham vuruştan çok zamanlama, pozisyon ve rakibin açığını zorlayan manevralarla kazanırsın.' },
      { ad: 'Şampiyon', en: 'Champion', ozet: 'Karmaşık kombinasyonlar yerine sağlam temel, yüksek dayanıklılık ve kesintisiz baskıyla ilerlersin.' },
    ],
  },
  buyucu: {
    id: 'buyucu', ad: 'Büyücü', en: 'Wizard', gorsel: 'buyucu.jpg', karakterId: 'buyucu', rol: 'strateji',
    vektor: { cephe: -0.55, taktik: 0.98, gizlilik: 0.05, etki: -0.10, destek: 0.15, dogaclama: -0.60 },
    ozet: 'Kapıyı tekmelemeden önce menteşesini, büyüsünü ve arkasındaki odanın havasını ölçersin. Senin için şans, eksik hazırlığın kibarca söylenmiş hâlidir.',
    guclu: [
      'Karmaşık bir kuralı veya bulmacayı hızla parçalara ayırıp en az maliyetli çıkışı bulursun.',
      'Önceden bilgi topladığın hiçbir karşılaşmada hazırlıksız yakalanmazsın.',
    ],
    kor: [
      'Kusursuz planı ararken aksiyon penceresini kaçırma riskin yüksek.',
      'Duygusal tepkileri verimsiz görüp masadaki diğer oyunculara mesafeli görünebilirsin.',
    ],
    masaRol: 'Karşılaşmayı daha ilk turda kontrol altına alan, kritik anda oyunun şartlarını değiştiren stratejist.',
    altSiniflar: [
      { ad: 'Kehanet Okulu', en: 'School of Divination', ozet: 'Olasılıkları önceden daraltır, kritik zarları ve sürprizleri daha başlamadan yönetirsin.' },
      { ad: 'Evokasyon Okulu', en: 'School of Evocation', ozet: 'Bilgiyi rafta tutmaz, doğru anda yüksek etkili ve net sonuç üreten hamleye çevirirsin.' },
    ],
  },
  ozan: {
    id: 'ozan', ad: 'Ozan', en: 'Bard', gorsel: 'ozan.jpg', karakterId: 'ozan', rol: 'sosyal',
    vektor: { cephe: -0.35, taktik: 0.20, gizlilik: 0.25, etki: 0.96, destek: 0.65, dogaclama: 0.45 },
    ozet: 'Kılıç çekilmeden önce odadaki güç dengesini ve kimin neye ikna olacağını okursun. Partinin dağılmasını engelleyen sosyal tutkal sensin.',
    guclu: [
      'Gergin bir sahneyi tek doğru cümleyle çevirir, düşmanı bile masaya oturtursun.',
      'Tek role sıkışmazsın; parti o an neye muhtaçsa o boşluğu yaratıcı biçimde kapatırsın.',
    ],
    kor: [
      'Herkesin arasını bulmaya çalışırken kendi kırmızı çizgini fazla geç koyabilirsin.',
      'Aynı anda çok fazla kancaya atlayıp asıl hedefi dağıtma riskin var.',
    ],
    masaRol: 'Sosyal kilitleri açan, takım arkadaşına tam zamanında destek veren ve sahnenin ritmini kuran katalizör.',
    altSiniflar: [
      { ad: 'Bilgi Koleji', en: 'College of Lore', ozet: 'Keskin gözlem, hikâye hafızası ve doğru anda atılan lafla rakiplerin ritmini bozarsın.' },
      { ad: 'Cesaret Koleji', en: 'College of Valor', ozet: 'Sadece arkadan konuşmaz, ilham verdiğin insanların yanında cepheye de girersin.' },
    ],
  },
  duzenbaz: {
    id: 'duzenbaz', ad: 'Düzenbaz', en: 'Rogue', gorsel: 'duzenbaz.jpg', karakterId: 'duzenbaz', rol: 'kesif',
    vektor: { cephe: -0.20, taktik: 0.45, gizlilik: 0.98, etki: 0.45, destek: -0.50, dogaclama: 0.30 },
    ozet: 'Ön kapıda nöbetçi varsa çatıya bakarsın. Kalabalığın dikkatini çekmeden açığı bulmak, temiz iş çıkarmak ve çıkış kapısını hep açık tutmak senin refleksin.',
    guclu: [
      'Resmî yollar tıkandığında kestirme çıkışı ve gizli niyeti herkesten önce fark edersin.',
      'Kısıtlı kaynakla, kimseye yük olmadan kendi işini sessizce çözersin.',
    ],
    kor: [
      'Kontrolü ve planı paylaşmakta zorlanırsın; güvenmek için gereğinden fazla kanıt beklersin.',
      'Bazen basit ve doğrudan bir anlaşma varken gereksiz riskli bir yan yola sapabilirsin.',
    ],
    masaRol: 'Kilitleri, tuzakları ve rakibin zayıf noktasını çözen, en temiz hamleyi yapan uzman.',
    altSiniflar: [
      { ad: 'Zihin Ustası', en: 'Mastermind', ozet: 'İnsanların zaaflarını ve şehir içi çıkar ağlarını satranç gibi okuyup yönlendirirsin.' },
      { ad: 'Hırsız', en: 'Thief', ozet: 'Çevik, pratik ve eldeki her nesneyi saniyesinde fırsata çeviren bir saha uzmanısın.' },
    ],
  },
  rahip: {
    id: 'rahip', ad: 'Rahip', en: 'Cleric', gorsel: 'rahip.jpg', karakterId: 'rahip', rol: 'destek',
    vektor: { cephe: 0.25, taktik: 0.35, gizlilik: -0.50, etki: 0.35, destek: 0.98, dogaclama: -0.25 },
    ozet: 'Partideki herkes hasar hesabı yaparken sen kimin ayakta kalacağını hesaplarsın. Değerlerine bağlısın; zor anda ilk aranan güvenilir dayanak sensin.',
    guclu: [
      'Başkasının ihtiyacını söylenmeden görür, krizi büyümeden onarırsın.',
      'İnandığın bir amaç veya yemin söz konusu olduğunda beklenmedik derecede inatçısın.',
    ],
    kor: [
      'Partiyi toparlarken kendi kaynaklarını ve sınırlarını en sona atabilirsin.',
      'Kendi ahlaki ölçütüne uymayan kararları kolayca yargılama eğilimin var.',
    ],
    masaRol: 'Grubu yıkımdan döndüren, kritik hataları telafi eden ve moral çapasını tutan destek direği.',
    altSiniflar: [
      { ad: 'Yaşam Alanı', en: 'Life Domain', ozet: 'İyileştirici, koruyucu ve masadaki herkesin sırtını güvenle yasladığı sabır gücü.' },
      { ad: 'Bilgi Alanı', en: 'Knowledge Domain', ozet: 'Destek rolünü soğukkanlı analiz, araştırma ve doğru soruyu sorma ustalığıyla birleştirirsin.' },
    ],
  },
  paladin: {
    id: 'paladin', ad: 'Paladin', en: 'Paladin', gorsel: 'paladin.jpg', karakterId: 'sovalye', rol: 'on-saf',
    vektor: { cephe: 0.80, taktik: 0.25, gizlilik: -0.55, etki: 0.72, destek: 0.75, dogaclama: -0.45 },
    ozet: 'Söz verdiysen bedeli ne olursa olsun arkasında durursun. Gri pazarlıklardan hoşlanmaz, en kritik anda öne adım atıp çizgiyi sen çekersin.',
    guclu: [
      'Net duruşun kararsız kalan partiye cesaret ve yön verir.',
      'Kolay olan yanlış yerine zor olan doğruyu seçebilecek iradeye sahipsin.',
    ],
    kor: [
      'Siyah-beyaz bakışa kayıp diplomasinin gerektiği gri alanlarda çatışmayı gereksiz büyütebilirsin.',
      'Kendine ve ekibe koyduğun standartlar zaman zaman taşınması zor bir baskıya dönüşür.',
    ],
    masaRol: 'Ahlaki çizgiyi tutan, cephede siper olan ve kritik anda baskıyı kıran lider.',
    altSiniflar: [
      { ad: 'Adanmışlık Yemini', en: 'Oath of Devotion', ozet: 'Dürüstlük, koruyuculuk ve sözünü tutarak örnek olmak senin temel çizgin.' },
      { ad: 'İntikam Yemini', en: 'Oath of Vengeance', ozet: 'Haksızlığa karşı sıfır toleranslı, hedefe kilitlenip işi bitiren keskin bir iraden var.' },
    ],
  },
  korucu: {
    id: 'korucu', ad: 'Korucu', en: 'Ranger', gorsel: 'korucu.jpg', karakterId: 'korucu', rol: 'kesif',
    vektor: { cephe: 0.30, taktik: 0.40, gizlilik: 0.85, etki: -0.50, destek: 0.10, dogaclama: 0.65 },
    ozet: 'Kalabalık meclislere değil, yerdeki taze ize ve rüzgârın yönüne güvenirsin. Kendi işini gören, az malzemeyle uzun yol yürüyen soğukkanlı bir gözcüsün.',
    guclu: [
      'Değişen arazi ve şartlara hızla uyum sağlar, pusuyu başlamadan bozarsın.',
      'Gürültünün içinden gerçek tehdit sinyalini ayıklayan sakin bir dikkatin var.',
    ],
    kor: [
      'Kendi kabuğuna çekilip partiden yardım istemeyi son ana kadar erteleyebilirsin.',
      'Uzun şehir içi entrikalar ve gereksiz kalabalık enerjini hızla tüketir.',
    ],
    masaRol: 'Önden yolu tarayan, ekibi pusudan koruyan ve hedefi uzaktan kilitleyen izci.',
    altSiniflar: [
      { ad: 'Avcı', en: 'Hunter', ozet: 'Somut veriye, temiz nişana ve tehdidi büyümeden kesmeye odaklanırsın.' },
      { ad: 'Ufuk Gezgini', en: 'Horizon Walker', ozet: 'Haritanın bittiği yerleri merak eder, bilinmeyen geçitlerde yol açmaktan keyif alırsın.' },
    ],
  },
  druid: {
    id: 'druid', ad: 'Druid', en: 'Druid', gorsel: 'druid.jpg', karakterId: 'druid', rol: 'destek',
    vektor: { cephe: 0.05, taktik: 0.15, gizlilik: 0.35, etki: -0.25, destek: 0.78, dogaclama: 0.88 },
    ozet: 'Kısa vadeli çıkar kavgalarına değil, bir kararın ertesi sezon ne doğuracağına bakarsın. Sakin görünürsün ama denge bozulduğunda en beklenmedik biçimde karşılık verirsin.',
    guclu: [
      'Şekilden şekle, rolden role rahat geçer; sıkışmış bir sahneye bambaşka bir açı getirirsin.',
      'Gösterişli zaferler yerine sürdürülebilir ve kalıcı çözümler kurarsın.',
    ],
    kor: [
      'Şehir içi acil bürokrasi veya kısa vadeli pazarlıklar sana anlamsız gelebilir.',
      'Doğrudan yüzleşmek yerine geri çekilip akışa bırakma eğilimin bazen krizi uzatır.',
    ],
    masaRol: 'Sahayı dönüştüren, ekibi kollayan ve gerektiğinde bambaşka bir role bürünen uyum ustası.',
    altSiniflar: [
      { ad: 'Toprak Çemberi', en: 'Circle of the Land', ozet: 'Gözleme, saha kontrolüne ve uzun vadeli birikime dayanan sakin bir gücün var.' },
      { ad: 'Ay Çemberi', en: 'Circle of the Moon', ozet: 'Laf bittiğinde biçim değiştirip doğrudan ön safta sorumluluk alırsın.' },
    ],
  },
  barbar: {
    id: 'barbar', ad: 'Barbar', en: 'Barbarian', gorsel: 'barbar.jpg', karakterId: 'barbar', rol: 'on-saf',
    vektor: { cephe: 0.96, taktik: -0.60, gizlilik: -0.25, etki: 0.00, destek: 0.05, dogaclama: 0.92 },
    ozet: 'Yarım saatlik plan toplantısı yerine kapıyı omzunla açmayı tercih edersin. Maske takmazsın; öfken de sadakatin de masadaki herkes tarafından anında görülür.',
    guclu: [
      'Herkes tereddüt ederken ilk adımı atıp kilitlenmiş sahneyi açarsın.',
      'Samimisin; yanında durduğun insanları hesap yapmadan tüm gücünle korursun.',
    ],
    kor: [
      'Anlık öfke veya sabırsızlıkla tuzakları ve diplomatik çıkışları erken yakabilirsin.',
      'Yavaş, çok prosedürlü ve ince hesaplı sahnelerde odaklanman çabuk düşer.',
    ],
    masaRol: 'Tıkanan sahneyi tek hamlede yaran, en ağır darbeyi göğüsleyen yüksek tempolu öncü.',
    altSiniflar: [
      { ad: 'Totem Savaşçısı', en: 'Path of the Totem Warrior', ozet: 'Ham içgüdünü koruyucu bir sadakat ve şaşırtıcı bir dayanıklılıkla dengelersin.' },
      { ad: 'Vahşi Hiddet', en: 'Path of the Berserker', ozet: 'Engel tanımayan saf kararlılık ve rakibe nefes aldırmayan tempo senin imzan.' },
    ],
  },
  kesis: {
    id: 'kesis', ad: 'Keşiş', en: 'Monk', gorsel: 'kesis.jpg', karakterId: 'kesis', rol: 'kesif',
    vektor: { cephe: 0.55, taktik: 0.45, gizlilik: 0.72, etki: -0.55, destek: 0.15, dogaclama: -0.35 },
    ozet: 'Ağır zırha, gürültülü pazarlığa veya fazladan eşyaya bel bağlamazsın. Kendi disiplinini, zamanlamanı ve soğukkanlılığını her dış kaynağın üstünde tutarsın.',
    guclu: [
      'Kaosun ortasında duygusal tepkiyi kesip berrak karar verebilirsin.',
      'Hız, denge ve sade ustalıkla en dar alandan bile yara almadan çıkarsın.',
    ],
    kor: [
      'Duygularını fazla bastırdığın için partideki diğer oyunculara ulaşılmaz görünebilirsin.',
      'Kendine koyduğun katı disiplin yüzünden ufak hataları gereğinden fazla büyütebilirsin.',
    ],
    masaRol: 'Arka saflara hızla sızan, kritik hedefi kilitleyen ve paniksiz hareket eden disiplin ustası.',
    altSiniflar: [
      { ad: 'Açık El Yolu', en: 'Way of the Open Hand', ozet: 'İç dengeyi ve sade ustalığı doğrudan, net ve ölçülü hamlelerle gösterirsin.' },
      { ad: 'Gölge Yolu', en: 'Way of Shadow', ozet: 'Sessiz gözlem, karanlıkta konum alma ve görünmeden denge bozma konusunda ustasın.' },
    ],
  },
  sihirbaz: {
    id: 'sihirbaz', ad: 'Sihirbaz', en: 'Sorcerer', gorsel: 'efsuncu.jpg', karakterId: 'efsuncu', rol: 'sosyal',
    vektor: { cephe: -0.25, taktik: -0.38, gizlilik: -0.10, etki: 0.82, destek: -0.10, dogaclama: 0.94 },
    ozet: 'Kural kitabını ezberlemek yerine anın enerjisini yakalayıp kuralı bükersin. Özgün, karizmatik ve yüksek riskli hamlelerle masanın yönünü tek turda çevirirsin.',
    guclu: [
      'Başkalarının saatlerce formüle ettiği çıkışı sezgiyle bir anda bulursun.',
      'Kendi tarzın ve varlığın güçlüdür; girdiğin sahnede ilgiyi kolayca toplarsın.',
    ],
    kor: [
      'Rutin, yavaş hazırlık ve tekrar eden görevlerde motivasyonun hızla düşer.',
      'Doğal sezginle fazla güvenip temel tedbirleri atladığında ağır bedel ödeyebilirsin.',
    ],
    masaRol: 'Beklenmedik anda oyunu kıran, yüksek etki ve karizmayla sahneyi çeviren doğaçlama gücü.',
    altSiniflar: [
      { ad: 'Ejderha Kanı', en: 'Draconic Bloodline', ozet: 'Yüksek özgüven, doğal otorite ve sahneyi dolduran kararlı bir duruşla ilerlersin.' },
      { ad: 'Vahşi Büyü', en: 'Wild Magic', ozet: 'Spontane, sürprizlere açık ve belirsizlikten yaratıcı avantaj çıkaran bir oyun tarzın var.' },
    ],
  },
  buyubagli: {
    id: 'buyubagli', ad: 'Büyübağlı', en: 'Warlock', gorsel: 'kara-buyucu.jpg', karakterId: 'antlasmaci', rol: 'strateji',
    vektor: { cephe: -0.15, taktik: 0.65, gizlilik: 0.45, etki: 0.72, destek: -0.62, dogaclama: 0.20 },
    ozet: 'Herkesin yürüdüğü güvenli ve yavaş yola sabrın yok. Büyük bir hedef uğruna sert pazarlıklara oturur, az ama keskin kozlarla masadaki dengeyi kendi lehine kurarsın.',
    guclu: [
      'Yüksek riskli anlaşmaları soğukkanlılıkla yönetir, kaldıraç kurmakta ustasın.',
      'Az sayıda ama çok etkili araca odaklanıp hedefine saplantılı bir netlikle yürürsün.',
    ],
    kor: [
      'Kısa yollara ve ağır bedelli sözleşmelere fazla çabuk evet deme riskin var.',
      'Gerçek niyetini sakladığın için ekip arkadaşlarının güvenini zamanla aşındırabilirsin.',
    ],
    masaRol: 'Zorlu pazarlıkları yöneten, gizli kozları tutan ve hedefe kilitlenen keskin stratejist.',
    altSiniflar: [
      { ad: 'Ulu Eskiler', en: 'The Great Old One', ozet: 'Derin, mesafeli ve alışılmadık bilgileri sessizce toplayan keskin bir zihnin var.' },
      { ad: 'Şeytani Pazarlık', en: 'The Fiend', ozet: 'Hırslı, sonuç odaklı ve masanın kurallarını kendi çıkarına çeviren bir kararlılığın var.' },
    ],
  },
};

// 18 somut masaüstü ikilemi — her şıkta 6 eksen vektörü (v), sınıf ağırlığı (sinif),
// düzen (duzen: -2..+2), etik (etik: -2..+2) ve alt sınıf eğilimi (alt: 0 | 1).
export const SORULAR = [
  {
    id: 'han-kuryesi',
    sahne: 'Sahne 1 · Kış Hanı',
    gorsel: '../../img/sahne/kis-hani.jpg',
    baslik: 'Fırtınalı gecede handasın. Şehir muhafızı, yorgun bir kuryenin mühürlü çantasını arama emri göstermeden zorla almaya çalışıyor.',
    secenekler: [
      {
        metin: 'Araya girip yazılı arama emrini isterim; muhafız da olsa yetkisiz el koyamaz.',
        tepki: 'Muhafız soğukkanlı tonun ve kurallara hâkimiyetin karşısında geri adım attı.',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: 1, destek: 1, dogaclama: -1 },
        sinif: { paladin: 3, savasci: 1, buyucu: 1 }, duzen: 2, etik: 2, alt: 0,
      },
      {
        metin: 'Ayağımla tabureyi kaydırıp kargaşa çıkarır, kuryeye arka mutfak kapısını işaret ederim.',
        tepki: 'İki saniyelik karışıklık yetti; kurye kar fırtınasına karıştı, kanıt kalmadı.',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: 0, destek: 1, dogaclama: 1 },
        sinif: { duzenbaz: 3, korucu: 1, sihirbaz: 1 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Yüksek sesle muhafızın komutanını tanıdığımı ima eden bir hikâye açıp masayı soğuturum.',
        tepki: 'Salonun bakışları muhafıza döndü; rezil olmamak için masadan kalktı.',
        v: { cephe: -1, taktik: 0, gizlilik: 0, etki: 2, destek: 1, dogaclama: 1 },
        sinif: { ozan: 3, sihirbaz: 1, rahip: 1 }, duzen: -2, etik: 2, alt: 0,
      },
      {
        metin: 'Karışmam; çantanın üstündeki mührü ve kimin bu paketin peşinde olduğunu not ederim.',
        tepki: 'Kurye yakalandı ama muhafızın cebine attığı gizli nişanı yalnız sen gördün.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 0, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, buyucu: 1, kesis: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'sisli-kopru',
    sahne: 'Sahne 2 · Sisli Köprü',
    gorsel: '../../img/sahne/pf2e-kopru.jpg',
    baslik: 'Dar taş köprüde iki araba kafa kafaya kilitlendi. Arkadan sel geliyor, sürücüler birbirine bağırıp yolu tıkıyor.',
    secenekler: [
      {
        metin: 'Öne yürüyüp geçiş sırasını ben kurarım; önce hafif araba geri çekilecek, tartışma bitti.',
        tepki: 'Net komutun kargaşayı kesti; iki araba da selden önce karşıya geçti.',
        v: { cephe: 2, taktik: 1, gizlilik: -1, etki: 1, destek: 1, dogaclama: -1 },
        sinif: { savasci: 3, paladin: 2 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Bağıranları bırakır, köprü kemerinin altındaki eski kuru geçidi yoklayıp ekibi oradan geçiririm.',
        tepki: 'Kimsenin fark etmediği dar patikadan ayakkabın bile ıslanmadan karşıya çıktın.',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: -1, destek: 0, dogaclama: 2 },
        sinif: { korucu: 3, druid: 2, duzenbaz: 1 }, duzen: -1, etik: 0, alt: 0,
      },
      {
        metin: 'Öndeki atın dizginini tutup arabayı kenara kendim iterim; beklersek hepimiz gideriz.',
        tepki: 'Sürücü şaşkınlıkla sustu, yol bir anda açıldı. Bazen tek hamle on laftan iyidir.',
        v: { cephe: 2, taktik: -2, gizlilik: -1, etki: 0, destek: 0, dogaclama: 2 },
        sinif: { barbar: 3, savasci: 1 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Acelesi olan zengin tüccara yanaşır, ekibimle yolunu açma karşılığında geçiş ücreti isterim.',
        tepki: 'Keseyi peşin aldın; köprüden hem ilk geçen hem de cebi dolan sen oldun.',
        v: { cephe: 0, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 2, duzenbaz: 2, ozan: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'yasak-harita',
    sahne: 'Sahne 3 · Kayıp Mühür',
    gorsel: '../../img/sahne/kayip-muhur.jpg',
    baslik: 'Yanmış bir arşivde hem kayıp bir hazinenin yerini hem de belediye başkanının rüşvet listesini gösteren mühürlü bir harita buldun.',
    secenekler: [
      {
        metin: 'Haritayı kopyalar, şifresini ve tuzak notlarını tamamen çözmeden kimseye tek kelime etmem.',
        tepki: 'Sabaha kadar kenar notlarını söktün; haritadaki sahte rotayı şimdiden eledin.',
        v: { cephe: -1, taktik: 2, gizlilik: 1, etki: -1, destek: 0, dogaclama: -2 },
        sinif: { buyucu: 3, kesis: 2 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Rüşvet listesini doğrudan şehir meclisinin kapısına çivilerim; saklanan kir büyür.',
        tepki: 'Şehir çalkalandı. Güçlü düşmanlar kazandın ama kimse gerçeği gömemedi.',
        v: { cephe: 1, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { paladin: 2, rahip: 2, ozan: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Listeyi başkanla kapalı kapı ardında koz olarak kullanır, hazine seferi için resmi izin koparırım.',
        tepki: 'Başkan soğuk terler içinde mührü bastı. Artık şehrin kapıları sana ücretsiz.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 2 }, duzen: 2, etik: -2, alt: 1,
      },
      {
        metin: 'Siyasete bulaşmam; haritayı katlayıp şafak sökmeden hazineye doğru yola çıkarım.',
        tepki: 'Şehir kendi pisliğinde kalsın; rüzgâr yüzüne vururken ilk izi çoktan yakaladın.',
        v: { cephe: 0, taktik: -1, gizlilik: 1, etki: -1, destek: -1, dogaclama: 2 },
        sinif: { korucu: 2, sihirbaz: 2, barbar: 1 }, duzen: -2, etik: -1, alt: 1,
      },
    ],
  },
  {
    id: 'gece-nobeti',
    sahne: 'Sahne 4 · Gece Nöbeti',
    gorsel: '../../img/sahne/cthulhu-fener.jpg',
    baslik: 'Gece nöbetinde kampın dışında yaralı, yabancı bir izci fark ettin. Ekibin uyuyor; yabancının elinde kısa bir bıçak var ama soğuktan titriyor.',
    secenekler: [
      {
        metin: 'Feneri indirip bıçağı bırakmasını söyler, yarasını sararım; korkmuş birine saldırmam.',
        tepki: 'Bıçağı yere bıraktı ve yakındaki haydut kampının nöbet saatlerini anlattı.',
        v: { cephe: 0, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, druid: 2, paladin: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Nefes alışını, ayak izlerini ve çevrede başka biri olup olmadığını sessizce süzerim.',
        tepki: 'Sakin duruşun onu durdurdu; ne açığını verdin ne de gereksiz gürültü çıkardın.',
        v: { cephe: 1, taktik: 1, gizlilik: 2, etki: -1, destek: 0, dogaclama: -1 },
        sinif: { kesis: 3, korucu: 2 }, duzen: 1, etik: 0, alt: 0,
      },
      {
        metin: 'Hemen ekibi uyandırır, yabancının ellerini bağlamadan tek sözüne inanmam.',
        tepki: 'Kamp güvende kaldı. Sert bir tedbirdi ama kimse uykusunda bıçaklanmadı.',
        v: { cephe: 2, taktik: 1, gizlilik: -1, etki: 0, destek: 1, dogaclama: -1 },
        sinif: { savasci: 3, paladin: 1, buyucu: 1 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Karanlıktan arkasına dolanıp bıçağını düşürür, üstündeki harita ve erzağa önce ben bakarım.',
        tepki: 'Ne olduğunu anlamadan silahsız kaldı. Çantasındaki geçit haritası artık sende.',
        v: { cephe: 1, taktik: 0, gizlilik: 2, etki: 0, destek: -2, dogaclama: 1 },
        sinif: { duzenbaz: 3, barbar: 1, buyubagli: 1 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'lonca-vergisi',
    sahne: 'Sahne 5 · Lonca Pazarlığı',
    gorsel: '../../img/sahne/fate-galata.jpg',
    baslik: 'Liman loncası, ekibinin teknesine piyasanın üç katı çıkış vergisi kesti. Lonca başkanı masada kahvesini yudumluyor.',
    secenekler: [
      {
        metin: 'Eski liman tüzüğündeki geçiş muafiyeti maddesini çıkarıp masaya koyarım; kendi kuralıyla yenerim.',
        tepki: 'Başkanın yüzü düştü; yazılı maddeye itiraz edemedi ve vergiyi yarıya çekti.',
        v: { cephe: -1, taktik: 2, gizlilik: 0, etki: 1, destek: 0, dogaclama: -2 },
        sinif: { buyucu: 3, paladin: 1, kesis: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Başkanın gururunu okşar, dönüşte adını yüceltecek bir ticaret hikâyesi ve ortaklık öneririm.',
        tepki: 'On dakika sonra başkan kadeh kaldırıyor, geçiş belgesini kendi imzalıyordu.',
        v: { cephe: -1, taktik: 0, gizlilik: 0, etki: 2, destek: 1, dogaclama: 1 },
        sinif: { ozan: 3, sihirbaz: 2 }, duzen: -1, etik: 1, alt: 0,
      },
      {
        metin: 'Hiç pazarlık etmem; gece sisinde liman zincirinin altından sessizce süzülüp çıkarım.',
        tepki: 'Sabah lonca boş iskeleye baktı. Teknen çoktan açık denize açılmıştı.',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: -1, destek: 0, dogaclama: 1 },
        sinif: { duzenbaz: 3, korucu: 2 }, duzen: -2, etik: 0, alt: 1,
      },
      {
        metin: 'Başkanın rakibini devirecek bilgiyi alçak sesle iletir, karşılığında bize özel dokunulmazlık mührü alırım.',
        tepki: 'Herkes vergi öderken sana özel geçiş sancağı verildi; güç doğru kapıda açılır.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'bozkir-salgini',
    sahne: 'Sahne 6 · Bozkır Köyü',
    gorsel: '../../img/sahne/bozkir.jpg',
    baslik: 'Yol üstündeki küçük köyde su kuyusu zehirlenmiş. Sende yalnız iki günlük şifa malzemesi var ama asıl görevin için zaman daralıyor.',
    secenekler: [
      {
        metin: 'Görevi bir gün erteleyip malzemeyi köye harcarım; arkada ölü bırakıp kahraman olunmaz.',
        tepki: 'Zaman kaybettin ama köyün çocukları sabaha çıktı; ihtiyar heyeti sana gizli bir geçit söyledi.',
        v: { cephe: 0, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, paladin: 2 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Kuyunun kaynağını ve toprağın akışını inceleyip zehri doğadan topladığım bitkilerle keserim.',
        tepki: 'İksirini harcamadan akıntıyı temizledin; doğa bilgin hem köyü hem erzağı kurtardı.',
        v: { cephe: 0, taktik: 1, gizlilik: 1, etki: -1, destek: 2, dogaclama: 2 },
        sinif: { druid: 3, korucu: 2 }, duzen: 0, etik: 2, alt: 0,
      },
      {
        metin: 'Köylüye kaynatma ve karantina düzeni kurup eldeki malzemenin yarısını bırakır, yola devam ederim.',
        tepki: 'Ne görevi yaktın ne köyü terk ettin; soğukkanlı bir orta yol kurdun.',
        v: { cephe: 0, taktik: 2, gizlilik: 0, etki: 0, destek: 1, dogaclama: -1 },
        sinif: { buyucu: 2, kesis: 2, savasci: 1 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Malzememi kendime saklarım; kuyuyu zehirleyenlerin izini sürüp ödülü kim veriyorsa oraya giderim.',
        tepki: 'Köyü geride bıraktın ama haydutların kampına vaktinde ulaşıp ganimeti topladın.',
        v: { cephe: 1, taktik: 0, gizlilik: 1, etki: 0, destek: -2, dogaclama: 1 },
        sinif: { barbar: 2, buyubagli: 2, duzenbaz: 1 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'antik-vadi',
    sahne: 'Sahne 7 · Antik Sütunlar',
    gorsel: '../../img/sanat/yusufacar-yaratilis-sutunlari.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Erzak azaldı. Önünde iki rota var: dört günlük güvenli kervan yolu, ya da bir günlük ama kimsenin dönmediği antik vadi.',
    secenekler: [
      {
        metin: 'Güvenli kervan yoluna girip erzağı sıkı karneye bağlarım; partiyi kumara atmam.',
        tepki: 'Açlık zorladı ama tek çizik almadan hedefe ulaştınız; disiplin kazandı.',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: 0, destek: 2, dogaclama: -2 },
        sinif: { savasci: 2, rahip: 2, paladin: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Vadinin rüzgârını, kuş hareketini ve taşlardaki yosunu okuyup güvenli geçidi bularak girerim.',
        tepki: 'İzleri doğru okudun; iki gün kazandınız ve temiz bir kaynak buldunuz.',
        v: { cephe: 0, taktik: 1, gizlilik: 2, etki: -1, destek: 1, dogaclama: 2 },
        sinif: { korucu: 3, druid: 3 }, duzen: 0, etik: 1, alt: 0,
      },
      {
        metin: 'Antik vadiye dalarım! Orada ne saklı olduğunu görmeden uzun yolda sürünmem.',
        tepki: 'Vadi tekinsiz hışırtılarla doluydu ama hiç bilinmeyen bir sunak keşfettin.',
        v: { cephe: 1, taktik: -2, gizlilik: 0, etki: 1, destek: -1, dogaclama: 2 },
        sinif: { sihirbaz: 3, barbar: 2, ozan: 1 }, duzen: -2, etik: -1, alt: 1,
      },
      {
        metin: 'Vadideki antik kalıntıyı yalnız bizim almamız için kısa yolu seçer, riski diğerlerine paylaştırırım.',
        tepki: 'Sert bir tırmanıştı ama vadinin ortasındaki nadir mühür yalnız senin çantana girdi.',
        v: { cephe: 0, taktik: 1, gizlilik: 1, etki: 1, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 2 }, duzen: -1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'seytan-gecidi',
    sahne: 'Sahne 8 · Şeytan Geçidi',
    gorsel: '../../img/sanat/yusufacar-devil-passage.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Yeraltı odasında ağır taş kapı kapandı ve hava hızla azalıyor. Duvarda rün kilidi, ortada çatlak bir sütun, kenarda paslı menteşe var.',
    secenekler: [
      {
        metin: 'Nefesimi yavaşlatıp rünlerin dizilim mantığını çözer, kilidi sırasıyla açarım.',
        tepki: 'Üçüncü ründe mekanizma tıkırdadı; kapı tek tuzak tetiklemeden açıldı.',
        v: { cephe: -1, taktik: 2, gizlilik: 0, etki: -1, destek: 1, dogaclama: -2 },
        sinif: { buyucu: 3, kesis: 2 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Vakit yok — çatlak sütuna tüm ağırlığımla yüklenip duvarı yararım!',
        tepki: 'Taşlar gürültüyle dağıldı, serin hava içeri doldu. Ham kuvvet işi bitirdi.',
        v: { cephe: 2, taktik: -2, gizlilik: -1, etki: 0, destek: 0, dogaclama: 2 },
        sinif: { barbar: 3, savasci: 2 }, duzen: -2, etik: 0, alt: 1,
      },
      {
        metin: 'Rünlere hiç dokunmam; bıçağımla paslı menteşe pimini yerinden sökerim.',
        tepki: 'Büyülü kilidi tamamen baypas ettin; kapı sessizce yana kaydı.',
        v: { cephe: 0, taktik: 1, gizlilik: 2, etki: 0, destek: 0, dogaclama: 1 },
        sinif: { duzenbaz: 3, korucu: 2 }, duzen: -1, etik: 0, alt: 1,
      },
      {
        metin: 'Odadaki büyü akışını hissedip tek bir içgüdüsel kıvılcımla rünleri aşırı yüklerim.',
        tepki: 'Rünler mavi bir patlamayla dağıldı ve kapı ardına kadar savruldu.',
        v: { cephe: -1, taktik: -1, gizlilik: 0, etki: 2, destek: -1, dogaclama: 2 },
        sinif: { sihirbaz: 3, buyubagli: 2, druid: 1 }, duzen: -1, etik: -1, alt: 1,
      },
    ],
  },
  {
    id: 'ihanet-rehberi',
    sahne: 'Sahne 9 · Kıyı Kalesi',
    gorsel: '../../img/sahne/kizkalesi.jpg',
    baslik: 'Günlerdir güvendiğin rehberin rakip gruba rota sattığını yakaladın. Diz çökmüş, borç yüzünden ailesini kurtarmak için yaptığını söylüyor.',
    secenekler: [
      {
        metin: 'Onu affeder, ailesini borçtan kurtaracak yeni bir plan kurarım; kin yeni ihanet doğurur.',
        tepki: 'Rehber gözyaşlarıyla taraf değiştirdi ve rakibin pusu noktasını eksiksiz verdi.',
        v: { cephe: -1, taktik: 0, gizlilik: -1, etki: 2, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, ozan: 2, druid: 1 }, duzen: 0, etik: 2, alt: 0,
      },
      {
        metin: 'Sebebini dinlerim ama güven bitti; zararımızı telafi edip gruptan ayrılacak.',
        tepki: 'Ne acımasız ne saf davrandın. Net çizgin ekibin geri kalanına güven verdi.',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: 1, destek: 1, dogaclama: -2 },
        sinif: { paladin: 3, kesis: 2, savasci: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Serbest bırakmam — rakibe sahte rota yollaması için onu kendi çift taraflı ajanıma çeviririm.',
        tepki: 'İhaneti kendi stratejine bağladın; rakip doğrudan hazırladığın tuzağa yürüdü.',
        v: { cephe: -1, taktik: 2, gizlilik: 2, etki: 1, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 2, buyucu: 1 }, duzen: 1, etik: -2, alt: 1,
      },
      {
        metin: 'İhanetin bahanesi olmaz; eşyasına el koyup anında kapı dışarı ederim.',
        tepki: 'Kısa ve sert. Kimse bir daha arkandan iş çevirmeye cesaret edemeyecek.',
        v: { cephe: 2, taktik: -1, gizlilik: 0, etki: -1, destek: -2, dogaclama: 1 },
        sinif: { barbar: 3, korucu: 1, savasci: 1 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'ganimet-tilsimi',
    sahne: 'Sahne 10 · Ganimet Masası',
    gorsel: '../../img/hazine-sandik.jpg',
    baslik: 'Zindan bitti, sandık açıldı. İçinde çok güçlü tek bir tılsım ve herkese yetecek kadar altın var. Tılsımı iki kişi birden istiyor.',
    secenekler: [
      {
        metin: 'Tılsım partiye en çok hayatta kalma payı katan kişiye gitmeli; gerekirse ben geri çekilirim.',
        tepki: 'Fedakârlığın masadaki gerginliği bitirdi; grup sonraki kavgada gözü kapalı yanında durdu.',
        v: { cephe: 0, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, paladin: 2, druid: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Başta konuştuğumuz kural neyse o: açık oylama veya adil zar atılır, itiraz edilmez.',
        tepki: 'Şeffaf kural kimseyi kırmadı; paylaşım beş dakikada temizce kapandı.',
        v: { cephe: 1, taktik: 2, gizlilik: -1, etki: 0, destek: 1, dogaclama: -2 },
        sinif: { kesis: 3, savasci: 2, buyucu: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Tılsımı satıp parasıyla herkese özel donanım ve yeni bir üs kurmayı öneririm.',
        tepki: 'Tek bir eşya yerine bütün partiyi büyüten teklif herkesin hoşuna gitti.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 2, destek: 1, dogaclama: 1 },
        sinif: { ozan: 3, duzenbaz: 2, korucu: 1 }, duzen: -1, etik: 1, alt: 1,
      },
      {
        metin: 'Tılsımın gizli etkisini en iyi ben kullanırım; ikna edici argümanla masadan kendim alırım.',
        tepki: 'Sert ama net konuştun; tılsım sende kaldı, şimdi hakkını verme sırası sende.',
        v: { cephe: 0, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 1 },
        sinif: { buyubagli: 3, sihirbaz: 2, buyucu: 1 }, duzen: -1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'gece-sarayi',
    sahne: 'Sahne 11 · Gece Balosu',
    gorsel: '../../img/sahne/vampire-beyoglu.jpg',
    baslik: 'Soylu bir davette ev sahibinin gizli zindanında masum bir tutsak olduğunu öğrendin. Salon kalabalık, muhafızlar her kapıda.',
    secenekler: [
      {
        metin: 'Balo ortasında müziği kestirip ev sahibini kalabalığın önünde sorgulayarak baskı kurarım.',
        tepki: 'Salon buz kesti; ev sahibi skandal büyümeden tutsağı çıkarmak zorunda kaldı.',
        v: { cephe: 1, taktik: 0, gizlilik: -2, etki: 2, destek: 1, dogaclama: 1 },
        sinif: { ozan: 3, paladin: 2, sihirbaz: 1 }, duzen: -2, etik: 2, alt: 0,
      },
      {
        metin: 'Garson kılığına girip anahtar halkasını yürütür, kimse fark etmeden tutsağı arka bahçeden çıkarırım.',
        tepki: 'Balonun ritmi bile bozulmadı; tutsak çoktan güvenli eve ulaşmıştı.',
        v: { cephe: -1, taktik: 1, gizlilik: 2, etki: 1, destek: 1, dogaclama: 1 },
        sinif: { duzenbaz: 3, kesis: 2 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Önce muhafız vardiya değişimini ve kaçış hatlarını haritalar, tek hamlelik temiz plan kurarım.',
        tepki: 'Saat başındaki üç dakikalık boşlukta sıfır çatışmayla içeri girip çıktınız.',
        v: { cephe: 0, taktik: 2, gizlilik: 1, etki: -1, destek: 1, dogaclama: -2 },
        sinif: { buyucu: 3, savasci: 1, korucu: 1 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Tutsağı bırakmam; ev sahibinin bu sırrını bildiğimi gösterip karşılığında büyük bir borç yazdırırım.',
        tepki: 'Tutsak içeride kaldı ama şehrin en zengin ailesi artık senin tek sözüne bakıyor.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'lanetli-kilise',
    sahne: 'Sahne 12 · Çökük Sütunlar',
    gorsel: '../../img/sanat/yusufacar-antik-sutunlar.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Eski bir tapınakta yaralı bir orman ruhu, köyün avcılarını lanetlemiş. Köylüler ruhu yok etmeni istiyor; ruh ise avcıların kutsal koruyu yaktığını söylüyor.',
    secenekler: [
      {
        metin: 'İki tarafı da dinler, koruyu yeniden dikme şartıyla laneti kaldıran bağlayıcı bir barış kurarım.',
        tepki: 'Ne köy yıkıldı ne koru öldü; iki taraf da sözleşmeye uymak zorunda kaldı.',
        v: { cephe: -1, taktik: 1, gizlilik: 0, etki: 1, destek: 2, dogaclama: 2 },
        sinif: { druid: 3, rahip: 2, ozan: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Sözünü bozan avcılardır; ruhun yanında durup köylülerin koruya girişini kesin olarak yasaklarım.',
        tepki: 'Köylüler homurdandı ama koru kurtuldu; orman sana geçitlerini açtı.',
        v: { cephe: 1, taktik: 0, gizlilik: 1, etki: -1, destek: 1, dogaclama: 2 },
        sinif: { druid: 3, korucu: 2, barbar: 1 }, duzen: -2, etik: 1, alt: 1,
      },
      {
        metin: 'Lanetin kurallarını inceleyip ruhu öldürmeden mühürlerim; köy güvende kalır, güç de kaybolmaz.',
        tepki: 'Ruh sakinleştirildi; tapınağın eski mührü hakkında değerli kayıtlar çıkardın.',
        v: { cephe: 0, taktik: 2, gizlilik: 0, etki: -1, destek: 1, dogaclama: -2 },
        sinif: { buyucu: 3, kesis: 2, paladin: 1 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Ruhun özünü kendi silahıma veya odağıma çeker, köyden de kurtarma ödülünü peşin alırım.',
        tepki: 'İki taraftan da kazandın; odağın artık tuhaf bir soğuklukla titreşiyor.',
        v: { cephe: 1, taktik: 0, gizlilik: 0, etki: 1, destek: -2, dogaclama: 1 },
        sinif: { buyubagli: 2, sihirbaz: 2, barbar: 1 }, duzen: -1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'dar-gecit-savasi',
    sahne: 'Sahne 13 · Demir Şövalye',
    gorsel: '../../img/sanat/yusufacar-sovalye.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Savaşın üçüncü turunda partinin büyücüsü yere düştü. Düşman komutanı hem ona hem de çıkış köprüsüne aynı anda bastırıyor.',
    secenekler: [
      {
        metin: 'Doğrudan düşman komutanının önüne atlayıp tüm saldırıyı üstüme çekerim; arkamdan kimse geçemez.',
        tepki: 'Ağır darbe aldın ama arkadaşın ayağa kalkacak zamanı kazandı.',
        v: { cephe: 2, taktik: 0, gizlilik: -2, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { savasci: 3, paladin: 2 }, duzen: 2, etik: 2, alt: 0,
      },
      {
        metin: 'Çatışmayı bırakıp arkadaşımı ateş hattından çeker, hemen iyileştirip geri hatta toplarım.',
        tepki: 'Parti dağılmadı; iki tur sonra tam kadro karşı saldırıya geçtiniz.',
        v: { cephe: 0, taktik: 1, gizlilik: -1, etki: 0, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, druid: 2, ozan: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Komutanın kalkan boşluğunu görüp doğrudan komutanı indirmeye oynarım; başı giderse birlik dağılır.',
        tepki: 'Yüksek riskli tek hamlede komutan düştü; askerleri panikle geri çekildi.',
        v: { cephe: 2, taktik: -1, gizlilik: 1, etki: 0, destek: -1, dogaclama: 2 },
        sinif: { barbar: 3, kesis: 2, duzenbaz: 1 }, duzen: -2, etik: -1, alt: 1,
      },
      {
        metin: 'Çıkış köprüsünü tutar, düşeni geride bırakma pahasına kalan ekibin sağ çıkmasını garantiye alırım.',
        tepki: 'Acı bir karar ama grubun çoğu hayatta kaldı; bazen kayıp vermeden çıkış olmaz.',
        v: { cephe: 0, taktik: 2, gizlilik: 1, etki: -1, destek: -2, dogaclama: -1 },
        sinif: { korucu: 2, buyucu: 2, buyubagli: 1 }, duzen: 1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'eski-zirh',
    sahne: 'Sahne 14 · Boş Zırh',
    gorsel: '../../img/sanat/yusufacar-zirh.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Ustan veya eski bir komutanın, masum bir kasabayı "büyük savaş için gerekli fedakârlık" diyerek yakma emri verdi.',
    secenekler: [
      {
        metin: 'Emri açıkça reddeder, üst makama şikâyet edip kasabayı kendi birliğimle savunurum.',
        tepki: 'Rütbeni kaybettin ama kasaba ayakta kaldı; adın onurla anılmaya başladı.',
        v: { cephe: 2, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: -1 },
        sinif: { paladin: 3, savasci: 2, rahip: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Emre uyuyor gibi görünüp gece kasabalıyı gizlice tahliye eder, boş binaları yakarım.',
        tepki: 'Hem emir kâğıt üstünde yerine geldi hem tek bir sivilin burnu kanamadı.',
        v: { cephe: -1, taktik: 2, gizlilik: 2, etki: 1, destek: 1, dogaclama: 1 },
        sinif: { duzenbaz: 2, ozan: 2, korucu: 2 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Emir emirdir; savaşta zincir kırılırsa daha çok insan ölür. Duygumu kapatıp görevi yaparım.',
        tepki: 'Görev bitti. Komutanın güvenini kazandın ama o gece uyku tutmadı.',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: -1, destek: -2, dogaclama: -2 },
        sinif: { savasci: 3, kesis: 2, buyucu: 1 }, duzen: 2, etik: -2, alt: 0,
      },
      {
        metin: 'Kasabayı yakmam ama bu fırsatta komutanın yerini almak için kendi darbe planımı kurarım.',
        tepki: 'Ertesi hafta yeni komutan sendin; eski düzen tek gecede el değiştirdi.',
        v: { cephe: 1, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, barbar: 1, sihirbaz: 1 }, duzen: -1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'tuhaf-ev',
    sahne: 'Sahne 15 · Garip Malikâne',
    gorsel: '../../img/sanat/yusufacar-anomaly-house.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Terk edilmiş bir malikânede oda düzeni her on dakikada bir yer değiştiriyor. Ekip yorgun ve sinirler gerildi.',
    secenekler: [
      {
        metin: 'Duvarlara tebeşirle işaret koyup değişim periyodunu kronometre gibi çıkarırım; düzeni varsa çözülür.',
        tepki: 'Üçüncü döngüde kalıbı yakaladın; çıkış koridoruna tek adımda girdiniz.',
        v: { cephe: -1, taktik: 2, gizlilik: 1, etki: 0, destek: 1, dogaclama: -2 },
        sinif: { buyucu: 3, korucu: 1, kesis: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Haritayı boş verip odanın ritmine kulak veririm; hava akımı ve his beni nereye çekiyorsa oraya yürürüm.',
        tepki: 'Mantıkla açıklanmasa da üçüncü kapı doğrudan bahçeye açıldı.',
        v: { cephe: 0, taktik: -2, gizlilik: 0, etki: 1, destek: 0, dogaclama: 2 },
        sinif: { sihirbaz: 3, druid: 3 }, duzen: -2, etik: 0, alt: 1,
      },
      {
        metin: 'Önce ekibi bir odada toplayıp kısa mola verdirir, moralini toparlamadan tek adım attırmam.',
        tepki: 'Panik dağıldı; sakinleşen ekip ipuçlarını birlikte beş dakikada fark etti.',
        v: { cephe: 0, taktik: 0, gizlilik: -1, etki: 2, destek: 2, dogaclama: 0 },
        sinif: { ozan: 3, rahip: 2, paladin: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Duvardaki mekanizmayı zorla kırar ya da büyülü çekirdeğini söküp kendime alırım; ev dursun.',
        tepki: 'Malikâne sarsılıp kilitlendi ama çekirdek taş artık cebinde parlıyor.',
        v: { cephe: 2, taktik: -1, gizlilik: 0, etki: 0, destek: -2, dogaclama: 1 },
        sinif: { barbar: 2, buyubagli: 2, sihirbaz: 1 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'kemik-bekci',
    sahne: 'Sahne 16 · Kemik Bekçisi',
    gorsel: '../../img/sanat/yusufacar-kemik-adam.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Eski bir mezarlıkta konuşan bir iskelet bekçi yolunu kesti. "Geçiş için ya unutulmuş bir gerçeği anlat ya da bir anını bırak" diyor.',
    secenekler: [
      {
        metin: 'Kendimden bir şey vermem; bekçinin bağlı olduğu eski yemini sorgulayıp hakla geçerim.',
        tepki: 'Bekçi kendi yeminindeki boşluğu kabul etti ve eğilerek kapıyı açtı.',
        v: { cephe: 0, taktik: 2, gizlilik: 0, etki: 1, destek: 0, dogaclama: -2 },
        sinif: { buyucu: 2, paladin: 2, kesis: 2 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Samimi bir pişmanlığımı ve hikâyemi anlatırım; ölüler bile dinlenmek ister.',
        tepki: 'Bekçi uzun süre sustu, sonra fenerini yakıp karanlık merdivende yol gösterdi.',
        v: { cephe: -1, taktik: 0, gizlilik: 0, etki: 2, destek: 2, dogaclama: 1 },
        sinif: { ozan: 3, rahip: 2, druid: 1 }, duzen: 0, etik: 2, alt: 0,
      },
      {
        metin: 'Bekçiyi lafa tutup arkasındaki karanlık sütundan sessizce geçer, hiç bedel ödemem.',
        tepki: 'Sen çoktan kapıdan süzülürken bekçi hâlâ gölgeye soru soruyordu.',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: 0, destek: -1, dogaclama: 1 },
        sinif: { duzenbaz: 3, korucu: 2, kesis: 1 }, duzen: -2, etik: -1, alt: 1,
      },
      {
        metin: 'Ne anı ne hikâye — pazarlık bitti, silahı çekip bekçiyi parçalayarak geçerim.',
        tepki: 'Kemikler dağıldı. Hızlı geçtin ama mezarlığın sessizliği artık sana düşman.',
        v: { cephe: 2, taktik: -2, gizlilik: -1, etki: -1, destek: -2, dogaclama: 2 },
        sinif: { barbar: 3, savasci: 2 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'karanlik-teklif',
    sahne: 'Sahne 17 · Karanlık Anlaşma',
    gorsel: '../../img/sanat/yusufacar-demon.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Büyük düşmanı yenmek için son şansınız daraldı. Gölgelerin içinden bir varlık, tek bir iyilik karşılığında sana kesin zafer gücü teklif ediyor.',
    secenekler: [
      {
        metin: 'Teklifi saniyesinde reddederim; kirli güçle kazanılan zafer, yenilgiden beterdir.',
        tepki: 'Varlık alayla kayboldu ama partinin gözünde çizgin hiç sarsılmadı.',
        v: { cephe: 1, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: -1 },
        sinif: { paladin: 3, rahip: 2, kesis: 1 }, duzen: 2, etik: 2, alt: 0,
      },
      {
        metin: 'Sözleşmenin her satırını inceler, açık bulup bedeli sınırlandırabilirsem imzalarım.',
        tepki: 'Varlık şaşkınlıkla gülümsedi; ağır ama kontrollü bir güç artık elinde.',
        v: { cephe: -1, taktik: 2, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, buyucu: 2 }, duzen: 2, etik: -2, alt: 0,
      },
      {
        metin: 'Kabul eder gibi yapıp varlığın gerçek adını veya zayıflığını öğrenmeye çalışırım.',
        tepki: 'İmza atmadan tek bir ipucu kopardın; şimdi masada senin de bir kozun var.',
        v: { cephe: 0, taktik: 1, gizlilik: 2, etki: 2, destek: 0, dogaclama: 1 },
        sinif: { duzenbaz: 2, ozan: 2, korucu: 1 }, duzen: -1, etik: 0, alt: 1,
      },
      {
        metin: 'Düşünmeden gücü alırım; yarın ne olacağını yarın çözerim, bugün hayatta kalmamız lazım.',
        tepki: 'Damarlarından yakıcı bir akım geçti; düşman ertesi gün karşında duramadı.',
        v: { cephe: 1, taktik: -2, gizlilik: 0, etki: 1, destek: -2, dogaclama: 2 },
        sinif: { sihirbaz: 3, barbar: 2, buyubagli: 2 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'kuzey-kalesi',
    sahne: 'Sahne 18 · Kuzey Kalesi',
    gorsel: '../../img/sanat/yusufacar-vampir-kalesi.jpg',
    sanatci: 'Yusuf Açar (@yusufacart)',
    sanatciUrl: 'https://www.instagram.com/yusufacart/',
    baslik: 'Uzun sefer bitti. Şehir seni kahraman ilan edip mecliste kalıcı bir koltuk teklif etti. Yarın sabah nasıl uyanmak istersin?',
    secenekler: [
      {
        metin: 'Koltuğu kabul ederim; adil ve kalıcı bir düzen kurmak için masanın içinde kalmak gerekir.',
        tepki: 'Şehrin yeni omurgası sensin; artık verdiğin kararlar doğrudan yasaya dönüşüyor.',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: 1, destek: 2, dogaclama: -2 },
        sinif: { paladin: 2, savasci: 2, rahip: 2 }, duzen: 2, etik: 2, alt: 0,
      },
      {
        metin: 'Teşekkür edip reddederim; sırt çantamı alıp haritanın dışındaki sessiz yollara çıkarım.',
        tepki: 'Sabah sisinde şehri geride bıraktın; hiçbir koltuk açık ufkun yerini tutmaz.',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: -2, destek: 0, dogaclama: 2 },
        sinif: { korucu: 3, druid: 3, kesis: 2 }, duzen: -2, etik: 2, alt: 0,
      },
      {
        metin: 'Meclisi kutlamaya çevirir, yeni maceracılar için bağımsız bir lonca ve sahne açarım.',
        tepki: 'Adın yıllarca han masalarında ve yeni ekiplerin planlarında dolaşacak.',
        v: { cephe: 0, taktik: -1, gizlilik: 0, etki: 2, destek: 1, dogaclama: 2 },
        sinif: { ozan: 3, sihirbaz: 3, barbar: 1 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Koltuğu değil, şehrin kapalı arşivlerine ve yüksek konseyine erişim hakkını isterim.',
        tepki: 'Alkış başkalarının olsun; asıl bilgi ve kaldıraç artık senin elinde.',
        v: { cephe: -1, taktik: 2, gizlilik: 1, etki: 1, destek: -2, dogaclama: -1 },
        sinif: { buyucu: 3, buyubagli: 3, duzenbaz: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
];

const EKSEN_IDLER = EKSENLER.map((e) => e.id);
const SINIF_IDLER = Object.keys(SINIFLAR);

// Monte Carlo (10.000 rastgele + 12 sınıf arketipi) ile dengelenmiş ince ofsetler
export const SINIF_DENGE = {
  savasci: 0.018,
  buyucu: -0.024,
  ozan: 0.016,
  duzenbaz: 0.008,
  rahip: -0.004,
  paladin: 0.002,
  korucu: 0.010,
  druid: 0.012,
  barbar: -0.028,
  kesis: 0.024,
  sihirbaz: -0.004,
  buyubagli: -0.006,
};

// 2D yönelim eşikleri (merkezlenmiş -100..+100 ölçeğinde)
export const YONELIM_ESIK = { duzen: 9, etik: 9 };

function kosinusBenzerlik(a, b) {
  let nokta = 0;
  let normA = 0;
  let normB = 0;
  for (const id of EKSEN_IDLER) {
    const va = a[id] || 0;
    const vb = b[id] || 0;
    nokta += va * vb;
    normA += va * va;
    normB += vb * vb;
  }
  if (normA === 0 || normB === 0) return 0;
  return nokta / (Math.sqrt(normA) * Math.sqrt(normB));
}

function sinirla(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function olcekHesapla() {
  let maxDuzen = 0;
  let maxEtik = 0;
  let ortDuzen = 0;
  let ortEtik = 0;
  const maxEksen = Object.fromEntries(EKSEN_IDLER.map((id) => [id, 0]));
  const ortEksen = Object.fromEntries(EKSEN_IDLER.map((id) => [id, 0]));
  const maxSinif = Object.fromEntries(SINIF_IDLER.map((id) => [id, 0]));
  const ortSinif = Object.fromEntries(SINIF_IDLER.map((id) => [id, 0]));

  for (const soru of SORULAR) {
    const k = soru.secenekler.length || 1;
    maxDuzen += Math.max(...soru.secenekler.map((s) => Math.abs(s.duzen || 0)));
    maxEtik += Math.max(...soru.secenekler.map((s) => Math.abs(s.etik || 0)));
    ortDuzen += soru.secenekler.reduce((t, s) => t + (s.duzen || 0), 0) / k;
    ortEtik += soru.secenekler.reduce((t, s) => t + (s.etik || 0), 0) / k;
    for (const id of EKSEN_IDLER) {
      maxEksen[id] += Math.max(...soru.secenekler.map((s) => Math.abs(s.v?.[id] || 0)));
      ortEksen[id] += soru.secenekler.reduce((t, s) => t + (s.v?.[id] || 0), 0) / k;
    }
    for (const sid of SINIF_IDLER) {
      maxSinif[sid] += Math.max(...soru.secenekler.map((s) => s.sinif?.[sid] || 0));
      ortSinif[sid] += soru.secenekler.reduce((t, s) => t + (s.sinif?.[sid] || 0), 0) / k;
    }
  }
  return { maxDuzen, maxEtik, ortDuzen, ortEtik, maxEksen, ortEksen, maxSinif, ortSinif };
}

const OLCEK = olcekHesapla();

export function sonucHesapla(cevaplar) {
  const hamVektor = Object.fromEntries(EKSEN_IDLER.map((id) => [id, 0]));
  const hamSinif = Object.fromEntries(SINIF_IDLER.map((id) => [id, 0]));
  let duzenHam = 0;
  let etikHam = 0;
  let alt0 = 0;
  let alt1 = 0;
  let yanitSayisi = 0;

  SORULAR.forEach((soru, i) => {
    const idx = cevaplar[i];
    const sec = soru.secenekler[idx];
    if (!sec) return;
    yanitSayisi++;
    for (const id of EKSEN_IDLER) {
      hamVektor[id] += sec.v?.[id] || 0;
    }
    for (const [k, v] of Object.entries(sec.sinif || {})) {
      if (k in hamSinif) hamSinif[k] += v;
    }
    duzenHam += sec.duzen || 0;
    etikHam += sec.etik || 0;
    if (sec.alt === 0) alt0++;
    else alt1++;
  });

  const oranTamam = yanitSayisi / (SORULAR.length || 1);

  // Merkezlenmiş normalize eksen vektörü (-1..+1) ve radar gösterimi (0..100)
  const normVektor = {};
  const eksenYuzde = {};
  let vektorBuyukluk = 0;
  for (const id of EKSEN_IDLER) {
    const payda = (OLCEK.maxEksen[id] || 1) * 0.72;
    const merkezli = hamVektor[id] - OLCEK.ortEksen[id] * oranTamam;
    const n = sinirla(merkezli / payda, -1, 1);
    normVektor[id] = n;
    eksenYuzde[id] = Math.round(sinirla((n + 1) * 50, 6, 98));
    vektorBuyukluk += n * n;
  }
  const tutarlilik = Math.min(1, Math.sqrt(vektorBuyukluk / EKSEN_IDLER.length) * 1.45);

  // Parti rolü puanları (5 rol) — rastgele beklentiye göre merkezlenmiş
  const rolPuan = Object.fromEntries(Object.keys(ROLLER).map((r) => [r, 0]));
  const rolSayac = Object.fromEntries(Object.keys(ROLLER).map((r) => [r, 0]));
  for (const sid of SINIF_IDLER) {
    const s = SINIFLAR[sid];
    const dogr = sinirla(((hamSinif[sid] || 0) - OLCEK.ortSinif[sid] * oranTamam) / (OLCEK.maxSinif[sid] || 1) + 0.5, 0, 1);
    rolPuan[s.rol] += dogr;
    rolSayac[s.rol] += 1;
  }
  for (const r of Object.keys(rolPuan)) {
    rolPuan[r] = rolSayac[r] ? rolPuan[r] / rolSayac[r] : 0.5;
  }
  const maxRol = Math.max(0.01, ...Object.values(rolPuan));

  // 12 sınıf için bileşik skor:
  // %48 6D kosinüs benzerliği + %42 merkezlenmiş doğrudan sınıf puanı + %10 rol tutarlılığı + denge ofseti
  const sinifSkorlari = SINIF_IDLER.map((sid) => {
    const s = SINIFLAR[sid];
    const kos = (kosinusBenzerlik(normVektor, s.vektor) + 1) / 2; // 0..1
    const dogrudan = sinirla(((hamSinif[sid] || 0) - OLCEK.ortSinif[sid] * oranTamam) / ((OLCEK.maxSinif[sid] || 1) * 0.7) + 0.5, 0, 1);
    const rolUyum = rolPuan[s.rol] / maxRol; // 0..1
    const skor = kos * 0.48 + dogrudan * 0.42 + rolUyum * 0.10 + (SINIF_DENGE[sid] || 0);
    return { id: sid, sinif: s, skor, kos, dogrudan };
  }).sort((a, b) => b.skor - a.skor);

  const birinci = sinifSkorlari[0];
  const ikinci = sinifSkorlari[1];
  const ucuncu = sinifSkorlari[2];
  const sinif = birinci.sinif;
  const ikinciSinif = ikinci.sinif;
  const partiRolu = ROLLER[sinif.rol];

  // Alt sınıf seçimi: alt0 vs alt1 dengesi (eşitlikte düzen eğilimine göre deterministik)
  const altIdx = alt1 > alt0 ? 1 : alt1 < alt0 ? 0 : (duzenHam < 0 ? 1 : 0);
  const altSinif = sinif.altSiniflar[altIdx];

  // 2D Yönelim koordinatları (merkezlenmiş -100..+100)
  const duzenSkor = Math.round(sinirla(((duzenHam - OLCEK.ortDuzen * oranTamam) / (OLCEK.maxDuzen || 1)) * 100, -100, 100));
  const etikSkor = Math.round(sinirla(((etikHam - OLCEK.ortEtik * oranTamam) / (OLCEK.maxEtik || 1)) * 100, -100, 100));

  const dKod = duzenSkor >= YONELIM_ESIK.duzen ? 'l' : duzenSkor <= -YONELIM_ESIK.duzen ? 'c' : 'n';
  const eKod = etikSkor >= YONELIM_ESIK.etik ? 'g' : etikSkor <= -YONELIM_ESIK.etik ? 'e' : 'n';
  const aKod = dKod === 'n' && eKod === 'n' ? 'tn' : dKod + eKod;
  const yonelim = YONELIMLER[aKod] || YONELIMLER.tn;

  // Güven yüzdesi (45–98%): 1. ve 2. sınıf arasındaki fark + vektör tutarlılığı
  const fark = Math.max(0, birinci.skor - ikinci.skor);
  const farkSkor = Math.min(1, fark / 0.18);
  const tamamlanma = yanitSayisi / SORULAR.length;
  const guven = Math.round(sinirla(46 + (farkSkor * 32 + tutarlilik * 20) * tamamlanma, 45, 98));

  // Paylaşılabilir kod: sinif-alt-yonelim-d-e (örn. buyucu-0-ln-p38-m12)
  const fKoord = (n) => `${n >= 0 ? 'p' : 'm'}${Math.abs(Math.round(n))}`;
  const kod = `${sinif.id}-${altIdx}-${yonelim.kod}-${fKoord(duzenSkor)}-${fKoord(etikSkor)}`;

  return {
    sinif,
    ikinciSinif,
    ucuncuSinif: ucuncu.sinif,
    altSinif,
    altIdx,
    partiRolu,
    yonelim,
    alignment: yonelim, // geriye dönük uyumluluk
    duzenPuan: duzenHam,
    etikPuan: etikHam,
    duzenSkor,
    etikSkor,
    eksenler: eksenYuzde,
    normVektor,
    guven,
    siraliSiniflar: sinifSkorlari.slice(0, 4).map((x) => ({
      id: x.id,
      ad: x.sinif.ad,
      yuzde: Math.round(sinirla(x.skor * 100, 10, 99)),
    })),
    kod,
  };
}

export function kodCoz(kod) {
  const ham = String(kod || '').trim().toLowerCase();
  const m = ham.match(/^([a-z]+)-([01])-([a-z]{2})(?:-([pm])(\d{1,3})-([pm])(\d{1,3}))?$/);
  if (!m) return null;
  const sinif = SINIFLAR[m[1]];
  const yonelim = YONELIMLER[m[3]];
  if (!sinif || !yonelim) return null;
  const altIdx = Number(m[2]);
  const duzenSkor = m[4] ? sinirla((m[4] === 'p' ? 1 : -1) * Number(m[5]), -100, 100) : yonelim.d * 55;
  const etikSkor = m[6] ? sinirla((m[6] === 'p' ? 1 : -1) * Number(m[7]), -100, 100) : yonelim.e * 55;
  return {
    sinif,
    altSinif: sinif.altSiniflar[altIdx],
    altIdx,
    partiRolu: ROLLER[sinif.rol],
    yonelim,
    alignment: yonelim,
    duzenSkor,
    etikSkor,
    normVektor: sinif.vektor,
    kod: m[0],
  };
}

const ROL_SINERJI = {
  'on-saf': { 'on-saf': 72, strateji: 94, destek: 98, kesif: 86, sosyal: 84 },
  strateji: { 'on-saf': 94, strateji: 70, destek: 88, kesif: 92, sosyal: 85 },
  destek: { 'on-saf': 98, strateji: 88, destek: 68, kesif: 84, sosyal: 90 },
  kesif: { 'on-saf': 86, strateji: 92, destek: 84, kesif: 74, sosyal: 88 },
  sosyal: { 'on-saf': 84, strateji: 85, destek: 90, kesif: 88, sosyal: 72 },
};

export function uyumHesapla(ben, arkadas) {
  if (!ben || !arkadas) return null;
  const ayniSinif = ben.sinif.id === arkadas.sinif.id;
  const ayniRol = ben.sinif.rol === arkadas.sinif.rol;

  const d1 = typeof ben.duzenSkor === 'number' ? ben.duzenSkor : ben.alignment.d * 55;
  const e1 = typeof ben.etikSkor === 'number' ? ben.etikSkor : ben.alignment.e * 55;
  const d2 = typeof arkadas.duzenSkor === 'number' ? arkadas.duzenSkor : arkadas.alignment.d * 55;
  const e2 = typeof arkadas.etikSkor === 'number' ? arkadas.etikSkor : arkadas.alignment.e * 55;

  const dMesafe = Math.abs(d1 - d2); // 0..200
  const eMesafe = Math.abs(e1 - e2); // 0..200
  const dFark = Math.abs(ben.alignment.d - arkadas.alignment.d);
  const eFark = Math.abs(ben.alignment.e - arkadas.alignment.e);

  // 1) Rol uyumu (0..100)
  const rolUyumu = ROL_SINERJI[ben.sinif.rol]?.[arkadas.sinif.rol] ?? 80;

  // 2) Etik & Yönelim uyumu (etik farkı daha kritik, düzen farkı tatlı gerilim üretir)
  const etikUyumu = Math.round(sinirla(100 - eMesafe * 0.42 - dMesafe * 0.14, 18, 99));

  // 3) Taktik denge (vektör kosinüsü: çok zıt değil, birebir aynı da değil -> orta-yüksek tamamlayıcılık)
  const kos = kosinusBenzerlik(ben.normVektor || ben.sinif.vektor, arkadas.normVektor || arkadas.sinif.vektor);
  // İdeal kosinüs ~ 0.15..0.55 (ortak dil + farklı güç alanı)
  const taktikDenge = Math.round(sinirla(92 - Math.abs(kos - 0.30) * 42, 42, 97));

  const puan = Math.round(sinirla(rolUyumu * 0.40 + etikUyumu * 0.35 + taktikDenge * 0.25, 25, 98));

  let etiket = 'Dengeli Parti İkilisi';
  if (ayniSinif && dFark === 0 && eFark === 0) etiket = 'Ayna İkizler';
  else if (!ayniRol && eFark === 0 && puan >= 84) etiket = 'Altın Parti Çekirdeği';
  else if (!ayniRol && eFark <= 1 && dFark === 2) etiket = 'Düzen & Kaos Dinamiği';
  else if (!ayniRol && eFark <= 1) etiket = 'Tamamlayıcı İkili';
  else if (eFark === 2) etiket = 'Yüksek Gerilimli İttifak';
  else if (ayniRol) etiket = 'Aynı Cephenin Ortakları';

  const rolBen = ROLLER[ben.sinif.rol]?.ad || ben.sinif.rol;
  const rolArk = ROLLER[arkadas.sinif.rol]?.ad || arkadas.sinif.rol;

  const anlasma = ayniSinif
    ? `İkiniz de ${ben.sinif.ad} refleksiyle oynuyorsunuz; masada birbirinizin ne yapacağını uzun uzun anlatmadan çözüyorsunuz.`
    : eFark === 0
      ? `Etik eksende aynı taraftasınız (${ben.alignment.ad} + ${arkadas.alignment.ad}); bir sahnede kimin yanında durulacağı konusunda zaman kaybetmezsiniz.`
      : `Farklı önceliklere sahip olmanız (${ben.sinif.ad} + ${arkadas.sinif.ad}) aynı sahnede iki ayrı çıkış yolu görmenizi sağlıyor.`;

  const tamamlama = !ayniRol
    ? `${ben.sinif.ad} (${rolBen}) ile ${arkadas.sinif.ad} (${rolArk}) birbirinin boşluğunu kapatıyor: biri sahayı veya teması tutarken diğeri çözümü bitiriyor.`
    : `İkiniz de ${rolBen} alanında güçlüsünüz; görev bölümü yaptığınızda aynı hatta rakiplerin kırabileceği bir gedik bırakmazsınız.`;

  const surtusme = eFark === 2
    ? `Etik çizginiz zıt (${ben.alignment.ad} vs ${arkadas.alignment.ad}): ganimet ve tutsak kararlarında masada sert tartışma çıkabilir; kırmızı çizgileri Oturum 0'da konuşun.`
    : dFark === 2
      ? `Karar hızınız farklı: ${d1 > d2 ? ben.sinif.ad : arkadas.sinif.ad} kural ve plan isterken ${d1 < d2 ? ben.sinif.ad : arkadas.sinif.ad} kapıyı çalmadan açmak isteyecek.`
      : ayniSinif
        ? `Aynı kör noktaları paylaşma riskiniz var; yanınıza farklı rolden üçüncü bir oyuncu geldiğinde parti çok rahatlar.`
        : `Yöntem farkı çıksa da kimin konuşup kimin hamle yapacağı netleştiğinde masanın en akıcı ikilisi olursunuz.`;

  const masaNotu = !ayniRol
    ? `Masa önerisi: ${ben.sinif.ad} ilk teması veya hazırlığı açsın, ${arkadas.sinif.ad} ikinci hamleyle kilidi kapatsın.`
    : `Masa önerisi: Aynı rolde üst üste binmemek için biriniz doğrudan aksiyonu, diğeriniz çevre kontrolünü üstlensin.`;

  return {
    puan,
    rolUyumu,
    etikUyumu,
    taktikDenge,
    etiket,
    anlasma,
    tamamlama,
    surtusme,
    masaNotu,
  };
}

export function paylasimMetni(sonuc, url) {
  return [
    `D&D Kişilik Testi sonucum: ${sonuc.alignment.ad} — ${sonuc.sinif.ad} (${sonuc.altSinif.ad})`,
    `Parti rolü: ${sonuc.partiRolu.ad} · Güven: %${sonuc.guven} · İkinci yatkınlık: ${sonuc.ikinciSinif.ad}`,
    `Senin sınıfın ne? Testi çöz, parti uyumumuzu karşılaştıralım: ${url}`,
  ].join('\n');
}

export function aiPromptUret(sonuc) {
  const eksenSatir = EKSENLER.map((e) => `${e.ad}: %${sonuc.eksenler?.[e.id] ?? 50}`).join(', ');
  return [
    `Bir D&D 5e kişilik analizinde sonucum şu çıktı:`,
    `- Sınıf: ${sonuc.sinif.ad} (${sonuc.sinif.en}) — Güven: %${sonuc.guven}`,
    `- Alt Sınıf: ${sonuc.altSinif.ad} (${sonuc.altSinif.en})`,
    `- Parti Rolü: ${sonuc.partiRolu.ad}`,
    `- Yönelim: ${sonuc.alignment.ad} (${sonuc.alignment.en}) [Düzen: ${sonuc.duzenSkor}, Etik: ${sonuc.etikSkor}]`,
    `- İkinci yatkınlık: ${sonuc.ikinciSinif.ad}`,
    `- Eksen dağılımı: ${eksenSatir}`,
    ``,
    `Bu profili davranışsal bir çerçeve olarak kullan. Klişe övgü yapmadan:`,
    `1) Bu kombinasyonun hem FRP masasında hem günlük kararlarda en sık düştüğü 3 kör noktayı söyle,`,
    `2) Baskı altında ve belirsizlikte karar verme biçimimi analiz et,`,
    `3) Ardından benden şu an yaşadığım bir durumu yazmamı iste ve bu profile uygun somut bir adım öner.`,
  ].join('\n');
}
