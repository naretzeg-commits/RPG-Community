import { STILLER, mulberry32, seedSayi, pick, jLine, polyPath, fbmOlustur, marchingSquaresPath, cerceveSvg } from './cekirdek.js?v=4';

export const MAGARA_KATEGORILER = [
  ['rastgele', 'Rastgele Yapı'],
  ['tunel', 'Dar Tünel Ağı'],
  ['galeri', 'Geniş Galeriler'],
  ['aciklik', 'Büyük Açıklık / Gölet'],
];

export function magaraUret({ seed = Date.now(), stil = 'parsomen', gorunum = 'magara', kategori = 'rastgele' } = {}) {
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
  const gecerli = ['tunel', 'galeri', 'aciklik'];
  const mod = gecerli.includes(kategori) ? kategori : pick(rng, gecerli);
  const modAd = MAGARA_KATEGORILER.find(([k]) => k === mod)?.[1] || 'Organik';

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
        const r = 11 + rng() * 10;
        const tx = px + (rng() - 0.5) * 10, ty = py + (rng() - 0.5) * 10;
        kenar += `<circle cx="${(tx + 3).toFixed(1)}" cy="${(ty + 3).toFixed(1)}" r="${r.toFixed(1)}" fill="${st.duvar}" opacity="0.22"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${r.toFixed(1)}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="1.15"/>`;
      } else if (!ormanMi && alan[y][x] >= esik - 0.14) {
        const a = ((x * 5 + y * 9) % 4) * (Math.PI / 4);
        const c = Math.cos(a) * 8, sn = Math.sin(a) * 8;
        arka += `<path d="${jLine(rng, px - c, py - sn, px + c, py + sn, 0.7)}" stroke="${st.tarama}" stroke-width="0.95" opacity="0.55"/>`;
      }
    }
  }

  const suAlan = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => (alan[y][x] >= esik + 0.04 ? fbmSu(x * 0.12 + offX, y * 0.12 + offY, 3) : 0)));
  const suKontur = marchingSquaresPath(suAlan, cols, rows, 0.62, 18, 18, sx, sy);
  for (const p of suKontur) detay += `<path d="${polyPath(p, true)}" fill="${st.su}" stroke="${st.suKenar}" stroke-width="1.3" opacity="0.78"/>`;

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
    ${cerceveSvg(W, H, baslik, `${ormanMi ? 'Orman' : 'Mağara'} · ${modAd} · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}
