// Karakter Geçmişi ve 10 Soruluk Röportaj (oyuncular için A4 / Discord / Obsidian biyografi).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const SORULAR = [
  { id: 's1', soru: '1. Nerede büyüdün ve seni kim yetiştirdi?', ornek: 'Tuzlu bozkır sınırındaki bir kervansarayda, hancı teyzemin yanında.' },
  { id: 's2', soru: '2. Seni yola çıkaran kırılma anı neydi?', ornek: 'Kasabanın tek haritacısı kayboldu ve geride bana hitaben bir mektup bıraktı.' },
  { id: 's3', soru: '3. Şu an en çok ulaşmak istediğin somut amaç nedir?', ornek: 'Haritacıyı bulmak ve aile borcunu kapatmak.' },
  { id: 's4', soru: '4. En büyük korkun veya kaçındığın durum nedir?', ornek: 'Kapalı karanlık mahzenlerde yalnız kalmak.' },
  { id: 's5', soru: '5. Gruptan sakladığın küçük ya da büyük bir sır var mı?', ornek: 'Eski loncamdan izinsiz ayrıldım; beni arıyor olabilirler.' },
  { id: 's6', soru: '6. Karakterinin en belirgin kusuru nedir?', ornek: 'Haksızlık görünce planı bozup hemen atılırım.' },
  { id: 's7', soru: '7. Hayatta en çok değer verdiğin kişi veya eşya nedir?', ornek: 'Babamdan kalma kırık bakır pusula.' },
  { id: 's8', soru: '8. Diğer oyuncularla seni birbirine bağlayan ortak nokta ne?', ornek: 'Aynı fırtınada sığındığımız handa birbirimizin hayatını kurtardık.' },
  { id: 's9', soru: '9. Dışarıdan bakıldığında sende ilk fark edilen şey nedir?', ornek: 'Sol kaşımın üstündeki eski yara ve hep çamurlu çizmelerim.' },
  { id: 's10', soru: '10. GM\'in hikâyeye katmasını istediğin 1 düşman veya müttefik:', ornek: 'Eski kervanbaşı Davut (müttefik) ve vergi tahsildarı Kemal (rakip).' },
];

export function gecmisMetin({ ad = 'Karakter', sinif = '', cevaplar = {} } = {}) {
  const baslik = `${ad.trim() || 'Karakter'}${sinif.trim() ? ` (${sinif.trim()})` : ''} — Karakter Geçmişi`;
  return [
    `# ${baslik}`,
    '',
    ...SORULAR.filter((q) => (cevaplar[q.id] || '').trim()).map((q) => `**${q.soru}**\n${cevaplar[q.id].trim()}\n`),
  ].join('\n');
}

export function gecmisHtml({ ad = 'Karakter', sinif = '', cevaplar = {} } = {}) {
  const dolu = SORULAR.filter((q) => (cevaplar[q.id] || '').trim());
  return `<article class="rapor">
<h1>${esc(ad.trim() || 'Karakter')}${sinif.trim() ? ` <small>(${esc(sinif.trim())})</small>` : ''}</h1>
${dolu.length ? dolu.map((q) => `<h2>${esc(q.soru)}</h2><p>${esc(cevaplar[q.id].trim())}</p>`).join('') : '<p>Soldaki 10 sorudan dilediklerini yanıtla; karakter arka plan belgen burada oluşur.</p>'}
</article>`;
}
