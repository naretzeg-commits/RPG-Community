// Yazılı RP İlişki ve Fraksiyon Matrisi (Müttefik / Tarafsız / Gergin / Savaş).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ILISKI_DURUMLARI = ['Müttefik', 'Ticaret Ortağı', 'Tarafsız', 'Gergin', 'Savaş'];

export const ORNEK_ILISKILER = [
  { id: 'i1', tarafA: 'Doğu Beyliği', tarafB: 'Serbest Loncalar', durum: 'Ticaret Ortağı', not: 'Kervan vergisi %5 ile sabitlendi.' },
  { id: 'i2', tarafA: 'Doğu Beyliği', tarafB: 'Kuzey Konfederasyonu', durum: 'Gergin', not: 'Dağ geçidinde sınır devriyesi çatıştı.' },
];

export function iliskiEkle(liste, { tarafA, tarafB, durum = 'Tarafsız', not = '' }) {
  const a = String(tarafA || '').trim();
  const b = String(tarafB || '').trim();
  if (!a || !b) return liste;
  return [...liste, {
    id: `i-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    tarafA: a,
    tarafB: b,
    durum: ILISKI_DURUMLARI.includes(durum) ? durum : 'Tarafsız',
    not: String(not || '').trim(),
  }];
}

export function iliskiSil(liste, id) {
  return liste.filter((x) => x.id !== id);
}

export function iliskiMarkdown(liste, baslik = 'Diplomasi ve İlişki Matrisi') {
  const satirlar = [`**${baslik}**`, ''];
  if (!liste.length) return satirlar.concat('Henüz kayıtlı ilişki yok.').join('\n');
  for (const x of liste) {
    satirlar.push(`• **${x.tarafA} ↔ ${x.tarafB}:** ${x.durum}${x.not ? ` — ${x.not}` : ''}`);
  }
  return satirlar.join('\n');
}

export function iliskiListeHtml(liste) {
  if (!liste.length) {
    return '<li><span class="rows__name">Matris boş</span><p>Soldaki formdan iki taraf arasındaki ilişkiyi ekle.</p><span class="rows__value">0</span></li>';
  }
  return liste.map((x) => `<li>
    <span class="rows__name">${esc(x.tarafA)} ↔ ${esc(x.tarafB)}</span>
    <p><b>Durum:</b> ${esc(x.durum)}${x.not ? ` · ${esc(x.not)}` : ''}</p>
    <span class="rows__value"><button class="btn btn--secondary" type="button" data-sil="${esc(x.id)}">Sil</button></span>
  </li>`).join('');
}

const RENK = {
  'Müttefik': '#4ade80',
  'Ticaret Ortağı': '#38bdf8',
  'Tarafsız': '#a1a1aa',
  'Gergin': '#fbbf24',
  'Savaş': '#f87171',
};

export function iliskiSvg(liste) {
  const taraflar = [...new Set(liste.flatMap((x) => [x.tarafA, x.tarafB]))];
  const w = 680, h = 420, cx = w / 2, cy = h / 2, r = Math.min(145, 70 + taraflar.length * 14);
  if (!taraflar.length) {
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Boş ilişki ağı"><rect width="${w}" height="${h}" fill="#141414" rx="8"/><text x="${cx}" y="${cy}" fill="#a1a1aa" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16">İlişki eklendikçe ağ burada çizilir</text></svg>`;
  }
  const pos = new Map();
  taraflar.forEach((ad, i) => {
    const a = (i / taraflar.length) * Math.PI * 2 - Math.PI / 2;
    pos.set(ad, { x: Math.round(cx + Math.cos(a) * r), y: Math.round(cy + Math.sin(a) * r) });
  });
  const cizgiler = liste.map((x) => {
    const p1 = pos.get(x.tarafA), p2 = pos.get(x.tarafB);
    const renk = RENK[x.durum] || '#a1a1aa';
    const mx = Math.round((p1.x + p2.x) / 2), my = Math.round((p1.y + p2.y) / 2);
    return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${renk}" stroke-width="3" stroke-dasharray="${x.durum === 'Gergin' ? '6 4' : ''}"/>
    <rect x="${mx - 42}" y="${my - 11}" width="84" height="20" rx="4" fill="#181818" stroke="${renk}" stroke-width="1"/>
    <text x="${mx}" y="${my + 3}" fill="${renk}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11">${esc(x.durum)}</text>`;
  }).join('');
  const dugumler = taraflar.map((ad) => {
    const p = pos.get(ad);
    const etiket = ad.length > 24 ? ad.slice(0, 23) + '…' : ad;
    const kutuW = Math.max(136, Math.min(210, etiket.length * 8 + 26));
    const yarim = Math.round(kutuW / 2);
    return `<g><rect x="${p.x - yarim}" y="${p.y - 18}" width="${kutuW}" height="36" rx="6" fill="#202020" stroke="#f1efec" stroke-width="1.5"/>
    <text x="${p.x}" y="${p.y + 5}" fill="#f1efec" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="600">${esc(etiket)}</text></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Fraksiyon ilişki ağı diyagramı"><rect width="${w}" height="${h}" fill="#141414" rx="8"/>${cizgiler}${dugumler}</svg>`;
}
