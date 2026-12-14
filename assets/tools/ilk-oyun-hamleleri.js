export const MACERA_GIRISLERI = {
  'kis-hani': 'Çırak Yusuf odunluktan dönmedi. Rolünü seç, ipuçlarına dokun veya onları ortaya sürükle. 20’lik zarın ve yetenek bonusunla hedefi tuttur.',
  'kayip-muhur': 'Lonca mührü çalındı. Kapılar kapanmadan sahte belgeyi bul. Bir role bürün, çarşıdaki ipuçlarına dokun, 20’lik zarını at.',
  'kizkalesi': 'Kıyıdaki fener söndü. Kayalıklarda bir gemi var. Rolünü seç, sise doğru açıl ve bir nesneye dokunarak 20’lik zarı at.',
  'bozkir': 'Bir kervan iz bırakmadan kayboldu. Gümüş nallar kime ait? Rolünü seç, izlere dokun ve 20’lik zarını at.',
  'pf2e-kopru': 'Kervanı pusudan çıkar. Rolünü seçip bir hamleye dokun. 20’lik zarda toplamın hedefi 10 aşarsa kritik başarı kazanırsın.',
  'fate-galata': 'Kayıp saatin izini Galata’da sür. Rolünü seç, ipucuna dokun. Dört zarın artı ve eksilerini yeteneğine ekle.',
  'cthulhu-fener': 'Üç gecedir fener yanmıyor. Rolünü seç, bir ipucuna dokun. İki zarla 1–100 arasında beceri puanını aşmadan atış yap.',
  'vampire-beyoglu': 'Bir fotoğraf gecenin sırrını açığa çıkarabilir. Rolünü seç ve bir hamleye dokun. 6 ve üstü başarıdır. Kırmızı zarlar Açlığı gösterir.',
};

// Kısa anlatım ile masa nesnelerinin sırası, özgün sahnedeki seçenekleri izler.
export const SAHNE_HAMLELERI = {
  'kis-hani': {
    giris: {
      durum: 'Hancı kiler anahtarını avucunda sıkıyor. Kapının eşiğinde ayak izleri var. Kül neden buz gibi?',
      nesneler: [['iz', 'İz sür'], ['kalp', 'Borcu sor'], ['kapi', 'Süzül'], ['ates', 'Kutsa']],
    },
    avlu: {
      durum: 'Aralık kapaktan Yusuf’un sesi geliyor. Ayazda bir iz çite, diğeri odunluğa uzanıyor.',
      nesneler: [['kapi', 'Kaldır'], ['iz', 'Çiti aş'], ['fener', 'İçeri bak']],
    },
    ocakbasi: {
      durum: 'Tüccarların elleri maşalarda. Ateşin kıyısında bir kâğıt kararıyor.',
      nesneler: [['ekmek', 'İkram et'], ['ferman', 'Oku'], ['ates', 'Mahzen'], ['kitap', 'Bağı çöz']],
    },
    kiler: {
      durum: 'Yusuf fıçıların ardına sinmiş. Karanlık, çırakla çıkışın arasına giriyor.',
      nesneler: [['ates', 'Aydınlat'], ['kalkan', 'Koru'], ['maske', 'Konuş'], ['kitap', 'Sır']],
    },
    dere: {
      durum: 'Derenin buzu çatırdıyor. Değirmen taşında kıştan kalma bir iz var.',
      nesneler: [['iz', 'Kulak ver'], ['mercek', 'Oku'], ['cark', 'Bendi aç']],
    },
    kopru: {
      durum: 'Karakoncolos kemerin altında doğruluyor. Kor gibi iki göz geçiş bedelini bekliyor.',
      nesneler: [['kitap', 'Bilmece'], ['ekmek', 'Ekmek'], ['kalkan', 'Diren'], ['tilsim', 'Muska']],
    },
    mahzen_muhur: {
      durum: 'Ocağın tam altında bir yarık açıldı. Kırağı taşların arasından hana tırmanıyor.',
      nesneler: [['ates', 'Köz'], ['cark', 'Maşa'], ['tilsim', 'Tılsım'], ['sise', 'Kül']],
    },
  },
  'kayip-muhur': {
    giris: {
      durum: 'Loncanın mührü kayıp. Ulağın sırtı kalabalıkta bir görünüp bir kayboluyor.',
      nesneler: [['iz', 'Takip et'], ['kitap', 'Kâtip'], ['mercek', 'Tezgâh'], ['sikke', 'Bahşiş']],
    },
    arasta: {
      durum: 'Arastada çekiçler konuşmaları bastırıyor. Bekçi geçidi tutmuş.',
      nesneler: [['iz', 'Tırman'], ['cark', 'Araba'], ['maske', 'İkna et']],
    },
    han_avlu: {
      durum: 'Kerim Ağa mangalın başında. Atölyeye ulaşmak için avluyu geçmen gerek.',
      nesneler: [['ferman', 'Göster'], ['pusula', 'Kestir'], ['iz', 'Ahır']],
    },
    atolyede: {
      durum: 'Pirinç çarklar dönüyor. Çırak seni görünce duraksıyor.',
      nesneler: [['kalp', 'Güven ver'], ['cark', 'Çark'], ['kapi', 'Kapı'], ['mercek', 'Balmumu']],
    },
    defter_odasi: {
      durum: 'Mürekkep daha kurumamış. Defter odasından aceleyle çıkman gerekiyor.',
      nesneler: [['kitap', 'Defter'], ['kapi', 'Kapı'], ['ay', 'Damlar']],
    },
    kule_tepe: {
      durum: 'Gün batımı borusu çalıyor. Aşağıda demir parmaklık kapanmak üzere.',
      nesneler: [['can', 'Çanı çal'], ['iz', 'Halat'], ['kalkan', 'Çırak'], ['tuy', 'İşaret']],
    },
    lonca_meclisi: {
      durum: 'Yedi ihtiyarın kalemi kâğıda değmek üzere. Mührün gerçeğini şimdi ortaya çıkar.',
      nesneler: [['kitap', 'Defter'], ['ferman', 'Belge'], ['terazi', 'Anlaş'], ['kalkan', 'Durdur']],
    },
  },
  'kizkalesi': {
    giris: {
      durum: 'Kıyıyı sis örtüyor. Balıkçı sandalın halatını tutmuş, kaleye bakıyor.',
      nesneler: [['fener', 'Balıkçı'], ['iz', 'Açıl'], ['pusula', 'Akıntı'], ['ates', 'Kıvılcım']],
    },
    avlu: {
      durum: 'Avluda su dizlerine ulaştı. Yosunlu kemerde bir yılan kabartması var.',
      nesneler: [['mercek', 'İncele'], ['iz', 'Süzül'], ['sise', 'Yağ izi']],
    },
    mahzen_iskele: {
      durum: 'Kuzey kemerinde avcının sakladığı sandal dalgalarla taşa vuruyor.',
      nesneler: [['sise', 'Yağı al'], ['iz', 'Tırman'], ['kapi', 'Halat']],
    },
    kule: {
      durum: 'Sönmüş fenerin önünde zümrüt pullar parlıyor. Şahmeran’ın elçisi yolu kesmiş.',
      nesneler: [['kalp', 'Barış'], ['ferman', 'Söz'], ['iz', 'Sıyrıl'], ['tilsim', 'Cam']],
    },
    sarnic: {
      durum: 'Sütunların arasında hırsızın gölgesini seçiyorsun. Tuzlu su beline geldi.',
      nesneler: [['maske', 'Konuş'], ['iz', 'Yakala'], ['ay', 'Bırak']],
    },
    fener_kubbe: {
      durum: 'Geminin burnu kayalıklara döndü. Kubbeyi yeniden aydınlatmak için saniyelerin var.',
      nesneler: [['sise', 'Yağ'], ['kalkan', 'Kapak'], ['mercek', 'Ayna'], ['tilsim', 'Elçi']],
    },
    batik_mahzen: {
      durum: 'Dalgalar mahzene doluyor. Şahmeran’ın kâsesi bir kol mesafesinde.',
      nesneler: [['tilsim', 'Kâse'], ['terazi', 'Anlaş'], ['kapi', 'Zincir'], ['iz', 'Kaç']],
    },
  },
  'bozkir': {
    giris: {
      durum: 'Toz fırtınası dindi. Devrilmiş bir kağnı ve gümüş nal izleri kaldı. Kervan nerede?',
      nesneler: [['iz', 'İz sür'], ['mercek', 'Ara'], ['pusula', 'Çizme'], ['kalkan', 'Kaldır']],
    },
    kamp: {
      durum: 'Keçe çadırların ardında kervan çırağını buldun. Rüzgâr uğulduyor.',
      nesneler: [['iksir', 'Şifa'], ['canta', 'Aletler'], ['kalp', 'Yatıştır']],
    },
    sirt_yolu: {
      durum: 'Yıkık ağıldan sırt yoluna çıkıyorsun. Kızıl kayalarda bir tel parlıyor.',
      nesneler: [['mercek', 'İncele'], ['iz', 'Kay'], ['ates', 'İşaret']],
    },
    gecit: {
      durum: 'Kervancılar tuz arabalarının ardına sinmiş. Tulpar kapanda.',
      nesneler: [['kalp', 'Yatıştır'], ['cark', 'Çöz'], ['kalkan', 'Zorla'], ['mercek', 'Damga']],
    },
    avci_pususu: {
      durum: 'Üç avcı kaya oyuğunda çay demliyor. Henüz seni görmediler.',
      nesneler: [['can', 'Uyar'], ['kalkan', 'Atıl'], ['iz', 'Dolan']],
    },
    tuz_gecidi: {
      durum: 'Yamaçtan taşlar kopuyor. En arkadaki araba çıkamazsa geçit kapanacak.',
      nesneler: [['kalp', 'Tulpar'], ['cark', 'İt'], ['mercek', 'Hesapla'], ['iz', 'Sürü']],
    },
    kurgan_pinari: {
      durum: 'Kurgan taşlarının dibinde bir pınar var. Tulpar’ın bileği hâlâ yaralı.',
      nesneler: [['iksir', 'İyileştir'], ['terazi', 'Barış'], ['can', 'Seslen'], ['tilsim', 'Yemin']],
    },
  },
  'pf2e-kopru': {
    giris: {
      durum: 'Sis köprüyü yutuyor. Halat gıcırtısının arasından gözcülerin sesi geliyor. Kervan senden işaret bekliyor.',
      nesneler: [['mercek', 'Gözle'], ['iz', 'Kemer'], ['kalkan', 'Meydan']],
    },
    siper: {
      durum: 'Demirci Koray geçiş vergisini istiyor. Yaralı öncü kereste arabasının yanında kaldı.',
      nesneler: [['kalkan', 'Araba'], ['iksir', 'Sargı'], ['iz', 'Halat']],
    },
    kemer_alti: {
      durum: 'Koray’ın çivili botları tam üstünde. Kalasın altında paslı bir pim görüyorsun.',
      nesneler: [['cark', 'Pimi sök'], ['maske', 'Gözdağı'], ['iz', 'Keçi yolu']],
    },
    kervan_hatti: {
      durum: 'Hüsrev ürken atları zapt edemiyor. Kervan köprü girişinde sıkıştı.',
      nesneler: [['kalkan', 'Siper'], ['ay', 'Sis'], ['canta', 'Fıçı']],
    },
    catisma: {
      durum: 'Koray kalkanını kaldırdı. İki gözcü köprünün kenarından yaklaşıyor.',
      nesneler: [['kalkan', 'Karşıla'], ['cark', 'Zincir'], ['maske', 'Oyala'], ['can', 'Düdük']],
    },
    kule_kusatma: {
      durum: 'Kervan kapıya dayandı. Kulenin demir kolu pas içinde, kıpırdamıyor.',
      nesneler: [['ferman', 'Sözleş'], ['kapi', 'Kolu it'], ['tac', 'Yetki ver'], ['cark', 'Pim']],
    },
    alt_gecit: {
      durum: 'Sis iki duvarın arasına çöktü. Yedek katırlar geçidi daraltıyor.',
      nesneler: [['ferman', 'Kanıt'], ['ay', 'Gizlen'], ['kalkan', 'Yüzleş'], ['canta', 'İade et']],
    },
  },
  'fate-galata': {
    giris: {
      durum: 'Usta Levon’un vitrini kırılmış, saati kayıp. Haliç’ten yükselen sis kaldırımdaki izi örtüyor.',
      nesneler: [['iz', 'Yağ izi'], ['mercek', 'Arma'], ['can', 'Hamallar']],
    },
    pasaj: {
      durum: 'Tek gaz lambası titriyor. Dar merdivende Kerem’le aranda yalnızca birkaç sandık var.',
      nesneler: [['kalp', 'Dinle'], ['iz', 'Önünü kes'], ['ferman', 'Makbuz']],
    },
    tersane_gecit: {
      durum: 'Başını kaldırınca Kerem’in pelerini bir anlığına çatıda beliriyor.',
      nesneler: [['iz', 'Tırman'], ['kapi', 'Balkon'], ['pusula', 'Yokuş']],
    },
    cati: {
      durum: 'Kerem’in elindeki pirinç saat ay ışığını yakalıyor. Kiremitler ıslak.',
      nesneler: [['iz', 'Sıçra'], ['kapi', 'Yol kes'], ['can', 'Uyar']],
    },
    persembe_pazari: {
      durum: 'Kepenkler inmiş. Siyah paltolu koleksiyoncu takas için bekliyor.',
      nesneler: [['cark', 'Araba'], ['sikke', 'Hile'], ['ay', 'Gözetle']],
    },
    balkon_yuzlesme: {
      durum: 'Haliç ağarırken Kerem avucunu açıyor. Saatin kime ait olduğuna sen karar vereceksin.',
      nesneler: [['terazi', 'Uzlaştır'], ['kalp', 'Söz ver'], ['saat', 'Saati al'], ['tuy', 'Bırak']],
    },
    iskele_baskin: {
      durum: 'Motorlu kayık iskeleye dayandı. Koleksiyoncu elini saate uzatıyor.',
      nesneler: [['ferman', 'İfşa et'], ['kalkan', 'Kurtar'], ['kitap', 'İkna et'], ['saat', 'Saati kap']],
    },
  },
  'cthulhu-fener': {
    giris: {
      durum: 'Saat 23.15. Üç gecedir karanlık olan fenerin eşiğinde ıslak izler var. Telsiz kulübesinden cızırtı geliyor.',
      nesneler: [['iz', 'İz sür'], ['telsiz', 'Telsiz'], ['kapi', 'İçeri gir']],
    },
    oda: {
      durum: 'Seyir defterine su damlıyor. Telsizin cızırtısında bir ritim duyar gibisin.',
      nesneler: [['kitap', 'Oku'], ['telsiz', 'Ayarla'], ['sise', 'Yağ al']],
    },
    telsiz_kulube: {
      durum: 'Kıyı istasyonunun uyarısı kulaklarında. Çekmece kilitli, fener hâlâ sönük.',
      nesneler: [['anahtar', 'Çekmece'], ['cark', 'Hat'], ['harita', 'Batık']],
    },
    fener_merdiveni: {
      durum: 'Kubbeye kırk basamak var. Aşağıdan bir çan sesi yükseliyor.',
      nesneler: [['iz', 'Kubbeye'], ['can', 'Çana in'], ['kalkan', 'Izgara']],
    },
    mahzen_gecit: {
      durum: 'Su dizlerine kadar yükseldi. Kabartmaların yanındaki bekçi titriyor.',
      nesneler: [['cark', 'Dişli'], ['kalkan', 'Odaklan'], ['kalp', 'Bekçi']],
    },
    fener_kubbe: {
      durum: 'Vapur kayalara sürükleniyor. Güvertedekiler karanlıkta seni göremez.',
      nesneler: [['sise', 'Yağ'], ['cark', 'Onar'], ['fener', 'İşaret'], ['can', 'Boru']],
    },
    mahzen_final: {
      durum: 'Su belinde. Bir şey taş kapağa içeriden vuruyor.',
      nesneler: [['tilsim', 'Yuvaya'], ['cark', 'Boz'], ['can', 'Bekçi'], ['kapi', 'Kapat']],
    },
  },
  'vampire-beyoglu': {
    giris: {
      durum: 'Bir foto muhabiri kulüpte görmemesi gerekeni gördü. Yağmurun altında kapıdaki korumayı süzüyorsun.',
      nesneler: [['ay', 'Sız'], ['maske', 'Etkile'], ['mercek', 'Gözetle']],
    },
    vip_salon: {
      durum: 'Kadife koltukların gerisinde rakip klandan bir aracı sana kadeh kaldırıyor.',
      nesneler: [['kamera', 'Muhabir'], ['tilsim', 'Mühür'], ['iz', 'Takip et']],
    },
    ikilem: {
      durum: 'Mert fotoğraf makinesini çantasına koyuyor. Açlık düşüncelerini bastırmak üzere.',
      nesneler: [['kalp', 'Konuş'], ['kamera', 'Kart'], ['sise', 'Beslen']],
    },
    pera_kulis: {
      durum: 'Otelin üst katında klan büyükleri toplanıyor. Şafak yaklaşırken son kozunu seç.',
      nesneler: [['kamera', 'Değiştir'], ['tac', 'Bildir'], ['iz', 'İz sür']],
    },
    tarlabasi_iz: {
      durum: 'Mert’in karanlık odası basılmış. Banyo tepsisi hâlâ ıslak.',
      nesneler: [['kamera', 'Negatif'], ['telsiz', 'Frekans'], ['sise', 'Beslen']],
    },
    pera_balosu: {
      durum: 'İlk sabah ışığı perdelere vurdu. Salon sustu. Prens açıklamanı bekliyor.',
      nesneler: [['kamera', 'Kart'], ['tac', 'Prens'], ['kalp', 'Tanık'], ['sise', 'Canavar']],
    },
    tarlabasi_son: {
      durum: 'Rıhtım ıslak. Son kopyayı elinde tutan avcıyla aranda birkaç adım var.',
      nesneler: [['telsiz', 'Frekans'], ['sise', 'Açlık'], ['maske', 'Saptır'], ['ay', 'Süzül']],
    },
  },
};
