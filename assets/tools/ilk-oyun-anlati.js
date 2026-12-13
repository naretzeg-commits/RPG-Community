// Yalnız İlk Oyun sayfasında kullanılır. Olaylar kayıtlı zar sonucuna göre hatırlanır.
const GIRISLER = {
  'kis-hani': 'Mutfak kapısının altından bir avuç kül süzülüyor. Masana kadar gelen izde beş küçük parmak seçiyorsun. Hancı kiler anahtarını önüne koyuyor. “Çırağım Yusuf odun almaya indi. Az önce aşağıdan seslendi. Tam cevap verecektim ki kilerden kendi sesimi duydum. ‘Bir basamak daha in, Yusuf.’” Ocaktaki alev mora dönüyor.',
  'kayip-muhur': 'Çarşı kapısında ilk boru çalıyor. İkincisinde parmaklık inecek. Lonca kâtibi boş avucunu açıyor. “Geçiş mührünü çaldılar. Şu tuz arabalarını akşama kadar içeri alamazsak bütün kervan dışarıda kalır.” Çeşmenin başında yeşil pelerinli bir ulak, pirinç bir kutuyu göğsüne bastırıp kalabalığa karışıyor.',
  kizkalesi: 'Sis Kızkalesi’ni yutarken açıktan bir gemi düdüğü duyuluyor. Balıkçı kürekleri sana veriyor. “Fener dün gece söndü. Biri Şahmeran’ın emanetini aramak için kuleye girmiş. Bekçi hâlâ dönmedi.” Kıyıdan uzaklaştığında düdük bir kez daha çalıyor. Gemi kayalıklara yaklaşıyor.',
  bozkir: 'Oba beyi avucuna bir tutam tuz döküyor. “Bütün obaya bu kaldı. Üç gündür kervandan haber yok.” Fırtına dindiğinde devrilmiş bir kağnı görüyorsun. Yanında üç derin nal izi, bir de toprağı sıyıran ince çizgi var. Dikenlere takılmış gümüş tüyü tanıyorsun. Kanatlı at Tulpar aksıyor.',
  'pf2e-kopru': 'Kanyonun iki yakasını tutan halatlar geriliyor. Dört arabanın en öndekinde bir çocuk, gıcırtı kesildikçe nefesini bırakıyor. Köprünün ortasına bir kereste arabası devrilmiş. Ardında üç gözcü bekliyor. Tüccarbaşı Hüsrev dizginleri sıkıp sana dönüyor. “İlk tekeri demire değdirirsem bizi görecekler.”',
  'fate-galata': 'Galata’da bütün saatler gece yarısını vuruyor. Usta Levon’un vitrinindeki boş kadife yastıkta tek bir gümüş düğme var. “Yüz yıllık cep saatimi almışlar. Öteki saatlerin hiçbirine dokunmamışlar.” Kırık camın altından ince bir yağ izi sokağa uzanıyor. Haliç’ten çıkan sis sokağı kapatmak üzere.',
  'cthulhu-fener': 'Karadeniz, 1926 sonbaharı. Saat 23.15. Üç gecedir sönük duran fenerin iskelesine çıkıyorsun. Açıkta bir yolcu vapurunun ışıkları var. Islak taşlara basınca mahzenden bir çan sesi geliyor. İkinci adımında bir daha. Olduğun yerde duruyorsun. Çan üçüncü kez vuruyor.',
  'vampire-beyoglu': 'Yağmur İstiklal’i boşaltmış. Telefonuna tek bir kare düşüyor. Kulübün aynasında kalabalık bir salon, önünde tek başına duran bir konuk. Aynada onun yeri boş. Gece muhabiri hemen ardından arıyor. “Aslı hâlâ fotoğrafçıda. Bu basılırsa Maskeli Balo biter.” Şafağa üç saat var.',
};

// Her çiftin ilk cümlesi başarı, ikincisi bedelli ilerleme içindir.
const ILK_IZ = {
  'iz-sur': ['Eşikteki külün kokusunu artık tanırsın. Donmuş dere yosunu.', 'Tipinin sildiği izden aklında bir tek mandaldaki kırağı kaldı.'],
  'hanci-sorgula': ['Hancının unuttuğu bir somun ekmek, bütün bir kışı peşinden sürükledi.', 'Hancının “Köprüden uzak dur” derken kaçırdığı bakış hâlâ aklında.'],
  'sessiz-in': ['Sessizce açtığın kapının ardında çıplak ayak izleri vardı.', 'Gecenin ilk uyarısı, elinde şaklayan o donmuş sürgüydü.'],
  'rahip-dua': ['Adaçayı kokusu sana ocak başında rahat bir nefes alan tüccarları hatırlatacak.', 'Ocağı ilk seferde tutamadın. Avucundaki bir tutam kül sıcaktı hâlâ.'],
  'kalabalik-iz': ['Çarşıda yüzlerce başlık arasında o yeşil pelerini bir an bile kaybetmedin.', 'Şerbetçinin küçücük bir baş hareketi olmasa kuleyi kaçıracaktın.'],
  'katip-sor': ['Kâtibin sana uzattığı pusulada hâlâ başparmağının mürekkep izi var.', 'Kâtibin titrek sesinden seçebildiğin tek isim Kerim Ağa’ydı.'],
  'tezgah-incele': ['Talaşa yapışmış ucuz balmumu seni ilk anda kuşkulandırmıştı.', 'Tezgâhtaki son izi kalabalık sildi. Sen ulağın peşinden gittin.'],
  'duzenbaz-kulak': ['Hamal işaretini sana öğreten çocuğun adını sormak aklına gelmedi.', 'Çocuk bakırı kapıp gitti. Arastanın yolunu kendin buldun.'],
  'balikci-efsane': ['Balıkçının sana öğrettiği selam dilinde hâlâ. “Denizin ışığı emanettir.”', 'Balıkçı iskeleden ayrılırken senden tek şey istedi. Feneri yakıp dönmeni.'],
  'dalga-kurek': ['Kuzey merdivenindeki ıslak izleri görür görmez adada yalnız olmadığını anladın.', 'Sandalın bordasında kayalığın açtığı uzun çizik duruyor.'],
  'sis-harita': ['Kuzey iskelesindeki ağlara takılan o yeşil cam, hırsızın bıraktığı ilk izdi.', 'Kaybolan kıyı çizgisinin ardından bir dalga seni avluya taşımıştı.'],
  'buyucu-ruzgar': ['Tek kıvılcımın ışığında okuduğun iki başlı yılan yazıtını hâlâ ezbere biliyorsun.', 'Sandalda yaktığın ilk kıvılcımı tuzlu sis yutmuştu.'],
  'nal-iz': ['Dört nal izinden en silik olanı seni Tulpar’ın derdine götürdü.', 'Rüzgâr izleri silince yolunu bir avuç dumanla buldun.'],
  'kagni-incele': ['Devrilmiş kağnının alet sandığını açınca ilk şüphen dağıldı.', 'Kırık sandığın ardından gördüğün taş ağıl sana yol gösterdi.'],
  'avci-iz': ['Kervancıların izleri arasından avcılarınkini ayırmıştın.', 'Çakılların üzerinde izi kaybedince burnuna gelen dumanın peşine düştün.'],
  'savasci-kalkan': ['Kağnının altından kurtardığın ilk çuvalın tuzu hâlâ avuç çizgilerinde.', 'Kağnının kırık dingili seni yaya devam etmeye zorladı.'],
  'pf-gozlem': ['Köprüde herkes gözcülere bakarken sen kalasın altındaki pası gördün.', 'Sis aralandığında üç kişi sayacak kadar vaktin vardı.'],
  'pf-gizlen': ['Kervandakiler seni en son alt kemerin taşları arasında görmüştü.', 'Paslı halkanın şıngırtısı bir anda bütün bakışları sana çevirmişti.'],
  'pf-bagir': ['İlk seslenişin dört arabaya toparlanacak zaman kazandırdı.', 'Kanyonda kendi sesin geri dönmeden kereste arabasının ardına sığınmıştın.'],
  'ft-avantaj': ['İlk damla saat yağı seni Kemankeş Pasajı’na götürmüştü.', 'İzler silindiğinde pasajı kapıdaki pirinç çanın sesinden buldun.'],
  'ft-dugme': ['Gümüş düğmedeki armadan otuz yıllık bir senede ulaştın.', 'Düğmedeki armayı çözemeden de bir aile meselesi sezmiştin.'],
  'ft-iskele-sor': ['Perşembe Pazarı’ndaki kayığın haberini ilk veren yaşlı bir hamaldı.', 'İskeledeki hamalların suskunluğu seni pasaja yöneltmişti.'],
  'cc-incele': ['Eşikte bulduğun madalyonun köşelerini saymıştın. Tam sekiz.', 'Kapıdaki izleri tek bir dalga silmişti.'],
  'cc-telsiz-kulube': ['Kıyıdan gelen kesik sinyalin ritmini hâlâ parmaklarınla tutabiliyorsun.', 'Kulübenin camı patladığında telsiz bir anlığına sustu.'],
  'cc-mahzen-direkt': ['Lambanın fitilini ilk basamakta kendi elinle kısmıştın.', 'Daha ilk basamakta çanın vuruşlarıyla nabzın birbirine karıştı.'],
  'vt-iz': ['Fotoğrafçının kapısına kadar kimse yüzünü görmedi.', 'Girişteki görevliyle bir anlığına göz göze gelmiştin.'],
  'vt-karizma': ['Kadife halat açılır açılmaz rakip klanın aracısını tanıdın.', 'Kapıdan geçmeni sağlayan bahşiş, görevlinin şüphesini gidermedi.'],
  'vt-disari-tara': ['Beyoğlu’ndaki onca araba arasında o tek plakayı aklında tuttun.', 'Yağmur sokağın izlerini silince kulübün servis kapısına döndün.'],
};

// Oyun yöneticisinin kapanış sorusu, gerçekten ulaşılan sonu izler.
const SON_SORU = {
  'kis-hani': {
    son_gizli: 'Yusuf eşiğe adını kazırken yanına hangi işareti çizmesini istersin?',
    son_zafer: 'Yusuf sana boş bir tabure çekiyor. O gece kilerde kimin sesini duyduğunu sorar mısın?',
    son_anlasma: 'Gelecek zemheride adağı unutmamak için hancıya ne bırakırsın?',
    son_bedel: 'Dolunayda adınla seslenirse ona ne diyeceksin?',
    son_eksik: 'Baharda hana döneceğine dair Yusuf’a söz verir misin?',
    son_yenilgi: 'Gözünü açtığında başucunda Yusuf var. Ona ilk ne sorarsın?',
  },
  'kayip-muhur': {
    son_gizli: 'Müfettişliği kabul edersen ilk kimin defterini açarsın?',
    son_zafer: 'Lonca yüzüğünü parmağına mı takarsın, kâtibe mi bırakırsın?',
    son_anlasma: 'Yarın iki taraf da kapını çalacak. Önce kimi dinlersin?',
    son_bedel: 'Deftere adının yanına tek kelime ekleyebilsen ne yazardın?',
    son_gecikme: 'Gece vergisinin hesabını loncada kimden sorarsın?',
    son_yenilgi: 'Surların dışında kalanlara haberi nasıl verirsin?',
  },
  kizkalesi: {
    son_efsane: 'Yüzüğü ilk kime gösterirsin?',
    son_zafer: 'Bekçi elini bırakmadan ona tek bir soru sorabilirsin. Ne sorarsın?',
    son_anlasma: 'Çayın soğumadan balıkçıya adanın hangi sırrını anlatırsın?',
    son_bedel: 'Adadan yine bir tıslama geliyor. Balıkçıdan durmasını ister misin?',
    son_sis: 'Kaptan hasarı sorarsa koruyucudan söz eder misin?',
    son_yenilgi: 'Balıkçı sandalı kıyıya çekerken adaya son kez ne diye seslenirsin?',
  },
  bozkir: {
    son_tulpar: 'Tulpar’ın bıraktığı gümüş teli kime emanet edersin?',
    son_zafer: 'Demir tokaya bu yolculuktan hangi anı işletirsin?',
    son_anlasma: 'İki topluluğun ilk ortak sofrasında kimin yanına oturursun?',
    son_bedel: 'Bey borcunu ödemek istiyor. Ondan ne istersin?',
    son_kayip: 'İlkbaharda geçide dönerken kimi yanında götürürsün?',
    son_yenilgi: 'Geçidi bir daha denemeden önce obadan ne istersin?',
  },
  'pf2e-kopru': {
    son_kusursuz: 'Loncanın hesabını ilk kime açarsın?',
    son_zafer: 'Öndeki çocuk geçitten en çok neyi hatırlasın istersin?',
    son_baris: 'Koray ilk nöbetine çıkarken ona hangi sözü hatırlatırsın?',
    son_bedelli: 'Hüsrev’in ödediği parayı kiminle paylaşırsın?',
    son_dar: 'Sıradaki kervana nasıl haber gönderirsin?',
    son_yenilgi: 'Geceyi kanyon girişinde geçiriyorsun. Hüsrev’e ne anlatırsın?',
  },
  'fate-galata': {
    son_adalet: 'Saatin kapağına tek bir tarih kazınacak. Hangi günü seçersin?',
    son_gorev: 'Ücretini aldın. Tersane ailesinin kapısını yine de çalar mısın?',
    son_ortaklik: 'Yeni atölyenin tabelasına hangi adı önerirsin?',
    son_catlak: 'Yarım ücretle Kerem’i aramaya devam eder misin?',
    son_ters_kose: 'Kara listeyi öğrenen aileye ne söylersin?',
    son_yenilgi: 'Levon’a kayığın ardından baktığın o anı nasıl anlatırsın?',
  },
  'cthulhu-fener': {
    son_kusursuz: 'Seyir defterinin son sayfasına gelecek yüzyıl için ne yazarsın?',
    son_zafer: 'Resmî rapordan çıkardığın satırı kime okursun?',
    son_anlasma: 'Bir sonraki ekinoksta fenere kim dönecek?',
    son_bedelli: 'Onarım ekibine mahzeni anlatır mısın?',
    son_can: 'Çanı uykunda ilk duyduğunda kimi uyandırırsın?',
    son_yenilgi: 'Sahil ekibi ne çizdiğini sorunca nasıl cevap verirsin?',
  },
  'vampire-beyoglu': {
    son_kusursuz: 'Bütün izler silindi. Bu gecenin tek tanığı olmasını istediğin biri var mı?',
    son_temiz: 'Mert’le yarın yine karşılaşırsan onu tanıdığını belli eder misin?',
    son_saray: 'Prens karşılığını istediğinde kimi koruyacaksın?',
    son_canavar: 'Senden çekinmeyen son kişiye ne söylemek istersin?',
    son_surgun: 'İstanbul’dan ayrılırken son mesajını kime atarsın?',
    son_yenilgi: 'Bodrumun öbür tarafından adın söyleniyor. Kimin sesini duymayı umuyorsun?',
  },
};

export function sahneAnlatimi(senaryo, sahne) {
  return sahne.id === 'giris' ? GIRISLER[senaryo.id] || sahne.metin : sahne.metin;
}

export function kapanisMetni(senaryo, durum) {
  const ilk = durum.gunluk.find((g) => g.sahneId === 'giris' && g.secim);
  // Önceki sürüm karar kimliği yerine yalnız görünen metni saklıyordu.
  const secim = senaryo.sahneler.giris.secenekler.find((o) => ilk?.secimId
    ? ilk.secimId === o.id
    : ilk?.secim === o.etiket.replace(/\s*\([^)]+\)\s*$/, ''));
  const iz = secim && ILK_IZ[secim.id]?.[ilk.basarili ? 0 : 1];
  const soru = SON_SORU[senaryo.id]?.[durum.sahneId];
  return [iz, soru].filter(Boolean).join(' ') || senaryo.sahneler[durum.sahneId].gmGiris;
}

export const KISA_KURAL = {
  pf2e: 'd20 sonucuna yeteneğini ekle. Hedefe ulaşırsan başarırsın. Hedefi 10 puan aşmak veya 10 puan gerisinde kalmak sonucu kritik yapar.',
  fate: 'Dört zarın her biri +1, 0 veya −1 getirir. Toplamına yeteneğini ekle. Hedefe ulaşmak başarı, hedefi 3 puan aşmak kritik başarıdır.',
  d100: '100 yüzlü zarda beceri puanın kadar veya daha az atmaya çalış. Becerinin beşte birini aşmazsan kritik başarı kazanırsın.',
  vampire: 'Her 6 ve üzeri bir başarı sayılır. İki 10 fazladan iki başarı getirir. Kırmızı zarlar Açlığı temsil eder.',
};

const isaret = (n) => (n >= 0 ? '+' : '') + n;

export function zarHedefi(sistem, zd, rol, ek) {
  const bonus = rol + ek;
  const kaynak = 'Yetenek ' + isaret(rol) + (ek ? ' · Destek ' + isaret(ek) : '');
  if (sistem === 'd100') {
    const esik = Math.min(85, Math.max(35, 50 + bonus * 10));
    return { hedef: 'd100 ≤ ' + esik, ipucu: kaynak + ' · 1–' + Math.floor(esik / 5) + ' kritik başarı' };
  }
  if (sistem === 'vampire') {
    return { hedef: (zd || 2) + ' başarı gerek', ipucu: (4 + Math.max(0, bonus)) + ' zar · Her 6 ve üzeri bir başarı. İki 10 ek iki başarı getirir.' };
  }
  const fark = zd - bonus;
  let gereken;
  if (sistem === 'fate') {
    gereken = fark <= -4 ? 'Her atış başarılı' : fark > 4 ? 'Ek destek gerekli' : '4dF toplamı en az ' + isaret(fark);
  } else {
    gereken = 'd20 en az ' + (sistem === '5e' ? Math.min(20, Math.max(2, fark)) : Math.max(1, fark));
  }
  return { hedef: 'Hedef ' + zd, ipucu: kaynak + ' · ' + gereken };
}

export function zarAciklamasi(r) {
  if (r.zarYok) return 'Zar gerektirmeyen karar';
  if (r.sistem === 'd100') return 'd100 · ' + r.d20 + (r.basarili ? ' ≤ ' : ' > ') + r.zd + ' · Düşük zar avantajlı';
  if (r.sistem === 'vampire') return r.ozet;
  const ham = r.sistem === 'fate' ? r.zarlar.reduce((a, b) => a + b, 0) : r.d20;
  const hesap = (r.sistem === 'fate' ? '4dF' : 'd20') + ' · ' + ham + ' ' + isaret(r.bonus) + ' = ' + r.toplam;
  return hesap + ' · Hedef ' + r.zd;
}

// Bazı eski sonuç metinlerindeki sabit puanlar kritik atışı ve üst sınırı hesaba katmıyor.
export function sonucAyrintisi(sonuc, once, sonra, kaynak) {
  const degisim = sonra - once;
  const etkiler = sonuc.etkiler.filter((etki) => !etki.startsWith('Kaynak:'));
  if (degisim) etkiler.push(kaynak + ' ' + isaret(degisim));
  else if (sonuc.cpDegisim > 0) etkiler.push(kaynak + ' zaten tam');
  const sonucMetin = (sonuc.sonucMetin || '').replace(/\s*\([+−-]\d+ (?:CP|Akıl Sağlığı|İnsanlık|Stres)(?= |\))[^)]*\)/gu, '');
  return { ...sonuc, etkiler, cpDegisim: degisim, sonucMetin };
}
