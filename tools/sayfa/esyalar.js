import { ENDERLIKLER, esyaSuz, esyaSatirHtml } from '../../assets/tools/esyalar.js';
import { hizliZarBagla } from '../../assets/tools/hizli-zar.js';

const $ = (id) => document.getElementById(id);
hizliZarBagla($('es-liste'));
$('es-end').innerHTML = ENDERLIKLER.map((e) => `<option value="${e}">${e}</option>`).join('');
if ($('es-end-hap')) {
  $('es-end-hap').innerHTML = ENDERLIKLER.map((e, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-es-end="${e}" aria-pressed="${i === 0 ? 'true' : 'false'}">${e}</button>`).join('');
}

const RENK_MAP = {
  'Sıradan': '#94a3b8',
  'Yaygın Dışı': '#22c55e',
  'Ender': '#38bdf8',
  'Çok Ender': '#a855f7',
  'Efsanevi': '#f59e0b',
};
const zarlaHtml = (html, ad, renk) => html
  .replace('<li>', `<li style="--es-renk:${renk}">`)
  .replace(/\b(\d+d(?:4|6|8|10|12|20)(?:\s*[+-]\s*\d+)?)\b/gi, (_, z) => `<button type="button" class="hz-chip" data-hz-zar="${z.replace(/\s+/g, '')}" data-hz-ad="${ad}">${z}</button>`);

function hapGuncelle() {
  const v = $('es-end').value;
  for (const b of document.querySelectorAll('#es-end-hap button[data-es-end]')) {
    const sec = b.dataset.esEnd === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}

function ciz() {
  hapGuncelle();
  const liste = esyaSuz({ enderlik: $('es-end').value, ara: $('es-ara').value, sadeceUyumsuz: $('es-uyum').checked });
  $('es-sayac').textContent = `${liste.length} büyülü eşya gösteriliyor.`;
  $('es-liste').innerHTML = liste.length
    ? liste.map((e) => zarlaHtml(esyaSatirHtml(e), e.ad, RENK_MAP[e.enderlik] || '#94a3b8')).join('')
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
