// Hazır Türkçe macera ve senaryo kütüphanesi: 5 D&D 5e SRD + 3 çoklu sistem (Cairn, Fate Condensed, Yazılı RP).
import {
  ORNEK_MACERA,
  ORNEK_MACERA_2,
  ORNEK_MACERA_3,
  ORNEK_MACERA_4,
  ORNEK_MACERA_5,
  esc,
} from './baslangic.js';

export const SENARYO_SISTEMLER = ['Tümü', 'D&D 5e SRD', 'Cairn', 'Fate Condensed', 'Yazılı RP'];

export const ACIK_KAYNAK_SENARYOLAR = [
  {
    ad: 'Cairn Resmi Macera ve Zindan Arşivi',
    sistem: 'Cairn (OSR)',
    lisans: 'CC BY-SA 4.0',
    yazar: 'Yochai Gal & Cairn Topluluğu',
    ozet: 'Onlarca topluluk yapımı kısa zindan, macera dönüştürmeleri ve açık kaynak OSR senaryosu. Tamamen ücretsiz ve uyarlanabilir.',
    url: 'https://cairnrpg.com/adventures/',
  },
  {
    ad: 'One-Page Dungeon Contest Arşivi',
    sistem: 'Sistemden Bağımsız',
    lisans: 'CC BY-SA 3.0 / 4.0',
    yazar: 'Yıllık Topluluk Yarışması',
    ozet: 'Her yıl düzenlenen yarışmadan yüzlerce tek sayfalık, haritalı ve insan eliyle tasarlanmış mikro zindan. Her sisteme kolayca uyarlanır.',
    url: 'https://www.dungeoncontest.com/',
  },
  {
    ad: 'Basic Fantasy RPG Macera Modülleri',
    sistem: 'Basic Fantasy (OSR / B/X)',
    lisans: 'CC BY-SA 4.0',
    yazar: 'Chris Gonnerman & Topluluk',
    ozet: 'The Chaotic Caves ve Morgansfort dahil seviyelere göre sıralanmış onlarca klasik zindan ve vahşi doğa modülü; ücretsiz PDF ve açık kaynak dosyalar.',
    url: 'https://www.basicfantasy.org/downloads.html',
  },
  {
    ad: 'Mausritter: Stumpsville & Honey in the Rafters',
    sistem: 'Mausritter',
    lisans: 'CC BY 4.0 / Ücretsiz',
    yazar: 'Isaac Williams (Losing Games)',
    ozet: 'Ödüllü ücretsiz temel kurallar içindeki Stumpsville başlangıç yerleşimi ve 2 sayfalık broşür zindan Honey in the Rafters.',
    url: 'https://mausritter.com/',
  },
  {
    ad: 'Ironsworn Ücretsiz Kural ve Başlangıç Paketi',
    sistem: 'Ironsworn (Solo / Co-op)',
    lisans: 'CC BY 4.0',
    yazar: 'Shawn Tomkin',
    ozet: 'Tek başına veya GM olmadan oynanabilen 270+ sayfalık ödüllü temel kitap, varlık kartları ve başlangıç araçları tamamen ücretsiz.',
    url: 'https://www.ironswornrpg.com/downloads',
  },
  {
    ad: 'Fate SRD ve Açık Kaynak Şablonlar',
    sistem: 'Fate Core / Condensed',
    lisans: 'CC BY 3.0',
    yazar: 'Evil Hat Productions & Topluluk',
    ozet: 'Fate Condensed, Fate Core ve Fate System Toolkit açık kuralları ile ücretsiz karakter, fraksiyon ve senaryo şablonları.',
    url: 'https://fate-srd.com/downloads',
  },
];

const katla = (s) => String(s ?? '')
  .replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' }[c]))
  .toLowerCase()
  .trim();

export const SENARYOLAR = [
  {
    id: 'kis-gecesi-hani',
    ad: ORNEK_MACERA.ad,
    sistem: 'D&D 5e SRD',
    seviye: '1. Seviye',
    sure: '2–3 saat',
    oyuncu: '3–4 oyuncu',
    tur: 'Han / Korku',
    lisans: 'SRD 5.1 (CC BY 4.0) + Özgün',
    ozet: ORNEK_MACERA.ozet,
    sahneler: ORNEK_MACERA.sahneler,
    ipucu: ORNEK_MACERA.ipucu,
    araclar: [
      ['İlk oyun başlangıç kiti', '../baslangic/'],
      ['Bestiyer: Umacı', '../../bestiyer/umaci/'],
      ['Bestiyer: Karakoncolos', '../../bestiyer/karakoncolos/'],
    ],
  },
  {
    id: 'kuru-cesme',
    ad: ORNEK_MACERA_2.ad,
    sistem: 'D&D 5e SRD',
    seviye: '1. Seviye',
    sure: '2–3 saat',
    oyuncu: '3–4 oyuncu',
    tur: 'Şehir / Gizem',
    lisans: 'SRD 5.1 (CC BY 4.0) + Özgün',
    ozet: ORNEK_MACERA_2.ozet,
    sahneler: ORNEK_MACERA_2.sahneler,
    ipucu: ORNEK_MACERA_2.ipucu,
    araclar: [
      ['Bestiyer: Su İyesi', '../../bestiyer/su-iyesi/'],
      ['Karşılaşma hesaplayıcı', '../karsilasma/'],
    ],
  },
  {
    id: 'sisli-kiyinin-feneri',
    ad: ORNEK_MACERA_4.ad,
    sistem: 'D&D 5e SRD',
    seviye: '2. Seviye',
    sure: '2,5 saat',
    oyuncu: '4 oyuncu',
    tur: 'Kıyı / Keşif',
    lisans: 'SRD 5.1 (CC BY 4.0) + Özgün',
    ozet: ORNEK_MACERA_4.ozet,
    sahneler: ORNEK_MACERA_4.sahneler,
    ipucu: ORNEK_MACERA_4.ipucu,
    araclar: [
      ['Bestiyer: Selkie', '../../bestiyer/selkie/'],
      ['Bestiyer: Kelpie', '../../bestiyer/kelpie/'],
    ],
  },
  {
    id: 'bozkirin-altindaki-kurgan',
    ad: ORNEK_MACERA_3.ad,
    sistem: 'D&D 5e SRD',
    seviye: '3. Seviye',
    sure: '3 saat',
    oyuncu: '4 oyuncu',
    tur: 'Zindan / Keşif',
    lisans: 'SRD 5.1 (CC BY 4.0) + Özgün',
    ozet: ORNEK_MACERA_3.ozet,
    sahneler: ORNEK_MACERA_3.sahneler,
    ipucu: ORNEK_MACERA_3.ipucu,
    araclar: [
      ['Bestiyer: İtbarak', '../../bestiyer/itbarak/'],
      ['Bestiyer: Körmös', '../../bestiyer/kormos/'],
    ],
  },
  {
    id: 'tas-koprunun-yemini',
    ad: ORNEK_MACERA_5.ad,
    sistem: 'D&D 5e SRD',
    seviye: '4. Seviye',
    sure: '3 saat',
    oyuncu: '4 oyuncu',
    tur: 'Dağ Geçidi / Diplomasi',
    lisans: 'SRD 5.1 (CC BY 4.0) + Özgün',
    ozet: ORNEK_MACERA_5.ozet,
    sahneler: ORNEK_MACERA_5.sahneler,
    ipucu: ORNEK_MACERA_5.ipucu,
    araclar: [
      ['Bestiyer: Mantikor', '../../bestiyer/mantikor/'],
      ['Bestiyer: Gopatşah', '../../bestiyer/gopatsah/'],
    ],
  },
  {
    id: 'tuzlu-magaranin-cani',
    ad: 'Tuzlu Mağaranın Çanı',
    sistem: 'Cairn',
    seviye: 'Başlangıç (OSR)',
    sure: '2 saat',
    oyuncu: '2–4 oyuncu',
    tur: 'OSR Zindan / Keşif',
    lisans: 'Cairn (CC BY-SA 4.0) + Özgün',
    ozet: 'Cairn OSR · 2–4 oyuncu · 2 saat · Kısa zindan keşfi, meşale ve envanter yönetimi',
    sahneler: [
      {
        ad: '1. Çöken Tuz Madeni Girişi (30 dk)',
        yer: 'Eski maden ocağı',
        metin: 'Tuz köyünün geçim kaynağı olan maden üç gün önce içeriden gelen bronz bir çan sesiyle sessizliğe gömüldü. Girişte terk edilmiş el arabaları, ıslak tuz kristalleri ve aşağıya inen iki ayrı geçit var: biri dar ama kuru, diğeri geniş ama bileğe kadar soğuk suyla dolu.',
      },
      {
        ad: '2. Yankılı Sarnıç ve Tuz Heykelleri (45 dk)',
        yer: 'Yeraltı galerisi',
        metin: 'Galeride tuz kabuğu bağlamış eski madenci fenerleri ve karanlıkta yalnızca titreşime tepki veren 2 Tuz Sürüngeni (4 CP, 1 Zırh, d6 asitli pençe) dolaşır. Doğrudan savaş ölümcüldür; oyuncular taş fırlatıp dikkat dağıtarak veya dar raftan sürünerek geçebilir.',
      },
      {
        ad: '3. Çan Kulesi Sığınağı (45 dk)',
        yer: 'Sular altındaki oyuk',
        metin: 'Eski bir kervan keşişi, göçükte sıkıştığı için yardım çağırmak amacıyla bulduğu bakır çanı çalmaktadır. Çan ipi zayıf bir direğe bağlıdır; acele edilirse tavan çöker. Grup halat, kalas ve envanterindeki aletlerle keşişi ve 300 altın değerindeki tuz kristal sandığını (2 envanter yuvası) yüzeye çıkarabilir.',
      },
    ],
    ipucu: 'Cairn\'de isabet zarı yoktur, hasar doğrudan vurur ve can puanı (CP) hızla biter. Tehlikeyi önceden açıkça işaret et; oyuncuların savaş yerine ip, fener ve kurnazlık kullanmasını ödüllendir.',
    araclar: [
      ['Cairn 10 saniyelik karakter üretici', '../cairn/'],
      ['5 odalı zindan tasarımcısı', '../bes-oda/'],
    ],
  },
  {
    id: 'kayip-saatcinin-defteri',
    ad: 'Kayıp Saatçinin Defteri',
    sistem: 'Fate Condensed',
    seviye: 'Başlangıç',
    sure: '2,5 saat',
    oyuncu: '3–4 oyuncu',
    tur: 'Şehir Gizemi / Dedektiflik',
    lisans: 'Fate Condensed (CC BY 3.0) + Özgün',
    ozet: 'Fate Condensed · 3–4 oyuncu · 2,5 saat · Durum yönleri, ipucu ve şehir içi entrika',
    sahneler: [
      {
        ad: '1. Durmuş Kule Saati (35 dk)',
        yer: 'Eski Çarşı meydanı',
        metin: 'Şehrin kalbindeki büyük saat kulesi tam gece yarısı durur ve baş saatçi ortadan kaybolur. Sahne Durum Yönleri: "Sisli Arnavut Kaldırımı", "Aceleci Lonca Zabıtası". Oyuncular Araştırma veya Empati ile saatçinin çırağından şifreli bir cep defterinin çalındığını öğrenir.',
      },
      {
        ad: '2. Saatçinin Atölyesi (50 dk)',
        yer: 'Dar ara sokak atölyesi',
        metin: 'Atölye dağıtılmıştır ama masanın altında hâlâ tıkırdayan pirinç bir mekanizma vardır. Durum Yönleri: "Kırık Cam ve Çarklar", "Gizli Çekmece". Oyuncular Avantaj Yaratarak (Zanaat / Farkındalık) hırsızın bir tüccar loncası kuryesi olduğunu ve defteri taş köprü altında teslim edeceğini çözer.',
      },
      {
        ad: '3. Köprü Altı Teslimatı (60 dk)',
        yer: 'Nehir rıhtımı',
        metin: 'Kurye ve iki koruması, saatçinin defterini rakip bir banker adına teslim etmek üzeredir. Durum Yönleri: "Kaygan Rıhtım Taşları", "Nehir Sisi". Oyuncular doğrudan çatışabilir ya da İkna/Aldatma ve Kader Puanı harcayarak kuryeyi taraf değiştirmeye zorlayabilir.',
      },
    ],
    ipucu: 'Her sahnede oyunculara kendi karakter Yönlerini (Aspect) en az bir kez Zorlama (Compel) yoluyla devreye sokmaları için Kader Puanı teklif et.',
    araclar: [
      ['Fate Condensed karakter hazırlayıcı', '../fate/'],
      ['5 duyu sahne tasvir üretici', '../tasvir/'],
    ],
  },
  {
    id: 'kizilgecit-baris-masasi',
    ad: 'Kızılgeçit Barış Masası',
    sistem: 'Yazılı RP',
    seviye: 'Başlangıç',
    sure: '5–7 Tur (Discord/Telegram)',
    oyuncu: '3–6 oyuncu',
    tur: 'Diplomasi / Ülke & Karakter RP',
    lisans: 'Özgün (RPG Community)',
    ozet: 'Yazılı RP · 3–6 oyuncu · 5–7 Tur · Sınır krizi, gizli mektuplar ve diplomasi senaryosu',
    sahneler: [
      {
        ad: '1. Tur 1–2: Elçilerin Gelişi ve Sınır Krizi',
        yer: 'Kızılgeçit Kervansarayı',
        metin: 'Üç komşu beylik arasındaki tek tuz ve demir geçidi olan Kızılgeçit\'te bir kervan yağmalanır. Her oyuncu kendi beyliğinin veya loncasının elçisi olarak açılış fermanını yayınlar; GM herkese gizli bir ikincil hedef (ör. vergi indirimi, kaçakçı avı, evlilik ittifakı) verir.',
      },
      {
        ad: '2. Tur 3–4: Gizli İttifaklar ve İkmal Baskısı',
        yer: 'Özel mektup kanalları & divan',
        metin: 'Kış erken bastırır ve geçitteki tahıl ambarı yarısına iner. Taraflar özel mesajla (DM) ikili pazarlıklar yürütürken, genel kanalda her tur bir kriz olayı patlar: kayıp bir kurye, sahte mühürlü bir ferman veya sınırda görülen başıbozuk birlikler.',
      },
      {
        ad: '3. Tur 5–7: Antlaşma Masası veya Kırılma',
        yer: 'Büyük Divan Salonu',
        metin: 'Son turlarda taraflar ya ortak bir Geçit Antlaşması imzalayıp gümrük gelirini paylaşır ya da gizli ittifaklarını açıklayarak masayı dağıtır. GM her oyuncunun gizli hedefine ulaşıp ulaşmadığına göre kapanış kroniğini yazar.',
      },
    ],
    ipucu: 'Her tur için net bir süre (ör. 24 veya 48 saat) ve en fazla 300 kelimelik hamle sınırı koymak temponun düşmesini önler. Tarafları ve kaynakları RP Masası veya Bölge Defteri\'nde tutabilirsin.',
    araclar: [
      ['RP Masası (Yazılı RP)', '../rp-masasi/'],
      ['İlişki ve fraksiyon matrisi', '../iliski/'],
      ['Ülke RP kriz üretici', '../kriz/'],
    ],
  },
];

export function senaryoSuz(liste = SENARYOLAR, { sistem = 'Tümü', ara = '' } = {}) {
  const q = katla(ara);
  return liste.filter((s) => {
    if (sistem && sistem !== 'Tümü' && s.sistem !== sistem) return false;
    if (!q) return true;
    const metin = katla([
      s.ad,
      s.sistem,
      s.seviye,
      s.tur,
      s.ozet,
      s.ipucu,
      ...s.sahneler.map((x) => `${x.ad} ${x.yer} ${x.metin}`),
    ].join(' '));
    return metin.includes(q);
  });
}

export function senaryoMarkdown(s) {
  const satirlar = [
    `# ${s.ad}`,
    '',
    `- **Sistem:** ${s.sistem}`,
    `- **Seviye / Ölçek:** ${s.seviye}`,
    `- **Oyuncu:** ${s.oyuncu}`,
    `- **Süre:** ${s.sure}`,
    `- **Tür:** ${s.tur}`,
    `- **Lisans:** ${s.lisans}`,
    '',
    '## Sahneler',
    '',
    ...s.sahneler.flatMap((x) => [`### ${x.ad} — ${x.yer}`, '', x.metin, '']),
    '## GM Notu',
    '',
    s.ipucu,
  ];
  return satirlar.join('\n');
}

export function senaryoHtml(s) {
  const baglar = (s.araclar || [])
    .map(([ad, url]) => `<a class="link" href="${esc(url)}">${esc(ad)}</a>`)
    .join(' · ');
  return `<article class="rapor" id="senaryo-rapor">
<h2>${esc(s.ad)}</h2>
<p class="t-small"><b>${esc(s.sistem)}</b> · ${esc(s.seviye)} · ${esc(s.oyuncu)} · ${esc(s.sure)} · ${esc(s.tur)}</p>
<p class="t-small muted">Lisans: ${esc(s.lisans)}</p>
${s.sahneler.map((x) => `<h3>${esc(x.ad)} <span class="muted">(${esc(x.yer)})</span></h3><p>${esc(x.metin)}</p>`).join('')}
<h3>GM Notu</h3>
<p>${esc(s.ipucu)}</p>
${baglar ? `<p class="t-small"><b>İlgili site araçları:</b> ${baglar}</p>` : ''}
</article>`;
}
