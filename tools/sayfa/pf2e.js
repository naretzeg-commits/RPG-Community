import { pf2eSuz, pf2eSatirHtml } from '../../assets/tools/pf2e.js';

const $ = (id) => document.getElementById(id);

function ciz() {
  const liste = pf2eSuz($('pf-ara').value);
  $('pf-sayac').textContent = `${liste.length} terim gösteriliyor.`;
  $('pf-liste').innerHTML = liste.length
    ? liste.map(pf2eSatirHtml).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>Farklı bir sözcükle tekrar ara.</p><span class="rows__value">0</span></li>';
}

$('pf2e-form').addEventListener('input', ciz);
$('pf2e-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
ciz();
