import { ROLLER, sinifSuz, sinifKartHtml } from '../../assets/tools/siniflar.js';

const $ = (id) => document.getElementById(id);
$('sn-rol').innerHTML = ROLLER.map((r) => `<option value="${r}">${r}</option>`).join('');
if ($('sn-rol-hap')) {
  $('sn-rol-hap').innerHTML = ROLLER.map((r, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-sn-rol="${r}" aria-selected="${i === 0 ? 'true' : 'false'}">${r}</button>`).join('');
}

function hapGuncelle() {
  const v = $('sn-rol').value;
  for (const b of document.querySelectorAll('#sn-rol-hap button[data-sn-rol]')) {
    const sec = b.dataset.snRol === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}

function ciz() {
  hapGuncelle();
  $('sn-izgara').innerHTML = sinifSuz($('sn-rol').value).map(sinifKartHtml).join('');
}

$('sn-rol-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sn-rol]');
  if (!b) return;
  $('sn-rol').value = b.dataset.snRol;
  ciz();
});
$('sinif-form').addEventListener('change', ciz);
$('sinif-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
ciz();
