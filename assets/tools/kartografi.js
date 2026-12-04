// Prosedürel Kartografi Motoru: El Çizimi Zindan (Dyson Cross-Hatching), Orta Çağ Kasaba, Kıta Haritası ve Mağara.
// Tamamen özgün, bağımlılıksız, deterministik seed tabanlı SVG üretici.

export const STILLER = {
  parsomen: { ad: 'Parşömen & Mürekkep', zemin: '#f4ecd8', duvar: '#2b231b', zeminIc: '#fbf6e9', su: '#b7cde0', suKenar: '#5c7c99', tarama: '#5c4d3c', vurgu: '#9e2a2b', yazi: '#241c15', cati: '#cbb998', orman: '#7c9473' },
  blueprint: { ad: 'Mavi Baskı (Blueprint)', zemin: '#13315c', duvar: '#eef4ed', zeminIc: '#1c447a', su: '#0b2545', suKenar: '#8da9c4', tarama: '#6d94c5', vurgu: '#ffd166', yazi: '#eef4ed', cati: '#28568f', orman: '#276678' },
  karanlik: { ad: 'Karanlık Zindan', zemin: '#141316', duvar: '#e5dfd5', zeminIc: '#222026', su: '#1c3547', suKenar: '#4b86a8', tarama: '#524d5c', vurgu: '#e4002b', yazi: '#f1efec', cati: '#322f38', orman: '#263a2c' },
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

// El çizimi hafif titrek çizgi
function jLine(rng, x1, y1, x2, y2, j = 1.1) {
  const mx = (x1 + x2) / 2 + (rng() - 0.5) * j * 2;
  const my = (y1 + y2) / 2 + (rng() - 0.5) * j * 2;
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

function pusulaSvg(x, y, st) {
  return `<g transform="translate(${x},${y})" opacity="0.88">
    <circle r="22" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="1.3"/>
    <circle r="18" fill="none" stroke="${st.tarama}" stroke-width="0.7" stroke-dasharray="2 2"/>
    <polygon points="0,-20 5,-4 0,-7 -5,-4" fill="${st.vurgu}"/>
    <polygon points="0,20 4,4 0,7 -4,4" fill="${st.duvar}"/>
    <polygon points="-18,0 -4,-4 -7,0 -4,4" fill="${st.duvar}"/>
    <polygon points="18,0 4,-4 7,0 4,4" fill="${st.duvar}"/>
    <text x="0" y="-25" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="${st.yazi}">K</text>
  </g>`;
}

function cerceveSvg(W, H, baslik, alt, st) {
  return `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" fill="none" stroke="${st.duvar}" stroke-width="2"/>
  <rect x="15" y="15" width="${W - 30}" height="${H - 30}" fill="none" stroke="${st.tarama}" stroke-width="0.8"/>
  <g transform="translate(30,28)">
    <rect x="-8" y="-14" width="${Math.max(190, baslik.length * 10 + 28)}" height="42" rx="4" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="1.2" opacity="0.93"/>
    <text x="4" y="5" font-family="Georgia,serif" font-size="16" font-weight="700" fill="${st.yazi}">${esc(baslik)}</text>
    <text x="4" y="21" font-family="system-ui,sans-serif" font-size="10.5" fill="${st.tarama}">${esc(alt)}</text>
  </g>
  ${pusulaSvg(W - 48, 54, st)}`;
}

// ---- 1. EL ÇİZİMİ ZİNDAN (ONE-PAGE DUNGEON + DYSON CROSS-HATCHING)
const ZINDAN_ADLARI = ['Kızıl Mühür Mahzeni', 'Unutulmuş Sarnıç', 'Demir Taç Mezarlığı', 'Karanlık Kuyu', 'Eski Gözetleme Mahzeni', 'Sislidere Yeraltı', 'Gölge Kütüphanesi', 'Taşyürek Zindanı'];
const ODA_NOTLARI = [
  'Giriş Salonu — Kırık meşale yuvaları, taze çamur izleri ve kuzeye açılan ağır kapı.',
  'Nöbetçi Odası — Devrilmiş masa, yarım kalmış zar oyunu ve duvar arkasına gizlenmiş küçük kasa.',
  'Sarnıç / Su Odası — Diz boyu soğuk su; suyun dibinde parlayan eski gümüş sikkeler (2d10 gp).',
  'Mühürlü Tapınak — Ortada çatlak sunak; dua eden veya dokunan kişiye kısa süreli ışık/lanet verir.',
  'Tuzaklı Geçit — Basınçlı taş döşeme (Algı ZD 13); tetiklenirse duvardan ok yağar (2d6 delici).',
  'Simya / Depo Odası — Raflarda tozlu şişeler (1× Potion of Healing) ve şifreli bir günlük.',
  'Gizli Hazine Odası — Gevşek taş arkasında gizli kapı (Araştırma ZD 14); kilitli sandık ve harita parçası.',
  'Son Salon (Boss) — Yüksek kubbeli oda; meşaleler kendiliğinden yanar ve zindanın muhafızı burada bekler.',
  'Zindan Hücreleri — Paslı parmaklıklar; hücrelerden birinde hâlâ hayatta olan bir tutsak fısıldıyor.',
  'Yeraltı Köprüsü — Dar taş geçit; aşağıdan rüzgâr ve akan su sesi geliyor.',
];

export function zindanUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cols = 38, rows = 24, cell = 24;
  const ox = Math.floor((W - cols * cell) / 2);
  const oy = Math.floor((H - rows * cell) / 2) + 12;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  const hedefOda = boyut === 'kucuk' ? 6 : boyut === 'buyuk' ? 11 : 8;
  const odalar = [];

  // Yarı-simetrik ana salon + kanatlar
  const anaW = rInt(rng, 5, 7), anaH = rInt(rng, 4, 6);
  const anaX = Math.floor(cols / 2 - anaW / 2), anaY = Math.floor(rows / 2 - anaH / 2);
  odalar.push({ x: anaX, y: anaY, w: anaW, h: anaH });

  let deneme = 0;
  while (odalar.length < hedefOda && deneme < 180) {
    deneme++;
    const w = rInt(rng, 3, 6), h = rInt(rng, 3, 5);
    const x = rInt(rng, 2, cols - w - 3), y = rInt(rng, 2, rows - h - 3);
    const cakisir = odalar.some((o) => x < o.x + o.w + 1 && x + w + 1 > o.x && y < o.y + o.h + 1 && y + h + 1 > o.y);
    if (!cakisir) odalar.push({ x, y, w, h });
  }
  odalar.sort((a, b) => a.x - b.x || a.y - b.y);
  for (const o of odalar) for (let y = o.y; y < o.y + o.h; y++) for (let x = o.x; x < o.x + o.w; x++) grid[y][x] = 1;

  // Koridor bağlantıları (minimum yayılan ağaç + 1 döngü)
  const merkez = (o) => [Math.floor(o.x + o.w / 2), Math.floor(o.y + o.h / 2)];
  const bagla = (a, b) => {
    let [x1, y1] = merkez(a);
    const [x2, y2] = merkez(b);
    while (x1 !== x2) { grid[y1][x1] = 1; x1 += x1 < x2 ? 1 : -1; }
    while (y1 !== y2) { grid[y1][x1] = 1; y1 += y1 < y2 ? 1 : -1; }
    grid[y1][x1] = 1;
  };
  for (let i = 1; i < odalar.length; i++) bagla(odalar[i - 1], odalar[i]);
  if (odalar.length > 3) bagla(odalar[0], odalar[odalar.length - 1]);

  // Dyson Cross-Hatching (duvar dışına açılı paralel tarama demetleri)
  let tarama = '';
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      if (grid[y][x] === 1) continue;
      let komsu = false;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (grid[y + dy][x + dx] === 1) komsu = true;
      if (!komsu) continue;
      const px = ox + x * cell + cell / 2, py = oy + y * cell + cell / 2;
      const aci = ((x * 7 + y * 13) % 4) * (Math.PI / 4) + (rng() - 0.5) * 0.25;
      const cos = Math.cos(aci), sin = Math.sin(aci);
      for (let k = -1; k <= 1; k++) {
        const bx = px - sin * k * 5.2, by = py + cos * k * 5.2;
        const len = 7 + rng() * 3.5;
        tarama += `<path d="${jLine(rng, bx - cos * len, by - sin * len, bx + cos * len, by + sin * len, 0.5)}" stroke="${st.tarama}" stroke-width="0.95" opacity="0.62"/>`;
      }
    }
  }

  // Zemin, iç ızgara, su birikintisi ve çift konturlu duvarlar
  let zeminler = '', duvarlar = '', icIzgara = '', suKatman = '';
  const suOdaIdx = odalar.length > 3 ? rInt(rng, 1, odalar.length - 2) : -1;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (grid[y][x] !== 1) continue;
      const px = ox + x * cell, py = oy + y * cell;
      zeminler += `<rect x="${px}" y="${py}" width="${cell}" height="${cell}" fill="${st.zeminIc}"/>`;
      icIzgara += `<rect x="${px}" y="${py}" width="${cell}" height="${cell}" fill="none" stroke="${st.tarama}" stroke-width="0.45" opacity="0.28"/>`;
      if (!grid[y - 1]?.[x]) duvarlar += `<path d="${jLine(rng, px, py, px + cell, py, 0.9)}" stroke="${st.duvar}" stroke-width="3.2" stroke-linecap="round"/>`;
      if (!grid[y + 1]?.[x]) duvarlar += `<path d="${jLine(rng, px, py + cell, px + cell, py + cell, 0.9)}" stroke="${st.duvar}" stroke-width="3.2" stroke-linecap="round"/>`;
      if (!grid[y]?.[x - 1]) duvarlar += `<path d="${jLine(rng, px, py, px, py + cell, 0.9)}" stroke="${st.duvar}" stroke-width="3.2" stroke-linecap="round"/>`;
      if (!grid[y]?.[x + 1]) duvarlar += `<path d="${jLine(rng, px + cell, py, px + cell, py + cell, 0.9)}" stroke="${st.duvar}" stroke-width="3.2" stroke-linecap="round"/>`;
    }
  }
  if (suOdaIdx >= 0) {
    const so = odalar[suOdaIdx];
    const cx = ox + (so.x + so.w / 2) * cell, cy = oy + (so.y + so.h / 2) * cell;
    suKatman = `<ellipse cx="${cx}" cy="${cy}" rx="${so.w * cell * 0.34}" ry="${so.h * cell * 0.32}" fill="${st.su}" stroke="${st.suKenar}" stroke-width="1.3" opacity="0.78"/>`;
  }

  // Numaralı odalar + merdiven + gizli kapı işareti + Türkçe GM notları
  let etiketler = '';
  const notlar = [];
  odalar.forEach((o, i) => {
    const [mx, my] = merkez(o);
    const px = ox + mx * cell + cell / 2, py = oy + my * cell + cell / 2;
    const aciklama = i === 0 ? ODA_NOTLARI[0] : i === odalar.length - 1 ? ODA_NOTLARI[7] : ODA_NOTLARI[(i + (s % 5)) % ODA_NOTLARI.length];
    notlar.push({ no: i + 1, metin: aciklama });
    etiketler += `<g transform="translate(${px},${py})">
      <circle r="11" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.6"/>
      <text y="4" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="${st.vurgu}">${i + 1}</text>
    </g>`;
    if (i === 0) {
      etiketler += `<g transform="translate(${ox + o.x * cell + 6},${oy + o.y * cell + 6})">
        <rect width="16" height="14" fill="none" stroke="${st.duvar}" stroke-width="1.1"/>
        <line x1="4" y1="0" x2="4" y2="14" stroke="${st.duvar}" stroke-width="1"/>
        <line x1="8" y1="0" x2="8" y2="14" stroke="${st.duvar}" stroke-width="1"/>
        <line x1="12" y1="0" x2="12" y2="14" stroke="${st.duvar}" stroke-width="1"/>
      </g>`;
    }
    if (i === odalar.length - 2) {
      etiketler += `<text x="${ox + (o.x + o.w) * cell - 10}" y="${oy + (o.y + 0.6) * cell}" font-family="monospace" font-size="11" font-weight="700" fill="${st.vurgu}">S</text>`;
    }
  });

  const baslik = pick(rng, ZINDAN_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${tarama}${zeminler}${suKatman}${icIzgara}${duvarlar}${etiketler}
    ${cerceveSvg(W, H, baslik, `Tek Sayfalık Zindan · ${odalar.length} Oda · Tohum #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ---- 2. ORTA ÇAĞ ŞEHİR & KASABA HARİTASI (MFCG TARZI)
const SEHIR_ADLARI = ['Demirhisar', 'Akpınar Kasabası', 'Kızılköprü', 'Gümüşliman', 'Bozkırkale', 'Taşkonak', 'Sisliköy', 'Karaorman Pazarı'];
const MAHALLELER = ['Hisar & Kale', 'Büyük Çarşı', 'Zanaatkarlar', 'Tapınak Meydanı', 'Eski Rıhtım', 'Dış Mahalle'];

export function sehirUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660, cx = 500, cy = 345;
  const yaricap = boyut === 'kucuk' ? 165 : boyut === 'buyuk' ? 245 : 205;

  // Kıvrımlı nehir
  const ny1 = cy + rInt(rng, -90, 90), ny2 = cy + rInt(rng, -80, 80);
  const nehirYol = `M 15,${ny1} Q 340,${ny1 + rInt(rng, -70, 70)} 520,${cy + rInt(rng, 40, 110)} T 985,${ny2}`;
  const nehirSvg = `<path d="${nehirYol}" fill="none" stroke="${st.su}" stroke-width="46" stroke-linecap="round" opacity="0.88"/>
    <path d="${nehirYol}" fill="none" stroke="${st.suKenar}" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.55"/>`;

  // Organik şehir sur poligonu
  const koseSay = 10;
  const surNoktalar = Array.from({ length: koseSay }, (_, i) => {
    const a = (i / koseSay) * Math.PI * 2;
    const r = yaricap * (0.86 + rng() * 0.24);
    return [cx + Math.cos(a) * r * 1.18, cy + Math.sin(a) * r * 0.88];
  });
  const surD = surNoktalar.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + ' Z';

  // Radyal ana yollar (merkezden kapılara ve dışarıya)
  let yollar = '';
  const kapilar = [0, 2, 5, 7];
  for (const ki of kapilar) {
    const [gx, gy] = surNoktalar[ki];
    const ux = gx - cx, uy = gy - cy;
    const ox = gx + ux * 0.9, oy = gy + uy * 0.9;
    yollar += `<path d="${jLine(rng, cx, cy, ox, oy, 14)}" fill="none" stroke="${st.zeminIc}" stroke-width="10" stroke-linecap="round"/>`;
    yollar += `<path d="${jLine(rng, cx, cy, ox, oy, 14)}" fill="none" stroke="${st.tarama}" stroke-width="1.1" stroke-dasharray="5 5" opacity="0.55"/>`;
  }

  // Organik binalar (çatılar + dökülen gölge)
  let binalar = '';
  const binaSay = boyut === 'kucuk' ? 75 : boyut === 'buyuk' ? 165 : 115;
  for (let i = 0; i < binaSay; i++) {
    const a = rng() * Math.PI * 2;
    const dist = Math.sqrt(rng()) * yaricap * 0.82;
    if (dist < 28) continue; // merkez meydan boş kalsın
    const bx = cx + Math.cos(a) * dist * 1.12;
    const by = cy + Math.sin(a) * dist * 0.82;
    const bw = rInt(rng, 14, 28), bh = rInt(rng, 10, 20);
    const rot = Math.round((a * 180) / Math.PI + (rng() - 0.5) * 28);
    binalar += `<g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${rot})">
      <rect x="${-bw / 2 + 2.5}" y="${-bh / 2 + 2.5}" width="${bw}" height="${bh}" fill="${st.duvar}" opacity="0.22"/>
      <rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.2"/>
      <line x1="${-bw / 2}" y1="0" x2="${bw / 2}" y2="0" stroke="${st.duvar}" stroke-width="0.6" opacity="0.5"/>
    </g>`;
  }

  // Sur duvarları ve kuleler
  let kuleler = '';
  surNoktalar.forEach(([x, y], i) => {
    const kapi = kapilar.includes(i);
    kuleler += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${kapi ? 8 : 6}" fill="${kapi ? st.vurgu : st.duvar}" stroke="${st.zeminIc}" stroke-width="1.5"/>`;
  });

  // Merkez meydan + kale/hisar
  const meydan = `<circle cx="${cx}" cy="${cy}" r="24" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="5" fill="${st.vurgu}"/>`;

  // Mahalle etiketleri
  const notlar = [];
  let mahEtiket = '';
  MAHALLELER.slice(0, 5).forEach((m, i) => {
    const a = (i / 5) * Math.PI * 2 + 0.4;
    const tx = cx + Math.cos(a) * yaricap * 0.62;
    const ty = cy + Math.sin(a) * yaricap * 0.48;
    mahEtiket += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="${st.yazi}" stroke="${st.zemin}" stroke-width="3" paint-order="stroke">${esc(m)}</text>`;
    notlar.push({ no: i + 1, metin: `${m} — ${pick(rng, ['Yoğun ticaret ve dedikodu merkezi.', 'Gece devriyelerinin sıklaştığı bölge.', 'Eski lonca binaları ve gizli geçitler.', 'Maceracıların sık uğradığı hanlar ve demirciler.', 'Soyluların konakları ve yüksek taş duvarlar.'])}` });
  });

  const baslik = pick(rng, SEHIR_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${nehirSvg}
    <path d="${surD}" fill="${st.zeminIc}" opacity="0.65"/>
    ${yollar}${binalar}${meydan}
    <path d="${surD}" fill="none" stroke="${st.duvar}" stroke-width="4.2"/>
    ${kuleler}${mahEtiket}
    ${cerceveSvg(W, H, baslik, `Orta Çağ Yerleşim Haritası · 4 Kapı · Tohum #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ---- 3. KITA / BÖLGE HARİTASI (PERILOUS SHORES TARZI)
const BOLGE_ADLARI = ['Kızıl Kıyılar', 'Bozkır Diyarı', 'Kuzey Sınırları', 'Yedi Ada Denizleri', 'Kadim Vadi', 'Demir Dağlar Bölgesi'];
const YERLESIM_ADLARI = ['Kızılkale', 'Sisliman', 'Bozkırhan', 'Demirgeçit', 'Akpınar', 'Kuzgunköy', 'Taşköprü', 'Yelkenli', 'Gölbaşı', 'Sürgün Kulesi'];

export function bolgeUret({ seed = Date.now(), stil = 'parsomen' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660, cx = 500, cy = 345;

  // Organik kıta kıyı poligonu
  const N = 36;
  const f1 = rng() * 6, f2 = rng() * 6;
  const kiyilar = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2;
    const dalga = 1 + 0.16 * Math.sin(a * 3 + f1) + 0.11 * Math.cos(a * 5 + f2) + (rng() - 0.5) * 0.08;
    return [cx + Math.cos(a) * 345 * dalga, cy + Math.sin(a) * 215 * dalga];
  });
  const kitaD = kiyilar.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + ' Z';

  // Dağ sıraları (el çizimi üçgen zirveler + gölgeli yan yüz)
  let daglar = '';
  const dagMerkezX = cx + rInt(rng, -110, 80), dagMerkezY = cy + rInt(rng, -60, 20);
  for (let i = 0; i < 13; i++) {
    const mx = dagMerkezX + (i - 6) * 24 + (rng() - 0.5) * 18;
    const my = dagMerkezY + Math.sin(i * 0.6) * 32 + (rng() - 0.5) * 22;
    const mw = rInt(rng, 22, 34), mh = rInt(rng, 20, 32);
    daglar += `<polygon points="${mx},${my - mh} ${mx - mw / 2},${my} ${mx + mw / 2},${my}" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="1.3"/>
      <polygon points="${mx},${my - mh} ${mx},${my} ${mx + mw / 2},${my}" fill="${st.tarama}" opacity="0.32"/>`;
  }

  // Orman kümeleri
  let ormanlar = '';
  for (let k = 0; k < 3; k++) {
    const fx = cx + rInt(rng, -200, 200), fy = cy + rInt(rng, -110, 110);
    for (let j = 0; j < 14; j++) {
      const tx = fx + (rng() - 0.5) * 110, ty = fy + (rng() - 0.5) * 70;
      ormanlar += `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${rInt(rng, 7, 12)}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="0.9" opacity="0.82"/>`;
    }
  }

  // Yerleşimler ve ticaret yolları
  const seciliAdlar = [...YERLESIM_ADLARI].sort(() => rng() - 0.5).slice(0, 6);
  const noktalar = seciliAdlar.map((ad, i) => {
    const a = (i / 6) * Math.PI * 2 + rng() * 0.4;
    const r = 110 + rng() * 130;
    return { ad, x: cx + Math.cos(a) * r * 1.25, y: cy + Math.sin(a) * r * 0.78, baskent: i === 0 };
  });
  let yollar = '', sehirSvg = '';
  for (let i = 1; i < noktalar.length; i++) {
    yollar += `<path d="${jLine(rng, noktalar[i - 1].x, noktalar[i - 1].y, noktalar[i].x, noktalar[i].y, 18)}" fill="none" stroke="${st.vurgu}" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.72"/>`;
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
    <path d="${kitaD}" fill="none" stroke="${st.suKenar}" stroke-width="14" opacity="0.28"/>
    <path d="${kitaD}" fill="none" stroke="${st.suKenar}" stroke-width="6" opacity="0.45"/>
    <path d="${kitaD}" fill="${st.zemin}" stroke="${st.duvar}" stroke-width="2.4"/>
    ${ormanlar}${daglar}${yollar}${sehirSvg}
    ${cerceveSvg(W, H, baslik, `Bölge & Kıta Haritası · 6 Yerleşim · Tohum #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

// ---- 4. ORGANİK MAĞARA (CELLULAR AUTOMATA + DYSON TARAMA)
export function magaraUret({ seed = Date.now(), stil = 'parsomen' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660, cols = 42, rows = 26, cell = 22;
  const ox = Math.floor((W - cols * cell) / 2), oy = Math.floor((H - rows * cell) / 2) + 12;

  let g = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => {
    if (x <= 1 || y <= 1 || x >= cols - 2 || y >= rows - 2) return 0;
    const dx = (x - cols / 2) / (cols / 2), dy = (y - rows / 2) / (rows / 2);
    return (dx * dx + dy * dy < 0.72 && rng() < 0.56) ? 1 : 0;
  }));
  for (let step = 0; step < 4; step++) {
    const ng = g.map((r) => [...r]);
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (g[y + dy][x + dx]) n++;
        ng[y][x] = n >= 5 ? 1 : 0;
      }
    }
    g = ng;
  }

  let tarama = '', zemin = '', kenar = '', detay = '';
  const acikNoktalar = [];
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      const px = ox + x * cell, py = oy + y * cell;
      if (g[y][x]) {
        acikNoktalar.push([px + cell / 2, py + cell / 2]);
        zemin += `<circle cx="${px + cell / 2}" cy="${py + cell / 2}" r="${cell * 0.68}" fill="${st.zeminIc}"/>`;
        if (!g[y - 1][x]) kenar += `<path d="${jLine(rng, px, py, px + cell, py, 2.2)}" stroke="${st.duvar}" stroke-width="2.8"/>`;
        if (!g[y + 1][x]) kenar += `<path d="${jLine(rng, px, py + cell, px + cell, py + cell, 2.2)}" stroke="${st.duvar}" stroke-width="2.8"/>`;
        if (!g[y][x - 1]) kenar += `<path d="${jLine(rng, px, py, px, py + cell, 2.2)}" stroke="${st.duvar}" stroke-width="2.8"/>`;
        if (!g[y][x + 1]) kenar += `<path d="${jLine(rng, px + cell, py, px + cell, py + cell, 2.2)}" stroke="${st.duvar}" stroke-width="2.8"/>`;
      } else if (g[y - 1][x] || g[y + 1][x] || g[y][x - 1] || g[y][x + 1]) {
        const a = ((x * 5 + y * 9) % 4) * (Math.PI / 4);
        const c = Math.cos(a) * 8, sn = Math.sin(a) * 8;
        tarama += `<path d="${jLine(rng, px + 11 - c, py + 11 - sn, px + 11 + c, py + 11 + sn, 0.7)}" stroke="${st.tarama}" stroke-width="0.95" opacity="0.6"/>`;
      }
    }
  }
  const notlar = [];
  for (let i = 0; i < 4 && acikNoktalar.length > 20; i++) {
    const [px, py] = acikNoktalar[Math.floor(((i + 0.5) / 4) * acikNoktalar.length)];
    if (i === 1) detay += `<ellipse cx="${px}" cy="${py}" rx="42" ry="26" fill="${st.su}" stroke="${st.suKenar}" stroke-width="1.2" opacity="0.72"/>`;
    detay += `<g transform="translate(${px},${py})"><circle r="11" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.6"/><text y="4" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="${st.vurgu}">${i + 1}</text></g>`;
    notlar.push({ no: i + 1, metin: ['Mağara Ağzı — Nemli kayalar, yarasa sesleri ve sönmüş kamp ateşi.', 'Yeraltı Göleti — Berrak soğuk su; derinlikte parlayan eski silahlar.', 'Sarkıt Galerisi — Yankılı dar geçit; gizlenen yaratıklar için ideal pusu.', 'Derin İn — Kemik yığınları ve mağaranın asıl sahibinin yuvası.'][i] });
  }

  const baslik = pick(rng, ['Karanlık İn', 'Yankılı Mağara', 'Buzlu Galeri', 'Gölge Oyuğu', 'Yılanlı Mağara']);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${tarama}${zemin}${detay}${kenar}
    ${cerceveSvg(W, H, baslik, `Organik Mağara Haritası · Tohum #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}

export function kartografiUret({ mod = 'zindan', seed = Date.now(), stil = 'parsomen', boyut = 'orta' } = {}) {
  if (mod === 'sehir') return sehirUret({ seed, stil, boyut });
  if (mod === 'bolge') return bolgeUret({ seed, stil });
  if (mod === 'magara') return magaraUret({ seed, stil });
  return zindanUret({ seed, stil, boyut });
}
