// RPG Külliyatı süzme, 4 soruluk "Bana RPG Öner" eşleştirici, görsel kapak kartları ve tür ayrımıyla kıyaslama.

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

const TEMA_RENK = {
  Fantezi: ['#2a1a1f', '#b45309', '#f59e0b'],
  'Karanlık Fantezi': ['#1b1116', '#991b1b', '#ef4444'],
  'Korku ve Gizem': ['#101c1c', '#115e59', '#2dd4bf'],
  'Bilimkurgu ve Siberpunk': ['#11162a', '#4338ca', '#38bdf8'],
  Tarihsel: ['#211a14', '#92400e', '#fbbf24'],
  Evrensel: ['#1b1b22', '#52525b', '#a1a1aa'],
};

const DAL_KISA = {
  'Masaüstü FRP': 'MASAÜSTÜ',
  'Bilgisayar ve Konsol RPG': 'DİJİTAL RPG',
  'Yazılı RP': 'YAZILI RP',
  'Solo RPG ve LARP': 'SOLO / LARP',
};

function kapakSvg(x) {
  const [c1, c2, c3] = TEMA_RENK[x.tema] || TEMA_RENK.Evrensel;
  const dalEtiket = DAL_KISA[x.dal] || 'RPG';
  const simge = x.dal === 'Masaüstü FRP'
    ? `<polygon points="278,16 304,31 304,61 278,76 252,61 252,31" fill="none" stroke="${c3}" stroke-width="2" opacity="0.75"/><polygon points="278,26 296,56 260,56" fill="none" stroke="${c3}" stroke-width="1.5" opacity="0.5"/>`
    : x.dal === 'Bilgisayar ve Konsol RPG'
      ? `<rect x="246" y="24" width="60" height="40" rx="8" fill="none" stroke="${c3}" stroke-width="2" opacity="0.75"/><circle cx="264" cy="44" r="6" fill="none" stroke="${c3}" stroke-width="1.5"/><circle cx="290" cy="40" r="3" fill="${c3}"/><circle cx="296" cy="48" r="3" fill="${c3}"/>`
      : x.dal === 'Yazılı RP'
        ? `<path d="M254 68 L298 24 M284 24 L298 24 L298 38 M250 72 L262 66" stroke="${c3}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.8"/>`
        : `<circle cx="278" cy="46" r="24" fill="none" stroke="${c3}" stroke-width="2" opacity="0.7"/><path d="M278 22 L283 41 L302 46 L283 51 L278 70 L273 51 L254 46 L273 41 Z" fill="${c3}" opacity="0.45"/>`;
  return `<svg class="kul-kapak" viewBox="0 0 320 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="g-${esc(x.id)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
    <rect width="320" height="92" fill="url(#g-${esc(x.id)})"/>
    ${simge}
    <text x="16" y="34" fill="#f1efec" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.2" opacity="0.85">${esc(dalEtiket)}</text>
    <text x="16" y="64" fill="#ffffff" font-family="system-ui,sans-serif" font-size="20" font-weight="700">${esc(x.yil)}</text>
  </svg>`;
}

export function kulliyatKartHtml(x, durum = '') {
  const oynadi = durum === 'oynadim';
  const listede = durum === 'listem';
  return `<li class="kul-kart">
    <a href="${esc(x.id)}/" aria-label="${esc(x.ad)} detay sayfası">${kapakSvg(x)}</a>
    <div class="kul-govde">
      <h3><a href="${esc(x.id)}/">${esc(x.ad)}</a></h3>
      <p class="kul-ozet">${esc(x.ozet)}</p>
      <p class="t-small muted" style="margin:0;">${esc(x.tema)} · ${esc(x.zorluk)}${x.acikLisans ? ' · Açık Lisans' : ''}</p>
      <div class="kul-alt">
        <a class="btn btn--secondary" href="${esc(x.id)}/">Detay</a>
        <button type="button" class="btn ${oynadi ? 'btn--primary' : 'btn--secondary'}" data-oynadim="${esc(x.id)}">${oynadi ? 'Oynadım ✓' : 'Oynadım'}</button>
        <button type="button" class="btn ${listede ? 'btn--primary' : 'btn--secondary'}" data-listem="${esc(x.id)}">${listede ? 'Listemde ✓' : 'Listem'}</button>
      </div>
    </div>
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
