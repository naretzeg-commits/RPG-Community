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

const ZORLUK_SIRA = { 'Başlangıç': 0, Orta: 1, Derin: 2 };

export function rpgOner(veri, { ortam = 'Masaüstü FRP', tema = 'Fantezi', zorluk = 'Başlangıç', ucretsiz = 'fark-etmez' } = {}) {
  const maxPuan = ucretsiz === 'evet' ? 100 : 90;
  return [...veri]
    .map((x) => {
      let puan = 0;
      const nedenler = [];
      if (x.dal === ortam) { puan += 45; nedenler.push(x.dal); }
      if (x.tema === tema) { puan += 30; nedenler.push(x.tema); }
      else if (x.tema === 'Evrensel') { puan += 15; nedenler.push('Her temaya uyar'); }
      const zFark = Math.abs((ZORLUK_SIRA[x.zorluk] ?? 1) - (ZORLUK_SIRA[zorluk] ?? 1));
      if (zFark === 0) { puan += 15; nedenler.push(`${x.zorluk} seviye`); }
      else if (zFark === 1) { puan += 6; }
      if (ucretsiz === 'evet' && x.acikLisans) { puan += 10; nedenler.push('Ücretsiz / açık lisans'); }
      const uyum = Math.min(99, Math.max(25, Math.round((puan / maxPuan) * 100)));
      return {
        x: { ...x, _uyum: uyum, _gerekce: nedenler.slice(0, 3).join(' · ') },
        puan,
      };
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
  'dnd-5e': 'img/kulliyat/dnd-5e.jpg',
  'pathfinder-2e': 'img/kulliyat/pathfinder-2e.jpg',
  'call-of-cthulhu': 'img/kulliyat/call-of-cthulhu.jpg',
  'vampire-v5': 'img/kulliyat/vampire-v5.jpg',
  'blades-in-the-dark': 'img/kulliyat/blades-in-the-dark.jpg',
  'fate-condensed': 'img/kulliyat/fate-condensed.jpg',
  cairn: 'img/kulliyat/cairn.jpg',
  'dehlizler-ve-devler': 'img/kulliyat/dehlizler-ve-devler.png',
  ironsworn: 'img/kulliyat/ironsworn.jpg',
  'warhammer-frp': 'img/kulliyat/warhammer-frp.jpg',
  'cyberpunk-red': 'img/kulliyat/cyberpunk-red.jpg',
  shadowrun: 'img/kulliyat/shadowrun.jpg',
  traveller: 'img/kulliyat/traveller.jpg',
  'mork-borg': 'img/kulliyat/mork-borg.jpg',
  'savage-worlds': 'img/kulliyat/savage-worlds.jpg',
  'alien-rpg': 'img/kulliyat/alien-rpg.jpg',
  symbaroum: 'img/kulliyat/symbaroum.jpg',
  shadowdark: 'img/kulliyat/shadowdark.jpg',
  'dungeon-world': 'img/kulliyat/dungeon-world.jpg',
  gurps: 'img/kulliyat/gurps.jpg',
  starfinder: 'img/kulliyat/starfinder.jpg',
  'werewolf-wta': 'img/kulliyat/werewolf-wta.jpg',
  'mage-mta': 'img/kulliyat/mage-mta.jpg',
  'ulke-rp': 'img/kulliyat/ulke-rp.jpg',
  'edebi-rp': 'img/kulliyat/edebi-rp.jpg',
  'pbp-discord': 'img/kulliyat/pbp-discord.jpg',
  'forum-rp': 'img/kulliyat/forum-rp.jpg',
  tyov: 'img/kulliyat/tyov.jpg',
  'salon-larp': 'img/kulliyat/salon-larp.jpg',
  'nordic-larp': 'img/kulliyat/nordic-larp.jpg',
  'sunucu-rp': 'img/kulliyat/sunucu-rp.jpg',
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
  const gerekce = x._uyum
    ? `<p class="t-small" style="margin:4px 0 0;color:var(--accent);font-weight:600;">%${x._uyum} uyum${x._gerekce ? ` · ${esc(x._gerekce)}` : ''}</p>`
    : '';
  return `<li class="kul-kart">
    <a href="${esc(x.id)}/" aria-label="${esc(x.ad)} detay sayfası, ${esc(x.yil)}">${kapakSvg(x, kok)}</a>
    <div class="kul-govde">
      <h3><a href="${esc(x.id)}/">${esc(x.ad)}</a></h3>
      <p class="t-small muted" style="margin:0;">${esc(x.tema)} · ${esc(x.zorluk)}${x.acikLisans ? ' · Ücretsiz' : ''}</p>
      ${gerekce}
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
  return `<div class="rapor" style="overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%;">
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
