import { STILLER, mulberry32, seedSayi, esc, rInt, pick, clamp, jLine, polyPath, fbmOlustur, marchingSquaresPath, cerceveSvg } from './cekirdek.js';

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
  katman += `<path d="${kiyilar.map((p) => polyPath(p, true)).join(' ')}" fill="${st.zemin}" fill-rule="evenodd" stroke="${st.duvar}" stroke-width="2.1" stroke-linejoin="round"/>`;
  for (const p of yuksek) katman += `<path d="${polyPath(p, false)}" fill="none" stroke="${st.tarama}" stroke-width="0.8" opacity="0.35"/>`;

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
    ${cerceveSvg(W, H, baslik, `${profilAd} · ${noktalar.length} Yerleşim · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}
