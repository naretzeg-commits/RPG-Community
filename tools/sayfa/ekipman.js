import { KATEGORILER, ekipmanSuz, ekipmanSatirHtml } from '../../assets/tools/ekipman.js';
import { hizliZarBagla } from '../../assets/tools/hizli-zar.js';

const $ = (id) => document.getElementById(id);
hizliZarBagla($('ek-liste'));
$('ek-kat').innerHTML = KATEGORILER.map((k) => `<option value="${k}">${k}</option>`).join('');
if ($('ek-kat-hap')) {
  $('ek-kat-hap').innerHTML = KATEGORILER.map((k, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-ek-kat="${k}" aria-pressed="${i === 0 ? 'true' : 'false'}">${k}</button>`).join('');
}

function hapGuncelle() {
  const v = $('ek-kat').value;
  for (const b of document.querySelectorAll('#ek-kat-hap button[data-ek-kat]')) {
    const sec = b.dataset.ekKat === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}

const zarlaHtml = (html, ad) => html.replace(/\b(\d+d(?:4|6|8|10|12|20)(?:\s*[+-]\s*\d+)?)\b/gi, (_, z) => `<button type="button" class="hz-chip" data-hz-zar="${z.replace(/\s+/g, '')}" data-hz-ad="${ad}">${z}</button>`);

function ciz() {
  hapGuncelle();
  const liste = ekipmanSuz({ kat: $('ek-kat').value, ara: $('ek-ara').value });
  $('ek-sayac').textContent = `${liste.length} eşya gösteriliyor.`;
  $('ek-liste').innerHTML = liste.length
    ? liste.map((e) => zarlaHtml(ekipmanSatirHtml(e), e.ad)).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>Farklı bir anahtar sözcük veya kategori dene.</p><span class="rows__value">0</span></li>';
}

$('ek-kat-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-ek-kat]');
  if (!b) return;
  $('ek-kat').value = b.dataset.ekKat;
  ciz();
});
$('ekipman-form').addEventListener('input', ciz);
$('ekipman-form').addEventListener('change', ciz);
$('ekipman-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
ciz();
