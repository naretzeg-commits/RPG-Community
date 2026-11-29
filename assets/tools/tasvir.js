// 5 Duyu Sahne Tasvir Üretici ve Atmosfer Kılavuzu (GM ve Edebi Yazılı RP için).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const TASVIR_MEKANLARI = ['Han ve Kervansaray', 'Zindan ve Mahzen', 'Orman ve Vadi', 'Liman ve Kıyı', 'Bozkır ve Yayla', 'Saray ve Konak', 'Bataklık', 'Antik Harabe'];

const VERI = {
  'Han ve Kervansaray': {
    gorme: ['Alçak kirişli tavandan sarkan demir şamdanlar loş gölgeler uzatıyor; köşe masada iki yolcu harita açmış.', 'Ocaktaki közler duvarlardaki bakır sinilerde kızıl parıltılar bırakıyor; merdiven trabzanı yılların iziyle kararmış.'],
    ses: ['Yağmur damlaları kepenkleri döverken içeriden tahta maşrapa tıkırtısı ve alçak sesli bir fısıltı yükseliyor.', 'Ocakta çatırdayan kuru meşe odunu, ahırdan gelen at kişnemesine karışıyor.'],
    koku: ['Taze pişen mercimek çorbası, ıslak yün pelerin ve yanık ardıç kokusu havayı dolduruyor.', 'Baharatlı yahni, eski ahşap ve hafif tütün dumanı iç içe geçmiş.'],
    atmosfer: 'Yumuşak şömine çıtırtısı, yağmur sesi ve yavaş tempolu ud/lavta veya akustik yaylılar.',
  },
  'Zindan ve Mahzen': {
    gorme: ['Nemli kesme taş duvarlarda yosun izleri uzanıyor; meşale ışığı yalnızca birkaç adım ötedeki demir parmaklığı aydınlatıyor.', 'Zemindeki eski harç çatlamış; kırık bir kil testinin yanında kuruyup kalmış kül izi duruyor.'],
    ses: ['Derinlerden düzenli aralıklarla yankılanan bir su damlası sesi ve uzak bir taş sürtünmesi duyuluyor.', 'Kendi nefesiniz dar taş koridorda iki kat yüksek yankılanıyor.'],
    koku: ['Küf, soğuk ıslak taş ve paslı demir kokusu genzi yakıyor.', 'Uzun yıllardır açılmamış kapalı toprağın ağır, bayat havası yüzünüze vuruyor.'],
    atmosfer: 'Düşük perdeli mağara rüzgârı, aralıklı su damlası ve çok sessiz yaylı drone.',
  },
  'Orman ve Vadi': {
    gorme: ['Sık çam ve meşe dalları gün ışığını ince şeritler halinde kırıyor; patika kalın yaprak örtüsünün altında silikleşmiş.', 'Sis tabakası ağaç gövdelerinin arasında bel hizasında süzülüyor; yaşlı bir kütüğün üstünde parlak mantarlar sıralanmış.'],
    ses: ['Yüksek dallarda hışırdayan rüzgâr, uzaktan gelen bir dere şırıltısı ve ani bir kuş kanat çırpışı.', 'Adımlarınızın altında kırılan kuru dallar derin sessizliği bölüyor.'],
    koku: ['Reçine, taze ezilmiş yosun ve yağmur sonrası ıslak toprak kokusu.', 'Yabani kekik, çürümüş yaprak ve serin dağ havası.'],
    atmosfer: 'Rüzgâr hışırtısı, hafif dere sesi, sade ney veya tek başına çalan kaval/flüt.',
  },
  'Liman ve Kıyı': {
    gorme: ['İskele direklerine bağlı halatlar gelgitle gerilip gevşiyor; ufukta fener kulesinin ışığı sisin içinden seçiliyor.', 'Tuzdan beyazlamış tahta sandıklar rıhtıma yığılmış; kıyıdaki teknelerin fenerleri suda titriyor.'],
    ses: ['Dalgaların iskele taşlarına ritmik çarpışı, halat gıcırtısı ve yüksekten geçen martı çığlıkları.', 'Yük taşıyan hamalların bağırışları uzak bir gemi çanına karışıyor.'],
    koku: ['Tuzlu deniz serpintisi, katranlanmış gemi kerestesi ve taze balık kokusu.', 'Islak yosun, baharat çuvalları ve rüzgârın getirdiği fırtına kokusu.'],
    atmosfer: 'Dalga ve halat gıcırtısı, liman çanı ve tempolu denizci ritimleri.',
  },
  'Bozkır ve Yayla': {
    gorme: ['Ucu bucağı görünmeyen sararmış ot denizi rüzgârla dalgalanıyor; uzakta tek bir taş kurgan ufuk çizgisini bölüyor.', 'Geniş gökyüzünde kızıl bulutlar alçalırken tozlu kervan yolu tepenin ardında kayboluyor.'],
    ses: ['Kesintisiz esen bozkır rüzgârının uğultusu ve çok uzaktan gelen bir koyun çıngırağı.', 'Eyer derisinin gıcırtısı ve rüzgârda hışırdayan kuru otlar.'],
    koku: ['Kuru yavşan otu, sıcak toz ve yaklaşan yağmurun toprak kokusu.', 'Tuzlu rüzgâr, yakılmış tezek dumanı ve serin akşam ayazı.'],
    atmosfer: 'Açık alan rüzgârı, dombra/kopuz tınıları ve geniş yaylı eşlik.',
  },
  'Saray ve Konak': {
    gorme: ['Yüksek kemerli pencerelerden süzülen ışık mermer zemindeki geometrik desenleri aydınlatıyor; sütun diplerinde sessiz muhafızlar duruyor.', 'İpek perdeler hafifçe kıpırdarken duvarlardaki gümüş şamdanlar geniş salonu parlatıyor.'],
    ses: ['Mermerde yankılanan ölçülü ayak sesleri, alçak sesli fısıltılar ve avludaki fıskiye şırıltısı.', 'Ağır ahşap kapının menteşe sesi tüm salonda bir anlık sessizlik yaratıyor.'],
    koku: ['Buhur, gül suyu, cilalı sedir ağacı ve parşömen mürekkebi.', 'Bahçeden gelen yasemin kokusu ve taze kahve/baharat esintisi.'],
    atmosfer: 'Avlu fıskiyesi, dingin kanun/arp veya yavaş tempolu saray müziği.',
  },
  'Bataklık': {
    gorme: ['Koyu yeşil su birikintilerinin arasından çarpık ağaç kökleri uzanıyor; ağır sis birkaç adım ötesini gizliyor.', 'Çamurlu zeminde belirsiz ayak izleri sazlıkların içine doğru kayboluyor.'],
    ses: ['Sazlıklardan gelen kurbağa korosu, çamurda batan çizmelerin sesi ve su yüzeyinde aniden patlayan bir kabarcık.', 'Sinek vızıltısı ve rüzgârsız havada tuhaf bir sessizlik.'],
    koku: ['Durgun su, çürüyen sazlık ve ağır nem kokusu.', 'Kükürtlü çamur ve keskin yabani nane kokusu.'],
    atmosfer: 'Gece böcekleri, durgun su sesi ve gerilimli düşük ritim.',
  },
  'Antik Harabe': {
    gorme: ['Yıkık sütun başlıkları sarmaşıklarla örtülmüş; yarısı kırık bir taş kabartmada bilinmeyen bir dilin satırları seçiliyor.', 'Gökyüzüne açık kubbenin altındaki sunak taşı güneşle ısınmış, çevresi rüzgârla dolan kumla kaplı.'],
    ses: ['Kırık kemerlerin arasından ıslık çalarak geçen rüzgâr ve gevşek bir çakılın yuvarlanma sesi.', 'Taşların arasından kaçan bir kertenkelenin hışırtısı.'],
    koku: ['Kuru taş tozu, güneşten ısınmış yabani otlar ve çok hafif eski tütsü izi.', 'Serin gölge, kuru yosun ve rüzgârın taşıdığı kireç kokusu.'],
    atmosfer: 'Boş taş yankısı, rüzgâr ıslığı ve gizemli minimalist notalar.',
  },
};

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function tasvirUret({ mekan = TASVIR_MEKANLARI[0], rng = Math.random } = {}) {
  const v = VERI[mekan] || VERI[TASVIR_MEKANLARI[0]];
  const gorme = pick(v.gorme, rng);
  const ses = pick(v.ses, rng);
  const koku = pick(v.koku, rng);
  return {
    mekan,
    gorme,
    ses,
    koku,
    atmosfer: v.atmosfer,
    paragraf: `${gorme} ${ses} ${koku}`,
  };
}

export function tasvirHtml(t) {
  return `<article class="rapor">
<h1>${esc(t.mekan)} — Sahne Tasviri</h1>
<h2>Masada okunacak paragraf</h2>
<p>${esc(t.paragraf)}</p>
<h2>Duyusal kırılım</h2>
<ul>
  <li><b>Görme ve ışık:</b> ${esc(t.gorme)}</li>
  <li><b>Ses:</b> ${esc(t.ses)}</li>
  <li><b>Koku ve hava:</b> ${esc(t.koku)}</li>
</ul>
<h2>Atmosfer ve ses önerisi</h2>
<p>${esc(t.atmosfer)}</p>
</article>`;
}
