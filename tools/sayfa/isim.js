import { EVRENLER, uret, esc, listeMetin } from '../../assets/tools/isim.js';

const $ = (id) => document.getElementById(id);
$('i-evren').innerHTML = Object.entries(EVRENLER).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');

let son = [];
function hapGuncelle() {
  const v = $('i-tur').value;
  for (const b of document.querySelectorAll('#i-tur-hap button[data-i-tur]')) {
    const sec = b.dataset.iTur === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}
function ciz() {
  hapGuncelle();
  son = uret({ evren: $('i-evren').value, tur: $('i-tur').value, adet: $('i-adet').value });
  $('i-liste').innerHTML = son.map((x) => `<li><span class="rows__name">${esc(x.ad)}</span>${x.not ? `<p>${esc(x.not)}</p>` : ''}<span class="rows__value"><button type="button" class="btn btn--secondary btn--sm" data-isim-kopya="${esc(x.ad)}">Kopyala</button></span></li>`).join('');
}

$('i-tur-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-i-tur]');
  if (!b) return;
  $('i-tur').value = b.dataset.iTur;
  ciz();
});
$('i-liste')?.addEventListener('click', async (e) => {
  const b = e.target.closest('button[data-isim-kopya]');
  if (!b) return;
  try {
    await navigator.clipboard.writeText(b.dataset.isimKopya);
    $('i-durum').textContent = `"${b.dataset.isimKopya}" kopyalandı.`;
  } catch {
    $('i-durum').textContent = 'Pano izni yok.';
  }
});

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
