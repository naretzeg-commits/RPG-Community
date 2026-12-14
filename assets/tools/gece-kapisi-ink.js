// "Gece Kapısı" — No, I'm Not a Human × Disco Elysium × Pentiment çizgisinde
// sıfırdan Inkle Ink (inkjs) diliyle yazılmış 4 kapılık, 4 sonlu interaktif gerilim oyunu.

export const GECE_KAPISI_INK = `
VAR vakit = 1
VAR dikkat = 2
VAR selim_iceride = false
VAR zubeyde_iceride = false
VAR bekir_iceride = false
VAR yusuf_iceride = false
VAR taklitci_sayisi = 0
VAR insan_sayisi = 0
VAR b_goz = false
VAR b_el = false
VAR b_nefes = false
VAR b_golge = false

-> baslangic

=== baslangic ===
#SAHNE:ocak
#PORTRE:85
#ATMOSFER:mesale
#FOLEY:gicirti
Dağ geçidindeki son handasın. Dışarıda tipi çatı kirişlerini inleterek esiyor. Hancı akşamüstü odunluğa indi, bir daha dönmedi.
Kapının sürgüsü senin elinde. Şafağa dört vakit var.
#SES:ESKİ BİLGİ [Başarılı]: Bu geçitte kış gecesi kapıyı çalan herkes soğuktan kaçmaz. Bazıları sadece içeri girmek için bir ses ödünç alır.
#SES:İÇGÜDÜ [Başarısız]: Sadece fırtına. Kapıya gelen yolcuları geri çevirirsen sabaha donarak ölürler.

* [Kandili kaldırıp ilk kapıya yaklaş] -> kapi_1

=== kapi_1 ===
~ vakit = 1
~ dikkat = 2
~ b_goz = false
~ b_el = false
~ b_nefes = false
~ b_golge = false
#SAHNE:ocak
#PORTRE:68
#ATMOSFER:kar
#FOLEY:kapiKapat
#BASLIK:1. Vakit · Geceyarısı — Kervan Kâtibi Selim
Kapıya üç sert yumruk indi. Aralıkta nefesi kesilmiş, kaşları kırağı tutmuş bir adam duruyor. Boynunda lonca kesesi sallanıyor.
"Aç kurban olayım! Kervan geçitte dağıldı. ~~Çaldığım~~ Teslim etmem gereken defter donmadan içeri girmem gerek!"
#SES:ŞÜPHE [Başarılı]: Az önce dilinden kaçan kelimeyi duydun. Bir şey saklıyor — ama sakladığı şey insan işi mi, başka bir şey mi?
-> kapi_1_secim

=== kapi_1_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  Göz bebekleri kandilin alevini görünce hızla küçüldü. Göz akları rüzgârdan kıpkırmızı ve yaşlı.
  #SES:ESKİ BİLGİ [Başarılı]: Işığa tepki veren göz ve rüzgâr yaşı... Bu belirtiler canlı bir bedene aittir.
  -> kapi_1_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  Parmakları soğuktan morarmış, tırnak dipleri kırık. Kesesinin ağzını telaşla sıkmış; başparmağında taze kırmızı mühür mumu var.
  #SES:ŞÜPHE [Başarılı]: Kesinlikle hırsız. Ama kanı hâlâ soğuktan morarıyor.
  -> kapi_1_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  Her sözünde ağzından yoğun beyaz buğu çıkıyor; dişleri istemsizce birbirine vuruyor.
  #SES:VİCDAN [Başarılı]: Yalan söylüyor olabilir ama gerçekten donuyor.
  -> kapi_1_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  Tek bir titrek gölge, kandil aleviyle birebir aynı yöne düşüyor. Çizmelerinin kenarında eriyen ıslak kar birikmiş.
  -> kapi_1_secim
* [Sürgüyü çek — Selim'i içeri al]
  ~ selim_iceride = true
  ~ insan_sayisi = insan_sayisi + 1
  #FOLEY:kapiAc
  Selim eşikten atlayıp ocağın dibine çöktü. Kesesini göğsüne bastırıp sana minnetle ama tedirgin baktı.
  -> kapi_2
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  "Dur! Dışarıda bir şey var, beni burada bırakma!" yumrukları birkaç saniye daha tahtayı dövdü, sonra tipi sesini yuttu.
  #SES:VİCDAN [Başarılı]: Yalan söyleyen bir insanı ölüme gönderdin. Ya da kendini korudun.
  -> kapi_2

=== kapi_2 ===
~ vakit = 2
~ dikkat = 2
~ b_goz = false
~ b_el = false
~ b_nefes = false
~ b_golge = false
#SAHNE:ocak
#PORTRE:15
#ATMOSFER:kar
#FOLEY:gicirti
#BASLIK:2. Vakit · Ayaz — Ebe Zübeyde
Bir saat sonra kapı vurulmadı — yavaşça tırmalandı. Aralıktan sıcak gülümseyen, şalına sarınmış bir kadın yüzü belirdi.
"Evladım, aşağı köyde doğum vardı. ~~Dört~~ Üç canlı bıraktım, fırtınada yolumu şaşırdım. Bir tas sıcak suyun var mı?"
{selim_iceride: Ocağın başındaki Selim birden sustu; kadının sesini duyunca sırtı dikleşti.}
#SES:İÇGÜDÜ [Başarısız]: Ne kadar sakin ve anaç bir ses. Böyle bir gecede bir ebeyi dışarıda bırakmak delilik olur.
-> kapi_2_secim

=== kapi_2_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  Kandili yüzüne yaklaştırdın. Göz bebekleri hiç küçülmedi — koyu, derin iki kuyu gibi alevi içine çekiyor. Ve hiç kırpmadı.
  #SES:ŞÜPHE [Başarılı]: Işıktan kaçmayan göz insan gözü değildir.
  -> kapi_2_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  Eldivensiz. Dışarısı kemik donduran ayaz ama parmak uçları ne kızarmış ne morarmış — balmumu gibi pürüzsüz ve hareketsiz.
  -> kapi_2_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  Yumuşak, kusursuz bir Türkçe ile konuşuyor. Ama soğuk havada dudaklarından tek bir damla buğu çıkmıyor.
  #SES:ESKİ BİLGİ [Başarılı]: Sıcak olmayan ciğer buğu vermez. Karşındaki şey yalnızca kelimeleri giyinmiş.
  -> kapi_2_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  Eteğinin ucunda hiç kar yok. Sanki fırtınanın içinden yürüyerek değil, eşikte belirerek gelmiş.
  -> kapi_2_secim
* [Sürgüyü çek — Zübeyde'yi içeri al]
  ~ zubeyde_iceride = true
  ~ taklitci_sayisi = taklitci_sayisi + 1
  #FOLEY:kapiAc
  İçeri süzüldü. Ayak sesi tahtada neredeyse hiç çıkmadı. Ocağa yaklaşmadı; köşedeki karanlık masaya oturdu.
  {selim_iceride: Selim'in alnında soğuk ter birikti. "Bunun nefesi..." diye fısıldadı ama cümlesini bitiremedi.}
  -> kapi_3
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  Gülümsemesi bir milim bile bozulmadı. "Peki evladım," dedi. Sesi bir an için hancının sesine kaydı, sonra karanlıkta eridi.
  #SES:ESKİ BİLGİ [Başarılı]: Doğru kapıyı kilitledin.
  -> kapi_3

=== kapi_3 ===
~ vakit = 3
~ dikkat = 2
~ b_goz = false
~ b_el = false
~ b_nefes = false
~ b_golge = false
#SAHNE:ocak
#PORTRE:130
#ATMOSFER:mesale
#FOLEY:darbe
#BASLIK:3. Vakit · Karanlık Orta — Avcı Bekir
{zubeyde_iceride and selim_iceride: Ocağın kenarına döndüğünde Selim'in taburesi boş. Yerde yalnızca kırmızı mühürlü kesesi kalmış. Köşedeki Zübeyde hâlâ gülümsüyor.}
Kapı neredeyse menteşesinden sökülecek gibi vuruldu. Aralıktaki iri yarı adamın kolunda yırtık, eldiveninde koyu kan var.
"Aç! Kurt değil bunlar, iki ayak üstünde yürüyorlar! Tüfeğimde tek fişek kaldı!"
#SES:İÇGÜDÜ [Başarısız]: Üstü başı kan içinde ve silahlı. İçeri alırsan ilk seni vurur.
-> kapi_3_secim

=== kapi_3_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  Öfkeli, kan çanağına dönmüş ama tamamen odaklanmış insan gözleri. Arkasındaki karanlığa her iki saniyede bir dönüp bakıyor.
  -> kapi_3_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  Kolundaki yara taze; kanı sıcak ve koyu kırmızı, soğukta hafifçe tütüyor.
  #SES:ESKİ BİLGİ [Başarılı]: Taze kanı tüten şey taklitçi olamaz. Gerçekten yaralı bir insan.
  -> kapi_3_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  Körük gibi soluyor; her nefesinde beyaz buhar yüzüne çarpıyor.
  -> kapi_3_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  Çizmeleri dizine kadar ıslak karla kaplı. Karda arkasından uzun, düzensiz kan damlaları uzanıyor.
  -> kapi_3_secim
* [Sürgüyü çek — Bekir'i içeri al]
  ~ bekir_iceride = true
  ~ insan_sayisi = insan_sayisi + 1
  #FOLEY:kapiAc
  Bekir içeri dalıp omuzunu kapıya yasladı, fişeği kontrol etti.
  {zubeyde_iceride: Gözleri köşedeki Zübeyde'ye kilitlendi. Tüfeğin namlusu ağır ağır ona döndü. "Bu kadın... buğu vermiyor," diye hırladı.}
  -> kapi_4
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  Bekir kapıya tekme attı, küfretti, sonra karanlıkta tek bir el tüfek sesi patladı. Ardından derin bir sessizlik çöktü.
  -> kapi_4

=== kapi_4 ===
~ vakit = 4
~ dikkat = 2
~ b_goz = false
~ b_el = false
~ b_nefes = false
~ b_golge = false
#SAHNE:ocak
#PORTRE:99
#ATMOSFER:sis
#FOLEY:gicirti
#BASLIK:4. Vakit · Seher — Kayıp Çırak Yusuf
Şafağa dakikalar kala kapıdan tanıdık bir ıslık yükseldi — hancının çırağı Yusuf'un üç notalı ıslığı. Ama son nota hep aynı yerden tekrarlanıyor.
"Usta... üşüdüm. ~~Kapıyı~~ Sürgüyü açar mısın? Odunlukta kaldım."
#SES:VİCDAN [Başarılı]: Çocuk sesi... Ama hancı akşam odunluğa inmişti, Yusuf değil.
-> kapi_4_secim

=== kapi_4_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  Gözleri fazla büyük, fazla sabit. Sana bakarken ağzı gülümsüyor ama göz kapakları hiç oynamıyor.
  -> kapi_4_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  Elinde hancının kiler anahtarını tutuyor. Ama parmakları olması gerekenden bir boğum daha uzun.
  #SES:ŞÜPHE [Başarılı]: O Yusuf değil. Yusuf'un sesini giymiş bir şey.
  -> kapi_4_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  Konuşurken göğsü hiç inip kalkmıyor. Ses sanki boğazından değil, kapının aralığından geliyor.
  -> kapi_4_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  Kandilin ışığında gölgesi eşikte ikiye bölünüyor — biri küçük bir çocuk, öteki tavanı aşan ince bir karaltı.
  -> kapi_4_secim
* [Sürgüyü çek — Yusuf'u içeri al]
  ~ yusuf_iceride = true
  ~ taklitci_sayisi = taklitci_sayisi + 1
  #FOLEY:kapiAc
  Sürgü açılır açılmaz kandil söndü.
  -> safak
* [Sürgüyü it — Kapıyı kilitle ve şafağı bekle]
  #FOLEY:kapiKapat
  Dışarıdaki ses bir saniye içinde üç ayrı insanın sesiyle aynı cümleyi tekrarladı. Sonra uzaklaştı.
  -> safak

=== safak ===
#SAHNE:ocak
#ATMOSFER:safak
#FOLEY:darbe
#BASLIK:Şafak Söküyor
{
  - taklitci_sayisi == 0 and insan_sayisi >= 1:
    #SON:Şafak Tanığı
    Pencereden gri bir gün ışığı sızdı. Ocak hâlâ tütüyor.
    {selim_iceride: Selim utana sıkıla lonca kesesini masaya bıraktı; "Hayatımı kurtardın."}
    {bekir_iceride: Bekir tüfeğini omzuna astı; "İyi gözlerin var. Bir dahaki kış bu geçidi yalnız tutma."}
    Doğru gözlemlerle insanları içeri aldın, taklitçileri eşikte tuttun.
  - taklitci_sayisi == 0 and insan_sayisi == 0:
    #SON:Boş Ocak
    Gün doğdu. Hayattasın. Hanın içinde yalnızca senin nefesin var.
    Kapıyı açtığında karda donmuş iki insan izi görüyorsun — ve onların çok ötesinde, güneşe rağmen erimeyen uzun bir gölge. Hayatta kaldın, ama bedelini dışarıdakiler ödedi.
  - taklitci_sayisi >= 1 and bekir_iceride and not yusuf_iceride:
    #SON:Kanlı Eşik
    Geceyarısını az geçe tek bir tüfek sesi duvarları sarstı. Şafakta Bekir omzunu tutarak ocağın başında oturuyor; köşedeki masada ise yalnızca ıslak bir kül yığını var.
    Yanlış kapıyı açtın, ama doğru yolcuyu içeri aldığın için sabahı gördün.
  - else:
    #SON:İçerideki Ses
    Şafak söktü. Ocağın başındaki ateş soğumuş. Kapı içeriden kilitli.
    Bir sonraki gece geçitten bir yolcu kapıyı çaldığında, içeriden tam olarak senin sesinle "Açıyorum, üşümüşsündür..." diyen bir yanıt yükseldi.
}
-> END
`;

// Papers, Please × Case of the Golden Idol: kapı aralığından uzatılan fiziksel belgeler,
// tıklanabilir ipucu satırları, çelişki eşleştirme ve Pentiment karakter ses/yazı profilleri.
export const GECE_KAPISI_BELGELER = {
  1: {
    karakter: 'selim',
    gerilim: 0.32,
    baslik: 'Mühürlü Lonca Tezkeresi',
    alt: 'Kervan Kâtibi Selim · Kapı aralığından uzatıldı',
    satirlar: [
      { id: 's1', metin: 'Taşıyıcı: Kervan Kâtibi Selim — Kuzey Geçidi Kolu.', celiski: false },
      { id: 's2', metin: 'Teslim mührü: KIRIK · Üstüne taze kırmızı balmumu damlatılmış.', celiski: true },
      { id: 's3', metin: 'Güzergâh: Kış bastırmadan önce defterin loncaya iadesi zorunludur.', celiski: false },
    ],
    celiskiButon: 'Çelişkiyi Yüzüne Vur: "Mühür kırık, kaçıyorsun!"',
    celiskiSonuc: 'Selim kekeledi, omuzları düştü: "Tamam! Defterde benim adım vardı, borcumu sildim... Ama yemin ederim insanım, ellerim donuyor!"',
    icSes: 'ŞÜPHE [Başarılı]: Hırsız olduğu kesinleşti. Ama korkusu ve teri sahici — insan işi bir yalan.',
    korku: false,
  },
  2: {
    karakter: 'zubeyde',
    gerilim: 0.72,
    baslik: 'Aşağı Köy Doğum Defteri',
    alt: 'Ebe Zübeyde · Şalının kıvrımından çıktı, kâğıt kupkuru',
    satirlar: [
      { id: 'z1', metin: 'Kayıt: Aşağı Köy Ebelik Defteri — Kış Dönemi.', celiski: false },
      { id: 'z2', metin: 'Son mühürlü doğum tarihi: 3 yıl önce. Köy iki kış önce boşaltıldı.', celiski: true },
      { id: 'z3', metin: 'Sayfa kenarları hiç ıslanmamış; dışarıdaki tipiden tek damla yok.', celiski: false },
    ],
    celiskiButon: 'Çelişkiyi Yüzüne Vur: "Aşağı köyde iki yıldır kimse yaşamıyor!"',
    celiskiSonuc: 'Zübeyde’nin gülümsemesi bir an bile titremese de göz bebekleri büyüdü. Sesi bir oktav kaydı: "Öyle mi... Demek kâğıdı yanlış yıldan ödünç almışım."',
    icSes: 'ESKİ BİLGİ [Başarılı]: Çelişkiyi yakaladın. Karşındaki şey insan değil — bir kopya.',
    korku: true,
  },
  3: {
    karakter: 'bekir',
    gerilim: 0.58,
    baslik: 'Yırtık Karakol Nöbet Pusulası',
    alt: 'Avcı Bekir · Kan lekeli, kenarı barut isli',
    satirlar: [
      { id: 'b1', metin: 'Nöbetçi: Avcı Bekir — Geçit Karakolu, 14. Kış Gecesi.', celiski: false },
      { id: 'b2', metin: 'Uyarı: Geçitteki izler kurt değil, iki ayaklı. Ateş etmeden yaklaştırmayın.', celiski: true },
      { id: 'b3', metin: 'Kâğıdın köşesindeki kan lekesi hâlâ ılık ve koyu kırmızı.', celiski: false },
    ],
    celiskiButon: 'Kanıtı Deftere İşle: "Pusula sözünü doğruluyor"',
    celiskiSonuc: 'Bekir başını salladı, nefesi buhar oldu: "Ben sana yalan söylemiyorum! Arkamdakiler az sonra bu kapıya da gelecek!"',
    icSes: 'İÇGÜDÜ [Başarılı]: Belgeyle sözü birebir tutuyor. Silahlı ama gerçekten insan.',
    korku: false,
  },
  4: {
    karakter: 'yusuf',
    gerilim: 0.92,
    baslik: 'Hancının Kiler Anahtarı & Kömür Notu',
    alt: 'Kapı altından itildi · Hancının el yazısı',
    satirlar: [
      { id: 'y1', metin: 'Anahtar halkası buz gibi — ama üzerinde hiç parmak izi buğusu yok.', celiski: false },
      { id: 'y2', metin: 'Hancının notu: "Yusuf’u iki gün önce kasabaya tuz almaya yolladım. Odunluğa kendim iniyorum."', celiski: true },
      { id: 'y3', metin: 'Kâğıdın altında uzun, tırnak benzeri üç paralel çizik var.', celiski: false },
    ],
    celiskiButon: 'Çelişkiyi Yüzüne Vur: "Yusuf iki gün önce kasabaya gitti!"',
    celiskiSonuc: 'Kapının dışındaki ıslık bıçak gibi kesildi. Çocuk sesi bir saniye içinde hancının kalın sesiyle üst üste bindi: "Kapıyı... açar mısın... usta..."',
    icSes: 'ŞÜPHE [Başarılı]: Kesin kanıt. Eşikten içeri alırsan şafağı göremezsin.',
    korku: true,
  },
};
