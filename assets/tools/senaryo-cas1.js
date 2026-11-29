// CAS-1: Trouble in Twin Lakes (İkiz Göller'de Dert), Cairn 2. baskı macerası.
// Orijinal: Yochai Gal (yazar), Derek B. (editörlük), Yossi Krausz (editör yardımcısı), Adam Hensley (düzen ve yerel haritalar), Ari-Matti Toivonen (kapak ve bölge haritası). Cairn Press.
// Orijinal metin CC BY-SA 4.0 ile yayımlanmıştır: https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-1.md
// Türkçe çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlanmış ve aynı lisansla (CC BY-SA 4.0) paylaşılmıştır. Çeviri hatası olabilir.
// Biçim için senaryo-cas2.js başındaki nota bakın.

export const CAS1 = {
  id: 'ikiz-gollerde-dert',
  ad: 'İkiz Göller\'de Dert (Cairn CAS-1)',
  orijinalAd: 'CAS-1: Trouble in Twin Lakes',
  sistem: 'Cairn',
  seviye: 'Bağımsız macera (Cairn 2. baskı), yeni ve deneyimli oyuncular için',
  sure: 'Kaynakta belirtilmemiş',
  oyuncu: 'Kaynakta belirtilmemiş',
  tur: 'Gizem / Keşif',
  lisans: 'CC BY-SA 4.0',
  yazar: 'Yochai Gal',
  kaynakUrl: 'https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-1.md',
  ceviri: true,
  oynanma: 0,
  ozet: 'Bir kasabanın sevilen kasabı iki hafta önce izsiz kayboldu, bir başkası da değirmenin yanında yer tarafından yutuldu. Grup, birbirinden bağımsız iki gizemi çözmek zorunda: bataklığın dibindeki bir tapınakta yeniden doğmaya hazırlanan bir kraliçe ve bir değirmende sonsuz bir zaman döngüsü.',
  sahneler: [
    { ad: 'Isthmus Kasabası ve kancalar', yer: 'Isthmus Kasabası', metin: 'Gelgitdoğmuşlar kasap Aldra\'yı, Şehirler ise öşür memuru Jandy\'yi arıyor. Kasabadaki Doldurulmuş Han, Kasap Dükkânı ve Giva\'nın evi ipuçlarla dolu.' },
    { ad: 'Dunston, Eski Değirmen ve Taş Orman', yer: 'Dunston, Deadmill, Taş Orman', metin: 'Fasha\'nın çiftliği, çökmüş değirmendeki zaman döngüsü, Yankı Kıvılcımı ve Kurbağa Cadısı Annafranax. Ceza yaklaşıyor: tam dolunayda Kapı açılabilir.' },
    { ad: 'Kemik Çukuru ve Mantar Kertenkeleleri Tapınağı', yer: 'Bone Sump, T1 - T10', metin: 'Bataklığın altındaki böcek biçimli yabancı gemi: Suraru\'lar, Suraru İmparatoru ve kalpleri yiyen Vuk. Kurbanlar her ikinci akşam seçilir.' },
  ],
  ipucu: 'Orijinal metne göre bu macera Cairn Oyuncu Rehberi\'nin Geçmişler (s. 19) ve Zindan Keşfi (s. 71) kurallarına dayanır; mesafeler yüzünden vahşi doğa kuralları (s. 75) pek işe yaramaz, bunun yerine metindeki rastgele karşılaşma tablolarını kullan. İki gizem birbirinden bağımsızdır; bu bir tesadüftür.',
  araclar: [['Cairn karakter üretici', '../cairn/'], ['Zar atıcı', '../zar/']],
  bolumler: [
    { baslik: 'Bu maceraya dair', icerik: [
      '**Cairn Macera Serisi 1**: Yochai Gal\'ın Cairn 2. baskı için yazdığı bir macera modülü. Düzen ve yerel haritalar Adam Hensley\'e, kapak çizimi ve bölge haritası Ari-Matti Toivonen\'e, editörlük Derek B.\'ye (editör yardımı Yossi Krausz) aittir. Yapım: Cairn Press.',
      '**İkiz Göller\'de Dert**, Cairn 2. baskı için bağımsız macera serisinin ilkidir. Macera, grubun çözmesi gereken iki ana gizem etrafında döner. Çeşitli NPC\'ler, düşmanlar ve keşfedilecek birçok mekân içerir. Hem yeni hem deneyimli oyuncular için uygundur; özellikle yabanıl ve potansiyel olarak tehlikeli bir dünyada yerini bulmaya çalışan karakterlerle iyi çalışır. Bölge ve sakinleri daha geniş **Vald** dünyasının parçası olsa da, seçeceğin herhangi bir düşük fantezi dünyasına kolayca uyarlanabilir.',
    ] },
    { baslik: 'Kurallar ve prosedürler üzerine', icerik: [
      'Bu modülün içeriği, *Cairn 2. baskı Oyuncu Rehberi*\'nde sunulan kurallara ve prosedürlere, özellikle temel Geçmişlere (s. 19) ve Zindan Keşfi prosedürlerine (s. 71) büyük ölçüde dayanır. Ancak bu macerada mekânlar arasındaki göreli mesafeler yüzünden Vahşi Doğa prosedürlerinin (s. 75) pek işe yaramayacağı düşünülmüştür. Bunun yerine Bekçi, bu metindeki çeşitli rastgele karşılaşma tablolarından yararlanmalıdır.',
    ] },
    { baslik: 'Macera kurulumu', icerik: [
      'İki hafta önce, Isthmus Kasabası\'nın sevilen kasabı **Aldra** aniden izsiz kayboldu. Birkaç gün sonra yerel bir genç, **Deadmill** yakınında bir adamın yer tarafından yutulduğunu gördüğünü bildirdi. Başkaları da kayboldu. Şimdi kasaba halkı merak ediyor: Sıradaki kim olacak?',
    ] },
    { baslik: 'Kancalar', icerik: [[
      '[Gelgitdoğmuşlar](#cn1-gelgitdogmuslar), Aldra\'nın nerede olduğunu bulması karşılığında gruba 750 altın ödemeyi kabul etti. Adamın cesedi bulunup uygun bir defin için bir Gelgitdoğmuş çömezine teslim edilirse 250 altın ikramiye ödenecek. Aramaya başlamadan önce Isthmus Kasabası\'ndaki Kasap Dükkânı\'nda Flavia ile görüşecekler.',
      'Şehirler, geçen günlerde en son öşürü getirmesi gereken bir öşür memuru **Jandy**\'nin yerini bulmaya yardım edene kişi başı 200 altın teklif ediyor. Grup yalnızca öşür sağlam ve hesabı tam olarak geri getirilirse ödüllendirilecek. Aramaya başlamadan önce Doldurulmuş Han\'da Reeve Trellis ile görüşecekler.',
    ]] },
    { baslik: 'Burada gerçekte ne oluyor?', icerik: [
      'İlk bakışta birbiriyle bağlantılı olaylar gibi görünenler aslında **basit tesadüflerdir**. Aldra\'nın akıbeti ile Deadmill\'deki adamınki tamamen ilgisizdir. *Vuk\'un Dönüşü* ve *Yutulan Adam* bazı karakterleri ve mekânları paylaşsa da, önceki olayların birbiriyle bir ilgisi yoktur.',
    ] },
    { baslik: 'Vuk\'un Dönüşü', id: 'cn1-vuk-donus', icerik: [
      '**Altı ay önce**: Hayatının büyük bölümünde **Fasha**, **Dunston**\'da cılız bir geçimle yaşayan çekingen ve bencil bir çiftçiydi. Bir süredir Reeve Trellis\'in sağ koluydu; Şehirler\'e borçlu olunan öşürden düzenli olarak çalmasına yardım ediyor ve malların bir kısmını gece yarısı **Dunston**\'daki **Terk Edilmiş Ev**\'de saklıyordu. Bir gün **Kemik Çukuru** yakınında yürürken Fasha, sulardan gelen bir kadın sesinin kendisine seslendiğini duydu. Kendine Vuk diyen ses, onu özgür bırakması için yalvardı. Fasha kabul etti ve karşılığında **Vuk\'un Gözü**\'nü aldı.',
      '**Şimdi**: İki hafta önce Fasha ile Reeve\'in gece faaliyetleri yerel kasap **Aldra**\'nın dikkatini çekti. Adamları Dunston\'a kadar, onları suçüstü yakalamayı umarak takip etti. Ama Fasha hazırlıklıydı; kasaba pusu kurup onu **[Mantar Kertenkeleleri Tapınağı](#cn1-tapinak)**\'na sürükledi. Orada kalbi bedeninden koparıldı ve Vuk tarafından yutuldu. Reeve Trellis Aldra\'ya olanlardan Fasha\'nın sorumlu olduğunu bilse de korku ve bencillik onu suç ortağı tutuyor.',
      'Aldra\'nın kaybolmasının üzerinden haftalar geçti. Bu arada Vuk her gün yeniden doğuşunu hızlandıracak daha fazla kurban talep ediyor. Fasha iki akşamda bir bir kurban kaçırıp **Mantar Kertenkeleleri Tapınağı**\'na götürüyor; ertesi sabah kalpleri hâlâ atarken Vuk tarafından yutuluyor.',
    ] },
    { baslik: 'Yutulan Adam', icerik: [
      '**Bir hafta önce**: Yazıcı **Jandy**, Şehirler adına öşür toplamak için düzenli olarak **Isthmus Kasabası**\'na seyahat ederdi. Aylardır bölgenin küçük bir tarihini yazıyor, yerlilerle görüşüyor ve çeşitli kültürel alanları ziyaret ediyordu. Bu çalışmanın parçası olarak macera başlamadan bir hafta önce **[Deadmill](#cn1-deadmill)**\'i ziyaret etti. Jandy\'nin kötü şansına, orası obruklar ve bataklık kumuyla doluydu. Tehlikelerden habersiz olan Jandy bataklık kuma düşüp öldü. Ancak **Yankı Kıvılcımı**\'na yakınlığı sayesinde ölümünü hatırlamadan geri getirildi. Sonra yine bataklık kuma adım attı ve sonsuz ölüm döngüsü böyle sürdü.',
      'Ertesi gece yerel bir genç olan **Drum**, Deadmill\'de yerin bir adamı bütünüyle yuttuğunu gördü. Dolunaya yalnızca iki gün kala, kötü bir şeylerin döndüğüne dair söylentiler yangın gibi yayılıyor.',
      '**Şimdi**: Birkaç gün sonra Taş Orman\'ın Kurbağa Cadısı **Annafranax**, değirmen taşının altındaki [Yankı Kıvılcımı](#cn1-yanki) adlı zaman döngüsü cihazını almak için Deadmill\'e geldi. Bir ölüm döngüsünün potansiyelini fark eden Annafranax, Jandy\'nin sonsuz acısını tuzağa düşürülen yaratığın gücünü artırmak için kullanarak [yakın bir yere](#cn1-dm2) bir **Wisp Feneri** sakladı. Bir sonraki dolunayda Wisp Feneri\'ni bataklık kuma atmak için Deadmill\'e dönecek. Ortaya çıkan enerji [Kökler](#cn1-kokler)\'e açılan bir Kapı\'yı yırtıp açacak.',
    ] },
    { baslik: 'Kurban takvimi', icerik: [
      'Her gün hangi kurbanın seçildiğini belirlemek için 1d8 at.',
      [
        '**1. Gün**: Kimse.',
        '**2. Gün**: Kurbanlar Tablosundan zar at.',
        '**3. Gün**: Kimse.',
        '**4. Gün**: Kurbanlar Tablosundan zar at.',
        '**5. Gün**: Vuk gün batımında uyanır.',
      ],
      { tablo: { baslik: ['d8', 'Kurbanlar'], satirlar: [
        ['1', 'Corsetta (bir dokumacı)'], ['2', 'Giva'], ['3', 'Franz (bir mumcu)'], ['4', 'Drum'],
        ['5', 'Beju (bir dul)'], ['6', 'Reeve Trellis'], ['7', 'Nicolas (bir yolcu)'], ['8', 'Flavia'],
      ] } },
    ] },
    { baslik: 'Önemli NPC\'ler', icerik: [] },
    { baslik: 'Reeve Trellis', icerik: [
      'Karizmatik, sevilen ve sert yakışıklı bir figür. Yapmacık bir uzatmalı aksanla konuşur ve sürekli isimleri unutur. Doldurulmuş Han\'ın sahibi; yakın zamanda kasaba işlerini yürütmek üzere seçilmiş.',
      [
        'Karakterlerin yolundan mümkün olduğunca uzak durur, ama Aldra\'ya ilgi gösterirlerse onlara karşı çalışır.',
        'Jandy\'nin öşürü almaya hiç gelmediğini bilir, ama adamın eşyalarına dair her takip sorusunu, Jandy\'nin kaldığı handa çalışan **Drum**\'a yönlendirir.',
        'Reeve\'in ofisindeki resmî **öşür kaydı** sahtedir. Gerçek kayıt Doldurulmuş Han\'ın **bodrumunda** tutulur. Bu defteri Jandy\'nin kendi [öşür kaydı](#cn1-dm1) ile karşılaştırarak suçları ortaya çıkarılabilir.',
        'Hayatı tehdit edilirse öşürü çaldığını itiraf eder, ama Aldra\'nın cinayetini kabul etmez.',
      ],
    ] },
    { baslik: 'Fasha', icerik: [
      'Dunston\'dan bir çiftçi; eskiden zayıf ve kaba, şimdi [Vuk\'un Gözü](#cn1-vuk-gozu)\'nü taktığından beri kazandığı güç ve kavrayışla keyif çıkarıyor.',
      '**14 GÜÇ, 13 ÇEV, 5 İRA**, yumruklar (d8+d8), kanca bıçağı (d6)',
      [
        'Gerekirse **Beyaz Kule Bataklığı**\'na kaçar; takipçilerinin oradaki tuzaklarını tetiklemesini umar.',
        'Fırsat bulursa yenilen her rakibi kurban edilmek üzere [Mantar Kertenkeleleri Tapınağı](#cn1-tapinak)\'na sürükler.',
      ],
    ] },
    { baslik: 'Aldra', icerik: [
      'Kalıplı ve sevilen bir kasap, dindar bir Gelgitdoğmuş ve Flavia\'nın kocası. Birlikte Kasap Dükkânı\'nın sahibiydiler.',
      [
        'Öldürüldüğü gece Aldra masasında çalışıyordu; Reeve\'in [bodrum kapağından](#cn1-bodrum) büyük çuvallar taşıdığını gördü. Karısını uyandırmamaya dikkat ederek sessizce dışarı süzülüp Reeve\'i takip etti. O gece geç saatte Fasha, Aldra\'nın cansız bedenini Kemik Çukuru\'na sürükleyip onu [Vuk](#cn1-vuk)\'a yem etmek için öldürdü.',
      ],
    ] },
    { baslik: 'Flavia', icerik: [
      'Aldra\'nın karısı ve Kasap Dükkânı\'nın ortak sahibi. Belli ki perişan ama cesur görünüyor.',
      [
        'Kocasının uyumadan önce kolyesini (açılı üç dalgalı çizgi taşıyan) her zaman çıkardığını ve onu hiçbir yerde görmediğini söyler.',
        'Kocasını en son iki hafta önce gördü. O yatmaya giderken kocası, geç saatlere kadar sık sık yaptığı gibi masasında para sayıyordu. Üzerinde çalıştığı yarım kalmış defteri [masa çekmecesine](#cn1-kasap) koydu. Çekmece anahtarı boynundan küçük bir gümüş zincirle gizlice sarkıyor.',
        'Fasha hakkında sorulursa, adamın **Doğu Göl Geçidi**\'nde gece yürüyüşlerine çıktığına dair söylentiler duyduğunu söyler. Adamdan çok nefret eder; kaba ve kibirli der.',
        'Giva hakkında sorulursa, huysuz, batıl inançlı yaşlı bir cadaloz olmasına rağmen Aldra\'nın onu sevimli bulduğunu belirtir.',
      ],
    ] },
    { baslik: 'Jandy', id: 'cn1-jandy', icerik: [
      'Orta yaşlı, derbeder bir Yazıcı ve Şehirler\'in öşür memuru. Reeve Trellis\'ten öşür toplamak için düzenli olarak Isthmus Kasabası\'nı ziyaret ederdi. At ve arabayla özgürce seyahat eder; hiçbir haydut Şehirler\'in armasını taşıyan birine saldırmayı hayal etmez.',
      [
        'Doldurulmuş Han\'da sürekli bir odası var, ama Deadmill\'i ziyaret ettiği gün ayrılması planlanıyordu. Ancak atı ve arabası hâlâ köy ahırında.',
        'Bölgenin geçmişi hakkında bir çalışma için görüştüğü Giva ile arkadaşça.',
        'Kurtarılırsa son anılarının binaya batı girişinden girdiğini söyler. Pencerenin doğusundan değirmenin güzel kanatlarını fark edip incelemek için güney kapısından çıkmış. Bataklık kumu fark edemeyip düşmüş, ölmüş ve değirmenin içinde yeniden doğmuş.',
        'Yan çantasında bir öşür kaydı tutar.',
      ],
    ] },
    { baslik: 'Giva', icerik: [
      'Isthmus Kasabası\'nın en yaşlı insanı. En iyi günlerinde bile genellikle huysuz; çoğu insandan hoşlanmaz, ama özellikle Fasha\'dan nefret eder. Drum\'ın büyük teyzesi.',
      [
        'Ara sıra "eski günler" hakkında kendisiyle görüşen Jandy\'den hoşlanır. Jandy birkaç gün önceki son randevularını kaçırdı ve en son konuştuklarında bölgedeki bazı eski kereste değirmenlerini ziyaret etmeyi planladığını söyledi. O öğleden sonraya kadar ayrılması gerekmiyordu, ama Giva acil bir işin onu Şehirler\'e geri çağırmış olduğunu varsaydı.',
      ],
    ] },
    { baslik: 'Drum', icerik: [
      'Alaycı, uzun boylu bir genç. Giva\'nın büyük yeğeni. Öğleden sonraları ve akşamları Doldurulmuş Han\'da çalışıyor.',
      [
        'Isthmus Kasabası\'ndan çıkışının tek yolunun mümkün olduğunca altın biriktirmek olduğunu düşünüyor. Reeve Trellis\'in sahtekâr olduğunu düşünüyor.',
        'Jandy sorulursa, adamın atı ve arabasının hâlâ ahırda olduğuna dikkat çeker.',
        { m: 'Deadmill\'de tuhaf bir şey gördü ve bir ücret (15 altın) karşılığında konuşmaya hazır.', alt: [
          'Karakterlere birkaç gece önce, yerel gençlerin değirmenin batı girişine sırtları dönük şekilde Eski Değirmen Yolu\'nda kimin en uzun süre durabileceğini görmek için yarıştığı bir oyuna katıldığını anlatır. Son kalan oydu; arkasından gelen bir "pop" sesi duyunca pes etti. Dönüp baktığında bir adamın değirmenin güney girişinden çıktığını ve önünde yer tarafından yutulmadan hemen önce yürüdüğünü gördü. Adam belli belirsiz tanıdık geliyordu ve kesinlikle yerli değildi.',
        ] },
      ],
    ] },
    { baslik: 'Annafranax', id: 'cn1-annafranax', icerik: [
      'Taş Orman\'ın derinliklerinde yaşayan yaşlı bir Yarı Cadı. Hayatta kalmak için yanılsamaya ve zekâya güvenir, küçük ahlaki kaygılara aldırmaz. Esas olarak yeni şifalar ve kayıp büyü için [Kökler](#cn1-kokler)\'i geçmekle ilgileniyor. Çoğunlukla mantar, ara sıra da kaba bir yolcu yer.',
      '**9 KP, 11 GÜÇ, 14 ÇEV, 17 İRA**',
      [
        'Seyircisine ve niyetlerine göre biçim değiştirebilir. Bazen uzun kızıl kahverengi saçlı genç bir kadındır, bazen bodur ve neredeyse amfibi görünümlüdür.',
        'Macera başladıktan iki gün sonra akşam Deadmill\'e döner. Son derece güçlü bir varlık olsa da çok yaşlıdır ve mümkün olduğunca savaştan kaçınmaya çalışır.',
        'Ormanı ve tarihini neredeyse kusursuz bilir ve gruba hemen her hastalığın şifasını sunabilir. Her zaman sözünü tutar.',
        'Şu [Büyü Kitaplarından](https://www.cairnrpg.com/second-edition/wardens-guide/spellbooks/) dördünü taşır: _Nesneyi Canlandırma, Gizemli Göz, İşitsel Yanılsama, Hayvan Biçimi, Şaşırtma, Hız, Yatıştırma, İt/Çek, Zihin Okuma, Çalılık, Gerçek Görüş, Görsel Yanılsama._',
        'Öldürülürse Taş Orman\'daki her kuş, katili ölene ya da Orman\'ı terk edene kadar ona saldırır.',
      ],
    ] },
    { baslik: 'İkiz Göller', icerik: [
      'Bu izole bölge, Şehirler\'in kuzeyinde, **Kamburlar**\'dan geçerek atla birkaç günlük yolculuk mesafesindedir. Bölgenin tek büyük yerleşimi olan **Isthmus Kasabası**, iki tatlı su gölü arasındaki dar bir kara şeridinde yer alır. Kasabanın güneyi, eski bir balıkçı köyü olan Dunston dışında çoğunlukla tarım arazisidir.',
      'Kuzeyde, eski değirmenler ve kereste yollarıyla dolu geniş bir ormanlık alan olan **Taş Orman** uzanır. **Batı Göl**, yürüyüş yolu ya da doğal ekimden yoksun olmasına rağmen çevre kasabalar için hem balık hem su bakımından ana kaynak olmaya devam eder. Bir zamanlar canlı olan **Doğu Göl**\'den geriye yalnızca kıvrımlı bir göl kıyısı geçidi kalmış; göl artık hem balıktan hem sağlıklı içme suyundan yoksundur.',
      'Bölgenin görece güvenli olmasıyla tanınmasına rağmen geceleri seyahat hâlâ tehlikelidir; hem haydutların hem gece kedilerinin savunmasız grupları takip ettiği bilinir. Macera, son ürünler toplandıktan hemen sonra Hasat mevsiminde başlar.',
    ] },
    { baslik: 'Yolda duyulan söylentiler', icerik: [
      'Grup Isthmus Kasabası\'ndan her ayrıldığında 1d6 at. Tekrarlanan sonuçları yeniden at.',
      { tablo: { baslik: ['d6', 'Söylenti'], satirlar: [
        ['1', '_Dunston\'dan bir aile, balık yüklü bir arabayı çekiyor._ "Batı Göl, balık tutmak için fena değil. Ama benim zamanımdaki Doğu Göl\'ün yanında hiçbir şey. Sana söyleyeyim, kereste iyiyken balık da iyiydi. Git şu yaşlı keçi Giva\'ya sor. O hatırlar."'],
        ['2', '_Genç bir ikiz çifti, olta kamışları havada Batı Göl\'e doğru yürüyor._ Yalnızca biri konuşuyor. "Eskiden insanlar Tepeler\'e gidip kurbağa yalardı, biliyor musun? Her türlü çılgın hikâye uydururlardı, perili diye. Doğru değil tabii. Beyaz Kule Bataklığı dışında. Orası bize ürperti veriyor."'],
        ['3', '_İki işçi, aletler ve kerestelerle yüklü bir arabayı çeken bir iş atının yanında yürüyor._ "Evet, ben ve kardeşim Berk, Dunston\'daki eski Crawko evini onarmak için tutulduk, şu on yıl önce çöken. Biraz garip, kim ödüyor söylenmedi. Ama Reeve bu adamın gerçek bir hayırsever olduğunu ve \'geri vermek\' istediğini söyledi."'],
        ['4', '_Yaşlı bir adam kasabanın çıkışında oturmuş, ahşap bir bıçak yontuyor._ "Şu kasap meselesi, bence o Gelgitdoğmuş ucubeler sorumlu. Kendi insanlarını boğduklarını, yalnızca hayatta kalanları saflarına aldıklarını, ölüleri ise değersiz saydıklarını biliyor muydun?"'],
        ['5', '_Genç bir kadın, güzel giysiler içinde batıya yürüyor._ "Ormandaki Kurbağa Kadın\'ı görmek için Kamburlar\'ı geçtim. Her türlü sorun için şifalar yaptığını duydum… Bir sonraki dolunayı bekliyorum, onu bulmaya çalışacağım."'],
        ['6', '_Bir avcı, ölü av dolu büyük bir ağı sürüklüyor. Gömleğinde kan var._ "Son zamanlarda Tepeler\'den geçtiniz mi? Doğudan bir rüzgâr esiyor, yanında kötü bir şey getiriyor, sanki ölüm ters dönmüş gibi."'],
      ] } },
    ] },
    { baslik: 'Karşılaşmalar', icerik: [
      'Grup iki nokta arasında seyahat ettiğinde 1d6 at. Geceleri iki kez at.',
      { tablo: { baslik: ['d6', 'Karşılaşma'], satirlar: [
        ['1', 'Kan emiciler vücut sıcaklığına çekilerek sürü halinde saldırır. Savuşturmak neredeyse imkânsızdır, ama gönüllü olarak açık aleve uçarlar. Önlenmezse herkes bir Yorgunluk ekler.'],
        ['2', 'Parlak teneke yüklü bir **Kazancı (Kettlewright)** yanlarından geçiyor. Çoğunlukla mutfak eşyası satar, ama ısrar edilirse çantasındaki [Okçunun Gazabı](#cn1-okcu)\'nı 100 altına satmayı kabul eder.'],
        ['3', 'Grup ani bir rüzgâr ve savrulan bitki yağmuruyla sırılsıklam olur. Her karakter bir kaynak kaybeder (bir meşale söner, bir Erzak düşer, bir ayakkabı kaybolur vb.).'],
        ['4', 'Silahsız bir kadın, balık sandıkları yüklü bir arabayı çekerken tekerleklerini çamurdan çıkarmak için yardım ister. Çabasına rağmen giysileri nispeten temiz. Grup yardım için durursa yeşilliklerden 3 **haydut** pusuya atlar. Hazırlıksız karakterler ÇEV kurtarmasında otomatik olarak başarısız olur. Araba (+4 yuva) çıkarıldığında mükemmel durumda. Sandıklar boş.'],
        ['5', 'Yosunlu balçık yerini kalın çamura bırakıyor, her adımda gürültüyle patlıyor. Yakındaki hayvanlar grubun yaklaşmasıyla dağılır ve yürüyerek seyahat eden herkes bir Yorgunluk ekler.'],
        ['6', 'Bir erkek ve bir kadın, gürül gürül bir ateşin başında yemek pişiriyor. Kurbağa tuzakçısı olduklarını açıklıyor ve günün avını seve seve satıyorlar: baharatlı bacaklar için 2 altın, ya da bir şişe kurbağa salgısı için 25 altın (2 kullanım). İkincisi bir tür psikedelik ve hakikat serumu işlevi görür.'],
      ] } },
      [
        '**Haydut Lideri**: 6 KP, 2 Zırh, 13 GÜÇ, 14 ÇEV, 13 İRA, uzun kılıç (d10, hantal).',
        '**Haydutlar** (x2): 4 KP, 1 Zırh, 12 GÜÇ, 12 ÇEV, 9 İRA, kılıç (d6). Birinde kısa yay (d6) var.',
        'Moral sınanırken liderin İRA\'sıyla kurtarma yap. Liderleri öldürülürse haydutlar geri çekilir.',
      ],
    ] },
    { baslik: 'Isthmus Kasabası', id: 'cn1-isthmus', icerik: [
      'Eski bir kereste kasabası; şu anda büyük ölçüde **Batı Göl**\'de balıkçılıktan elde edilen kârla geçiniyor. Otuzdan az aile burayı yuva belliyor. Kasaba pazarı her gün sabah 8\'den öğleden sonra 2\'ye kadar açık ve 10 altının altındaki her eşya dahil, makul bir mal ve erzak çeşidi sunuyor. (Bkz. 2. baskı Oyuncu Rehberi\'ndeki [Pazar Yeri](https://www.cairnrpg.com/second-edition/players-guide/marketplace/).) Yerel mutfak spesiyalleri arasında kızarmış mezgit, közlenmiş kurbağa bacağı ve sıcak yahni böğürtlenli turta var. Balıkçılık ekipmanı (15 altın), bataklık ayakkabısı (çifti 10 altın) ve yağmura dayanıklı giysi (15 altın) popüler mallar.',
    ] },
    { baslik: 'Gruplar', icerik: [] },
    { baslik: 'Gelgitdoğmuşlar (Tideborn)', id: 'cn1-gelgitdogmuslar', icerik: [
      'Nehirlerin ve göllerin küçük tanrısı Rivulus\'a tapan hiyerarşik bir dinî mezhep. Gruba bağlı olmayanlar bile, zaman zaman katılımcıları öldüren bir ritüel boğulma olan başlangıç törenini bilir. Hayatta kalanlar "Gelgitdoğmuş" diye anılır ve su ile ilgili yeni bir lakap alır (Sazan, Kamış, Menderes vb.). Yalnızca din adamlarının ritüele katılması gerekir; ancak son yıllarda kırsal halk arasındaki takipçileri, özellikle su kaynaklarına yakın köylerde artmıştır.',
    ] },
    { baslik: 'Dokuzlar Düzeni (Order of Nine)', icerik: [
      'Tüccarlardan, bilginlerden ve çok güçlülerden oluşan bir birlik. Düzen, amaçlarına ulaşmak için hatırı sayılır servetine ve geniş bir casus ağına dayanır. Asıl odakları Kadim Eşyaların (Relic) keşfi, tanımlanması ve düzenlenmesidir. Son yıllarda odaklarını Kökler\'e çevirdiler; çünkü çoğu Kadim Eşya\'nın kaynağının burası olduğuna inanıyorlar ve Kapılar hakkında her bilgiye cömertçe ödüyorlar.',
    ] },
    { baslik: 'Doldurulmuş Han', id: 'cn1-han', icerik: [
      'Isthmus Kasabası\'ndaki tek taverna ve yolcuların güvenle dinlenebileceği tek yer. Ortak odada bir gece konaklama 10 altın; buna soğan çorbası ve zayıf bira dahil. Bitişikteki ahır, gecesi 5 altına temel barınma sunuyor. Han Reeve Trellis\'e ait, ama asıl işi çoğunlukla Drum ve yerel bir aşçı yapıyor.',
    ] },
    { baslik: 'Han: dışarısı', icerik: [
      'Bina H biçiminde, kuzeydoğu köşesinde ana girişi var. Binanın doğu tarafında küçük bir **bodrum kapağı** var. Batı tarafında küçük bir **ahır** var.',
      [
        '**Bodrum kapağı**: Doğrudan Kasap Dükkânı\'nın ikinci kat penceresinin görüş alanında. Kapak yere zincirlenmiş ve zincir kırılmadıkça yalnızca içeriden açılabilir. Yakında toprakta ayak izleri var.',
        '**Ahır**: Dört açık bölme; biri dışında hepsi boş, o birinde tek bir at ve araba var.',
        'Ahırı Drum yönetir, ama konaklama yerine günde yalnızca bir kez bakar.',
        'At ve araba Jandy\'ye ait. İkisi de Şehirler\'in armasını taşıyor.',
      ],
    ] },
    { baslik: 'Han: içerisi', icerik: [
      'Taverna alanı küçük; barın dik açısında yalnızca üç masa var. Misafir odaları ikinci katta, güney tarafındaki tek bir merdiven sahanlığından erişiliyor. Köşeye küçük bir ofis sıkıştırılmış. Kapısı neredeyse her zaman kilitli (anahtar yalnızca Reeve Trellis\'te), ama kolayca açılabilir. Taverna, Drum ile aşçı temizlik yapıp yemek hazırlamak için geldikleri saat 15:00\'e kadar fiilen kapalıdır.',
    ] },
    { baslik: 'Reeve\'in ofisi', icerik: [
      'Doldurulmuş Han\'ın arkasında rutubetli, rahatsız edici bir oda. Tek bir **masa** ve kilitli bir **bodrum kapısı** dışında boş. Masanın üzerinde küçük bir **defter** var.',
      [
        '**Masa**: Tek bir çekmece. İçinde küçük bir siyah defter var. Bu sahte bir öşür kaydı; bodrumdaki gerçek kayıtla ya da [Jandy\'nin çantasındaki](#cn1-dm1) ikiziyle karşılaştırıldığında Reeve\'in Şehirler\'e borçlu olunan öşürden çaldığı kanıtlanabilir.',
        '**Bodrum kapısı**: Kilitli. Hem Reeve Trellis hem Drum\'ın anahtarı var.',
      ],
    ] },
    { baslik: 'Bodrum', id: 'cn1-bodrum', icerik: [
      'Çeşitli **sandıklarla** dolu küçük, rutubetli bir alan. Hava nemli toprak kokusuyla ağır. Çeşitli aletler içeren bir **çalışma tezgâhı** bir duvara dayalı. Güneydoğu köşesinin tavanına bir **kapak** ve merdiven yerleştirilmiş.',
      [
        { m: '**Sandıklar**: Giysiler, ev eşyaları, yiyecek. Büyük şehirlerden birinin öşür payı için işaretlenmiş.', alt: [
          'Bunlar bir hafta önce almayı başaramayan Jandy içindi.',
        ] },
        { m: '**Çalışma tezgâhı**: Ev aletleri tezgâha saçılmış.', alt: [
          'Tezgâhın altında gizli, sahte bir çekmece var. İçinde kasabanın gerçek **öşür defteri** duruyor. Bu defteri yukarıdaki ofisteki sahte defterle ya da Jandy\'nin **çantasındaki** ikiziyle karşılaştırmak Reeve\'in Şehirler\'e borçlu olunan öşürden çaldığını kanıtlayabilir.',
        ] },
        '**Kapak**: Han ile Kasap arasındaki ara sokağa açılır. İçinden kalın bir zincir geçirilmiş ve büyük bir pirinç kilitle birleştirilmiş. Anahtar yalnızca Reeve Trellis\'te.',
      ],
    ] },
    { baslik: 'Kasap Dükkânı', id: 'cn1-kasap', icerik: [
      'Doldurulmuş Han\'a bitişik, rustik iki katlı bir bina. Kuzey girişine başsız bir tavuk resmedilmiş. Birinci katta pencere yok, ama ikinci katta binanın dört yanında ikişer pencere var. Bir ara sokak Kasap Dükkânı\'nı Doldurulmuş Han\'ın doğu kanadından ayırıyor.',
    ] },
    { baslik: 'Kasap Dükkânı: birinci kat', icerik: [
      'Zemin, talaş ve tüylerle kumlu. Büyük, kanlı bir **kesim kütüğü** alanı bölüyor. Güneybatı köşesinde bir merdiven ikinci kata çıkıyor. **Flavia** bütün gün burada.',
      ['**Kesim kütüğü**: Gizli bir bölme (altındaki bir mandalla tetiklenir) günün güncel kazancını içerir (1d20 x günün saati). Para her akşam çıkarılıp yukarıdaki masaya kilitlenir.'],
    ] },
    { baslik: 'Kasap Dükkânı: ikinci kat', icerik: [
      'Sekiz pencere (her ana yönde ikişer tane) güzel perdelerle kaplı. Odanın kuzeydoğu köşesine dört direkli bir yatak hâkim ve süslü bir Rivulus tablosunun altına güzel bir ahşap masa yerleştirilmiş. Giriş güneybatı köşesindeki merdivenden.',
      [
        { m: '**Pencere manzaraları**:', alt: [
          '**Kuzey**: Giva\'nın evi ve **Taş Orman** manzarası.',
          '**Batı**: Doldurulmuş Han, bodrum çıkışı dahil.',
          '**Doğu**: Doğu Göl ve ötesinde Beyaz Kule Bataklığı manzarası.',
          '**Güney**: Kasaba meydanı ve Tarım Yolu manzarası.',
        ] },
        '**Yatak**: Sıradan bir yatak. Altında altın saplı, 20 altın değerinde küçük bir hançer (d6) var.',
        { m: '**Masa**: Bazı evraklar ve yazı gereçleri. Tek bir çekmece (kilitli) içeriyor.', alt: [
          'Masada oturmak, Doldurulmuş Han ile Kasap arasındaki ara sokağın, oradaki bodrum çıkışı dahil, bol bol görülmesini sağlar.',
          'Flavia çekmece anahtarını boynundaki bir zincirde taşır. İçinde bir satış defteri ve 870 altın var. Defter yarım kalmış; Aldra\'nın kaybolduğu gece Flavia tarafından masanın üzerinde bulunduğu hâliyle.',
        ] },
        '**Tablo**: Sulardan yükselen insansı bir yaratık (**Rivulus**). Önünde üç dalgalı çizgi kesilmiş beyaz bir cüppe giyiyor. Flavia, yalnızca birkaç ay önce büyük bir bedelle satın alındığını söyler. 400 altın değerinde.',
      ],
    ] },
    { baslik: 'Giva\'nın Evi', icerik: [
      'Kasabanın kuzey tarafında tek odalı bir kulübe. Kasabadaki diğer binalarda kullanılan ahşaptan daha yıpranmış ve eski bir ahşaptan yapılmış. **Kapı** parlak mora boyanmış. Kapının üstüne kurutulmuş bitkiler sıkıştırılmış.',
      [
        '**Kapı**: Yeni boyanmış. Giva kötü ruhlara karşı koruduğuna inanıyor.',
        '**Bitkiler**: Kurt adamları savuşturmak için kurutulmuş kurtboğan ve diğer otlar.',
      ],
    ] },
    { baslik: 'Giva\'nın Evi: içerisi', icerik: [
      'Batı duvarına ısıtılmış bir odun sobası hâkim ve kuzey tarafındaki bir pencerenin altına küçük bir yatak sıkıştırılmış. Mutfakta bir masa iki bardak ve bir **şarap** şişesiyle kurulmuş.',
      [
        { m: '**Şarap**: Çok eski bir mahsul (50 altın değerinde).', alt: [
          'Giva şarabı "misafir için" koyduğunu söyler. Ayrıca grubun beklediği kişi olmadığını açıkça belirtir.',
          'Beklediği kişinin (Jandy) son buluşmayı kaçırdığını itiraf eder; neredeyse bir hafta önce kasabadan çıkarken uğraması gerekiyordu.',
        ] },
      ],
    ] },
    { baslik: 'Tarım Yolu', icerik: [
      'Isthmus Kasabası\'ndan güneye, **Kamburlar**\'dan geçerek ötesindeki **Şehirler**\'e uzanan kuru, çok kullanılmış bir patika. Yol boyunca küçük çiftlikler ve bağımsız çiftlik evleri dağılmış. Küçük bir patika **Dunston**\'a ve **Doğu Göl Geçidi**\'ne ayrılıyor.',
    ] },
    { baslik: 'Dunston', icerik: [
      'Birbirinden uzak inşa edilmiş derme çatma evlerden oluşan ince bir halka. Aslında bir balıkçı köyüydü; Doğu Göl\'ün suyu ekşimeden önce. Artık yalnızca yoksul balıkçılar ve talihsiz çiftçiler burada yaşıyor. **Doğu Göl Geçidi**\'ne bağlanıyor.',
    ] },
    { baslik: 'Fasha\'nın Çiftliği', icerik: [
      'Halkanın batı ucunda cılız, harap bir **çiftlik evi** var. Bir yanda kırık bir ağıla, diğer yanda **solmuş bir tarlaya** bitişik.',
      [
        '**Ağıl**: Yakındaki yarı kırık ağılda üç **koyun** otluyor; su yalakları neredeyse boş.',
        '**Tarlalar**: Çürüyen ekinler ve sulanmamış toprak. Aylardır kimse bakmamış gibi görünüyor.',
      ],
    ] },
    { baslik: 'Çiftlik evi', icerik: [
      'Tek odalı bir kulübe: bir buzluk, küflenmiş bir yatak ve küçük bir odun sobası var. Zemin çamurlu ve kamışlar ile diğer küçük otlarla kaplı.',
      [
        '**Buzluk**: Boş ve belli ki uzun süredir kullanılmamış.',
        '**Yatak**: Ter lekeli çarşafların üzerinde uzun hayvan kılları var.',
        '**Soba**: Küllerin altına küçük bir kutu gömülü. İçinde 130 altın ve 25 altın değerinde bir Gelgitdoğmuş kolyesi var. Kolye bir zamanlar Aldra\'ya aitti.',
        '**Kamışlar**: Fasha, Aldra\'nın cesedini **Kemik Çukuru**\'nda bıraktıktan sonra bunları Tepeler\'den getirdi.',
      ],
    ] },
    { baslik: 'Terk Edilmiş Ev', icerik: [
      'Halkanın güneydoğu ucunda harap bir ev. Çatının yarısı çökmüş ve güney duvarının olması gereken yere geniş dokuma bir branda gerilmiş.',
      [
        { m: '**İç**: Tamamen çıplak ve hiçbir mobilyası yok. **Döşeme tahtaları** yepyeni görünüyor.', alt: [
          '**Döşeme tahtaları**: Fasha (Reeve\'in yardımıyla) evi yenilemek için işçi tuttu. Zemin neredeyse bitti, ama güneybatı köşesinde kusurlu bir bölüm hâlâ erişilebilir; tek bir kişi yarıya kadar tırmanabilir.',
          'Döşemenin altında iki büyük çuval var. Onları çıkarmak zaman alır ve gündüz ciddi dikkat çeker. Bunlar Fasha\'nın öşürden payı (her biri 200 altın değerinde).',
        ] },
      ],
    ] },
    { baslik: 'Eski Değirmen Yolu', icerik: [
      'Isthmus Kasabası\'nı **Taş Orman**\'a bağlayan, orada hızla kaybolan kısa bir toprak patika. **Deadmill**, ormanın hemen kenarında ağaçların arasından görünüyor. **Annafranax** [döndüyse](#cn1-annafranax), koru ve değirmen yok olmuş, yerlerini devasa bir obruk almıştır. "[Kapı açıldıysa…](#cn1-kapi-acildi)" bölümüne bakın.',
    ] },
    { baslik: 'Taş Orman', icerik: [
      'Kuzeye doğru uzanan sonsuz bir Orman; engin uçsuzluğunu yalnızca **Mermer Deniz** durdurur. Yüzyıllarca ormanın kerestesi Şehirler\'in ihtiyaçlarını besledi, ta ki mücevherlerin ve cevherin cazibesi doymak bilmez iştahlarını güneye çekene kadar. Orman sınırından Doğu Göl\'ün kuzeydoğusuna doğru küçük bir dere akar ve **Kemik Çukuru**\'nda biter. Taş Orman\'a karanlıkta girmek, yüksek sesli bir karışıklık yaratmak ya da patikadan çıkmak Vahşi Doğa Olayları tablosundan (Oyuncu Rehberi s. 78) zar atmayı tetikler. Bu bölge, serinin gelecek maceralarında daha ayrıntılı keşfedilecek.',
      'Taş Orman\'da yaygın bir ağaç yırtıcısı Gece Kedisi\'dir; sürüler hâlinde avlanan gececil bir keseli. Saldırmadan önceki tek uyarı, yukarıdaki dallardan gelen bir **tik-tik-tik** sesidir; saldırılarını koordine ederek yürüyüş sırasında en sonda olana yönelirler. Hedef bir **ÇEV kurtarması** yapmalıdır, yoksa hasar doğrudan GÜÇ\'e gelir. Adlarına rağmen Gece Kedileri gündüz de hedeflere saldırır.',
    ] },
    { baslik: 'Gece Kedisi', icerik: [
      '**6 KP, 9 GÜÇ, 14 ÇEV, 5 İRA**, pençeler (d6+d6)',
      [
        'Ormanlarda ve bataklıklarda yuva yapan zeki, gececil keseliler. Sürüler hâlinde avlanır.',
        '**Kritik Hasar**: Gece Kedisi, hedef hâlâ hayattayken yemeye başlar (d4 GÜÇ hasarı).',
      ],
    ] },
    { baslik: 'Deadmill', id: 'cn1-deadmill', icerik: [
      'Ormanın kenarında, aşırı büyümüş ağaç sütunlarıyla gölgelenmiş eski bir un değirmeni. Korunun neredeyse sürekli karanlığı yüzünden yerel gençler orasının perili olduğuna inanıyor. (Değil.) Yarısı **yere** gömülmüş; büyük **kanatları** kurumuş bir dere yatağının üzerinde kuzey tarafından dışarı çıkıyor. Eski Değirmen Yolu\'ndan gelen herkes binanın güney girişine varır ve her 30 saniyede bir **adam** güney kapısını açar.',
      [
        { m: '**Zemin**: Yapı yavaşça toprağa batıyor ve zeminin bir kısmı bataklık kumu özelliği taşıyor.', alt: [
          'Güney girişi güvensiz. Kaçmak için ÇEV kurtarması. Başarısız kurtarma kurbanın daha da batmasına yol açar (en fazla 3 deneme).',
        ] },
        '**Kanatlar**: Güney tarafından büyük ölçüde gizli; yalnızca parlak, solmamış beyaza boyanmış bir kanadın ucu görünüyor. (2)\'ye bakın.',
        { m: '**Adam**: Bir zaman döngüsünün parçası.', alt: [
          'Her 30 saniyede bir değirmenin kapısı açılır ve bir adam (Jandy) dışarı çıkar. Hızla geriye bakar, sanki bir ses duymuş gibi. Sonunda omuz silker, yeniden döner ve bataklık kuma düşerek ölür. Duyduğu ses aslında cihazın son döngüsünden sonra yeniden şarj olmasıdır.',
          'Döngü iki yolla kırılabilir: **Jandy**\'yi kurtararak ya da Kadim Eşya\'yı taştan kurtarıp kısa bir mesafe uzağa taşıyarak.',
        ] },
      ],
    ] },
    { baslik: 'Deadmill 1. İç mekân', id: 'cn1-dm1', icerik: [
      'Büyük bir **değirmen taşı** odanın çoğunu kaplıyor ve metal **makinelere** bağlı. Güney duvarına küçük bir deri **çanta** yaslanmış. Bina yavaşça **batıyor**.',
      [
        { m: '**Değirmen taşı**: Arama, taşın altında parlayan metalik bir şey ortaya çıkarır.', alt: [
          '[Yankı Kıvılcımı](#cn1-yanki) hem değirmen taşının ağırlığı hem Jandy\'nin sürekli ölümü yüzünden bir döngüde sıkışmış. Şarjı defalarca yenileniyor, sonra tükeniyor.',
        ] },
        '**Makineler**: Taşı çeviren ahşap kol çürümüş; bu yüzden bu cihazla değirmen taşı döndürülemez.',
        { m: '**Çanta**: Jandy\'ye ait. Bir hançer (d6), bir **defter**, bir **öşür kaydı**, Erzak (2 kullanım kaldı), bir Meşale (3 kullanım) ve 23 altın içeriyor.', alt: [
          '**Defter**: Bölgenin kısa bir tarihini ve **Giva** ile yapılan görüşmelerin parçalarını içeriyor. "Kereste Ticareti, Bir Tarih" adlı bir bölüm var.',
          '**Öşür kaydı**: Bu kopya ile Doldurulmuş Han bodrumundaki ikizi arasında bir tutarsızlık var.',
        ] },
        '**Batma**: Binanın güney tarafı yarıya kadar toprağa batmış durumda. Değirmenin içinde aynı anda üçten fazla kişi (Jandy dahil) bulunursa tamamen toprağa batar (kaçmak ya da kayda değer bir şey yapmak için ÇEV kurtarması).',
      ],
    ] },
    { baslik: 'Deadmill 2. Su Çarkı', id: 'cn1-dm2', icerik: [
      'Bir çift sağlam su çarkı **kanadı** hareketsiz duruyor. Dere yatağı tamamen kuru ve **ölü yapraklar** ile diğer döküntülerle dolu.',
      [
        { m: '**Kanatlar**: Çürüme belirtisi yok, boyaları boyandıkları gün kadar beyaz. İnceleme, her iki kanada da **alışılmadık bir yazı** kazındığını ortaya çıkarır.', alt: [
          'Kanatları elle itmek içerideki **değirmen taşını**, altındaki **Kadim Eşya**\'yı çekip çıkarmaya yetecek kadar çevirir. İşlem en az iki sağlam kişi gerektirir.',
        ] },
        '**Yazı**: Yalnızca Giva, Jandy ya da kadim metinler bilen biri çözebilir. Şöyle yazıyor: "Hazırlamak için saat yönünün tersine çevir."',
        { m: '**Yapraklar**: Döküntü ve kurumuş humusun arasında kısmen gizli, iyi korunmuş taşınabilir bir **demir kafes** var.', alt: [
          'Kafes aslında Annafranax\'ın bir Wisp hapsettiği bir Wisp Feneri\'dir. Bir haftadan uzun süredir burada ve Jandy\'nin birçok ölümünü emiyor. Wisp o kadar büyümüş ki kafes neredeyse ona fazla küçük kalıyor. Demirle temas Wisp\'ler için çok acı vericidir ve sürekli bir ıstırap içindedir. Yalnızca özgürlüğü ve intikamını diler. Annafranax dönmeden serbest bırakılırsa doğrudan cadının evine uçar; intikamının ardında bir ateş izi bırakır.',
        ] },
      ],
    ] },
    { baslik: 'Doğu Göl Geçidi', icerik: [
      'Çalılar ve ıslak otlarla kaplı bir göl kıyısı patikası. **Doğu Göl** boyunca ve **Tepeler**\'den geçerek batıya, **Eski Değirmen Yolu**\'na doğru kıvrılıyor.',
    ] },
    { baslik: 'Tepeler (The Downs)', icerik: [
      'Sisle örtülü, çamurlu, kokulu bir bataklık ve korku hikâyeleri için popüler bir kaynak (hepsi yalan). Burada yaşayan tek yaratıklar kurbağalar, balıklar ve kuşlar. Çamur ve koku birikintileri, hem hayvanların hem patikadan çıkmış olanların çok sayıda cesedine ev sahipliği yapıyor. Yürüyerek seyahat eden gruplar **bir Yorgunluk ekler**.',
    ] },
    { baslik: 'Beyaz Kule Bataklığı', icerik: [
      'Tepeler\'in doğusunda küçük bir orman. Yakındaki bataklığın sisleriyle örtülü yıkık beyaz kulesinden adını alıyor. Giriş, **Doğu Göl Geçidi**\'nden **Eski Değirmen Yolu**\'na giden çatalda.',
    ] },
    { baslik: '1. Islıkçı Ağaç', icerik: [
      'Neredeyse görünmez bir tel, iki ağaç arasına bağlanarak patikayı kesiyor. Kırılırsa yalnızca hayvanların duyabileceği tiz bir ses çıkarır.',
    ] },
    { baslik: '2. Çukur Tuzağı', icerik: [
      'Yaprak ve döküntü halısının altına gizlenmiş, dibi keskin ahşap kazıklarla döşenmiş küçük bir çukur (d6 GÜÇ hasarı).',
    ] },
    { baslik: '3. Kütük Tuzağı', icerik: [
      'Küçük bir derenin üzerine bir kütük uzatılmış, kolay bir geçit sunuyor. Ortasına ağırlık uygulandığında kütük döner ve kurbanı gürültüyle aşağıdaki, **dikenyosunla** dolu dereye boşaltır.',
      ['**Dikenyosun**: Uyuşturucu bir toksin içerir. Deriyle temas, kurbanı 1d4-1 saat boyunca yoksun bırakır ve saldırılarını zayıflatır.'],
    ] },
    { baslik: 'Beyaz Kule', icerik: [
      'Karlar gibi beyaz boyanmış, 12 m yüksekliğinde yıkık bir kule. Kulenin yanına kalın bir merdiven dayalı. Kulenin **üst** kısmı tamamen eksik.',
    ] },
    { baslik: 'Merdivenden yukarı', icerik: [
      'Kulenin **dibi** karanlığa gömülü; pürüzsüz beyaz duvarları ışıkta **parıldıyor**. İçinde hiçbir bitki yetişmiyor.',
      [
        '**Dip**: Kulenin tabanını dolduran, 1,2 m derinliğinde bir havuz oluşturan yapışkan, kehribar renkli bir sıvı.',
        { m: 'İçeride bir şey **parlıyor**.', alt: [
          '**Sıvı**: Yalnızca ete zarar veren bir asit (temasta 4 GÜÇ hasarı). İçine konulan başka her malzeme hasarsız kalır ve tamamen batırılırsa mükemmel korunur. Madde son derece yanıcı; birkaç an içinde tamamen yanıp içindekilere zarar vermeden gider.',
          '**Parıltı**: Çok eski zamanlardan zırhlı bir iskelet; üzerinde hâlâ kusursuz korunmuş zincir zırh var. Kemerinde eski altın paralarla dolu bir kese (82 altın) ve yırtık bir ipek halat (13 m) var.',
        ] },
        '**Parıltı (duvarlar)**: Kulenin dibindeki asitten kalan kalıntı. Dokunulduğunda yağlı ve ısırgan gibi yakıyor.',
      ],
    ] },
    { baslik: 'Kemik Çukuru', icerik: [
      'Dere, Beyaz Kule Bataklığı\'nın yalnızca birkaç dakika güneyindeki küçük bir bataklıkta son buluyor. Bölgeye bir çürüme ve bozulma **kokusu** sinmiş. Bataklığın batı ucunda otlardan ve döküntülerden oluşan büyük bir **höyük** var. Bölge hiçbir haritada yok ve yalnızca Fasha ile Giva tarafından biliniyor.',
      [
        { m: '**Koku**: Bataklığın yapışkan çözeltisine yakalanan hayvanlar hızla boğularak ya da açlıktan ölüyor. Burada çeşitli çürüme evrelerinde birçok ceset var.', alt: [
          'Aldra\'nın cesedi kamışların arasında yüzen cesetlerin arasında. Bataklığın kendine özgü kimyası sayesinde iyi korunmuş. Göğsü yırtılmış ve kalbi çıkarılmış.',
        ] },
        { m: '**Höyük**: Yeni yapılmış gibi görünüyor. Döküntüyü kenara itmek, bataklığın altındaki toprağa inen bir merdiven ortaya çıkarır. Bu, **Mantar Kertenkeleleri Tapınağı**\'nın girişidir. Merdiven boşluğu topraksı ve hafifçe çiçeksi kokuyor.', alt: [
          'Tapınak aslında böcek biçiminde bina büyüklüğünde bir gemidir. Giriş onun "kafası".',
          'Merdiven boşluğunun içindeki duvarlarda göz hizasında iki şamdan var. Her birine elmas biçimli nesneler yerleştirilmiş. Nesneler çıkarılabilir ve değerlidir (150 altın, hantal). Bunlar [T7. Işık Odası](#cn1-t7)\'ndan kontrol edilen ışıklardır. Şu anda kapalılar.',
        ] },
      ],
    ] },
    { baslik: 'Mantar Kertenkeleleri Tapınağı', id: 'cn1-tapinak', icerik: [] },
    { baslik: 'Genel bilgiler', icerik: [[
      '**Işık yok.** Elmas biçimli nesneler taşıyan şamdanlar her odanın köşelerinden çıkıntı yapar ([T7. Işık Odası](#cn1-t7)\'na bakın). Şu anda kapalılar.',
      'Duvarlar ve zeminler mavi-siyah boyalı ve yabancı bir alaşımdan yapılmış. Sıradan silahlarla kırılamaz ya da çentilemez, ancak ateş ve patlayıcı tozların biraz etkisi vardır.',
      'İki **Suraru** tapınakta dolaşır. Cairn 2. baskı **Zindan Olayları** tablosundaki hem **Karşılaşma** hem **Çevre** sonuçlarında ortaya çıkarlar.',
    ]] },
    { baslik: 'T1. Antre', id: 'cn1-t1', icerik: [
      'Hem **doğu** hem **batı** duvarlarına, her birine bel hizasında bir kürsü yerleştirilmiş küçük odacıklar oyulmuş. Güneydoğu köşesi dışında hepsine küçük **heykeller** kaynaşmış; güneydoğu boş kalmış.',
      [
        { m: '**Heykeller**: Her biri bükülerek çıkarılabilir, ama çok yüksek ses çıkarır. Her biri 50 altın değerinde.', alt: [
          'KB heykeli: Pullu bir elin tuttuğu şişkin bir yumurta kümesi.',
          'GB heykeli: Tuz benzeri bir sütundan büyüyen bir mantar sporu kümesi.',
          'KD heykeli: Büyük, damarlı bir spor. İçinde sürüngen bir şeyin ana hatları görülüyor.',
          'GD heykeli: Buraya konan şeyden geriye kalan tek şey bakır benzeri bir halka.',
        ] },
      ],
    ] },
    { baslik: 'T2. Kolombaryum', id: 'cn1-t2', icerik: [
      'İnce bir salon odayı bölüyor; her iki yanında yerleşik odacıklar var. Kuzey tarafında **kâğıt** ürün yığınları, güney tarafında sıra sıra çatlak **çömlekler** var. Güneybatı duvarında birkaç adım aralıklı iki büyük yatay **derz** paralel duruyor.',
      [
        { m: '**Kâğıt**: Değersiz solmuş parşömenler ve yumurta kabuğu parçaları üst üste yığılmış.', alt: [
          'Döküntünün altında, pullu deriden yapılmış küçük bir tüp gömülü. İçine bir **Su Çalan** tıkıştırılmış.',
        ] },
        { m: '**Çömlekler**: Eski küpler yığınlar halinde dizilmiş. Hepsini aramak en az iki Tur sürer. (Karakterler işi bölebilir.)', alt: [
          'İlk sıradaki bir çömlek, kırılgan kuşa benzer bir yaratığın mumyalanmış kalıntılarıyla dolu. Yalnızca özel alıcılar için değerli (150 altın).',
          'Arkada, odacığa sıkıca bağlı özelliksiz bir küp var. Kapağını çevirmek [T4](#cn1-t4)\'e giden **kapağı açar** ama çok yüksek ses çıkarır. (Zindan Olayları tablosundan zar at.)',
        ] },
        '**Derzler**: [T4](#cn1-t4)\'e bir kapak. Derzler levye ya da bıçak için çok dar ve ortada belirgin bir kol, düğme ya da manivela yok.',
      ],
    ] },
    { baslik: 'Su Çalan (Watersnatch)', icerik: [[
      'Bir araba yükü kadar suyu (yaklaşık 4000 litre) emebilen silindirik bir nesne. 1 Şarj.',
      '**Yeniden şarj**: Her türlü nemden bir ay ve bir gün boyunca uzak tutulur.',
    ]] },
    { baslik: 'T3. Üreme Odası', id: 'cn1-t3', icerik: [
      'Zemine dağılmış üç kesenin üzerinde dev **mantar** oluşumları filizleniyor. Biri dışında hepsi patlamış ve geride büyük, ağzı açık **delikler** bırakmış. Dördüncü bir **yumru** sağlam duruyor.',
      [
        '**Mantar**: Suraru\'lar için embriyo odacıkları. Bilgili biri haftalar önce patlamış gibi göründüklerini fark eder.',
        { m: '**Yumru**: Diğerlerinin iki katı büyüklükte. Titreşiyor ve ince bir ısı yayıyor.', alt: [
          'Çıkmaya hazır, tamamen büyümüş bir **Suraru** içeriyor. Yakında yüksek bir ses çıkarsa ya da Zindan Olayları tablosunda bir Karşılaşma sonucu gelirse kese patlar. Uyandırılırsa gördüğü her yaratığa saldırır; çünkü yavrular çoğunlukla henüz çıkmamış kardeşlerini yer.',
        ] },
      ],
    ] },
    { baslik: 'T4. Bakım Tüneli', id: 'cn1-t4', icerik: [
      '**[T2](#cn1-t2)**\'yi **[T6](#cn1-t6)** ve **[T7](#cn1-t7)**\'ye bağlayan gri, çıplak koridorlar. Her koridorun sonundan U biçimli çubuklar uzanıyor. Bükülürse her birine açılan bir kapağı açabilirler. Ortadaki koridorda uzun bir **kumaş**, bir miktar molozun altında yatıyor.',
      [
        '**Kumaş**: Molozların arasında, başında küçük kırmızı bir tepelik olan uzun, kuş benzeri bir insansının çok iyi korunmuş iskeleti var. Boğazı yırtılmış ve [Ay Kumaşı](#cn1-ay-kumasi)\'na sarılı. Üzerinde kırmızı bir mücevher olan küçük, [Eğri Hançer (d6)](#cn1-egri-hancer) taşıyor.',
      ],
    ] },
    { baslik: 'T5. Yazılar Salonu', id: 'cn1-t5', icerik: [
      'Doğu duvarı karmaşık **oymalarla** dolup taşıyor.',
      [
        { m: '**Oymalar** (yukarıdan aşağıya sırayla):', alt: [
          'Bir kulenin üzerinde duran insansı figürler, gökten düşen bir nesneyi gösteriyor. Dev bir böceğe benziyor.',
          'Büyük başlıklar takmış uzun, kanatlı figürler "böceğin" önündeki bir delikten akıyor. Peşlerinden bir çift çömelmiş, kertenkele benzeri yaratık geliyor.',
          'Kertenkele benzeri yaratıklar insansı seyircileri parçalıyor ve kuleyi ele geçiriyor.',
          'Kanatlı figürler diz çökmüş insansılardan oluşan bir kalabalığın üzerinde duruyor; kertenkele "evcil hayvanları" kenarda bekliyor.',
        ] },
      ],
    ] },
    { baslik: 'T6. Atık Yok Etme Odası', id: 'cn1-t6', icerik: [
      'Bu kare biçimli odanın ortasında bel hizasında kare bir **kuyu** var. Güney duvarından üç **nozul** çıkıyor; görünürde hiçbir kontrol yok. Her birinin altında bir **gider** ve ızgara var. Batı duvarında birkaç adım aralıklı iki büyük yatay **derz** paralel duruyor.',
      [
        '**Kuyu**: Yüzlerce metre derin. Bir ışık kaynağı, dipteki suda yüzen eski çöpleri gösterir.',
        '**Nozul**: Ağırlık giderine konduğunda kaynar sıcak su püskürten otomatik duşlar. Köşedeki bir ışık şamdanından gelen tek bir cıvıltı tek uyarıdır.',
        '**Giderler**: **Güneybatı** köşesindeki ızgarayı kaldırmak **batı** duvarındaki bir kapağı tetikler ve **[T4](#cn1-t4)**\'e giden bir **gizli kapıyı** açar.',
        '**Derzler**: **[T4](#cn1-t4)**\'e bir kapak. **[T2](#cn1-t2)** ve **[T7](#cn1-t7)**\'deki eşleri gibi derzler levye ya da bıçak için çok dar ve ortada belirgin bir kol, düğme ya da manivela yok.',
      ],
    ] },
    { baslik: 'T7. Işık Odası', id: 'cn1-t7', icerik: [
      'Bu oda ozon **kokuyor**. Doğu çıkışında omuz hizasında duvara küçük bir **ped** yerleştirilmiş. **Kuzey** duvarına elmas biçimli bir **pano** gömülü. Batı duvarında birkaç adım aralıklı iki büyük yatay **derz** paralel duruyor. Odanın düzeni **[T8](#cn1-t8)**\'in ve **[T9](#cn1-t9)**\'daki mantar oluşumunun net görünmesini sağlıyor.',
      [
        '**Koku**: **[T7](#cn1-t7)** ile **[T8](#cn1-t8)** arasında görünmez bir kuvvet alanı var. Temasta yalnızca hafif bir şok verir, ama normal yollarla geçilemez.',
        '**Ped**: **[T7](#cn1-t7)** ile **[T8](#cn1-t8)** arasındaki kuvvet alanını kontrol eder. Kontrol panosunu sökmek dışında kapatmanın başka yolu yok.',
        { m: '**Pano**: Panodaki bir kadran her odadaki ışık şamdanlarını kontrol eder.', alt: [
          'Aşırı parlaklığa çevrilirse **her odadaki** elmas biçimli ampuller **bir zindan döngüsü** sonra patlar (yakındaki herkese d4 GÜÇ hasarı). Her şamdandan gelen üç ani cıvıltı tek uyarıdır. Yakındaki tüm **Suraru**\'lar bundan hemen sonra doğrudan T7\'ye gelir.',
          'Sökülebilir, ama tüm duvar şamdanları ile **kuvvet alanı** kalıcı olarak devre dışı kalır. Pano bir Aurifeks\'e ya da benzer meslekler için çok değerli olurdu (500 altın).',
          'Panonun altındaki küçük bir anahtar, **batı** duvarındaki **[T4](#cn1-t4)\'e giden bir gizli kapıyı** etkinleştirir.',
        ] },
        '**Derzler**: **[T4](#cn1-t4)**\'e bir kapak. **T2** ve **T4**\'teki eşleri gibi derzler levye ya da bıçak için çok dar ve ortada belirgin bir kol, düğme ya da manivela yok.',
      ],
    ] },
    { baslik: 'T8. Hazırlık Odası', id: 'cn1-t8', icerik: [
      'Bu oda hafifçe ozon **kokuyor**. Zemindeki bir ızgara ve tavandaki dev bir **nozul** dışında tamamen çıplak. Odanın düzeni **[T7](#cn1-t7)**\'nin ve **[T9](#cn1-t9)**\'daki mantar oluşumunun net görünmesini sağlıyor.',
      [
        '**Koku**: **[T7](#cn1-t7)** ile **[T8](#cn1-t8)** arasındaki koridorda görünmez bir kuvvet alanı var. Temasta yalnızca hafif bir şok verir, ama normal yollarla geçilemez. Yalnızca **T7**\'de devre dışı bırakılabilir.',
        '**Nozul**: Izgaraya herhangi bir ağırlık konduğunda otomatik olarak etkinleşir. Muazzam bir aşırı ısıtılmış su fışkırması püskürtür (3 GÜÇ hasarı). Köşedeki bir ışık şamdanından gelen tek bir cıvıltı tek uyarıdır.',
      ],
    ] },
    { baslik: 'T9. İbadet Odası', id: 'cn1-t9', icerik: [
      'Oda mezbaha gibi kokuyor ve zemine **kan ve sakatat** çizgileri saçılmış. **Güneybatı** köşesinde dev bir **mantar odası** büyüyor. Burada iki **Suraru** var.',
      [
        '**Kan ve sakatat**: Fasha\'nın önceki kurbanlarının (Aldra dışında) kalıntılarının hepsi burada. Her cesedin kalbi eksik; göğüslerindeki derin yaradan belli. Güne bağlı olarak (bkz. Kurban takvimi), hâlâ hayatta, bağlı ve bilinçsiz bir potansiyel kurban olabilir.',
        '**Suraru\'lar**: Uyuyorlar, yiyorlar ve **mantar oluşumunun** yakınındaki bir yığına büyük et parçaları koyuyorlar. Biri öldürülürse diğerleri keseyi yırtarak **İmparator**\'u uyandırmaya çalışır.',
        '**Oluşum**: Bir **Suraru İmparatoru**. **[T8](#cn1-t8)**\'e olan **batı** çıkışı oluşumla tamamen tıkanmış.',
      ],
    ] },
    { baslik: 'Suraru', icerik: [
      '**6 KP, 1 Zırh, 14 GÜÇ, 12 ÇEV, 5 İRA**, pençeler (d6+d6) ya da dişler (d8)',
      [
        'Yaydıkları ve yetiştirdikleri büyük mantar oluşumlarından doğan iki ayaklı sürüngenler. Tam karanlıkta bile mükemmel görürler ve **İmparator**\'larına şiddetle sadıktırlar.',
        'İmparatorları ölürse yeni bir üreme kesesi hazırlamak için her zaman kaçarlar.',
      ],
    ] },
    { baslik: 'Suraru İmparatoru', icerik: [
      '**10 KP, 1 Zırh, 16 GÜÇ, 12 ÇEV, 11 İRA**, pençeler (d8+d8) ya da zehirli ısırık (d6, _patlama_)',
      [
        'Keseyi korumak için ölümüne savaşacak itaatkâr bir **Suraru** sürüsünü yönetir.',
        '**Kritik hasar**: Bir vücut parçası zehirli asitte erir ve hedef 1 Zırh puanı kaybeder.',
      ],
    ] },
    { baslik: 'T10a. Sorgu Odası Kapısı', id: 'cn1-t10a', icerik: [
      'Kısa bir koridor **[T9](#cn1-t9)**\'u büyük bir metal kapıya bağlıyor. Sağ tarafa tek bir kancalı yarık kesilmiş ve yerden 1,8 m yükseğe kapıya küçük bir **pencere** yerleştirilmiş. Kapının yanında metal bir **kol** var (kapıya bakarken solda).',
      [
        '**Kapı**: Normalde yalnızca **[T4](#cn1-t4)**\'teki **Eğri Hançer** yarığa takılarak açılır.',
        '**Pencere**: Odanın içindekilerin tamamını gösterir. Kalın ama kırılabilir cam.',
        '**Kol**: Posta yuvasına benzer bir çekmeceyi açar. Kanla kaygan.',
      ],
    ] },
    { baslik: 'T10b. Sorgu Odası (iç mekân)', id: 'cn1-t10b', icerik: [
      'Kapının yanında (koridora bakarken sağda) biraz kan ve **sakatatın** üzerinde küçük bir yuva var. Odanın ortasında tavandan iki zincir sarkıyor; hemen altında zeminden çıkıntı yapan koyu bir **taş blok** var. **Vuk** henüz [tam biçimine dönmediyse](#cn1-vuk), odanın içinde yavaşça dönen girdaplı bir **kül bulutu** var.',
      [
        '**Sakatat**: Vuk\'un kurbanlarının kalpleri. Fasha\'nın kurbanlarına ait. Kaç tane olduğunu belirlemek için [Vuk](#cn1-vuk)\'a bakın. (En az bir tane olmalı.) **[T10a](#cn1-t10a)**\'daki çekmeceden bırakılmış. Odanın dışındaki çekmece açıksa bu kapanır.',
        '**Blok**: Bir yanında küçük bir çatlak görülüyor. Birkaç dakika vurularak orada kolayca kırılabilir. İçinde büyük, mavi bir **hafıza prizması** var (_hantal_, 1000 altın değerinde).',
        '**Bulut**: **Vuk**, şimdi bir **kül hayaleti**. Çürüyen etinin **hafıza prizmasına** maruz kalmasıyla ölümsüzlüğe yükseltilmiş. **Üç insan kalbi** yiyene kadar odadan çıkamaz.',
      ],
    ] },
    { baslik: 'Vuk', id: 'cn1-vuk', icerik: [
      'Bin yıl önce uygarlıkları sona ererken kendi türü tarafından öldürülmüş eski bir Kraliçe. Ölümünün gerçekleştiği odada musallat olmaya lanetlenmiş; şimdi bu toprakları yeniden yönetmek niyetinde. Tam biçiminde, kuş benzeri yüz hatları olan ve görkemli sarı bir tepelik takan 2 m boyunda bir Lich Kraliçe\'dir.',
      [
        '**Üç kalp** yiyene ve **[T10a](#cn1-t10a)**\'daki kapı açılana kadar tam biçimine dönemez. Macera başlarken Aldra\'nın kalbini çoktan yedi; geriye yalnızca iki kalp kaldı. O zamana kadar **[T10b](#cn1-t10b)**\'de hapsolmuştur. Grup dönüşümünden sonraki 24 saat içinde gelirse hapsini kırmış olur ve **[T9](#cn1-t9)**\'da bulunabilir.',
        'Sıradan saldırılara karşı bağışık; ancak kalıntılarını suya batırarak ya da onu bu âleme bağlayan hafıza prizmasını yok ederek yok edilebilir. **Yeniden doğduysa** yalnızca ikincisi yeterlidir.',
        '**Boğucu Kavrayış**: Kül Hayaleti olarak hedefini tamamen sarar; bir eylem boyunca bedenini kukla gibi kontrol eder, sonra felçli bedenini yere bırakır (d4 GÜÇ hasarı). Kül bir şekilde dışarı atılmazsa boğularak ölürler (GÜÇ kurtarması).',
      ],
    ] },
    { baslik: 'Hafıza Prizması', icerik: [
      'Bir kişinin hayatının son anlarını dakika dakika emer. Maruz kalma ne kadar uzunsa o kadar çok anı kurtarılır. Başka biri varlığında ölürse onların anıları depolananların yerini alır. Prizmayla doğrudan temas, depolanan anıları temas halindeki kişinin zihnine, sanki ilk elden yaşıyormuş gibi yeniden oynatır.',
    ] },
    { baslik: 'Mevcut anılar', icerik: [
      'Önce yalnızca karanlık vardır; sonra bir başlık izleyicinin yüzünden çıkarılır ve izleyicinin **T10**\'da, kollarının tavandan sarkan aynı iki zincirle asılı olduğu anlaşılır. Büyük kırmızımsı tepelikler taşıyan grotesk maskeler takan iki insansı tarafından anlaşılmaz sert bir dille sorgulanıyor.',
      'Sonunda sorgucuların biri köşedeki kertenkele benzeri bir insansı yaratığı işaret eder; yaratık izleyicinin karnına pençeleriyle saldırarak karşılık verir. Karnı yırtılırken parlak bir ışık olur.',
      'Birden odanın kapısı açılır ve başka biri içeri girer. Daha fazla anlamsız söz duyulur, sonra hem sorgucular hem kertenkeleler kapıyı çarparak odadan fırlar. İzleyici karnındaki yaraya bakar, sonra her şey kararır.',
    ] },
    { baslik: 'Macerayı bitirmek', icerik: [] },
    { baslik: 'Vuk yeniden doğarsa…', icerik: [
      'Vuk yeniden doğarsa bölgeye hükmetmek için hızla harekete geçer. Aylar içinde **Isthmus Kasabası** terk edilir ve geride kalanlar ya ölür ya da onun davasına katılır. Fasha\'yı teğmeni yaparak İkiz Göller bölgesini yavaşça fetheder, kendini **Yeniden Doğan Kraliçe** ilan eder. Yavaşça soyu kırsala hâkim olur; sonunda Şehirler toprakları kalıcı olarak güvensiz ilan eder. Sınır Muhafızları sınırda toplanırken Kraliçe\'nin yeni krallığında kalacağı umudu her geçen gün incelir…',
    ] },
    { baslik: 'Kapı açıldıysa…', id: 'cn1-kapi-acildi', icerik: [
      'Durdurulmazsa **Annafranax**, macera başladıktan iki gün sonra **Kökler**\'e bir Kapı açar. Deadmill ve çevresindeki koru, yalnızca tırmanış aletleriyle erişilebilen büyük bir obrukla değiştirilir. Birkaç hafta içinde bu topraklarda binlerce yıldır görülmemiş yaratıklar derinliklerden yükselir ve manzarayı kalıcı olarak değiştirir. Yakındaki bir yerleşime yakınlığı yüzünden ölü sayısı yüksek olacaktır. Etkisinin haberi yayıldıkça Şehirler, ormanın çevresinde bir çevre oluşturmak için en güçlü güçlerini toplayacak. Isthmus Kasabası ayakta kalacak, ama yalnızca adıyla: artık yeni bir sınırda askerî bir karakol ve son sığınak olarak hizmet edecek.',
    ] },
    { baslik: 'Vuk yeniden doğduysa ve Kapı açıldıysa…', icerik: [
      'Kapı açıldıktan haftalar sonra Vuk, kendi çağından kayıp eserleri aramak için ordularını Kökler\'e götürür. Yavaşça dünyanın dört bir yanındaki Kapılar kapanmaya başlar ve kayıtlı tarihteki her ordudan daha büyük bir ordunun güçlerini topladığı ve savaşa hazırlandığına dair fısıltılar dolaşır…',
    ] },
    { baslik: 'Vuk durdurulduysa ve Kapı açılmadıysa…', icerik: [
      'Takip eden haftalarda Isthmus Kasabası\'nı yenilenmiş bir huzur kaplar. Şehirler arasında kadim tapınaklarla ve tuhaf eserlerle dolu bir bölge söylentisi yayıldıkça köy, eski görkemli günleriyle yarışan yeni bir ekonomik büyüme görür. Yerliler (belki Giva dışında) bu sonuçtan memnun olsa da, çok geçmeden maceracılar, bilginler ve kâşifler Taş Orman\'a göz dikmeye, Orman\'ın hangi sırları barındırdığını merak etmeye başlar…',
    ] },
    { baslik: 'Kadim eşyalar ve nesneler', icerik: [] },
    { baslik: 'Vuk\'un Gözü', id: 'cn1-vuk-gozu', icerik: [
      'İnce bir gümüş zincire dizilmiş ağır bir demir madalyon. Hiçbir Suraru bu tılsımı takan birine saldırmaz.',
      [
        'Tılsım her takıldığında bir **İRA kurtarması** gerekir. Başarısız olursa takan kişi her seferinde daha acımasız, daha zalim ve daha sürüngen bir hâle gelir.',
        'Takmak GÜÇ ve ÇEV\'i 1d4 puan artırır. Ayrıca takanın koku ve görme duyuları güçlenir.',
        'Ayda bir kez takan kişi derisini dökerek GÜÇ\'ünü tamamen geri kazanabilir.',
        'Tılsım birkaç günden uzun süre çıkarılırsa etkiler geçer.',
      ],
    ] },
    { baslik: 'Okçunun Gazabı (Fletcher\'s Ire)', id: 'cn1-okcu', icerik: [
      'Sembollerle işaretlenmiş ağır bir tungsten çubuk. Taşındığında, çubuğun 9 m yakınındaki bir hedefe atılan tek bir menzilli saldırı zayıflar. Hantal, üç şarj.',
      ['**Yeniden şarj**: Çubuğu erimiş kurşun fırınında yıka, sonra soğut.'],
    ] },
    { baslik: 'Yankı Kıvılcımı (Echo Spark)', id: 'cn1-yanki', icerik: [
      'Yalnızca varlığında biri öldüğünde etkinleşen, onları ölümlerinden yaklaşık 30 saniye öncesine zamanda geri çeken bir Kadim Eşya. Ölümlerine dair hiçbir anı korumazlar ama başka bir değişiklik olmaz. Bir şarj.',
      ['**Yeniden şarj**: Bir fil ağırlığıyla ez.'],
    ] },
    { baslik: 'Ay Kumaşı (Moon Cloth)', id: 'cn1-ay-kumasi', icerik: [
      'Çok sıcak tutar ve hava şartlarına çok dayanıklıdır. Ay ışığında tutulduğunda her şekle dokunabilir ve saatte 30 cm büyür. Ufak.',
    ] },
    { baslik: 'Eğri Hançer (d6)', id: 'cn1-egri-hancer', icerik: [
      'Gözetmenler tarafından asi "evcil hayvanlarını" kontrol etmek için kullanılırdı. Bir **Suraru İmparatoru**\'na karşı kullanıldığında hasarı artar. **T10a**\'daki kapıyı açan bir anahtar işlevi görür.',
    ] },
    { baslik: 'Vald bilgisi: Kökler', id: 'cn1-kokler', icerik: [
      'Ölçülemez mesafelere uzanan, yeraltının derinliklerindeki labirent gibi oyuklar; şehirlerin kanalizasyonlarını uzak harabelere bağlar. **Kökler**\'e açılan girişler (**Kapılar** denir) topraklara dağılmıştır ve genellikle korunur ya da kurnazca gizlenmiştir. Halk hikâyeleri, yolcuların derinliklerde kaybolup onlarca yıl sonra yalnızca birkaç saat geçtiğini iddia ederek ortaya çıktıklarını anlatır. Diğerleri ise sadece birkaç günde engin mesafeler katettiklerini bildirir.',
    ] },
    { baslik: 'Kaynak ve çeviri notu', icerik: [
      'Bu senaryo, Cairn\'in resmî macera serisinin ilk modülü olan **CAS-1: Trouble in Twin Lakes**\'in Türkçe çevirisidir. Yazan: Yochai Gal. Editörlük: Derek B. (editör yardımı Yossi Krausz). Düzen ve yerel haritalar: Adam Hensley. Kapak çizimi ve bölge haritası: Ari-Matti Toivonen. Yapım: Cairn Press. Orijinal metin **CC BY-SA 4.0** ile yayımlanmıştır.',
      'Bu çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlanmıştır ve aynı lisansla (CC BY-SA 4.0) paylaşılır. Çeviride hata olabilir, özellikle oyun terimlerinde. Şüphe duyduğunuzda orijinaline bakın. Haritalar ve çizimler dahil değildir: [özgün sayfa](https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-1.md).',
    ] },
  ],
};
