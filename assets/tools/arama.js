// Site geneli hızlı arama motoru (Türkçe harf duyarsız, sunucusuz).

export const TURLER = ['Tümü', 'Bestiyer', 'Araç', 'Büyü', 'Sözlük', 'Kulüp'];

const KATLA = { ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' };
export const duzelt = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => KATLA[c]).toLowerCase().trim();

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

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
    if (!kelimeler.every((k) => govde.includes(k))) continue;
    let puan = 1;
    if (baslik === q) puan = 100;
    else if (baslik.startsWith(q)) puan = 50;
    else if (kelimeler.every((k) => baslik.includes(k))) puan = 20;
    sonuclar.push({ oge, puan });
  }

  sonuclar.sort((a, b) => b.puan - a.puan || a.oge.ad.localeCompare(b.oge.ad, 'tr'));
  return sonuclar.slice(0, limit).map((x) => x.oge);
}
