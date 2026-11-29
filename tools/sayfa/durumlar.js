import { durumSuz, durumKartHtml } from '../../assets/tools/durumlar.js';

const $ = (id) => document.getElementById(id);

function hapGuncelle() {
  const v = $('dr-ara').value.trim().toLowerCase();
  for (const b of document.querySelectorAll('#dr-hap button[data-dr]')) {
    const sec = b.dataset.dr.toLowerCase() === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}

function ciz() {
  hapGuncelle();
  const liste = durumSuz($('dr-ara').value);
  $('dr-kart').innerHTML = durumKartHtml(liste);
}

$('dr-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-dr]');
  if (!b) return;
  $('dr-ara').value = b.dataset.dr;
  ciz();
});
$('durum-form').addEventListener('input', ciz);
$('durum-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('dr-yazdir').addEventListener('click', () => window.print());
ciz();
