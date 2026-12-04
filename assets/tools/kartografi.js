// Prosedürel Kartografi Motoru — Gerçek Algoritmik Üretim:
// 1) 2D fBM (Fractal Brownian Motion) + Domain Warping + Marching Squares (Kıta, Mağara, Orman)
// 2) Voronoi Diyagramı (Half-Plane Clipping) + Özyinelemeli Parsel Bölme (Şehir, Köy)
// 3) Grafik/BSP Zindan & Çok Kanatlı Mimari Bina Planı (Zindan, Bina/Konak)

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

function jLine(rng, x1, y1, x2, y2, amp = 1.4) {
  const mx = (x1 + x2) / 2 + (rng() - 0.5) * amp * 2;
  const my = (y1 + y2) / 2 + (rng() - 0.5) * amp * 2;
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

function polyPath(pts, closed = true) {
  if (!pts.length) return '';
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + (closed ? ' Z' : '');
}

// ============================================================================
// ÇEKİRDEK ALGORİTMA 1: 2D VALUE NOISE + fBM + DOMAIN WARPING
// ============================================================================
function fbmOlustur(seed) {
  const perm = new Uint8Array(512);
  const rng = mulberry32(seed);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const val2 = (x, y) => {
    const xi = Math.floor(x) & 255, yi = Math.floor(y) & 255;
    const xf = x - Math.floor(x), yf = y - Math.floor(y);
    const u = fade(xf), v = fade(yf);
    const aa = perm[perm[xi] + yi] / 255;
    const ba = perm[perm[xi + 1] + yi] / 255;
    const ab = perm[perm[xi] + yi + 1] / 255;
    const bb = perm[perm[xi + 1] + yi + 1] / 255;
    return lerp(lerp(aa, ba, u), lerp(ab, bb, u), v);
  };
  return (x, y, oct = 4) => {
    let sum = 0, amp = 0.5, freq = 1, norm = 0;
    for (let i = 0; i < oct; i++) {
      sum += val2(x * freq, y * freq) * amp;
      norm += amp; amp *= 0.5; freq *= 2.04;
    }
    return sum / norm;
  };
}

// ============================================================================
// ÇEKİRDEK ALGORİTMA 2: MARCHING SQUARES KONTUR ÇIKARICI (SVG PATH)
// ============================================================================
function marchingSquaresPath(alan, cols, rows, esik, ox, oy, sx, sy) {
  const segs = [];
  const interp = (a, b) => clamp((esik - a) / (b - a + 1e-9), 0.05, 0.95);
  for (let y = 0; y < rows - 1; y++) {
    for (let x = 0; x < cols - 1; x++) {
      const tl = alan[y][x], tr = alan[y][x + 1], br = alan[y + 1][x + 1], bl = alan[y + 1][x];
      const idx = (tl >= esik ? 8 : 0) | (tr >= esik ? 4 : 0) | (br >= esik ? 2 : 0) | (bl >= esik ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const top = [ox + (x + interp(tl, tr)) * sx, oy + y * sy];
      const right = [ox + (x + 1) * sx, oy + (y + interp(tr, br)) * sy];
      const bot = [ox + (x + interp(bl, br)) * sx, oy + (y + 1) * sy];
      const left = [ox + x * sx, oy + (y + interp(tl, bl)) * sy];
      const ekle = (p1, p2) => segs.push([p1, p2]);
      switch (idx) {
        case 1: ekle(left, bot); break;
        case 2: ekle(bot, right); break;
        case 3: ekle(left, right); break;
        case 4: ekle(top, right); break;
        case 5: ekle(left, top); ekle(bot, right); break;
        case 6: ekle(top, bot); break;
        case 7: ekle(left, top); break;
        case 8: ekle(top, left); break;
        case 9: ekle(top, bot); break;
        case 10: ekle(top, right); ekle(left, bot); break;
        case 11: ekle(top, right); break;
        case 12: ekle(right, left); break;
        case 13: ekle(right, bot); break;
        case 14: ekle(bot, left); break;
      }
    }
  }
  // Segmentleri zincirleyip kapalı/sürekli poligonlara dönüştür
  const key = (p) => `${Math.round(p[0] * 2)},${Math.round(p[1] * 2)}`;
  const harita = new Map();
  segs.forEach((s, i) => {
    const k = key(s[0]);
    if (!harita.has(k)) harita.set(k, []);
    harita.get(k).push(i);
  });
  const kullanildi = new Uint8Array(segs.length);
  const zincirler = [];
  for (let i = 0; i < segs.length; i++) {
    if (kullanildi[i]) continue;
    kullanildi[i] = 1;
    const pts = [segs[i][0], segs[i][1]];
    let son = segs[i][1];
    for (let adim = 0; adim < segs.length; adim++) {
      const aday = harita.get(key(son));
      if (!aday) break;
      const nxt = aday.find((j) => !kullanildi[j]);
      if (nxt === undefined) break;
      kullanildi[nxt] = 1;
      son = segs[nxt][1];
      pts.push(son);
    }
    if (pts.length >= 4) zincirler.push(pts);
  }
  return zincirler;
}

// ============================================================================
// ÇEKİRDEK ALGORİTMA 3: VORONOI HÜCRELERİ (SUTHERLAND-HODGMAN HALF-PLANE CLIP)
// ============================================================================
function clipHalfPlane(poly, px, py, nx, ny) {
  const out = [];
  if (!poly.length) return out;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = (a[0] - px) * nx + (a[1] - py) * ny;
    const db = (b[0] - px) * nx + (b[1] - py) * ny;
    if (da <= 0) {
      out.push(a);
      if (db > 0) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    } else if (db <= 0) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

function voronoiUret(sites, minX, minY, maxX, maxY) {
  const kutu = [[minX, minY], [maxX, minY], [maxX, maxY], [minX, maxY]];
  return sites.map((s, i) => {
    let poly = kutu;
    for (let j = 0; j < sites.length; j++) {
      if (i === j) continue;
      const o = sites[j];
      const mx = (s[0] + o[0]) / 2, my = (s[1] + o[1]) / 2;
      poly = clipHalfPlane(poly, mx, my, o[0] - s[0], o[1] - s[1]);
      if (poly.length < 3) break;
    }
    return poly;
  });
}

function polyMerkez(poly) {
  let x = 0, y = 0;
  for (const p of poly) { x += p[0]; y += p[1]; }
  return [x / (poly.length || 1), y / (poly.length || 1)];
}

function polyDaralt(poly, oran) {
  const [cx, cy] = polyMerkez(poly);
  return poly.map(([x, y]) => [cx + (x - cx) * oran, cy + (y - cy) * oran]);
}

function polyAlan(poly) {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
}

// Poligonu en uzun eksenine göre özyinelemeli olarak orta çağ bina bloklarına böler
function parselBol(poly, minAlan, rng, out) {
  const alan = polyAlan(poly);
  if (poly.length < 3 || alan < minAlan) {
    if (alan > 95) out.push(polyDaralt(poly, 0.86));
    return;
  }
  // En uzun kenar yönünü bul ve ona dik böl
  let maxLen = 0, bestDx = 1, bestDy = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len > maxLen) { maxLen = len; bestDx = (b[0] - a[0]) / len; bestDy = (b[1] - a[1]) / len; }
  }
  const [cx, cy] = polyMerkez(poly);
  const kay = (rng() - 0.5) * 8;
  const px = cx + bestDx * kay, py = cy + bestDy * kay;
  const p1 = clipHalfPlane(poly, px, py, bestDx, bestDy);
  const p2 = clipHalfPlane(poly, px, py, -bestDx, -bestDy);
  if (p1.length >= 3 && p2.length >= 3) {
    parselBol(p1, minAlan, rng, out);
    parselBol(p2, minAlan, rng, out);
  } else {
    out.push(polyDaralt(poly, 0.86));
  }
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
// 1. KITA & BÖLGE HARİTASI — 2D fBM YÜKSEKLİK HARİTASI + MARCHING SQUARES
// ============================================================================
const BOLGE_ADLARI = ['Kızıl Kıyılar', 'Bozkır Diyarı', 'Kuzey Sınırları', 'Yedi Ada Denizleri', 'Kadim Vadi', 'Demir Dağlar', 'Sisli Boğaz', 'Güneş Takımadası'];
const YERLESIM_ADLARI = ['Kızılkale', 'Sisliman', 'Bozkırhan', 'Demirgeçit', 'Akpınar', 'Kuzgunköy', 'Taşköprü', 'Yelkenli', 'Gölbaşı', 'Sürgün Kulesi', 'Kalkanlı', 'Aktaş'];

export function bolgeUret({ seed = Date.now(), stil = 'parsomen' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cols = 84, rows = 56;
  const sx = (W - 24) / (cols - 1), sy = (H - 24) / (rows - 1);
  const fbmH = fbmOlustur(s);
  const fbmNem = fbmOlustur(s + 9173);
  const fbmWarp = fbmOlustur(s + 3319);

  // Rastgele jeolojik profil: kıyı eğimi veya ada/takımada düşümü (tamamen organik)
  const profil = pick(rng, ['ada', 'kiyiBati', 'kiyiDogu', 'kiyiKuzey', 'takimada', 'icDeniz']);
  const olcek = profil === 'takimada' ? 0.095 : 0.068;
  const offX = rng() * 40, offY = rng() * 40;

  const alan = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => {
    const nx = x / (cols - 1), ny = y / (rows - 1);
    const wx = (fbmWarp(x * 0.04 + offX, y * 0.04 + offY, 2) - 0.5) * 10;
    const wy = (fbmWarp(x * 0.04 + offX + 19, y * 0.04 + offY + 7, 2) - 0.5) * 10;
    let h = fbmH((x + wx) * olcek + offX, (y + wy) * olcek + offY, 4);
    const dx = (nx - 0.5) * 2, dy = (ny - 0.5) * 2;
    const dMerkez = Math.hypot(dx, dy);
    if (profil === 'ada') h -= Math.max(0, dMerkez - 0.35) * 0.52;
    else if (profil === 'takimada') h -= Math.max(0, dMerkez - 0.55) * 0.32 + 0.05;
    else if (profil === 'kiyiBati') h += (0.5 - nx) * 0.45 - Math.max(0, Math.abs(dy) - 0.72) * 0.4;
    else if (profil === 'kiyiDogu') h += (nx - 0.5) * 0.45 - Math.max(0, Math.abs(dy) - 0.72) * 0.4;
    else if (profil === 'kiyiKuzey') h += (0.5 - ny) * 0.48 - Math.max(0, Math.abs(dx) - 0.75) * 0.35;
    else if (profil === 'icDeniz') h += Math.min(0.26, dMerkez * 0.32) - 0.14;
    // Çerçeve kenarlarında su temizliği (icDeniz hariç)
    if (profil !== 'icDeniz' && (x === 0 || y === 0 || x === cols - 1 || y === rows - 1)) h = 0;
    return h;
  }));

  const denizEsik = 0.46;
  const sig2 = marchingSquaresPath(alan, cols, rows, denizEsik - 0.06, 12, 12, sx, sy);
  const sig1 = marchingSquaresPath(alan, cols, rows, denizEsik - 0.025, 12, 12, sx, sy);
  const kiyilar = marchingSquaresPath(alan, cols, rows, denizEsik, 12, 12, sx, sy);
  const yuksek = marchingSquaresPath(alan, cols, rows, 0.62, 12, 12, sx, sy);

  let katman = '';
  for (const p of sig2) katman += `<path d="${polyPath(p, false)}" fill="none" stroke="${st.suKenar}" stroke-width="1.2" opacity="0.28"/>`;
  for (const p of sig1) katman += `<path d="${polyPath(p, false)}" fill="none" stroke="${st.suKenar}" stroke-width="1.6" opacity="0.48"/>`;
  // Kara dolgusu (kapalı kıyı konturları)
  const karaD = kiyilar.map((p) => polyPath(p, true)).join(' ');
  katman += `<path d="${karaD}" fill="${st.zemin}" fill-rule="evenodd" stroke="${st.duvar}" stroke-width="2.1" stroke-linejoin="round"/>`;
  for (const p of yuksek) katman += `<path d="${polyPath(p, false)}" fill="none" stroke="${st.tarama}" stroke-width="0.8" opacity="0.35"/>`;

  // Yükseklik & nem alanına göre gerçekçi dağlar, ormanlar ve yerleşimler
  let ormanlar = '', daglar = '';
  const adaySehir = [];
  for (let y = 4; y < rows - 4; y += 2) {
    for (let x = 4; x < cols - 4; x += 2) {
      const h = alan[y][x];
      if (h < denizEsik + 0.02) continue;
      const px = 12 + x * sx + (rng() - 0.5) * 8;
      const py = 12 + y * sy + (rng() - 0.5) * 8;
      if (px < 36 || px > W - 36 || py < 82 || py > H - 36) continue;
      const nem = fbmNem(x * 0.11 + offX, y * 0.11 + offY, 3);
      if (h > 0.64 && rng() < 0.55) {
        const mw = rInt(rng, 16, 26), mh = rInt(rng, 14, 24);
        daglar += `<polygon points="${px.toFixed(1)},${(py - mh).toFixed(1)} ${(px - mw / 2).toFixed(1)},${py.toFixed(1)} ${(px + mw / 2).toFixed(1)},${py.toFixed(1)}" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="1.15"/>
          <polygon points="${px.toFixed(1)},${(py - mh).toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)} ${(px + mw / 2).toFixed(1)},${py.toFixed(1)}" fill="${st.tarama}" opacity="0.34"/>`;
      } else if (nem > 0.54 && h < 0.61 && rng() < 0.48) {
        ormanlar += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${rInt(rng, 5, 9)}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="0.75" opacity="0.82"/>`;
      } else if (h > denizEsik + 0.03 && h < 0.6) {
        adaySehir.push([px, py, h]);
      }
    }
  }

  // Yerleşimleri birbirinden uzak seç
  const adlar = [...YERLESIM_ADLARI].sort(() => rng() - 0.5);
  const noktalar = [];
  for (const [px, py] of adaySehir.sort(() => rng() - 0.5)) {
    if (noktalar.length >= 6) break;
    if (noktalar.some((n) => Math.hypot(n.x - px, n.y - py) < 125)) continue;
    noktalar.push({ ad: adlar[noktalar.length], x: px, y: py, baskent: noktalar.length === 0 });
  }

  let yollar = '', sehirSvg = '';
  for (let i = 1; i < noktalar.length; i++) {
    const a = noktalar[i - 1], b = noktalar[i];
    const mx = Math.round(((a.x + b.x) / 2 - 12) / sx), my = Math.round(((a.y + b.y) / 2 - 12) / sy);
    const karaMi = (alan[clamp(my, 0, rows - 1)]?.[clamp(mx, 0, cols - 1)] ?? 0) >= denizEsik;
    yollar += `<path d="${jLine(rng, a.x, a.y, b.x, b.y, 18)}" fill="none" stroke="${karaMi ? st.vurgu : st.suKenar}" stroke-width="1.5" stroke-dasharray="${karaMi ? '6 4' : '3 5'}" opacity="0.75"/>`;
  }
  const notlar = [];
  noktalar.forEach((n, i) => {
    sehirSvg += `<g transform="translate(${n.x.toFixed(1)},${n.y.toFixed(1)})">
      <circle r="${n.baskent ? 6.5 : 4.2}" fill="${n.baskent ? st.vurgu : st.duvar}" stroke="${st.zeminIc}" stroke-width="1.5"/>
      <text y="${n.baskent ? -10 : -8}" text-anchor="middle" font-family="Georgia,serif" font-size="${n.baskent ? 13 : 11}" font-weight="700" fill="${st.yazi}" stroke="${st.zemin}" stroke-width="3" paint-order="stroke">${esc(n.ad)}</text>
    </g>`;
    notlar.push({ no: i + 1, metin: `${n.ad}${n.baskent ? ' (Bölge Merkezi)' : ''} — ${pick(rng, ['Ticaret kervanlarının uğrak noktası.', 'Sınır garnizonu ve gözetleme kulesi.', 'Gizemli harabelere en yakın yerleşim.', 'Denizciler ve tüccarlarla dolu liman.', 'Bölgedeki en eski han ve şifacı ocağı.'])}` });
  });

  const baslik = pick(rng, BOLGE_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.su}"/>
    ${katman}${ormanlar}${daglar}${yollar}${sehirSvg}
    ${cerceveSvg(W, H, baslik, `fBM Kıta Haritası · ${noktalar.length} Yerleşim · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 2. ORTA ÇAĞ ŞEHİR — GERÇEK VORONOI MAHALLELERİ + ÖZYİNELEMELİ BİNA BÖLME
// ============================================================================
const SEHIR_ADLARI = ['Demirhisar', 'Akpınar', 'Kızılköprü', 'Gümüşliman', 'Bozkırkale', 'Taşkonak', 'Sisliköy', 'Karaorman Pazarı', 'Yelkenli', 'Tuzlaköy'];
const MAHALLELER = ['Hisar & Kale', 'Büyük Çarşı', 'Zanaatkarlar', 'Tapınak Meydanı', 'Eski Rıhtım', 'Lonca Sokağı', 'Kuzey Kapısı', 'Değirmen Yolu'];

export function sehirUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cx = 500 + rInt(rng, -55, 55), cy = 345 + rInt(rng, -28, 28);
  const nSite = boyut === 'kucuk' ? 28 : boyut === 'buyuk' ? 54 : 40;
  const sehirR = boyut === 'kucuk' ? 165 : boyut === 'buyuk' ? 255 : 210;

  // Voronoi tohumları + 1 Lloyd gevşetme adımı (organik orta çağ mahalle geometrisi)
  let sites = Array.from({ length: nSite }, () => [rInt(rng, 45, W - 45), rInt(rng, 75, H - 45)]);
  sites[0] = [cx, cy];
  let hucreler = voronoiUret(sites, 14, 14, W - 14, H - 14);
  sites = hucreler.map((p) => (p.length >= 3 ? polyMerkez(p) : [cx, cy]));
  hucreler = voronoiUret(sites, 14, 14, W - 14, H - 14);

  // Opsiyonel nehir veya kıyı (tohumla rastgele)
  const suTip = pick(rng, ['nehir', 'kiyi', 'yok']);
  const kiyiX = suTip === 'kiyi' ? (rng() > 0.5 ? 250 : 750) : -1;
  const kiyiSol = kiyiX === 250;
  const nehirY1 = rInt(rng, 80, 560), nehirY2 = rInt(rng, 80, 560);

  // Merkez etrafındaki hücreleri organik şehir içi mahalleler olarak seç
  const icHuc = new Set();
  const fbmS = fbmOlustur(s + 77);
  hucreler.forEach((p, i) => {
    if (p.length < 3) return;
    const [mx, my] = polyMerkez(p);
    if (suTip === 'kiyi' && (kiyiSol ? mx < kiyiX + 25 : mx > kiyiX - 25)) return;
    const esnekR = sehirR * (0.72 + fbmS(mx * 0.008, my * 0.008, 2) * 0.55);
    if (Math.hypot((mx - cx) * 0.9, (my - cy) * 1.1) < esnekR) icHuc.add(i);
  });

  let tarlaSvg = '', suSvg = '', yolSvg = '', binaSvg = '', surSvg = '', etiketSvg = '';

  // Dış Voronoi hücreleri → gerçek düzensiz orta çağ tarlaları!
  hucreler.forEach((p, i) => {
    if (p.length < 3 || icHuc.has(i)) return;
    const [mx] = polyMerkez(p);
    if (suTip === 'kiyi' && (kiyiSol ? mx < kiyiX : mx > kiyiX)) return;
    const d = polyPath(polyDaralt(p, 0.95));
    tarlaSvg += `<path d="${d}" fill="${st.tarla}" stroke="${st.tarama}" stroke-width="0.8" opacity="0.52"/>`;
  });

  // Su katmanı
  if (suTip === 'kiyi') {
    const pts = kiyiSol ? [[12, 12], [kiyiX, 12]] : [[W - 12, 12], [kiyiX, 12]];
    for (let y = 60; y <= H - 12; y += 55) pts.push([kiyiX + (fbmS(y * 0.015, 2.3, 2) - 0.5) * 70, y]);
    pts.push(kiyiSol ? [12, H - 12] : [W - 12, H - 12]);
    suSvg += `<path d="${polyPath(pts)}" fill="${st.su}" stroke="${st.suKenar}" stroke-width="2.2"/>`;
  } else if (suTip === 'nehir') {
    const nd = `M 12,${nehirY1} Q ${cx},${(nehirY1 + nehirY2) / 2 + rInt(rng, -90, 90)} ${W - 12},${nehirY2}`;
    suSvg += `<path d="${nd}" fill="none" stroke="${st.su}" stroke-width="44" stroke-linecap="round" opacity="0.88"/>
      <path d="${nd}" fill="none" stroke="${st.suKenar}" stroke-width="1.4" stroke-dasharray="7 5" opacity="0.55"/>`;
  }

  // Şehir içi Voronoi mahalleleri: sokak boşluğu (daraltma) + özyinelemeli orta çağ bina blokları!
  const kenarSay = new Map();
  const ekKey = (a, b) => {
    const k1 = `${Math.round(a[0])},${Math.round(a[1])}`, k2 = `${Math.round(b[0])},${Math.round(b[1])}`;
    return k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
  };

  const seciliMahalleMerkez = [];
  icHuc.forEach((i) => {
    const p = hucreler[i];
    // Sur sınırını bulmak için kenar sayacı
    for (let k = 0; k < p.length; k++) {
      const a = p[k], b = p[(k + 1) % p.length];
      const key = ekKey(a, b);
      kenarSay.set(key, { a, b, n: (kenarSay.get(key)?.n || 0) + 1 });
    }
    // Mahalle zemini (sokaklar hücre aralarında kendiliğinden oluşur!)
    yolSvg += `<path d="${polyPath(p)}" fill="${st.zeminIc}" stroke="${st.zeminIc}" stroke-width="2"/>`;
    if (i === 0) {
      // Merkez meydan (bina konmaz, küçük anıt/kuyu konur)
      const [mx, my] = polyMerkez(p);
      binaSvg += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="7" fill="${st.vurgu}" stroke="${st.duvar}" stroke-width="1.3"/>`;
      return;
    }
    const bloklar = [];
    parselBol(polyDaralt(p, 0.87), 620, rng, bloklar);
    for (const b of bloklar) {
      binaSvg += `<path d="${polyPath(b)}" transform="translate(2.5,2.5)" fill="${st.duvar}" opacity="0.22"/>
        <path d="${polyPath(b)}" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.1"/>`;
    }
    seciliMahalleMerkez.push(polyMerkez(p));
  });

  // Şehir suru = yalnızca 1 iç hücreye ait olan dış Voronoi kenarları!
  let kuleIdx = 0;
  kenarSay.forEach(({ a, b, n }) => {
    if (n !== 1) return;
    surSvg += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${st.duvar}" stroke-width="4.2" stroke-linecap="round"/>`;
    if (kuleIdx++ % 2 === 0) {
      const kapi = kuleIdx % 6 === 0;
      surSvg += `<circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="${kapi ? 7.2 : 4.8}" fill="${kapi ? st.vurgu : st.duvar}" stroke="${st.zeminIc}" stroke-width="1.3"/>`;
    }
  });

  // Mahalle etiketleri & notlar
  const notlar = [];
  const mahAd = [...MAHALLELER].sort(() => rng() - 0.5).slice(0, 5);
  seciliMahalleMerkez.sort(() => rng() - 0.5).slice(0, 5).forEach(([tx, ty], i) => {
    const ad = mahAd[i];
    etiketSvg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="${st.yazi}" stroke="${st.zemin}" stroke-width="3" paint-order="stroke">${esc(ad)}</text>`;
    notlar.push({ no: i + 1, metin: `${ad} — ${pick(rng, ['Yoğun ticaret ve dedikodu merkezi.', 'Gece devriyelerinin sıklaştığı bölge.', 'Eski lonca binaları ve gizli geçitler.', 'Maceracıların uğradığı hanlar ve demirciler.', 'Soyluların konakları ve yüksek taş duvarlar.'])}` });
  });

  const baslik = pick(rng, SEHIR_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${tarlaSvg}${suSvg}${yolSvg}${binaSvg}${surSvg}${etiketSvg}
    ${cerceveSvg(W, H, baslik, `Voronoi Şehir Planı · ${icHuc.size} Mahalle · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 3. KÖY HARİTASI — VORONOI TARLALARI + YOL AĞI KENARI SEYREK EVLER
// ============================================================================
const KOY_ADLARI = ['Söğütlü', 'Değirmenköy', 'Akdere', 'Çamlıbel', 'Kızılbayır', 'Taşpınar', 'Gölcük', 'Yelkovan', 'Bozhöyük', 'Kuzuköy'];

export function koyUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cx = 500 + rInt(rng, -80, 80), cy = 340 + rInt(rng, -50, 50);

  // Voronoi tabanlı organik kırsal tarlalar
  const sites = Array.from({ length: 24 }, () => [rInt(rng, 40, W - 40), rInt(rng, 70, H - 40)]);
  let tarlalar = voronoiUret(sites, 14, 14, W - 14, H - 14);
  tarlalar = voronoiUret(tarlalar.map((p) => (p.length >= 3 ? polyMerkez(p) : [cx, cy])), 14, 14, W - 14, H - 14);

  let tarlaSvg = '', suSvg = '', yolSvg = '', binaSvg = '', agacSvg = '', detaySvg = '';
  tarlalar.forEach((p) => {
    if (p.length < 3 || rng() < 0.35) return;
    const [mx, my] = polyMerkez(p);
    if (Math.hypot(mx - cx, my - cy) < 95) return;
    const dar = polyDaralt(p, 0.9);
    tarlaSvg += `<path d="${polyPath(dar)}" fill="${st.tarla}" stroke="${st.tarama}" stroke-width="0.9" stroke-dasharray="4 2" opacity="0.68"/>`;
  });

  // Kıvrımlı dere (fBM tabanlı)
  if (rng() < 0.7) {
    const sy1 = rInt(rng, 60, 580), sy2 = rInt(rng, 60, 580);
    const d = `M 14,${sy1} Q ${cx + rInt(rng, -120, 120)},${cy + rInt(rng, -110, 110)} ${W - 14},${sy2}`;
    suSvg += `<path d="${d}" fill="none" stroke="${st.su}" stroke-width="26" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${st.suKenar}" stroke-width="1.2" stroke-dasharray="6 4" opacity="0.6"/>`;
  }

  // Kıvrımlı köy yolları (2-4 kol, tamamen farklı açılar)
  const kolSay = rInt(rng, 2, 4);
  const yolNoktalar = [];
  for (let k = 0; k < kolSay; k++) {
    const a = (k / kolSay) * Math.PI * 2 + (rng() - 0.5) * 0.7;
    const ex = clamp(cx + Math.cos(a) * 560, 16, W - 16), ey = clamp(cy + Math.sin(a) * 420, 16, H - 16);
    const mx = (cx + ex) / 2 + (rng() - 0.5) * 140, my = (cy + ey) / 2 + (rng() - 0.5) * 110;
    const d = `M ${cx},${cy} Q ${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
    yolSvg += `<path d="${d}" fill="none" stroke="${st.zeminIc}" stroke-width="14" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${st.tarama}" stroke-width="1.1" stroke-dasharray="7 5" opacity="0.5"/>`;
    for (let t = 0.14; t <= 0.85; t += 0.1) {
      const it = 1 - t;
      const px = it * it * cx + 2 * it * t * mx + t * t * ex;
      const py = it * it * cy + 2 * it * t * my + t * t * ey;
      const ang = Math.atan2(2 * it * (my - cy) + 2 * t * (ey - my), 2 * it * (mx - cx) + 2 * t * (ex - mx));
      yolNoktalar.push([px, py, ang]);
    }
  }

  // Yol kenarına seyrek çiftlik evleri
  const evSay = boyut === 'kucuk' ? 14 : boyut === 'buyuk' ? 30 : 22;
  const yerlesik = [];
  for (let i = 0; i < evSay * 2 && yerlesik.length < evSay; i++) {
    const [px, py, ang] = pick(rng, yolNoktalar);
    const yan = (rng() > 0.5 ? 1 : -1) * (20 + rng() * 30);
    const bx = clamp(px - Math.sin(ang) * yan, 45, W - 45), by = clamp(py + Math.cos(ang) * yan, 85, H - 45);
    if (yerlesik.some(([x, y]) => Math.hypot(x - bx, y - by) < 30)) continue;
    yerlesik.push([bx, by]);
    const bw = rInt(rng, 16, 30), bh = rInt(rng, 12, 20), rot = Math.round((ang * 180) / Math.PI + (rng() - 0.5) * 16);
    binaSvg += `<g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${rot})">
      <rect x="${-bw / 2 + 2.8}" y="${-bh / 2 + 2.8}" width="${bw}" height="${bh}" fill="${st.duvar}" opacity="0.22"/>
      <rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.25"/>
      <line x1="${-bw / 2}" y1="0" x2="${bw / 2}" y2="0" stroke="${st.duvar}" stroke-width="0.7" opacity="0.5"/>
    </g>`;
  }

  // fBM ağaç kümeleri
  const fbmA = fbmOlustur(s + 511);
  for (let i = 0; i < 65; i++) {
    const tx = rInt(rng, 32, W - 32), ty = rInt(rng, 82, H - 32);
    if (fbmA(tx * 0.012, ty * 0.012, 3) < 0.52) continue;
    if (Math.hypot(tx - cx, ty - cy) < 55 || yerlesik.some(([x, y]) => Math.hypot(x - tx, y - ty) < 28)) continue;
    const r = rInt(rng, 7, 13);
    agacSvg += `<circle cx="${tx + 2.5}" cy="${ty + 2.5}" r="${r}" fill="${st.duvar}" opacity="0.18"/>
      <circle cx="${tx}" cy="${ty}" r="${r}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="0.95" opacity="0.88"/>`;
  }

  detaySvg += `<circle cx="${cx}" cy="${cy}" r="20" fill="${st.zeminIc}" stroke="${st.tarama}" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="${cx}" cy="${cy}" r="5.5" fill="${st.su}" stroke="${st.duvar}" stroke-width="1.5"/>`;

  const notlar = [];
  const noktalar = [
    [cx, cy, 'Köy Meydanı & Kuyu — Haberlerin ve söylentilerin toplandığı merkez.'],
    [yerlesik[0]?.[0] || cx + 90, yerlesik[0]?.[1] || cy - 60, 'Köy Hanı — Sıcak çorba, ucuz şarap ve gece yatacak samanlık.'],
    [yerlesik[Math.floor(yerlesik.length / 2)]?.[0] || cx - 100, yerlesik[Math.floor(yerlesik.length / 2)]?.[1] || cy + 70, 'Demirci & Marangoz — At nalı, araba tamiri ve basit silah onarımı.'],
    [yerlesik[yerlesik.length - 1]?.[0] || cx + 130, yerlesik[yerlesik.length - 1]?.[1] || cy + 90, 'Eski Değirmen / Şapel — Köy sınırında ıssız, gece garip seslerin geldiği yapı.'],
  ];
  noktalar.forEach(([nx, ny, metin], i) => {
    detaySvg += `<g transform="translate(${nx.toFixed(1)},${ny.toFixed(1)})"><circle r="10" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.5"/><text y="3.5" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="${st.vurgu}">${i + 1}</text></g>`;
    notlar.push({ no: i + 1, metin });
  });

  const baslik = pick(rng, KOY_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${tarlaSvg}${suSvg}${yolSvg}${binaSvg}${agacSvg}${detaySvg}
    ${cerceveSvg(W, H, baslik, `Kırsal Köy Planı · ${yerlesik.length} Yapı · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 4. MAĞARA & ORMAN AÇIKLIĞI — 2D fBM + DOMAIN WARPING + MARCHING SQUARES
// ============================================================================
export function magaraUret({ seed = Date.now(), stil = 'parsomen', gorunum = 'magara' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cols = 72, rows = 48;
  const sx = (W - 36) / (cols - 1), sy = (H - 36) / (rows - 1);
  const ormanMi = gorunum === 'orman';

  const fbm = fbmOlustur(s);
  const warp = fbmOlustur(s + 4099);
  const fbmSu = fbmOlustur(s + 8191);
  const offX = rng() * 50, offY = rng() * 50;
  const mod = pick(rng, ['tunel', 'galeri', 'aciklik']);

  const alan = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => {
    if (x <= 1 || y <= 1 || x >= cols - 2 || y >= rows - 2) return 0;
    const wx = (warp(x * 0.08 + offX, y * 0.08 + offY, 2) - 0.5) * 14;
    const wy = (warp(x * 0.08 + offX + 11, y * 0.08 + offY + 5, 2) - 0.5) * 14;
    const n = fbm((x + wx) * 0.11 + offX, (y + wy) * 0.11 + offY, 3);
    const nx = (x / (cols - 1) - 0.5) * 2, ny = (y / (rows - 1) - 0.5) * 2;
    const dist = Math.hypot(nx, ny);
    if (mod === 'tunel') return (1 - Math.abs(n - 0.5) * 3.8) - Math.max(0, dist - 0.72) * 0.6;
    if (mod === 'galeri') return n - Math.max(0, dist - 0.58) * 0.55;
    return n + 0.08 - dist * 0.36;
  }));

  const esik = mod === 'tunel' ? 0.52 : 0.47;
  const duvarKontur = marchingSquaresPath(alan, cols, rows, esik, 18, 18, sx, sy);
  const disKontur = marchingSquaresPath(alan, cols, rows, esik - 0.08, 18, 18, sx, sy);
  const acikD = duvarKontur.map((p) => polyPath(p, true)).join(' ');

  let arka = '', kenar = '', detay = '';
  const acikNoktalar = [];
  for (let y = 4; y < rows - 4; y += 2) {
    for (let x = 4; x < cols - 4; x += 2) {
      const px = 18 + x * sx, py = 18 + y * sy;
      if (alan[y][x] >= esik) {
        if (px > 50 && px < W - 50 && py > 90 && py < H - 50) acikNoktalar.push([px, py]);
        if (!ormanMi && rng() < 0.08) detay += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(1.3 + rng() * 2).toFixed(1)}" fill="${st.tarama}" opacity="0.5"/>`;
      } else if (ormanMi && alan[y][x] >= esik - 0.22) {
        // Orman açıklığında sınır etrafına yoğun ağaç tepeleri
        const r = 11 + rng() * 10;
        const tx = px + (rng() - 0.5) * 10, ty = py + (rng() - 0.5) * 10;
        kenar += `<circle cx="${(tx + 3).toFixed(1)}" cy="${(ty + 3).toFixed(1)}" r="${r.toFixed(1)}" fill="${st.duvar}" opacity="0.22"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${r.toFixed(1)}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="1.15"/>`;
      } else if (!ormanMi && alan[y][x] >= esik - 0.14) {
        // Mağarada Dyson tarama çizgileri
        const a = ((x * 5 + y * 9) % 4) * (Math.PI / 4);
        const c = Math.cos(a) * 8, sn = Math.sin(a) * 8;
        arka += `<path d="${jLine(rng, px - c, py - sn, px + c, py + sn, 0.7)}" stroke="${st.tarama}" stroke-width="0.95" opacity="0.55"/>`;
      }
    }
  }

  // Su birikintisi (2. fBM katmanı)
  const suAlan = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => (alan[y][x] >= esik + 0.04 ? fbmSu(x * 0.12 + offX, y * 0.12 + offY, 3) : 0)));
  const suKontur = marchingSquaresPath(suAlan, cols, rows, 0.62, 18, 18, sx, sy);
  for (const p of suKontur) detay += `<path d="${polyPath(p, true)}" fill="${st.su}" stroke="${st.suKenar}" stroke-width="1.3" opacity="0.78"/>`;

  // Numaralı GM noktaları
  const notlar = [];
  const metinler = ormanMi
    ? ['Patika Girişi — Çamurda yeni at nalı ve tekerlek izleri.', 'Orman Göleti — Berrak kaynak suyu; kenarında eski taş anıt.', 'Kamp Açıklığı — Sönmüş ateş çukuru, kesilmiş kütükler ve pusu noktası.', 'Yaşlı Meşe & Harabe — Sarmaşık kaplı sunak taşı; gece ışık sızar.']
    : ['Mağara Ağzı — Nemli kayalar, yarasa sesleri ve sönmüş kamp ateşi.', 'Yeraltı Suyu — Berrak soğuk gölet; derinlikte parlayan eski silahlar.', 'Sarkıt Galerisi — Yankılı dar geçit; gizlenen yaratıklar için pusu alanı.', 'Derin İn — Kemik yığınları ve mağaranın asıl sahibinin yuvası.'];

  const secili = [];
  for (const pt of acikNoktalar.sort(() => rng() - 0.5)) {
    if (secili.length >= 4) break;
    if (secili.some(([x, y]) => Math.hypot(x - pt[0], y - pt[1]) < 150)) continue;
    secili.push(pt);
  }
  if (ormanMi && secili.length >= 2) {
    detay += `<path d="${polyPath(secili, false)}" fill="none" stroke="${st.tarla}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
      <path d="${polyPath(secili, false)}" fill="none" stroke="${st.tarama}" stroke-width="1.1" stroke-dasharray="5 5" opacity="0.55"/>`;
  }
  secili.forEach(([px, py], i) => {
    detay += `<g transform="translate(${px.toFixed(1)},${py.toFixed(1)})"><circle r="10.5" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.5"/><text y="3.8" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="${st.vurgu}">${i + 1}</text></g>`;
    notlar.push({ no: i + 1, metin: metinler[i] });
  });

  const disCizgi = !ormanMi ? disKontur.map((p) => `<path d="${polyPath(p, false)}" fill="none" stroke="${st.tarama}" stroke-width="0.9" opacity="0.35"/>`).join('') : '';
  const baslik = pick(rng, ormanMi
    ? ['Sisli Açıklık', 'Kurtlu Koruluk', 'Yeşil Vadi', 'Cadı Ormanı', 'Geyik Pınarı']
    : ['Karanlık İn', 'Yankılı Mağara', 'Buzlu Galeri', 'Gölge Oyuğu', 'Yılanlı Mağara', 'Dipsiz Yarık']);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${ormanMi ? st.orman : st.zemin}"/>
    ${arka}${disCizgi}
    <path d="${acikD}" fill="${st.zeminIc}" fill-rule="evenodd" stroke="${ormanMi ? st.tarama : st.duvar}" stroke-width="${ormanMi ? 1.5 : 3}" stroke-linejoin="round"/>
    ${detay}${kenar}
    ${cerceveSvg(W, H, baslik, `${ormanMi ? 'Orman Açıklığı' : 'Organik Mağara'} · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ============================================================================
// 5. EL ÇİZİMİ ZİNDAN — BSP + SİMETRİK / ROTUNDA / NEHİRLİ ZİNDAN MOTORU
// ============================================================================
const ZINDAN_ADLARI = ['Karanlık Mahzen', 'Unutulmuş Tapınak', 'Demirhisar Zindanı', 'Kızıl Taş Mezarlığı', 'Gölge Kuyusu', 'Eski Lonca Sığınağı', 'Buzlu Kaya İnleri', 'Ağlayan Şövalye Türbesi'];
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
  const W = 1000, H = 660, cols = 40, rows = 26, cell = 22;
  const ox = Math.floor((W - cols * cell) / 2), oy = Math.floor((H - rows * cell) / 2) + 12;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  const odalar = [], sutunlar = [], kopruler = [];

  const arketip = pick(rng, ['tapinak', 'rotunda', 'labirent', 'kale', 'nehirli']);
  const arketipAd = { tapinak: 'Simetrik Tapınak', rotunda: 'Dairesel Rotunda', labirent: 'Dar Labirent', kale: 'Hisar Salonu', nehirli: 'Yeraltı Nehirli' }[arketip];
  const hedef = boyut === 'kucuk' ? 6 : boyut === 'buyuk' ? 11 : 8;

  const kaz = (x0, y0, w, h, val = 1) => {
    for (let y = Math.max(2, y0); y < Math.min(rows - 2, y0 + h); y++)
      for (let x = Math.max(2, x0); x < Math.min(cols - 2, x0 + w); x++) grid[y][x] = val;
  };
  const kazDaire = (cx, cy, r, val = 1) => {
    for (let y = Math.max(2, Math.floor(cy - r)); y <= Math.min(rows - 3, Math.ceil(cy + r)); y++)
      for (let x = Math.max(2, Math.floor(cx - r)); x <= Math.min(cols - 3, Math.ceil(cx + r)); x++)
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) grid[y][x] = val;
  };
  const bagla = (a, b, genis = 1) => {
    let x1 = Math.floor(a.x + a.w / 2), y1 = Math.floor(a.y + a.h / 2);
    const x2 = Math.floor(b.x + b.w / 2), y2 = Math.floor(b.y + b.h / 2);
    const ciz = (x, y) => {
      for (let dy = 0; dy < genis; dy++) for (let dx = 0; dx < genis; dx++) {
        const nx = clamp(x + dx, 2, cols - 3), ny = clamp(y + dy, 2, rows - 3);
        if (grid[ny][nx] === 2) kopruler.push([nx, ny]);
        grid[ny][nx] = 1;
      }
    };
    if (rng() > 0.5) {
      while (x1 !== x2) { ciz(x1, y1); x1 += x1 < x2 ? 1 : -1; }
      while (y1 !== y2) { ciz(x1, y1); y1 += y1 < y2 ? 1 : -1; }
    } else {
      while (y1 !== y2) { ciz(x1, y1); y1 += y1 < y2 ? 1 : -1; }
      while (x1 !== x2) { ciz(x1, y1); x1 += x1 < x2 ? 1 : -1; }
    }
    ciz(x2, y2);
  };

  if (arketip === 'tapinak') {
    const mid = Math.floor(cols / 2);
    kaz(mid - 3, 6, 6, 14); odalar.push({ x: mid - 3, y: 10, w: 6, h: 6 });
    for (let py = 8; py < 19; py += 3) sutunlar.push([mid - 2, py], [mid + 1, py]);
    kazDaire(mid, 5, 3.6); odalar.push({ x: mid - 3, y: 2, w: 6, h: 4 });
    kaz(mid - 2, rows - 6, 4, 4); odalar.push({ x: mid - 2, y: rows - 6, w: 4, h: 4 });
    for (let k = 0; k < (boyut === 'kucuk' ? 2 : 3); k++) {
      const kw = rInt(rng, 4, 6), kh = rInt(rng, 3, 5), ky = 5 + k * 6, dist = rInt(rng, 6, 11);
      const lx = Math.max(2, mid - dist - kw), rx = Math.min(cols - 2 - kw, mid + dist);
      kaz(lx, ky, kw, kh); kaz(rx, ky, kw, kh);
      const lo = { x: lx, y: ky, w: kw, h: kh }, ro = { x: rx, y: ky, w: kw, h: kh };
      odalar.push(lo, ro);
      bagla(lo, { x: mid - 1, y: ky + 1, w: 2, h: 2 }); bagla(ro, { x: mid - 1, y: ky + 1, w: 2, h: 2 });
    }
  } else if (arketip === 'rotunda') {
    const cx = Math.floor(cols / 2) + rInt(rng, -3, 3), cy = Math.floor(rows / 2) + rInt(rng, -2, 2);
    const rad = boyut === 'kucuk' ? 4.4 : 5.4;
    kazDaire(cx, cy, rad); odalar.push({ x: cx - 3, y: cy - 3, w: 6, h: 6 });
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; sutunlar.push([Math.round(cx + Math.cos(a) * (rad - 1.8)), Math.round(cy + Math.sin(a) * (rad - 1.8))]); }
    const kolSay = Math.max(4, hedef - 2);
    for (let i = 0; i < kolSay; i++) {
      const a = (i / kolSay) * Math.PI * 2 + (rng() - 0.5) * 0.35, d = rInt(rng, 9, 13);
      const rw = rInt(rng, 4, 6), rh = rInt(rng, 3, 5);
      const rx = clamp(Math.round(cx + Math.cos(a) * d - rw / 2), 2, cols - rw - 3);
      const ry = clamp(Math.round(cy + Math.sin(a) * (d * 0.72) - rh / 2), 2, rows - rh - 3);
      if (i % 3 === 0) kazDaire(rx + rw / 2, ry + rh / 2, Math.min(rw, rh) * 0.6); else kaz(rx, ry, rw, rh);
      const o = { x: rx, y: ry, w: rw, h: rh }; odalar.push(o); bagla(odalar[0], o);
    }
  } else if (arketip === 'nehirli') {
    const dikey = rng() > 0.4;
    for (let i = 0; i < (dikey ? rows : cols); i++) {
      const off = Math.round(Math.sin(i * 0.25) * 3);
      for (let t = -1; t <= 1; t++) {
        if (dikey) grid[i][clamp(Math.floor(cols / 2) + off + t, 3, cols - 4)] = 2;
        else grid[clamp(Math.floor(rows / 2) + off + t, 3, rows - 4)][i] = 2;
      }
    }
    let den = 0;
    while (odalar.length < hedef && den < 220) {
      den++;
      const sol = odalar.length % 2 === 0, w = rInt(rng, 4, 6), h = rInt(rng, 3, 5);
      const x = dikey ? (sol ? rInt(rng, 2, 13) : rInt(rng, 23, cols - w - 3)) : rInt(rng, 3, cols - w - 4);
      const y = dikey ? rInt(rng, 2, rows - h - 3) : (sol ? rInt(rng, 2, 8) : rInt(rng, 15, rows - h - 3));
      if (!odalar.some((o) => x < o.x + o.w + 1 && x + w + 1 > o.x && y < o.y + o.h + 1 && y + h + 1 > o.y)) { kaz(x, y, w, h); odalar.push({ x, y, w, h }); }
    }
    for (let i = 1; i < odalar.length; i++) bagla(odalar[i - 1], odalar[i], 1);
    if (odalar.length > 3) bagla(odalar[0], odalar[odalar.length - 1], 1);
  } else {
    const genis = arketip === 'kale' ? 2 : 1;
    const sayi = arketip === 'labirent' ? hedef + 3 : hedef;
    let den = 0;
    while (odalar.length < sayi && den < 240) {
      den++;
      const w = rInt(rng, arketip === 'kale' ? 5 : 3, arketip === 'kale' ? 8 : 5);
      const h = rInt(rng, arketip === 'kale' ? 4 : 3, arketip === 'kale' ? 6 : 4);
      const x = rInt(rng, 2, cols - w - 3), y = rInt(rng, 2, rows - h - 3);
      if (!odalar.some((o) => x < o.x + o.w + 1 && x + w + 1 > o.x && y < o.y + o.h + 1 && y + h + 1 > o.y)) {
        kaz(x, y, w, h);
        if (arketip === 'kale' && w >= 6 && h >= 5) sutunlar.push([x + 1, y + 1], [x + w - 2, y + 1], [x + 1, y + h - 2], [x + w - 2, y + h - 2]);
        odalar.push({ x, y, w, h });
      }
    }
    odalar.sort((a, b) => a.x - b.x || a.y - b.y);
    for (let i = 1; i < odalar.length; i++) bagla(odalar[i - 1], odalar[i], genis);
    if (odalar.length > 3) bagla(odalar[0], odalar[odalar.length - 1], genis);
  }

  let tarama = '', zeminler = '', duvarlar = '', icIzgara = '', suKatman = '', detay = '', etiketler = '';
  for (let y = 1; y < rows - 1; y++) for (let x = 1; x < cols - 1; x++) {
    if (grid[y][x] !== 0) continue;
    let komsu = false;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (grid[y + dy][x + dx] !== 0) komsu = true;
    if (!komsu) continue;
    const px = ox + x * cell + cell / 2, py = oy + y * cell + cell / 2;
    const aci = ((x * 7 + y * 13) % 4) * (Math.PI / 4) + (rng() - 0.5) * 0.25;
    const cos = Math.cos(aci), sin = Math.sin(aci);
    for (let k = -1; k <= 1; k++) {
      const bx = px - sin * k * 4.8, by = py + cos * k * 4.8, len = 6.5 + rng() * 3;
      tarama += `<path d="${jLine(rng, bx - cos * len, by - sin * len, bx + cos * len, by + sin * len, 0.45)}" stroke="${st.tarama}" stroke-width="0.9" opacity="0.6"/>`;
    }
  }
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const v = grid[y][x]; if (v === 0) continue;
    const px = ox + x * cell, py = oy + y * cell;
    if (v === 2) { suKatman += `<rect x="${px}" y="${py}" width="${cell + 0.5}" height="${cell + 0.5}" fill="${st.su}" opacity="0.82"/>`; continue; }
    zeminler += `<rect x="${px}" y="${py}" width="${cell}" height="${cell}" fill="${st.zeminIc}"/>`;
    icIzgara += `<rect x="${px}" y="${py}" width="${cell}" height="${cell}" fill="none" stroke="${st.tarama}" stroke-width="0.4" opacity="0.26"/>`;
    if (grid[y - 1]?.[x] === 0) duvarlar += `<path d="${jLine(rng, px, py, px + cell, py, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
    if (grid[y + 1]?.[x] === 0) duvarlar += `<path d="${jLine(rng, px, py + cell, px + cell, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
    if (grid[y]?.[x - 1] === 0) duvarlar += `<path d="${jLine(rng, px, py, px, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
    if (grid[y]?.[x + 1] === 0) duvarlar += `<path d="${jLine(rng, px + cell, py, px + cell, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
  }
  for (const [sx, sy] of sutunlar) if (grid[sy]?.[sx] === 1) detay += `<circle cx="${ox + sx * cell + cell / 2}" cy="${oy + sy * cell + cell / 2}" r="4.5" fill="${st.duvar}" opacity="0.85"/>`;
  for (const [kx, ky] of kopruler) detay += `<rect x="${ox + kx * cell + 2}" y="${oy + ky * cell + 2}" width="${cell - 4}" height="${cell - 4}" fill="none" stroke="${st.vurgu}" stroke-width="1.2" stroke-dasharray="3 2"/>`;

  const notlar = [];
  const gosterOdalar = odalar.slice(0, 10);
  gosterOdalar.forEach((o, i) => {
    const px = ox + (o.x + o.w / 2) * cell, py = oy + (o.y + o.h / 2) * cell;
    notlar.push({ no: i + 1, metin: i === 0 ? ODA_NOTLARI[0] : i === gosterOdalar.length - 1 ? ODA_NOTLARI[7] : ODA_NOTLARI[(i + (s % 7)) % ODA_NOTLARI.length] });
    etiketler += `<g transform="translate(${px.toFixed(1)},${py.toFixed(1)})"><circle r="10.5" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.5"/><text y="3.8" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="${st.vurgu}">${i + 1}</text></g>`;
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
// 6. BİNA & KONAK KROKİSİ — ÇOK KANATLI POLYOMINO + ÖZYİNELEMELİ ODALAR
// ============================================================================
const BINA_ADLARI = ['Kızıl Han', 'Soylular Konağı', 'Eski Lonca Evi', 'Taş Gözetleme Kulesi', 'Tüccar Malikhanesi', 'Büyücü Çalışma Evi', 'Yol Üstü Taverna'];
const ODA_TIPLERI_ZEMIN = ['Büyük Salon', 'Mutfak', 'Kiler', 'Giriş Holü', 'Han Salonu', 'Atölye', 'Yemek Odası', 'Depo'];
const ODA_TIPLERI_UST = ['Ana Yatak Odası', 'Misafir Odası', 'Çalışma Odası', 'Kütüphane', 'Balkonlu Oda', 'Hizmetli Odası', 'Sandık Odası'];
const ODA_TIPLERI_BODRUM = ['Şarap Mahzeni', 'Gizli Kasa', 'Kömürlük', 'Eski Tünel', 'Zindan Hücresi', 'Depo'];

export function binaUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta', kat = 'zemin', esya = true } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s + (kat === 'ust' ? 101 : kat === 'bodrum' ? 202 : 0));
  const rngSekil = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;

  // Rastgele çok-kanatlı bina silueti (5×3 ızgarada bağlantılı polyomino büyümesi)
  const bCols = 5, bRows = 3;
  const hucreW = boyut === 'kucuk' ? 115 : boyut === 'buyuk' ? 150 : 132;
  const hucreH = boyut === 'kucuk' ? 115 : boyut === 'buyuk' ? 145 : 130;
  const bx0 = Math.round((W - bCols * hucreW) / 2), by0 = Math.round((H - bRows * hucreH) / 2) + 22;
  const bloklar = new Set(['2,1']);
  const hedefBlok = boyut === 'kucuk' ? rInt(rngSekil, 4, 6) : boyut === 'buyuk' ? rInt(rngSekil, 8, 12) : rInt(rngSekil, 6, 9);
  while (bloklar.size < hedefBlok) {
    const [gx, gy] = pick(rngSekil, [...bloklar]).split(',').map(Number);
    const [dx, dy] = pick(rngSekil, [[1, 0], [-1, 0], [0, 1], [0, -1]]);
    const nx = gx + dx, ny = gy + dy;
    if (nx >= 0 && nx < bCols && ny >= 0 && ny < bRows) bloklar.add(`${nx},${ny}`);
  }

  const odalar = [...bloklar].map((k) => {
    const [gx, gy] = k.split(',').map(Number);
    return { x: bx0 + gx * hucreW, y: by0 + gy * hucreH, w: hucreW, h: hucreH };
  });

  const adHavuz = kat === 'ust' ? ODA_TIPLERI_UST : kat === 'bodrum' ? ODA_TIPLERI_BODRUM : ODA_TIPLERI_ZEMIN;
  const katAd = { zemin: 'Zemin Kat', ust: 'Üst Kat', bodrum: 'Bodrum' }[kat] || 'Zemin Kat';
  let golgeSvg = '', zeminSvg = '', izgaraSvg = '', esyaSvg = '', duvarSvg = '', kapiSvg = '', etiketSvg = '';
  const notlar = [];

  odalar.forEach((o, i) => {
    const ad = adHavuz[(i + (s % adHavuz.length)) % adHavuz.length];
    o.ad = ad;
    golgeSvg += `<rect x="${o.x + 7}" y="${o.y + 7}" width="${o.w}" height="${o.h}" fill="${st.duvar}" opacity="0.16"/>`;
    zeminSvg += `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="${st.zeminIc}"/>`;
    for (let x = o.x + 26; x < o.x + o.w; x += 26) izgaraSvg += `<line x1="${x}" y1="${o.y}" x2="${x}" y2="${o.y + o.h}" stroke="${st.tarama}" stroke-width="0.4" opacity="0.22"/>`;
    for (let y = o.y + 26; y < o.y + o.h; y += 26) izgaraSvg += `<line x1="${o.x}" y1="${y}" x2="${o.x + o.w}" y2="${y}" stroke="${st.tarama}" stroke-width="0.4" opacity="0.22"/>`;
    duvarSvg += `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="none" stroke="${st.duvar}" stroke-width="5"/>`;

    if (esya) {
      const mx = o.x + o.w / 2, my = o.y + o.h / 2;
      if (/Salon|Yemek/.test(ad)) {
        esyaSvg += `<rect x="${mx - 28}" y="${my - 12}" width="56" height="24" rx="2" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.15"/>`;
      } else if (/Yatak|Misafir|Hizmetli/.test(ad)) {
        esyaSvg += `<rect x="${o.x + 14}" y="${o.y + 14}" width="28" height="42" rx="2" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.15"/>
          <rect x="${o.x + 17}" y="${o.y + 17}" width="22" height="9" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="0.8"/>`;
      } else if (/Kiler|Depo|Mahzen|Kömür/.test(ad)) {
        for (let k = 0; k < 3; k++) esyaSvg += `<circle cx="${o.x + 20 + k * 18}" cy="${o.y + 20}" r="7" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.1"/>`;
      } else {
        esyaSvg += `<rect x="${o.x + 14}" y="${o.y + 14}" width="32" height="16" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1"/>`;
      }
      if (i === 0) {
        const sx = o.x + o.w - 36, sy = o.y + 12;
        esyaSvg += `<rect x="${sx}" y="${sy}" width="24" height="38" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="1.2"/>`;
        for (let stp = 6; stp < 36; stp += 6) esyaSvg += `<line x1="${sx}" y1="${sy + stp}" x2="${sx + 24}" y2="${sy + stp}" stroke="${st.duvar}" stroke-width="0.85"/>`;
      }
    }
    etiketSvg += `<text x="${(o.x + o.w / 2).toFixed(1)}" y="${(o.y + o.h - 10).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="${st.yazi}" opacity="0.88">${i + 1}. ${esc(ad)}</text>`;
    notlar.push({ no: i + 1, metin: `${ad} (${katAd}) — ${pick(rng, ['Kilitli sandık veya gizli bölme bulunabilir (Araştırma DC 13).', 'Pencereden dış cadde rahatça gözetlenebilir.', 'Ahşap döşeme gıcırdıyor; gizlilik zarlarında dezavantaj.', 'Şömine/ocak sıcak; içeride yakın zamanda biri bulunmuş.', 'Masada yarım bırakılmış mektup ve mühür mumu duruyor.'])}` });
  });

  // Komşu odalar arasına açılır kapı yayları
  for (let i = 0; i < odalar.length; i++) for (let j = i + 1; j < odalar.length; j++) {
    const a = odalar[i], b = odalar[j];
    if (Math.abs(a.x + a.w - b.x) < 2 && Math.abs(a.y - b.y) < 2) {
      const wx = a.x + a.w, dy = a.y + a.h / 2;
      kapiSvg += `<line x1="${wx}" y1="${dy - 11}" x2="${wx}" y2="${dy + 11}" stroke="${st.zeminIc}" stroke-width="7"/>
        <path d="M ${wx},${dy - 11} A 20,20 0 0 1 ${wx + 18},${dy + 9}" fill="none" stroke="${st.vurgu}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    } else if (Math.abs(a.y + a.h - b.y) < 2 && Math.abs(a.x - b.x) < 2) {
      const wy = a.y + a.h, dx = a.x + a.w / 2;
      kapiSvg += `<line x1="${dx - 11}" y1="${wy}" x2="${dx + 11}" y2="${wy}" stroke="${st.zeminIc}" stroke-width="7"/>
        <path d="M ${dx - 11},${wy} A 20,20 0 0 0 ${dx + 9},${wy + 18}" fill="none" stroke="${st.vurgu}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    }
  }

  const baslik = pick(rngSekil, BINA_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${golgeSvg}${zeminSvg}${izgaraSvg}${esyaSvg}${duvarSvg}${kapiSvg}${etiketSvg}
    ${cerceveSvg(W, H, baslik, `Çok Kanatlı Plan · ${katAd} · ${odalar.length} Oda · #${s}`, st)}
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
