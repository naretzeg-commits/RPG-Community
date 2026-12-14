// Site geneli hızlı arama motoru:
// Türkçe harf katlama, Damerau-Levenshtein + MiniSearch (MIT) bulanık eşleşme, ek toleransı ve BM25 sıralama.
import MiniSearch from '../vendor/minisearch.min.mjs';

export const TURLER = ['Tümü', 'Bestiyer', 'Efsane', 'Araç', 'Büyü', 'Külliyat', 'Sözlük', 'Kulüp'];

const KATLA = { ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' };
export const duzelt = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => KATLA[c]).toLowerCase().trim();

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

// FRP / D&D kısaltma ve eş anlamlı haritası
const ES_ANLAM = {
  dnd: ['d&d', '5e'],
  'd&d': ['dnd', '5e'],
  dm: ['gm', 'oyun yoneticisi'],
  gm: ['dm', 'oyun yoneticisi'],
  vtt: ['savas', 'harita'],
  ttrpg: ['frp', 'masaustu'],
  spell: ['buyu'],
  monster: ['bestiyer', 'yaratik'],
  char: ['karakter'],
  dice: ['zar'],
};

// Optimal String Alignment (Damerau-Levenshtein): bitişik harf yer değiştirmesi (albasit <-> albasti) 1 maliyet sayılır
function mesafe(a, b, sinir) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > sinir) return sinir + 1;
  let onceki2 = null;
  let onceki = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const simdiki = [i];
    let enAz = i;
    for (let j = 1; j <= n; j++) {
      const maliyet = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(onceki[j] + 1, simdiki[j - 1] + 1, onceki[j - 1] + maliyet);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, onceki2[j - 2] + 1);
      }
      simdiki[j] = val;
      if (val < enAz) enAz = val;
    }
    if (enAz > sinir) return sinir + 1;
    onceki2 = onceki;
    onceki = simdiki;
  }
  return onceki[n];
}

// WeakMap önbelleği: indeks başına IDF ve ön-katlanmış belge metinleri bir kez hazırlanır
const ONBELLEK = new WeakMap();
function hazirla(indeks) {
  let kayit = ONBELLEK.get(indeks);
  if (kayit && kayit.boyut === indeks.length) return kayit;

  const df = new Map();
  let toplamUzunluk = 0;
  const belgeler = indeks.map((oge) => {
    const baslik = duzelt(oge.ad);
    const ozet = duzelt(oge.ozet || '');
    const etiket = duzelt(oge.etiket || '');
    const govde = `${baslik} ${ozet} ${etiket}`.trim();
    const baslikKelime = baslik.split(/[^a-z0-9&]+/).filter(Boolean);
    const govdeKelime = govde.split(/[^a-z0-9&]+/).filter(Boolean);
    const tf = new Map();
    for (const w of govdeKelime) tf.set(w, (tf.get(w) || 0) + 1);
    for (const w of tf.keys()) df.set(w, (df.get(w) || 0) + 1);
    toplamUzunluk += govdeKelime.length;
    return { oge, baslik, ozet, etiket, govde, baslikKelime, govdeKelime, tf, uzunluk: govdeKelime.length || 1 };
  });

  const N = belgeler.length || 1;
  const ortUzunluk = toplamUzunluk / N || 1;
  const mini = new MiniSearch({
    fields: ['baslik', 'ozet', 'etiket'],
    storeFields: ['idx'],
    processTerm: (term) => duzelt(term),
  });
  mini.addAll(belgeler.map((doc, idx) => ({ id: idx, idx, baslik: doc.baslik, ozet: doc.ozet, etiket: doc.etiket })));
  kayit = { boyut: indeks.length, belgeler, df, N, ortUzunluk, mini };
  ONBELLEK.set(indeks, kayit);
  return kayit;
}

function idf(k, df, N) {
  const n = df.get(k) || 0;
  return Math.log(1 + (N - n + 0.5) / (n + 0.5));
}

// Bir sorgu kelimesi belgede nasıl eşleşiyor?
// { tip: 2 (tam), 1 (ek/bulanık/eşanlam), 0 (yok); eslesen: eşleşen kelime }
function kelimeEslesir(k, doc) {
  if (doc.govde.includes(k)) return { tip: 2, eslesen: k };
  // Eş anlamlı / kısaltma kontrolü
  const esler = ES_ANLAM[k];
  if (esler) {
    for (const alt of esler) {
      if (doc.govde.includes(alt)) return { tip: 1.5, eslesen: alt };
    }
  }
  // Türkçe ek atma: "kulupleri" -> "kulup", "efsanesi" -> "efsane"
  for (let kes = 1; kes <= 4; kes++) {
    const kok = k.slice(0, k.length - kes);
    if (kok.length < 4) break;
    const hit = doc.govdeKelime.find((w) => w === kok || w.startsWith(kok));
    if (hit) return { tip: 1, eslesen: hit };
    // Ünsüz yumuşaması (kulüp/kulübü, kitap/kitabı)
    if (kok.length >= 5) {
      const yum = doc.govdeKelime.find((w) => w.length >= kok.length && mesafe(kok, w.slice(0, kok.length), 1) <= 1);
      if (yum) return { tip: 1, eslesen: yum };
    }
  }
  // Yazım hatası / harf yer değiştirme (Damerau-Levenshtein)
  if (k.length >= 4) {
    const sinir = k.length >= 8 ? 2 : 1;
    const bulanik = doc.govdeKelime.find((w) => w.length >= 4 && mesafe(k, w, sinir) <= sinir);
    if (bulanik) return { tip: 1, eslesen: bulanik };
  }
  return { tip: 0, eslesen: '' };
}

export function siteAra(indeks, sorgu = '', tur = 'Tümü', limit = 40) {
  const q = duzelt(sorgu);
  const kelimeler = q ? q.split(/\s+/).filter(Boolean) : [];
  const { belgeler, df, N, ortUzunluk, mini } = hazirla(indeks);
  const k1 = 1.2, b = 0.75;
  const sonuclar = [];

  for (const doc of belgeler) {
    if (tur && tur !== 'Tümü' && doc.oge.tur !== tur) continue;
    if (!kelimeler.length) {
      sonuclar.push({ oge: doc.oge, puan: 1 });
      continue;
    }

    const eslesmeler = kelimeler.map((k) => kelimeEslesir(k, doc));
    if (eslesmeler.some((e) => e.tip === 0)) continue;

    // BM25 temel skoru (nadir terimler daha yüksek puan alır)
    let bm25 = 0;
    for (let i = 0; i < kelimeler.length; i++) {
      const k = kelimeler[i];
      const { tip, eslesen } = eslesmeler[i];
      const terim = eslesen || k;
      const f = doc.tf.get(terim) || (doc.govde.includes(terim) ? 1 : 0.6);
      const norm = f * (k1 + 1) / (f + k1 * (1 - b + b * (doc.uzunluk / ortUzunluk)));
      const agirlik = tip === 2 ? 1 : (tip === 1.5 ? 0.85 : 0.45);
      bm25 += idf(terim, df, N) * norm * agirlik;
    }

    // Alan bonusu (başlık > etiket > özet)
    let alanBonus = 0;
    if (doc.baslik === q) alanBonus = 120;
    else if (doc.baslik.startsWith(q)) alanBonus = 60;
    else if (kelimeler.every((k) => doc.baslik.includes(k))) alanBonus = 30;
    else if (kelimeler.some((k) => doc.baslik.includes(k))) alanBonus = 12;
    else if (kelimeler.some((k) => doc.etiket.includes(k))) alanBonus = 6;

    // Yalnızca bulanık/ekle eşleşenleri tam eşleşmelerin altında tut
    const tamMi = eslesmeler.every((e) => e.tip >= 1.5);
    const puan = tamMi ? (alanBonus + bm25 + 2) : (bm25 * 0.5 + alanBonus * 0.15);
    sonuclar.push({ oge: doc.oge, puan });
  }

  // Çok ağır yazım hatalarında (ör. "ctulhu", "pathfnder") MiniSearch bulanık yedek motoru devreye girer
  if (kelimeler.length && sonuclar.length < 5 && mini) {
    const gorulen = new Set(sonuclar.map((x) => x.oge));
    const yedek = mini.search(q, { combineWith: 'AND', fuzzy: 0.22, prefix: true, boost: { baslik: 3, etiket: 2 } });
    for (const h of yedek) {
      const oge = belgeler[h.idx]?.oge;
      if (!oge || gorulen.has(oge)) continue;
      if (tur && tur !== 'Tümü' && oge.tur !== tur) continue;
      gorulen.add(oge);
      sonuclar.push({ oge, puan: h.score * 0.2 });
    }
  }

  sonuclar.sort((a, b) => b.puan - a.puan || a.oge.ad.localeCompare(b.oge.ad, 'tr'));
  return sonuclar.slice(0, limit).map((x) => x.oge);
}
