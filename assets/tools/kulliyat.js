// RPG Külliyatı süzme ve 4 soruluk "Bana RPG Öner" eşleştirici.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const DALLAR = ['Tümü', 'Masaüstü FRP', 'Bilgisayar ve Konsol RPG', 'Yazılı RP', 'Solo RPG ve LARP'];
export const TEMALAR = ['Tümü', 'Fantezi', 'Karanlık Fantezi', 'Korku ve Gizem', 'Bilimkurgu ve Siberpunk', 'Tarihsel', 'Evrensel'];
export const ZORLUKLAR = ['Tümü', 'Başlangıç', 'Orta', 'Derin'];

const katla = (s) => String(s || '')
  .replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' }[c]))
  .toLowerCase()
  .trim();

export function kulliyatSuz(veri, { ara = '', dal = 'Tümü', tema = 'Tümü', zorluk = 'Tümü', sadeceAcik = false } = {}) {
  const q = katla(ara);
  return veri.filter((x) => {
    if (dal !== 'Tümü' && x.dal !== dal) return false;
    if (tema !== 'Tümü' && x.tema !== tema) return false;
    if (zorluk !== 'Tümü' && x.zorluk !== zorluk) return false;
    if (sadeceAcik && !x.acikLisans) return false;
    if (q && !katla(`${x.ad} ${x.dal} ${x.tema} ${x.ozet}`).includes(q)) return false;
    return true;
  });
}

export function rpgOner(veri, { ortam = 'Masaüstü FRP', tema = 'Fantezi', zorluk = 'Başlangıç', ucretsiz = 'fark-etmez' } = {}) {
  return [...veri]
    .map((x) => {
      let puan = 0;
      if (x.dal === ortam) puan += 5;
      if (x.tema === tema || x.tema === 'Evrensel') puan += 3;
      if (x.zorluk === zorluk) puan += 2;
      if (ucretsiz === 'evet' && x.acikLisans) puan += 3;
      return { x, puan };
    })
    .sort((a, b) => b.puan - a.puan || a.x.ad.localeCompare(b.x.ad, 'tr'))
    .slice(0, 3)
    .map((r) => r.x);
}

export function kulliyatKartHtml(x, durum = '') {
  const araclar = (x.araclar || [])
    .map(([ad, url]) => `<a class="link" href="${esc(url)}">${esc(ad)}</a>`)
    .join(' · ');
  const oynadi = durum === 'oynadim';
  const listede = durum === 'listem';
  return `<li>
    <span class="rows__name"><a href="${esc(x.id)}/">${esc(x.ad)}</a> <span class="muted">(${esc(x.yil)})</span></span>
    <p>${esc(x.ozet)}<br><span class="muted">${esc(x.dal)} · ${esc(x.tema)} · ${esc(x.zorluk)}${x.acikLisans ? ' · Ücretsiz / Açık Lisans' : ''}</span>${araclar ? `<br><b>İlgili site araçları:</b> ${araclar}` : ''}</p>
    <span class="rows__value" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
      <button type="button" class="btn ${oynadi ? 'btn--primary' : 'btn--secondary'}" data-oynadim="${esc(x.id)}" style="min-height:38px;padding:4px 10px;">${oynadi ? 'Oynadım ✓' : 'Oynadım'}</button>
      <button type="button" class="btn ${listede ? 'btn--primary' : 'btn--secondary'}" data-listem="${esc(x.id)}" style="min-height:38px;padding:4px 10px;">${listede ? 'Listemde ✓' : 'Listem'}</button>
    </span>
  </li>`;
}

export function kiyaslaHtml(a, b) {
  if (!a || !b) return '<p class="muted">Karşılaştırmak için iki yapım seç.</p>';
  const araclar = (x) => (x.araclar || []).map(([ad, u]) => `<a class="link" href="${esc(u)}">${esc(ad)}</a>`).join(', ') || '—';
  return `<div class="rapor">
    <table>
      <thead><tr><th>Özellik</th><th>${esc(a.ad)}</th><th>${esc(b.ad)}</th></tr></thead>
      <tbody>
        <tr><td><b>Dal</b></td><td>${esc(a.dal)}</td><td>${esc(b.dal)}</td></tr>
        <tr><td><b>Tema</b></td><td>${esc(a.tema)}</td><td>${esc(b.tema)}</td></tr>
        <tr><td><b>Öğrenme eğrisi</b></td><td>${esc(a.zorluk)}</td><td>${esc(b.zorluk)}</td></tr>
        <tr><td><b>Ücretsiz / Açık Lisans</b></td><td>${a.acikLisans ? 'Evet' : 'Hayır / Ticari'}</td><td>${b.acikLisans ? 'Evet' : 'Hayır / Ticari'}</td></tr>
        <tr><td><b>Çıkış / Dönem</b></td><td>${esc(a.yil)}</td><td>${esc(b.yil)}</td></tr>
        <tr><td><b>Özet</b></td><td>${esc(a.ozet)}</td><td>${esc(b.ozet)}</td></tr>
        <tr><td><b>Site araçları</b></td><td>${araclar(a)}</td><td>${araclar(b)}</td></tr>
      </tbody>
    </table>
  </div>`;
}
