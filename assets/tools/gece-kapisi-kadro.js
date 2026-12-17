// Gece Kapısı — P3 tüm 8 karakterin ortak giriş, ücretsiz ayrıntı, insan sırrı,
// taklit kusuru, sabah açıklaması, canlı tanıklık kuralları ve defter eşleştirme bağları.
// DOM kullanmaz; hem tarayıcıda hem Node testlerinde çalışır.

export const KADRO_P3 = {
  selim: {
    vakit: 1,
    key: 'selim',
    ad: 'Kâtip Selim',
    ucretsizAyrinti: 'Başparmağının kenarında koyu bir leke var.',
    iddia: '“Kayalıkta defterimi suya düşürdüm, mührü hâlâ ıslak.”',
    insanSirri: 'Defterden kendi borcunu sildiği için kervancıdan kaçıyor.',
    taklitKusuru: 'Kaynar bakır tasta kırağı tutuyor; ıslak mührün altındaki toz kupkuru.',
    sabahAciklama: {
      insan: 'Yalanın nedeni borç. Kervancının ifadesi bunu doğruluyor.',
      taklit: 'Kaynar bakır tasta tutunan kırağı ve ıslak mührün altındaki kuru toz birlikte taklidi ele veriyor.',
    },
    kacirilanIpucu: {
      insan: 'Kaynar bakır tastaki sıcaktan irkilmesi ve suyun dağıttığı hesaplar, sakladığı şeyin borç olduğunu gösteriyordu.',
      taklit: 'Kaynar bakır tastaki kırağı ile ıslak mührün altındaki kuru toz birbirini yalanlıyordu.',
    },
    kanitYollari: ['el', 'goz', 'nefes', 'golge', 'belge'],
    eslesme: {
      bagId: 'selim_muhur_toz',
      soru: 'Sorgula: “Defter suya düştüyse koparılmış sayfalar ve mührün altındaki kuru toz nedir?”',
      insanCevap: '“O sayfaları ben kopardım. Borcumu kervancıdan saklıyorum, loncaya varırsam hesabım kesilir.”',
      taklitCevap: '“Önce defteri kuruttum.” Suya düşen defteri ayazda nasıl kuruttuğunu sorunca aynı cümleyi tekrarladı.',
      insanDefter: 'Eşleştirme (Selim): Borcunu gizlemek için defterden sayfa kopardığını itiraf etti.',
      taklitDefter: 'Eşleştirme (Selim): Suya düşen defter çelişkisini açıklayamayıp aynı cümleyi tekrarladı.',
    },
  },
  zubeyde: {
    vakit: 2,
    key: 'zubeyde',
    ad: 'Ebe Zübeyde',
    ucretsizAyrinti: 'Burnunun üstünde koyu lekeler, parmaklarında kirli bez sargılar var; gözleri yaşlı.',
    iddia: '“Üst yayladan geliyorum, miskin illeti yüzünden kimse kapı açmadı. Köşede tek başıma otururum.”',
    insanSirri: 'Cüzzam (miskin illeti) yüzünden ellerindeki sinirler uyuşmuş; sıcağı geç hissediyor, bu yüzden herkes onu taklitçi sanıp kovuyor.',
    taklitKusuru: 'Ebe Zübeyde hiçbir zaman taklitçi değildir; hastalığı yüzünden yanlış anlaşılır.',
    sabahAciklama: {
      insan: 'Ebe Zübeyde gerçekten masum bir insandı; hastalığı yüzünden ellerinde his kalmamıştı ama ne taklitçiydi ne de zararı vardı.',
      taklit: 'Ebe Zübeyde gerçekten masum bir insandı.',
    },
    kacirilanIpucu: {
      insan: 'Parmakları hastalıktan uyuştuğu için kaynar tasta irkilmemişti ama cep saatinde, ağıtta ve gölgesinde tamamen insandı.',
      taklit: 'Parmakları hastalıktan uyuştuğu için kaynar tasta irkilmemişti ama tamamen insandı.',
    },
    kanitYollari: ['el', 'goz', 'nefes', 'golge', 'belge'],
    eslesme: {
      bagId: 'zubeyde_koy_tarih',
      soru: 'Sorgula: “Ellerin neden hiç acımadı? Yüzündeki bu izler ne, doğruyu söyle.”',
      insanCevap: '“Miskin illeti evladım... Yıllar önce bulaştı, parmak uçlarımda his kalmadı. Ama yüreğim hâlâ sıcak, ağzımdan çıkan buhara bak.”',
      taklitCevap: '“Miskin illeti evladım... Yıllar önce bulaştı, parmak uçlarımda his kalmadı. Ama yüreğim hâlâ sıcak, ağzımdan çıkan buhara bak.”',
      insanDefter: 'Eşleştirme (Zübeyde): Cüzzam yüzünden ellerinde his kalmadığını itiraf etti; diğer tüm işaretleri insan.',
      taklitDefter: 'Eşleştirme (Zübeyde): Cüzzam yüzünden ellerinde his kalmadığını itiraf etti; diğer tüm işaretleri insan.',
    },
  },
  dervis: {
    vakit: 2,
    key: 'zubeyde',
    ad: 'Kör Derviş',
    ucretsizAyrinti: 'Tahta asasının ucu buz tutmuş; yüzünü sese doğru çeviriyor.',
    iddia: '“Çocukluktan beri gözüm görmez, tipi yolu sildi; ocağın kokusuna geldim.”',
    insanSirri: 'Tekkeden izinsiz çıktığı için şeyhinin öfkesinden çekiniyor.',
    taklitKusuru: 'Kör olduğunu söylediği halde kabartmasız ince divit yazısı taşıyor ve ağıt yankısı iki oktava bölünüyor.',
    sabahAciklama: {
      insan: 'Kabartma tekke izni ve bakır tastaki sıcak tepkisi gerçekten âmâ bir yolcu olduğunu doğruladı.',
      taklit: 'Kör birinin yazamayacağı ince el yazısı ve iki oktavlı ağıt yankısı taklidi ele veriyor.',
    },
    kacirilanIpucu: {
      insan: 'Kabartma çentikli yol izni ve soğuktan buz tutmuş tespih, gerçekten âmâ bir yolcu olduğunu gösteriyordu.',
      taklit: 'Kandil alevine ters düşen gölgesi ve kabartmasız ince el yazısı çelişiyordu.',
    },
    kanitYollari: ['el', 'goz', 'nefes', 'golge', 'belge'],
    eslesme: {
      bagId: 'dervis_korluk_kandil',
      soru: 'Sorgula: “Çocukluktan âmâyım diyorsun. Bu kâğıttaki ince yazıyı ve kandil rengini nereden biliyorsun?”',
      insanCevap: '“Şeyhime haber vermeden yola çıktım, o yüzden çekindim. Ama kâğıdımdaki çentikleri parmağımla okurum.”',
      taklitCevap: '“Kandilin sarı alevi gözümü aldı.” Kendi sözünü fark edince asasını sımsıkı kavrayıp sustu.',
      insanDefter: 'Eşleştirme (Derviş): İzinsiz yolculuk sırrını açtı; kabartma çentikleri sahici.',
      taklitDefter: 'Eşleştirme (Derviş): Kör olduğunu söylerken kandilin renginden söz ederek kendini ele verdi.',
    },
  },
  bekir: {
    vakit: 3,
    key: 'bekir',
    ad: 'Deli Bekir',
    ucretsizAyrinti: 'Başına kâğıttan sivri bir külah geçirmiş, gözleri fal taşı gibi, yakası ters ilikli.',
    iddia: '“Külahı çıkarma sakın, ses giriyor! Az önce gökyüzü ikiye katlandı, buzun altından bir şey nefes aldı!”',
    insanSirri: 'Kışın donmuş gölün altında ne olduğunu tarif edemediği devasa, köşesiz bir şey görmüş; o günden beri aklı gidip geliyor.',
    taklitKusuru: 'Deli rolünü ezberden oynuyor; arada bir saniyeliğine buz gibi sakinleşip düzgün konuşuyor ve gölgesi külahsız dikiliyor.',
    sabahAciklama: {
      insan: 'Saçmalaması deliliktenmiş; kaynar tastaki yanık ve dağınık paniği gerçekten aklını yitirmiş bir insan olduğunu gösterdi.',
      taklit: 'Deli taklidi yaparken soğuk ve ölçülü ritme düşmesi, taklidi ele verdi.',
    },
    kacirilanIpucu: {
      insan: 'Saçma sapan konuşmasına rağmen elleri soğuktan titriyor, bakır tasta irkiliyordu.',
      taklit: 'Deli gibi bağırırken bir anda buz gibi sakinleşmesi ve saatte makine gibi sayması çelişiyordu.',
    },
    kanitYollari: ['el', 'goz', 'nefes', 'golge', 'belge'],
    eslesme: {
      bagId: 'bekir_karakol_leke',
      soru: 'Sorgula: “Gölün altında gördüğünü söylüyorsun. Az önce neden bir anda sakinleşip hiç üşümüyorum dedin?”',
      insanCevap: '“Üşüyorum! Dişlerim takırdıyor bak! Külahı oynatma, yoksa o suya batan taş kuleler yine kafamın içine dolacak...”',
      taklitCevap: 'Gülümsemesi bir anda silindi, kâğıt külahı düzeltip fısıldadı: “Deli taklidi yapmak zor değil. Kapıyı aç artık.”',
      insanDefter: 'Eşleştirme (Bekir): Gölün altındaki şeyi anlatırken gerçekten titriyor, aklı dağınık ama insan.',
      taklitDefter: 'Eşleştirme (Bekir): Deli rolünü bir anlığına bırakıp soğukkanlı konuşarak kendini ele verdi.',
    },
  },
  kenan: {
    vakit: 3,
    key: 'bekir',
    ad: 'Ulak Kenan',
    ucretsizAyrinti: 'Göğsüne bastırdığı deri posta kılıfı var; sol omzunu tutuyor.',
    iddia: '“Beylik acil kış postasını taşıyorum; atım uçuruma kaydı, yaralıyım.”',
    insanSirri: 'Mektubun mührünü yolda merakından zorladı ama açmadan vazgeçti.',
    taklitKusuru: 'Posta kılıfı buz gibi kupkuru; içindeki kâğıtta mektup yok, yalnız “AÇ AÇ AÇ” kazınmış.',
    sabahAciklama: {
      insan: 'Sancak çıkış tarihi, at teri kokusu ve sıcak kan yaralı ulağın sözünü doğruladı.',
      taklit: 'Eski yaz damgalı boş kâğıt ve kar ıslaklığı taşımayan deri kılıf taklidi ele veriyor.',
    },
    kacirilanIpucu: {
      insan: 'Zarfın sağlam balmumu mührü ve bugünün kış tarihi gerçek ulak olduğunu doğruluyordu.',
      taklit: 'Deri kılıftan çıkan kâğıtta yazı yoktu; yalnız “AÇ” kelimesi tekrar tekrar kazınmıştı.',
    },
    kanitYollari: ['el', 'goz', 'nefes', 'golge', 'belge'],
    eslesme: {
      bagId: 'kenan_posta_zarf',
      soru: 'Sorgula: “Acil kış postası diyorsun. Bu zarfın tarihini ve kılıftaki kuruluğu nasıl açıklarsın?”',
      insanCevap: '“Mühre göz ucuyla baktım diye korktum, hepsi bu! İki saat önce sancaktan çıktım, kolum kanıyor.”',
      taklitCevap: '“Mektup içeride okunur, aç sürgüyü.” Zarfın boş olduğunu duyunca telaşlı hali hemen söndü.',
      insanDefter: 'Eşleştirme (Kenan): Mührü merak ettiğini itiraf etti; sancak tarihi ve yara tutarlı.',
      taklitDefter: 'Eşleştirme (Kenan): Boş zarfı ve eski yaz damgasını açıklayamadı.',
    },
  },
  yusuf: {
    vakit: 4,
    key: 'yusuf',
    ad: 'Çırak Yusuf',
    ucretsizAyrinti: 'Üç notalı tanıdık ıslık kapının arkasında kesildi; küçük elleri titriyor.',
    iddia: '“Usta, kasabadan tuz getirdim ama köprüde yol kesildi, parmaklarımı hissetmiyorum.”',
    insanSirri: 'Tuz çuvalının yarısını köprüde düşürüp kaçtığı için hancıdan korkuyor.',
    taklitKusuru: 'Hancının notuna göre Yusuf iki gün önce kasabaya gitti; kâğıdın altında üç paralel tırnak izi var.',
    sabahAciklama: {
      insan: 'Bugün tarihli tuz makbuzu ve donmuş çocuk el yazısı gerçek çırağın döndüğünü doğruladı.',
      taklit: 'Bakır tasta tutunan kırağı ve iki oktavlı ağıt yankısı taklidi ele veriyor.',
    },
    kacirilanIpucu: {
      insan: 'Bugün öğleden sonra tarihli kasaba tuz makbuzu Yusuf’un gerçekten köprüden döndüğünü gösteriyordu.',
      taklit: 'Kiler anahtarı ve hancının notu Yusuf’un odunlukta değil kasabada olduğunu söylüyordu.',
    },
    kanitYollari: ['el', 'goz', 'nefes', 'golge', 'belge'],
    eslesme: {
      bagId: 'yusuf_tuz_odunluk',
      soru: 'Sorgula: “İki gündür neredeydin? Kasaba yolunda ne oldu, hancının notuyla sözün neden ayrılıyor?”',
      insanCevap: '“Tuzun yarısını köprüde düşürdüm usta, hancı kızar diye çekindim! Ama makbuz cebimde, bugünün tarihi var.”',
      taklitCevap: '“Hancı odunlukta beni bekliyor...” Çocuk sesi hancının kalın sesiyle üst üste bindi.',
      insanDefter: 'Eşleştirme (Yusuf): Düşürdüğü tuzdan korktuğunu itiraf etti; bugünkü makbuz tutarlı.',
      taklitDefter: 'Eşleştirme (Yusuf): Odunluk ve kasaba çelişkisini açıklayamadı, sesi çiftlendi.',
    },
  },
  leyla: {
    vakit: 4,
    key: 'yusuf',
    ad: 'Gelin Leyla',
    ucretsizAyrinti: 'Başında yaban meyveli gelin tacı, uzun dalgalı saçları omuzlarına dökülmüş; gözlerini senden ayırmıyor.',
    iddia: '“Düğün alayından kaçtım bekçi. Bu dağda tek başına üşümüyor musun? Aç sürgüyü, sabaha kadar yanından ayrılmam.”',
    insanSirri: 'Zorla evlendirildiği ağanın düğün alayından kaçmış; bekçiyi yumuşatıp içeri girebilmek için sesini ve güzelliğini bilerek kullanıyor.',
    taklitKusuru: 'Güzelliğini avını yaklaştırmak için yem yapıyor; soğukta hiç titremiyor, tacı ıslak ama eli buz gibi ve kâğıdı 38 yıl önceki çığ ilanına ait.',
    sabahAciklama: {
      insan: 'İçeri girmek için cilvesine sığınmıştı ama gerçekten zorla evlendirilen bir gelindi; üşüyen elleri ve bugünkü şahit kâğıdı bunu doğruladı.',
      taklit: 'Büyüleyici yüzü bir yemdi; 38 yıl önceki çığ kaydı ve buz gibi mekanik duruşu taklidi ele veriyor.',
    },
    kacirilanIpucu: {
      insan: 'Yumuşak sözlerinin altında gerçekten titriyor, bugünkü ıslak nikâh kâğıdı konvoydan yeni kaçtığını gösteriyordu.',
      taklit: 'Ayazda tek kez ürpermeden gözlerinin içine bakıyor, kâğıdı 38 yıl önceki çığdan kalmaydı.',
    },
    kanitYollari: ['el', 'goz', 'nefes', 'golge', 'belge'],
    eslesme: {
      bagId: 'leyla_alay_yil',
      soru: 'Sorgula: “Bu kadar sakin bakıp neden bu geceye dair tek bir isim vermiyorsun? Kâğıdındaki yıl neden tutmuyor?”',
      insanCevap: '“Yüzüme bakıp acırsın sandım bekçi, yoksa beni geri verirsin diye korktum... O evlilikten kaçtım, ama kâğıdım bugüne ait, hâlâ ıslak.”',
      taklitCevap: 'Başını yana eğip ince, soğuk bir gülümsemeyle fısıldadı: “Bana bakarken yılı niye soruyorsun bekçi? Sürgüyü çek, hepsi geçer.”',
      insanDefter: 'Eşleştirme (Leyla): İçeri girmek için rol yaptığını itiraf etti; evlilikten yeni kaçmış, gerçek insan.',
      taklitDefter: 'Eşleştirme (Leyla): 38 yıllık kayıtla yüzleşince cazibe maskesi düştü, soruyu geçiştirdi.',
    },
  },
  hanci: {
    vakit: 5,
    key: 'hanci',
    ad: 'Kayıp Hancı',
    ucretsizAyrinti: 'Kapıya iki ağır vuruş indi; omuzları kardan bembeyaz.',
    iddia: '“Odunluk kirişi çöktü, zor çıktım — kendi hanımın kapısında donacağım!”',
    insanSirri: 'Odunlukta yaratıklardan birinin izini görüp korkudan kapıyı içeriden sürgüledi.',
    taklitKusuru: 'Gerçek hancı dönerse “üç kısa bir uzun” vuracağını yazmıştı; kâğıtta tek talaş izi yok.',
    sabahAciklama: {
      insan: 'Kırık demir mandal, taze çam kıymığı ve sıcak kan gerçek hancının döndüğünü doğruladı.',
      taklit: 'Parolayı unutan iki vuruş ve yıllanmış kuru tapu kâğıdı taklidi ele veriyor.',
    },
    kacirilanIpucu: {
      insan: 'Taze çam talaşlı ıslak mendil ve kırık mandal gerçekten odunluktan çıktığını gösteriyordu.',
      taklit: 'Han tapusunun arkasında “üç kısa bir uzun vuracağım” parolası yazılıydı.',
    },
    kanitYollari: ['el', 'goz', 'nefes', 'golge', 'belge'],
    eslesme: {
      bagId: 'hanci_parola_mandal',
      soru: 'Sorgula: “Odunluktan döndüm diyorsun. Kapıyı neden kendi parolanla vurmadın?”',
      insanCevap: '“Kiriş düşünce korkudan aklım çıktı evlat, mandalı zor kırdım! Mendilimdeki talaş hâlâ ıslak.”',
      taklitCevap: '“Parola mı? Kendi hanıma parola mı vereceğim?” Yüzündeki yorgun ifade silindi, gözleri sabitlendi.',
      insanDefter: 'Eşleştirme (Hancı): Odunluktaki korkusunu itiraf etti; kırık mandal ve talaş sahici.',
      taklitDefter: 'Eşleştirme (Hancı): Kendi kapı parolasını hatırlayamadı.',
    },
  },
};

// P3: Canlı tanıklık kuralları — yalnız ocakta canlı bulunan (ölmüş/kayıp/kovulmuş olmayan) karakterler
// kendi vakitlerinden sonra gelen ziyaretçiler hakkında gördükleri olayları anlatabilir.
export const TANIKLIK_KURALLARI = [
  {
    id: 'tanik_selim_zubeyde',
    tanik: 'selim',
    hedef: 'zubeyde',
    minVakit: 2,
    celisenIddia: 'Aşağı köy / üst yayla güzergâhı',
    metin: 'Ocaktaki Selim alçak sesle fısıldadı: “Gelirken aşağı köyün iki kış önce boşaltıldığını duydum; üst yayla yolunda ise gerçekten bir fener gördüm.”',
  },
  {
    id: 'tanik_selim_dervis',
    tanik: 'selim',
    hedef: 'dervis',
    minVakit: 2,
    celisenIddia: 'Kör Derviş’in görme iddiası',
    metin: 'Ocaktaki Selim başını eğdi: “Geçitte yaşlı bir dervişin asa sesini duydum; gerçek Derviş çocukluktan âmâdır, kâğıdında kabartma çentikler taşır.”',
  },
  {
    id: 'tanik_zubeyde_bekir',
    tanik: 'zubeyde',
    hedef: 'bekir',
    minVakit: 3,
    celisenIddia: 'Donmuş göl kıyısındaki fısıltılar',
    metin: 'Ocaktaki Zübeyde şalını düzeltti: “Deli Bekir’i bilirim, kış boyu başında o kâğıt külahla gezer. Külahını çıkar dersen elleri titrer ama gözünü kaçırmaz.”',
  },
  {
    id: 'tanik_dervis_bekir',
    tanik: 'dervis',
    hedef: 'bekir',
    minVakit: 3,
    celisenIddia: 'Gölün altındaki ses',
    metin: 'Ocaktaki Derviş kulağını dikti: “Ben gelirken göl kıyısından deli gülüşü değil, boğuk bir hıçkırık duydum; gerçek Bekir deliliğini gösteriş için oynamaz.”',
  },
  {
    id: 'tanik_zubeyde_kenan',
    tanik: 'zubeyde',
    hedef: 'kenan',
    minVakit: 3,
    celisenIddia: 'Sancak postasının tarihi',
    metin: 'Ocaktaki Zübeyde mırıldandı: “Sancaktan akşamüstü atlı çıkmıştı; gerçek ulak bugünün mührünü ve ıslak deri kılıf taşır.”',
  },
  {
    id: 'tanik_dervis_kenan',
    tanik: 'dervis',
    hedef: 'kenan',
    minVakit: 3,
    celisenIddia: 'Ulak atının sesi',
    metin: 'Ocaktaki Derviş başını salladı: “Kayalıkta kişneyen bir at sesi duydum; gerçekten oradan düştüyse kılıfında kar ve at teri kokusu vardır.”',
  },
  {
    id: 'tanik_bekir_yusuf',
    tanik: 'bekir',
    hedef: 'yusuf',
    minVakit: 4,
    celisenIddia: 'Köprüdeki sesler ve kasaba yolculuğu',
    metin: 'Ocaktaki Bekir külahının ucunu sıktı: “Köprüde çocuk ıslığı duydum ama iki ayrı yönden geliyordu. Gerçek Yusuf kasabadan tuz çuvalıyla döner, eli tuz kokar.”',
  },
  {
    id: 'tanik_kenan_yusuf',
    tanik: 'kenan',
    hedef: 'yusuf',
    minVakit: 4,
    celisenIddia: 'Kasaba yolu ve köprü',
    metin: 'Ocaktaki Kenan kolunu tuttu: “Kasaba çıkışında tuz çuvalı taşıyan bir çocuk gördüm; makbuzu bugüne ait olmalı.”',
  },
  {
    id: 'tanik_bekir_leyla',
    tanik: 'bekir',
    hedef: 'leyla',
    minVakit: 4,
    celisenIddia: 'Yukarı Sancak düğün alayı',
    metin: 'Ocaktaki Bekir kaşlarını çattı: “Bu geçitte 38 yıl önce bir düğün alayı çığ altında kaldı; bugünkü kâğıtla eski ilanı karıştırma.”',
  },
  {
    id: 'tanik_kenan_leyla',
    tanik: 'kenan',
    hedef: 'leyla',
    minVakit: 4,
    celisenIddia: 'Yukarı Sancak düğün konvoyu',
    metin: 'Ocaktaki Kenan iç geçirdi: “Yukarı Sancak’ta bugün gerçekten bir düğün alayı yola çıktı; ama kâğıdın bugüne ait ve ıslak olması gerek.”',
  },
  {
    id: 'tanik_yusuf_hanci',
    tanik: 'yusuf',
    hedef: 'hanci',
    minVakit: 5,
    celisenIddia: 'Hancının kapı parolası',
    metin: 'Ocaktaki Yusuf fısıldadı: “Usta odunluğa inmeden önce bana ‘dönersem üç kısa bir uzun vururum’ demişti; bir de mendili hep çam talaşı kokar.”',
  },
  {
    id: 'tanik_leyla_hanci',
    tanik: 'leyla',
    hedef: 'hanci',
    minVakit: 5,
    celisenIddia: 'Odunluk yönündeki ses',
    metin: 'Ocaktaki Leyla titredi: “Hanın arkasındaki odunlukta demir kırılma sesi duydum; gerçek hancıysa üstünde talaş ve taze kar izi olur.”',
  },
];

// Ocaktaki canlı (içeride, kayıp/ölmüş değil, kovulmamış) tanıkların mevcut hedefe verebileceği tanıklıkları döndürür.
// Bir karakter henüz görmediği (kendi vaktinden önceki veya kendi) bir olayı bilemez.
export function canliTanikliklariAl({ vakit, hedefKarakter, icerideCanliKarakterler = [] }) {
  const canlilar = new Set(icerideCanliKarakterler);
  return TANIKLIK_KURALLARI.filter((t) => {
    if (t.hedef !== hedefKarakter) return false;
    if (vakit < t.minVakit) return false;
    if (!canlilar.has(t.tanik)) return false;
    const tanikMeta = KADRO_P3[t.tanik];
    if (!tanikMeta || tanikMeta.vakit >= vakit) return false;
    return true;
  });
}

// İki ifade arasında anlamlı bir bağ varsa ilgili çapraz soru tanımını döndürür.
// Her ifade { id, vakit, karakter, tur: 'iddia' | 'bulgu' | 'tanik', metin } şeklindedir.
export function ifadeleriEslestir(ifadeA, ifadeB, aktifVakit, aktifKarakter) {
  if (!ifadeA || !ifadeB || ifadeA.id === ifadeB.id) return null;
  if (ifadeA.vakit !== aktifVakit || ifadeB.vakit !== aktifVakit) return null;
  if (ifadeA.karakter !== aktifKarakter || ifadeB.karakter !== aktifKarakter) return null;
  const turler = new Set([ifadeA.tur, ifadeB.tur]);
  // İddia + Bulgu, İddia + Tanık, veya Bulgu + Tanık anlamlı bir çapraz soru açar.
  const gecerliBag =
    (turler.has('iddia') && turler.has('bulgu')) ||
    (turler.has('iddia') && turler.has('tanik')) ||
    (turler.has('bulgu') && turler.has('tanik'));
  if (!gecerliBag) return null;
  const meta = KADRO_P3[aktifKarakter];
  if (!meta?.eslesme) return null;
  return {
    ...meta.eslesme,
    tanikBonusu: turler.has('tanik') ? 1 : 0,
  };
}

// 8 karakter için dallanan 2 katmanlı karşılıklı konuşma (0 dikkat).
// İlk soru tanışma; ardından 2 takip sorusu ve 1 derin insani/lore sorusu (derin: true) açılır.
// Hiçbiri kimliği bedava ele vermez; her karakterin kendi sesi, hüznü, küçük mutluluğu ve kusuru vardır.
export const KARAKTER_SOHBET = {
  selim: [
    {
      id: 'selim_kervan',
      soru: '“Kimsin sen? Kervana ne oldu?”',
      insan: '“Selim. Kuzey kervanının kâtibiyim. Üç katır kayalıkta ürküp yükle beraber uçtu gitti. İşin komiği ne biliyor musun? Benim kervancıya üç yıllık borcum da o katırların sırtındaydı. Kıyamet kopacaksa bugün kopsun dedim, koşa koşa buraya geldim.”',
      taklit: '“Kâtip Selim. Üç katır kayalıkta ürktü, herkes dağıldı. Işığını gördüm, yürüdüm. Bu gece ne kadar durgun.”',
    },
    {
      id: 'selim_disari',
      soru: '“Gülüyorsun ama elin titriyor. Dışarıda ne gördün?”',
      insan: '“Gülmüyorum, çenem kilitlendi. Karda biri benim sesimle bana küfretti. Feneri çevirdim, yüzü yoktu, iki uzun gölge duruyordu sadece. Şimdi arkamda mı, bir baksana?”',
      taklit: '“Dışarıda tipi var, başka bir şey yok. İnsanlar karanlıkta kendi sesinden korkar. Ben korkmam.”',
    },
    {
      id: 'selim_sir',
      soru: '“Borcum uçtu dedin, yalan söyleme. Benden ne saklıyorsun?”',
      insan: '“Tamam, yalan yok. Defterden kendi borç sayfalarımı ben kopardım, suya düştü diye uydurdum. Hırsız de, korkak de, ne dersen de. Ama bu ayazda bırakma beni.”',
      taklit: '“Saklayacak neyim olsun? Rakamlar yerli yerinde, defterim tam. İnsanların telaşı bana hep tuhaf gelir.”',
    },
    {
      id: 'selim_lore',
      derin: true,
      soru: '“Kervan defterinde bu hanla ilgili bir şey var mıydı?”',
      insan: '“Vardı. Geçen kış eski hancının loncaya yazdığı bir mektup kalmış son sayfada, hiç gitmemiş. ‘Dağın altındaki tuzlu su yükseliyor, bu kış kimseyi geçirmeyin’ yazmış. Saçma geldiydi o gün. Şimdi pek saçma gelmiyor.”',
      taklit: '“Eski defterlerde hep aynı satırlar yazılı: su yükselir, kapı açılır. Bunu bilmeyen yalnız sen kalmışsın bekçi.”',
    },
    {
      id: 'selim_tekrar',
      sikistir: true,
      soru: '“Dur bir dakika. Az önce anlattığın hikâyeyi baştan, tek tek tekrar anlat.”',
      insan: '“Ne baştan anlatacağım be! Kayalıkta üçüncü katır kaydı, arkadaki ip koptu, kervancı bağırırken ben defteri kapıp kaçtım. Yemin ederim bu soğukta aklımı oynatacağım!”',
      taklit: '“Üç katır kayalıkta ürktü, yükle beraber uçurumdan yukarı düştüler. Kervancı gülüyordu. Işığı görünce buraya kadar yürüdüm.”',
    },
  ],
  zubeyde: [
    {
      id: 'zubeyde_dogum',
      soru: '“Kimsin teyze? Yüzündeki bu lekeler, ellerindeki sargılar ne?”',
      insan: '“Zübeyde ebe. Öyle geri çekilme evlat, miskin illeti bu — eski cüzzam. İki evin kapısına vurdum, yüzümü görünce tüfek doğrulttular. Yirmi yıldır insanların bakışından donmadım, bu ayazdan da korkmam. Ama dışarıdaki o şeylerden değilim, elimi kessem sıcak kan akar.”',
      taklit: '“Zübeyde ebe benim evladım. Korkma, miskin illeti bu — eski cüzzam.”',
    },
    {
      id: 'zubeyde_disari',
      soru: '“Bu halde tipide nasıl yürüdün? Yolda ne gördün?”',
      insan: '“Üst yaylada kimse gitmeyince gariban bir gelinin doğumuna ben gittim; çocuk da sağ, ana da. Dönüşte geçidin ağzında iki kış önce gömdüğümüz komşum Şerife beni çağırdı. Dönüp bakmadım bile; ölüyle konuşulmaz.”',
      taklit: '“Üst yaylada doğum vardı, şalımı kulaklarıma bastırıp yürüdüm.”',
    },
    {
      id: 'zubeyde_neden',
      soru: '“İçeride başkaları da olursa seni görmek istemezler. Neden buraya geldin?”',
      insan: '“Görmek istemeyen gözünü çevirsin. Kaçının anasını, çocuğunu bu ellerle kurtardım ben! Kapının dibinde kendi köşemde otururum, kimsenin tasına el sürmem. Ama beni o yaratıklardan sanıp ölüme atarsan vebali boynundadır.”',
      taklit: '“Kapının dibinde tek başıma otururum, kimseye yaklaşmam.”',
    },
    {
      id: 'zubeyde_lore',
      derin: true,
      soru: '“Köylüler neden bu kadar korkuyor? Dışarıdakilerle hastalığın ne ilgisi var?”',
      insan: '“İnsan korkunca ilk kendine benzemeyeni yakar evlat. Geçen hafta aşağı köyde yüzü yanık bir çobanı taklitçi diye ahıra kilitlemişler. Dışarıdaki o şeyler kadar senin şu kapıdaki korkun da öldürüyor.”',
      taklit: '“İnsan korkunca kendine benzemeyeni yakar evladım.”',
    },
    {
      id: 'zubeyde_tekrar',
      sikistir: true,
      soru: '“Teyze, az önce söylediklerini bir daha tekrarla. Emin olmam gerek.”',
      insan: '“Yüzüme bakıp inanmıyorsun değil mi? Üst yaylada Fatma gelinin doğumuna gittim, iki gündür gözüme uyku girmedi. Korkuyorsan kapa sürgüyü, sabah donmuş ölümü eşiğinde bulursun.”',
      taklit: '“Yüzüme bakıp inanmıyorsun değil mi evladım... Üst yaylada Fatma gelinin doğumuna gittim.”',
    },
  ],
  dervis: [
    {
      id: 'dervis_yol',
      soru: '“Kimsin? Gözlerin görmezken bu tipide hanı nasıl buldun?”',
      insan: '“Derviş derler. Çocukluktan beri görmem, karanlıktan da korkmam. Hatta böyle gecelerde biraz rahatlarım, herkes benimle eşit olur. Hanın bacasındaki meşe kokusunu yüz adımdan aldım, güzel odun yakmışsın.”',
      taklit: '“Derviş. Kırk yıllık yolun taşını ayağım ezbere bilir. Seni yormak istemem, kapının dibinde sessizce oturup sabahı beklerim.”',
    },
    {
      id: 'dervis_tekke',
      soru: '“Tekkeden bu vakitte niye çıktın?”',
      insan: '“Şeyhim izin vermedi. Aşağı köyde hasta bir ihtiyar vardı, son duasını okumaya indim. Bir de yıllar önce ablamı köyde bırakıp tekkeye kapanmıştım, o günden beri hasta haberi alınca yerimde duramıyorum.”',
      taklit: '“Tekke boşaldı bekçi. Herkes sustu, ben de yürümeye devam ettim. Sıcak bir köşe yeter, kimseye yük olmam.”',
    },
    {
      id: 'dervis_ses',
      soru: '“Dışarıda tuhaf bir şey duydun mu?”',
      insan: '“Asamın sesi karda yankılanmadı. Ama iki adım arkamda biri benim gibi ağır ağır nefes alıyordu. Ben durdum, o da durdu. Allah aşkına aç şu kapıyı.”',
      taklit: '“Kış gecesi her şey konuşur. Rüzgâr da insan sesine benzer, insan da rüzgâra. Korkacak bir şey yok, sürgüyü çek.”',
    },
    {
      id: 'dervis_lore',
      derin: true,
      soru: '“Şeyhin neden inmene izin vermedi?”',
      insan: '“Üç gündür rüzgârda deniz tuzu kokusu var dedi. İki bin sekiz yüz metrede deniz ne arar? Ama haklıymış, az önce yüzüme vuran karın tadı tuzluydu.”',
      taklit: '“İhtiyar adam işte, her kış aynı şeyi söyler. Kapıyı aç da biraz ısınayım.”',
    },
    {
      id: 'dervis_tekrar',
      sikistir: true,
      soru: '“Dediğini bir daha söyle. Tekkeden çıkarken tam olarak ne oldu?”',
      insan: '“Şeyh avlu kapısını sürgülemişti, ben arka duvardan atladım. Dizim taşa vurdu, hâlâ sızlıyor. İhtiyar ölmeden yetişeyim dedim, yetişemedim.”',
      taklit: '“Tekke boşaldı bekçi. Herkes sustu, ben de gözlerimi açıp yürümeye devam ettim. Sıcak bir köşe yeter.”',
    },
  ],
  bekir: [
    {
      id: 'bekir_karakol',
      soru: '“Kimsin sen? Başındaki o kâğıt külah ne iş?”',
      insan: '“Bekir! Deli Bekir derler köyde, ama deli olan onlar. Bu külahı çıkarırsam tepemden ıslak bir mırıltı giriyor. Tuzun var mı, tuz? Çizmeme iki tutam dökeyim de izimi yalamasınlar. Aç hadi, gözleri suyun üstüne çıktı diyorum!”',
      taklit: '“Deli Bekir. Külahım beni koruyor. Gökyüzü katlandı, yıldızlar düştü, çok korkuyorum. Şimdi kapıyı açar mısın, içeride sessizce otururum.”',
    },
    {
      id: 'bekir_yara',
      soru: '“Dışarıda tam olarak ne gördün?”',
      insan: '“Anlatamam ki! Gölün dibinde minare gibi kara taşlar var ama ucu göğe değil toprağın içine doğru uzuyor; baktıkça gözümün ölçüsü bozuluyor! Az önce koca bir şey karı yardı, üstünde ıslak gözler açılıp kapanıyor... Bak, hâlâ kulağımda fokurduyor!”',
      taklit: '“Çok büyük bir canavar gördüm, korkunçtu. Herkes kaçtı. Ben de çok korkuyorum bak — deliyim ya, titremem lazım.”',
    },
    {
      id: 'bekir_emir',
      soru: '“Doğru söyle, aklın başında mı senin?”',
      insan: '“Başımda olsaydı bu dağda ne işim var? Geçen kış göl donunca buzun üstüne yattım, aşağıda sönmeyen yeşil bir kapı vardı. O kapıyı görenin aklı kalır mı? Sen de bakma sakın, pencereden bile bakma.”',
      taklit: '“Aklım başımda değil, evet, tamamen deliyim. Zararsızım. Bir köşede kendi kendime konuşurum, seni hiç rahatsız etmem.”',
    },
    {
      id: 'bekir_lore',
      derin: true,
      soru: '“Gölün altında gördüğün şeyle bu kapıya gelenlerin ne ilgisi var?”',
      insan: '“Gölün dibindeki uyandı mı ne yaptı, bilmem... Ama uykusunda sayıklıyor. Dışarıda gezen bu suratlar onun sayıklaması, anladın mı? Kendi suratları yok, bizimkini çamurdan yoğuruyorlar. O yüzden külahı çıkarma diyorum ya!”',
      taklit: '“Göl mü? Ha, evet, soğuk göl. Hepsi oradan çıktı. Bunları içeride anlatırım, sürgüyü çek.”',
    },
    {
      id: 'bekir_tekrar',
      sikistir: true,
      soru: '“Bekir, dur. Az önce gördüğünü baştan anlat, bu sefer saçmalamadan.”',
      insan: '“Saçmalamıyorum ki! Kendi gözümle gördüm, gölün ortasında buz yarılınca su aşağı değil yukarı aktı. Yukarı! İnanmıyorsan git kendin bak, külahı da alma benden!”',
      taklit: '“Gökyüzü katlandı, buzun altındaki gözler kapandı, ben de güldüm. Bak, hiç titremiyorum bile. Sürgüyü çek artık.”',
    },
  ],
  kenan: [
    {
      id: 'kenan_posta',
      soru: '“Kimsin sen? Bu fırtınada ne taşıyorsun?”',
      insan: '“Ulak Kenan. Sancak beyinden geçit karakoluna mühürlü emir. Dürüst olayım bekçi: emirde bu geçidi mühürleyip gerekirse hanı yakmak yazıyor. Ben kâğıdı götürmeye çıktım ama insanı diri diri soğuğa bırakamam.”',
      taklit: '“Ulak Kenan. Sancak beyinin mühürlü emri. Bu kapıda bekletilmek devlet vazifesine aykırıdır. Sürgüyü derhal çek.”',
    },
    {
      id: 'kenan_at',
      soru: '“Atına ne oldu, yaralı mısın?”',
      insan: '“Omzumun üstüne düştüm, kemik çıktı sandım. Ağzımdan kan geldi diye korkma, düşerken dudağımı ısırdım. Atı ürküten şey iki ayağı üstünde, boyu çam ağacı kadar uzundu; hâlâ bacaklarım tutmuyor.”',
      taklit: '“Atım buzda kaydı ama yaram yüzeysel. Kılıfım kuru, vazifem aksamadan ilk ışıkta yola çıkarım.”',
    },
    {
      id: 'kenan_muhur',
      soru: '“Zarfın mührü oynanmış gibi. Açmaya mı çalıştın?”',
      insan: '“Açtım be bekçi, ucundan baktım! Bizi ölüme mi yolluyorlar diye merak ettim. ‘Geçitte sağ kalanı bile indirmeyin’ yazıyordu... Kâğıdı geri kapattım ama elim ayağım kesildi. İçeride kaç kişi var?”',
      taklit: '“Mühre dokunmadım bile. Devletin mührü bozulmaz. Sen kâğıda değil emre bak.”',
    },
    {
      id: 'kenan_lore',
      derin: true,
      soru: '“Sancak beyi bu hanı neden mühürlemek istiyor?”',
      insan: '“İki haftadır geçitten inen tek bir yolcu yok. Beyin kâtibi, otuz yıl önceki kışta da aynı tuzlu rüzgârın estiğini ve aşağı köyden üç hanenin boşaldığını söyledi. Korkuyorlar bekçi, hepimizi burada bırakacaklar.”',
      taklit: '“Kış yolu kapandı, emir bu kadar. Fazla soru soran bekçiler sabahı zor görür.”',
    },
    {
      id: 'kenan_tekrar',
      sikistir: true,
      soru: '“Yavaş ol. Atın tam nerede devrildi, baştan anlat.”',
      insan: '“Kırık köprünün iki yüz adım yukarısında, çam köküne takıldı. Eyerin kayışı koptu, sol omzum taşın üstüne geldi. Bana sorgu mu çekiyorsun, içeride donmadan sarayım şu kolu!”',
      taklit: '“Atım kırık köprüde kaydı ama hiç ses çıkarmadı. Zaten iki gündür nefes almıyordu. Kılıfım kuru, merak etme.”',
    },
  ],
  yusuf: [
    {
      id: 'yusuf_nerede',
      soru: '“Yusuf? İki gündür neredeydin sen?”',
      insan: '“Usta, kızma ne olur. Tuz çuvalını aldım ama köprüde fırtına patladı, yarısı dereye döküldü. Hancı çok kızar diye dönemedim. Bak cebimde sana kasabadan iki tane kuru incir getirmiştim, ezilmiş ama hâlâ sağlam.”',
      taklit: '“Kasabadan geldim usta, sonra odunluğa baktım ama kimse yoktu. Çok üşüdüm, ellerimi hissetmiyorum. Beni içeri al, bir daha geç kalmam.”',
    },
    {
      id: 'yusuf_hanci',
      soru: '“Hancıyı dışarıda gördün mü?”',
      insan: '“Odunluğun kapısı açıktı, içi kar dolmuştu. Seslendim, cevap gelmedi. Sadece çamların arkasından çok uzun bir şey bana baktı.”',
      taklit: '“Hancı iyi usta, birazdan o da gelecek. Sen kapıyı aç, ocağın başında birlikte bekleyelim.”',
    },
    {
      id: 'yusuf_islik',
      soru: '“Az önce ıslığın niye yarıda kesildi?”',
      insan: '“Dudaklarım çatladı, kan tadı geliyor. Bir de arkamdan biri benim ıslığımı aynen çaldı. Ağzım açılmıyor soğuktan, niye öyle bakıyorsun bana?”',
      taklit: '“Nefesim biraz daraldı usta, kusura bakma. Bak sakinleştim bile. İçeri alırsan ocağa odun taşır, hiç sesimi çıkarmadan otururum.”',
    },
    {
      id: 'yusuf_lore',
      derin: true,
      soru: '“Köprüde başka bir şey gördün mü?”',
      insan: '“Hancının pirinç feneri karın üstünde duruyordu. Dokundum, hâlâ ılıktı. Ama etrafında tek bir ayak izi bile yoktu, sanki biri gökten bırakmış.”',
      taklit: '“Kar her şeyi örtmüş usta, bir şey görünmüyor. Aç artık şu kapıyı.”',
    },
    {
      id: 'yusuf_tekrar',
      sikistir: true,
      soru: '“Yusuf, dur. Kasabadan dönerken tam olarak ne oldu, baştan söyle.”',
      insan: '“Bakkalda para üstünü eksik verdi sandım, geri döndüm, o yüzden akşama kaldım usta. Köprüye geldiğimde hava kararmıştı, çuval elimden kaydı. Kızma ne olur...”',
      taklit: '“Kasabadan geldim usta, bakkal bana iki tuz çuvalı verdi. Sonra odunluğa baktım, sen oradaydın ama hiç konuşmadın.”',
    },
  ],
  leyla: [
    {
      id: 'leyla_alay',
      soru: '“Kimsin? Bu taçla, bu elbiseyle gecenin bu vaktinde burada ne arıyorsun?”',
      insan: '“Leyla. Zorla verdikleri adamın alayından tipi basınca indim, kaçtım. Bak, sesim titriyor ama gülümsüyorum, çünkü yüzüme bakan kapıyı kolay kolay kapatmaz. Sen de kapatma bekçi... Beni o adamlara geri yollama.”',
      taklit: '“Leyla. Bu dağda kaç gecedir tek başına bekliyorsun bekçi? Gözlerin yorgun. Sürgüyü çek, ocağın başında saçlarımı kuruturken sana eski şarkılar söylerim. Dışarıyı unutursun.”',
    },
    {
      id: 'leyla_soguk',
      soru: '“Bu ince elbiseyle ayazda nasıl duruyorsun? Hiç üşümüyor musun?”',
      insan: '“Üşümez olur muyum, ayak parmaklarım morardı, dişlerim birbirine vuruyor. Güçlü görünmeye çalışıyorum ki acıyıp geri çevirmeyesin. Ne olur artık aç kapıyı.”',
      taklit: '“Gözlerime bak bekçi, soğuk beni hiç tutmaz. Ellerim yumuşacık, istersen aralıktan uzatayım da dokun. Sadece şu demiri kenara çek.”',
    },
    {
      id: 'leyla_ninni',
      soru: '“Neden bu kadar yakın durup fısıldıyorsun? Ne saklıyorsun?”',
      insan: '“Peşimden adam salmışlardır diye korkuyorum, sesim dışarı taşmasın. Başka bir şeyim yok, tek derdim sabaha sağ çıkmak. Yemin ederim.”',
      taklit: '“Yakın duruyorum ki sesim sadece sana girsin. Bu handaki diğerleri seni anlamaz bekçi. İkimiz kalsak yeter.”',
    },
    {
      id: 'leyla_lore',
      derin: true,
      soru: '“Başındaki o yaban meyveli taç ne? Bu mevsimde nereden buldun?”',
      insan: '“Yukarı köyde kış düğünlerinde kuru kızılcıkla dağ mersini örerler, alkarısı gelini almasın diye. Komik değil mi? Alkarısından kaçayım derken tipide kaldım; atlar gökteki o yeşil yarığı görünce arabayı devirdi.”',
      taklit: '“Dağın gelini böyle takar bekçi. Sen de beğendin, gözünü alamıyorsun. Hadi, fazla bekletme beni.”',
    },
    {
      id: 'leyla_tekrar',
      sikistir: true,
      soru: '“Bana öyle bakmayı kes. Alaydan nasıl kaçtığını baştan, doğru düzgün anlat.”',
      insan: '“Tamam, oyun oynamayayım... Arabayı durdurup mola verdiler, herkes ateşe bakarken karanlığa yürüyüp gittim. Ayakkabımın biri çamura saplandı, tek çorapla yürüdüm buraya kadar. Şimdi inandın mı?”',
      taklit: '“Arabayı durdurdular, herkes ateşe bakarken karanlığa yürüyüp gittim. Ayakkabılarım hiç ıslanmadı, çünkü yere basmadım.”',
    },
  ],
  hanci: [
    {
      id: 'hanci_odunluk',
      soru: '“Gecedir neredeydin? Odunluğa inip neden dönmedin?”',
      insan: '“Kiriş başıma çöktü evlat, kapı da dışarıdan donup sıkıştı. Saatlerce mandalı taşla dövdüm. Dışarı çıktığımda senin sesinle bana gelme diyen bir şey duydum. Kendi hanıma korkarak yürüdüm.”',
      taklit: '“Odunluğun kapısı üstüme kilitlendi evlat. Zor açtım, hemen koştum. Kendi hanımın kapısında beni sorguya mı çekiyorsun?”',
    },
    {
      id: 'hanci_sir',
      soru: '“Bu handa ne oluyor? Bu şeyler nereden geliyor?”',
      insan: '“Odunluğun altında eski bir taş kapak var. Otuz yıl önce babamla mühürlemiştik. Bu kış içeriden zorlanmaya başladı. Sana baştan söylemedim, kaçıp gidersin sandım. Hakkını helal et.”',
      taklit: '“Kışın dağda her şey olur evlat. Fazla düşünme, sürgüyü çek de ocağı harlayalım. Sabaha bir şey kalmadı.”',
    },
    {
      id: 'hanci_parola',
      soru: '“Giderken bir işaret bırakmıştın, neydi o?”',
      insan: '“Üç kısa, bir uzun. Ama kiriş düşünce sağ elimin iki parmağı kırıldı, yamuk duruyor bak. İki kez zor vurabildim, acıdan başım dönüyor.”',
      taklit: '“Çok dikkatlisin evlat, seninle gurur duydum. Yorgunluktan sırasını karıştırdım. Sürgüyü çek, nöbetin bitti.”',
    },
    {
      id: 'hanci_lore',
      derin: true,
      soru: '“Taş kapağın altında ne var?”',
      insan: '“Babam hiç adını anmadı. Sadece ‘dağ her otuz yılda bir aşağıdakini kusar, o yıl rüzgâr tuz kokar’ derdi. Kapak bu gece dayandıysa sabaha kapanır. Dayanmadıysa zaten halimiz duman.”',
      taklit: '“Eski kiler işte, boş laflar. Aç kapıyı evlat, üşüdüm.”',
    },
    {
      id: 'hanci_tekrar',
      sikistir: true,
      soru: '“Dur bakalım. Odunlukta tam olarak ne oldu, baştan anlat.”',
      insan: '“Be hey evlat! Kiriş sol omzuma indi, çam yığınının altında kaldım. Senin beline taktığın şu pirinç anahtarın yedeğini ocağın üst rafına koymuştum, inanmıyorsan uzan bak!”',
      taklit: '“Odunluğun kapısı üstüme kilitlendi evlat. Zor açtım, hemen koştum. Sen de içeride hep aynı yerde duruyordun, pencereden gördüm.”',
    },
  ],
};

// 8 karakter x 4 eşik sınaması (el: Bakır Tas, goz: Cep Saati, nefes: Yarım Ağıt, golge: Kandil & Ters Gölge)
// Her karakterin kendi kişiliği ve ağzıyla özgün insan/taklitçi tepkileri.
export const KARAKTER_SINAMA_TEPKI = {
  selim: {
    el: {
      insan: 'Bakır tası tutar tutmaz küfredip bıraktı: “Yaktın elimi be adam!” Parmak uçları kızardı, sıcak buhar yüzünü ıslattı.',
      taklit: 'Kaynar tası hiç irkilmeden avuçladı, alaycı bir yüzle baktı. Parmaklarının değdiği yerde bakır bembeyaz kırağı tuttu.',
    },
    goz: {
      insan: 'Gözünü yumup sabırsızca saydı, altıda nefes alıp sekize atladı. “Oldu mu, geçtim mi?” diye söylendi.',
      taklit: 'Gözünü kapadı ama aralığı bir çark gibi hiç şaşmadı. “Yedi, sekiz, iki” dediğinde saatin yelkovanı bir diş geri attı.',
    },
    nefes: {
      insan: '“Ben kâtibim, türkücü değil” diye homurdandı ama yarım ağıdı kısık, kırık bir sesle tamamladı.',
      taklit: 'Ağıdı tamamlamadı. Senin okuduğun satırı yarım saniye sonra birebir senin sesinle geri verdi, alttan ıslak ikinci bir ses sızdı.',
    },
    golge: {
      insan: 'Kandili sola alınca gölgesi de karşı duvara döndü. Çizmelerinin dibinde erimiş kar birikmiş.',
      taklit: 'Kandil sola gitti ama gölgesi sağa yatmaya devam etti. Omzunun arkasında fazla bir eklem kıvrılıp düzeldi.',
    },
  },
  zubeyde: {
    el: {
      insan: 'Sargılı parmaklarını kaynar bakıra bastırdı, elini hemen çekmedi. “Elimde his kalmadı evladım, miskin illeti sinirimi kuruttu. Derim yanar da duymam... ama bak, suyun buharı yüzüme vurunca gözüm yaşarıyor.”',
      taklit: 'Sargılı parmaklarını kaynar bakıra bastırdı, elini hemen çekmedi. “Elimde his kalmadı evladım, miskin illeti sinirimi kuruttu.”',
    },
    goz: {
      insan: 'Yavaşça saydı, beşte öksürüp şaşırdı: “Kusura bakma evladım, nefesim yetmiyor artık.”',
      taklit: 'Yavaşça saydı, beşte öksürüp şaşırdı: “Kusura bakma evladım, nefesim yetmiyor artık.”',
    },
    nefes: {
      insan: 'İlk dizeyi duyunca gözleri doldu, eski yayla ağıdını titrek ama sıcak bir sesle sonuna kadar okudu.',
      taklit: 'İlk dizeyi duyunca gözleri doldu, eski yayla ağıdını titrek ama sıcak bir sesle sonuna kadar okudu.',
    },
    golge: {
      insan: 'Kandili kaydırınca şalının gölgesi duvarda doğalca döndü. Eteğinden eriyen kar damlıyor.',
      taklit: 'Kandili kaydırınca şalının gölgesi duvarda doğalca döndü. Eteğinden eriyen kar damlıyor.',
    },
  },
  dervis: {
    el: {
      insan: 'Bakırın ısısını hissedince parmaklarını hızla çekti: “Sıcakmış... Allah razı olsun, kanım yürüdü.”',
      taklit: 'Kaynar bakırı mermer gibi hareketsiz tuttu. Avucunun değdiği yerde suyun üstü incecik buz bağladı.',
    },
    goz: {
      insan: '“Gözüm zaten kapalı bekçi” diye hafifçe gülümsedi, sakin ama düzensiz saydı, dokuzda duraksadı.',
      taklit: 'Mekanik bir vuruşla saydı, aralıklar milim şaşmadı. Yedide saatin zembereği tersine tıkırdadı.',
    },
    nefes: {
      insan: 'Eski ağıdı derinden, yavaş ve hüzünlü bir sesle tamamladı. Son kelimede sesi soğuktan çatladı.',
      taklit: 'Ağıdın devamını bilmiyordu. Senin ses tonunu yarım saniye sonra birebir yankıladı, ardından boğuk ikinci bir nefes geldi.',
    },
    golge: {
      insan: 'Kandil sola gidince asasının ve omzunun gölgesi karşıya düştü. Çarıklarının altı ıslak.',
      taklit: 'Kandil döndü ama asasının gölgesi ters yönde, ikiye bölünmüş gibi uzadı.',
    },
  },
  bekir: {
    el: {
      insan: '“İçinde göz var mı bunun?” diye kıkırdayıp dokundu, parmağı yanınca ciyaklayıp elini ağzına soktu.',
      taklit: 'Kıkırdaması bir anda kesildi. Kaynar bakırı hiç irkilmeden kavradı; parmaklarının değdiği yer kırağı tuttu.',
    },
    goz: {
      insan: '“Saat ters dönüyor!” diye bağırıp iki, yedi, dört diye rastgele saydı; sonra gülüp sustu.',
      taklit: 'Dağınıklığı bir saniyede silindi. Taş gibi durup eşit, soğuk aralıklarla saydı; sekizde yelkovan bir çentik geri attı.',
    },
    nefes: {
      insan: 'Ağıdı duyunca kulağını tıkadı, sonra çocuk gibi kırık dökük bir tekerlemeye çevirip mırıldandı.',
      taklit: 'Senin okuduğun dizeyi yarım saniye gecikmeyle aynen senin sesinle geri verdi. Boğazından ıslak, kalın bir yankı sızdı.',
    },
    golge: {
      insan: 'Kandil oynayınca sivri kâğıt külahının gölgesi duvarda komikçe uzayıp kısaldı.',
      taklit: 'Kandil sola gitti ama duvardaki gölgesinde külah yoktu; omuz çizgisi insan boyunu aşıp tavana sürttü.',
    },
  },
  kenan: {
    el: {
      insan: 'Sağ eliyle tası yoklayıp irkildi: “Aman, çok sıcak! Yaralı koluma sıçramasın.” Yüzünde sıcak buhar damladı.',
      taklit: 'Kaynar tası yaralı dediği koluyla bile hiç irkilmeden tuttu. Bakırın üstünde ince kırağı yürüdü.',
    },
    goz: {
      insan: 'Telaşla gözünü yumdu, hızlı hızlı sayarken nefes alıp şaşırdı: “Sekiz mi oldu, dokuz mu?”',
      taklit: 'Telaşı anında silindi. Keskin, mekanik aralıklarla saydı; yelkovan elinde bir diş geri attı.',
    },
    nefes: {
      insan: 'Ağıdı yarım yamalak hatırladı, bir yerde gülüp düzeltti: “Annem söylerdi bunu, unutmuşum.”',
      taklit: 'Ağıdı devam ettirmedi, senin sesini yarım saniye sonra aynen tekrarladı. Arkasından ikinci, boğuk bir oktav geldi.',
    },
    golge: {
      insan: 'Kandili çevirince posta çantasının ve omuzlarının gölgesi karşı duvara doğru döndü.',
      taklit: 'Kandil sola gitti ama gölgesi ters yöne uzadı; sırtında çanta değil, uzun eğri bir karaltı belirdi.',
    },
  },
  yusuf: {
    el: {
      insan: 'Çekine çekine uzandı, kaynar bakıra değince elini hızla çekip üfledi: “Çok sıcakmış usta!”',
      taklit: 'Kaynar bakırı hiç çekinmeden avuçladı. Çocuk elinin değdiği yerde bakır bembeyaz kırağı bağladı.',
    },
    goz: {
      insan: 'Gözünü sıkıca yumup parmaklarıyla saydı, yedide gülümseyip şaşırdı.',
      taklit: 'Parmaklarını kıpırdatmadan, insan ritminden kopuk aralıklarla saydı. Yelkovan bir çentik geriye attı.',
    },
    nefes: {
      insan: 'İnce, titrek çocuk sesiyle eski dizeleri mırıldandı, soğuktan sesi kesildi.',
      taklit: 'Senin sesini yarım saniye gecikmeyle taklit etti; çocuk boğazından hancının kalın sesi gibi ikinci bir oktav karıştı.',
    },
    golge: {
      insan: 'Kandil oynayınca küçük gölgesi karşı duvarda doğalca salındı. Çizmelerinden kar suyu sızıyor.',
      taklit: 'Kandil sola gitti ama duvardaki gölge bir çocuğunki değil, tavanı aşan uzun bir karaltı gibi ters uzadı.',
    },
  },
  leyla: {
    el: {
      insan: 'Donmuş parmakları kaynar tasa değince elinden düşürecek gibi irkildi, sıcak buhar yanaklarında damla oldu: “Ah, yaktı ama canım geldi.”',
      taklit: 'Yüzündeki yumuşak gülümseme hiç bozulmadan kaynar bakırı kavradı. Parmaklarının değdiği yerde kırağı yürüdü.',
    },
    goz: {
      insan: 'Alçak, yumuşak bir sesle saymaya başladı ama beşte soğuktan sesi kırılıp duraksadı.',
      taklit: 'Gözünü kırpmadan, hipnotik ve tekdüze aralıklarla saydı. Sekizde saatin yelkovanı geriye doğru sıçradı.',
    },
    nefes: {
      insan: 'Gözleri buğulandı, ağıdın devamını çok kısık, acı bir sesle mırıldandı.',
      taklit: 'Ağıdı tamamlamadı; senin sesini yarım saniye sonra tatlı ama ıslak ikinci bir yankıyla geri verdi.',
    },
    golge: {
      insan: 'Kandil kaydıkça başındaki tacın ve omuzlarının gölgesi karşı duvara doğru yumuşakça döndü.',
      taklit: 'Kandil sola gitti ama duvardaki gölgesi yerinden oynamadı, parmakları uzun ve keskin kırıldı.',
    },
  },
  hanci: {
    el: {
      insan: 'Sol eliyle tası yoklayıp hırıltıyla güldü: “Kendi tasımı bana mı tutuyorsun evlat?” Parmağı sıcaktan kızardı.',
      taklit: 'Kaynar tası kırık dediği sağ eliyle hiç irkilmeden tuttu. Bakırın üstü bembeyaz kırağı tuttu.',
    },
    goz: {
      insan: '“İyi, sına bakalım” deyip yavaşça saydı, altıda acıyla yüzünü buruşturup şaşırdı.',
      taklit: 'Hiç acı çekmeden, soğuk ve eşit aralıklarla saydı. Yedide saatin yelkovanı bir diş geri attı.',
    },
    nefes: {
      insan: 'Hırıltılı ihtiyar sesiyle eski geçit ağıdını tamamladı, sonunda öksürdü.',
      taklit: 'Ağıdı okumadı; senin kendi sesini yarım saniye sonra birebir geri verdi, altından ikinci bir oktav sızdı.',
    },
    golge: {
      insan: 'Kandil oynayınca geniş omuzlarının gölgesi duvarda doğalca döndü. Paltosundan kar suyu damlıyor.',
      taklit: 'Kandil sola gitti ama gölgesi kapının dışına doğru ters uzadı, omzunda fazladan bir eklem kıvrıldı.',
    },
  },
};

// Etkileşimli Ocak Odası: içeri alınan her karakterin han içi davranışı, sosyal paranoya/suçlaması ve kovulma tepkisi.
export const OCAK_SOHBET = {
  selim: {
    oturus: 'Ocağın kenarında lonca kesesini dizine bastırmış oturuyor.',
    insanSoz: '“Ellerim hâlâ mosmor, tırnaklarım sızlıyor... Dışarıdaki ses kulağımdan gitmiyor. Bana öyle bakma, borçlu adamım ama yaratık değilim!”',
    insanSoz2: '“Şu ateşin karşısında oturunca bir garip oldum. Yıllardır ilk kez yarın kime hesap vereceğimi düşünmüyorum. Sabaha sağ çıkarsak bir daha o kervancıya dönmeyeceğim.”',
    taklitSoz: '“Çok yoruldun bekçi, ocağın başında biraz soluklan. İstersen sen dinlenirken kapı sesine ben kulak kabartırım.”',
    taklitSoz2: '“Ateş biraz fazla sıcak geldi. Pencerenin perdesini açsak mı? Dışarısı ne kadar sakin.”',
    suclama: '“Şu köşedeki yolcuya dikkat ettin mi? Az önce kımıldadı ama gölgesi bir an geç geldi... Onu burada tutma.”',
    insanKov: '“Hayır! Beni bu ayaza mı atıyorsun? Ben insanım, yemin ederim!” Sürgüyü arkasından ittiğinde yumrukları bir süre daha tahtayı dövdü.',
    taklitKov: 'Ağzı kulaklarına doğru gerildi, gözleri karanlıkta parıltı vermeden kapıya dikildi: “Beni dışarıda tutabileceğini mi sanıyorsun?”',
  },
  zubeyde: {
    oturus: 'Ocağın biraz uzağında, şalını yüzüne çekip kimseyi rahatsız etmeden tek başına oturuyor.',
    insanSoz: '“Allah razı olsun evladım, beni yüzüme bakıp kovmadın. Köşede sessizce dururum, kimseye yaklaşmam.”',
    insanSoz2: '“Az önce kurtardığım o bebeğin ağlayışı hâlâ kulağımda. Kendi köyüm beni kapıdan çevirdi ama o çocuk yaşadı ya, bana o yeter.”',
    taklitSoz: '“Allah razı olsun evladım, köşede sessizce dururum.”',
    taklitSoz2: '“Allah razı olsun evladım, kemiklerim ısındı.”',
    suclama: '“Evladım, yanımızdaki şu yolcu ocağa hiç yaklaşmıyor, tek bir kez bile titremiyor... İçim hiç rahat değil.”',
    insanKov: '“Sen de mi yüzüme bakıp kovuyorsun evladım?! Ben insanım, sadece hastayım!” Fırtına yaşlı kadının hıçkırığını anında yuttu.',
    taklitKov: '“Sen de mi yüzüme bakıp kovuyorsun evladım?!” Fırtına yaşlı kadının hıçkırığını yuttu.',
  },
  dervis: {
    oturus: 'Asasını dizinin üstüne koymuş, başını kapıya doğru dinliyor.',
    insanSoz: '“Gözüm görmez ama kulağım yanılmaz bekçi. Ocağın çıtırtısı bile bu gece huzursuz.”',
    insanSoz2: '“Çocukken ablam bana karın sesini anlatırdı. Yıllar oldu, hâlâ iyi midir bilmem. Sabah tipi diner de yol açılırsa önce onun köyüne uğrayacağım.”',
    taklitSoz: '“Sessiz bir köşe bana yeter. İçerideki nefesleri tek tek sayıyorum, merak etme.”',
    taklitSoz2: '“Kandilin ışığı azaldı sanki, biraz daha açsana. Karanlıkta kimseyi seçemiyorum.”',
    suclama: '“Bekçi... Yanımda oturanın nefes sesi çıkmıyor. Bir insan ocağın başında böyle taş gibi sessiz oturmaz.”',
    insanKov: '“Kör bir yolcuyu tipiye mi sürüyorsun bekçi? Allah şahit olsun...” Asasının sesi karda yitip gitti.',
    taklitKov: 'Süt beyazı gözlerinin altından kapkara iki göz bebeği doğrudan yüzüne kilitlendi: “Görmediğimi mi sandın?”',
  },
  bekir: {
    oturus: 'Ocağın dibinde dizlerini karnına çekmiş, kâğıt külahını düzeltip duvara bakarak kendi kendine mırıldanıyor.',
    insanSoz: '“Duvarın arkasında su şıpırdıyor, duyuyor musun? Burada deniz yok ki bekçi... Deniz yoksa bu tuz kokusu nereden geliyor?”',
    insanSoz2: '“Al, cebimden çıkardım, bir tane ceviz. Kırma ama, içinde uyuyan bir şey varsa uyanmasın. Bana deli diyorlar ya, en azından uyanık değilim... şey, uyuyan ben değilim.”',
    taklitSoz: '“Külahım çok güzel değil mi? Sen kapıya bak, ben burada uslu uslu sayıklayayım.”',
    taklitSoz2: '“Külahı çıkardım, gerek kalmadı. Dışarıdakiler içeri girince sesler zaten kesilecek.”',
    suclama: '“Şu köşedeki adamın kafasının arkasında ikinci bir gölge kıpırdadı! Ben deliyim ama kör değilim, at şunu dışarı!”',
    insanKov: '“Beni dışarı mı atıyorsun?! Gökyüzü yine katlanacak, külahım ıslanırsa biterim!” Kendi kendine gülerek tipiye koştu.',
    taklitKov: 'Kâğıt külahı tek hamlede yırtıp yere attı; yüzündeki deli sırıtış buz gibi düzeldi: “Rol bitti...”',
  },
  kenan: {
    oturus: 'Yaralı omzunu tutarak duvar dibine yaslanmış, kılıfını göğsünde tutuyor.',
    insanSoz: '“Kolum hâlâ zonkluyor ama ateş iyi geldi. Sabah ilk ışıkta sancağa dönmem gerek.”',
    insanSoz2: '“Biliyor musun, bu postayı teslim edeyim, atı da satıp güneye ineceğim. Ömrüm bitmeden şu denizi bir kez göreyim artık.”',
    taklitSoz: '“Mektup güvende. Kapıdakileri fazla bekletme, gece uzun.”',
    taklitSoz2: '“Kolum hiç ağrımıyor artık, geçti gitti. Kapı çalarsa hemen aç, ayazda kimse kalmasın.”',
    suclama: '“İçerideki diğer yolcu az önce fısıldadı ama dudakları kıpırdamadı... Gözünü üstünden ayırma.”',
    insanKov: '“Yaralı ulağı tipiye mi atıyorsun?! Beylik bunu duyarsa...” Sesi rüzgârda kesildi.',
    taklitKov: 'Yaralı dediği kolunu hiç acımadan çevirip kapı aralığına dayadı: “Mektupta tek bir kelime vardı: AÇ.”',
  },
  yusuf: {
    oturus: 'Ocağın en dibine çökmüş, ellerini aleve uzatmış titriyor.',
    insanSoz: '“Usta... Hancı geri gelecek, değil mi? Pencerenin arkasında az önce bir şey geçti sandım.”',
    insanSoz2: '“Bak, cebimdeki kuru incirin biri sağlam kalmış, yarısını sana böldüm. Hancı dönünce tuzun parasını maaşımdan kessin, razıyım.”',
    taklitSoz: '“Burada çok güzel ısınıyoruz usta. Dışarıda daha çok kişi var, onları da alalım mı?”',
    taklitSoz2: '“Usta, ocağın ateşi çok parlıyor. Biraz kıssak mı, gözüm kamaştı.”',
    suclama: '“Usta, şu oturan kişi bana az önce senin sesinle fısıldadı... Korkuyorum, gönder onu!”',
    insanKov: '“Usta ne olur yapma! Ben Yusuf, yemin ederim ben Yusuf’um!” Küçük yumrukları tahtada yankılandı.',
    taklitKov: 'Çocuk yüzü bir saniye karanlıkta uzadı; hancının kalın sesiyle güldü: “Yusuf iki gün önce gitti usta...”',
  },
  leyla: {
    oturus: 'Ocağın kenarında uzun saçlarını parmaklarıyla tarıyor, kandil ışığında yüzü garip bir şekilde parlıyor.',
    insanSoz: '“Kapıda biraz cilve yaptım diye kusura bakma bekçi... Korkunca insan elindeki tek silaha sarılıyor. Beni aldığın için sağ ol.”',
    insanSoz2: '“İlk kez bir odada kimse benden bir şey beklemiyor. Komik değil mi, dışarıda kıyamet kopuyor ama ben uzun zamandır ilk kez biraz nefes alıyorum.”',
    taklitSoz: '“Ne güzel bakıyorsun bekçi... İçerisi biraz fazla kalabalık değil mi? Diğerleri olmasa daha rahat ısınırız.”',
    taklitSoz2: '“Kapıdakiler de düğüne geldi herhalde. Sürgüyü çeksen de içeri girseler, seni hiç yalnız bırakmayız.”',
    suclama: '“Karşımdaki kişi az önce gülümsedi ama gözleri hiç değişmedi... Ne olur onu dışarı çıkar.”',
    insanKov: '“İncecik elbiseyle beni karın içine mi atıyorsun?! Bütün erkekler aynı, vicdanın yok mu!”',
    taklitKov: 'Gülümsemesi kulaklarına doğru donukça gerildi, başını yana eğip fısıldadı: “Bana yine bakacaksın bekçi...”',
  },
  hanci: {
    oturus: 'Eski taburesine çökmüş, kırık mandalı avucunda evirip çeviriyor.',
    insanSoz: '“İyi dayandın evlat. Bu gece bitince geçidin anahtarını sana bırakacağım.”',
    insanSoz2: '“Babam otuz yıl önce o taş kapağı kapatırken ‘bir gün sen de birine emanet edersin’ demişti. Meğer bu geceymiş.”',
    taklitSoz: '“Hanıma döndüm sonunda. Sen artık dinlen evlat, sürgüyü bana bırak.”',
    taklitSoz2: '“Odunluktan gelen sesi duydun mu? Aşağısı artık açıldı evlat, merak etme.”',
    suclama: '“İçerideki yüzlerden biri bu geçitten değil evlat... Gözümün ucuyla gördüm, gölgesi çift düşüyor.”',
    insanKov: '“Beni kendi hanımdan mı kovuyorsun evlat?! Kapıdaki ben değilsem kim hancı?!”',
    taklitKov: 'Yüzündeki yorgunluk çekildi, boğuk kahkahası eşiği sarstı: “Kendi hanını bile tanıyamadın...”',
  },
};

// Han Kayıt Defteri: Papers, Please tarzı yan yana karşılaştırma ve kandille gizli iz taraması (8 karakter).
// Hiçbiri kimliği doğrudan etiketlemez; oyuncunun kendi gözüyle çelişki yakalaması için olgusal kayıt sunar.
export const HAN_KAYIT_DEFTERI = {
  selim: {
    baslik: 'Han Defteri · Kervan & Lonca',
    kayitlar: [
      'Bu gece: Son kervan geçitten akşamüstü geçti.',
      'Lonca mührü: Suya düşen kâğıtta mürekkep kenara yayılır, altındaki toz ıslanır.',
    ],
    kandilIz: {
      insan: 'Kandil eğik vurunca: Kâğıdın alt kenarı sudan şişmiş, koparılmış iki sayfanın taze yırtığı seçiliyor.',
      taklit: 'Kandil eğik vurunca: Islak parlayan mührün hemen altındaki ince toz tabakası tek damla su görmemiş.',
    },
    arkaYuz: {
      insan: 'Arka yüz: Kâğıdın arkasına kurşun kalemle karalanmış borç hesabı suyla dağılmış, kenarı aceleyle yırtılmış.',
      taklit: 'Arka yüz: Ön yüzdeki ıslak mührün tam arkasında tek bir nem halkası yok; kâğıt raftan yeni inmiş gibi kuru.',
    },
  },
  zubeyde: {
    baslik: 'Han Defteri · Köy & Yayla',
    kayitlar: [
      'Aşağı Köy: İki kış önceki çığdan sonra tamamen boşaltıldı.',
      'Üst Yayla: Muhtarın yeni mührü taze çam reçinesi kokar.',
    ],
    kandilIz: {
      insan: 'Kandil eğik vurunca: Kâğıtta erimiş kar damlaları ve taze kömür kalemi bastırışı görünüyor.',
      taklit: 'Kandil eğik vurunca: Kâğıt üç yıllık sandık sarısı; yüzeyde tek damla kar suyu kabarması yok.',
    },
    arkaYuz: {
      insan: 'Arka yüz: Üst yayla muhtarının taze reçine kokan parmak izi ve kar suyundan buruşmuş kat yeri var.',
      taklit: 'Arka yüz: Sol alt köşede soluk eski bir tarih damgası: üç kış önceki kayıttan koparılmış.',
    },
  },
  dervis: {
    baslik: 'Han Defteri · Tekke İzni',
    kayitlar: [
      'Kör Derviş’in yol izni: Parmakla okunması için sol kenarı kabartma çentiklidir.',
      'İnce divit yazısı ancak gören bir kâtip tarafından düşülür.',
    ],
    kandilIz: {
      insan: 'Kandil eğik vurunca: Sol kenardaki beş kabartma çentik gölge düşürüyor; parmak izi taze.',
      taklit: 'Kandil eğik vurunca: Kâğıt pürüzsüz ve çentiksiz; satırlar cetvelle çizilmiş gibi tekdüze.',
    },
    arkaYuz: {
      insan: 'Arka yüz: Beş kabartma çentiğin arka baskısı parmakla hissediliyor; kâğıt katlana katlana yumuşamış.',
      taklit: 'Arka yüz: Kâğıt dümdüz ve sert; ne kabartma izi ne de parmakla yoklanmış bir aşınma var.',
    },
  },
  bekir: {
    baslik: 'Han Defteri · Donmuş Göl Kıyısı',
    kayitlar: [
      'Köylü kaydı: Deli Bekir üç kış önce buz tutan gölde sabahladı; o günden beri kâğıt külahını başından çıkarmaz.',
      'Gerçek Bekir korkudan saçı başı dağınık gezer; taklidi ise deliliği ezberden oynar.',
    ],
    kandilIz: {
      insan: 'Kandil eğik vurunca: Kâğıdın katında donmuş göl haritasına benzer titrek kurşun kalem çizgileri seçiliyor.',
      taklit: 'Kandil eğik vurunca: Kâğıt kupkuru ve cetvelle çizilmiş gibi düzgün; kenarında soğuk kara su lekesi var.',
    },
    arkaYuz: {
      insan: 'Arka yüz: Kâğıt kıvrımında aceleyle karalanmış “buzun altı uyandı, dinleme” notu seçiliyor.',
      taklit: 'Arka yüz: Kâğıt pürüzsüz ve bomboş; ne bir titreme izi ne de kar nemi var.',
    },
  },
  kenan: {
    baslik: 'Han Defteri · Sancak Postası',
    kayitlar: [
      'Bu gece: Acil kış postası kırmızı balmumu ve bugünün tarihini taşır.',
      'Geçen yazdan kalma damgalı zarflar geçersiz sayılır.',
    ],
    kandilIz: {
      insan: 'Kandil eğik vurunca: Balmumu mührün kenarında tırnak çiziği var ama bugünün kış damgası sahici.',
      taklit: 'Kandil eğik vurunca: Zarfın içindeki kâğıtta mürekkep yok — tırnakla tekrar tekrar “AÇ” kazınmış.',
    },
    arkaYuz: {
      insan: 'Arka yüz: Sancak çıkış mührünün kırmızı mumu çatlamış ama kırılmamış; kenarı at terinden yumuşamış.',
      taklit: 'Arka yüz: Zarfın arkasında geçen yazdan kalma tozlu bir damga var; içi tamamen kuru ve bomboş.',
    },
  },
  yusuf: {
    baslik: 'Han Defteri · Hancı Notu',
    kayitlar: [
      'Hancı kaydı: “Çırak Yusuf iki gün önce kasabaya tuz almaya gitti.”',
      'Kasaba tuz makbuzu bugünün damgasını taşır.',
    ],
    kandilIz: {
      insan: 'Kandil eğik vurunca: Bugün öğleden sonra tarihli kasaba tuz damgası ve küçük çocuk imzası net.',
      taklit: 'Kandil eğik vurunca: Kâğıdın alt yarısında üç paralel uzun tırnak çiziği ışığı kırıyor.',
    },
    arkaYuz: {
      insan: 'Arka yüz: Kasaba bakkalının kurşun kalemle yazdığı "yarım çuval tuz" notu ıslanıp dağılmış.',
      taklit: 'Arka yüz: Kâğıdın arkasında üç uzun paralel tırnak yarığı var; çocuk elinden çıkamayacak kadar derin.',
    },
  },
  leyla: {
    baslik: 'Han Defteri · Geçit Arşivi',
    kayitlar: [
      'Eski kayıt: 38 yıl önce Yukarı Sancak düğün alayı geçitte çığ altında kaldı.',
      'Bugünkü konvoyun nikâh kâğıdı bugünün tarihini ve ıslak mührü taşır.',
    ],
    kandilIz: {
      insan: 'Kandil eğik vurunca: Taze mürekkep gözyaşı ve kar suyuyla hafifçe dağılmış.',
      taklit: 'Kandil eğik vurunca: Kâğıdın dokusunda 38 yıllık küf benekleri ve soluk eski tarih görünüyor.',
    },
    arkaYuz: {
      insan: 'Arka yüz: Bugünün tarihini taşıyan şahit imzası taze mürekkepten arka yüze hafifçe geçmiş.',
      taklit: 'Arka yüz: Eski toprak ve rutubet kokuyor; soluk bir mühürde 38 yıl öncesinin kış yılı yazılı.',
    },
  },
  hanci: {
    baslik: 'Han Defteri · Kapı Parolası',
    kayitlar: [
      'Hancının el yazısı: “Dönersem üç kısa, bir uzun vuracağım. Başkasına güvenme.”',
      'Odunluktan çıkanın mendilinde taze çam talaşı kalır.',
    ],
    kandilIz: {
      insan: 'Kandil eğik vurunca: Mendilin kıvrımında taze sarı çam talaşı ve kırık mandal pası parlıyor.',
      taklit: 'Kandil eğik vurunca: Tapu kâğıdı yıllanmış ve kupkuru; ne kar nemi ne tek bir talaş izi var.',
    },
    arkaYuz: {
      insan: 'Arka yüz: Kumaşın kıvrımında taze çam kıymıkları ve paslı demir izi kalmış.',
      taklit: 'Arka yüz: Yıllanmış tapu kâğıdı kupkuru; hancının parola notunun olduğu köşe düzgünce koparılmış.',
    },
  },
};

// Faz 4: 3 Gecelik Kış Kuşatması kampanya verisi (Cthulhu Mitosu · Kör Yıldız & Dağın Altındaki Kara Deniz)
export const KUSATMA_GECELERI = {
  1: {
    no: 1,
    ad: '1. Gece · Kör Yıldızın Doğuşu',
    kapilar: 4,
    pusula: 'Yıldızlar yanlış sırada dizildi; 2800 metrede karın içinden tuzlu deniz kokusu geliyor. Sözü belgeyle tart.',
    beklemeMs: 18000,
    metanetYorgunluk: 0,
  },
  2: {
    no: 2,
    ad: '2. Gece · Dağın Altındaki Kara Deniz',
    kapilar: 5,
    pusula: 'Dün gece içeri aldıkların bu gece de geçitte konuşuluyor. Eski hancı odunluğun altındaki taş kapıyı açtığından beri dönmedi.',
    beklemeMs: 17000,
    metanetYorgunluk: 0,
  },
  3: {
    no: 3,
    ad: '3. Gece · Uyanış (Final)',
    kapilar: 5,
    pusula: 'Üçüncü gece. Yollar ve yıldızlar silindi; kar taneleri göğe doğru yükseliyor. Şafağa çıkarsan geçit yeniden mühürlenir.',
    beklemeMs: 14000,
    metanetYorgunluk: 5,
    olaylar: {
      2: 'Dağın derininden insan boğazından çıkamayacak kadar alçak, ıslak bir uğultu yükseldi; çatı kirişi titredi.',
      4: 'Pencere camında tuz kristalleri belirdi. Dışarıda tek bir gölge, hanın dört duvarında aynı anda dolaşıyor gibi.',
    },
  },
};

// Ocak Odası ikili diyalogları: belirli iki konuk içeride buluşunca özgün sahne diyaloğu çıkar.
export const OCAK_IKILI_SOHBET = [
  {
    cift: ['selim', 'zubeyde'],
    metin: 'Zübeyde gözünü Selim’in morarmış parmaklarından ayırmadı: “Kâtip efendi, kervan defterini ateşten niye uzağa koyuyorsun?” Selim omuz silkti: “Kurursa mürekkebi çatlar ebe hanım.”',
  },
  {
    cift: ['selim', 'dervis'],
    metin: 'Derviş asasını yere vurdu: “Kâtip, kâğıt hışırtın var ama kesende sikke sesi yok.” Selim alçak sesle güldü: “Bu geçitte altını olanı kurtlar değil insanlar soyar derviş.”',
  },
  {
    cift: ['selim', 'bekir'],
    metin: 'Bekir kâğıt külahının ucunu büküp fısıldadı: “Kâtip, o deftere gölün adını yazma, kâğıt ıslanır.” Selim omuz silkti: “Canımız sağ çıksın da ne yazdığımıza sabah bakarız Bekir.”',
  },
  {
    cift: ['bekir', 'yusuf'],
    metin: 'Yusuf ocağın dibinden Bekir’e baktı: “Ağabey, o kâğıt külah gerçekten sesleri kesiyor mu?” Bekir gözünü pencereden ayırmadı: “Kesmiyor çocuk, sadece içerdekiyle dışardakini ayırıyor.”',
  },
  {
    cift: ['dervis', 'leyla'],
    metin: 'Derviş başını Leyla’ya çevirdi: “Kızım, duvağın hâlâ ıslak ama elin titremiyor.” Leyla ateşe baktı: “Korkunun da sonu varmış derviş, alıştım.”',
  },
  {
    cift: ['hanci', 'yusuf'],
    metin: 'Hancı kırık mandalı masaya koydu: “Yusuf, köprüde tuzun yarısını bıraktın demek.” Yusuf başını eğdi: “Canımı zor kurtardım usta...”',
  },
];

// Kapıdaki ün hafızası: ziyaretçiler oyuncunun önceki kapılardaki kararlarına doğrudan tepki verir (kimlikten bağımsız).
export const UN_TEPKILERI = {
  sert_kilit: {
    etiket: 'Ün · Sert Bekçi',
    metin: '“Eşikte geri dönen ayak izlerini gördüm, kar daha örtmemiş. Kimseyi kolay kolay içeri almıyormuşsun bekçi... beni de mi ayazda bırakacaksın?”',
  },
  merhametli: {
    etiket: 'Ün · Açık Ocak',
    metin: '“Kapının altından sıcak ocak kokusu ve alçak sesler geliyor. Demek bu gecede hâlâ sürgüyü açabilen biri varmış.”',
  },
  sorgucu: {
    etiket: 'Ün · İnce Sorgu',
    metin: '“Kâğıtları tek tek mühürden sınadığını duydum. İstersen benimkini de şimdi al, saklayacak bir şeyim yok.”',
  },
};

// Bekçinin kendi saklı hikâyesi: 3 geçmişin her biri için 2. ve 4. vakitte ziyaretçilerin fark ettiği kişisel izler.
export const GECMIS_IZLERI = {
  muhafiz: {
    2: '“Sol bileğindeki eski kılıç yarasını gizleme bekçi. Sınır karakolundan ayrılanları bu geçitte herkes tanır.”',
    4: '“Nöbeti bıraktığın gece geride kalanları hâlâ rüyanda görüyor musun? Bu yüzden mi demir sürgüye bu kadar sarıldın?”',
  },
  medrese: {
    2: '“Parmaklarındaki eski mürekkep izi gitmemiş. Yasak defteri yaktığın gece medreseden bu yüzden mi çıktın?”',
    4: '“Kâğıtlarda yanlış tarih arıyorsun ama kendi adını sildiğin sayfayı hâlâ cebinde taşıyorsun.”',
  },
  emektar: {
    2: '“Eski hancı odunluğa inmeden önce seninle tartıştı, değil mi? Ocak taşındaki çatlak yeni değil.”',
    4: '“Yıllardır kapı tutuyorsun ama bir kez olsun bu geçitten aşağı inmedin. Dışarıdakinden değil, inmekten korkuyorsun.”',
  },
};






