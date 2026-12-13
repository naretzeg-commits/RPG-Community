// Yalnız FRP Dene'nin kayıt ve anlatım kuralları. Ortak macera motorunu değiştirmez.
import { esyaKullan, secenekDurumu, secenekUygula } from './senaryo-motoru.js';
import { sonucAyrintisi, zarAciklamasi } from './ilk-oyun-anlati.js';
import { SISTEMLER } from './sistem-motoru.js';

import { ROLLER_DEMO } from './ilk-oyun.js';

export const ITIBAR_ETIKET = {
  koy: 'Köy', golge: 'Gölge', lonca: 'Lonca', sokak: 'Sokak',
  efsane: 'Efsane', oba: 'Oba', bozkir: 'Bozkır', kervan: 'Kervan',
  taktik: 'Taktik', vicdan: 'Vicdan', bilgi: 'Bilgi', akil: 'Akıl',
  insanlik: 'İnsanlık', saray: 'Saray',
};

function temelRoller(sisId) {
  if (sisId === 'vampire') {
    const adlar = [
      { ad: 'Brujah İsyancı', unvan: 'Gece Kavgacısı · Art by WandererOfBaator', img: '../../img/portre/vamp-brujah.jpg' },
      { ad: 'Nosferatu Gölge', unvan: 'Bilgi Avcısı · Art by DirkH', img: '../../img/portre/vamp-nosferatu.jpg' },
      { ad: 'Tremere Okültist', unvan: 'Kan Büyücüsü · Art by LeksaArt', img: '../../img/portre/vamp-tremere.jpg' },
      { ad: 'Toreador Diplomat', unvan: 'Salon Büyücüsü · Art by WandererOfBaator', img: '../../img/portre/vamp-toreador.jpg' },
    ];
    return ROLLER_DEMO.map((r, i) => ({ ...r, ad: adlar[i].ad, unvan: adlar[i].unvan, gorsel: adlar[i].img }));
  }
  if (sisId === 'd100') {
    const adlar = [
      { ad: 'Eski Denizci', unvan: 'Dayanıklı & Cesur · Art by Lencarol', img: '../../img/portre/coc-denizci.jpg' },
      { ad: 'Özel Dedektif', unvan: 'Gözlemci & Çevik · Art by konkapo00', img: '../../img/portre/coc-dedektif.jpg' },
      { ad: 'Tarih Profesörü', unvan: 'Arşivci & Bilgin · Art by ThresholdArts', img: '../../img/portre/coc-profesor.jpg' },
      { ad: 'Gazeteci', unvan: 'Sorgulayıcı · Art by haselnusskrokant', img: '../../img/portre/coc-gazeteci.jpg' },
    ];
    return ROLLER_DEMO.map((r, i) => ({ ...r, ad: adlar[i].ad, unvan: adlar[i].unvan, gorsel: adlar[i].img }));
  }
  return ROLLER_DEMO;
}

// Mekanik ve eşya kimlikleri eski kayıtlarla aynı kalır. İsimler oynanan dünyaya aittir.
const CANTA = {
  d100: ['Evden Gelen Mektup', 'Cep Merceği', 'Eski Seyir Notları', 'Aile Fotoğrafı'],
  vampire: ['Eski Bir Dostun Notu', 'Pera Pasosu', 'Mühürlü Davetiye', 'İnsanlık Hatırası'],
  fate: ['Ustanın Hatırası', 'Pasaj Anahtarı', 'Çıraklık Defteri', 'Çocukluk Şarkısı'],
};

export function sistemRolleri(sistem) {
  const roller = temelRoller(sistem);
  if (!CANTA[sistem]) return roller;
  return roller.map((rol, i) => ({
    ...rol,
    baslangicEsya: rol.baslangicEsya.map(e => {
      const bonus = e.tip === 'bonus';
      const birim = bonus ? (sistem === 'vampire' ? 'd10' : 'bonus') : 'puan';
      return {
        ...e,
        ad: `${CANTA[sistem][i]} (+${e.deger} ${birim})`,
        aciklama: bonus ? 'Bir sonraki zar sınamasını destekler.' : `En fazla ${e.deger} puan geri kazandırır.`,
      };
    }),
  }));
}

// Adlar yerine oyuncunun gerçekten yaptığı işi hatırlat.
const AVANTAJ = {
  sessizGiris: 'Sürgüyü sessizce açmıştın.',
  kisBilgisi: 'Yazıttan öğrendiğin eski kış sözünü hatırlıyorsun.',
  kopruPusu: 'Buzun üstünden kimseye görünmeden geçmiştin.',
  hanMuhurlu: 'Kapıya koyduğun mühür hâlâ tutuyor.',
  tuccarDestegi: 'Tüccarlar yanında duruyor.',
  bendKirildi: 'Açtığın su yolu buzun altından akıyor.',
  sokakHaberi: 'Çarşıdaki çocuğun anlattıkları şimdi işine yarıyor.',
  tuccarCekildi: 'Rakip tüccarın geri çekilmesini sağlamıştın.',
  pencereGiris: 'Pencereden girdiğin için bir adım öndesin.',
  temizKacis: 'Peşindekileri daha önce atlatmıştın.',
  erkenVardi: 'Kuleye erken varmıştın.',
  cirakAffedildi: 'Çırak, ona verdiğin ikinci şansı unutmadı.',
  tuccarAnlasma: 'Tüccarla yaptığın anlaşma elini güçlendiriyor.',
  gercekMuhur: 'Gerçek mührü tanıyorsun.',
  sahmeranSelami: 'Balıkçının öğrettiği selam dilinin ucunda.',
  yazitCozuldu: 'Taştaki işaretlerin dilini çözmüştün.',
  hirsizKistirildi: 'Hırsızın kaçış yolunu kapatmıştın.',
  koruyucuDost: 'Koruyucu artık sana güveniyor.',
  kurganBilgisi: 'Kurgan hakkında öğrendiklerini hatırlıyorsun.',
  avciDagildi: 'Avcılar dağıldığı için yolun bir kısmı açıldı.',
  avciAnlasti: 'Avcılar sana verdikleri sözü tutuyor.',
  oncuDestek: 'Yardım ettiğin öncü şimdi senin yanında.',
  kalasHazir: 'Hazırladığın kalas yerinde duruyor.',
  gozcuKorktu: 'Gözcü sesini duyunca duraksıyor.',
  kervanAltYolda: 'Arabaları alt yola yönlendirmiştin.',
  kacisKesildi: 'Geçitten çıkışı daha önce kapatmıştın.',
  yagIzi: 'Kaldırımdaki saat yağı izini seçmiştin.',
  yuksekKonum: 'Yukarıdan bütün geçidi görebiliyorsun.',
  kirilganGuven: 'Sözünü kesmeden dinlediğin için sana biraz olsun güveniyor.',
  aliciSarsildi: 'Pazarlığı bozduğundan beri alıcının eli ayağına dolaşıyor.',
  aliciBilindi: 'Alıcının kim olduğunu biliyorsun.',
  lambaHazir: 'Hazırladığın lamba ilk denemede yanıyor.',
  izgaraKapali: 'Kapattığın ızgara yerinden oynamamış.',
  vapurBilindi: 'Vapurun ne zaman geleceğini öğrenmiştin.',
  defterOkundu: 'Bekçinin defterindeki satırlar şimdi anlam kazanıyor.',
  duzenekCozuldu: 'Düzeneğin nasıl çalıştığını çözmüştün.',
  bekciAyik: 'Kendine getirdiğin bekçi seni duyabiliyor.',
  gorunmezGiris: 'İçeri girerken seni gören olmadı.',
  elciTuzakta: 'Elçinin önünü kesmiştin.',
  prensBorcu: 'Prens’le kurduğun bağ şimdi işine yarıyor.',
  insanlikKorundu: 'Az önce kendine hâkim olmuştun.',
  izSilindi: 'Arkanda bıraktığın izleri silmiştin.',
};

export function esyaEngeli(durum, esya) {
  if (durum.bitti) return 'Macera tamamlandı.';
  if (esya.tip === 'sifa' && durum.cp >= durum.maxCp) return 'Puanın tam. Eşyayı daha sonra kullanabilirsin.';
  return '';
}

export function esyaHazirla(durum, id) {
  const esya = durum.envanter.find(e => e.id === id);
  const mesaj = esya && esyaEngeli(durum, esya);
  if (mesaj) return { durum, kullanildi: false, mesaj };
  const sonuc = esyaKullan(durum, id);
  if (sonuc.kullanildi && esya.tip === 'bonus') {
    sonuc.durum.gunluk.at(-1).hazirEsya = esya.ad;
  }
  return sonuc;
}

export function avantajKaynaklari(durum, kontrol) {
  const adlar = [];
  if (durum.aktifBonus) {
    for (let i = durum.gunluk.length - 1; i >= 0; i--) {
      const satir = durum.gunluk[i];
      if (satir.tip === 'zar') break;
      if (satir.hazirEsya) adlar.unshift(satir.hazirEsya.replace(/\s*\(\+\d+ (?:Zar|bonus|d10)\)$/, ''));
    }
  }
  const esya = durum.envanter.find(e => e.id === kontrol.avantajEsya);
  if (esya) adlar.push(esya.ad);
  return { esyalar: adlar.join(', '), karar: AVANTAJ[kontrol.avantajBayrak] || '' };
}

// Yalnız aynı zarla doğrulanabilen bir farkı oyuncuya bildir. Zar havuzunda varsayım yapma.
export function belirleyiciBonus(r, rolBonusu) {
  if (!r.basarili || !r.ekBonus || r.zarYok || r.sistem === 'vampire') return '';
  if (r.sistem === 'd100') {
    const once = Math.min(85, Math.max(35, 50 + rolBonusu * 10));
    return r.d20 > once ? `Destekle sınırın ${once} → ${r.zd} oldu.` : '';
  }
  if (r.sistem === '5e' && r.d20 === 20) return '';
  const puan = r.toplam - r.ekBonus;
  return puan < r.zd ? `Destekle ${puan} → ${r.toplam}. Hedefi böyle tutturdun.` : '';
}

export function kararVer(senaryo, once, secim, atis = null) {
  const sonuc = secenekUygula(senaryo, once, secim.id, atis);
  if (sonuc.engellendi) return sonuc;
  const d = sonuc.durum;
  const kaynak = SISTEMLER[d.sistemId].kaynakAd.split(/ \(| \//)[0];
  const r = sonucAyrintisi(sonuc.zarSonuc, once.cp, d.cp, kaynak);
  const kayit = d.gunluk.at(-1);
  if (r.itibarNotlari?.length) {
    const itibar = r.itibarNotlari.map(satir => satir.replace(/^\w+/, k => ITIBAR_ETIKET[k] || k));
    r.etkiler = r.etkiler.map(etki => etki.startsWith('İtibar:') ? itibar.join(' · ') : etki);
  }
  if (r.zarYok) {
    // Hazırlanan eşya doğrudan kararda harcanmaz.
    d.aktifBonus = once.aktifBonus;
    r.ekBonus = 0;
  } else if (r.ekBonus) {
    const { esyalar, karar } = avantajKaynaklari(once, secenekDurumu(once, secim));
    const fark = belirleyiciBonus(r, once.rol.bonus[secim.yetenek] || 0);
    if (esyalar) r.etkiler.unshift(esyalar + ' devrede');
    r.sonucMetin = [karar, r.sonucMetin, fark].filter(Boolean).join(' ');
  }
  Object.assign(kayit, {
    secimId: secim.id, sonucMetin: r.sonucMetin, etkiler: r.etkiler,
    metin: kayit.secim + ' → ' + zarAciklamasi(r),
  });
  return { ...sonuc, zarSonuc: r };
}
