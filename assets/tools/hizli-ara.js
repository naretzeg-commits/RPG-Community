import { bulutHesapBaslat } from "./bulut-hesap.js?v=5";
import { siteAra } from "./arama.js";
import "./kisalt.js";
import "./canta.js";
// Site geneli hızlı arama (Ctrl+K + Enter ile /araclar/ara/), güneş/ay tema geçişi, sağ alt erişilebilirlik düğmesi ve Discord rozeti.

const scriptEl = document.currentScript || document.querySelector('script[data-hizli-ara]');
const kok = scriptEl?.dataset?.kok ?? '';

// 1. Eğer /araclar/<slug>/ alt sayfasındaysak son kullanılanlara kaydet
try {
  const m = location.pathname.match(/\/araclar\/([a-z0-9-]+)\/?$/i);
  if (m && m[1] !== 'ara') {
    const slug = m[1];
    const baslik = (document.querySelector('h1')?.textContent || slug).trim().slice(0, 60);
    const DEPO = 'rpgcommunity-son-araclar-v1';
    const mevcut = JSON.parse(localStorage.getItem(DEPO) || '[]');
    const liste = (Array.isArray(mevcut) ? mevcut : []).filter((x) => x.slug !== slug);
    liste.unshift({ slug, baslik });
    localStorage.setItem(DEPO, JSON.stringify(liste.slice(0, 6)));
  }
} catch {}

// 2. Simgeler (SVG)
const DISCORD_SVG = '<svg class="discord-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>';
const ARA_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="9" r="6"/><path d="M13.5 13.5 18 18"/></svg>';
const GUNES_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10" cy="10" r="4"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M15.7 4.3l-1.4 1.4M5.7 14.3l-1.4 1.4"/></svg>';
const AY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z"/></svg>';
const ERISIM_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="4.5" r="1.8"/><path d="M3.5 8h13M10 8v4.5M10 12.5 7 17M10 12.5 13 17"/></svg>';

for (const a of document.querySelectorAll('a.btn[href*="discord.gg"]')) {
  a.classList.add('btn--discord');
  if (!a.querySelector('.discord-ico')) {
    a.insertAdjacentHTML('afterbegin', DISCORD_SVG);
  }
}

// 2b. Üst menüde Bülten bağlantısı yoksa Duyurular'ın yanına ekle (tüm alt sayfalar)
(() => {
  const navLinks = document.querySelector('.nav__links');
  if (!navLinks) return;
  const zatenVar = Array.from(navLinks.querySelectorAll('a')).some(
    (x) => /\/bulten\/?$/i.test(x.pathname || '') || x.textContent.trim().toLocaleLowerCase('tr') === 'bülten',
  );
  if (zatenVar) return;
  const duyuruItem = navLinks.querySelector('a[href*="duyurular/"]')?.closest('.nav__item');
  const item = document.createElement('div');
  item.className = 'nav__item';
  const a = document.createElement('a');
  a.className = 'nav__link';
  a.href = `${kok}bulten/`;
  a.textContent = 'Bülten';
  item.appendChild(a);
  if (duyuruItem) duyuruItem.after(item);
  else navLinks.appendChild(item);
})();

// 2c. Tüm alt sayfa footer'larında topluluk kanalları yoksa şık SVG ikonlarıyla ekle
(() => {
  const logo = document.querySelector('footer .footer-logo');
  if (!logo || document.querySelector('footer .footer-sosyal')) return;
  const kap = logo.parentElement;
  if (!kap) return;
  const IKON = {
    Discord: '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.37-.44.86-.61 1.25a18.3 18.3 0 0 0-5.48 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.7 19.7 0 0 0 3.68 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13 12.3 12.3 0 0 1-1.87.89.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/></svg>',
    Reddit: '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm5.8 11.4c.03.2.05.4.05.6 0 2.9-3.38 5.25-7.55 5.25S2.75 16.9 2.75 14c0-.2.02-.4.05-.6a1.55 1.55 0 0 1-.55-1.18 1.57 1.57 0 0 1 2.68-1.1 7.6 7.6 0 0 1 4.13-1.3l.78-3.68a.35.35 0 0 1 .42-.27l2.58.55a1.1 1.1 0 1 1-.14.68l-2.25-.48-.68 3.22a7.55 7.55 0 0 1 4.05 1.3 1.57 1.57 0 0 1 2.68 1.1c0 .47-.22.89-.55 1.18zM9.2 13.5a1.15 1.15 0 1 0 1.15 1.15A1.15 1.15 0 0 0 9.2 13.5zm5.6 0a1.15 1.15 0 1 0 1.15 1.15 1.15 1.15 0 0 0-1.15-1.15zm-.45 3.45a3.7 3.7 0 0 1-4.7 0 .35.35 0 0 0-.47.52 4.4 4.4 0 0 0 5.64 0 .35.35 0 0 0-.47-.52z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    Facebook: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V10H7.5v3h2.8v8h3.2z"/></svg>',
  };
  const bar = document.createElement('div');
  bar.className = 'footer-sosyal';
  bar.setAttribute('aria-label', 'Sosyal medya ve topluluk kanalları');
  bar.innerHTML = [
    ['https://discord.gg/W9HGQgy', 'Discord'],
    ['https://www.reddit.com/r/RPGCommunityTR/', 'Reddit'],
    ['https://www.instagram.com/rpgcommunity1/', 'Instagram'],
    ['https://www.facebook.com/groups/615994585717544', 'Facebook'],
  ].map(([u, ad]) => `<a class="footer-sosyal__ikon" href="${u}" target="_blank" rel="noopener" aria-label="${ad}" title="${ad}">${IKON[ad]}</a>`).join('');
  kap.appendChild(bar);
})();

// 3. Ctrl+K Hızlı Arama Modalı (Enter'a basınca tam arama sayfasına gider!)
const katla = (s) => String(s || '')
  .replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' }[c]))
  .toLowerCase()
  .trim();
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let indeks = null;
let dialog = null;

function hedefUrl(ham) {
  if (ham.startsWith('../../')) return kok + ham.slice(6);
  if (ham.startsWith('../')) return kok + 'araclar/' + ham.slice(3);
  return kok + ham;
}

async function yukle() {
  if (indeks) return indeks;
  try {
    const r = await fetch(`${kok}data/arama-indeks.json`);
    indeks = await r.json();
  } catch {
    indeks = [];
  }
  return indeks;
}

function modalKur() {
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.id = 'rpg-hizli-ara';
  dialog.setAttribute('aria-label', 'Sitede hızlı ara');
  dialog.innerHTML = `<div class="ha-ic">
    <div class="ha-ust">
      <label for="ha-girdi">Sitede hızlı ara (↑↓ seç, Enter ile aç veya arama sayfasına git)</label>
      <button type="button" class="btn btn--secondary" id="ha-kapat" aria-label="Aramayı kapat">Kapat</button>
    </div>
    <form id="ha-form" style="display:flex;gap:8px;" novalidate>
      <input id="ha-girdi" type="search" autocomplete="off" placeholder="Örn. hazine, Tepegöz, Ateş Topu, Pathfinder...">
      <button type="submit" class="btn btn--primary" style="flex:none;">Ara</button>
    </form>
    <div class="ha-kat-row" id="ha-kat-row" role="group" aria-label="Kategori filtresi">
      <button type="button" class="btn btn--primary" data-ha-kat="Tümü" aria-pressed="true">Tümü</button>
      <button type="button" class="btn btn--secondary" data-ha-kat="Araç" aria-pressed="false">Araç</button>
      <button type="button" class="btn btn--secondary" data-ha-kat="Bestiyer" aria-pressed="false">Bestiyer</button>
      <button type="button" class="btn btn--secondary" data-ha-kat="Büyü" aria-pressed="false">Büyü</button>
      <button type="button" class="btn btn--secondary" data-ha-kat="Külliyat" aria-pressed="false">Külliyat</button>
      <button type="button" class="btn btn--secondary" data-ha-kat="Efsane" aria-pressed="false">Efsane</button>
      <button type="button" class="btn btn--secondary" data-ha-kat="Kulüp" aria-pressed="false">Kulüp</button>
    </div>
    <p class="t-small muted" id="ha-durum" style="margin: .5rem 0;"></p>
    <ul class="rows ha-liste" id="ha-liste"></ul>
  </div>`;
  document.body.appendChild(dialog);

  const form = dialog.querySelector('#ha-form');
  const girdi = dialog.querySelector('#ha-girdi');
  const listeEl = dialog.querySelector('#ha-liste');
  const durumEl = dialog.querySelector('#ha-durum');
  const katRow = dialog.querySelector('#ha-kat-row');
  let aktifKat = 'Tümü';
  let seciliIndeks = -1;

  function secimGuncelle() {
    const ogeler = [...listeEl.querySelectorAll('li')];
    ogeler.forEach((li, idx) => li.classList.toggle('ha-secili', idx === seciliIndeks));
    if (seciliIndeks >= 0 && ogeler[seciliIndeks]) {
      ogeler[seciliIndeks].scrollIntoView({ block: 'nearest' });
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    const seciliBag = seciliIndeks >= 0 ? listeEl.querySelectorAll('li')[seciliIndeks]?.querySelector('a') : null;
    if (seciliBag) {
      location.href = seciliBag.href;
      return;
    }
    const q = girdi.value.trim();
    location.href = `${kok}araclar/ara/${q ? `?q=${encodeURIComponent(q)}` : ''}`;
  });

  async function ara() {
    const veri = await yukle();
    const hamQ = girdi.value.trim();
    const sonuc = hamQ
      ? siteAra(veri, hamQ, aktifKat, 12)
      : (aktifKat === 'Tümü' ? veri.filter((x) => x.tur === 'Araç') : veri.filter((x) => x.tur === aktifKat)).slice(0, 8);
    seciliIndeks = -1;
    durumEl.textContent = hamQ
      ? `${sonuc.length} hızlı sonuç (${aktifKat}) — ↑↓ ile seç veya Enter ile tüm sonuçları gör`
      : `${aktifKat === 'Tümü' ? 'Öne çıkan araçlar' : aktifKat} — yazarak ${veri.length} kayıtta ara`;
    listeEl.innerHTML = sonuc.length
      ? sonuc.map((x) => `<li><span class="rows__name"><a href="${esc(hedefUrl(x.url))}">${esc(x.ad)}</a></span><p>${esc(x.ozet)}</p><span class="rows__value">${esc(x.tur)}</span></li>`).join('')
      : '<li><span class="rows__name">Eşleşme yok</span><p>Farklı bir sözcük veya kategori dene, ya da Enter ile arama sayfasına git.</p><span class="rows__value">0</span></li>';
  }

  katRow.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-ha-kat]');
    if (!b) return;
    aktifKat = b.dataset.haKat;
    for (const btn of katRow.querySelectorAll('button[data-ha-kat]')) {
      const sec = btn.dataset.haKat === aktifKat;
      btn.className = `btn ${sec ? 'btn--primary' : 'btn--secondary'}`;
      btn.setAttribute('aria-pressed', sec ? 'true' : 'false');
    }
    ara();
    girdi.focus();
  });

  girdi.addEventListener('keydown', (e) => {
    const ogeler = [...listeEl.querySelectorAll('li')].filter((li) => li.querySelector('a'));
    if (!ogeler.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      seciliIndeks = (seciliIndeks + 1) % ogeler.length;
      secimGuncelle();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      seciliIndeks = seciliIndeks <= 0 ? ogeler.length - 1 : seciliIndeks - 1;
      secimGuncelle();
    }
  });

  girdi.addEventListener('input', ara);
  dialog.querySelector('#ha-kapat').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('show-search', () => {
    dialog.showModal();
    ara();
    girdi.focus();
  });
  return dialog;
}

function ac() {
  const d = modalKur();
  if (!d.open) d.dispatchEvent(new Event('show-search'));
}

// 4. Tema (Güneş / Ay) ve Sağ Alt Erişilebilirlik Ayarları
const YAZI_DEPO = 'rpgcommunity-buyuk-yazi-v1';
const TEMA_DEPO = 'rpgcommunity-tema-v1';
const KONTRAST_DEPO = 'rpgcommunity-yuksek-kontrast-v1';
const HAREKET_DEPO = 'rpgcommunity-az-hareket-v1';

try { if (localStorage.getItem(YAZI_DEPO) === '1') document.documentElement.classList.add('buyuk-yazi'); } catch {}
try { if (localStorage.getItem(TEMA_DEPO) === 'acik') document.documentElement.classList.add('acik-tema'); } catch {}
try { if (localStorage.getItem(KONTRAST_DEPO) === '1') document.documentElement.classList.add('yuksek-kontrast'); } catch {}
try { if (localStorage.getItem(HAREKET_DEPO) === '1') document.documentElement.classList.add('az-hareket'); } catch {}

function temaIkonGuncelle() {
  const acik = document.documentElement.classList.contains('acik-tema');
  const svg = acik ? AY_SVG : GUNES_SVG;
  const etiket = acik ? 'Koyu temaya geç' : 'Açık temaya geç';
  for (const id of ['nav-tema-btn', 'mobil-tema-btn']) {
    const b = document.getElementById(id);
    if (!b) continue;
    b.innerHTML = svg;
    b.setAttribute('aria-label', etiket);
    b.title = etiket;
    b.setAttribute('aria-pressed', acik ? 'true' : 'false');
  }
}

function temaDegistir() {
  const acik = document.documentElement.classList.toggle('acik-tema');
  try { localStorage.setItem(TEMA_DEPO, acik ? 'acik' : 'koyu'); } catch {}
  temaIkonGuncelle();
  erisimDurumCiz();
}

let erisimDialog = null;
function erisimDurumCiz() {
  if (!erisimDialog) return;
  const buyuk = document.documentElement.classList.contains('buyuk-yazi');
  const kont = document.documentElement.classList.contains('yuksek-kontrast');
  const har = document.documentElement.classList.contains('az-hareket');
  const ayarla = (id, aktif, acikMetin, kapaliMetin) => {
    const b = erisimDialog.querySelector('#' + id);
    if (!b) return;
    b.className = 'btn ' + (aktif ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', aktif ? 'true' : 'false');
    b.textContent = aktif ? acikMetin : kapaliMetin;
  };
  ayarla('er-yazi', buyuk, 'Büyük yazı: Açık', 'Büyük yazı: Kapalı');
  ayarla('er-kontrast', kont, 'Yüksek kontrast: Açık', 'Yüksek kontrast: Kapalı');
  ayarla('er-hareket', har, 'Animasyonları azalt: Açık', 'Animasyonları azalt: Kapalı');
}

function erisimAc() {
  if (!erisimDialog) {
    erisimDialog = document.createElement('dialog');
    erisimDialog.id = 'rpg-erisim';
    erisimDialog.setAttribute('aria-label', 'Erişilebilirlik ayarları');
    erisimDialog.innerHTML = `<div class="ha-ic">
      <div class="ha-ust">
        <p style="margin:0;font-weight:600;">Erişilebilirlik ayarları</p>
        <button type="button" class="btn btn--secondary" id="er-kapat" aria-label="Ayarları kapat">Kapat</button>
      </div>
      <div class="er-grid">
        <button type="button" class="btn btn--secondary" id="er-yazi"></button>
        <button type="button" class="btn btn--secondary" id="er-kontrast"></button>
        <button type="button" class="btn btn--secondary" id="er-hareket"></button>
      </div>
      <p class="t-small muted" style="margin:.75rem 0 0;">Tercihlerin yalnızca bu tarayıcıda saklanır.</p>
    </div>`;
    document.body.appendChild(erisimDialog);
    erisimDialog.querySelector('#er-kapat').addEventListener('click', () => erisimDialog.close());
    erisimDialog.addEventListener('click', (e) => { if (e.target === erisimDialog) erisimDialog.close(); });
    erisimDialog.querySelector('#er-yazi').addEventListener('click', () => {
      const a = document.documentElement.classList.toggle('buyuk-yazi');
      try { localStorage.setItem(YAZI_DEPO, a ? '1' : '0'); } catch {}
      erisimDurumCiz();
    });
    erisimDialog.querySelector('#er-kontrast').addEventListener('click', () => {
      const a = document.documentElement.classList.toggle('yuksek-kontrast');
      try { localStorage.setItem(KONTRAST_DEPO, a ? '1' : '0'); } catch {}
      erisimDurumCiz();
    });
    erisimDialog.querySelector('#er-hareket').addEventListener('click', () => {
      const a = document.documentElement.classList.toggle('az-hareket');
      try { localStorage.setItem(HAREKET_DEPO, a ? '1' : '0'); } catch {}
      erisimDurumCiz();
    });
  }
  erisimDurumCiz();
  if (!erisimDialog.open) erisimDialog.showModal();
}

// 5. Klavye kısayolları
let gBekliyor = false;
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    ac();
    return;
  }
  const tag = (document.activeElement?.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (gBekliyor) {
    gBekliyor = false;
    if (k === 'b') location.href = `${kok}bestiyer/`;
    else if (k === 'k') location.href = `${kok}kulliyat/`;
    else if (k === 'a') location.href = `${kok}araclar/`;
    else if (k === 'h') location.href = `${kok}index.html`;
    return;
  }
  if (k === 'g') {
    gBekliyor = true;
    setTimeout(() => { gBekliyor = false; }, 1200);
  }
});

// 6. Masaüstü üst çubuk: [Büyüteç] [Güneş/Ay] [Discord'a katıl]
const aksiyon = document.querySelector('.nav__actions');
if (aksiyon && !document.getElementById('nav-ara-btn')) {
  const tBtn = document.createElement('button');
  tBtn.type = 'button';
  tBtn.id = 'nav-tema-btn';
  tBtn.className = 'btn btn--secondary nav-ara-btn nav-ico-btn';
  tBtn.addEventListener('click', temaDegistir);
  aksiyon.prepend(tBtn);

  const b = document.createElement('button');
  b.type = 'button';
  b.id = 'nav-ara-btn';
  b.className = 'btn btn--secondary nav-ara-btn nav-ico-btn';
  b.setAttribute('aria-label', 'Sitede ara (Ctrl+K)');
  b.title = 'Sitede ara (Ctrl+K)';
  b.innerHTML = ARA_SVG;
  b.addEventListener('click', ac);
  aksiyon.prepend(b);
}

// 7. Mobilde (<900px) üst çubuk: [Logo] [Büyüteç] [Güneş/Ay] [Menü]
const navBar = document.querySelector('.nav__bar');
const navToggle = document.querySelector('.nav__toggle');
if (navBar && navToggle && !document.getElementById('mobil-ara-btn')) {
  const mb = document.createElement('button');
  mb.type = 'button';
  mb.id = 'mobil-ara-btn';
  mb.className = 'btn btn--secondary mobil-ara-btn nav-ico-btn';
  mb.setAttribute('aria-label', 'Sitede ara');
  mb.innerHTML = ARA_SVG;
  mb.addEventListener('click', ac);
  navBar.insertBefore(mb, navToggle);

  const mt = document.createElement('button');
  mt.type = 'button';
  mt.id = 'mobil-tema-btn';
  mt.className = 'btn btn--secondary mobil-ara-btn nav-ico-btn';
  mt.addEventListener('click', temaDegistir);
  navBar.insertBefore(mt, navToggle);
}
temaIkonGuncelle();

// 8. Alt bilgiye (footer) standart Erişilebilirlik bağlantısı ekle
if (!document.getElementById('erisim-fab')) {
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.id = 'erisim-fab';
  fab.className = 'footer-erisim-btn';
  fab.setAttribute('aria-label', 'Erişilebilirlik ayarlarını aç');
  fab.textContent = 'Erişilebilirlik';
  fab.addEventListener('click', erisimAc);
  const fList = document.querySelector('footer .footer__col ul');
  const fLegal = document.querySelector('footer .footer__legal');
  if (fList) {
    const li = document.createElement('li');
    li.appendChild(fab);
    fList.appendChild(li);
  } else if (fLegal) {
    fLegal.appendChild(fab);
  }
}

// 9. Anlık Mikro-Geri Bildirim (Toast) + İlk Masa Yolculuğu (Endowed Progress)
let toastEl = null;
let toastZaman = null;
function rpgToast(metin) {
  if (!metin) return;
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'rpg-toast';
    toastEl.className = 'rpg-toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = metin;
  toastEl.classList.add('acik');
  clearTimeout(toastZaman);
  toastZaman = setTimeout(() => toastEl?.classList.remove('acik'), 2400);
}
window.rpgToast = rpgToast;

// Kopyalama çağrılarına hafif toast geri bildirimi
try {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    const ozgun = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = async (t) => {
      await ozgun(t);
      rpgToast('✓ Panoya kopyalandı');
    };
  }
} catch {}

// 10. "Sıradaki adım" akıllı akış çubuğu (çıkmaz sokak bırakmayan içerik döngüsü)
(() => {
  const main = document.querySelector('main');
  if (!main || document.getElementById('siradaki-adim')) return;
  const p = location.pathname;
  const altArac = /\/araclar\/[a-z0-9-]+\//i.test(p);
  const altBestiyer = /\/bestiyer\/(?!mitoloji\/)[a-z0-9-]+\//i.test(p);
  const efsaneSayfa = /\/efsaneler\/$/i.test(p);
  if (!altArac && !altBestiyer && !efsaneSayfa) return;

  let oneriler;
  if (p.includes('/araclar/karakter/')) {
    oneriler = [['araclar/buyuler/', '144 SRD Büyü'], ['araclar/gecmis/', 'Karakter Geçmişi Kur'], ['araclar/zar/', 'Zar At']];
  } else if (p.includes('/araclar/ilk-oyun/')) {
    oneriler = [['araclar/karakter/', 'Kendi Karakterini Kur'], ['araclar/siniflar/', '12 SRD Sınıfı'], ['duyurular/', 'Açık Discord Masaları']];
  } else if (p.includes('/araclar/zar/')) {
    oneriler = [['araclar/ilk-oyun/', '10 Dk İlk FRP Oyunu'], ['araclar/karakter/', 'Karakter Oluştur'], ['araclar/calisma-masasi/', 'GM Çalışma Masası']];
  } else if (p.includes('/araclar/siniflar/')) {
    oneriler = [['araclar/karakter/', 'Karakter Oluştur'], ['araclar/buyuler/', '144 SRD Büyü'], ['araclar/seviye/', '1–20. Seviye Tablosu']];
  } else if (altBestiyer) {
    oneriler = [['araclar/karsilasma/', 'Karşılaşma Hesapla'], ['araclar/bes-oda/', '5 Odalı Zindan Kur'], ['araclar/canta/', 'Masa Çantam']];
  } else if (efsaneSayfa) {
    oneriler = [['efsaneler/yol/', 'Anadolu Yolu Rotası'], ['araclar/yolculuk/', 'Yolculuk Olayları'], ['bestiyer/', '135 Varlıklı Bestiyer']];
  } else {
    oneriler = [['araclar/ilk-oyun/', '10 Dk İlk FRP Oyunu'], ['araclar/calisma-masasi/', 'GM Çalışma Masası'], ['araclar/zar/', 'Zar At']];
  }

  const sec = document.createElement('section');
  sec.id = 'siradaki-adim';
  sec.className = 'section siradaki-adim rapor-araclar';
  sec.setAttribute('aria-label', 'Sıradaki adım önerileri');
  sec.innerHTML = `<div class="wrap"><div class="siradaki-adim__ic">
    <span class="devam-serit__etiket">Sıradaki adım</span>
    <nav class="btn-row sis-gecis" aria-label="İlgili araçlar">
      ${oneriler.map(([u, ad], i) => `<a class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" href="${esc(kok + u)}">${esc(ad)}</a>`).join('')}
    </nav>
  </div></div>`;
  main.appendChild(sec);
})();

bulutHesapBaslat();
