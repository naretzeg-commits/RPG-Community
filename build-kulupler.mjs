// Kullanım: node build-kulupler.mjs  →  kulupler/index.html (harita) ve kulupler/<il>/index.html (il sayfaları)
// Veri: data/kulupler.json (onaylanmış kulüpler), data/turkiye-iller.json (tools/harita-uret.mjs üretir).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const EPOSTA = 'rpgcommunitytr@gmail.com';
const DISCORD = 'https://discord.gg/W9HGQgy';
const harita = JSON.parse(readFileSync('data/turkiye-iller.json', 'utf8'));
const kulupler = JSON.parse(readFileSync('data/kulupler.json', 'utf8'));
// İl fotoğrafları: img/foto/il-<plaka>.jpg (Van için Akdamar fotoğrafı); atıflar data/foto-atiflar.json
const efsaneIl = new Map();
for (const e of JSON.parse(readFileSync('data/efsaneler.json', 'utf8')).efsaneler) efsaneIl.set(e.il, [...(efsaneIl.get(e.il) ?? []), e]);
const efsaneBag = (plaka) => { const l = efsaneIl.get(plaka); return l ? `<p class="t-small"><b>Bu ilin efsaneleri:</b> ${l.map((e) => `<a class="link" href="../../efsaneler/#e-${esc(e.id)}">${esc(e.baslik)}</a>`).join(', ')}.</p>` : ''; };
const fotoAtif = new Map(JSON.parse(readFileSync('data/foto-atiflar.json', 'utf8')).map((f) => [f.dosya, f]));
const ilFotoDosya = (plaka) => [`img/foto/il-${plaka}.jpg`, plaka === 65 ? 'img/foto/akdamar.jpg' : null].find((d) => d && existsSync(d) && fotoAtif.has(d));
const ilFoto = (plaka, ad) => {
  const d = ilFotoDosya(plaka);
  if (!d) return '';
  const f = fotoAtif.get(d);
  return `<figure class="mit-foto"><img src="../../${d}" alt="${esc(ad)} manzarası" width="1280" height="720" loading="lazy"><figcaption class="t-small muted">Fotoğraf: ${esc(f.yazar)}, <a class="link" href="${esc(f.kaynak)}" rel="noopener">${esc(f.lisans)}</a></figcaption></figure>`;
};

// Kendi kendini kontrol: her kulüp geçerli bir il plakası ve zorunlu alanlarla gelmeli.
const plakalar = new Set(harita.iller.map((i) => i.plaka));
const TURLER = ['Üniversite kulübü', 'Kafe ya da mekân', 'Dernek ya da vakıf', 'Topluluk ya da arkadaş grubu'];
const ids = new Set();
for (const k of kulupler) {
  for (const a of ['id', 'ad', 'il', 'tur']) assert.ok(k[a] !== undefined && k[a] !== '', `kulüp "${k.id ?? '?'}": "${a}" eksik`);
  assert.ok(plakalar.has(k.il), `${k.ad}: geçersiz il plakası ${k.il}`);
  assert.ok(TURLER.includes(k.tur), `${k.ad}: tür şunlardan biri olmalı: ${TURLER.join(', ')}`);
  assert.ok(!ids.has(k.id), `${k.id}: tekrar eden id`);
  ids.add(k.id);
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const guvenli = (u) => { try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:' ? x.href : null; } catch { return null; } };
const slug = (s) => s.toLocaleLowerCase('tr').replace(/[ıİ]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ilAd = new Map(harita.iller.map((i) => [i.plaka, i.ad]));
const ilSlug = new Map(harita.iller.map((i) => [i.plaka, slug(i.ad)]));
assert.equal(new Set(ilSlug.values()).size, 81, 'il adresleri benzersiz olmalı');
const ilGruplari = new Map();
for (const k of kulupler) ilGruplari.set(k.il, [...(ilGruplari.get(k.il) ?? []), k]);

// Şablon: araçlar sayfasının kabuğu (head, menü, alt bilgi). Şablon iki seviye derinde (araclar/npc/).
const npc = readFileSync('araclar/npc/index.html', 'utf8');
const bas = npc.slice(0, npc.indexOf('<main id="top">'));
const alt = npc.slice(npc.indexOf('</main>'), npc.indexOf('<script type="module">'));
const son = npc.slice(npc.indexOf('<script type="module" src="../../assets/system.js">'));
const bir = (x) => x.replaceAll('../../', '../'); // kulupler/ bir seviye derin

const baslikDegistir = (h, baslik, aciklama, og) => h
  .replace(/<title>.*?<\/title>/, `<title>${esc(baslik)}</title>`)
  .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(aciklama)}">`)
  .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${esc(og)}">`)
  .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${esc(aciklama)}">`);
// menü: Kulüpler bu bölüm; Araçlar doğru klasöre gitsin (kok = '../' ya da '../../')
const menu = (h, kok, ikinci) => h
  .replace(/<a class="nav__link" href="[^"]*kulupler\/">Kulüpler<\/a>/, `<a class="nav__link" href="${ikinci ? '../' : './'}" aria-current="page">Kulüpler</a>`)
  .replace(/<a class="nav__link" href="[^"]*"(?: aria-current="page")?>Araçlar<\/a>/, `<a class="nav__link" href="${kok}araclar/">Araçlar</a>`)
  .replace(/<li><a href="[^"]*kulupler\/">Kulüpler<\/a><\/li>/, `<li><a href="${ikinci ? '../' : './'}">Kulüpler</a></li>`)
  .replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, `<li><a href="${kok}araclar/">Araçlar</a></li>`);

// Bir kulübün kartı (il sayfalarında sunucu tarafında üretilir; harita sayfasında aynısını tarayıcı üretir)
const kartHtml = (k, ekle = '#ekle') => {
  const bag = guvenli(k.iletisim), kay = guvenli(k.kaynak);
  return `<div class="kulup" id="k-${esc(k.id)}"><h2>${esc(k.ad)}</h2><p class="t-small muted">${esc(k.tur)}${k.ilce ? ', ' + esc(k.ilce) : ''}</p>`
    + (k.yeniOyuncu ? '<p class="t-small"><b>Yeni başlayanları bekliyor.</b></p>' : '')
    + (k.oyunlar?.length ? `<p><b>Oynananlar.</b> ${esc(k.oyunlar.join(', '))}</p>` : '')
    + (k.bulusma ? `<p><b>Buluşma.</b> ${esc(k.bulusma)}</p>` : '')
    + (k.aciklama ? `<p>${esc(k.aciklama)}</p>` : '')
    + (bag ? `<p><a class="link" href="${esc(bag)}" rel="noopener">${k.yeniOyuncu ? 'İlk oyunu sor' : 'Kulübe ulaş'}</a></p>` : '')
    + (kay ? `<p class="t-small muted">Bilgi herkese açık bir kaynaktan derlendi: <a class="link" href="${esc(kay)}" rel="noopener">kaynak</a>.</p>` : '')
    + `<p class="t-small"><a class="link" href="${esc(ekle)}" data-duzelt="${esc(k.id)}">Bu kulüp senin mi? Bilgiyi düzelt</a></p></div>`;
};

// ---------- Harita sayfası
const yollar = harita.iller.map((i) =>
  `<path d="${i.d}" data-plaka="${i.plaka}" data-ad="${esc(i.ad)}" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(i.ad)}"><title>${esc(i.ad)}</title></path>`).join('\n');
const ilSecenekleri = [...harita.iller].sort((a, b) => a.ad.localeCompare(b.ad, 'tr'))
  .map((i) => `<option value="${i.plaka}">${esc(i.ad)}</option>`).join('');
const sehirler = [...ilGruplari.keys()].map(p => [ilAd.get(p), ilSlug.get(p)]);
writeFileSync('assets/tools/kulup-illeri.js', '// build-kulupler.mjs tarafından üretilir.\nexport default ' + JSON.stringify(sehirler) + ';\n');
const ilBaglantilari = [...ilGruplari.entries()].sort((a, b) => ilAd.get(a[0]).localeCompare(ilAd.get(b[0]), 'tr'))
  .map(([p, l]) => `<li><a class="link" href="${ilSlug.get(p)}/">${esc(ilAd.get(p))}</a> <span class="muted">(${l.length} kulüp)</span></li>`).join('');

const baslik = 'FRP kulüpleri haritası: Türkiye\'de il il FRP kulüpleri | RPG Community';
const aciklama = 'Türkiye\'deki FRP kulüplerini il il bul, kendi kulübünü haritaya ekle. Üniversite kulüpleri, kafeler, dernekler ve topluluklar.';
let head = menu(baslikDegistir(bir(bas), baslik, aciklama, 'FRP kulüpleri haritası'), '../', false);
let foot = menu(bir(alt), '../', false);
const tail = bir(son);

const govde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-8 prose">
          <nav class="btn-row" aria-label="Türkiye haritaları" style="margin-bottom: var(--s-3);">
            <a class="btn btn--primary" href="#tr-harita" aria-current="page">FRP Kulüpleri Haritası</a>
            <a class="btn btn--secondary" href="../efsaneler/">Anadolu Efsane Haritası</a>
            <a class="btn btn--secondary" href="../efsaneler/yol/">Anadolu Yolu (Rota)</a>
          </nav>
          <h1 id="h">FRP kulüpleri haritası</h1>
          <p class="t-lead">Türkiye'deki FRP kulüplerini il il bul. Bir il seç, oradaki kulüpleri gör. Kulübün haritada yoksa ekle.</p>
        </div>
        <style>
          .harita-kutu { position: sticky; top: 88px; }
          @media (max-width: 860px) { .harita-kutu { position: static; } }
        </style>
        <div class="span-8 harita-kutu">
          <svg class="tr-harita" id="tr-harita" viewBox="${harita.viewBox}" role="group" aria-label="Türkiye il haritası. Bir il seç.">
${yollar}
          </svg>
        </div>
        <div class="span-4">
          <div class="field" style="margin-bottom: var(--s-3);"><label for="harita-ara">Kulüp, ilçe veya sistem ara</label>
            <input id="harita-ara" type="search" autocomplete="off" placeholder="Örn. İstanbul, D&D, kafe, ODTÜ"></div>
          <div class="field" style="margin-bottom: var(--s-3);"><label for="harita-il">İle göre hızlı seç</label>
            <select id="harita-il"><option value="">Tüm Türkiye</option>${ilSecenekleri}</select></div>
          <div class="field" style="margin-bottom: var(--s-3);"><label for="harita-tur">Kulüp türüne göre süz</label>
            <select id="harita-tur"><option value="">Tüm türler</option>${TURLER.map((t) => `<option>${esc(t)}</option>`).join('')}</select></div>
          <div class="field" style="margin-bottom: var(--s-4);"><label for="harita-yeni"><input type="checkbox" id="harita-yeni"> Yalnızca yeni başlayan kabul edenler</label></div>
          <div class="ui ui-panel il-panel" id="il-panel" aria-live="polite"></div>
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="yeni" aria-labelledby="yeni-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 prose">
          <h2 id="yeni-h">FRP'ye yeni mi başlıyorsun?</h2>
          <p>İlk oyun için bir kulübe yazman yeterli: haritadan ilini seç, kulübün bağlantısından "ilk oyunu sor". İlinde kulüp yoksa ya da yazmaya çekiniyorsan 25 Eylül 2020'den beri açık olan Discord sunucumuzda 2.400+ üye var.</p>
          <div class="btn-row"><a class="btn btn--primary" href="${DISCORD}" rel="noopener">Discord'a katıl</a></div>
        </div>
        <div class="span-6 start-7 prose">
          <h2>Kulübü olan iller</h2>
          ${ilBaglantilari ? `<ul class="il-liste">${ilBaglantilari}</ul>` : '<p>Henüz kayıtlı kulüp yok.</p>'}
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="kur" aria-labelledby="kur-h">
    <div class="wrap">
      <details class="rehber-detay">
        <summary id="kur-h">Şehrinde veya kampüste FRP kulübü mü kuracaksın? (5 adımlı rehber)</summary>
        <div class="rehber-detay__ic">
          <ul class="rows">
            <li><span class="rows__name">1. İlk masayı topla</span><p>3–4 meraklı kişi ve halka açık sakin bir mekân (kafe, gençlik merkezi, kampüs salonu) yeterli.</p><span class="rows__value">Hafta 1</span></li>
            <li><span class="rows__name">2. Hazır karakterle başla</span><p>Güvenlik araçları ve hazır karakterler için <a class="link" href="../araclar/baslangic/">başlangıç kitini</a> kullan.</p><span class="rows__value">İlk oyun</span></li>
            <li><span class="rows__name">3. Düzenli duyuru çıkar</span><p><a class="link" href="../araclar/duyuru/">Duyuru ve afiş üretici</a> ile tek seferde görsel ve metin hazırla.</p><span class="rows__value">Her hafta</span></li>
            <li><span class="rows__name">4. Etkinlikleri kaydet</span><p><a class="link" href="../araclar/defter/">Etkinlik defterine</a> yaz; dönem sonu raporun hazır olsun.</p><span class="rows__value">Dönem boyu</span></li>
            <li><span class="rows__name">5. Haritaya ekle</span><p>Aşağıdaki <a class="link" href="#ekle">başvuru formuyla</a> haritaya eklet, şehrindeki oyuncular seni bulsun.</p><span class="rows__value">Yayında</span></li>
          </ul>
        </div>
      </details>
    </div>
  </section>
  <section class="section" id="ekle" aria-labelledby="ekle-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 prose">
          <h2 id="ekle-h">Kulübünü ekle ya da bilgiyi düzelt.</h2>
          <p>Formu doldur, bilgiler incelendikten sonra kulübün haritada görünür. Kulüp bilgilerinin herkese açık olduğunu unutma: il ve ilçe yeterli, ev adresi yazma.</p>
          <div class="btn-row" style="margin-top: var(--s-3);">
            <a class="btn btn--secondary" href="https://github.com/naretzeg-commits/RPG-Community/issues/new?template=kulup-ekle.yml" rel="noopener">GitHub'dan tek tıkla kulüp öner</a>
            <a class="btn btn--secondary" href="../araclar/kulup-kurma/">Kulüp kurma rehberi</a>
          </div>
          <p class="t-small muted">GitHub hesabın varsa yukarıdaki formdan doğrudan kayıt açabilir, yoksa sağdaki formu doldurup kopyalayabilirsin.</p>
        </div>
        <div class="span-6 start-7">
          <form id="kulup-ekle-form" class="form" novalidate>
            <div class="field"><label for="k-ad">Kulüp adı</label>
              <input id="k-ad" name="Kulüp adı" type="text" autocomplete="off" required aria-describedby="k-ad-h">
              <p class="field__error" id="k-ad-h" hidden>Kulübün adını yaz.</p></div>
            <div class="field"><label for="k-il">İl</label>
              <select id="k-il" name="İl" required aria-describedby="k-il-h"><option value="">Seç</option>${ilSecenekleri}</select>
              <p class="field__error" id="k-il-h" hidden>Kulübün bulunduğu ili seç.</p></div>
            <div class="field"><label for="k-ilce">İlçe</label>
              <input id="k-ilce" name="İlçe" type="text" autocomplete="off"></div>
            <div class="field"><label for="k-tur">Kulüp türü</label>
              <select id="k-tur" name="Tür" required aria-describedby="k-tur-h"><option value="">Seç</option>${TURLER.map((t) => `<option>${esc(t)}</option>`).join('')}</select>
              <p class="field__error" id="k-tur-h" hidden>Kulüp türünü seç.</p></div>
            <div class="field"><label for="k-oyun">Oynanan sistemler</label>
              <input id="k-oyun" name="Sistemler" type="text" autocomplete="off"></div>
            <div class="field"><label for="k-bulus">Buluşma düzeni</label>
              <input id="k-bulus" name="Buluşma" type="text" autocomplete="off"></div>
            <div class="field"><label for="k-iletisim">İletişim bağlantısı</label>
              <input id="k-iletisim" name="İletişim" type="text" autocomplete="off" required aria-describedby="k-iletisim-h">
              <p class="field__error" id="k-iletisim-h" hidden>Kulübün herkese açık bir bağlantısını yaz: Discord daveti, Instagram ya da web sitesi.</p></div>
            <div class="field"><label for="k-not">Ne düzeltilsin ya da eklensin?</label>
              <input id="k-not" name="Not" type="text" autocomplete="off"></div>
            <div class="field"><label for="k-yeni"><input type="checkbox" id="k-yeni" name="Yeni başlayanları bekliyoruz"> Yeni başlayanları bekliyoruz</label></div>
            <div class="btn-row"><button class="btn btn--primary" type="submit">Kulüp başvurusu gönder</button><button class="btn btn--secondary" type="button" id="k-kopyala">Başvuruyu panoya kopyala</button></div>
            <p class="form__status" role="status" data-form-status id="k-durum"></p>
          </form>
        </div>
      </div>
    </div>
  </section>`;

const efsaneVeri = {};
for (const [pl, l] of efsaneIl) efsaneVeri[pl] = l.map((e) => ({ id: e.id, baslik: e.baslik }));
const script = `<script type="application/json" id="kulup-verisi">${JSON.stringify(kulupler).replace(/</g, '\\u003c')}</script>
<script type="module">
const veri = JSON.parse(document.getElementById('kulup-verisi').textContent);
const efsaneler = ${JSON.stringify(efsaneVeri).replace(/</g, '\u003c')};
const yollar = [...document.querySelectorAll('#tr-harita path')];
const panel = document.getElementById('il-panel');
const ilSecici = document.getElementById('harita-il');
const turSecici = document.getElementById('harita-tur');
const yeniSecici = document.getElementById('harita-yeni');
const araSecici = document.getElementById('harita-ara');
const katla = (s) => String(s || '').toLocaleLowerCase('tr').trim();
const ilAdMap = new Map(yollar.map((p) => [Number(p.dataset.plaka), p.dataset.ad || '']));
const suzVeri = () => {
  const q = katla(araSecici?.value);
  return veri.filter((k) => {
    if (turSecici?.value && k.tur !== turSecici.value) return false;
    if (yeniSecici?.checked && !k.yeniOyuncu) return false;
    if (q) {
      const hay = katla([k.ad, k.ilce, k.tur, k.aciklama, ilAdMap.get(k.il), ...(k.oyunlar || [])].join(' '));
      if (!hay.includes(q)) return false;
    }
    return true;
  });
};
let seciliPlaka = null;
function boya() {
  const s = new Map();
  for (const k of suzVeri()) s.set(k.il, (s.get(k.il) || 0) + 1);
  for (const p of yollar) {
    const n = s.get(Number(p.dataset.plaka)) || 0;
    p.classList.toggle('var', n > 0);
    p.setAttribute('aria-label', p.dataset.ad + (n ? ', ' + n + ' kulüp' : ', kulüp yok'));
  }
  return s;
}
boya();
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const guvenliBaglanti = (u) => { try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:' ? x.href : null; } catch { return null; } };
function kart(k) {
  const baglanti = guvenliBaglanti(k.iletisim);
  const kaynak = guvenliBaglanti(k.kaynak);
  return '<div class="kulup"><h3>' + esc(k.ad) + '</h3><p class="t-small muted">' + esc(k.tur) + (k.ilce ? ', ' + esc(k.ilce) : '') + '</p>'
    + (k.yeniOyuncu ? '<p class="t-small"><b>Yeni başlayanları bekliyor.</b></p>' : '')
    + (k.oyunlar?.length ? '<p><b>Oynananlar.</b> ' + esc(k.oyunlar.join(', ')) + '</p>' : '')
    + (k.bulusma ? '<p><b>Buluşma.</b> ' + esc(k.bulusma) + '</p>' : '')
    + (k.aciklama ? '<p>' + esc(k.aciklama) + '</p>' : '')
    + (baglanti ? '<p><a class="link" href="' + esc(baglanti) + '" rel="noopener">' + (k.yeniOyuncu ? 'İlk oyunu sor' : 'Kulübe ulaş') + '</a></p>' : '')
    + (kaynak ? '<p class="t-small muted">Bilgi herkese açık bir kaynaktan derlendi: <a class="link" href="' + esc(kaynak) + '" rel="noopener">kaynak</a>.</p>' : '')
    + '<p class="t-small"><a class="link" href="#ekle" data-duzelt="' + esc(k.id) + '">Bu kulüp senin mi? Bilgiyi düzelt</a></p></div>';
}
function genel() {
  seciliPlaka = null;
  const aktif = suzVeri();
  const s = boya();
  panel.innerHTML = aktif.length
    ? '<p class="statblock__name">' + aktif.length + ' kulüp</p><p>' + s.size + ' ilde kayıtlı. Bir il seç.</p><p class="t-small">İlinin efsanelerini de seçince görürsün: <a class="link" href="../efsaneler/">Anadolu efsane haritası</a>.</p>'
    : '<p class="statblock__name">Eşleşen kulüp yok</p><p>Filtreyi temizleyebilir ya da kulübünü ekleyebilirsin.</p><p><a class="link" href="#ekle">Kulübünü ekle</a></p>';
}
function sec(plaka) {
  seciliPlaka = plaka;
  boya();
  for (const p of yollar) { const s = Number(p.dataset.plaka) === plaka; p.classList.toggle('secili', s); p.setAttribute('aria-pressed', String(s)); }
  if (ilSecici) ilSecici.value = String(plaka);
  const p = yollar.find((x) => Number(x.dataset.plaka) === plaka);
  const liste = suzVeri().filter((k) => k.il === plaka);
  let yakinHtml = '';
  if (!liste.length && p) {
    const b1 = p.getBBox();
    const x1 = b1.x + b1.width / 2, y1 = b1.y + b1.height / 2;
    const dolu = [...new Set(suzVeri().map((k) => k.il))]
      .map((pl) => {
        const el = yollar.find((y) => Number(y.dataset.plaka) === pl);
        if (!el) return null;
        const b2 = el.getBBox();
        const dist = Math.hypot((b2.x + b2.width / 2) - x1, (b2.y + b2.height / 2) - y1);
        return { pl, ad: el.dataset.ad, dist };
      })
      .filter(Boolean)
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3);
    if (dolu.length) {
      yakinHtml = '<p class="t-small muted">En yakın kayıtlı iller: ' + dolu.map((x) => '<a class="link" href="#il=' + x.pl + '" data-yakin="' + x.pl + '">' + esc(x.ad) + '</a>').join(', ') + '.</p>';
    }
  }
  const ef = efsaneler[plaka] || [];
  const efHtml = ef.length ? '<p class="t-small"><b>Bu ilin efsaneleri:</b> ' + ef.map((e) => '<a class="link" href="../efsaneler/#e-' + esc(e.id) + '">' + esc(e.baslik) + '</a>').join(', ') + '.</p>' : '';
  panel.innerHTML = '<p class="statblock__name">' + esc(p.dataset.ad) + '</p>'
    + (liste.length ? liste.map(kart).join('') : '<p>Bu ilde kayıtlı kulüp yok.</p>' + yakinHtml + '<p><a class="link" href="#ekle" id="bu-il-ekle">Bu ile kulüp ekle</a></p>') + efHtml;
  for (const a of panel.querySelectorAll('a[data-yakin]')) {
    a.addEventListener('click', (e) => { e.preventDefault(); sec(Number(a.dataset.yakin)); });
  }
  history.replaceState(null, '', '#il=' + plaka);
  const bag = document.getElementById('bu-il-ekle');
  if (bag) bag.addEventListener('click', () => { document.getElementById('k-il').value = String(plaka); });
}
// "Bilgiyi düzelt": formu o kulübün mevcut bilgileriyle doldurur
function duzeltDoldur(id) {
  const k = veri.find((x) => x.id === id);
  if (!k) return;
  document.getElementById('k-ad').value = k.ad;
  document.getElementById('k-il').value = String(k.il);
  document.getElementById('k-ilce').value = k.ilce || '';
  document.getElementById('k-tur').value = k.tur;
  document.getElementById('k-oyun').value = Array.isArray(k.oyunlar) ? k.oyunlar.join(', ') : '';
  document.getElementById('k-bulus').value = k.bulusma || '';
  document.getElementById('k-iletisim').value = k.iletisim || '';
  document.getElementById('k-yeni').checked = !!k.yeniOyuncu;
}
document.addEventListener('click', (e) => { const a = e.target.closest('a[data-duzelt]'); if (a) duzeltDoldur(a.dataset.duzelt); });
const dz = new URLSearchParams(location.search).get('duzelt');
if (dz) duzeltDoldur(dz);
for (const p of yollar) {
  p.addEventListener('click', () => sec(Number(p.dataset.plaka)));
  p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sec(Number(p.dataset.plaka)); } });
}
if (ilSecici) ilSecici.addEventListener('change', () => {
  const v = Number(ilSecici.value);
  if (v) sec(v); else { for (const p of yollar) { p.classList.remove('secili'); p.setAttribute('aria-pressed', 'false'); } history.replaceState(null, '', '#'); genel(); }
});
const yenile = () => { if (seciliPlaka) sec(seciliPlaka); else genel(); };
turSecici?.addEventListener('change', yenile);
yeniSecici?.addEventListener('change', yenile);
araSecici?.addEventListener('input', () => {
  const q = katla(araSecici.value);
  if (!q) { yenile(); return; }
  const aktif = suzVeri();
  boya();
  panel.innerHTML = aktif.length
    ? '<p class="statblock__name">' + aktif.length + ' eşleşme</p>' + aktif.slice(0, 12).map(kart).join('')
    : '<p class="statblock__name">Eşleşen kulüp yok</p><p>Aramayı temizleyebilir ya da kulübünü ekleyebilirsin.</p>';
});
const m = location.hash.match(/il=(\\d+)/);
if (m && yollar.some((p) => p.dataset.plaka === m[1])) sec(Number(m[1])); else genel();
function basvuruBilgisi() {
  const ilEl = document.getElementById('k-il');
  const ilAd = ilEl?.value ? (ilEl.selectedOptions?.[0]?.textContent || '').trim() : '';
  const ad = (document.getElementById('k-ad')?.value || '').trim();
  const ilce = (document.getElementById('k-ilce')?.value || '').trim();
  const tur = (document.getElementById('k-tur')?.value || '').trim();
  const oyun = (document.getElementById('k-oyun')?.value || '').trim();
  const bulus = (document.getElementById('k-bulus')?.value || '').trim();
  const iletisim = (document.getElementById('k-iletisim')?.value || '').trim();
  const yeni = document.getElementById('k-yeni')?.checked ? 'Evet' : 'Hayır';
  const not = (document.getElementById('k-not')?.value || '').trim();
  const satirlar = [
    'RPG Community — Kulüp Başvurusu',
    '',
    'Kulüp adı: ' + ad,
    'İl: ' + ilAd,
    'İlçe: ' + (ilce || '-'),
    'Tür: ' + tur,
    'Oynanan sistemler: ' + (oyun || '-'),
    'Buluşma düzeni: ' + (bulus || '-'),
    'İletişim bağlantısı: ' + iletisim,
    'Yeni başlayanları bekliyor: ' + yeni,
    'Not: ' + (not || '-'),
  ].join('\\n');
  const konu = 'Kulüp başvurusu: ' + (ad || 'Yeni kulüp') + (ilAd ? ' (' + ilAd + ')' : '');
  return { ad, ilAd, tur, iletisim, konu, satirlar };
}
document.getElementById('kulup-ekle-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const alanlar = [
    ['k-ad', 'k-ad-h'],
    ['k-il', 'k-il-h'],
    ['k-tur', 'k-tur-h'],
    ['k-iletisim', 'k-iletisim-h'],
  ];
  let ilkHata = null;
  for (const [id, hid] of alanlar) {
    const el = document.getElementById(id);
    const h = document.getElementById(hid);
    const bos = !String(el?.value || '').trim();
    if (h) h.hidden = !bos;
    if (el) {
      if (bos) { el.setAttribute('aria-invalid', 'true'); if (!ilkHata) ilkHata = el; }
      else el.removeAttribute('aria-invalid');
    }
  }
  const d = document.getElementById('k-durum');
  if (ilkHata) {
    ilkHata.focus();
    if (d) d.textContent = 'Zorunlu alanları doldurup tekrar dene.';
    return;
  }
  const b = basvuruBilgisi();
  const href = 'mailto:${EPOSTA}?subject=' + encodeURIComponent(b.konu) + '&body=' + encodeURIComponent(b.satirlar);
  location.href = href;
  if (d) d.textContent = 'E-posta taslağı açıldı. Uygulama açılmadıysa "Başvuruyu panoya kopyala" ile metni kopyalayıp ${EPOSTA} adresine gönderebilirsin.';
});
document.getElementById('k-kopyala')?.addEventListener('click', async () => {
  const b = basvuruBilgisi();
  const d = document.getElementById('k-durum');
  try { await navigator.clipboard.writeText(b.satirlar); if (d) d.textContent = 'Başvuru metni panoya kopyalandı; Discord veya e-posta ile iletebilirsin.'; }
  catch { if (d) d.textContent = 'Pano izni yok; formu e-posta ile gönderebilirsin.'; }
});
</script>
`;

mkdirSync('kulupler', { recursive: true });
writeFileSync('kulupler/index.html', `${head}<main id="top">\n${govde}\n${foot}${script}${tail}`);

// ---------- İl sayfaları: kulupler/<il>/index.html (Google'da "İzmir FRP kulübü" gibi aramalar için)
for (const [plaka, liste] of ilGruplari) {
  const ad = ilAd.get(plaka), s = ilSlug.get(plaka);
  const ayrik = (liste.length === 1 ? 'bir kulüp' : `${liste.length} kulüp`);
  const b = `${ad}'de FRP kulüpleri: ${ayrik}, dernek ve mekân | RPG Community`;
  const a = `${ad}'de FRP ve masaüstü rol yapma oyunu oynayabileceğin ${ayrik}, dernek ve mekân. Buluşma bilgileri ve iletişim bağlantıları.`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: `${ad}'de FRP kulüpleri`,
    itemListElement: liste.map((k, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Organization', name: k.ad, ...(guvenli(k.iletisim) ? { url: guvenli(k.iletisim) } : {}), address: { '@type': 'PostalAddress', addressLocality: k.ilce || ad, addressRegion: ad, addressCountry: 'TR' } } })),
  };
  let h = menu(baslikDegistir(bas, b, a, `${ad}'de FRP kulüpleri`), '../../', true).replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n</head>`);
  const f = menu(alt, '../../', true);
  const g = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-8 prose">
          <p><a class="link" href="../#il=${plaka}">Tüm harita</a></p>
          <h1 id="h">${esc(ad)}'de FRP kulüpleri</h1>
          <p class="t-lead">${esc(ad)}'de masaüstü rol yapma ve kutu oyunu oynayabileceğin ${ayrik}, dernek ve mekân.</p>
          <p><a class="link" href="../../bulten/?sehir=${encodeURIComponent(ad)}#etk-h">${esc(ad)} kulüp duyuruları →</a></p>
          ${ilFoto(plaka, ad)}
          ${efsaneBag(plaka)}
          ${liste.map((k) => kartHtml(k, `../?duzelt=${k.id}#ekle`)).join('\n          ')}
        </div>
        <div class="span-4">
          <div class="ui ui-panel il-panel">
            <p class="statblock__name">Yeni misin?</p>
            <p>Kulübün bağlantısından ilk oyunu sorabilirsin. Ya da 2.400+ üyeli Discord sunucumuza gel.</p>
            <p><a class="btn btn--primary" href="${DISCORD}" rel="noopener">Discord'a katıl</a></p>
            <p class="t-small muted">${esc(ad)}'de başka bir kulüp mü biliyorsun? <a class="link" href="../#ekle">Haritaya ekle</a>.</p>
            <p class="t-small muted">Diğer iller: ${[...ilGruplari.keys()].filter((p2) => p2 !== plaka).sort((x, y) => ilAd.get(x).localeCompare(ilAd.get(y), 'tr')).map((p2) => `<a class="link" href="../${ilSlug.get(p2)}/">${esc(ilAd.get(p2))}</a>`).join(', ')}.</p>
          </div>
        </div>
      </div>
    </div>
  </section>`;
  mkdirSync(`kulupler/${s}`, { recursive: true });
  writeFileSync(`kulupler/${s}/index.html`, `${h}<main id="top">\n${g}\n</main>\n${f}${son}`);
}
console.log(`kulupler/index.html + ${ilGruplari.size} il sayfası (${kulupler.length} kulüp)`);
