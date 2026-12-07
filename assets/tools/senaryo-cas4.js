// CAS-4: The Forgetting of Lockwood Manor (Lockwood Konağı'nın Unutuluşu), Cairn 2. baskı macerası.
// Orijinal: Yochai Gal (yazar), Robbi Burns (çizim), Adam Hensley (düzen), Yossi Krausz (editörlük), Derek B. (gelişimsel editörlük). Cairn Press.
// Orijinal metin ve düzen CC BY-SA 4.0 ile yayımlanmıştır: https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-4.md
// Türkçe çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlanmış ve aynı lisansla (CC BY-SA 4.0) paylaşılmıştır. Çeviri hatası olabilir.
// Biçim için senaryo-cas2.js başındaki nota bakın.

export const CAS4 = {
  id: 'lockwood-konagi',
  ad: 'Lockwood Konağı\'nın Unutuluşu (Cairn CAS-4)',
  orijinalAd: 'CAS-4: The Forgetting of Lockwood Manor',
  sistem: 'Cairn',
  seviye: 'Bağımsız macera (Cairn 2. baskı)',
  sure: 'Kaynakta belirtilmemiş',
  oyuncu: 'Kaynakta belirtilmemiş',
  tur: 'Gotik korku / Konak keşfi',
  lisans: 'CC BY-SA 4.0',
  yazar: 'Yochai Gal',
  kaynakUrl: 'https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-4.md',
  ceviri: true,
  oynanma: 0,
  ozet: 'Bir ailenin geçmiş suçlarının ölümden sonra bile yaşadığı terk edilmiş bir konak: suların içine karışan Yosun Hastalığı, aynalarla izleyen bir göz, ormana kaçmış bir kız ve konağın bahçesinde gömülü bir hayalet.',
  sahneler: [
    { ad: 'Kapıdan konağa', yer: '1. Kapılar - 5. Mutfak', metin: 'Kimse bilmeden dışarıdan görülmeyen kapı, sisli patikalar ve içeride her yüzeyi kaplayan mavi yosun. Bekçi, Hayat Zarı ile hava ve saati belirler.' },
    { ad: 'Atölye, sera ve avlu', yer: '6. Atölye - 11. Açıklık', metin: 'Marius\'un günlüğü ve dört iksir atölyede, kuyunun suyu hastalığı taşıyor, açık hava tiyatrosunda gölgeler bir cinayeti sahneliyor ve açıklıkta bir mezar var.' },
    { ad: 'Üst kat ve gerçeğin çözülmesi', yer: '12 - 18', metin: 'Odalar koridoru, Mora\'nın hapsedildiği Kırmızı Oda, Anna\'nın günlüğü ve Luciana\'nın odası. Lanet, Isobel\'in adı mezarının başında yüksek sesle söylendiğinde sona erer.' },
  ],
  ipucu: 'Konak boyunca keşif döngüsünü (ihtiyatlı ilerleme, oda aramaları, zindan olayları) kullan. Marius\'a ve Isobel\'e karşı tepki zarı atma; diğer yaratıklar için at. Isobel\'in adını söylemek onu kaçırır ve mezarına yönlendirir.',
  araclar: [['Cairn karakter üretici', '../cairn/'], ['Zar atıcı', '../zar/']],
  bolumler: [
    { baslik: 'Bu maceraya dair', icerik: [
      '**Cairn Macera Serisi 4**: Yochai Gal\'ın Cairn 2. baskı için yazdığı bir macera modülü. Çizimler Robbi Burns\'e, düzen Adam Hensley\'e, editörlük Yossi Krausz\'a, gelişimsel editörlük Derek B.\'ye ait. Yayıncı: Cairn Press.',
      '**Lockwood Konağı\'nın Unutuluşu**, geçmiş sakinlerinin suçlarının ölümden sonra bile yaşadığı bir malikâne hakkında gotik bir korku macerasıdır. Winchester Gizem Evi\'nden, Bataklık Yaratığı\'ndan ve Slav halk bilgisinden esinlenmiştir.',
    ] },
    { baslik: 'Giriş: Herkesin bildikleri', icerik: [
      'Onlarca yıl önce, zengin bir ailenin varisi **Marius Lockwood**, karısı **Luciana** ve genç kızı **Anna** ile aile mülküne döndü. Bir yıldan kısa bir süre sonra konak sessizliğe gömüldü ve ailenin sesi pek duyulmaz oldu.',
      'Karakterler Lockwood\'larınki gibi tanınmış aile armalarını tanıyabilmelidir. Bu arada, kurbanlarının ciğerlerini yosunla doldurarak yavaşça öldüren yeni bir su kaynaklı hastalık hakkında söylentiler dolaşıyor.',
    ] },
    { baslik: 'Beyaz Kuzgunlar', id: 'cn4-beyaz-kuzgunlar', icerik: [
      'Orman\'a yakın yaşayanlar arasında popüler olan Beyaz Kuzgun mensupları (kendilerine "Sürü" demeyi tercih ederler), Orman\'ın gücüne ve ormanlarını ve yaratıklarını sağlıklı tutmaya güçlü biçimde inanır. Bileklerindeki, boyunlarındaki ya da sırtlarındaki beyaz kuş dövmeleriyle tanınırlar. Her yerleşimin kendine özgü bir Sürüsü vardır ve müritleri örgütlü dine bütünüyle güvenmez.',
    ] },
    { baslik: 'Burgesler Meclisi', icerik: [
      'Zengin, toprak sahibi lord ve leydilerden oluşan bir meclis. Kurnaz, iddialı ve kendi üstünlüklerine kanaatli olan bu kişiler, tek bir bütün olarak hareket ettiklerinde büyük işler başarabilirler. Ne yazık ki çabalarını genellikle bireysel çekişmeler, ufak tartışmalar ve hiç bitmeyen güç ve itibar tutkuları baltalar.',
    ] },
    { baslik: 'Gerçekte ne oluyor?', icerik: [
      'Konağa geldikten birkaç kısa ay sonra Marius, bir hizmetçi olan **Isobel** ile bir ilişkiye girdi. Genç ve deneyimsiz Isobel, Marius\'a âşık oldu ve ilişkilerini karısına açıklamakla tehdit etti. Ailedeki konumunu kaybetmekten korkan Marius, Isobel\'i öldürdü ve cesedini yakındaki bir koruya gömdü ([11. Açıklık](#cn4-11)). Marius\'un bilmediği şey, genç Isobel\'in bir **Yarı-Cadı** olduğuydu ve ruhu Lockwood ailesini ve soyundan gelenleri lanetleyerek su kaynaklarını ([9. Kuyu](#cn4-9)) [Yosun Hastalığı](#cn4-yosun-hastaligi) ile enfekte etti.',
      'Kısa süre sonra Luciana enfeksiyon belirtileri göstermeye başladı; bedeni yavaşça insan ve bitkinin bir karışımına dönüşerek soldu. Durumu kötüleştikçe Marius yüksek sosyeteden çekildi, her geçen gün daha münzevi ve paranoyak hâle geldi, hatta hizmetkârlarını gözetlemek için bakan aynalar kurdurdu. Sonunda konağı dış dünyaya kapattı ve geri kalan hizmetkârları kovdu. Sonra Luciana\'yı yatak odasına hapsetti ve ziyaretçileri yasakladı.',
      'Sonunda Marius, bir çare yaratmak için sağlıklı bir akrabadan örneğe, yani Anna\'ya ihtiyacı olduğunu fark etti. Güvenliğini sağlamak için Luciana, kızına kaçmasını ve dünyadan kendisine dair bütün anıları silecek olan bir şişe Boşluk Özü (Void Ichor, [6. Atölye](#cn4-6)) içmesini söyledi. [Kâbus Hayaleti Mora](#cn4-mora) onun kaçmasına yardım etti ve Anna, babasından güvenli bir mesafeye ulaştıktan sonra iksiri içti.',
      'Sevgili kızının anı-ölümünü yaşamak istemeyen Luciana, kendi canına kıydı. Karısının cesedini bulan Marius öfkeyle kendinden geçti ve bir delilik anında Yosun Hastalığı için deneysel bir çare içerek yürüyen bir yığına dönüştü. Bugün konakta dolaşarak enfeksiyonu neredeyse her odaya yayıyor. Yalnızca [16. Sarı Oda](#cn4-16) dokunulmamış kaldı.',
      'Zamanla konak harap oldu, ihmal edilen çitler daha vahşi bir biçime döndü. Onlarca yıl sonra Isobel\'in ruhu hâlâ keder ve umutsuzlukla ağlayarak konakta dolaşıyor.',
    ] },
    { baslik: 'Bekçi notları: Kancalar', icerik: [[
      'Burgesler Meclisi üyesi **Lisbeth Milo**, Şelale Şehri\'nin kuzeyindeki bir zamanların görkemli villası olan Lockwood mülkü hakkında sessizce sorular sordu. Milo, konağa girip **Anna Lockwood** adlı bir kadına ait kişisel eşyaları ve onun son bilinen yeri hakkında her türlü bilgiyi getirecek yetkin bir macera grubu arıyor. Kişi başı 100 altın ödeyecek; alakasız eşyaları ya da hazineyi grup kendine ayırabilir. Milo, Luciana\'nın yeğeninin kızıdır, ancak bunu karakterlere açıklamaz.',
      '**Reprieve** köyü son birkaç haftadır bir dizi tuhaf su kaynaklı hastalıktan muzdarip. Yerel Sürü (Bekçi Rehberi), maceracılardan köyün hemen kuzeyindeki çürümekte olan bir konağı araştırmalarını istiyor. Bir çare bulunup hastalık durursa Sürü toplam 500 altın ödeyecek. Ayrıca Sürü, gruba bir iyilik borçlanacak.',
    ]] },
    { baslik: 'Bekçi notları: Macerayı bitirmek', icerik: [
      '[11. Açıklık](#cn4-11)\'taki taş yığınının altına gömülü olan Isobel\'in zayıf bedeni, konağın su kaynağını ([9. Kuyu](#cn4-9)) sürekli enfekte ediyor. Laneti kırmak için adı, gömülü cesedinin üzerinde yüksek sesle söylenmelidir. Çözülmezse Isobel\'in laneti Orman\'a ve yerel derelere yayılmaya, enfeksiyonu bölge geneline taşımaya devam eder.',
    ] },
    { baslik: 'Önemli bilgiler', icerik: [
      'Macera, mülkün dışında ([1. Kapılar](#cn4-1)) başlamalıdır. Grubun geldiği hava durumunu ve saati belirlemek için bir **Hayat Zarı (Die of Fate)** at. Macera boyunca karşılaşılan yaratıklar için **Tepki Zarı** at; [Isobel](#cn4-isobel) ve [Marius](#cn4-marius) ile karşılaşırken hariç.',
    ] },
    { baslik: 'Duyusal ayrıntılar', icerik: [
      'Konağın hiçbir yerinde yapay ışık yoktur ve duvar şamdanlarının, şamdanların vb. çoğu, çiğden o kadar ağırdır ki yakılamaz. İç mekân, yoğun yağmurdan sonraki orman zemini gibi ağır nemli toprak ve yosun kokar.',
    ] },
    { baslik: 'Aynalar', icerik: [
      'Aynalar, [Atölye](#cn4-6) dışındaki her odaya kurulmuştur. Aynalar normal görünür ama ara sıra fosforlu yeşil renkte parıldar. Aslında her ayna, [18. Özel Odalar](#cn4-18)\'daki aynadan bir bakış noktası işlevi görür. Bir aynanın arkasındaki yapıştırılmış tahta destek çıkarılırsa camın ters yüzü karanlıkta parlar ama gerçek bir aydınlatma sağlamaz.',
    ] },
    { baslik: 'Mavi Yosun', icerik: [
      'Özellikle yaralandığında Marius\'tan dökülür. Yosuna zarar vermek onu kendine çeker ([Zindan Olayı](#cn4-olaylar) zarı at). Yosun konağın neredeyse her yüzeyini kaplar.',
      [
        'İncelemek, yosunun birkaç dakikada bir seğirdiğini gösterir.',
        'Yakındaki ete çekilir ama ısıdan uzaklaşır. Yosuna dokunan bir karakterin [Yosun Hastalığı](#cn4-yosun-hastaligi) ile enfekte olma şansı 6\'da 4\'tür.',
      ],
    ] },
    { baslik: 'Yosun Hastalığı', id: 'cn4-yosun-hastaligi', icerik: [
      'Su damlacıkları ya da kanla temas yoluyla yayılan viral bir hastalık. Belirtiler, enfekte kişilerin mavimsi bir yosun öksürmesiyle başlar ve yaklaşık bir ay içinde boğulmayla ölürler. Çare, Marius\'un günlüğünde ([6. Atölye](#cn4-6)) ayrıntılı olarak anlatılmıştır, ama yalnızca bir **Yeşilbilge (Greenwise)** ya da bir bitki uzmanı tarafından uygulanabilir. Çarenin işe yaraması için hastanın sağlıklı bir akrabası da gereklidir. Isobel\'in ruhu huzura kavuşturulursa lanet sona erer ve lanetin hayattaki tüm kurbanları iyileşir.',
    ] },
    { baslik: 'Isobel', id: 'cn4-isobel', icerik: [
      'Isobel\'in ruhu konağın arazisinde öfkeli ve kinci bir biçimde dolaşır. Öldüğünü anlamaz ve fiziksel dünyayla doğrudan etkileşime giremez. Ruhunun gelişinin öncesinde her zaman sıcaklık düşer ve açıkta duran ışık kaynakları titrer. Isobel ile karşılaşan herkes, o gidene kadar Panik hissetmemek için hemen bir **İRA kurtarması** yapar. Hiçbir yerde tek bir Zindan Keşif Döngüsü\'nden fazla kalmaz. Onun huzurunda adını söylemek, [11. Açıklık](#cn4-11)\'taki bedenine doğru kaçmasına yol açar. Isobel\'in adı cesedinin üzerinde yüksek sesle söylenirse ruhu özgür kalır ve yarattığı lanet sonunda sona erer.',
    ] },
    { baslik: 'Yosuncuk (Mossling)', icerik: [
      '**3 KP, 5 GÜÇ, 14 ÇEV, 12 İRA**, zehirli sporlar (d6, _patlama_)',
      [
        'Çeşitli deneyler sonucu oluşmuş yeşilimsi iki ayaklı oluşumlar. Zeki.',
        'Yosun Hastalığı\'na yatkın ve mavi yosundan kaçındığı bilinir.',
        '**Kritik Hasar**: Hedef bölgelerde acı verici kimyasal yanıklar oluşur.',
      ],
    ] },
    { baslik: 'Enfekte Yosuncuk', icerik: [
      '**1 KP, 2 GÜÇ, 16 ÇEV, 4 İRA**, bulaşık sporlar (d10, _patlama_)',
      [
        '[Yosun Hastalığı](#cn4-yosun-hastaligi) ile enfekte mavi-yeşil Yosuncuklar.',
        '**Kritik Hasar**: Sporlar açıktaki deriye işler (kurbanın Yosun Hastalığı\'na yakalanma şansı 6\'da 2).',
      ],
    ] },
    { baslik: 'Marius', id: 'cn4-marius', icerik: [
      'Marius hâlâ Yürüyen Yığın (Shambling Mound) olarak konakta dolaşıyor ve kaçındığı [16. Sarı Oda](#cn4-16) dışında her odada yosun yayıyor. Her zaman saldırgandır ve ikna edilemez. Henüz karşılaşılmadıysa [6. Atölye](#cn4-6)\'dedir.',
    ] },
    { baslik: 'Yürüyen Yığın', icerik: [
      '**9 KP, 15 GÜÇ, 6 ÇEV, 12 İRA**, dallar (d8+d8)',
      [
        'Yenilirse 1d4 saat içinde yeniden toplanır. Onu kalıcı olarak yalnızca [6. Atölye](#cn4-6)\'deki kazandaki **Mor** şişe öldürebilir.',
        'Kesici olmayan silahlardan gelen hasar zayıflar.',
        '**Kritik Hasar**: Hedef [Yosun Hastalığı](#cn4-yosun-hastaligi) ile enfekte olur.',
      ],
    ] },
    { baslik: 'Zindan olayları', id: 'cn4-olaylar', icerik: [
      { tablo: { baslik: ['d4', 'Karşılaşma', 'İşaretler'], satirlar: [
        ['1', 'Marius', '**İçeride**: Ağır ayak sesleri konağı titretir. Dışarıda: Açık bir pencerenin yanından **karanlık** bir figür sendeleyerek geçer.'],
        ['2', 'Yosuncuk', 'Karanlığın derinliklerinden, yere yakın bir yerden hafif bir kıkırdama duyulur. Gölgede bir şey kıpırdar.'],
        ['3', 'Enfekte Yosuncuk', 'Yakındaki bitki örtüsü hafifçe titrer. Yeşilin içinde mavi parıltılı çizgiler var.'],
        ['4', 'Isobel', 'Ani bir sıcaklık düşüşü ve yakınlarda bir yerden acılı bir iç çekiş.'],
      ] } },
      { tablo: { baslik: ['d4', 'Çevre'], satirlar: [
        ['1', 'Zemin dengesiz ve çökmek üzere. **ÇEV kurtarması** yap, yoksa kırık ahşaptan d4 GÜÇ hasarı al.'],
        ['2', 'Tavandan sızan nem damlayarak açık alevleri söndürür.'],
        ['3', 'Batı yönünden derin bir çiçek kokusu süzülür. Kokunun asidik bir sonu var, ardından mide bulantısı gelir.'],
        ['4', 'Arazinin üzerinden uluyan bir rüzgâr geçer. Konak buna iniltiyle ve kıpırdanmayla karşılık verir.'],
      ] } },
    ] },
    { baslik: 'Konak', icerik: [
      'Orijinal metindeki harita ve çizimler için [özgün sayfaya](https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-4.md) bakın.',
    ] },
    { baslik: '1. Kapılar', id: 'cn4-1', icerik: [
      'Pasla ağırlaşmış, süslü demir **kapılar** yolu kapatıyor. Kalın, budanmamış **çitler** kapılardan her yöne uzanıyor. Yoğun bir **sis** bölgeyi sarıp zemini gizliyor. _Bu mekânda karşılaşma zarı atma._',
      [
        { m: '**Kapılar**: 3,5 m yüksekliğinde ve aralık, ama yalnızca sırt çantası taşımayan ince biri sıyrılıp geçebilecek kadar geniş. Üstüne "Lockwood" kelimesi oyulmuş ve ortadan bölünmüş.', alt: [
          '"Lock" kelimesindeki "O" harfine 25 altın değerinde küçük bir mücevher gömülü.',
          'Kapı kanatları daha fazla açılırsa, bölgede tüm koridorda çınlayan yüksek bir gıcırtı çıkarırlar ([Zindan Olayı](#cn4-olaylar) zarı at).',
          'Parmaklıkların öbür tarafında yeşillik, zeminden bakıldığında görüşü engelleyecek kadar yüksek.',
        ] },
        { m: '**Çitler**: 3 m yüksekliğinde, birkaç yüz metre boyunca iki yönde uzanıp sonra paralel olarak kuzeye dönüyorlar.', alt: [
          'Grup çitleri iki yönden birini izlerse sonunda kendilerini yeniden kapılarda bulur. Grup izlerini geri takip etmeye çalışırsa kapılar neredeyse hemen yeniden belirir. Bu, Isobel\'in lanetinin bir etkisidir.',
          'Çitin tepesine tırmanmak kuzeyde konağı ([3a. Giriş](#cn4-3a)) ve batıda yanmış bir binayı ([2. Hizmetçi Konutu](#cn4-2)) ortaya çıkarır.',
        ] },
        { m: '**Sis**: Bir patika kapılardan kuzeye gidiyor, sonra batıya ayrılıyor.', alt: [
          'Kapıların yakınında, sisle gizlenmiş büyük, paslı bir kilit yatıyor. Silindirin içinde hâlâ kırmızı bir anahtar var. Anahtar çıkarılırsa işe yaramaz bir sıvı birikintisine dönüşür ([6. Atölye](#cn4-6)\'deki Anahtar Şurubu\'na bakın).',
        ] },
      ],
    ] },
    { baslik: '2. Hizmetçi Konutu', id: 'cn4-2', icerik: [
      'Kararmış ahşap ve taştan, çökmüş küçük bir **bina**. Enkazın arasından demir bir **soba** görünüyor. Binanın arkasından kuzeye küçük bir **patika** gidiyor.',
      [
        '**Bina**: Yanmış, kalitesiz yataklar ve masalar; aslında dört hizmetçiye kadar barındırıyordu.',
        { m: '**Soba**: Küçük bir patlamadan sonra gibi kararmış ve bükülmüş.', alt: [
          'Marius, hizmetçileri sobayı düzgünce söndürmeye vakit bırakmadan gönderdi. Yangın başladığında söndürecek kimse yoktu.',
        ] },
        { m: '**Enkaz**: Kırık duvar işçiliği, yatak çerçeveleri ve yanmış kişisel eşyalar zemini kaplamış.', alt: [
          'Bir duvar aynası parçası yangından kurtulmuş, ama çerçevesi kurtulamamış. Camın arkası alışılmadık biçimde fosforlu ve karanlıkta parlıyor.',
          'Küllerin içine gömülü, 150 altın değerinde kırmızı yakut bir kolye var. Marius\'un Isobel\'e hediyesi olup üzerinde onun adı yazılı. Kolyeyi takan herkes onu çıkaramayacağını fark eder (zorla bile). Yalnızca takan kişi tarafından haksızlığa uğramış ve sonra onu affetmiş biri çıkarabilir. Isobel huzura kavuşursa kolye normale döner.',
        ] },
        '**Patika**: Binanın arkasından [9. Kuyu](#cn4-9) ile [10. Açık Hava Tiyatrosu](#cn4-10)\'nun kesişimine giden bir patika var.',
      ],
    ] },
    { baslik: 'Zemin kat', icerik: [] },
    { baslik: '3a. Giriş', id: 'cn4-3a', icerik: [
      'Balık pulu kiremitli dik çatılı, asimetrik, iki katlı bir **konak**. Cephe alışılmadık yeşilimsi bir **ahşaptan** yapılmış gibi görünüyor; yosunla kaplı taş basamaklar, iki büyük kırmızı **kapılı** boş bir sundurmaya çıkıyor. Aile **arması** söveye asılı.',
      [
        { m: '**Konak**: Ağır, dikenli çalılar birinci katı kucaklayıp küçük bir pencereyi gizliyor. İkinci katta büyük cumbalı pencereler güçlükle görülebiliyor.', alt: [
          'Yeşillikleri kesmek iki Tur içinde yapılabilir, ama yalnızca ağır çaba ve uygun aletlerle.',
          'Küçük pencere [5. Mutfak](#cn4-5)\'a açılır, ama içerisi hiçbir şey görülemeyecek kadar karanlıktır. Kilitli değil.',
          'Cumbalı pencereler [12. Yemek Odası](#cn4-12)\'na açılır. Panjurlar kapalı.',
          'Batı tarafında hem [10. Açık Hava Tiyatrosu](#cn4-10) hem de [9. Kuyu](#cn4-9) görünür.',
        ] },
        { m: '**Ahşap**: Bitki büyümesi ahşaba işleyip onu yeşile boyamış.', alt: [
          'Konağın yüzeyi son derece kaygan ve özel aletler ve ilgili beceriler olmadan tırmanılması neredeyse imkânsız.',
        ] },
        '**Kapılar**: Kapalı ama kilitli değil. [3b. Antre](#cn4-3b)\'ye açılır.',
        { m: '**Aile arması**: Bir kalkan; zemini mavi ve altın karelerden oluşan bir ızgara. Altın karelerde kırmızı elmaslar, mavi karelerde alt ucu sivri beyaz haçlar var.', alt: [
          'Arma (hantal) yosundan etkilenmemiş ve uygun aletlerle çıkarılabilir. Doğru alıcıya 100 altın eder.',
        ] },
      ],
    ] },
    { baslik: '3b. Antre', id: 'cn4-3b', icerik: [
      'Batı duvarına yaslanmış soluk bir **kanepe** olan küçük ama süslü bir bekleme odası. Doğu duvarına tek bir **ayna** kurulmuş. Kısa bir koridor kuzeye, açık bir odaya çıkıyor.',
      [
        { m: '**Kanepe**: Çatlamış deri. Çatlaklardan soluk mavi yosun büyüyor.', alt: [
          '**Yosun**: Marius [4. Balo Salonu](#cn4-4)\'na geçerken yarattı.',
        ] },
        '**Ayna**: Köşesindeki küçük bir çatlak camı bozuyor. Oluşan aralık hafifçe parlıyor, ama yalnızca tam karanlıkta.',
      ],
    ] },
    { baslik: '4. Balo Salonu', id: 'cn4-4', icerik: [
      'Fayanslı zemininde bir **mozaik** bulunan, ihtişamlı bir balo salonu ve kabul odası. Odanın ortasında asılı bir avizeden kalın mavi **sarmaşıklar** dökülüyor. Batı çıkışının yakınında fayansların arasından mavi **yosun** büyüyor. Doğu tarafındaki kısa bir merdiven ikinci kata çıkıyor.',
      [
        '**Mozaik**: Kolunu uzatmış bir dansçıyı (Luciana) izleyen büyük bir kalabalığı gösteriyor. Bir parmağında gerçek bir elmas yüzük var. Bir Tur içinde sökülebilir ve 250 altın eder.',
        '**Sarmaşıklar**: Gizlenmiş bir **Sürüngen (Creeper)**. Odayı geçen her canlıya saldırır (kaçınmak için ÇEV kurtarması).',
        '**Yosun**: Belli belirsiz ayak izi şeklinde. Marius [5. Mutfak](#cn4-5)\'a geçerken yarattı.',
      ],
    ] },
    { baslik: 'Sürüngen (Creeper)', icerik: [
      '**4 KP, 12 GÜÇ, 13 ÇEV, 5 İRA**, dokunaç sarmaşıklar (d6, _patlama_)',
      [
        'Canlı bir yaratık yaklaşana kadar hareketsiz. Ateşten nefret eder.',
        '**Emme**: Bağlandığında kurban, kanı tamamen boşalana kadar her tur 4 GÜÇ kaybeder. Sürüngen beslenirken savunmasızdır.',
      ],
    ] },
    { baslik: '5. Mutfak', id: 'cn4-5', icerik: [
      'Yosunla kaplı bir masanın üzerine paslı çatal bıçak takımı saçılmış. Küçük bir masa ile metal bir lavabo arasında küçük bir bitki **yığını** büyüyor. Zemindeki çatlaklardan mavi yosun fışkırıyor. Tavana kare biçimli bir **ayna** kurulmuş. Odanın güney tarafındaki bir **pencere** bitki örtüsüyle gizlenmiş.',
      [
        { m: '**Yığın**: Bir insan cesedinden kalın yosun büyüyor.', alt: [
          'Ceset, evin aşçısı **Jacob**\'a ait. Bacaklarında vantuz biçimli izler var; [4. Balo Salonu](#cn4-4)\'ndaki sarmaşıklardan ölümcül yaralanıp mutfağa sürünerek orada can vermiş.',
        ] },
        { m: '**Yosun**: Belli belirsiz insan ayak izi şeklinde.', alt: [
          'Marius [4. Balo Salonu](#cn4-4)\'ndan mutfaktan geçip [6. Atölye](#cn4-6)\'ye giderken yarattı.',
        ] },
        '**Ayna**: Konaktaki diğer aynalar gibi çalışır; [18. Özel Odalar](#cn4-18)\'dan kullanıldığında odanın "yukarıdan" görünümünü sağlar.',
        '**Pencere**: Yeşilliklerle gizlenmiş ([3a. Giriş](#cn4-3a)\'e bakın). Kilitli değil.',
      ],
    ] },
    { baslik: '6. Atölye', id: 'cn4-6', icerik: [
      'Batı tarafına 30 küçük çekmeceli uzun bir **dolap** kurulmuş. Odanın ortasında uzun bir çalışma tezgâhı duruyor; üzerine büyük bir **kazan** yerleştirilmiş. Yosun, güney girişinden başlayıp **tezgâhın** yakınında duran küçük çatlaklarda büyüyor. Bu odada ayna yok. Henüz karşılaşılmadıysa Marius buradadır.',
      [
        '**Dolap**: Her çekmecede farklı bir ot ya da bitki örneği var ve her birini incelemek bir Tur sürer (aşağıdaki tabloya bakın). Hepsini yalnızca bir bitki uzmanı tanıyabilir. Belirli bir ot aranıyorsa Hayat Zarı\'nı at!',
        { m: '**Tezgâh**: Üzerinde bir kazan ve tüp seti, ayrıca bir günlük var.', alt: [
          '**Günlük**: Okunması zor yazı ve ileri düzey botanik jargonuyla dolu. Karısının hastalığının ("Yosun Hastalığı") çaresini bulmaya çalışan M. Lockwood\'un araştırmasını ayrıntılandırıyor. Metinde, hastanın sağlıklı bir akrabası varsa her Yeşilbilge\'nin uygulayabileceği kesin bir çare tarif ediliyor. Sona doğru bir cümle oldukça açık: "Yarın önlem olarak Anna üzerinde denemelere başlıyorum. Sonunda çare elimizde!" Günlüğün arkasında, Kazan\'ın üstündeki her iksirin işleyişini anlatan, ama yalnızca etkilerini veren bir ek var. Renk belirtilmemiş.',
        ] },
        '**Kazan**: Boş. Üzerinde, çeşitli renklerde sıvı dolu dört şişe taşıyan bir raf var.',
        '**Kırmızı**: Anahtar Şurubu. Herhangi bir kilide dök; tek kullanımlık bir anahtar kilide uyacak biçimde şekillenir. 3 kullanım.',
        '**Siyah**: Boşluk Özü. İç ve seni tanıyan herkes seni sonsuza dek unutur ve sana dair yazılı ya da sözlü her göndermeyi yok sayar. 1 kullanım.',
        '**Mavi**: Kırılgan Bıçak. Metalle tepkimeye girip ağzını keskinleştirir. Bıçak artırılmış hasar verir, sonra kanla temasta paramparça olur. 2 kullanım.',
        '**Mor**: Çiçek Açan Ölüm. Bitki yaşamının anında ölümüne yol açar, suyla temas edene kadar dokunduğu her şeye yayılıp onu tüketir. 1 kullanım.',
      ],
    ] },
    { baslik: 'Atölye dolabındaki eşyalar', icerik: [
      { tablo: { baslik: ['d6', 'Eşya', 'Etki'], satirlar: [
        ['1', 'Kurutulmuş Lapa', '1d4 GÜÇ iyileştirir, 2 kullanım.'],
        ['2', 'Kedi Tüyü Parçası', 'Kedi çevikliği, ama parlak şeylere kolayca dikkati dağılır. 2 kullanım.'],
        ['3', 'Sabun Ağacı Tohumları', 'Siyah tozla lekelenmiş küçük toplar. Boyun eğmez karanlık yaratır. 2 kullanım.'],
        ['4', 'Arı Sütü Şişesi', 'Yoksunluğu giderir ve Erzak olarak tüketilebilir. 4 kullanım.'],
        ['5', 'Yarasa Kanadı Özü', '1d4 dakika boyunca kontrolsüzce havalanırsın. Felaketi önlemek için ÇEV kurtarması. 1 kullanım.'],
        ['6', 'Kurutulmuş Yüksükotu', 'Bir saat boyunca Orman\'ın hırıltılarını ve cıvıltılarını anlarsın. İçilmesi gerekir (yoksun kalırsın). 1 kullanım.'],
      ] } },
    ] },
    { baslik: '7. Sera', id: 'cn4-7', icerik: [
      'Tavandaki cam panellerin çoğu sağlam; burada büyüyen gür **bitkilerin** üzerine kaleydoskop gibi ışık saçıyor. Koyun postundan bir örtü küçük bir alanı kapatıyor ve yakında hafif bir gübre benzeri **koku** fark ediliyor. Doğu tarafında küçük bir **pencere** açık.',
      [
        '**Bitkiler**: Alışılmadık türler. Bazıları dokunuşa tepki veriyor, bazıları kıkırdama sesleri çıkarıyor.',
        '**Örtü**: Altında, biyolüminesan bir mantar olan Yeşil Çürük (Green Rot) gizli. Yaşadığı sürece, doğrudan güneş ışığına maruz kalana kadar bir mum kadar ışık sağlayabilir.',
        '**Koku**: Mor yapraklı küçük sarı bir çiçek olan Rüya Papatyası\'ndan geliyor. Burada bir Zindan Döngüsü\'nden fazla kalmak panik yaratır; kurban korkunç halüsinasyonlar görür.',
        '**Pencere**: [16. Sarı Oda](#cn4-16)\'ya eğik bir bakış. Çarşaflardan yapılmış bir ip görülüyor.',
      ],
    ] },
    { baslik: '8. Batı Koridoru', id: 'cn4-8', icerik: [
      'Dar ahşap duvarlar ve çıplak ahşap zemin. Koridorun karşılıklı uçlarına **aynalar** kurulmuş; koridor yarı yolda keskin bir dönüş yapıyor. Merdivenler doğu tarafında ikinci kata çıkıyor.',
      [
        { m: '**Aynalar**: Koridorun yarısındaki dönüş noktası kör nokta işlevi görüyor. Zemin burada alışılmadık biçimde çizilmiş.', alt: [
          'Hizmetçiler Marius\'un duymaması için burada buluşurlardı.',
        ] },
      ],
    ] },
    { baslik: '9. Kuyu', id: 'cn4-9', icerik: [
      '**Ağaçlar**, dikdörtgen bir açık alanın kuzey ve doğu taraflarını çevreliyor. Ortada küçük bir **kuyu** var. Kuzeyde, sık bir ağaç öbeğinden geçen küçük bir patika var.',
      [
        { m: '**Ağaçlar**: Kalın ve birbirine yakın büyümüş. Daha iri biri geçerken zorlanır.', alt: [
          'Doğu taraftaki ağaçların arasından geçmek, açık bir pencereden sarkan çarşaflardan yapılmış ipin altından [16. Sarı Oda](#cn4-16)\'ya giden bir yol ortaya çıkarır.',
        ] },
        { m: '**Kuyu**: Üzerinde çalışan bir ip ve kova asılı.', alt: [
          'Kuyudan bir yudum su içmek yoğun görüntülere ve ardından d4 saat sürecek acımasız bir akşamdan kalmaya yol açar (saldırılar zayıflar ve içen yoksun kalır). İçen kişi ayrıca [Yosun Hastalığı](#cn4-yosun-hastaligi) ile enfekte olur.',
          'Görüntüler önce yoğun bir öfke ve kayıp hissi, ardından genç bir kadının yüzü, kanlı çarşaflar ve mavi renk olarak belirir.',
        ] },
      ],
    ] },
    { baslik: '10. Açık Hava Tiyatrosu', id: 'cn4-10', icerik: [
      'Batı tarafında, yosunlu ağaçlardan oluşan sık bir öbeğin önüne ahşap bir sahne kurulmuş. İki uzun direk arasına gerilmiş bir iple sahnenin üzerine kırmızı bir perde asılı ve doğu girişinin yanındaki ahşap bir direkten büyük, eğimli bir **prizma** sarkıyor. İnce ahşap **sandalyeler** sahnenin çevresinde yarım daire oluşturuyor.',
      [
        { m: '**Prizma**: Nesneden sandalyelere ve sahneye doğrudan yönelmiş güçlü bir ışık demeti çıkıyor.', alt: [
          'Prizmanın karakterlerden oluşturduğu gölgeler ürkütücü biçimde titreşip seğiriyor.',
          'Prizma çok değerli bir eser (500 altın). Cihaz tam karanlıkta çalışmaz. Prizmayı güvenle taşımak için iki kişi gerekir.',
        ] },
        { m: '**Sandalyeler**: Doğa şartlarına maruz kalmalarına rağmen mükemmel durumda.', alt: [
          'Prizmanın ışığında doğrudan duran her karakter, görünmez bağların kollarına ve bacaklarına dolandığını fark eder ve kıpırdayamaz. Birkaç an sonra perde açılır ve tuzağa düşmüş seyircilerin gölgeleri sahneye sıçrar; orada bir oyun sahnelemeye hazır iki "oyuncuya" dönüşürler.',
          'Gölge oyuncular sonra üç perdede bir erkek ile bir kadın (Marius ve Isobel) arasındaki bir aşk ilişkisini pandomimle canlandırır. Önce ilk gönül eğlencesi, ardından Isobel\'in kaçma yalvarışları ve sonunda cinayeti gelir. Oyun 3 zindan döngüsü sürer, ardından seyirciler serbest bırakılır. Prizma ışığını bozmak ya da gölgeye bir spot fener tutmak bağlarını kırar ve sahne gölgelerini de dağıtır.',
          'Isobel\'in ruhu huzura kavuşturulursa ([Macerayı bitirmek](#cn4-bitis)) tiyatro normale döner.',
        ] },
      ],
    ] },
    { baslik: '11. Açıklık', id: 'cn4-11', icerik: [
      'Ağaçların arasında küçük bir **açıklık**. Ortada, **kayalarla** dolu büyük bir höyük var.',
      [
        '**Açıklık**: Burada yosun büyümüyor, taşların üzerinde bile.',
        { m: '**Kayalar**: Ağır; temizlemek 3 Tur sürer. Kayaların altında kararmış toprak var.', alt: [
          'Kayaların altında Isobel için doğaçlama bir mezar var. Cesedi hâlâ taze; birkaç saat önceymiş gibi boğazı kesilerek ölmüş gibi. Boynunda bir [Beyaz Kuzgun](#cn4-beyaz-kuzgunlar) dövmesi var.',
          'Toprak çamurlu ve çiğ; çünkü Isobel\'in nekrotik enerjileri alttaki yeraltı suyuna ve [9. Kuyu](#cn4-9)\'daki kuyuya aktı.',
        ] },
      ],
    ] },
    { baslik: 'İkinci kat', icerik: [] },
    { baslik: '12. Yemek Odası', id: 'cn4-12', icerik: [
      'Odayı devasa, boş bir ahşap masa dolduruyor. Doğu duvarı boyunca nişlere altı küçük **heykel** yerleştirilmiş. Doğu ve batı duvarlarında tek aynalar var. Tavandan boş bir avize sarkıyor. Büyük cumbalı **pencereler** güneye bakıyor. Batı tarafından bir merdiven aşağı iniyor.',
      [
        '**Heykeller**: Lockwood soyundan erkek ve kadınların büstleri. İkisi dışında hepsi kırık. Sağlam kalan büstlerden biri omuz hizasında saçlı ciddi görünüşlü bir kadına, diğeri uzun saçlı, elmacık kemikleri belirgin genç bir kıza ait. İkisi de hantal ve yalnızca kırılmamış olarak satılırsa değerli (her biri 100 altın).',
        '**Avize**: Sarmaşıklardan arınmış ve yeniden yakılabilir.',
        '**Pencereler**: Sarmaşıklarla ve yeşilliklerle tamamen kaplı.',
      ],
    ] },
    { baslik: '13. Odalar Koridoru', id: 'cn4-13', icerik: [
      'Gösterişli sarı, çürümeyle ıslanmış ahşaptan dallanan geçitler. Mavimsi **yosun** zeminin neredeyse her noktasını kaplıyor. Doğu tarafında iki oda var: biri dışına ters çevrilmiş bir süpürgenin dayandığı **kırmızı kapılı**, diğeri **mavi kapılı**. Batı tarafında **sarı** bir kapı var.',
      [
        '**Yosun**: Yalnızca [16. Sarı Oda](#cn4-16)\'ya en yakın zemin yosundan arınmış.',
        '**Kırmızı Kapı**: Kilitli ama kolayca zorlanır. Süpürge kolayca kenara itilebilir ([Kâbus Hayaleti](#cn4-cauchemora)\'ne bakın). [14. Kırmızı Oda](#cn4-14)\'ya bakın.',
        '**Mavi Kapı**: Kilitli değil. [15. Mavi Oda](#cn4-15)\'ya bakın.',
        '**Sarı Kapı**: Kilitli ama kolayca zorlanır. [16. Sarı Oda](#cn4-16)\'ya bakın.',
      ],
    ] },
    { baslik: '14. Kırmızı Oda', id: 'cn4-14', icerik: [
      'Havalandırma olmamasına rağmen buradaki **hava** taze. Doğu tarafına ahşap bir **hela** kurulmuş; karşısında üzerine **biblolar** dizilmiş küçük bir büro var.',
      [
        '**Hava**: Duvarlar ve mobilyalar küften ve yaşlanmadan arınmış.',
        { m: '**Hela**: Kusursuz temiz. İçinde, iki metre aşağıda parlak bir şey parıldıyor.', alt: [
          'Isobel\'i öldürdükten sonra Marius kanlı bıçağı buraya attı.',
        ] },
        '**Biblolar**: Biri dışında sıradan: keçi gözlü yaşlı bir kadın (Mora, karşıya bakın). Grubun niyetini anlayana kadar kılık değiştirmiş kalır, ama elle alınırsa dönüşür.',
      ],
    ] },
    { baslik: 'Kâbus Hayaleti (Cauchemora)', id: 'cn4-cauchemora', icerik: [
      'Bir ailenin soyundan gelenler yaşadığı sürece onlara hizmet etmeye mecbur ölümsüz bir ruh. Kökenleri Orman\'dır ve oraya dönmeyi özlerler. Birçok biçim alırlar, ama çoğunlukla minik insanlar ya da siyah kediler olarak bulunurlar (keçi gibi gözleri asla değişmez). Bira, saman ve ıslık çalmayı severler. Güneş ışığını rahatsız edici bulur, kuşların ve sincapların yanında olmayı tercih ederler. Kapılara dayanan ev eşyaları (süpürge gibi) Kâbus Hayaleti\'ne karşı koruma işlevi görür ve hareketlerini kontrol etmek için sık kullanılır.',
      'Öfkelendiklerinde düşmanlarının zihinlerinde korkunç kâbuslara ve sanrılara yol açabilirler. İnsanlar gibi iyi ya da kötü olabilirler. Normal yollarla zarar görmezler ve kusursuz bir hafızaları vardır.',
    ] },
    { baslik: 'Kâbus Hayaleti Mora', id: 'cn4-mora', icerik: [
      'Mora gerçek adı değil, Anna\'nın ona taktığı bir takma ad. Adı oldukça seviyor. İyiliğe iyilikle karşılık verir.',
      'Luciana hastalandığında Mora, Anna\'nın üzerine koruyucu bir ritüel yaparak Yosun Hastalığı\'nı savuşturdu. Marius giderek paranoyaklaştıkça Mora\'nın kendisine karşı çalıştığından şüphelenmeye başladı. Gerçekten de Mora, Anna\'ya babasından kaçmak için gereken Anahtar Şurubu\'nu ve Boşluk Özü\'nü ([6. Atölye](#cn4-6)) sağlamıştı. Cezası olarak Marius, odanın kapısına ters çevrilmiş bir süpürge dayayarak Mora\'yı [14. Kırmızı Oda](#cn4-14)\'ya hapsetti. Süpürge hareket ettirilirse Mora\'yı orada tutan ritüel kırılır ve konakta serbestçe dolaşabilir.',
      'Mora, biraz yiyecek (özellikle saman) karşılığında Lockwood ailesinin tarihi hakkında bildiği her şeyi seve seve anlatır. Bir ruh olduğu için Boşluk Özü\'nün etkilerinden etkilenmez ve Marius ile Isobel, Anna ile Luciana arasında geçen her şeyi bilir. Isobel\'in lanetinin nasıl sona erdirileceğini bilir ve kendisine nazik davranan karakterlere seve seve söyler, ama Marius\'a karşı hareket etmez. Serbest kaldığında, lanetli konaktan ayrılıp **Annafranax**\'ı mümkün olan en kısa sürede bulmaktan başka hiçbir şey istemez.',
    ] },
    { baslik: '15. Mavi Oda', id: 'cn4-15', icerik: [
      'Bu odanın kapısı maviye boyanmış. Odanın ortasına basit bir yatak, küçük bir çekmece takımına dik açıda yerleştirilmiş. Kuzey tarafına uzun bir ayna kurulmuş.',
      [
        { m: '**Yatak**: Çarşaflar kullanılmamış görünüyor. Alttaki şilte kan kırmızısına lekeli.', alt: [
          'Isobel bu yatakta Marius tarafından bıçaklanarak öldürüldü; Marius çarşafları temizledi (ama yatağı değil) ve cinayet silahını helaya ([14. Kırmızı Oda](#cn4-14)) sakladı.',
        ] },
        '**Çekmeceler**: İçlerinde yatak çarşafları ve yastık kılıfları düzgünce katlanmış.',
        { m: '**Ayna**: Konaktaki diğer tüm aynaların aksine bu tamamen sıradan.', alt: [
          'Duvara tutturulmuş; ağır bir çabayla (bir Zindan Olayı tetikleyecek kadar), çerçeve açılır ve [18. Özel Odalar](#cn4-18)\'a giden gizli bir tünel ortaya çıkar.',
        ] },
      ],
    ] },
    { baslik: '16. Sarı Oda', id: 'cn4-16', icerik: [
      'Bu odanın kapısı sarıya boyanmış. Batı tarafında açık bir **pencerenin** yanına çıplak bir **yatak** yerleştirilmiş ve yakındaki küçük bir masanın üzerinde bir oyuncak ev duruyor. Havadan ve sudan yıpranmış çocuk oyuncakları ahşap **zemine** saçılmış.',
      [
        { m: '**Yatak**: Yatak çarşafları yok.', alt: [
          'Şilte ile çerçeve arasına küçük bir günlük sıkıştırılmış. 13 yaşında bir kız tarafından yazılmış; ailenin konağa taşınmasını ve annesinin hastalığının ilk evrelerini ayrıntılandırıyor. Babasının tuhaf davranışlar sergilemesine dair açıklamalarla bitiyor. Son kayıt şöyle: "_Korkuyorum. Annem çok yakında kaçmama yardım edecek. Gücümün yettiği kadar uzağa kaçmamı ve özgür kalınca babamın atölyesindeki siyah şurubu içmemi söylüyor…_" Kayıt şu imzayı taşıyor: _Annafranax Milo Lockwood_.',
        ] },
        { m: '**Pencere**: Kavisli bir sundurma odayı hava şartlarından koruyor.', alt: [
          '[7. Sera](#cn4-7)\'ya ve [9. Kuyu](#cn4-9)\'ya bitişik ağaç öbeğine bakıyor.',
          'Çürümekte olan yatak çarşafları yere kadar pencere pervazından sarkıyor. Bir yetişkin tırmanmaya çalışırsa çarşaflar kopar.',
        ] },
        '**Oyuncak ev**: Konağın mükemmel bir kopyası. [15. Mavi Oda](#cn4-15) ile [18. Özel Odalar](#cn4-18)\'ı bağlayan gizli geçit, oyuncak yapıda açıkça görülüyor.',
        '**Zemin**: Yozlaşmadan etkilenmemiş. Marius hiçbir koşulda bu odaya girmez ve girenleri yok sayar.',
      ],
    ] },
    { baslik: '17. Kütüphane', id: 'cn4-17', icerik: [
      'Çürümüş **kitaplıklar** oda boyunca dolambaçlı yollar oluşturuyor. Batı duvarı boyunca bir dizi tüy kalem ve **mürekkep şişesiyle** süslü bir yazı **masası** duruyor.',
      [
        { m: '**Kitaplıklar**: Çoğu çürümüş. Geriye kalanlar kapsamlı bir aramayla bulunabilir (Tur başına bir kitap).', alt: [
          '*Doğa Harikaları Saha Rehberi*: Sayfaya dökülen her kan, yaralı yaratığın bir çizimini, ayrıca temel bilgileri ve zayıflıklarını gösterir.',
          '*Görkemli Zevklerin Terbiyesi*: Normal görünüyor. Gerçek içeriğini ortaya çıkarmak için sallayın: müstehcenlik.',
          '*Hayatta Kal*: Küçük ve boş, ama hafifçe tarçın kokuyor. Sayfalar Erzak olarak yenebilir (5 kullanım). Biraz suyla kalın bir yahniye dönüşebilir. Asla bozulmaz.',
        ] },
        { m: '**Masa**: Sağlam ama çürümeye başlamış. Ortadaki çekmece kilitli değil.', alt: [
          '**Çekmece**: Ev eşyaları, teslimatlar ve yiyecek için çeşitli kayıtlar içeriyor. Altta ev personelinin bir listesi yazılı: Jacob, Lester ve üstü çizilmiş bir tane. Yalnızca "…bel" harfleri hâlâ görünüyor.',
        ] },
        { m: '**Şişeler**: Sembollerle etiketlenmiş.', alt: [
          '**Daire**: Kan kırmızısı. Yıkanana kadar herhangi bir nesnede ya da yaratıkta zararsız, yumruk büyüklüğünde bir delik açar. 3 kullanım.',
          '**Kelebek**: Parlak mor. Bu mürekkeple çizilen bir hayvan, çizeni bağlı bir yoldaş olarak canlanır. Başka bir şey çizme girişimleri işe yaramaz (mürekkep şişeye döner). 1 kullanım.',
          '**Boş**: Tamamen şeffaf; şişe boş görünüyor. Dokunduğu her şey görünmez olur. 4 kullanım.',
          '**Çizgi**: En koyu siyah. Diğer mürekkeplerden herhangi birini (kendisi dahil) hızla etkisiz kılar. 6 kullanım.',
        ] },
      ],
    ] },
    { baslik: '18. Özel Odalar', id: 'cn4-18', icerik: [
      'Odanın ortasında bir yatak duruyor; ortasına insansı bir **şekil** bastırılmış. Doğu duvarına perdeli bir **pencerenin** altına küçük bir yazı **masası** ve sandalye itilmiş. Güney duvarında uzun bir ayna **asılı** ve asılı bir **raf** kişisel eşyalarla dolu.',
      [
        { m: '**Şekil**: Şiltenin üzerinde, elinde bir cam kırığı tutan kurumuş bir kadın cesedi yatıyor.', alt: [
          'Kadın **Luciana**. Boşluk Özü\'nün ([6. Atölye](#cn4-6)) etkileri yüzünden kendi kızını unutmanın acısından kaçınmak için bileklerini kırık camla kesti. Cesedi, çürümüş insan eti ve bitki kalıntısının bir karışımı.',
        ] },
        { m: '**Masa**: Küflenmiş giysiler ve işe yaramaz kişisel eşyalar içeriyor. Yalnızca birkaç değerli eşya var.', alt: [
          'Milo ailesinin armasını (kırmızı zeminde yeşil bir ouroboros) taşıyan bir jeton. Luciana, Marius ile evlendiği gün bunu taktı.',
          '532 altın değerinde süslü bir kolye.',
        ] },
        '**Pencere**: Panjurları açmak, ormanla çevrili doğu çitlerinin bir manzarasını gösterir. Yere iki katlık bir düşüş, yalnızca dikenli yeşilliklerle yumuşatılmış.',
        { m: '**Ayna**: Ayna yansıma göstermiyor. Aynanın küçük bir kısmı eksik.', alt: [
          'Luciana\'nın tuttuğu cam aynaya geri konulursa ayna iyileşir ve konaktaki her odanın, hatta tam karanlığa gömülü olsa bile, canlı bir görüntüsünü gösterir.',
        ] },
        { m: '**Raf**: Çoğunlukla değersiz küçük eşyalar ve Marius\'un ayakta duran bir çizimi.', alt: [
          'Rafın altında, [15. Mavi Oda](#cn4-15)\'ya giden gizli geçidi etkinleştiren bir düğme var; geçit açılır.',
          'Marius Luciana\'yı kilitledikten sonra Anna bu geçidi annesini ziyaret etmek için kullanırdı.',
        ] },
      ],
    ] },
    { baslik: 'Zindan Keşif Döngüsü', icerik: [[
      'Her turda bir karakter ~12 m hareket edebilir ve bir eylem yapabilir. Eylemi hareket etmek için kullanmak 36 m\'ye kadar izin verir, ama bir [Zindan Olayı zarı](#cn4-olaylar) riski taşır (aşağıya bakın).',
      'Grup bir odada bir Turdan fazla vakit geçirdiğinde, gelişigüzel hareket ettiğinde, yeni bir alana ya da kata girdiğinde ya da bir karışıklık yarattığında Zindan Olayı zarı atılır.',
      'Eylemler, pasif olmayan her faaliyettir: arama, kapı zorlama, dinleme, tuzak etkisizleştirme, savaş, büyü yapma, dinlenme vb. Yüksek sesli ya da dikkat çeken eylemler bir karşılaşmayı tetikleyebilir. Bazı eylemlerin tamamlanması birden fazla Tur sürer.',
      'Tek bir nesneyi ya da yeri kapsamlı biçimde aramak bir Tur sürer ve gizli hazineleri, tuzakları ya da gizli kapıları ortaya çıkarır. Daha büyük ya da karmaşık alanlar daha uzun sürebilir. Önce aramak daha güvenlidir ama zamana mal olur.',
      'Bir Tur dinlenmek tüm KP\'yi geri getirir, ama ışık ve güvenli bir yer gerektirir. Dinlenmek Yorgunluğu geri getirmez.',
    ]] },
    { baslik: 'Zindan Olayları Tablosu', icerik: [
      { tablo: { baslik: ['d6', 'Olay', 'Açıklama'], satirlar: [
        ['1', '**Karşılaşma**', 'Bir karşılaşma tablosundan zar at. Muhtemelen **düşmanca**. ([Tepki Tablosu](#cn4-tepki)\'na bakın).'],
        ['2', '**İşaret**', 'Bir ipucu, iz, terk edilmiş yuva, koku, kurban vb. keşfedilir.'],
        ['3', '**Çevre**', 'Çevre değişir ya da tırmanır. Su yükselir, tavanlar çöker, bir ritüel tamamlanmaya yaklaşır vb.'],
        ['4', '**Kayıp**', 'Meşaleler üflenip söner, süren bir büyü tükenir vb. Grup ilerlemeden önce etkiyi çözmelidir.'],
        ['5', '**Yorgunluk**', 'Grup dinlenmelidir (bu tabloda yeniden zar atmayı tetikler), bir **Yorgunluk** eklemeli ya da bir erzak tüketmelidir.'],
        ['6', '**Sessizlik**', 'Grup şimdilik yalnız bırakılır (ve güvendedir).'],
      ] } },
    ] },
    { baslik: 'Tepki Tablosu', id: 'cn4-tepki', icerik: [
      'Karakterler tepkisi belirgin olmayan bir NPC ile karşılaştığında, Bekçi 2d6 atıp şu tabloya bakabilir:',
      { tablo: { baslik: ['2', '3-5', '6-8', '9-11', '12'], satirlar: [
        ['Düşmanca', 'Temkinli', 'Meraklı', 'Nazik', 'Yardımsever'],
      ] } },
    ] },
    { baslik: 'Macerayı bitirmek (özet)', id: 'cn4-bitis', icerik: [
      'Lanet, Isobel\'in adı gömülü cesedinin üzerinde yüksek sesle söylendiğinde sona erer ([11. Açıklık](#cn4-11)). Mora sorulursa bunu bilir ve kendisine nazik davranan karakterlere söyler.',
    ] },
    { baslik: 'Arka kapak notu', icerik: [
      '_Lockwood Konağı\'nın Unutuluşu_, geçmiş sakinlerinin suçlarının ölümden sonra bile yaşadığı bir malikâne hakkında gotik bir korku macerasıdır. Winchester Gizem Evi\'nden, Bataklık Yaratığı\'ndan ve Slav halk bilgisinden esinlenen bu macera, zekâlarına, ekipmanlarına ve becerikliliklerine güvenerek hayatta kalmak zorunda olan en deneyimli karakterlere bile ürkütücü bir deneyim sunacak. _Konağa girmeye cesaretin var mı?_',
    ] },
    { baslik: 'Kaynak ve çeviri notu', icerik: [
      'Bu senaryo, Cairn\'in resmî macera serisinin dördüncü modülü olan **CAS-4: The Forgetting of Lockwood Manor**\'ın Türkçe çevirisidir. Yazan: Yochai Gal. Çizim: Robbi Burns. Düzen: Adam Hensley. Editörlük: Yossi Krausz. Gelişimsel editörlük: Derek B. Yayıncı: Cairn Press. Orijinal metin ve düzen **CC BY-SA 4.0** ile yayımlanmıştır.',
      'Bu çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlanmıştır ve aynı lisansla (CC BY-SA 4.0) paylaşılır. Çeviride hata olabilir, özellikle oyun terimlerinde. Şüphe duyduğunuzda orijinaline bakın. Haritalar ve çizimler dahil değildir: [özgün sayfa](https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-4.md).',
    ] },
  ],
};
