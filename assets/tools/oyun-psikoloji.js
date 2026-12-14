// Faz 2: Disco Elysium (İç Sesler) + No, I'm Not a Human (2 Dikkat hakkıyla Göz/El/Nefes inceleme)
// + Pentiment (üstü çizili anlık dil sürçmeleri).
// Sıfır AI-slop, el yazımı kısa edebi Türkçe.

export const SES_RENK = {
  'ŞÜPHE': '#8aa4b8',
  'İÇGÜDÜ': '#c26b5c',
  'VİCDAN': '#8fa88b',
  'ESKİ BİLGİ': '#c8a872',
};

// Her sahne kimliği için:
// - belirti: [Gözler, Eller, Nefes] (en çok 2 tanesi incelenebilir)
// - sesler: soru indeksine (3, 5, 7) göre araya giren iç ses [Ad, tuttuMu, metin]
// - surcme: [gercekKelime, yalanKelime] — belirli kelimede Pentiment tarzı üstü çizili düzeltme
export const PSIKOLOJI = {
  'kis-hani/giris': {
    belirti: {
      gozler: 'Göz bebekleri ocak ateşine rağmen büyümüyor; kapının aralığına kilitlenmiş.',
      eller: 'Sol avucunun içi bembeyaz — anahtarın dişi derisine soğuktan yapışmış.',
      nefes: 'Dışarısı ayaz, içerisi sıcak; ama konuşurken dudaklarından tek damla buğu çıkmıyor.',
    },
    sesler: {
      3: ['ŞÜPHE', true, '“İçeriden geldi” derken sesi yarım nefes gecikti. Kilit sesini ilk kez bu gece duymuyor.'],
      5: ['ESKİ BİLGİ', true, 'Demir közde ısınmıyorsa mesele soğuk değildir; eşikten içeri giren bir borç vardır.'],
      7: ['İÇGÜDÜ', false, 'Yaşlı adam sadece korkmuş. Anahtarı geri ver, fazla üstüne gitme.'],
    },
    surcme: ['Yusuf yine kapıyı çaldı.', 'Yusuf', 'Bir şey'],
  },
  'kayip-muhur/giris': {
    belirti: {
      gozler: 'Sana değil, arka kapıdaki tebeşir çizgisine bakıp duruyor.',
      eller: 'Başparmağının tırnağında taze mor mühür mumu var — dünkü değil, bu sabahki.',
      nefes: 'Hızlı ama sessiz; birinin adını söylememek için dişlerini sıkıyor.',
    },
    sesler: {
      3: ['ŞÜPHE', true, 'Kırmızı mum dedi ama tırnağındaki mor. İki ayrı mühürden söz ediyor.'],
      5: ['VİCDAN', true, 'Çırağı koruyor. Onu sıkıştırırsan meclise değil, kendi vicdanına çarpar.'],
      7: ['ESKİ BİLGİ', true, 'Lonca defterlerinde eşiği silmek yalnızca kan değil, sahte imza saklamak içindir.'],
    },
    surcme: ['dün attım', 'bu sabah', 'dün'],
  },
  'kizkalesi/giris': {
    belirti: {
      gozler: 'Göz akları tuzdan kıpkırmızı; ama ufka bakarken tek kez bile kırpmadı.',
      eller: 'Parmak araları ıslak değil, ince yeşil bir yosun tozuyla kaplı.',
      nefes: 'Her nefesinde deniz tuzu değil, durgun sarnıç suyu kokusu geliyor.',
    },
    sesler: {
      3: ['ESKİ BİLGİ', true, 'Yeşil fener ışığı fırtına uyarısı değildir; kıyıdaki eski bir anlaşmanın bozulduğunu gösterir.'],
      5: ['ŞÜPHE', true, 'Peşin para veren yolcunun yüzünü tarif etmedi. Çünkü o yolcuyu tanıyordu.'],
      7: ['İÇGÜDÜ', false, 'Kızını bekliyor, hepsi bu. Söylediklerinin altında başka bir şey arama.'],
    },
  },
  'bozkir/giris': {
    belirti: {
      gozler: 'Ufuk çizgisini tarıyor; ama senin atının toynağına iki kez kaçamak baktı.',
      eller: 'Dizgin tutan parmaklarında eski bir nalbant yanığı var.',
      nefes: 'Sakin, ölçülü; bozkırda telaşın ölüme çağırdığını bilen birinin nefesi.',
    },
    sesler: {
      3: ['İÇGÜDÜ', true, 'Tulumlardaki kımız değil; kervan yola çıkmadan önce yük değiştirilmiş.'],
      5: ['ŞÜPHE', true, 'Topal bir atın izi bu kadar derin olmaz. Üstünde taşıdığı şey sandığından ağır.'],
      7: ['VİCDAN', true, 'Çözmeye kıyamadığı şey bir eşya değil, geri dönmeyen birinin hatırası.'],
    },
  },
  'pf2e-kopru/giris': {
    belirti: {
      gozler: 'Köprünün halatlarını sayıyor; sanki birinin kesilmesini bekliyor.',
      eller: 'Kesesinin ağzı iki kez düğümlenmiş, avuç içi kömür karası.',
      nefes: 'Ağır; sırtındaki yükten değil, sakladığı hesaptan yorulmuş.',
    },
    sesler: {
      3: ['ŞÜPHE', true, 'Ustaların payı eksik ödendiyse köprüyü bozan fırtına değildir.'],
      5: ['ESKİ BİLGİ', true, 'Yarım güneş damgası lonca çırağına aittir; işi yapanın adı defterden silinmiş.'],
      7: ['İÇGÜDÜ', false, 'Kervan başı haklı, zaman kaybetmeden geçip gitmek en güvenlisi.'],
    },
  },
  'fate-galata/giris': {
    belirti: {
      gozler: 'Büyüteç camının ardında göz bebekleri çarklarla aynı ritimde titriyor.',
      eller: 'Parmak uçları pirinç tozundan sapsarı, ama bileğinde saat yok.',
      nefes: 'Düzenli — neredeyse saniyede bir vuran bir sarkaç gibi.',
    },
    sesler: {
      3: ['ESKİ BİLGİ', true, 'Galata kulesindeki eski saat takvimi değil, borç vadesini sayardı.'],
      5: ['ŞÜPHE', true, 'Eksik yıldızı çalan yabancı değil; tezgâhın kilidi içeriden açılmış.'],
      7: ['VİCDAN', true, 'Babasının adını anarken sesi yumuşadı. Bu işin peşinde para için değil.'],
    },
  },
  'cthulhu-fener/giris': {
    belirti: {
      gozler: 'Gözlerinin altında uykusuzluktan mor halkalar var; kulaklıktan gözünü ayırmıyor.',
      eller: 'Telsiz düğmesini tutan parmakları kan oturana kadar beyazlamış.',
      nefes: 'Sekiz saniyede bir nefesini tutup bekliyor — sanki birini dinliyor.',
    },
    sesler: {
      3: ['ŞÜPHE', true, 'İkinci ses parazit değil. Senin adını söylemeden önce odadaki saat durdu.'],
      5: ['ESKİ BİLGİ', true, '1926 fırtınasında bu istasyondan gönderilen son telgraf hiç kıyıya ulaşmadı.'],
      7: ['İÇGÜDÜ', false, 'Sadece yorgunluktan sanrı görüyor. Fişi çekersen her şey normale döner.'],
    },
  },
  'vampire-beyoglu/giris': {
    belirti: {
      gozler: 'Sokak lambasına baktığında göz bebekleri hiç küçülmüyor.',
      eller: 'Fotoğraf makinesinin kayışı bileğine sarılı; parmakları buz gibi.',
      nefes: 'Göğsü inip kalkıyor ama soğuk Beyoğlu gecesinde tek bir nefes buğusu yok.',
    },
    sesler: {
      3: ['ŞÜPHE', true, 'Negatifte ikinci bir yüz var; ama o gece sokakta yalnızca iki kişiydiniz.'],
      5: ['ESKİ BİLGİ', true, 'Gümüş nitrat camı, aynanın göstermediğini bazen bir saniye geç yakalar.'],
      7: ['VİCDAN', true, 'Seni uyarmak için burada; ama kendi adını verirse sabaha çıkamayacak.'],
    },
  },
  'han-kuryesi': {
    belirti: {
      gozler: 'Muhafızın kılıcına değil, sol elindeki yüzüğe bakıyor — gözleri dolu ama ağlamıyor.',
      eller: 'Çantanın kayışını parmak boğumları bembeyaz olana kadar sıkmış.',
      nefes: 'Kesik kesik; kapıdan koşarak değil, birinin önünden kaçarak gelmiş.',
    },
    sesler: {
      3: ['ŞÜPHE', true, '“Üç ev” dedi ama listeyi sayarken parmağı dört kez oynadı. Bir ismi saklıyor.'],
      5: ['VİCDAN', true, 'Babası ilk sırada. Bu gece ona yardım etmezsen sabah o mührü başka biri kıracak.'],
      7: ['İÇGÜDÜ', false, 'Muhafızla ters düşmeye değmez; çantayı verip yoluna devam et.'],
    },
    surcme: ['sabaha üç ev boş kalacak', 'dört', 'üç'],
  },
  'gece-nobeti': {
    belirti: {
      gozler: 'Karanlığa alışmış; ama feneri söndürdükten sonra bile gölgesi ikiye bölünüyor.',
      eller: 'Tüfeğin değil, bileğindeki hilal izinin üstünü peleriniyle örtüyor.',
      nefes: 'Tek bir nefes veriyor ama soğukta iki ayrı buğu yükseliyor.',
    },
    sesler: {
      3: ['ESKİ BİLGİ', true, 'Karda iki ayak izi yoksa, ikinci gölge peşinden yürümüyor — seninle birlikte taşınıyor.'],
      5: ['ŞÜPHE', true, 'Feneri düşman görmesin diye değil, gölgesini sen görme diye söndürdü.'],
      7: ['VİCDAN', true, 'Kardeşinin adını hâlâ yüksek sesle söyleyemiyor.'],
    },
  },
  'antik-vadi': {
    belirti: {
      gozler: 'Çaydanlığın buharına bakıyor; gözlerinde aynadaki altıncı kişinin gölgesi var.',
      eller: 'Şişeyi tutan parmaklarında eski bir kuyu ipinin izi kalmış.',
      nefes: 'Sakin ama çok yavaş — sanki bu vadide zaman dışarıdan ağır akıyor.',
    },
    sesler: {
      3: ['ESKİ BİLGİ', true, 'Altı kişilik sofrada beş sandalye varsa, eksik olan kişi hâlâ vadide kalmıştır.'],
      5: ['ŞÜPHE', true, 'Yola çıkmadan önce ekmekleri değil, adımları saydı.'],
      7: ['İÇGÜDÜ', false, 'Sadece eski bir batıl inanç. Şişeyi açıp bakmanın zararı olmaz.'],
    },
  },
  'seytan-gecidi': {
    belirti: {
      gozler: 'Taştaki yazıyı okurken gözleri soldan sağa değil, aşağıdan yukarı gidiyor.',
      eller: 'Parmak uçları taş tozundan bembeyaz; kapıyı az önce içeriden yoklamış gibi.',
      nefes: 'Nefes aldığında taş kapının aralığından aynı anda sıcak bir esinti geliyor.',
    },
    sesler: {
      3: ['ESKİ BİLGİ', true, 'İki yönde okunan rün kapıyı açmaz; eşiği geçenle kapıyı mühürleyenin yerini değiştirir.'],
      5: ['ŞÜPHE', true, '“Burada bir yer nefes alıyor” derken elini kapıdan çekmedi.'],
      7: ['VİCDAN', true, 'Seni geride bırakmamak için kendi bileğini mühürlemeye hazır.'],
    },
  },
};
