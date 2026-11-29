// Yazılı RP Bölge ve Harita Defteri: ülke/eyalet, başkent, sınır, kaynak ve durum takibi.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ORNEK_BOLGELER = [
  { id: 'b1', ad: 'Kızılgeçit Sancağı', sahip: 'Doğu Beyliği', baskent: 'Demirkale', kaynak: 'Demir, kervan vergisi', sinir: 'Kuzeyde Tuz Gölü, batıda Aksu', durum: 'Barış / tahkimat sürüyor' },
  { id: 'b2', ad: 'Aksu Vadisi', sahip: 'Serbest Loncalar', baskent: 'Köprübaşı', kaynak: 'Tahıl, kereste', sinir: 'Doğuda Kızılgeçit, güneyde Körfez', durum: 'Ticaret antlaşması geçerli' },
];

export function bolgeEkle(liste, kayit) {
  const ad = String(kayit.ad || '').trim();
  if (!ad) return liste;
  const id = kayit.id || `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return [...liste, {
    id,
    ad,
    sahip: String(kayit.sahip || '').trim() || 'Belirsiz',
    baskent: String(kayit.baskent || '').trim() || '—',
    kaynak: String(kayit.kaynak || '').trim() || '—',
    sinir: String(kayit.sinir || '').trim() || '—',
    durum: String(kayit.durum || '').trim() || 'Sakin',
  }];
}

export function bolgeSil(liste, id) {
  return liste.filter((b) => b.id !== id);
}

export function bolgeMarkdown(liste, baslik = 'Bölge ve Sınır Defteri') {
  const satirlar = [`**${baslik}** (${liste.length} bölge)`, ''];
  if (!liste.length) return satirlar.concat('Henüz bölge eklenmedi.').join('\n');
  for (const b of liste) {
    satirlar.push(`• **${b.ad}** — Kontrol: ${b.sahip} | Merkez: ${b.baskent}`);
    satirlar.push(`  Kaynak: ${b.kaynak} | Sınır: ${b.sinir} | Durum: ${b.durum}`);
  }
  return satirlar.join('\n');
}

export function bolgeListeHtml(liste) {
  if (!liste.length) {
    return '<li><span class="rows__name">Defter boş</span><p>Soldaki formdan ilk bölgeyi veya eyaleti ekle.</p><span class="rows__value">0</span></li>';
  }
  return liste.map((b) => `<li>
    <span class="rows__name">${esc(b.ad)} <span class="muted">(${esc(b.sahip)})</span></span>
    <p><b>Merkez:</b> ${esc(b.baskent)} · <b>Kaynak:</b> ${esc(b.kaynak)} · <b>Sınır:</b> ${esc(b.sinir)} · <b>Durum:</b> ${esc(b.durum)}</p>
    <span class="rows__value"><button class="btn btn--secondary" type="button" data-sil="${esc(b.id)}">Sil</button></span>
  </li>`).join('');
}
