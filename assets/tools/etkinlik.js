export const yalın = metin => String(metin ?? '').toLocaleLowerCase('tr')
  .normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i').trim();

export const iller = e => [...new Set(String(e.sehir || '').split('/').map(x => x.trim()).filter(Boolean))];

export function say(liste, sehirler) {
  const sonuc = new Map(sehirler.map(([il]) => [il, 0]));
  for (const e of liste) {
    for (const il of iller(e)) sonuc.set(il, (sonuc.get(il) || 0) + 1);
  }
  return [...sonuc].sort(([a],[b]) => a.localeCompare(b, 'tr'));
}

export function filtrele(liste, il, sorgu) {
  const sozler = yalın(sorgu).split(/\s+/);
  return liste.filter(e => {
    if (il && !iller(e).includes(il)) return false;
    const metin = yalın([e.kurum, e.baslik, e.ozet, e.tur, e.sehir].join(' '));
    return sozler.every(s => metin.includes(s));
  });
}
