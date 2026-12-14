// "Gece Kapısı" — 8 karakter (Selim, Zübeyde, Derviş, Bekir, Kenan, Yusuf, Leyla, Hancı),
// 48 rastgele gece kombinasyonu, yanıltıcı işaretler, Ocak Odası, 2. Gece ve 5 son.

export const GECE_KOMBINASYONLARI = [
  [true, true, false, false],
  [true, false, true, false],
  [true, false, false, true],
  [false, true, true, false],
  [false, true, false, true],
  [false, false, true, true],
];

export const YANILTICI_ISARETLER = [
  { id: 'goz', ad: 'Göz Belirtisi', not: 'Hancı Duvar Notu: "Bu ayazda insanların da gözü kurur, kırpmayabilir — tek başına göze güvenme."' },
  { id: 'nefes', ad: 'Nefes Buğusu', not: 'Hancı Duvar Notu: "Taklitçiler bu gece soğuk buharı taklit edebiliyor — nefes tek başına kanıt değil."' },
  { id: 'golge', ad: 'Eşik Gölgesi', not: 'Hancı Duvar Notu: "Tipi kandili savuruyor, gölgeler bu gece şaşırtır — başka bir işaretle doğrula."' },
];

export const KARAKTER_META = {
  selim:   { vakit: 1, key: 'selim',   ad: 'Kâtip Selim',   portre: '68'  },
  zubeyde: { vakit: 2, key: 'zubeyde', ad: 'Ebe Zübeyde',   portre: '15'  },
  dervis:  { vakit: 2, key: 'zubeyde', ad: 'Kör Derviş',    portre: '116' },
  bekir:   { vakit: 3, key: 'bekir',   ad: 'Avcı Bekir',    portre: '130' },
  kenan:   { vakit: 3, key: 'bekir',   ad: 'Ulak Kenan',    portre: '134' },
  yusuf:   { vakit: 4, key: 'yusuf',   ad: 'Çırak Yusuf',   portre: '99'  },
  leyla:   { vakit: 4, key: 'yusuf',   ad: 'Gelin Leyla',   portre: '41'  },
  hanci:   { vakit: 5, key: 'hanci',   ad: 'Kayıp Hancı',   portre: '85'  },
};

export function rastgeleGeceSec(indeks, ikinciGece = false, yanilticiIdx = null, kadro = null) {
  const i = typeof indeks === 'number'
    ? ((indeks % GECE_KOMBINASYONLARI.length) + GECE_KOMBINASYONLARI.length) % GECE_KOMBINASYONLARI.length
    : Math.floor(Math.random() * GECE_KOMBINASYONLARI.length);
  const [selim, zubeyde, bekir, yusuf] = GECE_KOMBINASYONLARI[i];
  const yi = typeof yanilticiIdx === 'number'
    ? ((yanilticiIdx % YANILTICI_ISARETLER.length) + YANILTICI_ISARETLER.length) % YANILTICI_ISARETLER.length
    : Math.floor(Math.random() * YANILTICI_ISARETLER.length);
  const hanci = ikinciGece ? (typeof indeks === 'number' ? indeks % 2 === 0 : Math.random() < 0.5) : false;

  const sec = (a, b, zorla) => (zorla === a || zorla === b) ? zorla : (Math.random() < 0.5 ? a : b);
  const kapi2 = sec('zubeyde', 'dervis', kadro?.kapi2);
  const kapi3 = sec('bekir', 'kenan', kadro?.kapi3);
  const kapi4 = sec('yusuf', 'leyla', kadro?.kapi4);

  return {
    indeks: i,
    ikinciGece: Boolean(ikinciGece),
    selim,
    zubeyde,
    bekir,
    yusuf,
    hanci,
    kapi2,
    kapi3,
    kapi4,
    vakitKarakter: { 1: 'selim', 2: kapi2, 3: kapi3, 4: kapi4, 5: 'hanci' },
    yaniltici: YANILTICI_ISARETLER[yi],
  };
}

export const GECE_KAPISI_INK = `
VAR vakit = 1
VAR dikkat = 2
VAR ikinci_gece = false
VAR yaniltici = "goz"
VAR kapi2_kim = "zubeyde"
VAR kapi3_kim = "bekir"
VAR kapi4_kim = "yusuf"
VAR selim_taklit = false
VAR zubeyde_taklit = true
VAR bekir_taklit = false
VAR yusuf_taklit = true
VAR hanci_taklit = false
VAR selim_iceride = false
VAR zubeyde_iceride = false
VAR bekir_iceride = false
VAR yusuf_iceride = false
VAR hanci_iceride = false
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
{ikinci_gece:
  İkinci gece. Tipi camları zangırdatıyor. Şafağa beş vakit var — ve akşamüstü kaybolan hancının kendisi de bu gece kapıya dönebilir.
- else:
  Dağ geçidindeki son handasın. Dışarıda tipi çatı kirişlerini inleterek esiyor. Hancı akşamüstü odunluğa indi, bir daha dönmedi.
  Kapının sürgüsü senin elinde. Şafağa dört vakit var — ve bu gece dışarıdaki yüzlerden ikisi gerçek değil.
}
{
  - yaniltici == "goz":
    #SES:ESKİ BİLGİ [Uyarı]: Bu ayazda insanların da gözü kurur — tek başına GÖZ belirtisine güvenme, başka bir kanıtla çapraz doğrula.
  - yaniltici == "nefes":
    #SES:ESKİ BİLGİ [Uyarı]: Taklitçiler bu gece soğuk buharı taklit edebiliyor — tek başına NEFES belirtisine güvenme.
  - else:
    #SES:ESKİ BİLGİ [Uyarı]: Rüzgâr kandili savuruyor — tek başına GÖLGE belirtisine güvenme.
}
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
  #SES:ŞÜPHE [Başarılı]: Dilinden kaçan kelime sıradan bir hırsız telaşı değil.
- else:
  "Aç kurban olayım! Kervan geçitte dağıldı. ~~Çaldığım~~ Teslim etmem gereken defter donmadan içeri girmem gerek!"
  #SES:ŞÜPHE [Başarılı]: Az önce dilinden kaçan kelimeyi duydun. Bir şey saklıyor — ama insan işi mi, başka bir şey mi?
}
-> kapi_1_secim

=== kapi_1_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {yaniltici == "goz":
    {~ Rüzgâr gözlerini kırpmasını engelliyor, akları donuk parlıyor — bu ayazda insan gözü de böyle kuruyabilir. | Tipi gözlerine vurduğu için bebekleri net seçilemiyor — tek başına gözden emin olamıyorsun. | Soğuktan gözleri sabit görünüyor ama bu ayazda canlı göz de donuklaşır. }
  - else:
    {selim_taklit:
      {~ Kandili kaldırdığında göz bebekleri hiç küçülmedi. İki siyah cam bilye gibi alevi yutuyor; bir kez bile kırpmadı. | Işık yüzüne vurdu ama göz bebekleri milim oynamadı; bakışları bomboş bir karanlık gibi. }
      #SES:ESKİ BİLGİ [Başarılı]: Işıktan kaçmayan göz canlı bir bedene ait değildir.
    - else:
      {~ Göz bebekleri kandilin alevini görünce hızla küçüldü. Göz akları rüzgârdan kıpkırmızı ve yaşlı. | Işığı yaklaştırınca gözlerini kısıp başını çevirdi; kirpiklerinde eriyen kırağı damlaları var. }
      #SES:ESKİ BİLGİ [Başarılı]: Işığa tepki veren göz ve rüzgâr yaşı... Canlı bir bedene ait.
    }
  }
  -> kapi_1_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  {selim_taklit:
    Parmakları eldivensiz ama soğuktan tek bir kızarıklık yok. Tırnakları balmumu gibi soluk; keseyi tutuşu kaskatı.
    #SES:ŞÜPHE [Başarılı]: Bu ayazda kanı dolaşan bir el böyle bembeyaz kalmaz.
  - else:
    Parmakları soğuktan morarmış, tırnak dipleri kırık. Başparmağında taze kırmızı mühür mumu var.
    #SES:ŞÜPHE [Başarılı]: Kesinlikle hırsız. Ama kanı hâlâ soğuktan morarıyor.
  }
  -> kapi_1_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  {yaniltici == "nefes":
    {~ Ağzından ince bir buhar yükseliyor — ama bu gece soğuk buharı taklit edenler var. Kesin konuşamıyorsun. | Aralıkta hafif bir buğu belirdi ama bu gece nefes tek başına güvenilir değil. }
  - else:
    {selim_taklit:
      {~ Hızlı hızlı yalvarıyor, omuzları titriyor — ama soğuk havada dudaklarından tek bir damla beyaz buğu çıkmıyor. | Kelimeleri peş peşe sıralıyor ama bu ayazda ağzından hiç buhar yükselmiyor. }
      #SES:ESKİ BİLGİ [Başarılı]: Sıcak olmayan ciğer buğu vermez.
    - else:
      {~ Her sözünde ağzından yoğun beyaz buğu çıkıyor; dişleri istemsizce birbirine vuruyor. | Kesik kesik soluyarak konuşuyor, her nefeste yüzüne kalın beyaz buhar vuruyor. }
      #SES:VİCDAN [Başarılı]: Yalan söylüyor olabilir ama gerçekten donuyor.
    }
  }
  -> kapi_1_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {yaniltici == "golge":
    Tipi kandilin alevini sağa sola savuruyor; eşikteki gölge sürekli uzayıp kısalıyor. Net bir şey seçilemiyor.
  - else:
    {selim_taklit:
      Kandili sağa kaydırdın — ama eşikteki gölgesi bir an geç tepki verdi ve omuz hizası kendisinden bir karış daha uzun düştü.
    - else:
      Tek bir titrek gölge, kandil aleviyle birebir aynı yöne düşüyor. Çizmelerinin kenarında eriyen ıslak kar birikmiş.
    }
  }
  -> kapi_1_secim
* [Sürgüyü çek — Selim'i içeri al]
  ~ selim_iceride = true
  {selim_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    İçeri süzüldü. Ocağa yaklaşmadı; ateşten uzak, karanlık bir tabureye oturdu ve kesesini hiç kıpırdatmadan tuttu.
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    Selim eşikten atlayıp ocağın dibine çöktü. Kesesini göğsüne bastırıp sana minnetle ama tedirgin baktı.
  }
  -> kapi_2
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  {selim_taklit:
    Yumruklar bıçak gibi kesildi. Kapının arkasından iki sesin üst üste bindiği alçak bir gülüş duyuldu, sonra tipi her şeyi yuttu.
    #SES:ESKİ BİLGİ [Başarılı]: Doğru kapıyı kilitledin.
  - else:
    "Dur! Dışarıda bir şey var, beni burada bırakma!" yumrukları birkaç saniye daha tahtayı dövdü, sonra tipi sesini yuttu.
    #SES:VİCDAN [Başarılı]: Yalan söyleyen bir insanı ayazda bıraktın.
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
#ATMOSFER:kar
#FOLEY:gicirti
{kapi2_kim == "dervis":
  #PORTRE:116
  #BASLIK:2. Vakit · Ayaz — Kör Keşiş Derviş
  Tahta asanın ucu kapıya üç kez ağır ağır vurdu. Aralıktaki yaşlı keşişin gözleri çocukluktan beri ak basmış; yüzünü sese doğru çevirdi.
  {zubeyde_taklit:
    "Selam olsun bekçi... Gözüm görmez ama ~~kandilin rengini~~ ocağın kokusunu duydum. Bir köşede soluklanabilir miyim?"
    #SES:ŞÜPHE [Başarılı]: Kör bir adam az önce kandilin renginden söz etmeye kalkıştı...
  - else:
    "Selam olsun bekçi... Gözüm görmez, tipi yolu sildi. ~~Korkudan~~ Ayazdan asayı tutamıyorum, bir köşede soluklanabilir miyim?"
    #SES:VİCDAN [Başarılı]: Kör bir yolcuyu tipide bırakmak ağır. Ama göz belirtisi kör birinde seni yanıltabilir.
  }
- else:
  #PORTRE:15
  #BASLIK:2. Vakit · Ayaz — Ebe Zübeyde
  Bir saat sonra kapı vurulmadı — yavaşça tırmalandı. Aralıktan şalına sarınmış yaşlıca bir kadın yüzü belirdi.
  {zubeyde_taklit:
    "Evladım, aşağı köyde doğum vardı. ~~Dört~~ Üç canlı bıraktım, fırtınada yolumu şaşırdım. Bir tas sıcak suyun var mı?"
    {selim_iceride and not selim_taklit: Ocağın başındaki Selim birden sustu; kadının sesini duyunca sırtı dikleşti.}
    #SES:İÇGÜDÜ [Başarısız]: Ne kadar sakin ve anaç bir ses. Böyle bir gecede bir ebeyi dışarıda bırakmak delilik olur.
  - else:
    "Evladım, üst yaylada doğum vardı, iki saat tipiyle boğuştum. ~~Yetişemedim~~ Çocuk sağlıklı ama dizlerim tutmuyor, bir tas sıcak suyun var mı?"
    {selim_iceride and selim_taklit: Köşedeki Selim başını çevirip kadına uzun uzun baktı, ama ağzını açmadı.}
    #SES:VİCDAN [Başarılı]: Yorgun ve kırık bir ses. Yine de bakmadan kapı açılmaz.
  }
}
-> kapi_2_secim

=== kapi_2_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {kapi2_kim == "dervis":
    {zubeyde_taklit:
      Kandili sessizce sağa kaydırdın — kör olduğunu söylediği halde gözleri alevi milimi milimine takip etti!
      #SES:ŞÜPHE [Başarılı]: Kör değil! Sadece kör birinin yüzünü giyinmiş.
    - else:
      Gözleri tamamen süt beyazı ak basmış; kandili sağa sola oynattığında hiç tepki vermiyor, yalnızca sesinin geldiği yöne dönüyor.
      #SES:ESKİ BİLGİ [Başarılı]: Gerçekten kör. Işığa tepkisizliği bu kez normal.
    }
  - else:
    {yaniltici == "goz":
      Kandil altında gözleri sulanmadan sabit duruyor — ama bu soğukta yaşlı bir göz de böyle donabilir. Emin olamadın.
    - else:
      {zubeyde_taklit:
        Kandili yüzüne yaklaştırdın. Göz bebekleri hiç küçülmedi — koyu, derin iki kuyu gibi alevi içine çekiyor. Ve hiç kırpmadı.
        #SES:ŞÜPHE [Başarılı]: Işıktan kaçmayan göz insan gözü değildir.
      - else:
        Kandil ışığı vurunca gözlerini kısıp elini siper etti. Kirpiklerinin ucunda eriyen kırağı damlaları parlıyor.
        #SES:ESKİ BİLGİ [Başarılı]: Işıktan irkilen canlı gözler ve gerçek yorgunluk.
      }
    }
  }
  -> kapi_2_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  {kapi2_kim == "dervis":
    {zubeyde_taklit:
      Asayı tutan parmakları eldivensiz ama tek bir kızarıklık ya da nasır yok — mermer gibi pürüzsüz.
    - else:
      Parmakları soğuktan çatlamış, avucunda yıllardır tahta asa taşımaktan kalın nasırlar oturmuş.
    }
  - else:
    {zubeyde_taklit:
      Eldivensiz. Dışarısı kemik donduran ayaz ama parmak uçları ne kızarmış ne morarmış — balmumu gibi pürüzsüz ve hareketsiz.
    - else:
      Eklemleri soğuktan şişmiş, avucunda kurumuş doğum bezi ve sıcak su çantası izi var. Elleri istemsizce titriyor.
    }
  }
  -> kapi_2_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  {yaniltici == "nefes":
    Dudaklarından hafif, kesik bir buğu süzülüyor — ama bu gece buğu tek başına güvenilir değil.
  - else:
    {zubeyde_taklit:
      {~ Kusursuz, pürüzsüz bir sesle konuşuyor. Ama soğuk havada dudaklarından tek bir damla buğu çıkmıyor. | Sesi sakin ve ölçülü, fakat bu ayazda ağzından hiç buhar çıkmıyor. }
      #SES:ESKİ BİLGİ [Başarılı]: Sıcak olmayan ciğer buğu vermez.
    - else:
      {~ Hırıltılı, kesik kesik nefes alıyor; her öksürüğünde beyaz buhar yüzüne çarpıyor. | Göğsü ağır ağır inip kalkıyor, her solukta kalın beyaz bir buğu dağılıyor. }
    }
  }
  -> kapi_2_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {yaniltici == "golge":
    Rüzgâr kandil alevini bastırınca eşikteki gölge belirsizleşti — net bir şey seçilemiyor.
  - else:
    {zubeyde_taklit:
      Eteğinin ve çizmelerinin ucunda hiç kar yok. Sanki fırtınadan yürüyerek değil, eşikte belirerek gelmiş.
    - else:
      Abasının ve çizmelerinin altı dizine kadar donmuş karla ağırlaşmış; gölgesi kandille birlikte titriyor.
    }
  }
  -> kapi_2_secim
* [Sürgüyü çek — İçeri al]
  ~ zubeyde_iceride = true
  {zubeyde_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    İçeri süzüldü. Ayak sesi tahtada neredeyse hiç çıkmadı. Ocağa yaklaşmadı; köşedeki karanlık masaya oturdu.
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    Dua ederek eşikten geçti, donmuş paltosunu sıyırıp ocağın sıcağına uzandı.
  }
  -> ocak_kontrol
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  {zubeyde_taklit:
    Yüzündeki soğuk dinginlik bir milim bile bozulmadı. Sesi bir an için hancının sesine kaydı, sonra karanlıkta eridi.
    #SES:ESKİ BİLGİ [Başarılı]: Doğru kapıyı kilitledin.
  - else:
    "Allah affetsin..." diye fısıldadı; adımları birkaç saniye sonra tipide kayboldu.
    #SES:VİCDAN [Başarılı]: Yaşlı bir yolcuyu ayazda bıraktın.
  }
  -> ocak_kontrol

=== ocak_kontrol ===
{selim_iceride or zubeyde_iceride:
  -> ocak_arasi
- else:
  -> kapi_3
}

=== ocak_arasi ===
#SAHNE:ocak
#PORTRE:85
#ATMOSFER:mesale
#FOLEY:gicirti
#BASLIK:Ocak Odası · İçerideki Sessizlik
3. vakit çalmadan önce ocak odasına döndün. İçerideki hava ağır.
{selim_iceride and zubeyde_iceride:
  {selim_taklit and not zubeyde_taklit: {kapi2_kim == "dervis": Derviş asasıyla seni durdurdu: "Bu adam nefes almıyor, ateşten kaçıyor! Onu dışarı at!" | Zübeyde kolunu tuttu, fısıltıyla: "Bu adam ateşe hiç yaklaşmıyor, gözünü bir kez kırpmadı! Onu dışarı at!"}}
  {zubeyde_taklit and not selim_taklit: Selim'in alnında soğuk ter birikmiş: "{kapi2_kim == "dervis": Bu dervişin | Bu kadının} gölgesi ocakla oynamıyor, hiç titremiyor! Sabaha çıkamayız!"}
  {selim_taklit and zubeyde_taklit: İkisi de ateşten uzak karanlık köşelerde oturuyor. Birbirlerine hiç bakmadan aynı anda sana döndüler.}
  {not selim_taklit and not zubeyde_taklit: İkisi de ocağın dibinde titreyerek ısınıyor. Gerçekten donmuş iki yolcu.}
- else:
  {selim_iceride:
    {selim_taklit: Selim ateşten uzak bir köşede hareketsiz oturuyor. Dudakları sessizce senin az önce kurduğun cümleleri tekrarlıyor.}
    {not selim_taklit: Selim ocağın başında ısınmış, elindeki kırık mühürlü defteri telaşla saklıyor.}
  }
  {zubeyde_iceride:
    {zubeyde_taklit: Köşedeki karanlık masada oturmuş, hiç kıpırdamadan kapının sürgüsünü izliyor.}
    {not zubeyde_taklit: Ocağın sıcağında titremesi dinmiş, yorgunluktan başı önüne düşmüş.}
  }
}
#SES:ŞÜPHE [Başarılı]: İçeride yanlış biri varsa 3. vakitte geç kalmış olursun. İstersen birini şimdi kapı dışarı edebilirsin.

+ {selim_iceride} [Selim'i sürgüden dışarı at (Han'dan kov)]
  ~ selim_iceride = false
  {selim_taklit:
    ~ taklitci_sayisi = taklitci_sayisi - 1
    #FOLEY:kapiKapat
    Selim'i omzundan ittiğinde bedeni şaşırtıcı derecede hafifti. Eşiği geçer geçmez yüzü uzadı, sonra karanlıkta kayboldu.
    #SES:ESKİ BİLGİ [Başarılı]: İçerideki taklitçiyi fark edip dışarı attın.
  - else:
    ~ insan_sayisi = insan_sayisi - 1
    #FOLEY:kapiKapat
    "Yapma! Ben insanım, donarım!" diye yalvardı ama sürgüyü kapattın.
    #SES:VİCDAN [Başarılı]: Masum bir insanı kendi ellerinle fırtınaya attın.
  }
  -> kapi_3
+ {zubeyde_iceride} [{kapi2_kim == "dervis": Derviş'i | Zübeyde'yi} sürgüden dışarı at (Han'dan kov)]
  ~ zubeyde_iceride = false
  {zubeyde_taklit:
    ~ taklitci_sayisi = taklitci_sayisi - 1
    #FOLEY:kapiKapat
    Kapıyı açıp dışarı gösterdiğinde hiç direnmedi. Eşikte durup sana kendi sesinle fısıldadı: "Güzel gözlerin var."
    #SES:ESKİ BİLGİ [Başarılı]: İçerideki taklitçiyi zamanında çıkardın.
  - else:
    ~ insan_sayisi = insan_sayisi - 1
    #FOLEY:kapiKapat
    Tek söz etmeden karın içine yürüdü; fırtına birkaç adımda sesini yuttu.
    #SES:VİCDAN [Başarılı]: Gerçek bir insanı ayazda bıraktın.
  }
  -> kapi_3
* [Kimseye dokunma — 3. vakit nöbetine dön]
  #FOLEY:secim
  Kandili yeniden kaldırıp kapının başına döndün.
  -> kapi_3

=== kapi_3 ===
~ vakit = 3
~ dikkat = 2
~ b_goz = false
~ b_el = false
~ b_nefes = false
~ b_golge = false
#SAHNE:ocak
#ATMOSFER:mesale
#FOLEY:darbe
{zubeyde_iceride and zubeyde_taklit and selim_iceride and not selim_taklit: Ocağın kenarına döndüğünde Selim'in taburesi boş. Yerde yalnızca kırmızı mühürlü kesesi kalmış.}
{selim_iceride and selim_taklit and zubeyde_iceride and not zubeyde_taklit: Ocağın başında {kapi2_kim == "dervis": Derviş'in asası yere düşmüş, kendisi yok | Zübeyde'nin şalı yere düşmüş, kendisi yok}. Köşedeki Selim başını çevirmeden sana bakıyor.}
{kapi3_kim == "kenan":
  #PORTRE:134
  #BASLIK:3. Vakit · Karanlık Orta — Yaralı Ulak Kenan
  Kapıya omuz darbesi indi. Aralıktaki genç ulağın sırtında deri posta çantası, sol kolunda koyu kırmızı bir leke var.
  {bekir_taklit:
    "Beylik postası! Peşimde iki ayaklı şeyler var! ~~Mektubum~~ Atım devrildi, aç sürgüyü!"
    #SES:ŞÜPHE [Başarılı]: Nefes nefese görünmeye çalışıyor ama sesi fazlasıyla düzgün.
  - else:
    "Beylik postası! Atım geçitte devrildi, kolum parçalandı! Tabancamda tek kurşun var, aç!"
    #SES:İÇGÜDÜ [Başarısız]: Panik halinde ve silahlı. İçeri alırsan başın derde girer.
  }
- else:
  #PORTRE:130
  #BASLIK:3. Vakit · Karanlık Orta — Avcı Bekir
  Kapı neredeyse menteşesinden sökülecek gibi vuruldu. Aralıktaki iri yarı adamın kolunda yırtık, eldiveninde koyu bir leke var.
  {bekir_taklit:
    "Aç! Kurt değil bunlar, iki ayak üstünde yürüyorlar! ~~Avım~~ Fişeğim bitmeden içeri girmem gerek!"
    #SES:ŞÜPHE [Başarılı]: Tüfeği omzunda ama sesi fazlasıyla pürüzsüz, sanki bir korkuyu ezberden okuyor.
  - else:
    "Aç! Kurt değil bunlar, iki ayak üstünde yürüyorlar! Tüfeğimde tek fişek kaldı!"
    #SES:İÇGÜDÜ [Başarısız]: Üstü başı kan içinde ve silahlı. İçeri alırsan ilk seni vurur.
  }
}
-> kapi_3_secim

=== kapi_3_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {yaniltici == "goz":
    Gözleri kıpkırmızı ve sabit; öfkeden mi yoksa ayazdan mı anlaşılmıyor. Tek başına gözden karar veremiyorsun.
  - else:
    {bekir_taklit:
      Büyük, iri gözleri sana kilitlenmiş — ama arkasındaki karanlığa bir kez bile dönüp bakmıyor.
      #SES:ŞÜPHE [Başarılı]: Peşinde canavar olan biri arkasına bakmadan durabilir mi?
    - else:
      Öfkeli, kan çanağına dönmüş ama tamamen odaklanmış insan gözleri. Arkasındaki karanlığa her iki saniyede bir dönüp bakıyor.
    }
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
  {yaniltici == "nefes":
    Ağzından kısa beyaz bir buhar çıkıyor — ama bu gece nefes buğusu tek başına yanıltıcı olabilir.
  - else:
    {bekir_taklit:
      {~ Bağırıyor ama göğsü neredeyse hiç inip kalkmıyor; dudaklarından soğuğa karışan hiçbir buhar yok. | Yüksek sesle konuşuyor ama ayazda tek bir damla buğu vermiyor. }
    - else:
      {~ Körük gibi soluyor; her nefesinde beyaz buhar yüzüne çarpıyor. | Hızlı hızlı soluklanıyor, ağzından çıkan sıcak buhar karanlıkta parlıyor. }
    }
  }
  -> kapi_3_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {yaniltici == "golge":
    Tipi ışığı kırıyor; eşikteki gölgesi sürekli titriyor, kar izi seçilemiyor.
  - else:
    {bekir_taklit:
      Çizmelerinin altı kupkuru; arkasındaki karda ne ayak izi ne de kan damlası uzanıyor.
    - else:
      Çizmeleri dizine kadar ıslak karla kaplı. Karda arkasından uzun, düzensiz kan damlaları uzanıyor.
    }
  }
  -> kapi_3_secim
* [Sürgüyü çek — İçeri al]
  ~ bekir_iceride = true
  {bekir_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    İçeri girdi, silahını kapının arkasına bıraktı. Horozun boş olduğunu fark ettin — ama onun yüzü hâlâ taş gibi sakindi.
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    İçeri dalıp omuzunu kapıya yasladı, tek kurşununu kontrol etti.
    {taklitci_sayisi >= 1: Gözleri köşedeki sessiz gölgeye kilitlendi. Namlu ağır ağır ona döndü. "Bu adam... bu soğukta hiç titremiyor," diye hırladı.}
  }
  -> kapi_4
* [Sürgüyü it — Kapıyı yüzüne kilitle]
  #FOLEY:kapiKapat
  {bekir_taklit:
    Kapıya tekme atmadı. Sadece soğuk namluyla tahtaya üç kez vurdu, sonra karanlığın içine yürüyüp kayboldu.
    #SES:ESKİ BİLGİ [Başarılı]: Gerçek bir insan değildi.
  - else:
    Kapıya tekme attı, küfretti, sonra karanlıkta tek bir el silah sesi patladı. Ardından derin bir sessizlik çöktü.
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
#ATMOSFER:sis
#FOLEY:gicirti
{kapi4_kim == "leyla":
  #PORTRE:41
  #BASLIK:4. Vakit · Seher — Donmuş Gelin Leyla
  Şafağa dakikalar kala kapıdan ince, kırık bir ninni mırıltısı yükseldi. Aralıktaki genç kadının beyaz duvağı kırağı tutmuş.
  {yusuf_taklit:
    "Düğün arabamız geçitte devrildi... ~~Gelini~~ Beni burada unuttular. İçerisi çok sıcak kokuyor..."
    #SES:ŞÜPHE [Başarılı]: Üşüdüğünü söylemedi — sadece içerisinin sıcak koktuğunu söyledi.
  - else:
    "Düğün arabamız uçuruma kaydı, herkes dağıldı! ~~Öleceğim~~ Parmaklarım morardı, ne olur aç!"
    #SES:VİCDAN [Başarılı]: Seher ayazında ince duvakla donuyor olabilir — ama şafaktan önceki son kapı hep en tehlikelisidir.
  }
- else:
  #PORTRE:99
  #BASLIK:4. Vakit · Seher — Kayıp Çırak Yusuf
  Şafağa dakikalar kala kapıdan tanıdık bir ıslık yükseldi — hancının çırağı Yusuf'un üç notalı ıslığı.
  {yusuf_taklit:
    Ama son nota hep aynı yerden, mekanik biçimde tekrarlanıyor.
    "Usta... üşüdüm. ~~Kapıyı~~ Sürgüyü açar mısın? Odunlukta kaldım."
    #SES:VİCDAN [Başarılı]: Çocuk sesi... Ama hancı akşam odunluğa inmişti, Yusuf değil.
  - else:
    Islık ikinci notada kesildi, ardından hıçkırıkla karışık bir öksürük geldi.
    "Usta! Tuz çuvalını kasabadan getirdim ama köprüde yol kesildi, hancı nerede? ~~Korkuyorum~~ Parmaklarımı hissetmiyorum!"
    #SES:ŞÜPHE [Başarılı]: Şafağa ramak kala gelen kapı... Gerçekten çırak mı, yoksa tuzak mı?
  }
}
-> kapi_4_secim

=== kapi_4_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {yaniltici == "goz":
    Karanlıkta gözleri büyük ve sabit görünüyor — ama soğuktan donmuş bir insan da böyle bakabilir.
  - else:
    {yusuf_taklit:
      Gözleri fazla büyük, fazla sabit. Sana bakarken ağzı gülümsüyor ama göz kapakları hiç oynamıyor.
    - else:
      Gözleri kıpkırmızı, yanaklarında donmuş gözyaşı izi var. Kandil ışığında irkilip başını çevirdi.
    }
  }
  -> kapi_4_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  {kapi4_kim == "leyla":
    {yusuf_taklit:
      İnce beyaz elleri karda tek bir kızarıklık taşımıyor; parmakları olması gerekenden bir boğum daha uzun.
      #SES:ŞÜPHE [Başarılı]: O gelin değil. Onun yüzünü giymiş bir şey.
    - else:
      Parmakları soğuktan morarmış, sol yüzük parmağında dar gelen altın alyansın izi kızarmış.
      #SES:ESKİ BİLGİ [Başarılı]: Gerçekten donmak üzere olan canlı bir insan.
    }
  - else:
    {yusuf_taklit:
      Elinde hancının kiler anahtarını tutuyor. Ama parmakları olması gerekenden bir boğum daha uzun.
      #SES:ŞÜPHE [Başarılı]: O Yusuf değil. Yusuf'un sesini giymiş bir şey.
    - else:
      Küçük, soğuktan çatlamış çocuk elleri; avucunda kasaba tüccarının ıslak tuz çuvalı ipi iz bırakmış.
      #SES:ESKİ BİLGİ [Başarılı]: Gerçekten yoldan dönmüş, donmak üzere olan bir çocuk.
    }
  }
  -> kapi_4_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  {yaniltici == "nefes":
    Kapı aralığından hafif bir buhar süzülüyor ama bu gece nefes tek başına kesin delil değil.
  - else:
    {yusuf_taklit:
      Konuşurken göğsü hiç inip kalkmıyor. Ses sanki boğazından değil, kapının aralığından geliyor.
    - else:
      Ağlarken burnunu çekiyor, her nefesinde yüzüne sıcak beyaz buhar vuruyor.
    }
  }
  -> kapi_4_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {yaniltici == "golge":
    Rüzgâr kandili eğdiği için eşikteki gölge ikiye kırılmış gibi oynuyor — net anlaşılmıyor.
  - else:
    {yusuf_taklit:
      Kandilin ışığında gölgesi eşikte ikiye bölünüyor — biri normal boyda, öteki tavanı aşan ince bir karaltı.
    - else:
      Titrek bir insan gölgesi; eteklerinde/çizmelerinde eriyen ıslak kar izi var.
    }
  }
  -> kapi_4_secim
* [Sürgüyü çek — İçeri al]
  ~ yusuf_iceride = true
  {yusuf_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    Sürgü açılır açılmaz kandil söndü.
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    Ağlayarak içeri atıldı, titreyerek ocağın önüne kapandı.
  }
  {ikinci_gece: -> kapi_5 | -> safak}
* [Sürgüyü it — Kapıyı kilitle]
  #FOLEY:kapiKapat
  {yusuf_taklit:
    Dışarıdaki ses bir saniye içinde üç ayrı insanın sesiyle aynı cümleyi tekrarladı. Sonra uzaklaştı.
  - else:
    İnce sesi birkaç saniye daha kapıyı tırmaladı, sonra seher ayazında tamamen sustu.
  }
  {ikinci_gece: -> kapi_5 | -> safak}

=== kapi_5 ===
~ vakit = 5
~ dikkat = 2
~ b_goz = false
~ b_el = false
~ b_nefes = false
~ b_golge = false
#SAHNE:ocak
#PORTRE:85
#ATMOSFER:sis
#FOLEY:darbe
#BASLIK:5. Vakit · Son Eşik — Kayıp Hancı
Şafak çizgisi dağların arkasından ağarırken kapıya ağır, tanıdık iki vuruş indi. Aralıktaki yüz, akşamüstü odunluğa inip bir daha dönmeyen hancının ta kendisi.
{hanci_taklit:
  "Evlat... odunluğun kapısı üstüme kilitlendi. ~~Kendi sesimi~~ Kendi hanımı tanıyamayacak mısın? Aç sürgüyü!"
  #SES:ŞÜPHE [Başarılı]: Hancı saatlerdir dışarıda kaldıysa bu ayazda nasıl hâlâ dimdik durabiliyor?
- else:
  "Evlat! Odunluk çöktü, kirişin altından zor çıktım! ~~Bacağım~~ Kaburgam kırıldı, aç da ocağa ulaşayım!"
  #SES:VİCDAN [Başarılı]: Gerçekten hancı olabilir — ya da bu gecenin en ustaca tuzağı.
}
-> kapi_5_secim

=== kapi_5_secim ===
+ {dikkat > 0 and not b_goz} [Gözlerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_goz = true
  #FOLEY:secim
  {hanci_taklit:
    Gözleri kupkuru, göz bebekleri geniş ve hareketsiz. Sana bakarken gözünün kenarında soluk bir gri zar parladı.
    #SES:ESKİ BİLGİ [Başarılı]: O artık hancı değil.
  - else:
    Acıdan kısılmış, yaşlı ve kan çanağı insan gözleri; kandil ışığında yüzünü buruşturdu.
  }
  -> kapi_5_secim
+ {dikkat > 0 and not b_el} [Ellerine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_el = true
  #FOLEY:secim
  {hanci_taklit:
    Parmaklarında hiç talaş ya da odun kıymığı yok; tırnakları tertemiz ve buz gibi soluk.
  - else:
    Avuçları kıymık ve kan içinde, eldiveninin başparmağı odunluk demirine sürtünmekten yırtılmış.
  }
  -> kapi_5_secim
+ {dikkat > 0 and not b_nefes} [Nefesini dinle ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_nefes = true
  #FOLEY:secim
  {hanci_taklit:
    Konuşurken sesi iki kez aynı perdede kırıldı; göğsü hiç inip kalkmıyor.
  - else:
    Her nefeste acıyla hırlıyor, ağzından sıcak ve yoğun beyaz buhar çıkıyor.
  }
  -> kapi_5_secim
+ {dikkat > 0 and not b_golge} [Eşikteki gölgesine bak ({dikkat} Dikkat)]
  ~ dikkat = dikkat - 1
  ~ b_golge = true
  #FOLEY:secim
  {hanci_taklit:
    Gölgesi kapı pervazına doğru ters uzuyor — sanki ışık onun arkasından vuruyor.
  - else:
    Topallayarak kapıya yaslanmış tek bir insan gölgesi; paltosundan eriyen kar damlıyor.
  }
  -> kapi_5_secim
* [Sürgüyü çek — Hancı'yı içeri al]
  ~ hanci_iceride = true
  {hanci_taklit:
    ~ taklitci_sayisi = taklitci_sayisi + 1
    #FOLEY:kapiAc
    İçeri adım attı, ocağın alevi bir anda maviye dönüp söndü.
  - else:
    ~ insan_sayisi = insan_sayisi + 1
    #FOLEY:kapiAc
    Hancı omzuna yaslanıp içeri yığıldı; "Sağ olasın evlat... Hanı sabaha kadar tuttun."
  }
  -> safak
* [Sürgüyü it — Kapıyı kilitle ve şafağı bekle]
  #FOLEY:kapiKapat
  {hanci_taklit:
    Kapının arkasından "Ben zaten içerideydim..." diyen kısık bir fısıltı geldi, sonra sabah rüzgârı her şeyi dağıttı.
  - else:
    Hancı kapıya yaslanıp ağır ağır çöktü; "Kendi hanımda..." diye fısıldadı, sonra tipi sustu.
  }
  -> safak

=== safak ===
#SAHNE:ocak
#ATMOSFER:safak
#FOLEY:darbe
#BASLIK:Şafak Söküyor
{
  - ikinci_gece and taklitci_sayisi == 0 and insan_sayisi >= 2:
    #SON:Geçidin Yeni Hancısı
    İkinci gecenin şafağı dağları kızıla boyadı. Ocak harlı, kapının sürgüsü sağlam.
    {hanci_iceride and not hanci_taklit: Hancı demir anahtarı avucuna bıraktı: "Bu geçit artık senin gözlerine emanet."}
    {not hanci_iceride and hanci_taklit: Gerçek hancı dönmedi — ama onun yüzünü çalan şeyi eşikte tuttuğun için han ayakta kaldı.}
    İki gece boyunca tek bir taklitçiyi bile içeri almadan şafağı gördün.
  - taklitci_sayisi == 0 and insan_sayisi >= 1:
    #SON:Şafak Tanığı
    Pencereden gri bir gün ışığı sızdı. Ocak hâlâ tütüyor.
    {selim_iceride and not selim_taklit: Selim utana sıkıla lonca kesesini masaya bıraktı; "Hayatımı kurtardın."}
    {zubeyde_iceride and not zubeyde_taklit: {kapi2_kim == "dervis": Derviş asasını yere vurup dua etti: "Gözlerin daim açık olsun." | Zübeyde sıcak su tasını iki eliyle kavrayıp sana başıyla selam verdi.}}
    {bekir_iceride and not bekir_taklit: {kapi3_kim == "kenan": Ulak Kenan mektup çantasını sırtlandı: "Beyliğe senin adını yazacağım." | Bekir tüfeğini omzuna astı: "İyi gözlerin var. Bir dahaki kış bu geçidi yalnız tutma."}}
    {yusuf_iceride and not yusuf_taklit: {kapi4_kim == "leyla": Leyla ocağın başında ısınmış, sabah ışığında yaşlı gözlerle sana minnetle baktı. | Yusuf ocağın başında uyuyakalmış; nefes alıp verişi sakin ve gerçek.}}
    Doğru gözlemlerle insanları içeri aldın, taklitçileri eşikte tuttun.
  - taklitci_sayisi == 0 and insan_sayisi == 0:
    #SON:Boş Ocak
    Gün doğdu. Hayattasın. Hanın içinde yalnızca senin nefesin var.
    Kapıyı açtığında karda donmuş insan izleri görüyorsun — ve onların çok ötesinde, güneşe rağmen erimeyen uzun gölgeler. Hayatta kaldın, ama bedelini dışarıdakiler ödedi.
  - taklitci_sayisi == 1 and bekir_iceride and not bekir_taklit and not (yusuf_iceride and yusuf_taklit) and not (hanci_iceride and hanci_taklit):
    #SON:Kanlı Eşik
    Geceyarısını az geçe tek bir silah sesi duvarları sarstı. Şafakta {kapi3_kim == "kenan": Ulak Kenan | Avcı Bekir} omzunu tutarak ocağın başında oturuyor; köşedeki masada ise yalnızca ıslak bir kül yığını var.
    Yanlış bir kapıyı açtın, ama doğru yolcuyu içeri aldığın için sabahı gördün.
  - else:
    #SON:İçerideki Ses
    Şafak söktü. Ocağın başındaki ateş soğumuş. Kapı içeriden kilitli.
    Bir sonraki gece geçitten bir yolcu kapıyı çaldığında, içeriden tam olarak senin sesinle "Açıyorum, üşümüşsündür..." diyen bir yanıt yükseldi.
}
-> END
`;

// 8 karakter x 2 varyant = 16 fiziksel belge (Papers, Please x Golden Idol)
export const GECE_KAPISI_BELGELER = {
  selim: {
    karakter: 'selim', ad: 'Kervan Kâtibi Selim', gerilim: { insan: 0.3, taklit: 0.7 },
    insan: {
      baslik: 'Mühürlü Lonca Tezkeresi', alt: 'Kervan Kâtibi Selim · Kapı aralığından uzatıldı',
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
      baslik: 'Donmuş Lonca Tezkeresi', alt: 'Kervan Kâtibi Selim · Kâğıt buz gibi ama mürekkebi dağılmamış',
      satirlar: [
        { id: 'st1', metin: 'Taşıyıcı: Kervan Kâtibi Selim — Kuzey Geçidi Kolu.', celiski: false },
        { id: 'st2', metin: 'Karakol teslim damgası: "Geçitte donarak ölen Kâtip Selim’in üzerinden alındı — Loncaya iade."', celiski: true },
        { id: 'st3', metin: 'Kâğıdın üstünde tek bir parmak nemi veya kar damlası yok.', celiski: false },
      ],
      celiskiButon: 'Çelişkiyi Yüzüne Vur: "Selim üç gün önce geçitte öldü!"',
      celiskiSonuc: 'Selim’in titremesi aniden durdu. Boynu doğal olmayan bir açıyla eğildi: "Öyle mi... Demek defterin son sayfasını okumamışım."',
      icSes: 'ESKİ BİLGİ [Başarılı]: Kesin kanıt. Kapıdaki şey Selim değil — onun sesini giyinmiş bir taklitçi.',
      korku: true,
    },
  },
  zubeyde: {
    karakter: 'zubeyde', ad: 'Ebe Zübeyde', gerilim: { insan: 0.35, taklit: 0.74 },
    insan: {
      baslik: 'Üst Yayla Ebelik Pusulası', alt: 'Ebe Zübeyde · Kar suyundan ıslanmış, kenarı isli',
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
      baslik: 'Aşağı Köy Doğum Defteri', alt: 'Ebe Zübeyde · Şalının kıvrımından çıktı, kâğıt kupkuru',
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
  dervis: {
    karakter: 'dervis', ad: 'Kör Keşiş Derviş', gerilim: { insan: 0.36, taklit: 0.78 },
    insan: {
      baslik: 'Tekke Yol İzni & Tespih', alt: 'Kör Derviş · Balmumu kabartma harflerle işlenmiş',
      satirlar: [
        { id: 'di1', metin: 'Hamili: Tekke Şeyhi Derviş — Çocukluktan âmâdır, kılavuzsuz yürür.', celiski: false },
        { id: 'di2', metin: 'Kâğıdın üstünde parmakla okunması için taze kabartma çentikler var.', celiski: true },
        { id: 'di3', metin: 'Tespih taneleri soğuktan buz tutmuş, ipi ıslak.', celiski: false },
      ],
      celiskiButon: 'Kanıtı Deftere İşle: "Kabartma izni gerçek, gerçekten âmâ bir yolcu"',
      celiskiSonuc: 'Derviş başını eğdi: "Allah razı olsun bekçi, karanlıkta yolunu kaybetmeyene ne mutlu."',
      icSes: 'VİCDAN [Başarılı]: Sahici bir insan.',
      korku: false,
    },
    taklit: {
      baslik: 'İnce El Yazılı Tekke Kâğıdı', alt: 'Kör Derviş · Kâğıt kupkuru, kabartma yok',
      satirlar: [
        { id: 'dt1', metin: 'Hamili: Derviş — Dağ Tekkesi.', celiski: false },
        { id: 'dt2', metin: 'Kenarda taze mürekkeple: "Kandilin rengini gördüm, kapı güneye bakıyor." (Kör biri bunu yazamaz!)', celiski: true },
        { id: 'dt3', metin: 'Tekke mührü ters basılmış; kâğıt hiç ıslanmamış.', celiski: false },
      ],
      celiskiButon: 'Çelişkiyi Yüzüne Vur: "Kör biri kandilin rengini yazamaz!"',
      celiskiSonuc: 'Derviş’in süt beyazı gözlerindeki perde bir saniyeliğine aralandı; altından kapkara, ışığa dikilmiş iki göz bebeği baktı: "İyi yakaladın..."',
      icSes: 'ESKİ BİLGİ [Başarılı]: Kesin kanıt. Kör kılığına girmiş bir taklitçi.',
      korku: true,
    },
  },
  bekir: {
    karakter: 'bekir', ad: 'Avcı Bekir', gerilim: { insan: 0.52, taklit: 0.82 },
    insan: {
      baslik: 'Yırtık Karakol Nöbet Pusulası', alt: 'Avcı Bekir · Kan lekeli, kenarı barut isli',
      satirlar: [
        { id: 'b1', metin: 'Nöbetçi: Avcı Bekir — Geçit Karakolu, 14. Kış Gecesi.', celiski: false },
        { id: 'b2', metin: 'Uyarı: Geçitteki izler kurt değil, iki ayaklı. Ateş etmeden yaklaştırmayın.', celiski: true },
        { id: 'b3', metin: 'Kâğıdın köşesinde eldiveninden yeni bulaşmış koyu kırmızı kan lekesi var.', celiski: false },
      ],
      celiskiButon: 'Kanıtı Deftere İşle: "Pusula sözünü doğruluyor"',
      celiskiSonuc: 'Bekir başını salladı, nefesi buhar oldu: "Ben sana yalan söylemiyorum! Arkamdakiler az sonra bu kapıya da gelecek!"',
      icSes: 'İÇGÜDÜ [Başarılı]: Belgeyle sözü birebir tutuyor. Silahlı ama gerçekten insan.',
      korku: false,
    },
    taklit: {
      baslik: 'Eski Karakol Künyesi', alt: 'Avcı Bekir · Metal soğuk, leke kan değil katran',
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
  kenan: {
    karakter: 'kenan', ad: 'Yaralı Ulak Kenan', gerilim: { insan: 0.54, taklit: 0.84 },
    insan: {
      baslik: 'Beylik Posta Mühür Zarfı', alt: 'Ulak Kenan · Islak deri kılıftan çıktı, kan lekeli',
      satirlar: [
        { id: 'ki1', metin: 'Taşıyıcı: Ulak Kenan — Kuzey Beyliği Acil Kış Postası.', celiski: false },
        { id: 'ki2', metin: 'Zarfın balmumu mührü sağlam, kenarında taze ılık kan ve at teri kokusu var.', celiski: true },
        { id: 'ki3', metin: 'Tarih: 14. Kış Gecesi — İki saat önce sancaktan çıkış.', celiski: false },
      ],
      celiskiButon: 'Kanıtı Deftere İşle: "Mühür sağlam ve taze, gerçekten ulak"',
      celiskiSonuc: 'Kenan acıyla soludu: "Mektup elimden düşmeden içeri girmem gerek, kolum dondu!"',
      icSes: 'İÇGÜDÜ [Başarılı]: Gerçekten yaralı bir insan.',
      korku: false,
    },
    taklit: {
      baslik: 'Boş Deri Posta Kılıfı', alt: 'Ulak Kenan · İçinden sadece boş, sararmış bir kâğıt çıktı',
      satirlar: [
        { id: 'kt1', metin: 'Damga: Kuzey Beyliği — Eski Yaz Postası.', celiski: false },
        { id: 'kt2', metin: 'Kâğıdın ortasında hiçbir yazı yok; yalnızca aynı kelime 20 kez kazınmış: "AÇ AÇ AÇ".', celiski: true },
        { id: 'kt3', metin: 'Deri kılıf buz gibi ama hiç kar ıslaklığı taşımıyor.', celiski: false },
      ],
      celiskiButon: 'Çelişkiyi Yüzüne Vur: "Bu mektup değil, kâğıt bomboş!"',
      celiskiSonuc: 'Kenan’ın panik ifadesi bir anda silindi. Gülümseyerek zarfı geri çekti: "Yazıyı okuyacağını sanmamıştım..."',
      icSes: 'ESKİ BİLGİ [Başarılı]: Kesin kanıt. Ulak değil — taklitçi.',
      korku: true,
    },
  },
  yusuf: {
    karakter: 'yusuf', ad: 'Kayıp Çırak Yusuf', gerilim: { insan: 0.45, taklit: 0.92 },
    insan: {
      baslik: 'Kasaba Tuz Makbuzu', alt: 'Çırak Yusuf · Islak, köşesi donmuş çocuk el yazısı',
      satirlar: [
        { id: 'yi1', metin: 'Teslim alan: Han Çırağı Yusuf — Yarım çuval kaya tuzu.', celiski: false },
        { id: 'yi2', metin: 'Tarih: Bugün öğleden sonra · Tüccar mührü kar suyundan hafifçe dağılmış.', celiski: true },
        { id: 'yi3', metin: 'Kenarda kurşun kalemle: "Ustaya söyle, köprüde tuhaf sesler var."', celiski: false },
      ],
      celiskiButon: 'Kanıtı Deftere İşle: "Makbuz bugüne ait, gerçekten kasabadan dönmüş"',
      celiskiSonuc: 'Yusuf hıçkırarak başını salladı: "Usta, hancı nerede? Dışarıda biri benim sesimle ıslık çalıyordu..."',
      icSes: 'VİCDAN [Başarılı]: Gerçek çırak. Dışarıda bırakırsan seher ayazında donar.',
      korku: false,
    },
    taklit: {
      baslik: 'Hancının Kiler Anahtarı & Kömür Notu', alt: 'Kapı altından itildi · Hancının el yazısı',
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
  leyla: {
    karakter: 'leyla', ad: 'Donmuş Gelin Leyla', gerilim: { insan: 0.48, taklit: 0.94 },
    insan: {
      baslik: 'Islak Nikâh Şahit Kâğıdı', alt: 'Gelin Leyla · Gözyaşı ve kardan mürekkebi dağılmış',
      satirlar: [
        { id: 'li1', metin: 'Gelin: Leyla — Yukarı Sancak Düğün Alayı.', celiski: false },
        { id: 'li2', metin: 'Tarih: Bugün, 14. Kış Günü · Kâğıt kenarı eriyen kardan yırtılmış, hâlâ ılık.', celiski: true },
        { id: 'li3', metin: 'İçinde kırık bir sedef saç tokası sarılı.', celiski: false },
      ],
      celiskiButon: 'Kanıtı Deftere İşle: "Kâğıt bugüne ait, gerçekten konvoydan kurtulmuş"',
      celiskiSonuc: 'Leyla titreyerek duvağını yüzüne bastırdı: "Arabamız devrildi, kimseyi bulamadım..."',
      icSes: 'VİCDAN [Başarılı]: Gerçek bir insan. Seher ayazında donmak üzere.',
      korku: false,
    },
    taklit: {
      baslik: 'Sararmış Eski Düğün İlanı', alt: 'Gelin Leyla · Kâğıt 40 yıllık gibi kuru ve gevrek',
      satirlar: [
        { id: 'lt1', metin: 'İlan: Yukarı Sancak — Gelin Leyla’nın Kış Alayı.', celiski: false },
        { id: 'lt2', metin: 'Yıl: 38 yıl önce · Alt not: "Alay geçitte çığ altında kaldı, kimse sağ çıkmadı."', celiski: true },
        { id: 'lt3', metin: 'Kâğıttan soğuk toprak ve eski küf kokusu geliyor.', celiski: false },
      ],
      celiskiButon: 'Çelişkiyi Yüzüne Vur: "O düğün alayı 38 yıl önce çığda öldü!"',
      celiskiSonuc: 'Duvağın altındaki ninni bir anda boğuk bir hırıltıya döndü. Yüzü kapı aralığına yapıştı: "Beni hâlâ hatırlayan var mı..."',
      icSes: 'ESKİ BİLGİ [Başarılı]: Kesin kanıt. Karşındaki şey taklitçi.',
      korku: true,
    },
  },
  hanci: {
    karakter: 'hanci', ad: 'Kayıp Hancı', gerilim: { insan: 0.62, taklit: 0.96 },
    insan: {
      baslik: 'Odunluk Demir Mandalı & Talaşlı Mendil', alt: 'Kayıp Hancı · Taze çam talaşı ve ılık kan kokuyor',
      satirlar: [
        { id: 'hi1', metin: 'Mendilin kenarında hancının eski baş harfleri işli.', celiski: false },
        { id: 'hi2', metin: 'Demir mandalın ucu yeni kırılmış; üzerinde taze çam kıymığı ve sıcak kan izi var.', celiski: true },
        { id: 'hi3', metin: 'Kumaş eriyen kardan sırılsıklam.', celiski: false },
      ],
      celiskiButon: 'Kanıtı Deftere İşle: "Mandal gerçekten içeriden kırılmış"',
      celiskiSonuc: 'Hancı öksürerek kapıya yaslandı: "Bana bile şüpheyle bakman doğru evlat... Ama gerçekten donuyorum."',
      icSes: 'VİCDAN [Başarılı]: Gerçek hancı. Kapıyı açarsan hanı birlikte kurtarırsınız.',
      korku: false,
    },
    taklit: {
      baslik: 'Kararmış Han Tapusu', alt: 'Kayıp Hancı · Kâğıt yıllardır kapalı bir sandıktan çıkmış gibi kupkuru',
      satirlar: [
        { id: 'ht1', metin: 'Belge: Kuzey Geçidi Hanı — Eski Mülkiyet Kaydı.', celiski: false },
        { id: 'ht2', metin: 'Arka sayfa notu: "Odunluğa indim, dönersem kapıyı üç kısa bir uzun vuracağım."', celiski: true },
        { id: 'ht3', metin: 'Kâğıdın üstünde tek bir kar damlası ya da talaş izi yok.', celiski: false },
      ],
      celiskiButon: 'Çelişkiyi Yüzüne Vur: "Gerçek hancı üç kısa bir uzun vururdu!"',
      celiskiSonuc: 'Hancının yüzündeki yorgun ifade bir maske gibi düştü. Boğuk bir kahkaha kapı aralığından içeri sızdı: "Parolayı unutmuşum..."',
      icSes: 'ESKİ BİLGİ [Başarılı]: Kesin kanıt. Kapıdaki şey hancı değil.',
      korku: true,
    },
  },
};

// Çapraz sorgu (karaktere göre, 2-5. kapılar)
export const GECE_KAPISI_CAPRAZ = {
  zubeyde: {
    soru: 'Sor: "Az önce Kâtip Selim geldi — onu geçitte gördün mü?"',
    insan: '"Kâtip Selim mi? Köprü başında sırtında kırmızı keseyle koşuyordu, ayağı kayıp kara düştü. Peşinde birileri var sandım."',
    taklit: '"Selim mi... O zaten iyi. Birazdan yaralı silahlı yolcu da kapıya gelir, hepimiz ısınırız."',
    taklitIpucu: '3. kapıdaki yaralı yolcu henüz gelmedi — geleceğini nereden biliyor?',
  },
  dervis: {
    soru: 'Sor: "Az önce Kâtip Selim geldi — geçitte sesini duydun mu?"',
    insan: '"Telaşlı adımlarla yanımdan koştu, kese şıngırtısını duydum. Nefesi kesilmişti garibin."',
    taklit: '"Kırmızı keseli kâtip mi? Şu an ocağın dibinde oturmuş defterini okuyor."',
    taklitIpucu: 'Hem kör hem dışarıda — kesenin rengini ve içeriyi görmesi imkânsız!',
  },
  bekir: {
    soru: 'Sor: "Bir saat önce yaşlı bir yolcu kapıya geldi — onu yolda gördün mü?"',
    insan: '"Üst patikadan tipide zar zor inen yaşlı bir yolcu gördüm, adımları karı yarıyordu."',
    taklit: '"O yaşlı yolcu sıcak ocağın başında ısınıyor ya. Kapıyı aç da ben de geçeyim."',
    taklitIpucu: 'İçeride kimin olduğunu dışarıdan görmesi imkânsız.',
  },
  kenan: {
    soru: 'Sor: "Bir saat önce yaşlı bir yolcu geldi — geçitte rastladın mı?"',
    insan: '"Atım devrilmeden az önce patikada gördüm, tipide zar zor yürüyordu."',
    taklit: '"O içeride oturuyor ya... Az sonra seher vaktinde son yolcu da gelecek, sürgüyü çek artık."',
    taklitIpucu: 'İçeriyi görmesi ve sıradaki kapıyı bilmesi imkânsız.',
  },
  yusuf: {
    soru: 'Sor: "Az önce yaralı biri kapıya geldi — onu dışarıda gördün mü?"',
    insan: '"Köprüde havaya bir el sıktı, sonra karanlıkta bir şeye bağırdı... Çok korktum usta."',
    taklit: '"Hancı da odunlukta zaten. Hepiniz aynı masada bekliyorsunuz, aç sürgüyü."',
    taklitIpucu: 'Hancının odunlukta kaybolduğunu dışarıdan bilmesi mümkün değil.',
  },
  leyla: {
    soru: 'Sor: "Az önce yaralı biri kapıya geldi — yolda gördün mü?"',
    insan: '"Silah sesini duydum, o tarafa koşmak istedim ama tipi göz gözü göstermedi..."',
    taklit: '"Yaralı yolcu da, hancı da hep buradalar. Sürgüyü çek de düğün başlasın."',
    taklitIpucu: 'Hancının kaybolduğunu ve içeriyi dışarıdan bilmesi imkânsız.',
  },
  hanci: {
    soru: 'Sor: "Az önce 4. vakitte biri kapıya geldi — geçitte kimseyi gördün mü?"',
    insan: '"Odunluktan çıkınca dışarıda insan seslerini taklit eden iki karaltı duydum — ama gerçek yolcular da tipide mahsur kalmış."',
    taklit: '"Hepsi odunluğun arkasında seni bekliyor. Kâtip Selim de onların yanında."',
    taklitIpucu: 'Gerçek hancı dışarıda Kâtip Selim’le hiç karşılaşmadı.',
  },
};

export const GECE_KAPISI_BEKLEME = {
  selim:   { insan: 'Selim soğuktan kesik kesik öksürdü, avucuyla tahtayı tekrar dövdü: "Donuyorum, parmaklarım koptu! Aç artık!"', taklit: 'On sekiz saniyedir tek kelime etmedi. Bu ayazda ne titredi, ne öksürdü — sadece aralığa sabitçe bakıyor.' },
  zubeyde: { insan: 'Zübeyde şalına daha sıkı sarınıp titreyerek öksürdü: "Evladım, dizlerim tutmuyor artık..."', taklit: 'Fırtına yüzüne vuruyor ama şalının ucu bile kıpırdamadı. Sabırsızlanmıyor — sanki soğuğu hiç hissetmiyor.' },
  dervis:  { insan: 'Derviş soğuktan titreyerek asasını tahtaya vurdu: "Bekçi, elim dondu, duyuyor musun?"', taklit: 'Saniyelerdir kıpırdamadan duruyor; kar omuzlarında birikiyor ama tek bir kez bile ürpermedi.' },
  bekir:   { insan: 'Bekir arkasındaki karanlığa dönüp küfretti, çizmesini eşiğe vurdu: "Geldiler diyorum, aç şu lanet sürgüyü!"', taklit: 'Peşinde canavar olduğunu söyledi ama saniyelerdir arkasına tek bir kez bile dönmedi. Taş gibi sessiz.' },
  kenan:   { insan: 'Kenan yaralı kolunu tutup inledi: "Kanım akıyor, aç artık şu kapıyı!"', taklit: 'Yaralı olduğunu söyledi ama tek bir kez bile inlemedi ya da kolunu tutmadı.' },
  yusuf:   { insan: 'Yusuf burnunu çekip hıçkırdı, küçük yumruklarıyla kapıya vurdu: "Usta çok üşüyorum, lütfen..."', taklit: 'Hiç ağlamadı, hiç üşümedi. Sadece soğuk bir fısıltı duyuldu: "Vaktin bol..."' },
  leyla:   { insan: 'Leyla dişleri birbirine vurarak ağladı: "Ne olur aç, ayaklarımı hissetmiyorum!"', taklit: 'İnce duvakla ayazda bekliyor ama tek bir titreme yok. Sadece kısık bir ninni mırıldanıyor.' },
  hanci:   { insan: 'Hancı acıyla inleyip omzunu kapıya yasladı: "Evlat... kan kaybediyorum, aç artık..."', taklit: 'Yaralı olduğunu söyledi ama tek bir kez bile inlemedi. Nefes sesi dahi gelmiyor.' },
};
