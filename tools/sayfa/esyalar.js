import { ENDERLIKLER, esyaSuz, esyaSatirHtml } from '../../assets/tools/esyalar.js';

const $ = (id) => document.getElementById(id);
$('es-end').innerHTML = ENDERLIKLER.map((e) => `<option value="${e}">${e}</option>`).join('');
if ($('es-end-hap')) {
  $('es-end-hap').innerHTML = ENDERLIKLER.map((e, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-es-end="${e}" aria-selected="${i === 0 ? 'true' : 'false'}">${e}</button>`).join('');
}

function hapGuncelle() {
  const v = $('es-end').value;
  for (const b of document.querySelectorAll('#es-end-hap button[data-es-end]')) {
    const sec = b.dataset.esEnd === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}

function ciz() {
  hapGuncelle();
  const liste = esyaSuz({ enderlik: $('es-end').value, ara: $('es-ara').value, sadeceUyumsuz: $('es-uyum').checked });
  $('es-sayac').textContent = `${liste.length} büyülü eşya gösteriliyor.`;
  $('es-liste').innerHTML = liste.length
    ? liste.map(esyaSatirHtml).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>Farklı bir filtre dene.</p><span class="rows__value">0</span></li>';
}

$('es-end-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-es-end]');
  if (!b) return;
  $('es-end').value = b.dataset.esEnd;
  ciz();
});
$('esya-form').addEventListener('input', ciz);
$('esya-form').addEventListener('change', ciz);
$('esya-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
ciz();
