// Kampanya Görev ve SVG Tehdit Saatleri (Blades in the Dark tarzı 4/6/8 dilimli saatler).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ORNEK_SAATLER = [
  { id: 'c1', ad: 'Karanlık Loncanın Ayini', dilim: 6, dolu: 2, not: 'Her ihmal edilen haftada +1 dilim dolar.' },
  { id: 'c2', ad: 'Kış Fırtınasının Kapanması', dilim: 4, dolu: 1, not: '4/4 olunca dağ geçidi ilkbahara dek kapanır.' },
];

export function saatEkle(liste, { ad, dilim = 6, not = '' }) {
  const a = String(ad || '').trim();
  if (!a) return liste;
  const d = [4, 6, 8].includes(Number(dilim)) ? Number(dilim) : 6;
  return [...liste, { id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, ad: a, dilim: d, dolu: 0, not: String(not || '').trim() }];
}

export function saatDegistir(liste, id, fark) {
  return liste.map((s) => s.id === id ? { ...s, dolu: Math.max(0, Math.min(s.dilim, s.dolu + fark)) } : s);
}

export function saatSil(liste, id) {
  return liste.filter((s) => s.id !== id);
}

export function saatSvg(dilim, dolu) {
  const r = 24, cx = 28, cy = 28;
  const parcalar = [];
  for (let i = 0; i < dilim; i++) {
    const a1 = (i / dilim) * Math.PI * 2 - Math.PI / 2;
    const a2 = ((i + 1) / dilim) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const renk = i < dolu ? '#d96b38' : '#262626';
    parcalar.push(`<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${renk}" stroke="#f1efec" stroke-width="1.2"/>`);
  }
  return `<svg viewBox="0 0 56 56" width="56" height="56" role="img" aria-label="${dolu}/${dilim} dolu saat">${parcalar.join('')}</svg>`;
}

export function saatMarkdown(liste, baslik = 'Kampanya Tehdit ve Görev Saatleri') {
  return [`# ${baslik}`, '', ...liste.map((s) => `- **${s.ad}** (${s.dolu}/${s.dilim})${s.not ? ` — ${s.not}` : ''}`)].join('\n');
}
