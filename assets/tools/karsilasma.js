// D&D 5e SRD karşılaşma zorluğu, TP bütçesi, aksiyon ekonomisi ve ortam sinerjisi motoru.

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

// Karakter başına günlük düzeltilmiş TP bütçesi (Seviye 1–20, 5e DMG)
export const GUNLUK_BUTCE = {
  1: 300, 2: 600, 3: 1200, 4: 1700, 5: 3500,
  6: 4000, 7: 5000, 8: 6000, 9: 7500, 10: 9000,
  11: 10500, 12: 11500, 13: 13500, 14: 15000, 15: 18000,
  16: 20000, 17: 25000, 18: 27000, 19: 30000, 20: 40000,
};

export const CR_TP = {
  '0': 10, '1/8': 25, '1/4': 50, '1/2': 100,
  '1': 200, '2': 450, '3': 700, '4': 1100, '5': 1800,
  '6': 2300, '7': 2900, '8': 3900, '9': 5000, '10': 5900,
  '11': 7200, '12': 8400, '13': 10000, '14': 11500, '15': 13000,
  '16': 15000, '17': 18000, '18': 20000, '19': 22000, '20': 25000,
};

export const ORTAMLAR = {
  acik: {
    id: 'acik',
    ad: 'Açık Alan / Meydan',
    carpan: 1.0,
    etiket: 'Standart Görüş',
    etki: 'Siper azdır; menzilli birimler ve hızlı süvariler mesafe koruyabilir.',
    oneri: 'Menzilli düşmanları 18 m geride konumlandır, ön hatta tek bir engel bırak.',
  },
  'dar-koridor': {
    id: 'dar-koridor',
    ad: 'Dar Koridor / Geçit',
    carpan: 1.15,
    etiket: 'Darboğaz (+%15)',
    etki: 'Kuşatma zorlaşır, alan etkili büyüler ve kalkan duvarı belirleyici olur.',
    oneri: 'Düşmanlar tek sıra sıkışırsa arka saflara mızrak veya büyü desteği ekle.',
  },
  'yuksek-zemin': {
    id: 'yuksek-zemin',
    ad: 'Yüksek Zemin / Mazgal',
    carpan: 1.25,
    etiket: 'Siper Üstünlüğü (+%25)',
    etki: 'Yarım siper (+2 ZS) veya üç çeyrek siper (+5 ZS) savunan tarafa ciddi avantaj verir.',
    oneri: 'Tırmanma yolu (ZD 12 Atletizm) veya yan merdiven bırak ki yakın dövüşçüler kilitlenmesin.',
  },
  'karanlik-sis': {
    id: 'karanlik-sis',
    ad: 'Karanlık / Yoğun Sis',
    carpan: 1.2,
    etiket: 'Görüş Kısıtı (+%20)',
    etki: 'Karanlık görüşü olmayanlar saldırıda dezavantaj alır; pusu ve gizlenme öne çıkar.',
    oneri: 'İlk turda ışık kaynağı yakma eylemi oyuncuların aksiyon ekonomisini böler.',
  },
  'zor-arazi': {
    id: 'zor-arazi',
    ad: 'Bataklık / Moloz / Zor Arazi',
    carpan: 1.15,
    etiket: 'Hareket Yarılanır (+%15)',
    etki: 'Her 1,5 m adım 3 m hareket harcar; uçan veya araziye alışık yaratıklar üstünlük kurar.',
    oneri: 'Güvenli taş adacıklar yerleştir; itme ve çekme hamleleri anlam kazanır.',
  },
  'tuzakli-arena': {
    id: 'tuzakli-arena',
    ad: 'Tuzaklı / Tehlikeli Arena',
    carpan: 1.3,
    etiket: 'Çevresel Tehdit (+%30)',
    etki: 'İnisiyatif 20 adımında tetiklenen çevresel etki (lav, çöken tavan, zehir gazı) baskı yaratır.',
    oneri: 'Tehlikeyi önceden işaretle; oyuncuların düşmanları da tuzağa itmesine izin ver.',
  },
};

export function crSayi(cr) {
  if (cr === '1/8') return 0.125;
  if (cr === '1/4') return 0.25;
  if (cr === '1/2') return 0.5;
  return Number(cr) || 0;
}

const CARPAN_BASAMAK = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5];

export function carpan(dusmanSayisi) {
  if (dusmanSayisi <= 1) return 1;
  if (dusmanSayisi === 2) return 1.5;
  if (dusmanSayisi <= 6) return 2;
  if (dusmanSayisi <= 10) return 2.5;
  if (dusmanSayisi <= 14) return 3;
  return 4;
}

export function carpanDuzelt(dusmanSayisi, oyuncuSayisi = 4) {
  const temel = carpan(dusmanSayisi);
  const idx = CARPAN_BASAMAK.indexOf(temel);
  if (idx === -1) return temel;
  if (oyuncuSayisi < 3) return CARPAN_BASAMAK[Math.min(CARPAN_BASAMAK.length - 1, idx + 1)];
  if (oyuncuSayisi >= 6) return CARPAN_BASAMAK[Math.max(0, idx - 1)];
  return temel;
}

export function hesapla({ oyuncuSayisi = 4, seviye = 1, dusmanlar = [], ortam = 'acik' } = {}) {
  const n = Math.max(1, Math.min(12, Math.floor(Number(oyuncuSayisi) || 4)));
  const sev = Math.max(1, Math.min(20, Math.floor(Number(seviye) || 1)));
  const esik = ESIKLER[sev].map((x) => x * n);
  const gunlukButce = GUNLUK_BUTCE[sev] * n;
  const ortamBilgi = ORTAMLAR[ortam] || ORTAMLAR.acik;

  let toplamAdet = 0;
  let hamTp = 0;
  let toplamCr = 0;
  let maksCr = 0;
  let dusmanAksiyon = 0;

  for (const d of dusmanlar) {
    const adet = Math.max(0, Math.floor(Number(d.adet) || 0));
    if (adet <= 0) continue;
    const tp = CR_TP[String(d.cr)] ?? 0;
    const cn = crSayi(String(d.cr));
    toplamAdet += adet;
    hamTp += adet * tp;
    toplamCr += adet * cn;
    if (cn > maksCr) maksCr = cn;
    // Aksiyon ekonomisi: çoklu saldırı ve efsanevi eylem tahmini
    const birimAksiyon = cn >= 10 ? 3.0 : cn >= 5 ? 2.0 : cn >= 2 ? 1.5 : 1.0;
    dusmanAksiyon += adet * birimAksiyon;
  }

  const c = carpan(toplamAdet);
  const grupCarpan = carpanDuzelt(toplamAdet, n);
  const duzeltilmisTp = Math.round(hamTp * c);
  const grupDuzeltilmisTp = Math.round(hamTp * grupCarpan);
  const ortamliTp = Math.round(grupDuzeltilmisTp * ortamBilgi.carpan);

  const derecelendir = (tp) => {
    if (toplamAdet <= 0) return 'Düşman eklenmedi';
    if (tp >= esik[3]) return 'Ölümcül';
    if (tp >= esik[2]) return 'Zor';
    if (tp >= esik[1]) return 'Orta';
    if (tp >= esik[0]) return 'Kolay';
    return 'Çok kolay';
  };

  const derece = derecelendir(duzeltilmisTp);
  const etkinDerece = derecelendir(ortamliTp);

  // Aksiyon ekonomisi hesabı
  const oyuncuAksiyon = +(n * (sev >= 11 ? 2.0 : sev >= 5 ? 1.5 : 1.0)).toFixed(1);
  const yuvarlakDusmanAksiyon = +dusmanAksiyon.toFixed(1);
  const aksiyonOrani = oyuncuAksiyon > 0 ? +(yuvarlakDusmanAksiyon / oyuncuAksiyon).toFixed(2) : 0;
  let ekonomiDurumu = 'Belirsiz';
  let ekonomiNot = 'Düşman eklendiğinde tur başına aksiyon dengesi hesaplanır.';
  if (toplamAdet > 0) {
    if (aksiyonOrani < 0.7) {
      ekonomiDurumu = 'Oyuncu Üstünlüğü';
      ekonomiNot = 'Grup tek hedefe odaklanıp düşmanı 1–2 turda eritebilir; 2–3 zayıf yardımcı veya çevresel engel ekle.';
    } else if (aksiyonOrani <= 1.25) {
      ekonomiDurumu = 'Dengeli';
      ekonomiNot = 'Her iki tarafın tur başına eylem baskısı dengede; taktik kararlar sonucu belirler.';
    } else if (aksiyonOrani <= 1.8) {
      ekonomiDurumu = 'Düşman Baskısı';
      ekonomiNot = 'Düşman sayısı grubun aksiyonlarını zorluyor; alan kontrolü ve siper kritik olacak.';
    } else {
      ekonomiDurumu = 'Aksiyon Boğulması';
      ekonomiNot = 'Düşmanlar çok fazla eylem üretiyor; dalgalar halinde (takviye) sahneye sokmak daha adil olur.';
    }
  }

  // Tembel GM (Sly Flourish) ölümcül eşiği
  const sfEsik = +(n * sev * (sev <= 4 ? 0.25 : 0.5)).toFixed(2);
  const sfUyari = toplamAdet > 0 && (toplamCr > sfEsik || (sev >= 2 && maksCr > sev * 1.5));

  // Taktik notlar (ortam + kompozisyon sinerjisi)
  const taktikNotlar = [];
  if (toplamAdet > 0) {
    taktikNotlar.push(ortamBilgi.oneri);
    if (toplamAdet === 1 && n >= 4) {
      taktikNotlar.push('Tek patron sendromu: Gruba karşı yalnız düşman hızla düşer; in eylemi veya 2 gözcü ekle.');
    }
    if (n < 3 && grupCarpan > c) {
      taktikNotlar.push(`Küçük grup (${n} oyuncu): DMG çarpanı ×${c} yerine ×${grupCarpan} olarak değerlendirilmeli.`);
    }
    if (n >= 6 && grupCarpan < c) {
      taktikNotlar.push(`Kalabalık grup (${n} oyuncu): DMG çarpanı ×${c} yerine ×${grupCarpan} olarak düşürüldü.`);
    }
    if (sfUyari) {
      taktikNotlar.push(`Tek darbe riski: Maksimum ZD (${maksCr}) veya toplam ZD (${+toplamCr.toFixed(2)}) eşiği (${sfEsik}) aşıyor.`);
    }
  }

  const gunlukYuzde = gunlukButce > 0 ? Math.min(200, Math.round((ortamliTp / gunlukButce) * 100)) : 0;

  return {
    oyuncuSayisi: n,
    seviye: sev,
    esikler: { kolay: esik[0], orta: esik[1], zor: esik[2], olumcul: esik[3] },
    gunlukButce,
    gunlukYuzde,
    toplamAdet,
    toplamCr: +toplamCr.toFixed(2),
    maksCr,
    hamTp,
    carpan: c,
    grupCarpan,
    duzeltilmisTp,
    ortam: ortamBilgi,
    ortamliTp,
    kisiBasiTp: Math.round(hamTp / n),
    derece,
    etkinDerece,
    aksiyonEkonomisi: {
      oyuncu: oyuncuAksiyon,
      dusman: yuvarlakDusmanAksiyon,
      oran: aksiyonOrani,
      durum: ekonomiDurumu,
      not: ekonomiNot,
    },
    sfEsik,
    sfUyari,
    taktikNotlar,
  };
}

export function karsilasmaSvg(r) {
  const maxRef = Math.max(r.esikler.olumcul * 1.25, r.ortamliTp, 1);
  const pct = (v) => Math.min(100, Math.max(0, (v / maxRef) * 100));
  const xK = pct(r.esikler.kolay);
  const xO = pct(r.esikler.orta);
  const xZ = pct(r.esikler.zor);
  const xOl = pct(r.esikler.olumcul);
  const xCur = pct(r.ortamliTp);
  const renk = r.etkinDerece === 'Ölümcül' ? '#e4002b'
    : r.etkinDerece === 'Zor' ? '#f97316'
    : r.etkinDerece === 'Orta' ? '#eab308'
    : '#22c55e';
  const ecoPct = Math.min(100, Math.round((r.aksiyonEkonomisi.oran / 2) * 100));
  const ecoRenk = r.aksiyonEkonomisi.oran > 1.8 ? '#e4002b'
    : r.aksiyonEkonomisi.oran > 1.25 ? '#f97316'
    : r.aksiyonEkonomisi.oran < 0.7 ? '#38bdf8'
    : '#22c55e';

  return `<svg class="kr-svg" viewBox="0 0 560 116" role="img" aria-label="Karşılaşma TP bütçesi ve aksiyon ekonomisi grafiği">
  <text x="0" y="14" fill="currentColor" font-size="11" font-weight="700">ETKİN TP BÜTÇESİ (${r.ortamliTp.toLocaleString('tr-TR')} TP · ${esc(r.etkinDerece)})</text>
  <text x="560" y="14" text-anchor="end" fill="currentColor" opacity=".7" font-size="10">Günlük bütçenin %${r.gunlukYuzde}'i</text>
  <rect x="0" y="22" width="560" height="16" rx="8" fill="currentColor" opacity=".1"/>
  <rect x="0" y="22" width="${(xCur * 5.6).toFixed(1)}" height="16" rx="8" fill="${renk}"/>
  ${[
    [xK, 'Kolay'],
    [xO, 'Orta'],
    [xZ, 'Zor'],
    [xOl, 'Ölümcül'],
  ].map(([x, ad]) => `<line x1="${(x * 5.6).toFixed(1)}" y1="20" x2="${(x * 5.6).toFixed(1)}" y2="42" stroke="currentColor" stroke-width="1.4" opacity=".55"/>
  <text x="${(x * 5.6).toFixed(1)}" y="54" text-anchor="middle" fill="currentColor" opacity=".75" font-size="9.5">${ad}</text>`).join('')}
  <text x="0" y="78" fill="currentColor" font-size="11" font-weight="700">AKSİYON EKONOMİSİ (Düşman ${r.aksiyonEkonomisi.dusman} / Oyuncu ${r.aksiyonEkonomisi.oyuncu} · ×${r.aksiyonEkonomisi.oran})</text>
  <text x="560" y="78" text-anchor="end" fill="${ecoRenk}" font-size="10.5" font-weight="700">${esc(r.aksiyonEkonomisi.durum)}</text>
  <rect x="0" y="86" width="560" height="12" rx="6" fill="currentColor" opacity=".1"/>
  <rect x="210" y="86" width="140" height="12" fill="#22c55e" opacity=".18"/>
  <rect x="0" y="86" width="${(ecoPct * 5.6).toFixed(1)}" height="12" rx="6" fill="${ecoRenk}"/>
  <line x1="280" y1="84" x2="280" y2="102" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2" opacity=".6"/>
  <text x="280" y="113" text-anchor="middle" fill="currentColor" opacity=".65" font-size="9">1.0× Dengeli Çizgi</text>
</svg>`;
}

export function karsilasmaMetin(r, dusmanlar = []) {
  const satirlar = [
    `# Karşılaşma: ${r.etkinDerece} (${r.oyuncuSayisi} oyuncu · Seviye ${r.seviye})`,
    `Ortam: ${r.ortam.ad} (${r.ortam.etiket})`,
    '',
    '## Düşmanlar',
    ...(dusmanlar.length
      ? dusmanlar.map((d) => `- ${d.ad} ×${d.adet} (Zorluk ${d.cr} · ${(CR_TP[d.cr] * d.adet).toLocaleString('tr-TR')} ham TP)`)
      : ['- Henüz düşman eklenmedi']),
    '',
    '## Denge ve Ekonomi',
    `- Ham TP: ${r.hamTp.toLocaleString('tr-TR')} (Kişi başı: ${r.kisiBasiTp.toLocaleString('tr-TR')} TP)`,
    `- Düzeltilmiş TP: ${r.duzeltilmisTp.toLocaleString('tr-TR')} (×${r.carpan}) | Ortamlı Etkin TP: ${r.ortamliTp.toLocaleString('tr-TR')} (Günlük bütçenin %${r.gunlukYuzde}'i)`,
    `- Aksiyon Ekonomisi: ${r.aksiyonEkonomisi.durum} (Düşman ${r.aksiyonEkonomisi.dusman} / Oyuncu ${r.aksiyonEkonomisi.oyuncu})`,
    `- Tembel GM Eşiği: Toplam ZD ${r.toplamCr} / ${r.sfEsik} (${r.sfUyari ? 'Ölümcül olabilir' : 'Dengeli'})`,
  ];
  if (r.taktikNotlar.length) {
    satirlar.push('', '## Taktik Notlar', ...r.taktikNotlar.map((t) => `- ${t}`));
  }
  return satirlar.join('\n');
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

// Çok-amaçlı (TP bütçesi + Aksiyon Ekonomisi + Rol Çeşitliliği + Tembel GM Eşiği) Bestiyer karşılaşma optimizatörü.
export function karsilasmaOner({ bestiyer = [], oyuncuSayisi = 4, seviye = 1, ortam = 'acik', hedef = 'orta', rng = Math.random } = {}) {
  if (!bestiyer.length) return { dusmanlar: [], duzen: 'Boş', skor: 0 };
  const n = Math.max(1, Math.min(12, Math.floor(Number(oyuncuSayisi) || 4)));
  const sev = Math.max(1, Math.min(20, Math.floor(Number(seviye) || 1)));
  const baz = hesapla({ oyuncuSayisi: n, seviye: sev, ortam, dusmanlar: [] });
  const es = baz.esikler;
  const hedefTp = hedef === 'kolay' ? es.kolay * 1.05
    : hedef === 'zor' ? es.zor * 1.05
      : hedef === 'olumcul' ? es.olumcul * 1.18
        : (es.orta + es.zor) * 0.5;
  const minTp = hedef === 'kolay' ? es.kolay * 0.65
    : hedef === 'zor' ? es.zor * 0.85
      : hedef === 'olumcul' ? es.olumcul * 0.95
        : es.orta * 0.82;
  const maxTp = hedef === 'kolay' ? es.orta * 0.98
    : hedef === 'zor' ? es.olumcul * 1.05
      : hedef === 'olumcul' ? es.olumcul * 1.65
        : es.zor * 1.05;

  // Tek atışta oyuncu düşürmeyecek üst ZD sınırı + anlamlı alt sınır
  const maksCr = Math.min(20, sev + (hedef === 'olumcul' ? 4 : hedef === 'zor' ? 2 : 1));
  const minCr = sev >= 10 ? 1 : sev >= 5 ? 0.25 : 0;
  const gecerli = bestiyer.filter((v) => {
    const tp = CR_TP[String(v.cr)] ?? 0;
    const cn = crSayi(String(v.cr));
    return tp > 0 && cn <= maksCr && cn >= minCr;
  });
  const havuz = (gecerli.length >= 6 ? gecerli : bestiyer.filter((v) => (CR_TP[String(v.cr)] ?? 0) > 0))
    .slice()
    .sort(() => rng() - 0.5);

  const puanla = (grup, duzen) => {
    const r = hesapla({ oyuncuSayisi: n, seviye: sev, ortam, dusmanlar: grup });
    const tpSapma = Math.abs(r.ortamliTp - hedefTp) / Math.max(1, hedefTp);
    const aralikDisi = r.ortamliTp < minTp ? (minTp - r.ortamliTp) / Math.max(1, hedefTp) * 3
      : r.ortamliTp > maxTp ? (r.ortamliTp - maxTp) / Math.max(1, hedefTp) * 3 : 0;
    const ecoSapma = Math.abs(r.aksiyonEkonomisi.oran - 1.05);
    const sfCeza = (hedef !== 'olumcul' && r.sfUyari) ? 0.85 : 0;
    const cesitBonus = grup.length === 3 ? -0.18 : grup.length === 2 ? -0.12 : 0;
    const tekilCeza = r.toplamAdet === 1 && r.aksiyonEkonomisi.oran < 0.65 ? 0.4 : 0;
    const maliyet = tpSapma * 1.6 + aralikDisi + ecoSapma * 0.7 + sfCeza + tekilCeza + cesitBonus;
    return { dusmanlar: grup, duzen, maliyet, r };
  };

  const adaylar = [];
  const ornek = havuz.slice(0, 60);

  // 1) Tekil / Elit / Sürü (1-6 aynı tür)
  for (const v of ornek) {
    for (const adet of [1, 2, 3, 4, 6]) {
      const ham = (CR_TP[String(v.cr)] ?? 0) * adet;
      if (ham > maxTp * 1.4 || ham * 4 < minTp * 0.5) continue;
      const duzen = adet === 1 ? 'Tekil Boss / Elit' : adet <= 2 ? 'İkili Elit' : 'Sürü / Takım';
      adaylar.push(puanla([{ ad: v.ad, cr: String(v.cr), adet, slug: v.slug || '' }], duzen));
    }
  }

  // 2) Lider + Minyonlar (farklı CR)
  const yuksek = ornek.filter((v) => (CR_TP[String(v.cr)] ?? 0) >= hedefTp * 0.14).slice(0, 22);
  const dusuk = ornek.filter((v) => (CR_TP[String(v.cr)] ?? 0) <= hedefTp * 0.35).slice(0, 26);
  for (let i = 0; i < yuksek.length; i++) {
    const a = yuksek[i];
    const tpA = CR_TP[String(a.cr)] ?? 0;
    for (let j = 0; j < Math.min(8, dusuk.length); j++) {
      const b = dusuk[(i * 3 + j) % dusuk.length];
      if (!b || b.slug === a.slug || (CR_TP[String(b.cr)] ?? 0) >= tpA) continue;
      for (const yard of [2, 3, 4]) {
        adaylar.push(puanla([
          { ad: a.ad, cr: String(a.cr), adet: 1, slug: a.slug || '' },
          { ad: b.ad, cr: String(b.cr), adet: yard, slug: b.slug || '' },
        ], 'Lider + Yardımcılar'));
      }
    }
  }

  // 3) Üçlü Taktiksel Ekip (1 Lider + 1 Destek + 2-3 Minyon)
  for (let i = 0; i < Math.min(12, yuksek.length); i++) {
    const a = yuksek[i];
    const b = dusuk[(i * 2) % Math.max(1, dusuk.length)];
    const c = dusuk[(i * 2 + 1) % Math.max(1, dusuk.length)];
    if (!a || !b || !c || a.slug === b.slug || a.slug === c.slug || b.slug === c.slug) continue;
    adaylar.push(puanla([
      { ad: a.ad, cr: String(a.cr), adet: 1, slug: a.slug || '' },
      { ad: b.ad, cr: String(b.cr), adet: 1, slug: b.slug || '' },
      { ad: c.ad, cr: String(c.cr), adet: 2, slug: c.slug || '' },
    ], 'Üçlü Taktiksel Ekip'));
  }

  adaylar.sort((a, b) => a.maliyet - b.maliyet);
  const top = adaylar.slice(0, Math.min(10, adaylar.length));
  if (!top.length) {
    const v = havuz[0] || bestiyer[0];
    return { dusmanlar: [{ ad: v.ad, cr: String(v.cr), adet: 1, slug: v.slug || '' }], duzen: 'Tekil', skor: 0 };
  }
  // En iyi 10 aday arasından çeşitlilik için yumuşak ağırlıklı seçim (ilk 4'e öncelik)
  const agirlik = top.map((_, i) => 1 / (i + 1.5));
  const toplam = agirlik.reduce((s, x) => s + x, 0);
  let r = rng() * toplam;
  let sec = top[0];
  for (let i = 0; i < top.length; i++) {
    r -= agirlik[i];
    if (r <= 0) { sec = top[i]; break; }
  }
  return { dusmanlar: sec.dusmanlar, duzen: sec.duzen, sonuc: sec.r, maliyet: Number(sec.maliyet.toFixed(3)) };
}
