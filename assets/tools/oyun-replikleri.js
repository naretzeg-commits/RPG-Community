// Sıra: portre, konuşan, ilk söz, iki soru-cevap, varsa ikisinden açılan yüzleşme.
// Bir sahnede sorulanlar o sahnenin düğmesinde kalır; oyun kaydına veya puana yazılmaz.
export const REPLIKLER = {
  'kis-hani/giris': [
    85, 'Hancı', 'Yusuf yine kapıyı çaldı. Bu sefer açmadım.',
    'Çırağını neden dışarıda bıraktın?', 'Üç kere vurur, sonra ıslık çalar. Bu defa ıslık içeriden geldi. Şu kilidin içinden.',
    'Elindeki anahtarı görebilir miyim?', 'Sapını tut. Ucu elime yapıştı. Isınsın diye közün içine koydum, külü bile dondurdu.',
    'Peki, kilidi kim çevirdi?', 'Ben. Islığı duyunca elim kendiliğinden döndü. Kapı açılınca karda kendi ayak izlerimi gördüm. Yalınayak.'
  ],
  'han-kuryesi': [
    15, 'Kurye İdil', 'Çantayı alırsa sabaha üç ev boş kalacak.',
    'İçinde ne taşıyorsun?', 'Üç muhbirin adını. Kâğıdı yutabilirim ama mühür kırılırsa kimse bana inanmaz.',
    'Muhafızı tanıyor musun?', 'Dün kapıda nöbet tutuyordu. Ben geçerken yüzünü sakladı. Bu gece sol elinde babamın yüzüğü var.',
    'Babanın adı da o listede mi?', 'İlk sırada. Şimdi neden elim titriyor, anladın mı?'
  ],
  'kis-hani/avlu': [
    99, 'Yusuf’un sesi', 'Üşüdüm usta. Kapağı kaldırır mısın?',
    'Yusuf, beni görüyor musun?', 'Çizmelerini görüyorum. Bir çift de arkanda var. İkiniz de kıpırdamayın.',
    'O zaman çitin oradaki kim?', 'Ben oraya kadar gittim. Sonra bir şey beni buraya kadar taşıdı.',
    'Seni kim taşıdı?', 'Sesini duydum, ustam. Kendi sırtımda geldim.'
  ],
  'kis-hani/ocakbasi': [
    85, 'Hancı', 'Kâğıdı ateşe kim attı, gördün mü?',
    'Şu iki tüccar neden susuyor?', 'Her kış aynı masaya otururlar. Bu gece ilk defa sırtlarını ocağa döndüler.',
    'Kâğıtta ne yazıyordu?', 'Babamın el yazısıydı. Başını okuyabildim. “Kemerin altına her kış…”',
    'Devamını biliyorsun.', 'Bir tas sıcak aş. Babam öldüğünden beri o tası boş bırakıyorum.'
  ],
  'kis-hani/kiler': [
    99, 'Yusuf', 'Sesini alçalt. Benim gibi konuşmayı öğreniyor.',
    'Nasıl anladın?', 'Önce öksürdüm. Karşımdaki de öksürdü. Bir daha öksürmeden önce o başladı.',
    'Nereye saklanalım?', 'Şu fıçının arkasına. Tuzu döküldü, uzun parmaklarını buraya uzatamıyor.',
    'Gerçek Yusuf sen misin?', 'Hancının bozasına su kattığını senden başka kime anlattım ben? Dur… Bunu da duydu.'
  ],
  'kis-hani/dere': [
    85, 'Hancı', 'Buzu dinle. Değirmenin çarkı durmuştu oysa.',
    'Burada biri mi yaşıyor?', 'Çocukken babam beni bu kıyıya getirirdi. Dönüşte ikimizin de ayakları kupkuru olurdu.',
    'Taşa ne kazınmış?', 'Babamın kepçesindeki işaret. Bir tas, üstünde üç çizgi. Buharı böyle çizerdi.'
  ],
  'kis-hani/kopru': [
    157, 'Karakoncolos', 'Ocağınız her gece bana koku gönderir. Bir lokma göndermez.',
    'Sana kim söz verdi?', 'Şu hanın ilk taşını kim koyduysa o. Kar yağarken sırtında ben vardım.',
    'Geçişin bedeli nedir?', 'Karnım kadar eski bir bilmece var. İstersen düşün. İstersen borcu hatırla.',
    'Bu gece kimi bekliyordun?', 'Bir çocuğun elinde çorba tası vardı bir vakit. Çocuk büyüdü. Şimdi elinde kiler anahtarı var.'
  ],
  'kis-hani/mahzen_muhur': [
    99, 'Yusuf', 'Bu çatlağın öbür ucunda bir sofra görüyorum.',
    'Masada kim var?', 'Kimse. Yine de her sandalyenin altında birer çift ıslak ayakkabı var.',
    'Yarık büyüyor mu?', 'Her nefesimde biraz daha. Şimdi sen de görüyorsun, değil mi?'
  ],
  'kayip-muhur/giris': [
    68, 'Lonca kâtibi', 'Ulağı durdur! Boynundaki keseyi ben diktim.',
    'İçinde mühür mü var?', 'Buradan seçemem. Ama dikişi dün attım. Bu sabah ipliğin ucunda kırmızı mum vardı.',
    'Hırsız içeri nasıl girdi?', 'Kapımı kilitli tutarım. Dün akşam hesapları sormak için yalnız bir kişi geldi.',
    'Adını ver.', 'Kerim Ağa. Çıkarken mürekkebe bastı. Eşiği silmemi de özellikle rica etti.'
  ],
  'kayip-muhur/arasta': [
    130, 'Arasta bekçisi', 'Geçidi kapattım. Peşinden koştuğun oğlan bir şey düşürdü.',
    'Sana ne bıraktı?', 'Avucum açılınca yere bir pul düştü. Üstü boş. Kenarı hâlâ sıcak.',
    'Ulak nereye döndü?', 'Çekiçler aynı anda susunca bir kapı gıcırdadı. Şu bakırcının arkasında.'
  ],
  'kayip-muhur/han_avlu': [
    82, 'Kerim Ağa', 'Bu saatte dükkânlar kapanır. Senin hesabın kimde kaldı?',
    'Mangalda ne eritiyorsun?', 'Şu kırmızı tortuyu mu diyorsun? Eski bir borç senedinin mumu. Borç kapandı.',
    'Kapıda adamların var.', 'İçerideki çırağın eli çok para eder. Yeteneğinin kıymetini bilen biriyim.',
    'Çırak mühür de keser mi?', 'Bir kez görmesi yeter. Sen yine de bunu mecliste söyleme.'
  ],
  'kayip-muhur/atolyede': [
    129, 'Pirinççi çırağı', 'Çarkı durdurursam dışarıdakiler geldiğini anlar.',
    'Ustan sana ne yaptırdı?', 'Aynı işareti iki kalıba oydum. Birinde güneşin ucunu bilerek kısa bıraktım.',
    'Neden elin titriyor?', 'Kapıdaki ayak seslerini tanıyorum. Ücretimi almaya her gittiğimde o adamları görüyorum.',
    'Hangisini teslim ettin?', 'Kusurlu olanı. Aynı izi bir daha görürsem tanırım diye.'
  ],
  'kayip-muhur/defter_odasi': [
    68, 'Lonca kâtibi', 'Mürekkebe parmağını sürme. Tarihe bak.',
    'Ne görmem gerekiyor?', 'Bugünün hesabını sabah kapattım. Biri gün batımından sonraya teslimat yazmış.',
    'İmza senin mi?', 'Bana benziyor. Ama son harfi sağa kıvırmam. Bileğim kırıldığından beri yapamıyorum.'
  ],
  'kayip-muhur/kule_tepe': [
    130, 'Arasta bekçisi', 'Boruyu bir daha çalarsam aşağıdakiler kapıyı indirir.',
    'Biraz bekleyemez misin?', 'Benden önce gölgem kule duvarına varır. O çizgiye değince nöbet değişir.',
    'Aşağıdan kim geliyor?', 'Ulağın sarı kuşağını gördüm. Bir elini cübbesinin altında tutuyor.'
  ],
  'kayip-muhur/lonca_meclisi': [
    82, 'Kerim Ağa', 'Yedi kalemi tek sözle nasıl durduracaksın?',
    'Hangi belgeden korkuyorsun?', 'Benim defterim açık. Şuradaki taze sayfa kapansa daha rahat konuşuruz gerçi.',
    'Şu çırak neden dışarıda?', 'Parmaklarındaki pirinç tozu ihtiyarların halısını kirletir.',
    'Öyleyse ellerini göster.', 'Mangalın isi bu. Hayır, şu kırmızı olanı ben de yeni gördüm.'
  ],
  'kizkalesi/giris': [
    75, 'Balıkçı', 'Kızımın gemisi akşam döner. Ona şu karanlık kayayı nasıl göstereceğim?',
    'Son ışığı ne zaman gördün?', 'Dün gece. Fener üç kez yeşile çaldı. Sonra denizde bir kandil yandı, suyun altında.',
    'Sandalın halatını kim kesti?', 'Kesen olmadı. Yakından bak. İpin arasına zümrüt rengi pullar takılmış.',
    'O gece adaya çıktın mı?', 'Birini götürdüm. Dönüş parasını peşin verdi. Küreğime sarılan yılanı görünce onu orada bıraktım.'
  ],
  'kizkalesi/avlu': [
    154, 'Taştaki suret', 'Yosunu yüzümden çek de sana bir bakayım.',
    'Sen kimsin?', 'Bir zamanlar bu avludan geçen herkesin adını taşa yazardım. Şimdi tuz hepsini siliyor.',
    'Buradan kim geçti?', 'İki ıslak çizme. Birinin tabanında gümüş bir çivi vardı. Her adımda taşımı çizdi.'
  ],
  'kizkalesi/mahzen_iskele': [
    100, 'Kâse avcısı', 'Sandala bir adım daha atarsan ipi bırakırım!',
    'Neden hâlâ buradasın?', 'Küreğe elimi her uzattığımda suyun altında biri parmaklarımı sayıyor.',
    'Kâseyi nerede buldun?', 'Sütunların arasında. Elime alınca kıyıdaki bütün ışıklar tersine döndü.',
    'Peki kâse kimin adını söyledi?', 'Annemin. O sesi on iki yıldır duymamıştım.'
  ],
  'kizkalesi/kule': [
    154, 'Şahmeran’ın elçisi', 'Kıyıdakiler ışık ister. Bizden ne aldıklarını soran yok.',
    'Kâse size ne veriyor?', 'Suyun hafızasını taşır. Bir damlasında bile bu koydan geçenlerin sesi kalır.',
    'Fener neden söndü?', 'Kâse yerinden kalkınca alev kendi yansımasını aramaya gitti.',
    'İki kıyı da kurtulur mu?', 'Sana bir sır vereyim. Yılanın gözü karanlıkta da ateşi hatırlar.'
  ],
  'kizkalesi/sarnic': [
    100, 'Kâse avcısı', 'Dur! Buradaki sesini hangi sütundan duyacağımı bilemiyorum.',
    'Yüzebilir misin?', 'Tek elle mi? Kâseyi bırakırsam suyun beni geri vereceğinden emin değilim.',
    'Kiminle konuşuyordun?', 'Aşağıdan annem seslendi. Bir gargara gibi başladı. Sonra çocukluk adımı söyledi.'
  ],
  'kizkalesi/fener_kubbe': [
    75, 'Balıkçının sesi', 'Hey! Beni duyuyorsan elini kaldır. Gemi sığlığa girdi!',
    'Dümenci seni görür mü?', 'Sis dümeni yuttu. Kubbede bir parıltı görürse açık denize kırar.',
    'Kızın nerede?', 'Pruvada beyaz bir mendil var. Şu an görebildiğim tek şey o.'
  ],
  'kizkalesi/batik_mahzen': [
    154, 'Şahmeran’ın elçisi', 'Kâse eline sığar. İçindeki deniz nereye sığacak?',
    'Suyu durdurabilir misin?', 'Elimi çekince dalga geri gelir. Kararını verene dek buradayım.',
    'İçinde kimin sesi var?', 'Kulağını suya yaklaştır. Duyduğun ilk sözü hatırla. O söz sana ait.'
  ],
  'bozkir/giris': [
    57, 'Oba beyi', 'Bir kervan iz bırakmadan kaybolmaz. Hele bu kadar tuz taşırken.',
    'Son yük neydi?', 'Tuz çuvalları, üç tulum su, bir de oğlumun keçeden oyuncağı. Çırak onu yanında taşır.',
    'Gümüş izler kime ait?', 'Dedem gökteki at yere indiğinde taş böyle parlar derdi. Bunlar birbirine fazla yakın.',
    'Neden kısa adım atmış?', 'Topallıyor. Tulpar koşamadıysa kervan da onu geride bırakmamış demektir.'
  ],
  'bozkir/kamp': [
    117, 'Kervan çırağı', 'Rüzgâr dinince atın ağladığını duydum.',
    'Kervan nereye sığındı?', 'Kızıl kayalara. Kağnıları yan yana çektiler. Aralarından ancak bir çocuk geçer.',
    'Sen niye geride kaldın?', 'Tulumu doldurmaya indim. Dönüşte kum bütün ayak izlerini örtmüştü.',
    'Avcıları da gördün mü?', 'İçlerinden biri elime bir sikke sıkıştırdı. Susarsam ötekini verecekmiş.'
  ],
  'bozkir/sirt_yolu': [
    117, 'Kervan çırağı', 'Güneş çekilince o parıltıyı bir daha göremeyiz.',
    'Rüzgârda nasıl duruyor?', 'İki kayaya birden bağlı. Kum uçtukça altından bir tane daha çıkıyor.',
    'Bunu daha önce gördün mü?', 'Atın bileğinde de böyle bir şey vardı. Yelesinden bir tutam telde kalmış.'
  ],
  'bozkir/gecit': [
    57, 'Oba beyi', 'Kimse yüksek sesle konuşmasın. At kanadını arabaya vuruyor.',
    'Neye ürküyor?', 'Demirin sesine. Az önce bir tas düştü, üç kağnı birden sarsıldı.',
    'Kervancılar iyi mi?', 'En arkadakilerin suyu bitti. Ellerindeki son tulumu da ata boşalttılar.'
  ],
  'bozkir/avci_pususu': [
    117, 'Kervan çırağı', 'Çayın kokusu buraya kadar geliyor. Bizi duymadılar.',
    'Üçü de orada mı?', 'Üç bardak gördüm. Birinin dumanı tütmüyor. Sahibi az önce kalkmış olabilir.',
    'Neden Tulpar’ı istiyorlar?', 'Yelesinden bir tel için bir sürü koyun verirlermiş. Dün gece onu konuşuyorlardı.'
  ],
  'bozkir/tuz_gecidi': [
    57, 'Oba beyi', 'Arkadan gelen arabanın sol tekeri boşta dönüyor!',
    'Araba ne taşıyor?', 'Kışlık tuzun yarısını. Üstündeki örtünün altında iki de yolcu var.',
    'Kaç kişi kaldı?', 'Benimle üç. Gözleri sende. Nereye koşturacağımızı söyle yeter.'
  ],
  'bozkir/kurgan_pinari': [
    117, 'Kervan çırağı', 'Suyu avucumdan içiyor. Bana ilk defa bu kadar yaklaştı.',
    'Hâlâ canı yanıyor mu?', 'Ayağını suya değdirince kanadını açıyor. Bak, sudaki yansıması çoktan havalandı.',
    'Bırakırsak geri gelir mi?', 'Gelmez belki. Ama bu gece gökte bir kanat sesi duyarsak kimin olduğunu biliriz.'
  ],
  'pf2e-kopru/giris': [
    78, 'Tüccarbaşı Hüsrev', 'Öncüm sisin içinde kayboldu. Şimdi onun düdüğünü başkası çalıyor.',
    'Düdüğü nasıl ayırt ettin?', 'Biz iki kısa, bir uzun çalarız. Duydun mu? Uzun olanı en başa koydular.',
    'Gözcülerin başı kim?', 'Demirci Koray. Bu köprünün her perçininde onun damgası var.',
    'Aranızda ne geçti?', 'Geçen kış ustaların ücretini yarım ödedim. Şimdi o da kervanın yarısını istiyor.'
  ],
  'pf2e-kopru/siper': [
    116, 'Demirci Koray', 'Öncünüzü alın. Kervanın yarısı bende kalır.',
    'Yarısı neye göre?', 'İlk kış yaptığımız işin yarısını ödediler. Hesabı ben de ortadan bölüyorum.',
    'Yaralıya su verdin mi?', 'Şu tulum benim. Düşerken başını keresteye çarptı. Bir saattir aynı türküyü söylüyor.',
    'O türküyü nereden biliyorsun?', 'Çıraklığımızda körük çekerken söylerdik. Şimdi adımı bile hatırlamıyor.'
  ],
  'pf2e-kopru/kemer_alti': [
    116, 'Yukarıdan Koray’ın sesi', 'Köprüm ötüyor. Orada kim var?',
    'Her sesin yerini bilir misin?', 'Bu sesi yapan pimi babam çaktı. Yağmur yağmadan hemen önce de böyle inler.',
    'Beni görebiliyor musun?', 'Sis çöktüğünde gözlerimi kapatırım. Botlarının altındaki tahtalar konuşur.'
  ],
  'pf2e-kopru/kervan_hatti': [
    78, 'Tüccarbaşı Hüsrev', 'Dizginler avucumu yaktı. Bu atlar böyle bekleyemez.',
    'En öndeki at neye bakıyor?', 'Devrilen arabanın altında bir bez sallanıyor. Her dalgalandığında bir adım geriliyor.',
    'Yolcular seni dinler mi?', 'Sabah olsa evet derdim. Şimdi hepsi birbirinin yükünü sayıyor.'
  ],
  'pf2e-kopru/catisma': [
    116, 'Demirci Koray', 'Bu sisin içinde benim yüzümü bile zor seçiyorsun.',
    'Yanındakiler seni dinler mi?', 'Biri kardeşim. Diğeri dün ilk ücretini aldı. Hangisi için endişelendiğimi sen düşün.',
    'Kalkanındaki iz kimin?', 'Köprü açılırken Hüsrev’in vurduğu ilk sikkenin izi. O gün ikimiz de gülüyorduk.'
  ],
  'pf2e-kopru/kule_kusatma': [
    78, 'Tüccarbaşı Hüsrev', 'Kapının öteki kanadı kıpırdadı. Senin tarafında ne var?',
    'Kolu en son kim çevirdi?', 'Dün sabah nöbetçisi. Şu an demirin üstünde iki avuç pas var.',
    'Kervan bekleyebilir mi?', 'Son araba hâlâ köprüde. Her rüzgârda tekerlerinden birini havada görüyorum.'
  ],
  'pf2e-kopru/alt_gecit': [
    78, 'Tüccarbaşı Hüsrev', 'Öndeki katır duvara dayandı. Ötekiler de onunla birlikte durdu.',
    'Bir ses mi duydu?', 'Boynundaki çıngırağa karşı duvardan cevap geliyor. Biz durduk, o hâlâ çalıyor.',
    'Başka çıkış var mı?', 'Burnuna ıslak ot kokusu geliyor mu? Bir yerden dışarıya açılıyor olmalı.'
  ],
  'fate-galata/giris': [
    65, 'Usta Levon', 'Saatin gidişine mi yanayım, şu düğmeyi tanıdığıma mı?',
    'Düğme kimin?', 'Kerem’in paltosuna o düğmeyi ben diktim. Çocukken iğneyi tutar, ipliği bana verirdi.',
    'Saat neden bu kadar kıymetli?', 'Her gece yarısı pirinç bir gök açılır kapağında. Bir yıldız hep eksik kalır.',
    'Yıldızı kim söktü?', 'Kerem’in dedesi. Borcunu kapattığı gün yerine takacaktı. O gün hakkında ikimiz başka şeyler hatırlıyoruz.'
  ],
  'fate-galata/pasaj': [
    96, 'Kerem', 'Bir adım daha gelirsen bütün pasajı ayağa kaldırırım.',
    'Levon seni tanıdı.', 'Tanısın diye düğmeyi bıraktım. Yüzüme bakarak konuşsun artık.',
    'O sandıkları niye çektin?', 'Merdivenin altına bak. Senin ayakkabıların o kadar parlak değil. Bizi izleyen biri daha var.'
  ],
  'fate-galata/tersane_gecit': [
    96, 'Çatıdan Kerem’in sesi', 'Başını kaldır! Aşağıdan bakan herkes peşime düşüyor.',
    'Bana bir dakika ver.', 'Bir dakika dedemin saatinde bazen bir yıl ederdi. Hadi, dinliyorum.',
    'Senden başka kim var?', 'Siyah paltolu adam. Biraz önce vitrinin camında gördüm. Ben durunca o da durdu.'
  ],
  'fate-galata/cati': [
    96, 'Kerem', 'Avucum terledi. Saati cebime koysam düşüreceğim.',
    'Kapağını açabilir misin?', 'Şuraya basınca gök açılır. Bak, tek yıldız eksik. Yeri tam şurada.',
    'Borç gerçekten ödendi mi?', 'Dedemin çekmecesinden çıkan makbuzu yıllarca cebimde taşıdım. Kat yerleri parçalandı.',
    'Makbuz şimdi nerede?', 'Arka kapağın içinde. Levon’a gösterirsem bir daha yüzüme bakmaz diye korktum.'
  ],
  'fate-galata/persembe_pazari': [
    194, 'Koleksiyoncu', 'Vakit daralıyor. İkinize de yetecek para getirdim.',
    'Parayı kime vereceksin?', 'Saati avucuma koyan kişiye. Ötekinin anlatacağı hikâyeyi bedavaya dinlerim.',
    'Neden bu saat?', 'Bu gece pirinç göğün hangi yıldızı göstermediğini öğrenmek için geldim.'
  ],
  'fate-galata/balkon_yuzlesme': [
    96, 'Kerem', 'İşte saat. Sence dedem benden ne isterdi?',
    'Sen ne istiyorsun?', 'Levon bir kere olsun dedemin adını müşterilerinin yanında söylesin. Ustası kimdi, bilsinler.',
    'Ya saat sende kalırsa?', 'İlk işim eksik yıldızı takmak. O zamana kadar bu kapağı bir daha açmam.'
  ],
  'fate-galata/iskele_baskin': [
    194, 'Koleksiyoncu', 'Motor ısındı. İpi çözdüler. Şu işi bitirelim.',
    'Kerem’e ne vaat ettin?', 'Bir atölye. Penceresi Haliç’e bakan, kapısında dedesinin adı yazan bir atölye.',
    'Levon bunu biliyor mu?', 'Bana adresi onun verdiğini söylesem saati daha mı sıkı tutarsın?'
  ],
  'cthulhu-fener/giris': [
    46, 'Telsizci Nevin', 'Kıyı istasyonu. İki ses alıyorum. Hangisi sensin?',
    'Ben daha mandala basmadım.', 'Biliyorum. Öteki de aynı şeyi söyledi. Sen konuşmadan sekiz saniye önce.',
    'Saati söyle, Nevin.', 'On bir çeyrek. İstasyonun duvar saati de kolumdaki de aynı yerde durdu.',
    'Öteki ses şimdi ne diyor?', 'Benden kapıyı açmamı istiyor. Kapımın önünde senin sesini de duyuyorum.'
  ],
  'cthulhu-fener/oda': [
    46, 'Telsizci Nevin', 'Kalemini hazırla. Sinyalin aralarını saydım.',
    'Kaç vuruş var?', 'Yedi kısa. Sekizincide benim vericim açılıyor. Ellerim masanın üstünde.',
    'Deftere kim yazmış?', 'Bekçi her satırın sonuna bir nokta koyardı. Şimdi noktalar sayfanın ortasına doğru yürüyor.',
    'Şemayı sen de görüyor musun?', 'Nasıl çizeceğimi tarif edecektim. Senin duvarında da mı var?'
  ],
  'cthulhu-fener/telsiz_kulube': [
    46, 'Telsizci Nevin', 'Çekmeceyi duyabiliyorum. İçinde bir şey yuvarlanıyor.',
    'Beni nasıl bu kadar net duyuyorsun?', 'Duyduğum şeyleri senin yaptığını sanıyordum. Şimdi sandalımın ipi gerildi. Ben karadayım.',
    'Batıkla bağlantı kurabildin mi?', 'Çağrı işareti kayıtlarda var. Onu gönderen gemi geçen kış battı.'
  ],
  'cthulhu-fener/fener_merdiveni': [
    46, 'Telsizci Nevin', 'Basamakları yüksek sesle saymayı bırak.',
    'Ben saymıyorum.', 'O zaman dur. Şu an sayan kimse sen durduktan sonra da üç basamak daha çıktı.',
    'Çanı duyuyor musun?', 'Suyun altından geliyor. Her çalışında kıyıdaki martılar hep birden havalanıyor.'
  ],
  'cthulhu-fener/mahzen_gecit': [
    71, 'Fener bekçisi', 'Sakın çizgileri parmağınla tamamlama. Ben birini tamamladım.',
    'Ne gördün?', 'Aşağıda bir oda. İçinde yine ben varım. Başımı kaldırmadan bana baktım.',
    'Ellerin neden ıslak?', 'Her gece şu taşları kuruluyorum. Bu sabah bezin içinden bir çocuk dişi çıktı.',
    'Işığı sen mi söndürdün?', 'Yaktığımda aşağıdaki oda da aydınlanıyordu. Son gece oradaki sandalyem boştu.'
  ],
  'cthulhu-fener/fener_kubbe': [
    46, 'Telsizci Nevin', 'Vapur düdük çalıyor. İki defa. Aynı düdüğü kıyıdan da duyuyorum.',
    'Rotasını değiştirdi mi?', 'Kaptan bir ışığı takip ettiğini söylüyor. Sen hâlâ karanlıktaysan o ışık nerede?',
    'Kaptana beni bağla.', 'Seni ona bağladığım anda ikinizin de sesi kesiliyor. Sadece dalga sesi kalıyor.'
  ],
  'cthulhu-fener/mahzen_final': [
    71, 'Fener bekçisi', 'Kapak vurunca ağzını açma. Adını ağzından alır.',
    'Senin adın ne?', 'Cebimde bir kimlik var. Her bakışımda fotoğrafı biraz daha bana benziyor.',
    'Vuruşlar neden durdu?', 'Seni dinliyor. Duymak için buraya kadar çıktı.',
    'Peki ben kiminle konuşuyorum?', 'Biraz önce çizgiyi tamamlayan adam suyun öbür tarafında kaldı.'
  ],
  'vampire-beyoglu/giris': [
    151, 'Klan habercisi', 'Mert bir kare çekti. Şimdi üç ayrı kişi aynı fotoğrafı satıyor.',
    'Fotoğrafta kim var?', 'Işığın vurduğu yerde bir boşluk var. Yanındaki aynada ise kadehi tutan bir el.',
    'Korumaya ne söyledin?', 'Seni beklesin dedim. İsmini duyar duymaz içeri telefon etti.',
    'Kimi aradı?', 'Benim numaramı. Telefonum hiç çalmadı. Biri bu gece benim adıma da konuşuyor.'
  ],
  'vampire-beyoglu/vip_salon': [
    168, 'Rakip klanın aracısı', 'Kadehini boş bırakmışsın. Kokusu mu dokundu?',
    'Fotoğrafın bir kopyası sende mi?', 'Bana gelen zarf boştu. İçindeki kartı koklayınca Tarlabaşı’ndaki banyo suyunu tanıdım.',
    'Bunun karşılığında ne istiyorsun?', 'Şafakta biri günah keçisi olacak. İsmimi o salonda anma, yeter.'
  ],
  'vampire-beyoglu/ikilem': [
    134, 'Mert', 'Çantamı bırak. O kareyi görmeden pazarlık yapma.',
    'Beni nereden tanıyorsun?', 'Geçen sene aynı saatte aynı masadaydın. O gece yanındaki adam şimdi kayıp.',
    'Neden tek kare çektin?', 'İkincisinde gözünü bana çevirdin. Deklanşöre basan parmağımı hissetmedim.',
    'İlk kareyi büyütünce ne gördün?', 'Senin arkandaki korumayı. Adam bana bakıyordu. Sanki beni oraya o çağırmış gibi.'
  ],
  'vampire-beyoglu/pera_kulis': [
    151, 'Klan habercisi', 'Üst katta herkes ayakta. Prens sandalyesini pencereye çevirdi.',
    'İçeride kim konuştu?', 'Bir tek aracı. Sözünü bitirince kapının altından sana ayrılan davetiyeyi itti.',
    'Bana ne kadar zaman kaldı?', 'Perdenin kenarı kızarana kadar. Şu an odayı aydınlatan hâlâ sokak lambası.'
  ],
  'vampire-beyoglu/tarlabasi_iz': [
    134, 'Telefondaki Mert', 'Karanlık odaya girdiysen sakın tavan lambasını yakma.',
    'Senden önce kim girdi?', 'Kapıyı zorlamamışlar. Anahtarın diğer yarısı hâlâ cebimde. Nasıl girdiler, bilmiyorum.',
    'Tepside ne vardı?', 'Islak bir baskı. Kırmızı ışıkta arka plandaki yüzü görebilirsin.'
  ],
  'vampire-beyoglu/pera_balosu': [
    164, 'Prens', 'Perdeye dokunmayın. Yüzünü böyle görmek istiyorum.',
    'Beni buraya kim çağırdı?', 'Mührümü taşıyan zarfı mı diyorsun? Bu gece kimseye mektup yazmadım.',
    'Şahitleri dinleyecek misin?', 'Birazdan sabah olacak. O zamana kadar gözünü kaçırmayan herkesi dinlerim.',
    'Korumayı neden çağırmadın?', 'Salona ilk o girdi. Şimdi senin arkanda duruyor.'
  ],
  'vampire-beyoglu/tarlabasi_son': [
    170, 'Avcı', 'Bir adım daha yaklaş. Gün doğarken pazarlık etmeyi severim.',
    'Kopyanın gerçek olduğunu göster.', 'Köşesinde Mert’in başparmak izi var. Şu küçük hilali görüyor musun?',
    'Benden ne istiyorsun?', 'Rıhtımın sonunda bir kayık bekliyor. İçindekinin bu şehirden sağ çıkmasını.'
  ],
  'sisli-kopru': [
    36, 'Arabacı Ece', 'Dizginleri alacaksan önce beni dinle.',
    'Yükün neden bu kadar ağır?', 'Hastaları samanın altına yatırdık. Durunca inlemelerini duymasınlar diye tekerleri gıcırdatıyorum.',
    'Öteki arabacı seni tanıyor mu?', 'Kardeşim o. Karşıdan gelince bizim köye bir şey oldu sandım. Hâlâ yüzüme bakmadı.',
    'İkiniz niye susuyorsunuz?', 'Annem hangi arabada diye sormaya korkuyorum.'
  ],
  'yasak-harita': [
    207, 'Arşivci', 'O kâğıdın iki yüzüne de aynı el yazdı.',
    'Yangın nerede başladı?', 'Başkanın hesaplarını sakladığımız rafta. Bak, anahtarın dişlerinde hâlâ balmumu var.',
    'Harita nasıl kurtuldu?', 'Biri kitap kapağının içine dikmiş. Sökerken ipliğin ucunda bir damla kan gördüm.',
    'Ellerini gösterir misin?', 'Parmağımı deldim, evet. Haritayı söndürmeye gelen sen ol diye bıraktım.'
  ],
  'gece-nobeti': [
    41, 'Gözcü Nara', 'Dur, şu izcinin gölgesine bak. İki tane.',
    'Bizimkilerden mi?', 'Omzunda bizim düğüm var. Ama ipliği daha bu sabah boyadık. Bu kadar uzağa ne ara gitti?',
    'İkinci gölge nerede?', 'Çadırın üstüne düşüyor. İzcinin eli iniyor, gölgesininki havada kalıyor.',
    'Feneri kapatırsam?', 'Ay ışığında bir gölge kalmalı. Az önce denedim. İkisi de oradaydı.'
  ],
  'lonca-vergisi': [
    87, 'İskele kâtibi', 'Bu tarife mührü kurumadan üç defa değişti.',
    'Ücreti kim artırdı?', 'Başkan sabah bir rakam söyledi. Yardımcısı başka bir rakam yazdı. İkisi de şimdi iskelede.',
    'Sular ne zaman çekilir?', 'Şu üçüncü halkaya kadar. Sonra en hafif tekne bile çamurda kalır.'
  ],
  'bozkir-salgini': [
    201, 'Otacı', 'Kuyunun suyunda dün gece yıldız yoktu.',
    'Kimler içti?', 'Çocuklara kaynatıp verdik. Ocağın başında büyünün buharla birlikte tavana çıktığını gördüm.',
    'Komşu köy haberdar mı?', 'Sabah bir çocuk yolladık. Senin geleceğini duyunca orada da herkes meydana toplanmış.',
    'Sen olsan nereye giderdin?', 'Kızım öteki köyde. Cevabımı bilsen kararını değiştirir miydin?'
  ],
  'antik-vadi': [
    18, 'Öncü Asra', 'Vadide dün yaktığımız ateş hâlâ yanıyor.',
    'Dün buradan geçmedik ki.', 'Ben de öyle dedim. Sonra ateşin başında bizim mavi çaydanlığı gördüm.',
    'Kervan yolunda su var mı?', 'İkinci gün bir pınar var. Kalan ekmeği saydım, oraya kadar yeter.',
    'Çaydanlık hâlâ çantanda mı?', 'Evet. Ama az önce içindeki su kaynamaya başladı.'
  ],
  'seytan-gecidi': [
    23, 'Rüncü Neva', 'Kandili biraz yana tut. Şu çizgiler hareket ediyor.',
    'Ne yazıyor?', 'Soldan okursam “giriş”, sağdan okursam “diş”. İlk defa ikisini aynı kapıda gördüm.',
    'Taştaki tozu gördün mü?', 'Sütun her titrediğinde menteşeye doğru akıyor. Burada bir yer hâlâ nefes alıyor.',
    'Toz neden eline toplandı?', 'Avucuma bak. Şu dişleri görüyor musun? Tozdan bir anahtar oluştu.'
  ],
  'ihanet-rehberi': [
    102, 'Rehber', 'Evet, yolu ben çizdim. Kardeşimi borç defterinden sildiler.',
    'Rakipler ne kadarını biliyor?', 'İlk üç dönüşü. Gerisini ateş başında anlatacaktım. Sofrada yerimi boş görünce vazgeçtim.',
    'Bunu niye şimdi anlatıyorsun?', 'Az önce bir kuş sesi duydun. Bu mevsimde o kuş buraya gelmez. Beni çağırıyorlar.',
    'Cevap verdin mi?', 'Bir kez. Sessiz kalsaydım çadırları saymaya geleceklerdi.'
  ],
  'ganimet-tilsimi': [
    144, 'İzci Deren', 'Duydun mu? Tılsım ikimizin de adını söyledi.',
    'Sen ne duydun?', 'Kendi adımı, sonra arkadaşımınkini. Arada bir nefes sürecek kadar boşluk vardı.',
    'Tılsımı neden istiyorsun?', 'İlk nöbet benim. Kaleden dönenlerin hepsi sağ omzunu tutuyordu.'
  ],
  'gece-sarayi': [
    15, 'Kurye İdil', 'Müziğin altında üç vuruş saydım. Zindandan geliyor.',
    'Şifreyi tanıyor musun?', 'Kuryeler yolda birbirini böyle bulur. Son vuruş yarım kaldı. Aşağıda biri bekliyor.',
    'Ev sahibi duydu mu?', 'Orkestra şefine baktı. Şef de daha vals bitmeden davulları başlattı.',
    'Kimi saklıyorlar?', 'Şu an salonda misafirlere tanıttıkları adamın sesini dün o mazgalın altından duydum.'
  ],
  'lanetli-kilise': [
    26, 'Korunun sesi', 'Benden laneti geri istiyorlar. Peki şu ağacın adını kim hatırlıyor?',
    'Avcıların suçu ne?', 'Yangın çıktığında içlerinden biri kaçan hayvanlara yol açtı. Öteki kapıyı tuttu.',
    'Külün altında ne var?', 'Bir avuç tohum. Birinin diz çöküp onları toprağa bastırmasını kaç bahardır bekliyorum.',
    'Ağacın adı neydi?', 'O adı köyde doğan her çocuğun kulağına fısıldarlardı. İlk avcıya sor.'
  ],
  'dar-gecit-savasi': [
    23, 'Rüncü Neva', 'Dizlerim tutmuyor. Büyüyü bir nefes daha taşıyabilirim.',
    'Sana nasıl yardım ederim?', 'Parmaklarımı görüyorsun ya, şu son çizgiyi ben bitiremeden köprünün üstüne gölge düşecek.',
    'Çıkışı görebiliyor musun?', 'Kapı açık. Ama yanımdakilerden biri beni kaldırırsa oraya bir kişi eksik varırız.'
  ],
  'eski-zirh': [
    86, 'Sancaktar', 'Mühür gerçek. Az önce kapının önünden çocuk sesleri geldi.',
    'Emri bizzat mı duydun?', 'Komutan mektubu verirken bana kasabanın boş olduğunu söyledi. Yolda bir düğün alayına rastladım.',
    'Askerler emri biliyor mu?', 'Kâğıdı ben taşıdım. Sen açtın. Gerisi yalnızca bayrağın nereye döneceğine bakıyor.',
    'Sancağı indir desem?', 'İndiririm. Ama önce herkes yüzümü görsün diye miğferimi çıkaracağım.'
  ],
  'tuhaf-ev': [
    18, 'Öncü Asra', 'Şu aynada altı kişiyiz. Oysa beş tabak saydım.',
    'Fazladan kim var?', 'Arkamda biri çizmelerimin bağını çözüyor. Dönüp baktığımda bağlarım gerçekten açık.',
    'Aynayı daha önce gördük mü?', 'İlk geçtiğimizde duvara bir çizgi attım. Şimdi çizgi aynanın içinde.',
    'Altıncı kişi ne yapıyor?', 'Bir sandalye çekti. Bize oturmamızı işaret ediyor.'
  ],
  'kemik-bekci': [
    41, 'Gözcü Nara', 'Ben o kapıdan bir kez geçtim. Bedelini hâlâ arıyorum.',
    'Neyi unuttun?', 'Eve giden yolu bilirim. Kapının rengini de. Beni kapıda kimin beklediğini hatırlamıyorum.',
    'Bekçi konuşunca ne yaptın?', 'Bana en kıymetsiz anımı sordu. Ben de yağmurlu bir öğleden sonrayı verdim.',
    'Peki o gün ne olmuştu?', 'Bilsem sana söylerdim. Cebimde o günden kalma iki alyans var.'
  ],
  'karanlik-teklif': [
    160, 'Gölgedeki yabancı', 'Kale sabaha ayakta kalır. Tek bir sözün yeter.',
    'Benden ne isteyeceksin?', 'Günün birinde bir kapı çalacak. Senden yalnızca o gece uyanmamış gibi davranmanı isteyeceğim.',
    'Bu gücü nereden aldın?', 'Senden önce aynı soruyu soranların gölgesine bak. Şu an hepsi benim ayaklarımın altında.',
    'Adını söylersen düşünürüm.', 'İlk adımı sana verirsem bu gece benim kapımı da çalabilirsin. Bunu göze alamam.'
  ],
  'kuzey-kalesi': [
    15, 'Kurye İdil', 'Bir mektup daha var. Gideceği yeri bu kez sen söyleyeceksin.',
    'Kim yazmış?', 'Yolun başında elini tuttuğun insanlar. Her biri bir satır yazmış. Mühür için seni beklediler.',
    'Ya sabaha yola çıkarsam?', 'Atın hazır. Heybede bir gecelik ekmek var. Benim de yarın aynı yöne giden bir işim olabilir.',
    'Son satırda ne yazıyor?', '“Döndüğünde kapıyı çalmana gerek yok.” Bunu ben yazdım.'
  ],
};

// Seçeneklerin sırası SORULAR ile aynı. Olayın tam sonucu kartın altında kalır.
export const KARSILIK = {
  'han-kuryesi': ['Boş ceplerini gördün mü? Al, bu kırlangıç sende kalsın.', 'Şu tabureye borçlandım. Avluya çıkarsan beni görmedin.', 'Komutana benden de selam söyle. Tabii adını biliyorsan.', 'Cebine ne koyduğunu gördün. Beni bulamazsan o kuşu ara.'],
  'sisli-kopru': ['Son tekeri de aldık. Şimdi bırak, korkuluk gitsin.', 'Taşa basma! Elini uzat, arabadan bir ip sarkıtıyorum.', 'Bak, kulakları düştü. Artık senin sesini dinliyor.', 'Kesenin ağzını bağla. Köprü bir daha sallanırsa parayı su sayar.'],
  'yasak-harita': ['İki ayrı çizgi aynı uçurumda bitiyor. Kalemi bana ver.', 'Terzi adını buldu. Şimdi bir tabure istiyor, herkese okuyacak.', 'Başkan imzayı atarken yüzüne hiç bakmadı. Seninkine de bakmaz artık.', 'Gün ağarmadan git. Atının izini ben süpürürüm.'],
  'gece-nobeti': ['Elini açtı. Şimdi çok yavaşça feneri bana ver.', 'Tek sıra iz var. Peki karda yanındaki gölgeyi kim bıraktı?', 'Üç imza oldu. Sabah kimse bize düş gördünüz diyemez.', 'Haritayı bana da göster. O geçidi yıllardır arıyorum.'],
  'lonca-vergisi': ['Peki, o iki kalemi sildim. Tüzüğü geri verir misin?', 'Ortak mı oldunuz şimdi? Bana da şu küçük yazıları okut.', 'Sabah sayımında teknenizin yerine sis yazacağım.', 'Mührü al. Bana anlattığını iskelede bir daha anlatma.'],
  'bozkir-salgini': ['Boş çantanı getirdiler. Bu gece ben de seninle kalıyorum.', 'Suyun dibinde bir yıldız gördüm. Bir tane daha!', 'Çoban nöbeti aldı. Öteki köye selamımı götür.', 'Kesen ağırlaştı. Kuyuya eğilince sıkı tut.'],
  'antik-vadi': ['Son ekmeği sen böl. Ben büyük parçayı seçmekten yoruldum.', 'Kırlangıçları nasıl gördün? Ben suyun sesini bile duymadım.', 'Sunağın başında dur. Şu çizikleri bir yerden tanıyorum.', 'Cebindeki mühür az önce kımıldadı. Yanılıyor muyum?'],
  'seytan-gecidi': ['Üçüncü işaret söndü. Şimdi, çabuk!', 'Taş tozu ağzıma doldu. Sen hâlâ orada mısın?', 'Kilit yerinde duruyor. Kapıya şimdi bir de yandan bak.', 'Kapı açıldı. Elini tutabilir miyim? Son işaret hâlâ parlıyor.'],
  'ihanet-rehberi': ['Parayı geri vereceğim. Bu kez yolu önce sen seç.', 'Son ücretimi de kasaya koydum. İçini saymak ister misin?', 'Fenerleri gördün mü? Şimdi kendi çizdiğim yolda ben bile kaybolurum.', 'Bari yolumu aydınlat. Azıksız nereye kadar gidersem artık.'],
  'ganimet-tilsimi': ['Öncümüz taktı. Yine de ilk nöbeti ben tutarım.', 'Son oyu ben saydım. Başta verdiğimiz söz geçerli.', 'Altı anahtar! Hayatımda ilk kez kendi kapım olacak.', 'Avucunu neden kapattın? Ben de hissettim o sıcaklığı.'],
  'gece-sarayi': ['Müzik durdu. Şu iki kişi neden hâlâ dans ediyor?', 'Bahçe kapısını tuttum. İki kişi geçince kapatacağım.', 'Son çanla birlikte koğuş boşaldı. Saati hiç şaşırmadın.', 'Elini sıktı. Aşağıdakine ne söylememi istersin?'],
  'lanetli-kilise': ['Bir fidan, bir ses. Duymayalı ne çok olmuş.', 'Sınır taşını aştılar. Artık bu patikayı otlar saklar.', 'Son heceyi nereden öğrendin? Onu annem söylerdi.', 'Gümüşü saydın. Şimdi muskanın soğuğunu da avucunda tut.'],
  'dar-gecit-savasi': ['Bir adım dayan. Son çizgiyi çekiyorum.', 'Sen misin? Yere düştüğümde köprüden kaydım sandım.', 'Komutan işaret verdi. İlk kez hepsi birden durdu.', 'Kıyıdakileri bir daha say. Benim gözlerim hâlâ bulanık.'],
  'eski-zirh': ['Rütbeni aldılar. Kapıdan çıkan çocuklar seni yine tanıdı.', 'Komutan boş sokakları okurken ben gülmemeye çalışacağım.', 'Madalyayı sana o mu taktı? Ellerindeki isi gördü mü?', 'Mührü sana verdiler. İlk emrini ben okuyabilir miyim?'],
  'tuhaf-ev': ['Üç çizgi üst üste geldi. Şu kapı hiç yerinden oynamamış!', 'Perde kımıldadı. Peşinden geliyorum.', 'Bir tabak daha koydum. Bu sefer yerimiz bol.', 'Durdu. Hâlâ dönüyormuş gibi hisseden bir ben miyim?'],
  'kemik-bekci': ['Son kelimede sustu. Yeminini unutmuş olabilir mi?', 'Taştaki tozu siliyor. Orada senin adın mı yazıyor?', 'Hâlâ anlatıyor. Sessiz bas da sonunu kendisi dinlesin.', 'Geçtik. Yine de cebindeki küçük şeyleri bir say.'],
  'karanlik-teklif': ['Öyle olsun. Bundan sonra duyacağın tek ses kendi sesin.', 'Şu son cümleyi bir kez daha okuyacağım. Virgülün yeri değişmiş.', 'Adımı yüksek sesle okuma. Lütfen.', 'Gün ağardı. Şimdi ikimiz de verdiğimiz sözü hatırlayalım.'],
  'kuzey-kalesi': ['Kapıyı açık bırakmışsın. İlk dilekçeyi ben getirdim.', 'Şehir arkanda kaldı. Şimdi hangi yola sapıyoruz?', 'İlanı gördüm. O masada bana da bir sandalye ayır.', 'İlk çekmecede ne bulduk biliyor musun? Yola çıktığımız günün kaydını.'],
};

const HATIRA = {
  'gece-sarayi': ['han-kuryesi', ['Handa emir soran sendin.', 'Handaki tabureyi hatırladın mı?', 'Komutanın eski dostu da buradaymış.', 'O gece beni götüren muhafız burada.']],
  'dar-gecit-savasi': ['seytan-gecidi', ['Kapıda saydığın rünleri hatırla.', 'O sütunu oynattığın gibi beni de kaldırabilir misin?', 'Hâlâ menteşenin sesini duyuyorum.', 'Kapıda hissettiğin büyü yine burada.']],
  'tuhaf-ev': ['antik-vadi', ['Son ekmeğimizi bölüşmüştük ya…', 'Keşke burada da kırlangıçlar olsa.', 'Vadideki sunağı hatırlıyor musun?', 'O mührü yanında mı getirdin?']],
  'kemik-bekci': ['gece-nobeti', ['O izciye uzattığın eli hatırlıyorum.', 'O gece karda bir iz bulmuştun.', 'O nöbette herkesi uyandırmıştın.', 'İzcinin haritası burayı gösteriyor mu?']],
};

export function ilkSoz(id, onceki) {
  const baslangic = REPLIKLER[id][2];
  const ani = HATIRA[id];
  const hatirlat = ani && ani[1][onceki(ani[0])];
  return hatirlat ? hatirlat + ' ' + baslangic : baslangic;
}
