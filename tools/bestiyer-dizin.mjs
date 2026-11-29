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
  'Türk ve Anadolu': 'Bozkır, yayla ve Anadolu halk anlatılarından 50 özgün varlık: Tepegöz, Şahmeran, Albastı, Tulpar, Karakoncolos ve iyeler.',
  'Mezopotamya': 'Sümer, Babil ve Asur kabartmalarından kadim koruyucular ve fırtına varlıkları.',
  'Yunan ve Ege': 'Antik Ege ve Akdeniz destanlarının labirent, ada ve dağ varlıkları.',
  'İskandinav': 'Kuzey diyarlarının buz, orman ve mezar höyüğü efsaneleri.',
  'Slav': 'Kuzey ve Doğu Avrupa orman, nehir ve ocak ruhları.',
  'Mısır': 'Nil vadisi, çöl tapınakları ve yeraltı muhafızları.',
  'Japon (Yokai)': 'Japon halk anlatılarından şekil değiştirenler, dağ ruhları ve kış efsaneleri.',
  'Kelt': 'İrlanda, İskoçya ve Britanya kıyılarının peri, göl ve gece anlatıları.',
  'Pers ve İran': 'Şehname ve Antik Pers destanlarının zirve kuşları, devleri ve koruyucuları.',
  'Afrika': 'Batı, Orta ve Güney Afrika sözlü geleneğinin bilge ruhları ve nehir/mağara devleri.',
  'Maya ve Aztek': 'Mezoamerika orman, göl ve yeraltı Xibalba mitolojisi.',
};

const mitFoto = (m) => existsSync(`img/foto/mit-${mitolojiSlug(m)}.jpg`);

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
  const satir = (v) => `<li data-ad="${esc(v.ad.toLocaleLowerCase('tr'))}" data-ozet="${esc(v.ozet.toLocaleLowerCase('tr'))}" data-zorluk="${zNum(v)}" data-mitoloji="${esc(v.mitoloji || 'Türk ve Anadolu')}" data-cevre="${esc(v.cevre || 'Bozkır')}"><span class="rows__name"><a href="${v.slug}/">${esc(v.ad)}</a></span><p>${esc(v.ozet)}</p><span class="rows__value">Zorluk ${zorluk(v.istatistik)}</span></li>`;

  const mitolojiler = [...new Set(varliklar.map((v) => v.mitoloji || 'Türk ve Anadolu'))];
  const cevreler = [...new Set(varliklar.map((v) => v.cevre || 'Bozkır'))].sort((a, b) => a.localeCompare(b, 'tr'));

  // Mitolojiye göre temiz ayrılmış bölümler (her 5 varlık 1 ekranlık düzenli grup)
  const gruplar = [];
  for (const m of mitolojiler) {
    const mVarliklar = varliklar
      .filter((v) => (v.mitoloji || 'Türk ve Anadolu') === m)
      .sort((x, y) => zNum(y) - zNum(x) || x.ad.localeCompare(y.ad, 'tr'));
    const toplamParca = Math.ceil(mVarliklar.length / 5);
    for (let bas = 0; bas < mVarliklar.length; bas += 5) {
      const parcaNo = Math.floor(bas / 5) + 1;
      gruplar.push({
        mitoloji: m,
        slug: mitolojiSlug(m),
        baslik: toplamParca > 1 ? `${m} (${parcaNo}/${toplamParca})` : m,
        liste: mVarliklar.slice(bas, bas + 5),
      });
    }
  }

  const bolum = (g, n) => `  <section class="section bestiyer-liste" id="grup-${n + 1}" data-grup-mitoloji="${esc(g.mitoloji)}" aria-labelledby="grup-${n + 1}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6">
          <h2 id="grup-${n + 1}-h">${esc(g.baslik)} <span class="muted">· <a class="link" href="mitoloji/${g.slug}/">Kategori sayfası</a></span></h2>
          <ul class="rows">${g.liste.map(satir).join('')}</ul>
        </div>
        <div class="span-6 start-7 bestiyer-ornek">${tam(g.liste[0])}</div>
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
          <p class="t-lead">11 mitoloji kategorisinde ${varliklar.length} özgün varlık: hikâyesi, macera kancaları ve D&amp;D 5e istatistikleriyle.</p>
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
        <h2 id="mit-h">11 mitoloji kategorisi. <span class="muted">İstediğin kökene doğrudan geç.</span></h2>
      </div>
      <ul class="mit-izgara">
        ${mitolojiler.map((m) => {
          const adet = varliklar.filter((v) => (v.mitoloji || 'Türk ve Anadolu') === m).length;
          return `<li><a class="mit-kart${mitFoto(m) ? ' mit-kart--foto' : ''}" href="mitoloji/${mitolojiSlug(m)}/">${mitFoto(m) ? `<img class="mit-kart__foto" src="../img/foto/mit-${mitolojiSlug(m)}-k.jpg" alt="" width="1280" height="720" loading="lazy">` : ''}<span class="mit-bant mit-bant--${mitolojiSlug(m)}" aria-hidden="true"></span><span class="mit-kart__arma">${mitolojiArma(m)}</span><span class="mit-kart__ad">${esc(m)}</span><span class="mit-kart__say">${adet} varlık</span><span class="mit-kart__ozet">${esc(MITOLOJI_OZET[m] || '')}</span></a></li>`;
        }).join('')}
      </ul>
      <p class="t-small muted">Kategori fotoğrafları Wikimedia Commons'tan, serbest lisanslı. Sahipleri <a class="link" href="../gizlilik/">Gizlilik ve lisanslar</a> sayfasında.</p>
    </div>
  </section>
  <section class="section bestiyer-ara" id="deste-bolum" aria-labelledby="deste-h">
    <div class="wrap">
      <div class="section-head rapor-araclar">
        <h2 id="deste-h">Oturum Destem ve Varlık Kıyasla. <span class="muted">Seçtiğin varlıkları tek A4'te yazdır.</span></h2>
      </div>
      <div class="grid grid--top">
        <div class="span-6">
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
        <div class="span-6 start-7 rapor-araclar" id="varlik-kiyas">
          <form id="vk-form" class="form" novalidate>
            <div class="field"><label for="vk-a">1. Varlık (Kıyasla)</label><select id="vk-a"></select></div>
            <div class="field"><label for="vk-b">2. Varlık (Kıyasla)</label><select id="vk-b"></select></div>
          </form>
          <div id="vk-sonuc" style="margin-top: var(--s-4);" aria-live="polite"></div>
        </div>
      </div>
    </div>
  </section>
  <section class="section bestiyer-ara" id="ara" aria-label="Bestiyer arama ve süzgeç">
    <div class="wrap">
      <div class="btn-row" id="b-zor-hap" role="tablist" aria-label="Zorluk hızlı filtresi" style="margin-bottom: var(--s-3);">
        <button type="button" class="btn btn--primary" data-b-zor="hepsi" aria-selected="true">Tüm zorluklar</button>
        <button type="button" class="btn btn--secondary" data-b-zor="dusuk" aria-selected="false">Düşük (CR 1–3)</button>
        <button type="button" class="btn btn--secondary" data-b-zor="orta" aria-selected="false">Orta (CR 4–6)</button>
        <button type="button" class="btn btn--secondary" data-b-zor="yuksek" aria-selected="false">Yüksek (CR 7+)</button>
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
${gruplar.map(bolum).join('\n')}
  <section class="section" id="rakamlar" aria-labelledby="rakamlar-h">
    <div class="wrap">
      <div class="grid fill">
        <div class="section-head span-6">
          <h2 id="rakamlar-h">Bestiyerin içi. <span class="muted">Sayıların dökümü.</span></h2>
          <p>Her varlığın sayfasında hikâye, macera kancaları, istatistik bloğu, Obsidian (.md) / PNG kartı ve kaynak satırı var. İstatistikler oyun testinden geçmedi, dengelenmedi.</p>
        </div>
        <div class="span-6 start-7 stats" data-moment="counter-rolls">
          <div class="stat"><p class="t-stat">${varliklar.length}</p><p class="t-small muted">varlık</p></div>
          <div class="stat"><p class="t-stat">${mitolojiler.length}</p><p class="t-small muted">mitoloji kategorisi</p></div>
          <div class="stat"><p class="t-stat">${buyuk}</p><p class="t-small muted">büyük varlık (Zorluk 5+)</p></div>
        </div>
      </div>
    </div>
  </section>
</main>`;
}
