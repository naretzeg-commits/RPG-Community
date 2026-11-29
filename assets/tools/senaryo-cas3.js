// CAS-3: The Feast of Tegny Wood (Tegny Ormanı Şöleni), Cairn 2. baskı bağımsız macerası.
// Orijinal: Yochai Gal (metin), Derek B. ve Yossi Krausz (editörlük), Adam Hensley (düzen), Ari-Matti Toivonen (çizim ve harita).
// Orijinal metin, çizim ve düzen CC BY-SA 4.0 ile yayımlanmıştır: https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-3.md
// Türkçe çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlanmış ve aynı lisansla (CC BY-SA 4.0) paylaşılmıştır. Çeviri hatası olabilir.
// Biçim için senaryo-cas2.js başındaki nota bakın.

export const CAS3 = {
  id: 'tegny-ormani-soleni',
  ad: 'Tegny Ormanı Şöleni (Cairn CAS-3)',
  orijinalAd: 'CAS-3: The Feast of Tegny Wood',
  sistem: 'Cairn',
  seviye: 'Bağımsız macera (Cairn 2. baskı)',
  sure: 'Kaynakta belirtilmemiş',
  oyuncu: 'Kaynakta belirtilmemiş',
  tur: 'Orman keşfi / Salgın',
  lisans: 'CC BY-SA 4.0',
  yazar: 'Yochai Gal',
  kaynakUrl: 'https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-3.md',
  ceviri: true,
  oynanma: 0,
  ozet: 'Vald\'ın perili bir köşesinde, Bartermoot şenliği sırasında tüccarlar ve Orman Halkı tedirgin bir barış içinde buluşur. Ama Tegny Ormanı\'nın derinlerinde bir simyacının başarısız deneyi, eti ve toprağı ürkütücü bir taklide dönüştüren bir salgına dönüşmüştür ve daha korkunç bir şey şenliğe doğru yaklaşıyor.',
  sahneler: [
    { ad: 'Şenlik ve ilk ipuçları', yer: '1. Bartermoot, 2. Eski Set', metin: 'Karakterler şenlikte söylentileri toplar. Çocuklar eski setin yanında bir ceset bulmuştur: karnında balık iskeletleri kaynaşmıştır ve ayakkabısında turuncu kalıntı (Bulaşma) vardır.' },
    { ad: 'Ormanın içinde', yer: '3 - 7', metin: 'Kanlı Koru, Taş Çember, Terk Edilmiş Kule, Eğri Köşk ve Bulaşmış Çatal. Her yerde turuncu kalıntı ve uzaktan gelen çan sesi.' },
    { ad: 'Atölye ve Kitin Şövalye', yer: '8. Atölye, 9. Son Direniş', metin: 'Taros Quill\'in cesedi çöken atölyenin altındadır. Şövalye ise ağaçları keserek şenlik alanına doğru ilerler ve Bulaşma\'yı yayar.' },
  ],
  ipucu: 'Orijinal metne göre bu macera bir orman keşfidir: ilgili yürüyüş ve keşif kurallarını Bekçi Rehberi\'nin (s. 56) ve Oyuncu Rehberi\'nin (s. 70) vahşi doğa keşfi bölümlerinde bulabilirsin. Bulaşma ölümcüldür; karakterleri uyarılarla önceden haberdar et.',
  araclar: [['Cairn karakter üretici', '../cairn/'], ['Zar atıcı', '../zar/']],
  bolumler: [
    { baslik: 'Bu maceraya dair', icerik: [
      '**CAS-3: Tegny Ormanı Şöleni**, Cairn 2. baskı için bağımsız bir macera: hastalık, görev ve çürümenin hikâyesi. Vald\'ın perili bir köşesinde geçer. Bartermoot bayramında tüccarlar ve Orman Halkı tedirgin bir barış içinde buluşur.',
      'Ama şenliğin altında karanlık bir şey kıpırdar. Tegny Ormanı\'nın derinlerinde bir simyacının başarısız deneyi, eti ve toprağı yaşamın ürkütücü bir taklidine dönüştüren bir enfeksiyona dönüşmüştür. Bu arada daha da korkunç bir şey Orman\'da yükseliyor ve gittikçe yaklaşıyor.',
    ] },
    { baslik: 'Genel bakış', icerik: [
      '**Bahçe Günü**, _Gündoğumu ayının 14\'ü, 7728. Kurak mevsimin ikinci haftası, Bartermoot sırasında. Ilık ve rüzgârlı._',
      ['Her karaktere sor: **Bartermoot\'a neden katılıyorsun? Burada ne bulmayı umuyorsun?**'],
      'Bu macera bir **orman keşfi** olarak kurgulanmıştır. İlgili keşif kuralları için Bekçi Rehberi\'ndeki (s. 56) ve Oyuncu Rehberi\'ndeki (s. 70) vahşi doğa keşfi bölümlerine bakın.',
    ] },
    { baslik: 'Bartermoot bayramı', icerik: [
      'Küçük kasabaların ve köylerin temsilcilerinin, Orman sakinleriyle törensel bir düzenle çelik karşılığı kereste takas ettiği, bir gün süren bir şenlik. **Sınır Muhafızları (Marchguard)** barışı korur. Ülkenin dört bir yanında bunun gibi birçok şenlik vardır.',
    ] },
    { baslik: 'Gerçekte ne oluyor?', icerik: [
      '**Taros Quill**, eskiden Sınır Muhafızları\'ndandı. Yeminini bozup doğuya kaçtı. Bir **Aurifeks (Aurifex)** olan Quill, zihnini Muhafızlar\'a daha iyi hizmet etmek için değiştirmişti, ama bu müdahaleler sonunda onu delirtti. Tegny Ormanı\'nda bir yerlerde, insanlığı medeniyetin belasından "özgürleştirmeyi" planladığı bir tarikat kurdu. Planını uygulamak için nadir reaktiflere ihtiyaç duydu ve onları Muhafızlar\'dan çaldı.',
      'Ama felaket yaşandı! Yeni bir insan türü yaratma çabasında Quill, dokunduğu her şeyi yok eden bir hastalık yarattı. Takipçileri bitki canavarlarına dönüşünce [Atölye](#cn3-8)\'ye kaçtı. Bir **Tazı (Bloodhound)** onu orada takip etti ve Quill\'in kurduğu simyasal bir koruma tuzağını tetikleyip onu öldürdü. Tazı hayatta kaldı, ama sonradan [Kitin Şövalye](#cn3-kitin)\'ye dönüştü.',
    ] },
    { baslik: 'Bulaşma', icerik: [
      'Kitin Şövalye\'ye ya da enfekte bir varlığa doğrudan (genellikle temas yoluyla) maruz kalan yaratıklar, bir **GÜÇ kurtarması** yapmalıdır. Başaramayanlar 1d6 Tur içinde korkunç biçimde ölür ve bitki ile hayvanın iğrenç bir melezine dönüşür (etkilenen oyuncular yeni karakter yaratmalıdır). Yalnızca enfekte olmuş uzuv çıkarılırsa (1d4 Tur içinde) ya da büyüyle iyileştirilirse kurtulabilirler.',
    ] },
    { baslik: 'Kancalar ve söylentiler', id: 'cn3-kancalar', icerik: [
      { tablo: { baslik: ['d4', 'Kancalar ve söylentiler'], satirlar: [
        ['1', 'Bartermoot\'a katılırken bir çığlık duyulur: çocuklar, [2. Eski Set](#cn3-2) yakınında bir ceset bulduklarını söyleyerek gelir.'],
        ['2', 'Hastalıklı hayvanlar, balıklar vb. hakkında konuşmalar var. Çiftçiler, bu çılgınlığı durduracak kişiye ödül olarak paralarını (200 altın) birleştirmiş.'],
        ['3', 'Ticaret Efendisi, [Kuzey Çatalı](#cn3-7)\'ndaki yasadışı kereste çalışması hakkındaki hikâyeler hakkında daha fazla bilgi istiyor. Orada olup bitenler hakkındaki bilgiye kişi başı 50 altın ödeyecek, ama gizliliğe uyulması gerek. Orman sakinlerini, özellikle bugün, kızdırmak istemiyor.'],
        ['4', 'Sınır Muhafızları, firari Taros Quill\'in şu anki yeri hakkındaki bilgi için (toplam) 400 altın ödül veriyor. En son bir grup takipçisiyle Tegny Ormanı\'na kaçarken görüldü, peşine gönderilen önceki Tazı geri dönmedi. Muhafızlar, Bartermoot şenliklerini korumaya yeminli ve ertesi güne kadar takip edemez; o zamana kadar iz soğumuş olabilir.'],
      ] } },
    ] },
    { baslik: 'Karşılaşmalar', icerik: [
      { tablo: { baslik: ['d6', 'Karşılaşmalar'], satirlar: [
        ['1', 'Harap bir kulübenin arkasına küçük bir bahçe yatağı sığınmış. Islak toprağın içinden dolgun domates yaprakları fışkırıyor. Yapraklara sarılmış, hâlâ uyuyan minik kuzular var. Zarar görürlerse Orman bunu unutmaz.'],
        ['2', 'Genç bir kadın yüzüstü yatıyor, ağır nefes alıyor. Teni parlak turuncuya boyanmış, açıktaki boynundan ve bileklerinden küçük filizler çıkıyor. Quill\'in takipçilerinden biri ve Bulaşma\'nın son evresinde. Quill\'in nereye kaçtığını biliyor ama oraya nasıl gidileceğini bilmiyor.'],
        ['3', 'Topraktan küçük bir metal miğfer fırlıyor, ardından kısa boylu, tıknaz bir **Mantar Toplayıcı** çıkıyor. Gruba sinsi bir gülümsemeyle bakıyor, 13 yaşından büyük görünmüyor. Belindeki küçük çantada yenebilir mantarlar var; gruba 15 altına (Erzak olarak, 6 kullanım) seve seve satar.'],
        ['4', 'Bir geyik sürüsü gruba aldırmadan hızla geçiyor. Peşlerinden, kürkleri Bulaşma yüzünden turuncuya boyanmış, topallayan iki geride kalmış geyik geliyor.'],
        ['5', 'İyi silahlanmış iki kadın, sessizce Orman\'da yürüyor; her biri meyve, et ve çeşitli lezzetlerle dolu ağır sepetler taşıyor. **Orman Halkı**ndan olup yabancılara çok güvensizler. Her yolun nereye çıktığını biliyorlar. Besleyecek aileleri var ve çabuk eve dönmeliler.'],
        ['6', 'Çan şıngırtısı ve devrilen ağaçlar, [Kitin Şövalye](#cn3-kitin)\'nin yakında ortaya çıkacağını haber veriyor. Çabuk düşünen karakterler temastan kaçınmak için saklanabilir. Şövalye onları fark ederse her yolla enfekte etmeye çalışır.'],
      ] } },
    ] },
    { baslik: 'Tegny Ormanı', icerik: [
      'Orijinal metindeki harita ve çizimler için [özgün sayfaya](https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-3.md) bakın.',
    ] },
    { baslik: '1. Bartermoot', id: 'cn3-1', icerik: [
      '_(Bu mekânda karşılaşma zarlarını yok say.)_',
      'Kocaman meşe ve huş ağaçları, geniş bir açıklığın üzerine koyu gölgeler düşürüyor. Onlarca büyük **çadır** sarı ve yeşil **renklerle** donatılmış, uzun **bayraklar** açık hava **pazar yerinin** girişini işaretliyor. Yüzlerce kişi dolaşıyor, alışveriş ediyor ve **şenliğin** tadını çıkarıyor. Doğuya, Orman\'a doğru küçük bir patika uzanıyor; güneydoğuya doğru bir başka yol ise yokuş aşağı iniyor.',
      [
        '**Çadırlar**: Çürüyen demir ve tahtanın üzerine kurulmuş. Tabanlarında yabani otlar bitmiş, çünkü bu açıklık yalnızca Bartermoot sırasında kullanılıyor. Yarın yine terk edilecek.',
        '**Renkler**: Çoğu kişi sarıyı yerel Ticaret Efendisi\'ne ait olarak tanır. Yeşil hiçbir hanedana ait değildir; Orman halkına davet işlevi görür.',
        '**Pazar yeri**: Bugün hemen her sıradan eşya (ve bazı daha nadir şeyler) burada bulunabilir. [Söylentiler tablosundan](#cn3-kancalar) zar at.',
        '**Şenlik**: Zengin yemek kokuları ve melodik müzik, canlı ve neşeli bir hava yaratıyor. [Söylentiler tablosundan](#cn3-kancalar) zar at.',
        '**Doğu patikası**: Çadırların ve kumaşların arkasında neredeyse gizli. Büyük ayak izleri ve kırık yapraklar, geyiklerin düzenli olarak yemek için Orman\'dan çıktığı bir yer olduğunu gösteriyor.',
        '**Güneydoğu patikası**: Ormanın yoğunluğuna rağmen ağaçların arasında hâlâ bir su parıltısı görünüyor.',
      ],
    ] },
    { baslik: 'Bartermoot: insanlar', icerik: [[
      'Köylüler yaya, atla ve arabayla geliyor. Batıl inançlı olsalar da Orman\'a bu kadar yakın bir yerde, iki dünya arasındaki perdenin ince olduğu yerde kimse sorun çıkarmaya cesaret edemiyor. Birçoğu için burası, hayatlarında gidecekleri en uzak yer.',
      'Orman sakinleri bugün takas için gelir, sonra gelecek yıla kadar yeniden Orman\'a çekilir. Çoğu çekingen bakınır, ama bazıları eğlenceye de katılır.',
      'Sınır Muhafızları\'ndan bir **Tazı** açıkça ortalıkta dolaşıyor, sorular soruyor ve herkesi tedirgin ediyor. Varlığı tek bir anlama gelebilir: biri yeminini bozmuş.',
      '[Beyaz Kuzgun](https://www.cairnrpg.com/second-edition/wardens-guide/vald/#the-white-raven) mensupları (Bekçi Rehberi, s. 180) burada tezgâh açıp süs eşyaları ve dinî metinler satıyor. Daha "örgütlü" dinlerin sembollerine iyi gözle bakmıyorlar.',
    ]] },
    { baslik: 'Bartermoot: pazar özel ürünleri', id: 'cn3-kancalar-pazar', icerik: [
      'Pazar yerindeki sıradan eşyalar burada %25 indirimli.',
      [
        '**Hatırlama Şişesi**: Bir koklamayla 1d4 dakika boyunca görülen ya da duyulan her şey (yazılar, semboller, diziler vb. dahil) hafızaya kusursuzca kazınır. İstediğin zaman yeniden koklayarak o deneyimi hatırlarsın. 1 kullanım. 100 altın.',
        '**Kemik Küf**: Ağır, ıslak bir mantar miselyumu kutusu. İçine konan her et (canlı ya da ölü) çıkarılana kadar olduğu gibi korunur. Suya maruz kalırsa mantar sertleşir ve ölür. Hantal. 50 altın.',
        '**Kabarcık Maskesi**: Burun ve ağız üzerine çekilen, çevredeki havayı süzen küçük bir şişe yapışkan, esnek sıvı. Su altında kullanılamaz. 3 kullanım. 100 altın.',
      ],
    ] },
    { baslik: '2. Eski Set', id: 'cn3-2', icerik: [
      'Küçük bir **nehrin** üzerine yürünebilir bir **set** kurulmuş. Karşı yakada, ideal bir balıkçılık noktasının yanında çürümüş **tekneler** üst üste yığılmış. Yüzüstü bir **ceset**, sete takılmış halde suda yüzüyor.',
      [
        '**Set**: İnsan yapımı, yürüme için bir bölümü var. Çürük ve delik deşik; aynı anda birden fazla kişi geçmeye kalkarsa çöker.',
        '**Nehir**: Kuzeydoğudan akıyor ve [6. Eğri Köşk](#cn3-6)\'ün yanından geçiyor.',
        '**Tekneler**: Neredeyse hepsi çürümüş ve kullanılamaz; yalnızca iki kişilik küçük bir tekne dışında.',
        { m: '**Ceset**: En fazla bir gün önce ölmüş. Karnı dehşet verici bir et ve kemik karışımı; kıvranan balık iskeletleri gövdesinin alt tarafına kaynaşmış. Cebinde bir yemin parası (aşağıya bakın) sıkışmış.', alt: [
          '**Yemin parası**: Eğitimli herkesin kolayca tanıyabileceği bir sikke. Burgesler Meclisi (House of Burgesses) üyelerinden herhangi biri, sikkeyi sunan kişiyi en azından dinlemek zorundadır.',
          'Bir ayakkabısında turuncu kalıntı (Bulaşma) var.',
        ] },
      ],
    ] },
    { baslik: '3. Kanlı Koru', id: 'cn3-3', icerik: [
      'Patika küçük bir açıklıkta ikiye ayrılıyor. Kısa, kıvrık **ağaçlar** açıklığın merkezine doğru eğilmiş. Kuzeyde patika **çalılarla** kaplı, ama doğuya doğru patika engelsiz devam ediyor.',
      [
        '**Ağaçlar**: Kesmek, koyu turuncu bir özsuyun (Bulaşma) fışkırmasına yol açar ve bıçak kalıcı olarak lekelenir.',
        '**Çalılar**: Koruyucu giysi giymeyen yolcular **ÇEV kurtarması** yapmalıdır; yapamazsa derin çiziklerden kan kaybı yüzünden 1 GÜÇ kaybeder. Kuzeybatıda bir yerlerde uzaktan çan sesine benzer bir ses çınlar.',
      ],
    ] },
    { baslik: '4. Taş Çember', id: 'cn3-4', icerik: [
      '_(Bu mekânda karşılaşma zarlarını yok say.)_',
      'Bir düzine kaya, bir **kütüğün** etrafında küçük bir **çember** halinde dizilmiş. Her birinin üstünde kusursuz dengelenmiş, yassı bir taş **levha** duruyor. Düzenin doğu tarafında **çamurlu**, güneybatıya akan bir nehir var.',
      [
        '**Çember**: Kayalar devasa ve yerel taşa benzemiyor. Konuyu bilenler, bunların fersahlarca uzaktan gelmiş olması gerektiğini anlar. Çemberin içine adım atmanın bir etkisi yok.',
        { m: '**Kütük**: Çiğle ıslak. Kütükten bir çiçek gibi görünen bir [Pixie](#cn3-pixie) büyüyor, ama yalnızca doğrudan hitap edilirse ya da karakterler Orman\'ın müttefiki olduklarını gösterirse görünür olur.', alt: [
          'Bir kâse çiğ içmek 1 Tur boyunca tam görünmezlik sağlar. Çiği bir şişede toplamak iksirin en fazla 3 kullanımını korur.',
          'Pixie, Orman\'a bulaşan Bulaşma\'dan korkuyor ve kaçmayı düşünüyor.',
        ] },
        { m: '**Levhalar**: Çok ağır, kaldırmak için en az iki kişi gerekir.', alt: [
          'Pixie, levhalara saygısızlık eden herkesi lanetler: bir hafta ve bir gün boyunca her Kurtarma\'sında başarısız olur. Levhayı doğru haline getirmek şansı tersine çevirir (bir sonraki Kurtarma\'sını otomatik olarak başarır). Levhaların başka hiçbir özelliği yok.',
        ] },
        '**Çamur**: Geyik izleri görünüyor ve yokuş yukarı Eğri Köşk\'e (6.) kadar takip edilebilir. Çamur yüzünden yürüyerek seyahat eden karakterler 1 Yorgunluk eklemelidir.',
      ],
    ] },
    { baslik: 'Pixie', id: 'cn3-pixie', icerik: [
      '**3 KP, 3 GÜÇ, 15 ÇEV, 13 İRA**',
      [
        'Böcek kanatlı minik insansılar. Doğal olarak görünmezler.',
        '_Uyku (Sleep)_ ve _Maskeleme (Masquerade)_ büyülerini istediği zaman yapabilir. ([Büyü kitapları](https://www.cairnrpg.com/second-edition/wardens-guide/spellbooks/))',
      ],
    ] },
    { baslik: '5. Terk Edilmiş Kule', id: 'cn3-5', icerik: [
      'Gür **yeşilliklerle** dolup taşan bir açıklık. Yoğun çalılığın öbür tarafında **sarmaşıkla** kaplı bir **kule** görünüyor. Temelinin etrafında bitki yaşamından yapılmış onlarca **heykel** var. Kulenin kuzeybatı tarafındaki sisle kaplı bir **patika** ormanın daha derinlerine gidiyor. Güneye doğru dikenli bir yol, doğuya doğru ise yokuş yukarı, su sesine doğru, sık kullanılmış bir patika gidiyor.',
      [
        '**Yeşillik**: Bitki örtüsü burada inanılmaz yoğun. Kuleye ulaşmak için kapsamlı kesme ve doğrama gerekir. Bitki aralarından yeşilimsi heykeller görünüyor; çeşitli eylem hâllerindeki insanlara benziyorlar.',
        { m: '**Kule**: İki katlı ve yapraklı sarmaşıkla kaplı. Tabanında ahşap bir kapı var, girişi karanlığa gömülmüş.', alt: [
          'Kiremit kaplı bir çatı ve küçük bir pencere görünüyor. Dürbünle ya da benzer bir araçla bakılırsa pencerede loş bir ışık fark edilir. Yoğun sarmaşık sayesinde kolayca tırmanılır. Düşmek sadece morartır. İkinci katta kepenksiz bir pencere var.',
        ] },
        '**Kapı**: Sanki kapatılıp terk edilmeden önce sürgülenmemiş gibi hafifçe aralık. Giriş birinci kata açılır.',
        '**Sarmaşık**: Sürünen asmalar. Hareketsiz görünürler ama dikkati dağılmış avlarına yavaşça yaklaşırlar. Bir karakter asmalara tırmanırsa, tam doğru anı bekleyip saldırırlar.',
        '**Heykeller**: Kalın orman döküntüsünden, yapraklardan, topraktan, dallardan ve yosundan yapılmış. Dehşet içindeki insanları, çeşitli ifadelerle gösteriyorlar: kuleden kaçarken, acıyla çığlık atarken, kendilerini korumak istercesine kollarını havaya kaldırmış.',
        '**Patika**: Sis o kadar yoğun ki geçmek için meşale ya da fener gerekir. Kuzeybatıya doğru çan sesine benzer bir ses çınlıyor.',
      ],
    ] },
    { baslik: 'Kule: birinci kat', icerik: [
      'Bu odadaki **eşyalar**, bitki yaşamının patlamasıyla tamamen paramparça olmuş. Kitaplık parçaları, sandalyeler, pişirme kapları vb. odaya dağılmış durumda. Tavanın kuzey tarafına, birinci katın 3,5 m üzerine sürgülü bir **kapak** açılmış.',
      [
        '**Eşyalar**: Bir zamanlar dingin bir mutfak ya da atölye olan yer, öyle şiddetli bir güçle paramparça edilmiş ki, dövme demirden bir lazımlığı bile delmiş, tabanından bir ağaç dalı fışkırmış. Yıkımın arasında kopuk bir halat merdiven ve bir çift güzel İş Eldiveni var.',
        '**Kapak**: Tavanın öbür tarafından sürgülenmiş. Halat merdivenin parçaları hâlâ tahtadan paramparça sarkıyor.',
      ],
    ] },
    { baslik: 'Kule: ikinci kat', icerik: [
      'Odanın batı tarafında, Orman\'a bakan açık bir **pencerenin** karşısına aletlerle dolu küçük bir **masa** yerleştirilmiş. Odanın kuzey tarafında yerde sürgülü bir **kapak** var. Güney tarafında ahşap **kutular** düzenli biçimde yığılmış. Alan temiz ve alt kattaki yıkımdan etkilenmemiş.',
      [
        '**Aletler**: Seramik kaplar, imbikler ve çeşitli cam eşyalar. Bilgili bir karakter ne hazırlandığını (örneğin bir iksir ya da alaşım) anlayabilir, ama tam çözeltiyi ya da ürünü değil. Turuncu bir tozun kalıntısı var.',
        '**Pencere**: Kulenin doğusundaki sık bitki örtüsünün hemen ötesinde, nehir kıyısındaki bir eğri köşke ([6. Eğri Köşk](#cn3-6)) giden gizli bir yol görünüyor.',
        '**Kapak**: Birinci kata 3,5 m\'lik düşüş. Halat merdivenin parçaları hâlâ paramparça sarkıyor.',
        '**Kutular**: Üç küçük kutu. İçlerinde: bir çift kullanılmamış [Kabarcık Maskesi](#cn3-kancalar-pazar), turuncu lekeli boş bir şişe ve bir kutu Ateş Yağı var.',
      ],
    ] },
    { baslik: '6. Eğri Köşk', id: 'cn3-6', icerik: [
      '_(Bu mekânda karşılaşma zarı atma.)_',
      'Köhne bir **köşk**, taşlarla dolu hızlı akan bir **nehrin** kıyısında yavaşça çamura batıyor. Suyun doğusundaki orman geçilemeyecek kadar yoğun. Yakındaki kıyıya büyük **tahta** parçaları saçılmış. Batıda, iki yanı yoğun bitki örtüsüyle çevrili, küçük bir kuleye giden bir yol var.',
      [
        { m: '**Köşk**: Binanın boyası nehir sisinde hâlâ parlıyor; parlak minderleri ve güzel masa işçiliği, eğime rağmen yüzeyine yapışmış gibi yerinde duruyor.', alt: [
          'Yüzeyine basan biri kayıp düşmez; sanki düz zeminde yürüyormuş gibidir. Biri içeri girer girmez köşk duyulabilir bir ıstırap iniltisi çıkarır.',
          'Köşkün herhangi bir yerine yiyecek konursa içeriden büyük bir iç çekiş yükselir. Yakındaki tüm yaratıkların zihninde bir ses, Orman ve sakinleri hakkında tek bir soruya cevap vermeyi önerir. Tüm Yorgunluk temizlenir.',
          'Sorulursa köşk, [Komşular](https://www.cairnrpg.com/second-edition/wardens-guide/vald/#the-neighbors) (Bekçi Rehberi, s. 182) ile müzakere etmeye gelenler için bir buluşma yeri olması için büyülendiğini söyler. Yapı uzun zamandır unutulmuş.',
        ] },
        { m: '**Nehir**: Çamurlu kıyıya yakın yerlerde, güneybatıya, [4. Taş Çember](#cn3-4)\'e giden geyik izleri var. Çamur burada kalın ve akıntı güçlü. Tekne kullanmayan karakterler 1 Yorgunluk eklemelidir.', alt: [] },
        { m: '**Tahta**: Kayalarla parçalanmış bir teknenin kalıntıları. Çevrede ölü balıklar var; birkaçı turuncu kalıntıyla (Bulaşma) lekeli.', alt: [
          'Yüzen enkazın altından sağlam balık avlama malzemeleri çıkarılabilir.',
        ] },
      ],
    ] },
    { baslik: '7. Bulaşmış Çatal', id: 'cn3-7', icerik: [
      '**Hava** burada nemli ve parıltılı; yukarıdaki ağaçlardan hiç ışık geçmiyor. Yol kuzeydoğuya, küçük bir **tepeye** doğru devam ediyor. Kuzeybatıdan, devrilmiş ağaçlardan oluşan kırık bir **yolun** Orman\'ın derinlerine çıktığı yerden uzak çan şıngırtıları duyulabiliyor.',
      [
        '**Hava**: Yoğun, rahatsız edici ve mide bulandırıcı. İlerideki Bulaşma\'nın ipuçlarını taşıyor.',
        '**Tepe**: Ağaçların arasındaki boşluklardan taş bir bina görünüyor. Çatısı doğa şartlarına açık.',
        '**Kuzeybatı yolu**: Bu yola giren ve korumasız nefes alan karakterler **GÜÇ kurtarması** yapmalıdır. Başaramazsa 1d12 Tur içinde enfeksiyon belirtileri göstermeye başlarlar.',
      ],
    ] },
    { baslik: '8. Atölye', id: 'cn3-8', icerik: [
      'Küçük bir tepenin üstünde mütevazı, gri bir bina duruyor; çatısı tamamen içine çökmüş. Ön **kapı** kapalı ve iki yanında pencereler var. Yeterli ışık varsa binanın **içi** görülebilir. Harabenin güneybatısında turuncu lekeli küçük bir **ağaç** öbeği kesilmiş.',
      [
        { m: '**Kapı**: Çökmüş ve kaynaşmış. Kapının önünde kırık, küllü bir toz çizgisi var. Taş zemine yanık bir ayak izi kazınmış.', alt: [
          'Toz, izinsiz girenlere karşı bir korumadır; simya deneylerini yok etmek ve onları meraklı rakiplerden uzak tutmak için kullanılır. Yanık ayak izi, tozun üstüne basıp patlamayı tetikleyen bir Tazı\'ya ait.',
        ] },
        '**Pencereler**: Pencerelerden biri kırık, camları eşiğe ve çevreye saçılmış (içeri tırmanırken ÇEV kurtarması yap, yoksa 1 GÜÇ hasarı al). Diğer pencere sorunsuz açılıyor.',
        { m: '**İç**: Çatının büyük bir bölümünün eskiden olduğu yerde kocaman bir delik var. Metal ve tahta parçaları kırık mobilyaların arasında yere saçılmış. Büyük bir moloz yığını odanın arka yarısını kapatıyor.', alt: [
          '**Taros Quill**\'in cesedi burada, molozun altına gömülü. Cesede ulaşacak kadar molozu temizlemek 3 Tur sürer. Sağ kolunda, Sınır Muhafızları yeminini simgeleyen kırmızı bir çiçek dövmesi var.',
          'Kısmen yanmış kalıntılarının dikkatli incelenmesi, adamın binanın çökmesinden, patlamadan ya da ikisinden öldüğünü kanıtlamaya yetecek delil sağlar.',
        ] },
        '**Ağaçlar**: Turuncu lekeli ayak izleri batıya ([9. Son Direniş](#cn3-9)) gidiyor. Burada patika yok.',
      ],
    ] },
    { baslik: '9. Son Direniş', id: 'cn3-9', icerik: [
      'Taze kesilmiş ağaçlar, turuncu ve siyah **çamurla** bulanmış. Bir şey [1. Bartermoot](#cn3-1) şenliğine doğru ilerlerken büyük bir hareketin ve **ağaç devrilmelerinin** sesi duyuluyor; ardından bir **çan** çalıyor.',
      [
        '**Çamur**: Bulaşma. Tenle doğrudan temas enfeksiyona yol açar. Bu alanda 1 saatten fazla kalmak da enfeksiyonu destekler (GÜÇ kurtarması yap, yoksa enfekte ol).',
        '**Ağaç devrilmeleri**: Yoluna çıkan ağaçları keserek Bulaşma\'yı yaya yaya [1. Bartermoot](#cn3-1)\'a doğru ilerleyen Kitin Şövalye. Yavaş hareket eder ve tek bir amacı vardır: Bulaşma\'yı yaymak.',
        '**Çan**: Eskiden [5. Terk Edilmiş Kule](#cn3-5)\'nin kapısına bağlıydı, şimdi Kitin Şövalye\'nin uzuvlarından birine kaynaşmış.',
      ],
    ] },
    { baslik: 'Kitin Şövalye', id: 'cn3-kitin', icerik: [
      '**12 KP, 2 Zırh, 14 GÜÇ, 8 ÇEV, 6 İRA**, kol dikeni (d10, _patlama_)',
      [
        'Böcek ve ağaçtan oluşan dehşet verici bir melez; arkasında Bulaşma yayıyor. Bacaklarından biri kan kırmızısı ahşapla kaynaşmış, vücudunun geri kalanı gece yarısı kadar siyah.',
        '**Kritik Hasar**: Hedef saplanır ve Bulaşma ile enfekte olur.',
      ],
    ] },
    { baslik: 'Kaynak ve çeviri notu', icerik: [
      'Bu senaryo, Cairn\'in resmî macera serisinin üçüncü modülü olan **CAS-3: The Feast of Tegny Wood**\'un Türkçe çevirisidir. Yazan: Yochai Gal. Editörlük: Derek B. ve Yossi Krausz. Düzen: Adam Hensley. Çizim ve harita: Ari-Matti Toivonen. Orijinal metin, çizim ve düzen **CC BY-SA 4.0** ile yayımlanmıştır.',
      'Bu çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlanmıştır ve aynı lisansla (CC BY-SA 4.0) paylaşılır. Çeviride hata olabilir, özellikle oyun terimlerinde. Şüphe duyduğunuzda orijinaline bakın. Haritalar ve çizimler dahil değildir: [özgün sayfa](https://github.com/yochaigal/cairn/blob/main/adventures/first-party/cas-3.md).',
    ] },
  ],
};
