// Kulüp Masa Dağılım Planlayıcı (A4 kapı listesi + anonim geri bildirim şablonu).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ORNEK_MASALAR = [
  { id: 'm1', ad: 'Masa 1 — Kış Gecesi Hanı', sistem: 'D&D 5e SRD', gm: 'Deniz', kontenjan: 4, seviye: 'Yeni başlayanlar', not: 'Hazır 1. seviye karakterler verilecek.' },
  { id: 'm2', ad: 'Masa 2 — Sisli Liman', sistem: 'Cairn', gm: 'Eren', kontenjan: 5, seviye: 'Her seviye', not: '10 saniyede karakter yaratılır.' },
];

export function masaEkle(liste, m) {
  const ad = String(m.ad || '').trim();
  if (!ad) return liste;
  return [...liste, {
    id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ad,
    sistem: String(m.sistem || 'D&D 5e SRD').trim(),
    gm: String(m.gm || 'Belirtilmedi').trim(),
    kontenjan: Math.max(1, Math.min(12, Number(m.kontenjan) || 4)),
    seviye: String(m.seviye || 'Her seviye').trim(),
    not: String(m.not || '').trim(),
  }];
}

export function masaSil(liste, id) {
  return liste.filter((x) => x.id !== id);
}

export function masaKapiListesiHtml(liste, etkinlik = 'Kulüp Oyun Gecesi', tarih = '') {
  const toplam = liste.reduce((a, m) => a + m.kontenjan, 0);
  return `<article class="rapor">
<h1>${esc(etkinlik)} — Masa Dağılım Listesi</h1>
<p>${tarih ? `<b>Tarih / Saat:</b> ${esc(tarih)} · ` : ''}<b>Toplam masa:</b> ${liste.length} · <b>Toplam oyuncu kontenjanı:</b> ${toplam}</p>
${liste.length ? liste.map((m) => `<h2>${esc(m.ad)} (${esc(m.sistem)})</h2>
<p><b>Oyun Yöneticisi (GM):</b> ${esc(m.gm)} · <b>Kontenjan:</b> ${m.kontenjan} oyuncu · <b>Seviye:</b> ${esc(m.seviye)}</p>
${m.not ? `<p>${esc(m.not)}</p>` : ''}
<p><b>Kayıtlı oyuncular:</b> ${Array.from({ length: m.kontenjan }, (_, i) => `${i + 1}. _______________`).join('  ')}</p>`).join('') : '<p>Henüz masa eklenmedi.</p>'}
<p><small>Not: Oyuncu isimleri yalnızca o akşamki masa yerleşimi için kâğıtta tutulur; çevrimiçi paylaşılmaz.</small></p>
</article>`;
}

export const GERI_BILDIRIM_SABLONU = `Etkinlik Sonrası Anonim Geri Bildirim (2 dk)
1. Genel deneyim (1–5):
2. Masa güvenliği (X-Kartı / ortam rahatlığı) nasıldı?:
3. Süre ve başlangıç/bitiş saatleri uygun muydu?:
4. Bir sonraki etkinlikte hangi sistemi veya türü görmek istersin?:
5. Kulüp ekibine eklemek istediğin başka bir not:`;
