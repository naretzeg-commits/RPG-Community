// 5 Duyu Sahne Tasvir Üretici ve Atmosfer Kılavuzu — Tam 5 Duyu + Işık & Mekanik Ortam Etiketi.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const TASVIR_MEKANLARI = ['Han ve Kervansaray', 'Zindan ve Mahzen', 'Orman ve Vadi', 'Liman ve Kıyı', 'Bozkır ve Yayla', 'Saray ve Konak', 'Bataklık', 'Antik Harabe'];

const VERI = {
  'Han ve Kervansaray': {
    isik: 'Loş (şömine ve şamdanlar)',
    ortam: 'Kalabalık masalar yarım siper (+2 ZS); gürültü fısıltı duymayı zorlaştırır.',
    gorme: ['Alçak kirişli tavandan sarkan demir şamdanlar loş gölgeler uzatıyor; köşe masada iki yolcu harita açmış.', 'Ocaktaki közler duvarlardaki bakır sinilerde kızıl parıltılar bırakıyor; merdiven trabzanı yılların iziyle kararmış.'],
    ses: ['Yağmur damlaları kepenkleri döverken içeriden tahta maşrapa tıkırtısı ve alçak sesli bir fısıltı yükseliyor.', 'Ocakta çatırdayan kuru meşe odunu, ahırdan gelen at kişnemesine karışıyor.'],
    koku: ['Taze pişen mercimek çorbası, ıslak yün pelerin ve yanık ardıç kokusu havayı dolduruyor.', 'Baharatlı yahni, eski ahşap ve hafif tütün dumanı iç içe geçmiş.'],
    dokunma: ['Kapıdan girer girmez ocaktan yayılan kuru sıcaklık soğuktan uyuşan elleri çözüyor; masa yüzeyi yağlı ve pürüzlü.'],
    tat: ['Havada baharatlı et suyunun ve dumanın hafif tuzlu tadı hissediliyor.'],
    atmosfer: 'Yumuşak şömine çıtırtısı, yağmur sesi ve yavaş tempolu ud/lavta veya akustik yaylılar.',
  },
  'Zindan ve Mahzen': {
    isik: 'Karanlık (ışık kaynağı veya karanlık görüş şart)',
    ortam: 'Dar taş koridor (3 m); yankı Gizlilik testlerine dikkat gerektirir.',
    gorme: ['Nemli kesme taş duvarlarda yosun izleri uzanıyor; meşale ışığı yalnızca birkaç adım ötedeki demir parmaklığı aydınlatıyor.', 'Zemindeki eski harç çatlamış; kırık bir kil testinin yanında kuruyup kalmış kül izi duruyor.'],
    ses: ['Derinlerden düzenli aralıklarla yankılanan bir su damlası sesi ve uzak bir taş sürtünmesi duyuluyor.', 'Kendi nefesiniz dar taş koridorda iki kat yüksek yankılanıyor.'],
    koku: ['Küf, soğuk ıslak taş ve paslı demir kokusu genzi yakıyor.', 'Uzun yıllardır açılmamış kapalı toprağın ağır, bayat havası yüzünüze vuruyor.'],
    dokunma: ['Duvar taşları buz gibi ve kaygan bir yosun tabakasıyla kaplı; zeminde ince bir su birikintisi var.'],
    tat: ['Her nefeste dilde metalik pas ve eski kireç tozu tadı kalıyor.'],
    atmosfer: 'Düşük perdeli mağara rüzgârı, aralıklı su damlası ve çok sessiz yaylı drone.',
  },
  'Orman ve Vadi': {
    isik: 'Loş / Parçalı gün ışığı',
    ortam: 'Sık ağaç gövdeleri siper sağlar; kalın yaprak örtüsü zor arazi oluşturabilir.',
    gorme: ['Sık çam ve meşe dalları gün ışığını ince şeritler halinde kırıyor; patika kalın yaprak örtüsünün altında silikleşmiş.', 'Sis tabakası ağaç gövdelerinin arasında bel hizasında süzülüyor; yaşlı bir kütüğün üstünde parlak mantarlar sıralanmış.'],
    ses: ['Yüksek dallarda hışırdayan rüzgâr, uzaktan gelen bir dere şırıltısı ve ani bir kuş kanat çırpışı.', 'Adımlarınızın altında kırılan kuru dallar derin sessizliği bölüyor.'],
    koku: ['Reçine, taze ezilmiş yosun ve yağmur sonrası ıslak toprak kokusu.', 'Yabani kekik, çürümüş yaprak ve serin dağ havası.'],
    dokunma: ['Çiğle ıslanmış eğrelti otları çizmeleri sıyırıyor; gölgede kalan hava belirgin biçimde serin.'],
    tat: ['Serin dağ havası çam reçinesi ve temiz toprak ferahlığı taşıyor.'],
    atmosfer: 'Rüzgâr hışırtısı, hafif dere sesi, sade ney veya tek başına çalan kaval/flüt.',
  },
  'Liman ve Kıyı': {
    isik: 'Parlak / Sisli kıyı ışığı',
    ortam: 'Islak iskele tahtaları kaygan (koşarken ÇEV ZD 10); halat ve sandıklar siper olur.',
    gorme: ['İskele direklerine bağlı halatlar gelgitle gerilip gevşiyor; ufukta fener kulesinin ışığı sisin içinden seçiliyor.', 'Tuzdan beyazlamış tahta sandıklar rıhtıma yığılmış; kıyıdaki teknelerin fenerleri suda titriyor.'],
    ses: ['Dalgaların iskele taşlarına ritmik çarpışı, halat gıcırtısı ve yüksekten geçen martı çığlıkları.', 'Yük taşıyan hamalların bağırışları uzak bir gemi çanına karışıyor.'],
    koku: ['Tuzlu deniz serpintisi, katranlanmış gemi kerestesi ve taze balık kokusu.', 'Islak yosun, baharat çuvalları ve rüzgârın getirdiği fırtına kokusu.'],
    dokunma: ['Rüzgârla savrulan ince deniz serpintisi yüzü ıslatıyor; iskele halatları sert ve tuzla sertleşmiş.'],
    tat: ['Dudaklarda keskin deniz tuzu ve hafif katran esintisi kalıyor.'],
    atmosfer: 'Dalga ve halat gıcırtısı, liman çanı ve tempolu denizci ritimleri.',
  },
  'Bozkır ve Yayla': {
    isik: 'Parlak açık gökyüzü',
    ortam: 'Geniş görüş mesafesi; gizlenme yalnızca tepe sırtı veya kuru dere yatağında mümkün.',
    gorme: ['Ucu bucağı görünmeyen sararmış ot denizi rüzgârla dalgalanıyor; uzakta tek bir taş kurgan ufuk çizgisini bölüyor.', 'Geniş gökyüzünde kızıl bulutlar alçalırken tozlu kervan yolu tepenin ardında kayboluyor.'],
    ses: ['Kesintisiz esen bozkır rüzgârının uğultusu ve çok uzaktan gelen bir koyun çıngırağı.', 'Eyer derisinin gıcırtısı ve rüzgârda hışırdayan kuru otlar.'],
    koku: ['Kuru yavşan otu, sıcak toz ve yaklaşan yağmurun toprak kokusu.', 'Tuzlu rüzgâr, yakılmış tezek dumanı ve serin akşam ayazı.'],
    dokunma: ['Sert rüzgâr pelerinleri arkaya savuruyor; güneş yakıcı ama gölgede hava hızla soğuyor.'],
    tat: ['Kuru rüzgârla taşınan ince bozkır tozu boğazı kurutuyor.'],
    atmosfer: 'Açık alan rüzgârı, dombra/kopuz tınıları ve geniş yaylı eşlik.',
  },
  'Saray ve Konak': {
    isik: 'Parlak (yüksek pencereler ve gümüş şamdanlar)',
    ortam: 'Geniş mermer zemin; sütunlar siper sağlar, yüksek tavan sesleri taşır.',
    gorme: ['Yüksek kemerli pencerelerden süzülen ışık mermer zemindeki geometrik desenleri aydınlatıyor; sütun diplerinde sessiz muhafızlar duruyor.', 'İpek perdeler hafifçe kıpırdarken duvarlardaki gümüş şamdanlar geniş salonu parlatıyor.'],
    ses: ['Mermerde yankılanan ölçülü ayak sesleri, alçak sesli fısıltılar ve avludaki fıskiye şırıltısı.', 'Ağır ahşap kapının menteşe sesi tüm salonda bir anlık sessizlik yaratıyor.'],
    koku: ['Buhur, gül suyu, cilalı sedir ağacı ve parşömen mürekkebi.', 'Bahçeden gelen yasemin kokusu ve taze kahve/baharat esintisi.'],
    dokunma: ['Cilalı mermer zemin serin ve pürüzsüz; ipek duvar örtüleri parmakların altında yumuşacık kayıyor.'],
    tat: ['Buhur ve gül suyunun hafif tatlı rayihası havada asılı duruyor.'],
    atmosfer: 'Avlu fıskiyesi, dingin kanun/arp veya yavaş tempolu saray müziği.',
  },
  'Bataklık': {
    isik: 'Loş (yoğun sis — görüş 9 m)',
    ortam: 'Zor arazi (hareket yarılanır); derin su birikintileri gizli tehlike taşır.',
    gorme: ['Koyu yeşil su birikintilerinin arasından çarpık ağaç kökleri uzanıyor; ağır sis birkaç adım ötesini gizliyor.', 'Çamurlu zeminde belirsiz ayak izleri sazlıkların içine doğru kayboluyor.'],
    ses: ['Sazlıklardan gelen kurbağa korosu, çamurda batan çizmelerin sesi ve su yüzeyinde aniden patlayan bir kabarcık.', 'Sinek vızıltısı ve rüzgârsız havada tuhaf bir sessizlik.'],
    koku: ['Durgun su, çürüyen sazlık ve ağır nem kokusu.', 'Kükürtlü çamur ve keskin yabani nane kokusu.'],
    dokunma: ['Yapışkan nem kıyafetlere işliyor; her adımda çamur çizme tabanını aşağı çekiyor.'],
    tat: ['Ağır ve sıcak bataklık havası genizde acımsı bir kükürt izi bırakıyor.'],
    atmosfer: 'Gece böcekleri, durgun su sesi ve gerilimli düşük ritim.',
  },
  'Antik Harabe': {
    isik: 'Parçalı gölge / Loş iç kemerler',
    ortam: 'Devrilmiş sütunlar yarım siper (+2 ZS); gevşek moloz zor arazi sayılır.',
    gorme: ['Yıkık sütun başlıkları sarmaşıklarla örtülmüş; yarısı kırık bir taş kabartmada bilinmeyen bir dilin satırları seçiliyor.', 'Gökyüzüne açık kubbenin altındaki sunak taşı güneşle ısınmış, çevresi rüzgârla dolan kumla kaplı.'],
    ses: ['Kırık kemerlerin arasından ıslık çalarak geçen rüzgâr ve gevşek bir çakılın yuvarlanma sesi.', 'Taşların arasından kaçan bir kertenkelenin hışırtısı.'],
    koku: ['Kuru taş tozu, güneşten ısınmış yabani otlar ve çok hafif eski tütsü izi.', 'Serin gölge, kuru yosun ve rüzgârın taşıdığı kireç kokusu.'],
    dokunma: ['Güneş gören taşlar sıcak, kemer gölgesindeki oyma sütunlar ise şaşırtıcı derecede soğuk.'],
    tat: ['Kuru taş tozu ve kurumuş kekik kokusu havaya karışmış.'],
    atmosfer: 'Boş taş yankısı, rüzgâr ıslığı ve gizemli minimalist notalar.',
  },
};

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function tasvirUret({ mekan = TASVIR_MEKANLARI[0], rng = Math.random } = {}) {
  const secMekan = VERI[mekan] ? mekan : TASVIR_MEKANLARI[0];
  const v = VERI[secMekan];
  const gorme = pick(v.gorme, rng);
  const ses = pick(v.ses, rng);
  const koku = pick(v.koku, rng);
  const dokunma = pick(v.dokunma, rng);
  const tat = pick(v.tat, rng);
  return {
    mekan: secMekan,
    isik: v.isik,
    ortam: v.ortam,
    gorme,
    ses,
    koku,
    dokunma,
    tat,
    atmosfer: v.atmosfer,
    paragraf: `${gorme} ${ses} ${koku} ${dokunma}`,
  };
}

export function tasvirHtml(t) {
  return `<article class="rapor">
<h1>${esc(t.mekan)} — 5 Duyu Sahne Tasviri</h1>
<p class="t-small"><b>Işık:</b> ${esc(t.isik || 'Standart')} · <b>Mekanik Ortam:</b> ${esc(t.ortam || '-')}</p>
<h2>Masada okunacak paragraf</h2>
<p>${esc(t.paragraf)}</p>
<h2>5 Duyusal Kırılım</h2>
<ul>
  <li><b>Görme ve ışık:</b> ${esc(t.gorme)}</li>
  <li><b>Ses:</b> ${esc(t.ses)}</li>
  <li><b>Koku:</b> ${esc(t.koku)}</li>
  ${t.dokunma ? `<li><b>Dokunma ve ısı:</b> ${esc(t.dokunma)}</li>` : ''}
  ${t.tat ? `<li><b>Hava / tat izi:</b> ${esc(t.tat)}</li>` : ''}
</ul>
<h2>Atmosfer ve ses önerisi</h2>
<p>${esc(t.atmosfer)}</p>
</article>`;
}
