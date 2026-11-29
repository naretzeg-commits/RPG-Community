// Kullanım: node tools/build-arama.mjs  →  tüm sitedeki varlık, büyü, ekipman, büyülü eşya, durum, sözlük, PF2e, kulüp ve araçlardan data/arama-indeks.json üretir.
import { readFileSync, writeFileSync } from 'node:fs';
import { BUYULER } from '../assets/tools/buyuler.js';
import { SOZLUK } from '../assets/tools/sozluk.js';
import { EKIPMANLAR } from '../assets/tools/ekipman.js';
import { DURUMLAR_SRD } from '../assets/tools/durumlar.js';
import { ESYALAR_SRD } from '../assets/tools/esyalar.js';
import { PF2E_TERIMLER } from '../assets/tools/pf2e.js';

const varliklar = JSON.parse(readFileSync('data/varliklar.json', 'utf8'));
const kulupler = JSON.parse(readFileSync('data/kulupler.json', 'utf8'));
const kulliyat = JSON.parse(readFileSync('data/kulliyat.json', 'utf8'));
const iller = JSON.parse(readFileSync('data/turkiye-iller.json', 'utf8'));
const ilAd = new Map(iller.iller.map((x) => [x.plaka, x.ad]));

const ARACLAR = [
  { ad: 'NPC üretici', url: '../npc/', ozet: '11 meslek, istatistik bloğu, sır ve macera kancası.' },
  { ad: 'Hazine üretici', url: '../hazine/', ozet: 'Zindan sandığı ve düşman ganimeti: para ve 29 eşya.' },
  { ad: 'Harita üretici', url: '../harita/', ozet: '12 mekân için yukarıdan görünümlü savaş haritası, PNG indir.' },
  { ad: 'Canlı Discord oyun duyuruları (#oyun-duyurusu)', url: '../../duyurular/', ozet: 'Discord sunucusundan otomatik çekilen güncel masa, one-shot ve kampanya ilanları.' },
  { ad: 'Yazılı RP Arşivi ve Vitrini (Discord, Telegram, Facebook)', url: '../../rp-arsivi/', ozet: 'Önceden oynanmış ve süren yazılı RP evrenlerinin sergilendiği topluluk arşivi.' },
  { ad: 'Hazır Türkçe macera ve senaryo kütüphanesi', url: '../senaryolar/', ozet: '8 tek oturumluk senaryo: 5 D&D 5e SRD, Cairn OSR, Fate Condensed ve Yazılı RP (A4/.md).' },
  { ad: 'RPG Tarihi Zaman Çizelgesi (1974–2025)', url: '../../kulliyat/tarihce/', ozet: '1974 D&D\'den 2023 Baldur\'s Gate 3 ve açık lisanslara 18 dönüm noktası.' },
  { ad: 'Karşılaşma zorluğu hesaplayıcı', url: '../karsilasma/', ozet: 'D&D 5e SRD TP eşikleri, 100 bestiyer varlığı ve rastgele dengeli önerici.' },
  { ad: 'GM oturum hazırlık kâğıdı', url: '../oturum/', ozet: '6 bloklu oturum planı, tarayıcıda kayıt ve yazdırma.' },
  { ad: 'Tek ekranda GM çalışma masası', url: '../calisma-masasi/', ozet: 'NPC, dükkân, kasaba, kanca ve yolculuğu tek A4/.md dosyasında topla.' },
  { ad: 'Tek tıkla hazır tema başlangıç paketi', url: '../paket/', ozet: '5 evren temasında kasaba, han, yolculuk, tasvir ve 3 mitoloji varlığı (A4/.md).' },
  { ad: '5 duyu sahne tasvir üretici ve atmosfer rehberi', url: '../tasvir/', ozet: '8 mekân için masada okunacak Türkçe tasvir paragrafları ve ses önerisi.' },
  { ad: 'Tek oturumluk macera iskeleti', url: '../kanca/', ozet: 'Kanca, mekân, bestiyerden merkez varlık, dönüm noktası ve ödül.' },
  { ad: '5 odalı zindan ve harabe tasarımcısı', url: '../bes-oda/', ozet: 'Klasik 5 oda yapısıyla tek oturumluk zindan planla; A4 ve .md.' },
  { ad: 'Özel homebrew yaratık ve statblock oluşturucu', url: '../yaratik-yap/', ozet: 'Kendi SRD yaratığını tasarla; PNG kart, .md ve A4 baskı.' },
  { ad: 'Han ilan panosu ve söylenti üretici', url: '../pano/', ozet: 'Oyunculara elden verilecek A4/PNG iş ilanları ve söylentiler.' },
  { ad: 'Kampanya görev ve SVG tehdit saatleri', url: '../kampanya/', ozet: '4, 6 ve 8 dilimli görsel saatlerle kampanya ve tehdit takibi.' },
  { ad: 'Karakter geçmişi ve 10 soruluk röportaj', url: '../gecmis/', ozet: 'Oyuncular için 10 soruda karakter arka planı ve A4 biyografi.' },
  { ad: 'SRD seviye atlama ve çoklu sınıf rehberi', url: '../seviye/', ozet: '12 SRD sınıfında 1–20. seviye uzmanlık, ASI ve çoklu sınıf şartları.' },
  { ad: 'Oyuncu oturum notu ve ganimet bölüştürücü', url: '../oyuncu-notu/', ozet: 'Grup hazinesini kişi başı böl, çanta ve oturum notlarını sakla.' },
  { ad: 'Dükkân, han ve tüccar üretici', url: '../dukkan/', ozet: 'Demirci, simyacı, han ve genel dükkân: kişilik, pazarlık ZD ve SRD fiyatları.' },
  { ad: 'Sıfırdan kasaba ve yerleşim üretici', url: '../kasaba/', ozet: 'Köy, kasaba, sınır kalesi veya liman kenti: 3 yapı, gerilim ve 2 kanca.' },
  { ad: 'Anadolu ve bozkır yolculuk olayları', url: '../yolculuk/', ozet: '4 arazi ve 4 mevsime göre savaş dışı yolculuk sahnesi ve hava koşulu.' },
  { ad: 'SRD büyü hızlı başvuru', url: '../buyuler/', ozet: 'Seviye 0–5 80 temel SRD 5.1 büyüsü ve kişisel büyü kitabı.' },
  { ad: 'SRD ekipman, silah ve zırh rehberi', url: '../ekipman/', ozet: '50 temel SRD silahı, zırhı ve macera eşyası.' },
  { ad: 'SRD 36 büyülü eşya rehberi', url: '../esyalar/', ozet: 'Enderlik ve uyum filtresiyle 36 temel D&D 5e büyülü eşyası.' },
  { ad: 'SRD 14 durum ve yorgunluk kartları', url: '../durumlar/', ozet: '14 savaş durumu ve 6 yorgunluk seviyesi; A4 masa kartı.' },
  { ad: '3 panelli yatay A4 Türkçe GM ekranı', url: '../gm-ekrani/', ozet: 'ZD, siper, savaş eylemleri, durumlar ve dinlenme tek yatay A4\'te.' },
  { ad: 'Tek tıkla A4 İlk Oyun GM Çantası', url: '../gm-cantasi/', ozet: 'X-Kartı, Kış Gecesi Hanı, 4 hazır karakter ve 14 SRD durum tek baskı paketinde.' },
  { ad: 'İlk kez GM olacaklara 7 altın kural', url: '../gm-rehberi/', ozet: 'Masaüstü FRP oyun yöneticiliğine yeni başlayanlar için 7 pratik ilke.' },
  { ad: 'Discord FRP / Yazılı RP sunucu şablonu', url: '../discord-sablon/', ozet: 'Hazır Discord kanal listesi, roller ve kopyalanabilir sunucu kuralları.' },
  { ad: 'Oyuncular için rol yapma ipuçları', url: '../oyuncu-rehberi/', ozet: 'FRP masasında ekip uyumu, sahne paylaşımı ve rol yapma alışkanlıkları.' },
  { ad: 'Türkçe isim, han ve mekân üretici', url: '../isim/', ozet: '4 evren için karakter adı, han atmosferi ve yerleşim söylentisi.' },
  { ad: 'D&D 5e SRD 12 temel sınıf rehberi', url: '../siniflar/', ozet: 'Barbar\'dan Büyücü\'ye 12 temel sınıfın rolü ve özellikleri.' },
  { ad: 'FRP nedir, nasıl oynanır?', url: '../frp-nedir/', ozet: 'Yeni başlayanlar için 30 saniyelik oyun örneği ve SSS.' },
  { ad: 'İlk oyun başlangıç kiti', url: '../baslangic/', ozet: 'Türkçe güvenlik araçları (X-Kartı, Çizgiler ve Perdeler), 4 hazır karakter ve 3 one-shot.' },
  { ad: 'İngilizce–Türkçe terimler sözlüğü', url: '../sozluk/', ozet: '72 SRD kural terimi ve masa jargonu.' },
  { ad: 'Açık kaynak FRP sistemleri', url: '../sistemler/', ozet: 'Pathfinder 2e, D&D SRD, Fate, Cairn, Ironsworn ve Blades in the Dark.' },
  { ad: 'Pathfinder 2e Türkçe başlangıç rehberi', url: '../pf2e/', ozet: 'Üç eylem ekonomisi, dört başarı derecesi ve 30 PF2e terimi (ORC).' },
  { ad: 'Fate Condensed yön ve karakter hazırlayıcı', url: '../fate/', ozet: 'Yönler, beceri piramidi, numara ve A4 yazdırma (CC BY 3.0).' },
  { ad: 'Cairn 10 saniyelik karakter üretici', url: '../cairn/', ozet: 'Sınıfsız OSR sistemi Cairn için tek tıkla karakter ve 10 yuvalık çanta.' },
  { ad: 'Solo FRP rehberi ve Ironsworn yemin defteri', url: '../solo/', ozet: 'Tek kişilik FRP döngüsü ve yerel kayıtlı Demir Yemin defteri.' },
  { ad: 'RP Masası (Yazılı / Text RP)', url: '../rp-masasi/', ozet: 'Discord, Telegram ve Facebook ülke/karakter RP yönetim masası.' },
  { ad: 'Yazılı RP şablon ve biçimlendirici', url: '../yazili-rp/', ozet: 'Tur hamlesi, karakter kartı, ferman, özet ve RP sunucu ilanı.' },
  { ad: 'Yazılı RP evren ve kural kitapçığı', url: '../evren/', ozet: 'Yeni yazılı RP açarken evren tanıtımı ve standart kurallar.' },
  { ad: 'Yazılı RP bölge ve harita defteri', url: '../bolge-defteri/', ozet: 'Eyalet, sınır, başkent ve kaynak takibi; Discord/Telegram özeti.' },
  { ad: 'Yazılı RP ilişki ve fraksiyon matrisi', url: '../iliski/', ozet: 'Devlet ve loncalar arası ittifak, ticaret, gerginlik, savaş listesi ve SVG/PNG diyagramı.' },
  { ad: 'Ülke RP turluk kriz ve olay üretici', url: '../kriz/', ozet: 'Kıtlık, sınır çatışması, saray entrikası ve salgın krizlerini A/B/C seçenekleriyle üret.' },
  { ad: 'Hanedan ve karakter soy ağacı', url: '../soyagaci/', ozet: '3 kuşaklık canlı SVG hanedan soy ağacı, PNG indir ve Discord metni kopyala.' },
  { ad: 'Kurgusal takvim ve kronoloji üretici', url: '../takvim/', ozet: '12 aylık evren takvimi, bayram günleri ve kronoloji belgesi.' },
  { ad: 'Etkinlik duyurusu ve afiş üretici', url: '../duyuru/', ozet: 'Kulüpler için PNG afiş, sosyal medya metinleri ve .ics takvim.' },
  { ad: 'Etkinlik defteri ve faaliyet raporu', url: '../defter/', ozet: 'Dönem kayıtları, Word (.doc), Excel (.csv) ve yazdırma.' },
  { ad: 'Kulüp masa dağılım planlayıcı', url: '../masa-plani/', ozet: 'A4 kapı listesi yazdırma ve anonim geri bildirim anketi.' },
  { ad: 'Yazdırılabilir masa materyalleri', url: '../yazdir/', ozet: 'Kulüpler için A4 X-Kartı, hızlı başvuru kartı, 4 karakter ve masa tabelası.' },
  { ad: 'Üniversite standı A4 katlanır broşür', url: '../hosgeldin/', ozet: 'Kulüp tanıtım günleri için özelleştirilebilir hoş geldin broşürü.' },
  { ad: 'Üniversitede / şehirde FRP kulübü kurma rehberi', url: '../kulup-kurma/', ozet: 'SKS başvurusu, ilk tanışma etkinliği akışı ve sıfır bütçeli A4 başlangıç çantası.' },
  { ad: 'Merkezi veri yedekleme (JSON)', url: '../yedek/', ozet: 'Tüm yerel araç verilerini ve RP Masası kayıtlarını tek JSON dosyasına indir/yükle.' },
];

const indeks = [
  ...ARACLAR.map((a) => ({ tur: 'Araç', ad: a.ad, ozet: a.ozet, url: a.url, etiket: 'arac rehber' })),
  ...varliklar.map((v) => ({
    tur: 'Bestiyer',
    ad: v.ad,
    ozet: `${v.mitoloji || 'Türk ve Anadolu'} · ${v.cevre || 'Bozkır'} · ${v.ozet}`,
    url: `../../bestiyer/${v.slug}/`,
    etiket: `${v.mitoloji || 'Türk ve Anadolu'} ${v.cevre || ''} ${v.istatistik.tur} zorluk ${(v.istatistik.satirlar.find(([a]) => a === 'Zorluk')?.[1] || '')}`,
  })),
  ...BUYULER.map((b) => ({
    tur: 'Büyü',
    ad: `${b.tr} (${b.en})`,
    ozet: b.ozet,
    url: '../buyuler/',
    etiket: `${b.sinif.join(' ')} seviye ${b.sev} ${b.odak ? 'odaklanma' : ''} ${b.rituel ? 'rituel' : ''}`,
  })),
  ...EKIPMANLAR.map((e) => ({
    tur: 'Ekipman',
    ad: e.ad,
    ozet: `${e.fiyat} · ${e.ozellik}`,
    url: '../ekipman/',
    etiket: `${e.kat} ${e.fiyat}`,
  })),
  ...ESYALAR_SRD.map((e) => ({
    tur: 'Büyülü Eşya',
    ad: `${e.ad} (${e.en})`,
    ozet: `${e.enderlik} · ${e.etki}`,
    url: '../esyalar/',
    etiket: `${e.enderlik} ${e.tur}`,
  })),
  ...DURUMLAR_SRD.map((d) => ({
    tur: 'Durum',
    ad: d.ad,
    ozet: d.etki,
    url: '../durumlar/',
    etiket: 'srd durum yorgunluk',
  })),
  ...SOZLUK.map((s) => ({
    tur: 'Sözlük',
    ad: `${s.tr} (${s.en})`,
    ozet: s.aciklama,
    url: '../sozluk/',
    etiket: s.kat,
  })),
  ...PF2E_TERIMLER.map((t) => ({
    tur: 'PF2e',
    ad: `${t.tr} (${t.en})`,
    ozet: t.aciklama,
    url: '../pf2e/#pf2e-sozluk',
    etiket: 'pathfinder 2e orc',
  })),
  ...kulupler.map((k) => ({
    tur: 'Kulüp',
    ad: k.ad,
    ozet: `${ilAd.get(k.il) || ''} ${k.ilce ? '· ' + k.ilce : ''} — ${k.aciklama || k.tur}`.trim(),
    url: `../../kulupler/#il=${k.il}`,
    etiket: `${ilAd.get(k.il) || ''} ${k.ilce || ''} ${k.tur} ${(k.oyunlar || []).join(' ')}`,
  })),
  ...kulliyat.map((g) => ({
    tur: 'Külliyat',
    ad: g.ad,
    ozet: `${g.dal} · ${g.tema} — ${g.ozet}`,
    url: `../../kulliyat/${g.id}/`,
    etiket: `${g.dal} ${g.tema} ${g.zorluk} ${g.acikLisans ? 'ucretsiz acik lisans' : ''}`,
  })),
];

writeFileSync('data/arama-indeks.json', JSON.stringify(indeks));
console.log(`arama-indeks.json → ${indeks.length} kayıt`);
