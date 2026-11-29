import { ENDERLIKLER, esyaSuz, esyaSatirHtml } from '../../assets/tools/esyalar.js';

const $ = (id) => document.getElementById(id);
$('es-end').innerHTML = ENDERLIKLER.map((e) => `<option value="${e}">${e}</option>`).join('');

function ciz() {
  const liste = esyaSuz({ enderlik: $('es-end').value, ara: $('es-ara').value, sadeceUyumsuz: $('es-uyum').checked });
  $('es-sayac').textContent = `${liste.length} büyülü eşya gösteriliyor.`;
  $('es-liste').innerHTML = liste.length
    ? liste.map(esyaSatirHtml).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>Farklı bir filtre dene.</p><span class="rows__value">0</span></li>';
}

$('esya-form').addEventListener('input', ciz);
$('esya-form').addEventListener('change', ciz);
$('esya-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
ciz();
