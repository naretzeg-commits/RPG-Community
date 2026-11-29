// Kullanım: node build-bestiyer.mjs  →  bestiyer/<slug>/index.html üretir, data/varliklar.json'dan.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { dizinGovde, mitolojiSlug, MITOLOJI_OZET } from './tools/bestiyer-dizin.mjs';
import { mitolojiArma } from './tools/svg-armalar.mjs';
const fotoAtif = new Map(JSON.parse(readFileSync('data/foto-atiflar.json', 'utf8')).map((f) => [f.dosya, f]));
const mitolojiFoto = (m) => {
  const dosya = `img/foto/mit-${mitolojiSlug(m)}.jpg`;
  const f = fotoAtif.get(dosya);
  if (!f || !existsSync(dosya)) return `<span class="mit-bant mit-bant--ince mit-bant--${mitolojiSlug(m)}" aria-hidden="true"></span>`;
  return `<span class="mit-bant mit-bant--ince mit-bant--${mitolojiSlug(m)}" aria-hidden="true"></span><figure class="mit-foto"><img src="../../../${dosya}" alt="${esc(m)} mitolojisini çağrıştıran yer" width="1280" height="720" loading="lazy"><figcaption class="t-small muted">Fotoğraf: ${esc(f.yazar)}, <a class="link" href="${esc(f.kaynak)}" rel="noopener">${esc(f.lisans)}</a></figcaption></figure>`;
};

const DISCORD = 'https://discord.gg/W9HGQgy';
const varliklar = JSON.parse(readFileSync(new URL('data/varliklar.json', import.meta.url), 'utf8'));
const slugs = new Set();
for (const v of varliklar) {
  for (const a of ['slug', 'ad', 'ozet', 'hikaye', 'kancalar', 'kaynak', 'istatistik']) assert.ok(v[a], `${v.slug}: "${a}" eksik`);
  assert.match(v.slug, /^[a-z0-9-]+$/, `${v.slug}: slug a-z, 0-9, - olmalı`);
  assert.ok(!slugs.has(v.slug), `${v.slug}: tekrar`);
  slugs.add(v.slug);
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const ADLAR = { guc: 'GÜÇ', cev: 'ÇEV', day: 'DAY', zek: 'ZEK', bil: 'BİL', kar: 'KAR' };
const zorluk = (i) => (i.satirlar.find(([a]) => a === 'Zorluk')?.[1] ?? '').split(' ')[0];
const zSayi = (v) => Number(zorluk(v.istatistik).replace(',', '.').split('/').reduce((a, c, i) => (i ? a / c : Number(c)), 0)) || 0;
const benzerler = (v) => {
  const hedef = zSayi(v);
  return varliklar
    .filter((x) => x.slug !== v.slug)
    .sort((a, b) => Math.abs(zSayi(a) - hedef) - Math.abs(zSayi(b) - hedef) || a.ad.localeCompare(b.ad, 'tr'))
    .slice(0, 3);
};
const R = '../../'; // sayfalar bestiyer/<slug>/ içinde

const kimlik = (a) => `<span class="statblock__row"><b>${esc(a[0])}.</b> ${esc(a[1])}</span>`;
const statblock = (v) => {
  const i = v.istatistik;
  const grup = (baslik, liste) => liste?.length ? `<h3>${baslik}</h3>${liste.map(([a, m]) => `<p><b>${esc(a)}.</b> ${esc(m)}</p>`).join('')}` : '';
  return `<div class="ui ui-panel statblock">
<h2 class="statblock__name">${esc(v.ad)}</h2>
<p class="statblock__type">${esc(i.tur)}</p>
<dl class="statblock__core"><div><dt>Zırh sınıfı</dt><dd>${esc(i.zs)}</dd></div><div><dt>Can puanı</dt><dd>${esc(i.cp)}</dd></div><div><dt>Hız</dt><dd>${esc(i.hiz)}</dd></div></dl>
<dl class="statblock__abil">${Object.entries(ADLAR).map(([k, ad]) => `<div><dt>${ad}</dt><dd>${i.yetenek[k]}</dd></div>`).join('')}</dl>
${i.satirlar.map(([a, m]) => `<p><b>${esc(a)}.</b> ${esc(m)}</p>`).join('')}
${grup('Özellikler', i.ozellikler)}
${grup('Eylemler', i.eylemler)}
</div>`;
};

const statMetin = (v) => {
  const i = v.istatistik;
  const yet = Object.entries(ADLAR).map(([k, ad]) => `${ad} ${i.yetenek[k]}`).join(' | ');
  const blok = (baslik, liste) => liste?.length ? ['', baslik, ...liste.map(([a, m]) => `- ${a}: ${m}`)] : [];
  return [
    `${v.ad} (${i.tur})`,
    `ZS: ${i.zs} · CP: ${i.cp} · Hız: ${i.hiz}`,
    yet,
    ...i.satirlar.map(([a, m]) => `${a}: ${m}`),
    ...blok('Özellikler', i.ozellikler),
    ...blok('Eylemler', i.eylemler),
    '',
    'Not: Homebrew, dengelenmedi.',
  ].join('\n');
};

const sayfa = (v, onceki, sonraki) => `<!doctype html>
<html lang="tr" data-type="software" data-radius="soft" data-buttons="pill" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(v.ad)}: ${esc(v.mitoloji || 'Türk ve Anadolu')} mitolojisi varlığı, D&amp;D 5e | RPG Community</title>
<meta name="description" content="${esc(v.ozet)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(v.ad)}: Türk mitolojisi varlığı">
<meta property="og:description" content="${esc(v.ozet)}">
<meta property="og:image" content="${R}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${R}img/favicon.png" type="image/png">
<meta name="theme-color" content="#101010">
<meta name="site-kind" content="gaming">
<meta name="page-type" content="software">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..600&family=Martian+Mono:wght@400..500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${R}assets/system.css">
<link rel="stylesheet" href="${R}assets/ui/cards.css">
<link rel="stylesheet" href="${R}assets/motion/motion.css">
<link rel="stylesheet" href="${R}assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="${R}assets/layout/layout.css">
<link rel="stylesheet" href="${R}assets/icons/icon.css">
<link rel="stylesheet" href="${R}assets/ui/base.css">
<style>
:root {
  --p-bg: #101010; --p-surface: #1a1a1a; --p-ink: #f1efec; --p-muted: #a6a29d;
  --p-accent: #e4002b; --p-accent-ink: #ffffff; --p-action: #e4002b; --p-action-ink: #ffffff;
  --p-inv-bg: #f1efec; --p-inv-surface: #dfddda; --p-inv-ink: #101010; --p-inv-muted: #5b5a59;
  --p-inv-accent: #e4002b; --p-inv-accent-ink: #ffffff; --p-inv-action: #e4002b; --p-inv-action-ink: #ffffff;
  --font-display: "Archivo", system-ui, sans-serif;
  --font-text: "Archivo", system-ui, sans-serif;
  --font-mono: "Martian Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500; --display-tracking: -0.025em; --display-tracking-xl: -0.035em; --display-stretch: 110%; --ly-scale: 0.9;
}
</style>
<link rel="stylesheet" href="${R}page.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script src="${R}assets/backgrounds/backgrounds.js"></script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="${R}assets/moments/moments.js">
<link rel="modulepreload" href="${R}assets/moments/lib.js">
<link rel="modulepreload" href="${R}assets/moments/counter-rolls/moment.js">
</head>
<body>
<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">İçeriğe geç</a>
    <a class="nav__logo" href="${R}index.html" aria-label="RPG Community, ana sayfa"><img src="${R}img/logo-96.png" alt="" width="64" height="64"></a>
    <nav class="nav__links" aria-label="Ana menü">
      <div class="nav__item"><a class="nav__link" href="${R}index.html#topluluk">Topluluk</a></div>
      <div class="nav__item"><a class="nav__link" href="${R}bestiyer/" aria-current="page">Bestiyer</a></div>
      <div class="nav__item"><a class="nav__link" href="${R}kulliyat/">Külliyat</a></div>
      <div class="nav__item"><a class="nav__link" href="${R}kulupler/">Kulüpler</a></div>
      <div class="nav__item"><a class="nav__link" href="${R}duyurular/">Duyurular</a></div>
      <div class="nav__item"><a class="nav__link" href="${R}rp-arsivi/">RP Arşivi</a></div>
      <div class="nav__item"><a class="nav__link" href="${R}araclar/">Araçlar</a></div>
    </nav>
    <div class="nav__actions"><a class="btn btn--primary" href="${DISCORD}" rel="noopener">Discord'a katıl</a></div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menü"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>
</header>
<main id="top">
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 prose">
          <p><a class="link" href="${R}bestiyer/">Tüm varlıklar</a> · <a class="link" href="${R}bestiyer/mitoloji/${mitolojiSlug(v.mitoloji || 'Türk ve Anadolu')}/">${esc(v.mitoloji || 'Türk ve Anadolu')}</a></p>
          <h1 id="h">${esc(v.ad)}: ${esc(v.mitoloji || 'Türk ve Anadolu')} mitolojisi</h1>
          <p class="t-lead">${esc(v.ozet)}</p>
          <span class="mit-bant mit-bant--ince mit-bant--${mitolojiSlug(v.mitoloji || 'Türk ve Anadolu')}" aria-hidden="true"></span>
          <dl class="ozet-serit" aria-label="Kısa istatistik özeti">
            <div><dt>Zorluk</dt><dd>${zorluk(v.istatistik)}</dd></div>
            <div><dt>Zırh sınıfı</dt><dd>${esc(v.istatistik.zs.split(' ')[0])}</dd></div>
            <div><dt>Can puanı</dt><dd>${esc(v.istatistik.cp.split(' ')[0])}</dd></div>
            <div><dt>Hız</dt><dd>${esc(v.istatistik.hiz)}</dd></div>
          </dl>
          ${v.hikaye.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
        <div class="span-6 start-7">${statblock(v)}
          <div class="btn-row rapor-araclar" style="margin-top: var(--s-4);">
            <button class="btn btn--secondary" type="button" id="sb-kopyala">Kopyala</button>
            <button class="btn btn--secondary" type="button" id="sb-md">.md indir</button>
            <button class="btn btn--secondary" type="button" id="sb-png">PNG kart</button>
            <button class="btn btn--secondary" type="button" id="sb-yazdir">A4 yazdır</button>
            <button class="btn btn--secondary" type="button" id="sb-deste">Desteye ekle</button>
            <button class="btn btn--secondary" type="button" data-canta="${esc(JSON.stringify({ tur: 'Varlık', id: v.slug, ad: v.ad, url: `bestiyer/${v.slug}/`, satirlar: [`${v.mitoloji || 'Türk ve Anadolu'} mitolojisi`, `Zorluk ${zorluk(v.istatistik)}`, `ZS ${v.istatistik.zs.split(' ')[0]}, CP ${v.istatistik.cp.split(' ')[0]}, Hız ${v.istatistik.hiz}`], ozet: v.ozet }))}">Çantaya ekle</button>
            <button class="btn btn--secondary" type="button" id="sb-oturum">Oturuma ekle</button>
            <a class="btn btn--secondary" href="${R}araclar/karsilasma/?ekle=${esc(v.slug)}">Karşılaşmada kullan</a>
          </div>
          <p class="form__status" role="status" id="sb-durum"></p>
          <p class="t-small muted">Köken: ${esc(v.mitoloji || 'Türk ve Anadolu')} · Çevre: ${esc(v.cevre || 'Bozkır')} · Homebrew, dengelenmedi.</p>
        </div>
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="kanca-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 prose">
          <h2 id="kanca-h">Macera kancaları.</h2>
          <ul>${v.kancalar.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
          <p class="t-small muted"><b>Kaynak:</b> ${esc(v.kaynak)}${v.kaynakUrl ? ` <a class="link" href="${esc(v.kaynakUrl)}" rel="noopener">Kaynağa git</a>` : ''}</p>
          ${v.kaynakUyari ? `<p class="efsane__saygi"><b>Kaynak uyarısı.</b> ${esc(v.kaynakUyari)}</p>` : ''}
          ${!v.kaynakUrl ? '<p class="t-small muted">Hikâye ve macera kancaları bu site için özgün yazıldı. Yukarıdaki satır, konunun dayandığı derlemeleri gösterir; ilgili sayfa ya da madde tek tek doğrulanmadı.</p>' : /wikipedia.org/.test(v.kaynakUrl) ? '<p class="t-small muted">Hikâye ve macera kancaları bu site için özgün yazıldı. Bağlantı, konunun genel tanımı için Vikipedi maddesine gider; künyedeki kitaplar tek tek doğrulanmadı.</p>' : ''}
        </div>
        <div class="span-6 start-7 prose">
          <h2>Benzer zorlukta varlıklar.</h2>
          <ul class="rows">${benzerler(v).map((b) => `<li><span class="rows__name"><a href="../${b.slug}/">${esc(b.ad)}</a></span><p>${esc(b.ozet)}</p><span class="rows__value">Zorluk ${zorluk(b.istatistik)}</span></li>`).join('')}</ul>
          <nav class="btn-row" aria-label="Diğer varlıklar" style="margin-top: var(--s-5);">
            ${onceki ? `<a class="btn btn--secondary" href="../${onceki.slug}/">Önceki: ${esc(onceki.ad)}</a>` : ''}
            ${sonraki ? `<a class="btn btn--secondary" href="../${sonraki.slug}/">Sonraki: ${esc(sonraki.ad)}</a>` : ''}
          </nav>
        </div>
      </div>
    </div>
  </section>
</main>
<footer class="footer closing footer--dark" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">Masaya otur, sunucuya katıl.</h2>
        <p>Bir Discord hesabı yeterli.</p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="${DISCORD}" rel="noopener">Discord'a katıl<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg></a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-6 stack-4">
          <p class="footer__lede">Türkçe FRP ve RPG topluluğu: 2.400 üyeli bir Discord sunucusu.</p>
          <a class="nav__logo footer-logo" href="${R}index.html" aria-label="RPG Community, ana sayfa"><img src="${R}img/logo-96.png" alt="" width="64" height="64"></a>
        </div>
        <div class="span-6 start-7 footer__col"><h3>Sayfa</h3><ul><li><a href="${R}index.html#topluluk">Topluluk</a></li><li><a href="${R}bestiyer/">Bestiyer</a></li><li><a href="${R}kulliyat/">Külliyat</a></li><li><a href="${R}kulupler/">Kulüpler</a></li><li><a href="${R}duyurular/">Duyurular</a></li><li><a href="${R}rp-arsivi/">RP Arşivi</a></li><li><a href="${R}araclar/">Araçlar</a></li><li><a href="${R}araclar/frp-nedir/">FRP Nedir?</a></li><li><a href="${R}araclar/ara/">Sitede Ara</a></li><li><a href="${R}site-haritasi/">Site Haritası</a></li><li><a href="${R}hakkinda/">Hakkında</a></li><li><a href="${R}gizlilik/">Gizlilik</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 RPG Community</span>
        <span class="t-small muted">Bu sayfa, Wizards of the Coast LLC'nin SRD 5.2 belgesinden (CC BY 4.0) materyal içerir.</span>
      </div>
    </div>
  </div>
</footer>
<script type="module" src="${R}assets/system.js"></script>
<script type="module" src="${R}assets/motion/motion.js"></script>
<script type="module" src="${R}assets/layout/layout.js"></script>
<script type="module" src="${R}assets/tools/canta.js"></script>
<script type="module">
import { mdIndir, kartPngIndir, oturumaAktar } from '${R}assets/tools/disa-aktar.js';
const btn = document.getElementById('sb-kopyala');
if (btn) {
  const metin = ${JSON.stringify(statMetin(v)).replace(/</g, '\\u003c')};
  const ad = ${JSON.stringify(v.ad).replace(/</g, '\\u003c')};
  const slug = ${JSON.stringify(v.slug).replace(/</g, '\\u003c')};
  const alt = ${JSON.stringify(`${v.mitoloji || 'Türk ve Anadolu'} · ${v.cevre || 'Bozkır'} · Zorluk ${zorluk(v.istatistik)}`).replace(/</g, '\\u003c')};
  const ozet = ${JSON.stringify(v.ozet).replace(/</g, '\\u003c')};
  const d = document.getElementById('sb-durum');
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(metin); d.textContent = 'İstatistik bloğu panoya kopyalandı.'; }
    catch { d.textContent = 'Pano izni yok; bilgileri ekrandan kopyalayabilirsin.'; }
  });
  document.getElementById('sb-md')?.addEventListener('click', () => {
    mdIndir(slug + '.md', '# ' + ad + '\\n\\n> ' + ozet + '\\n\\n~~~\\n' + metin + '\\n~~~\\n');
    d.textContent = slug + '.md indirildi.';
  });
  document.getElementById('sb-png')?.addEventListener('click', () => {
    kartPngIndir({ baslik: ad, alt, satirlar: [ozet, ...metin.split('\\n').slice(2, 8)], dosyaAdi: slug + '-kart.png' });
    d.textContent = slug + '-kart.png indirildi.';
  });
  document.getElementById('sb-yazdir')?.addEventListener('click', () => window.print());
  document.getElementById('sb-deste')?.addEventListener('click', () => {
    try {
      const DEPO = 'rpgcommunity-bestiyer-deste-v1';
      const l = JSON.parse(localStorage.getItem(DEPO) || '[]');
      const set = Array.isArray(l) ? l : [];
      if (!set.includes(slug)) set.push(slug);
      localStorage.setItem(DEPO, JSON.stringify(set));
      d.textContent = ad + ' Oturum Destene eklendi (Bestiyer → Oturum Destem).';
    } catch {}
  });
  document.getElementById('sb-oturum')?.addEventListener('click', () => {
    oturumaAktar({ alan: 'karsilasmalar', metin: ad + ' (' + alt + '): ' + ozet });
    d.textContent = 'Oturum hazırlık kâğıdına eklendi (Araçlar → Oturum).';
  });
}
</script>
</body>
</html>
`;

for (let i = 0; i < varliklar.length; i++) {
  const v = varliklar[i];
  const onceki = varliklar[(i - 1 + varliklar.length) % varliklar.length];
  const sonraki = varliklar[(i + 1) % varliklar.length];
  mkdirSync(new URL(`bestiyer/${v.slug}/`, import.meta.url), { recursive: true });
  writeFileSync(new URL(`bestiyer/${v.slug}/index.html`, import.meta.url), sayfa(v, onceki, sonraki));
}

// ---- Bestiyer dizin sayfası: bestiyer/index.html (aynı kabuk; gövde tools/bestiyer-dizin.mjs'de)
{
  const govde = dizinGovde(varliklar, { esc, zorluk, DISCORD });
  const ozetVeri = varliklar.map((v) => ({
    slug: v.slug, ad: v.ad, mitoloji: v.mitoloji || 'Türk ve Anadolu', cevre: v.cevre || 'Bozkır',
    tur: v.istatistik.tur, zs: v.istatistik.zs, cp: v.istatistik.cp, hiz: v.istatistik.hiz,
    cr: zorluk(v.istatistik), yet: v.istatistik.yetenek, ozet: v.ozet,
    ey: (v.istatistik.eylemler || []).slice(0, 2).map(([a, m]) => a + ': ' + m),
  }));
  const araScript = `<script type="application/json" id="bestiyer-ozet-veri">${JSON.stringify(ozetVeri).replace(/</g, '\\u003c')}</script>
<script type="module">
import { mdIndir } from '../assets/tools/disa-aktar.js';
const ozetler = JSON.parse(document.getElementById('bestiyer-ozet-veri').textContent);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const form = document.getElementById('bestiyer-ara-form');
const araEl = document.getElementById('b-ara');
const mEl = document.getElementById('b-mitoloji');
const cEl = document.getElementById('b-cevre');
const zEl = document.getElementById('b-zorluk');
const sonucEl = document.getElementById('b-sonuc');
const bolumler = [...document.querySelectorAll('.bestiyer-liste')];
const katla = (s) => String(s || '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı:'i', İ:'i', ş:'s', Ş:'s', ğ:'g', Ğ:'g', ü:'u', Ü:'u', ö:'o', Ö:'o', ç:'c', Ç:'c' }[c])).toLowerCase().trim();
function zorHapGuncelle() {
  const v = zEl.value;
  for (const b of document.querySelectorAll('#b-zor-hap button[data-b-zor]')) {
    const sec = b.dataset.bZor === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}
document.getElementById('b-zor-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-b-zor]');
  if (!b) return;
  zEl.value = b.dataset.bZor;
  suz();
});
function suz() {
  zorHapGuncelle();
  const q = katla(araEl.value);
  const m = mEl ? mEl.value : 'hepsi';
  const c = cEl ? cEl.value : 'hepsi';
  const z = zEl.value;
  let toplam = 0;
  for (const b of bolumler) {
    let g = 0;
    for (const li of b.querySelectorAll('.rows > li')) {
      const metin = katla(li.dataset.ad + ' ' + li.dataset.ozet + ' ' + (li.dataset.mitoloji || '') + ' ' + (li.dataset.cevre || ''));
      const n = Number(li.dataset.zorluk) || 0;
      const mOk = m === 'hepsi' || li.dataset.mitoloji === m;
      const cOk = c === 'hepsi' || li.dataset.cevre === c;
      const zOk = z === 'hepsi' || (z === 'dusuk' && n <= 3) || (z === 'orta' && n >= 4 && n <= 6) || (z === 'yuksek' && n >= 7);
      const ok = mOk && cOk && zOk && (!q || metin.includes(q));
      li.hidden = !ok;
      if (ok) { g++; toplam++; }
    }
    b.hidden = g === 0;
  }
  sonucEl.textContent = (q || m !== 'hepsi' || c !== 'hepsi' || z !== 'hepsi') ? (toplam ? toplam + ' varlık eşleşti.' : 'Eşleşen varlık bulunamadı.') : '';
}
form?.addEventListener('input', suz);
form?.addEventListener('change', suz);
form?.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); suz(); });
document.getElementById('b-rastgele')?.addEventListener('click', () => {
  const baglar = [...document.querySelectorAll('.bestiyer-liste .rows__name a')];
  if (!baglar.length) return;
  const sec = baglar[Math.floor(Math.random() * baglar.length)];
  location.href = sec.getAttribute('href');
});

// Oturum Destem (localStorage + toplu A4/.md)
const DEPO = 'rpgcommunity-bestiyer-deste-v1';
let deste = [];
try { const k = JSON.parse(localStorage.getItem(DEPO) || '[]'); if (Array.isArray(k)) deste = k; } catch {}
const secHtml = ozetler.map((v) => '<option value="' + esc(v.slug) + '">' + esc(v.ad) + ' (' + esc(v.mitoloji) + ', CR ' + esc(v.cr) + ')</option>').join('');
const dsSec = document.getElementById('ds-sec');
const vkA = document.getElementById('vk-a');
const vkB = document.getElementById('vk-b');
if (dsSec) dsSec.innerHTML = secHtml;
if (vkA && vkB) { vkA.innerHTML = secHtml; vkB.innerHTML = secHtml; vkA.value = 'tepegoz'; vkB.value = 'jotun'; }

function cizDeste() {
  const kagit = document.getElementById('ds-kagit');
  if (!kagit) return;
  const secilen = deste.map((s) => ozetler.find((v) => v.slug === s)).filter(Boolean);
  kagit.innerHTML = '<h2>Oturum Destem (' + secilen.length + ' varlık)</h2>'
    + (secilen.length
      ? secilen.map((v) => '<div style="padding-top:.6rem;margin-top:.6rem;border-top:1px solid #d4d0c5;">'
          + '<p><b><a href="' + esc(v.slug) + '/">' + esc(v.ad) + '</a></b> (' + esc(v.mitoloji) + ' · Zorluk ' + esc(v.cr) + ') — ZS ' + esc(v.zs) + ' · CP ' + esc(v.cp) + ' · Hız ' + esc(v.hiz) + '</p>'
          + '<p><small>GÜÇ ' + v.yet.guc + ' | ÇEV ' + v.yet.cev + ' | DAY ' + v.yet.day + ' | ZEK ' + v.yet.zek + ' | BİL ' + v.yet.bil + ' | KAR ' + v.yet.kar + '</small></p>'
          + (v.ey.length ? '<p><small>' + esc(v.ey.join(' · ')) + '</small></p>' : '')
          + '</div>').join('')
      : '<p>Destene eklediğin varlıklar burada toplanır; tek tıkla A4 yazdırabilir veya .md indirebilirsin.</p>');
}

function cizKiyas() {
  const el = document.getElementById('vk-sonuc');
  if (!el || !vkA || !vkB) return;
  const a = ozetler.find((v) => v.slug === vkA.value), b = ozetler.find((v) => v.slug === vkB.value);
  if (!a || !b) return;
  el.innerHTML = '<div class="rapor"><table><thead><tr><th>Özellik</th><th><a href="' + esc(a.slug) + '/">' + esc(a.ad) + '</a></th><th><a href="' + esc(b.slug) + '/">' + esc(b.ad) + '</a></th></tr></thead><tbody>'
    + '<tr><td><b>Mitoloji</b></td><td>' + esc(a.mitoloji) + '</td><td>' + esc(b.mitoloji) + '</td></tr>'
    + '<tr><td><b>Çevre</b></td><td>' + esc(a.cevre) + '</td><td>' + esc(b.cevre) + '</td></tr>'
    + '<tr><td><b>Zorluk</b></td><td>' + esc(a.cr) + '</td><td>' + esc(b.cr) + '</td></tr>'
    + '<tr><td><b>ZS / CP</b></td><td>' + esc(a.zs) + ' / ' + esc(a.cp) + '</td><td>' + esc(b.zs) + ' / ' + esc(b.cp) + '</td></tr>'
    + '<tr><td><b>GÜÇ / ÇEV / DAY</b></td><td>' + a.yet.guc + ' / ' + a.yet.cev + ' / ' + a.yet.day + '</td><td>' + b.yet.guc + ' / ' + b.yet.cev + ' / ' + b.yet.day + '</td></tr>'
    + '<tr><td><b>ZEK / BİL / KAR</b></td><td>' + a.yet.zek + ' / ' + a.yet.bil + ' / ' + a.yet.kar + '</td><td>' + b.yet.zek + ' / ' + b.yet.bil + ' / ' + b.yet.kar + '</td></tr>'
    + '</tbody></table></div>';
}

document.getElementById('deste-ekle-form')?.addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  const s = dsSec.value;
  if (s && !deste.includes(s)) { deste.push(s); try { localStorage.setItem(DEPO, JSON.stringify(deste)); } catch {} cizDeste(); document.getElementById('ds-durum').textContent = 'Desteye eklendi.'; }
});
document.getElementById('ds-temizle')?.addEventListener('click', () => { deste = []; try { localStorage.setItem(DEPO, '[]'); } catch {} cizDeste(); document.getElementById('ds-durum').textContent = 'Deste temizlendi.'; });
document.getElementById('ds-yazdir')?.addEventListener('click', () => window.print());
document.getElementById('ds-md')?.addEventListener('click', () => {
  const secilen = deste.map((s) => ozetler.find((v) => v.slug === s)).filter(Boolean);
  const md = '# Oturum Destem\\n\\n' + secilen.map((v) => '## ' + v.ad + ' (CR ' + v.cr + ')\\nZS ' + v.zs + ' | CP ' + v.cp + ' | Hız ' + v.hiz + '\\n' + v.ozet).join('\\n\\n');
  mdIndir('oturum-destem.md', md + '\\n');
  document.getElementById('ds-durum').textContent = 'oturum-destem.md indirildi.';
});
document.getElementById('vk-form')?.addEventListener('change', cizKiyas);
document.getElementById('vk-form')?.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); cizKiyas(); });
cizDeste();
cizKiyas();
</script>
`;
  const d = sayfa(varliklar[0], null, null)
    .replace(/<main id="top">[\s\S]*<\/main>/, () => govde)
    .replace(/<script type="module">\nimport \{ mdIndir[\s\S]*?<\/script>\n/, araScript)
    .replace(/<title>.*?<\/title>/, `<title>Türk ve dünya mitolojisi bestiyeri: ${varliklar.length} varlık, D&amp;D 5e istatistikleri | RPG Community</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="Tepegöz, Şahmeran, Humbaba, Kitsune, Banshee ve daha fazlası: ${varliklar.length} mitoloji varlığının hikâyesi, macera kancaları ve D&amp;D 5e istatistikleri.">`)
    .replace(/<meta property="og:title" content=".*?">/, '<meta property="og:title" content="Türk ve dünya mitolojisi bestiyeri">')
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${varliklar.length} varlık, D&amp;D 5e istatistikli.">`)
    .replaceAll('../../', '../');
  writeFileSync(new URL('bestiyer/index.html', import.meta.url), d);
}

// ---- 11 Mitoloji kategori alt sayfası: bestiyer/mitoloji/<slug>/index.html
{
  const mitolojiler = [...new Set(varliklar.map((v) => v.mitoloji || 'Türk ve Anadolu'))];
  for (const m of mitolojiler) {
    const slug = mitolojiSlug(m);
    const liste = varliklar
      .filter((v) => (v.mitoloji || 'Türk ve Anadolu') === m)
      .sort((a, b) => zSayi(b) - zSayi(a) || a.ad.localeCompare(b.ad, 'tr'));
    const diger = mitolojiler.filter((x) => x !== m)
      .map((x) => `<a class="btn btn--secondary" href="../${mitolojiSlug(x)}/">${esc(x)}</a>`).join(' ');
    const govde = `<main id="top">
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="section-head">
        <p><a class="link" href="../../">Tüm bestiyer (${varliklar.length} varlık)</a></p>
        <h1 id="h">${mitolojiArma(m)}${esc(m)} mitolojisi bestiyeri (${liste.length} varlık)</h1>
        <p class="t-lead">${esc(MITOLOJI_OZET[m] || `${m} mitolojisinden D&D 5e uyumlu özgün varlıklar.`)}</p>
        ${mitolojiFoto(m)}
      </div>
      <ul class="rows">
        ${liste.map((v) => `<li><span class="rows__name"><a href="../../${v.slug}/">${esc(v.ad)}</a>${v.kaynakUyari ? ' <span class="rozet-uyari" title="Kaynak doğrulanamadı">Kaynak doğrulanamadı</span>' : ''}</span><p>${esc(v.ozet)} <span class="muted">(${esc(v.cevre || 'Bozkır')})</span></p><span class="rows__value">Zorluk ${zorluk(v.istatistik)}</span></li>`).join('\n        ')}
      </ul>
      <div style="margin-top: var(--s-6);">
        <h2>Diğer mitoloji kategorileri</h2>
        <div class="btn-row" style="margin-top: var(--s-3);">${diger}</div>
      </div>
    </div>
  </section>
</main>`;
    const kabuk3 = sayfa(liste[0], null, null)
      .replace(/<script type="module">\nimport \{ mdIndir[\s\S]*?<\/script>\n/, '')
      .replaceAll('../../', '../../../');
    const html = kabuk3
      .replace(/<main id="top">[\s\S]*<\/main>/, () => govde)
      .replace(/<title>.*?<\/title>/, `<title>${esc(m)} mitolojisi bestiyeri: ${liste.length} varlık (D&amp;D 5e) | RPG Community</title>`)
      .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(m)} mitolojisinden ${liste.length} özgün D&amp;D 5e varlığı: hikâye, macera kancaları ve istatistik blokları.">`)
      .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${esc(m)} mitolojisi bestiyeri">`)
      .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${liste.length} özgün varlık, D&amp;D 5e istatistikli.">`);
    mkdirSync(new URL(`bestiyer/mitoloji/${slug}/`, import.meta.url), { recursive: true });
    writeFileSync(new URL(`bestiyer/mitoloji/${slug}/index.html`, import.meta.url), html);
  }
  console.log(`${varliklar.length} sayfa + ${mitolojiler.length} mitoloji kategorisi → bestiyer/`);
}

// Ana sayfadaki "günün varlığı" kartı için küçük özet dosyası (tam veri 200 KB+)
writeFileSync(new URL('data/gunun-varliklari.json', import.meta.url), JSON.stringify(varliklar.filter((v) => !v.kaynakUyari).map((v) => ({
  slug: v.slug, ad: v.ad, mitoloji: v.mitoloji || 'Türk ve Anadolu', tur: v.istatistik.tur, ozet: v.ozet,
  zs: v.istatistik.zs.split(' ')[0], cp: v.istatistik.cp.split(' ')[0], zorluk: zorluk(v.istatistik),
}))));
