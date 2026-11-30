// Uzun listeleri ilk ekranlık bölümde keser ve "Tümünü göster" düğmesi koyar (sayfa kısa kalsın diye).
// Süzgeçle ya da aramayla liste kısalırsa düğme kendiliğinden kalkar. Hedefler tek yerde: HEDEFLER.
const HEDEFLER = [
  ['#s-liste', 760], ['#sa-liste', 760], ['#ek-liste', 760],
  ['#es-liste', 760], ['#pf-liste', 760], ['#as-liste', 760], ['#senaryo-rapor', 900],
  ['.kat-paneller', 760],
  ['main ul.rows', 760, /\/(bestiyer\/mitoloji|kulliyat\/(dijital|masaustu))\//],
  ['.zaman-cizelgesi', 760],
];

function kisalt(el, sinir, etiket = 'Tümünü göster') {
  if (el.dataset.kisalt) return;
  el.dataset.kisalt = '1';
  el.classList.add('kisalt');
  el.style.setProperty('--kisalt', sinir + 'px');
  const d = document.createElement('button');
  d.type = 'button';
  d.className = 'btn btn--secondary kisalt__dugme';
  d.setAttribute('aria-expanded', 'false');
  el.after(d);
  const guncelle = () => {
    const acik = el.classList.contains('acik');
    const tasiyor = el.scrollHeight > sinir + 24;
    d.hidden = !tasiyor;
    d.textContent = acik ? 'Daha az göster' : etiket;
    d.setAttribute('aria-expanded', acik ? 'true' : 'false');
    el.classList.toggle('kisalt--kesik', tasiyor && !acik);
  };
  d.addEventListener('click', () => { el.classList.toggle('acik'); guncelle(); });
  // klavyeyle kesik bölgeye girilirse aç (odak görünmez yerde kalmasın)
  el.addEventListener('focusin', () => { if (!el.classList.contains('acik') && el.scrollHeight > sinir + 24) { el.classList.add('acik'); guncelle(); } });
  new MutationObserver(guncelle).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  new ResizeObserver(guncelle).observe(el);
  guncelle();
}

function basla() {
  for (const [sec, sinir, yol, etiket] of HEDEFLER) {
    if (yol && !yol.test(location.pathname)) continue;
    document.querySelectorAll(sec).forEach((el) => kisalt(el, sinir, etiket));
  }
}
// #oner gibi bir bağlantıyla gelinirse o bölüm açık başlar
function hashAc() {
  const h = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (h && h.tagName === 'DETAILS' && !h.open) { h.open = true; h.scrollIntoView(); return; }
  const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const k = t && t.closest('.kisalt, section')?.querySelector('.kisalt');
  if (k && !k.classList.contains('acik')) { k.classList.add('acik'); t.scrollIntoView(); }
}
addEventListener('hashchange', hashAc);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
// araçlar listeyi kendi betiğiyle sonradan çiziyor (sayfa ilk açılışta <details> kutularını kendiliğinden açmaz)
setTimeout(() => { basla(); }, 600);
