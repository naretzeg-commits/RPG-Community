// Kullanım: node build-kulliyat.mjs  →  kulliyat/index.html üretir (data/kulliyat.json).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { dalArma } from './tools/svg-armalar.mjs';

const veri = JSON.parse(readFileSync('data/kulliyat.json', 'utf8'));
assert.ok(veri.length >= 40, `en az 40 RPG külliyat kaydı olmalı, şu an ${veri.length}`);

const npc = readFileSync('araclar/npc/index.html', 'utf8');
const bas = npc.slice(0, npc.indexOf('<main id="top">'));
const alt = npc.slice(npc.indexOf('</main>'), npc.indexOf('<script type="module">'));
const son = npc.slice(npc.indexOf('<script type="module" src="../../assets/system.js">'));
const bir = (x) => x.replaceAll('../../', '../');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const baslik = `RPG Külliyatı: ${veri.length} Masaüstü FRP, CRPG, Yazılı RP ve Solo Oyun | RPG Community`;
const aciklama = `Masaüstü FRP, bilgisayar/konsol RPG'leri, yazılı RP ve solo RPG türlerinden ${veri.length} kült yapım, "Bana RPG Öner" seçicisi ve masaüstüne geçiş rehberi.`;

let head = bir(bas)
  .replace(/<title>.*?<\/title>/, `<title>${esc(baslik)}</title>`)
  .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(aciklama)}">`)
  .replace(/<meta property="og:title" content=".*?">/, '<meta property="og:title" content="RPG Külliyatı">')
  .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${esc(aciklama)}">`)
  .replace(/ aria-current="page"/g, '')
  .replace(/<a class="nav__link" href="[^"]*kulliyat\/">Külliyat<\/a>/, '<a class="nav__link" href="./" aria-current="page">Külliyat</a>')
  .replace(/<a class="nav__link" href="[^"]*">Araçlar<\/a>/, '<a class="nav__link" href="../araclar/">Araçlar</a>');

let foot = bir(alt)
  .replace(/<li><a href="[^"]*kulliyat\/">Külliyat<\/a><\/li>/, '<li><a href="./">Külliyat</a></li>')
  .replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, '<li><a href="../araclar/">Araçlar</a></li>');

const govde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-7 prose">
          <h1 id="h">RPG Külliyatı: ${veri.length} kült rol yapma oyunu</h1>
          <p class="t-lead">Masaüstü FRP'den bilgisayar CRPG'lerine, yazılı RP'den solo oyunlara: doğrudan istediğin bölüme atla, 4 soruda oyun bul veya yan yana kıyasla.</p>
          <nav class="icindekiler-bar" aria-label="Külliyat içindekiler ve doğrudan git">
            <a class="btn btn--primary" href="#oner">Bana RPG Öner</a>
            <a class="btn btn--secondary" href="#kiyasla">2 RPG Kıyasla</a>
            <a class="btn btn--secondary" href="#liste-bolum">${veri.length} Yapım Kartları</a>
            <a class="btn btn--secondary" href="tarihce/">RPG Tarihi (1974–2025)</a>
            <a class="btn btn--secondary" href="masaustu/">${dalArma('Masaüstü FRP')}Masaüstü FRP</a>
            <a class="btn btn--secondary" href="dijital/">${dalArma('Bilgisayar ve Konsol RPG')}Dijital RPG</a>
            <a class="btn btn--secondary" href="yazili-rp/">${dalArma('Yazılı RP')}Yazılı RP</a>
            <a class="btn btn--secondary" href="solo-larp/">${dalArma('Solo RPG ve LARP')}Solo &amp; LARP</a>
            <a class="btn btn--secondary" href="#gecis">CRPG → Masaüstü</a>
          </nav>
        </div>
        <div class="span-5 start-8">
          <div class="ui ui-panel statblock">
            <h2 class="statblock__name">4 Ana Dal</h2>
            <p class="statblock__type">Masaüstü · Dijital · Yazılı · Solo &amp; LARP</p>
            <dl class="statblock__core">
              <div><dt>Toplam Yapım</dt><dd>${veri.length}</dd></div>
              <div><dt>Masaüstü</dt><dd>${veri.filter((x) => x.dal === 'Masaüstü FRP').length}</dd></div>
              <div><dt>Dijital RPG</dt><dd>${veri.filter((x) => x.dal === 'Bilgisayar ve Konsol RPG').length}</dd></div>
            </dl>
            <p class="t-small muted">Uydurma puanlama veya korsan bağlantı yok; yalnızca güvenilir bilgi, açık kaynak alternatifler ve sitedeki hazırlık araçlarına doğrudan köprüler.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="motif-ayrac motif-ayrac--ic" aria-hidden="true"></div>
  <section class="section" id="dallar" aria-labelledby="dallar-h">
    <div class="wrap">
      <div class="section-head"><h2 id="dallar-h">Nereden başlamak istersin?</h2></div>
      <ul class="secenek-izgara">
        <li><a class="secenek secenek--dal" href="masaustu/">${dalArma('Masaüstü FRP')}<b>Masaüstü FRP</b><span>${veri.filter((x) => x.dal === 'Masaüstü FRP').length} oyun, arkadaşlarla masada</span></a></li>
        <li><a class="secenek secenek--dal" href="dijital/">${dalArma('Bilgisayar ve Konsol RPG')}<b>Dijital RPG</b><span>${veri.filter((x) => x.dal === 'Bilgisayar ve Konsol RPG').length} oyun, tek başına</span></a></li>
        <li><a class="secenek secenek--dal" href="yazili-rp/">${dalArma('Yazılı RP')}<b>Yazılı RP</b><span>${veri.filter((x) => x.dal === 'Yazılı RP').length} tür, Discord ve forum</span></a></li>
        <li><a class="secenek secenek--dal" href="solo-larp/">${dalArma('Solo RPG ve LARP')}<b>Solo ve LARP</b><span>${veri.filter((x) => x.dal === 'Solo RPG ve LARP').length} yapım, yalnız ya da canlı</span></a></li>
      </ul>
    </div>
  </section>

  <section class="section" id="oner" aria-labelledby="oner-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 prose">
          <h2 id="oner-h">Bana RPG öner. <span class="muted">4 soruda 3 oyun.</span></h2>
          <form id="oner-form" class="form" novalidate>
            <div class="field field--full"><label for="on-ortam">Nasıl oynamak istiyorsun?</label>
              <select id="on-ortam">
                <option value="Masaüstü FRP">Masaüstü FRP (arkadaşlarla / Discord'da)</option>
                <option value="Bilgisayar ve Konsol RPG">Bilgisayar / Konsol RPG (tek başına dijital)</option>
                <option value="Yazılı RP">Yazılı RP (Discord / Telegram / Forum)</option>
                <option value="Solo RPG ve LARP">Tek başına masaüstü (Solo RPG / LARP)</option>
              </select></div>
            <div class="field field--full"><label for="on-tema">Hangi atmosfer ilgini çekiyor?</label>
              <select id="on-tema">
                <option value="Fantezi">Klasik Fantezi</option>
                <option value="Karanlık Fantezi">Karanlık Fantezi</option>
                <option value="Korku ve Gizem">Korku, Gizem ve Dedektiflik</option>
                <option value="Bilimkurgu ve Siberpunk">Bilimkurgu ve Siberpunk</option>
                <option value="Tarihsel">Tarihsel ve Orta Çağ</option>
              </select></div>
            <div class="field"><label for="on-zorluk">Kural yoğunluğu</label>
              <select id="on-zorluk"><option value="Başlangıç">Hafif / Başlangıç</option><option value="Orta">Orta</option><option value="Derin">Derin / Taktiksel</option></select></div>
            <div class="field"><label for="on-ucretsiz">Ücretsiz / açık lisans önceliği</label>
              <select id="on-ucretsiz"><option value="evet">Evet, ücretsiz başlansın</option><option value="fark-etmez">Fark etmez</option></select></div>
          </form>
        </div>
        <div class="span-7">
          <h3>Senin için en uygun 3 öneri</h3>
          <ul class="kul-grid" id="oner-sonuc" style="margin-top: var(--s-3);" aria-live="polite"></ul>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="kiyasla" aria-labelledby="kiyasla-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="kiyasla-h">İki RPG'yi yan yana kıyasla. <span class="muted">Masaüstü FRP ve dijital oyunlar ayrı ayrı.</span></h2>
      </div>
      <form id="kiyas-form" class="form" novalidate>
        <div class="field field--full"><label for="ky-tur">Karşılaştırma kategorisi</label>
          <select id="ky-tur">
            <option value="Masaüstü FRP">Masaüstü FRP Sistemleri</option>
            <option value="Bilgisayar ve Konsol RPG">Bilgisayar ve Konsol RPG Oyunları</option>
            <option value="Yazılı RP">Yazılı RP Türleri</option>
            <option value="Solo RPG ve LARP">Solo RPG ve LARP</option>
            <option value="Tümü">Tüm Dallar (Karışık)</option>
          </select></div>
        <div class="field"><label for="ky-a">1. Yapım</label><select id="ky-a"></select></div>
        <div class="field"><label for="ky-b">2. Yapım</label><select id="ky-b"></select></div>
      </form>
      <div id="ky-sonuc" style="margin-top: var(--s-4);" aria-live="polite"></div>
    </div>
  </section>

  <section class="section" id="liste-bolum" aria-labelledby="liste-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="liste-h">Tam RPG külliyatı. <span class="muted">Ara, süz ve kendi RPG profilini işaretle.</span></h2>
      </div>
      <div class="ui ui-panel" id="profil-bar" style="margin-bottom: var(--s-4); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap: 12px;">
        <p id="profil-ozet" style="margin:0;">Oynadıkların: 0/${veri.length} · İstek listen: 0</p>
        <div class="btn-row">
          <button type="button" class="btn btn--primary" id="profil-png">RPG Profil Kartımı PNG İndir</button>
          <button type="button" class="btn btn--secondary" id="profil-sifirla">İşaretleri temizle</button>
        </div>
      </div>
      <p class="form__status" role="status" id="profil-durum"></p>
      <div class="btn-row" id="kl-dal-hap" role="tablist" aria-label="RPG dalı hızlı filtresi" style="margin-bottom: var(--s-3);"></div>
      <form id="kul-form" class="form" novalidate>
        <div class="field"><label for="kl-ara">Oyun veya anahtar sözcük ara</label>
          <input id="kl-ara" type="search" autocomplete="off" placeholder="Örn. Baldur's Gate, korku, d6, Osmanlı, solo"></div>
        <div class="field"><label for="kl-dal">RPG dalı</label><select id="kl-dal"></select></div>
        <div class="field"><label for="kl-tema">Tema</label><select id="kl-tema"></select></div>
        <div class="field"><label for="kl-zorluk">Öğrenme eğrisi</label><select id="kl-zorluk"></select></div>
        <div class="field field--full"><label for="kl-acik"><input type="checkbox" id="kl-acik"> Yalnızca ücretsiz / açık lisanslı sistem ve türler</label></div>
      </form>
      <p class="t-small muted" id="kl-sayac" style="margin-top: var(--s-4);" aria-live="polite"></p>
      <ul class="kul-grid" id="kl-liste" style="margin-top: var(--s-3);"></ul>
    </div>
  </section>

  <section class="section" id="gecis" aria-labelledby="gecis-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="gecis-h">Bilgisayar RPG'sinden masaüstüne geçiş. <span class="muted">Baldur's Gate 3, Skyrim veya Witcher oynadıysan zaten hazırsın.</span></h2>
      </div>
      <div class="grid grid--top">
        <div class="span-6 prose">
          <h3>BG3 ve CRPG'lerden masaüstüne 3 fark</h3>
          <ul>
            <li><b>1. Sınırsız seçenek:</b> Bilgisayarda diyalog kutusunda 4 seçenek vardır; masaüstünde aklına gelen her şeyi (avizeyi kesmek, muhafızla pazarlık etmek) deneyebilirsin.</li>
            <li><b>2. Bilgisayar yerine GM:</b> Hesaplamayı oyun motoru değil Oyun Yöneticisi (GM) ve fiziksel zarlar yürütür; kuralları ezberlemen gerekmez.</li>
            <li><b>3. Ortak hikâye:</b> Tek kahraman değil, 3–5 kişilik bir ekip olarak birbirinize alan açarak oynarsınız.</li>
          </ul>
        </div>
        <div class="span-6 start-7 prose">
          <h3>İlk masana 3 adımda otur</h3>
          <p>Ücretsiz Türkçe araçlarla bugün başlayabilirsin:</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="../araclar/ilk-oyun/">10 Dk İnteraktif İlk Oyun</a>
            <a class="btn btn--secondary" href="../araclar/baslangic/">İlk oyun başlangıç kiti</a>
            <a class="btn btn--secondary" href="../kulupler/">İlindeki FRP kulübünü bul</a>
            <a class="btn btn--secondary" href="../araclar/siniflar/">12 SRD sınıfına bak</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;

const script = `<script type="application/json" id="kulliyat-veri">${JSON.stringify(veri).replace(/</g, '\\u003c')}</script>
<script type="module">
import { DALLAR, TEMALAR, ZORLUKLAR, kulliyatSuz, rpgOner, kulliyatKartHtml, kiyaslaHtml } from '../assets/tools/kulliyat.js';
import { kartPngIndir } from '../assets/tools/disa-aktar.js';
const $ = (id) => document.getElementById(id);
const veri = JSON.parse($('kulliyat-veri').textContent);
const PROFIL_DEPO = 'rpgcommunity-kulliyat-profil-v1';
let profil = {};
try { const k = JSON.parse(localStorage.getItem(PROFIL_DEPO) || '{}'); if (k && typeof k === 'object') profil = k; } catch {}
function kaydetProfil() { try { localStorage.setItem(PROFIL_DEPO, JSON.stringify(profil)); } catch {} }

function guncelleProfilBar() {
  const oynanan = veri.filter((x) => profil[x.id] === 'oynadim');
  const liste = veri.filter((x) => profil[x.id] === 'listem');
  $('profil-ozet').textContent = 'Oynadıkların: ' + oynanan.length + '/' + veri.length + ' · İstek listen: ' + liste.length;
}

$('kl-dal').innerHTML = DALLAR.map((x) => '<option value="' + x + '">' + x + '</option>').join('');
if ($('kl-dal-hap')) {
  $('kl-dal-hap').innerHTML = DALLAR.map((x, i) => '<button type="button" class="btn ' + (i === 0 ? 'btn--primary' : 'btn--secondary') + '" data-kl-dal="' + x + '" aria-selected="' + (i === 0 ? 'true' : 'false') + '">' + x + '</button>').join('');
  $('kl-dal-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-kl-dal]');
    if (!b) return;
    $('kl-dal').value = b.dataset.klDal;
    cizListe();
  });
}
$('kl-tema').innerHTML = TEMALAR.map((x) => '<option value="' + x + '">' + x + '</option>').join('');
$('kl-zorluk').innerHTML = ZORLUKLAR.map((x) => '<option value="' + x + '">' + x + '</option>').join('');

function doldurKiyas() {
  const tur = $('ky-tur').value;
  const havuz = tur === 'Tümü' ? veri : veri.filter((x) => x.dal === tur);
  const sec = havuz.map((x) => '<option value="' + x.id + '">' + x.ad + '</option>').join('');
  $('ky-a').innerHTML = sec;
  $('ky-b').innerHTML = sec;
  if (havuz.length > 1) {
    $('ky-a').value = havuz[0].id;
    $('ky-b').value = havuz[1].id;
  }
  cizKiyas();
}

function cizKiyas() {
  const a = veri.find((x) => x.id === $('ky-a').value);
  const b = veri.find((x) => x.id === $('ky-b').value);
  $('ky-sonuc').innerHTML = kiyaslaHtml(a, b);
}

function cizOner() {
  const secilen = rpgOner(veri, {
    ortam: $('on-ortam').value,
    tema: $('on-tema').value,
    zorluk: $('on-zorluk').value,
    ucretsiz: $('on-ucretsiz').value,
  });
  $('oner-sonuc').innerHTML = secilen.map((x) => kulliyatKartHtml(x, profil[x.id] || '')).join('');
}

function klDalHapGuncelle() {
  const v = $('kl-dal').value;
  for (const b of document.querySelectorAll('#kl-dal-hap button[data-kl-dal]')) {
    const sec = b.dataset.klDal === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}

function cizListe() {
  klDalHapGuncelle();
  const sonuc = kulliyatSuz(veri, {
    ara: $('kl-ara').value,
    dal: $('kl-dal').value,
    tema: $('kl-tema').value,
    zorluk: $('kl-zorluk').value,
    sadeceAcik: $('kl-acik').checked,
  });
  $('kl-sayac').textContent = sonuc.length + ' yapım gösteriliyor.';
  $('kl-liste').innerHTML = sonuc.length
    ? sonuc.map((x) => kulliyatKartHtml(x, profil[x.id] || '')).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>Filtreleri gevşetip tekrar dene.</p><span class="rows__value">0</span></li>';
  guncelleProfilBar();
}

document.addEventListener('click', (e) => {
  const o = e.target.closest('button[data-oynadim]');
  if (o) {
    const id = o.dataset.oynadim;
    profil[id] = profil[id] === 'oynadim' ? '' : 'oynadim';
    kaydetProfil(); cizOner(); cizListe();
    return;
  }
  const l = e.target.closest('button[data-listem]');
  if (l) {
    const id = l.dataset.listem;
    profil[id] = profil[id] === 'listem' ? '' : 'listem';
    kaydetProfil(); cizOner(); cizListe();
  }
});

$('profil-sifirla')?.addEventListener('click', () => {
  profil = {};
  kaydetProfil(); cizOner(); cizListe();
  $('profil-durum').textContent = 'Profil işaretleri temizlendi.';
});

$('profil-png')?.addEventListener('click', () => {
  const oynanan = veri.filter((x) => profil[x.id] === 'oynadim');
  const istek = veri.filter((x) => profil[x.id] === 'listem');
  const dalSay = new Map();
  for (const x of oynanan) dalSay.set(x.dal, (dalSay.get(x.dal) || 0) + 1);
  const favoriDal = [...dalSay.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || 'Henüz seçilmedi';
  kartPngIndir({
    baslik: 'RPG Community — Oyuncu Profilim',
    alt: 'Oynanan: ' + oynanan.length + '/' + veri.length + ' · İstek Listesi: ' + istek.length + ' · Favori Dal: ' + favoriDal,
    satirlar: [
      'Oynadıklarım: ' + (oynanan.length ? oynanan.slice(0, 10).map((x) => x.ad).join(', ') + (oynanan.length > 10 ? ' (+' + (oynanan.length - 10) + ')' : '') : 'Henüz işaretlenmedi'),
      'Sıradaki Listem: ' + (istek.length ? istek.slice(0, 8).map((x) => x.ad).join(', ') : 'Henüz eklenmedi'),
    ],
    dosyaAdi: 'rpg-profil-kartim.png',
  });
  $('profil-durum').textContent = 'rpg-profil-kartim.png indirildi.';
});

$('oner-form').addEventListener('change', cizOner);
$('oner-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); cizOner(); });
$('kul-form').addEventListener('input', cizListe);
$('kul-form').addEventListener('change', cizListe);
$('kul-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); cizListe(); });

$('ky-tur').addEventListener('change', doldurKiyas);
$('ky-a').addEventListener('change', cizKiyas);
$('ky-b').addEventListener('change', cizKiyas);
$('kiyas-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); cizKiyas(); });

cizOner();
doldurKiyas();
cizListe();
</script>
`;

mkdirSync('kulliyat', { recursive: true });
writeFileSync('kulliyat/index.html', `${head}<main id="top">\n${govde}\n${foot}${script}${bir(son)}`);

// ---- 4 Dal Alt Sayfası: kulliyat/<slug>/index.html
const DAL_SAYFALARI = [
  { slug: 'masaustu', dal: 'Masaüstü FRP', ozet: 'Masa başında veya Discord sesli odalarında zar, kural ve ortak hayal gücüyle oynanan kült masaüstü FRP sistemleri.' },
  { slug: 'dijital', dal: 'Bilgisayar ve Konsol RPG', ozet: 'CRPG, ARPG ve JRPG tarihine damga vurmuş kült bilgisayar ve konsol rol yapma oyunları.' },
  { slug: 'yazili-rp', dal: 'Yazılı RP', ozet: 'Discord, Telegram, Facebook ve forumlarda eşzamansız metinle oynanan ülke ve edebi rol yapma türleri.' },
  { slug: 'solo-larp', dal: 'Solo RPG ve LARP', ozet: 'Tek başına (GM olmadan) oynanan solo RPG sistemleri ve canlı rol yapma (LARP) ekolleri.' },
];

for (const d of DAL_SAYFALARI) {
  const liste = veri.filter((x) => x.dal === d.dal);
  const diger = DAL_SAYFALARI.filter((x) => x.slug !== d.slug)
    .map((x) => `<a class="btn btn--secondary" href="../${x.slug}/">${esc(x.dal)}</a>`).join(' ');
  const h2 = bas
    .replace(/<title>.*?<\/title>/, `<title>${esc(d.dal)} — RPG Külliyatı (${liste.length} yapım) | RPG Community</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(d.ozet)}">`)
    .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${esc(d.dal)} — RPG Külliyatı">`)
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${esc(d.ozet)}">`)
    .replace(/ aria-current="page"/g, '')
    .replace(/<a class="nav__link" href="[^"]*kulliyat\/">Külliyat<\/a>/, '<a class="nav__link" href="../" aria-current="page">Külliyat</a>')
    .replace(/<a class="nav__link" href="[^"]*">Araçlar<\/a>/, '<a class="nav__link" href="../../araclar/">Araçlar</a>');
  const f2 = alt
    .replace(/<li><a href="[^"]*kulliyat\/">Külliyat<\/a><\/li>/, '<li><a href="../">Külliyat</a></li>')
    .replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, '<li><a href="../../araclar/">Araçlar</a></li>');
  const g2 = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="section-head">
        <p><a class="link" href="../">Tüm RPG Külliyatı (${veri.length} yapım)</a></p>
        <h1 id="h">${dalArma(d.dal)}${esc(d.dal)} (${liste.length} yapım)</h1>
        <p class="t-lead">${esc(d.ozet)}</p>
      </div>
      <ul class="rows">
        ${liste.map((x) => {
          const araclar = (x.araclar || []).map(([ad, u]) => `<a class="link" href="${esc(u.replace(/^\.\.\//, '../../'))}">${esc(ad)}</a>`).join(' · ');
          return `<li><span class="rows__name"><a href="../${esc(x.id)}/">${esc(x.ad)}</a> <span class="muted">(${esc(x.yil)})</span></span><p>${esc(x.ozet)}<br><span class="muted">${esc(x.tema)} · ${esc(x.zorluk)}${x.acikLisans ? ' · Ücretsiz / Açık Lisans' : ''}</span>${araclar ? `<br><b>İlgili site araçları:</b> ${araclar}` : ''}</p><span class="rows__value">${esc(x.zorluk)}</span></li>`;
        }).join('\n        ')}
      </ul>
      <div style="margin-top: var(--s-6);">
        <h2>Diğer RPG dalları</h2>
        <div class="btn-row" style="margin-top: var(--s-3);">${diger}</div>
      </div>
    </div>
  </section>`;
  mkdirSync(`kulliyat/${d.slug}`, { recursive: true });
  writeFileSync(`kulliyat/${d.slug}/index.html`, `${h2}<main id="top">\n${g2}\n${f2}${son}`);
}

// ---- 60 RPG Detay Sayfası: kulliyat/<id>/index.html
const OZEL_NOTLAR = {
  'baldurs-gate-3': {
    neden: ['D&D 5e kurallarını yüksek prodüksiyonlu sıra tabanlı taktikle birleştirir.', 'Hemen her görev savaş, diyalog, gizlilik veya çevre etkileşimiyle farklı yollardan çözülebilir.', '4 kişiye kadar co-op desteğiyle masaüstü ekip hissini dijitalde verir.'],
    ipucu: 'CRPG türüne ilk kez giriyorsan Kâşif zorluğuyla başla; büyü ve sınıf mantığını masaüstüne taşımak için 12 SRD Sınıf ve 144 Büyü rehberine göz at.',
  },
  'mount-and-blade': {
    neden: ['Hiçbir çizgisel görev dayatmadan kendi klanını, krallığını veya paralı asker bölüğünü kurmanı sağlar.', 'Yönlü kılıç dövüşü ve yüzlerce askerli meydan/kale kuşatmalarını tek karakter perspektifinden yaşatır.', 'Türkiye\'de çıkmış en güçlü açık uçlu Orta Çağ sandbox RPG deneyimidir.'],
    ipucu: 'İlk saatlerde turnuva ve kervan görevleriyle ekip kur; kendi feodal hikâyeni yazılı RP\'ye taşımak için RP Masası ve Bölge Defteri\'ni deneyebilirsin.',
  },
  'disco-elysium': {
    neden: ['Savaş mekaniği olmadan, 24 farklı iç ses ve beceriyle tamamen diyalog ve dedektiflik üzerine kuruludur.', 'Başarısız zar atışları bile hikâyeyi tıkatmaz; çoğu zaman en unutulmaz sahneleri açar.'],
    ipucu: 'Mükemmel karakter kurmaya çalışma; kusurlu bir dedektif seçmek ve başarısız zarlara gülmek oyunun en keyifli yanıdır.',
  },
  'dnd-5e': {
    neden: ['Dünyada ve Türkiye\'de en kolay masa ve oyuncu bulunan masaüstü FRP sistemidir.', 'SRD 5.1/5.2 açık lisansı sayesinde temel kurallara ve sitedeki tüm hazırlık araçlarına ücretsiz erişebilirsin.'],
    ipucu: 'İlk oturumda tüm kitabı okumaya çalışma; Başlangıç Kiti\'ndeki 4 hazır karakterden birini seçip hemen 1. seviyeden başla.',
  },
  'pathfinder-2e': {
    neden: ['Üç Eylem Ekonomisi ve ±10 kritik kuralıyla her turda anlamlı taktiksel kararlar sunar.', 'ORC açık lisansı sayesinde tüm sınıflar, büyüler ve yaratıklar yasal olarak ücretsizdir.'],
    ipucu: '1. seviyeden başla ve 3. eylemini saldırmak yerine kalkan kaldırma, konum alma veya müttefikine destek için kullan.',
  },
  'witcher-3': {
    neden: ['Slav folklorundan beslenen canavar kontratları ve gri ahlaki seçimleriyle öne çıkar.', 'Yan görevlerin kalitesi çoğu oyunun ana hikâyesiyle yarışır.'],
    ipucu: 'Kontratlara gitmeden önce yaratığın zayıflıklarını bestiyerden okumak hem atmosferi hem savaş keyfini katlar.',
  },
};

function detayNotu(x) {
  if (OZEL_NOTLAR[x.id]) return OZEL_NOTLAR[x.id];
  const neden = [
    `${x.dal} alanında ${x.tema.toLocaleLowerCase('tr')} atmosferini en güçlü temsil eden yapımlardan biridir.`,
    x.acikLisans
      ? 'Ücretsiz / açık lisans erişimi sayesinde maliyetsiz biçimde denemeye ve toplulukla paylaşmaya uygundur.'
      : `${x.yil} döneminden bu yana türün tasarım dilini ve oyuncu beklentilerini şekillendiren kalıcı bir etkiye sahiptir.`,
    `Öğrenme eğrisi "${x.zorluk}" düzeyindedir; ${x.zorluk === 'Başlangıç' ? 'yeni oyuncular için rahat bir giriş sunar.' : x.zorluk === 'Orta' ? 'hem yeni hem deneyimli oyuncular için dengeli bir derinlik sunar.' : 'sistem ve taktik derinliğini seven oyunculara uzun soluklu alan açar.'}`,
  ];
  const ipucu = x.dal === 'Masaüstü FRP'
    ? 'İlk oturumu 2–3 saatlik tek oturumluk (one-shot) bir senaryo ve 0. oturum güvenlik konuşmasıyla açmak grubu hızla ısıtır.'
    : x.dal === 'Yazılı RP'
      ? 'Başlamadan önce net tur süresi (24–48 saat) ve kısa bir evren/kural kitapçığı belirlemek oyunun tıkanmasını önler.'
      : x.dal === 'Solo RPG ve LARP'
        ? 'Kısa 20–30 dakikalık sahnelerle başlamak ve her sahnede tek bir somut soru/hedef koymak akışı kolaylaştırır.'
        : 'İlk oynayışta rehberlere boğulmadan kendi karakter kararlarına sadık kalmak rol yapma keyfini en üstte tutar.';
  return { neden, ipucu };
}

const dalSlugMap = new Map(DAL_SAYFALARI.map((d) => [d.dal, d.slug]));
for (let i = 0; i < veri.length; i++) {
  const x = veri[i];
  const dSlug = dalSlugMap.get(x.dal) || 'masaustu';
  const not = detayNotu(x);
  const onceki = veri[(i - 1 + veri.length) % veri.length];
  const sonraki = veri[(i + 1) % veri.length];
  const benzerler = veri
    .filter((y) => y.id !== x.id)
    .map((y) => ({ y, p: (y.tema === x.tema ? 3 : 0) + (y.dal === x.dal ? 2 : 0) + (y.zorluk === x.zorluk ? 1 : 0) }))
    .sort((a, b) => b.p - a.p || a.y.ad.localeCompare(b.y.ad, 'tr'))
    .slice(0, 3)
    .map((r) => r.y);
  const aracBtn = (x.araclar || [])
    .map(([ad, u]) => `<a class="btn btn--secondary" href="${esc(u.replace(/^\.\.\//, '../../'))}">${esc(ad)}</a>`)
    .join(' ');
  const h3 = bas
    .replace(/<title>.*?<\/title>/, `<title>${esc(x.ad)} — ${esc(x.dal)} Rehberi | RPG Community</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(x.ad)} (${esc(x.yil)}): ${esc(x.ozet)}">`)
    .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${esc(x.ad)} — RPG Külliyatı">`)
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${esc(x.ozet)}">`)
    .replace(/ aria-current="page"/g, '')
    .replace(/<a class="nav__link" href="[^"]*kulliyat\/">Külliyat<\/a>/, '<a class="nav__link" href="../" aria-current="page">Külliyat</a>')
    .replace(/<a class="nav__link" href="[^"]*">Araçlar<\/a>/, '<a class="nav__link" href="../../araclar/">Araçlar</a>');
  const f3 = alt
    .replace(/<li><a href="[^"]*kulliyat\/">Külliyat<\/a><\/li>/, '<li><a href="../">Külliyat</a></li>')
    .replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, '<li><a href="../../araclar/">Araçlar</a></li>');
  const g3 = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-7 prose">
          <p><a class="link" href="../">RPG Külliyatı</a> · <a class="link" href="../${dSlug}/">${esc(x.dal)}</a></p>
          <h1 id="h">${esc(x.ad)}</h1>
          <p class="t-lead">${esc(x.ozet)}</p>
          <div class="btn-row" style="margin-top: var(--s-4);">
            <button type="button" class="btn btn--secondary" id="kl-oynadim">Oynadım</button>
            <button type="button" class="btn btn--secondary" id="kl-listem">Listeme ekle</button>
            <button type="button" class="btn btn--secondary" id="kl-png">Öneri kartı PNG indir</button>
          </div>
          <p class="form__status" role="status" id="kl-durum"></p>
          <h2>Neden öne çıkıyor?</h2>
          <ul>${not.neden.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
          <h2>İlk kez başlayana not</h2>
          <p>${esc(not.ipucu)}</p>
          ${aracBtn ? `<h2>Bu oyunla uyumlu site araçları</h2><div class="btn-row" style="margin-top: var(--s-3);">${aracBtn}</div>` : ''}
          <nav class="btn-row" aria-label="Diğer RPG yapımları" style="margin-top: var(--s-6);">
            <a class="btn btn--secondary" href="../${esc(onceki.id)}/">Önceki: ${esc(onceki.ad)}</a>
            <a class="btn btn--secondary" href="../${esc(sonraki.id)}/">Sonraki: ${esc(sonraki.ad)}</a>
          </nav>
        </div>
        <div class="span-5 start-8">
          <div class="ui ui-panel statblock">
            <h2 class="statblock__name">${esc(x.ad)}</h2>
            <p class="statblock__type">${esc(x.dal)} · ${esc(x.tema)}</p>
            <dl class="statblock__core">
              <div><dt>Çıkış / Dönem</dt><dd>${esc(x.yil)}</dd></div>
              <div><dt>Öğrenme Eğrisi</dt><dd>${esc(x.zorluk)}</dd></div>
              <div><dt>Açık Lisans</dt><dd>${x.acikLisans ? 'Evet' : 'Ticari'}</dd></div>
            </dl>
            <p class="t-small muted">Başka bir oyunla kıyaslamak için <a class="link" href="../#kiyasla">Yan yana kıyasla</a> aracını açabilirsin.</p>
          </div>
          <div style="margin-top: var(--s-6);">
            <h2>Benzer RPG'ler</h2>
            <ul class="rows" style="margin-top: var(--s-3);">
              ${benzerler.map((b) => `<li><span class="rows__name"><a href="../${esc(b.id)}/">${esc(b.ad)}</a></span><p>${esc(b.ozet)}</p><span class="rows__value">${esc(b.zorluk)}</span></li>`).join('\n              ')}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>`;
  const detayScript = `<script type="module">
import { kartPngIndir } from '../../assets/tools/disa-aktar.js';
const ID = ${JSON.stringify(x.id)};
const AD = ${JSON.stringify(x.ad).replace(/</g, '\\u003c')};
const ALT = ${JSON.stringify(`${x.dal} · ${x.tema} · ${x.zorluk} · ${x.yil}`).replace(/</g, '\\u003c')};
const OZET = ${JSON.stringify(x.ozet).replace(/</g, '\\u003c')};
const IPC = ${JSON.stringify(not.ipucu).replace(/</g, '\\u003c')};
const DEPO = 'rpgcommunity-kulliyat-profil-v1';
const btnO = document.getElementById('kl-oynadim');
const btnL = document.getElementById('kl-listem');
const durum = document.getElementById('kl-durum');
let p = {};
try { const k = JSON.parse(localStorage.getItem(DEPO) || '{}'); if (k && typeof k === 'object') p = k; } catch {}
function ciz() {
  const o = p[ID] === 'oynadim', l = p[ID] === 'listem';
  btnO.className = 'btn ' + (o ? 'btn--primary' : 'btn--secondary');
  btnO.textContent = o ? 'Oynadım ✓' : 'Oynadım';
  btnL.className = 'btn ' + (l ? 'btn--primary' : 'btn--secondary');
  btnL.textContent = l ? 'Listemde ✓' : 'Listeme ekle';
}
btnO?.addEventListener('click', () => { p[ID] = p[ID] === 'oynadim' ? '' : 'oynadim'; try { localStorage.setItem(DEPO, JSON.stringify(p)); } catch {} ciz(); durum.textContent = p[ID] ? AD + ' oynadıklarına eklendi.' : 'İşaret kaldırıldı.'; });
btnL?.addEventListener('click', () => { p[ID] = p[ID] === 'listem' ? '' : 'listem'; try { localStorage.setItem(DEPO, JSON.stringify(p)); } catch {} ciz(); durum.textContent = p[ID] ? AD + ' listene eklendi.' : 'İşaret kaldırıldı.'; });
document.getElementById('kl-png')?.addEventListener('click', () => {
  kartPngIndir({ baslik: AD, alt: ALT, satirlar: [OZET, 'İlk kez başlayana: ' + IPC], dosyaAdi: ID + '-onerisi.png' });
  durum.textContent = ID + '-onerisi.png indirildi.';
});
ciz();
</script>\n`;
  mkdirSync(`kulliyat/${x.id}`, { recursive: true });
  writeFileSync(`kulliyat/${x.id}/index.html`, `${h3}<main id="top">\n${g3}\n${f3}${detayScript}${son}`);
}

// ---- RPG Tarihi Zaman Çizelgesi: kulliyat/tarihce/index.html
const TARIHCE = [
  { yil: '1974', baslik: 'Dungeons & Dragons ve Masaüstü FRP\'nin Doğuşu', metin: 'Masaüstü savaş oyunlarından rol yapma oyununa geçiş: sınıf, seviye, çok yüzlü zarlar ve Oyun Yöneticisi (GM) kavramı doğdu.', baglar: ['dnd-5e'] },
  { yil: '1977', baslik: 'Traveller ile Bilimkurgu ve Uzay Operası', metin: 'Kılıç-büyü dışında yıldız sistemleri, gemi borçları ve kariyer odaklı karakter yaratımı masaüstüne taşındı.', baglar: ['traveller'] },
  { yil: '1981', baslik: 'Call of Cthulhu: Araştırma ve Kozmik Korku', metin: 'Güçlenen kahramanlar yerine kırılgan araştırmacılar, Akıl Sağlığı puanı ve yüzde (d100) beceri sistemi yaygınlaştı.', baglar: ['call-of-cthulhu'] },
  { yil: '1986', baslik: 'Warhammer FRP & GURPS: Karanlık Fantezi ve Evrensel Sistemler', metin: 'Çamurlu, tehlikeli Avrupa esintili karanlık fantezi ve tek kuralla her evreni oynatmayı hedefleyen evrensel sistemler sahneye çıktı.', baglar: ['warhammer-frp', 'gurps'] },
  { yil: '1991', baslik: 'Vampire: The Masquerade ve Hikâye Anlatıcılığı', metin: 'Zindan taramasından şehir içi siyasete, kişisel ikilemlere ve "Storyteller" yaklaşımına büyük bir kırılma yaşandı.', baglar: ['vampire-v5'] },
  { yil: '1994–1995', baslik: 'Final Fantasy VI & Chrono Trigger: JRPG\'nin Altın Çağı', metin: 'Sinematik anlatım, unutulmaz müzikler ve çoklu sonlu zaman yolculuğu kurgusu konsol RPG\'lerini ana akıma taşıdı.', baglar: ['final-fantasy-6', 'chrono-trigger'] },
  { yil: '1997–1998', baslik: 'Fallout & Baldur\'s Gate: İzometrik CRPG Devrimi', metin: 'Sıra tabanlı kıyamet sonrası seçim özgürlüğü ve Infinity Engine ile masaüstü hissini bilgisayara getiren altın çağ başladı.', baglar: ['fallout-1-2', 'baldurs-gate-1-2'] },
  { yil: '1999', baslik: 'Planescape: Torment: Edebiyat Düzeyinde Diyalog', metin: 'Savaş yerine kimlik, hafıza ve felsefi diyalogları merkeze alan unutulmaz CRPG standardı belirlendi.', baglar: ['planescape-torment'] },
  { yil: '2001–2002', baslik: 'Gothic, Morrowind & Neverwinter Nights: Açık Dünya ve Mod Kültürü', metin: 'Yaşayan 3B açık dünyalar ve Neverwinter Nights\'ın araç setiyle toplulukların kendi senaryolarını yazdığı dönem açıldı.', baglar: ['gothic', 'morrowind', 'neverwinter-nights'] },
  { yil: '2009–2010', baslik: 'Mount & Blade: Warband, Fallout: New Vegas & Dragon Age', metin: 'Türkiye\'den dünyaya açılan açık uçlu Orta Çağ sandbox RPG\'si ile fraksiyon seçimi yüksek modern CRPG\'ler buluştu.', baglar: ['mount-and-blade', 'fallout-new-vegas', 'dragon-age-origins'] },
  { yil: '2011', baslik: 'Skyrim & Dark Souls: Özgür Keşif ve Çevresel Anlatım', metin: 'Bir yanda sınırsız açık dünya özgürlüğü, diğer yanda eşya açıklamaları ve mimariyle hikâye anlatan zorlu aksiyon RPG ekolü.', baglar: ['skyrim', 'dark-souls'] },
  { yil: '2014', baslik: 'D&D 5e: Modern Masaüstü Patlaması', metin: 'Avantaj/Dezavantaj kuralı, akıcı karakter yaratımı ve çevrimiçi yayınlarla masaüstü FRP tarihin en geniş oyuncu kitlesine ulaştı.', baglar: ['dnd-5e'] },
  { yil: '2015', baslik: 'The Witcher 3, Pillars of Eternity & Undertale', metin: 'Açık dünyada güçlü yan görev yazarlığı, izometrik CRPG\'nin yeniden doğuşu ve bağımsız oyunlarda meta-anlatı zirve yaptı.', baglar: ['witcher-3', 'pillars-of-eternity', 'undertale'] },
  { yil: '2017–2018', baslik: 'Blades in the Dark, Ironsworn & Divinity: Original Sin 2', metin: 'İlerleme saatleri ve geri dönüş (flashback) mekanikleri, ücretsiz solo FRP devrimi ve çevresel etkileşimli co-op taktik.', baglar: ['blades-in-the-dark', 'ironsworn', 'divinity-os2'] },
  { yil: '2019', baslik: 'Disco Elysium & Pathfinder 2e: Yeni Tasarım Dili', metin: 'Savaşsız dedektiflik başyapıtı ile Üç Eylem Ekonomisi ve ±10 kritik kuralını getiren dengeli taktiksel masaüstü sistemi.', baglar: ['disco-elysium', 'pathfinder-2e'] },
  { yil: '2020', baslik: 'Fate Condensed, Cairn & Mörk Borg: Hafif ve Açık Lisanslı Dalga', metin: 'Hızlı öğrenilen anlatısal sistemler ve sınıfsız, kısa kurallı OSR/NSR oyunları yeni masaların gözdesi oldu.', baglar: ['fate-condensed', 'cairn', 'mork-borg'] },
  { yil: '2022', baslik: 'Elden Ring & Pentiment: Devasa Keşif ve Tarihsel Anlatı', metin: 'İşaretsiz açık dünya keşfinin zirvesi ile 16. yüzyıl el yazması estetiğinde saf rol yapma ve dedektiflik.', baglar: ['elden-ring', 'pentiment'] },
  { yil: '2023+', baslik: 'Baldur\'s Gate 3, Yazılı RP ve Açık Lisans Çağı (CC BY / ORC)', metin: 'CRPG\'den milyonlarca oyuncunun masaüstüne aktığı, Discord/Telegram yazılı RP topluluklarının büyüdüğü ve SRD (CC BY 4.0) ile ORC açık lisanslarının yerleştiği dönem.', baglar: ['baldurs-gate-3', 'shadowdark', 'pbp-discord'] },
];

const adHaritasi = new Map(veri.map((x) => [x.id, x.ad]));
const ht = bas
  .replace(/<title>.*?<\/title>/, '<title>RPG Tarihi Zaman Çizelgesi (1974–2025) | RPG Community</title>')
  .replace(/<meta name="description" content=".*?">/, '<meta name="description" content="1974 D&amp;D\'den 2023 Baldur\'s Gate 3 ve açık lisanslara: masaüstü FRP, CRPG ve yazılı RP tarihinin 18 dönüm noktası.">')
  .replace(/<meta property="og:title" content=".*?">/, '<meta property="og:title" content="RPG Tarihi Zaman Çizelgesi (1974–2025)">')
  .replace(/<meta property="og:description" content=".*?">/, '<meta property="og:description" content="Masaüstü FRP, bilgisayar RPG\'leri ve yazılı RP tarihinin 18 dönüm noktası.">')
  .replace(/ aria-current="page"/g, '')
  .replace(/<a class="nav__link" href="[^"]*kulliyat\/">Külliyat<\/a>/, '<a class="nav__link" href="../" aria-current="page">Külliyat</a>')
  .replace(/<a class="nav__link" href="[^"]*">Araçlar<\/a>/, '<a class="nav__link" href="../../araclar/">Araçlar</a>');
const ft = alt
  .replace(/<li><a href="[^"]*kulliyat\/">Külliyat<\/a><\/li>/, '<li><a href="../">Külliyat</a></li>')
  .replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, '<li><a href="../../araclar/">Araçlar</a></li>');
const gt = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="section-head">
        <p><a class="link" href="../">RPG Külliyatı (${veri.length} yapım)</a></p>
        <h1 id="h">RPG Tarihi Zaman Çizelgesi (1974–2025)</h1>
        <p class="t-lead">Masaüstü FRP'nin 1974'teki doğuşundan izometrik CRPG'lere, Türkiye'den Mount &amp; Blade'e ve günümüzün açık lisanslı sistemlerine kadar 18 dönüm noktası.</p>
      </div>
      <ol class="zaman-cizelgesi">
        ${TARIHCE.map((t) => {
          const linkler = t.baglar
            .filter((id) => adHaritasi.has(id))
            .map((id) => `<a class="btn btn--secondary" href="../${esc(id)}/">${esc(adHaritasi.get(id))}</a>`)
            .join(' ');
          return `<li class="zaman-oge">
          <span class="zaman-yil">${esc(t.yil)}</span>
          <div class="zaman-govde">
            <h2>${esc(t.baslik)}</h2>
            <p>${esc(t.metin)}</p>
            <div class="btn-row" style="margin-top: var(--s-2);">${linkler}</div>
          </div>
        </li>`;
        }).join('\n        ')}
      </ol>
      <div class="btn-row" style="margin-top: var(--s-6);">
        <a class="btn btn--primary" href="../#oner">Bana RPG öner (4 soru)</a>
        <a class="btn btn--secondary" href="../#kiyasla">2 RPG kıyasla</a>
        <a class="btn btn--secondary" href="../../araclar/senaryolar/">Hazır macera kütüphanesi</a>
      </div>
    </div>
  </section>`;

mkdirSync('kulliyat/tarihce', { recursive: true });
writeFileSync('kulliyat/tarihce/index.html', `${ht}<main id="top">\n${gt}\n${ft}${son}`);
console.log(`kulliyat/index.html + 4 dal + tarihce + ${veri.length} detay sayfası`);
