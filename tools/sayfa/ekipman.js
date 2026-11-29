import { KATEGORILER, ekipmanSuz, ekipmanSatirHtml } from '../../assets/tools/ekipman.js';

const $ = (id) => document.getElementById(id);
$('ek-kat').innerHTML = KATEGORILER.map((k) => `<option value="${k}">${k}</option>`).join('');

function ciz() {
  const liste = ekipmanSuz({ kat: $('ek-kat').value, ara: $('ek-ara').value });
  $('ek-sayac').textContent = `${liste.length} eşya gösteriliyor.`;
  $('ek-liste').innerHTML = liste.length
    ? liste.map(ekipmanSatirHtml).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>Farklı bir anahtar sözcük veya kategori dene.</p><span class="rows__value">0</span></li>';
}

$('ekipman-form').addEventListener('input', ciz);
$('ekipman-form').addEventListener('change', ciz);
$('ekipman-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
ciz();
