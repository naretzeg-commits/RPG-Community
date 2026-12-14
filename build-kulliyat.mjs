// Kullanım: node build-kulliyat.mjs  →  kulliyat/index.html üretir (data/kulliyat.json).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { dalArma } from './tools/svg-armalar.mjs';
import { kapakSvg, kapakYolu } from './assets/tools/kulliyat.js';

const veri = JSON.parse(readFileSync('data/kulliyat.json', 'utf8'));
const fotoAtif = new Map(JSON.parse(readFileSync('data/foto-atiflar.json', 'utf8')).map((f) => [f.dosya, f]));
const TEMA_FOTO = {
  Fantezi: 'img/foto/tema-fantezi-k.jpg',
  'Karanlık Fantezi': 'img/foto/tema-karanlik-k.jpg',
  'Korku ve Gizem': 'img/foto/tema-korku-k.jpg',
  'Bilimkurgu ve Siberpunk': 'img/foto/tema-bilimkurgu-k.jpg',
  Tarihsel: 'img/foto/tema-tarihsel-k.jpg',
  Evrensel: 'img/foto/tema-evrensel-k.jpg',
};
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
          <p class="t-lead">Masaüstü FRP'den bilgisayar CRPG'lerine, Text RP'den solo oyunlara: doğrudan istediğin bölüme atla veya 4 soruda sana uygun oyunu bul.</p>
          <nav class="icindekiler-bar" aria-label="Külliyat içindekiler ve doğrudan git">
            <a class="btn btn--secondary" href="#oner">${dalArma('Öner')}Bana RPG Öner</a>
            <a class="btn btn--secondary" href="#liste-bolum">${dalArma('Kartlar')}${veri.length} Yapım Kartları</a>
            <a class="btn btn--secondary" href="tarihce/">${dalArma('Tarihçe')}RPG Tarihi (1974–2025)</a>
            <a class="btn btn--secondary" href="masaustu/">${dalArma('Masaüstü FRP')}Masaüstü FRP</a>
            <a class="btn btn--secondary" href="dijital/">${dalArma('Bilgisayar ve Konsol RPG')}Dijital RPG</a>
            <a class="btn btn--secondary" href="yazili-rp/">${dalArma('Yazılı RP')}Text RP</a>
            <a class="btn btn--secondary" href="solo-larp/">${dalArma('Solo RPG ve LARP')}Solo &amp; LARP</a>
            <a class="btn btn--secondary" href="../araclar/sistemler/">${dalArma('Açık Sistemler')}Açık Sistemler</a>
          </nav>
        </div>
        <div class="span-5 start-8">
          <div class="ui ui-panel statblock">
            <h2 class="statblock__name">4 Ana Dal</h2>
            <p class="statblock__type">Masaüstü · Dijital · Text RP · Solo &amp; LARP</p>
            <dl class="statblock__core" style="grid-template-columns:repeat(4,minmax(0,1fr));">
              <div><dt>Toplam</dt><dd>${veri.length}</dd></div>
              <div><dt>Masaüstü</dt><dd>${veri.filter((x) => x.dal === 'Masaüstü FRP').length}</dd></div>
              <div><dt>Dijital</dt><dd>${veri.filter((x) => x.dal === 'Bilgisayar ve Konsol RPG').length}</dd></div>
              <div><dt>Text RP &amp; Solo</dt><dd>${veri.filter((x) => x.dal === 'Yazılı RP' || x.dal === 'Solo RPG ve LARP').length}</dd></div>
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
        <li><a class="secenek secenek--dal secenek--foto" href="masaustu/"><img class="dal-foto" src="../img/kulliyat/dnd-5e.jpg" alt="Masaüstü FRP — Dungeons &amp; Dragons 5e resmî afişi" width="800" height="420" loading="lazy"><b>Masaüstü FRP</b><span>${veri.filter((x) => x.dal === 'Masaüstü FRP').length} oyun, arkadaşlarla masada</span></a></li>
        <li><a class="secenek secenek--dal secenek--foto" href="dijital/"><img class="dal-foto" src="../img/kulliyat/baldurs-gate-3.jpg" alt="Dijital RPG — Baldur's Gate 3 resmî afişi" width="800" height="420" loading="lazy"><b>Dijital RPG</b><span>${veri.filter((x) => x.dal === 'Bilgisayar ve Konsol RPG').length} oyun, tek başına</span></a></li>
        <li><a class="secenek secenek--dal secenek--foto" href="yazili-rp/"><img class="dal-foto" src="../img/arac/yazili-rp.jpg" alt="Yazılı RP — tarihî harita ve el yazması" width="800" height="420" loading="lazy"><b>Yazılı RP</b><span>${veri.filter((x) => x.dal === 'Yazılı RP').length} tür, Discord ve forum</span></a></li>
        <li><a class="secenek secenek--dal secenek--foto" href="solo-larp/"><img class="dal-foto" src="../img/arac/solo.jpg" alt="Solo ve LARP — macera ve keşif tablosu" width="800" height="420" loading="lazy"><b>Solo ve LARP</b><span>${veri.filter((x) => x.dal === 'Solo RPG ve LARP').length} yapım, yalnız ya da canlı</span></a></li>
      </ul>
    </div>
  </section>

  <section class="section" id="araclar-kul" aria-labelledby="araclar-kul-h">
    <div class="wrap">
      <div class="section-head"><h2 id="araclar-kul-h">Hangi oyunu oynasam? <span class="muted">4 soruda sana uygun oyunu bul.</span></h2></div>
      <div class="arac-kartlar">
        <details class="arac-kart" id="oner">
          <summary><span class="arac-kart__ikon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg></span><span class="arac-kart__metin"><b>Bana RPG öner</b><span>4 soruda sana uyan 3 oyun</span></span><span class="arac-kart__git">Başla</span></summary>
          <div class="arac-kart__icerik arac-kart__icerik--iki">
            <div>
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
            <div>
              <h3>Senin için en uygun 3 öneri</h3>
              <ul class="kul-grid" id="oner-sonuc" style="margin-top: var(--s-3);" aria-live="polite"></ul>
            </div>
          </div>
        </details>
      </div>
    </div>
  </section>

  <section class="section" id="liste-bolum" aria-labelledby="liste-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="liste-h">Tam RPG külliyatı. <span class="muted">Ara, süz ve kendi RPG profilini işaretle.</span></h2>
      </div>
      <style>
        #profil-bar { padding: 14px 18px; border-radius: 12px; margin-bottom: var(--s-4); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
        #profil-bar .btn { padding: 9px 16px; font-size: 13px; min-height: 38px; }
        #kul-form { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 14px; align-items: end; }
        #kul-form .field--full { grid-column: 1 / -1; }
        @media (max-width: 860px) { #kul-form { grid-template-columns: 1fr; } }
      </style>
      <div class="ui ui-panel" id="profil-bar">
        <p id="profil-ozet" style="margin:0;font-weight:600;">Oynadıkların: 0/${veri.length} · İstek listen: 0</p>
        <div class="btn-row" style="gap:8px;">
          <button type="button" class="btn btn--secondary" id="profil-filtre-oynadim" aria-pressed="false">Oynadıklarım</button>
          <button type="button" class="btn btn--secondary" id="profil-filtre-listem" aria-pressed="false">İstek Listem</button>
          <button type="button" class="btn btn--secondary" id="profil-sifirla">Temizle</button>
        </div>
      </div>
      <p class="form__status" role="status" id="profil-durum"></p>
      <div class="btn-row" id="kl-dal-hap" role="group" aria-label="RPG dalı hızlı filtresi" style="margin-bottom: var(--s-4);"></div>
      <form id="kul-form" class="form" novalidate>
        <div class="field"><label for="kl-ara">Oyun veya anahtar sözcük ara</label>
          <input id="kl-ara" type="search" autocomplete="off" placeholder="Örn. Baldur's Gate, korku, d6, Osmanlı, solo"></div>
        <div class="field" hidden><label for="kl-dal">RPG dalı</label><select id="kl-dal"></select></div>
        <div class="field"><label for="kl-tema">Tema</label><select id="kl-tema"></select></div>
        <div class="field"><label for="kl-zorluk">Öğrenme eğrisi</label><select id="kl-zorluk"></select></div>
        <div class="field field--full"><label for="kl-acik"><input type="checkbox" id="kl-acik"> Yalnızca ücretsiz / açık lisanslı sistem ve türler</label></div>
      </form>
      <p class="t-small muted" id="kl-sayac" style="margin-top: var(--s-4);" aria-live="polite"></p>
      <ul class="kul-grid" id="kl-liste" aria-live="polite"></ul>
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
let profilFiltre = new URLSearchParams(location.search).get('profil') || '';
if (profilFiltre !== 'oynadim' && profilFiltre !== 'listem') profilFiltre = '';
function kaydetProfil() { try { localStorage.setItem(PROFIL_DEPO, JSON.stringify(profil)); } catch {} }

function guncelleProfilBar() {
  const oynanan = veri.filter((x) => profil[x.id] === 'oynadim');
  const liste = veri.filter((x) => profil[x.id] === 'listem');
  $('profil-ozet').textContent = 'Oynadıkların: ' + oynanan.length + '/' + veri.length + ' · İstek listen: ' + liste.length;
  const bO = $('profil-filtre-oynadim');
  const bL = $('profil-filtre-listem');
  if (bO) {
    bO.textContent = 'Oynadıklarım (' + oynanan.length + ')';
    bO.className = 'btn ' + (profilFiltre === 'oynadim' ? 'btn--primary' : 'btn--secondary');
    bO.setAttribute('aria-pressed', profilFiltre === 'oynadim' ? 'true' : 'false');
  }
  if (bL) {
    bL.textContent = 'İstek Listem (' + liste.length + ')';
    bL.className = 'btn ' + (profilFiltre === 'listem' ? 'btn--primary' : 'btn--secondary');
    bL.setAttribute('aria-pressed', profilFiltre === 'listem' ? 'true' : 'false');
  }
}

$('kl-dal').innerHTML = DALLAR.map((x) => '<option value="' + x + '">' + x + '</option>').join('');
$('kl-dal').value = profilFiltre ? 'Tümü' : 'Masaüstü FRP';
$('profil-filtre-oynadim')?.addEventListener('click', () => {
  profilFiltre = profilFiltre === 'oynadim' ? '' : 'oynadim';
  if (profilFiltre) $('kl-dal').value = 'Tümü';
  cizListe();
});
$('profil-filtre-listem')?.addEventListener('click', () => {
  profilFiltre = profilFiltre === 'listem' ? '' : 'listem';
  if (profilFiltre) $('kl-dal').value = 'Tümü';
  cizListe();
});
if ($('kl-dal-hap')) {
  const say = (d) => d === 'Tümü' ? veri.length : veri.filter((x) => x.dal === d).length;
  $('kl-dal-hap').innerHTML = DALLAR.map((x) => '<button type="button" class="btn ' + (x === 'Masaüstü FRP' ? 'btn--primary' : 'btn--secondary') + '" data-kl-dal="' + x + '" aria-pressed="' + (x === 'Masaüstü FRP' ? 'true' : 'false') + '">' + x + ' (' + say(x) + ')</button>').join('');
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
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}

function cizListe() {
  klDalHapGuncelle();
  let sonuc = kulliyatSuz(veri, {
    ara: $('kl-ara').value,
    dal: $('kl-dal').value,
    tema: $('kl-tema').value,
    zorluk: $('kl-zorluk').value,
    sadeceAcik: $('kl-acik').checked,
  });
  if (profilFiltre) sonuc = sonuc.filter((x) => profil[x.id] === profilFiltre);
  const etiket = profilFiltre === 'oynadim' ? ' (Oynadıkların)' : (profilFiltre === 'listem' ? ' (İstek Listen)' : '');
  $('kl-sayac').textContent = sonuc.length + ' yapım gösteriliyor' + etiket + '.';
  $('kl-liste').innerHTML = sonuc.length
    ? sonuc.map((x) => kulliyatKartHtml(x, profil[x.id] || '')).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>' + (profilFiltre ? 'Bu listeye henüz bir oyun eklemedin.' : 'Filtreleri gevşetip tekrar dene.') + '</p><span class="rows__value">0</span></li>';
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
$('kul-form').addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  if ($('kl-ara').value.trim()) $('kl-dal').value = 'Tümü';
  cizListe();
  const ilk = $('kl-liste')?.querySelector('a[href]');
  const kartlar = $('kl-liste')?.querySelectorAll('.kul-kart') || [];
  if (kartlar.length === 1 && ilk) { location.href = ilk.getAttribute('href'); return; }
  $('kl-liste')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('kl-ara').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    $('kul-form').dispatchEvent(new Event('submit', { cancelable: true }));
  }
});

cizOner();
cizListe();
</script>
`;

mkdirSync('kulliyat', { recursive: true });
writeFileSync('kulliyat/index.html', `${head}<main id="top">\n${govde}\n${foot}${script}${bir(son)}`);

// ---- 4 Dal Alt Sayfası: kulliyat/<slug>/index.html
const DAL_SAYFALARI = [
  { slug: 'masaustu', dal: 'Masaüstü FRP', foto: 'dal-masaustu-k.jpg', ozet: 'Masa başında veya Discord sesli odalarında zar, kural ve ortak hayal gücüyle oynanan kült masaüstü FRP sistemleri.' },
  { slug: 'dijital', dal: 'Bilgisayar ve Konsol RPG', foto: 'dal-dijital-k.jpg', ozet: 'CRPG, ARPG ve JRPG tarihine damga vurmuş kült bilgisayar ve konsol rol yapma oyunları.' },
  { slug: 'yazili-rp', dal: 'Yazılı RP', foto: 'dal-yazili-k.jpg', ozet: 'Discord, Telegram, Facebook ve forumlarda eşzamansız metinle oynanan ülke ve edebi rol yapma türleri.' },
  { slug: 'solo-larp', dal: 'Solo RPG ve LARP', foto: 'dal-solo-k.jpg', ozet: 'Tek başına (GM olmadan) oynanan solo RPG sistemleri ve canlı rol yapma (LARP) ekolleri.' },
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
      <div class="dal-kapak-banner">
        <img src="../../img/foto/${d.foto}" alt="${esc(d.dal)}" width="640" height="360" loading="eager">
        <div class="dal-kapak-banner__ic">
          <p><a class="link" href="../">Tüm RPG Külliyatı (${veri.length})</a></p>
          <h1 id="h">${dalArma(d.dal)}${esc(d.dal)} <span class="muted">(${liste.length})</span></h1>
          <p class="t-small muted">${esc(d.ozet)}</p>
        </div>
      </div>
      <ul class="kul-grid" style="margin-top: var(--s-5);">
        ${liste.map((x) => `<li class="kul-kart"><a class="kul-kart-bag" href="../${esc(x.id)}/">${kapakSvg(x, '../../')}<div class="kul-govde"><h2>${esc(x.ad)}</h2><p class="t-small muted" style="margin:0;">${esc(x.tema)} · ${esc(x.zorluk)}${x.acikLisans ? ' · Ücretsiz' : ''}</p></div></a></li>`).join('\n        ')}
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
    neden: ['Savaş mekaniği olmadan, 24 farklı iç ses ve beceriyle tamamen diyalog ve dedektiflik üzerine kuruludur.', 'Başarısız zar atışları bile hikâyeyi tıkatmaz; çoğu zaman en akılda kalıcı sahneleri açar.'],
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
  'vampire-v5': {
    neden: ['Savaş yerine şehir içi siyaset, entrika ve insanlığını koruma ikilemini merkeze alır.', 'Kırmızı Açlık Zarları (Hunger Dice) her önemli atışta içindeki canavarın kontrolü ele geçirme gerilimini yaşatır.', 'Gotik-punk gece atmosferiyle hikâye anlatıcılığına odaklanan en kült sistemdir.'],
    ipucu: 'İlk gecede klan politikasına boğulma; tek bir gece görevi, 1–2 Açlık Zarı ve net bir Maskeli Balo ikilemiyle başla.',
  },
  'call-of-cthulhu': {
    neden: ['d100 altında kal beceri sistemi sayesinde yeni oyuncular zarın mantığını 1 dakikada anlar.', 'Kahramanların güçlenip canavar avladığı değil, kırılgan dedektiflerin gizem çözdüğü ve Akıl Sağlığı kaybettiği yüksek bir gerilim kurar.'],
    ipucu: 'Savaş bu oyunda son çaredir; ipuçlarını birleştir, kütüphaneye git ve Akıl Sağlığı testlerinden çekinme.',
  },
  tyov: {
    neden: ['Grup beklemeden tek başına, yalnızca bir defter ve zarla yüzyıllar süren akılda kalıcı bir vampir günlüğü yazmanı sağlar.', 'Yeni anılar kazandıkça eski anılarını silmek zorunda kalmak oyuna gerçek bir hüzün ve ağırlık verir.'],
    ipucu: 'Her oturumda 3–4 kayıt yazıp bırak; kısa, çarpıcı günlük cümleleri uzun paragraflardan daha etkili olur.',
  },
  'ironsworn': {
    neden: ['Oyun yöneticisi olmadan tek başına (solo) veya arkadaşla eşli (co-op) oynanabilen ücretsiz CC BY 4.0 karanlık fantezi sistemi.', 'Demir Yeminler ve kâhin tabloları hikâyeyi hiç tıkatmadan sürpriz yönlere taşır.'],
    ipucu: 'Sitedeki Solo FRP & Yemin Defteri aracını açıp tek bir yeminle 20 dakikalık ilk sahneyi hemen deneyebilirsin.',
  },
  'blades-in-the-dark': {
    neden: ['Saatlerce soygun planlamak yerine doğrudan aksiyona girer; ihtiyaç anında Geriye Dönüş (Flashback) ile planı sahne içinde kurarsın.', 'İlerleme Saatleri mekaniği gerilimi masadaki herkes için görünür kılar.'],
    ipucu: 'İlk soygunu 15 dakikada başlat; "bunu önceden hazırlamıştım" diyerek geriye dönüş yapmaktan çekinme.',
  },
  'skyrim': {
    neden: ['Ana görevi tamamen bırakıp kendi yolunu çizebildiğin, mod topluluğuyla yıllardır yaşayan en özgür açık dünya RPG.', 'Keşif duygusu ve müzikleriyle yeni oyuncuları fantezi türüne bağlayan temel taşlardan biridir.'],
    ipucu: 'İlk saatte haritadaki işaretlere takılma; yolda gördüğün bir mağaraya ya da kasabaya sapmak oyunun asıl büyüsüdür.',
  },
  'fallout-new-vegas': {
    neden: ['Her görevin diplomasi, gizlilik, bilim veya çatışma gibi bambaşka yollarla çözülebildiği modern CRPG örneği.', 'Fraksiyonlar arası gri ahlaki seçimler oyunun sonunu tamamen değiştirir.'],
    ipucu: 'Yüksek Konuşma (Speech) veya Bilim becerisi açmak savaşmadan çözülen harika diyalogların kapısını açar.',
  },
  'elden-ring': {
    neden: ['Elinden tutup harita doldurmak yerine merak duygunu ödüllendiren devasa, karanlık fantezi açık dünyası.', 'Zorlandığın bir düşmanı bırakıp başka bölgeyi keşfederek güçlenip dönme özgürlüğü sunar.'],
    ipucu: 'İlk büyük düşmanda takılırsan güneydeki Ağlayan Yarımada bölgesini keşfedip seviye ve ekipman topla.',
  },
  'witcher-3': {
    neden: ['Slav folklorundan beslenen canavar kontratları ve gri ahlaki seçimleriyle öne çıkar.', 'Yan görevlerin kalitesi çoğu oyunun ana hikâyesiyle yarışır.'],
    ipucu: 'Kontratlara gitmeden önce yaratığın zayıflıklarını bestiyerden okumak hem atmosferi hem savaş keyfini katlar.',
  },
};

function detayNotu(x) {
  const ozel = OZEL_NOTLAR[x.id];
  const neden = ozel ? [...ozel.neden] : [];
  if (x.kimlerIcin && !neden.includes(x.kimlerIcin)) neden.unshift(x.kimlerIcin);
  if (x.ucretsizBaslangic) neden.push(x.ucretsizBaslangic);
  const ipucu = x.ilkOturum || ozel?.ipucu || 'İlk oturumu kısa bir tek oturumluk (one-shot) sahneyle aç; kuralları oynarken öğren.';
  return {
    neden,
    ipucu,
    kimlerIcin: x.kimlerIcin || '',
    ucretsizBaslangic: x.ucretsizBaslangic || '',
  };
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
  const studyoHref = x.dal === 'Masaüstü FRP'
    ? (x.id === 'dnd-5e' ? '../../araclar/karakter/?sistem=5e'
      : x.id === 'dehlizler-ve-devler' ? '../../araclar/dehlizler/'
      : x.id === 'cairn' ? '../../araclar/cairn/'
      : x.id === 'fate-condensed' ? '../../araclar/fate/'
      : `../../araclar/karakter/?sistem=${x.id}`)
    : '';
  const mevcutAraclar = (x.araclar || []).map(([ad, u]) => ({ ad, href: u.replace(/^\.\.\//, '../../'), dis: false }));
  const studyoVar = studyoHref && mevcutAraclar.some((a) => a.href.includes(studyoHref) || /karakter/i.test(a.ad));
  const aracListesi = [
    ...(studyoHref && !studyoVar ? [{ ad: `${x.ad} Karakter Oluştur`, href: studyoHref, dis: false }] : []),
    ...(x.resmiLink ? [{ ad: x.resmiLink.etiket, href: x.resmiLink.url, dis: true }] : []),
    ...mevcutAraclar,
  ];
  const baglarHtml = aracListesi.length
    ? `<ul class="kul-bag-liste" aria-label="İlgili bağlantılar">${aracListesi.map((a) => `<li><a href="${esc(a.href)}"${a.dis ? ' target="_blank" rel="noopener"' : ''}>${esc(a.ad)}</a></li>`).join('')}</ul>`
    : '';
  const kapakDosya = kapakYolu(x);
  const vitrinHtml = kapakDosya
    ? `<figure class="kul-vitrin"><img src="../../${esc(kapakDosya)}" alt="${esc(x.ad)} kapak görseli" width="480" height="320" loading="eager"><figcaption><span>${esc(x.ad)} (${esc(x.yil)})</span><span>${x.acikLisans ? 'Ücretsiz · Açık Lisans' : esc(x.dal)}</span></figcaption><div class="kul-vitrin__eylem"><button type="button" class="kul-ikon-btn" id="kl-oynadim" aria-pressed="false" title="Oynadım olarak işaretle"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.8-5.2"/></svg><span>Oynadım</span></button><button type="button" class="kul-ikon-btn" id="kl-listem" aria-pressed="false" title="İstek listeme ekle"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1Z"/></svg><span>Listeme ekle</span></button></div><p class="kul-vitrin__durum" role="status" id="kl-durum"></p></figure>`
    : '';
  const h3 = bas
    .replace('href="../../page.css"', 'href="../../page.css?v=20261214d"')
    .replace(/<title>.*?<\/title>/, `<title>${esc(x.ad)} — ${esc(x.dal)} Rehberi | RPG Community</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(x.ad)} (${esc(x.yil)}): ${esc(x.ozet)}">`)
    .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${esc(x.ad)} — RPG Külliyatı">`)
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${esc(x.ozet)}">`)
    .replace(/ aria-current="page"/g, '')
    .replace(/<a class="nav__link" href="[^"]*kulliyat\/">Külliyat<\/a>/, '<a class="nav__link" href="../" aria-current="page">Külliyat</a>')
    .replace(/<a class="nav__link" href="[^"]*">Araçlar<\/a>/, '<a class="nav__link" href="../../araclar/">Araçlar</a>');
  const f3Base = alt
    .replace(/<li><a href="[^"]*kulliyat\/">Külliyat<\/a><\/li>/, '<li><a href="../">Külliyat</a></li>')
    .replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, '<li><a href="../../araclar/">Araçlar</a></li>');
  const f3 = x.lisansNot
    ? f3Base.replace(/Bu sayfa, Wizards of the Coast LLC'nin SRD 5\.2 belgesinden \(CC BY 4\.0\) materyal içerir\./, esc(x.lisansNot))
    : f3Base;
  const temaDosya = x.heroFoto || TEMA_FOTO[x.tema] || 'img/foto/tema-evrensel-k.jpg';
  const temaAtif = fotoAtif.get(temaDosya);
  const g3 = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="detay-hero">
        <img class="detay-hero__img" src="../../${temaDosya}" alt="${esc(x.ad)} — ${esc(x.tema)} görseli" width="800" height="450" loading="eager">
        <div class="detay-hero__ic">
          <p class="t-small"><a class="link" href="../">RPG Külliyatı</a> · <a class="link" href="../${dSlug}/">${esc(x.dal)}</a></p>
          <h1 id="h">${esc(x.ad)}</h1>
          <p class="t-lead">${esc(x.ozet)}</p>
          <div class="detay-etiketler">
            <span>${esc(x.yil)}</span>
            <span>${esc(x.tema)}</span>
            <span>${esc(x.zorluk)}</span>
            <span>${x.acikLisans ? 'Ücretsiz / Açık Lisans' : 'Ticari'}</span>
          </div>
        </div>
      </div>
      ${temaAtif ? `<div class="detay-bar" style="justify-content:flex-end;"><span class="t-small muted">Görsel: ${esc(temaAtif.yazar)}, <a class="link" href="${esc(temaAtif.kaynak)}" target="_blank" rel="noopener">${esc(temaAtif.lisans)}</a></span></div>` : ''}
      <div class="grid grid--top" style="margin-top: var(--s-4);">
        <div class="span-7 stack-4">
          <div class="detay-bolum">
            <h2 class="detay-alt-baslik">Nasıl bir deneyim?</h2>
            <ul class="detay-madde">${not.neden.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
          </div>
          <div class="detay-bolum">
            <h2 class="detay-alt-baslik">Nasıl başlarsın?</h2>
            <p style="margin:0;">${esc(not.ipucu)}</p>
            ${baglarHtml}
          </div>
        </div>
        <div class="span-5 start-8">
          ${vitrinHtml}
          <h2 class="detay-alt-baslik">Benzer RPG'ler</h2>
          <ul class="kul-benzer-liste">
            ${benzerler.map((b) => `<li><a href="../${esc(b.id)}/"><img src="../../${esc(kapakYolu(b))}" alt="" width="40" height="40" loading="lazy"><div><b>${esc(b.ad)}</b><span>${esc(b.tema)} · ${esc(b.yil)} · ${esc(b.zorluk)}</span></div></a></li>`).join('\n            ')}
          </ul>
        </div>
      </div>
      <nav class="kul-sayfa-gecis" aria-label="Diğer RPG yapımları">
        <a href="../${esc(onceki.id)}/"><small>← Önceki</small><strong>${esc(onceki.ad)}</strong></a>
        <a href="../${esc(sonraki.id)}/"><small>Sonraki →</small><strong>${esc(sonraki.ad)}</strong></a>
      </nav>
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
const TOPLAM = ${veri.length};
function sayilar() {
  const degerler = Object.values(p);
  return {
    o: degerler.filter((v) => v === 'oynadim').length,
    l: degerler.filter((v) => v === 'listem').length,
  };
}
function ciz(animBtn) {
  const o = p[ID] === 'oynadim', l = p[ID] === 'listem';
  const s = sayilar();
  btnO.className = 'kul-ikon-btn' + (o ? ' is-oynadim' : '');
  btnO.setAttribute('aria-pressed', o ? 'true' : 'false');
  btnO.querySelector('span').textContent = o ? 'Oynadım (' + s.o + '/' + TOPLAM + ')' : 'Oynadım';
  btnL.className = 'kul-ikon-btn' + (l ? ' is-listem' : '');
  btnL.setAttribute('aria-pressed', l ? 'true' : 'false');
  btnL.querySelector('span').textContent = l ? 'Listemde (' + s.l + ')' : 'Listeme ekle';
  if (animBtn) {
    animBtn.classList.add('is-pop');
    setTimeout(() => animBtn.classList.remove('is-pop'), 240);
  }
  if (o) durum.innerHTML = '<span>Oynadıklarına eklendi.</span><a href="../?profil=oynadim#liste-bolum">Oynadıklarımı gör →</a>';
  else if (l) durum.innerHTML = '<span>İstek listene eklendi.</span><a href="../?profil=listem#liste-bolum">Listemi gör →</a>';
  else durum.textContent = '';
}
btnO?.addEventListener('click', () => { p[ID] = p[ID] === 'oynadim' ? '' : 'oynadim'; try { localStorage.setItem(DEPO, JSON.stringify(p)); } catch {} ciz(btnO); });
btnL?.addEventListener('click', () => { p[ID] = p[ID] === 'listem' ? '' : 'listem'; try { localStorage.setItem(DEPO, JSON.stringify(p)); } catch {} ciz(btnL); });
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
  { yil: '1994–1995', baslik: 'Final Fantasy VI & Chrono Trigger: JRPG\'nin Altın Çağı', metin: 'Sinematik anlatım, akılda kalıcı müzikler ve çoklu sonlu zaman yolculuğu kurgusu konsol RPG\'lerini ana akıma taşıdı.', baglar: ['final-fantasy-6', 'chrono-trigger'] },
  { yil: '1997–1998', baslik: 'Fallout & Baldur\'s Gate: İzometrik CRPG Dönemi', metin: 'Sıra tabanlı kıyamet sonrası seçim özgürlüğü ve Infinity Engine ile masaüstü hissini bilgisayara getiren altın çağ başladı.', baglar: ['fallout-1-2', 'baldurs-gate-1-2'] },
  { yil: '1999', baslik: 'Planescape: Torment: Edebiyat Düzeyinde Diyalog', metin: 'Savaş yerine kimlik, hafıza ve felsefi diyalogları merkeze alan kalıcı CRPG standardı belirlendi.', baglar: ['planescape-torment'] },
  { yil: '2001–2002', baslik: 'Gothic, Morrowind & Neverwinter Nights: Açık Dünya ve Mod Kültürü', metin: 'Yaşayan 3B açık dünyalar ve Neverwinter Nights\'ın araç setiyle toplulukların kendi senaryolarını yazdığı dönem açıldı.', baglar: ['gothic', 'morrowind', 'neverwinter-nights'] },
  { yil: '2009–2010', baslik: 'Mount & Blade: Warband, Fallout: New Vegas & Dragon Age', metin: 'Türkiye\'den dünyaya açılan açık uçlu Orta Çağ sandbox RPG\'si ile fraksiyon seçimi yüksek modern CRPG\'ler buluştu.', baglar: ['mount-and-blade', 'fallout-new-vegas', 'dragon-age-origins'] },
  { yil: '2011', baslik: 'Skyrim & Dark Souls: Özgür Keşif ve Çevresel Anlatım', metin: 'Bir yanda sınırsız açık dünya özgürlüğü, diğer yanda eşya açıklamaları ve mimariyle hikâye anlatan zorlu aksiyon RPG ekolü.', baglar: ['skyrim', 'dark-souls'] },
  { yil: '2014', baslik: 'D&D 5e: Modern Masaüstü Patlaması', metin: 'Avantaj/Dezavantaj kuralı, akıcı karakter yaratımı ve çevrimiçi yayınlarla masaüstü FRP tarihin en geniş oyuncu kitlesine ulaştı.', baglar: ['dnd-5e'] },
  { yil: '2015', baslik: 'The Witcher 3, Pillars of Eternity & Undertale', metin: 'Açık dünyada güçlü yan görev yazarlığı, izometrik CRPG\'nin yeniden doğuşu ve bağımsız oyunlarda meta-anlatı geniş kitlelere ulaştı.', baglar: ['witcher-3', 'pillars-of-eternity', 'undertale'] },
  { yil: '2017–2018', baslik: 'Blades in the Dark, Ironsworn & Divinity: Original Sin 2', metin: 'İlerleme saatleri ve geri dönüş (flashback) mekanikleri, ücretsiz solo FRP dalgası ve çevresel etkileşimli co-op taktik.', baglar: ['blades-in-the-dark', 'ironsworn', 'divinity-os2'] },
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
      <div class="detay-hero" style="margin-bottom: var(--s-4);">
        <img class="detay-hero__img" src="../../img/foto/tarihce-arsiv.jpg" alt="Orta çağ el yazması, RPG tarihi zaman çizelgesi" width="800" height="450" loading="eager">
        <div class="detay-hero__ic">
          <p class="t-small"><a class="link" href="../">RPG Külliyatı (${veri.length} yapım)</a></p>
          <h1 id="h">RPG Tarihi (1974–2025)</h1>
          <p class="t-lead">Masaüstü FRP'nin doğuşundan izometrik CRPG'lere ve açık lisans çağına 18 dönüm noktası.</p>
        </div>
      </div>
      <div class="btn-row sis-gecis" id="th-donem-hap" role="group" aria-label="Dönem filtresi" style="margin-bottom: var(--s-4);">
        <button type="button" class="btn btn--primary" data-donem="tumu" aria-pressed="true">Tümü (18)</button>
        <button type="button" class="btn btn--secondary" data-donem="70-89" aria-pressed="false">1974–1989</button>
        <button type="button" class="btn btn--secondary" data-donem="90-99" aria-pressed="false">1990–1999</button>
        <button type="button" class="btn btn--secondary" data-donem="00-14" aria-pressed="false">2000–2014</button>
        <button type="button" class="btn btn--secondary" data-donem="15+" aria-pressed="false">2015+</button>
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
        <a class="btn btn--secondary" href="../../araclar/senaryolar/">Hazır macera kütüphanesi</a>
      </div>
    </div>
  </section>`;

mkdirSync('kulliyat/tarihce', { recursive: true });
const tarihScript = `<script type="module">
const hap = document.getElementById('th-donem-hap');
const ogeler = [...document.querySelectorAll('.zaman-oge')];
function donem(yilStr) {
  const y = parseInt(yilStr, 10) || 2020;
  if (y < 1990) return '70-89';
  if (y < 2000) return '90-99';
  if (y < 2015) return '00-14';
  return '15+';
}
hap?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-donem]');
  if (!b) return;
  const d = b.dataset.donem;
  for (const x of hap.querySelectorAll('button')) {
    const ok = x === b;
    x.className = 'btn ' + (ok ? 'btn--primary' : 'btn--secondary');
    x.setAttribute('aria-pressed', ok ? 'true' : 'false');
  }
  for (const o of ogeler) {
    const y = o.querySelector('.zaman-yil')?.textContent || '';
    o.hidden = d !== 'tumu' && donem(y) !== d;
  }
});
</script>\n`;
writeFileSync('kulliyat/tarihce/index.html', `${ht}<main id="top">\n${gt}\n${ft}${tarihScript}${son}`);
console.log(`kulliyat/index.html + 4 dal + tarihce + ${veri.length} detay sayfası`);
