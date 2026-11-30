// Bestiyer dizin sayfasının gövdesi: 11 mitoloji kategori vitrini + Oturum Destem + Varlık Kıyaslama + mitolojiye göre gruplu 100 varlık.
import { existsSync } from 'node:fs';
import { mitolojiArma } from './svg-armalar.mjs';
const OK = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const AD = { guc: 'GÜÇ', cev: 'ÇEV', day: 'DAY', zek: 'ZEK', bil: 'BİL', kar: 'KAR' };

export const mitolojiSlug = (s) => String(s || 'turk-anadolu')
  .toLocaleLowerCase('tr')
  .replace(/[ıİ]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const MITOLOJI_OZET = {
  'Türk': 'Bozkır, Altay ve Türk halk anlatılarından 50 özgün varlık: Tepegöz, Şahmeran, Albastı, Tulpar, Karakoncolos ve iyeler.',
  'Anadolu': 'Hattuşa, Frigya ve Antik Batı Anadolu tabletlerinden İlluyanka, Ullikummi, Kurunta\'nın Geyiği, Kibele\'nin Aslanı ve Telkhinler.',
  'Mezopotamya': 'Sümer, Akad, Babil ve Asur mitolojisinden ilksel tanrılar, koruyucular ve kadim canavarlar (Kenan ve Kuzey Arabistan ayrı tutulur).',
  'Kenan': 'Ugarit tabletleri ve Levant geleneğinden fırtına, deniz, savaş ve ölüm figürleri: Baal Hadad, Yam, Mot, Anat ve yedi başlı Lotan.',
  'Yunan': 'Antik Yunan destanlarının labirent, ada ve dağ varlıkları: Minotor, Medusa, Khimaira, Siren ve Hidra.',
  'İskandinav': 'Kuzey diyarlarının buz, orman ve mezar höyüğü efsaneleri.',
  'Slav': 'Kuzey ve Doğu Avrupa orman, nehir ve ocak ruhları.',
  'Mısır': 'Nil vadisi, Duat yeraltı nehri, çöl tapınakları ve kadim Mısır tanrıları: Ra, Horus, Osiris, Isis, Set, Nephthys, Geb, Nut, Şu, Tefnut, Hathor, Bastet, Amun, Mut, Khonsu, Khnum, Neith, Wadjet, Serqet, Khepri, Heryshef, Min, Apep, Anubis, Sekhmet, Sobek, Thoth ve Sfenks.',
  'Japon (Yokai)': 'Japon halk anlatılarından şekil değiştirenler, dağ ruhları ve kış efsaneleri.',
  'Kelt': 'İrlanda, İskoçya ve Britanya kıyılarının peri, göl ve gece anlatıları.',
  'Pers': 'Şehname ve Antik Pers destanlarının zirve kuşları, devleri ve koruyucuları.',
  'Afrika': 'Batı, Orta, Doğu ve Güney Afrika sözlü geleneğinden 10 varlık: Anansi, Grootslang, Tikoloshe, Asanbosam, Popobawa ve dahası.',
  'Maya': 'Yucatán ormanları ve Popol Vuh destanından Camazotz, Alux, Xtabay, Balam ve Zipacna.',
  'Aztek': 'Tenochtitlan göl ve gök mitolojisinden Quetzalcoatl Elçisi, Ahuizotl, Cipactli, Chaneque ve Tzitzimime.',
  'Klasik Fantastik': 'Masaüstü FRP zindanlarının vazgeçilmez klasikleri: Goblin, Ork, Ogre, İskelet, Zombi, Trol, Mimic, Lich ve Kan Tazısı (SRD 5.1 uyumlu).',
};

const MIT_KAPAK_ES = {
  turk: 'img/varlik/sahmeran.jpg',
  anadolu: 'img/varlik/illuyanka.jpg',
  mezopotamya: 'img/varlik/lamassu.jpg',
  kenan: 'img/varlik/baal-hadad.jpg',
  'klasik-fantastik': 'img/varlik/lich.jpg',
  yunan: 'img/varlik/minotor.jpg',
  iskandinav: 'img/varlik/draugr.jpg',
  slav: 'img/varlik/baba-yaga.jpg',
  misir: 'img/varlik/sfenks.jpg',
  'japon-yokai': 'img/varlik/kitsune.jpg',
  kelt: 'img/varlik/banshee.jpg',
  pers: 'img/varlik/simurg.jpg',
  afrika: 'img/varlik/anansi.jpg',
  maya: 'img/varlik/balam.jpg',
  aztek: 'img/varlik/quetzalcoatl-elcisi.jpg',
};
const mitFotoYol = (m) => {
  const s = mitolojiSlug(m);
  if (MIT_KAPAK_ES[s] && existsSync(MIT_KAPAK_ES[s])) return MIT_KAPAK_ES[s];
  if (existsSync(`img/foto/mit-${s}-k.jpg`)) return `img/foto/mit-${s}-k.jpg`;
  return '';
};

export function dizinGovde(varliklar, { esc, zorluk, DISCORD }) {
  const zNum = (v) => Number(zorluk(v.istatistik).replace(',', '.').split('/').reduce((a, c, i) => (i ? a / c : Number(c)), 0)) || 0;
  const sirali = [...varliklar].sort((x, y) => zNum(y) - zNum(x) || x.ad.localeCompare(y.ad, 'tr'));

  const cekirdek = (v) => `<dl class="statblock__core"><div><dt>Zırh sınıfı</dt><dd>${esc(v.istatistik.zs.split(' ')[0])}</dd></div><div><dt>Can puanı</dt><dd>${esc(v.istatistik.cp.split(' ')[0])}</dd></div><div><dt>Zorluk</dt><dd>${zorluk(v.istatistik)}</dd></div></dl>`;
  const yetenek = (v) => `<dl class="statblock__abil">${Object.entries(AD).map(([k, ad]) => `<div><dt>${ad}</dt><dd>${v.istatistik.yetenek[k]}</dd></div>`).join('')}</dl>`;
  const mini = (v) => `<div class="ui ui-panel statblock statblock--mini" role="img" aria-label="${esc(v.ad)} istatistik bloğu: zırh sınıfı ${esc(v.istatistik.zs)}, zorluk ${zorluk(v.istatistik)}"><p class="statblock__name">${esc(v.ad)}</p><p class="statblock__type">${esc(v.istatistik.tur)}</p>${cekirdek(v)}${yetenek(v)}</div>`;
  const tam = (v) => `<div class="ui ui-panel statblock statblock--tam" role="img" aria-label="${esc(v.ad)} istatistik bloğu: zırh sınıfı ${esc(v.istatistik.zs)}, zorluk ${zorluk(v.istatistik)}">
<p class="statblock__name">${esc(v.ad)}</p><p class="statblock__type">${esc(v.istatistik.tur)}</p>
${cekirdek(v)}
${yetenek(v)}
${(v.istatistik.ozellikler ?? []).slice(0, 2).map(([a, m]) => `<p><b>${esc(a)}.</b> ${esc(m)}</p>`).join('')}
</div>`;
  const satir = (v) => `<li data-ad="${esc(v.ad.toLocaleLowerCase('tr'))}" data-zorluk="${zNum(v)}" data-mitoloji="${esc(v.mitoloji || 'Türk')}" data-cevre="${esc(v.cevre || 'Bozkır')}"><span class="rows__name"><a href="${v.slug}/">${esc(v.ad)}</a></span><p>${esc(v.ozet)}</p><span class="rows__value">Zorluk ${zorluk(v.istatistik)}</span></li>`;

  const mitolojiler = [...new Set(varliklar.map((v) => v.mitoloji || 'Türk'))];
  const cevreler = [...new Set(varliklar.map((v) => v.cevre || 'Bozkır'))].sort((a, b) => a.localeCompare(b, 'tr'));

  // Mitolojiye göre açılır gruplar: tüm varlıklar tek bölümde, kapalı başlar (sayfa kısa kalır)
  const gruplar = mitolojiler.map((m) => ({
    mitoloji: m,
    slug: mitolojiSlug(m),
    liste: varliklar
      .filter((v) => (v.mitoloji || 'Türk') === m)
      .sort((x, y) => zNum(y) - zNum(x) || x.ad.localeCompare(y.ad, 'tr')),
  }));

  const liste = `  <section class="section bestiyer-liste" id="tum-varliklar" style="height:auto" hidden aria-labelledby="tum-h">
    <div class="wrap">
      <div class="section-head"><h2 id="tum-h">Tüm varlıklar. <span class="muted">Mitolojiye göre, ada tıkla.</span></h2></div>
      <div class="bestiyer-akordeon">
${gruplar.map((g) => `        <details class="bestiyer-grup" data-grup-mitoloji="${esc(g.mitoloji)}"><summary>${esc(g.mitoloji)} <span class="muted">${g.liste.length} varlık</span></summary><div class="ak-ic"><ul class="rows">${g.liste.map(satir).join('')}</ul><p class="t-small"><a class="link" href="mitoloji/${g.slug}/">${esc(g.mitoloji)} kategori sayfası</a></p></div></details>`).join('')}
      </div>
    </div>
  </section>`;

  const buyuk = sirali.filter((v) => zNum(v) >= 5).length;

  return `<main id="top">
  <section class="hero hero--split hero-bestiyer" data-enter aria-labelledby="h">
    <div class="wrap">
      <div class="hero-text grid hero-split">
        <div class="hero-copy span-6">
          <h1 id="h">Türk ve dünya mitolojisi bestiyeri: ${varliklar.length} varlık</h1>
          <p class="t-lead">${mitolojiler.length} mitoloji kategorisinde ${varliklar.length} özgün varlık: hikâyesi, macera kancaları ve D&amp;D 5e istatistikleriyle.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="#mitolojiler">Mitoloji kategorileri${OK}</a>
            <a class="btn btn--secondary" href="#ara">Ara ve süz</a>
            <button class="btn btn--secondary" type="button" id="b-rastgele">Rastgele varlık keşfet</button>
          </div>
          <dl class="hero-facts">
            <div><dt>Varlık</dt><dd>${varliklar.length}</dd></div>
            <div><dt>Mitoloji</dt><dd>${mitolojiler.length}</dd></div>
            <div><dt>Kurallar</dt><dd>D&amp;D 5e</dd></div>
          </dl>
        </div>
        <div class="hero-visual span-6 start-7">${tam(sirali[0])}${mini(sirali[0])}</div>
      </div>
    </div>
  </section>
  <section class="section bestiyer-ara" id="mitolojiler" aria-labelledby="mit-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="mit-h">${mitolojiler.length} mitoloji kategorisi. <span class="muted">İstediğin kökene doğrudan geç.</span></h2>
      </div>
      <ul class="mit-izgara">
        ${mitolojiler.map((m) => {
          const adet = varliklar.filter((v) => (v.mitoloji || 'Türk') === m).length;
          const fy = mitFotoYol(m);
          return `<li><a class="mit-kart${fy ? ' mit-kart--foto' : ''}" href="mitoloji/${mitolojiSlug(m)}/">${fy ? `<img class="mit-kart__foto" src="../${fy}" alt="" width="1280" height="720" loading="lazy">` : ''}<span class="mit-bant mit-bant--${mitolojiSlug(m)}" aria-hidden="true"></span><span class="mit-kart__arma">${mitolojiArma(m)}</span><span class="mit-kart__ad">${esc(m)}</span><span class="mit-kart__say">${adet} varlık</span><span class="mit-kart__ozet">${esc(MITOLOJI_OZET[m] || '')}</span></a></li>`;
        }).join('')}
      </ul>
      <p class="t-small muted" style="margin-top: var(--s-6);">Kategori fotoğrafları Wikimedia Commons'tan, serbest lisanslı. Sahipleri <a class="link" href="../gizlilik/">Gizlilik ve lisanslar</a> sayfasında.</p>
    </div>
  </section>
  <section class="section bestiyer-ara" id="deste-bolum" aria-labelledby="deste-h">
    <div class="wrap">
      <div class="section-head"><h2 id="deste-h">Masan için araçlar. <span class="muted">Tıkla ve aç.</span></h2></div>
      <div class="arac-kartlar">
        <details class="arac-kart" id="deste-kart">
          <summary><span class="arac-kart__ikon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7M9 17h7"/></svg></span><span class="arac-kart__metin"><b>Oturum Destem</b><span>Seçtiğin varlıkları tek A4'te yazdır</span></span><span class="arac-kart__git">Başla</span></summary>
          <div class="arac-kart__icerik">
            <div class="rapor-araclar">
            <form id="deste-ekle-form" class="form" novalidate>
              <div class="field field--full"><label for="ds-sec">Oturum destene varlık ekle</label><select id="ds-sec"></select></div>
              <div class="btn-row">
                <button type="submit" class="btn btn--primary">Desteye ekle</button>
                <button type="button" class="btn btn--secondary" id="ds-yazdir">Desteyi A4 yazdır</button>
                <button type="button" class="btn btn--secondary" id="ds-md">.md indir</button>
                <button type="button" class="btn btn--secondary" id="ds-temizle">Temizle</button>
              </div>
            </form>
            <p class="form__status" role="status" id="ds-durum"></p>
          </div>
          <article class="rapor" id="ds-kagit" style="margin-top: var(--s-4);" aria-live="polite"></article>
          </div>
        </details>
        <details class="arac-kart" id="kiyas-kart">
          <summary><span class="arac-kart__ikon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13M13 4l4 4-4 4M20 16H7M11 12l-4 4 4 4"/></svg></span><span class="arac-kart__metin"><b>Varlık Kıyasla</b><span>İki varlığı yan yana koy</span></span><span class="arac-kart__git">Başla</span></summary>
          <div class="arac-kart__icerik rapor-araclar" id="varlik-kiyas">
            <form id="vk-form" class="form" novalidate>
            <div class="field"><label for="vk-a">1. Varlık (Kıyasla)</label><select id="vk-a"></select></div>
            <div class="field"><label for="vk-b">2. Varlık (Kıyasla)</label><select id="vk-b"></select></div>
          </form>
          <div id="vk-sonuc" style="margin-top: var(--s-4);" aria-live="polite"></div>
          </div>
        </details>
      </div>
    </div>
  </section>
  <section class="section bestiyer-ara" id="ara" aria-label="Bestiyer arama ve süzgeç">
    <div class="wrap">
      <div class="btn-row" id="b-zor-hap" role="group" aria-label="Zorluk hızlı filtresi" style="margin-bottom: var(--s-3);">
        <button type="button" class="btn btn--primary" data-b-zor="hepsi" aria-pressed="true">Tüm zorluklar</button>
        <button type="button" class="btn btn--secondary" data-b-zor="dusuk" aria-pressed="false">Düşük (CR 1–3)</button>
        <button type="button" class="btn btn--secondary" data-b-zor="orta" aria-pressed="false">Orta (CR 4–6)</button>
        <button type="button" class="btn btn--secondary" data-b-zor="yuksek" aria-pressed="false">Yüksek (CR 7+)</button>
      </div>
      <form id="bestiyer-ara-form" class="form" novalidate>
        <div class="field"><label for="b-ara">Varlık ara</label>
          <input id="b-ara" type="search" autocomplete="off" placeholder="Örn. Tepegöz, Kitsune, orman"></div>
        <div class="field"><label for="b-mitoloji">Mitoloji / köken</label>
          <select id="b-mitoloji">
            <option value="hepsi">Tüm mitolojiler (${varliklar.length} varlık)</option>
            ${mitolojiler.map((m) => `<option value="${esc(m)}">${esc(m)} (${varliklar.filter((v) => (v.mitoloji || 'Türk ve Anadolu') === m).length})</option>`).join('')}
          </select></div>
        <div class="field"><label for="b-cevre">Çevre / bölge</label>
          <select id="b-cevre">
            <option value="hepsi">Tüm çevreler</option>
            ${cevreler.map((c) => `<option value="${esc(c)}">${esc(c)} (${varliklar.filter((v) => (v.cevre || 'Bozkır') === c).length})</option>`).join('')}
          </select></div>
        <div class="field"><label for="b-zorluk">Zorluk aralığı</label>
          <select id="b-zorluk">
            <option value="hepsi">Tüm zorluklar</option>
            <option value="dusuk">Düşük (Zorluk 1–3)</option>
            <option value="orta">Orta (Zorluk 4–6)</option>
            <option value="yuksek">Yüksek (Zorluk 7+)</option>
          </select></div>
      </form>
      <p id="b-sonuc" class="t-small muted" aria-live="polite" style="margin-top: var(--s-3);"></p>
    </div>
  </section>
${liste}

</main>`;
}
