import { EVRENLER, uret, esc, listeMetin } from '../../assets/tools/isim.js';

const $ = (id) => document.getElementById(id);
$('i-evren').innerHTML = Object.entries(EVRENLER).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');

let son = [];
function ciz() {
  son = uret({ evren: $('i-evren').value, tur: $('i-tur').value, adet: $('i-adet').value });
  $('i-liste').innerHTML = son.map((x) => `<li><span class="rows__name">${esc(x.ad)}</span>${x.not ? `<p>${esc(x.not)}</p>` : ''}</li>`).join('');
}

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
