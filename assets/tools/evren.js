// Yazılı RP (Discord, Telegram, Facebook) Evren Tanıtım Dosyası & Kural Kitapçığı üretici.

export const STANDART_KURALLAR = [
  { id: 'meta', ad: 'Metagaming yasaktır (oyun dışı bilgi karakter kararında kullanılamaz).' },
  { id: 'godmod', ad: 'Godmodding yasaktır (başkasının karakteri veya devleti adına kesin sonuç yazılamaz).' },
  { id: 'power', ad: 'Powerplay / gerçekçilik dışı ani güç sıçraması GM onayı olmadan yapılamaz.' },
  { id: 'gm', ad: 'Anlaşmazlıklarda ve savaş/diplomasi sonuçlarında GM kararı nihaidir.' },
  { id: 'saygi', ad: 'Oyun içi (IC) rekabet oyun dışına (OOC) taşınmaz; tüm üyelere saygı esastır.' },
];

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function evrenMetin(e = {}) {
  const p = e.platform || 'discord';
  const bas = (t) => (p === 'facebook' ? `=== ${t.toLocaleUpperCase('tr')} ===` : p === 'telegram' ? `**${t}**` : `## ${t}`);
  const kurallar = STANDART_KURALLAR.filter((k) => (e.kurallar || []).includes(k.id)).map((k) => k.ad);
  const ek = String(e.ekKural || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const tumKurallar = [...kurallar, ...ek];

  const parcalar = [
    bas(e.ad?.trim() || 'Yazılı RP Evren ve Kural Kitapçığı'),
    [e.tur?.trim(), e.donem?.trim(), e.guc?.trim()].filter(Boolean).join(' · '),
    e.catisma?.trim() ? `\n${bas('Ana Çatışma ve Hikâye')}\n${e.catisma.trim()}` : '',
    e.bolgeler?.trim() ? `\n${bas('Önemli Bölgeler ve Taraflar')}\n${e.bolgeler.trim()}` : '',
    e.turSuresi?.trim() ? `\n${bas('Tur Düzeni')}\n${e.turSuresi.trim()}` : '',
    tumKurallar.length ? `\n${bas('Kural Kitapçığı')}\n${tumKurallar.map((k, i) => `${i + 1}. ${k}`).join('\n')}` : '',
    e.basvuru?.trim() ? `\n${bas('Katılım ve Başvuru')}\n${e.basvuru.trim()}` : '',
  ].filter(Boolean);

  return parcalar.join('\n').trim();
}

export function evrenHtml(e = {}) {
  const kurallar = STANDART_KURALLAR.filter((k) => (e.kurallar || []).includes(k.id)).map((k) => k.ad);
  const ek = String(e.ekKural || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const tumKurallar = [...kurallar, ...ek];
  const meta = [e.tur?.trim(), e.donem?.trim(), e.guc?.trim()].filter(Boolean).join(' · ');

  return `<article class="rapor" id="evren-ozet">
<h1>${esc(e.ad?.trim() || 'Yazılı RP Evren ve Kural Kitapçığı')}</h1>
${meta ? `<p><b>${esc(meta)}</b></p>` : ''}
${e.catisma?.trim() ? `<h2>Ana Çatışma ve Hikâye</h2><p>${esc(e.catisma.trim()).replaceAll('\n', '<br>')}</p>` : ''}
${e.bolgeler?.trim() ? `<h2>Önemli Bölgeler ve Taraflar</h2><p>${esc(e.bolgeler.trim()).replaceAll('\n', '<br>')}</p>` : ''}
${e.turSuresi?.trim() ? `<h2>Tur Düzeni</h2><p>${esc(e.turSuresi.trim())}</p>` : ''}
${tumKurallar.length ? `<h2>Kural Kitapçığı</h2><ul>${tumKurallar.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
${e.basvuru?.trim() ? `<h2>Katılım ve Başvuru</h2><p>${esc(e.basvuru.trim()).replaceAll('\n', '<br>')}</p>` : ''}
</article>`;
}
