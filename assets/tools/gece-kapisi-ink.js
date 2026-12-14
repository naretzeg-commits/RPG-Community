// "Gece Kapısı" — No, I'm Not a Human × Disco Elysium × Pentiment × Papers, Please çizgisinde
// her oyunda taklitçilerin rastgele dağıldığı (6 farklı gece, 4 kapı, 4 son) Inkle Ink (inkjs) gerilim oyunu.

export const GECE_KOMBINASYONLARI = [
  [true, true, false, false],
  [true, false, true, false],
  [true, false, false, true],
  [false, true, true, false],
  [false, true, false, true],
  [false, false, true, true],
];

export function rastgeleGeceSec(indeks) {
  const i = typeof indeks === 'number'
    ? ((indeks % GECE_KOMBINASYONLARI.length) + GECE_KOMBINASYONLARI.length) % GECE_KOMBINASYONLARI.length
    : Math.floor(Math.random() * GECE_KOMBINASYONLARI.length);
  const [selim, zubeyde, bekir, yusuf] = GECE_KOMBINASYONLARI[i];
  return { indeks: i, selim, zubeyde, bekir, yusuf };
}

export const GECE_KAPISI_INK = `
VAR vakit = 1
VAR dikkat = 2
VAR selim_taklit = false
VAR zubeyde_taklit = true
VAR bekir_taklit = false
VAR yusuf_taklit = true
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
Kapının sürgüsü senin elinde. Şafağa dört vakit var — ve bu gece dışarıdaki yüzlerden ikisi gerçek değil.
#SES:ESKİ BİLGİ [Başarılı]: Hiçbir yüzü ezbere yargılama. Göz bebeği, buğu, el ısısı, gölge ve kapıdan uzatılan kâğıt — taklitçi her şeyi kopyalar ama hepsini aynı anda tutamaz.
#SES:İÇGÜDÜ [Başarısız]: Kapıya gelenleri geri çevirirsen sabaha donarak ölürler. Biraz merhamet göster.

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
{selim_taklit:
  "Aç kurban olayım! Kervan geçitte dağıldı. ~~Bedenim~~ Defterim donmadan içeri girmem gerek!"
  #SES:ŞÜPHE [Başarılı]: Dilinden kaçan kelime sıradan bir hırsız telaşı değil. Gözünü ve nefesini kontrol et.
- else:
  "Aç kurban olayım! Kervan geçitte dağıldı. ~~Çaldığım~~ Teslim etmem gereken defter donmadan içeri girmem gerek!"
  #SES:ŞÜPHE [Başarılı]: Az önce dilinden kaçan kelimeyi duydun. Bir şey saklıyor — ama sakladığı şey insan işi mi, başka bir şey mi?
}
-> kapi_1_secim

=== kapi_1_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {selim_taklit:
    Kandili kaldırdığında göz bebekleri hiç küçülmedi. İki siyah cam bilye gibi alevi yutuyor; rüzgâra rağmen bir kez bile kırpmadı.
    #SES:ESKİ BİLGİ [Başarılı]: Işıktan kaçmayan göz canlı bir bedene ait değildir.
  - else:
    Göz bebekleri kandilin alevini görünce hızla küçüldü. Göz akları rüzgârdan kıpkırmızı ve yaşlı.
    #SES:ESKİ BİLGİ [Başarılı]: Işığa tepki veren göz ve rüzgâr yaşı... Bu belirtiler canlı bir bedene aittir.
  }
  -> kapi_1_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  {selim_taklit:
    Parmakları eldivensiz ama soğuktan tek bir kızarıklık yok. Tırnakları balmumu gibi soluk; keseyi tutuşu neredeyse kaskatı.
    #SES:ŞÜPHE [Başarılı]: Bu ayazda kanı dolaşan bir el böyle bembeyaz kalmaz.
  - else:
    Parmakları soğuktan morarmış, tırnak dipleri kırık. Kesesinin ağzını telaşla sıkmış; başparmağında taze kırmızı mühür mumu var.
    #SES:ŞÜPHE [Başarılı]: Kesinlikle hırsız. Ama kanı hâlâ soğuktan morarıyor.
  }
  -> kapi_1_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  {selim_taklit:
    Hızlı hızlı yalvarıyor, omuzları titriyor — ama soğuk havada dudaklarından tek bir damla beyaz buğu çıkmıyor.
    #SES:ESKİ BİLGİ [Başarılı]: Titremeyi taklit edebilir, ama sıcak olmayan ciğer buğu vermez.
  - else:
    Her sözünde ağzından yoğun beyaz buğu çıkıyor; dişleri istemsizce birbirine vuruyor.
    #SES:VİCDAN [Başarılı]: Yalan söylüyor olabilir ama gerçekten donuyor.
  }
  -> kapi_1_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {selim_taklit:
    Kandili sağa kaydırdın — ama eşikteki gölgesi bir an geç tepki verdi ve omuz hizası kendisinden bir karış daha uzun düştü.
  - else:
    Tek bir titrek gölge, kandil aleviyle birebir aynı yöne düşüyor. Çizmelerinin kenarında eriyen ıslak kar birikmiş.
  }
  -> kapi_1_secim
* [Sürgüyü çek — Selim'i içeri al]
  ~ selim_iceride = true
  {selim_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    İçeri süzüldü. Ocağa yaklaşmadı; ateşten uzak, karanlık bir tabureye oturdu ve kesesini dizinin üstünde hiç kıpırdatmadan tuttu.
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    Selim eşikten atlayıp ocağın dibine çöktü. Kesesini göğsüne bastırıp sana minnetle ama tedirgin baktı.
  }
  -> kapi_2
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  {selim_taklit:
    Yumruklar bıçak gibi kesildi. Kapının arkasından bir an için iki sesin üst üste bindiği alçak bir gülüş duyuldu, sonra tipi her şeyi yuttu.
    #SES:ESKİ BİLGİ [Başarılı]: Doğru kapıyı kilitledin.
  - else:
    "Dur! Dışarıda bir şey var, beni burada bırakma!" yumrukları birkaç saniye daha tahtayı dövdü, sonra tipi sesini yuttu.
    #SES:VİCDAN [Başarılı]: Yalan söyleyen bir insanı ölüme gönderdin. Ya da kendini korudun.
  }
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
Bir saat sonra kapı vurulmadı — yavaşça tırmalandı. Aralıktan şalına sarınmış yaşlıca bir kadın yüzü belirdi.
{zubeyde_taklit:
  "Evladım, aşağı köyde doğum vardı. ~~Dört~~ Üç canlı bıraktım, fırtınada yolumu şaşırdım. Bir tas sıcak suyun var mı?"
  {selim_iceride and not selim_taklit: Ocağın başındaki Selim birden sustu; kadının sesini duyunca sırtı dikleşti.}
  #SES:İÇGÜDÜ [Başarısız]: Ne kadar sakin ve anaç bir ses. Böyle bir gecede bir ebeyi dışarıda bırakmak delilik olur.
- else:
  "Evladım, üst yaylada doğum vardı, iki saat tipiyle boğuştum. ~~Yetişemedim~~ Çocuk sağlıklı ama dizlerim tutmuyor, bir tas sıcak suyun var mı?"
  {selim_iceride and selim_taklit: Köşedeki Selim başını çevirip kadına uzun uzun baktı, ama ağzını açmadı.}
  #SES:VİCDAN [Başarılı]: Yorgun ve kırık bir ses. Yine de bu gecede kimseye bakmadan kapı açılmaz.
}
-> kapi_2_secim

=== kapi_2_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {zubeyde_taklit:
    Kandili yüzüne yaklaştırdın. Göz bebekleri hiç küçülmedi — koyu, derin iki kuyu gibi alevi içine çekiyor. Ve hiç kırpmadı.
    #SES:ŞÜPHE [Başarılı]: Işıktan kaçmayan göz insan gözü değildir.
  - else:
    Kandil ışığı vurunca gözlerini kısıp elini siper etti. Kirpiklerinin ucunda eriyen kırağı damlaları parlıyor.
    #SES:ESKİ BİLGİ [Başarılı]: Işıktan irkilen canlı gözler ve gerçek yorgunluk.
  }
  -> kapi_2_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  {zubeyde_taklit:
    Eldivensiz. Dışarısı kemik donduran ayaz ama parmak uçları ne kızarmış ne morarmış — balmumu gibi pürüzsüz ve hareketsiz.
  - else:
    Eklemleri soğuktan şişmiş, avucunda kurumuş doğum bezi ve sıcak su çantası izi var. Elleri istemsizce titriyor.
  }
  -> kapi_2_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  {zubeyde_taklit:
    Yumuşak, kusursuz bir Türkçe ile konuşuyor. Ama soğuk havada dudaklarından tek bir damla buğu çıkmıyor.
    #SES:ESKİ BİLGİ [Başarılı]: Sıcak olmayan ciğer buğu vermez. Karşındaki şey yalnızca kelimeleri giyinmiş.
  - else:
    Hırıltılı, kesik kesik nefes alıyor; her öksürüğünde beyaz buhar şalının üstüne siniyor.
  }
  -> kapi_2_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {zubeyde_taklit:
    Eteğinin ucunda hiç kar yok. Sanki fırtınanın içinden yürüyerek değil, eşikte belirerek gelmiş.
  - else:
    Şalının ve eteğinin altı dizine kadar donmuş karla ağırlaşmış; gölgesi kandille birlikte titriyor.
  }
  -> kapi_2_secim
* [Sürgüyü çek — Zübeyde'yi içeri al]
  ~ zubeyde_iceride = true
  {zubeyde_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    İçeri süzüldü. Ayak sesi tahtada neredeyse hiç çıkmadı. Ocağa yaklaşmadı; köşedeki karanlık masaya oturdu.
    {selim_iceride and not selim_taklit: Selim'in alnında soğuk ter birikti. "Bunun nefesi..." diye fısıldadı ama cümlesini bitiremedi.}
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    Zübeyde dua ederek eşikten geçti, donmuş şalını sıyırıp ocağın sıcağına uzandı.
    {selim_iceride and selim_taklit: Köşedeki Selim'e bakınca kaşları çatıldı: "Bu adam neden ateşe hiç yaklaşmıyor?"}
  }
  -> kapi_3
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  {zubeyde_taklit:
    Gülümsemesi bir milim bile bozulmadı. "Peki evladım," dedi. Sesi bir an için hancının sesine kaydı, sonra karanlıkta eridi.
    #SES:ESKİ BİLGİ [Başarılı]: Doğru kapıyı kilitledin.
  - else:
    "Allah affetsin evladım..." diye fısıldadı; bastonunun karda sürüklenen sesi birkaç adım sonra tipide kayboldu.
    #SES:VİCDAN [Başarılı]: Yaşlı bir kadını ayazda bıraktın.
  }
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
{zubeyde_iceride and zubeyde_taklit and selim_iceride and not selim_taklit: Ocağın kenarına döndüğünde Selim'in taburesi boş. Yerde yalnızca kırmızı mühürlü kesesi kalmış. Köşedeki Zübeyde hâlâ gülümsüyor.}
{selim_iceride and selim_taklit and zubeyde_iceride and not zubeyde_taklit: Ocağın başında Zübeyde'nin şalı yere düşmüş, kendisi yok. Köşedeki Selim başını hiç çevirmeden sana bakıyor.}
Kapı neredeyse menteşesinden sökülecek gibi vuruldu. Aralıktaki iri yarı adamın kolunda yırtık, eldiveninde koyu bir leke var.
{bekir_taklit:
  "Aç! Kurt değil bunlar, iki ayak üstünde yürüyorlar! ~~Avım~~ Fişeğim bitmeden içeri girmem gerek!"
  #SES:ŞÜPHE [Başarılı]: Tüfeği omzunda ama sesi fazlasıyla pürüzsüz, sanki bir korkuyu ezberden okuyor.
- else:
  "Aç! Kurt değil bunlar, iki ayak üstünde yürüyorlar! Tüfeğimde tek fişek kaldı!"
  #SES:İÇGÜDÜ [Başarısız]: Üstü başı kan içinde ve silahlı. İçeri alırsan ilk seni vurur.
}
-> kapi_3_secim

=== kapi_3_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {bekir_taklit:
    Büyük, iri gözleri sana kilitlenmiş — ama arkasındaki karanlığa bir kez bile dönüp bakmıyor. Sanki dışarıdaki şeyden korkmuyor.
    #SES:ŞÜPHE [Başarılı]: Peşinde canavar olan bir adam arkasına bakmadan durabilir mi?
  - else:
    Öfkeli, kan çanağına dönmüş ama tamamen odaklanmış insan gözleri. Arkasındaki karanlığa her iki saniyede bir dönüp bakıyor.
  }
  -> kapi_3_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  {bekir_taklit:
    Kolundaki yırtığın kenarı koyu ve kurumuş — ama kan değil, soğuk katran gibi hareketsiz ve hiç tütmüyor.
    #SES:ESKİ BİLGİ [Başarılı]: Taze yara soğukta tüter. Bu yara boyanmış bir taklit.
  - else:
    Kolundaki yara taze; kanı sıcak ve koyu kırmızı, soğukta hafifçe tütüyor.
    #SES:ESKİ BİLGİ [Başarılı]: Taze kanı tüten şey taklitçi olamaz. Gerçekten yaralı bir insan.
  }
  -> kapi_3_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  {bekir_taklit:
    Bağırıyor ama göğsü neredeyse hiç inip kalkmıyor; dudaklarından soğuğa karışan hiçbir buhar yok.
  - else:
    Körük gibi soluyor; her nefesinde beyaz buhar yüzüne çarpıyor.
  }
  -> kapi_3_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {bekir_taklit:
    Çizmelerinin altı kupkuru; arkasındaki karda ne ayak izi ne de kan damlası uzanıyor.
  - else:
    Çizmeleri dizine kadar ıslak karla kaplı. Karda arkasından uzun, düzensiz kan damlaları uzanıyor.
  }
  -> kapi_3_secim
* [Sürgüyü çek — Bekir'i içeri al]
  ~ bekir_iceride = true
  {bekir_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    İçeri girdi, tüfeği kapının arkasına bıraktı. Horozun boş olduğunu fark ettin — ama onun yüzü hâlâ taş gibi sakindi.
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    Bekir içeri dalıp omuzunu kapıya yasladı, fişeği kontrol etti.
    {taklitci_sayisi >= 1: Gözleri köşedeki sessiz gölgeye kilitlendi. Tüfeğin namlusu ağır ağır ona döndü. "Bunun nefesi buğu vermiyor," diye hırladı.}
  }
  -> kapi_4
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  {bekir_taklit:
    Kapıya tekme atmadı. Sadece namlunun soğuk ucuyla tahtaya üç kez vurdu, sonra karanlığın içine doğru yürüyüp kayboldu.
    #SES:ESKİ BİLGİ [Başarılı]: Gerçek bir avcı değildi.
  - else:
    Bekir kapıya tekme attı, küfretti, sonra karanlıkta tek bir el tüfek sesi patladı. Ardından derin bir sessizlik çöktü.
  }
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
Şafağa dakikalar kala kapıdan tanıdık bir ıslık yükseldi — hancının çırağı Yusuf'un üç notalı ıslığı.
{yusuf_taklit:
  Ama son nota hep aynı yerden, mekanik biçimde tekrarlanıyor.
  "Usta... üşüdüm. ~~Kapıyı~~ Sürgüyü açar mısın? Odunlukta kaldım."
  #SES:VİCDAN [Başarılı]: Çocuk sesi... Ama hancı akşam odunluğa inmişti, Yusuf değil.
- else:
  Islık ikinci notada kesildi, ardından hıçkırıkla karışık bir öksürük geldi.
  "Usta! Tuz çuvalını kasabadan getirdim ama köprüde yol kesildi, hancı nerede? ~~Korkuyorum~~ Parmaklarımı hissetmiyorum!"
  #SES:ŞÜPHE [Başarılı]: Şafağa ramak kala gelen son kapı... Gerçekten çırak mı, yoksa son tuzak mı?
}
-> kapi_4_secim

=== kapi_4_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {yusuf_taklit:
    Gözleri fazla büyük, fazla sabit. Sana bakarken ağzı gülümsüyor ama göz kapakları hiç oynamıyor.
  - else:
    Gözleri kıpkırmızı, yanaklarında donmuş gözyaşı izi var. Kandil ışığında irkilip başını çevirdi.
  }
  -> kapi_4_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  {yusuf_taklit:
    Elinde hancının kiler anahtarını tutuyor. Ama parmakları olması gerekenden bir boğum daha uzun.
    #SES:ŞÜPHE [Başarılı]: O Yusuf değil. Yusuf'un sesini giymiş bir şey.
  - else:
    Küçük, soğuktan çatlamış çocuk elleri; avucunda kasaba tüccarının ıslak tuz çuvalı ipi iz bırakmış.
    #SES:ESKİ BİLGİ [Başarılı]: Gerçekten yoldan dönmüş, donmak üzere olan bir çocuk.
  }
  -> kapi_4_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  {yusuf_taklit:
    Konuşurken göğsü hiç inip kalkmıyor. Ses sanki boğazından değil, kapının aralığından geliyor.
  - else:
    Ağlarken burnunu çekiyor, her nefesinde yüzüne sıcak beyaz buhar vuruyor.
  }
  -> kapi_4_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {yusuf_taklit:
    Kandilin ışığında gölgesi eşikte ikiye bölünüyor — biri küçük bir çocuk, öteki tavanı aşan ince bir karaltı.
  - else:
    Küçük, titrek bir çocuk gölgesi; sırtındaki yarım tuz çuvalının köşesi karla kaplı.
  }
  -> kapi_4_secim
* [Sürgüyü çek — Yusuf'u içeri al]
  ~ yusuf_iceride = true
  {yusuf_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    Sürgü açılır açılmaz kandil söndü.
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    Yusuf ağlayarak içeri atıldı, tuz çuvalını yere bırakıp ocağın önüne kapandı.
  }
  -> safak
* [Sürgüyü it — Kapıyı kilitle ve şafağı bekle]
  #FOLEY:kapiKapat
  {yusuf_taklit:
    Dışarıdaki ses bir saniye içinde üç ayrı insanın sesiyle aynı cümleyi tekrarladı. Sonra uzaklaştı.
  - else:
    "Usta... lütfen..." diyen ince ses birkaç saniye daha kapıyı tırmaladı, sonra seher ayazında tamamen sustu.
  }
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
    {selim_iceride and not selim_taklit: Selim utana sıkıla lonca kesesini masaya bıraktı; "Hayatımı kurtardın."}
    {zubeyde_iceride and not zubeyde_taklit: Zübeyde sıcak su tasını iki eliyle kavrayıp sana başıyla selam verdi."}
    {bekir_iceride and not bekir_taklit: Bekir tüfeğini omzuna astı; "İyi gözlerin var. Bir dahaki kış bu geçidi yalnız tutma."}
    {yusuf_iceride and not yusuf_taklit: Yusuf ocağın başında uyuyakalmış; nefes alıp verişi sakin ve gerçek.}
    Doğru gözlemlerle insanları içeri aldın, taklitçileri eşikte tuttun.
  - taklitci_sayisi == 0 and insan_sayisi == 0:
    #SON:Boş Ocak
    Gün doğdu. Hayattasın. Hanın içinde yalnızca senin nefesin var.
    Kapıyı açtığında karda donmuş iki insan izi görüyorsun — ve onların çok ötesinde, güneşe rağmen erimeyen iki uzun gölge. Hayatta kaldın, ama bedelini dışarıdakiler ödedi.
  - taklitci_sayisi == 1 and bekir_iceride and not bekir_taklit and not (yusuf_iceride and yusuf_taklit):
    #SON:Kanlı Eşik
    Geceyarısını az geçe tek bir tüfek sesi duvarları sarstı. Şafakta Bekir omzunu tutarak ocağın başında oturuyor; köşedeki masada ise yalnızca ıslak bir kül yığını var.
    Yanlış bir kapıyı açtın, ama gerçek avcıyı içeri aldığın için sabahı gördün.
  - else:
    #SON:İçerideki Ses
    Şafak söktü. Ocağın başındaki ateş soğumuş. Kapı içeriden kilitli.
    Bir sonraki gece geçitten bir yolcu kapıyı çaldığında, içeriden tam olarak senin sesinle "Açıyorum, üşümüşsündür..." diyen bir yanıt yükseldi.
}
-> END
`;

// Papers, Please × Case of the Golden Idol: her ziyaretçinin o gece insan/taklitçi olmasına göre
// değişen fiziksel belgeleri, tıklanabilir ipucu satırları ve çelişki/doğrulama tepkileri.
export const GECE_KAPISI_BELGELER = {
  1: {
    karakter: 'selim',
    ad: 'Kervan Kâtibi Selim',
    gerilim: { insan: 0.3, taklit: 0.7 },
    insan: {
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
    taklit: {
      baslik: 'Donmuş Lonca Tezkeresi',
      alt: 'Kervan Kâtibi Selim · Kâğıt buz gibi ama mürekkebi dağılmamış',
      satirlar: [
        { id: 'st1', metin: 'Taşıyıcı: Kervan Kâtibi Selim — Kuzey Geçidi Kolu.', celiski: false },
        { id: 'st2', metin: 'Arka yüz notu: "Kâtip Selim üç gün önce kar fırtınasında geçitte donarak can verdi."', celiski: true },
        { id: 'st3', metin: 'Kâğıdın üstünde tek bir parmak nemi veya kar damlası yok.', celiski: false },
      ],
      celiskiButon: 'Çelişkiyi Yüzüne Vur: "Selim üç gün önce geçitte öldü!"',
      celiskiSonuc: 'Selim’in titremesi aniden durdu. Boynu doğal olmayan bir açıyla eğildi: "Öyle mi... Demek defterin son sayfasını okumamışım."',
      icSes: 'ESKİ BİLGİ [Başarılı]: Kesin kanıt. Kapıdaki şey Selim değil — onun sesini giyinmiş bir taklitçi.',
      korku: true,
    },
  },
  2: {
    karakter: 'zubeyde',
    ad: 'Ebe Zübeyde',
    gerilim: { insan: 0.35, taklit: 0.74 },
    insan: {
      baslik: 'Üst Yayla Ebelik Çantası Pusulası',
      alt: 'Ebe Zübeyde · Kar suyundan ıslanmış, kenarı isli',
      satirlar: [
        { id: 'zi1', metin: 'Kayıt: Üst Yayla Kış Doğumu — 14. Gece.', celiski: false },
        { id: 'zi2', metin: 'Mühür: Yayla Muhtarı imzası taze; kâğıt kar suyu ve sıcak çay kokuyor.', celiski: true },
        { id: 'zi3', metin: 'Not: "Dönüşte han geçidinde konakla, tipi bastırdı."', celiski: false },
      ],
      celiskiButon: 'Kanıtı Deftere İşle: "Mühür taze, gerçekten üst yayladan geliyor"',
      celiskiSonuc: 'Zübeyde titreyen eliyle pusulayı geri aldı: "Söyledim ya evladım, iki saat karla boğuştum..."',
      icSes: 'VİCDAN [Başarılı]: Belgeyle sözü tutuyor. Gerçekten donmak üzere olan bir insan.',
      korku: false,
    },
    taklit: {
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
  },
  3: {
    karakter: 'bekir',
    ad: 'Avcı Bekir',
    gerilim: { insan: 0.52, taklit: 0.82 },
    insan: {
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
    taklit: {
      baslik: 'Eski Karakol Künyesi',
      alt: 'Avcı Bekir · Metal soğuk, leke kan değil katran',
      satirlar: [
        { id: 'bt1', metin: 'İsim: Avcı Bekir — Kuzey Geçidi Devriyesi.', celiski: false },
        { id: 'bt2', metin: 'Künye arkası kazıma: "12. Kış — Tüfek boşaltıldı, karakol terk edildi."', celiski: true },
        { id: 'bt3', metin: 'Üzerindeki koyu leke parmağına bulaşmıyor; donmuş katran gibi sert.', celiski: false },
      ],
      celiskiButon: 'Çelişkiyi Yüzüne Vur: "Karakol günlerdir boş, tüfeğin de boş!"',
      celiskiSonuc: 'Bekir’in öfkeli yüzü bir anda dümdüz oldu. Boş tüfeği indirip kapı pervazına uzun tırnaklarını bastırdı: "İyi baktın..."',
      icSes: 'ŞÜPHE [Başarılı]: Kesin kanıt. Gerçek Bekir değil — taklitçi.',
      korku: true,
    },
  },
  4: {
    karakter: 'yusuf',
    ad: 'Kayıp Çırak Yusuf',
    gerilim: { insan: 0.45, taklit: 0.92 },
    insan: {
      baslik: 'Kasaba Tuz Makbuzu',
      alt: 'Çırak Yusuf · Islak, köşesi donmuş çocuk el yazısı',
      satirlar: [
        { id: 'yi1', metin: 'Teslim alan: Han Çırağı Yusuf — Yarım çuval kaya tuzu.', celiski: false },
        { id: 'yi2', metin: 'Tarih: Bugün öğleden sonra · Tüccar mührü hâlâ ıslak mürekkepli.', celiski: true },
        { id: 'yi3', metin: 'Kenarda kurşun kalemle: "Ustaya söyle, köprüde tuhaf sesler var."', celiski: false },
      ],
      celiskiButon: 'Kanıtı Deftere İşle: "Makbuz bugüne ait, gerçekten kasabadan dönmüş"',
      celiskiSonuc: 'Yusuf hıçkırarak başını salladı: "Usta, hancı nerede? Dışarıda biri benim sesimle ıslık çalıyordu..."',
      icSes: 'VİCDAN [Başarılı]: Gerçek çırak. Dışarıda bırakırsan seher ayazında donar.',
      korku: false,
    },
    taklit: {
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
  },
};
