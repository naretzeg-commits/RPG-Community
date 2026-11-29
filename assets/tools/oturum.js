// GM Oturum Hazırlık Kâğıdı mantığı (tamamen tarayıcıda, localStorage uyumlu).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function satirlar(metin) {
  return String(metin ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
}

export function oturumMetin(o = {}) {
  const baslik = o.ad?.trim() || 'Oturum Hazırlık Kâğıdı';
  const bolum = (ad, icerik) => {
    const l = satirlar(icerik);
    return l.length ? `\n## ${ad}\n${l.map((x) => `- ${x}`).join('\n')}` : '';
  };
  return [
    `# ${baslik}${o.tarih?.trim() ? ` (${o.tarih.trim()})` : ''}`,
    o.baslangic?.trim() ? `\n## Güçlü Başlangıç\n${o.baslangic.trim()}` : '',
    bolum('Olası Sahneler', o.sahneler),
    bolum('Sırlar ve İpuçları', o.sirlar),
    bolum('Önemli NPC\'ler', o.npcler),
    bolum('Mekânlar', o.mekanlar),
    bolum('Karşılaşmalar ve Ödüller', o.karsilasma),
  ].filter(Boolean).join('\n').trim();
}

export function oturumHtml(o = {}) {
  const baslik = esc(o.ad?.trim() || 'Oturum Hazırlık Kâğıdı');
  const tarih = o.tarih?.trim() ? ` <small>(${esc(o.tarih.trim())})</small>` : '';
  const bolum = (ad, icerik) => {
    const l = satirlar(icerik);
    return l.length ? `<h2>${ad}</h2><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  };
  return `<article class="rapor" id="oturum-ozet">
<h1>${baslik}${tarih}</h1>
${o.baslangic?.trim() ? `<h2>Güçlü Başlangıç</h2><p>${esc(o.baslangic.trim()).replaceAll('\n', '<br>')}</p>` : ''}
${bolum('Olası Sahneler', o.sahneler)}
${bolum('Sırlar ve İpuçları', o.sirlar)}
${bolum('Önemli NPC\'ler', o.npcler)}
${bolum('Mekânlar', o.mekanlar)}
${bolum('Karşılaşmalar ve Ödüller', o.karsilasma)}
</article>`;
}
