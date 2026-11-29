import { KATEGORILER, ara, satirHtml } from '../../assets/tools/sozluk.js';

const $ = (id) => document.getElementById(id);

$('s-kat').innerHTML = KATEGORILER.map((k) => `<option value="${k}">${k}</option>`).join('');

function ciz() {
  const sonuclar = ara($('s-ara').value, $('s-kat').value);
  $('s-sayac').textContent = sonuclar.length
    ? `${sonuclar.length} terim gösteriliyor.`
    : 'Eşleşen terim bulunamadı. Farklı bir sözcükle dene.';
  $('s-liste').innerHTML = sonuclar.map(satirHtml).join('');
}

$('sozluk-form').addEventListener('input', ciz);
$('sozluk-form').addEventListener('change', ciz);
$('sozluk-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
ciz();
