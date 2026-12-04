// Prosedürel Kartografi Motoru: 19 farklı arketip ile El Çizimi Zindan, Orta Çağ Kasaba, Kıta/Bölge ve Mağara.
// Tamamen özgün, bağımlılıksız, deterministik seed tabanlı SVG üretici.

export const STILLER = {
  parsomen: { ad: 'Parşömen & Mürekkep', zemin: '#f4ecd8', duvar: '#2b231b', zeminIc: '#fbf6e9', su: '#b7cde0', suKenar: '#5c7c99', tarama: '#5c4d3c', vurgu: '#9e2a2b', yazi: '#241c15', cati: '#cbb998', orman: '#7c9473', tarla: '#e6dbb9' },
  blueprint: { ad: 'Mavi Baskı (Blueprint)', zemin: '#13315c', duvar: '#eef4ed', zeminIc: '#1c447a', su: '#0b2545', suKenar: '#8da9c4', tarama: '#6d94c5', vurgu: '#ffd166', yazi: '#eef4ed', cati: '#28568f', orman: '#276678', tarla: '#193b6b' },
  karanlik: { ad: 'Karanlık Zindan', zemin: '#141316', duvar: '#e5dfd5', zeminIc: '#222026', su: '#1c3547', suKenar: '#4b86a8', tarama: '#524d5c', vurgu: '#e4002b', yazi: '#f1efec', cati: '#322f38', orman: '#263a2c', tarla: '#1b1a1f' },
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedSayi(str) {
  const s = String(str ?? '').trim();
  if (/^\d+$/.test(s)) return Number(s) >>> 0;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rInt = (rng, a, b) => Math.floor(rng() * (b - a + 1)) + a;
const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function jLine(rng, x1, y1, x2, y2, amp = 1.6) {
  const mx = (x1 + x2) / 2 + (rng() - 0.5) * amp * 2;
  const my = (y1 + y2) / 2 + (rng() - 0.5) * amp * 2;
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

function polyPath(pts, closed = true) {
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + (closed ? ' Z' : '');
}

function noktaIcinde(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi)) inside = !inside;
  }
  return inside;
}

function cerceveSvg(W, H, baslik, altBaslik, st) {
  return `
    <rect x="10" y="10" width="${W - 20}" height="${H - 20}" fill="none" stroke="${st.duvar}" stroke-width="2.2"/>
    <rect x="15" y="15" width="${W - 30}" height="${H - 30}" fill="none" stroke="${st.duvar}" stroke-width="0.7" opacity="0.55"/>
    <g transform="translate(26,24)">
      <rect x="0" y="0" width="320" height="46" rx="3" fill="${st.zemin}" fill-opacity="0.92" stroke="${st.duvar}" stroke-width="1.2"/>
      <text x="12" y="21" font-family="Georgia,serif" font-size="17" font-weight="700" fill="${st.yazi}">${esc(baslik)}</text>
      <text x="12" y="38" font-family="system-ui,sans-serif" font-size="11" fill="${st.tarama}">${esc(altBaslik)}</text>
    </g>
    <g transform="translate(${W - 52},52)" stroke="${st.duvar}" fill="none">
      <circle r="20" fill="${st.zemin}" fill-opacity="0.88" stroke-width="1"/>
      <polygon points="0,-16 4,-3 0,-6 -4,-3" fill="${st.vurgu}" stroke="none"/>
      <polygon points="0,16 4,3 0,6 -4,3" fill="${st.duvar}" opacity="0.45" stroke="none"/>
      <line x1="-14" y1="0" x2="14" y2="0" stroke-width="0.9"/>
      <text x="0" y="-23" text-anchor="middle" font-family="Georgia,serif" font-size="10" font-weight="700" fill="${st.yazi}" stroke="none">K</text>
    </g>`;
}

// ============================================================================
// 1. EL ÇİZİMİ ZİNDAN — 5 FARKLI MİMARİ ARKETİP
// ============================================================================
const ZINDAN_ADLARI = [
  'Karanlık Mahzen', 'Unutulmuş Tapınak', 'Demirhisar Zindanı', 'Kızıl Taş Mezarlığı',
  'Gölge Kuyusu', 'Eski Lonca Sığınağı', 'Buzlu Kaya İnleri', 'Ağlayan Şövalye Türbesi',
  'Kırık Kule Altı', 'Yedi Mühürlü Mahzen',
];
const ODA_NOTLARI = [
  'Giriş — Kırık meşale yuvaları, taze çamur izleri ve tavandan damlayan su.',
  'Muhafız Odası — Devrilmiş masalar, paslı silah rafları ve eski nöbet defteri.',
  'Sütunlu Salon — Yosun tutmuş taş sütunlar; tavan arasında gizli gözetleme deliği.',
  'Yeraltı Havuzu — Sığ soğuk su; suyun dibinde parlayan bronz paralar.',
  'Ritüel Odası — Zemine kazınmış sönük rün çemberi ve yarım yanmış mumlar.',
  'Hazine & Arşiv — Kilitli demir sandık (DC 14); kapağında zehirli iğne tuzağı.',
  'Gizli Geçit — Gevşek taş blok (Algı DC 13); arkada unutulmuş kestirme koridor.',
  'Baş Oda / Sunak — Büyük taş taht veya sunak; zindanın efendisi burada bekler.',
  'Zindan Hücreleri — Paslı parmaklıklar, duvarlara kazınmış çentikler ve eski zincirler.',
  'Kütüphane & Çalışma — Nemden kabarmış parşömenler ve mühürlü bir büyü defteri.',
];

export function zindanUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cols = 40, rows = 26, cell = 22;
  const ox = Math.floor((W - cols * cell) / 2);
  const oy = Math.floor((H - rows * cell) / 2) + 12;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0)); // 0: kaya, 1: zemin, 2: su/yarık
  const odalar = [];
  const sutunlar = [];
  const kopruler = [];

  const arketipler = ['tapinak', 'rotunda', 'labirent', 'kale', 'nehirli'];
  const arketip = pick(rng, arketipler);
  const arketipAd = { tapinak: 'Simetrik Tapınak', rotunda: 'Dairesel Rotunda', labirent: 'Dar Labirent', kale: 'Hisar Salonu', nehirli: 'Yeraltı Nehirli' }[arketip];
  const hedef = boyut === 'kucuk' ? 6 : boyut === 'buyuk' ? 11 : 8;

  const kaz = (x0, y0, w, h, val = 1) => {
    for (let y = Math.max(2, y0); y < Math.min(rows - 2, y0 + h); y++) {
      for (let x = Math.max(2, x0); x < Math.min(cols - 2, x0 + w); x++) grid[y][x] = val;
    }
  };
  const kazDaire = (cx, cy, r, val = 1) => {
    for (let y = Math.max(2, Math.floor(cy - r)); y <= Math.min(rows - 3, Math.ceil(cy + r)); y++) {
      for (let x = Math.max(2, Math.floor(cx - r)); x <= Math.min(cols - 3, Math.ceil(cx + r)); x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) grid[y][x] = val;
      }
    }
  };
  const bagla = (a, b, genis = 1) => {
    let x1 = Math.floor(a.x + a.w / 2), y1 = Math.floor(a.y + a.h / 2);
    const x2 = Math.floor(b.x + b.w / 2), y2 = Math.floor(b.y + b.h / 2);
    const yatayOnce = rng() > 0.5;
    const ciz = (x, y) => {
      for (let dy = 0; dy < genis; dy++) for (let dx = 0; dx < genis; dx++) {
        const nx = clamp(x + dx, 2, cols - 3), ny = clamp(y + dy, 2, rows - 3);
        if (grid[ny][nx] === 2) kopruler.push([nx, ny]);
        grid[ny][nx] = 1;
      }
    };
    if (yatayOnce) {
      while (x1 !== x2) { ciz(x1, y1); x1 += x1 < x2 ? 1 : -1; }
      while (y1 !== y2) { ciz(x1, y1); y1 += y1 < y2 ? 1 : -1; }
    } else {
      while (y1 !== y2) { ciz(x1, y1); y1 += y1 < y2 ? 1 : -1; }
      while (x1 !== x2) { ciz(x1, y1); x1 += x1 < x2 ? 1 : -1; }
    }
    ciz(x2, y2);
  };

  if (arketip === 'tapinak') {
    // Çift taraflı simetrik katedral/mezar
    const mid = Math.floor(cols / 2);
    const nefW = 6, nefH = 14, nefY = 6;
    kaz(mid - 3, nefY, nefW, nefH);
    odalar.push({ x: mid - 3, y: nefY + 4, w: nefW, h: 6 });
    for (let py = nefY + 2; py < nefY + nefH - 1; py += 3) {
      sutunlar.push([mid - 2, py], [mid + 1, py]);
    }
    // Üst sunak (apsis)
    kazDaire(mid, 5, 3.6);
    odalar.push({ x: mid - 3, y: 2, w: 6, h: 4 });
    // Alt giriş
    kaz(mid - 2, rows - 6, 4, 4);
    odalar.push({ x: mid - 2, y: rows - 6, w: 4, h: 4 });
    // Simetrik yan şapeller
    const kanatSay = boyut === 'kucuk' ? 2 : 3;
    for (let k = 0; k < kanatSay; k++) {
      const kw = rInt(rng, 4, 6), kh = rInt(rng, 3, 5);
      const ky = 5 + k * 6;
      const dist = rInt(rng, 6, 11);
      const lx = Math.max(2, mid - dist - kw), rx = Math.min(cols - 2 - kw, mid + dist);
      kaz(lx, ky, kw, kh); kaz(rx, ky, kw, kh);
      const lo = { x: lx, y: ky, w: kw, h: kh }, ro = { x: rx, y: ky, w: kw, h: kh };
      odalar.push(lo, ro);
      bagla(lo, { x: mid - 1, y: ky + 1, w: 2, h: 2 });
      bagla(ro, { x: mid - 1, y: ky + 1, w: 2, h: 2 });
    }
  } else if (arketip === 'rotunda') {
    // Büyük dairesel merkez salon + ışınsal kanatlar
    const cx = Math.floor(cols / 2) + rInt(rng, -3, 3), cy = Math.floor(rows / 2) + rInt(rng, -2, 2);
    const rad = boyut === 'kucuk' ? 4.4 : 5.4;
    kazDaire(cx, cy, rad);
    odalar.push({ x: cx - 3, y: cy - 3, w: 6, h: 6 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      sutunlar.push([Math.round(cx + Math.cos(a) * (rad - 1.8)), Math.round(cy + Math.sin(a) * (rad - 1.8))]);
    }
    const kolSay = Math.max(4, hedef - 2);
    for (let i = 0; i < kolSay; i++) {
      const a = (i / kolSay) * Math.PI * 2 + (rng() - 0.5) * 0.35;
      const d = rInt(rng, 9, 13);
      const rw = rInt(rng, 4, 6), rh = rInt(rng, 3, 5);
      const rx = clamp(Math.round(cx + Math.cos(a) * d - rw / 2), 2, cols - rw - 3);
      const ry = clamp(Math.round(cy + Math.sin(a) * (d * 0.72) - rh / 2), 2, rows - rh - 3);
      if (i % 3 === 0) kazDaire(rx + rw / 2, ry + rh / 2, Math.min(rw, rh) * 0.6);
      else kaz(rx, ry, rw, rh);
      const o = { x: rx, y: ry, w: rw, h: rh };
      odalar.push(o);
      bagla(odalar[0], o);
    }
  } else if (arketip === 'nehirli') {
    // Zindanı ortadan bölen kıvrımlı yeraltı nehri + taş köprüler
    const dikey = rng() > 0.4;
    for (let i = 0; i < (dikey ? rows : cols); i++) {
      const off = Math.round(Math.sin(i * 0.25 + rng() * 0.2) * 3);
      for (let t = -1; t <= 1; t++) {
        if (dikey) {
          const x = clamp(Math.floor(cols / 2) + off + t, 3, cols - 4);
          grid[i][x] = 2;
        } else {
          const y = clamp(Math.floor(rows / 2) + off + t, 3, rows - 4);
          grid[y][i] = 2;
        }
      }
    }
    let den = 0;
    while (odalar.length < hedef && den < 220) {
      den++;
      const sol = odalar.length % 2 === 0;
      const w = rInt(rng, 4, 6), h = rInt(rng, 3, 5);
      const x = dikey ? (sol ? rInt(rng, 2, 13) : rInt(rng, 23, cols - w - 3)) : rInt(rng, 3, cols - w - 4);
      const y = dikey ? rInt(rng, 2, rows - h - 3) : (sol ? rInt(rng, 2, 8) : rInt(rng, 15, rows - h - 3));
      if (!odalar.some((o) => x < o.x + o.w + 1 && x + w + 1 > o.x && y < o.y + o.h + 1 && y + h + 1 > o.y)) {
        kaz(x, y, w, h);
        odalar.push({ x, y, w, h });
      }
    }
    for (let i = 1; i < odalar.length; i++) bagla(odalar[i - 1], odalar[i], 1);
    if (odalar.length > 3) bagla(odalar[0], odalar[odalar.length - 1], 1);
  } else {
    // 'labirent' (dar koridorlu çoklu küçük oda) veya 'kale' (geniş salonlu 2-hücreli koridorlar)
    const genis = arketip === 'kale' ? 2 : 1;
    const minW = arketip === 'kale' ? 5 : 3, maxW = arketip === 'kale' ? 8 : 5;
    const minH = arketip === 'kale' ? 4 : 3, maxH = arketip === 'kale' ? 6 : 4;
    const sayi = arketip === 'labirent' ? hedef + 3 : hedef;
    let den = 0;
    while (odalar.length < sayi && den < 240) {
      den++;
      const w = rInt(rng, minW, maxW), h = rInt(rng, minH, maxH);
      const x = rInt(rng, 2, cols - w - 3), y = rInt(rng, 2, rows - h - 3);
      if (!odalar.some((o) => x < o.x + o.w + 1 && x + w + 1 > o.x && y < o.y + o.h + 1 && y + h + 1 > o.y)) {
        kaz(x, y, w, h);
        if (arketip === 'kale' && w >= 6 && h >= 5) {
          sutunlar.push([x + 1, y + 1], [x + w - 2, y + 1], [x + 1, y + h - 2], [x + w - 2, y + h - 2]);
        }
        odalar.push({ x, y, w, h });
      }
    }
    odalar.sort((a, b) => a.x - b.x || a.y - b.y);
    for (let i = 1; i < odalar.length; i++) bagla(odalar[i - 1], odalar[i], genis);
    if (odalar.length > 3) bagla(odalar[0], odalar[odalar.length - 1], genis);
    if (arketip === 'labirent' && odalar.length > 5) bagla(odalar[1], odalar[odalar.length - 2], 1);
  }

  // Dyson Cross-Hatching
  let tarama = '';
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      if (grid[y][x] !== 0) continue;
      let komsu = false;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (grid[y + dy][x + dx] !== 0) komsu = true;
      if (!komsu) continue;
      const px = ox + x * cell + cell / 2, py = oy + y * cell + cell / 2;
      const aci = ((x * 7 + y * 13) % 4) * (Math.PI / 4) + (rng() - 0.5) * 0.25;
      const cos = Math.cos(aci), sin = Math.sin(aci);
      for (let k = -1; k <= 1; k++) {
        const bx = px - sin * k * 4.8, by = py + cos * k * 4.8;
        const len = 6.5 + rng() * 3;
        tarama += `<path d="${jLine(rng, bx - cos * len, by - sin * len, bx + cos * len, by + sin * len, 0.45)}" stroke="${st.tarama}" stroke-width="0.9" opacity="0.6"/>`;
      }
    }
  }

  let zeminler = '', duvarlar = '', icIzgara = '', suKatman = '', detay = '';
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = grid[y][x];
      if (v === 0) continue;
      const px = ox + x * cell, py = oy + y * cell;
      if (v === 2) {
        suKatman += `<rect x="${px}" y="${py}" width="${cell + 0.5}" height="${cell + 0.5}" fill="${st.su}" opacity="0.82"/>`;
        continue;
      }
      zeminler += `<rect x="${px}" y="${py}" width="${cell}" height="${cell}" fill="${st.zeminIc}"/>`;
      icIzgara += `<rect x="${px}" y="${py}" width="${cell}" height="${cell}" fill="none" stroke="${st.tarama}" stroke-width="0.4" opacity="0.26"/>`;
      if (grid[y - 1]?.[x] === 0) duvarlar += `<path d="${jLine(rng, px, py, px + cell, py, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
      if (grid[y + 1]?.[x] === 0) duvarlar += `<path d="${jLine(rng, px, py + cell, px + cell, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
      if (grid[y]?.[x - 1] === 0) duvarlar += `<path d="${jLine(rng, px, py, px, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
      if (grid[y]?.[x + 1] === 0) duvarlar += `<path d="${jLine(rng, px + cell, py, px + cell, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
    }
  }

  // Sütunlar ve köprü işaretleri
  for (const [sx, sy] of sutunlar) {
    if (grid[sy]?.[sx] === 1) {
      detay += `<circle cx="${ox + sx * cell + cell / 2}" cy="${oy + sy * cell + cell / 2}" r="4.5" fill="${st.duvar}" opacity="0.85"/>`;
    }
  }
  for (const [kx, ky] of kopruler) {
    const px = ox + kx * cell, py = oy + ky * cell;
    detay += `<rect x="${px + 2}" y="${py + 2}" width="${cell - 4}" height="${cell - 4}" fill="none" stroke="${st.vurgu}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
  }

  // Oda numaraları ve notlar
  let etiketler = '';
  const notlar = [];
  const gosterOdalar = odalar.slice(0, 10);
  gosterOdalar.forEach((o, i) => {
    const px = ox + (o.x + o.w / 2) * cell, py = oy + (o.y + o.h / 2) * cell;
    const aciklama = i === 0 ? ODA_NOTLARI[0] : i === gosterOdalar.length - 1 ? ODA_NOTLARI[7] : ODA_NOTLARI[(i + (s % 7)) % ODA_NOTLARI.length];
    notlar.push({ no: i + 1, metin: aciklama });
    etiketler += `<g transform="translate(${px.toFixed(1)},${py.toFixed(1)})">
      <circle r="10.5" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.5"/>
      <text y="3.8" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="${st.vurgu}">${i + 1}</text>
    </g>`;
    if (i === 0) {
      etiketler += `<g transform="translate(${ox + o.x * cell + 5},${oy + o.y * cell + 5})">
        <rect width="14" height="12" fill="none" stroke="${st.duvar}" stroke-width="1.1"/>
        <line x1="4" y1="0" x2="4" y2="12" stroke="${st.duvar}" stroke-width="0.9"/>
        <line x1="8" y1="0" x2="8" y2="12" stroke="${st.duvar}" stroke-width="0.9"/>
        <line x1="11" y1="0" x2="11" y2="12" stroke="${st.duvar}" stroke-width="0.9"/>
      </g>`;
    }
    if (i === gosterOdalar.length - 2) {
      etiketler += `<text x="${ox + (o.x + o.w) * cell - 9}" y="${oy + (o.y + 0.65) * cell}" font-family="monospace" font-size="11" font-weight="700" fill="${st.vurgu}">S</text>`;
    }
  });

  const baslik = pick(rng, ZINDAN_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${tarama}${suKatman}${zeminler}${icIzgara}${duvarlar}${detay}${etiketler}
    ${cerceveSvg(W, H, baslik, `${arketipAd} · ${gosterOdalar.length} Oda · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 2. ORTA ÇAĞ ŞEHİR & KASABA — 5 FARKLI YERLEŞİM ARKETİPİ
// ============================================================================
const SEHIR_ADLARI = ['Demirhisar', 'Akpınar', 'Kızılköprü', 'Gümüşliman', 'Bozkırkale', 'Taşkonak', 'Sisliköy', 'Karaorman Pazarı', 'Yelkenli', 'Tuzlaköy'];
const MAHALLELER = ['Hisar & Kale', 'Büyük Çarşı', 'Zanaatkarlar', 'Tapınak Meydanı', 'Eski Rıhtım', 'Dış Mahalle', 'Değirmen Yolu', 'Lonca Sokağı'];

export function sehirUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const yaricap = boyut === 'kucuk' ? 155 : boyut === 'buyuk' ? 235 : 195;

  const tipler = ['liman', 'koprulu', 'hisar', 'kavsak', 'yildiz'];
  const tip = pick(rng, tipler);
  const tipAd = { liman: 'Liman Şehri', koprulu: 'Nehir & Köprülü Şehir', hisar: 'Tepedeki Kale & Aşağı Şehir', kavsak: 'Sursuz Kavşak Kasabası', yildiz: 'Yıldız Surlu Hisar' }[tip];

  const cx = tip === 'liman' ? 560 : tip === 'hisar' ? 460 : 500 + rInt(rng, -35, 35);
  const cy = tip === 'liman' ? 335 : 345 + rInt(rng, -20, 20);

  let zeminEk = '', suSvg = '', yollarSvg = '', surSvg = '', binalarSvg = '', detaySvg = '';

  // Arka planda tarla parselleri (sur dışı)
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2;
    const d = yaricap + 55 + rng() * 140;
    const fx = cx + Math.cos(a) * d * 1.25, fy = cy + Math.sin(a) * d * 0.85;
    if (fx < 35 || fx > W - 35 || fy < 75 || fy > H - 35) continue;
    const fw = rInt(rng, 45, 95), fh = rInt(rng, 28, 60), rot = rInt(rng, -35, 35);
    zeminEk += `<g transform="translate(${fx.toFixed(1)},${fy.toFixed(1)}) rotate(${rot})" opacity="0.55">
      <rect x="${-fw / 2}" y="${-fh / 2}" width="${fw}" height="${fh}" fill="${st.tarla}" stroke="${st.tarama}" stroke-width="0.7"/>
      <line x1="${-fw / 2}" y1="${-fh / 6}" x2="${fw / 2}" y2="${-fh / 6}" stroke="${st.tarama}" stroke-width="0.4" opacity="0.5"/>
      <line x1="${-fw / 2}" y1="${fh / 6}" x2="${fw / 2}" y2="${fh / 6}" stroke="${st.tarama}" stroke-width="0.4" opacity="0.5"/>
    </g>`;
  }

  // Su / Kıyı / Nehir
  let suSinirX = -999; // liman için batı sınırı
  if (tip === 'liman') {
    const kiyiPts = [[12, 12], [290 + rInt(rng, -30, 30), 12]];
    for (let y = 70; y <= H - 12; y += 60) {
      const kx = 295 + Math.sin(y * 0.012 + rng()) * 42 + (rng() - 0.5) * 24;
      kiyiPts.push([kx, y]);
    }
    kiyiPts.push([12, H - 12]);
    suSinirX = 335;
    suSvg += `<path d="${polyPath(kiyiPts)}" fill="${st.su}" stroke="${st.suKenar}" stroke-width="2.2"/>`;
    // İskeleler
    for (let k = 0; k < 4; k++) {
      const py = 210 + k * 75 + rInt(rng, -10, 10);
      suSvg += `<rect x="${265}" y="${py}" width="58" height="9" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.2"/>`;
    }
  } else if (tip === 'koprulu') {
    const dikey = rng() > 0.35;
    const nehirD = dikey
      ? `M ${cx + rInt(rng, -90, 90)},12 Q ${cx + rInt(rng, -40, 40)},${cy} ${cx + rInt(rng, -100, 100)},${H - 12}`
      : `M 12,${cy + rInt(rng, -80, 80)} Q ${cx},${cy + rInt(rng, -45, 45)} ${W - 12},${cy + rInt(rng, -80, 80)}`;
    suSvg += `<path d="${nehirD}" fill="none" stroke="${st.su}" stroke-width="56" stroke-linecap="round"/>
      <path d="${nehirD}" fill="none" stroke="${st.suKenar}" stroke-width="1.5" stroke-dasharray="8 5" opacity="0.65"/>`;
    // 2 taş köprü
    for (const off of [-60, 55]) {
      const bx = dikey ? cx + (rng() - 0.5) * 20 : cx + off;
      const by = dikey ? cy + off : cy + (rng() - 0.5) * 20;
      detaySvg += `<rect x="${bx - (dikey ? 34 : 10)}" y="${by - (dikey ? 9 : 34)}" width="${dikey ? 68 : 20}" height="${dikey ? 18 : 68}" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="2"/>`;
    }
  }

  // Sur poligonu (kavşak hariç)
  let surPts = [];
  if (tip !== 'kavsak') {
    const kose = tip === 'yildiz' ? 14 : tip === 'liman' ? 9 : 10;
    for (let i = 0; i < kose; i++) {
      const a = (i / kose) * Math.PI * 2;
      let r = yaricap * (tip === 'yildiz' ? (i % 2 === 0 ? 1.08 : 0.84) : (0.86 + rng() * 0.24));
      let px = cx + Math.cos(a) * r * 1.15;
      let py = cy + Math.sin(a) * r * 0.86;
      if (tip === 'liman' && px < suSinirX) px = suSinirX - 8 + rng() * 14;
      surPts.push([px, py]);
    }
    const surD = polyPath(surPts);
    surSvg += `<path d="${surD}" fill="${st.zeminIc}" opacity="0.72"/>`;
    surSvg += `<path d="${surD}" fill="none" stroke="${st.duvar}" stroke-width="${tip === 'yildiz' ? 4.8 : 3.8}"/>`;
    surPts.forEach(([x, y], i) => {
      const kapi = i % 3 === 0;
      detaySvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${kapi ? 7.5 : 5}" fill="${kapi ? st.vurgu : st.duvar}" stroke="${st.zeminIc}" stroke-width="1.4"/>`;
    });
  }

  // Ana yollar (radyal veya kavşak)
  const yolSay = tip === 'kavsak' ? 5 : tip === 'liman' ? 3 : 4;
  const yolAcilar = [];
  for (let i = 0; i < yolSay; i++) {
    let a = (i / yolSay) * Math.PI * 2 + (rng() - 0.5) * 0.4;
    if (tip === 'liman') a = -Math.PI * 0.45 + (i / (yolSay - 1)) * Math.PI * 0.9;
    yolAcilar.push(a);
    const ex = clamp(cx + Math.cos(a) * 520, 20, W - 20);
    const ey = clamp(cy + Math.sin(a) * 400, 20, H - 20);
    yollarSvg += `<path d="${jLine(rng, cx, cy, ex, ey, 22)}" fill="none" stroke="${st.zeminIc}" stroke-width="11" stroke-linecap="round"/>`;
    yollarSvg += `<path d="${jLine(rng, cx, cy, ex, ey, 22)}" fill="none" stroke="${st.tarama}" stroke-width="1.1" stroke-dasharray="6 5" opacity="0.55"/>`;
  }

  // Tepedeki iç kale (hisar arketipi)
  if (tip === 'hisar') {
    const kx = cx - 70, ky = cy - 45;
    for (const r of [76, 60, 44]) {
      detaySvg += `<ellipse cx="${kx}" cy="${ky}" rx="${r * 1.2}" ry="${r * 0.85}" fill="none" stroke="${st.tarama}" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.55"/>`;
    }
    detaySvg += `<rect x="${kx - 28}" y="${ky - 20}" width="56" height="40" fill="${st.cati}" stroke="${st.duvar}" stroke-width="2.6"/>
      <circle cx="${kx - 28}" cy="${ky - 20}" r="6" fill="${st.duvar}"/><circle cx="${kx + 28}" cy="${ky - 20}" r="6" fill="${st.duvar}"/>
      <circle cx="${kx - 28}" cy="${ky + 20}" r="6" fill="${st.duvar}"/><circle cx="${kx + 28}" cy="${ky + 20}" r="6" fill="${st.duvar}"/>`;
  }

  // Binalar (sokaklar ve mahalle kümeleri etrafında)
  const binaSay = boyut === 'kucuk' ? 75 : boyut === 'buyuk' ? 165 : 115;
  for (let i = 0; i < binaSay; i++) {
    let bx, by, rot;
    if (tip === 'kavsak') {
      const a = pick(rng, yolAcilar);
      const d = 32 + rng() * (yaricap * 1.15);
      const yan = (rng() > 0.5 ? 1 : -1) * (16 + rng() * 38);
      bx = cx + Math.cos(a) * d - Math.sin(a) * yan;
      by = cy + Math.sin(a) * d + Math.cos(a) * yan;
      rot = Math.round((a * 180) / Math.PI + (rng() - 0.5) * 18);
    } else {
      const a = rng() * Math.PI * 2;
      const dist = 28 + Math.sqrt(rng()) * (yaricap * 0.78);
      bx = cx + Math.cos(a) * dist * 1.1;
      by = cy + Math.sin(a) * dist * 0.82;
      if (surPts.length && !noktaIcinde(bx, by, surPts)) continue;
      if (tip === 'liman' && bx < suSinirX + 12) continue;
      rot = Math.round((a * 180) / Math.PI + (rng() - 0.5) * 24);
    }
    const bw = rInt(rng, 13, 26), bh = rInt(rng, 9, 18);
    binalarSvg += `<g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${rot})">
      <rect x="${-bw / 2 + 2.2}" y="${-bh / 2 + 2.2}" width="${bw}" height="${bh}" fill="${st.duvar}" opacity="0.22"/>
      <rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.15"/>
      <line x1="${-bw / 2}" y1="0" x2="${bw / 2}" y2="0" stroke="${st.duvar}" stroke-width="0.55" opacity="0.45"/>
    </g>`;
  }

  // Merkez meydan
  detaySvg += `<circle cx="${cx}" cy="${cy}" r="20" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="4.5" fill="${st.vurgu}"/>`;

  // Mahalle etiketleri & notlar
  const notlar = [];
  let mahEtiket = '';
  const secMah = [...MAHALLELER].sort(() => rng() - 0.5).slice(0, 5);
  secMah.forEach((m, i) => {
    const a = (i / 5) * Math.PI * 2 + rng() * 0.5;
    let tx = cx + Math.cos(a) * yaricap * 0.62;
    const ty = cy + Math.sin(a) * yaricap * 0.48;
    if (tip === 'liman' && tx < suSinirX + 35) tx = suSinirX + 45;
    mahEtiket += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="${st.yazi}" stroke="${st.zemin}" stroke-width="3" paint-order="stroke">${esc(m)}</text>`;
    notlar.push({ no: i + 1, metin: `${m} — ${pick(rng, ['Yoğun ticaret ve dedikodu merkezi.', 'Gece devriyelerinin sıklaştığı bölge.', 'Eski lonca binaları ve gizli geçitler.', 'Maceracıların uğradığı hanlar ve demirciler.', 'Soyluların konakları ve yüksek taş duvarlar.'])}` });
  });

  const baslik = pick(rng, SEHIR_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${zeminEk}${suSvg}${surSvg}${yollarSvg}${binalarSvg}${detaySvg}${mahEtiket}
    ${cerceveSvg(W, H, baslik, `${tipAd} · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 3. KITA & BÖLGE HARİTASI — 5 FARKLI COĞRAFYA ARKETİPİ
// ============================================================================
const BOLGE_ADLARI = ['Kızıl Kıyılar', 'Bozkır Diyarı', 'Kuzey Sınırları', 'Yedi Ada Denizleri', 'Kadim Vadi', 'Demir Dağlar', 'Sisli Boğaz', 'Güneş Takımadası'];
const YERLESIM_ADLARI = ['Kızılkale', 'Sisliman', 'Bozkırhan', 'Demirgeçit', 'Akpınar', 'Kuzgunköy', 'Taşköprü', 'Yelkenli', 'Gölbaşı', 'Sürgün Kulesi', 'Kalkanlı', 'Aktaş'];

function adaPoligon(rng, cx, cy, rx, ry, n = 34, puruz = 0.22) {
  const f1 = rng() * 6.28, f2 = rng() * 6.28, f3 = rng() * 6.28;
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const d = 1 + puruz * Math.sin(a * 2 + f1) + (puruz * 0.7) * Math.cos(a * 3 + f2) + (puruz * 0.45) * Math.sin(a * 5 + f3) + (rng() - 0.5) * 0.12;
    return [clamp(cx + Math.cos(a) * rx * d, 22, 978), clamp(cy + Math.sin(a) * ry * d, 22, 638)];
  });
}

export function bolgeUret({ seed = Date.now(), stil = 'parsomen' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;

  const tipler = ['takimada', 'kiyi', 'bogaz', 'icdeniz', 'yarimada'];
  const tip = pick(rng, tipler);
  const tipAd = { takimada: 'Takımada Denizleri', kiyi: 'Anakara Kıyı Şeridi', bogaz: 'İkiz Kıta & Boğaz', icdeniz: 'İç Deniz Havzası', yarimada: 'Kırık Yarımada' }[tip];

  const karaPoligonlar = [];
  if (tip === 'takimada') {
    const merkezler = [[260, 260, 150, 110], [560, 220, 145, 95], [760, 420, 130, 100], [420, 455, 135, 90], [185, 470, 75, 58], [755, 175, 70, 52]];
    for (const [x, y, rx, ry] of merkezler) {
      karaPoligonlar.push(adaPoligon(rng, x + rInt(rng, -35, 35), y + rInt(rng, -25, 25), rx * (0.8 + rng() * 0.35), ry * (0.8 + rng() * 0.35), 26, 0.28));
    }
  } else if (tip === 'kiyi') {
    const doguMu = rng() > 0.5;
    const pts = doguMu ? [[W - 12, 12], [W - 12, H - 12]] : [[12, H - 12], [12, 12]];
    const adim = 20;
    for (let i = 0; i <= adim; i++) {
      const y = doguMu ? H - 12 - (i / adim) * (H - 24) : 12 + (i / adim) * (H - 24);
      const base = doguMu ? 420 : 580;
      const x = base + Math.sin(i * 0.65 + s) * 95 + Math.cos(i * 1.4) * 45 + (rng() - 0.5) * 40;
      pts.push([clamp(x, 120, W - 120), y]);
    }
    karaPoligonlar.push(pts);
    // Kıyı açıklarında 2 küçük ada
    for (let k = 0; k < 2; k++) {
      const ax = doguMu ? rInt(rng, 130, 290) : rInt(rng, 710, 870);
      karaPoligonlar.push(adaPoligon(rng, ax, rInt(rng, 160, 500), rInt(rng, 45, 75), rInt(rng, 35, 55), 18, 0.26));
    }
  } else if (tip === 'bogaz') {
    // Sol ve sağ iki büyük kıta, ortada dar boğaz
    karaPoligonlar.push(adaPoligon(rng, 250, 340, 215, 225, 30, 0.25));
    karaPoligonlar.push(adaPoligon(rng, 755, 335, 215, 220, 30, 0.25));
    karaPoligonlar.push(adaPoligon(rng, 505, rInt(rng, 190, 480), 48, 36, 16, 0.24));
  } else if (tip === 'icdeniz') {
    // Dış çerçeve tamamen kara, ortada büyük organik iç deniz
    karaPoligonlar.push([[12, 12], [W - 12, 12], [W - 12, H - 12], [12, H - 12]]);
  } else {
    // Kırık yarımada + koylar
    karaPoligonlar.push(adaPoligon(rng, 480 + rInt(rng, -50, 50), 340, 370, 220, 42, 0.34));
    karaPoligonlar.push(adaPoligon(rng, rInt(rng, 140, 860), rInt(rng, 130, 520), 65, 48, 18, 0.26));
  }

  const icDenizPoly = tip === 'icdeniz' ? adaPoligon(rng, 510 + rInt(rng, -40, 40), 345, 235, 145, 32, 0.28) : null;
  const karadaMi = (x, y) => {
    if (icDenizPoly && noktaIcinde(x, y, icDenizPoly)) return false;
    return karaPoligonlar.some((p) => noktaIcinde(x, y, p));
  };

  let karaSvg = '';
  for (const poly of karaPoligonlar) {
    const d = polyPath(poly);
    karaSvg += `<path d="${d}" fill="none" stroke="${st.suKenar}" stroke-width="14" opacity="0.24"/>
      <path d="${d}" fill="none" stroke="${st.suKenar}" stroke-width="5" opacity="0.45"/>
      <path d="${d}" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="2.2"/>`;
  }
  if (icDenizPoly) {
    const id = polyPath(icDenizPoly);
    karaSvg += `<path d="${id}" fill="${st.su}" stroke="${st.duvar}" stroke-width="2.2"/>
      <path d="${id}" fill="none" stroke="${st.suKenar}" stroke-width="7" opacity="0.32"/>`;
  }

  // Ormanlar ve dağlar (sadece karada!)
  let ormanlar = '', daglar = '';
  for (let k = 0; k < 5; k++) {
    const fx = rInt(rng, 90, W - 90), fy = rInt(rng, 95, H - 80);
    if (!karadaMi(fx, fy)) continue;
    for (let j = 0; j < 13; j++) {
      const tx = fx + (rng() - 0.5) * 95, ty = fy + (rng() - 0.5) * 65;
      if (!karadaMi(tx, ty)) continue;
      ormanlar += `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${rInt(rng, 6, 11)}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="0.85" opacity="0.82"/>`;
    }
  }
  for (let k = 0; k < 2; k++) {
    const sx = rInt(rng, 160, W - 160), sy = rInt(rng, 130, H - 130);
    const aci = (rng() - 0.5) * 1.4;
    for (let i = -5; i <= 5; i++) {
      const mx = sx + Math.cos(aci) * i * 24 + (rng() - 0.5) * 14;
      const my = sy + Math.sin(aci) * i * 24 + (rng() - 0.5) * 14;
      if (!karadaMi(mx, my)) continue;
      const mw = rInt(rng, 20, 32), mh = rInt(rng, 18, 30);
      daglar += `<polygon points="${mx},${my - mh} ${mx - mw / 2},${my} ${mx + mw / 2},${my}" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="1.25"/>
        <polygon points="${mx},${my - mh} ${mx},${my} ${mx + mw / 2},${my}" fill="${st.tarama}" opacity="0.34"/>`;
    }
  }

  // Yerleşimler (karada ve birbirinden uzak)
  const adlar = [...YERLESIM_ADLARI].sort(() => rng() - 0.5);
  const noktalar = [];
  let den = 0;
  while (noktalar.length < 6 && den < 300) {
    den++;
    const x = rInt(rng, 85, W - 85), y = rInt(rng, 95, H - 65);
    if (!karadaMi(x, y)) continue;
    if (noktalar.some((n) => Math.hypot(n.x - x, n.y - y) < 115)) continue;
    noktalar.push({ ad: adlar[noktalar.length], x, y, baskent: noktalar.length === 0 });
  }

  let yollar = '', sehirSvg = '';
  for (let i = 1; i < noktalar.length; i++) {
    const a = noktalar[i - 1], b = noktalar[i];
    const ortaKarada = karadaMi((a.x + b.x) / 2, (a.y + b.y) / 2);
    yollar += `<path d="${jLine(rng, a.x, a.y, b.x, b.y, 20)}" fill="none" stroke="${ortaKarada ? st.vurgu : st.suKenar}" stroke-width="1.6" stroke-dasharray="${ortaKarada ? '6 4' : '3 5'}" opacity="0.78"/>`;
  }
  const notlar = [];
  noktalar.forEach((n, i) => {
    sehirSvg += `<g transform="translate(${n.x.toFixed(1)},${n.y.toFixed(1)})">
      <circle r="${n.baskent ? 7 : 4.5}" fill="${n.baskent ? st.vurgu : st.duvar}" stroke="${st.zeminIc}" stroke-width="1.6"/>
      <text y="${n.baskent ? -11 : -8}" text-anchor="middle" font-family="Georgia,serif" font-size="${n.baskent ? 13 : 11.5}" font-weight="700" fill="${st.yazi}" stroke="${st.zemin}" stroke-width="3" paint-order="stroke">${esc(n.ad)}</text>
    </g>`;
    notlar.push({ no: i + 1, metin: `${n.ad}${n.baskent ? ' (Bölge Merkezi)' : ''} — ${pick(rng, ['Ticaret kervanlarının uğrak noktası.', 'Sınır garnizonu ve eski gözetleme kulesi.', 'Gizemli harabelere en yakın yerleşim.', 'Denizciler ve kaçakçılarla dolu liman.', 'Bölgedeki en eski han ve şifacı ocağı.'])}` });
  });

  const baslik = pick(rng, BOLGE_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.su}"/>
    ${karaSvg}${ormanlar}${daglar}${yollar}${sehirSvg}
    ${cerceveSvg(W, H, baslik, `${tipAd} · ${noktalar.length} Yerleşim · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 4. ORGANİK MAĞARA & ORMAN AÇIKLIĞI (CAVE / GLADE DUAL-MODE)
// ============================================================================
export function magaraUret({ seed = Date.now(), stil = 'parsomen', gorunum = 'magara' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660, cols = 42, rows = 26, cell = 22;
  const ox = Math.floor((W - cols * cell) / 2), oy = Math.floor((H - rows * cell) / 2) + 12;
  const ormanMi = gorunum === 'orman';

  const tipler = ['nehir', 'odali', 'yarik', 'gol'];
  const tip = pick(rng, tipler);
  const tipAd = ormanMi
    ? { nehir: 'Orman Patikası', odali: 'Bağlı Orman Açıklıkları', yarik: 'Dere Vadisi Açıklığı', gol: 'Orman Gölü & Kamp' }[tip]
    : { nehir: 'Kıvrımlı Nehir Mağarası', odali: 'Çok Odalı Mağara Ağı', yarik: 'Derin Yarık Galerisi', gol: 'Yeraltı Gölü & Adacık' }[tip];

  let g = Array.from({ length: rows }, () => Array(cols).fill(0));
  const kazDaire = (cx, cy, r) => {
    for (let y = 2; y < rows - 2; y++) for (let x = 2; x < cols - 2; x++) {
      if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r + (rng() - 0.5) * 4) g[y][x] = 1;
    }
  };

  const patikaPts = [];
  if (tip === 'nehir') {
    const faz = rng() * 6.28;
    for (let x = 2; x < cols - 2; x++) {
      const cy = rows / 2 + Math.sin(x * 0.22 + faz) * 6.5;
      kazDaire(x, cy, 2.5 + rng() * 1.4);
      if (x % 3 === 0) patikaPts.push([ox + x * cell + cell / 2, oy + cy * cell + cell / 2]);
    }
    for (let k = 0; k < 3; k++) kazDaire(rInt(rng, 8, cols - 9), rInt(rng, 6, rows - 7), 3.6);
  } else if (tip === 'odali') {
    const odalar = Array.from({ length: 5 }, (_, i) => [6 + i * 7 + rInt(rng, -2, 2), rInt(rng, 6, rows - 7)]);
    for (const [cx, cy] of odalar) {
      kazDaire(cx, cy, 3.3 + rng() * 1.6);
      patikaPts.push([ox + cx * cell + cell / 2, oy + cy * cell + cell / 2]);
    }
    for (let i = 1; i < odalar.length; i++) {
      let [x1, y1] = odalar[i - 1], [x2, y2] = odalar[i];
      for (let t = 0; t <= 20; t++) {
        kazDaire(x1 + ((x2 - x1) * t) / 20 + (rng() - 0.5) * 1.4, y1 + ((y2 - y1) * t) / 20 + (rng() - 0.5) * 1.4, 1.5);
      }
    }
  } else if (tip === 'yarik') {
    for (let y = 2; y < rows - 2; y++) {
      const cx = cols / 2 + Math.sin(y * 0.3 + s) * 5;
      kazDaire(cx, y, 2.2 + rng() * 1.8);
      if (y % 3 === 0) patikaPts.push([ox + cx * cell + cell / 2, oy + y * cell + cell / 2]);
    }
    kazDaire(11, 10, 4.2); kazDaire(cols - 12, 16, 4.2);
    for (let x = 11; x <= cols - 12; x++) kazDaire(x, 13 + Math.sin(x * 0.2) * 2, 1.6);
  } else {
    kazDaire(cols / 2, rows / 2, 9.5);
    kazDaire(cols / 2 - 9, rows / 2 + rInt(rng, -4, 4), 5.5);
    kazDaire(cols / 2 + 9, rows / 2 + rInt(rng, -4, 4), 5.5);
    patikaPts.push([ox + 6 * cell, oy + (rows / 2) * cell], [ox + (cols - 6) * cell, oy + (rows / 2) * cell]);
  }

  for (let step = 0; step < 2; step++) {
    const ng = g.map((r) => [...r]);
    for (let y = 2; y < rows - 2; y++) for (let x = 2; x < cols - 2; x++) {
      let n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (g[y + dy][x + dx]) n++;
      ng[y][x] = n >= 5 ? 1 : n <= 2 ? 0 : g[y][x];
    }
    g = ng;
  }

  let arka = '', zemin = '', kenar = '', detay = '';
  const acikNoktalar = [];
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      const px = ox + x * cell, py = oy + y * cell;
      if (g[y][x]) {
        acikNoktalar.push([px + cell / 2, py + cell / 2]);
        zemin += `<circle cx="${px + cell / 2}" cy="${py + cell / 2}" r="${cell * 0.72}" fill="${st.zeminIc}"/>`;
        if (!ormanMi) {
          if (!g[y - 1][x]) kenar += `<path d="${jLine(rng, px, py, px + cell, py, 2.2)}" stroke="${st.duvar}" stroke-width="2.8"/>`;
          if (!g[y + 1][x]) kenar += `<path d="${jLine(rng, px, py + cell, px + cell, py + cell, 2.2)}" stroke="${st.duvar}" stroke-width="2.8"/>`;
          if (!g[y][x - 1]) kenar += `<path d="${jLine(rng, px, py, px, py + cell, 2.2)}" stroke="${st.duvar}" stroke-width="2.8"/>`;
          if (!g[y][x + 1]) kenar += `<path d="${jLine(rng, px + cell, py, px + cell, py + cell, 2.2)}" stroke="${st.duvar}" stroke-width="2.8"/>`;
          if (rng() < 0.06) detay += `<circle cx="${px + rInt(rng, 4, 18)}" cy="${py + rInt(rng, 4, 18)}" r="${1.2 + rng() * 1.8}" fill="${st.tarama}" opacity="0.55"/>`;
        }
      } else if (ormanMi) {
        // Orman açıklığında duvar yerine gölgeli yoğun ağaç tepeleri
        if ((x + y) % 2 === 0 || g[y - 1][x] || g[y + 1][x] || g[y][x - 1] || g[y][x + 1]) {
          const r = 11 + rng() * 9;
          const tx = px + cell / 2 + (rng() - 0.5) * 8, ty = py + cell / 2 + (rng() - 0.5) * 8;
          kenar += `<circle cx="${(tx + 3).toFixed(1)}" cy="${(ty + 3.5).toFixed(1)}" r="${r.toFixed(1)}" fill="${st.duvar}" opacity="0.22"/>
            <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${r.toFixed(1)}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="1.15"/>`;
        }
      } else if (g[y - 1][x] || g[y + 1][x] || g[y][x - 1] || g[y][x + 1]) {
        const a = ((x * 5 + y * 9) % 4) * (Math.PI / 4);
        const c = Math.cos(a) * 8, sn = Math.sin(a) * 8;
        arka += `<path d="${jLine(rng, px + 11 - c, py + 11 - sn, px + 11 + c, py + 11 + sn, 0.7)}" stroke="${st.tarama}" stroke-width="0.95" opacity="0.6"/>`;
      }
    }
  }

  // Patika çizimi (özellikle Orman Açıklığında)
  if (patikaPts.length >= 2) {
    const pd = polyPath(patikaPts, false);
    detay += `<path d="${pd}" fill="none" stroke="${st.tarla}" stroke-width="${ormanMi ? 11 : 6}" stroke-linecap="round" stroke-linejoin="round" opacity="${ormanMi ? 0.75 : 0.4}"/>
      <path d="${pd}" fill="none" stroke="${st.tarama}" stroke-width="1.1" stroke-dasharray="5 5" opacity="0.55"/>`;
  }

  if (tip === 'gol') {
    detay += `<ellipse cx="${W / 2}" cy="${H / 2 + 10}" rx="165" ry="92" fill="${st.su}" stroke="${st.suKenar}" stroke-width="1.6" opacity="0.8"/>
      <ellipse cx="${W / 2}" cy="${H / 2 + 10}" rx="46" ry="28" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="1.8"/>`;
  }

  const notlar = [];
  const ormanNot = [
    'Patika Girişi — Çamurda yeni at nalı ve tekerlek izleri.',
    'Orman Göleti — Berrak kaynak suyu; kenarında eski taş anıt.',
    'Kamp Açıklığı — Sönmüş ateş çukuru, kesilmiş kütükler ve pusu noktası.',
    'Yaşlı Meşe & Harabe — Sarmaşık kaplı sunak taşı; gece ışık sızar.',
  ];
  const magaraNot = [
    'Mağara Ağzı — Nemli kayalar, yarasa sesleri ve sönmüş kamp ateşi.',
    'Yeraltı Suyu — Berrak soğuk gölet; derinlikte parlayan eski silahlar.',
    'Sarkıt Galerisi — Yankılı dar geçit; gizlenen yaratıklar için pusu alanı.',
    'Derin İn — Kemik yığınları ve mağaranın asıl sahibinin yuvası.',
  ];
  for (let i = 0; i < 4 && acikNoktalar.length > 20; i++) {
    const [px, py] = acikNoktalar[Math.floor(((i + 0.5) / 4) * acikNoktalar.length)];
    if (tip !== 'gol' && i === 1) detay += `<ellipse cx="${px}" cy="${py}" rx="42" ry="24" fill="${st.su}" stroke="${st.suKenar}" stroke-width="1.2" opacity="0.72"/>`;
    detay += `<g transform="translate(${px},${py})"><circle r="10.5" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.5"/><text y="3.8" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="${st.vurgu}">${i + 1}</text></g>`;
    notlar.push({ no: i + 1, metin: (ormanMi ? ormanNot : magaraNot)[i] });
  }

  const baslik = pick(rng, ormanMi
    ? ['Sisli Açıklık', 'Kurtlu Koruluk', 'Yeşil Vadi', 'Cadı Ormanı', 'Geyik Pınarı']
    : ['Karanlık İn', 'Yankılı Mağara', 'Buzlu Galeri', 'Gölge Oyuğu', 'Yılanlı Mağara', 'Dipsiz Yarık']);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${ormanMi ? st.tarla : st.zemin}"/>
    ${arka}${zemin}${detay}${kenar}
    ${cerceveSvg(W, H, baslik, `${tipAd} · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 5. KÖY HARİTASI (WATABOU VILLAGE GENERATOR TARZI — YOL ODAKLI KIRSAL)
// ============================================================================
const KOY_ADLARI = ['Söğütlü', 'Değirmenköy', 'Akdere', 'Çamlıbel', 'Kızılbayır', 'Taşpınar', 'Gölcük', 'Yelkovan', 'Bozhöyük', 'Kuzuköy'];

export function koyUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cx = 500 + rInt(rng, -50, 50), cy = 340 + rInt(rng, -30, 30);

  const duzen = pick(rng, ['kavsak', 'dere', 'cikmaz', 'tepe']);
  const duzenAd = { kavsak: 'Dörtyol Köyü', dere: 'Dere Kenarı Köyü', cikmaz: 'Kuytu Vadi Köyü', tepe: 'Yamaç & Değirmen Köyü' }[duzen];

  let tarlalar = '', suSvg = '', yollar = '', binalar = '', agaclar = '', detay = '';

  // 1. Organik tarla parselleri + kesikli saban izleri (furrows)
  const tarlaSay = boyut === 'kucuk' ? 10 : boyut === 'buyuk' ? 20 : 15;
  for (let i = 0; i < tarlaSay; i++) {
    const fx = rInt(rng, 70, W - 70), fy = rInt(rng, 95, H - 70);
    if (Math.hypot(fx - cx, fy - cy) < 85) continue;
    const fw = rInt(rng, 68, 145), fh = rInt(rng, 45, 95), rot = rInt(rng, -40, 40);
    let cizgiler = '';
    for (let y = -fh / 2 + 8; y < fh / 2 - 4; y += 9) {
      cizgiler += `<line x1="${-fw / 2 + 4}" y1="${y}" x2="${fw / 2 - 4}" y2="${y}" stroke="${st.tarama}" stroke-width="0.6" stroke-dasharray="5 3" opacity="0.45"/>`;
    }
    tarlalar += `<g transform="translate(${fx},${fy}) rotate(${rot})">
      <rect x="${-fw / 2}" y="${-fh / 2}" width="${fw}" height="${fh}" rx="4" fill="${st.tarla}" stroke="${st.tarama}" stroke-width="0.9" opacity="0.72"/>
      ${cizgiler}
    </g>`;
  }

  // 2. Kıvrımlı köy deresi (dere veya kavşak düzeninde)
  if (duzen === 'dere' || rng() < 0.55) {
    const sy1 = rInt(rng, 80, 240), sy2 = rInt(rng, 420, 580);
    const dereD = `M 15,${sy1} Q ${cx - 60},${cy + rInt(rng, -80, 80)} ${cx + 90},${cy + rInt(rng, -50, 70)} T ${W - 15},${sy2}`;
    suSvg += `<path d="${dereD}" fill="none" stroke="${st.su}" stroke-width="26" stroke-linecap="round"/>
      <path d="${dereD}" fill="none" stroke="${st.suKenar}" stroke-width="1.2" stroke-dasharray="6 4" opacity="0.6"/>`;
  }

  // 3. Önce kıvrımlı köy yolları üretilir (road-centric!)
  const yolNoktalar = [];
  const kolSay = duzen === 'cikmaz' ? 2 : duzen === 'kavsak' ? 4 : 3;
  for (let k = 0; k < kolSay; k++) {
    const a = (k / kolSay) * Math.PI * 2 + (rng() - 0.5) * 0.45;
    const ex = clamp(cx + Math.cos(a) * 520, 16, W - 16);
    const ey = clamp(cy + Math.sin(a) * 380, 16, H - 16);
    const mx = (cx + ex) / 2 + (rng() - 0.5) * 90;
    const my = (cy + ey) / 2 + (rng() - 0.5) * 70;
    const d = `M ${cx},${cy} Q ${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
    yollar += `<path d="${d}" fill="none" stroke="${st.zeminIc}" stroke-width="14" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${st.tarama}" stroke-width="1.1" stroke-dasharray="7 5" opacity="0.5"/>`;
    // Yol boyunca ev yerleştirmek için örnekleme noktaları
    for (let t = 0.14; t <= 0.84; t += 0.12) {
      const it = 1 - t;
      const px = it * it * cx + 2 * it * t * mx + t * t * ex;
      const py = it * it * cy + 2 * it * t * my + t * t * ey;
      const tx = 2 * it * (mx - cx) + 2 * t * (ex - mx);
      const ty = 2 * it * (my - cy) + 2 * t * (ey - my);
      yolNoktalar.push([px, py, Math.atan2(ty, tx)]);
    }
  }

  // 4. Yol kenarlarına seyrek çiftlik evleri + köy meydanı/kuyu + 2 yalnız çiftlik
  const evSay = boyut === 'kucuk' ? 14 : boyut === 'buyuk' ? 30 : 22;
  const yerlesik = [];
  for (let i = 0; i < evSay && yolNoktalar.length; i++) {
    const [px, py, ang] = pick(rng, yolNoktalar);
    const yan = (rng() > 0.5 ? 1 : -1) * (20 + rng() * 26);
    const bx = clamp(px - Math.sin(ang) * yan, 45, W - 45);
    const by = clamp(py + Math.cos(ang) * yan, 85, H - 45);
    if (yerlesik.some(([x, y]) => Math.hypot(x - bx, y - by) < 28)) continue;
    yerlesik.push([bx, by]);
    const bw = rInt(rng, 16, 30), bh = rInt(rng, 12, 20);
    const rot = Math.round((ang * 180) / Math.PI + (rng() - 0.5) * 16);
    binalar += `<g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${rot})">
      <rect x="${-bw / 2 + 3}" y="${-bh / 2 + 3}" width="${bw}" height="${bh}" fill="${st.duvar}" opacity="0.22"/>
      <rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.3"/>
      <line x1="${-bw / 2}" y1="0" x2="${bw / 2}" y2="0" stroke="${st.duvar}" stroke-width="0.7" opacity="0.55"/>
    </g>`;
  }

  // Köy meydanı, kuyu ve değirmen/şapel
  detay += `<circle cx="${cx}" cy="${cy}" r="22" fill="${st.zeminIc}" stroke="${st.tarama}" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="${cx}" cy="${cy}" r="5.5" fill="${st.su}" stroke="${st.duvar}" stroke-width="1.5"/>`;

  // 5. Kırsal ağaç kümeleri (pamuksu yapraklar)
  for (let i = 0; i < 42; i++) {
    const tx = rInt(rng, 35, W - 35), ty = rInt(rng, 80, H - 35);
    if (Math.hypot(tx - cx, ty - cy) < 55) continue;
    if (yerlesik.some(([x, y]) => Math.hypot(x - tx, y - ty) < 26)) continue;
    const r = rInt(rng, 7, 13);
    agaclar += `<circle cx="${tx + 2.5}" cy="${ty + 2.5}" r="${r}" fill="${st.duvar}" opacity="0.18"/>
      <circle cx="${tx}" cy="${ty}" r="${r}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="0.95" opacity="0.88"/>`;
  }

  // Önemli köy noktaları (1-4 numaralı)
  const notlar = [];
  const noktalar = [
    [cx, cy, 'Köy Meydanı & Kuyu — Haberlerin ve söylentilerin toplandığı merkez.'],
    [yerlesik[0]?.[0] || cx + 90, yerlesik[0]?.[1] || cy - 60, 'Köy Hanı — Sıcak çorba, ucuz şarap ve gece yatacak samanlık.'],
    [yerlesik[Math.floor(yerlesik.length / 2)]?.[0] || cx - 100, yerlesik[Math.floor(yerlesik.length / 2)]?.[1] || cy + 70, 'Demirci & Marangoz — At nalı, araba tamiri ve basit silah onarımı.'],
    [yerlesik[yerlesik.length - 1]?.[0] || cx + 130, yerlesik[yerlesik.length - 1]?.[1] || cy + 90, 'Eski Değirmen / Şapel — Köy sınırında ıssız, gece garip seslerin geldiği yapı.'],
  ];
  noktalar.forEach(([nx, ny, metin], i) => {
    detay += `<g transform="translate(${nx.toFixed(1)},${ny.toFixed(1)})"><circle r="10" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.5"/><text y="3.5" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="${st.vurgu}">${i + 1}</text></g>`;
    notlar.push({ no: i + 1, metin });
  });

  const baslik = pick(rng, KOY_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${tarlalar}${suSvg}${yollar}${binalar}${agaclar}${detay}
    ${cerceveSvg(W, H, baslik, `${duzenAd} · ${yerlesik.length} Yapı · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 6. BİNA & KONAK KROKİSİ (WATABOU DWELLINGS TARZI — ÇOK KATLI İÇ PLAN)
// ============================================================================
const BINA_ADLARI = ['Kızıl Han', 'Soylular Konağı', 'Eski Lonca Evi', 'Taş Gözetleme Kulesi', 'Tüccar Malikhanesi', 'Büyücü Çalışma Evi', 'Yol Üstü Taverna'];
const ODA_TIPLERI_ZEMIN = ['Büyük Salon', 'Mutfak', 'Kiler', 'Giriş Holü', 'Han Salonu', 'Atölye', 'Yemek Odası', 'Depo'];
const ODA_TIPLERI_UST = ['Ana Yatak Odası', 'Misafir Odası', 'Çalışma Odası', 'Kütüphane', 'Balkonlu Oda', 'Hizmetli Odası', 'Sandık Odası'];
const ODA_TIPLERI_BODRUM = ['Şarap Mahzeni', 'Gizli Kasa', 'Kömürlük', 'Eski Tünel', 'Zindan Hücresi', 'Depo'];

export function binaUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta', kat = 'zemin', esya = true } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s + (kat === 'ust' ? 101 : kat === 'bodrum' ? 202 : 0));
  const rngSekil = mulberry32(s); // Dış duvar şekli tüm katlarda aynı kalır!
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;

  const binaTip = pick(rngSekil, ['konak', 'taverna', 'kule', 'lplan']);
  const tipAd = { konak: 'Malikhane / Konak', taverna: 'Han & Taverna', kule: 'Taş Kule', lplan: 'L-Plan Ev & Atölye' }[binaTip];
  const katAd = { zemin: 'Zemin Kat', ust: 'Üst Kat', bodrum: 'Bodrum' }[kat] || 'Zemin Kat';

  const olcek = boyut === 'kucuk' ? 0.78 : boyut === 'buyuk' ? 1.12 : 0.95;
  const bw = Math.round((binaTip === 'kule' ? 360 : 620) * olcek);
  const bh = Math.round((binaTip === 'kule' ? 360 : 390) * olcek);
  const bx0 = Math.round((W - bw) / 2), by0 = Math.round((H - bh) / 2) + 18;

  // BSP ile bina içini mantıklı odalara böl
  const bol = (r, derinlik) => {
    if (derinlik <= 0 || (r.w < 175 && r.h < 155)) return [r];
    const dikey = r.w > r.h * 1.15 ? true : r.h > r.w * 1.15 ? false : rng() > 0.5;
    if (dikey && r.w >= 210) {
      const sp = Math.round(r.w * (0.38 + rng() * 0.24));
      return [...bol({ x: r.x, y: r.y, w: sp, h: r.h }, derinlik - 1), ...bol({ x: r.x + sp, y: r.y, w: r.w - sp, h: r.h }, derinlik - 1)];
    }
    if (!dikey && r.h >= 190) {
      const sp = Math.round(r.h * (0.38 + rng() * 0.24));
      return [...bol({ x: r.x, y: r.y, w: r.w, h: sp }, derinlik - 1), ...bol({ x: r.x, y: r.y + sp, w: r.w, h: r.h - sp }, derinlik - 1)];
    }
    return [r];
  };

  let odalar = bol({ x: bx0, y: by0, w: bw, h: bh }, boyut === 'kucuk' ? 2 : 3);
  // L-Plan ise bir köşedeki odayı kesip açık avlu yap
  if (binaTip === 'lplan' && odalar.length > 3) odalar = odalar.slice(0, odalar.length - 1);

  const adHavuz = kat === 'ust' ? ODA_TIPLERI_UST : kat === 'bodrum' ? ODA_TIPLERI_BODRUM : ODA_TIPLERI_ZEMIN;
  let zeminSvg = '', izgaraSvg = '', duvarSvg = '', esyaSvg = '', kapiSvg = '', etiketSvg = '';
  const notlar = [];

  // 5 ft kare ızgara ve zemin
  odalar.forEach((o, i) => {
    const ad = adHavuz[(i + (s % adHavuz.length)) % adHavuz.length];
    o.ad = ad;
    zeminSvg += `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="${st.zeminIc}"/>`;
    for (let x = o.x + 28; x < o.x + o.w; x += 28) izgaraSvg += `<line x1="${x}" y1="${o.y}" x2="${x}" y2="${o.y + o.h}" stroke="${st.tarama}" stroke-width="0.4" opacity="0.22"/>`;
    for (let y = o.y + 28; y < o.y + o.h; y += 28) izgaraSvg += `<line x1="${o.x}" y1="${y}" x2="${o.x + o.w}" y2="${y}" stroke="${st.tarama}" stroke-width="0.4" opacity="0.22"/>`;
    duvarSvg += `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="none" stroke="${st.duvar}" stroke-width="5"/>`;

    // Eşyalar (Props)
    if (esya) {
      const mx = o.x + o.w / 2, my = o.y + o.h / 2;
      if (/Salon|Yemek/.test(ad)) {
        esyaSvg += `<rect x="${mx - 36}" y="${my - 14}" width="72" height="28" rx="2" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.2"/>`;
        for (let sx = -26; sx <= 26; sx += 18) {
          esyaSvg += `<circle cx="${mx + sx}" cy="${my - 21}" r="4.5" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="1"/>
            <circle cx="${mx + sx}" cy="${my + 21}" r="4.5" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="1"/>`;
        }
      } else if (/Yatak|Misafir|Hizmetli/.test(ad)) {
        esyaSvg += `<rect x="${o.x + 14}" y="${o.y + 14}" width="32" height="46" rx="2" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.2"/>
          <rect x="${o.x + 17}" y="${o.y + 17}" width="26" height="10" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="0.8"/>`;
      } else if (/Kiler|Depo|Mahzen|Kömür/.test(ad)) {
        for (let k = 0; k < 4; k++) {
          esyaSvg += `<circle cx="${o.x + 20 + k * 18}" cy="${o.y + 20}" r="7" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.1"/>`;
        }
      } else if (/Çalışma|Kütüphane/.test(ad)) {
        esyaSvg += `<rect x="${o.x + 12}" y="${o.y + 10}" width="${Math.min(76, o.w - 24)}" height="12" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.1"/>
          <rect x="${mx - 20}" y="${my - 10}" width="40" height="22" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.1"/>`;
      } else {
        esyaSvg += `<rect x="${o.x + 16}" y="${o.y + 16}" width="30" height="18" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1"/>`;
      }
      // İlk odaya merdiven çiz
      if (i === 0) {
        const sx = o.x + o.w - 42, sy = o.y + 12;
        esyaSvg += `<rect x="${sx}" y="${sy}" width="28" height="44" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="1.2"/>`;
        for (let stp = 7; stp < 42; stp += 7) esyaSvg += `<line x1="${sx}" y1="${sy + stp}" x2="${sx + 28}" y2="${sy + stp}" stroke="${st.duvar}" stroke-width="0.9"/>`;
      }
    }

    // Oda etiketi
    etiketSvg += `<text x="${(o.x + o.w / 2).toFixed(1)}" y="${(o.y + o.h - 12).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="${st.yazi}" opacity="0.88">${i + 1}. ${esc(ad)}</text>`;
    notlar.push({ no: i + 1, metin: `${ad} (${katAd}) — ${pick(rng, ['Kilitli sandık veya gizli bölme bulunabilir (Araştırma DC 13).', 'Pencereden dış cadde rahatça gözetlenebilir.', 'Ahşap döşeme gıcırdıyor; gizlilik zarlarında dezavantaj.', 'Şömine/ocak sıcak; içeride yakın zamanda biri bulunmuş.', 'Masada yarım bırakılmış mektup ve mühür mumu duruyor.'])}` });
  });

  // Komşu odalar arasına açılır kapı yayı (hinged door) + dış giriş kapısı
  for (let i = 0; i < odalar.length; i++) {
    for (let j = i + 1; j < odalar.length; j++) {
      const a = odalar[i], b = odalar[j];
      // Dikey ortak duvar
      if (Math.abs(a.x + a.w - b.x) < 2 || Math.abs(b.x + b.w - a.x) < 2) {
        const wx = Math.abs(a.x + a.w - b.x) < 2 ? a.x + a.w : b.x + b.w;
        const yMin = Math.max(a.y, b.y), yMax = Math.min(a.y + a.h, b.y + b.h);
        if (yMax - yMin > 46) {
          const dy = (yMin + yMax) / 2;
          kapiSvg += `<line x1="${wx}" y1="${dy - 12}" x2="${wx}" y2="${dy + 12}" stroke="${st.zeminIc}" stroke-width="7"/>
            <path d="M ${wx},${dy - 12} A 22,22 0 0 1 ${wx + 20},${dy + 10}" fill="none" stroke="${st.vurgu}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <line x1="${wx}" y1="${dy - 12}" x2="${wx + 18}" y2="${dy - 12}" stroke="${st.vurgu}" stroke-width="1.8"/>`;
        }
      }
      // Yatay ortak duvar
      if (Math.abs(a.y + a.h - b.y) < 2 || Math.abs(b.y + b.h - a.y) < 2) {
        const wy = Math.abs(a.y + a.h - b.y) < 2 ? a.y + a.h : b.y + b.h;
        const xMin = Math.max(a.x, b.x), xMax = Math.min(a.x + a.w, b.x + b.w);
        if (xMax - xMin > 46) {
          const dx = (xMin + xMax) / 2;
          kapiSvg += `<line x1="${dx - 12}" y1="${wy}" x2="${dx + 12}" y2="${wy}" stroke="${st.zeminIc}" stroke-width="7"/>
            <path d="M ${dx - 12},${wy} A 22,22 0 0 0 ${dx + 10},${wy + 20}" fill="none" stroke="${st.vurgu}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <line x1="${dx - 12}" y1="${wy}" x2="${dx - 12}" y2="${wy + 18}" stroke="${st.vurgu}" stroke-width="1.8"/>`;
        }
      }
    }
  }
  // Ana giriş kapısı (alt dış duvar)
  const girisX = bx0 + bw / 2;
  const girisY = by0 + bh;
  if (kat === 'zemin') {
    kapiSvg += `<line x1="${girisX - 18}" y1="${girisY}" x2="${girisX + 18}" y2="${girisY}" stroke="${st.zeminIc}" stroke-width="8"/>
      <polygon points="${girisX},${girisY + 14} ${girisX - 7},${girisY + 24} ${girisX + 7},${girisY + 24}" fill="${st.vurgu}"/>`;
  }

  // Dış duvar gölgesi
  const golge = `<rect x="${bx0 + 7}" y="${by0 + 7}" width="${bw}" height="${bh}" fill="${st.duvar}" opacity="0.16"/>`;
  const baslik = pick(rngSekil, BINA_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${golge}${zeminSvg}${izgaraSvg}${esyaSvg}${duvarSvg}${kapiSvg}${etiketSvg}
    ${cerceveSvg(W, H, baslik, `${tipAd} · ${katAd} · ${odalar.length} Oda · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

export function kartografiUret({ mod = 'zindan', seed = Date.now(), stil = 'parsomen', boyut = 'orta', gorunum = 'magara', kat = 'zemin', esya = true } = {}) {
  if (mod === 'sehir') return sehirUret({ seed, stil, boyut });
  if (mod === 'koy') return koyUret({ seed, stil, boyut });
  if (mod === 'bolge') return bolgeUret({ seed, stil });
  if (mod === 'magara') return magaraUret({ seed, stil, gorunum });
  if (mod === 'bina') return binaUret({ seed, stil, boyut, kat, esya });
  return zindanUret({ seed, stil, boyut });
}
