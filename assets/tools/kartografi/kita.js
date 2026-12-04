import { STILLER, mulberry32, seedSayi, esc, rInt, pick, clamp, jLine, polyPath, fbmOlustur, marchingSquaresPath, cerceveSvg } from './cekirdek.js?v=4';

export const KITA_KATEGORILER = [
  ['rastgele', 'Rastgele Coğrafya'],
  ['ada', 'Büyük Ada'],
  ['takimada', 'Takımada Denizleri'],
  ['kiyiBati', 'Batı Kıyı Şeridi'],
  ['kiyiDogu', 'Doğu Kıyı Şeridi'],
  ['kiyiKuzey', 'Kuzey Yarımadası'],
  ['icDeniz', 'İç Deniz Havzası'],
];

const BOLGE_ADLARI = ['Kızıl Kıyılar', 'Bozkır Diyarı', 'Kuzey Sınırları', 'Yedi Ada Denizleri', 'Kadim Vadi', 'Demir Dağlar', 'Sisli Boğaz', 'Güneş Takımadası'];
const YERLESIM_ADLARI = ['Kızılkale', 'Sisliman', 'Bozkırhan', 'Demirgeçit', 'Akpınar', 'Kuzgunköy', 'Taşköprü', 'Yelkenli', 'Gölbaşı', 'Sürgün Kulesi', 'Kalkanlı', 'Aktaş'];

export function bolgeUret({ seed = Date.now(), stil = 'parsomen', kategori = 'rastgele' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cols = 84, rows = 56;
  const sx = (W - 24) / (cols - 1), sy = (H - 24) / (rows - 1);
  const fbmH = fbmOlustur(s);
  const fbmNem = fbmOlustur(s + 9173);
  const fbmWarp = fbmOlustur(s + 3319);

  const gecerli = ['ada', 'takimada', 'kiyiBati', 'kiyiDogu', 'kiyiKuzey', 'icDeniz'];
  const profil = gecerli.includes(kategori) ? kategori : pick(rng, gecerli);
  const profilAd = KITA_KATEGORILER.find(([k]) => k === profil)?.[1] || 'Kıta Haritası';
  const olcek = profil === 'takimada' ? 0.095 : 0.068;
  const offX = rng() * 40, offY = rng() * 40;

  const alan = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => {
    if (x === 0 || y === 0 || x === cols - 1 || y === rows - 1) return 0;
    const nx = x / (cols - 1), ny = y / (rows - 1);
    const wx = (fbmWarp(x * 0.04 + offX, y * 0.04 + offY, 2) - 0.5) * 10;
    const wy = (fbmWarp(x * 0.04 + offX + 19, y * 0.04 + offY + 7, 2) - 0.5) * 10;
    let h = fbmH((x + wx) * olcek + offX, (y + wy) * olcek + offY, 4);
    const dx = (nx - 0.5) * 2, dy = (ny - 0.5) * 2;
    const dMerkez = Math.hypot(dx, dy);
    if (profil === 'ada') h -= Math.max(0, dMerkez - 0.35) * 0.55;
    else if (profil === 'takimada') h -= Math.max(0, dMerkez - 0.55) * 0.34 + 0.05;
    else if (profil === 'kiyiBati') h += (0.5 - nx) * 0.45 - Math.max(0, Math.abs(dy) - 0.72) * 0.4;
    else if (profil === 'kiyiDogu') h += (nx - 0.5) * 0.45 - Math.max(0, Math.abs(dy) - 0.72) * 0.4;
    else if (profil === 'kiyiKuzey') h += (0.5 - ny) * 0.48 - Math.max(0, Math.abs(dx) - 0.75) * 0.35;
    else if (profil === 'icDeniz') h += Math.min(0.28, dMerkez * 0.36) - 0.14;
    return h;
  }));

  const denizEsik = 0.46;
  const sig2 = marchingSquaresPath(alan, cols, rows, denizEsik - 0.06, 12, 12, sx, sy);
  const sig1 = marchingSquaresPath(alan, cols, rows, denizEsik - 0.025, 12, 12, sx, sy);
  const kiyilar = marchingSquaresPath(alan, cols, rows, denizEsik, 12, 12, sx, sy);
  const yuksek = marchingSquaresPath(alan, cols, rows, 0.63, 12, 12, sx, sy);

  let katman = '';
  for (const p of sig2) katman += `<path d="${polyPath(p, true)}" fill="none" stroke="${st.suKenar}" stroke-width="1.2" opacity="0.28"/>`;
  for (const p of sig1) katman += `<path d="${polyPath(p, true)}" fill="none" stroke="${st.suKenar}" stroke-width="1.6" opacity="0.48"/>`;
  katman += `<path d="${kiyilar.map((p) => polyPath(p, true)).join(' ')}" fill="${st.zemin}" fill-rule="evenodd" stroke="${st.duvar}" stroke-width="2.1" stroke-linejoin="round"/>`;
  for (const p of yuksek) katman += `<path d="${polyPath(p, true)}" fill="${st.tarla}" fill-opacity="0.4" stroke="${st.tarama}" stroke-width="0.7" opacity="0.4"/>`;

  // Orman örtüsü: Marching Squares ile birleşik, organik koruluk poligonları
  const ormanAlan = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => {
    if (x <= 1 || y <= 1 || x >= cols - 2 || y >= rows - 2) return 0;
    const h = alan[y][x];
    if (h < denizEsik + 0.03 || h > 0.62) return 0;
    return fbmNem(x * 0.12 + offX, y * 0.12 + offY, 3);
  }));
  const ormanKontur = marchingSquaresPath(ormanAlan, cols, rows, 0.56, 12, 12, sx, sy);
  let ormanlar = '';
  for (const p of ormanKontur) {
    ormanlar += `<path d="${polyPath(p, true)}" fill="${st.orman}" fill-opacity="0.58" stroke="${st.duvar}" stroke-width="0.95" stroke-opacity="0.55"/>`;
  }

  let daglar = '';
  const adaySehir = [];
  for (let y = 4; y < rows - 4; y += 2) {
    for (let x = 4; x < cols - 4; x += 2) {
      const h = alan[y][x];
      if (h < denizEsik + 0.03) continue;
      const px = 12 + x * sx + (rng() - 0.5) * 6;
      const py = 12 + y * sy + (rng() - 0.5) * 6;
      if (px < 36 || px > W - 36 || py < 82 || py > H - 36) continue;
      if (h > 0.65 && rng() < 0.6) {
        const mw = rInt(rng, 18, 28), mh = rInt(rng, 14, 24);
        daglar += `<path d="M ${(px - mw / 2).toFixed(1)},${py.toFixed(1)} L ${px.toFixed(1)},${(py - mh).toFixed(1)} L ${(px + mw / 2).toFixed(1)},${py.toFixed(1)}" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="1.2" stroke-linejoin="round"/>
          <polygon points="${px.toFixed(1)},${(py - mh).toFixed(1)} ${(px + 2).toFixed(1)},${py.toFixed(1)} ${(px + mw / 2).toFixed(1)},${py.toFixed(1)}" fill="${st.tarama}" opacity="0.32"/>`;
      } else if (h > denizEsik + 0.04 && h < 0.61) {
        adaySehir.push([px, py, h]);
      }
    }
  }

  const adlar = [...YERLESIM_ADLARI].sort(() => rng() - 0.5);
  const noktalar = [];
  for (const [px, py] of adaySehir.sort(() => rng() - 0.5)) {
    if (noktalar.length >= 6) break;
    if (noktalar.some((n) => Math.hypot(n.x - px, n.y - py) < 125)) continue;
    noktalar.push({ ad: adlar[noktalar.length], x: px, y: py, baskent: noktalar.length === 0 });
  }

  // Yüksek rakımdan denize inen gradyan nehirler
  let nehirler = '';
  const kaynaklar = [];
  for (let y = 5; y < rows - 5; y += 3) for (let x = 5; x < cols - 5; x += 3) {
    if (alan[y][x] > 0.62) kaynaklar.push([x, y]);
  }
  const secKaynak = kaynaklar.sort(() => rng() - 0.5).slice(0, 4);
  for (const [kx, ky] of secKaynak) {
    let cx = kx, cy = ky;
    const pts = [[12 + cx * sx, 12 + cy * sy]];
    const ziyaret = new Set([`${cx},${cy}`]);
    for (let adim = 0; adim < 48; adim++) {
      let bestH = alan[cy][cx], bx = cx, by = cy;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx <= 1 || ny <= 1 || nx >= cols - 2 || ny >= rows - 2 || ziyaret.has(`${nx},${ny}`)) continue;
        if (alan[ny][nx] < bestH) { bestH = alan[ny][nx]; bx = nx; by = ny; }
      }
      if (bx === cx && by === cy) break;
      cx = bx; cy = by;
      ziyaret.add(`${cx},${cy}`);
      pts.push([12 + cx * sx + (rng() - 0.5) * 4, 12 + cy * sy + (rng() - 0.5) * 4]);
      if (alan[cy][cx] < denizEsik) break;
    }
    if (pts.length >= 6) {
      nehirler += `<path d="${polyPath(pts, false)}" fill="none" stroke="${st.suKenar}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>`;
    }
  }

  let yollar = '', sehirSvg = '';
  for (let i = 1; i < noktalar.length; i++) {
    const a = noktalar[i - 1], b = noktalar[i];
    const mx = Math.round(((a.x + b.x) / 2 - 12) / sx), my = Math.round(((a.y + b.y) / 2 - 12) / sy);
    const karaMi = (alan[clamp(my, 0, rows - 1)]?.[clamp(mx, 0, cols - 1)] ?? 0) >= denizEsik;
    yollar += `<path d="${jLine(rng, a.x, a.y, b.x, b.y, 18)}" fill="none" stroke="${karaMi ? st.vurgu : st.suKenar}" stroke-width="1.5" stroke-dasharray="${karaMi ? '6 4' : '3 5'}" opacity="0.75"/>`;
  }
  const KITA_NOTLARI = [
    'Ticaret kervanlarının uğrak noktası ve bölgesel pazar.',
    'Sınır garnizonu, gözetleme kulesi ve eski taş surlar.',
    'Gizemli harabelere ve kadim geçitlere en yakın yerleşim.',
    'Denizciler, tersane işçileri ve tüccarlarla dolu liman.',
    'Bölgedeki en eski han, şifacı ocağı ve ulak durağı.',
    'Demir madenlerine yakın, zanaatkâr loncalarının merkezi.',
    'Sürgün şövalyelerin koruduğu yüksek geçit karakolu.',
  ];
  const notHavuz = [...KITA_NOTLARI].sort(() => rng() - 0.5);
  const notlar = [];
  noktalar.forEach((n, i) => {
    sehirSvg += `<g transform="translate(${n.x.toFixed(1)},${n.y.toFixed(1)})">
      <circle r="${n.baskent ? 6.5 : 4.2}" fill="${n.baskent ? st.vurgu : st.duvar}" stroke="${st.zeminIc}" stroke-width="1.5"/>
      <text y="${n.baskent ? -10 : -8}" text-anchor="middle" font-family="Georgia,serif" font-size="${n.baskent ? 13 : 11}" font-weight="700" fill="${st.yazi}" stroke="${st.zemin}" stroke-width="3" paint-order="stroke">${esc(n.ad)}</text>
    </g>`;
    notlar.push({ no: i + 1, metin: `${n.ad}${n.baskent ? ' (Bölge Merkezi)' : ''} — ${notHavuz[i % notHavuz.length]}` });
  });

  const baslik = pick(rng, BOLGE_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.su}"/>
    ${katman}${ormanlar}${nehirler}${daglar}${yollar}${sehirSvg}
    ${cerceveSvg(W, H, baslik, `${profilAd} · ${noktalar.length} Yerleşim · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}
