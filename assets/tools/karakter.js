// D&D 5e SRD 5.1 (CC BY 4.0) 1. seviye karakter hesaplayıcı: ırk, sınıf, yetenek puanları, CP, ZS, beceriler.
// Hesaplar saf fonksiyondur; sayfa betiği yalnızca girdiyi toplar ve sonucu çizer.

import { ekipmanHesapla, EKIPMAN, buyuSecenekleri, buyuDogrula, seviye1Adet, buyuAdi } from './karakter-ekipman.js';

export const YETENEKLER = ['GÜÇ', 'ÇEV', 'DAY', 'ZEK', 'BİL', 'KAR'];
export const STANDART_DIZI = [15, 14, 13, 12, 10, 8];

// Beceriler: [Türkçe ad, bağlı yetenek]
export const BECERILER = {
  Acrobatics: ['Akrobasi', 'ÇEV'], 'Animal Handling': ['Hayvan Eğitimi', 'BİL'], Arcana: ['Gizem Bilgisi', 'ZEK'],
  Athletics: ['Atletizm', 'GÜÇ'], Deception: ['Aldatma', 'KAR'], History: ['Tarih', 'ZEK'], Insight: ['İç Görü', 'BİL'],
  Intimidation: ['Gözdağı', 'KAR'], Investigation: ['Araştırma', 'ZEK'], Medicine: ['Tıp', 'BİL'], Nature: ['Doğa', 'ZEK'],
  Perception: ['Algı', 'BİL'], Performance: ['Performans', 'KAR'], Persuasion: ['İkna', 'KAR'], Religion: ['Din', 'ZEK'],
  'Sleight of Hand': ['El Çabukluğu', 'ÇEV'], Stealth: ['Gizlilik', 'ÇEV'], Survival: ['Hayatta Kalma', 'BİL'],
};
const TUM_BECERILER = Object.keys(BECERILER);

// bonus: kalıcı yetenek artışları. serbest: "istediğin N yeteneğe +1" (Yarı-Elf için 2).
export const IRKLAR = [
  { id: 'cuce', ad: 'Cüce (Dwarf, Tepe Cücesi)', bonus: { DAY: 2, BİL: 1 }, hiz: 7.5, karanlik: 18, diller: ['Ortak Dil', 'Cücece'], cpYuzde: 1,
    ozellikler: ['Cüce Dayanıklılığı (zehir, avantaj ve direnç)', 'Cüce Savaş Eğitimi', 'Taş Bilgisi', 'Cüce Azmi (her seviyede +1 CP)'] },
  { id: 'elf', ad: 'Elf (Yüksek Elf)', bonus: { ÇEV: 2, ZEK: 1 }, hiz: 9, karanlik: 18, diller: ['Ortak Dil', 'Elfçe', '+1 dil'], beceri: ['Perception'],
    ozellikler: ['Keskin Duyular (Algı)', 'Peri Soyu', 'Trans (4 saatlik uyku)', 'Elf Silah Eğitimi', 'Bir büyücü hileli büyüsü (ZEK)'] },
  { id: 'halfling', ad: 'Halfling (Hafif Ayaklı)', bonus: { ÇEV: 2, KAR: 1 }, hiz: 7.5, karanlik: 0, diller: ['Ortak Dil', 'Halflingce'],
    ozellikler: ['Şanslı (1 gelirse zarı tekrar at)', 'Cesur', 'Halfling Çevikliği', 'Doğal Gizlilik'] },
  { id: 'insan', ad: 'İnsan (Human)', bonus: { GÜÇ: 1, ÇEV: 1, DAY: 1, ZEK: 1, BİL: 1, KAR: 1 }, hiz: 9, karanlik: 0, diller: ['Ortak Dil', '+1 dil'],
    ozellikler: ['Her yeteneğe +1'] },
  { id: 'ejder', ad: 'Dragonborn (Ejder Soylu)', bonus: { GÜÇ: 2, KAR: 1 }, hiz: 9, karanlik: 0, diller: ['Ortak Dil', 'Ejderce'],
    ozellikler: ['Ejder Soyu', 'Nefes Silahı', 'Hasar Direnci'] },
  { id: 'gnome', ad: 'Gnome (Cüce Cin, Kaya Gnome)', bonus: { ZEK: 2, DAY: 1 }, hiz: 7.5, karanlik: 18, diller: ['Ortak Dil', 'Gnomca'],
    ozellikler: ['Gnome Kurnazlığı (büyüye karşı ZEK, BİL, KAR kurtarma avantajı)', 'Mucit Bilgisi', 'Tamirci'] },
  { id: 'yarielf', ad: 'Half-Elf (Yarı-Elf)', bonus: { KAR: 2 }, serbest: 2, hiz: 9, karanlik: 18, diller: ['Ortak Dil', 'Elfçe', '+1 dil'], ekBeceri: 2,
    ozellikler: ['Peri Soyu', 'Beceri Çok Yönlülüğü (2 ek beceri)', 'İki yeteneğe +1 (seç)'] },
  { id: 'yariork', ad: 'Half-Orc (Yarı-Ork)', bonus: { GÜÇ: 2, DAY: 1 }, hiz: 9, karanlik: 18, diller: ['Ortak Dil', 'Orkça'], beceri: ['Intimidation'],
    ozellikler: ['Tehditkâr (Gözdağı)', 'Dayanıklı Direniş', 'Vahşi Saldırılar'] },
  { id: 'tiefling', ad: 'Tiefling', bonus: { ZEK: 1, KAR: 2 }, hiz: 9, karanlik: 18, diller: ['Ortak Dil', 'Cehennem Dili'],
    ozellikler: ['Cehennem Direnci (ateş)', 'Cehennemî Miras (büyüler)'] },
];

// zar: can zarı yüzü. kurtarma: kurtarma zarı yetenekleri. seç: [kaç beceri, havuz]. buyu: büyücü bilgisi (1. seviye).
export const SINIFLAR = [
  { id: 'barbar', ad: 'Barbar', zar: 12, kurtarma: ['GÜÇ', 'DAY'], sec: [2, ['Animal Handling', 'Athletics', 'Intimidation', 'Nature', 'Perception', 'Survival']], oneri: ['GÜÇ', 'DAY', 'ÇEV', 'BİL', 'KAR', 'ZEK'], zirhsiz: 'DAY',
    ozellikler: ['Öfke (Rage)', 'Zırhsız Savunma (ZS = 10 + ÇEV + DAY)'], zirh: 'Hafif, orta zırh, kalkan' },
  { id: 'ozan', ad: 'Ozan (Bard)', zar: 8, kurtarma: ['ÇEV', 'KAR'], sec: [3, TUM_BECERILER], oneri: ['KAR', 'ÇEV', 'DAY', 'BİL', 'ZEK', 'GÜÇ'], buyu: { yetenek: 'KAR', hile: 2, bilinen: 4, yuva: 2 },
    ozellikler: ['Büyü Yapma', 'Ozan İlhamı (d6)'], zirh: 'Hafif zırh' },
  { id: 'rahip', ad: 'Rahip (Cleric)', zar: 8, kurtarma: ['BİL', 'KAR'], sec: [2, ['History', 'Insight', 'Medicine', 'Persuasion', 'Religion']], oneri: ['BİL', 'DAY', 'GÜÇ', 'KAR', 'ÇEV', 'ZEK'], buyu: { yetenek: 'BİL', hile: 3, hazirla: true, yuva: 2 },
    ozellikler: ['Büyü Yapma', 'İlahi Alan (1. seviyede seçilir)'], zirh: 'Hafif, orta zırh, kalkan' },
  { id: 'druid', ad: 'Druid', zar: 8, kurtarma: ['ZEK', 'BİL'], sec: [2, ['Arcana', 'Animal Handling', 'Insight', 'Medicine', 'Nature', 'Perception', 'Religion', 'Survival']], oneri: ['BİL', 'DAY', 'ÇEV', 'ZEK', 'KAR', 'GÜÇ'], buyu: { yetenek: 'BİL', hile: 2, hazirla: true, yuva: 2 },
    ozellikler: ['Druidce', 'Büyü Yapma'], zirh: 'Hafif, orta zırh, kalkan (metal dışı)' },
  { id: 'savasci', ad: 'Savaşçı (Fighter)', zar: 10, kurtarma: ['GÜÇ', 'DAY'], sec: [2, ['Acrobatics', 'Animal Handling', 'Athletics', 'History', 'Insight', 'Intimidation', 'Perception', 'Survival']], oneri: ['GÜÇ', 'DAY', 'ÇEV', 'BİL', 'KAR', 'ZEK'],
    ozellikler: ['Dövüş Stili', 'İkinci Nefes (Second Wind)'], zirh: 'Tüm zırhlar ve kalkanlar' },
  { id: 'kesis', ad: 'Keşiş (Monk)', zar: 8, kurtarma: ['GÜÇ', 'ÇEV'], sec: [2, ['Acrobatics', 'Athletics', 'History', 'Insight', 'Religion', 'Stealth']], oneri: ['ÇEV', 'BİL', 'DAY', 'GÜÇ', 'ZEK', 'KAR'], zirhsiz: 'BİL',
    ozellikler: ['Zırhsız Savunma (ZS = 10 + ÇEV + BİL)', 'Dövüş Sanatları'], zirh: 'Yok' },
  { id: 'sovalye', ad: 'Paladin', zar: 10, kurtarma: ['BİL', 'KAR'], sec: [2, ['Athletics', 'Insight', 'Intimidation', 'Medicine', 'Persuasion', 'Religion']], oneri: ['GÜÇ', 'KAR', 'DAY', 'BİL', 'ÇEV', 'ZEK'], buyuGec: 2,
    ozellikler: ['İlahi His', 'Şifa Eli (Lay on Hands)'], zirh: 'Tüm zırhlar ve kalkanlar' },
  { id: 'korucu', ad: 'Korucu (Ranger)', zar: 10, kurtarma: ['GÜÇ', 'ÇEV'], sec: [3, ['Animal Handling', 'Athletics', 'Insight', 'Investigation', 'Nature', 'Perception', 'Stealth', 'Survival']], oneri: ['ÇEV', 'BİL', 'DAY', 'GÜÇ', 'ZEK', 'KAR'], buyuGec: 2,
    ozellikler: ['Gözde Düşman', 'Doğa Kâşifi'], zirh: 'Hafif, orta zırh, kalkan' },
  { id: 'duzenbaz', ad: 'Düzenbaz (Rogue)', zar: 8, kurtarma: ['ÇEV', 'ZEK'], sec: [4, ['Acrobatics', 'Athletics', 'Deception', 'Insight', 'Intimidation', 'Investigation', 'Perception', 'Performance', 'Persuasion', 'Sleight of Hand', 'Stealth']], oneri: ['ÇEV', 'ZEK', 'DAY', 'KAR', 'BİL', 'GÜÇ'],
    ozellikler: ['Uzmanlık (2 beceride çifte bonus)', 'Gizli Saldırı (1d6)', 'Hırsız Argosu'], zirh: 'Hafif zırh' },
  { id: 'efsuncu', ad: 'Sihirbaz (Sorcerer)', zar: 6, kurtarma: ['DAY', 'KAR'], sec: [2, ['Arcana', 'Deception', 'Insight', 'Intimidation', 'Persuasion', 'Religion']], oneri: ['KAR', 'DAY', 'ÇEV', 'BİL', 'ZEK', 'GÜÇ'], buyu: { yetenek: 'KAR', hile: 4, bilinen: 2, yuva: 2 },
    ozellikler: ['Büyü Yapma', 'Büyücülük Kökeni (1. seviyede seçilir)'], zirh: 'Yok' },
  { id: 'antlasmaci', ad: 'Büyübağlı (Warlock)', zar: 8, kurtarma: ['BİL', 'KAR'], sec: [2, ['Arcana', 'Deception', 'History', 'Intimidation', 'Investigation', 'Nature', 'Religion']], oneri: ['KAR', 'DAY', 'ÇEV', 'BİL', 'ZEK', 'GÜÇ'], buyu: { yetenek: 'KAR', hile: 2, bilinen: 2, yuva: 1 },
    ozellikler: ['Öte Dünya Hamisi (seçilir)', 'Antlaşma Büyüsü'], zirh: 'Hafif zırh' },
  { id: 'buyucu', ad: 'Büyücü (Wizard)', zar: 6, kurtarma: ['ZEK', 'BİL'], sec: [2, ['Arcana', 'History', 'Insight', 'Investigation', 'Medicine', 'Religion']], oneri: ['ZEK', 'DAY', 'ÇEV', 'BİL', 'KAR', 'GÜÇ'], buyu: { yetenek: 'ZEK', hile: 3, buyuKitabi: 6, hazirla: true, yuva: 2 },
    ozellikler: ['Büyü Yapma', 'Büyü Kitabı', 'Arkana Toparlanma'], zirh: 'Yok' },
];

export const ACOLYTE = { ad: 'Rahip Çırağı (Acolyte)', beceri: ['Insight', 'Religion'], dil: '2 ek dil' };

export const mod = (puan) => Math.floor((Number(puan) - 10) / 2);
export const isaret = (n) => (n >= 0 ? '+' : '') + n;
export const bul = (liste, id) => liste.find((x) => x.id === id);

// Sınıfın öncelik sırasına göre standart diziyi dağıtır: { GÜÇ: 8, ... }
export function standartDagit(sinif) {
  const sonuc = {};
  sinif.oneri.forEach((y, i) => { sonuc[y] = STANDART_DIZI[i]; });
  return sonuc;
}

// 4d6, en düşüğü at. rng() [0,1) döndürür.
export function d6Dort(rng = Math.random) {
  const z = Array.from({ length: 4 }, () => 1 + Math.floor(rng() * 6)).sort((a, b) => a - b);
  return z[1] + z[2] + z[3];
}
export function rastgeleDagit(sinif, rng = Math.random) {
  const havuz = Array.from({ length: 6 }, () => d6Dort(rng)).sort((a, b) => b - a);
  const sonuc = {};
  sinif.oneri.forEach((y, i) => { sonuc[y] = havuz[i]; });
  return sonuc;
}

// girdi: { irk, sinif, temel:{GÜÇ..}, serbest:[iki yetenek], sinifBecerileri:[], gecmis:'acolyte'|'ozel', ozelBecerileri:[], ekBecerileri:[], ad }
// Çıktı: bütün sayılar hesaplanmış karakter. Geçersiz seçimler için uyarılar listesi döner.
export function karakterHesapla(g) {
  const irk = bul(IRKLAR, g.irk), sinif = bul(SINIFLAR, g.sinif);
  if (!irk || !sinif) throw new Error('Geçersiz ırk ya da sınıf');
  const uyarilar = [];
  const puan = {};
  for (const y of YETENEKLER) {
    const t = Number(g.temel?.[y]);
    if (!Number.isInteger(t) || t < 3 || t > 18) uyarilar.push(`${y} puanı 3 ile 18 arasında olmalı`);
    puan[y] = (Number.isInteger(t) ? t : 10) + (irk.bonus[y] ?? 0);
  }
  if (irk.serbest) {
    const s = [...new Set(g.serbest ?? [])].filter((y) => y !== 'KAR' && YETENEKLER.includes(y));
    if (s.length !== irk.serbest) uyarilar.push(`Yarı-Elf için Karizma dışında ${irk.serbest} farklı yeteneğe +1 seç`);
    for (const y of s.slice(0, irk.serbest)) puan[y] += 1;
  }
  const seviye = Math.max(1, Math.min(20, Number.isInteger(Number(g.seviye)) && Number(g.seviye) >= 1 ? Number(g.seviye) : 1));
  const ekSinifObj = g.ekSinif && g.ekSinif !== sinif.id ? bul(SINIFLAR, g.ekSinif) : null;
  const ekSeviye = ekSinifObj ? Math.max(0, Math.min(20 - seviye, Number(g.ekSeviye) || 0)) : 0;
  const toplamSeviye = seviye + ekSeviye;
  const modlar = Object.fromEntries(YETENEKLER.map((y) => [y, mod(puan[y])]));
  const uzmanlik = Math.floor((toplamSeviye - 1) / 4) + 2;

  // Beceri bilgisi (uzman olduğun beceriler)
  const uzman = new Set(irk.beceri ?? []);
  const sinifSec = [...new Set(g.sinifBecerileri ?? [])];
  if (sinifSec.length !== sinif.sec[0] || sinifSec.some((b) => !sinif.sec[1].includes(b))) uyarilar.push(`${sinif.ad} için listeden ${sinif.sec[0]} beceri seç`);
  const ircTekrar = sinifSec.filter((b) => (irk.beceri ?? []).includes(b));
  if (ircTekrar.length) uyarilar.push(`${ircTekrar.map((b) => BECERILER[b][0]).join(', ')} zaten ırktan geliyor. Sınıf becerisi olarak başka bir beceri seç`);
  sinifSec.forEach((b) => uzman.add(b));
  const gecmisBeceri = g.gecmis === 'acolyte' ? ACOLYTE.beceri : (g.ozelBecerileri ?? []);
  if (g.gecmis !== 'acolyte' && new Set(gecmisBeceri).size !== 2) uyarilar.push('Özel geçmiş için iki farklı beceri seç');
  const tekrar = gecmisBeceri.filter((b) => uzman.has(b));
  // SRD kuralı: aynı beceri iki kaynaktan gelirse başka bir beceriyle değiştirilir
  if (tekrar.length) uyarilar.push(`Aynı beceri iki kaynaktan geliyor: ${tekrar.map((b) => BECERILER[b][0]).join(', ')}. Başka bir beceri seç`);
  gecmisBeceri.forEach((b) => uzman.add(b));
  if (irk.ekBeceri) {
    const ek = [...new Set(g.ekBecerileri ?? [])];
    if (ek.length !== irk.ekBeceri) uyarilar.push(`Yarı-Elf için ${irk.ekBeceri} ek beceri seç`);
    ek.forEach((b) => uzman.add(b));
  }
  const beceriler = TUM_BECERILER.map((b) => {
    const [ad, y] = BECERILER[b];
    const usta = uzman.has(b);
    return { id: b, ad, yetenek: y, usta, bonus: modlar[y] + (usta ? uzmanlik : 0) };
  });
  const kurtarma = YETENEKLER.map((y) => ({ yetenek: y, usta: sinif.kurtarma.includes(y), bonus: modlar[y] + (sinif.kurtarma.includes(y) ? uzmanlik : 0) }));

  const seviyeBasiCp = Math.max(1, Math.floor(sinif.zar / 2) + 1 + modlar.DAY + (irk.cpYuzde ?? 0));
  const ekCp = ekSinifObj && ekSeviye > 0 ? ekSeviye * Math.max(1, Math.floor(ekSinifObj.zar / 2) + 1 + modlar.DAY + (irk.cpYuzde ?? 0)) : 0;
  const cp = sinif.zar + modlar.DAY + (irk.cpYuzde ?? 0) + (seviye - 1) * seviyeBasiCp + ekCp;
  const ekipman = ekipmanHesapla(sinif.id, g.ekipmanSecim, modlar.ÇEV, sinif.zirhsiz ? modlar[sinif.zirhsiz] : 0);
  const zs = ekipman.zs;
  const algi = beceriler.find((b) => b.id === 'Perception').bonus;

  // Ekipman ve sınıfa göre tıklanabilir saldırı, hasar ve 2024 Silah Ustalığı (Weapon Mastery)
  const ekMetin = ekipman.liste.join(' ').toLowerCase();
  const saldirilar = [];
  const ekleSaldiri = (ad, yet, zar, hasarTur, ustalik) => {
    const m = modlar[yet];
    saldirilar.push({ ad, saldiri: uzmanlik + m, hasarZar: zar, hasarMod: m, hasarTur, ustalik });
  };
  if (/büyük balta|greataxe/.test(ekMetin)) ekleSaldiri('Büyük Balta', 'GÜÇ', '1d12', 'kesme', 'Yarma (Cleave): Yakındaki 2. düşmana ek saldırı');
  else if (/büyük kılıç|greatsword/.test(ekMetin)) ekleSaldiri('Büyük Kılıç', 'GÜÇ', '2d6', 'kesme', 'Sıyırma (Graze): Iskalasan da GÜÇ bonusu hasar');
  else if (/meç|rapier/.test(ekMetin)) ekleSaldiri('Meç', 'ÇEV', '1d8', 'delme', 'Bunaltma (Vex): İsabet sonraki saldırına avantaj verir');
  else if (/kısa kılıç|shortsword|pala|scimitar/.test(ekMetin)) ekleSaldiri('Kısa Kılıç', modlar.ÇEV >= modlar.GÜÇ ? 'ÇEV' : 'GÜÇ', '1d6', 'delme', 'Bunaltma (Vex): İsabet sonraki saldırına avantaj verir');
  else if (/gürz|mace|çekiç|warhammer/.test(ekMetin)) ekleSaldiri('Savaş Gürzü', 'GÜÇ', '1d6', 'ezme', 'Zayıflatma (Sap): Düşmanın sonraki saldırısı dezavantajlı');
  else if (/savaş silahı|uzun kılıç|longsword/.test(ekMetin)) ekleSaldiri('Uzun Kılıç', 'GÜÇ', '1d8', 'kesme', 'Zayıflatma (Sap): Düşmanın sonraki saldırısı dezavantajlı');
  else if (/asa|quarterstaff/.test(ekMetin)) ekleSaldiri('Asa', 'GÜÇ', '1d6', 'ezme', 'Devirme (Topple): Düşman DAY kurtarmasında yere düşer');
  else ekleSaldiri('Hançer', modlar.ÇEV >= modlar.GÜÇ ? 'ÇEV' : 'GÜÇ', '1d4', 'delme', 'Çentik (Nick): Ek eylem harcamadan ikinci hafif saldırı');
  if (/uzun yay|longbow/.test(ekMetin)) ekleSaldiri('Uzun Yay', 'ÇEV', '1d8', 'delme', 'Yavaşlatma (Slow): Düşmanın hızı 3 m azalır');
  else if (/kısa yay|shortbow/.test(ekMetin)) ekleSaldiri('Kısa Yay', 'ÇEV', '1d6', 'delme', 'Bunaltma (Vex): İsabet sonraki saldırına avantaj verir');
  else if (/arbalet|crossbow/.test(ekMetin)) ekleSaldiri('Hafif Arbalet', 'ÇEV', '1d8', 'delme', 'Yavaşlatma (Slow): Düşmanın hızı 3 m azalır');
  else if (/cirit|javelin|el baltası|handaxe/.test(ekMetin)) ekleSaldiri('Cirit (Fırlatma)', 'GÜÇ', '1d6', 'delme', 'Yavaşlatma (Slow): Düşmanın hızı 3 m azalır');

  let buyu = null;
  if (sinif.buyu) {
    const m = modlar[sinif.buyu.yetenek];
    const yuva = sinif.id === 'antlasmaci' ? (seviye >= 17 ? 4 : seviye >= 11 ? 3 : seviye >= 2 ? 2 : 1) : Math.min(4, sinif.buyu.yuva + (seviye >= 3 ? 2 : seviye >= 2 ? 1 : 0));
    const maxSev = sinif.id === 'antlasmaci' ? Math.min(5, Math.ceil(seviye / 2)) : Math.min(9, Math.ceil(seviye / 2));
    buyu = { yetenek: sinif.buyu.yetenek, zd: 8 + uzmanlik + m, saldiri: uzmanlik + m, hile: sinif.buyu.hile, yuva, maxSev,
      bilinen: sinif.buyu.bilinen ?? null, buyuKitabi: sinif.buyu.buyuKitabi ?? null, hazirla: sinif.buyu.hazirla ? Math.max(1, m + seviye) : null };
    saldirilar.push({ ad: 'Büyü Saldırısı', saldiri: uzmanlik + m, hasarZar: seviye >= 17 ? '4d10' : seviye >= 11 ? '3d10' : seviye >= 5 ? '2d10' : '1d10', hasarMod: 0, hasarTur: 'büyü' });
  }

  if (buyu) {
    const secenek = buyuSecenekleri(sinif.id, buyu);
    buyu.secimVar = !!secenek;
    if (secenek && g.buyuler !== undefined) {
      uyarilar.push(...buyuDogrula(sinif.id, buyu, g.buyuler));
      buyu.secili = { hile: (g.buyuler.hile ?? []).map(buyuAdi), seviye1: (g.buyuler.seviye1 ?? []).map(buyuAdi) };
    }
    buyu.seviye1Adet = seviye1Adet(buyu);
  }

  return {
    ad: (g.ad ?? '').trim(), seviye, ekSinif: ekSeviye > 0 ? ekSinifObj : null, ekSeviye, toplamSeviye, irk, sinif, puan, modlar, uzmanlik, cp, zs, ekipman, saldirilar, algi, beceriler, kurtarma, buyu, uyarilar,
    hiz: irk.hiz, karanlik: irk.karanlik, inisiyatif: modlar.ÇEV,
    diller: irk.diller, zirhEgitimi: sinif.zirh, gecmis: g.gecmis === 'acolyte' ? ACOLYTE.ad : 'Özel geçmiş',
  };
}

const hiz = (m) => String(m).replace('.', ',') + ' m';
export function karakterMetni(k) {
  const s = [];
  s.push(`**${k.ad || 'Adsız karakter'}**: ${k.irk.ad}, ${k.sinif.ad}, ${k.seviye || 1}. seviye`);
  s.push(`ZS ${k.zs} · CP ${k.cp} · İnisiyatif ${isaret(k.inisiyatif)} · Hız ${hiz(k.hiz)} · Uzmanlık bonusu +${k.uzmanlik} · Pasif Algı ${10 + k.algi}`);
  s.push(YETENEKLER.map((y) => `${y} ${k.puan[y]} (${isaret(k.modlar[y])})`).join(' · '));
  s.push('Kurtarma: ' + k.kurtarma.filter((x) => x.usta).map((x) => `${x.yetenek} ${isaret(x.bonus)}`).join(', '));
  s.push('Beceriler: ' + k.beceriler.filter((b) => b.usta).map((b) => `${b.ad} ${isaret(b.bonus)}`).join(', '));
  s.push('Diller: ' + k.diller.join(', '));
  if (k.karanlik) s.push(`Karanlık görüş: ${k.karanlik} m`);
  s.push('Irk özellikleri: ' + k.irk.ozellikler.join('; '));
  s.push('Sınıf özellikleri: ' + k.sinif.ozellikler.join('; '));
  s.push('Ekipman: ' + k.ekipman.liste.join('; '));
  if (k.buyu?.secili) { s.push('Hileli büyüler: ' + k.buyu.secili.hile.map((b) => b.tr).join(', ')); s.push('1. seviye büyüler: ' + k.buyu.secili.seviye1.map((b) => b.tr).join(', ')); }
  if (k.buyu) s.push(`Büyü: yetenek ${k.buyu.yetenek}, kurtarma ZD ${k.buyu.zd}, saldırı ${isaret(k.buyu.saldiri)}, ${k.buyu.hile} hileli büyü, 1. seviye ${k.buyu.yuva} yuva`);
  return s.join('\n');
}

const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export function karakterHtml(k) {
  const ad = k.ad || 'Adsız karakter';
  const zarBtn = (ifade, etiket, gorunum) => `<button type="button" class="hz-chip" data-hz-zar="${e(ifade)}" data-hz-ad="${e(ad + ' · ' + etiket)}">${gorunum}</button>`;
  const uyari = k.uyarilar.length ? `<div class="kk-uyari" role="alert"><b>Tamamlanacaklar</b><ul>${k.uyarilar.map((u) => `<li>${e(u)}</li>`).join('')}</ul></div>` : '';
  const yet = `<dl class="statblock__abil">${YETENEKLER.map((y) => `<div><dt>${y}</dt><dd>${zarBtn('1d20' + isaret(k.modlar[y]), y + ' Testi', `${k.puan[y]} (${isaret(k.modlar[y])})`)}</dd></div>`).join('')}</dl>`;
  const buyu = k.buyu ? `<p><b>Büyü.</b> Büyü yeteneği ${k.buyu.yetenek}, kurtarma ZD ${k.buyu.zd}, saldırı ${zarBtn('1d20' + isaret(k.buyu.saldiri), 'Büyü Saldırısı', isaret(k.buyu.saldiri))}. ${k.buyu.hile} hileli büyü (cantrip), 1. seviye ${k.buyu.yuva} büyü yuvası${k.buyu.bilinen ? `, ${k.buyu.bilinen} bilinen büyü` : ''}${k.buyu.buyuKitabi ? `, büyü kitabında ${k.buyu.buyuKitabi} büyü` : ''}${k.buyu.hazirla ? `, her gün ${k.buyu.hazirla} büyü hazırlarsın` : ''}.</p>` : (k.sinif.buyuGec ? `<p><b>Büyü.</b> ${k.sinif.ad} ${k.sinif.buyuGec}. seviyede büyü kazanır.</p>` : '');
  const sec = k.buyu?.secili;
  const buyuListesi = sec ? `<p><b>Hileli büyüler.</b> ${sec.hile.map((b) => `${e(b.tr)} (${e(b.en)})`).join(', ')}.</p><p><b>1. seviye büyüler.</b> ${sec.seviye1.map((b) => `${e(b.tr)} (${e(b.en)})`).join(', ')}.</p>` : (k.buyu && !k.buyu.secimVar ? `<p class="t-small muted">Bu sınıfın büyü listesi sitedeki rehberde tam değil. Büyülerini <a href="../buyuler/">büyü rehberinden</a> seç.</p>` : '');
  const saldiriSatir = (k.saldirilar || []).length
    ? `<p><b>Saldırılar.</b> ${k.saldirilar.map((s) => `${e(s.ad)}: ${zarBtn('1d20' + isaret(s.saldiri), s.ad + ' Saldırı', isaret(s.saldiri))} · Hasar ${zarBtn(s.hasarZar + (s.hasarMod ? isaret(s.hasarMod) : ''), s.ad + ' Hasar', `${s.hasarZar}${s.hasarMod ? isaret(s.hasarMod) : ''} ${s.hasarTur}`)}${s.ustalik ? ` <span class="muted kk-ustalik" title="${e(s.ustalik)}" style="font-size:.86em;">[${e(s.ustalik.split(':')[0])}]</span>` : ''}`).join(' · ')}</p>`
    : '';
  const sinifEtiket = k.ekSinif && k.ekSeviye > 0 ? `${k.sinif.ad} ${k.seviye} / ${k.ekSinif.ad} ${k.ekSeviye}` : `${k.sinif.ad} · ${k.seviye || 1}. seviye`;
  const ekOzellik = k.ekSinif && k.ekSeviye > 0 ? `<p><b>İkincil sınıf (${e(k.ekSinif.ad)} ${k.ekSeviye}).</b> ${e(k.ekSinif.ozellikler.join('; '))}.</p>` : '';
  return `${uyari}<article class="ui ui-panel statblock kk-kagit">
<p class="statblock__name">${e(ad)}</p>
<p class="statblock__type">${e(k.irk.ad)} · ${e(sinifEtiket)} · ${e(k.gecmis)}</p>
<dl class="statblock__core"><div><dt>Zırh sınıfı</dt><dd>${k.zs}</dd></div><div><dt>Can puanı</dt><dd>${k.cp}</dd></div><div><dt>Hız</dt><dd>${hiz(k.hiz)}</dd></div></dl>
${yet}
${saldiriSatir}
<p><b>İnisiyatif.</b> ${zarBtn('1d20' + isaret(k.inisiyatif), 'İnisiyatif', isaret(k.inisiyatif))} · <b>Uzmanlık bonusu.</b> +${k.uzmanlik} · <b>Pasif Algı.</b> ${10 + k.algi}${k.karanlik ? ` · <b>Karanlık görüş.</b> ${k.karanlik} m` : ''}</p>
<p><b>Kurtarma zarları.</b> ${k.kurtarma.filter((x) => x.usta).map((x) => zarBtn('1d20' + isaret(x.bonus), x.yetenek + ' Kurtarma', `${x.yetenek} ${isaret(x.bonus)}`)).join(' ')}</p>
<p><b>Beceriler.</b> ${k.beceriler.filter((b) => b.usta).map((b) => zarBtn('1d20' + isaret(b.bonus), b.ad, `${e(b.ad)} ${isaret(b.bonus)}`)).join(' ') || 'Seçilmedi'}</p>
<p><b>Diller.</b> ${e(k.diller.join(', '))}</p>
<p><b>Eğitimler.</b> Zırh: ${e(k.zirhEgitimi)}.</p>
<p><b>Irk özellikleri.</b> ${e(k.irk.ozellikler.join('; '))}.</p>
<p><b>Sınıf özellikleri.</b> ${e(k.sinif.ozellikler.join('; '))}.</p>
${ekOzellik}
${buyu}
${buyuListesi}<p><b>Ekipman.</b> ${e(k.ekipman.liste.join('; '))}.</p>
<p class="t-small muted">Zırh sınıfı, seçtiğin zırh ve kalkana göre hesaplandı. Ayrıntı için <a href="../ekipman/">ekipman rehberine</a> bak. Silah, zırh ve başlangıç eşyaları için <a href="../siniflar/">sınıf rehberi</a>. Kaynak: D&amp;D 5e SRD 5.1 (CC BY 4.0).</p>
</article>`;
}

// Rastgele ama her zaman geçerli bir girdi üretir (uyarısız). rng() [0,1) döndürür.
export function rastgeleGirdi(rng = Math.random) {
  const sec = (l) => l[Math.floor(rng() * l.length)];
  const karistir = (l) => l.map((x) => [rng(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const irk = sec(IRKLAR), sinif = sec(SINIFLAR);
  const acolyte = rng() < 0.5;
  const kullanilan = new Set(irk.beceri ?? []);
  const al = (havuz, n) => { const s = karistir(havuz.filter((b) => !kullanilan.has(b))).slice(0, n); s.forEach((b) => kullanilan.add(b)); return s; };
  const g = { ad: '', irk: irk.id, sinif: sinif.id, gecmis: acolyte ? 'acolyte' : 'ozel', temel: rastgeleDagit(sinif, rng), serbest: [], sinifBecerileri: [], ozelBecerileri: [], ekBecerileri: [] };
  if (acolyte) ACOLYTE.beceri.forEach((b) => kullanilan.add(b));
  g.sinifBecerileri = al(sinif.sec[1].filter((b) => !(acolyte && ACOLYTE.beceri.includes(b))), sinif.sec[0]);
  if (!acolyte) g.ozelBecerileri = al(TUM_BECERILER, 2);
  if (irk.serbest) g.serbest = karistir(YETENEKLER.filter((y) => y !== 'KAR')).slice(0, irk.serbest);
  if (irk.ekBeceri) g.ekBecerileri = al(TUM_BECERILER, irk.ekBeceri);
  g.ekipmanSecim = EKIPMAN[sinif.id].secimler.map((grup) => Math.floor(rng() * grup.length));
  const on = karakterHesapla(g);
  if (on.buyu?.secimVar) {
    const secenek = buyuSecenekleri(sinif.id, on.buyu);
    g.buyuler = { hile: karistir(secenek.hile).slice(0, on.buyu.hile).map((b) => b.en), seviye1: karistir(secenek.seviye1).slice(0, on.buyu.seviye1Adet).map((b) => b.en) };
  }
  return g;
}
