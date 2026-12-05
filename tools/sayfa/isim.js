import { EVRENLER, uret, esc, listeMetin } from '../../assets/tools/isim.js';

const $ = (id) => document.getElementById(id);
$('i-evren').innerHTML = Object.entries(EVRENLER).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');

const FAV_KEY = 'rpgc.isim.fav.v1';
let favoriler = [];
try { favoriler = JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch { favoriler = []; }
if (!Array.isArray(favoriler)) favoriler = [];

function favSakla() { try { localStorage.setItem(FAV_KEY, JSON.stringify(favoriler)); } catch {} }
function favCiz() {
  const kutu = $('i-fav-kutu');
  if (!kutu) return;
  kutu.hidden = !favoriler.length;
  if ($('i-fav-say')) $('i-fav-say').textContent = String(favoriler.length);
  if ($('i-fav-liste')) {
    $('i-fav-liste').innerHTML = favoriler.map((ad, i) => `<button type="button" class="btn btn--secondary btn--sm" data-fav-cikar="${i}" title="Favorilerden çıkar">${esc(ad)} ×</button>`).join('');
  }
}

let son = [];
function hapGuncelle() {
  const v = $('i-tur').value;
  for (const b of document.querySelectorAll('#i-tur-hap button[data-i-tur]')) {
    const sec = b.dataset.iTur === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
function ciz() {
  hapGuncelle();
  son = uret({ evren: $('i-evren').value, tur: $('i-tur').value, adet: $('i-adet').value });
  $('i-liste').innerHTML = son.map((x) => {
    const fav = favoriler.includes(x.ad);
    return `<li><span class="rows__name">${esc(x.ad)}</span>${x.not ? `<p>${esc(x.not)}</p>` : ''}<span class="rows__value" style="display:inline-flex;gap:6px;"><button type="button" class="btn btn--secondary btn--sm" data-isim-fav="${esc(x.ad)}" aria-pressed="${fav}" title="Favorilere ekle/çıkar">${fav ? '★' : '☆'}</button><button type="button" class="btn btn--secondary btn--sm" data-isim-kopya="${esc(x.ad)}">Kopyala</button></span></li>`;
  }).join('');
  favCiz();
}

$('i-tur-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-i-tur]');
  if (!b) return;
  $('i-tur').value = b.dataset.iTur;
  ciz();
});
$('i-liste')?.addEventListener('click', async (e) => {
  const fb = e.target.closest('button[data-isim-fav]');
  if (fb) {
    const ad = fb.dataset.isimFav;
    const idx = favoriler.indexOf(ad);
    if (idx >= 0) favoriler.splice(idx, 1); else favoriler.unshift(ad);
    favSakla();
    fb.textContent = idx >= 0 ? '☆' : '★';
    fb.setAttribute('aria-pressed', String(idx < 0));
    favCiz();
    return;
  }
  const b = e.target.closest('button[data-isim-kopya]');
  if (!b) return;
  try {
    await navigator.clipboard.writeText(b.dataset.isimKopya);
    $('i-durum').textContent = `"${b.dataset.isimKopya}" kopyalandı.`;
  } catch {
    $('i-durum').textContent = 'Pano izni yok.';
  }
});
$('i-fav-liste')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-fav-cikar]');
  if (!b) return;
  favoriler.splice(Number(b.dataset.favCikar), 1);
  favSakla(); favCiz();
});
$('i-fav-kopya')?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(favoriler.join('\n')); $('i-durum').textContent = 'Favori isimler kopyalandı.'; } catch {}
});
$('i-fav-sil')?.addEventListener('click', () => { favoriler = []; favSakla(); favCiz(); $('i-durum').textContent = 'Favoriler temizlendi.'; });

$('isim-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); $('i-durum').textContent = ''; });
$('isim-form').addEventListener('change', ciz);
$('i-kopyala').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(listeMetin(son));
    $('i-durum').textContent = 'Liste panoya kopyalandı.';
  } catch {
    $('i-durum').textContent = 'Pano izni yok; ekrandan kopyalayabilirsin.';
  }
});
ciz();
