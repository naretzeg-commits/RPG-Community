// Kullanım: node tools/harita-uret.mjs <ne_10m_admin_1_states_provinces.geojson>  →  data/turkiye-iller.json
// Kaynak: Natural Earth (kamu malı), https://github.com/nvkelso/natural-earth-vector (geojson/ne_10m_admin_1_states_provinces.geojson)
// 81 ili sadeleştirip SVG yoluna çevirir. Eşit dikdörtgen izdüşüm, enlem düzeltmeli.
import { readFileSync, writeFileSync } from 'node:fs';

const [, , kaynak] = process.argv;
if (!kaynak) { console.error('Kullanım: node tools/harita-uret.mjs <geojson>'); process.exit(1); }
const g = JSON.parse(readFileSync(kaynak, 'utf8'));
const iller = g.features.filter((f) => f.properties.iso_a2 === 'TR');
if (iller.length !== 81) throw new Error(`81 il bekleniyordu, ${iller.length} bulundu`);

const TOL = 0.012;          // sadeleştirme toleransı (derece, yaklaşık 1,3 km)
const MIN_HALKA = 0.05;     // bundan küçük adacıklar atılır (derece cinsinden en büyük kenar)
const GENISLIK = 1000;

// Ramer-Douglas-Peucker
const mesafe = (p, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  if (!dx && !dy) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
};
const rdp = (pts, tol) => {
  if (pts.length < 3) return pts;
  let en = 0, i = 0;
  for (let k = 1; k < pts.length - 1; k++) { const d = mesafe(pts[k], pts[0], pts[pts.length - 1]); if (d > en) { en = d; i = k; } }
  if (en <= tol) return [pts[0], pts[pts.length - 1]];
  return [...rdp(pts.slice(0, i + 1), tol).slice(0, -1), ...rdp(pts.slice(i), tol)];
};

const halkalar = (geo) => (geo.type === 'Polygon' ? [geo.coordinates] : geo.coordinates).flat();
let minX = 180, maxX = -180, minY = 90, maxY = -90;
for (const f of iller) for (const r of halkalar(f.geometry)) for (const [x, y] of r) {
  minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
}
const k = Math.cos(((minY + maxY) / 2) * Math.PI / 180);
const olcek = GENISLIK / ((maxX - minX) * k);
const px = ([x, y]) => [(x - minX) * k * olcek, (maxY - y) * olcek];
const yaz = (n) => String(Math.round(n * 10) / 10);

const sonuc = iller.map((f) => {
  const plaka = Number(f.properties.iso_3166_2.replace('TR-', ''));
  const parcalar = [];
  let sx = 0, sy = 0, sa = 0;
  for (const r of halkalar(f.geometry)) {
    const xs = r.map((p) => p[0]), ys = r.map((p) => p[1]);
    if (Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) < MIN_HALKA) continue;
    const s = rdp(r, TOL).map(px);
    if (s.length < 4) continue;
    parcalar.push('M' + s.map(([x, y]) => `${yaz(x)} ${yaz(y)}`).join('L') + 'Z');
    // alan ağırlıklı kaba merkez (etiket ve odak için)
    let a = 0, cx = 0, cy = 0;
    for (let i = 0; i < s.length - 1; i++) { const c = s[i][0] * s[i + 1][1] - s[i + 1][0] * s[i][1]; a += c; cx += (s[i][0] + s[i + 1][0]) * c; cy += (s[i][1] + s[i + 1][1]) * c; }
    if (a) { sx += cx / 3; sy += cy / 3; sa += a; }
  }
  return { plaka, ad: f.properties.name_tr, d: parcalar.join(''), cx: sa ? Math.round(sx / sa) : 0, cy: sa ? Math.round(sy / sa) : 0 };
}).sort((a, b) => a.plaka - b.plaka);

const yukseklik = Math.ceil((maxY - minY) * olcek);
writeFileSync('data/turkiye-iller.json', JSON.stringify({ viewBox: `0 0 ${GENISLIK} ${yukseklik}`, kaynak: 'Natural Earth (kamu malı)', iller: sonuc }));
const boyut = Math.round(JSON.stringify(sonuc).length / 1024);
console.log(`81 il, viewBox 0 0 ${GENISLIK} ${yukseklik}, ${boyut} KB`);
