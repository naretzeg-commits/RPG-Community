// Her sayfada Ctrl+K (Cmd+K) ile açılan site geneli hızlı arama penceresi + son kullanılan araç kaydı.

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

// 2. Ctrl+K Hızlı Arama Modalı
const katla = (s) => String(s || '')
  .replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' }[c]))
  .toLowerCase()
  .trim();
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let indeks = null;
let dialog = null;

function hedefUrl(ham) {
  // arama-indeks.json içindeki url'ler araclar/ara/ konumuna göre görelidir (../npc/ veya ../../bestiyer/...)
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
      <label for="ha-girdi">Sitede hızlı ara (varlık, büyü, ekipman, araç, kulüp)</label>
      <button type="button" class="btn btn--secondary" id="ha-kapat" aria-label="Aramayı kapat">Kapat</button>
    </div>
    <input id="ha-girdi" type="search" autocomplete="off" placeholder="Örn. Tepegöz, Kitsune, Ateş Topu, Pathfinder, dükkân...">
    <p class="t-small muted" id="ha-durum" style="margin: .5rem 0;"></p>
    <ul class="rows ha-liste" id="ha-liste"></ul>
  </div>`;
  document.body.appendChild(dialog);

  const girdi = dialog.querySelector('#ha-girdi');
  const listeEl = dialog.querySelector('#ha-liste');
  const durumEl = dialog.querySelector('#ha-durum');

  async function ara() {
    const veri = await yukle();
    const q = katla(girdi.value);
    const sonuc = q
      ? veri.filter((x) => katla(`${x.ad} ${x.ozet} ${x.tur} ${x.etiket || ''}`).includes(q)).slice(0, 12)
      : veri.filter((x) => x.tur === 'Araç').slice(0, 8);
    durumEl.textContent = q ? `${sonuc.length} hızlı sonuç (tüm sonuçlar için Sitede Ara)` : 'Öne çıkan araçlar — yazarak 450+ kayıtta ara';
    listeEl.innerHTML = sonuc.length
      ? sonuc.map((x) => `<li><span class="rows__name"><a href="${esc(hedefUrl(x.url))}">${esc(x.ad)}</a></span><p>${esc(x.ozet)}</p><span class="rows__value">${esc(x.tur)}</span></li>`).join('')
      : '<li><span class="rows__name">Eşleşme yok</span><p>Farklı bir sözcük dene.</p><span class="rows__value">0</span></li>';
  }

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

// Masaüstü üst çubuğa tek tıkla arama, açık/koyu tema ve okuma rahatlığı; mobilde sade Tema + Ara düğmeleri
const YAZI_DEPO = 'rpgcommunity-buyuk-yazi-v1';
const TEMA_DEPO = 'rpgcommunity-tema-v1';
try { if (localStorage.getItem(YAZI_DEPO) === '1') document.documentElement.classList.add('buyuk-yazi'); } catch {}
try { if (localStorage.getItem(TEMA_DEPO) === 'acik') document.documentElement.classList.add('acik-tema'); } catch {}

function temaGuncelle() {
  const acik = document.documentElement.classList.contains('acik-tema');
  const dBtn = document.getElementById('nav-tema-btn');
  const mBtn = document.getElementById('mobil-tema-btn');
  if (dBtn) { dBtn.textContent = acik ? 'Koyu tema' : 'Açık tema'; dBtn.setAttribute('aria-pressed', acik ? 'true' : 'false'); }
  if (mBtn) { mBtn.textContent = acik ? 'Koyu' : 'Açık'; mBtn.setAttribute('aria-pressed', acik ? 'true' : 'false'); }
}

function temaDegistir() {
  const acik = document.documentElement.classList.toggle('acik-tema');
  try { localStorage.setItem(TEMA_DEPO, acik ? 'acik' : 'koyu'); } catch {}
  temaGuncelle();
}

const aksiyon = document.querySelector('.nav__actions');
if (aksiyon && !document.getElementById('nav-ara-btn')) {
  const yBtn = document.createElement('button');
  yBtn.type = 'button';
  yBtn.id = 'nav-yazi-btn';
  yBtn.className = 'btn btn--secondary nav-ara-btn';
  yBtn.textContent = document.documentElement.classList.contains('buyuk-yazi') ? 'Normal yazı' : 'Büyük yazı';
  yBtn.addEventListener('click', () => {
    const acik = document.documentElement.classList.toggle('buyuk-yazi');
    yBtn.textContent = acik ? 'Normal yazı' : 'Büyük yazı';
    try { localStorage.setItem(YAZI_DEPO, acik ? '1' : '0'); } catch {}
  });
  aksiyon.prepend(yBtn);

  const tBtn = document.createElement('button');
  tBtn.type = 'button';
  tBtn.id = 'nav-tema-btn';
  tBtn.className = 'btn btn--secondary nav-ara-btn';
  tBtn.addEventListener('click', temaDegistir);
  aksiyon.prepend(tBtn);

  const b = document.createElement('button');
  b.type = 'button';
  b.id = 'nav-ara-btn';
  b.className = 'btn btn--secondary nav-ara-btn';
  b.textContent = 'Ara (Ctrl+K)';
  b.addEventListener('click', ac);
  aksiyon.prepend(b);
}

// Mobilde (<900px) üst çubuğun sağında menü düğmesinin hemen yanına kompakt Tema + Ara düğmeleri
const navBar = document.querySelector('.nav__bar');
const navToggle = document.querySelector('.nav__toggle');
if (navBar && navToggle && !document.getElementById('mobil-ara-btn')) {
  const mt = document.createElement('button');
  mt.type = 'button';
  mt.id = 'mobil-tema-btn';
  mt.className = 'btn btn--secondary mobil-ara-btn';
  mt.setAttribute('aria-label', 'Açık veya koyu temaya geç');
  mt.addEventListener('click', temaDegistir);
  navBar.insertBefore(mt, navToggle);

  const mb = document.createElement('button');
  mb.type = 'button';
  mb.id = 'mobil-ara-btn';
  mb.className = 'btn btn--secondary mobil-ara-btn';
  mb.setAttribute('aria-label', 'Sitede ara');
  mb.textContent = 'Ara';
  mb.addEventListener('click', ac);
  navBar.insertBefore(mb, navToggle);
}
temaGuncelle();
