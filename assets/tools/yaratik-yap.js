// Özel Homebrew Yaratık ve SRD Statblock Oluşturucu.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function duzenleyici(puan) {
  const n = Math.max(1, Math.min(30, Number(puan) || 10));
  const d = Math.floor((n - 10) / 2);
  return `${n} (${d >= 0 ? '+' : ''}${d})`;
}

export function yaratikStatHtml(y) {
  const oz = String(y.ozellikler || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const ey = String(y.eylemler || '').split('\n').map((x) => x.trim()).filter(Boolean);
  return `<div class="ui ui-panel statblock">
<h2 class="statblock__name">${esc(y.ad || 'Yeni Varlık')}</h2>
<p class="statblock__type">${esc(y.tur || 'Orta boy canavar, tarafsız')}</p>
<dl class="statblock__core">
  <div><dt>Zırh sınıfı</dt><dd>${esc(y.zs || '14')}</dd></div>
  <div><dt>Can puanı</dt><dd>${esc(y.cp || '45 (6d8+18)')}</dd></div>
  <div><dt>Hız</dt><dd>${esc(y.hiz || '9 m')}</dd></div>
</dl>
<dl class="statblock__abil">
  <div><dt>GÜÇ</dt><dd>${duzenleyici(y.guc)}</dd></div>
  <div><dt>ÇEV</dt><dd>${duzenleyici(y.cev)}</dd></div>
  <div><dt>DAY</dt><dd>${duzenleyici(y.day)}</dd></div>
  <div><dt>ZEK</dt><dd>${duzenleyici(y.zek)}</dd></div>
  <div><dt>BİL</dt><dd>${duzenleyici(y.bil)}</dd></div>
  <div><dt>KAR</dt><dd>${duzenleyici(y.kar)}</dd></div>
</dl>
<p><b>Zorluk.</b> ${esc(y.zorluk || '2 (450 TP)')}</p>
${oz.length ? `<h3>Özellikler</h3>${oz.map((s) => `<p>${esc(s)}</p>`).join('')}` : ''}
${ey.length ? `<h3>Eylemler</h3>${ey.map((s) => `<p>${esc(s)}</p>`).join('')}` : ''}
</div>`;
}

export function yaratikMetin(y) {
  return [
    `${y.ad || 'Yeni Varlık'} — ${y.tur || 'Orta boy canavar'}`,
    `ZS: ${y.zs} | CP: ${y.cp} | Hız: ${y.hiz} | Zorluk: ${y.zorluk}`,
    `GÜÇ ${duzenleyici(y.guc)} | ÇEV ${duzenleyici(y.cev)} | DAY ${duzenleyici(y.day)} | ZEK ${duzenleyici(y.zek)} | BİL ${duzenleyici(y.bil)} | KAR ${duzenleyici(y.kar)}`,
    '',
    'Özellikler:',
    y.ozellikler || '-',
    '',
    'Eylemler:',
    y.eylemler || '-',
  ].join('\n');
}
