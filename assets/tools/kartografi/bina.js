import { STILLER, mulberry32, seedSayi, esc, rInt, pick, cerceveSvg } from './cekirdek.js';

export const BINA_KATEGORILER = [
  ['rastgele', 'Rastgele Yapı'],
  ['konak', 'Çok Kanatlı Konak'],
  ['taverna', 'Han & Taverna'],
  ['kule', 'Taş Kule'],
  ['avlu', 'Avlulu Malikhane'],
];

const BINA_ADLARI = ['Kızıl Han', 'Soylular Konağı', 'Eski Lonca Evi', 'Taş Gözetleme Kulesi', 'Tüccar Malikhanesi', 'Büyücü Çalışma Evi', 'Yol Üstü Taverna'];
const ODA_TIPLERI_ZEMIN = ['Büyük Salon', 'Mutfak', 'Kiler', 'Giriş Holü', 'Han Salonu', 'Atölye', 'Yemek Odası', 'Depo'];
const ODA_TIPLERI_UST = ['Ana Yatak Odası', 'Misafir Odası', 'Çalışma Odası', 'Kütüphane', 'Balkonlu Oda', 'Hizmetli Odası', 'Sandık Odası'];
const ODA_TIPLERI_BODRUM = ['Şarap Mahzeni', 'Gizli Kasa', 'Kömürlük', 'Eski Tünel', 'Zindan Hücresi', 'Depo'];

export function binaUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta', kategori = 'rastgele', kat = 'zemin', esya = true } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s + (kat === 'ust' ? 101 : kat === 'bodrum' ? 202 : 0));
  const rngSekil = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;

  const gecerli = ['konak', 'taverna', 'kule', 'avlu'];
  const tip = gecerli.includes(kategori) ? kategori : pick(rngSekil, gecerli);
  const tipAd = BINA_KATEGORILER.find(([k]) => k === tip)?.[1] || 'Yapı Planı';

  const bCols = tip === 'kule' ? 3 : 5, bRows = 3;
  const hucreW = boyut === 'kucuk' ? 115 : boyut === 'buyuk' ? 150 : 132;
  const hucreH = boyut === 'kucuk' ? 115 : boyut === 'buyuk' ? 145 : 130;
  const bx0 = Math.round((W - bCols * hucreW) / 2), by0 = Math.round((H - bRows * hucreH) / 2) + 22;

  const bloklar = new Set();
  if (tip === 'avlu') {
    for (let x = 0; x < 4; x++) { bloklar.add(`${x},0`); bloklar.add(`${x},2`); }
    bloklar.add('0,1'); bloklar.add('3,1');
  } else if (tip === 'kule') {
    bloklar.add('1,1'); bloklar.add('1,0'); bloklar.add('1,2'); bloklar.add('0,1'); bloklar.add('2,1');
  } else {
    bloklar.add(`${Math.floor(bCols / 2)},1`);
    const hedefBlok = tip === 'taverna'
      ? (boyut === 'kucuk' ? 5 : 8)
      : (boyut === 'kucuk' ? rInt(rngSekil, 4, 6) : boyut === 'buyuk' ? rInt(rngSekil, 8, 12) : rInt(rngSekil, 6, 9));
    while (bloklar.size < hedefBlok) {
      const [gx, gy] = pick(rngSekil, [...bloklar]).split(',').map(Number);
      const [dx, dy] = pick(rngSekil, [[1, 0], [-1, 0], [0, 1], [0, -1]]);
      const nx = gx + dx, ny = gy + dy;
      if (nx >= 0 && nx < bCols && ny >= 0 && ny < bRows) bloklar.add(`${nx},${ny}`);
    }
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
    ${golgeSvg}${zeminSvg}<g class="ktg-ic-izgara">${izgaraSvg}</g>${esyaSvg}${duvarSvg}${kapiSvg}${etiketSvg}
    ${cerceveSvg(W, H, baslik, `${tipAd} · ${katAd} · ${odalar.length} Oda · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}
