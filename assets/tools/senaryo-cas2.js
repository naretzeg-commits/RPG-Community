// CAS-2: Rise of the Blood Olms (Kan Olm'larının Yükselişi), Cairn 2. baskı başlangıç macerası.
// Orijinal: Yochai Gal (metin), Derek B. (editörlük), Ari-Matti Toivonen (kapak ve harita), Adam Hensley (düzen ve Rusal çizimi).
// Orijinal metin CC BY-SA 4.0 ile yayımlanmıştır: https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-2.md
// Türkçe çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlanmış ve aynı lisansla (CC BY-SA 4.0) paylaşılmıştır. Çeviri hatası olabilir; kurallar için orijinaline bakın.
// Biçim: bolumler[].icerik içinde dize = paragraf, dizi = madde listesi (öğe ya dize ya da { m: 'madde', alt: ['alt madde'] }), { tablo: { baslik: [...], satirlar: [[...]] } } = tablo. **kalın** işaretlenebilir.

export const CAS2 = {
  id: 'kan-olmlarinin-yukselisi',
  ad: 'Kan Olm\'larının Yükselişi (Cairn CAS-2)',
  orijinalAd: 'CAS-2: Rise of the Blood Olms',
  sistem: 'Cairn',
  seviye: 'Başlangıç macerası (Cairn 2. baskı)',
  sure: 'Kaynakta belirtilmemiş',
  oyuncu: 'Kaynakta belirtilmemiş',
  tur: 'Mağara / Keşif',
  lisans: 'CC BY-SA 4.0',
  yazar: 'Yochai Gal',
  kaynakUrl: 'https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-2.md',
  ceviri: true,
  oynanma: 0,
  ozet: 'Dokuzlar Düzeni, Gümüşipek Nehri kıyısında yeni bulunan bir mağara sistemine araştırma ekibi göndermiş ve ekipten haber alınamıyor. Mağarada kör, barışçıl Olm\'lar, aç kalıp birbirini yemeye başlamış Kan Olm\'ları, delirmiş bir okutman ve bir nehir ruhu sizi bekliyor.',
  sahneler: [
    { ad: 'Kamp ve mağara girişi', yer: 'C1, C2', metin: 'Karakterler nehir boyunca ilerleyip kampa varır. Havada çürümüş et kokusu vardır. Kamptan ayak izleri, çamurlu bir tünel ve mavi yosunlu bir mağara ağzına gider.' },
    { ad: 'Mağaranın içi', yer: 'C3 - C8', metin: 'Metan çıkışlı Boru Solucanı yuvası, pusu odası, yarasa odası ve Kızıl Keşiş Ağacı\'nın yaşadığı Atrium. Ağaç susuzluktan ölüyor ve ağaçla birlikte Olm\'lar da.' },
    { ad: 'Kan Olm\'ları ve nehrin barajı', yer: 'C9 - C11', metin: 'Kan Olm\'larının yuvası, çamurdan örülmüş baraj, sığınaktaki Jhel-Fries ve kuyunun dibindeki nehir ruhu Rusal.' },
  ],
  ipucu: 'Orijinal metne göre bu macera öldürücüdür ama karakterler dikkatli düşünüp keşfederek hayatta kalabilir. Bir karakter ölürse yeni karakteri çabucak gruba katmak, gerçekçiliği korumaktan daha önemlidir.',
  araclar: [['Cairn karakter üretici', '../cairn/'], ['Zar atıcı', '../zar/']],
  bolumler: [
    { baslik: 'Bu maceraya dair', icerik: [
      '**CAS-2: Kan Olm\'larının Yükselişi**, hem yeni hem deneyimli Bekçiler (Warden) için tasarlanmış bir başlangıç macerasıdır. Modül öldürücüdür, ama karakterler eleştirel düşünüp dikkatle keşfederek hayatta kalabilir. Bir grup üyesi ölürse, yeni bir karakteri hızla gruba katmak, gerçekçiliği korumaktan daha önemlidir.',
    ] },
    { baslik: 'İlkeler', icerik: [[
      'Bir odayı anlatırken, hemen olmak üzere olan şeyi her zaman yinele. Alevli şu varil sağlam mı görünüyor, yoksa patlayacakmış gibi mi?',
      'Karakterin çevresini, uzayda nerede olduğunu ve duyularının ne algıladığını sürekli yeniden söyle. Olası bir tehlikeye ne kadar yakın? Bir nesnenin hangi tarafında duruyor?',
      'Bir sonraki koridorun ötesinde ne olduğuna dair ipuçları ver. Yükseklik değişiyor mu? Hava başka bir sıcaklıkta mı? Işık, koku ya da ses farklı mı?',
      'Karakterlere ne hissettiklerini söyleme. "Uzun, tırtıklı bir bıçak", "kötü görünüşlü bir bıçak"tan iyidir.',
    ]] },
    { baslik: 'Kuruluş', icerik: [[
      'Üç hafta önce **Dokuzlar Düzeni (Order of Nine)**, **Yüce Okutman Geteli** önderliğinde bir bilgin ekibini **Gümüşipek Nehri** kıyısında yeni keşfedilen bir mağara sistemini araştırmaya gönderdi. O günden beri haber alınamıyor.',
      'Düzen, araştırma ekibinin aldığı, çok değerli bir eşya olan **[Çamur Eleği](#cn-camur-elegi)**\'nin sağ salim geri getirilmesi için toplam **1000 altın** ödemeyi teklif ediyor. Seferin dört üyesinden herhangi birini sağ salim bulan için 100 altın daha ödenecek.',
      'Grup nehir boyunca yol alır ve kamp yerinin hemen batısına varır. Oyun başlarken gruba ne zaman varmak istediklerini ve nasıl bir hava tercih ettiklerini sor, sonra bir **Kader Zarı (Die of Fate)** at. Çevreyi buna göre ayarla.',
    ]] },
    { baslik: 'Gerçekte ne oluyor?', icerik: [
      'Varışlarından birkaç gün sonra ilk araştırma ekibi **Kızıl Keşiş Ağacı\'nı** ve meyvesinin mucizevi iyileştirme gücünü keşfetti. Ağacı daha kolay hasat etmek için nehri **[C9](#cn-c9)** bölgesinde bir barajla kapattılar. Meyve toplandıktan sonra yarasalar ağaçtaki yuvalarından kaçıp **[C6](#cn-c6)** bölgesine sığındı ve Olm\'lar çok acıktı. Bazıları Boru Solucanı etiyle beslenmeye başladı ve bu, içlerindeki uykuda yatan etçil dürtüyü uyandırdı. Bu arada **Yüce Okutman Geteli** Boru Solucanı etini yedikten sonra delirdi, yerel mağara kaşifi **Jhel-Fries** ise **[C10b](#cn-c10b)** odasına kapanmış durumda.',
    ] },
    { baslik: 'Bekçi bilgileri: Dokuzlar Düzeni', icerik: [
      'Tüccarlardan, bilginlerden ve çok güçlülerden oluşan bir birlik. Amaçlarına, geniş servetlerine ve geniş bir casus ağına dayanarak ulaşırlar. Asıl odakları **Kapılar (Gates)** olarak adlandırılan geçitlerin keşfi, tanımlanması ve düzenlenmesidir. **Kadim eşyaların (Relics)** **Köklere (Roots)** derinden bağlı olduğuna inanırlar ve ikisiyle ilgili bilgiye cömertçe öderler.',
    ] },
    { baslik: 'Bekçi bilgileri: Keşif ekibi', icerik: [[
      '**Yüce Okutman Geteli**: Bir Yazıcı (Scrivener). En iyi gününde bile kibirli. **_SAĞ_**.',
      '**Jhel-Fries**: Yerel biri, mağaracılık deneyimi için tutulmuş. **_SAĞ_**.',
      '**Faraj**: Bir Yazıcı ve yadigâr uzmanı. Düzen üyesi. **_ÖLÜ_**.',
      '**Oren**: Bir Sessiz Gezgin (Prowler) ve koruma. **_ÖLÜ_**.',
    ]] },
    { baslik: 'Bekçi bilgileri: Kökler', icerik: [
      'Eski Dünya\'dan kalan, yeraltında ölçülemez uzaklıklara uzanan kıvrımlı oyuklar; şehirlerin kanalizasyonlarını uzak harabelere bağlar. **Köklere** açılan girişler (**Kapılar** denir) ülkenin her yerinde bulunabilir, ama korunur ya da akıllıca gizlenmiştir.',
    ] },
    { baslik: 'Bekçi bilgileri: Gümüşipek Nehri', icerik: [
      'Şehirlerin ana su kaynağı; **Parmaklar (Fingers)** denen dar bir kanyondan akar. Son aylarda eski nehir suyunun büyük kısmını yitirdi ve [büyük, mavi halkalı bir mağarayı](#cn-c2) açığa çıkardı. Bu çekilme yüzünden mağaranın içindeki su seviyeleri de ciddi biçimde düştü.',
    ] },
    { baslik: 'Bekçi bilgileri: Kızıl Keşiş Ağacı', icerik: [
      'Baş aşağı büyür, yarı su altındaki mağaralarda tavandan sarkar. Yaşamak için suya ve metana ihtiyaç duyar. Sukabağı benzeri meyvesi önce tatlıdır, bir gün sonra kahverengiye döner ve leş gibi kokar. Meyve bir lezzettir; taze yenirse yaraları kapatır ve kanı canlandırır (günde bir kez 1 GÜÇ geri kazandırır ve yoksunluğu giderir). **Mavi Ağız Mağaraları**\'nda büyüyen ağaç, keşif ekibinin **[C9. Kan Olm Yuvası](#cn-c9)**\'na kurduğu geçici baraj yüzünden su bulamadığı için ölüyor.',
    ] },
    { baslik: 'Bekçi bilgileri: Olm\'lar', icerik: [
      'Barışçıl, kör mağara sakinleri. Hava solurlar, ama yüzebilir ve uzun süre nefeslerini tutabilirler. İşitmeleri mükemmeldir, en ufak titreşimi ya da sıcaklık değişimini sezebilirler. Kızıl Keşiş Ağacı meyvesi ve nehir bitkileriyle beslenirler.',
      'Ekip, [C7. Atrium](#cn-c7) bölgesindeki suyu kestikten sonra Kızıl Keşiş Ağacı meyve vermeyi bıraktı. Meyve olmayınca Olm\'lar ölüyor. Bazıları Boru Solucanı yemeye başlayıp çıldırdı ve [Kan Olm\'larına](#cn-kan-olm) dönüştü.',
    ] },
    { baslik: 'Bekçi bilgileri: Boru Solucanları', icerik: [
      'Köpek boyunda otçullar, kısa ve tıknaz bacaklı. Körler ve başlarında geyik boynuzu gibi borular var. Mağaradaki yetişkinlerin hepsi çoktan ölü.',
    ] },
    { baslik: 'Mavi Ağız Mağaraları: Genel bakış', icerik: [
      'Orijinal metindeki harita için [özgün sayfaya](https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-2.md) bakın.',
      [
        '**Girişler**: Grup, bir kaya çıkıntısının altında korunan [C1. Kamp Yeri](#cn-c1)\'ne varır. [C2. Mağara Girişi](#cn-c2) kampın aşağısındadır ve **C1**\'den hemen görünmez.',
        '**Işık**: Mağaralarda doğal ya da yapay hiçbir ışık yoktur.',
        '**Metan**: [C3. Boru Solucanı Kovanı](#cn-c3) bölgesinde açıkta bir metan çıkışı vardır. Hava çok yanıcıdır, uzun süre solumak baş ağrısı ve mide bulantısına yol açabilir (kurbanlar yoksun kalır). Gaz kokusuzdur, ama açık alevler çıkışa yaklaşınca titreşir ve maviye döner.',
        '**Zindan olayları**: Bir karşılaşma sonucu çıktığında grup, [C9. Kan Olm Yuvası](#cn-c9)\'ndaki üç Kan Olm\'undan biriyle karşılaşmalıdır. [Tepki tablosundan](https://www.cairnrpg.com/second-edition/players-guide/core-rules/#reactions) zar at.',
      ],
    ] },
    { baslik: 'C1. Kamp Yeri', id: 'cn-c1', icerik: [
      '**Hava** keskin biçimde çürümüş et gibi kokuyor. Yanmış bir **kamp ateşinin** yanında iki tahta **sandık** duruyor, yakında toprağa küçük bir **tünel** kazılmış. Kampın doğu ucunda dört **battaniye** serili.',
      [
        '**Hava**: Koku, Kızıl Keşiş Meyvesi kutusundan geliyor.',
        { m: '**Sandıklar**: Kapaklar yakında düzgün bir yığın halinde duruyor, içindekiler açıkta.', alt: [
          'Bir sandıkta paslanmaya yeni başlamış 1d6 küçük kazı aleti var. Dipte tek bir kazma (d6) hâlâ iyi durumda.',
          'Öbür sandık Kızıl Keşiş Meyvesi dolu, ama biri hariç hepsi çürümüş.',
        ] },
        { m: '**Tünel**: Yakındaki çivilere bir halat merdiven bağlı.', alt: [
          'Merdiven ve [C5. Merdiven Odası](#cn-c5)\'na giden tünel yaklaşık 3,5 m uzunluğunda. Duvarlar çamurlu ve yeni görünüyor.',
        ] },
        { m: '**Battaniyeler**: Aşırı ıslak ve küflü. Biri diğerlerinden biraz daha küçük, çünkü **Jhel-Fries**\'e ait ([C10b. Sığınak](#cn-c10b)).', alt: [
          'Battaniyelerin altındaki zeminde, doğuya, [C2. Mağara Girişi](#cn-c2)\'ne giden ayakkabı izleri saçılmış.',
        ] },
      ],
    ] },
    { baslik: 'C2. Mağara Girişi', id: 'cn-c2', icerik: [
      'Büyük, dikey bir **mağara ağzının** kenarında mavi **yosun** büyüyor. Etrafa ölü **nehir bitkileri** ve taşlar saçılmış. **Giriş** önündeki **zemin** çamurla çevrili.',
      [
        '**Yosun**: Sıradan mavi yosun. Bir avuç, Şehirlerde yaklaşık 10 altın eder.',
        '**Mağara**: [C3. Boru Solucanı Kovanı](#cn-c3)\'ndaki açık metanın tıslaması hafifçe duyulabilir, ama yalnızca mutlak sessizlikte.',
        '**Bitkiler**: Ölü bitkiler, deniz kabukları, yassı taşlar ve su çizgileri bu alanın bir zamanlar su altında olduğunun açık göstergeleri.',
        '**Zemin**: Batıya giden çamurlu ayakkabı izleri yokuş yukarı [C1. Kamp Yeri](#cn-c1)\'ne çıkıyor.',
        '**Giriş**: Açık ateş, [C3. Boru Solucanı Kovanı](#cn-c3)\'na yaklaşınca maviye dönüp titremeye başlar.',
      ],
    ] },
    { baslik: 'C3. Boru Solucanı Kovanı', id: 'cn-c3', icerik: [
      'Odadaki **hava** boğucu. Zemine üç şişman **solucan leşi** saçılmış. Kuzeydoğu köşesinde yumurta benzeri **keseler** yığılı. Güney duvarındaki **zeminde** büyük bir **çıkış** gürültüyle tısıldıyor.',
      [
        '**Hava**: Çürüyen solucanlardan çıkan gaz ve metan çıkışları odayı barut fıçısına çevirmiş. Açık alevle girmek patlamaya neden olur: yakındaki herkes d6 GÜÇ hasarı alır ve alevin kaynağı yok olur.',
        '**Leşler**: Belirgin ısırık izleri taşıyor.',
        '**Keseler**: d6 yumurtalık bir kuluçka. Suya konursa birkaç gün içinde çatlarlar.',
        '**Çıkış**: Aşırı sıcak. Üzerini kapatmak, 1d4 saat sonra havayı solunabilir kılar.',
        '**Zemin**: Düz, ama batı ve kuzey çıkışlarının ötesinde yukarı eğimli. Gaz [C4. Pusu Odası](#cn-c4)\'na doğru yükseliyor.',
      ],
    ] },
    { baslik: 'C4. Pusu Odası', id: 'cn-c4', icerik: [
      'Yüksek tavanlı, kumlu **zeminli** dar bir koridor. Doğu ucunda iki büyük **kaya** arasında dar bir geçit oluşmuş. Tavanda çok sayıda **sarkıt** ve **çıkıntı** var. **Hava** burada ağır ve rahatsız edici. Doğu çıkışı [C3. Boru Solucanı Kovanı](#cn-c3)\'na doğru aşağı eğimli.',
      [
        '**Zemin**: Paralel çizgiler, kayaların bulundukları yere sürüklendiğini gösteriyor.',
        { m: '**Kayalar**: Yürüme alanını daraltacak şekilde itilip yerleştirilmiş.', alt: [
          'Kayaların arasına ilk adım atan, yukarıdaki çıkıntıdan **[Yüce Okutman Geteli](#cn-geteli)**\'nin düşürdüğü bir sarkıtla vurulur (d8 GÜÇ hasarı).',
        ] },
        '**Sarkıt**: Yarı kırık, sanki parçalanmış gibi. Geniş çıkıntıya yakın asılı.',
        { m: '**Çıkıntılar**: Kuzey duvarında iki, güney duvarında bir çıkıntı var.', alt: [
          'Güney çıkıntısı tavana yakın ve tırmanmak zaman ve çaba ya da uygun aletler gerektiriyor.',
          'Kuzey çıkıntılarına çıkmak daha kolay. En üst çıkıntı, karşıdaki daha yüksek güney çıkıntısını net görmeyi sağlar.',
          'Işığı en alçak rafa tutmak bir dizi insan ayak izini ortaya çıkarır.',
        ] },
        '**Hava**: [C3. Boru Solucanı Kovanı](#cn-c3)\'ndan gelen gaz bu odaya süzülüyor ve yanan alevlerin maviye dönüp titremesine yol açıyor.',
      ],
    ] },
    { baslik: 'C5. Merdiven Odası', id: 'cn-c5', icerik: [
      'Tavandaki bir delikten **halat merdiven** sarkıyor. Güneybatı köşesinde bir **demir kutu** var. Çamurlu **zeminden** ölü balıklar çıkıyor; zemin doğu çıkışından daha yüksek bir yere doğru eğimli.',
      [
        '**Halat**: Dışarıya ([C1. Kamp Yeri](#cn-c1)) giden tünel. Merdiven ve tünel yaklaşık 3,5 m uzunluğunda. Odanın geri kalanı gibi tünel de çok çamurlu ve yeni açılmış görünüyor.',
        '**Demir kutu**: İki çivi ve kuru erzak (2 kullanım kaldı).',
        '**Zemin**: Guano lekeli beyaz ayakkabı izleri odayı kat ediyor.',
      ],
    ] },
    { baslik: 'C6. Yarasa Odası', id: 'cn-c6', icerik: [
      'Oda berbat kokuyor ve **zemin** pislik içinde. Yukarıdan, tavandan uzun sarkıtların çıktığı yerden ince **cıvıltılar** geliyor. Batı duvarında büyük, beyaz bir **mantar** büyüyor.',
      [
        { m: '**Zemin**: Guano ve çürümüş Keşiş Ağacı meyveleri zemini kaplamış.', alt: [
          'Beyaz pisliğin içinde perdeli ayak izleri görünüyor. İzlerini sürmek imkânsız.',
        ] },
        '**Sesler**: [C7. Atrium](#cn-c7)\'dan buraya kaçan yüzlerce yarasa yukarıdaki tavanda yuva yapmış.',
        { m: '**Mantar**: Kalın halatlar halinde büyüyor ve kenara itilebilir. Yalnızca yenirse zehirli.', alt: [
          '[C11. Kuyu](#cn-c11)\'ya açılan bir tüneli gizliyor. Tek sıra emekleyerek geçilebilecek kadar geniş.',
        ] },
      ],
    ] },
    { baslik: 'C7. Atrium', id: 'cn-c7', icerik: [
      'Tavandan kökleri açıkta olan devasa bir **ağaç** sarkıyor. Aşağıda küçük bir **su** birikintisi var. Güney **duvarına** yakın iki **ceset** yüzüstü yatıyor.',
      [
        { m: '**Ağaç**: Bir Kızıl Keşiş Ağacı. Susuzluktan ölüyor.', alt: [
          'Bu odaya su geri getirilir ve kökler tamamen batırılırsa ağaç hayatta kalır, yeniden meyve verir ve [C8. Olm İni](#cn-c8)\'ndeki Olm\'lar da kurtulur.',
          'Ağacın en üst dalları guano ile lekeli. Ağaç normalde yarasalarla kaplıdır, ama ağaç meyve vermeyi bırakınca hepsi [C6. Yarasa Odası](#cn-c6)\'na kaçtı.',
        ] },
        { m: '**Su**: Zeminde eğimli oyulmuş küçük bir havuz. Grubun ikmalini tamamlamaya yetecek kadar su var, ama fazlası değil. Üstünde çürümüş meyveler yüzüyor.', alt: [
          'Su, [C9. Kan Olm Yuvası](#cn-c9)\'ndaki baraj yıkılarak geri getirilebilir.',
        ] },
        { m: '**Cesetler**: **Faraj** ve **Oren**\'in kalıntıları. Bir Kan Olm\'u tarafından parçalanmışlar.', alt: [
          'En az üç gündür ölü görünüyorlar.',
          'İkisinden büyük olan (**Oren**) küçük bir bıçak (d6), bir meşale (1 kullanım kaldı) ve 47 altın taşıyor. Küçük olan (**Faraj**) bir pusula (55 altın) ve körelmiş bir kürek (d6) taşıyor.',
        ] },
      ],
    ] },
    { baslik: 'C8. Olm İni', id: 'cn-c8', icerik: [
      'Sıcak ve dar. 10-14 **Olm** uyuyor, yiyor, alçak sesle mırıldanıyor. **Duvarlar** renk patlamalarıyla boyanmış sıkıştırılmış çamur. Kuzeydoğu tarafında küçük bir **bölme** su dolu. Oda çok nemli ve sıcak. Zemini çürüyen meyve ve dışkı kaplamış.',
      [
        { m: '**Olm\'lar**: Hastalıklı. Çok çeşitli boylarda. Bazıları hareketsiz görünüyor.', alt: [
          'Üzerlerinde taze meyve yoksa (kokusunu alırlar) karakterleri yok sayarlar.',
          'Konuşamazlar, ama yüksek zekâ belirtileri gösterirler.',
        ] },
        { m: '**Duvarlar**: Sıkıştırılmış guano ve meyveden yapılmış renk girdapları. Şu hikâyeyi anlatıyorlar:', alt: [
          'Olm\'lar (burada gözlü boyanmışlar) dağlardan nehir boyunca inip mağaralarda yuva kurdu.',
          'Olm\'lar meyve ağacını buldu ve büyük bir sevinç yaşandı.',
          'Bir Olm bir Boru Solucanı\'nın etini yedi, sonra eski klanı tarafından kovalandı.',
        ] },
        { m: '**Bölme**: Berrak su bir kaynaktan kabarıyor, bel hizasında bir çamur duvarla çevrili.', alt: [
          'Kaynak hâlâ çok sağlıklı: balıklar yüzüyor, bitkiler büyüyor ve metan çıkışları dipten düzenli olarak sıcak gaz salıyor. Su içmeye güvenli.',
          'Çamur duvar yıkılırsa kaynak [C8. Olm İni](#cn-c8), [C3. Boru Solucanı Kovanı](#cn-c3) ve [C2. Mağara Girişi](#cn-c2)\'ni su basar ve mağaralara kısmen hayat döner. Ancak [C7. Atrium](#cn-c7)\'daki Kızıl Keşiş Ağacı\'na su geri getirilmezse bu Olm\'lar yine de yok olacaktır.',
        ] },
      ],
    ] },
    { baslik: 'C9. Kan Olm Yuvası', id: 'cn-c9', icerik: [
      'Yeni oyulmuş, yoğuşmadan ıslak çamur **duvarlar**. Her yere cesetler ve **katliam** izleri saçılmış. Burada üç **Kan Olm\'u** var.',
      [
        { m: '**Duvarlar**: Yeni oluşmuş görünüyor. Kuzey tarafındaki bir barajdan su sızıyor.', alt: [
          'Çamur Eleği, keşif ekibi tarafından burada yeraltı nehrini kapatmak için kullanıldı ve bu da ağacın su kaynağını kuruttu. Hasar görürse baraj 1d4 dakika içinde patlar ve mağarayı doldurur (güvenli yere yüzmek için ÇEV kurtarması).',
        ] },
        '**Katliam**: Yarım düzine Olm\'un, Boru Solucanı\'nın ve yarasanın kalıntıları.',
        { m: '**Kan Olm\'ları**: En fazla üç tane, grubun mağarada nasıl ilerlediğine bağlı.', alt: [
          'Karakterler [C1. Kamp Yeri](#cn-c1)\'nden girdiyse ya da çok gürültü yaptıysa, Kan Olm\'ları uyanık ve nöbettedir. _[Tepki tablosundan](https://www.cairnrpg.com/second-edition/players-guide/core-rules/#reactions) zar at._',
          'Karakterler [C2. Mağara Girişi](#cn-c2)\'nden girip mağara kompleksini dikkatle dolaştıysa yaratıklar uyuyordur.',
          'Kan Olm\'ları, grubun yuvalarını su altında bırakmasına izin vermez ve barajı yıkmaya çalışan herkese saldırır.',
        ] },
      ],
    ] },
    { baslik: 'C10a. Set', id: 'cn-c10a', icerik: [
      'Bu odaya giden koridor, yerden tavana kadar bir **çamur** duvarla tıkalı. Beyaz **ayakkabı izleri** koridora doğru gidiyor.',
      [
        '**Çamur**: Mükemmel düzgünlükte sıkıştırılmış ve kurumuş çamur. Elle bir saatte, kazı aletleriyle ise birkaç dakikada kesilebilir.',
        { m: '**Ayakkabı izleri**: Guano yüzünden beyaz. Çamur duvarı yokmuş gibi doğrudan içine giriyor.', alt: [
          'Burada yüksek sesle konuşmak [C10b. Sığınak](#cn-c10b)\'taki sakini çeker ve o seslenir. Ancak çamur yüzünden sesi çok boğuk çıkar.',
        ] },
      ],
    ] },
    { baslik: 'C10b. Sığınak', id: 'cn-c10b', icerik: [
      'Dairesel, duvarları tamamen pürüzsüz. Çamur lekeli genç bir **kadın** yerde çömelmiş, ucu girişe doğru bir kürek tutuyor.',
      [
        { m: '**Kadın**: Jhel-Fries; hem Kan Olm\'larından hem de Yüce Okutman Geteli\'den saklanıyor.', alt: [
          'Yardıma yatkınsa gruba, yoldaşlarının önce meşalelerini söndüren, sonra saldıran korkunç bir yaratığın saldırısına uğradığını anlatır. O ve **Yüce Okutman Geteli** [C8. Olm İni](#cn-c8)\'ndeki Olm\'ların arasına saklandılar, ama Geteli ona saldırınca Çamur Eleği\'ni alıp [C10a. Set](#cn-c10a)\'in arkasına saklanmak için kullandı. [C3. Boru Solucanı Kovanı](#cn-c3)\'ndaki Boru Solucanları sorulursa, Geteli\'nin etlerinden yediğini kabul eder.',
        ] },
      ],
    ] },
    { baslik: 'C11. Kuyu', id: 'cn-c11', icerik: [
      'Taş **duvarlı** ve tavan yerine büyük bir delik bulunan küçük, dairesel bir oda. Batı tarafına bir **çöp** yığını (kemikler, cam ve metal) itilmiş. Doğu tarafında taş bir **levhanın** üzerine büyük bir kanvas parçası serilmiş. Yarasalar [C6. Yarasa Odası](#cn-c6)\'ndan ayrılmadıysa [Rusal](#cn-rusal) buradadır.',
      [
        '**Duvarlar**: Bu oda, kurumuş bir kuyunun en dibidir. Yukarıdaki delik, on yıllar önceki kuyu çöküşünün sonucu olan çamurlu bir tavana ulaşana kadar yaklaşık 24 m devam eder.',
        { m: '**Çöp**: Eski bir metal kova, bir dizi küçük porselen fincan ve bir insan iskeleti.', alt: [
          'Fincanlar mükemmel durumda ama hâlâ çok kırılgan. Takım olarak 150 altın değerinde.',
          'Rusal, iskeleti yıllar önce bulduğunu ve yalnız olduğu için yanında tutmaya karar verdiğini söyler. Ona dokunmaya çalışan herkese saldırır.',
        ] },
        '**Levha**: Rusal kanvasın üzerinde uyur. Levha, bu kuyuyu kullanan eski köyün (çoktan yıkılmış) bir parçasıydı.',
      ],
    ] },
    { baslik: 'Rusal', id: 'cn-rusal', icerik: [
      'Yeşil tenli, yaşlı bir insansı; uzun beyaz sakalı ayak parmaklarına değiyor. Kurbağa gibi gözleri bulutlu ama çevik. Elleri ve ayakları perdeli, her zaman çıplak.',
      [
        'Nehrin ve mağaranın ruhu olan Rusal hep bu mağaralarda yaşadı. Eski yuvasını yarasalar ele geçirince [C6. Yarasa Odası](#cn-c6) yüzünden eski kuyuya taşındı. Doğadaki dengesizlikten derinden rahatsız, ama Kan Olm\'larına karşı hiçbir eylemde bulunmaz. "Onlar artık yeni dengenin parçası."',
        'Son olaylardan çok hoşnutsuz. Önce nehir suyunun çoğunu yitirdi, sonra çamuru su gibi oynatan davetsiz misafirler geldi, sonra ağaç ölmeye başladı ve en sonunda Olm\'lar birbirini yemeye başladı. Eski yuvası yarasa guanosuyla kaplı olduğu için "eski kuyuya" ([C11. Kuyu](#cn-c11)) taşınmak zorunda kaldı. Yarasaların Atrium\'a ([C7. Atrium](#cn-c7)) dönmesine izin verilirse çok minnettar kalır ve bir karaktere bir **lütuf** bahşeder.',
        'Aksi halde karakterlerle büyük bir güç sunarak, ama bir bedel karşılığında seve seve ticaret yapar. Ancak yalnızca belirsiz, soyut kavramlar kabul eder: bir kişinin sesi, ev anıları, hırsları, kahkahası vb. Her türlü anlaşma yapmayı, özellikle anlaşma içinde anlaşmayı çok sever.',
        'Hiçbir olağan yolla zarar görmez, ama yanan tütün ya da buhurdan kaçar (kokusunu sevmez). Müziği ve dansı ise çok sever.',
      ],
      { tablo: { baslik: ['d6', 'Lütuflar (tekrar çıkarsa ya da uygulanamazsa yeniden at.)'], satirlar: [
        ['1', 'Suda nefes alma. Suda ne kadar çok kalırsan, o kadar çok suya dönmen gerekir.'],
        ['2', 'Bir hastalığı ya da rahatsızlığı iyileştirir. GÜÇ ya da ÇEV\'i yeniden at ve sonucu tut.'],
        ['3', 'Büyük bir sanatçıya yaraşır büyük bir yetenek kazanırsın. Ancak sana hiçbir zevk vermeyecek.'],
        ['4', 'Bir büyü kitabını kalıcı olarak zihnine kazırsın (1d4 İRA kaybedersin). Bu, büyü kitabını yok eder.'],
        ['5', 'Yalnızca bir kez işe yarayan, her kapı için bir anahtar. Balık kılçığına benziyor (ufak).'],
        ['6', 'Güçlü bir sırrın ardındaki gerçek. Sonucu yalnızca sen duyarsın.'],
      ] } },
    ] },
    { baslik: 'NPC ve yaratık değerleri', icerik: [] },
    { baslik: 'Yüce Okutman Geteli', id: 'cn-geteli', icerik: [
      '**6 KP, 11 GÜÇ, 15 ÇEV, 17 İRA**, bilenmiş çivi (d6). Delirmiş, uzun boylu, kibirli bir Yazıcı.',
      [
        'Nehri [C9. Kan Olm Yuvası](#cn-c9)\'nda barajladıktan birkaç gün sonra bir Boru Solucanı\'nın etinden yedi. Bu onu yavaşça çıldırttı ve gözleri koyu kızıla döndü. **Jhel-Fries**\'i öldürmeye çalıştı, ama başaramadı.',
        'Çamur Eleği\'nin nasıl çalıştığını anlatan küçük bir parşömen (ufak) taşıyor. Sayfanın altında, Yadigâr\'nın yeniden dolduğunda kaç şarjı olduğunu gösteren 3 siyah işaret var.',
        'Ancak Şehirlerde özel bir tedaviyle iyileştirilebilir. Mağaralardan ayrılma girişimlerine direnecek ve karşılaştığı her canlıyı öldürmeye çalışacak.',
      ],
    ] },
    { baslik: 'Kan Olm\'u', id: 'cn-kan-olm', icerik: [
      '**8 KP, 14 GÜÇ, 11 ÇEV, 4 İRA**, pençeler (d8+d8)',
      [
        'Kör, etçil insansılar; ısı izine göre avlanır. Açıkça birbirini yer.',
        'Metan gazlı bölgelerden kaçınır ve her açık alevi söndürmeye çalışır.',
        '**Kritik Hasar**: Büyük bir et parçası ısırılıp koparılır (d6 GÜÇ hasarı).',
      ],
    ] },
    { baslik: 'Olm', icerik: [
      '**2 KP, 8 GÜÇ, 6 ÇEV, 12 İRA**, pençeler (d8+d8)',
      [
        'Otçul. Yalnızca kendini savunmak için savaşır.',
      ],
    ] },
    { baslik: 'Jhel-Fries', icerik: [
      '**2 KP, 8 GÜÇ, 14 ÇEV, 11 İRA**, kürek (d6)',
      [
        'Mağara dalışı deneyimi olan yerel biri. 15 yaşında.',
        'Şu an [Çamur Eleği](#cn-camur-elegi)\'ni elinde tutuyor.',
      ],
    ] },
    { baslik: 'Yadigâr: Çamur Eleği', id: 'cn-camur-elegi', icerik: [
      'Avuç içine sığan, hilal biçimli bir taş. Taşıyıcısının çamuru su gibi şekillendirmesine ve ayırmasına izin verir. 3 şarj.',
      [
        '**Yeniden dolum**: Bir gece ve bir gün boyunca coşkun bir nehirde bırakılırsa geri kazanılır.',
      ],
    ] },
    { baslik: 'Kaynak ve çeviri notu', icerik: [
      'Bu senaryo, Cairn\'in resmî macera serisinin ikinci modülü olan **CAS-2: Rise of the Blood Olms**\'un Türkçe çevirisidir. Orijinal metin: Yochai Gal. Editörlük: Derek B. Kapak ve harita çizimi: Ari-Matti Toivonen. Düzen ve Rusal çizimi: Adam Hensley. Orijinal metin **CC BY-SA 4.0** ile yayımlanmıştır.',
      'Bu çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlanmıştır ve aynı lisansla (CC BY-SA 4.0) paylaşılır. Çeviride hata olabilir, özellikle oyun terimlerinde. Şüphe duyduğunuzda orijinaline bakın. Haritalar ve çizimler dahil değildir: [özgün sayfa](https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-2.md).',
    ] },
  ],
};
