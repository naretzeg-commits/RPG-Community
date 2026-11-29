// D&D 5e SRD 5.1 karşılaşma zorluğu ve TP (XP) hesaplayıcı.

// Karakter başına [Kolay, Orta, Zor, Ölümcül] TP eşikleri (Seviye 1–20, SRD)
export const ESIKLER = {
  1: [25, 50, 75, 100],
  2: [50, 100, 150, 200],
  3: [75, 150, 225, 400],
  4: [125, 250, 375, 500],
  5: [250, 500, 750, 1100],
  6: [300, 600, 900, 1400],
  7: [350, 750, 1100, 1700],
  8: [450, 900, 1400, 2100],
  9: [550, 1100, 1600, 2400],
  10: [600, 1200, 1900, 2800],
  11: [800, 1600, 2400, 3600],
  12: [1000, 2000, 3000, 4500],
  13: [1100, 2200, 3400, 5100],
  14: [1250, 2500, 3800, 5700],
  15: [1400, 2800, 4300, 6400],
  16: [1600, 3200, 4800, 7200],
  17: [2000, 3900, 5900, 8800],
  18: [2100, 4200, 6300, 9500],
  19: [2400, 4900, 7300, 10900],
  20: [2800, 5700, 8500, 12700],
};

export const CR_TP = {
  '0': 10, '1/8': 25, '1/4': 50, '1/2': 100,
  '1': 200, '2': 450, '3': 700, '4': 1100, '5': 1800,
  '6': 2300, '7': 2900, '8': 3900, '9': 5000, '10': 5900,
  '11': 7200, '12': 8400, '13': 10000, '14': 11500, '15': 13000,
  '16': 15000, '17': 18000, '18': 20000, '19': 22000, '20': 25000,
};

export function carpan(dusmanSayisi) {
  if (dusmanSayisi <= 1) return 1;
  if (dusmanSayisi === 2) return 1.5;
  if (dusmanSayisi <= 6) return 2;
  if (dusmanSayisi <= 10) return 2.5;
  if (dusmanSayisi <= 14) return 3;
  return 4;
}

export function hesapla({ oyuncuSayisi = 4, seviye = 1, dusmanlar = [] } = {}) {
  const n = Math.max(1, Math.min(12, Math.floor(Number(oyuncuSayisi) || 4)));
  const sev = Math.max(1, Math.min(20, Math.floor(Number(seviye) || 1)));
  const esik = ESIKLER[sev].map((x) => x * n);

  let toplamAdet = 0;
  let hamTp = 0;
  for (const d of dusmanlar) {
    const adet = Math.max(0, Math.floor(Number(d.adet) || 0));
    const tp = CR_TP[String(d.cr)] ?? 0;
    toplamAdet += adet;
    hamTp += adet * tp;
  }

  const c = carpan(toplamAdet);
  const duzeltilmisTp = Math.round(hamTp * c);

  let derece = 'Düşman eklenmedi';
  if (toplamAdet > 0) {
    if (duzeltilmisTp >= esik[3]) derece = 'Ölümcül';
    else if (duzeltilmisTp >= esik[2]) derece = 'Zor';
    else if (duzeltilmisTp >= esik[1]) derece = 'Orta';
    else if (duzeltilmisTp >= esik[0]) derece = 'Kolay';
    else derece = 'Çok kolay';
  }

  return {
    oyuncuSayisi: n,
    seviye: sev,
    esikler: { kolay: esik[0], orta: esik[1], zor: esik[2], olumcul: esik[3] },
    toplamAdet,
    hamTp,
    carpan: c,
    duzeltilmisTp,
    kisiBasiTp: Math.round(hamTp / n),
    derece,
  };
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);
