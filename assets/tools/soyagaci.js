// Hanedan ve Karakter Soy Ağacı Şablonu — 3 kuşaklık SVG ağaç + PNG indir + Markdown kopyala.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ORNEK_SOY = [
  { id: 's1', ad: 'Alp Arslan Bey', unvan: 'Kurucu Bey', kusak: 1, durum: 'Merhum' },
  { id: 's2', ad: 'Selçuk Hatun', unvan: 'Hanedan Annesi', kusak: 1, durum: 'Merhum' },
  { id: 's3', ad: 'Kılıç Bey', unvan: 'Mevcut Hükümdar', kusak: 2, durum: 'Yaşıyor' },
  { id: 's4', ad: 'Defne Hatun', unvan: 'Sınır Valisi', kusak: 2, durum: 'Yaşıyor' },
  { id: 's5', ad: 'Tuğrul', unvan: 'Veliaht', kusak: 3, durum: 'Yaşıyor' },
];

export function uyeEkle(liste, { ad, unvan = '', kusak = 2, durum = 'Yaşıyor' }) {
  const a = String(ad || '').trim();
  if (!a) return liste;
  const k = Math.max(1, Math.min(3, Number(kusak) || 2));
  return [...liste, {
    id: `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ad: a,
    unvan: String(unvan || '').trim() || 'Üye',
    kusak: k,
    durum: ['Yaşıyor', 'Kayıp', 'Merhum'].includes(durum) ? durum : 'Yaşıyor',
  }];
}

export function uyeSil(liste, id) {
  return liste.filter((x) => x.id !== id);
}

export function soyMarkdown(liste, baslik = 'Hanedan Soy Ağacı') {
  const satirlar = [`**${baslik}**`, ''];
  for (const k of [1, 2, 3]) {
    const g = liste.filter((x) => x.kusak === k);
    if (!g.length) continue;
    satirlar.push(`**${k}. Kuşak:**`);
    for (const u of g) satirlar.push(`• ${u.ad} — ${u.unvan} (${u.durum})`);
  }
  return satirlar.join('\n');
}

export function soySvg(liste, baslik = 'Hanedan Soy Ağacı') {
  const w = 720, h = 420;
  const renk = { 'Yaşıyor': '#4ade80', 'Kayıp': '#fbbf24', 'Merhum': '#9ca3af' };
  const satirY = { 1: 110, 2: 225, 3: 340 };
  const dugumler = [];
  const merkezler = { 1: [], 2: [], 3: [] };

  for (const k of [1, 2, 3]) {
    const g = liste.filter((x) => x.kusak === k);
    if (!g.length) continue;
    const aralik = w / (g.length + 1);
    g.forEach((u, i) => {
      const x = Math.round(aralik * (i + 1));
      const y = satirY[k];
      merkezler[k].push({ x, y });
      const c = renk[u.durum] || '#f1efec';
      const adEtiket = u.ad.length > 22 ? u.ad.slice(0, 21) + '…' : u.ad;
      const altEtiket = `${u.unvan.slice(0, 18)} · ${u.durum}`;
      const kutuW = Math.max(154, Math.min(200, Math.max(adEtiket.length, altEtiket.length) * 7 + 22));
      const yarim = Math.round(kutuW / 2);
      dugumler.push(`<g>
        <rect x="${x - yarim}" y="${y - 26}" width="${kutuW}" height="52" rx="6" fill="#1e1e1e" stroke="${c}" stroke-width="1.8"/>
        <text x="${x}" y="${y - 4}" fill="#f1efec" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700">${esc(adEtiket)}</text>
        <text x="${x}" y="${y + 14}" fill="#b4afa8" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11">${esc(altEtiket)}</text>
      </g>`);
    });
  }

  const cizgiler = [];
  for (const [ust, alt] of [[1, 2], [2, 3]]) {
    if (merkezler[ust].length && merkezler[alt].length) {
      const ux = Math.round(merkezler[ust].reduce((a, p) => a + p.x, 0) / merkezler[ust].length);
      const uy = satirY[ust] + 26;
      const araY = Math.round((satirY[ust] + satirY[alt]) / 2);
      cizgiler.push(`<line x1="${ux}" y1="${uy}" x2="${ux}" y2="${araY}" stroke="#525252" stroke-width="2"/>`);
      for (const p of merkezler[alt]) {
        cizgiler.push(`<line x1="${ux}" y1="${araY}" x2="${p.x}" y2="${araY}" stroke="#525252" stroke-width="2"/>`);
        cizgiler.push(`<line x1="${p.x}" y1="${araY}" x2="${p.x}" y2="${p.y - 26}" stroke="#525252" stroke-width="2"/>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(baslik)}">
    <rect width="${w}" height="${h}" fill="#141414" rx="8"/>
    <text x="${w / 2}" y="42" fill="#f1efec" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="700">${esc(baslik)}</text>
    ${cizgiler.join('')}
    ${dugumler.join('')}
  </svg>`;
}
