import { STANDART_KURALLAR, evrenMetin, evrenHtml } from '../../assets/tools/evren.js';

const $ = (id) => document.getElementById(id);
$('ev-kurallar').innerHTML = STANDART_KURALLAR.map((k) => `<div class="field field--full"><label for="ek-${k.id}"><input type="checkbox" id="ek-${k.id}" checked> ${k.ad}</label></div>`).join('');

function oku() {
  return {
    ad: $('ev-ad').value,
    tur: $('ev-tur').value,
    donem: $('ev-donem').value,
    guc: $('ev-guc').value,
    platform: $('ev-platform').value,
    catisma: $('ev-catisma').value,
    bolgeler: $('ev-bolge').value,
    turSuresi: $('ev-tursure').value,
    kurallar: STANDART_KURALLAR.filter((k) => $(`ek-${k.id}`).checked).map((k) => k.id),
    ekKural: $('ev-ekkural').value,
    basvuru: $('ev-basvuru').value,
  };
}

function ciz() {
  $('ev-onizleme').innerHTML = evrenHtml(oku());
}

$('evren-form').addEventListener('input', ciz);
$('evren-form').addEventListener('change', ciz);
$('evren-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('ev-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(evrenMetin(oku())); $('ev-durum').textContent = 'Kural kitapçığı panoya kopyalandı.'; }
  catch { $('ev-durum').textContent = 'Pano izni yok; ekrandan kopyalayabilirsin.'; }
});
$('ev-yazdir').addEventListener('click', () => window.print());
ciz();
