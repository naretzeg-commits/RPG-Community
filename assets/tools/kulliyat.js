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

const STEAM_KAPAK = new Set([
  'baldurs-gate-3', 'disco-elysium', 'planescape-torment', 'divinity-os2', 'fallout-new-vegas',
  'morrowind', 'skyrim', 'witcher-3', 'dragon-age-origins', 'mass-effect', 'pillars-of-eternity',
  'pathfinder-wotr', 'elden-ring', 'chrono-trigger', 'persona-5', 'final-fantasy-6', 'gothic',
  'mount-and-blade', 'kingdom-come', 'kotor', 'baldurs-gate-1-2', 'fallout-1-2', 'neverwinter-nights',
  'arcanum', 'vtm-bloodlines', 'cyberpunk-2077', 'dark-souls', 'final-fantasy-7', 'undertale',
  'pentiment', 'kenshi', 'gta-rp-fivem',
]);

const OZEL_KAPAK = {
  'dnd-5e': 'img/foto/duyuru-masa.jpg',
  'pathfinder-2e': 'img/foto/pf2e-kopru.jpg',
  'call-of-cthulhu': 'img/foto/sahne-fener.jpg',
  'vampire-v5': 'img/foto/sahne-kulup.jpg',
  'blades-in-the-dark': 'img/foto/gece-sokak-k.jpg',
  'fate-condensed': 'img/foto/galata-kule.jpg',
  cairn: 'img/foto/tema-korku-k.jpg',
  ironsworn: 'img/foto/ilk-oyun-kapak.jpg',
  'warhammer-frp': 'img/foto/tema-karanlik-k.jpg',
  'cyberpunk-red': 'img/foto/sahne-kulup.jpg',
  shadowrun: 'img/foto/tema-bilimkurgu-k.jpg',
  traveller: 'img/foto/tema-bilimkurgu-k.jpg',
  'mork-borg': 'img/foto/sahne-kiler.jpg',
  'savage-worlds': 'img/foto/dal-masaustu-k.jpg',
  'alien-rpg': 'img/foto/tema-bilimkurgu-k.jpg',
  symbaroum: 'img/foto/tema-korku-k.jpg',
  shadowdark: 'img/foto/sahne-kiler.jpg',
  'dungeon-world': 'img/foto/tema-fantezi-k.jpg',
  gurps: 'img/foto/baslangic-kit.jpg',
  starfinder: 'img/foto/tema-evrensel-k.jpg',
  'werewolf-wta': 'img/foto/tema-korku-k.jpg',
  'mage-mta': 'img/foto/tarihce-arsiv.jpg',
  'ulke-rp': 'img/foto/tema-tarihsel-k.jpg',
  'edebi-rp': 'img/foto/rp-arsiv.jpg',
  'pbp-discord': 'img/foto/dal-yazili-k.jpg',
  'forum-rp': 'img/foto/baslangic-kit.jpg',
  tyov: 'img/foto/gece-sokak-k.jpg',
  'salon-larp': 'img/foto/galata-cati.jpg',
  'nordic-larp': 'img/foto/mit-iskandinav-k.jpg',
};

export function kapakYolu(x) {
  if (STEAM_KAPAK.has(x.id)) return `img/kulliyat/${x.id}.jpg`;
  return OZEL_KAPAK[x.id] || 'img/foto/tema-fantezi-k.jpg';
}

export function kapakSvg(x, kok = '../') {
  const yol = kapakYolu(x);
  return `<div class="kul-kapak-sar"><img class="kul-kapak" src="${kok}${yol}" alt="${esc(x.ad)} kapak görseli" width="460" height="215" loading="lazy"><span class="kul-kapak-yil">${esc(x.yil)}</span></div>`;
}

export function kulliyatKartHtml(x, durum = '', kok = '../') {
  const oynadi = durum === 'oynadim';
  const listede = durum === 'listem';
  return `<li class="kul-kart">
    <a href="${esc(x.id)}/" aria-label="${esc(x.ad)} detay sayfası, ${esc(x.yil)}">${kapakSvg(x, kok)}</a>
    <div class="kul-govde">
      <h3><a href="${esc(x.id)}/">${esc(x.ad)}</a></h3>
      <p class="t-small muted" style="margin:0;">${esc(x.tema)} · ${esc(x.zorluk)}${x.acikLisans ? ' · Ücretsiz' : ''}</p>
      <div class="kul-alt">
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
