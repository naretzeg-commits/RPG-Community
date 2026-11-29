// Site geneli hızlı arama motoru (Türkçe harf duyarsız, ek ve yazım hatası toleranslı, sunucusuz).

export const TURLER = ['Tümü', 'Bestiyer', 'Efsane', 'Araç', 'Büyü', 'Sözlük', 'Kulüp'];

const KATLA = { ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' };
export const duzelt = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => KATLA[c]).toLowerCase().trim();

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

// Levenshtein mesafesi, sınırı aşınca erken çıkar
function mesafe(a, b, sinir) {
  if (Math.abs(a.length - b.length) > sinir) return sinir + 1;
  let onceki = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const simdiki = [i];
    let enAz = i;
    for (let j = 1; j <= b.length; j++) {
      simdiki[j] = Math.min(onceki[j] + 1, simdiki[j - 1] + 1, onceki[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      enAz = Math.min(enAz, simdiki[j]);
    }
    if (enAz > sinir) return sinir + 1;
    onceki = simdiki;
  }
  return onceki[b.length];
}

// Bir sorgu kelimesi gövdede geçiyor mu? 2 = tam geçiyor, 1 = ek atılmış kök ya da yazım hatasıyla eşleşiyor, 0 = yok
function kelimeEslesir(k, govde, govdeKelimeleri) {
  if (govde.includes(k)) return 2;
  // Türkçe ekler: "kulupleri" -> "kulup", "efsanesi" -> "efsane"
  for (let kes = 1; kes <= 4; kes++) {
    const kok = k.slice(0, k.length - kes);
    if (kok.length < 4) break;
    if (govdeKelimeleri.some((w) => w === kok || w.startsWith(kok))) return 1;
    // Ünsüz yumuşaması: kulüp -> kulübü (p/b), kitap -> kitabı gibi tek harf farkı
    if (kok.length >= 5 && govdeKelimeleri.some((w) => w.length >= kok.length && mesafe(kok, w.slice(0, kok.length), 1) <= 1)) return 1;
  }
  if (k.length >= 5) {
    const sinir = k.length >= 8 ? 2 : 1;
    if (govdeKelimeleri.some((w) => w.length >= 4 && mesafe(k, w, sinir) <= sinir)) return 1;
  }
  return 0;
}

export function siteAra(indeks, sorgu = '', tur = 'Tümü', limit = 40) {
  const q = duzelt(sorgu);
  const kelimeler = q ? q.split(/\s+/).filter(Boolean) : [];
  const sonuclar = [];

  for (const oge of indeks) {
    if (tur && tur !== 'Tümü' && oge.tur !== tur) continue;
    if (!kelimeler.length) {
      sonuclar.push({ oge, puan: 1 });
      continue;
    }
    const baslik = duzelt(oge.ad);
    const govde = duzelt(`${oge.ad} ${oge.ozet || ''} ${oge.etiket || ''}`);
    const govdeKelimeleri = govde.split(/[^a-z0-9]+/).filter(Boolean);
    const eslesmeler = kelimeler.map((k) => kelimeEslesir(k, govde, govdeKelimeleri));
    if (eslesmeler.some((e) => e === 0)) continue;
    let puan = 1;
    if (baslik === q) puan = 100;
    else if (baslik.startsWith(q)) puan = 50;
    else if (kelimeler.every((k) => baslik.includes(k))) puan = 20;
    if (eslesmeler.some((e) => e === 1)) puan = Math.min(puan, 0.5); // ek ya da yazım hatasıyla bulunanlar tam eşleşmelerin altında
    sonuclar.push({ oge, puan });
  }

  sonuclar.sort((a, b) => b.puan - a.puan || a.oge.ad.localeCompare(b.oge.ad, 'tr'));
  return sonuclar.slice(0, limit).map((x) => x.oge);
}
