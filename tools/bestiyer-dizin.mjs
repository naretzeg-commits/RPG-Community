// Bestiyer dizin sayfasının gövdesi: mitoloji kategori vitrini + Oturum Destem + mitolojiye göre gruplu varlıklar.
import { existsSync } from 'node:fs';
import { mitolojiArma as temelArma } from './svg-armalar.mjs';
const OK = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const AD = { guc: 'GÜÇ', cev: 'ÇEV', day: 'DAY', zek: 'ZEK', bil: 'BİL', kar: 'KAR' };
const ekSar = (ic) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;vertical-align:-3px;margin-right:8px;opacity:.88;">${ic}</svg>`;
export const mitolojiArma = (ad) => {
  if (ad === 'Hint') return ekSar('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v5.5M12 14.5V20M4 12h5.5M14.5 12H20M6.3 6.3l3.9 3.9M13.8 13.8l3.9 3.9M17.7 6.3l-3.9 3.9M10.2 13.8l-3.9 3.9"/>');
  if (ad === 'Çin ve Doğu Asya') return ekSar('<path d="M4 19h16M6 19v-5h12v5M5 14l7-4 7 4M8 10V7h8v3M7 7l5-3 5 3"/>');
  if (ad === 'Yunan') return temelArma('Yunan ve Ege');
  if (ad === 'Pers') return temelArma('Pers ve İran');
  if (ad === 'Maya' || ad === 'Aztek') return temelArma('Maya ve Aztek');
  return temelArma(ad);
};

export const mitolojiSlug = (s) => String(s || 'turk-anadolu')
  .toLocaleLowerCase('tr')
  .replace(/[ıİ]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const MITOLOJI_OZET = {
  'Türk': 'Bozkır, Altay ve Türk halk anlatılarından 50 özgün varlık: Tepegöz, Şahmeran, Albastı, Tulpar, Karakoncolos ve iyeler.',
  'Anadolu': 'Hattuşa, Frigya ve Antik Batı Anadolu tabletlerinden İlluyanka, Ullikummi, Şeri ve Hurri, Agdistis, Kibele ve Hekate.',
  'Mezopotamya': 'Sümer, Akad, Babil ve Asur mitolojisinden Enki, Enlil, Enkidu, Marduk, Tiamat, İnanna, Lamassu ve kadim canavarlar.',
  'Kenan': 'Ugarit tabletleri ve Levant geleneğinden El, Aşera, Baal Hadad, Yam, Mot, Anat, Reşef, Kothar-wa-Khasis ve Lotan.',
  'Yunan': 'Antik Yunan destanlarının labirent, ada ve boğaz varlıkları: Minotor, Medusa, Kerberos, Skylla, Kiklop, Pegasos ve Hidra.',
  'İskandinav': 'Kuzey diyarlarının buz, deniz ve mezar höyüğü efsaneleri: Draugr, Valkür, Fenrir soyu, Kraken, Níðhögg, Fossegrim ve Mara.',
  'Slav': 'Doğu Avrupa orman, nehir ve ocak ruhları: Baba Yaga, Koşçey Ölümsüz, Leşiy, Vodyanoy, Rusalka, Kikimora, Liho ve Alkonost.',
  'Mısır': 'Nil vadisi, Duat yeraltı nehri, çöl tapınakları ve kadim Mısır tanrıları: Ra, Horus, Osiris, Isis, Set, Anubis, Sekhmet, Thoth ve Sfenks.',
  'Japon (Yokai)': 'Japon halk anlatılarından şekil değiştirenler, dağ ruhları ve kış efsaneleri: Kitsune, Tengu, Kappa, Oni, Yuki-Onna ve Jorogumo.',
  'Kelt': 'İrlanda, İskoçya ve Orkney kıyılarının peri ve deniz anlatıları: Banshee, Nuckelavee, Fomorian, Cù-Sìth, Redcap, Kelpie ve Selkie.',
  'Pers': 'Şehname ve Avesta destanlarının zirve kuşları, ejderhaları ve kadim varlıkları: Simurg, Zahhak, Div-i Sefid, Azhdaha, Ruh Kuşu ve Karkadann.',
  'Afrika': 'Batı, Orta, Doğu ve Güney Afrika sözlü geleneğinden 10 varlık: Anansi, Grootslang, Tikoloshe, Asanbosam, Popobawa ve dahası.',
  'Maya': 'Yucatán ormanları, Popol Vuh ve kodekslerden Kukulkan, Ah Puch, Chaac, Camazotz, Cabracán, Wayob, Balam ve Zipacna.',
  'Aztek': 'Tenochtitlan göl ve gök mitolojisinden Quetzalcoatl Elçisi, Xolotl, Tlaltecuhtli, Xiuhcoatl, Nagual, Cihuateteo, Ahuizotl ve Cipactli.',
  'Hint': 'Vedalar, Mahabharata, Ramayana ve Purana geleneğinden Garuda, Naga, Rakşasa, Asura, Vetala, Makara, Yakşa, Apsara, Pişaça ve Airavata.',
  'Çin ve Doğu Asya': 'Shan Hai Jing, Qing anlatıları ve Kore folklorundan Long, Qilin, Fenghuang, Taotie, Jiangshi, Huli Jing, Bai Ze, Pixiu, Nian ve Dokkaebi.',
  'Klasik Fantastik': 'Masaüstü FRP zindanlarının tanıdık yaratıkları: Kızıl Ejderha, Lich, Vampir, Trol, Ogre, Mimic, Kan Tazısı, Ork, İskelet, Zombi, Goblin ve Kobold (SRD 5.2 uyumlu).',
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
  hint: 'img/bestiyer/garuda.jpg',
  'cin-ve-dogu-asya': 'img/bestiyer/qilin.jpg',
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
  const mitolojiler = [...new Set(varliklar.map((v) => v.mitoloji || 'Türk'))];

  return `<main id="top">
  <section class="hero hero--split hero-bestiyer" data-enter aria-labelledby="h">
    <div class="wrap">
      <div class="hero-text grid hero-split">
        <div class="hero-copy span-6">
          <h1 id="h">Türk ve dünya mitolojisi bestiyeri: ${varliklar.length} varlık</h1>
          <p class="t-lead">${mitolojiler.length} mitoloji kategorisinde ${varliklar.length} özgün varlık: hikâyesi, macera kancaları ve D&amp;D 5e istatistikleriyle.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="#mitolojiler">Mitoloji kategorileri${OK}</a>
            <button class="btn btn--secondary" type="button" id="b-rastgele">Rastgele varlık getir</button>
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
        <h2 id="mit-h">${mitolojiler.length} mitoloji kategorisi.</h2>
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
      <div class="section-head"><h2 id="deste-h">Oturum Destem.</h2></div>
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
      </div>
    </div>
  </section>

</main>`;
}
