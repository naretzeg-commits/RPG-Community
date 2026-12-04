// Ortak prosedürel kartografi çekirdeği:
// PRNG, 2D fBM, Marching Squares, Voronoi (Sutherland-Hodgman), Parsel Bölme ve SVG çerçeve.

export const STILLER = {
  parsomen: { ad: 'Parşömen & Mürekkep', zemin: '#f4ecd8', duvar: '#2b231b', zeminIc: '#fbf6e9', su: '#b7cde0', suKenar: '#5c7c99', tarama: '#5c4d3c', vurgu: '#9e2a2b', yazi: '#241c15', cati: '#cbb998', orman: '#7c9473', tarla: '#e6dbb9' },
  blueprint: { ad: 'Mavi Baskı (Blueprint)', zemin: '#13315c', duvar: '#eef4ed', zeminIc: '#1c447a', su: '#0b2545', suKenar: '#8da9c4', tarama: '#6d94c5', vurgu: '#ffd166', yazi: '#eef4ed', cati: '#28568f', orman: '#276678', tarla: '#193b6b' },
  karanlik: { ad: 'Karanlık Zindan', zemin: '#141316', duvar: '#e5dfd5', zeminIc: '#222026', su: '#1c3547', suKenar: '#4b86a8', tarama: '#524d5c', vurgu: '#e4002b', yazi: '#f1efec', cati: '#322f38', orman: '#263a2c', tarla: '#1b1a1f' },
};

export function mulberry32(seed) {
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

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const rInt = (rng, a, b) => Math.floor(rng() * (b - a + 1)) + a;
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function jLine(rng, x1, y1, x2, y2, amp = 1.4) {
  const mx = (x1 + x2) / 2 + (rng() - 0.5) * amp * 2;
  const my = (y1 + y2) / 2 + (rng() - 0.5) * amp * 2;
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

export function polyPath(pts, closed = true) {
  if (!pts.length) return '';
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + (closed ? ' Z' : '');
}

export function fbmOlustur(seed) {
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

export function marchingSquaresPath(alan, cols, rows, esik, ox, oy, sx, sy) {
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
  // Yönsüz çift uçlu zincirleme: her kapalı kontur eksiksiz kapanır, çapraz çizgi asla oluşmaz
  const key = (p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`;
  const harita = new Map();
  const ekleMap = (k, i) => { if (!harita.has(k)) harita.set(k, []); harita.get(k).push(i); };
  segs.forEach((s, i) => { ekleMap(key(s[0]), i); ekleMap(key(s[1]), i); });

  const kullanildi = new Uint8Array(segs.length);
  const zincirler = [];
  for (let i = 0; i < segs.length; i++) {
    if (kullanildi[i]) continue;
    kullanildi[i] = 1;
    const pts = [segs[i][0], segs[i][1]];
    // İleri uzat
    while (true) {
      const k = key(pts[pts.length - 1]);
      const nxt = (harita.get(k) || []).find((j) => !kullanildi[j]);
      if (nxt === undefined) break;
      kullanildi[nxt] = 1;
      const [a, b] = segs[nxt];
      pts.push(key(a) === k ? b : a);
    }
    // Geri uzat
    while (true) {
      const k = key(pts[0]);
      const nxt = (harita.get(k) || []).find((j) => !kullanildi[j]);
      if (nxt === undefined) break;
      kullanildi[nxt] = 1;
      const [a, b] = segs[nxt];
      pts.unshift(key(a) === k ? b : a);
    }
    if (pts.length >= 6) {
      // 1 geçiş Chaikin yumuşatma (pürüzsüz el çizimi kıyı/mağara eğrileri)
      const kapali = key(pts[0]) === key(pts[pts.length - 1]);
      const base = kapali ? pts.slice(0, -1) : pts;
      const yumusak = [];
      const n = base.length;
      for (let m = 0; m < n; m++) {
        const a = base[m], b = base[(m + 1) % n];
        if (!kapali && m === n - 1) break;
        yumusak.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
        yumusak.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      if (yumusak.length >= 6) zincirler.push(yumusak);
    }
  }
  return zincirler;
}

export function clipHalfPlane(poly, px, py, nx, ny) {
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

export function voronoiUret(sites, minX, minY, maxX, maxY) {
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

export function polyMerkez(poly) {
  let x = 0, y = 0;
  for (const p of poly) { x += p[0]; y += p[1]; }
  return [x / (poly.length || 1), y / (poly.length || 1)];
}

export function polyDaralt(poly, oran) {
  const [cx, cy] = polyMerkez(poly);
  return poly.map(([x, y]) => [cx + (x - cx) * oran, cy + (y - cy) * oran]);
}

export function polyAlan(poly) {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
}

export function parselBol(poly, minAlan, rng, out) {
  const alan = polyAlan(poly);
  if (poly.length < 3 || alan < minAlan) {
    if (alan > 95) out.push(polyDaralt(poly, 0.86));
    return;
  }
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

export function cerceveSvg(W, H, baslik, altBaslik, st) {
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
