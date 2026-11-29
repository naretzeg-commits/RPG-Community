// Kurgusal Takvim ve Evren Kronolojisi Üretici (12 ay, mevsimler, bayramlar ve kronoloji).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const TEMALAR = {
  'Anadolu ve Bozkır': {
    cag: 'Güneş Yılı (G.Y.)',
    aylar: ['Buzayı', 'Kurtayı', 'Cemre', 'Lalezar', 'Kırçiçeği', 'Biçim', 'Sıcakay', 'Harman', 'Bozum', 'Pastırma', 'Kırağı', 'Zemheri'],
    bayramlar: ['Nevruz (1 Cemre)', 'Hasat Şöleni (15 Harman)', 'Yıldönümü Ateşi (30 Zemheri)'],
  },
  'Klasik Fantezi': {
    cag: 'Üçüncü Çağ (Ü.Ç.)',
    aylar: ['Kışdönümü', 'Karay', 'Filiz', 'Yağmuray', 'Çiçekay', 'Gündönümü', 'Altınay', 'Güneşsonu', 'Yaprakay', 'Sisay', 'Gölgeay', 'Ayaz'],
    bayramlar: ['Bahar Bayramı (1 Filiz)', 'Yaz Ortası (15 Gündönümü)', 'Kış Gecesi (30 Ayaz)'],
  },
  'Bilim Kurgu / Standart': {
    cag: 'Galaktik Standart (G.S.)',
    aylar: ['Döngü 01', 'Döngü 02', 'Döngü 03', 'Döngü 04', 'Döngü 05', 'Döngü 06', 'Döngü 07', 'Döngü 08', 'Döngü 09', 'Döngü 10', 'Döngü 11', 'Döngü 12'],
    bayramlar: ['Kuruluş Günü (01.01)', 'Yörünge Senkronu (06.15)', 'Yılsonu Sayımı (12.30)'],
  },
};

export function takvimOlustur({ evren = 'Yeni Evren', tema = 'Anadolu ve Bozkır', yil = 1240, gunSayisi = 30, olaylar = '' } = {}) {
  const t = TEMALAR[tema] || TEMALAR['Anadolu ve Bozkır'];
  const gs = Math.max(20, Math.min(40, Number(gunSayisi) || 30));
  const kronoloji = String(olaylar || '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);
  return {
    evren: String(evren || 'Yeni Evren').trim(),
    tema,
    cag: t.cag,
    yil: Number(yil) || 1,
    gunSayisi: gs,
    yilGunu: gs * t.aylar.length,
    aylar: t.aylar,
    bayramlar: t.bayramlar,
    kronoloji,
  };
}

export function takvimMetin(t) {
  return [
    `${t.evren} — Takvim ve Kronoloji`,
    `Çağ: ${t.cag} · Güncel Yıl: ${t.yil} · 1 Yıl: ${t.yilGunu} gün (12 ay × ${t.gunSayisi} gün)`,
    '',
    `Aylar: ${t.aylar.join(', ')}`,
    `Önemli günler: ${t.bayramlar.join('; ')}`,
    ...(t.kronoloji.length ? ['', 'Kronoloji:', ...t.kronoloji.map((o) => `- ${o}`)] : []),
  ].join('\n');
}

export function takvimHtml(t) {
  return `<article class="rapor">
<h1>${esc(t.evren)} — Takvim</h1>
<p><b>Çağ:</b> ${esc(t.cag)} · <b>Güncel yıl:</b> ${t.yil} · <b>Yıl uzunluğu:</b> ${t.yilGunu} gün (12 ay × ${t.gunSayisi} gün)</p>
<h2>12 Ay</h2>
<ol>${t.aylar.map((a) => `<li>${esc(a)} (${t.gunSayisi} gün)</li>`).join('')}</ol>
<h2>Önemli günler ve bayramlar</h2>
<ul>${t.bayramlar.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
${t.kronoloji.length ? `<h2>Tarihsel kronoloji</h2><ul>${t.kronoloji.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
</article>`;
}
