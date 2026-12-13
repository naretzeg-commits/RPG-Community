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
    ozet: 'Grup köprü başında ne yapacağını tartışırken sen ilk arabayı kimin geçireceğini düşünüyorsun. Kararlarında, arkadaşlarının güvenebileceği bir görev üstlenme isteği öne çıkıyor.',
    guclu: [
      'Belirsiz bir planı herkesin takip edebileceği ilk adıma çevirirsin.',
      'İşler ters gittiğinde arkadaşlarına toparlanacak zaman kazandırırsın.',
    ],
    kor: [
      'Öne çıkmadan önce bir başkasının o sahnede denemek istediği bir şey var mı, sor.',
      'Bir görevi tek başına üstlenirsen yardım isteyen arkadaşını gözden kaçırabilirsin.',
    ],
    masaRol: 'Sorumluluğu paylaşarak grubun ilk adımı atmasını sağlarsın.',
    altSiniflar: [
      { ad: 'Savaş Ustası', en: 'Battle Master', ozet: 'Kimin nerede durduğunu hesaba katarsın. İyi bir hamle sana göre arkadaşına fırsat yaratır.' },
      { ad: 'Şampiyon', en: 'Champion', ozet: 'Karar verdiğinde sonuna kadar gidersin. Masada seni en iyi anlatan söz “Önce ben denerim.”' },
    ],
  },
  buyucu: {
    id: 'buyucu', ad: 'Büyücü', en: 'Wizard', gorsel: 'buyucu.jpg', karakterId: 'buyucu', rol: 'strateji',
    vektor: { cephe: -0.55, taktik: 0.98, gizlilik: 0.05, etki: -0.10, destek: 0.15, dogaclama: -0.60 },
    ozet: 'Kapının altından ışık sızdığında önce günün hangi saatinde olduğunuzu soruyorsun. Cevaplarında küçük bir ayrıntıdan bütün sahneyi yeniden anlamlandırma merakı var.',
    guclu: [
      'Başkalarının birbirinden bağımsız gördüğü ipuçları arasında bağ kurarsın.',
      'Gözden kaçan bir varsayımı tek soruyla sınayabilirsin.',
    ],
    kor: [
      'Bütün cevapları beklerken iyi bir fırsatın geçip gitmesine dikkat et.',
      'Kurduğun bağlantıyı masaya anlat. Arkadaşların sonuca nasıl vardığını bilmiyor olabilir.',
    ],
    masaRol: 'İpuçlarını bir araya getirir, planı değiştirecek ayrıntıyı ararsın.',
    altSiniflar: [
      { ad: 'Kehanet Okulu', en: 'School of Divination', ozet: 'İki olası sonu da baştan düşünürsün. Tahminin tutmadığında bile elinde ikinci bir yol vardır.' },
      { ad: 'Evokasyon Okulu', en: 'School of Evocation', ozet: 'Biriken bilgiyi doğru anda kullanmayı seversin. Tek bir kararla sahnenin akışını değiştirmek istersin.' },
    ],
  },
  ozan: {
    id: 'ozan', ad: 'Ozan', en: 'Bard', gorsel: 'ozan.jpg', karakterId: 'ozan', rol: 'sosyal',
    vektor: { cephe: -0.35, taktik: 0.20, gizlilik: 0.25, etki: 0.96, destek: 0.65, dogaclama: 0.45 },
    ozet: 'Bir tartışmada söz sırası sürekli aynı iki kişiye geliyorsa sen masanın sessiz tarafına dönüyorsun. Başkalarının anlatacaklarını ortaya çıkarmak senin için de bir macera.',
    guclu: [
      'Gergin bir konuşmada iki tarafın da kabul edebileceği bir cümle bulursun.',
      'Sessiz kalan oyuncuya karakterinin parlayabileceği bir soru yöneltirsin.',
    ],
    kor: [
      'İyi bir hikâye bulduğunda gerçeği kiminle paylaştığını hatırlamaya çalış.',
      'Bazen bir arkadaşının kendi adına konuşması gerekir. Sözü ona bırakmayı dene.',
    ],
    masaRol: 'İnsanları konuşturur, masadaki sessizliği bir davete çevirirsin.',
    altSiniflar: [
      { ad: 'Bilgi Koleji', en: 'College of Lore', ozet: 'Herkesin unuttuğu bir isim veya eski bir türkü, bir sonraki konuşmanın kapısını sana açabilir.' },
      { ad: 'Cesaret Koleji', en: 'College of Valor', ozet: 'Başkalarının cesareti kırıldığında ilk sözü sen alırsın. En iyi hikâyelerin çoğunda başrol arkadaşlarındadır.' },
    ],
  },
  duzenbaz: {
    id: 'duzenbaz', ad: 'Düzenbaz', en: 'Rogue', gorsel: 'duzenbaz.jpg', karakterId: 'duzenbaz', rol: 'kesif',
    vektor: { cephe: -0.20, taktik: 0.45, gizlilik: 0.98, etki: 0.45, destek: -0.50, dogaclama: 0.30 },
    ozet: 'Çarşıda herkes kaçan ulağı gördü. Sen onu görünce tezgâhını aceleyle kapatan esnafı da fark ettin. Seçimlerin, bir olayın kıyısında kalmış ayrıntılara duyduğun ilgiyi gösteriyor.',
    guclu: [
      'İlk plan işlemediğinde aklına kısa sürede başka bir yol gelir.',
      'Birinin anlatmayı özellikle atladığı noktayı sezersin.',
    ],
    kor: [
      'Ayrı hareket edeceksen gruba nerede buluşacağınızı söyle.',
      'Sakladığın bilgiyi ne zaman paylaşacağını belirle. Bir sürpriz arkadaşının kararını boşa çıkarabilir.',
    ],
    masaRol: 'Başkalarının atladığı fırsatları fark eder, gruba yeni bir yol açarsın.',
    altSiniflar: [
      { ad: 'Zihin Ustası', en: 'Mastermind', ozet: 'Önce kimin ne istediğini çözersin. Bir cümlenin etkisini, onu kimin söylediği kadar önemsersin.' },
      { ad: 'Hırsız', en: 'Thief', ozet: 'Bir anlığına açılan fırsatı değerlendirirsin. Doğaçlama yaparken etraftaki sıradan eşyalar işine yarar.' },
    ],
  },
  rahip: {
    id: 'rahip', ad: 'Rahip', en: 'Cleric', gorsel: 'rahip.jpg', karakterId: 'rahip', rol: 'destek',
    vektor: { cephe: 0.25, taktik: 0.35, gizlilik: -0.50, etki: 0.35, destek: 0.98, dogaclama: -0.25 },
    ozet: 'İlk iş olarak masadaki boş sandalyenin sahibini soruyorsun. Seçimlerinde birinin başına gelenleri anlamak ve yoluna devam edebilmesine yardım etmek belirleyici.',
    guclu: [
      'Grupta zorlanan kişiyi erken fark edersin.',
      'Bir iyiliğin iki macera sonra bambaşka bir kapı açabileceğini bilirsin.',
    ],
    kor: [
      'Her sorumluluğu üstlenmeden önce karakterinin kendi isteğine de yer aç.',
      'Yardım etmeye karar verdiğinde karşındaki kişiye ne istediğini sormayı unutma.',
    ],
    masaRol: 'Grubun birbirine güvenmesini sağlar, geride kalanı gözetirsin.',
    altSiniflar: [
      { ad: 'Yaşam Alanı', en: 'Life Domain', ozet: 'Birinin yeniden ayağa kalkıp kendi kararını verebildiği an, senin için sahnenin dönüm noktasıdır.' },
      { ad: 'Bilgi Alanı', en: 'Knowledge Domain', ozet: 'Bir geleneğin ardındaki nedeni öğrenmek istersin. Zor bir seçimin ortasında doğru soruyu çoğu kez sen sorarsın.' },
    ],
  },
  paladin: {
    id: 'paladin', ad: 'Paladin', en: 'Paladin', gorsel: 'paladin.jpg', karakterId: 'sovalye', rol: 'on-saf',
    vektor: { cephe: 0.80, taktik: 0.25, gizlilik: -0.55, etki: 0.72, destek: 0.75, dogaclama: -0.45 },
    ozet: 'Hancı gecenin sonunda sözünü unutabilir. Sen ertesi sabah kimin kapısını çalman gerektiğini hatırlıyorsun. Verdiğin sözler, karakterinin sıradaki hamlesini belirliyor.',
    guclu: [
      'Karar vermek zorlaştığında masaya ortak amacınızı hatırlatırsın.',
      'Bir başkasını korumak için bedel ödemeye gönüllüsün.',
    ],
    kor: [
      'Karakterinin yemini diğer oyuncuları ne kadar bağlıyor? Bunu birlikte konuşun.',
      'Karşındaki kişi fikrini değiştirdiyse ona bunu gösterebileceği bir fırsat tanı.',
    ],
    masaRol: 'Grubun kimlere ne söz verdiğini hatırlatır, zor kararların sorumluluğunu alırsın.',
    altSiniflar: [
      { ad: 'Adanmışlık Yemini', en: 'Oath of Devotion', ozet: 'Sözünü tutmak zorlaştığında bile insanların sana güvenebilmesini istersin.' },
      { ad: 'İntikam Yemini', en: 'Oath of Vengeance', ozet: 'Haksızlığa uğrayan kişinin adını ve hikâyesini unutmazsın. Hesabı neyin kapatacağına karar vermek sana düşer.' },
    ],
  },
  korucu: {
    id: 'korucu', ad: 'Korucu', en: 'Ranger', gorsel: 'korucu.jpg', karakterId: 'korucu', rol: 'kesif',
    vektor: { cephe: 0.30, taktik: 0.40, gizlilik: 0.85, etki: -0.50, destek: 0.10, dogaclama: 0.65 },
    ozet: 'Yağmurdan sonra yol birden ikiye ayrılıyor. Sen en son hangi patikanın kullanıldığını anlamak için çamura bakıyorsun. Kararlarında çevreyi okuyup gruba yol gösterme eğilimi baskın.',
    guclu: [
      'Bir yere varmadan önce yolculuğun nerede aksayacağını düşünürsün.',
      'Küçük değişikliklerden birinin az önce buradan geçtiğini çıkarabilirsin.',
    ],
    kor: [
      'Önden giderken arkanda bıraktığın grubun ritmini kontrol et.',
      'İlk izin seni götürdüğü yer aklına çok yattıysa tersini gösteren bir işaret de ara.',
    ],
    masaRol: 'Rotayı okur, yolculuğun geri kalanını etkileyen işaretleri seçersin.',
    altSiniflar: [
      { ad: 'Avcı', en: 'Hunter', ozet: 'Bir işaretin peşini kolay bırakmazsın. Birbirini tutmayan ikinci bir iz, merakını iyice artırır.' },
      { ad: 'Ufuk Gezgini', en: 'Horizon Walker', ozet: 'Haritanın bittiği yerde grubun ilk adımı atmasına yardım edersin. Yolculuk boyunca en çok sınır boylarını merak edersin.' },
    ],
  },
  druid: {
    id: 'druid', ad: 'Druid', en: 'Druid', gorsel: 'druid.jpg', karakterId: 'druid', rol: 'destek',
    vektor: { cephe: 0.05, taktik: 0.15, gizlilik: 0.35, etki: -0.25, destek: 0.78, dogaclama: 0.88 },
    ozet: 'Köyün değirmeni dönsün diye derenin yatağı değiştirilecek. Sen, aşağıdaki tarlaları kimin sulayacağını soruyorsun. Tercihlerinde bir kararın ertesi gün yaratacağı sonuçlar da yer tutuyor.',
    guclu: [
      'Çözüm ararken çevreden ve elinizdeki doğal imkânlardan yararlanırsın.',
      'Bir anlaşmanın masada bulunmayanları nasıl etkileyeceğini düşünürsün.',
    ],
    kor: [
      'Herkesin ihtiyacını gözetmeye çalışırken karar süresini aşabilirsin.',
      'Seni kaygılandıran uzun vadeli sonucu somut bir örnekle anlatmayı dene.',
    ],
    masaRol: 'Bugünkü kararın yarın kimi etkileyeceğini düşünür, çevreyi oyuna katarsın.',
    altSiniflar: [
      { ad: 'Toprak Çemberi', en: 'Circle of the Land', ozet: 'Aynı patikaya döndüğünde nelerin değiştiğini fark edersin. Araziyi tanımak sana yeni seçenekler verir.' },
      { ad: 'Ay Çemberi', en: 'Circle of the Moon', ozet: 'Koşullar değişince grubun o anda ihtiyaç duyduğu görevi üstlenirsin. Bazen iz sürer, bazen geride kalanı beklersin.' },
    ],
  },
  barbar: {
    id: 'barbar', ad: 'Barbar', en: 'Barbarian', gorsel: 'barbar.jpg', karakterId: 'barbar', rol: 'on-saf',
    vektor: { cephe: 0.96, taktik: -0.60, gizlilik: -0.25, etki: 0.00, destek: 0.05, dogaclama: 0.92 },
    ozet: 'Kervanbaşı kararını verene kadar köprünün boşalmasını bekleyebilirdin. Sen ilk arabanın yanına yürüdün. Birinin harekete geçmesi gerektiğinde o kişi olmayı seçiyorsun.',
    guclu: [
      'Uzayan tartışmayı küçük ve uygulanabilir bir denemeyle sonuçlandırabilirsin.',
      'Tehlike karşısında ilk adımı atarak çekinen arkadaşına cesaret verirsin.',
    ],
    kor: [
      'Harekete geçmeden hemen önce gruba işaret ver. Henüz söyleyemedikleri bir şey olabilir.',
      'Karakterinin öfkesini nelerin yatıştırdığını da düşün. Bu, ekibe sana ulaşacak bir yol verir.',
    ],
    masaRol: 'Grup kararsız kaldığında ilk sorumluluğu alır, diğerlerinin harekete geçmesini kolaylaştırırsın.',
    altSiniflar: [
      { ad: 'Totem Savaşçısı', en: 'Path of the Totem Warrior', ozet: 'Sevdiğin birini korumak için neyi göze alacağını bilirsin. Gücünü nereden aldığını anlatan küçük bir hatıra taşı.' },
      { ad: 'Vahşi Hiddet', en: 'Path of the Berserker', ozet: 'Sabırsızlandığın anları oyuna katmayı seversin. Arkadaşların hamleni önceden sezebilsin diye bir işaret belirle.' },
    ],
  },
  kesis: {
    id: 'kesis', ad: 'Keşiş', en: 'Monk', gorsel: 'kesis.jpg', karakterId: 'kesis', rol: 'kesif',
    vektor: { cephe: 0.55, taktik: 0.45, gizlilik: 0.72, etki: -0.55, destek: 0.15, dogaclama: -0.35 },
    ozet: 'Herkes konuşurken bekliyorsun. Kuryenin bakışı bir anlığına kapıya kaydığında harekete geçiyorsun. Cevaplarında zamanlama ve dikkat öne çıkıyor.',
    guclu: [
      'Bir sahnenin hızlandığı anı erken fark edersin.',
      'Plan bozulduğunda elindeki sınırlı imkânlarla yeni bir yol bulabilirsin.',
    ],
    kor: [
      'Beklerken neyi gözlediğini yüksek sesle anlat. Masadakiler de sana katılabilsin.',
      'Bir işi tek başına çözebildiğinde bile bir arkadaşına pay bırakmayı dene.',
    ],
    masaRol: 'Hareket etmek için doğru anı kollar, plan aksadığında hızla uyum sağlarsın.',
    altSiniflar: [
      { ad: 'Açık El Yolu', en: 'Way of the Open Hand', ozet: 'Birinin duruşundaki küçük değişikliği okursun. Gerilimi düşürmek için araya ne zaman gireceğine dikkat edersin.' },
      { ad: 'Gölge Yolu', en: 'Way of Shadow', ozet: 'Dikkatler başka yöne döndüğünde senin sıran gelir. Bir sahneye ne zaman gireceğini seçmekten hoşlanırsın.' },
    ],
  },
  sihirbaz: {
    id: 'sihirbaz', ad: 'Sihirbaz', en: 'Sorcerer', gorsel: 'efsuncu.jpg', karakterId: 'efsuncu', rol: 'sosyal',
    vektor: { cephe: -0.25, taktik: -0.38, gizlilik: -0.10, etki: 0.82, destek: -0.10, dogaclama: 0.94 },
    ozet: 'Planın tam ortasında beklenmedik bir şey oluyor. Sen hemen “Bunu nasıl kullanabiliriz?” diye soruyorsun. Hazırlıksız yakalandığın anlarda doğaçlamaya güveniyorsun.',
    guclu: [
      'Daha önce işe yarayan bir fikri bambaşka bir durumda deneyebilirsin.',
      'Kendi karakterinin duygularını sahnenin parçası hâline getirirsin.',
    ],
    kor: [
      'Sürprizin sonucuna bütün grup katlanacaksa önce onların fikrini al.',
      'Başarılı olduğunda hangi ayrıntının işine yaradığını hatırla. Sonra yine gerekebilir.',
    ],
    masaRol: 'Beklenmedik gelişmelere hızla karşılık verir, duygularını oyuna taşırsın.',
    altSiniflar: [
      { ad: 'Ejderha Kanı', en: 'Draconic Bloodline', ozet: 'Geçmişinden gelen bir yükü veya mirası oyuna taşımak istersin. Onu ilk kimin fark ettiğini düşün.' },
      { ad: 'Vahşi Büyü', en: 'Wild Magic', ozet: 'Sonucu kestiremediğin anlar seni heyecanlandırıyor. Ters giden bir denemeyi hikâyenin devamına çevirebilirsin.' },
    ],
  },
  buyubagli: {
    id: 'buyubagli', ad: 'Büyübağlı', en: 'Warlock', gorsel: 'kara-buyucu.jpg', karakterId: 'antlasmaci', rol: 'strateji',
    vektor: { cephe: -0.15, taktik: 0.65, gizlilik: 0.45, etki: 0.72, destek: -0.62, dogaclama: 0.20 },
    ozet: 'Kapının anahtarını veren kişi hiçbir şey istemedi. Sen de tam bu yüzden geri dönüp adını sordun. Kararlarında bir teklifin görünmeyen bedelini öğrenme isteği var.',
    guclu: [
      'Başkalarının geri çevirdiği bir teklifte pazarlık payını fark edersin.',
      'Karakterinin geçmişte verdiği bir sözü bugünkü maceraya taşıyabilirsin.',
    ],
    kor: [
      'Bir anlaşmayı kabul etmeden önce bedeli kimin ödeyeceğini netleştir.',
      'Sırrının bir kısmını başka bir oyuncuyla paylaş. Böylece o da hikâyene katılabilir.',
    ],
    masaRol: 'Teklifleri ve karşılıklarını tartar, gizli kalmış çıkarları masaya getirirsin.',
    altSiniflar: [
      { ad: 'Ulu Eskiler', en: 'The Great Old One', ozet: 'Açıklaması güç bir işaret gördüğünde peşine düşersin. Cevabı öğrenmek için nereye kadar gideceğini düşün.' },
      { ad: 'Şeytani Pazarlık', en: 'The Fiend', ozet: 'Karşı tarafın senden ne istediğini anlamaya çalışırsın. Pazarlığa oturmadan önce vazgeçmeyeceğin şeyi belirle.' },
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
        metin: 'Araya girip yazılı arama emrini isterim. Muhafız da olsa çantaya öylece el koyamaz.',
        tepki: 'Muhafız boş ceplerini yoklayıp kapıya yöneliyor. Kurye masaya bakır bir kırlangıç bırakıyor.',
        iz: 'handaki muhafızdan yazılı emir istedin', yanki: 'Kurye meclisin ön sırasında. Yakanda onun bakır kırlangıcı var.',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: 1, destek: 1, dogaclama: -1 },
        sinif: { paladin: 3, savasci: 1, buyucu: 1 }, duzen: 2, etik: 2, alt: 0,
      },
      {
        metin: 'Tabureyi devirip herkes o tarafa bakarken kuryeye mutfağın arka kapısını gösteririm.',
        tepki: 'Kurye avluda gözden kayboluyor. Sabah kapının eşiğinde kardan bir kırlangıç buluyorsun.',
        iz: 'kuryeye kaçacak bir yol açtın', yanki: 'Arka kapıdan, handa kaçmasına yardım ettiğin kurye giriyor.',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: 0, destek: 1, dogaclama: 1 },
        sinif: { duzenbaz: 3, korucu: 1, sihirbaz: 1 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: '“Komutanınla eski dostuz,” diye blöf yaparım. “Gel, çantayı bir de onun önünde açalım.”',
        tepki: 'Muhafızın eli çantadan çekiliyor. “Komutana benden selam söyle,” diyor kurye, gülerek.',
        iz: 'komutanın adını kullanıp muhafızı caydırdın', yanki: 'Kurye seni “Komutanın en eski dostu” diye tanıtıyor.',
        v: { cephe: -1, taktik: 0, gizlilik: 0, etki: 2, destek: 1, dogaclama: 1 },
        sinif: { ozan: 3, sihirbaz: 1, rahip: 1 }, duzen: -2, etik: 2, alt: 0,
      },
      {
        metin: 'Bir şey söylemem. Mührün şeklini ve çantayı muhafızdan kimin teslim aldığını aklıma yazarım.',
        tepki: 'Kuryeyi götürüyorlar. Muhafızın cebine bir bakır kırlangıç girdiğini yalnız sen görüyorsun.',
        iz: 'müdahale etmeden mührün izini sürdün', yanki: 'Kuryeyi götüren muhafız meclise giriyor. Cebindeki bakır kırlangıcı tanıyorsun.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 0, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, buyucu: 1, kesis: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'sisli-kopru',
    sahne: 'Sahne 2 · Sisli Köprü',
    gorsel: '../../img/sahne/pf2e-kopru.jpg',
    baslik: 'İki yük arabası köprünün ortasında burun buruna. Su ilk kemeri yuttu. Arabacılar hâlâ kimin geri gideceğini tartışıyor.',
    secenekler: [
      {
        metin: 'Hafif arabayı geri aldırır, iki yakaya da geçiş sırasını bildiririm.',
        tepki: 'Son tekerlek kıyıya vardığında köprünün korkuluğu kopuyor. Arabacılar ilk kez birbirine bakıyor.',
        iz: 'köprüde geçiş sırasını kurdun', yanki: 'Bir vakitler sıraya soktuğun iki arabacı şimdi yaralıları taşıyor.',
        v: { cephe: 2, taktik: 1, gizlilik: -1, etki: 1, destek: 1, dogaclama: -1 },
        sinif: { savasci: 3, paladin: 2 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Ekibimi alır, kemerin altındaki eski keçi yoluna bakarım.',
        tepki: 'İlk adımda taşlar kayıyor. Virajın ardında kuru bir patika var. Yukarıdaki kavga hâlâ duyuluyor.',
        iz: 'köprüde sıkışınca ikinci bir yol aradın', yanki: 'Köprünün altındaki eski patikayı uzaktan tanıyorsun.',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: -1, destek: 0, dogaclama: 2 },
        sinif: { korucu: 3, druid: 2, duzenbaz: 1 }, duzen: -1, etik: 0, alt: 0,
      },
      {
        metin: 'Atı sakinleştirip arabanın önünü çeviririm. Tartışmayı kıyıda sürdürsünler.',
        tepki: 'Topuğuna kadar suya batıyorsun. Araba dönünce geridekiler de omuz veriyor.',
        iz: 'köprüde ilk yükü sen omuzladın', yanki: 'Bir arabacı seni görüp “Köprüde bize yardım eden o!” diye bağırıyor.',
        v: { cephe: 2, taktik: -2, gizlilik: -1, etki: 0, destek: 0, dogaclama: 2 },
        sinif: { barbar: 3, savasci: 1 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Acelesi olan tüccara bir fiyat söylerim. Öderse önce onun yükünü geçiririz.',
        tepki: 'Tüccar keseyi avucuna sıkıştırıyor. Arkadaki yolcular onun armasını unutmuyor.',
        iz: 'köprüde geçişi bir kazanca çevirdin', yanki: 'Köprüyü geçirdiğin tüccarın arması erzak arabalarında dalgalanıyor.',
        v: { cephe: 0, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 2, duzenbaz: 2, ozan: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'yasak-harita',
    sahne: 'Sahne 3 · Kayıp Mühür',
    gorsel: '../../img/sahne/kayip-muhur.jpg',
    baslik: 'Yanmış arşivde tek bir harita sağlam kalmış. Ön yüzünde gömünün yeri, arkasında başkanın rüşvet defteri var.',
    secenekler: [
      {
        metin: 'Haritayı kopyalar, kenar notlarının şifresini çözene kadar beklerim.',
        tepki: 'Mum tükenmek üzereyken iki yolun aslında aynı uçuruma çıktığını fark ediyorsun.',
        iz: 'arşivdeki notların şifresini çözdün', yanki: 'Rehberin sattığı yol, haritada şifresini çözdüğün sahte güzergâh.',
        v: { cephe: -1, taktik: 2, gizlilik: 1, etki: -1, destek: 0, dogaclama: -2 },
        sinif: { buyucu: 3, kesis: 2 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Listeyi meclisin kapısına asarım. Sabah pazara gelen herkes okusun.',
        tepki: 'İlk okuyan, tezgâhı elinden alınan bir terzi. Öğlene kadar kapının önü dilekçelerle doluyor.',
        iz: 'rüşvet listesini herkesin göreceği yere astın', yanki: 'Rehberin alacaklısı, meclis kapısına astığın listede de vardı.',
        v: { cephe: 1, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { paladin: 2, rahip: 2, ozan: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Başkanla yalnız görüşürüm. Sessizliğimin karşılığı mühürlü bir sefer izni.',
        tepki: 'Başkan belgeyi imzalıyor. Ardından kâtibine dönüp senin adını da deftere yazdırıyor.',
        iz: 'başkanın sırrını sefer iznine çevirdin', yanki: 'Rehberin kesesinde, sefer iznini veren başkanın mührü var.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 2 }, duzen: 2, etik: -2, alt: 1,
      },
      {
        metin: 'Haritayı alıp şafaktan önce yola çıkarım. Hazineye ilk ulaşan ben olacağım.',
        tepki: 'Şehrin kapıları açıldığında sen çoktan ilk menzil taşının gölgesindesin.',
        iz: 'gömünün peşine herkesten önce düştün', yanki: 'Şafak vakti geçtiğin menzil taşı, rakiplerinin haritasında işaretli.',
        v: { cephe: 0, taktik: -1, gizlilik: 1, etki: -1, destek: -1, dogaclama: 2 },
        sinif: { korucu: 2, sihirbaz: 2, barbar: 1 }, duzen: -2, etik: -1, alt: 1,
      },
    ],
  },
  {
    id: 'gece-nobeti',
    sahne: 'Sahne 4 · Gece Nöbeti',
    gorsel: '../../img/sahne/cthulhu-fener.jpg',
    baslik: 'Nöbetinde çadırların dışında yaralı bir izci beliriyor. Avucunda bir bıçak var. Soğuktan adını söyleyemiyor.',
    secenekler: [
      {
        metin: 'Feneri indirip elindekini bırakmasını beklerim. Sonra yarasını sararım.',
        tepki: 'İzci başını sallıyor. Az sonra sargının ucuna kömürle küçük bir yol çiziyor.',
        iz: 'yaralı izciye yardım ettin', yanki: 'İzcinin sargıya çizdiği yol burada ikiye ayrılıyor.',
        v: { cephe: 0, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, druid: 2, paladin: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Yerdeki izleri incelerim. Onu buraya kadar izleyen biri var mı?',
        tepki: 'Karda tek sıra ayak izi uzanıyor. İzci bir kayanın dibine çöküp nefes alıyor.',
        iz: 'nöbette karar vermeden önce izleri okudun', yanki: 'Nöbet gecesi gördüğün tek sıra ayak izi burada kesiliyor.',
        v: { cephe: 1, taktik: 1, gizlilik: 2, etki: -1, destek: 0, dogaclama: -1 },
        sinif: { kesis: 3, korucu: 2 }, duzen: 1, etik: 0, alt: 0,
      },
      {
        metin: 'Herkesi uyandırırım. Kim olduğunu öğrenene kadar izciyi gözetim altında tutarız.',
        tepki: 'Sabah tuttuğunuz kayda üç kişi imza atıyor. İzci adını yazdığı satırı katlayıp kapatıyor.',
        iz: 'izcinin sorumluluğunu bütün ekibe açtın', yanki: 'Nöbet defterinde izcinin gizlediği ad, yol taşına kazınmış.',
        v: { cephe: 2, taktik: 1, gizlilik: -1, etki: 0, destek: 1, dogaclama: -1 },
        sinif: { savasci: 3, paladin: 1, buyucu: 1 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'İzcinin düşürdüğü çantayı sessizce alırım. Önce içindeki haritaya ve erzağa bakarım.',
        tepki: 'Çantadan katlanmış bir geçit haritası çıkıyor. Bir köşesi aceleyle koparılmış.',
        iz: 'izcinin çantasındaki haritayı kendine aldın', yanki: 'İzciden aldığın haritanın yırtık köşesi tam buraya denk geliyor.',
        v: { cephe: 1, taktik: 0, gizlilik: 2, etki: 0, destek: -2, dogaclama: 1 },
        sinif: { duzenbaz: 3, barbar: 1, buyubagli: 1 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'lonca-vergisi',
    sahne: 'Sahne 5 · Lonca Pazarlığı',
    gorsel: '../../img/sahne/fate-galata.jpg',
    baslik: 'Liman loncası teknenin çıkış ücretini üçe katladı. Gelgit dönmeden yola çıkamazsanız bir gün kaybedeceksiniz.',
    secenekler: [
      {
        metin: 'Liman tüzüğünü açar, muafiyet maddesini başkana yüksek sesle okurum.',
        tepki: 'Kâtip fazladan yazdığı iki kalemi siliyor. Başkan, tüzüğün ertesi gün değişeceğini söylüyor.',
        iz: 'limanda muafiyet maddesini buldun', yanki: 'Liman tüzüğünü okuduğun kâtip seni tanıyor.',
        v: { cephe: -1, taktik: 2, gizlilik: 0, etki: 1, destek: 0, dogaclama: -2 },
        sinif: { buyucu: 3, paladin: 1, kesis: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Başkana bir ortaklık teklif ederim. Dönüşte herkes bu seferi onun adıyla anacak.',
        tepki: 'Başkan geçiş belgesini imzalıyor. Sen daha rıhtıma varmadan teknenin adına kendi adını ekletmiş.',
        iz: 'lonca başkanını ortaklıkla ikna ettin', yanki: 'Liman ortağın, baloda seni bütün konuklara tanıtmak istiyor.',
        v: { cephe: -1, taktik: 0, gizlilik: 0, etki: 2, destek: 1, dogaclama: 1 },
        sinif: { ozan: 3, sihirbaz: 2 }, duzen: -1, etik: 1, alt: 0,
      },
      {
        metin: 'Gece sisini bekleyip limandan sessizce ayrılırım.',
        tepki: 'Sabah yoklamasında kâtibin önünde boş bir iskele ve adı okunmamış bir tekne kalıyor.',
        iz: 'limandan kimseye görünmeden ayrıldın', yanki: 'Liman yoklamasında seni arayan kâtip baloda karşına çıkıyor.',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: -1, destek: 0, dogaclama: 1 },
        sinif: { duzenbaz: 3, korucu: 2 }, duzen: -2, etik: 0, alt: 1,
      },
      {
        metin: 'Başkanın bir rakibi hakkında bildiklerimi söyler, bize özel bir geçiş mührü isterim.',
        tepki: 'Mühür elinde. Balmumu henüz sıcakken başkanın rakibi bir sonraki masadan kalkıyor.',
        iz: 'bildiklerini geçiş mührü karşılığında sattın', yanki: 'Baloya girişte limandan aldığın mühür bütün kapıları açıyor.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'bozkir-salgini',
    sahne: 'Sahne 6 · Bozkır Köyü',
    gorsel: '../../img/sahne/bozkir.jpg',
    baslik: 'Bozkır köyünün tek kuyusunda kara bir büyü var. İki günlük şifa malzemen kaldı. Yarın akşam başka bir köyde seni bekliyorlar.',
    secenekler: [
      {
        metin: 'Görevi bir gün erteler, elimdeki şifa malzemesinin tamamını köye bırakırım.',
        tepki: 'Gün ağarırken boş çantanı geri getiriyorlar. Dibine bir avuç meşe palamudu koymuşlar.',
        iz: 'yolculuğunu erteleyip köye yardım ettin', yanki: 'Köyden getirdiğin meşe palamutları avucunda çatlıyor.',
        v: { cephe: 0, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, paladin: 2 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Büyünün kaynağını ararım. Suyu karartan tılsımı bulursam şifa kesem dolu kalır.',
        tepki: 'Kayaların arasındaki tılsım söndüğünde kuyunun dibinde yıllar önce düşmüş bir yüzük görünüyor.',
        iz: 'kuyudaki büyünün kaynağını araştırdın', yanki: 'Kuyuda gördüğün yüzüğün eşi bir ağacın dalında asılı.',
        v: { cephe: 0, taktik: 1, gizlilik: 1, etki: -1, destek: 2, dogaclama: 2 },
        sinif: { druid: 3, korucu: 2 }, duzen: 0, etik: 2, alt: 0,
      },
      {
        metin: 'Malzemenin yarısını bırakırım. Kuyunun başında sabaha kadar sürecek bir nöbet kurarız.',
        tepki: 'Çoban, sabah nöbetini üstleniyor. Sen yola çıkarken uzaktan su kovalarının sesini duyuyorsun.',
        iz: 'şifa malzemesini iki köy arasında paylaştırdın', yanki: 'Kuyunun nöbetini devralan çoban şimdi korunun kıyısında.',
        v: { cephe: 0, taktik: 2, gizlilik: 0, etki: 0, destek: 1, dogaclama: -1 },
        sinif: { buyucu: 2, kesis: 2, savasci: 1 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Malzememi saklar, büyüyü yapanın başına konan ödülün peşine düşerim.',
        tepki: 'Ödülü aldığında kese ağır geliyor. Köye giden su arabalarının izleri ufka kadar uzanıyor.',
        iz: 'kuyuyu bırakıp ödülün izini sürdün', yanki: 'Ödül paralarının üzerinde bu korunun ağacı var.',
        v: { cephe: 1, taktik: 0, gizlilik: 1, etki: 0, destek: -2, dogaclama: 1 },
        sinif: { barbar: 2, buyubagli: 2, duzenbaz: 1 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'antik-vadi',
    sahne: 'Sahne 7 · Antik Sütunlar',
    gorsel: '../../img/arac/evren.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Erzak tükeniyor. Dört günlük kervan yoluyla bir günlük tekinsiz vadi arasında seçim yapacaksın.',
    secenekler: [
      {
        metin: 'Kervan yolunu seçer, son lokmaya kadar herkese eşit pay ayırırım.',
        tepki: 'Dördüncü gün son ekmeği bölüşüyorsunuz. Uzakta ilk hanın bacası tütüyor.',
        iz: 'uzun yolda erzağı paylara böldün',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: 0, destek: 2, dogaclama: -2 },
        sinif: { savasci: 2, rahip: 2, paladin: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Vadinin girişinde kuşların uçuşunu ve kayalardaki yosunu incelerim.',
        tepki: 'Kırlangıçların alçaldığı yerde tatlı su buluyorsunuz. Yolculuk iki gün kısalıyor.',
        iz: 'vadide kuşların gösterdiği yolu izledin',
        v: { cephe: 0, taktik: 1, gizlilik: 2, etki: -1, destek: 1, dogaclama: 2 },
        sinif: { korucu: 3, druid: 3 }, duzen: 0, etik: 1, alt: 0,
      },
      {
        metin: 'Vadiye girerim. Dönmeyen yolcuların orada ne gördüğünü öğrenmek istiyorum.',
        tepki: 'Kuru otların arasında bir sunak var. Üzerinde bir önceki yolcunun yarım kalmış mektubu duruyor.',
        iz: 'bilinmeyen vadiye ilk adımı attın',
        v: { cephe: 1, taktik: -2, gizlilik: 0, etki: 1, destek: -1, dogaclama: 2 },
        sinif: { sihirbaz: 3, barbar: 2, ozan: 1 }, duzen: -2, etik: -1, alt: 1,
      },
      {
        metin: 'Vadideki kalıntıya tek başıma ulaşmak için tehlikeli geçişi önce diğerlerine denetirim.',
        tepki: 'Antik mührü cebine koyuyorsun. Akşam ateşinde kimse sana yer açmıyor.',
        iz: 'vadide riski başkalarına bıraktın',
        v: { cephe: 0, taktik: 1, gizlilik: 1, etki: 1, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 2 }, duzen: -1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'seytan-gecidi',
    sahne: 'Sahne 8 · Şeytan Geçidi',
    gorsel: '../../img/arac/tuzak.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Taş kapı arkandan kapandı. Kandil sönmek üzere. Duvarda üç rün, çatlak bir sütun ve paslı bir menteşe görüyorsun.',
    secenekler: [
      {
        metin: 'Ekip sessizken rünlerin yanıp sönme sırasını çözerim.',
        tepki: 'Üçüncü işaret sönünce taş kapı bir nefes kadar aralanıyor. Dışarıdan çam kokusu geliyor.',
        iz: 'taş kapıdaki işaretlerin sırasını çözdün', yanki: 'Taş kapıdaki üç işaret duvarda yeniden beliriyor.',
        v: { cephe: -1, taktik: 2, gizlilik: 0, etki: -1, destek: 1, dogaclama: -2 },
        sinif: { buyucu: 3, kesis: 2 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Çatlak sütuna omuz veririm. Bir aralık açılması yeter.',
        tepki: 'Taş tozu her yeri kaplıyor. Önce birinin öksürdüğünü, sonra güldüğünü duyuyorsun.',
        iz: 'kapı kapanınca gücüne güvendin', yanki: 'Sütundan kalan beyaz toz hâlâ omzunda.',
        v: { cephe: 2, taktik: -2, gizlilik: -1, etki: 0, destek: 0, dogaclama: 2 },
        sinif: { barbar: 3, savasci: 2 }, duzen: -2, etik: 0, alt: 1,
      },
      {
        metin: 'Rünleri kendi hâline bırakır, eski menteşeye odaklanırım.',
        tepki: 'Kilit hâlâ kapalı. Kapının kendisi ise çoktan duvara yaslanmış duruyor.',
        iz: 'büyülü kapının sıradan menteşesini fark ettin', yanki: 'Kulağına taş odadaki menteşenin gıcırtısı geliyor.',
        v: { cephe: 0, taktik: 1, gizlilik: 2, etki: 0, destek: 0, dogaclama: 1 },
        sinif: { duzenbaz: 3, korucu: 2 }, duzen: -1, etik: 0, alt: 1,
      },
      {
        metin: 'Büyünün akışına kapılır, rünlere bir kıvılcım gönderirim.',
        tepki: 'Kapı açılıyor. Birkaç saniye boyunca herkesin gölgesi diğerinden farklı bir yöne düşüyor.',
        iz: 'rünleri içgüdülerinle harekete geçirdin', yanki: 'Taş odada dağılan gölgeleriniz yine ayrı yönlere düşüyor.',
        v: { cephe: -1, taktik: -1, gizlilik: 0, etki: 2, destek: -1, dogaclama: 2 },
        sinif: { sihirbaz: 3, buyubagli: 2, druid: 1 }, duzen: -1, etik: -1, alt: 1,
      },
    ],
  },
  {
    id: 'ihanet-rehberi',
    sahne: 'Sahne 9 · Kıyı Kalesi',
    gorsel: '../../img/sahne/kizkalesi.jpg',
    baslik: 'Rehberin yolunuzu rakiplerine satmış. Ailesinin borcunu kapatmak için yaptığını söylüyor.',
    secenekler: [
      {
        metin: 'Onu affeder, ailesinin borcunu birlikte kapatmanın bir yolunu ararım.',
        tepki: 'Rehber parayı geri vermeyi kabul ediyor. İlk taksit olarak önünüze gerçek geçit çizimini seriyor.',
        iz: 'rehbere güveni yeniden kazanma şansı verdin',
        v: { cephe: -1, taktik: 0, gizlilik: -1, etki: 2, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, ozan: 2, druid: 1 }, duzen: 0, etik: 2, alt: 0,
      },
      {
        metin: 'Zararı karşılamasını isterim. Bir sonraki menzilde yollarımız ayrılır.',
        tepki: 'Son ücreti ortak kasaya bırakıyor. Sabah uyandığınızda eyerinin asılı olduğu yer boş.',
        iz: 'rehberden zararı karşılayıp ayrılmasını istedin',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: 1, destek: 1, dogaclama: -2 },
        sinif: { paladin: 3, kesis: 2, savasci: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Rakiplere bir de sahte güzergâh satmasını isterim. Bu kez benim hesabıma çalışacak.',
        tepki: 'Akşam tepelerde ters yöne giden bir fener dizisi beliriyor. Rehber ücretini soruyor.',
        iz: 'ihaneti rakiplerine karşı kullandın',
        v: { cephe: -1, taktik: 2, gizlilik: 2, etki: 1, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 2, buyucu: 1 }, duzen: 1, etik: -2, alt: 1,
      },
      {
        metin: 'Eşyasına el koyup onu hemen gruptan çıkarırım.',
        tepki: 'Rehber azığı olmadan uzaklaşıyor. O gece yolu tarif edecek kimse kalmıyor.',
        iz: 'rehberi beklemeden uzaklaştırdın',
        v: { cephe: 2, taktik: -1, gizlilik: 0, etki: -1, destek: -2, dogaclama: 1 },
        sinif: { barbar: 3, korucu: 1, savasci: 1 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'ganimet-tilsimi',
    sahne: 'Sahne 10 · Ganimet Masası',
    gorsel: '../../img/hazine-sandik.jpg',
    baslik: 'Sandıktaki altın herkese yeter. Fakat içinden çıkan tılsım tek bir kişiyi koruyabiliyor. İki arkadaşın birden elini uzatıyor.',
    secenekler: [
      {
        metin: 'Tılsımı en çok tehlikeye giren kişiye öneririm. Kendi payımdan vazgeçmeye hazırım.',
        tepki: 'Öncünüz tılsımı boynuna geçiriyor. İlk kez sizden önce yürümek için gönüllü oluyor.',
        iz: 'tılsımı en çok risk alan kişiye bıraktın', yanki: 'Öncünün boynundaki tılsım ince bir sesle ötüyor.',
        v: { cephe: 0, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, paladin: 2, druid: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Yola çıkarken anlaştığımız usulü hatırlatırım. Herkesin önünde oylayalım.',
        tepki: 'Son oy okunuyor. Kaybeden, tılsımın bağını kazananın boynuna kendi eliyle bağlıyor.',
        iz: 'tılsımı yol başındaki kuralla paylaştırdın', yanki: 'Bir an, tılsım için oy verdiğiniz masayı görüyorsun. Bu kez kararı tek başına vereceksin.',
        v: { cephe: 1, taktik: 2, gizlilik: -1, etki: 0, destek: 1, dogaclama: -2 },
        sinif: { kesis: 3, savasci: 2, buyucu: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Satıp parasıyla ortak bir üs kurmayı öneririm. Kalanla da herkesin eksiğini tamamlarız.',
        tepki: 'Bir hafta sonra elinizde altı anahtar var. İlk kez aynı binaya ev diyorsunuz.',
        iz: 'tılsımı ortak bir eve çevirdin', yanki: 'Ortak evinizin anahtarı cebinde buz kesiyor.',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 2, destek: 1, dogaclama: 1 },
        sinif: { ozan: 3, duzenbaz: 2, korucu: 1 }, duzen: -1, etik: 1, alt: 1,
      },
      {
        metin: 'Tılsımın sırrını çözdüğümü söyler, bende kalması için ikisini de ikna ederim.',
        tepki: 'Tılsım avucunda ısınıyor. Artık hiçbir nöbette tek başına kalmana izin vermiyorlar.',
        iz: 'tılsımın sende kalmasını sağladın', yanki: 'Sende kalan tılsım avucunu yakıyor.',
        v: { cephe: 0, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 1 },
        sinif: { buyubagli: 3, sihirbaz: 2, buyucu: 1 }, duzen: -1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'gece-sarayi',
    sahne: 'Sahne 11 · Gece Balosu',
    gorsel: '../../img/sahne/vampire-beyoglu.jpg',
    baslik: 'Balonun müziği susunca döşemenin altından bir ses geliyor. Ev sahibinin zindanında haksız yere tutulan bir mahkûm var.',
    secenekler: [
      {
        metin: 'Orkestrayı durdururum. Ev sahibine herkesin duyacağı bir sesle aşağıda kimin olduğunu sorarım.',
        tepki: 'Bir çift dans etmeyi sürdürüyor. Üçüncü adımda aşağıdan aynı ritimle üç vuruş geliyor. Ev sahibi anahtarı çıkarıyor.',
        iz: 'bütün salonu bir haksızlığa tanık ettin',
        v: { cephe: 1, taktik: 0, gizlilik: -2, etki: 2, destek: 1, dogaclama: 1 },
        sinif: { ozan: 3, paladin: 2, sihirbaz: 1 }, duzen: -2, etik: 2, alt: 0,
      },
      {
        metin: 'Hizmetkârların arasına karışıp tutsağa bahçeden çıkış yolu açarım.',
        tepki: 'Gece bitmeden bahçeden iki kişi geçiyor. Sabah sayımında yalnızca bir hizmet önlüğü eksik.',
        iz: 'tutsağı kalabalığa karışarak çıkardın',
        v: { cephe: -1, taktik: 1, gizlilik: 2, etki: 1, destek: 1, dogaclama: 1 },
        sinif: { duzenbaz: 3, kesis: 2 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Vardiya saatlerini ve koridorları not ederim. Ekiple tam saatinde harekete geçeriz.',
        tepki: 'Gece yarısı çanının son vuruşunda koğuş boş. Planın kenarına birisi küçük bir teşekkür yazmış.',
        iz: 'kurtarma için doğru anı hesapladın',
        v: { cephe: 0, taktik: 2, gizlilik: 1, etki: -1, destek: 1, dogaclama: -2 },
        sinif: { buyucu: 3, savasci: 1, korucu: 1 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Ev sahibine sırrını bildiğimi fısıldarım. Sessiz kalırsam bana büyük bir iyilik borçlanacak.',
        tepki: 'Ev sahibi elini sıkıyor. Müzik yeniden başlıyor. Ayaklarının altında hâlâ birileri kapıyı çalıyor.',
        iz: 'mahkûmun sırrını bir alacağa çevirdin',
        v: { cephe: -1, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, duzenbaz: 1 }, duzen: 2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'lanetli-kilise',
    sahne: 'Sahne 12 · Çökük Sütunlar',
    gorsel: '../../img/arac/sunucu-rp.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Orman ruhu köyün avcılarını lanetlemiş. Avcılar ruhu kovmanı istiyor. Ruh, yanmış koruyu işaret ediyor.',
    secenekler: [
      {
        metin: 'Avcıların koruyu yeniden dikeceği, ruhun da laneti kaldıracağı bir anlaşma yaparım.',
        tepki: 'İlk fidan toprağa girince en genç avcının sesi geri geliyor. Sana ilk sorduğu şey ikinci fidanın yeri.',
        iz: 'koruyu onarmak için iki tarafı uzlaştırdın',
        v: { cephe: -1, taktik: 1, gizlilik: 0, etki: 1, destek: 2, dogaclama: 2 },
        sinif: { druid: 3, rahip: 2, ozan: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Ruhun tarafını tutarım. Köyün ihtiyacı olsa bile avcılar bir daha koruya giremeyecek.',
        tepki: 'Avcılar sınır taşını geride bırakıyor. Gece, küllerin altından cılız bir sürgün doğruluyor.',
        iz: 'koruya girişleri durdurdun',
        v: { cephe: 1, taktik: 0, gizlilik: 1, etki: -1, destek: 1, dogaclama: 2 },
        sinif: { druid: 3, korucu: 2, barbar: 1 }, duzen: -2, etik: 1, alt: 1,
      },
      {
        metin: 'Lanetin hangi söze bağlı olduğunu bulur, ruhu incitmeden tapınağa mühürlerim.',
        tepki: 'Son heceyi taşın üstüne yazınca avcılar ayağa kalkıyor. Geceleri tapınakta hâlâ yaprak sesi var.',
        iz: 'lanetin bağlı olduğu sözü çözdün',
        v: { cephe: 0, taktik: 2, gizlilik: 0, etki: -1, destek: 1, dogaclama: -2 },
        sinif: { buyucu: 3, kesis: 2, paladin: 1 }, duzen: 2, etik: 0, alt: 0,
      },
      {
        metin: 'Köyden ücretimi peşin alır, ruhun gücünü kendi muskama çekerim.',
        tepki: 'İki kese gümüş ve soğuk bir muska. Bir daha o korudan kuş sesi gelmiyor.',
        iz: 'orman ruhunun gücünü kendine aldın',
        v: { cephe: 1, taktik: 0, gizlilik: 0, etki: 1, destek: -2, dogaclama: 1 },
        sinif: { buyubagli: 2, sihirbaz: 2, barbar: 1 }, duzen: -1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'dar-gecit-savasi',
    sahne: 'Sahne 13 · Demir Şövalye',
    gorsel: '../../img/arac/hosgeldin.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Köprüde büyücünüz dizlerinin üstüne çöktü. Karşı kıyıdan gelen birlik hem ona hem çıkışa yaklaşıyor.',
    secenekler: [
      {
        metin: 'Öne çıkar, büyücünün toparlanması için zaman kazanırım.',
        tepki: 'Geriye doğru bir adım kayıyorsun. Tam o sırada büyücünün sesi arkandan geliyor. “Şimdi sıra bende.”',
        iz: 'köprüde arkadaşına zaman kazandırdın',
        v: { cephe: 2, taktik: 0, gizlilik: -2, etki: 1, destek: 2, dogaclama: 0 },
        sinif: { savasci: 3, paladin: 2 }, duzen: 2, etik: 2, alt: 0,
      },
      {
        metin: 'Büyücüyü güvenli bir yere taşır, onunla birlikte ekibe dönerim.',
        tepki: 'Başını kaldırıp seni tanıyor. Köprüyü bu kez birbirinize yaslanarak geçiyorsunuz.',
        iz: 'büyücüyü yalnız bırakmadın',
        v: { cephe: 0, taktik: 1, gizlilik: -1, etki: 0, destek: 2, dogaclama: 0 },
        sinif: { rahip: 3, druid: 2, ozan: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Komutanı düelloya çağırırım. Kabul ederse birliğini bekletmek zorunda kalacak.',
        tepki: 'Komutan elini kaldırıyor. Saflar duruyor. Arkadaşlarına açılan yolun ortasında tek başına kaldın.',
        iz: 'komutanın dikkatini kendi üzerine çektin',
        v: { cephe: 2, taktik: -1, gizlilik: 1, etki: 0, destek: -1, dogaclama: 2 },
        sinif: { barbar: 3, kesis: 2, duzenbaz: 1 }, duzen: -2, etik: -1, alt: 1,
      },
      {
        metin: 'Çıkışı açık tutarım. Büyücüye geri dönemeyecek olsam bile diğerleri geçmeli.',
        tepki: 'Son kişi kıyıya ulaştığında sayıyorsun. Sonra bir kez daha sayıyorsun. Hep bir eksik.',
        iz: 'köprüde çoğunluğun geçişine öncelik verdin',
        v: { cephe: 0, taktik: 2, gizlilik: 1, etki: -1, destek: -2, dogaclama: -1 },
        sinif: { korucu: 2, buyucu: 2, buyubagli: 1 }, duzen: 1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'eski-zirh',
    sahne: 'Sahne 14 · Boş Zırh',
    gorsel: '../../img/arac/canta.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Komutanın sana kendi mührüyle bir emir göndermiş. İçinde insanlar yaşarken kasabanın yakılmasını istiyor. Cevabın ne?',
    secenekler: [
      {
        metin: 'Emri açıkça reddeder, mektubu üst makama iletirim. Birliğim kasabayı koruyacak.',
        tepki: 'Ertesi gün rütbeni söküyorlar. Akşam her evin penceresinde senin için bir lamba yanıyor.',
        iz: 'rütben pahasına emre karşı çıktın', yanki: 'Bekçi yakandaki sökülmüş rütbenin izine bakıyor.',
        v: { cephe: 2, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: -1 },
        sinif: { paladin: 3, savasci: 2, rahip: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Emri kabul etmiş gibi yapar, gece bütün kasabayı gizlice tahliye ederim.',
        tepki: 'Sabah komutanın elinde boş sokakların raporu var. Dağın öte yüzünde bir bebek ilk kez gün ışığını görüyor.',
        iz: 'kasaba halkını gizlice çıkardın', yanki: 'Bekçi, kurtardığın kasabanın eski adını mırıldanıyor.',
        v: { cephe: -1, taktik: 2, gizlilik: 2, etki: 1, destek: 1, dogaclama: 1 },
        sinif: { duzenbaz: 2, ozan: 2, korucu: 2 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Emri yerine getiririm. Birliğin dağılmasından doğacak kayıpları göze alamam.',
        tepki: 'Komutanın ertesi sabah sana bir madalya veriyor. Arkasında artık haritada olmayan bir kasabanın adı var.',
        iz: 'emir zincirine bağlı kalmayı seçtin', yanki: 'Bekçi madalyandaki kasabanın adını senden önce okuyor.',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: -1, destek: -2, dogaclama: -2 },
        sinif: { savasci: 3, kesis: 2, buyucu: 1 }, duzen: 2, etik: -2, alt: 0,
      },
      {
        metin: 'Kasabayı korurum. Mektubu komutanı görevden aldırıp yerine geçmek için kullanırım.',
        tepki: 'Yeni emirleri yazman için önüne mühür koyuyorlar. Tanıdık bir el yazısıyla bir dilekçe gelmiş bile.',
        iz: 'emri komutanlığı devralmak için kullandın', yanki: 'Bekçi yeni komuta mührüne selam veriyor.',
        v: { cephe: 1, taktik: 1, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, barbar: 1, sihirbaz: 1 }, duzen: -1, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'tuhaf-ev',
    sahne: 'Sahne 15 · Garip Malikâne',
    gorsel: '../../img/arac/ambiyans.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Malikânenin odaları her on dakikada bir yer değiştiriyor. Üçüncü kez aynı salona çıktınız. Herkes yorgun.',
    secenekler: [
      {
        metin: 'Duvarlara tebeşirle saatleri yazarım. Odaların ne zaman döndüğünü bulmalıyız.',
        tepki: 'Üst üste binen üç çizgi sana bir kapının hep aynı yerde kaldığını gösteriyor.',
        iz: 'malikânenin döngüsünü ölçtün',
        v: { cephe: -1, taktik: 2, gizlilik: 1, etki: 0, destek: 1, dogaclama: -2 },
        sinif: { buyucu: 3, korucu: 1, kesis: 1 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Haritayı katlar, rüzgâr hangi odadan esiyorsa oraya yürürüm.',
        tepki: 'Bir perdenin ucu kımıldıyor. Arkasında, ilkbahar kokan küçük bir bahçe var.',
        iz: 'değişen odalarda sezgini izledin',
        v: { cephe: 0, taktik: -2, gizlilik: 0, etki: 1, destek: 0, dogaclama: 2 },
        sinif: { sihirbaz: 3, druid: 3 }, duzen: -2, etik: 0, alt: 1,
      },
      {
        metin: 'Herkesi sofraya oturturum. Herkes dinlenene kadar burada bekleriz.',
        tepki: 'Bir süre konuşmadan oturuyorsunuz. En sessiziniz, duvardaki portrede açık bir geçit fark ediyor.',
        iz: 'yorgun ekibe mola verdin',
        v: { cephe: 0, taktik: 0, gizlilik: -1, etki: 2, destek: 2, dogaclama: 0 },
        sinif: { ozan: 3, rahip: 2, paladin: 1 }, duzen: 1, etik: 2, alt: 0,
      },
      {
        metin: 'Evin büyülü çekirdeğini yerinden alırım. Hem odalar durur hem taş bende kalır.',
        tepki: 'Odalar duruyor. Sen kapıdan çıkarken cebindeki taş onuncu dakikayı saymaya başlıyor.',
        iz: 'evin büyüsünü yanında götürdün',
        v: { cephe: 2, taktik: -1, gizlilik: 0, etki: 0, destek: -2, dogaclama: 1 },
        sinif: { barbar: 2, buyubagli: 2, sihirbaz: 1 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'kemik-bekci',
    sahne: 'Sahne 16 · Kemik Bekçisi',
    gorsel: '../../img/varlik/iskelet.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Mezarlığın kapısında kemikten bir bekçi duruyor. “Ya unutulmuş bir gerçeği anlat ya da bir anını burada bırak.”',
    secenekler: [
      {
        metin: 'Bekçiye yeminini kelimesi kelimesine tekrar ettiririm. Geçmek zaten hakkım olabilir.',
        tepki: 'Yeminin son kelimesinde duraksıyor. Kapının yalnızca ölüler için kilitli olduğunu o da unutmuş.',
        iz: 'bekçinin yeminini sorguladın',
        v: { cephe: 0, taktik: 2, gizlilik: 0, etki: 1, destek: 0, dogaclama: -2 },
        sinif: { buyucu: 2, paladin: 2, kesis: 2 }, duzen: 2, etik: 1, alt: 0,
      },
      {
        metin: 'Hâlâ pişman olduğum bir günü anlatırım. Bu defa kendi payımı da söyleyeceğim.',
        tepki: 'Bekçi bir taşın üzerinden tozu siliyor. Üzerinde anlattığın güne ait bir tarih var.',
        iz: 'bekçiye kendi hatanı anlattın',
        v: { cephe: -1, taktik: 0, gizlilik: 0, etki: 2, destek: 2, dogaclama: 1 },
        sinif: { ozan: 3, rahip: 2, druid: 1 }, duzen: 0, etik: 2, alt: 0,
      },
      {
        metin: 'Bekçiye eski günlerini sorar, o anlatırken gölgelerin arasından geçerim.',
        tepki: 'Sen öteki tarafa varınca bile hikâye sürüyor. Sonunu duymak için bir an duruyorsun.',
        iz: 'bekçiyi lafa tutup bedeli atladın',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: 0, destek: -1, dogaclama: 1 },
        sinif: { duzenbaz: 3, korucu: 2, kesis: 1 }, duzen: -2, etik: -1, alt: 1,
      },
      {
        metin: 'Anılarımı vermem. Bedelini sonra ödemek pahasına geçidi zorlarım.',
        tepki: 'Kapı açılıyor. Ardında yüzlerce taşın aynı anda senin adını fısıldadığını duyuyorsun.',
        iz: 'anılarını korumak için geçidi zorladın',
        v: { cephe: 2, taktik: -2, gizlilik: -1, etki: -1, destek: -2, dogaclama: 2 },
        sinif: { barbar: 3, savasci: 2 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'karanlik-teklif',
    sahne: 'Sahne 17 · Karanlık Anlaşma',
    gorsel: '../../img/arac/kriz.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Kuzey Kalesi düşmek üzere. Gölgelerden bir ses yükseliyor. “Bir gün senden bir iyilik isteyeceğim. Karşılığında bugün zafer senin.”',
    secenekler: [
      {
        metin: 'Ne isteyeceğini bilmeden söz vermem. Bedeli yenilgiyse göze alırım.',
        tepki: 'Ses kesiliyor. Arkanda bir sandalye gıcırdıyor. Sonra bir tane daha. Yol arkadaşların yanına geliyor.',
        iz: 'bedelini bilmediğin bir sözü vermedin',
        v: { cephe: 1, taktik: 0, gizlilik: -1, etki: 1, destek: 2, dogaclama: -1 },
        sinif: { paladin: 3, rahip: 2, kesis: 1 }, duzen: 2, etik: 2, alt: 0,
      },
      {
        metin: 'İyiliğin sınırlarını yazıya döktürürüm. Ancak o zaman imzalarım.',
        tepki: 'Gölge son maddeyi üç kez okuyor. “Bir günlük iş,” diye mırıldanıyor. “Öyle olsun.”',
        iz: 'anlaşmanın bedeline sınır koydun',
        v: { cephe: -1, taktik: 2, gizlilik: 1, etki: 2, destek: -2, dogaclama: 0 },
        sinif: { buyubagli: 3, buyucu: 2 }, duzen: 2, etik: -2, alt: 0,
      },
      {
        metin: 'Kabul edecekmiş gibi davranıp önce sözleşmeye onun gerçek adını yazmasını isterim.',
        tepki: 'Mürekkep kuruyunca gölge kendi adından ürküyor. Kâğıt hâlâ senin elinde.',
        iz: 'karşındakinin gerçek adını öğrendin',
        v: { cephe: 0, taktik: 1, gizlilik: 2, etki: 2, destek: 0, dogaclama: 1 },
        sinif: { duzenbaz: 2, ozan: 2, korucu: 1 }, duzen: -1, etik: 0, alt: 1,
      },
      {
        metin: 'Teklifi kabul ederim. Önce kaleyi kurtaralım, yarının borcunu yarın düşünürüm.',
        tepki: 'Surların üstünde şafak söküyor. Avucunun içinde küçücük bir yazı beliriyor. “Yarın.”',
        iz: 'bugün için yarına borçlandın',
        v: { cephe: 1, taktik: -2, gizlilik: 0, etki: 1, destek: -2, dogaclama: 2 },
        sinif: { sihirbaz: 3, barbar: 2, buyubagli: 2 }, duzen: -2, etik: -2, alt: 1,
      },
    ],
  },
  {
    id: 'kuzey-kalesi',
    sahne: 'Sahne 18 · Kuzey Kalesi',
    gorsel: '../../img/arac/senaryolar.jpg',
    sanatci: 'Kamu Malı / Müze Arşivi',
    sanatciUrl: 'https://commons.wikimedia.org/',
    baslik: 'Sefer bitti. Şehir meclisi sana ömür boyu bir koltuk teklif ediyor. Sabah olduğunda nerede olmak istersin?',
    secenekler: [
      {
        metin: 'Mecliste kalırım. İlk işim, halkın söz alabileceği günleri takvime geçirmek olur.',
        tepki: 'İlk toplantında kapıyı açık bırakıyorsun. İçeri, elinde dilekçesiyle bir çocuk giriyor.',
        iz: 'meclisin kapısını halka açtın',
        v: { cephe: 1, taktik: 1, gizlilik: -1, etki: 1, destek: 2, dogaclama: -2 },
        sinif: { paladin: 2, savasci: 2, rahip: 2 }, duzen: 2, etik: 2, alt: 0,
      },
      {
        metin: 'Teşekkür eder, gün doğmadan haritanın bittiği yere doğru yola çıkarım.',
        tepki: 'Şehrin son taşında dönüp bir kez bakıyorsun. Yolun devamını çizmek için haritada yer var.',
        iz: 'meclis yerine açık yolu seçtin',
        v: { cephe: 0, taktik: 0, gizlilik: 2, etki: -2, destek: 0, dogaclama: 2 },
        sinif: { korucu: 3, druid: 3, kesis: 2 }, duzen: -2, etik: 2, alt: 0,
      },
      {
        metin: 'Yeni maceracıların birbirini bulacağı bir lonca kurarım. İlk toplantımız bu gece handa.',
        tepki: 'Gece yarısı boş bir masaya ilk ilanı asıyorsun. Sabah geri geldiğinde altına dört isim yazılmış.',
        iz: 'yeni maceracılara bir lonca kurdun',
        v: { cephe: 0, taktik: -1, gizlilik: 0, etki: 2, destek: 1, dogaclama: 2 },
        sinif: { ozan: 3, sihirbaz: 3, barbar: 1 }, duzen: -2, etik: 2, alt: 1,
      },
      {
        metin: 'Koltuk yerine kapalı arşivlerin anahtarını ve gizli oturumlara katılma hakkını isterim.',
        tepki: 'İlk çekmeceyi açıyorsun. Kuzey Kalesi’ne giden yolun hikâyesi, sen doğmadan önce yazılmış.',
        iz: 'koltuk yerine arşivin anahtarını istedin',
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
  if (!Object.hasOwn(SINIFLAR, m[1])) return null;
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

// Aynı rol çifti, davetin yönünden bağımsız olarak aynı masa sorusunu alır.
const MASA_SORULARI = {
  'on-saf/on-saf': 'Muhafız kuryeye doğru yürürken ikiniz de ayağa kalktınız. Hanginiz konuşacak, diğeriniz kime göz kulak olacak?',
  'on-saf/strateji': 'Biriniz hancıyı söze tutarken diğerinizin mührü incelemesi gerekiyor. Sürenin dolduğunu nasıl haber verirsiniz?',
  'destek/on-saf': 'Kuryenin elleri titriyor. Araya girmeden önce yardım isteyip istemediğini nasıl anlarsınız?',
  'kesif/on-saf': 'Herkes kapıya bakıyor. Biriniz kalabalığı tutarken diğeriniz kuryeye hangi çıkışı gösterir?',
  'on-saf/sosyal': 'Muhafız itirazınızı herkesin önünde duymak istiyor. İkinizin de arkasında duracağı ilk cümle ne?',
  'strateji/strateji': 'Mühür gerçek görünüyor ama tarih yarına ait. Biriniz açıklama bulsun, diğeriniz o açıklamayı sınayacak tek soruyu sorsun.',
  'destek/strateji': 'Kurye tek bir soruya cevap verecek kadar ayakta kalabiliyor. Önce neyi öğrenmeniz gerekir?',
  'kesif/strateji': 'Mührün aynısını hancının çekmecesinde gördünüz. Kuryeye ne zaman haber vereceksiniz?',
  'sosyal/strateji': 'Muhafız konuşurken bazı ayrıntıları değiştiriyor. Hanginiz onu anlatmaya teşvik eder, hanginiz çelişkiyi dile getirir?',
  'destek/destek': 'Kurye yardım istiyor, hancı da kapıyı kapatmanız için yalvarıyor. Her birine bir söz verebilirsiniz. Ne söylersiniz?',
  'destek/kesif': 'Kuryenin avucunda ikiye katlanmış bir not var. Onu ürkütmeden nota bakmak için nasıl izin istersiniz?',
  'destek/sosyal': 'Kurye konuşamayacak kadar yorgun. Onun adına konuşurken söylemeyeceğiniz tek şey ne?',
  'kesif/kesif': 'Kurye ve muhafız ayrı kapılardan çıktı. Hanginiz kimi izler, sonra nerede buluşursunuz?',
  'kesif/sosyal': 'Hancı çantayı daha önce görmüş. Biriniz onunla konuşurken diğeriniz salonda kimin tepkisini izler?',
  'sosyal/sosyal': 'Hancı iki ayrı hikâye duydu. İkiniz de kuryeyi korumak istiyorsunuz. Hangi ayrıntıda anlaşmanız şart?',
};

const ROL_HAMLESI = {
  'on-saf': 'Tehlikeyi ilk fark ettiğinde kimi koruyacağını söyle.',
  kesif: 'Masaya herkesin gözünden kaçmış bir ayrıntı getir.',
  strateji: 'Planı değiştirecek o tek soruyu sor.',
  sosyal: 'Henüz konuşmamış birini sohbete kat.',
  destek: 'Kararsız kalan birine neye ihtiyacı olduğunu sor.',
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
  const etikUyumu = Math.round(sinirla(100 - eMesafe * 0.42 - dMesafe * 0.14, 18, 100));

  // Kısa kod kişisel eksenleri taşımaz. Her iki tarafta da aynı sınıf verisini kullan.
  const kos = kosinusBenzerlik(ben.sinif.vektor, arkadas.sinif.vektor);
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

  const rolBen = ben.sinif.rol, rolArk = arkadas.sinif.rol;
  const ayniAlt = ayniSinif && ben.altIdx === arkadas.altIdx;
  const anlasma = ayniAlt
    ? `İkinizin de alt sınıfı ${ben.altSinif.ad}. Aynı sahneyi önce biriniz, sonra diğeriniz anlatsın. İlk hangi ayrıntıda ayrılıyorsunuz?`
    : ayniSinif
      ? `İkiniz de ${ben.sinif.ad} çıktınız. Senin uzmanlığın ${ben.altSinif.ad}, arkadaşınınki ${arkadas.altSinif.ad}. Aynı soruna iki ayrı yöntem getirebilirsiniz.`
      : eFark === 0
        ? 'Birinin yardıma ihtiyacı olduğunda benzer öncelikleriniz var. Handaki kuryeye ilk ne söylerdiniz?'
        : 'Öncelikleriniz farklı. Bir kararın bedelini kimin ödeyeceğini konuştuğunuzda birbirinizin atladığı bir ihtimali yakalayabilirsiniz.';

  const tamamlama = ayniRol
    ? `Ortak rolünüz ${ben.partiRolu.ad}. İlk sahnede biriniz hamle yapsın, diğeriniz sonucunu anlatsın. İkinci sahnede yer değiştirin.`
    : `${ben.sinif.ad} · ${ROL_HAMLESI[rolBen]} ${arkadas.sinif.ad} · ${ROL_HAMLESI[rolArk]}`;

  const surtusme = eFark === 2
    ? 'Kuryeyi kurtarmak başkasını zor durumda bırakırsa fikirleriniz ayrılabilir. Hanginizin hangi bedeli kabul etmeyeceğini baştan konuşun.'
    : dFark === 2
      ? 'Biriniz kurallara dayanırken diğeriniz fırsatı kaçırmadan davranmak isteyebilir. Beklemeyi ne zaman bırakacağınıza birlikte karar verin.'
      : ayniRol
        ? 'İkiniz de aynı işe yöneldiğinizde geride kalan bir görev var mı? Sahneyi bitirmeden önce bir kez durup etrafa bakın.'
        : 'Planı ilk söyleyen kişi kararı tek başına vermesin. Diğerinizin gördüğü riski de dinleyin.';

  const masaNotu = MASA_SORULARI[[rolBen, rolArk].sort().join('/')];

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
    `D&D Kişilik Testi · ${sonuc.alignment.ad} — ${sonuc.sinif.ad} (${sonuc.altSinif.ad})`,
    `Partideki rolüm ${sonuc.partiRolu.ad} · Netlik %${sonuc.guven} · İkinci sınıfım ${sonuc.ikinciSinif.ad}`,
    `İlk maceram ${maceraOner(sonuc.sinif).ad}. Sen hangi sınıfsın? Parti uyumumuza bakalım. ${url}`,
  ].join('\n');
}

export function aiPromptUret(sonuc) {
  const eksenSatir = EKSENLER.map((e) => `${e.ad}: %${sonuc.eksenler?.[e.id] ?? 50}`).join(', ');
  return [
    `Bir D&D 5e kişilik analizinde sonucum şu çıktı:`,
    `- Sınıf: ${sonuc.sinif.ad} (${sonuc.sinif.en}) — Eşleşme: %${sonuc.guven}`,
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

// İlk kararın izi, ikilemin sonucunu dikte etmeden sonraki bir sahnede görünür.
const BAGLAR = {
  'antik-vadi': 'gece-nobeti',
  'ihanet-rehberi': 'yasak-harita',
  'gece-sarayi': 'lonca-vergisi',
  'lanetli-kilise': 'bozkir-salgini',
  'dar-gecit-savasi': 'sisli-kopru',
  'tuhaf-ev': 'seytan-gecidi',
  'kemik-bekci': 'eski-zirh',
  'karanlik-teklif': 'ganimet-tilsimi',
  'kuzey-kalesi': 'han-kuryesi',
};

export function sahneSorusu(adim, cevaplar) {
  const soru = SORULAR[adim];
  const kaynak = BAGLAR[soru.id];
  if (!kaynak) return soru.baslik;
  const i = SORULAR.findIndex(s => s.id === kaynak);
  const yanki = SORULAR[i]?.secenekler[cevaplar[i]]?.yanki;
  return yanki ? yanki + ' ' + soru.baslik : soru.baslik;
}

// Eski tamamlanmış kayıtlar adım içermez. Bekleyen tepki daima güncel metinden okunur.
export function testKaydiCoz(kayit) {
  const c = kayit?.cevaplar;
  if (!Array.isArray(c) || c.length > SORULAR.length) return null;
  for (const [i, cevap] of c.entries()) {
    if (!Number.isInteger(cevap) || !SORULAR[i].secenekler[cevap]) return null;
  }
  const adim = kayit.adim ?? c.length;
  if (!Number.isInteger(adim) || adim < 0 || adim > c.length) return null;
  return {
    adim, cevaplar: c.slice(), bitti: adim === SORULAR.length,
    tepki: c.length > adim ? SORULAR[adim].secenekler[c[adim]].tepki : null,
  };
}

// Tek bir kararı değiştirip aynı motoru yeniden çalıştır. Sonuçta gerçekten fark
// yaratan bir örneği göster, hiçbir karar sınıfı değiştirmiyorsa bunu açıkça söyle.
export function kararIzi(cevaplar) {
  const kayit = testKaydiCoz({ cevaplar });
  if (!kayit?.bitti) return null;
  const asil = sonucHesapla(cevaplar);
  let secili = null;
  SORULAR.forEach((soru, i) => {
    const secim = soru.secenekler[cevaplar[i]];
    for (const [j, alternatif] of soru.secenekler.entries()) {
      if (j === cevaplar[i]) continue;
      const deneme = cevaplar.slice();
      deneme[i] = j;
      const aday = sonucHesapla(deneme);
      const degisti = aday.sinif.id !== asil.sinif.id;
      const ikinci = aday.sinif.id === asil.ikinciSinif.id;
      const fark = aday.siraliSiniflar[0].yuzde - aday.siraliSiniflar[1].yuzde;
      const oncelik = degisti ? (ikinci ? 300 : 200) + fark : (secim.sinif[asil.sinif.id] || 0);
      if (secili && secili.oncelik >= oncelik) continue;
      const ifade = secim.iz[0].toLocaleUpperCase('tr') + secim.iz.slice(1) + '.';
      const metin = degisti
        ? ifade + ' ' + (i + 1) + '. sahnede “' + SORULAR[i].secenekler[j].metin + '” yanıtını seçseydin ' + aday.sinif.ad + ' öne çıkardı.'
        : ifade + ' Tek bir yanıtı değiştirmek sınıfını değiştirmiyor.';
      secili = { i, j, oncelik, metin, degisti, sinif: aday.sinif.id };
    }
  });
  return secili;
}

// Bağlantıya yalnızca macera adı gider. Test cevapları ve profil cihazda kalır.
const MACERA_ESLESMESI = {
  savasci: ['pf2e-kopru', 'Demir Köprü Pususu'],
  barbar: ['pf2e-kopru', 'Demir Köprü Pususu'],
  korucu: ['bozkir', 'Bozkırın Kayıp Kervanı'],
  druid: ['bozkir', 'Bozkırın Kayıp Kervanı'],
  rahip: ['kis-hani', 'Kış Gecesi Hanı'],
  paladin: ['kis-hani', 'Kış Gecesi Hanı'],
  buyucu: ['cthulhu-fener', '1926: Sisli Fener'],
  buyubagli: ['vampire-beyoglu', 'Beyoğlu’nun Sisi'],
  duzenbaz: ['kayip-muhur', 'Çarşıdaki Kayıp Mühür'],
  ozan: ['fate-galata', 'Galata’nın Kayıp Saati'],
  kesis: ['kizkalesi', 'Kızkalesi’nin Sisi'],
  sihirbaz: ['kizkalesi', 'Kızkalesi’nin Sisi'],
};

// Alt sınıfa göre önerilen rol ve ilk tercih. URL yalnızca macerayı taşır.
const ILK_HAMLE = {
  savasci: [
    ['rahip', 'pf-gozlem', 'Rahip rolünde köprüyü gözle. Kervanbaşına, “Arabaları burada tutsak ne kadar vaktimiz olur?” diye sor.'],
    ['savasci', 'pf-gizlen', 'Savaşçı rolünde alt kemerden geç. Yola çıkarken kervanbaşına hangi işareti bekleyeceğini söyle.'],
  ],
  barbar: [
    ['rahip', 'pf-gozlem', 'Rahip rolünde gözcüleri incele. Köprüyü geçerken gözünü kervandaki çocuktan ayırma.'],
    ['duzenbaz', 'pf-bagir', 'Düzenbaz rolünde öne çıkıp seslen. Kervana zaman kazandırmak için gözcülere ne söylersin?'],
  ],
  korucu: [
    ['duzenbaz', 'avci-iz', 'Düzenbaz rolünde avcıların izini sür. Arabaları bırakıp sırta çıkmalarının sebebi ne olabilir?'],
    ['rahip', 'nal-iz', 'Rahip rolünde nal izlerini takip et. Oba beyine, “Bizi geçide o götürecek,” diye söz ver.'],
  ],
  druid: [
    ['buyucu', 'kagni-incele', 'Büyücü rolünde devrilmiş kağnıyı incele. Fırtınadan önce burada neler olduğunu toprağın izlerinden okumayı dene.'],
    ['rahip', 'nal-iz', 'Rahip rolünde aksayan atın izini sür. Tulpar’a yaklaşırken onu ürkütmemek için nasıl seslenirsin?'],
  ],
  rahip: [
    ['rahip', 'rahip-dua', 'Rahip rolünde ocağı kutsarken Yusuf’un adını an. Hancıya ateş geri dönene kadar yanında kalmasını söyle.'],
    ['rahip', 'hanci-sorgula', 'Rahip rolünde hancının eski borcunu sor. “Bu ocak en son ne zaman böyle mor yandı?” diye söze gir.'],
  ],
  paladin: [
    ['rahip', 'hanci-sorgula', 'Rahip rolünde hancının eski borcunu sor. “Verdiğin sözü anlat. Bu gece onu birlikte tutalım.”'],
    ['duzenbaz', 'sessiz-in', 'Düzenbaz rolünde sessizce arka kapıya yönel. Hancıya Yusuf’u geri getireceğine söz ver.'],
  ],
  buyucu: [
    ['buyucu', 'cc-incele', 'Tarih Profesörü rolünde eşikteki izleri incele. Çanın bir sonraki vuruşunda ne olacağını tahmin et.'],
    ['savasci', 'cc-mahzen-direkt', 'Eski Denizci rolünde mahzene in. Lambanın ışığında ilk görmek istediğin şeyi aklında tut.'],
  ],
  buyubagli: [
    ['buyucu', 'vt-disari-tara', 'Tremere Okültist rolünde karşı pasajı incele. Sence fotoğrafı bekleyen kim?'],
    ['rahip', 'vt-karizma', 'Toreador Diplomat rolünde korumayla konuş. Kapıyı açması için ona hangi sözü verirsin?'],
  ],
  duzenbaz: [
    ['duzenbaz', 'duzenbaz-kulak', 'Düzenbaz rolünde çarşıdaki çocuğa kulak ver. Bir bakırın karşılığında ondan hangi sırrı istersin?'],
    ['duzenbaz', 'kalabalik-iz', 'Düzenbaz rolünde yeşil pelerinli ulağı izle. Onun yerinde olsan kutuyu kime teslim ederdin?'],
  ],
  ozan: [
    ['buyucu', 'ft-dugme', 'Büyücü rolünde gümüş düğmeyi incele. Usta Levon’a, “Bu armayı en son kimin yakasında gördün?” diye sor.'],
    ['duzenbaz', 'ft-iskele-sor', 'Düzenbaz rolünde iskeledeki hamallarla konuş. Onları söze katmak için saatçinin hikâyesini nasıl anlatırsın?'],
  ],
  kesis: [
    ['savasci', 'dalga-kurek', 'Savaşçı rolünde kayalıklara doğru kürek çek. Sis aralanınca balıkçıya döneceğine dair bir işaret ver.'],
    ['rahip', 'sis-harita', 'Rahip rolünde sisten bir ışık seçmeye çalış. Fener sönükse o ışığı kim taşıyor?'],
  ],
  sihirbaz: [
    ['buyucu', 'buyucu-ruzgar', 'Büyücü rolünde sisin içine bir kıvılcım gönder. Kemerin altından nasıl bir cevap bekliyorsun?'],
    ['duzenbaz', 'balikci-efsane', 'Düzenbaz rolünde balıkçıdan efsaneyi dinle. “Adadaki bekçi sana en son ne dedi?” diye sor.'],
  ],
};

export function maceraOner(sinif, altIdx = 0) {
  const [id, ad] = MACERA_ESLESMESI[sinif.id];
  const [rol, secim, hamle] = ILK_HAMLE[sinif.id][altIdx];
  return { id, ad, rol, secim, hamle, yol: '../ilk-oyun/?senaryo=' + id + '#io-sahne-kutu' };
}
